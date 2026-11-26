#!/usr/bin/env bash
set -euo pipefail
APP_DIR="${APP_DIR:-/var/www/vinfast-cnx}"
AUTH_SECRET="${AUTH_SECRET:-$(openssl rand -base64 48)}"

cat > "$APP_DIR/.env" <<EOF
DATABASE_URL="file:/var/www/vinfast-cnx/data/prod.db"
AUTH_SECRET="${AUTH_SECRET}"
AUTH_URL="https://vinfastcongnghexanh.vn"
AUTH_TRUST_HOST="true"
ADMIN_EMAIL="admin@vinfastcongnghexanh.vn"
ADMIN_PASSWORD="VfCnx@2026!ChangeMe"
NEXT_PUBLIC_SITE_URL="https://vinfastcongnghexanh.vn"
NEXT_PUBLIC_DEALER_NAME="VinFast Cong Nghe Xanh"
NEXT_PUBLIC_HOTLINE="0916380707"
NEXT_PUBLIC_HOTLINE_DISPLAY="091 638 07 07"
NEXT_PUBLIC_HOTLINE_2="0816232389"
NEXT_PUBLIC_HOTLINE_2_DISPLAY="0816.2323.89"
NEXT_PUBLIC_ZALO="0916380707"
NEXT_PUBLIC_EMAIL="vinfastcongnghexanh@gmail.com"
NEXT_PUBLIC_ADDRESS="E6/159-160, Quoc Lo 50, Xa Binh Hung, Thanh pho Ho Chi Minh, Viet Nam"
NEXT_PUBLIC_COMPANY_NAME="CONG TY TNHH THUONG MAI DICH VU XE DIEN CONG NGHE XANH"
NEXT_PUBLIC_COMPANY_SHORT_NAME="CONG TY XE DIEN CONG NGHE XANH"
NEXT_PUBLIC_TAX_CODE="0318760757"
NEXT_PUBLIC_REPRESENTATIVE="Tran Le Trung Hieu"
NEXT_PUBLIC_MOIT_VERIFY_URL="https://online.gov.vn/"
EOF

# Keep Vietnamese display strings properly quoted for Node --env-file
python3 - <<'PY'
from pathlib import Path
p = Path("/var/www/vinfast-cnx/.env")
text = p.read_text(encoding="utf-8")
replacements = {
    'NEXT_PUBLIC_DEALER_NAME="VinFast Cong Nghe Xanh"': 'NEXT_PUBLIC_DEALER_NAME="VinFast Công Nghệ Xanh"',
    'NEXT_PUBLIC_ADDRESS="E6/159-160, Quoc Lo 50, Xa Binh Hung, Thanh pho Ho Chi Minh, Viet Nam"': 'NEXT_PUBLIC_ADDRESS="E6/159-160, Quốc Lộ 50, Xã Bình Hưng, Thành phố Hồ Chí Minh, Việt Nam"',
    'NEXT_PUBLIC_COMPANY_NAME="CONG TY TNHH THUONG MAI DICH VU XE DIEN CONG NGHE XANH"': 'NEXT_PUBLIC_COMPANY_NAME="CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ XE ĐIỆN CÔNG NGHỆ XANH"',
    'NEXT_PUBLIC_COMPANY_SHORT_NAME="CONG TY XE DIEN CONG NGHE XANH"': 'NEXT_PUBLIC_COMPANY_SHORT_NAME="CÔNG TY XE ĐIỆN CÔNG NGHỆ XANH"',
    'NEXT_PUBLIC_REPRESENTATIVE="Tran Le Trung Hieu"': 'NEXT_PUBLIC_REPRESENTATIVE="Trần Lê Trung Hiếu"',
}
for a,b in replacements.items():
    text = text.replace(a,b)
p.write_text(text, encoding="utf-8")
print("env written")
PY
chmod 600 "$APP_DIR/.env"
