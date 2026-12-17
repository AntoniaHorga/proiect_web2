# Architecture — proiect_web2

<!-- graffino-agentic:begin v1 -->
> How this repo is built, generated from the code at backfill and kept current by
> whoever changes the structure. The code wins: when this page is wrong, fix it.
<!-- graffino-agentic:end -->

## Overview
A Next.js app in TypeScript on PostgreSQL 16 through Drizzle (D-013). Today it is a
skeleton: one public route, `GET /health`. The NOD/eMAG worker, the schema and the screens
come with later plans.

## Parts
| Part | Path | Responsibility | Talks to |
|---|---|---|---|
| Web app | `src/app/` | Next.js routes and pages | server code |
| Health route | `src/app/health/route.ts` | `GET /health` (C-001) | `checkDatabase` |
| Configuration | `src/server/env.ts` | reads the environment; no fallback values | — |
| Database access | `src/server/db/` | one pg pool + Drizzle per process; `checkDatabase` | PostgreSQL |

## Data flow
`GET /health` → `checkDatabase()` → `select 1` on PostgreSQL (2 s timeout) → 200 or 503.

## State and storage
| What | Where | Owner | Notes |
|---|---|---|---|
| Application data | PostgreSQL 16, volume `pgdata` (local) | the app | no tables yet |

## Configuration
| Name | Where set | Used by | Notes |
|---|---|---|---|
| `DATABASE_URL` | `.env` (host tools); built by compose for `web` | `src/server/env.ts` | required; the app fails without it |
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` | `.env` | `docker-compose.yml` | required by compose |
| `POSTGRES_PORT` | `.env` | `docker-compose.yml` | optional host port for PostgreSQL, default 5432 |
<!-- names only, never values -->

## Build, deploy, runtime
Local: `docker compose up` starts `db` (postgres:16) and `web` (`Dockerfile`, stage `dev`,
`next dev` with the code mounted). CI: `.github/workflows/ci.yml` on every push and PR,
with a PostgreSQL service container. Deploy and the production image: Q-005.

## Boundaries
Provided: C-001 (`GET /health`). Contracts go in `CONTRACTS.md`.
