import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { vehicles } from "@/db/schema";
import { authenticate, requireAdmin, success, error } from "@/lib/api-helpers";
import { eq } from "drizzle-orm";

type RouteContext = { params: Promise<{ id: string }> };

/** GET /api/vehicles/:id — Get single vehicle */
export async function GET(
  _req: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;
    const [vehicle] = await db
      .select()
      .from(vehicles)
      .where(eq(vehicles.id, id))
      .limit(1);

    if (!vehicle) {
      return error("Vehicle not found", 404);
    }

    return success(vehicle);
  } catch (err) {
    console.error("Get vehicle error:", err);
    return error("Internal server error", 500);
  }
}

/** PUT /api/vehicles/:id — Update vehicle (authenticated) */
export async function PUT(
  req: NextRequest,
  context: RouteContext
) {
  try {
    const auth = await authenticate(req);
    if (auth instanceof NextResponse) return auth;

    const { id } = await context.params;
    const body = await req.json();
    const { make, model, year, category, price, quantity, description, imageUrl } = body;

    // Check vehicle exists
    const [existing] = await db
      .select()
      .from(vehicles)
      .where(eq(vehicles.id, id))
      .limit(1);

    if (!existing) {
      return error("Vehicle not found", 404);
    }

    const [updated] = await db
      .update(vehicles)
      .set({
        ...(make !== undefined && { make }),
        ...(model !== undefined && { model }),
        ...(year !== undefined && { year: Number(year) }),
        ...(category !== undefined && { category }),
        ...(price !== undefined && { price: String(price) }),
        ...(quantity !== undefined && { quantity }),
        ...(description !== undefined && { description }),
        ...(imageUrl !== undefined && { imageUrl }),
        updatedAt: new Date(),
      })
      .where(eq(vehicles.id, id))
      .returning();

    return success(updated);
  } catch (err) {
    console.error("Update vehicle error:", err);
    return error("Internal server error", 500);
  }
}

/** DELETE /api/vehicles/:id — Delete vehicle (Admin only) */
export async function DELETE(
  req: NextRequest,
  context: RouteContext
) {
  try {
    const auth = await requireAdmin(req);
    if (auth instanceof NextResponse) return auth;

    const { id } = await context.params;

    const [deleted] = await db
      .delete(vehicles)
      .where(eq(vehicles.id, id))
      .returning();

    if (!deleted) {
      return error("Vehicle not found", 404);
    }

    return success({ message: "Vehicle deleted successfully" });
  } catch (err) {
    console.error("Delete vehicle error:", err);
    return error("Internal server error", 500);
  }
}
