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
- Q-002 · Which stack (language, framework, styling, package manager) does the app use?
- Q-003 · Which test runner and lint/type-check tools do we use?
- Q-004 · How do we screenshot the app (light and dark)?
- Q-005 · How is the app released and deployed, and does it have a remote?
- Q-006 · Is there a design board, Figma file or visual brief for the UI?
- Q-007 · Is the real client (an online shop in Sibiu) confirmed, and which suppliers and shop platform does it use?
- Q-008 · What are the real margin, rounding and feed-anomaly rules?

---

## Q-001 · What is the app for, who uses it, and where does it run?
- **Status:** answered 2026-12-10
- **Blocks:** AGENTS.md section 1, CONTEXT.md terms, every feature plan
- **Who answers:** the repo owner
- **Answer:** The purpose is the project brief in `docs/BRIEF.md` (P51, a supplier feed aggregator). The real client is still unconfirmed: see Q-007.
- **Recorded as:** `docs/BRIEF.md` (source of requirements, never edited)

## Q-002 · Which stack (language, framework, styling, package manager) does the app use?
- **Status:** open
- **Blocks:** AGENTS.md section 2, the install/build/run commands, the design token source
- **Who answers:** the repo owner

## Q-003 · Which test runner and lint/type-check tools do we use?
- **Status:** open
- **Blocks:** tests-first in `/build`; the Definition of done
- **Who answers:** the repo owner

## Q-004 · How do we screenshot the app (light and dark)?
- **Status:** open
- **Blocks:** step 5 of the UI procedure in `docs/design/DESIGN.md`
- **Who answers:** the repo owner, once the stack is chosen (Q-002)

## Q-005 · How is the app released and deployed, and does it have a remote?
- **Status:** open
- **Blocks:** AGENTS.md section 5
- **Who answers:** the repo owner

## Q-006 · Is there a design board, Figma file or visual brief for the UI?
- **Status:** open
- **Blocks:** design tokens in `docs/design/DESIGN.md`; the first screen mocks
- **Who answers:** the repo owner

## Q-007 · Is the real client (an online shop in Sibiu) confirmed, and which suppliers and shop platform does it use?
- **Status:** open
- **Blocks:** the real supplier feeds and fixtures, shop access, INTERVIEW.md and FEEDS.md, the Definition of done in `docs/BRIEF.md`
- **Who answers:** the repo owner, after talking to the shop

## Q-008 · What are the real margin, rounding and feed-anomaly rules?
- **Status:** open
- **Blocks:** the price function and its tests; anomaly detection; the exact meaning of „marjă” and „rotunjire comercială” in CONTEXT.md
- **Who answers:** the shop owner, in the interview (needs Q-007)
