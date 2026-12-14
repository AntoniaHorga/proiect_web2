# Scope — P51 adaptat pentru Unitel Sibiu

Acesta e scope-ul valabil al proiectului. Unde nu se potrivește cu `docs/BRIEF.md`,
are prioritate documentul acesta. `docs/BRIEF.md` rămâne neschimbat, ca fișa originală.

- **Decizia:** D-001 (`docs/agents/DECISIONS.md`)
- **Aprobarea profesorului:** 2026-12-14, `docs/evidence/aprobare-profesor.md`:
  „E ok si 1 furnizor. Poate fi modificat dupa sugestiile tale si după cerințele lor.”
- **Clientul:** Unitel Sibiu (Q-007). Notițele interviului (INTERVIEW.md) nu sunt scrise încă.

## Ce face aplicația

O dată pe săptămână, aplicația:

1. preia prin API catalogul NOD: produs, EAN, stoc, preț de achiziție;
2. îl compară, prin API-ul eMAG Marketplace, cu cererea de pe eMAG și cu ce vinde deja Unitel;
3. calculează prețul de vânzare și marja după regulile Unitel: adaos, comision eMAG, rotunjire;
4. afișează un top de aproximativ 5 produse recomandate, fiecare cu motivul.

## Ce păstrăm din BRIEF.md

| Cerința | Cum se aplică aici | Ce lipsește |
|---|---|---|
| Calculul de preț e o funcție pură, cu reguli aplicate într-o ordine și cu conflicte între reguli | Regulile sunt ale Unitel: adaos, comision eMAG, rotunjire. Rezultatul: prețul de vânzare și marja | Valorile, ordinea, conflictele: Q-008 |
| Detectarea anomaliilor de import | Un import NOD anormal (de exemplu 10 produse în loc de 10.000) este detectat: topul săptămânii nu se generează, se păstrează cel anterior și apare o alertă | Pragurile: Q-008. Alerta și prima rulare: Q-015 |
| Import în batch, idempotent | Importul săptămânal NOD, rulat de două ori pe aceleași date, nu schimbă nimic a doua oară | Streaming-ul depinde de formatul API-ului NOD: Q-010, Q-013 |
| Istoric de prețuri și stoc | Per produs NOD, la fiecare import | Alertele la schimbări mari: Q-013 |
| Explicație per produs | Pentru preț (ca în BRIEF: „prețul e X pentru că: …”) și pentru recomandare (motivul din top) | Ce trebuie să spună motivul: Q-011 |
| Roluri | Operator, proprietar, admin, ca în BRIEF | Ce face fiecare rol în scope-ul nou: Q-013 |

## Ce scoatem

- **Exportul diferențial** către magazin (WooCommerce / Shopify), cu confirmare și rollback.
- **Al doilea furnizor**, și odată cu el părțile care cer doi furnizori: cea mai bună ofertă
  dintre furnizori și unirea duplicatelor dintre furnizori.

## Ce adăugăm

- **Conectorul NOD:** catalogul preluat prin API, o dată pe săptămână. Acces: Q-010.
- **Conectorul eMAG Marketplace:** cererea de pe eMAG și ce vinde deja Unitel. Ce date
  oferă: Q-009. Acces: Q-010. Potrivirea NOD ↔ eMAG: Q-012.
- **Scorul și topul săptămânal:** aproximativ 5 produse recomandate, fiecare cu motivul.
  Cum se calculează: Q-011.

## Ce nu știm încă

Ce depinde de o întrebare deschisă nu se construiește până nu are răspuns.

| Întrebare | Despre ce |
|---|---|
| Q-008 | Regulile reale de preț (adaos, comision eMAG, rotunjire) și pragurile de anomalie |
| Q-009 | Ce date de cerere oferă API-ul eMAG Marketplace |
| Q-010 | Accesul la API-urile NOD și eMAG |
| Q-011 | Cum se construiește topul săptămânal |
| Q-012 | Cum se potrivește un produs NOD cu unul de pe eMAG |
| Q-013 | Ce se întâmplă cu restul cerințelor din BRIEF.md, nenumite aici |
| Q-014 | Ce Definition of Done și ce twist se aplică proiectului adaptat |
| Q-015 | Cum apare alerta de anomalie și ce se întâmplă când nu există un top anterior |

Cerințele tehnice comune și livrabilele cursului (`docs/course/`) rămân valabile.
