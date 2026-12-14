# Decisions — proiect_web2

<!-- graffino-agentic:begin v1 -->
> Constraints the code must obey. Status: `approved` (obey) · `proposed` (do not
> build on it) · `superseded-by <ID>` (kept to explain old code).
> Adding or changing an entry needs the user's OK (AGENTS.md → The gate).
<!-- graffino-agentic:end -->

## Index
- D-001 · P51 adapted to the client Unitel Sibiu: one supplier (NOD), scope in docs/SCOPE.md
- D-002 · The twist and the Definition of done are the ones in docs/SCOPE.md · _proposed_
- D-003 · An abnormal NOD catalog stops the weekly top · _proposed_
- D-004 · The sale price is a pure function that applies Unitel's rules in a fixed order · _proposed_
- D-005 · Products are matched by EAN, then by manufacturer code with manual confirmation · _proposed_
- D-006 · The weekly top excludes known products, explains each one and is reproducible · _proposed_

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
- **Status:** proposed
- **Date:** 2026-12-14
- **Rule:** The twist and the Definition of done of the project are the sections „Twist” and „Definition of Done” in `docs/SCOPE.md`. They replace the twist and the DoD in `docs/BRIEF.md`; SUBMISSION.md and docs/REQUIREMENTS.md are built from them.
- **Why:** The BRIEF twist and DoD need two suppliers and an export, which D-001 removed. The professor approved the adapted ones on 2026-12-14: „all good”.
- **Rejected:** the BRIEF DoD as written: items 1 and 4 (two suppliers, differential export) cannot be met after D-001.
- **Evidence:** `docs/evidence/aprobare-profesor.md` (approval 2); `docs/SCOPE.md`
- **Source:** user, 2026-12-14

## D-003 · An abnormal NOD catalog stops the weekly top
- **Status:** proposed
- **Date:** 2026-12-14
- **Rule:** When the NOD catalog is abnormal (for example 10 products instead of 10,000, or zero prices), the weekly top is not generated and the previous one stays shown. Owner (proprietar) and admin see an alert as a banner on the main page and in the run history; the operator sees only that the top shown is the previous one. On the first run, with no previous top, the page says there is no top yet and why the import was stopped, and shows no products. Thresholds: Q-008.
- **Why:** A bad supplier catalog must not produce wrong recommendations. Twist approved by the professor; the alert and the first run are the repo owner's answer to Q-015.
- **Rejected:** generating the top from the partial catalog; showing an empty top without a reason.
- **Evidence:** `docs/evidence/aprobare-profesor.md` (approval 2); `docs/SCOPE.md`; Q-015
- **Source:** user, 2026-12-14

## D-004 · The sale price is a pure function that applies Unitel's rules in a fixed order
- **Status:** proposed
- **Date:** 2026-12-14
- **Rule:** The sale price and margin come from one pure function (no database, no network, no clock) that applies Unitel's rules (adaos by category or by price range, minimum price, eMAG commission, rounding) in one explicit order; a conflict between rules is settled by that order. The function returns the explanation of each step with the result. Values and order: Q-008.
- **Why:** Twist and DoD item 3 (at least 8 tests on Unitel's real rules, conflicts included). A pure function is testable and explainable per product.
- **Rejected:** rules spread through the import or the database queries.
- **Evidence:** `docs/evidence/aprobare-profesor.md` (approval 2); `docs/SCOPE.md`
- **Source:** user, 2026-12-14

## D-005 · Products are matched by EAN, then by manufacturer code with manual confirmation
- **Status:** proposed
- **Date:** 2026-12-14
- **Rule:** A NOD product is matched to eMAG and to Unitel's products first by EAN. Without an EAN match, a match by manufacturer code is only a suggestion until it is confirmed by hand. Products are never matched by similar names: „X200” is never joined with „X200 Pro”. The fields used on each side: Q-012.
- **Why:** Twist and DoD item 2, approved by the professor. A wrong match gives a wrong price comparison and a wrong recommendation.
- **Rejected:** automatic matching by name or model similarity.
- **Evidence:** `docs/evidence/aprobare-profesor.md` (approval 2); `docs/SCOPE.md`
- **Source:** user, 2026-12-14

## D-006 · The weekly top excludes known products, explains each one and is reproducible
- **Status:** proposed
- **Date:** 2026-12-14
- **Rule:** The weekly top never includes a product Unitel already sells or one the operator rejected recently. Each recommended product has its reason written out. The same input data always gives the same top, in the same order. The score, what „recently” means and the tie-break: Q-011.
- **Why:** Twist and DoD item 5, approved by the professor. A reproducible top can be tested and checked by the client (DoD item 6).
- **Rejected:** a top that changes between runs on the same data; recommendations without a reason.
- **Evidence:** `docs/evidence/aprobare-profesor.md` (approval 2); `docs/SCOPE.md`
- **Source:** user, 2026-12-14
