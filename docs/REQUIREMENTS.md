# Matricea de trasabilitate — P51 adaptat pentru Unitel Sibiu

Surse: `docs/SCOPE.md` (scope-ul valabil, D-001 – D-027) și cerințele tehnice comune ale cursului.
Un rând devine **OK** doar cu numele testului și `fișier:linie`. Rândurile care depind de o
întrebare deschisă nu se construiesc până nu are răspuns.

Status: `TODO` · `PARTIAL` · `OK`.

## Cerințe funcționale (must)

| ID | Cerință | Status | Cod | Test | Dovadă live |
|---|---|---|---|---|---|
| M-01 | O dată pe săptămână, worker-ul preia catalogul NOD prin API, doar cu metodele de citire din PRODUCTS: produs, EAN, part_number, stoc, preț de achiziție (D-025) | TODO | | | |
| M-02 | Compară catalogul NOD cu exportul de oportunități eMAG încărcat de proprietar (hotness, vânzători, preț minim, comision) și cu lista produselor Unitel (D-021, D-023, D-024) | TODO | | | |
| M-03 | Calculează prețul de vânzare și adaosul după regulile Unitel (D-018, D-019, D-020) | PARTIAL | `src/domain/price.ts:74` (`computePrice`); lipsesc importul, exportul și salvarea | `tests/price.test.ts`, 15 teste | |
| M-04 | Afișează topul săptămânal de 5 produse recomandate, luni la 07:00, ordonate după hotness, vânzători și adaos în lei, fiecare cu motivul (D-022) | TODO | | | |

## Twist

| ID | Cerință | Status | Cod | Test | Dovadă live |
|---|---|---|---|---|---|
| T-01 | Catalog NOD anormal (peste 30% mai puține produse decât la importul anterior sau peste 5% prețuri zero): topul nu se generează, se păstrează cel anterior și apare o alertă (D-003; pragurile se confirmă la demo: Q-017) | TODO | | | |
| T-02 | Reguli de preț care se contrazic, aplicate într-o ordine clară, într-o funcție pură: prețul pieței − 2%, rotunjit la leu; adaosul rezultat minim 16%; fără preț de piață, adaos 20%; comisionul eMAG din export (D-018 – D-020) | PARTIAL | `src/domain/price.ts:74`; ordinea: prețul pieței (`:95`), prețul și adaosul (`:143`), pragul de 16% verificat exact (`:159`) | `tests/price.test.ts`:31 (2: piața cere un adaos sub 16%), `:65` (4b: rotunjirea coboară sub 16%), `:50` (4a: exact 16%), `:40` (3: fără plafon) | |
| T-03 | Potrivire după coduri: export ↔ lista Unitel după PNK; NOD ↔ lista Unitel după EAN sau part_number normalizat; NOD ↔ export după part_number normalizat, cu confirmare manuală la potrivirile nesigure; „X200” nu se unește cu „X200 Pro” (D-024) | TODO | | | |
| T-04 | Nu se recomandă produsele pe care Unitel le vinde deja (inclusiv cele cu `active = false`) sau pe care operatorul le-a respins în ultimele 90 de zile (D-006, D-023) | TODO | | | |
| T-05 | Fiecare recomandare are motivul scris; aceleași date dau mereu același top, în aceeași ordine (D-006) | TODO | | | |

## Cerințe tehnice ale proiectului

