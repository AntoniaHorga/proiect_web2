# Matricea de trasabilitate — P51 adaptat pentru Unitel Sibiu

Surse: `docs/SCOPE.md` (scope-ul valabil, D-001 – D-012) și cerințele tehnice comune ale cursului.
Un rând devine **OK** doar cu numele testului și `fișier:linie`. Rândurile care depind de o
întrebare deschisă nu se construiesc până nu are răspuns.

Status: `TODO` · `PARTIAL` · `OK`.

## Cerințe funcționale (must)

| ID | Cerință | Status | Cod | Test | Dovadă live |
|---|---|---|---|---|---|
| M-01 | O dată pe săptămână, worker-ul preia catalogul NOD prin API: produs, EAN, stoc, preț de achiziție (acces: Q-010) | TODO | | | |
| M-02 | Compară catalogul, prin API-ul eMAG Marketplace, cu cererea de pe eMAG și cu ce vinde deja Unitel (date: Q-009) | TODO | | | |
| M-03 | Calculează prețul de vânzare și marja după regulile Unitel (valori: Q-008) | TODO | | | |
| M-04 | Afișează topul săptămânal de aproximativ 5 produse recomandate, fiecare cu motivul (scor: Q-011) | TODO | | | |

## Twist

| ID | Cerință | Status | Cod | Test | Dovadă live |
|---|---|---|---|---|---|
| T-01 | Catalog NOD anormal (de exemplu 10 produse în loc de 10.000 sau prețuri zero): topul nu se generează, se păstrează cel anterior și apare o alertă (D-003; praguri: Q-008) | TODO | | | |
| T-02 | Reguli de preț care se contrazic (adaos pe categorie sau pe interval de preț, preț minim, comision eMAG, rotunjire), aplicate într-o ordine clară, într-o funcție pură (D-004; ordinea și valorile: Q-008) | TODO | | | |
| T-03 | Potrivire întâi după EAN, apoi după codul de producător cu confirmare manuală; „X200” nu se unește cu „X200 Pro” (D-005; câmpuri: Q-012) | TODO | | | |
| T-04 | Nu se recomandă produsele pe care Unitel le vinde deja sau pe care operatorul le-a respins recent (D-006; „recent”: Q-011) | TODO | | | |
| T-05 | Fiecare recomandare are motivul scris; aceleași date dau mereu același top, în aceeași ordine (D-006) | TODO | | | |

## Cerințe tehnice ale proiectului

| ID | Cerință | Status | Cod | Test | Dovadă live |
|---|---|---|---|---|---|
| P-01 | Calculul de preț e o funcție pură (fără bază de date, rețea sau ceas) care întoarce și explicația fiecărui pas (D-004) | TODO | | | |
| P-02 | Importul NOD se procesează pe bucăți (pagini sau batch-uri), fără tot catalogul în memorie, cu durata măsurată (D-008) | TODO | | | |
| P-03 | Importul e idempotent: rulat de două ori pe aceleași date, nu schimbă nimic a doua oară | TODO | | | |
| P-04 | Istoric de preț și stoc per produs NOD, la fiecare import | TODO | | | |
| P-05 | Alertă la schimbări mari ale prețului de achiziție între două importuri (D-010; prag: Q-008) | TODO | | | |
| P-06 | Toate prețurile sunt numere întregi, în bani; altă monedă doar cu un curs datat, păstrat cu rezultatul (D-009; moneda NOD: Q-008) | TODO | | | |
| P-07 | Explicație per produs pentru preț și pentru recomandare | TODO | | | |
| P-08 | Un produs fără imagine nu se recomandă (D-007, implicit până la interviu) | TODO | | | |
| P-09 | Alerta de anomalie: banner pe pagina principală și în istoricul rulărilor, pentru proprietar și admin; operatorul vede doar că topul e cel anterior; la prima rulare, pagina spune că nu există încă un top și de ce (D-003) | TODO | | | |
| P-10 | Roluri: proprietarul editează regulile de preț; operatorul confirmă potrivirile după cod și respinge produse; adminul gestionează conturile și vede tot; verificate pe server, pe fiecare rută (D-012) | TODO | | | |

## Cerințe tehnice comune (catalogul cursului)

