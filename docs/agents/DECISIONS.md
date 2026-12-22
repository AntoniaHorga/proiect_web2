# Decisions — proiect_web2

<!-- graffino-agentic:begin v1 -->
> Constraints the code must obey. Status: `approved` (obey) · `proposed` (do not
> build on it) · `superseded-by <ID>` (kept to explain old code).
> Adding or changing an entry needs the user's OK (AGENTS.md → The gate).
<!-- graffino-agentic:end -->

## Index
- D-001 · P51 adapted to the client Unitel Sibiu: one supplier (NOD), scope in docs/SCOPE.md
- D-002 · The twist and the Definition of done are the ones in docs/SCOPE.md
- D-003 · An abnormal NOD catalog stops the weekly top
- D-004 · The sale price is a pure function that applies Unitel's rules in a fixed order
- D-005 · Products are matched by EAN, then by manufacturer code with manual confirmation
- D-006 · The weekly top excludes known products, explains each one and is reproducible
- D-007 · A product without an image is not recommended
- D-008 · The NOD import is processed in chunks, never the whole catalog in memory
- D-009 · Prices are integers in bani; another currency only with a dated rate
- D-010 · Large changes in the NOD purchase price raise an alert
- D-011 · The Google Merchant feed is out of scope
- D-013 · Stack: Next.js + TypeScript, Drizzle, PostgreSQL 16, a separate Node worker
- D-014 · Checks: Vitest on real PostgreSQL, Playwright, ESLint, Prettier, type-check
- D-015 · Role permissions: owner, operator, admin; /health is public
- D-016 · Styling: Tailwind CSS
- D-017 · Deploy: AWS Lightsail with Docker Compose and Caddy; automatic deploy from main

---