| ID | Cerință | Status | Cod | Test | Dovadă live |
|---|---|---|---|---|---|
| P-01 | Calculul de preț e o funcție pură (fără bază de date, rețea sau ceas) care întoarce și explicația fiecărui pas (D-018) | PARTIAL | `src/domain/price.ts:74` (fără bază de date, rețea sau ceas; pașii în `steps`) | `tests/price.test.ts`:150 (10: aceleași intrări, același rezultat), `:164` (11: explicația) | |
| P-02 | Importul NOD se procesează pe bucăți (pagini sau batch-uri), fără tot catalogul în memorie, cu durata măsurată (D-008) | TODO | | | |
| P-03 | Importul e idempotent: rulat de două ori pe aceleași date, nu schimbă nimic a doua oară | TODO | | | |
| P-04 | Istoric de preț și stoc per produs NOD, la fiecare import | TODO | | | |
| P-05 | Alertă la o schimbare a prețului de achiziție NOD de peste 15% între două importuri (D-010; pragul se confirmă la demo: Q-017) | TODO | | | |
| P-06 | Toate prețurile sunt numere întregi, în bani; altă monedă doar cu un curs datat, păstrat cu rezultatul (D-009; moneda NOD: Q-017) | PARTIAL | `src/domain/money.ts:13`, `:21` (întregi BigInt, o singură rotunjire); conversia valutară: Q-017 | `tests/price.test.ts`:139 (9: ,50 în sus), `:80` (5: TVA pe `best_sale_price`) | |
| P-07 | Explicație per produs pentru preț și pentru recomandare: pașii prețului, hotness, vânzători, stoc NOD (D-022) | PARTIAL | `src/domain/price.ts:22` (`PriceStep`); lipsesc hotness, vânzătorii, stocul și pagina | `tests/price.test.ts`:164, `:187` | |
| P-08 | Un produs fără imagine nu se recomandă (D-007, de confirmat la demo) | TODO | | | |
| P-09 | Alerta de anomalie: banner pe pagina principală și în istoricul rulărilor, pentru proprietar și admin; operatorul vede doar că topul e cel anterior; la prima rulare, pagina spune că nu există încă un top și de ce (D-003) | TODO | | | |
| P-10 | Roluri în trepte: operatorul vede topul, respinge produse și anulează o respingere, introduce și șterge prețuri de pe Altex sau compari.ro, confirmă potrivirile nesigure, fără acces la Istoric și fără upload; proprietarul poate tot ce poate operatorul, plus upload-ul exportului eMAG, Istoricul cu alertele și „Rulează acum”; adminul poate tot ce poate proprietarul, plus conturile; regulile de preț sunt doar pentru citire (constante în cod); navigarea arată doar ce poate deschide rolul; verificate pe server, pe fiecare rută și acțiune (D-031, D-032, D-029) | TODO | | | |
| P-11 | Upload-ul exportului eMAG: foaia „Oferte”, numele coloanelor pe rândul 3, datele de la rândul 5; un fișier greșit e refuzat cu mesaj clar și exportul anterior rămâne; fără export nou, topul folosește ultimul export, cu data lui afișată (D-021) | TODO | | | |
| P-12 | Lista produselor Unitel e citită o dată înainte de fiecare top; orice eroare (401, timeout, 5xx, listă goală) oprește topul, păstrează topul anterior și afișează alertă (D-023) | TODO | | | |
| P-13 | Operatorul poate introduce un preț de pe Altex sau compari.ro; prețul pieței e cel mai mic dintre acesta și `best_sale_price` × 1,21; la 0 vânzători, `best_sale_price` e doar afișat (D-019) | TODO | | | |
| P-14 | Clientul NOD apelează doar metode de citire din secțiunea PRODUCTS, niciodată o metodă care plasează comenzi (D-025) | TODO | | | |

## Cerințe tehnice comune (catalogul cursului)

