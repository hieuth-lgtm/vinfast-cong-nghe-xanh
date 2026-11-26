#!/usr/bin/env bash
set -euo pipefail
BASE=https://vinfastcongnghexanh.vn
rm -f /tmp/vf3.txt
CSRF=$(curl -sS -c /tmp/vf3.txt -b /tmp/vf3.txt "$BASE/api/auth/csrf" | python3 -c 'import sys,json; print(json.load(sys.stdin)["csrfToken"])')
curl -sS -c /tmp/vf3.txt -b /tmp/vf3.txt -D /tmp/vf3h.txt -o /dev/null \
  -X POST "$BASE/api/auth/callback/credentials" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  --data-urlencode "csrfToken=$CSRF" \
  --data-urlencode "email=admin@vinfastcongnghexanh.vn" \
  --data-urlencode "password=Admin@123456" \
  --data-urlencode "redirect=false" \
  --data-urlencode "json=true"
echo "login done"
curl -sS -b /tmp/vf3.txt -D /tmp/vf3admin.txt -o /dev/null -w "admin:%{http_code}\n" "$BASE/admin"
echo "--- admin headers ---"
grep -iE 'HTTP/|location:' /tmp/vf3admin.txt || true
# session endpoint
curl -sS -b /tmp/vf3.txt "$BASE/api/auth/session"; echo
# check process has AUTH_SECRET
PID=$(pgrep -f '.next/standalone/server.js' | head -1)
echo "PID=$PID"
tr '\0' '\n' < /proc/$PID/environ | grep -E '^(AUTH_SECRET|DATABASE_URL|AUTH_URL)=' || echo 'missing env in process'
