# CONTEXT — proiect_web2 vocabulary

<!-- graffino-agentic:begin v1 -->
> The approved terms for this project. Use each term exactly as defined, in the part
> of speech given. Never swap in a synonym; never use a word on an _Avoid_ line.
<!-- graffino-agentic:end -->

Sursa termenilor: `docs/SCOPE.md` (scope-ul valabil) și `docs/BRIEF.md` (fișa originală).

**Unitel** (substantiv) — clientul: Unitel Sibiu. Cumpără produse de la NOD și le vinde pe eMAG Marketplace.
_Avoid_: magazinul, firma

**furnizor** (substantiv) — firma de la care Unitel cumpără produse. În scope există un singur furnizor: NOD.
_Avoid_: distribuitor, vendor

**NOD** (substantiv) — furnizorul. Catalogul lui (produs, EAN, stoc, preț de achiziție) se preia prin API, o dată pe săptămână.
_Avoid_: feed NOD, fișierul NOD

**eMAG Marketplace** (substantiv) — platforma pe care vinde Unitel. Prin API-ul ei aplicația citește cererea de pe eMAG și ce vinde deja Unitel (Q-009).
_Avoid_: eMAG (singur, când e vorba de platforma de vânzare), magazinul

**produs NOD** (substantiv) — un produs din catalogul NOD: nume, EAN, stoc, preț de achiziție. Are istoric de preț și stoc.
_Avoid_: ofertă, articol

**EAN** (substantiv) — codul standard al produsului (European Article Number). Prima cheie de potrivire cu eMAG și cu produsele Unitel (D-005).
_Avoid_: cod de bare, SKU (SKU este codul intern al unui furnizor sau magazin, nu EAN)

**cod de producător** (substantiv) — codul dat produsului de producătorul lui. A doua cheie de potrivire, după EAN; o potrivire după cod e confirmată manual (D-005).
_Avoid_: cod NOD, model

**cerere** (substantiv) — cât de căutat sau vândut e un produs pe eMAG. Ce date o măsoară: Q-009.
_Avoid_: popularitate, trafic

**adaos** (substantiv) — una dintre regulile de preț ale Unitel. Valoarea și formula: Q-008.
_Avoid_: marjă (nu sunt sinonime până răspunde Q-008)

**comision eMAG** (substantiv) — comisionul eMAG Marketplace, folosit în calculul prețului de vânzare. Valoarea: Q-008.
_Avoid_: taxă eMAG

**rotunjire comercială** (substantiv) — aducerea prețului calculat la o terminație comercială, după regula Unitel. Terminația și direcția: Q-008.
_Avoid_: rotunjire matematică

**marjă** (substantiv) — ce rămâne Unitel din prețul de vânzare, calculată după regulile Unitel (adaos, comision eMAG, rotunjire). Formula exactă: Q-008.
_Avoid_: adaos (nu sunt sinonime până răspunde Q-008), profit

**anomalie de import** (substantiv) — un catalog NOD anormal (de exemplu 10 produse în loc de 10.000 sau prețuri zero). Când e detectat, topul săptămânii nu se generează, se păstrează cel anterior și apare o alertă pentru proprietar și admin (D-003). Pragurile: Q-008.
_Avoid_: feed corupt, eroare de import

**top săptămânal** (substantiv) — lista de aproximativ 5 produse NOD recomandate în săptămâna respectivă, fiecare cu motivul. Cum se construiește: Q-011.
_Avoid_: clasament, top produse

**motiv** (substantiv) — explicația afișată pentru fiecare produs din top săptămânal: de ce e recomandat. Ce conține: Q-011.
_Avoid_: justificare, scor (scorul e doar o parte din motiv)
