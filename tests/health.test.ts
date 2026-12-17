import { afterEach, describe, expect, it, vi } from "vitest";

// Integration tests: they need a real PostgreSQL (docker compose up db, or the CI service).
async function loadHealthRoute() {
  vi.resetModules();
  return import("@/app/health/route");
}

describe("GET /health", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("returns 200 and database ok when PostgreSQL answers", async () => {
    expect(
      process.env.DATABASE_URL,
      "DATABASE_URL must point to a running PostgreSQL",
    ).toBeTruthy();
    const { GET } = await loadHealthRoute();

    const response = await GET();

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: "ok", database: "ok" });
  });

  it("returns 503 without error details when PostgreSQL cannot be reached", async () => {
    vi.stubEnv("DATABASE_URL", "postgres://nobody:wrong@127.0.0.1:1/nothing");
    const { GET } = await loadHealthRoute();

    const response = await GET();
    const text = await response.text();

    expect(response.status).toBe(503);
    expect(JSON.parse(text)).toEqual({
      status: "error",
      database: "unreachable",
    });
    expect(text).not.toMatch(/ECONNREFUSED|127\.0\.0\.1|nobody|wrong/);
  });
});
