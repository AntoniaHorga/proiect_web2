# Scope — P51 adaptat pentru Unitel Sibiu

Acesta e scope-ul valabil al proiectului. Unde nu se potrivește cu `docs/BRIEF.md`,
are prioritate documentul acesta. `docs/BRIEF.md` rămâne neschimbat, ca fișa originală.

- **Deciziile:** D-001 (adaptarea), D-002 (twist-ul și Definition of Done), D-003 – D-027 (`docs/agents/DECISIONS.md`)
- **Aprobările profesorului:** 2026-12-14, `docs/evidence/aprobare-profesor.md`: adaptarea
  temei („E ok si 1 furnizor. Poate fi modificat dupa sugestiile tale si după cerințele lor.”)
  și, separat, twist-ul și Definition of Done de mai jos („all good”).
- **Clientul:** Unitel Sibiu (Q-007), în proiect „Echipa Unitel” (D-027). Interviul și răspunsurile pe email: `INTERVIEW.md`.
  Regulile marcate „de confirmat la demo” în registru se verifică cu clientul la demo.

## Ce face aplicația

O dată pe săptămână, aplicația:

1. preia prin API catalogul NOD: produs, EAN, part_number, stoc, preț de achiziție (doar citire, D-025);
2. îl compară cu exportul de oportunități eMAG încărcat de proprietar (hotness, vânzători,
   preț minim, comision; D-021) și cu lista produselor pe care Unitel le vinde deja (D-023);
3. calculează prețul de vânzare și adaosul după regulile Unitel (D-018 – D-020);
4. afișează un top de 5 produse recomandate, fiecare cu motivul (D-022).

## Twist (aprobat de profesor)

- Catalog NOD anormal (de exemplu 10 produse în loc de 10.000 sau prețuri zero): topul nu
  se generează, se păstrează cel anterior și apare o alertă.
- Reguli de preț care se contrazic, aplicate într-o ordine clară, într-o funcție pură (D-018):
  prețul pieței cere un preț mai mic, adaosul minim de 16% cere unul mai mare, iar rotunjirea
  la leu poate coborî adaosul sub prag. Ordinea: prețul pieței − 2%, rotunjit; din el, adaosul
  (cu TVA și comisionul eMAG al produsului); sub 16%, produsul nu se recomandă; fără preț de
  piață, adaos 20%.
- Potrivire sigură, după coduri, niciodată după nume (D-024): exportul eMAG cu lista Unitel
  după PNK; NOD cu lista Unitel după EAN sau part_number normalizat; NOD cu exportul după
  part_number normalizat, cu confirmare manuală la potrivirile nesigure; „X200” nu se unește
  cu „X200 Pro”.
- Nu se recomandă produsele pe care Unitel le vinde deja (inclusiv cele inactive) sau pe care
  operatorul le-a respins în ultimele 90 de zile (D-023).
- Fiecare recomandare are motivul scris, iar aceleași date dau mereu același top.

## Definition of Done (aprobat de profesor)

1. Catalogul NOD real e importat pe live prin API, în batch, cu durata măsurată.
2. Potrivirea cu eMAG și cu produsele Unitel rulează pe date reale.
3. Calculul de preț are minim 8 teste pe regulile reale ale Unitel, inclusiv conflicte între reguli.
4. Un catalog anormal (fixture trunchiat) oprește generarea topului (test).
5. Topul săptămânal e generat pe live, fiecare produs cu explicația completă.
6. Clientul a verificat prețul și motivul pentru 10 produse, iar diferențele sunt în INTERVIEW.md.

## Catalogul anormal: ce vede fiecare rol

- **Proprietar și admin:** alerta, ca banner pe pagina principală și în istoricul rulărilor.
- **Operator:** doar că topul afișat e cel anterior.
- **Prima rulare, fără top anterior:** pagina spune că nu există încă un top și de ce a fost
  oprit importul, fără produse afișate.

## Ce păstrăm din BRIEF.md

