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
- D-006 · The weekly top excludes known products, explains each one and is reproducible
- D-007 · A product without an image is not recommended
- D-008 · The NOD import is processed in chunks, never the whole catalog in memory
- D-009 · Prices are integers in bani; another currency only with a dated rate
- D-010 · Large changes in the NOD purchase price raise an alert
- D-011 · The Google Merchant feed is out of scope
- D-013 · Stack: Next.js + TypeScript, Drizzle, PostgreSQL 16, a separate Node worker
- D-014 · Checks: Vitest on real PostgreSQL, Playwright, ESLint, Prettier, type-check
- D-016 · Styling: Tailwind CSS
- D-017 · Deploy: AWS Lightsail with Docker Compose and Caddy; automatic deploy from main
- D-018 · The sale price follows the market price; the adaos that results must be at least 16%
- D-019 · The market price: the eMAG export or a price typed in from Altex or compari.ro
- D-020 · The eMAG commission comes from the export, per product; 18% when it is missing
- D-021 · Hotness, sellers, minimum price and commission come from an uploaded eMAG export
- D-022 · The weekly top: 5 products by hotness, then sellers, then adaos in lei
- D-023 · Unitel's products and the rejected ones are excluded; a bad Unitel list stops the top
- D-024 · Matching by PNK, EAN and normalized part_number; never by name
- D-025 · The NOD API is used only to read products; NOD stock is not a filter
- D-026 · NOD and Unitel access data live only in .env
- D-027 · The client appears as „Echipa Unitel”
- D-028 · Production data is real; the seed has only test accounts; fixtures are anonymized real extracts
- D-029 · A rejection can be undone; the next eligible product moves up
- D-031 · Tiered roles: operator, then owner, then admin
- D-032 · The owner and the admin can start a run by hand
- D-033 · A rejection may carry an optional reason
- D-034 · Sign-in security: lock after failed attempts, 12-character passwords, one error message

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
- **Rule:** When the NOD catalog is abnormal (for example 10 products instead of 10,000, or zero prices), the weekly top is not generated and the previous one stays shown. Owner (proprietar) and admin see an alert as a banner on the main page and in the run history; the operator sees only that the top shown is the previous one. On the first run, with no previous top, the page says there is no top yet and why the import was stopped, and shows no products. A catalog is abnormal when it has more than 30% fewer products than the previous import, or when more than 5% of its prices are zero.
- **To confirm at demo:** the two thresholds (Q-017).
- **Why:** A bad supplier catalog must not produce wrong recommendations. Twist approved by the professor; the alert and the first run are the repo owner's answer to Q-015.
- **Rejected:** generating the top from the partial catalog; showing an empty top without a reason.
- **Evidence:** `docs/evidence/aprobare-profesor.md` (approval 2); `docs/SCOPE.md`; Q-015
- **Source:** user, 2026-12-14

## D-006 · The weekly top excludes known products, explains each one and is reproducible
- **Status:** approved
- **Date:** 2026-12-14
- **Rule:** The weekly top never includes a product Unitel already sells or one the operator rejected recently. Each recommended product has its reason written out. The same input data always gives the same top, in the same order. Which products enter and in what order: D-022. Unitel's products and the rejected ones: D-023.
- **Why:** Twist and DoD item 5, approved by the professor. A reproducible top can be tested and checked by the client (DoD item 6).
- **Rejected:** a top that changes between runs on the same data; recommendations without a reason.
- **Evidence:** `docs/evidence/aprobare-profesor.md` (approval 2); `docs/SCOPE.md`
- **Source:** user, 2026-12-14

## D-007 · A product without an image is not recommended
- **Status:** approved
- **Date:** 2026-12-14
- **Rule:** A NOD product with no image never enters the weekly top. This stays the default after the interview, which did not cover images; the other exclusion rules stay open (Q-013).
- **To confirm at demo:** whether a product without an image stays out of the top.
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
- **Rule:** Every price (purchase, sale, commission amounts) is stored and computed as an integer number of bani. A price in another currency is converted only with an exchange rate that has a date, and the rate used is kept with the result. NOD's currency: Q-017.
- **Why:** Floating-point money gives rounding errors that break the price tests and the explanation per product.
- **Rejected:** decimal or float prices; conversion with an undated rate.
- **Evidence:** `docs/SCOPE.md`; Q-013
- **Source:** user, 2026-12-14 (answers to Q-013)
- **Confirmed:** 2026-12-27

