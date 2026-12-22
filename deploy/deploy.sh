#!/usr/bin/env bash
# Deploys one commit on the Lightsail server (D-017). It is the forced command of the
# deploy key in ~/.ssh/authorized_keys, so it runs for every login with that key and
# the commit SHA arrives in SSH_ORIGINAL_COMMAND. Lives on the server as ~/app/deploy.sh,
# next to ~/app/.env; docs/DEPLOY.md says how to install and update it.
set -euo pipefail

sha="${SSH_ORIGINAL_COMMAND:-}"
if [[ ! "$sha" =~ ^[0-9a-f]{40}$ ]]; then
  echo "deploy: expected exactly one 40-character commit SHA, got something else" >&2
  exit 2
fi

cd "$(dirname "$(readlink -f "$0")")"
if [[ ! -f .env ]]; then
  echo "deploy: $(pwd)/.env is missing (see deploy/.env.production.example)" >&2
  exit 1
fi

raw="https://raw.githubusercontent.com/AntoniaHorga/proiect_web2/$sha"
echo "deploy: fetching the compose file and the Caddyfile for $sha"
curl -fsSL "$raw/docker-compose.prod.yml" -o docker-compose.prod.yml.new
curl -fsSL "$raw/Caddyfile" -o Caddyfile.new
mv docker-compose.prod.yml.new docker-compose.prod.yml
caddyfile_changed=false
if ! cmp -s Caddyfile.new Caddyfile 2>/dev/null; then
  # cp, not mv: the Caddyfile is bind-mounted as a file, so it must keep its inode.
  cp Caddyfile.new Caddyfile
  caddyfile_changed=true
fi
rm -f Caddyfile.new

export IMAGE_TAG="$sha"
compose=(docker compose -f docker-compose.prod.yml)

echo "deploy: pulling the images"
"${compose[@]}" pull
echo "deploy: running the migrations"
"${compose[@]}" run --rm web node src/server/db/migrate.ts
echo "deploy: starting the services"
"${compose[@]}" up -d --remove-orphans
if [[ "$caddyfile_changed" == true ]]; then
  "${compose[@]}" restart caddy
fi
# Images unused for a week go; recent ones stay for a quick rollback.
docker image prune -af --filter "until=168h" >/dev/null
echo "deploy: done, $sha is running"
