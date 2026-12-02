#!/bin/bash
# One per-shop version:  bash tools/render-shop.sh <shopKey>   (keys in config.js → Z.SHOPS; "kenan" = the generic film)
# Builds with that shop, renders, muxes the exact mix, copies to video/saloni/<name>.mp4, then switches config back to "kenan".
set -e
cd "$(dirname "$0")/.."
KEY="$1"; [ -z "$KEY" ] && { echo "usage: render-shop.sh <shopKey>"; exit 1; }
sed -i "s/^window.Z.shopKey = \".*\";/window.Z.shopKey = \"$KEY\";/" config.js
node tools/build.mjs | grep -E "^film"
npx --yes hyperframes@0.9.94 render -o "renders/shop-$KEY.mp4" 2>&1 | grep -E "capture ·|rror" || true
node tools/final.mjs | tail -1
NAME=$(node -e "global.window={};require('vm').runInNewContext(require('fs').readFileSync('config.js','utf8'),{window});console.log(window.Z.SHOPS['$KEY'].name)")
mkdir -p video/saloni && cp "renders/shop-$KEY-final.mp4" "video/saloni/Glasovna poruka - $NAME.mp4"
sed -i "s/^window.Z.shopKey = \".*\";/window.Z.shopKey = \"kenan\";/" config.js
node tools/build.mjs > /dev/null
echo "done: video/saloni/Glasovna poruka - $NAME.mp4"
