# Interviu · Echipa Unitel, Unitel Sibiu, rol: programatorul firmei, administrează contul eMAG

- Data și canalul: 2026-12-18, online (Google Meet); continuare în scris pe email, întrebări trimise pe 2026-12-21
- **Acord:** cerut pe email pe 2026-12-21, primit pe 2026-12-22: pot folosi numele Unitel și numele produselor. Numele persoanei nu se folosește; în proiect și la prezentare apare „Echipa Unitel”.
- Durata: 45 min

## 1. Discuția pe Meet (2026-12-18)

Mi-am pregătit o listă de întrebări, dar discuția nu a urmat-o: clientul a vorbit liber și mi-a dat sfaturi despre cum aleg produsele. Mai jos sunt notițele mele, reformulate din memorie, nu citate exacte.

- **Prețul:** nu există un adaos standard, pe categorii sau pe intervale de preț. Se verifică prețul pieței și se pune un preț puțin sub.
- **Profitul minim:** dacă profitul final e sub 15%, produsul nu merită listat. De obicei profitul e între 15% și 25%, dar poate fi mult mai mare. Exemplu dat de el: un cablu cumpărat cu 30 de lei și vândut cu 150 de lei, care se vinde foarte bine.
- **Ce face un produs bun:** criteriul principal e cât de căutat e produsul (hotness-ul din panoul eMAG).
- **Concurența:** un produs foarte căutat pe care nu îl mai vinde nimeni e foarte bun; dacă îl mai vinde un singur vânzător, e ok; de la 2 vânzători în sus nu mai merită.
- **Hotness-ul:** îl vede doar el, într-un panou din contul eMAG; mi-a spus că nu îl voi putea vedea prin API. Am convenit să găsim o soluție.
- **Accesul:** urmează să-mi trimită utilizatorul și parola pentru API.
- Mi-a arătat pe ecran panoul de oportunități din contul eMAG, cu nivelurile de hotness ale produselor.

Întrebarea de pe pagina principală (reformulată de mine din discuția pe Meet, de confirmat la demo): „Ce produse merită să listez pe eMAG săptămâna asta?”

## 2. Întrebări și răspunsuri pe email (trimise pe 2026-12-21)

Răspunsuri primite pe email pe 2026-12-22. Citatele sunt luate din email; am pus pe un singur rând textul care era pe mai multe, am lăsat link-ul spre compari.ro doar ca text și am omis datele de acces și semnătura.

**1. Cu cât sub piață și ce adaos**
> „Pun prețul cu 1–3% sub cel mai mic preț din piață, dacă se poate. Exact cât sub nu contează foarte mult. Adaosul meu e între 16% și 20%: pornesc de la 20% și cobor doar cât cere piața, dar nu sub 16%. Dacă nici cu 16% prețul nu iese sub piață, produsul nu merită recomandat.”

**2. Ce înseamnă „prețul pieței”**
> „Prețul pieței este cel mai mic preț pe care îl găsești pentru produs pe eMAG, Altex sau compari.ro.”

**3. Ordinea calculului**
> „Prețul de la NOD este fără TVA. Calculul pornește de la el, în ordinea asta: preț NOD + TVA 21% + adaosul meu (16–20%) + comisionul eMAG. Comisionul eMAG diferă pe categorii de produse. Dacă îl poți lua prin API pentru categoria produsului, folosește-l. Dacă nu, pune un comision standard de 18%.”

> „Pe exemplul tău, un produs de 100 lei la NOD: 100 lei + 21% TVA = 121 lei; 121 lei + 20% adaos = 145,20 lei; 145,20 lei + 18% comision eMAG = 171,34 lei, rotunjit 171 lei. Cu adaosul minim de 16% ar ieși 165,62 lei, rotunjit 166 lei. Deci la 130 lei pe eMAG produsul ăsta nu merită listat.”

**4. Rotunjirea**
> „Rotunjesc prețul final la leu întreg (,00).”

**5. Stocul minim la NOD**
> „Stocul minim la NOD nu e important, nu contează pentru recomandare.”

**6. Produse respinse**
> „Aici nu am înțeles exact la ce te referi. Poți să-mi dai un exemplu?”

*Am retrimis întrebarea cu un exemplu pe 2026-12-22. Răspuns (email, 2026-12-22):*
> „Acum am înțeles, mulțumesc de exemplu. Un produs respins să nu mai apară 3 luni, apoi poate intra din nou în top.”

**7. Ordinea în top**
> „Ordinea în top e întâi după hotness, apoi după numărul de vânzători: Super Hot cu 0 vânzători, apoi Super Hot cu 1 vânzător, apoi Hot cu 0 vânzători și tot așa. La egalitate, primul e produsul cu profitul mai mare.”

**Hotness**
> „În panoul de oportunități sunt trei niveluri: Super Hot, Hot și Standard. «Foarte căutat» înseamnă Super Hot. Oportunitățile nu se pot citi prin API-ul eMAG, dar panoul are export, așa că fă pagina de upload și încarc eu fișierul.”

*Am cerut un fișier-exemplu din export și dacă produsele Standard intră în top. Răspuns (email, 2026-12-22):*
> „În top intră Super Hot și Hot, poate fi și Standard.”

