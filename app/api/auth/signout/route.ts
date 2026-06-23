/**
 * app/api/auth/signout/route.ts
 * POST /api/auth/signout
 * ─────────────────────────────────────────────────────────────────────────────
 * Signs the current user out by clearing the session cookie.
 * No request body needed — the cookie is identified by name.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/session";

export async function POST() {
  const response = NextResponse.json({ success: true });
  clearSessionCookie(response);
  return response;
}
