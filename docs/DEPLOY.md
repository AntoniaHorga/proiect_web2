# Deploy

Aplicația rulează pe un server AWS Lightsail, la https://unitel-recomandari.duckdns.org (D-017).

## Cum merge

1. Un push pe `main` pornește workflow-ul `ci` (`.github/workflows/ci.yml`).
2. Job-ul `check` rulează typecheck, lint, format, testele pe PostgreSQL, `npm audit` și ledger-lint.
3. Dacă `check` trece, job-ul `image` construiește imaginea de producție (`Dockerfile`, etapa `prod`)
   și o publică în `ghcr.io/antoniahorga/proiect_web2`, cu eticheta SHA-ului commit-ului și `latest`.
4. Job-ul `deploy` intră prin SSH pe server cu cheia de deploy. Cheia poate rula doar
   `~/app/deploy.sh`, care primește SHA-ul și:
   - descarcă `docker-compose.prod.yml` și `Caddyfile` de pe GitHub pentru acel SHA;
   - face `docker compose pull`;
   - rulează migrațiile (`node src/server/db/migrate.ts`);
   - face `docker compose up -d`.
5. La final, job-ul verifică `https://unitel-recomandari.duckdns.org/health` (200 așteptat, până la 5 minute).

Pe server, în `~/app/`:

| Fișier | De unde vine |
|---|---|
| `deploy.sh` | copiat de mână din `deploy/deploy.sh` (vezi „Când se schimbă deploy.sh”) |
| `.env` | creat de mână, doar pe server, după `deploy/.env.production.example` |
| `docker-compose.prod.yml`, `Caddyfile` | scrise de `deploy.sh` la fiecare deploy |

Datele stau în volumul Docker `pgdata`. Nu rula niciodată `docker compose down -v` pe server: șterge baza de date.

## Configurarea, o singură dată

Pașii se fac pe laptop, pe server și în GitHub. Cheia `lightsail_web2` rămâne a ta, pentru administrare;
GitHub Actions primește o cheie separată.

### 1. Cheia de deploy (pe laptop)

```bash
ssh-keygen -t ed25519 -N "" -C "github-actions-deploy" -f ~/.ssh/web2_deploy
```

Rezultă `~/.ssh/web2_deploy` (privată, merge în GitHub) și `~/.ssh/web2_deploy.pub` (publică, merge pe server).

### 2. Serverul

```bash
ssh -i ~/.ssh/lightsail_web2 ubuntu@13.62.24.153 'mkdir -p ~/app'
scp -i ~/.ssh/lightsail_web2 deploy/deploy.sh ubuntu@13.62.24.153:~/app/deploy.sh
ssh -i ~/.ssh/lightsail_web2 ubuntu@13.62.24.153 'chmod 700 ~/app/deploy.sh'
```

Apoi, pe server (`ssh -i ~/.ssh/lightsail_web2 ubuntu@13.62.24.153`):

1. Creează `~/app/.env` după `deploy/.env.production.example`. Generează parola acolo, cu
   `openssl rand -hex 24`, apoi `chmod 600 ~/app/.env`.
2. Adaugă în `~/.ssh/authorized_keys` o linie nouă: conținutul lui `~/.ssh/web2_deploy.pub`,
   cu restricțiile în față, pe un singur rând:

   ```text
   restrict,command="/home/ubuntu/app/deploy.sh" ssh-ed25519 AAAA… github-actions-deploy
   ```

   Linia existentă, a cheii `lightsail_web2`, rămâne neschimbată.
3. Notează amprenta serverului: `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub`.

### 3. Amprenta serverului (pe laptop)

```bash
ssh-keyscan -t ed25519 13.62.24.153 > /tmp/web2_known_hosts
ssh-keygen -lf /tmp/web2_known_hosts
```

Amprenta afișată trebuie să fie aceeași cu cea de la pasul 2.3. Dacă diferă, oprește-te.

### 4. GitHub

În repo → Settings → Environments → New environment `production`:

- Deployment branches and tags: „Selected branches”, doar `main`.
- Environment secrets:

| Secret | Valoare |
|---|---|
| `DEPLOY_SSH_KEY` | conținutul fișierului privat `~/.ssh/web2_deploy` (nu `.pub`) |
| `DEPLOY_KNOWN_HOSTS` | conținutul lui `/tmp/web2_known_hosts`, verificat la pasul 3 |
| `DEPLOY_HOST` | `13.62.24.153` |
| `DEPLOY_USER` | `ubuntu` |

După ce ai salvat secretul, poți șterge `~/.ssh/web2_deploy` de pe laptop; dacă ai nevoie, generezi alta.

### 5. Pachetul public (după primul job `image` reușit)

GitHub → profilul tău → Packages → `proiect_web2` → Package settings → Change visibility → Public.
Până atunci serverul nu poate descărca imaginea și primul deploy pică la `docker compose pull`;
după ce pachetul e public, rulează din nou job-ul `deploy` (Re-run failed jobs).

### 6. Verificarea cheii

```bash
ssh -i ~/.ssh/web2_deploy ubuntu@13.62.24.153
```

Trebuie să afișeze `deploy: expected exactly one 40-character commit SHA…` și să închidă conexiunea,
fără shell.

## Rollback

Imaginile rămân în ghcr.io, una pentru fiecare commit de pe `main`.

1. Găsește SHA-ul complet al versiunii bune: `git log --format='%H %s' main`.
2. GitHub → Actions → `ci` → Run workflow, pe branch-ul `main`, cu `sha` = acel SHA (40 de caractere).
3. Rulează doar job-ul `deploy`: aduce imaginea acelui commit, rulează migrațiile și verifică `/health`.

Migrațiile nu se anulează la rollback. Dacă o migrare a schimbat schema, versiunea veche trebuie să
meargă și pe schema nouă; altfel, repari cu un commit nou pe `main`.

## Când se schimbă deploy.sh

`deploy.sh` nu se actualizează singur. După merge-ul unei schimbări în `deploy/deploy.sh`:

```bash
scp -i ~/.ssh/lightsail_web2 deploy/deploy.sh ubuntu@13.62.24.153:~/app/deploy.sh
```

## Verificare de mână

```bash
curl -fsS https://unitel-recomandari.duckdns.org/health
# {"status":"ok","database":"ok"}
```
