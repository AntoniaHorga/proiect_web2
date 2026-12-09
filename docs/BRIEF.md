# Fișa proiectului · P51 · Agregator de feed-uri de furnizori pentru un magazin online real

Categoria E · Integrări & fișiere · Dificultate ★★★★ · Efort estimat ~38h · Runda 2 · 1 student

**Pe scurt:** sistem care importă periodic cataloagele a minim 2 furnizori reali (XML / CSV / API, structuri diferite), le normalizează într-un catalog unic, aplică reguli de preț și marjă, detectează duplicate după EAN și exportă feed-uri curate către magazinul real (WooCommerce / Shopify / Google Merchant) cu rapoarte de diferențe.

> **🧑 Input uman obligatoriu**
>
> Un magazin online real, mic (al unui cunoscut, al unei firme locale) care vinde produse de la furnizori. Obții **feed-urile reale** a minim 2 furnizori (mulți furnizori oferă XML / CSV de stoc și preț clienților lor; dacă nu, un export real de catalog + listă de prețuri) și accesul la platforma magazinului (sau un magazin de test cu produsele lor). Interviu cu proprietarul: cum actualizează azi prețurile și stocul, ce reguli de marjă are, ce produse nu vrea listate. INTERVIEW.md + FEEDS.md.

### Context real

Magazinul primește marți un XML de 40 MB de la furnizorul A și joi un CSV cu alt format de la B. Cineva actualizează stocurile de mână, prețul unui produs rămâne vechi, iar același produs apare de două ori pentru că A îl scrie "Căști BT X200" și B "X200 căști bluetooth".

### Cerințe funcționale (must)

- **Conectori de furnizor** (minim 2), fiecare cu descărcare programată (URL / FTP / upload), parser propriu, mapare a câmpurilor la schema canonică (nume, EAN, categorie furnizor, preț de achiziție, stoc, imagini, atribute), testați pe fixtures reale.

- **Catalog unic**: produse cu una sau mai multe oferte de furnizor; deduplicare după EAN, apoi după potrivire de nume / model cu confirmare manuală.

- **Reguli de preț**: marjă pe categorie / furnizor / interval de preț, rotunjire comercială (x9.99), preț minim, promoții; prețul de vânzare calculat din cea mai bună ofertă disponibilă (cel mai mic preț cu stoc).

- **Mapare de categorii** furnizor → magazin, editabilă, cu produsele nemapate semnalate.

- Reguli de excludere (branduri, cuvinte, preț sub prag) și de calitate (fără imagine → nu se publică).

- **Export**: feed către magazin (API WooCommerce / Shopify sau CSV în formatul lui) doar cu diferențele (creat / actualizat / scos din stoc), plus feed Google Merchant; raport per rulare.

- Istoric de prețuri și stoc per ofertă, alerte la schimbări mari (prețul de achiziție a crescut cu 30%).

- Roluri: operator (mapări, confirmări), proprietar (reguli, rapoarte), admin.

### Cerințe tehnice specifice

- Importul fișierelor mari se face în streaming (nu încarci 40 MB în memorie ca string), în batch, idempotent; măsurat și documentat.

- Calculul prețului e o funcție pură testată pe regulile reale (inclusiv conflicte între reguli și ordinea lor).

- Exportul e un diff față de ultima stare publicată, cu confirmare și cu posibilitate de rollback la rularea anterioară.

- Toate prețurile în întregi (bani); conversii de monedă doar cu curs datat.

> **🌀 Twist: doi furnizori, un produs, un preț și un stoc**
>
> Același produs vine de la A cu stoc 0 și preț 100 și de la B cu stoc 5 și preț 110: prețul de vânzare se calculează din B, iar când A revine în stoc, prețul scade, ceea ce poate încălca regula "nu scădea prețul unui produs în promoție". Feed-urile vin la ore diferite, uneori lipsesc (furnizorul a avut o eroare și a trimis un fișier cu 10 produse în loc de 10.000: **nu** scoți 9.990 de produse din stoc, detectezi anomalia și oprești exportul). Regulile de preț se pot contrazice și au o ordine. Deduplicarea după nume nu trebuie să unească "X200" cu "X200 Pro". Toate deciziile sunt explicabile per produs ("prețul e 129.99 pentru că: oferta B, marja 20%, rotunjire x9.99").

### Variabilele tale

- Magazinul real, furnizorii și feed-urile lor.

- Regulile reale de marjă, rotunjire și excludere.

- Pragurile de anomalie pentru feed-uri.

> **✅ Definition of Done**
>
> - Feed-urile reale a 2 furnizori sunt importate pe live; catalogul unic are duplicatele unite după EAN.
> - Calculul de preț are minim 8 teste pe regulile reale, inclusiv conflicte.
> - Un feed anormal (fixture trunchiat) oprește exportul (test).
> - Exportul diferențial a ajuns în magazinul real sau de test (dovada: produse actualizate).
> - Proprietarul a verificat prețurile pe 10 produse; diferențele sunt în INTERVIEW.md.

### La susținere te întrebăm

- A are stoc 0 la 100 lei, B stoc 5 la 110 lei, marja 20%, promoție activă la 125: ce preț publici și de ce?

- Furnizorul trimite 10 produse în loc de 10.000: ce se întâmplă, pas cu pas?

- Cum parsezi 40 MB de XML fără să-i încarci în memorie?
