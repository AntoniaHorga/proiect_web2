# CONTEXT — proiect_web2 vocabulary

<!-- graffino-agentic:begin v1 -->
> The approved terms for this project. Use each term exactly as defined, in the part
> of speech given. Never swap in a synonym; never use a word on an _Avoid_ line.
<!-- graffino-agentic:end -->

Sursa termenilor: `docs/BRIEF.md`.

**furnizor** (substantiv) — firma de la care magazinul cumpără produse și care îi trimite un feed cu stoc și preț.
_Avoid_: distribuitor, vendor

**feed** (substantiv) — date de catalog trimise de un sistem altuia, ca fișier XML / CSV sau prin API. Spune mereu care: „feed de furnizor” (intrare) sau „feed de export” (spre magazin sau Google Merchant).
_Avoid_: flux, fișier de produse

**ofertă** (substantiv) — un produs așa cum îl vinde un anumit furnizor: preț de achiziție, stoc, imagini, atribute. Are istoric de preț și stoc.
_Avoid_: listare, intrare de furnizor

**EAN** (substantiv) — codul standard al produsului (European Article Number). Este prima cheie de deduplicare.
_Avoid_: cod de bare, SKU (SKU este codul intern al unui furnizor sau magazin, nu EAN)

**catalog unic** (substantiv) — lista canonică de produse, obținută din feed-urile de furnizor normalizate și deduplicate. Fiecare produs are una sau mai multe oferte.
_Avoid_: catalog general, master catalog

**marjă** (substantiv) — procentul cu care se ajunge de la prețul de achiziție al ofertei la prețul de vânzare. Se setează pe categorie, furnizor sau interval de preț. Formula exactă este Q-008.
_Avoid_: adaos (până răspunde Q-008)

**rotunjire comercială** (substantiv) — aducerea prețului calculat la o terminație comercială (în fișă: x9.99). Direcția rotunjirii este Q-008.
_Avoid_: rotunjire matematică

**export diferențial** (substantiv) — exportul către magazin care trimite doar diferențele față de ultima stare publicată (creat / actualizat / scos din stoc). Cere confirmare și permite rollback la rularea anterioară.
_Avoid_: export complet, sincronizare totală

**anomalie de feed** (substantiv) — un feed de furnizor care se abate brusc de la rulările anterioare (de exemplu 10 produse în loc de 10.000). Oprește exportul; nu scoate produse din stoc. Pragurile sunt Q-008.
_Avoid_: feed corupt, eroare de import
