#!/usr/bin/env bash
# One-shot VPS bootstrap for Ubuntu 22.04/24.04
# Run as root (or sudo): bash deploy/setup-vps.sh
#
# Prerequisites:
# - Domain A records point to this server
# - Repo already at /var/www/vinfast-cnx (git clone or rsync)
# - .env created from .env.production.example with real secrets
set -euo pipefail

APP_DIR="${APP_DIR:-/var/www/vinfast-cnx}"
DOMAIN="${DOMAIN:-vinfastcongnghexanh.vn}"
NODE_MAJOR="${NODE_MAJOR:-20}"

echo "==> App dir: $APP_DIR"
echo "==> Domain:  $DOMAIN"

if [[ ! -d "$APP_DIR" ]]; then
  echo "ERROR: $APP_DIR not found. Clone/upload the project first."
  exit 1
fi

if [[ ! -f "$APP_DIR/.env" ]]; then
  echo "ERROR: $APP_DIR/.env missing. Copy .env.production.example → .env and fill secrets."
  exit 1
fi

export DEBIAN_FRONTEND=noninteractive

echo "==> Installing system packages"
apt-get update -y
apt-get install -y curl ca-certificates gnupg nginx certbot python3-certbot-nginx ufw

if ! command -v node >/dev/null 2>&1 || [[ "$(node -v | sed 's/v//' | cut -d. -f1)" -lt "$NODE_MAJOR" ]]; then
  echo "==> Installing Node.js $NODE_MAJOR"
  curl -fsSL "https://deb.nodesource.com/setup_${NODE_MAJOR}.x" | bash -
  apt-get install -y nodejs
fi

echo "==> Installing PM2"
npm install -g pm2

echo "==> Preparing data directory for SQLite"
mkdir -p "$APP_DIR/data"
chown -R www-data:www-data "$APP_DIR/data" || true
chmod 775 "$APP_DIR/data"

cd "$APP_DIR"

echo "==> npm ci"
npm ci

echo "==> Prisma generate + db push + seed"
npx prisma generate
npx prisma db push
npm run db:seed

echo "==> Building Next.js"
npm run build
bash "$APP_DIR/deploy/prepare-standalone.sh"

echo "==> Configuring Nginx"
cp "$APP_DIR/deploy/nginx.conf" "/etc/nginx/sites-available/$DOMAIN"
ln -sfn "/etc/nginx/sites-available/$DOMAIN" "/etc/nginx/sites-enabled/$DOMAIN"
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl enable nginx
systemctl reload nginx

echo "==> Starting app with PM2"
pm2 delete vinfast-cnx >/dev/null 2>&1 || true
pm2 start "$APP_DIR/ecosystem.config.cjs"
pm2 save
pm2 startup systemd -u root --hp /root >/dev/null || true

echo "==> Firewall (allow SSH/HTTP/HTTPS)"
ufw allow OpenSSH || true
ufw allow 'Nginx Full' || true
ufw --force enable || true

echo "==> Requesting Let's Encrypt certificate"
certbot --nginx -d "$DOMAIN" -d "www.$DOMAIN" --non-interactive --agree-tos --register-unsafely-without-email --redirect || {
  echo "WARN: certbot failed (DNS not ready?). Site may still work on HTTP."
}

echo ""
echo "Done."
echo "  Site:  https://$DOMAIN"
echo "  Admin: https://$DOMAIN/admin/login"
echo "  PM2:   pm2 status"
echo "  Logs:  pm2 logs vinfast-cnx"
