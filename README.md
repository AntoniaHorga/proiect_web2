# proiect_web2 — Recomandări săptămânale NOD pentru eMAG (P51 adaptat)

Aplicație pentru Unitel Sibiu. O dată pe săptămână, aplicația:

1. preia prin API catalogul furnizorului NOD: produs, EAN, part_number, stoc, preț de achiziție;
2. îl compară cu exportul de oportunități eMAG încărcat de proprietar (hotness, vânzători, preț minim,
   comision) și cu lista produselor pe care Unitel le vinde deja;
3. calculează prețul de vânzare după regulile Unitel: prețul pieței − 2%, rotunjit la leu, cu adaos minim 16%;
4. afișează un top de 5 produse recomandate, fiecare cu motivul.

Un import NOD anormal (de exemplu 10 produse în loc de 10.000 sau prețuri zero) este detectat: topul
săptămânii nu se generează, se păstrează cel anterior și apare o alertă.

## Scope

- Scope-ul valabil: [docs/SCOPE.md](docs/SCOPE.md) (decizia D-001). Are prioritate față de fișa originală.
- Fișa originală a proiectului P51: [docs/BRIEF.md](docs/BRIEF.md).
- Aprobarea adaptării: [docs/evidence/aprobare-profesor.md](docs/evidence/aprobare-profesor.md).
- Ce nu știm încă: [docs/agents/OPEN-QUESTIONS.md](docs/agents/OPEN-QUESTIONS.md).

## Rulare locală

Ai nevoie de Docker și de Node 26.

```bash
cp .env.example .env     # completează valorile
docker compose up        # PostgreSQL + aplicația pe http://localhost:3000
curl http://localhost:3000/health
```

Verificările (aceleași ca în CI):

```bash
npm ci
npm run typecheck && npm run lint && npm run format:check
npm test                 # cu PostgreSQL pornit (docker compose up db)
```

## Stare

Există scheletul: aplicația Next.js pornește cu `docker compose up` și răspunde la `/health`, inclusiv pe
https://unitel-recomandari.duckdns.org/health. Regulile din interviul cu Unitel sunt în D-018 – D-027;
importul, potrivirea și topul nu sunt construite încă.
