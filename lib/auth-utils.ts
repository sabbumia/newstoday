/**
 * lib/auth-utils.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Shared validation utilities for sign-up and sign-in forms.
 * These run both on the server (API routes) and the client (instant feedback).
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SignUpInput {
  name:            string;
  email:           string;
  password:        string;
  confirmPassword: string;
}

export interface SignInInput {
  email:    string;
  password: string;
}

export interface ValidationResult {
  valid:  boolean;
  errors: Record<string, string>;
}

// ─── Validators ───────────────────────────────────────────────────────────────

/** Validates a sign-up form submission. */
export function validateSignUp(data: SignUpInput): ValidationResult {
  const errors: Record<string, string> = {};

  const name = data.name.trim();
  if (!name) {
    errors.name = "Name is required.";
  } else if (name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (name.length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }

  const email = data.email.trim().toLowerCase();
  if (!email) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.password) {
    errors.password = "Password is required.";
  } else if (data.password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  } else if (!/[A-Z]/.test(data.password)) {
    errors.password = "Password must contain at least one uppercase letter.";
  } else if (!/[0-9]/.test(data.password)) {
    errors.password = "Password must contain at least one number.";
  }

  if (!data.confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (data.password !== data.confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

/** Validates a sign-in form submission. */
export function validateSignIn(data: SignInInput): ValidationResult {
  const errors: Record<string, string> = {};

  const email = data.email.trim().toLowerCase();
  if (!email) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.password) {
    errors.password = "Password is required.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

/** Normalise email: lowercase + trim. */
export function normaliseEmail(email: string): string {
  return email.trim().toLowerCase();
}
