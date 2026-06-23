/**
 * lib/db.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Neon PostgreSQL connection using the serverless driver.
 * The driver works in Node.js, Edge Runtime, and Vercel Functions.
 *
 * Usage:
 *   import { query } from "@/lib/db";
 *   const result = await query("SELECT * FROM users WHERE email = $1", [email]);
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { neon } from "@neondatabase/serverless";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    "DATABASE_URL environment variable is not set. " +
    "Add it to your .env.local file."
  );
}

// neon() returns a tagged-template SQL function AND exposes .query() for
// conventional parameterised calls with $1, $2 … placeholders.
const sql = neon(connectionString);

/**
 * Execute a parameterised SQL query.
 *
 * @param queryText  - SQL string with $1, $2 … placeholders.
 * @param values     - Array of parameter values (optional).
 * @returns          - Array of row objects.
 */
export async function query<T = Record<string, unknown>>(
  queryText: string,
  values?: unknown[]
): Promise<T[]> {
  // sql.query() returns rows directly as an array in @neondatabase/serverless
  const rows = await sql.query(queryText, values ?? []);
  return rows as unknown as T[];
}

/**
 * Execute a query and return the first row, or null if no rows found.
 */
export async function queryOne<T = Record<string, unknown>>(
  queryText: string,
  values?: unknown[]
): Promise<T | null> {
  const rows = await query<T>(queryText, values);
  return rows[0] ?? null;
}
