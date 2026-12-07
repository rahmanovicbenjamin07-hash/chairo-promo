#!/bin/zsh
# shot.sh <dir> [query] → <dir>/still.png  (headless Chromium, SwiftShader WebGL; needs the stills server on :8771)
HS=$(ls -d ~/Library/Caches/ms-playwright/chromium_headless_shell-1255/*/chrome-headless-shell | head -1)
OUT=${3:-$1/still.png}
"$HS" --headless --disable-gpu-sandbox --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars \
  --window-size=1080,1920 --force-device-scale-factor=1 --virtual-time-budget=20000 --run-all-compositor-stages-before-draw \
  --screenshot="$PWD/$OUT" "http://127.0.0.1:8771/directions/$1/index.html${2:+?$2}" 2>/dev/null
ls -la "$OUT"
