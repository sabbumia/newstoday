/**
 * app/api/auth/me/route.ts
 * GET /api/auth/me
 * ─────────────────────────────────────────────────────────────────────────────
 * Returns the currently authenticated user's public profile from the JWT.
 * Used by the AuthNavButtons client component to hydrate the auth state on
 * initial page load without an additional database round-trip.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { NextResponse } from "next/server";
import { getSessionFromCookies } from "@/lib/session";

export async function GET() {
  try {
    const session = await getSessionFromCookies();

    if (!session) {
      return NextResponse.json({ user: null }, { status: 401 });
    }

    return NextResponse.json({
      user: {
        id:    session.userId,
        name:  session.name,
        email: session.email,
      },
    });
  } catch (err) {
    console.error("[/api/auth/me]", err);
    return NextResponse.json({ user: null }, { status: 500 });
  }
}
