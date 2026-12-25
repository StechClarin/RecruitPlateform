#!/bin/sh
set -e

echo "Synchronisation du schéma Prisma avec PostgreSQL..."
prisma db push --skip-generate

echo "Démarrage du serveur Next.js (CapTalent)..."
exec node server.js