| ID | Cerință | Status | Cod | Test | Dovadă live |
|---|---|---|---|---|---|
| TC-01 | Setup agentic (AGENTS.md, CLAUDE.md, CONTEXT.md, registrul din `docs/agents/`); `ledger-lint.py` trece | OK | `AGENTS.md`, `docs/agents/`, `.github/workflows/ci.yml:39` | pasul CI `python3 docs/agents/tools/ledger-lint.py` | [rularea 50124298584](https://github.com/AntoniaHorga/proiect_web2/actions/runs/50124298584) |
| TC-02 | Backend cu API documentat (OpenAPI sau API.md cu exemple), înregistrat ca contract C- în `docs/agents/CONTRACTS.md` | TODO | | | |
| TC-03 | Bază de date relațională, migrări versionate, seed cu date reale, minim 6 tabele cu relații reale | TODO | | | |
| TC-04 | `docker compose up` pornește local baza de date și orice alt serviciu | PARTIAL | `docker-compose.yml`, `Dockerfile` | — (verificat manual: `/health` → 200, cu baza oprită → 503) | |
| TC-05 | Autentificare: minim 2 roluri cu permisiuni diferite, parole hash-uite (bcrypt/argon2), sesiuni sau JWT, rute protejate verificate pe server | TODO | | | |
| TC-06 | Validare pe server pentru orice input, mesaje de eroare utile, protecție la SQL injection și XSS | TODO | | | |
| TC-07 | Minim 10 teste relevante (unit + integrare), dintre care minim 4 pe regulile de business / twist | PARTIAL | `tests/` (4 teste, niciunul pe regulile de business) | `tests/health.test.ts`, `tests/env.test.ts` | |
| TC-08 | CI pe GitHub Actions: testele și `ledger-lint.py` la fiecare push | OK | `.github/workflows/ci.yml:3` (push și PR), `:37` (teste), `:39` (ledger-lint) | job-ul `check` din workflow-ul `ci` | [rularea 50124298584](https://github.com/AntoniaHorga/proiect_web2/actions/runs/50124298584) |
| TC-09 | Deploy live pe un URL public cu HTTPS (Q-005) | OK | D-017; `Dockerfile` (etapa `prod`), `docker-compose.prod.yml`, `Caddyfile`, `deploy/deploy.sh`, `.github/workflows/ci.yml:53` (`image`), `:80` (`deploy`) | job-ul `deploy` din workflow-ul `ci`, pasul `Check /health on the public URL` (`ci.yml:117`) | [rularea ci #15](https://github.com/AntoniaHorga/proiect_web2/actions/runs/51123127580) (commit `275a588`, merge PR #2): `check`, `image`, `deploy` verzi; https://unitel-recomandari.duckdns.org/health → 200 `{"status":"ok","database":"ok"}` |
| TC-10 | Repo public pe GitHub, minim 25 de commit-uri pe minim 8 zile diferite, mesaje descriptive | PARTIAL | istoricul Git | — | |
| TC-11 | README.md: ce face aplicația, rulare locală cu `docker compose up`, `.env.example`, diagramă de arhitectură, ce e gata și ce nu | PARTIAL | `README.md` (fără rulare, `.env.example`, diagramă) | — | |
| TC-12 | SUBMISSION.md cu self-check-ul Definition of Done | TODO | | | |
| TC-13 | Minim 8 decizii D- aprobate în `docs/agents/DECISIONS.md` | PARTIAL | `docs/agents/DECISIONS.md` (12 aprobate) | — (lint-ul nu rulează încă în CI) | |
| TC-14 | AI_LOG.md cu minim 10 intrări, scrise de mine | TODO | | | |
| TC-15 | Responsive și accesibil la nivel de bază: tastatură, label-uri pe inputuri, contrast (`docs/design/DESIGN.md`) | TODO | | | |
| TC-16 | Secrete doar în `.env` (în afara repo-ului), niciodată în repo sau în istoricul Git | TODO | | | |
| TC-17 | Dovada de input uman: INTERVIEW.md cu persoană, rol, dată, acord | TODO | | | |

## Definition of Done (aprobat de profesor)

| ID | Cerință | Status | Cod | Test | Dovadă live |
|---|---|---|---|---|---|
| DoD-1 | Catalogul NOD real e importat pe live prin API, în batch, cu durata măsurată | TODO | | | |
| DoD-2 | Potrivirea cu eMAG și cu produsele Unitel rulează pe date reale | TODO | | | |
| DoD-3 | Calculul de preț are minim 8 teste pe regulile reale ale Unitel, inclusiv conflicte între reguli | TODO | | | |
| DoD-4 | Un catalog anormal (fixture trunchiat) oprește generarea topului (test) | TODO | | | |
| DoD-5 | Topul săptămânal e generat pe live, fiecare produs cu explicația completă | TODO | | | |
| DoD-6 | Clientul a verificat prețul și motivul pentru 10 produse; diferențele sunt în INTERVIEW.md | TODO | | | |
