import { afterEach, describe, expect, it, vi } from "vitest";

describe("getDatabaseUrl", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("throws a clear error when DATABASE_URL is not set, with no fallback", async () => {
    vi.stubEnv("DATABASE_URL", "");
    const { getDatabaseUrl } = await import("@/server/env");

    expect(() => getDatabaseUrl()).toThrow(/DATABASE_URL/);
  });

  it("returns DATABASE_URL when it is set", async () => {
    vi.stubEnv("DATABASE_URL", "postgres://user:secret@localhost:5432/app");
    const { getDatabaseUrl } = await import("@/server/env");

    expect(getDatabaseUrl()).toBe("postgres://user:secret@localhost:5432/app");
  });
});
