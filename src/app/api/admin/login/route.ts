import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminCredentials, sessionToken } from "@/lib/auth";

export async function POST(req: Request) {
  const { username, password } = await req.json().catch(() => ({}));
  const creds = adminCredentials();

  if (username !== creds.username || password !== creds.password) {
    return NextResponse.json(
      { error: "Invalid demo credentials." },
      { status: 401 },
    );
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, sessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
  });
  return res;
}
