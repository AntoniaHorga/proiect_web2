import { Pool } from "pg";
import { afterEach, describe, expect, it, vi } from "vitest";

// Integration tests: they need a real PostgreSQL (docker compose up db, or the CI service).
async function loadMigrate() {
  vi.resetModules();
  return import("../src/server/db/migrate.ts");
}

describe("runMigrations", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("creates the migrations table and can run again on the same database", async () => {
    expect(
      process.env.DATABASE_URL,
      "DATABASE_URL must point to a running PostgreSQL",
    ).toBeTruthy();
    const { runMigrations } = await loadMigrate();

    await runMigrations();
    await runMigrations();

    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    try {
      const result = await pool.query(
        "select to_regclass('drizzle.__drizzle_migrations')::text as name",
      );
      expect(result.rows[0].name).toBe("drizzle.__drizzle_migrations");
    } finally {
      await pool.end();
    }
  });

  it("stops with the configuration error when DATABASE_URL is not set", async () => {
    vi.stubEnv("DATABASE_URL", "");
    const { runMigrations } = await loadMigrate();

    await expect(runMigrations()).rejects.toThrow(/DATABASE_URL is not set/);
  });
});
