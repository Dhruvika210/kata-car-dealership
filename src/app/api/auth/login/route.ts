import { NextRequest } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { comparePassword, createToken } from "@/lib/auth";
import { success, error } from "@/lib/api-helpers";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return error("Email and password are required");
    }

    // Find user
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, email.toLowerCase()))
      .limit(1);

    if (!user) {
      return error("Invalid email or password", 401);
    }

    // Compare passwords
    const valid = await comparePassword(password, user.passwordHash);
    if (!valid) {
      return error("Invalid email or password", 401);
    }

    // Generate token
    const token = await createToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    });

    return success({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    });
  } catch (err) {
    console.error("Login error:", err);
    return error("Internal server error", 500);
  }
}
