# AGENTS.md — proiect_web2

<!-- graffino-agentic:begin v1 -->
## How we work here

**Before any work:** `git fetch --all --prune`, then `git pull --ff-only`. Stop on a
non-fast-forward or on uncommitted changes you did not make.

**Always load** (indexes; open the entry, or its topic file, before you rely on it):
`docs/agents/DECISIONS.md`, `docs/agents/PATTERNS.md`,
`docs/agents/CONTRACTS.md`, `docs/agents/OPEN-QUESTIONS.md`, `CONTEXT.md`, `docs/SCOPE.md`.

**Load on demand:**

| When | Load |
|---|---|
| You rely on an entry | the entry, or its topic file under `docs/agents/<kind>/` |
| Structural work | `docs/agents/ARCHITECTURE.md` |
| Old code or a past decision needs explaining | `docs/agents/DECISIONS-SUPERSEDED.md`, `PATTERNS-SUPERSEDED.md` (never obeyed) |
| UI work | `docs/design/DESIGN.md`, `docs/design/registry.yaml` |
| Course rules: common technical requirements, fixed-name deliverables, gates, security checklist | `docs/course/README.md`, then the file it points to |

**Flow:** a change to more than a few lines, or one with a design choice, starts with
`/plan`. The approved plan runs with `/build`. Small fixes go straight to build, with
tests first where tests exist.

### The gate
Ask yourself: **does this change something already approved?**
- **Do, then report:** add a `candidate` pattern; add or answer an open question
  (only with an answer the user gave); write a `Proposed answer` the evidence
  supports (the question stays `investigating` until the user confirms it); fix a
  typo, link or moved path; code that follows the approved entries.
- **Propose and wait:** change, supersede or delete an `approved` pattern or
  decision; promote `candidate → approved`; add a decision; code that contradicts an
  entry. Use this shape, then stop:

```text
PROPOSAL: <add-decision | change | supersede | promote | delete>
- Existing: <ID and what it says, or "none">
- Proposed: <the new rule>
- Why now: <what changed>
- Impact: <files that follow the old rule>
- If approved: <old ID> → superseded-by <new ID> (kept, not deleted)
```
Before you propose, check `docs/agents/REJECTED.md`: never re-propose a rejected item
without new evidence. A rejected proposal is added there with the reason.

### Hard rules
- Build only from `approved` entries. Unanswered means out of scope: record a Q-,
  never invent a value, a requirement or a behaviour.
- Add nothing nobody asked for. Note it as a suggestion instead.
- Build the smallest change that meets the approved criteria, reusing existing code.
  A new abstraction, dependency, configuration option, extension point or broad
  refactor needs a concrete reason today. Never at the cost of tests or error handling.
- Tests first where the repo has tests. Never change what an existing test asserts
  to make code pass; an assertion you think is wrong goes to the user.
- Never write a secret, token, password or personal data into a file, commit or log.
- Never push, tag, release, or deploy without the user's go for that action.
- When you cite past work, label the intent: **replicate** (only for an `approved`
  pattern) or **for awareness only**. History is not a template.
- The code wins over any document. When they disagree, say so and fix the document.
- Report honestly: a failed check is reported with its output; a skipped step is
  named with its reason.

### Ledger rules
- IDs are one sequence per kind in this repo: `D-`, `PATTERN-`, `C-`, `Q-`. Never renumber.
- A provided contract (C-) lives here only; consumers link to it. Changing one is a
  PROPOSAL, and the plan names the consumer files too.
- Superseded entries stay (`status: superseded-by <ID>`) so old code stays explainable.
  Their index lines live in `DECISIONS-SUPERSEDED.md` / `PATTERNS-SUPERSEDED.md`, not
  in the always-loaded indexes; the lint (`--fix`) moves them.
- After any ledger change: `python3 docs/agents/tools/ledger-lint.py --fix` (next free
  ID: `--next D`). It must pass.
- **Confirmed:** when the user confirms an entry in a plan, set `- **Confirmed:** <date>`
  on it. Any edit to an entry removes its Confirmed line.
- A new reusable practice becomes a `candidate` pattern in the same session.
- A settled constraint becomes a decision PROPOSAL in the same session.
<!-- graffino-agentic:end -->

## 1. What this repo is
Project P51, adapted for the client Unitel Sibiu (Q-007, D-001): once a week the app
reads the NOD catalog, compares it with eMAG Marketplace and shows a top of recommended
products, each with its reason. Today the code is a skeleton: `GET /health` and CI.

