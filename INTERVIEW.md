# Interviu · Echipa Unitel, Unitel Sibiu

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

*Am retrimis întrebarea cu un exemplu pe 2026-12-22. Răspuns: <de completat>*

**7. Ordinea în top**
> „Ordinea în top e întâi după hotness, apoi după numărul de vânzători: Super Hot cu 0 vânzători, apoi Super Hot cu 1 vânzător, apoi Hot cu 0 vânzători și tot așa. La egalitate, primul e produsul cu profitul mai mare.”

**Hotness**
> „În panoul de oportunități sunt trei niveluri: Super Hot, Hot și Standard. «Foarte căutat» înseamnă Super Hot. Oportunitățile nu se pot citi prin API-ul eMAG, dar panoul are export, așa că fă pagina de upload și încarc eu fișierul.”

*Am cerut un fișier-exemplu din export și dacă produsele Standard intră în top. Răspuns: <de completat>*

**IP pentru eMAG**
> „Da, când e gata serverul trimite-mi IP-ul și îl adaug în contul eMAG.”

*IP trimis pe 2026-12-22.*

**Accesul la API-ul NOD**
> „Cheia permite și plasarea de comenzi, dar prin API nu trebuie plasat nimic. Folosește-o doar ca să citești informații despre produse (catalog, stoc, prețuri) și să faci sugestiile. Pentru asta îți ajung metodele din secțiunea PRODUCTS.”

## 3. Ce schimb în produs

- **Funcția de preț:** preț NOD × 1,21 × (1 + adaos) × (1 + comision eMAG), rotunjit la leu. Adaosul pornește de la 20% și coboară până când prețul iese cu 1–3% sub piață, dar nu sub 16%. Dacă nici la 16% nu iese sub piață, produsul nu se recomandă.
- **Comisionul eMAG:** pe categorie, prin API dacă se poate; altfel 18%.
- **Prețul pieței:** doar de pe eMAG. Altex și compari.ro nu au API public, iar prețurile lor s-ar putea lua doar prin scraping, deci nu le folosesc (decizie în ledger).
- **Exemplul clientului devine test:** 100 lei la NOD → 171 lei cu 20%, 166 lei cu 16%; la 130 lei pe eMAG produsul nu se recomandă.
- **Caz-limită pentru teste:** rotunjirea la leu poate împinge prețul peste piață.
- **Stocul NOD nu e filtru.**
- **Topul:** hotness (Super Hot > Hot > Standard), apoi vânzători (0 înainte de 1; de la 2 în sus nu intră), la egalitate profitul mai mare.
- **Hotness:** pagină de upload pentru exportul din panoul de oportunități, încărcat de client.
- **API NOD:** doar citire, doar metodele din secțiunea PRODUCTS. Fără plasare de comenzi.
- **În proiect apare „Echipa Unitel”**, nu numele persoanei.

## 4. Feedback după demo pe live (<data>)

<de completat după demo: cele 10 produse verificate de client și diferențele găsite>