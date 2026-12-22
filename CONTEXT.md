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

**NOD** (substantiv) — furnizorul. Catalogul lui (produs, EAN, part_number, stoc, preț de achiziție) se preia prin API, o dată pe săptămână, doar cu metode de citire (D-025).
_Avoid_: feed NOD, fișierul NOD

**eMAG Marketplace** (substantiv) — platforma pe care vinde Unitel. Aplicația nu îi folosește API-ul: datele vin din exportul de oportunități (D-021).
_Avoid_: eMAG (singur, când e vorba de platforma de vânzare), magazinul

**produs NOD** (substantiv) — un produs din catalogul NOD: nume, EAN, part_number, stoc, preț de achiziție. Are istoric de preț și stoc.
_Avoid_: ofertă, articol

**EAN** (substantiv) — codul standard al produsului (European Article Number). Cheie de potrivire între NOD și lista Unitel; exportul eMAG nu îl are (D-024).
_Avoid_: cod de bare, SKU (SKU este codul intern al unui furnizor sau magazin, nu EAN)

**part_number** (substantiv) — codul de producător al produsului, cu numele coloanei din export și din lista Unitel. Se compară normalizat: litere mari, fără spații, cratime, puncte și slash-uri. Între NOD și export, o potrivire nesigură e confirmată manual (D-024).
_Avoid_: cod de producător, cod NOD, model

**PNK** (substantiv) — codul produsului pe eMAG (`part_number_key`). Leagă exportul eMAG de lista Unitel (D-024).
_Avoid_: ID eMAG, SKU

**export de oportunități** (substantiv) — fișierul exportat din panoul de oportunități eMAG și încărcat de proprietar: hotness, vânzători, preț minim, comision, pe produs (D-021).
_Avoid_: feed eMAG, raport eMAG

**lista Unitel** (substantiv) — lista produselor pe care Unitel le vinde deja pe eMAG, citită de pe site-ul Unitel înainte de fiecare top, inclusiv cele cu `active = false` (D-023).
_Avoid_: catalogul Unitel, ofertele Unitel

**hotness** (substantiv) — cât de căutat e un produs, din exportul de oportunități: Super Hot, Hot sau Standard. Primul criteriu al topului (D-022).
_Avoid_: popularitate, trafic

**vânzători** (substantiv, plural) — câte oferte active are un produs pe eMAG, din exportul de oportunități. Al doilea criteriu al topului; de la 2 în sus produsul nu intră (D-022).
_Avoid_: concurenți, oferte

**prețul pieței** (substantiv) — cel mai mic dintre prețul minim din export (cu TVA) și un preț de pe Altex sau compari.ro introdus de operator (D-019).
_Avoid_: prețul concurenței, cel mai bun preț

**cerere** (substantiv) — cât de căutat e un produs pe eMAG, măsurat prin hotness (D-022).
_Avoid_: popularitate, trafic

**adaos** (substantiv) — procentul pus de Unitel peste prețul NOD cu TVA, înainte de comisionul eMAG: preț NOD × 1,21 × (1 + adaos) × (1 + comision). Rezultă din prețul de vânzare; minim 16%, fără preț de piață 20% (D-018). La egalitate în top se compară adaosul în lei (D-022).
_Avoid_: marjă, profit

**comision eMAG** (substantiv) — comisionul eMAG Marketplace, din exportul de oportunități, pe produs; 18% când lipsește (D-020).
_Avoid_: taxă eMAG

**rotunjire comercială** (substantiv) — aducerea prețului la leu întreg (,00), cu ,50 în sus (D-018).
_Avoid_: rotunjire matematică

**marjă** (substantiv) — ce rămâne efectiv Unitel din prețul de vânzare după comisionul eMAG. Nu e adaosul: eMAG ia comisionul din prețul final, deci marja e mai mică decât adaosul (riscul cunoscut din D-018).
_Avoid_: adaos, profit

**anomalie de import** (substantiv) — un catalog NOD anormal (de exemplu 10 produse în loc de 10.000 sau prețuri zero). Când e detectat, topul săptămânii nu se generează, se păstrează cel anterior și apare o alertă pentru proprietar și admin (D-003). Pragurile: peste 30% mai puține produse decât la importul anterior sau peste 5% prețuri zero, de confirmat la demo (D-003).
_Avoid_: feed corupt, eroare de import

**top săptămânal** (substantiv) — lista de 5 produse NOD recomandate, generată luni la 07:00, fiecare cu motivul. Ordinea: hotness, vânzători, adaos în lei (D-022).
_Avoid_: clasament, top produse

**motiv** (substantiv) — explicația afișată pentru fiecare produs din top săptămânal: pașii prețului, hotness, vânzători și stocul NOD (D-022).
_Avoid_: justificare, scor (scorul e doar o parte din motiv)
