import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { vehicles } from "@/db/schema";
import { authenticate, success, error } from "@/lib/api-helpers";
import { desc } from "drizzle-orm";

/** GET /api/vehicles — List all vehicles */
export async function GET() {
  try {
    const allVehicles = await db
      .select()
      .from(vehicles)
      .orderBy(desc(vehicles.createdAt));

    return success(allVehicles);
  } catch (err) {
    console.error("Get vehicles error:", err);
    return error("Internal server error", 500);
  }
}

/** POST /api/vehicles — Add a new vehicle (authenticated) */
export async function POST(req: NextRequest) {
  try {
    const auth = await authenticate(req);
    if (auth instanceof NextResponse) return auth;

    const body = await req.json();
    const { make, model, year, category, price, quantity, description, imageUrl } = body;

    if (!make || !model || !year || !category || price === undefined) {
      return error("Make, model, year, category, and price are required");
    }

    if (typeof price !== "number" || price < 0) {
      return error("Price must be a non-negative number");
    }

    const [vehicle] = await db
      .insert(vehicles)
      .values({
        make,
        model,
        year: Number(year),
        category,
        price: String(price),
        quantity: quantity ?? 1,
        description: description ?? null,
        imageUrl: imageUrl ?? null,
      })
      .returning();

    return success(vehicle, 201);
  } catch (err) {
    console.error("Create vehicle error:", err);
    return error("Internal server error", 500);
  }
}
