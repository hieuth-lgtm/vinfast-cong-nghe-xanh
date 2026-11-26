#!/usr/bin/env bash
set -euo pipefail
cd /var/www/vinfast-cnx

python3 deploy/rewrite-env.py

# Load env for node scripts without bash word-splitting issues
export DATABASE_URL='file:/var/www/vinfast-cnx/data/prod.db'
export ADMIN_EMAIL='admin@vinfastcongnghexanh.vn'
export ADMIN_PASSWORD='Admin@123456'

node deploy/fix-admin.mjs
node deploy/probe-login.mjs

# Restore standalone PM2 runner
cat > ecosystem.config.cjs <<'EOF'
module.exports = {
  apps: [
    {
      name: "vinfast-cnx",
      cwd: "/var/www/vinfast-cnx",
      script: ".next/standalone/server.js",
      interpreter: "node",
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      max_memory_restart: "512M",
      env: {
        NODE_ENV: "production",
        PORT: "3000",
        HOSTNAME: "127.0.0.1",
        DATABASE_URL: "file:/var/www/vinfast-cnx/data/prod.db",
        AUTH_URL: "https://vinfastcongnghexanh.vn",
        AUTH_TRUST_HOST: "true",
        ADMIN_EMAIL: "admin@vinfastcongnghexanh.vn",
        ADMIN_PASSWORD: "Admin@123456",
      },
      node_args: "--env-file=/var/www/vinfast-cnx/.env",
    },
  ],
};
EOF

# Inject AUTH_SECRET into ecosystem from .env
AUTH_SECRET=$(python3 - <<'PY'
from pathlib import Path
import re
text=Path('/var/www/vinfast-cnx/.env').read_text(encoding='utf-8')
m=re.search(r'^AUTH_SECRET="?(.*?)"?$', text, re.M)
print(m.group(1) if m else 'missing')
PY
)
# also write AUTH_SECRET into .env already

bash deploy/prepare-standalone.sh
# Copy .env into standalone so relative loads work too
cp /var/www/vinfast-cnx/.env /var/www/vinfast-cnx/.next/standalone/.env

pm2 delete vinfast-cnx >/dev/null 2>&1 || true
AUTH_SECRET="$AUTH_SECRET" pm2 start ecosystem.config.cjs --update-env
# Force secret into running process via pm2 set env
pm2 restart vinfast-cnx --update-env
pm2 save
sleep 2
curl -sS -o /dev/null -w "home:%{http_code}\n" http://127.0.0.1:3000/
echo "Login with admin@vinfastcongnghexanh.vn / Admin@123456"
