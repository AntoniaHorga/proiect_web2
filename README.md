# proiect_web2 — Recomandări săptămânale NOD pentru eMAG (P51 adaptat)

Aplicație pentru Unitel Sibiu. O dată pe săptămână, aplicația:

1. preia prin API catalogul furnizorului NOD: produs, EAN, stoc, preț de achiziție;
2. îl compară, prin API-ul eMAG Marketplace, cu cererea de pe eMAG și cu ce vinde deja Unitel;
3. calculează prețul de vânzare și marja după regulile Unitel: adaos, comision eMAG, rotunjire;
4. afișează un top de aproximativ 5 produse recomandate, fiecare cu motivul.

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

Există scheletul: aplicația Next.js pornește cu `docker compose up` și răspunde la `/health`. Regulile de preț, datele de cerere de pe eMAG
și accesul la API-uri sunt încă întrebări deschise (Q-008 – Q-012).
