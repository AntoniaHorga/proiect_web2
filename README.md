# proiect_web2 — Agregator de feed-uri de furnizori (P51)

Aplicația importă periodic cataloagele a cel puțin doi furnizori reali (XML, CSV sau API,
fiecare cu altă structură) și le normalizează într-un catalog unic. Unește duplicatele
după EAN, aplică reguli de preț și marjă, apoi exportă către magazinul online
(WooCommerce / Shopify / Google Merchant) doar diferențele, cu un raport per rulare.
Un feed anormal (de exemplu 10 produse în loc de 10.000) oprește exportul.

Cerințele complete sunt în fișa proiectului: [docs/BRIEF.md](docs/BRIEF.md).

## Stare

Proiectul este la început: încă nu există cod. Clientul real (magazinul online)
este în curs de confirmare.
