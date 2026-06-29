import { NextResponse, type NextRequest } from "next/server";

const ADMIN_COOKIE = "aboron_admin";
const TOKEN = process.env.ADMIN_SESSION_TOKEN || "aboron-sandbox-session";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const authed = req.cookies.get(ADMIN_COOKIE)?.value === TOKEN;

  // Login page: if already authed, bounce to dashboard.
  if (pathname === "/admin/login") {
    if (authed) {
      return NextResponse.redirect(new URL("/admin", req.url));
    }
    return NextResponse.next();
  }

  // All other /admin routes require a session.
  if (pathname.startsWith("/admin")) {
    if (!authed) {
      const url = new URL("/admin/login", req.url);
      url.searchParams.set("from", pathname);
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
