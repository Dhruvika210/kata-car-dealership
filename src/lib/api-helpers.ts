import { NextResponse, NextRequest } from "next/server";
import { verifyToken, extractToken, JWTPayload } from "./auth";

/** Standard JSON success response */
export function success<T>(data: T, status = 200) {
  return NextResponse.json({ success: true, data }, { status });
}

/** Standard JSON error response */
export function error(message: string, status = 400) {
  return NextResponse.json({ success: false, error: message }, { status });
}

/** Authenticate a request – returns payload or error response */
export async function authenticate(
  req: NextRequest
): Promise<JWTPayload | NextResponse> {
  const token = extractToken(req.headers.get("authorization"));
  if (!token) {
    return error("Authentication required", 401);
  }

  const payload = await verifyToken(token);
  if (!payload) {
    return error("Invalid or expired token", 401);
  }

  return payload;
}

/** Authenticate + require admin role */
export async function requireAdmin(
  req: NextRequest
): Promise<JWTPayload | NextResponse> {
  const result = await authenticate(req);
  if (result instanceof NextResponse) return result;
  if (result.role !== "admin") {
    return error("Admin access required", 403);
  }
  return result;
}
