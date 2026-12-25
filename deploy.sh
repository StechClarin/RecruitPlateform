#!/usr/bin/env bash
set -euo pipefail

echo "==> Reconstruction et redémarrage des conteneurs CapTalent..."
docker compose up -d --build --remove-orphans

echo "==> Suppression des anciennes images Docker inutilisées (dangling)..."
docker image prune -f

echo "==> Nettoyage du cache de build Docker ancien..."
docker builder prune -f --filter "until=24h"

echo "==> État actuel des conteneurs :"
docker compose ps

