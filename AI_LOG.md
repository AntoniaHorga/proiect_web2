# AI_LOG

## 2026-12-09 · Înțelegerea temei și alegerea clientului
- Unealta: Claude (chat), prompt liber.
- Ce am cerut: să-mi explice tema P51 din catalog și să-mi dea idei de magazine din Sibiu, pentru că nu cunoșteam pe nimeni cu un magazin online.
- Ce am primit: explicația temei, cu exemple, și o listă de magazine găsite pe compari.ro.
- Ce am făcut cu ea: am verificat eu site-urile. Am renunțat la Luthelo, pentru că e producător, nu revânzător, deci nu are feed-uri de la furnizori. Am scris la mai multe magazine, începând cu Unitel și Deco Hobby Art.
- Ce am învățat: tema are nevoie de un magazin care cumpără de la distribuitori; nu orice magazin online se potrivește.


## 2026-12-10 · Setup-ul proiectului cu skill-ul Graffino
- Unealta: Claude Code, /graffino-agentic-code-setup.
- Ce am cerut: setup-ul agentic pentru un proiect gol.
- Ce am primit: registrul gol, cu 6 întrebări deschise, și primul commit.
- Ce am făcut cu ea: am pus fișa P51 în docs/BRIEF.md, separat de README, ca să rămână neschimbată. Agentul a deschis singur Q-008 despre diferența dintre adaos și marjă; am păstrat-o, pentru că exemplul din fișă nu era clar.
- Ce am învățat: o întrebare deschisă e mai bună decât o regulă ghicită.


## 2026-12-12 · Propunerea Unitel
- Unealta: Claude (chat).
- Ce am cerut: să compar propunerea clientului de la Unitel cu fișa P51.
- Ce am primit: o comparație punct cu punct și două riscuri: oferta lui de a mă ajuta la cod și datele despre căutări de pe eMAG.
- Ce am făcut cu ea: n-am schimbat tema pe cont propriu. I-am scris profesorului și i-am cerut părerea. În email am precizat că, de la client, accept doar date și feedback, iar codul îl scriu eu.
- Ce am învățat: o schimbare de temă se aprobă înainte, nu se explică după.


## 2026-12-14 · Ce date oferă API-ul eMAG
- Unealta: Claude (chat).
- Ce am cerut: ce date pot obține de la API-ul eMAG.
- Ce am primit: API-ul nu dă volumul de căutări, dar are căutare după EAN, un indicator de cerere (hotness), comisionul și numărul de oferte.
- Ce am făcut cu ea: am păstrat o singură întrebare pentru client, „ce date ați folosi pentru partea de ce se caută?”, și am scos explicațiile lungi din email, pentru că el lucrează zilnic cu eMAG.
- Ce am învățat: verific ce oferă un API înainte să promit o funcționalitate.

## 2026-12-14 · Twist și Definition of Done noi
- Unealta: Claude (chat) pentru propunere, Claude Code pentru registru.
- Ce am cerut: un twist și un DoD potrivite variantei Unitel, pentru că cele din fișă cer doi furnizori și export.
- Ce am primit: o propunere care păstrează partea grea din P51: anomalii de import, reguli de preț în conflict, potrivire după EAN, explicație per produs.
- Ce am făcut cu ea: i-am trimis-o profesorului înainte să o folosesc. După „all good”, agentul a trecut-o în docs/SCOPE.md. Am verificat eu rezumatul din docs/evidence/aprobare-profesor.md.
- Ce am învățat: fără criterii scrise, n-aș avea după ce bifa SUBMISSION.md la final.

## 2026-12-14 · Dovada aprobării în repo-ul public
- Unealta: Claude Code.
- Ce am cerut: să salveze aprobarea profesorului ca dovadă.
- Ce am primit: agentul a semnalat că în captură apar numele și poza profesorului, iar repo-ul e public.
- Ce am făcut cu ea: am păstrat captura doar local (*.png în .gitignore) și am pus în repo doar citatul, semnat „profesorul coordonator”.
- Ce am învățat: ce intră într-un repo public trebuie gândit înainte de commit.