| Cerința | Cum se aplică aici | Ce lipsește |
|---|---|---|
| Calculul de preț e o funcție pură, cu reguli aplicate într-o ordine și cu conflicte între reguli | Prețul pieței − 2%, rotunjit la leu; adaosul rezultat minim 16%; fără preț de piață, adaos 20%; comisionul eMAG din export (D-018 – D-020) | Confirmarea la demo |
| Detectarea anomaliilor de import | Peste 30% mai puține produse decât la importul anterior sau peste 5% prețuri zero (D-003) | Confirmarea pragurilor la demo: Q-017 |
| Import în batch, idempotent | Importul săptămânal NOD se procesează pe bucăți (pagini sau batch-uri), fără să încarce tot catalogul în memorie, cu durata măsurată; rulat de două ori pe aceleași date, nu schimbă nimic a doua oară | — |
| Istoric de prețuri și stoc | Per produs NOD, la fiecare import, cu alertă la o schimbare a prețului de achiziție de peste 15% (D-010) | Confirmarea pragului la demo: Q-017 |
| Prețuri în întregi, conversii doar cu curs datat | Toate prețurile se țin ca numere întregi, în bani. Un preț în altă monedă se convertește doar cu un curs datat | Moneda NOD: Q-017 |
| Reguli de calitate | Un produs fără imagine nu se recomandă (D-007) | Confirmarea la demo; alte excluderi: Q-013 |
| Explicație per produs | Pentru preț (ca în BRIEF: „prețul e X pentru că: …”) și pentru recomandare: pașii prețului, hotness, vânzători, stoc NOD (D-022) | Confirmarea la demo |
| Potrivire cu confirmare manuală, fără să unească „X200” cu „X200 Pro” | După PNK, EAN și part_number normalizat; confirmare manuală la potrivirile nesigure dintre NOD și export (D-024) | Câmpurile NOD, verificate pe date reale |
| Roluri | În trepte. Operatorul introduce prețuri de pe Altex sau compari.ro, confirmă potrivirile nesigure, respinge produse și anulează o respingere; nu vede Istoricul și nu încarcă exportul. Proprietarul poate tot ce poate operatorul, plus exportul eMAG, Istoricul și „Rulează acum”. Adminul poate tot, inclusiv conturile. Regulile de preț sunt doar pentru citire (D-031, D-032, D-029) | — |

## Ce scoatem

- **Exportul diferențial** către magazin (WooCommerce / Shopify), cu confirmare și rollback.
- **Feedul Google Merchant**: nu mai există export.
- **Al doilea furnizor**, și odată cu el părțile care cer doi furnizori: cea mai bună ofertă
  dintre furnizori și unirea duplicatelor dintre furnizori.

## Ce adăugăm

- **Conectorul NOD:** catalogul preluat prin API, o dată pe săptămână, doar cu metodele de citire
  din secțiunea PRODUCTS (D-025).
- **Upload-ul exportului eMAG:** proprietarul încarcă exportul panoului de oportunități; un
  fișier greșit e refuzat, iar fără export nou topul folosește ultimul export, cu data lui
  afișată (D-021). Aplicația nu folosește API-ul eMAG.
- **Lista produselor Unitel:** citită o dată înainte de fiecare top; orice eroare oprește
  topul și păstrează topul anterior (D-023).
- **Prețul introdus manual:** operatorul poate introduce un preț găsit pe Altex sau compari.ro (D-019).
- **Topul săptămânal:** 5 produse, luni la 07:00, după hotness, vânzători și adaos (D-022).

## Ce nu știm încă

Ce depinde de o întrebare deschisă nu se construiește până nu are răspuns.

| Întrebare | Despre ce |
|---|---|
| Q-013 | Alte reguli de excludere (branduri, cuvinte, preț sub un prag) |
| Q-017 | Moneda NOD; confirmarea pragurilor de anomalie și de alertă la demo |

Cerințele tehnice comune și livrabilele cursului (`docs/course/`) rămân valabile.
