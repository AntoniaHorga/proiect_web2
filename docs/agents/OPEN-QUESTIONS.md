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
- Q-008 · What are Unitel's real pricing rules (adaos, comision eMAG, rotunjire) and the import-anomaly thresholds?
- Q-009 · What demand data does the eMAG Marketplace API give?
- Q-010 · How do we get access to the NOD and eMAG Marketplace APIs?
- Q-011 · How is the weekly top built?
- Q-012 · How is a NOD product matched to a product on eMAG?
- Q-013 · What happens to the parts of docs/BRIEF.md that docs/SCOPE.md does not name?
- Q-014 · Which Definition of done and which twist apply to the adapted project? · _answered_
- Q-015 · How does the import-anomaly alert appear, and what happens when there is no previous top? · _answered_
- Q-016 · Which styling approach and which package manager does the app use? · _answered_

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
- **Status:** open
- **Blocks:** the price function and its tests; anomaly detection; the exact meaning of „marjă”, „adaos” and „rotunjire comercială” in CONTEXT.md
- **Who answers:** Unitel, in the interview
- **Known:** the rules are adaos by category or by price range, minimum price, eMAG commission and rounding, applied in one order in a pure function (D-004). A catalog with far fewer products or with zero prices is an anomaly (D-003).
- **Unknown:** the values; the order of the rules; whether the margin is computed before or after the eMAG commission and with or without VAT; the rounding ending and direction; any other rule (promotions); the exact thresholds that make a NOD catalog an anomaly; the currency of NOD prices (D-009); the threshold for an alert on a large purchase-price change (D-010).

## Q-009 · What demand data does the eMAG Marketplace API give?
- **Status:** open
- **Blocks:** the eMAG connector; the score (Q-011)
- **Who answers:** the repo owner, from the eMAG Marketplace API documentation and Unitel's account
- **Unknown:** which fields measure demand on eMAG, for products Unitel already sells and for products it does not sell yet; what „what Unitel already sells” is read from (its own offers on eMAG?); the API terms of use and rate limits.

## Q-010 · How do we get access to the NOD and eMAG Marketplace APIs?
- **Status:** open
- **Blocks:** both connectors; real fixtures; the import on the live server
- **Who answers:** Unitel (credentials, NOD account), the repo owner (documentation)
- **Unknown:** who gives the credentials and when; NOD API documentation, format and limits; whether eMAG has a test environment; whether we may store their data (catalog, prices) in our database and use it as seed. Credentials go only in the server environment, never in the repo.
- **Confirmed:** 2026-12-14

## Q-011 · How is the weekly top built?
- **Status:** open
- **Blocks:** the score function, its tests, the top screen
- **Who answers:** Unitel, in the interview
- **Known:** products Unitel already sells and products the operator rejected recently are excluded; each product has a written reason; the same data always gives the same top (D-006).
- **Unknown:** what makes a product recommended (demand, margin, stock, price against eMAG, other); how the criteria weigh against each other; what „rejected recently” means (how long); how many products exactly („about 5”); ties; what the reason shown per product must say; which day the weekly run happens and whether it can be started by hand.
- **Confirmed:** 2026-12-14

## Q-012 · How is a NOD product matched to a product on eMAG?
- **Status:** open
- **Blocks:** the comparison with eMAG; the score (Q-011)
- **Who answers:** the repo owner, from real NOD and eMAG data (needs Q-010)
- **Known:** first by EAN, then by manufacturer code with manual confirmation; never by name (D-005). The operator confirms a manufacturer-code match (D-012).
- **Unknown:** which field holds the EAN and the manufacturer code in NOD and in eMAG; what happens when one EAN matches several products.

## Q-013 · What happens to the parts of docs/BRIEF.md that docs/SCOPE.md does not name?
- **Status:** open
- **Blocks:** category mapping; the exclusion rules
- **Who answers:** Unitel, in the interview
- **Known:** anomaly (D-003); matching (D-005); a product without an image is not recommended, by default until the interview (D-007); import in chunks (D-008); prices in bani, other currencies only with a dated rate (D-009); alerts on large purchase-price changes (D-010); no Google Merchant feed (D-011); role permissions (D-012). Answers from the repo owner, 2026-12-14.
- **Unknown:** category mapping NOD → Unitel or eMAG; the other exclusion rules (brands, words, price under a threshold); whether the „no image” default stays after the interview. NOD's currency and the price-change alert threshold moved to Q-008.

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
