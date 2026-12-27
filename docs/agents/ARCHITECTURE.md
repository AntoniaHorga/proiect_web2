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
| Migrations | `src/server/db/migrate.ts`, `drizzle/` | applies the versioned migrations at deploy | PostgreSQL |
| Domain (pure) | `src/domain/` | price function (`price.ts`, D-018 – D-020) and money helpers (`money.ts`, D-009); no database, network or clock; shared by the web app and the future worker; relative `.ts` imports | — |

## Data flow
`GET /health` → `checkDatabase()` → `select 1` on PostgreSQL (2 s timeout) → 200 or 503.

## State and storage
| What | Where | Owner | Notes |
|---|---|---|---|
| Application data | PostgreSQL 16, volume `pgdata` (local and on the server) | the app | no tables yet |
| TLS certificates | volume `caddy_data` on the server | Caddy | |

## Configuration
| Name | Where set | Used by | Notes |
|---|---|---|---|
| `DATABASE_URL` | `.env` (host tools); built by compose for `web` | `src/server/env.ts` | required; the app fails without it |
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` | `.env` | `docker-compose.yml` | required by compose |
| `POSTGRES_PORT` | `.env` | `docker-compose.yml` | optional host port for PostgreSQL, default 5432 |
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` (production) | `~/app/.env` on the server only | `docker-compose.prod.yml` | `DATABASE_URL` is built from them |
| `IMAGE_TAG` | set by `deploy/deploy.sh` | `docker-compose.prod.yml` | the commit SHA |
| `NOD_API_USER`, `NOD_API_KEY`, `UNITEL_PRODUCTS_URL`, `UNITEL_API_KEY` | `.env`; on the server, `~/app/.env` | not read by code yet (D-026) | names in `.env.example` |
| `DEPLOY_SSH_KEY`, `DEPLOY_KNOWN_HOSTS`, `DEPLOY_HOST`, `DEPLOY_USER` | GitHub environment `production` | job `deploy` | |
<!-- names only, never values -->

## Build, deploy, runtime
Local: `docker compose up` starts `db` (postgres:16) and `web` (`Dockerfile`, stage `dev`,
`next dev` with the code mounted). CI: `.github/workflows/ci.yml` on every push and PR,
with a PostgreSQL service container.

Production (D-017, `docs/DEPLOY.md`): on a push to main, after `check`, the job `image`
builds the `prod` stage (`next build`, then `next start` with runtime dependencies,
`NODE_ENV=production`) and pushes it to `ghcr.io/antoniahorga/proiect_web2:<sha>`. The job
`deploy` runs `deploy/deploy.sh` on the Lightsail server over SSH: `docker-compose.prod.yml`
(`web`, `db` with the `pgdata` volume, `caddy` with HTTPS on unitel-recomandari.duckdns.org),
the migrations (`node src/server/db/migrate.ts`, folder `drizzle/`), then `up -d`. Node runs
`migrate.ts` directly, so it and its imports use relative `.ts` paths, never `@/`.

## Boundaries
Provided: C-001 (`GET /health`). Contracts go in `CONTRACTS.md`.
