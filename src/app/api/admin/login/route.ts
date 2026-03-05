import { NextRequest, NextResponse } from "next/server";
import { getAuthCookieHeader, COOKIE_NAME } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));

  if (!body.password || body.password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.headers.set("Set-Cookie", getAuthCookieHeader(process.env.ADMIN_PASSWORD!));
  return response;
}
