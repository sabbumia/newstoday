/**
 * app/api/auth/signin/route.ts
 * POST /api/auth/signin
 * ─────────────────────────────────────────────────────────────────────────────
 * Authenticates an existing user:
 *  1. Validates email + password fields
 *  2. Looks up the user by email
 *  3. Compares the submitted password with the stored bcrypt hash
 *  4. Creates a JWT session and sets it as an httpOnly cookie
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { queryOne } from "@/lib/db";
import { validateSignIn, normaliseEmail } from "@/lib/auth-utils";
import { createSession, setSessionCookie } from "@/lib/session";

interface UserRow {
  id:            number;
  name:          string;
  email:         string;
  password_hash: string;
}

// Generic error message used for both "user not found" and "wrong password"
// to prevent email enumeration attacks.
const AUTH_ERROR = "Invalid email or password.";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // 1. Validate input
    const { valid, errors } = validateSignIn(body);
    if (!valid) {
      return NextResponse.json({ errors }, { status: 400 });
    }

    const email = normaliseEmail(body.email);

    // 2. Look up user
    const user = await queryOne<UserRow>(
      "SELECT id, name, email, password_hash FROM users WHERE email = $1",
      [email]
    );

    if (!user) {
      return NextResponse.json(
        { errors: { general: AUTH_ERROR } },
        { status: 401 }
      );
    }

    // 3. Compare password
    const passwordMatch = await bcrypt.compare(body.password, user.password_hash);
    if (!passwordMatch) {
      return NextResponse.json(
        { errors: { general: AUTH_ERROR } },
        { status: 401 }
      );
    }

    // 4. Create session JWT and set cookie
    const token = await createSession({
      userId: user.id,
      email:  user.email,
      name:   user.name,
    });

    const response = NextResponse.json({
      user: { id: user.id, name: user.name, email: user.email },
    });
    setSessionCookie(response, token);
    return response;

  } catch (err) {
    console.error("[/api/auth/signin]", err);
    return NextResponse.json(
      { errors: { general: "Something went wrong. Please try again." } },
      { status: 500 }
    );
  }
}
