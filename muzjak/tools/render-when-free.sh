#!/bin/bash
# usage: tools/render-when-free.sh vN  → waits until no other hyperframes render runs, then renders + finalises + copies to video/
cd "$(dirname "$0")/.."
for i in $(seq 1 200); do
  n=$(powershell -NoProfile -Command "@(Get-CimInstance Win32_Process -Filter \"Name='node.exe'\" | Where-Object { \$_.CommandLine -match 'hyperframes' -and \$_.CommandLine -match ' render' }).Count" | tr -d '\r')
  [ "${n:-0}" = "0" ] && break; sleep 15
done
echo "free after $i checks, $(date +%T)"
npm run render -- -o "renders/$1.mp4" 2>&1 | tail -4
node tools/final.mjs "renders/$1.mp4" 2>&1 | tail -8
ls -la renders | tail -5
