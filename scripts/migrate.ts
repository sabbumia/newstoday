/**
 * scripts/migrate.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * One-time database migration — creates the `users` table in Neon PostgreSQL.
 *
 * Run with:
 *   npx tsx scripts/migrate.ts
 *
 * This script is safe to run multiple times (uses IF NOT EXISTS).
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { neon } from "@neondatabase/serverless";
import * as dotenv from "dotenv";
import * as path from "path";

// Load .env.local from the project root
dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("❌ DATABASE_URL is not set. Check your .env.local file.");
  process.exit(1);
}

const sql = neon(connectionString);

const MIGRATION_SQL = `
  -- Users table
  CREATE TABLE IF NOT EXISTS users (
    id            SERIAL PRIMARY KEY,
    name          VARCHAR(100)  NOT NULL,
    email         VARCHAR(255)  UNIQUE NOT NULL,
    password_hash TEXT          NOT NULL,
    created_at    TIMESTAMPTZ   DEFAULT NOW()
  );

  -- Index for fast email lookups during sign-in
  CREATE INDEX IF NOT EXISTS users_email_idx ON users (email);
`;

async function migrate() {
  console.log("🚀 Running migrations against Neon PostgreSQL…");
  console.log("   Database:", connectionString!.split("@")[1]?.split("?")[0] ?? "connected");

  try {
    // Use tagged template literal — required by the current @neondatabase/serverless version
    await sql`
      CREATE TABLE IF NOT EXISTS users (
        id            SERIAL PRIMARY KEY,
        name          VARCHAR(100)  NOT NULL,
        email         VARCHAR(255)  UNIQUE NOT NULL,
        password_hash TEXT          NOT NULL,
        created_at    TIMESTAMPTZ   DEFAULT NOW()
      )
    `;

    await sql`
      CREATE INDEX IF NOT EXISTS users_email_idx ON users (email)
    `;

    console.log("✅ Migration complete — users table is ready.");
  } catch (err) {
    console.error("❌ Migration failed:", err);
    process.exit(1);
  }
}

migrate();