## 2026-12-14 · Deciziile D-007 – D-012
- Unealta: Claude Code, PROPOSAL în registru.
- Ce am cerut: să închidă ce rămăsese neclar din fișă (Q-013).
- Ce am primit: propuneri pentru import, prețuri, alerte, export și roluri.
- Ce am făcut cu ea: am decis eu fiecare punct: feed-ul Google Merchant iese din scope, prețurile se țin în bani ca numere întregi, permisiunile pe roluri sunt cele spuse de mine. Excluderile și pragurile le-am lăsat pentru interviu, ca să nu le inventez.
- Ce am învățat: o decizie fără sursă reală rămâne întrebare.

## 2026-12-14 · Planul pentru schelet, /health și CI
- Unealta: Claude Code, /plan.
- Ce am cerut: un plan pentru schelet, /health care verifică baza de date și CI.
- Ce am primit: planul, cu întrebări despre package manager, Node și worker.
- Ce am făcut cu ea: am ales npm și worker-ul mai târziu, când există import. Am cerut în plus npm audit în CI, pentru că la Proiectul I evaluatorul a găsit vulnerabilități. Am aprobat ca /health să fie public (D-015).
- Ce am învățat: lecțiile de la proiectul trecut se pun în CI din prima zi, nu la final.


## 2026-12-17 · Node 22 sau Node 26
- Unealta: Claude Code, /build.
- Ce am cerut: să construiască scheletul pe Node 22, cum stabilisem.
- Ce am primit: agentul a instalat Node 22, apoi a semnalat că Node 26 e versiunea LTS activă, iar 22 e în mentenanță.
- Ce am făcut cu ea: am trecut pe Node 26, pe care îl aveam deja local și pe care a rulat și Proiectul I.
- Ce am învățat: o recomandare marcată „Recommended” nu e automat cea mai bună pentru mine.

## 2026-12-17 · Portul Postgres ocupat
- Unealta: Claude Code, /build.
- Ce am cerut: să ruleze testele pe Postgres și docker compose up.
- Ce am primit: portul 5432 era ocupat de baza de date a Proiectului I. Agentul nu a oprit-o și a făcut portul configurabil (5433 local).
- Ce am făcut cu ea: am verificat că /health răspunde 200 și 503, apoi am oprit eu containerele, inclusiv pe cel de la Proiectul I.
- Ce am învățat: proiectele vechi rămân pornite în Docker și consumă memorie.

## 2026-12-17 · Merge-ul în main
- Unealta: Claude Code.
- Ce am cerut: push pe branch-ul chore/app-skeleton.
- Ce am primit: agentul m-a întrebat dacă unește branch-ul în main după CI.
- Ce am făcut cu ea: am refuzat. Am cerut un Pull Request și am dat eu merge și delete branch după ce am văzut CI-ul verde pe GitHub, ca la Proiectul I.
- Ce am învățat: păstrez controlul asupra a ce intră în main.

## 2026-12-17 · Blocuri adăugate de Next.js în AGENTS.md
- Unealta: Claude Code.
- Ce am cerut: o secțiune cu lecțiile din Proiectul I în AGENTS.md.
- Ce am primit: secțiunea, plus semnalarea unei greșeli: next dev scrisese două blocuri în AGENTS.md, iar agentul le inclusese într-un commit fără să le observe. A scos intenționat nota de la Proiectul I, pentru că AGENTS.md nu are voie să conțină text adresat evaluatorului.
- Ce am făcut cu ea: am păstrat blocul cu regulile Next.js și l-am oprit pe cel de upgrade, care cerea schimbări pe care nu le-am cerut.
- Ce am învățat: verific și fișierele pe care le modifică uneltele, nu doar agentul.


## 2026-12-21 · Interviul cu Unitel și întrebările pe email
- Unealta: Claude (chat).
- Ce am cerut: un ghid pentru interviu și o listă de întrebări pentru client.
- Ce am primit: un ghid cu structura discuției și un document cu 26 de întrebări, cu loc pentru răspunsuri.
- Ce am făcut cu ea: discuția nu a mers după listă, clientul mi-a dat mai mult sfaturi. Am notat ce am aflat (prețul se pune puțin sub piață, sub 15% profit produsul nu merită, de la 2 vânzători în sus nu merită). Apoi am redus întrebările la cele de care chiar depinde codul și i le-am trimis pe email. Am scos întrebarea despre demo, pentru că încă nu știu când e gata proiectul. Clientul mi-a spus că hotness-ul nu se vede prin API și a propus să-l măsurăm cu ajutorul AI-ului. Am refuzat ideea, pentru că ar fi o estimare, nu date reale, și i-am propus să exporte el hotness-ul din panou.
- Ce am învățat: un interviu nu merge mereu după plan; important e să notez ce se spune și să clarific în scris ce a rămas neclar.


