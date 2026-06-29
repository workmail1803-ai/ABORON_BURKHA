import { cookies } from "next/headers";

// Demo-only cookie session. NOT real security — credentials live in .env and
// the cookie just carries a static token. Do not use this pattern in production.
export const ADMIN_COOKIE = "aboron_admin";

export function sessionToken() {
  return process.env.ADMIN_SESSION_TOKEN || "aboron-sandbox-session";
}

export function adminCredentials() {
  return {
    username: process.env.ADMIN_USERNAME || "admin",
    password: process.env.ADMIN_PASSWORD || "aboron123",
  };
}

// For server components & route handlers.
export function isAdmin(): boolean {
  return cookies().get(ADMIN_COOKIE)?.value === sessionToken();
}
