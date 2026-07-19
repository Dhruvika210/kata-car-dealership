import { NextRequest } from "next/server";
import { db } from "@/db";
import { vehicles } from "@/db/schema";
import { success, error } from "@/lib/api-helpers";
import { and, ilike, gte, lte, eq, sql, desc } from "drizzle-orm";

/** GET /api/vehicles/search?make=&model=&category=&minPrice=&maxPrice=&q= */
export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const make = url.searchParams.get("make");
    const model = url.searchParams.get("model");
    const category = url.searchParams.get("category");
    const minPrice = url.searchParams.get("minPrice");
    const maxPrice = url.searchParams.get("maxPrice");
    const q = url.searchParams.get("q");

    const conditions = [];

    if (make) {
      conditions.push(ilike(vehicles.make, `%${make}%`));
    }
    if (model) {
      conditions.push(ilike(vehicles.model, `%${model}%`));
    }
    if (category) {
      conditions.push(
        eq(
          vehicles.category,
          category as
            | "sedan"
            | "suv"
            | "truck"
            | "coupe"
            | "convertible"
            | "hatchback"
            | "van"
            | "wagon"
            | "electric"
            | "hybrid"
            | "luxury"
            | "sports"
        )
      );
    }
    if (minPrice) {
      conditions.push(gte(vehicles.price, minPrice));
    }
    if (maxPrice) {
      conditions.push(lte(vehicles.price, maxPrice));
    }
    if (q) {
      conditions.push(
        sql`(${vehicles.make} ILIKE ${"%" + q + "%"} OR ${vehicles.model} ILIKE ${"%" + q + "%"})`
      );
    }

    const results = await db
      .select()
      .from(vehicles)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(vehicles.createdAt));

    return success(results);
  } catch (err) {
    console.error("Search error:", err);
    return error("Internal server error", 500);
  }
}