## D-010 · Large changes in the NOD purchase price raise an alert
- **Status:** approved
- **Date:** 2026-12-14
- **Rule:** When a product's NOD purchase price changes by more than 15% between two imports, the app raises an alert.
- **To confirm at demo:** the 15% threshold (Q-017).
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

## D-018 · The sale price follows the market price; the adaos that results must be at least 16%
- **Status:** approved
- **Date:** 2026-12-22
- **Rule:** The sale price comes from one pure function (no database, network or clock) that returns the price and the explanation of each step; amounts are in bani (D-009) and the price is rounded to a whole leu, ,50 up. With a market price (D-019), the price is the market price minus 2%, rounded. The adaos is then computed from that rounded price in the client's order: NOD price (without VAT) × 1.21 × (1 + adaos) × (1 + eMAG commission, D-020) = price. If the adaos is below 16%, the product is not recommended; there is no upper limit. With no market price, the adaos is 20%: price = NOD price × 1.21 × 1.20 × (1 + commission), rounded. „16–20%” describes the usual cases, not a cap. The tests include the client's example (100 lei at NOD, 18% commission: 171 lei at 20%, 165.62 → 166 lei at 16%; with the market at 130 lei the product is not recommended) and a product with a large adaos, like the cable bought for 30 lei and sold for 150.
- **Why:** The client: „Pun prețul cu 1–3% sub cel mai mic preț din piață, dacă se poate. Exact cât sub nu contează foarte mult. Adaosul meu e între 16% și 20%: pornesc de la 20% și cobor doar cât cere piața, dar nu sub 16%. Dacă nici cu 16% prețul nu iese sub piață, produsul nu merită recomandat.” „Prețul de la NOD este fără TVA. Calculul pornește de la el, în ordinea asta: preț NOD + TVA 21% + adaosul meu (16–20%) + comisionul eMAG.” „Rotunjesc prețul final la leu întreg (,00).” „Da, când nu găsești niciun preț de comparat, folosește adaosul de 20%.” Meet notes (not a quote): the market price is checked and the price is set a little below it; a cable bought for 30 lei sells well at 150 lei. The repo owner read the 20% as the no-market case, not a cap, and took 2% from „1–3%”. The 15% minimum profit from the Meet notes is the same rule as the 16% adaos (repo owner, 2026-12-22).
- **Known risk:** the commission is added on top, as (1 + commission), while eMAG takes it from the final price, so Unitel keeps less than the adaos (at 171 lei: a 30.84 lei commission against 26.14 lei added). The formula is the client's; to discuss at the demo.
- **Rejected:** an adaos that starts at 20% and goes down, capped at 20%; an adaos by category or by price range (Meet notes: there is none).
- **Evidence:** INTERVIEW.md §1 and §2 (answers 1, 3, 4; „Produsele fără preț de comparat”); Q-008
- **Source:** client (email, 2026-12-22) and the repo owner, 2026-12-22
- **To confirm at demo:** the whole rule (market price − 2%, the 16% floor, no cap).
- **Confirmed:** 2026-12-27

