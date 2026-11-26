from pathlib import Path
import re

env_path = Path("/var/www/vinfast-cnx/.env")
old = env_path.read_text(encoding="utf-8", errors="ignore") if env_path.exists() else ""
m = re.search(r"^AUTH_SECRET=(.*)$", old, re.M)
auth = m.group(1).strip().strip('"').strip("'") if m else "change-me-please-use-openssl"

env_path.write_text(
    "\n".join(
        [
            'DATABASE_URL="file:/var/www/vinfast-cnx/data/prod.db"',
            f'AUTH_SECRET="{auth}"',
            'AUTH_URL="https://vinfastcongnghexanh.vn"',
            'AUTH_TRUST_HOST="true"',
            'ADMIN_EMAIL="admin@vinfastcongnghexanh.vn"',
            'ADMIN_PASSWORD="Admin@123456"',
            'NEXT_PUBLIC_SITE_URL="https://vinfastcongnghexanh.vn"',
            'NEXT_PUBLIC_DEALER_NAME="VinFast Cong Nghe Xanh"',
            'NEXT_PUBLIC_HOTLINE="0916380707"',
            'NEXT_PUBLIC_HOTLINE_DISPLAY="091.638.0707"',
            'NEXT_PUBLIC_HOTLINE_2="0816232389"',
            'NEXT_PUBLIC_HOTLINE_2_DISPLAY="0816.2323.89"',
            'NEXT_PUBLIC_ZALO="0916380707"',
            'NEXT_PUBLIC_EMAIL="vinfastcongnghexanh@gmail.com"',
            'NEXT_PUBLIC_ADDRESS="E6/159-160 QL50 Binh Hung TP.HCM"',
            'NEXT_PUBLIC_COMPANY_NAME="CTY TNHH TM DV XE DIEN CONG NGHE XANH"',
            'NEXT_PUBLIC_COMPANY_SHORT_NAME="CTY XE DIEN CONG NGHE XANH"',
            'NEXT_PUBLIC_TAX_CODE="0318760757"',
            'NEXT_PUBLIC_REPRESENTATIVE="Tran Le Trung Hieu"',
            'NEXT_PUBLIC_MOIT_VERIFY_URL="https://online.gov.vn/"',
            "",
        ]
    ),
    encoding="utf-8",
)
print("env rewritten ok")
