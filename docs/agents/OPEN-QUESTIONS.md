# Open questions — proiect_web2

<!-- graffino-agentic:begin v1 -->
> Unknowns. Work that depends on an open question is out of scope until it is
> answered. Only the user answers; an agent never answers by guessing. An agent may
> write a `Proposed answer` the evidence supports; the question stays
> `investigating` until the user confirms it.
> Answered entries stay, with the answer and date, and usually become a D- or PATTERN-.
<!-- graffino-agentic:end -->

## Index
- Q-001 · What is the app for, who uses it, and where does it run? · _answered_
- Q-002 · Which stack (language, framework, styling, package manager) does the app use? · _answered_
- Q-003 · Which test runner and lint/type-check tools do we use? · _answered_
- Q-004 · How do we screenshot the app (light and dark)? · _answered_
- Q-005 · How is the app released and deployed, and does it have a remote? · _answered_
- Q-006 · Is there a design board, Figma file or visual brief for the UI? · _answered_
- Q-007 · Is the real client (an online shop in Sibiu) confirmed, and which suppliers and shop platform does it use? · _answered_
- Q-008 · What are Unitel's real pricing rules (adaos, comision eMAG, rotunjire) and the import-anomaly thresholds? · _answered_
- Q-009 · What demand data does the eMAG Marketplace API give? · _answered_
- Q-010 · How do we get access to the NOD and eMAG Marketplace APIs? · _answered_
- Q-011 · How is the weekly top built? · _answered_
- Q-012 · How is a NOD product matched to a product on eMAG? · _answered_
- Q-013 · What happens to the parts of docs/BRIEF.md that docs/SCOPE.md does not name?
- Q-014 · Which Definition of done and which twist apply to the adapted project? · _answered_
- Q-015 · How does the import-anomaly alert appear, and what happens when there is no previous top? · _answered_
- Q-016 · Which styling approach and which package manager does the app use? · _answered_
- Q-017 · What are the import-anomaly thresholds, the price-alert threshold and NOD's currency?
- Q-018 · May the app keep NOD's and Unitel's data, and what do the seed and the fixtures use? · _answered_
- Q-019 · May extracts of NOD's data be published in a public repo?
- Q-020 · Is the eMAG opportunities export one search or the whole panel?

---

## Q-001 · What is the app for, who uses it, and where does it run?
- **Status:** answered 2026-12-10
- **Blocks:** AGENTS.md section 1, CONTEXT.md terms, every feature plan
- **Who answers:** the repo owner
- **Answer:** The purpose is the project brief in `docs/BRIEF.md` (P51, a supplier feed aggregator). The real client is still unconfirmed: see Q-007.
- **Recorded as:** `docs/BRIEF.md` (source of requirements, never edited)

## Q-002 · Which stack (language, framework, styling, package manager) does the app use?
- **Status:** answered 2026-12-14
- **Blocks:** AGENTS.md section 2, the install/build/run commands, the design token source
- **Who answers:** the repo owner
- **Answer:** Next.js + TypeScript, Drizzle ORM, PostgreSQL 16; a separate Node worker in the same repo. Styling and package manager not chosen yet: Q-016. Source: the repo owner, 2026-12-14.
- **Recorded as:** D-013 (proposed)
- **Confirmed:** 2026-12-14

## Q-003 · Which test runner and lint/type-check tools do we use?
- **Status:** answered 2026-12-14
- **Blocks:** tests-first in `/build`; the Definition of done
- **Who answers:** the repo owner
- **Answer:** Vitest with a real PostgreSQL in Docker; Playwright for end-to-end tests; ESLint, Prettier and the TypeScript type-check. Source: the repo owner, 2026-12-14.
- **Recorded as:** D-014 (proposed)
- **Confirmed:** 2026-12-14

## Q-004 · How do we screenshot the app (light and dark)?
- **Status:** answered 2026-12-14
- **Blocks:** step 5 of the UI procedure in `docs/design/DESIGN.md`
- **Who answers:** the repo owner, once the stack is chosen (Q-002)
- **Answer:** Playwright. Source: the repo owner, 2026-12-14.
- **Recorded as:** D-014 (proposed)
- **Confirmed:** 2026-12-14

## Q-005 · How is the app released and deployed, and does it have a remote?
- **Status:** answered 2026-12-22
- **Blocks:** AGENTS.md section 5
- **Who answers:** the repo owner
- **Answer:** An AWS Lightsail server (Ubuntu 24.04, eu-north-1, 2 GB RAM, static IP), with Docker and Docker Compose, firewall open only on 22, 80 and 443; domain unitel-recomandari.duckdns.org. Automatic deploy from main through GitHub Actions, the image in ghcr.io. Remote: GitHub. Source: the repo owner, 2026-12-22.
- **Recorded as:** D-017

## Q-006 · Is there a design board, Figma file or visual brief for the UI?
- **Status:** answered 2026-12-14
- **Blocks:** design tokens in `docs/design/DESIGN.md`; the first screen mocks
- **Who answers:** the repo owner
- **Answer:** No external design (no board, no Figma file). The UI follows `docs/design/DESIGN.md`. Source: the repo owner, 2026-12-14.
- **Recorded as:** `docs/design/DESIGN.md`
- **Confirmed:** 2026-12-14