## D-019 · The market price: the eMAG export or a price typed in from Altex or compari.ro
- **Status:** approved
- **Date:** 2026-12-22
- **Rule:** The market price is the lowest of: `best_sale_price` from the eMAG export (D-021), which is without VAT, × 1.21; and a price from Altex or compari.ro typed in by the operator, if there is one. For a product with 0 sellers in the export, `best_sale_price` is only shown as a guide and is not a market price; without a typed-in price, the price uses the 20% adaos (D-018). Altex and compari.ro are never read automatically.
- **Why:** The client: „Prețul pieței este cel mai mic preț pe care îl găsești pentru produs pe eMAG, Altex sau compari.ro.” „Prețul minim e fără TVA. […] Adaugă TVA-ul înainte să-l compari cu prețul calculat de aplicație.” „Înainte de asta, caută produsul și pe Altex și compari.ro, iar dacă îl găsești acolo, aplici regula obișnuită (1–3% sub cel mai mic preț).” „Fiind fără oferte active, ia-l doar ca orientare.”
- **Rejected:** reading Altex or compari.ro automatically (no public API; no scraping, the repo owner's choice); using `best_sale_price` of a product with 0 sellers as the market price.
- **Evidence:** INTERVIEW.md §2 (answer 2, Hotness, „Produsele fără preț de comparat”)
- **Source:** client (email, 2026-12-22) and the repo owner, 2026-12-22
- **Confirmed:** 2026-12-27

## D-020 · The eMAG commission comes from the export, per product; 18% when it is missing
- **Status:** approved
- **Date:** 2026-12-22
- **Rule:** The eMAG commission of a product is the value in the `commission` column of its row in the eMAG export (D-021). When it is missing, the commission is 18%.
- **Why:** The client: „Comisionul eMAG diferă pe categorii de produse. Dacă îl poți lua prin API pentru categoria produsului, folosește-l. Dacă nu, pune un comision standard de 18%.” „Comisionul e deja în fișier pentru fiecare produs, deci folosește-l pe acela. 18% rămâne doar când lipsește.”
- **Rejected:** a commission by category, mapped by the app.
- **Evidence:** INTERVIEW.md §2 (answer 3, Hotness)
- **Source:** client (email, 2026-12-22)
- **Confirmed:** 2026-12-27

## D-021 · Hotness, sellers, minimum price and commission come from an uploaded eMAG export
- **Status:** approved
- **Date:** 2026-12-22
- **Rule:** Hotness, the number of sellers, the minimum price and the commission come from the opportunities export of the eMAG panel, which the owner (proprietar) uploads on an upload page: sheet „Oferte”, technical column names on row 3 (among them `performance`, `best_sale_price`, `active_offers`, `commission`, `part_number`, `part_number_key`), data from row 5. A file with another sheet or with missing columns is refused at upload with a clear message, and the previous export stays. Without a new export, the top uses the last one, and the page shows the export's date. The app never calls the eMAG Marketplace API.
- **Why:** The client: „În panoul de oportunități sunt trei niveluri: Super Hot, Hot și Standard. «Foarte căutat» înseamnă Super Hot. Oportunitățile nu se pot citi prin API-ul eMAG, dar panoul are export, așa că fă pagina de upload și încarc eu fișierul.” „Pentru că nu te mai conectezi direct la eMAG, nu ai nevoie de utilizator API de la ei.” The sheet, rows and columns come from the client's sample file (kept locally, not in the repo). The handling of a missing or wrong export: the repo owner, 2026-12-22.
- **Rejected:** the eMAG Marketplace API (the opportunities are not in it).
- **Evidence:** INTERVIEW.md §2 (Hotness, „Produsele pe care Unitel le vinde deja”); Q-009
- **Source:** client (email, 2026-12-22) and the repo owner, 2026-12-22

## D-022 · The weekly top: 5 products by hotness, then sellers, then adaos in lei
- **Status:** approved
- **Date:** 2026-12-22
- **Rule:** The weekly top has 5 products and is generated every Monday at 07:00 (Europe/Bucharest). A product with 2 or more sellers in the export never enters. Order: hotness (Super Hot, then Hot, then Standard), then sellers (0 before 1), then the larger adaos in lei (D-018). Each product's reason contains the price steps (D-018), its hotness, its sellers and its NOD stock.
- **Why:** The client: „Ordinea în top e întâi după hotness, apoi după numărul de vânzători: Super Hot cu 0 vânzători, apoi Super Hot cu 1 vânzător, apoi Hot cu 0 vânzători și tot așa. La egalitate, primul e produsul cu profitul mai mare.” „În top intră Super Hot și Hot, poate fi și Standard.” Meet notes (not a quote): from 2 sellers up a product is not worth it. The size of 5: Echipa Unitel's proposal, about 5 products a week (the repo owner, 2026-12-29). The day and hour, the reason's content, „profit” as adaos in lei and Standard entering after Hot: defaults proposed by the repo owner, 2026-12-22.
- **Rejected:** a weighted score.
- **Evidence:** INTERVIEW.md §1 and §2 (answer 7, Hotness); Q-011
- **Source:** client (email, 2026-12-22) and the repo owner, 2026-12-22
- **To confirm at demo:** 5 products; Monday 07:00; the reason's content; Standard entering; no product with 2 or more sellers.

## D-023 · Unitel's products and the rejected ones are excluded; a bad Unitel list stops the top
- **Status:** approved
- **Date:** 2026-12-22
- **Rule:** Before each top, the app reads Unitel's product list once and excludes every product on it, `active = false` included. An entry with an empty name and PNK is ignored. Any error on the list (401, timeout, 5xx, an empty list) stops the top: the previous top stays and an alert appears, as for an abnormal catalog (D-003). A product the operator rejects does not enter the top for 90 days, then may come back.
- **Why:** The client: „Prin API, dar nu direct din eMAG. Am făcut pe site-ul nostru o adresă care îți dă toate produsele mele de pe eMAG, doar pentru citire.” „Exclude din recomandări și produsele cu active = false, pentru că le am deja listate. O intrare are numele și PNK-ul goale, pe aceea o ignori.” „Un produs respins să nu mai apară 3 luni, apoi poate intra din nou în top.” The handling of errors and „3 luni” = 90 days: the repo owner, 2026-12-22.
- **Rejected:** building a top without the list (it could recommend products Unitel already sells).
- **Evidence:** INTERVIEW.md §2 (answer 6, „Produsele pe care Unitel le vinde deja”); Q-011
- **Source:** client (email, 2026-12-22) and the repo owner, 2026-12-22

## D-024 · Matching by PNK, EAN and normalized part_number; never by name
- **Status:** approved
- **Date:** 2026-12-22
- **Rule:** A part_number is normalized as upper case, without spaces, hyphens, dots and slashes. Export ↔ Unitel list: by PNK (`part_number_key`). NOD ↔ Unitel list, for the exclusions: by EAN or normalized part_number, automatically (a wrong match only excludes one product too many). NOD ↔ export, for the recommendations: by normalized part_number, because the export has no EAN; an uncertain match (several candidates for the same code, or a code shorter than 4 characters) counts only after the operator confirms it. Never by name: „X200” is never joined with „X200 Pro”.
- **Why:** The client: „Fișierul nu are cod EAN. Legătura cu produsele de la NOD o poți încerca după part_number.” Unitel's list has PNK, part_number and EAN (INTERVIEW.md note). The normalization, the uncertain cases and the automatic exclusion match: the repo owner, 2026-12-22.
- **Rejected:** EAN first everywhere (D-005: the export has no EAN); matching by name or model similarity.
- **Evidence:** INTERVIEW.md §2 (Hotness, „Produsele pe care Unitel le vinde deja”); Q-012
- **Source:** client (email, 2026-12-22) and the repo owner, 2026-12-22

## D-025 · The NOD API is used only to read products; NOD stock is not a filter
- **Status:** approved
- **Date:** 2026-12-22
- **Rule:** The app uses the NOD API key only to read product information, only through the methods in the API's PRODUCTS section; it never calls a method that places an order. NOD stock is imported (history) and shown in the reason, but does not exclude a product, stock 0 included.
- **Why:** The client: „Cheia permite și plasarea de comenzi, dar prin API nu trebuie plasat nimic. Folosește-o doar ca să citești informații despre produse (catalog, stoc, prețuri) și să faci sugestiile. Pentru asta îți ajung metodele din secțiunea PRODUCTS.” „Stocul minim la NOD nu e important, nu contează pentru recomandare.” Stock 0: the repo owner, 2026-12-22.
- **Rejected:** any NOD method outside PRODUCTS; a minimum stock.
- **Evidence:** INTERVIEW.md §2 (answer 5, „Accesul la API-ul NOD”); Q-010
- **Source:** client (email, 2026-12-22) and the repo owner, 2026-12-22
- **To confirm at demo:** that a product with stock 0 at NOD stays in the top.

## D-026 · NOD and Unitel access data live only in .env
- **Status:** approved
- **Date:** 2026-12-22
- **Rule:** `NOD_API_USER`, `NOD_API_KEY`, `UNITEL_PRODUCTS_URL` and `UNITEL_API_KEY` are read from the environment: `.env`, on the server in production (D-017). `.env.example` and `deploy/.env.production.example` hold the names only. There are no eMAG API credentials.
- **Why:** The client: „Pentru că nu te mai conectezi direct la eMAG, nu ai nevoie de utilizator API de la ei.” The address and the key of Unitel's list are not written in INTERVIEW.md. Names: the repo owner, 2026-12-22.
- **Rejected:** any credential or address in the repo, with a fallback in code or in the image.
- **Evidence:** INTERVIEW.md §2 („Produsele pe care Unitel le vinde deja”); Q-010
- **Source:** the repo owner, 2026-12-22

## D-027 · The client appears as „Echipa Unitel”
- **Status:** approved
- **Date:** 2026-12-22
- **Rule:** In the repo, the app and the presentation the client appears as „Echipa Unitel”; the person's name is never used. The name Unitel and the product names may be used.
- **Why:** The consent received by email on 2026-12-22 (INTERVIEW.md, line „Acord”): the name Unitel and the product names may be used, the person's name may not.
- **Rejected:** the person's name or initials.
- **Evidence:** INTERVIEW.md (Acord)
- **Source:** client (email, 2026-12-22) and the repo owner, 2026-12-22

## D-028 · Production data is real; the seed has only test accounts; fixtures are anonymized real extracts
- **Status:** approved
- **Date:** 2026-12-22
- **Rule:** In production, products come only from real data: the NOD import, the export the owner uploads (D-021) and Unitel's list (D-023). The production seed creates only one test account per role (owner, operator, admin, D-015) and no made-up products. Test fixtures are small extracts of the real responses (NOD, the eMAG export, Unitel's list), anonymized: product names, EAN, PNK and part_number stay; NOD purchase prices and Unitel's prices are changed (for example, multiplied by a fixed factor), because they are confidential, and the factor itself is not written in the repo. Each fixture has a note with its source, the date of the extract and what was changed. Until Q-019 is answered, NOD fixtures hold as few products as possible and only the fields the tests need.
- **Why:** Lab 2 asks for a production seed with real data and test accounts per role; a synthetic seed shown as real does not count. The client agreed to the use of product names (D-027); purchase prices and Unitel's prices are confidential. Replaces the first answer to Q-018 (made-up seed and fixtures), which contradicted AGENTS.md §7 and TC-03.
- **Rejected:** a seed or fixtures with made-up products; real purchase prices in the repo.
- **Evidence:** Q-018, Q-019; INTERVIEW.md (Acord); AGENTS.md §7
- **Source:** the repo owner, 2026-12-22

