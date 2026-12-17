import { sql } from "drizzle-orm";

import { getDb } from "@/server/db/client";

const TIMEOUT_MS = 2000;

// True when PostgreSQL answers a trivial query in time. Errors are swallowed on purpose:
// the caller only reports up or down, never the reason.
export async function checkDatabase(): Promise<boolean> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<false>((resolve) => {
    timer = setTimeout(() => resolve(false), TIMEOUT_MS);
  });
  try {
    const query = getDb()
      .execute(sql`select 1`)
      .then(() => true)
      .catch(() => false);
    return await Promise.race([query, timeout]);
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