## D-001 · P51 adapted to the client Unitel Sibiu: one supplier (NOD), scope in docs/SCOPE.md
- **Status:** approved
- **Date:** 2026-12-14
- **Rule:** The project builds what `docs/SCOPE.md` says: one supplier (NOD), adapted to what the client Unitel Sibiu asked for. Where `docs/SCOPE.md` and `docs/BRIEF.md` disagree, `docs/SCOPE.md` wins. `docs/BRIEF.md` stays unchanged, as the original sheet.
- **Why:** On 2026-12-14 the professor approved the change by email: „E ok si 1 furnizor. Poate fi modificat dupa sugestiile tale si după cerințele lor.” The client wants a weekly top of NOD products to sell on eMAG, each with its reason, not an aggregator of two suppliers that exports to a shop.
- **Rejected:** P51 as written (at least 2 suppliers, differential export to the shop): it does not match what the client asked for.
- **Evidence:** `docs/evidence/aprobare-profesor.md` (the request, summarised, and the professor's reply, quoted); `docs/SCOPE.md`.
- **Source:** user, 2026-12-14

## D-002 · The twist and the Definition of done are the ones in docs/SCOPE.md
- **Status:** approved
- **Date:** 2026-12-14
- **Rule:** The twist and the Definition of done of the project are the sections „Twist” and „Definition of Done” in `docs/SCOPE.md`. They replace the twist and the DoD in `docs/BRIEF.md`; SUBMISSION.md and docs/REQUIREMENTS.md are built from them.
- **Why:** The BRIEF twist and DoD need two suppliers and an export, which D-001 removed. The professor approved the adapted ones on 2026-12-14: „all good”.
- **Rejected:** the BRIEF DoD as written: items 1 and 4 (two suppliers, differential export) cannot be met after D-001.
- **Evidence:** `docs/evidence/aprobare-profesor.md` (approval 2); `docs/SCOPE.md`
- **Source:** user, 2026-12-14

## D-003 · An abnormal NOD catalog stops the weekly top
- **Status:** approved
- **Date:** 2026-12-14
- **Rule:** When the NOD catalog is abnormal (for example 10 products instead of 10,000, or zero prices), the weekly top is not generated and the previous one stays shown. Owner (proprietar) and admin see an alert as a banner on the main page and in the run history; the operator sees only that the top shown is the previous one. On the first run, with no previous top, the page says there is no top yet and why the import was stopped, and shows no products. Thresholds: Q-008.
- **Why:** A bad supplier catalog must not produce wrong recommendations. Twist approved by the professor; the alert and the first run are the repo owner's answer to Q-015.
- **Rejected:** generating the top from the partial catalog; showing an empty top without a reason.
- **Evidence:** `docs/evidence/aprobare-profesor.md` (approval 2); `docs/SCOPE.md`; Q-015
- **Source:** user, 2026-12-14

## D-004 · The sale price is a pure function that applies Unitel's rules in a fixed order
- **Status:** approved
- **Date:** 2026-12-14
- **Rule:** The sale price and margin come from one pure function (no database, no network, no clock) that applies Unitel's rules (adaos by category or by price range, minimum price, eMAG commission, rounding) in one explicit order; a conflict between rules is settled by that order. The function returns the explanation of each step with the result. Values and order: Q-008.
- **Why:** Twist and DoD item 3 (at least 8 tests on Unitel's real rules, conflicts included). A pure function is testable and explainable per product.
- **Rejected:** rules spread through the import or the database queries.
- **Evidence:** `docs/evidence/aprobare-profesor.md` (approval 2); `docs/SCOPE.md`
- **Source:** user, 2026-12-14

## D-005 · Products are matched by EAN, then by manufacturer code with manual confirmation
- **Status:** approved
- **Date:** 2026-12-14
- **Rule:** A NOD product is matched to eMAG and to Unitel's products first by EAN. Without an EAN match, a match by manufacturer code is only a suggestion until it is confirmed by hand. Products are never matched by similar names: „X200” is never joined with „X200 Pro”. The fields used on each side: Q-012.
- **Why:** Twist and DoD item 2, approved by the professor. A wrong match gives a wrong price comparison and a wrong recommendation.
- **Rejected:** automatic matching by name or model similarity.
- **Evidence:** `docs/evidence/aprobare-profesor.md` (approval 2); `docs/SCOPE.md`
- **Source:** user, 2026-12-14

## D-006 · The weekly top excludes known products, explains each one and is reproducible
- **Status:** approved
- **Date:** 2026-12-14
- **Rule:** The weekly top never includes a product Unitel already sells or one the operator rejected recently. Each recommended product has its reason written out. The same input data always gives the same top, in the same order. The score, what „recently” means and the tie-break: Q-011.
- **Why:** Twist and DoD item 5, approved by the professor. A reproducible top can be tested and checked by the client (DoD item 6).
- **Rejected:** a top that changes between runs on the same data; recommendations without a reason.
- **Evidence:** `docs/evidence/aprobare-profesor.md` (approval 2); `docs/SCOPE.md`
- **Source:** user, 2026-12-14

## D-007 · A product without an image is not recommended
- **Status:** approved
- **Date:** 2026-12-14
- **Rule:** A NOD product with no image never enters the weekly top. This is the default until the interview with Unitel; category mapping and the other exclusion rules stay open (Q-013).
- **Why:** A product without an image cannot be listed well on eMAG; the BRIEF already had „fără imagine → nu se publică”.
- **Rejected:** recommending it and letting the operator reject it by hand.
- **Evidence:** `docs/SCOPE.md`; Q-013
- **Source:** user, 2026-12-14 (answers to Q-013)

## D-008 · The NOD import is processed in chunks, never the whole catalog in memory
- **Status:** approved
- **Date:** 2026-12-14
- **Rule:** The NOD catalog is read and saved in chunks (API pages or batches). The import never holds the whole catalog in memory. The duration of each import is measured (D-002).
- **Why:** The catalog has thousands of products (the twist speaks of 10,000); the BRIEF asked for an import that does not load the whole file in memory.
- **Rejected:** reading the whole catalog into one list, then saving it.
- **Evidence:** `docs/SCOPE.md`; Q-013
- **Source:** user, 2026-12-14 (answers to Q-013)
- **Confirmed:** 2026-12-14

## D-009 · Prices are integers in bani; another currency only with a dated rate
- **Status:** approved
- **Date:** 2026-12-14
- **Rule:** Every price (purchase, sale, commission amounts) is stored and computed as an integer number of bani. A price in another currency is converted only with an exchange rate that has a date, and the rate used is kept with the result. NOD's currency: Q-008.
- **Why:** Floating-point money gives rounding errors that break the price tests and the explanation per product.
- **Rejected:** decimal or float prices; conversion with an undated rate.
- **Evidence:** `docs/SCOPE.md`; Q-013
- **Source:** user, 2026-12-14 (answers to Q-013)

## D-010 · Large changes in the NOD purchase price raise an alert
- **Status:** approved
- **Date:** 2026-12-14
- **Rule:** When a product's purchase price changes by more than a threshold between two imports, the app raises an alert. The threshold: Q-008.
- **Why:** Kept from the BRIEF (price and stock history, alerts on large changes).
- **Rejected:** dropping the alerts.
- **Evidence:** `docs/SCOPE.md`; Q-013
- **Source:** user, 2026-12-14 (answers to Q-013)

## D-011 · The Google Merchant feed is out of scope
- **Status:** approved
- **Date:** 2026-12-14
- **Rule:** The app produces no Google Merchant feed and no other export.
- **Why:** The export was removed with D-001; the Google Merchant feed was part of it in the BRIEF.
- **Rejected:** keeping the Google Merchant feed alone.
- **Evidence:** `docs/SCOPE.md`; Q-013
- **Source:** user, 2026-12-14 (answers to Q-013)
- **Confirmed:** 2026-12-14

## D-013 · Stack: Next.js + TypeScript, Drizzle, PostgreSQL 16, a separate Node worker
- **Status:** approved
- **Date:** 2026-12-14
- **Rule:** The web app and its API are Next.js in TypeScript. The database is PostgreSQL 16, reached through Drizzle ORM with versioned migrations. The weekly import and the top run in a separate Node worker (TypeScript) in the same repo, sharing the domain code with the web app. Locally, everything runs with `docker compose up`.
- **Why:** The weekly job must run on the server, not in a web request (Lab 2: jobs run in production). One language and one repo keep the pure functions (price, score) shared between the web app and the worker. The course asks for a relational database, versioned migrations and Docker Compose.
- **Rejected:** running the weekly job inside a Next.js request or a serverless cron; a second language for the worker.
- **Evidence:** Q-002
- **Source:** user, 2026-12-14
- **Confirmed:** 2026-12-14

## D-014 · Checks: Vitest on real PostgreSQL, Playwright, ESLint, Prettier, type-check
- **Status:** approved
- **Date:** 2026-12-14
- **Rule:** Unit and integration tests run with Vitest; tests that touch the database use a real PostgreSQL in Docker, never a mock of it. End-to-end tests and the light/dark screenshots use Playwright. ESLint, Prettier and the TypeScript type-check must pass. CI runs the same checks plus `python3 docs/agents/tools/ledger-lint.py`.
- **Why:** The course counts only tests that exercise the app's own code, and asks that concurrency and state be tested on the real database, in CI.
- **Rejected:** an in-memory or mocked database in tests; tests that run only locally.
- **Evidence:** Q-003, Q-004
- **Source:** user, 2026-12-14
- **Confirmed:** 2026-12-14

## D-015 · Role permissions: owner, operator, admin; /health is public
- **Status:** approved
- **Date:** 2026-12-14
- **Rule:** The owner (proprietar) edits the price rules. The operator confirms manufacturer-code matches and rejects products. The admin manages the accounts and sees everything. Permissions are checked on the server for each protected route. `/health` is public and returns no data. Who sees the anomaly alert: D-003.
- **Why:** D-012, with one change: `/health` must answer without a login (monitoring, smoke test). It returns only the status of the app and the database.
- **Rejected:** a single admin account; roles checked only in the UI; `/health` behind a login.
- **Evidence:** `docs/SCOPE.md`; Q-013; plan „Scheletul aplicației, /health și CI” (2026-12-14)
- **Source:** user, 2026-12-14
- **Confirmed:** 2026-12-22

## D-016 · Styling: Tailwind CSS
- **Status:** approved
- **Date:** 2026-12-14
- **Rule:** The UI is styled with Tailwind CSS. Its theme holds the tokens from `docs/design/DESIGN.md`; no color, size or font outside them.
- **Why:** The repo owner's answer to Q-016: Tailwind CSS, as in the previous project.
- **Rejected:** plain CSS / CSS modules.
- **Evidence:** Q-016
- **Source:** user, 2026-12-14

## D-017 · Deploy: AWS Lightsail with Docker Compose and Caddy; automatic deploy from main
- **Status:** approved
- **Date:** 2026-12-22
- **Rule:** Production runs on one AWS Lightsail server (Ubuntu 24.04, eu-north-1, 2 GB, static IP) at https://unitel-recomandari.duckdns.org. `docker-compose.prod.yml` runs `web` (the production image from ghcr.io, `NODE_ENV=production`), `db` (postgres:16, persistent volume, no public port) and `caddy` (automatic HTTPS, the only service with ports 80/443). The worker joins compose together with the import. Production secrets live only in the server's `.env`, never in the repo or the image. On every push to main, after the `check` job passes, GitHub Actions builds the image, publishes it to ghcr.io (public package) tagged with the commit SHA and `latest`, then connects over SSH with a dedicated deploy key restricted to a forced command (`deploy.sh`) that pulls the image, runs the migrations and `up -d`; the job then checks `/health` on the public URL. Rollback: the deploy job started by hand with an earlier SHA.
- **Why:** Q-005, answered by the repo owner on 2026-12-22: the server is ready. Lab 2, part A (the Lightsail recipe and the deploy rules).
- **Rejected:** Render, Railway, Vercel (the worker and the weekly job need a permanent server, D-013); manual deploy; `next dev` in production; a deploy key with a full shell; a private package with a token on the server.
- **Evidence:** Q-005; plan „Deploy pe Lightsail, imagine de producție, deploy automat” (2026-12-22)
- **Source:** user, 2026-12-22
