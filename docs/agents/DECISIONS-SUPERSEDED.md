# Decisions superseded — proiect_web2

<!-- graffino-agentic:begin v1 -->
> Decisions that no longer apply. **Never obeyed**; read only to explain old code or a
> past choice. Each points to the entry that replaced it. `ledger-lint.py --fix`
> keeps this file in sync: superseded entries move here from `DECISIONS.md`, and
> their index lines move here from its index.
<!-- graffino-agentic:end -->

## Index
- D-012 · Role permissions: owner, operator, admin · _superseded-by D-015_
- D-004 · The sale price is a pure function that applies Unitel's rules in a fixed order · _superseded-by D-018_
- D-005 · Products are matched by EAN, then by manufacturer code with manual confirmation · _superseded-by D-024_
- D-015 · Role permissions: owner, operator, admin; /health is public · _superseded-by D-030_
- D-030 · Role permissions per screen; the price rules are read-only · _superseded-by D-031_

---

## D-012 · Role permissions: owner, operator, admin
- **Status:** superseded-by D-015
- **Date:** 2026-12-14
- **Rule:** The owner (proprietar) edits the price rules. The operator confirms manufacturer-code matches and rejects products. The admin manages the accounts and sees everything. Permissions are checked on the server for each route. Who sees the anomaly alert: D-003.
- **Why:** The course asks for at least 2 roles with different permissions, checked on the server; these are the BRIEF roles, with what each does in the new scope.
- **Rejected:** a single admin account; roles checked only in the UI.
- **Evidence:** `docs/SCOPE.md`; Q-013
- **Source:** user, 2026-12-14 (answers to Q-013)

## D-004 · The sale price is a pure function that applies Unitel's rules in a fixed order
- **Status:** superseded-by D-018
- **Date:** 2026-12-14
- **Rule:** The sale price and margin come from one pure function (no database, no network, no clock) that applies Unitel's rules (adaos by category or by price range, minimum price, eMAG commission, rounding) in one explicit order; a conflict between rules is settled by that order. The function returns the explanation of each step with the result. Values and order: Q-008.
- **Why:** Twist and DoD item 3 (at least 8 tests on Unitel's real rules, conflicts included). A pure function is testable and explainable per product.
- **Rejected:** rules spread through the import or the database queries.
- **Evidence:** `docs/evidence/aprobare-profesor.md` (approval 2); `docs/SCOPE.md`
- **Source:** user, 2026-12-14

## D-005 · Products are matched by EAN, then by manufacturer code with manual confirmation
- **Status:** superseded-by D-024
- **Date:** 2026-12-14
- **Rule:** A NOD product is matched to eMAG and to Unitel's products first by EAN. Without an EAN match, a match by manufacturer code is only a suggestion until it is confirmed by hand. Products are never matched by similar names: „X200” is never joined with „X200 Pro”. The fields used on each side: Q-012.
- **Why:** Twist and DoD item 2, approved by the professor. A wrong match gives a wrong price comparison and a wrong recommendation.
- **Rejected:** automatic matching by name or model similarity.
- **Evidence:** `docs/evidence/aprobare-profesor.md` (approval 2); `docs/SCOPE.md`
- **Source:** user, 2026-12-14

## D-015 · Role permissions: owner, operator, admin; /health is public
- **Status:** superseded-by D-030
- **Date:** 2026-12-14
- **Rule:** The owner (proprietar) uploads the eMAG opportunities export (D-021) and edits the price rules. The operator types in prices found on Altex or compari.ro (D-019), confirms uncertain matches (D-024) and rejects products (D-023). The admin can do everything, accounts included. Permissions are checked on the server for each protected route. `/health` is public and returns no data. Who sees the anomaly alert: D-003.
- **Why:** D-012, with one change: `/health` must answer without a login (monitoring, smoke test). It returns only the status of the app and the database. Changed on 2026-12-22 after the interview: the export upload (D-021) and the manual market price (D-019) are new actions; the repo owner assigned them.
- **Rejected:** a single admin account; roles checked only in the UI; `/health` behind a login.
- **Evidence:** `docs/SCOPE.md`; Q-013; plan „Scheletul aplicației, /health și CI” (2026-12-14); INTERVIEW.md §2
- **Source:** user, 2026-12-14; changed 2026-12-22

## D-030 · Role permissions per screen; the price rules are read-only
- **Status:** superseded-by D-031
- **Date:** 2026-12-27
- **Rule:** The owner (proprietar) uploads the eMAG export (D-021) and sees every screen except Conturi; the price rules are constants in the code (D-018 – D-020), shown read-only on DS-web2-settings, and nobody edits them in the app. The operator types in prices found on Altex or compari.ro (D-019), confirms uncertain matches (D-024), rejects products (D-023) and undoes a rejection (D-029); the operator has no access to the run history (DS-web2-runs, D-003). The admin can do everything, accounts included (DS-web2-accounts). The navigation shows only the screens a role may open. Permissions are checked on the server for each protected route and action. `/health` is public and returns no data. Who sees the anomaly alert: D-003.
- **Why:** D-015, changed in the review of the screen list (the repo owner, 2026-12-27): the rules stay constants in the code, so a top stays reproducible without versioned rules (T-05); the run history holds the anomaly alerts, which the operator does not see (D-003); undo of a rejection is new (D-029).
- **Rejected:** rules edited by the owner and stored with versions (more data and code for no need the client stated); the operator seeing the run history.
- **Evidence:** `docs/design/registry.yaml`; D-015; D-003
- **Source:** the repo owner, 2026-12-27
