#!/usr/bin/env bash
set -euo pipefail
BASE=https://vinfastcongnghexanh.vn
rm -f /tmp/vf2.txt /tmp/vf2-headers.txt /tmp/vf2-body.txt
CSRF=$(curl -sS -c /tmp/vf2.txt -b /tmp/vf2.txt "$BASE/api/auth/csrf" | python3 -c 'import sys,json; print(json.load(sys.stdin)["csrfToken"])')
echo "CSRF=$CSRF"
curl -sS -c /tmp/vf2.txt -b /tmp/vf2.txt -D /tmp/vf2-headers.txt -o /tmp/vf2-body.txt \
  -X POST "$BASE/api/auth/callback/credentials" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  --data-urlencode "csrfToken=$CSRF" \
  --data-urlencode "email=admin@vinfastcongnghexanh.vn" \
  --data-urlencode "password=Admin@123456" \
  --data-urlencode "redirect=false" \
  --data-urlencode "json=true" \
  -w "http:%{http_code}\n"
echo "--- headers ---"
grep -iE 'HTTP/|location:|set-cookie:' /tmp/vf2-headers.txt || true
echo "--- admin with cookie ---"
curl -sS -o /dev/null -w "admin:%{http_code}\n" -b /tmp/vf2.txt "$BASE/admin"
