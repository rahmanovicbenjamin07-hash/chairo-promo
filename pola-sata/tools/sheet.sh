#!/bin/bash
# tools/sheet.sh <outdir> <cols> "t1,t2,…" [width] : stills + one contact sheet <outdir>/sheet.jpg
D="$(cd "$(dirname "$0")/.." && pwd)"; rm -rf "$1"; mkdir -p "$1"; O="$(cd "$1" && pwd)"; "$D/tools/qa-snap.sh" "$3" "$O" 2>&1 | grep -v "^ok\|loaded, 3D" | head -8
cd "$O"; N=$(echo "$3" | tr ',' '\n' | grep -c .); node -e 'process.stdout.write(process.argv[1].split(",").map(x=>"file \x27s-"+(+x)+".jpg\x27\n").join(""))' "$3" > l.txt; ffmpeg -v error -y -f concat -safe 0 -i l.txt -vf "scale=${4:-480}:-1,tile=$2x$(( (N+$2-1)/$2 )):padding=6" -frames:v 1 sheet.jpg
