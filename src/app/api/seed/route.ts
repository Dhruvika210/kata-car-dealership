import { db } from "@/db";
import { vehicles, users } from "@/db/schema";
import { hashPassword } from "@/lib/auth";
import { success, error } from "@/lib/api-helpers";
import { sql } from "drizzle-orm";

const SEED_VEHICLES = [
  { make: "Toyota", model: "Camry", year: 2024, category: "sedan" as const, price: "28500.00", quantity: 8, description: "A reliable mid-size sedan with excellent fuel economy and advanced safety features.", imageUrl: "" },
  { make: "Honda", model: "CR-V", year: 2024, category: "suv" as const, price: "32750.00", quantity: 5, description: "Versatile compact SUV with spacious interior and Honda Sensing suite.", imageUrl: "" },
  { make: "Ford", model: "F-150", year: 2024, category: "truck" as const, price: "38900.00", quantity: 12, description: "America's best-selling truck with powerful engine options and smart technology.", imageUrl: "" },
  { make: "BMW", model: "M4", year: 2024, category: "coupe" as const, price: "74900.00", quantity: 3, description: "High-performance luxury coupe with twin-turbo inline-6 engine.", imageUrl: "" },
  { make: "Porsche", model: "911 Cabriolet", year: 2024, category: "convertible" as const, price: "118000.00", quantity: 2, description: "The iconic sports car in open-top form. Exhilarating performance meets timeless design.", imageUrl: "" },
  { make: "Volkswagen", model: "Golf GTI", year: 2024, category: "hatchback" as const, price: "31500.00", quantity: 6, description: "The hot hatch benchmark with turbocharged performance and everyday practicality.", imageUrl: "" },
  { make: "Tesla", model: "Model 3", year: 2024, category: "electric" as const, price: "42990.00", quantity: 10, description: "All-electric sedan with cutting-edge autopilot and impressive range.", imageUrl: "" },
  { make: "Toyota", model: "RAV4 Hybrid", year: 2024, category: "hybrid" as const, price: "33575.00", quantity: 7, description: "Efficient hybrid SUV combining electric power with a reliable gasoline engine.", imageUrl: "" },
  { make: "Mercedes-Benz", model: "S-Class", year: 2024, category: "luxury" as const, price: "114500.00", quantity: 2, description: "The pinnacle of automotive luxury with advanced technology and supreme comfort.", imageUrl: "" },
  { make: "Chevrolet", model: "Corvette", year: 2024, category: "sports" as const, price: "65900.00", quantity: 4, description: "Mid-engine American supercar with breathtaking performance at an incredible value.", imageUrl: "" },
  { make: "Subaru", model: "Outback", year: 2024, category: "wagon" as const, price: "30290.00", quantity: 5, description: "All-wheel-drive wagon built for adventure with Subaru's legendary capability.", imageUrl: "" },
  { make: "Chrysler", model: "Pacifica", year: 2024, category: "van" as const, price: "39995.00", quantity: 3, description: "Family-friendly minivan with Stow 'n Go seating and entertainment system.", imageUrl: "" },
  { make: "Tesla", model: "Model Y", year: 2024, category: "electric" as const, price: "47990.00", quantity: 8, description: "The best-selling electric SUV with spacious interior and rapid acceleration.", imageUrl: "" },
  { make: "Audi", model: "A5 Sportback", year: 2024, category: "sedan" as const, price: "45900.00", quantity: 4, description: "Sleek four-door coupe combining Audi's trademark luxury with sporty styling.", imageUrl: "" },
  { make: "Jeep", model: "Wrangler", year: 2024, category: "suv" as const, price: "33790.00", quantity: 6, description: "The legendary off-road SUV with removable doors and unmatched trail capability.", imageUrl: "" },
  { make: "Lexus", model: "LC 500", year: 2024, category: "luxury" as const, price: "98600.00", quantity: 2, description: "Stunning grand tourer with a naturally aspirated V8 and artisan craftsmanship.", imageUrl: "" },
];

export async function POST() {
  try {
    // Check if already seeded
    const existingVehicles = await db.select({ count: sql<number>`count(*)` }).from(vehicles);
    if (Number(existingVehicles[0].count) > 0) {
      return success({ message: "Database already seeded" });
    }

    // Create admin user
    const adminHash = await hashPassword("admin123");
    await db.insert(users).values({
      name: "Admin User",
      email: "admin@cardealership.com",
      passwordHash: adminHash,
      role: "admin",
    }).onConflictDoNothing();

    // Create demo user
    const userHash = await hashPassword("user123");
    await db.insert(users).values({
      name: "Demo User",
      email: "user@cardealership.com",
      passwordHash: userHash,
      role: "user",
    }).onConflictDoNothing();

    // Insert vehicles
    await db.insert(vehicles).values(SEED_VEHICLES);

    return success({ message: "Database seeded successfully" });
  } catch (err) {
    console.error("Seed error:", err);
    return error("Failed to seed database", 500);
  }
}
