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
- Q-007 · Is the real client (an online shop in Sibiu) confirmed, and which suppliers and shop platform does it use? · _answered_
- Q-008 · What are Unitel's real pricing rules (adaos, comision eMAG, rotunjire) and the import-anomaly thresholds?
- Q-009 · What demand data does the eMAG Marketplace API give?
- Q-010 · How do we get access to the NOD and eMAG Marketplace APIs?
- Q-011 · How is the weekly top built?
- Q-012 · How is a NOD product matched to a product on eMAG?
- Q-013 · What happens to the parts of docs/BRIEF.md that docs/SCOPE.md does not name?
- Q-014 · Which Definition of done and which twist apply to the adapted project?
- Q-015 · How does the import-anomaly alert appear, and what happens when there is no previous top?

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
- **Status:** answered 2026-12-14
- **Blocks:** the real supplier data and fixtures, INTERVIEW.md, the Definition of done
- **Who answers:** the repo owner, after talking to the shop
- **Answer:** The client is Unitel Sibiu. One supplier: NOD, whose catalog is read through its API. Unitel sells on eMAG Marketplace, read through the eMAG Marketplace API. The professor approved the one-supplier version on 2026-12-14 (`docs/evidence/aprobare-profesor.md`). Source: the repo owner, 2026-12-14. The interview notes (INTERVIEW.md) are not written yet.
- **Recorded as:** D-001, `docs/SCOPE.md`

## Q-008 · What are Unitel's real pricing rules (adaos, comision eMAG, rotunjire) and the import-anomaly thresholds?
- **Status:** open
- **Blocks:** the price function and its tests; anomaly detection; the exact meaning of „marjă”, „adaos” and „rotunjire comercială” in CONTEXT.md
- **Who answers:** Unitel, in the interview
- **Known:** the sale price and the margin follow Unitel's rules: adaos, comision eMAG, rotunjire (the repo owner, 2026-12-14).
- **Unknown:** the values; what each rule depends on (category, price range, product); the order of the rules and which one wins in a conflict; whether the margin is computed before or after the eMAG commission and with or without VAT; the rounding ending and direction; any other rule (minimum price, promotions); the thresholds that make a NOD import an anomaly.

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

## Q-011 · How is the weekly top built?
- **Status:** open
- **Blocks:** the score function, its tests, the top screen
- **Who answers:** Unitel, in the interview
- **Unknown:** what makes a product recommended (demand, margin, stock, price against eMAG, other); how the criteria weigh against each other; whether products Unitel already sells are excluded or compared; how many products exactly („about 5”); ties; what the reason shown per product must say; which day the weekly run happens and whether it can be started by hand.

## Q-012 · How is a NOD product matched to a product on eMAG?
- **Status:** open
- **Blocks:** the comparison with eMAG; the score (Q-011)
- **Who answers:** the repo owner, from real NOD and eMAG data (needs Q-010)
- **Unknown:** the key (EAN, part number, name); what happens when the EAN is missing or matches several products.

## Q-013 · What happens to the parts of docs/BRIEF.md that docs/SCOPE.md does not name?
- **Status:** open
- **Blocks:** the matching parts of the plan; docs/REQUIREMENTS.md
- **Who answers:** the repo owner
- **Known:** an import anomaly stops the weekly top: it is not generated, the previous one is kept and an alert appears (the repo owner, 2026-12-14; recorded in `docs/SCOPE.md`).
- **Unknown:** category mapping supplier → shop; exclusion rules (brands, words, price under a threshold) and quality rules (no image); name/model matching with manual confirmation; streaming import of large files; prices stored as integers (bani) and currency conversion with a dated rate; alerts on large changes (purchase price up 30%); the Google Merchant feed; what each role (operator, proprietar, admin) may do.

## Q-014 · Which Definition of done and which twist apply to the adapted project?
- **Status:** open
- **Blocks:** SUBMISSION.md self-check; docs/REQUIREMENTS.md
- **Who answers:** the repo owner, with the professor if needed
- **Unknown:** the DoD in `docs/BRIEF.md` asks for 2 suppliers, a differential export that reached the shop and the owner's check of 10 prices. Which items stay, which are replaced, and what the twist is now.

## Q-015 · How does the import-anomaly alert appear, and what happens when there is no previous top?
- **Status:** open
- **Blocks:** the anomaly alert; the first weekly run
- **Who answers:** the repo owner
- **Known:** on an anomaly the weekly top is not generated, the previous one is kept and an alert appears (the repo owner, 2026-12-14).
- **Unknown:** where the alert appears (in the app, by email, other) and which roles see it; what the top screen shows when the anomaly happens on the first run and there is no previous top.
