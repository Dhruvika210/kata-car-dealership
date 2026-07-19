import { NextRequest } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { hashPassword, createToken } from "@/lib/auth";
import { success, error } from "@/lib/api-helpers";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, password, role } = body;

    // Validate required fields
    if (!name || !email || !password) {
      return error("Name, email, and password are required");
    }

    if (password.length < 6) {
      return error("Password must be at least 6 characters");
    }

    // Check if user already exists
    const existing = await db
      .select()
      .from(users)
      .where(eq(users.email, email.toLowerCase()))
      .limit(1);

    if (existing.length > 0) {
      return error("Email already registered", 409);
    }

    // Create user
    const passwordHash = await hashPassword(password);
    const userRole = role === "admin" ? "admin" : "user";

    const [newUser] = await db
      .insert(users)
      .values({
        name,
        email: email.toLowerCase(),
        passwordHash,
        role: userRole,
      })
      .returning({
        id: users.id,
        name: users.name,
        email: users.email,
        role: users.role,
      });

    // Generate token
    const token = await createToken({
      userId: newUser.id,
      email: newUser.email,
      role: newUser.role,
      name: newUser.name,
    });

    return success({ user: newUser, token }, 201);
  } catch (err) {
    console.error("Register error:", err);
    return error("Internal server error", 500);
  }
}
