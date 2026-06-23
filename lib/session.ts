/**
 * lib/session.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * JWT session helpers using `jose` (edge-compatible, no Node.js crypto).
 *
 * Session flow:
 *  1. After sign-in/sign-up: call createSession(payload) → get JWT string
 *  2. Set the JWT as an httpOnly cookie via setSessionCookie(res, jwt)
 *  3. On every request: call getSession(req) → get payload or null
 *  4. On sign-out: call clearSessionCookie(res)
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

// ─── Constants ────────────────────────────────────────────────────────────────

export const COOKIE_NAME = "auth-token";
const EXPIRY_SECONDS = 60 * 60 * 24 * 7; // 7 days

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SessionPayload {
  userId: number;
  email:  string;
  name:   string;
}

// ─── Secret key ───────────────────────────────────────────────────────────────

function getSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error(
      "JWT_SECRET environment variable is not set. " +
      "Add a strong random string to your .env.local file."
    );
  }
  return new TextEncoder().encode(secret);
}

// ─── JWT helpers ──────────────────────────────────────────────────────────────

/**
 * Create a signed JWT containing the session payload.
 */
export async function createSession(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${EXPIRY_SECONDS}s`)
    .sign(getSecret());
}

/**
 * Verify and decode a JWT string.
 * Returns the payload, or null if the token is missing, expired, or invalid.
 */
export async function verifySession(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload as unknown as SessionPayload;
  } catch {
    return null;
  }
}

// ─── Cookie helpers ───────────────────────────────────────────────────────────

/**
 * Attach the session JWT as an httpOnly cookie on a NextResponse.
 * Used in API route handlers (app router).
 */
export function setSessionCookie(response: NextResponse, token: string): void {
  response.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure:   process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge:   EXPIRY_SECONDS,
    path:     "/",
  });
}

/**
 * Clear the session cookie on a NextResponse (sign-out).
 */
export function clearSessionCookie(response: NextResponse): void {
  response.cookies.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure:   process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge:   0,
    path:     "/",
  });
}

/**
 * Read and verify the session from the incoming request cookies.
 * Works inside Next.js Middleware (NextRequest).
 */
export async function getSessionFromRequest(
  request: NextRequest
): Promise<SessionPayload | null> {
  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySession(token);
}

/**
 * Read and verify the session from Next.js server component context.
 * Uses the next/headers cookies() helper — only valid in Server Components
 * and Route Handlers, NOT in middleware.
 */
export async function getSessionFromCookies(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySession(token);
}