- **Scope:** `docs/SCOPE.md` is the valid scope and wins over `docs/BRIEF.md`.
- **Original sheet:** `docs/BRIEF.md`. Never edit it.
- **Course rules:** `docs/course/` (how the project is graded). Local only and ignored by
  git: never commit, quote or publish it. Order when sources disagree: the professor's
  approval in `docs/evidence/` and `docs/SCOPE.md`, then Lab 2, the catalog, Lab 1.

## 2. Stack and commands
Next.js + TypeScript, Drizzle, PostgreSQL 16 (D-013); Node 26, npm. Checks: D-014.

```bash
cp .env.example .env            # once; fill in the values
docker compose up               # PostgreSQL + the web app on http://localhost:3000
npm ci                          # install (Node 26)
npm run typecheck               # TypeScript
npm run lint                    # ESLint
npm run format:check            # Prettier (npm run format to fix)
npm test                        # Vitest; needs PostgreSQL up (docker compose up db)
python3 docs/agents/tools/ledger-lint.py
# screenshot: Playwright (D-014), set up with the first screen
```

## 3. Layout
- `src/app/` — Next.js routes (`health/route.ts` is `GET /health`).
- `src/server/` — server-only code: configuration (`env.ts`) and the database (`db/`).
- `tests/` — Vitest tests; the integration ones run on a real PostgreSQL.
- `docs/agents/` — the knowledge ledger (decisions, patterns, contracts, questions, architecture).
- `docs/design/` — design guardrails, the screen registry, mocks and screenshots.
- `.claude/` — the `/plan` and `/build` skills and the planner and builder agents.

## 4. Rules for this repo
- Course deliverables have fixed names: `README.md`, `SUBMISSION.md`, `AI_LOG.md`,
  `INTERVIEW.md` in the root, `docs/REQUIREMENTS.md`. Never rename them.
- The agent never writes the interview answers, the client's data, `AI_LOG.md`,
  `RESPONSE.md` or an OK row in `SUBMISSION.md` without proof (`docs/course/`, Lab 2).

## 5. Release
Production: https://unitel-recomandari.duckdns.org on AWS Lightsail (D-017). Every push to
`main` that passes CI builds the image, publishes it to ghcr.io and deploys it over SSH;
rollback is the `ci` workflow run by hand with a SHA. Steps and setup: `docs/DEPLOY.md`.
Nothing is pushed, merged, tagged or deployed without the user's go.

## 6. Definition of done
- `npm test` passes (on a real PostgreSQL).
- `npm run typecheck`, `npm run lint` and `npm run format:check` pass.
- CI is green on the branch (`.github/workflows/ci.yml`).
- Screenshots of every changed screen, light and dark, compared with `docs/design/DESIGN.md`.
- New practices recorded as candidate patterns; open points recorded as Q- entries.

## 7. Lecții din Proiectul I
From my previous project, [proiect_web1](https://github.com/AntoniaHorga/proiect_web1)
(local clone: `../proiect_web1`).

**Keep:**
- The main page answers the client's question from INTERVIEW.md, in the same words.
- Every business rule points to a quote from the interview.
- Real data is documented with source, date, hash and its anomalies; each anomaly has a rule and a test.
- The twist is visible to the user: an explanation per product and a history of the runs.
- Money in bani, as integers (D-009).
- Tests on real fixtures, written before the code: small extracts of the real NOD, export and Unitel
  responses, with names and codes kept and purchase and Unitel prices changed; each with a note on its
  source, date and changes (D-028). In production, products come only from real data; the seed adds
  only one test account per role.
- Security as in P1: bcrypt cost 12; the session token stored as a hash; cookie httpOnly,
  secure, sameSite; the role checked on the server for every action (D-015).
- Light and dark theme; screenshots at desktop width and at 360 px.
- Every view can be reproduced from its URL.
- One PR per feature.

**Fix:**
- Rate limit on login and registration.
- A Content Security Policy.
- A clean `npm audit`.
- Steady commits, not bunched at the end.
- The twist applied literally, as written in `docs/SCOPE.md`.
- The demo video.

**Reference code:** authentication, sessions, role guards and the money utilities in
proiect_web1 are **for awareness only**: read them, adapt them to this project's decisions,
never copy them as they are. Code reused from there becomes a `candidate` pattern.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
