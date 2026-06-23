/**
 * app/api/auth/signup/route.ts
 * POST /api/auth/signup
 * ─────────────────────────────────────────────────────────────────────────────
 * Creates a new user account:
 *  1. Validates the request body (name, email, password, confirmPassword)
 *  2. Checks the email is not already registered
 *  3. Hashes the password with bcrypt (cost factor 12)
 *  4. Inserts the new user into the `users` table
 *  5. Creates a JWT session and sets it as an httpOnly cookie
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { query, queryOne } from "@/lib/db";
import { validateSignUp, normaliseEmail } from "@/lib/auth-utils";
import { createSession, setSessionCookie } from "@/lib/session";

interface UserRow {
  id:    number;
  name:  string;
  email: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // 1. Validate input
    const { valid, errors } = validateSignUp(body);
    if (!valid) {
      return NextResponse.json({ errors }, { status: 400 });
    }

    const name  = body.name.trim();
    const email = normaliseEmail(body.email);

    // 2. Check for duplicate email
    const existing = await queryOne<UserRow>(
      "SELECT id FROM users WHERE email = $1",
      [email]
    );
    if (existing) {
      return NextResponse.json(
        { errors: { email: "An account with this email already exists." } },
        { status: 409 }
      );
    }

    // 3. Hash password
    const passwordHash = await bcrypt.hash(body.password, 12);

    // 4. Insert user
    const [user] = await query<UserRow>(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, name, email`,
      [name, email, passwordHash]
    );

    if (!user) {
      throw new Error("Failed to create user.");
    }

    // 5. Create session JWT and set cookie
    const token = await createSession({
      userId: user.id,
      email:  user.email,
      name:   user.name,
    });

    const response = NextResponse.json(
      { user: { id: user.id, name: user.name, email: user.email } },
      { status: 201 }
    );
    setSessionCookie(response, token);
    return response;

  } catch (err) {
    console.error("[/api/auth/signup]", err);
    return NextResponse.json(
      { errors: { general: "Something went wrong. Please try again." } },
      { status: 500 }
    );
  }
}
