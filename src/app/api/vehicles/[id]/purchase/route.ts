import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { vehicles, purchases } from "@/db/schema";
import { authenticate, success, error } from "@/lib/api-helpers";
import { eq } from "drizzle-orm";

type RouteContext = { params: Promise<{ id: string }> };

/** POST /api/vehicles/:id/purchase — Purchase a vehicle */
export async function POST(
  req: NextRequest,
  context: RouteContext
) {
  try {
    const auth = await authenticate(req);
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

    if (vehicle.quantity < qty) {
      return error(
        vehicle.quantity === 0
          ? "This vehicle is out of stock"
          : `Only ${vehicle.quantity} units available`,
        400
      );
    }

    // Decrease quantity
    const [updatedVehicle] = await db
      .update(vehicles)
      .set({
        quantity: vehicle.quantity - qty,
        updatedAt: new Date(),
      })
      .where(eq(vehicles.id, id))
      .returning();

    // Record purchase
    const totalPrice = Number(vehicle.price) * qty;
    const [purchase] = await db
      .insert(purchases)
      .values({
        userId: auth.userId,
        vehicleId: id,
        quantity: qty,
        totalPrice: String(totalPrice),
      })
      .returning();

    return success({
      message: "Purchase successful",
      purchase,
      vehicle: updatedVehicle,
    });
  } catch (err) {
    console.error("Purchase error:", err);
    return error("Internal server error", 500);
  }
}