## 2026-12-22 · Răspunsurile clientului pe email

- **Unealta:** Claude (chat)
- **Ce am cerut:** să mă ajute să înțeleg ce înseamnă răspunsurile clientului pentru aplicație și să scriu emailul de clarificare.
- **Ce am primit:** formula de preț scoasă din răspunsuri, verificată pe exemplul clientului; ordinea topului; ce mai rămâne neclar; o ciornă de email.
- **Ce am făcut cu ea:** din email am scos punctul despre Altex și compari.ro, pentru că stabilisem deja că folosesc doar eMAG, și pe cel despre nume. Am reformulat partea cu exportul, pentru că clientul îmi arătase panoul pe Meet și voiam doar să-l mai văd o dată. Răspunsurile le-am copiat eu în INTERVIEW.md.
- **Ce am învățat:** datele de acces nu se dau în chat și nici în prompturi, doar în `.env`. Exemplul de calcul al clientului poate deveni direct un test. Rotunjirea la leu poate schimba dacă un produs mai iese sub piață.

## 2026-12-22 · Exportul de oportunități și lista de produse Unitel

- **Unealta:** Claude (chat)
- **Ce am cerut:** să-mi explice ce înseamnă pentru aplicație fișierul-exemplu din export și cele două răspunsuri ale clientului, și să mă ajute cu emailurile.
- **Ce am primit:** ce coloane folosesc din export, că prețul minim trebuie înmulțit cu 1,21, că potrivirea cu NOD se face după codul producătorului, și întrebarea despre produsele pe care Unitel le vinde deja.
- **Ce am făcut cu ea:** Claude propunea să cer direct acces la API-ul eMAG; am întrebat clientul ce variantă preferă, iar el a făcut o listă proprie cu produsele lui. Am scris și am corectat eu emailurile. Pentru Altex și compari.ro am ales un preț introdus manual, nu citit automat de pe site.
- **Ce am învățat:** e mai bine să întreb clientul ce variantă îi e comodă decât să cer acces direct la contul lui. 

## 2026-12-22 · Deploy automat pe Lightsail

- **Unealta:** Claude Code (agentul din proiect) și Claude (chat)
- **Ce am cerut:** agentului, un plan și codul pentru deploy automat pe serverul Lightsail (imagine de producție, Caddy pentru HTTPS, deploy la push pe main). Claude din chat l-am rugat să verifice planul și să mă ghideze prin pașii de pe server și din GitHub.
- **Ce am primit:** de la agent, planul (D-017), apoi codul pe un branch separat, cu teste pentru migrații și PR cu CI verde. Din chat, patru corecturi la plan, pe care i le-am cerut agentului (SHA-ul citit din SSH_ORIGINAL_COMMAND, căi relative în migrate.ts, .dockerignore fără .env și documentele private, rollback cu un buton în Actions), și pașii pentru cheia de deploy, .env-ul de pe server și secretele din GitHub.
- **Ce am făcut cu ea:** am aprobat planul cu corecturile și am făcut eu configurarea: cheia de deploy cu comandă fixă pe server, parola bazei generată direct pe server, amprenta serverului verificată, environment-ul production cu cele 4 secrete și pachetul din ghcr.io făcut public. Primul deploy a picat de două ori cu „Connection timed out”, adică GitHub nu ajungea la server pe portul 22. Am verificat și am corectat trei lucruri: regula SSH din firewall-ul Lightsail (deschisă pentru orice IPv4, fără IPv6), secretele DEPLOY_HOST și DEPLOY_USER (rescrise de mână) și firewall-ul de pe server (ufw). Le-am făcut pe toate odată, așa că nu știu sigur care dintre ele era problema. După re-run, deploy-ul a trecut și /health răspunde pe HTTPS.
- **Ce am învățat:** spre deosebire de P1, unde platforma făcea totul, aici a trebuit să configurez singură drumul de la push până la site. Cheia de deploy poate doar să pornească deploy-ul, nu să deschidă un terminal pe server. Secretele stau în GitHub sau pe server, niciodată în repo. Codul de ieșire 255 vine de la ssh, deci problema era conexiunea, nu aplicația. Data viitoare schimb un singur lucru odată, ca să știu ce a rezolvat problema.

