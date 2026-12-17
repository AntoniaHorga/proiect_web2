import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import { getDatabaseUrl } from "@/server/env";

let db: ReturnType<typeof drizzle> | undefined;

// One pool per process, created on first use so a missing DATABASE_URL fails where it is needed.
export function getDb() {
  db ??= drizzle(
    new Pool({
      connectionString: getDatabaseUrl(),
      connectionTimeoutMillis: 2000,
    }),
  );
  return db;
}