## D-029 · A rejection can be undone; the next eligible product moves up
- **Status:** approved
- **Date:** 2026-12-27
- **Rule:** Right after someone rejects a product (on DS-web2-top or DS-web2-product), a message offers „Anulează”; the screen DS-web2-rejected also has an undo button for each rejected product. A rejection is an exclusion like the others (D-023): when someone rejects a product from the current top, the next eligible product moves up, so the top keeps 5 products when there are enough. Undoing a rejection removes it, as if it had never been made: the 90 days of D-023 no longer apply and the product returns to its place. The same data and the same rejections always give the same top (D-006). Who may reject and undo: D-031.
- **To confirm at demo:** that a rejected product is replaced at once by the next eligible one.
- **Why:** The design guardrails ask that a destructive action asks for confirmation or offers undo (`docs/design/DESIGN.md`, States); a rejection hides a product for 90 days, so a wrong click must be reversible. The repo owner, 2026-12-27, in the review of the screen list; the refill of the top also on 2026-12-27.
- **Rejected:** a rejection that cannot be undone; asking the owner to undo it.
- **Evidence:** `docs/design/registry.yaml` (DS-web2-top, DS-web2-product, DS-web2-rejected); D-023
- **Source:** the repo owner, 2026-12-27

## D-031 · Tiered roles: operator, then owner, then admin
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** Each role can do everything the role below it can. The operator sees the top, rejects products and undoes a rejection (D-023, D-029), types in and deletes a manual price from Altex or compari.ro (D-019), and confirms uncertain matches or changes a match (D-024); the operator does not see the run history (DS-web2-runs) and does not upload the eMAG export. The owner (proprietar) can do everything the operator can, uploads the eMAG export (D-021), sees the run history with its alerts (D-003, D-010) and starts a run with „Rulează acum” (D-032). The admin can do everything the owner can, plus the accounts (DS-web2-accounts). The price rules are constants in the code (D-018 – D-020), shown read-only on DS-web2-settings to every role. The navigation shows only the screens a role may open. Permissions are checked on the server for each protected route and action. `/health` is public and returns no data. Who sees the anomaly alert: D-003.
- **Why:** The review of the mocks (the repo owner, 2026-12-29): the owner works with the top too, so the owner needs the same buttons as the operator. The rules stay constants in the code, so a top stays reproducible without versioned rules (T-05).
- **Rejected:** an owner who only sees the top and the lists (D-030); rules edited in the app.
- **Evidence:** `docs/design/registry.yaml`; the mocks in `docs/design/mocks/`; D-030
- **Source:** the repo owner, 2026-12-29
- **Confirmed:** 2026-12-29