## 2026-12-22 · Deciziile din interviu (D-018 – D-028)

- **Unealta:** Claude Code (agentul din proiect) și Claude (chat)
- **Ce am cerut:** agentului, să transforme răspunsurile clientului din INTERVIEW.md în decizii în registru, fiecare cu citatul exact, fără să rezolve singur neclaritățile. Claude din chat l-am rugat să mă ajute să răspund la neclaritățile găsite de agent.
- **Ce am primit:** de la agent, 10 decizii propuse și o listă de 14 contradicții și neclarități (de exemplu: ce înseamnă „sub piață”, dacă produsele Standard intră în top, ce se întâmplă dacă lista Unitel nu răspunde). Din chat, câte o variantă recomandată pentru fiecare, cele nesigure marcate „de confirmat la demo”.
- **Ce am făcut cu ea:** am corectat două recomandări din chat. Prima: Claude propunea un plafon de 20% la adaos, dar pe Meet clientul spusese clar că pune prețul după piață, oricât de mare iese adaosul (exemplul cu cablul), așa că am cerut regula „prețul pieței − 2%, fără plafon”. A doua: Claude a recomandat să cer clientului acordul pentru inițiale, dar el a spus explicit că nu vrea numele lui, așa că am rămas la „Echipa Unitel” cu rolul și am întrebat profesorul dacă e suficient. Claude și-a corectat singur o recomandare după ce a recitit Lab 2: propusese seed cu date inventate, dar cursul cere seed real, așa că D-028 spune că producția folosește doar date reale, iar testele, extrase reale cu prețurile modificate. Agentul a adăugat de la el două lucruri bune: factorul de modificare a prețurilor nu se scrie în repo și o întrebare despre termenii NOD (Q-019).
- **Ce am învățat:** sugestiile AI trebuie verificate cu ce știu eu de la client și cu cerințele cursului; de două ori recomandarea inițială nu se potrivea. E util ca agentul să listeze neclaritățile în loc să le rezolve singur, iar ce nu e sigur se marchează „de confirmat la demo”, nu se ghicește.


## 2026-12-27 · Funcția de preț

- **Unealta:** Claude Code (agentul) și Claude (chat)
- **Ce am cerut:** agentului, un plan pentru funcția de preț după deciziile D-018 – D-020, cu teste pe exemplele clientului. Claude din chat l-am rugat să verifice planul.
- **Ce am primit:** un plan cu o funcție pură, calcule cu numere întregi (fără erori de rotunjire) și 14 teste, apoi codul cu 15 teste.
- **Ce am făcut cu ea:** la verificare am găsit o greșeală în plan: adaosul în lei din exemplul de 171 lei era 24,92 în loc de 23,92. Am cerut corectura și un test pentru ea, pentru că valoarea asta decide ordinea din top la egalitate. Apoi am aprobat planul.
- **Ce am învățat:** e important să verific calculele din plan, nu doar ideea; o cifră greșită într-un exemplu putea ajunge într-un test greșit. Testele scrise întâi și văzute picând arată că testează ce trebuie.

## 2026-12-27 · Stilul (tokens) și lista ecranelor

- **Unealta:** Claude Code (agentul) și Claude (chat)
- **Ce am cerut:** agentului, să mă intervieveze despre stil și să propună tokens (culori light/dark, fonturi, spațiere), apoi lista ecranelor DS-, fără desene, cum cere Lab 1. Claude din chat m-a ajutat să citesc culorile de pe unitelsibiu.ro și să răspund la întrebări.
- **Ce am primit:** tokens cu culorile Unitel (#0741FF, #DC3545, #333E48), Inter și JetBrains Mono, cu contrastul verificat în ambele teme; o listă de 10 ecrane și 5 componente, legate de cerințe și de roluri, plus 5 puncte deschise.
- **Ce am făcut cu ea:** am cerut text aproape negru pe eticheta Hot (textul alb avea doar 2,57:1); am ales regulile de preț doar pentru citire, ca topul să rămână reproductibil; am pus Respinse și Conturi în meniu; am cerut imaginea produsului pe card; am hotărât că, dacă se respinge un produs, urcă următorul. Logo-ul nu l-am folosit până nu întreb clientul.
- **Ce am învățat:** culorile unui site nu merg automat și pe temă întunecată, trebuie verificat contrastul. Fiecare ecran trebuie să aibă un rost (o cerință), iar fiecare cerință un loc unde se vede.