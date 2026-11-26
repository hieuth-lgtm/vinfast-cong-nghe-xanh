#!/usr/bin/env bash
# Redeploy after code changes (run on VPS inside app dir).
set -euo pipefail

APP_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$APP_DIR"

echo "==> Pull / sync code first if needed, then:"
npm ci
npx prisma generate
npx prisma db push
npm run build
bash "$APP_DIR/deploy/prepare-standalone.sh"
pm2 restart vinfast-cnx
pm2 status
echo "Updated."