## D-032 · The owner and the admin can start a run by hand
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** Besides the automatic run (D-022), the owner and the admin can start a run (the NOD import, then the top) with „Rulează acum” on DS-web2-runs, after a confirmation. While a run is going, the button is disabled and shows „Rulare în curs…”. Every run records who started it: „automat” or „manual” with the account's email. A manual run follows the same rules as the automatic one (D-003, D-023).
- **Why:** The demo needs it: DoD-1 (the measured duration of the NOD import) and P-03 (a second run on the same data changes nothing). The repo owner, 2026-12-29.
- **Rejected:** waiting for Monday 07:00 to show a run.
- **Evidence:** `docs/REQUIREMENTS.md` (DoD-1, P-03); DS-web2-runs
- **Source:** the repo owner, 2026-12-29
- **Confirmed:** 2026-12-29

## D-033 · A rejection may carry an optional reason
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** In the reject dialog, the user may choose a reason: „Nu ne interesează categoria”, „Preț nerealist”, „Problemă cu furnizorul” or „Altul”. The reason is optional. DS-web2-rejected shows it in a „Motiv” column, with „—” when there is none. The reason changes nothing in the top or in the price.
- **Why:** The reasons collected help answer Q-013 (other exclusion rules). The repo owner, 2026-12-29.
- **Rejected:** a required reason; free text only.
- **Evidence:** DS-web2-product (the reject dialog), DS-web2-rejected; Q-013
- **Source:** the repo owner, 2026-12-29
- **Confirmed:** 2026-12-29

## D-034 · Sign-in security: lock after failed attempts, 12-character passwords, one error message
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** After 5 failed sign-in attempts in a row for the same email, sign-in for that email is locked for 15 minutes; the message says „Încearcă din nou peste 15 minute” and „Intră” is disabled. A successful sign-in resets the count. A password has at least 12 characters, checked on the server when an account is created. Wrong credentials always get the same message („Emailul sau parola nu sunt corecte.”), which does not say which field is wrong or whether the email exists.
- **Why:** Lesson from project 1 (AGENTS.md §7: rate limit on sign-in was missing). Counting per email, not per IP, so people on the same network do not lock each other out. The repo owner, 2026-12-29; the 5 attempts were proposed by the agent and approved.
- **Rejected:** a lock per IP address only; telling the user which field is wrong.
- **Evidence:** DS-web2-login, DS-web2-accounts; AGENTS.md §7
- **Source:** the repo owner, 2026-12-29
- **Confirmed:** 2026-12-29
