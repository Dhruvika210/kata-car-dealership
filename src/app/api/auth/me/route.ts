import { NextRequest } from "next/server";
import { authenticate } from "@/lib/api-helpers";
import { success } from "@/lib/api-helpers";
import { NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const result = await authenticate(req);
  if (result instanceof NextResponse) return result;

  return success({
    user: {
      id: result.userId,
      name: result.name,
      email: result.email,
      role: result.role,
    },
  });
}
