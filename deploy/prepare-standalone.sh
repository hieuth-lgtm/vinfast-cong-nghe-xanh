#!/usr/bin/env bash
# After `npm run build`, copy assets Next standalone needs at runtime.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
STANDALONE="$ROOT/.next/standalone"

if [[ ! -f "$STANDALONE/server.js" ]]; then
  echo "Missing $STANDALONE/server.js — run npm run build first."
  exit 1
fi

mkdir -p "$STANDALONE/.next"
rm -rf "$STANDALONE/public"
cp -a "$ROOT/public" "$STANDALONE/public"
rm -rf "$STANDALONE/.next/static"
cp -a "$ROOT/.next/static" "$STANDALONE/.next/static"

# Prisma needs schema + engines relative to runtime when using SQLite file DB
mkdir -p "$STANDALONE/prisma"
cp -a "$ROOT/prisma/schema.prisma" "$STANDALONE/prisma/schema.prisma"
if [[ -d "$ROOT/node_modules/.prisma" ]]; then
  mkdir -p "$STANDALONE/node_modules"
  rm -rf "$STANDALONE/node_modules/.prisma" "$STANDALONE/node_modules/@prisma"
  cp -a "$ROOT/node_modules/.prisma" "$STANDALONE/node_modules/.prisma"
  cp -a "$ROOT/node_modules/@prisma" "$STANDALONE/node_modules/@prisma"
fi

echo "Standalone ready: $STANDALONE"