## Q-007 · Is the real client (an online shop in Sibiu) confirmed, and which suppliers and shop platform does it use?
- **Status:** answered 2026-12-14
- **Blocks:** the real supplier data and fixtures, INTERVIEW.md, the Definition of done
- **Who answers:** the repo owner, after talking to the shop
- **Answer:** The client is Unitel Sibiu. One supplier: NOD, whose catalog is read through its API. Unitel sells on eMAG Marketplace, read through the eMAG Marketplace API. The professor approved the one-supplier version on 2026-12-14 (`docs/evidence/aprobare-profesor.md`). Source: the repo owner, 2026-12-14. The interview notes (INTERVIEW.md) are not written yet.
- **Recorded as:** D-001, `docs/SCOPE.md`

## Q-008 · What are Unitel's real pricing rules (adaos, comision eMAG, rotunjire) and the import-anomaly thresholds?
- **Status:** answered 2026-12-22
- **Blocks:** the price function and its tests; the exact meaning of „adaos”, „marjă” and „rotunjire comercială” in CONTEXT.md
- **Who answers:** Unitel, in the interview
- **Answer:** The price follows the market price: market price − 2%, rounded to a whole leu (,50 up); the adaos that results must be at least 16%, with no cap; with no market price, the adaos is 20%. Order: NOD price (without VAT) × 1.21 × (1 + adaos) × (1 + eMAG commission). The market price is the lowest of the eMAG export's minimum price (+ 21% VAT) and a price typed in from Altex or compari.ro. The commission comes from the export, per product, 18% when missing. Source: the client by email (INTERVIEW.md §2) and the repo owner, 2026-12-22. The anomaly thresholds, the price-alert threshold and NOD's currency moved to Q-017.
- **Recorded as:** D-018, D-019, D-020

## Q-009 · What demand data does the eMAG Marketplace API give?
- **Status:** answered 2026-12-22
- **Blocks:** the eMAG data; the top (D-022)
- **Who answers:** the repo owner, from the eMAG Marketplace API documentation and Unitel's account
- **Answer:** None that the app uses: the opportunities (hotness, sellers, minimum price, commission) are not in the eMAG API. The owner uploads the export of the opportunities panel. What Unitel already sells comes from a read-only list on Unitel's own site. Source: the client by email (INTERVIEW.md §2), 2026-12-22.
- **Recorded as:** D-021, D-023

## Q-010 · How do we get access to the NOD and eMAG Marketplace APIs?
- **Status:** answered 2026-12-22
- **Blocks:** the NOD import; Unitel's list; real fixtures; the import on the live server
- **Who answers:** Unitel (credentials, NOD account), the repo owner (documentation)
- **Answer:** NOD: an API key that may only read products, through the methods in the PRODUCTS section. Unitel: a read-only address with its own key. eMAG: no API access is needed; the server's IP is registered anyway. Credentials go only in `.env`. Whether we may store the data: Q-018. Source: the client by email (INTERVIEW.md §2) and the repo owner, 2026-12-22.
- **Recorded as:** D-021, D-025, D-026

## Q-011 · How is the weekly top built?
- **Status:** answered 2026-12-22
- **Blocks:** the top function, its tests, the top screen
- **Who answers:** Unitel, in the interview
- **Answer:** Order by hotness (Super Hot, Hot, Standard), then sellers (0 before 1; from 2 up a product never enters), then the larger adaos in lei. A rejected product stays out for 90 days. Defaults from the repo owner, to confirm at the demo: 5 products; every Monday at 07:00 (Europe/Bucharest); the reason holds the price steps, hotness, sellers and NOD stock. Source: the client by email (INTERVIEW.md §2) and the repo owner, 2026-12-22.
- **Recorded as:** D-022, D-023

## Q-012 · How is a NOD product matched to a product on eMAG?
- **Status:** answered 2026-12-22
- **Blocks:** the matching; the top (D-022)
- **Who answers:** the repo owner, from real NOD and eMAG data (needs Q-010)
- **Answer:** The eMAG export has `part_number` and `part_number_key` (PNK), no EAN. Unitel's list has PNK, part_number and EAN. Export ↔ Unitel by PNK; NOD ↔ Unitel by EAN or normalized part_number; NOD ↔ export by normalized part_number, with manual confirmation when uncertain. NOD's own field names are checked on real data. Source: the client by email (INTERVIEW.md §2) and the repo owner, 2026-12-22.
- **Recorded as:** D-024

## Q-013 · What happens to the parts of docs/BRIEF.md that docs/SCOPE.md does not name?
- **Status:** open
- **Blocks:** the other exclusion rules
- **Who answers:** Unitel, at the demo
- **Known:** anomaly (D-003); matching (D-024); a product without an image is not recommended, still the default after the interview, to confirm at the demo (D-007); import in chunks (D-008); prices in bani (D-009); alerts on large purchase-price changes (D-010); no Google Merchant feed (D-011); role permissions (D-031). The optional reasons of rejections are collected (D-033). No category mapping is needed: neither the adaos (D-018) nor the commission (D-020) depends on the category.
- **Unknown:** other exclusion rules (brands, words, price under a threshold).

