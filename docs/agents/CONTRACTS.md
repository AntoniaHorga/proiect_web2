# Contracts — proiect_web2

<!-- graffino-agentic:begin v1 -->
> Promises across a boundary. **Provided:** this repo owns the contract; the text
> lives here only. **Consumed:** a link to the provider's entry plus the fields this
> repo relies on. **External:** what we rely on from a third-party service.
> Changing a provided contract is a PROPOSAL (AGENTS.md → The gate) and the plan
> lists the consumers' files too. Status: `approved` · `proposed` · `superseded-by`.
<!-- graffino-agentic:end -->

## Index
- C-001 · GET /health: status of the app and its database · provided

---

## Provided

### C-001 · GET /health: status of the app and its database
- **Status:** approved
- **Interface:** `GET /health`, public, no login (D-015), never cached. `200` with `{"status":"ok","database":"ok"}` when PostgreSQL answers `select 1` within 2 s; `503` with `{"status":"error","database":"unreachable"}` otherwise. No error details in the body.
- **Consumers:** the deploy and its smoke test (Q-005); monitoring.
- **Evidence:** `src/app/health/route.ts`; `tests/health.test.ts`
- **Confirmed:** 2026-12-22

## Consumed
None yet.

## External
None yet.
