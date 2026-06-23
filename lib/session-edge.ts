/**
 * lib/session-edge.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Minimal JWT verifier for use in Next.js Edge Middleware ONLY.
 *
 * Uses the Web Crypto API (crypto.subtle) which is available in ALL runtimes
 * (Node.js 18+, Edge Runtime, Deno, Bun) — zero external dependencies,
 * zero edge-runtime warnings.
 *
 * This module must NOT import from jose or any Node.js-only package.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { NextRequest } from "next/server";

export const COOKIE_NAME = "auth-token";

export interface EdgeSessionPayload {
  userId: number;
  email:  string;
  name:   string;
  exp?:   number;
  iat?:   number;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Base64url decode → string */
function b64urlDecode(str: string): string {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/");
  const padLen  = (4 - (padded.length % 4)) % 4;
  return atob(padded + "=".repeat(padLen));
}

/** Base64url decode → Uint8Array<ArrayBuffer> (required by crypto.subtle) */
function b64urlToBytes(str: string): Uint8Array<ArrayBuffer> {
  const decoded = b64urlDecode(str);
  const buffer  = new ArrayBuffer(decoded.length);
  const bytes   = new Uint8Array(buffer);
  for (let i = 0; i < decoded.length; i++) {
    bytes[i] = decoded.charCodeAt(i);
  }
  return bytes;
}

// ─── Core JWT verifier (HMAC-SHA256, HS256) ───────────────────────────────────

/**
 * Verify a HS256 JWT using the Web Crypto API.
 * Returns the decoded payload, or null if invalid/expired/missing.
 */
async function verifyHS256JWT(
  token: string,
  secret: string
): Promise<EdgeSessionPayload | null> {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;

    const [headerB64, payloadB64, signatureB64] = parts as [string, string, string];

    // Import the secret key for HMAC-SHA256 verification
    const cryptoKey = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );

    // Verify the signature over "header.payload"
    const msgStr   = `${headerB64}.${payloadB64}`;
    const msgBuf   = new ArrayBuffer(msgStr.length);
    const message  = new Uint8Array(msgBuf);
    for (let i = 0; i < msgStr.length; i++) message[i] = msgStr.charCodeAt(i);
    const signature = b64urlToBytes(signatureB64);

    const isValid = await crypto.subtle.verify("HMAC", cryptoKey, signature, message);
    if (!isValid) return null;

    // Decode payload
    const payloadJson = b64urlDecode(payloadB64);
    const payload     = JSON.parse(payloadJson) as EdgeSessionPayload;

    // Check token expiry
    if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) return null;

    return payload;
  } catch {
    return null;
  }
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Verify the session JWT from an incoming NextRequest (Edge Runtime safe).
 * Returns the payload on success, or null if missing/invalid/expired.
 */
export async function verifyEdgeSession(
  request: NextRequest
): Promise<EdgeSessionPayload | null> {
  const token  = request.cookies.get(COOKIE_NAME)?.value;
  if (!token) return null;

  const secret = process.env.JWT_SECRET;
  if (!secret) return null;

  return verifyHS256JWT(token, secret);
}

