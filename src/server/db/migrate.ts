// Applies the versioned migrations in drizzle/ (D-013). The deploy runs it before the app
// starts: `node src/server/db/migrate.ts`. Node runs this file directly (type stripping),
// so it and everything it imports use relative paths with the .ts extension, never "@/".
import { fileURLToPath } from "node:url";

import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";

import { getDatabaseUrl } from "../env.ts";

const MIGRATIONS_FOLDER = fileURLToPath(
  new URL("../../../drizzle", import.meta.url),
);

export async function runMigrations(): Promise<void> {
  const pool = new Pool({ connectionString: getDatabaseUrl() });
  try {
    await migrate(drizzle(pool), { migrationsFolder: MIGRATIONS_FOLDER });
  } finally {
    await pool.end();
  }
}

if (import.meta.main) {
  await runMigrations();
  console.log("Migrations applied.");
}
