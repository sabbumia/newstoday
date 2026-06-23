/**
 * middleware.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Next.js Edge Middleware — runs before every request that matches the config
 * matcher. Protects routes under /dashboard by verifying the JWT session cookie.
 *
 * - If the user is authenticated:  request proceeds normally.
 * - If the user is NOT authenticated: redirect to /auth/signin with the
 *   original URL as a `callbackUrl` query parameter so sign-in can redirect
 *   them back after success.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { NextRequest, NextResponse } from "next/server";
import { verifyEdgeSession } from "@/lib/session-edge";

export async function middleware(request: NextRequest): Promise<NextResponse> {
  const session = await verifyEdgeSession(request);

  if (!session) {
    // Build the sign-in URL with the original destination as callbackUrl
    const signInUrl = new URL("/auth/signin", request.url);
    signInUrl.searchParams.set("callbackUrl", request.nextUrl.pathname);
    return NextResponse.redirect(signInUrl);
  }

  // Session is valid — let the request through
  return NextResponse.next();
}

// Only run middleware on these paths:
export const config = {
  matcher: [
    "/dashboard/:path*",
    // Add more protected paths here, e.g.:
    // "/profile/:path*",
    // "/settings/:path*",
  ],
};