| ID | Cerință | Status | Cod | Test | Dovadă live |
|---|---|---|---|---|---|
| TC-01 | Setup agentic (AGENTS.md, CLAUDE.md, CONTEXT.md, registrul din `docs/agents/`); `ledger-lint.py` trece | OK | `AGENTS.md`, `docs/agents/`, `.github/workflows/ci.yml:50` | pasul CI `python3 docs/agents/tools/ledger-lint.py` | [rularea 50124298584](https://github.com/AntoniaHorga/proiect_web2/actions/runs/50124298584) |
| TC-02 | Backend cu API documentat (OpenAPI sau API.md cu exemple), înregistrat ca contract C- în `docs/agents/CONTRACTS.md` | TODO | | | |
| TC-03 | Bază de date relațională, migrări versionate, seed cu date reale, minim 6 tabele cu relații reale. În producție, produsele vin doar din importul NOD, exportul încărcat și lista Unitel; seed-ul de producție creează doar câte un cont de test pe rol; fixture-urile sunt extrase reale anonimizate, cu notă (D-028) | TODO | | | |
| TC-04 | `docker compose up` pornește local baza de date și orice alt serviciu | PARTIAL | `docker-compose.yml`, `Dockerfile` | — (verificat manual: `/health` → 200, cu baza oprită → 503) | |
| TC-05 | Autentificare: minim 2 roluri cu permisiuni diferite, parole hash-uite (bcrypt/argon2), sesiuni sau JWT, rute protejate verificate pe server | TODO | | | |
| TC-06 | Validare pe server pentru orice input, mesaje de eroare utile, protecție la SQL injection și XSS | TODO | | | |
| TC-07 | Minim 10 teste relevante (unit + integrare), dintre care minim 4 pe regulile de business / twist | PARTIAL | `tests/` (21 de teste, 15 pe regulile de preț) | `tests/price.test.ts`, `tests/health.test.ts`, `tests/env.test.ts`, `tests/migrate.test.ts` | |
| TC-08 | CI pe GitHub Actions: testele și `ledger-lint.py` la fiecare push | OK | `.github/workflows/ci.yml:4` (push și PR), `:48` (teste), `:50` (ledger-lint) | job-ul `check` din workflow-ul `ci` | [rularea 50124298584](https://github.com/AntoniaHorga/proiect_web2/actions/runs/50124298584) |
| TC-09 | Deploy live pe un URL public cu HTTPS (Q-005) | OK | D-017; `Dockerfile` (etapa `prod`), `docker-compose.prod.yml`, `Caddyfile`, `deploy/deploy.sh`, `.github/workflows/ci.yml:53` (`image`), `:80` (`deploy`) | job-ul `deploy` din workflow-ul `ci`, pasul `Check /health on the public URL` (`ci.yml:117`) | [rularea ci #15](https://github.com/AntoniaHorga/proiect_web2/actions/runs/51123127580) (commit `275a588`, merge PR #2): `check`, `image`, `deploy` verzi; https://unitel-recomandari.duckdns.org/health → 200 `{"status":"ok","database":"ok"}` |
| TC-10 | Repo public pe GitHub, minim 25 de commit-uri pe minim 8 zile diferite, mesaje descriptive | PARTIAL | istoricul Git | — | |
| TC-11 | README.md: ce face aplicația, rulare locală cu `docker compose up`, `.env.example`, diagramă de arhitectură, ce e gata și ce nu | PARTIAL | `README.md` (fără rulare, `.env.example`, diagramă) | — | |
| TC-12 | SUBMISSION.md cu self-check-ul Definition of Done | TODO | | | |
| TC-13 | Minim 8 decizii D- aprobate în `docs/agents/DECISIONS.md` | PARTIAL | `docs/agents/DECISIONS.md` (24 aprobate) | pasul CI `python3 docs/agents/tools/ledger-lint.py` (`ci.yml:50`) | |
| TC-14 | AI_LOG.md cu minim 10 intrări, scrise de mine | TODO | | | |
| TC-15 | Responsive și accesibil la nivel de bază: tastatură, label-uri pe inputuri, contrast (`docs/design/DESIGN.md`) | TODO | | | |
| TC-16 | Secrete doar în `.env` (în afara repo-ului), niciodată în repo sau în istoricul Git (D-017, D-026) | TODO | | | |
| TC-17 | Dovada de input uman: INTERVIEW.md cu persoană, rol, dată, acord | TODO | | | |

## Definition of Done (aprobat de profesor)

| ID | Cerință | Status | Cod | Test | Dovadă live |
|---|---|---|---|---|---|
| DoD-1 | Catalogul NOD real e importat pe live prin API, în batch, cu durata măsurată | TODO | | | |
| DoD-2 | Potrivirea cu eMAG și cu produsele Unitel rulează pe date reale | TODO | | | |
| DoD-3 | Calculul de preț are minim 8 teste pe regulile reale ale Unitel, inclusiv conflicte între reguli (D-018: exemplul clientului și un produs cu adaos mare) | PARTIAL | `src/domain/price.ts:74` | `tests/price.test.ts`: 15 teste pe cifrele clientului, cu conflicte (2, 4b); regula se confirmă la demo (D-018) | |
| DoD-4 | Un catalog anormal (fixture trunchiat) oprește generarea topului (test) | TODO | | | |
| DoD-5 | Topul săptămânal e generat pe live, fiecare produs cu explicația completă | TODO | | | |
| DoD-6 | Clientul a verificat prețul și motivul pentru 10 produse; diferențele sunt în INTERVIEW.md | TODO | | | |
