#!/usr/bin/env bash
set -euo pipefail
echo "[PagoYo] Installing dependencies..."
pushd backend >/dev/null
npm install
popd >/dev/null
pushd frontend >/dev/null
npm install
popd >/dev/null

echo "[PagoYo] Creating .env.local if NEXT_PUBLIC_API_URL not present..."
if [ ! -f frontend/.env.local ]; then
  echo "NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL:-http://localhost:3001}" > frontend/.env.local
fi

echo "[PagoYo] Done. Use these commands in two terminals:"
echo "  cd backend && npm run start"
echo "  cd frontend && npm run dev"
