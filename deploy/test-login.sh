#!/usr/bin/env bash
set -euo pipefail
rm -f /tmp/vf.txt /tmp/vf-headers.txt /tmp/vf-body.txt
CSRF=$(curl -sS -c /tmp/vf.txt -b /tmp/vf.txt http://127.0.0.1:3000/api/auth/csrf | python3 -c 'import sys,json; print(json.load(sys.stdin)["csrfToken"])')
echo "CSRF=$CSRF"
curl -sS -c /tmp/vf.txt -b /tmp/vf.txt -D /tmp/vf-headers.txt -o /tmp/vf-body.txt \
  -X POST "http://127.0.0.1:3000/api/auth/callback/credentials" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  --data-urlencode "csrfToken=$CSRF" \
  --data-urlencode "email=admin@vinfastcongnghexanh.vn" \
  --data-urlencode "password=Admin@123456" \
  --data-urlencode "redirect=false" \
  --data-urlencode "json=true" \
  -w "http:%{http_code}\n"
echo "--- headers ---"
head -40 /tmp/vf-headers.txt
echo "--- body ---"
cat /tmp/vf-body.txt; echo
echo "--- cookies ---"
cat /tmp/vf.txt
echo "--- recent err ---"
pm2 logs vinfast-cnx --err --lines 15 --nostream | tail -20