> „Ți-am atașat un fișier-exemplu cu 100 de produse găsite după «Arduino» (83 Super Hot și 17 Hot). Da, are și prețul minim, și numărul de vânzători.”

> „Prețul minim e fără TVA. Am verificat pe două produse, iar prețul de pe site e exact cu 21% mai mare (15 lei în panou, 18,15 lei pe site). Adaugă TVA-ul înainte să-l compari cu prețul calculat de aplicație.”

> „Fișierul nu are cod EAN. Legătura cu produsele de la NOD o poți încerca după part_number.”

> „Comisionul e deja în fișier pentru fiecare produs, deci folosește-l pe acela. 18% rămâne doar când lipsește.”

Notă: datele sunt în foaia „Oferte”, de la rândul 5, cu numele tehnice ale coloanelor pe rândul 3 (printre ele `performance`, `best_sale_price`, `active_offers`, `commission`, `part_number`, `part_number_key`). Fișierul-exemplu e păstrat local, nu în repo.

**IP pentru eMAG**

*IP trimis pe 2026-12-22. Răspuns:*
> „Am adăugat IP-ul 13.62.24.153 în contul eMAG și apare activ.”

**Accesul la API-ul NOD**
> „Cheia permite și plasarea de comenzi, dar prin API nu trebuie plasat nimic. Folosește-o doar ca să citești informații despre produse (catalog, stoc, prețuri) și să faci sugestiile. Pentru asta îți ajung metodele din secțiunea PRODUCTS.”

**Produsele fără preț de comparat** (email, 2026-12-22)
> „Da, când nu găsești niciun preț de comparat, folosește adaosul de 20%. Înainte de asta, caută produsul și pe Altex și compari.ro, iar dacă îl găsești acolo, aplici regula obișnuită (1–3% sub cel mai mic preț).”

> „Verifică totuși coloana best_sale_price și la produsele cu 0 vânzători: în fișierul-exemplu sunt 36 de astfel de produse și toate au preț. Fiind fără oferte active, ia-l doar ca orientare.”

**Produsele pe care Unitel le vinde deja** (email, 2026-12-22)
> „Prin API, dar nu direct din eMAG. Am făcut pe site-ul nostru o adresă care îți dă toate produsele mele de pe eMAG, doar pentru citire.”

> „Exclude din recomandări și produsele cu active = false, pentru că le am deja listate. O intrare are numele și PNK-ul goale, pe aceea o ignori.”

> „Pentru că nu te mai conectezi direct la eMAG, nu ai nevoie de utilizator API de la ei.”

Notă: adresa și cheia nu sunt trecute aici. Lista are 665 de produse, cu PNK, part_number, EAN, nume, brand, prețul de pe eMAG fără TVA și câmpul active, și se actualizează o dată pe zi.

## 3. Ce schimb în produs

- **Funcția de preț:** preț NOD × 1,21 × (1 + adaos) × (1 + comision eMAG), rotunjit la leu. Adaosul pornește de la 20% și coboară până când prețul iese cu 1–3% sub piață, dar nu sub 16%. Dacă nici la 16% nu iese sub piață, produsul nu se recomandă.
- **Prețul pieței:** cel mai mic dintre prețul minim din export (`best_sale_price` × 1,21) și un preț de pe Altex sau compari.ro introdus manual de operator, dacă există.
- **Exemplul clientului devine test:** 100 lei la NOD → 171 lei cu 20%, 166 lei cu 16%; la 130 lei pe eMAG produsul nu se recomandă.
- **Caz-limită pentru teste:** rotunjirea la leu poate împinge prețul peste piață.
- **Stocul NOD nu e filtru.**
- **Topul:** hotness (Super Hot > Hot > Standard), apoi vânzători (0 înainte de 1; de la 2 în sus nu intră), la egalitate profitul mai mare.
- **Topul:** Super Hot, apoi Hot, apoi Standard; în fiecare nivel, 0 vânzători înainte de 1; de la 2 vânzători în sus produsul nu intră; la egalitate, profitul mai mare.
- **API NOD:** doar citire, doar metodele din secțiunea PRODUCTS. Fără plasare de comenzi.
- **În proiect apare „Echipa Unitel”**, nu numele persoanei.
- **Prețul minim din export** (`best_sale_price`) e fără TVA: îl înmulțesc cu 1,21 înainte de comparație.
- **Comisionul:** din export, pe produs; 18% doar dacă lipsește.
- **Fără preț de comparat:** adaos de 20%. La produsele cu 0 vânzători, `best_sale_price` e afișat doar ca orientare.
- **Altex și compari.ro:** operatorul poate introduce manual un preț găsit acolo; atunci se aplică regula obișnuită.
- **Produs respins:** nu mai apare în top 3 luni.
- **Excluderi:** toate produsele din lista Unitel (inclusiv `active = false`), citită o dată înainte de fiecare top; intrarea fără nume și PNK se ignoră.
- **Potrivirea:** export ↔ lista Unitel după PNK; NOD ↔ lista Unitel după EAN sau part_number; NOD ↔ export după part_number, cu confirmare manuală la potrivirile nesigure.
- **API-ul eMAG nu mai e folosit**; IP-ul e totuși înregistrat.

## 4. Feedback după demo pe live (<data>)

<de completat după demo: cele 10 produse verificate de client și diferențele găsite>