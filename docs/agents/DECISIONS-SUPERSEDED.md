# Decisions superseded — proiect_web2

<!-- graffino-agentic:begin v1 -->
> Decisions that no longer apply. **Never obeyed**; read only to explain old code or a
> past choice. Each points to the entry that replaced it. `ledger-lint.py --fix`
> keeps this file in sync: superseded entries move here from `DECISIONS.md`, and
> their index lines move here from its index.
<!-- graffino-agentic:end -->

## Index
- D-012 · Role permissions: owner, operator, admin · _superseded-by D-015_

---

## D-012 · Role permissions: owner, operator, admin
- **Status:** superseded-by D-015
- **Date:** 2026-12-14
- **Rule:** The owner (proprietar) edits the price rules. The operator confirms manufacturer-code matches and rejects products. The admin manages the accounts and sees everything. Permissions are checked on the server for each route. Who sees the anomaly alert: D-003.
- **Why:** The course asks for at least 2 roles with different permissions, checked on the server; these are the BRIEF roles, with what each does in the new scope.
- **Rejected:** a single admin account; roles checked only in the UI.
- **Evidence:** `docs/SCOPE.md`; Q-013
- **Source:** user, 2026-12-14 (answers to Q-013)
