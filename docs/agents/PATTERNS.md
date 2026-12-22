# Patterns — proiect_web2

<!-- graffino-agentic:begin v1 -->
> How we build things here. Copy only `approved` entries. `candidate` = seen once or
> not yet confirmed; agents add these freely. Promotion needs the user's OK.
<!-- graffino-agentic:end -->

## Index
- PATTERN-001 · Integration tests run on a real PostgreSQL, never a mocked database · candidate

---

## PATTERN-001 · Integration tests run on a real PostgreSQL, never a mocked database
- **Status:** candidate
- **How:** Tests that touch the database import the app's own code (route handler or server function) and run against the PostgreSQL from `docker compose up db` locally (`DATABASE_URL` from `.env`, loaded by `vitest.config.ts`) or the service container in CI. A module that reads the environment is re-imported with `vi.resetModules()` after `vi.stubEnv()`, so each test gets its own connection settings.
- **Example:** `tests/health.test.ts`
- **Confirmed:** 2026-12-22

