import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { vehicles } from "@/db/schema";
import { requireAdmin, success, error } from "@/lib/api-helpers";
import { eq } from "drizzle-orm";

type RouteContext = { params: Promise<{ id: string }> };

/** POST /api/vehicles/:id/restock — Restock a vehicle (Admin only) */
export async function POST(
  req: NextRequest,
  context: RouteContext
) {
  try {
    const auth = await requireAdmin(req);
    if (auth instanceof NextResponse) return auth;

    const { id } = await context.params;
    const body = await req.json().catch(() => ({}));
    const qty = body.quantity ?? 1;

    if (qty < 1) {
      return error("Quantity must be at least 1");
    }

    // Find vehicle
    const [vehicle] = await db
      .select()
      .from(vehicles)
      .where(eq(vehicles.id, id))
      .limit(1);

    if (!vehicle) {
      return error("Vehicle not found", 404);
    }

    // Increase quantity
    const [updated] = await db
      .update(vehicles)
      .set({
        quantity: vehicle.quantity + qty,
        updatedAt: new Date(),
      })
      .where(eq(vehicles.id, id))
      .returning();

    return success({
      message: `Restocked ${qty} units successfully`,
      vehicle: updated,
    });
  } catch (err) {
    console.error("Restock error:", err);
    return error("Internal server error", 500);
  }
}