## Q-014 · Which Definition of done and which twist apply to the adapted project?
- **Status:** answered 2026-12-14
- **Blocks:** SUBMISSION.md self-check; docs/REQUIREMENTS.md
- **Who answers:** the repo owner, with the professor if needed
- **Unknown:** the DoD in `docs/BRIEF.md` asks for 2 suppliers, a differential export that reached the shop and the owner's check of 10 prices. Which items stay, which are replaced, and what the twist is now.
- **Answer:** the twist and the DoD in `docs/SCOPE.md`, approved by the professor on 2026-12-14 („all good”, `docs/evidence/aprobare-profesor.md`).
- **Recorded as:** D-002 (proposed), `docs/SCOPE.md`

## Q-015 · How does the import-anomaly alert appear, and what happens when there is no previous top?
- **Status:** answered 2026-12-14
- **Blocks:** the anomaly alert; the first weekly run
- **Who answers:** the repo owner
- **Known:** on an anomaly the weekly top is not generated, the previous one is kept and an alert appears (the repo owner, 2026-12-14).
- **Answer:** the alert is a banner on the main page and an entry in the run history, seen by owner (proprietar) and admin; the operator sees only that the top shown is the previous one. On the first run with no previous top, the page says there is no top yet and why the import was stopped, with no products shown. Source: the repo owner, 2026-12-14.
- **Recorded as:** D-003 (proposed), `docs/SCOPE.md`

## Q-016 · Which styling approach and which package manager does the app use?
- **Status:** answered 2026-12-14
- **Blocks:** the design token source in code (`docs/design/DESIGN.md`); the install command, the lock file and the CI cache
- **Who answers:** the repo owner
- **Known:** package manager npm; Node 26 LTS for the app, Docker and CI (the repo owner, 2026-12-17; first Node 22, on 2026-12-14).
- **Answer:** Tailwind CSS, as in the previous project; npm; Node 26 LTS (changed from Node 22 on 2026-12-17). Source: the repo owner.
- **Recorded as:** D-016 (proposed), `docs/design/DESIGN.md`

## Q-017 · What are the import-anomaly thresholds, the price-alert threshold and NOD's currency?
- **Status:** open
- **Blocks:** anomaly detection (D-003); the purchase-price alert (D-010); currency conversion (D-009)
- **Who answers:** the repo owner, from real NOD data; Unitel, at the demo
- **Known:** defaults from the repo owner, 2026-12-22, to confirm at the demo: a catalog is abnormal with more than 30% fewer products than the previous import or more than 5% zero prices (D-003); an alert when a NOD price changes by more than 15% (D-010). The client's example is in lei.
- **Unknown:** NOD's currency, checked on real data.
- **Confirmed:** 2026-12-27

## Q-018 · May the app keep NOD's and Unitel's data, and what do the seed and the fixtures use?
- **Status:** answered 2026-12-22
- **Blocks:** the database schema; the seed; the test fixtures
- **Who answers:** the repo owner
- **Answer:** NOD's and Unitel's data are kept in the app's database. In production, products come only from the real data (NOD import, uploaded export, Unitel's list); the production seed creates only one test account per role. Test fixtures are small anonymized extracts of the real responses: names and codes stay, NOD purchase prices and Unitel's prices are changed. Source: the repo owner, 2026-12-22 (first answered with made-up seed and fixtures, corrected the same day).
- **Recorded as:** D-028

## Q-019 · May extracts of NOD's data be published in a public repo?
- **Status:** open
- **Blocks:** the first NOD test fixtures (D-028)
- **Who answers:** the repo owner, from NOD's documentation and with the client
- **Known:** the client agreed to the use of product names (D-027); NOD purchase prices are changed in fixtures and the factor is not in the repo (D-028). Until this is answered, NOD fixtures hold as few products as possible and only the fields the tests need (the repo owner, 2026-12-22).
- **Unknown:** whether NOD's terms allow publishing extracts of its catalog (names, codes, stock) in a public repository.

## Q-020 · Is the eMAG opportunities export one search or the whole panel?
- **Status:** open
- **Blocks:** how many exports are active at once (D-021); how a product found in two exports is read; the DS-web2-export screen
- **Who answers:** Unitel (the repo owner asks the client)
- **Known:** the client's sample export covers a single search („Arduino”, 100 products), so several files may be uploaded each week. Provisional, from the repo owner (2026-12-29): the DS-web2-export mock allows several active exports at the same time, and when a product appears in two of them, the newest export counts. Also provisional (the repo owner, 2026-12-29): an export older than 14 days is no longer used; it stays in the list, greyed out and marked „Expirat”, and is left out of the count of unique products; a warning appears when the newest export is older than 7 days.
- **Unknown:** whether the panel can export all opportunities at once, or only one search per file; how many files a week the client would upload; when an export stops being used.
