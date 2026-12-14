# Scope — P51 adaptat pentru Unitel Sibiu

Acesta e scope-ul valabil al proiectului. Unde nu se potrivește cu `docs/BRIEF.md`,
are prioritate documentul acesta. `docs/BRIEF.md` rămâne neschimbat, ca fișa originală.

- **Deciziile:** D-001 (adaptarea), D-002 (twist-ul și Definition of Done), D-003 – D-006 (`docs/agents/DECISIONS.md`)
- **Aprobările profesorului:** 2026-12-14, `docs/evidence/aprobare-profesor.md`: adaptarea
  temei („E ok si 1 furnizor. Poate fi modificat dupa sugestiile tale si după cerințele lor.”)
  și, separat, twist-ul și Definition of Done de mai jos („all good”).
- **Clientul:** Unitel Sibiu (Q-007). Notițele interviului (INTERVIEW.md) nu sunt scrise încă.

## Ce face aplicația

O dată pe săptămână, aplicația:

1. preia prin API catalogul NOD: produs, EAN, stoc, preț de achiziție;
2. îl compară, prin API-ul eMAG Marketplace, cu cererea de pe eMAG și cu ce vinde deja Unitel;
3. calculează prețul de vânzare și marja după regulile Unitel;
4. afișează un top de aproximativ 5 produse recomandate, fiecare cu motivul.

## Twist (aprobat de profesor)

- Catalog NOD anormal (de exemplu 10 produse în loc de 10.000 sau prețuri zero): topul nu
  se generează, se păstrează cel anterior și apare o alertă.
- Reguli de preț care se contrazic (adaos pe categorie sau pe interval de preț, preț minim,
  comision eMAG, rotunjire), aplicate într-o ordine clară, într-o funcție pură.
- Potrivirea produselor: întâi după EAN, apoi după codul de producător cu confirmare
  manuală, fără să unească „X200” cu „X200 Pro”.
- Nu se recomandă produsele pe care Unitel le vinde deja sau pe care operatorul le-a
  respins recent.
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
| Calculul de preț e o funcție pură, cu reguli aplicate într-o ordine și cu conflicte între reguli | Regulile Unitel: adaos pe categorie sau pe interval de preț, preț minim, comision eMAG, rotunjire. Rezultatul: prețul de vânzare și marja | Valorile și ordinea: Q-008 |
| Detectarea anomaliilor de import | Vezi twist-ul și secțiunea despre catalogul anormal | Pragurile: Q-008 |
| Import în batch, idempotent | Importul săptămânal NOD, în batch, cu durata măsurată; rulat de două ori pe aceleași date, nu schimbă nimic a doua oară | Streaming-ul: Q-013 |
| Istoric de prețuri și stoc | Per produs NOD, la fiecare import | Alertele la schimbări mari: Q-013 |
| Explicație per produs | Pentru preț (ca în BRIEF: „prețul e X pentru că: …”) și pentru recomandare (motivul scris) | Ce trebuie să conțină motivul: Q-011 |
| Potrivire cu confirmare manuală, fără să unească „X200” cu „X200 Pro” | Întâi după EAN, apoi după codul de producător, cu confirmare manuală | Câmpurile din NOD și eMAG: Q-012 |
| Roluri | Operator, proprietar, admin, ca în BRIEF | Restul permisiunilor: Q-013 |

## Ce scoatem

- **Exportul diferențial** către magazin (WooCommerce / Shopify), cu confirmare și rollback.
- **Al doilea furnizor**, și odată cu el părțile care cer doi furnizori: cea mai bună ofertă
  dintre furnizori și unirea duplicatelor dintre furnizori.

## Ce adăugăm

- **Conectorul NOD:** catalogul preluat prin API, o dată pe săptămână. Acces: Q-010.
- **Conectorul eMAG Marketplace:** cererea de pe eMAG și ce vinde deja Unitel. Ce date
  oferă: Q-009. Acces: Q-010.
- **Scorul și topul săptămânal:** aproximativ 5 produse recomandate, fiecare cu motivul.
  Cum se calculează scorul: Q-011.

## Ce nu știm încă

Ce depinde de o întrebare deschisă nu se construiește până nu are răspuns.

| Întrebare | Despre ce |
|---|---|
| Q-008 | Valorile și ordinea regulilor de preț; pragurile de anomalie |
| Q-009 | Ce date de cerere oferă API-ul eMAG Marketplace |
| Q-010 | Accesul la API-urile NOD și eMAG |
| Q-011 | Scorul topului, ce înseamnă „respins recent”, departajarea, ziua rulării |
| Q-012 | Câmpurile pentru EAN și codul de producător în NOD și eMAG |
| Q-013 | Ce se întâmplă cu restul cerințelor din BRIEF.md, nenumite aici |

Cerințele tehnice comune și livrabilele cursului (`docs/course/`) rămân valabile.
