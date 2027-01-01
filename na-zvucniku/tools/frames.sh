#!/bin/bash
# tools/frames.sh [width] : every frame of the film straight from the page → snaps/fr/00000.jpg …, four browsers at once (about 30 s); then tools/seq.sh cuts strips out of them
cd "$(dirname "$0")/.."; W=${1:-360}; rm -rf snaps/fr; mkdir -p snaps/fr; N=$(node -e 'global.window={Z:{}};require("./timing.js");console.log(Math.round(window.Z.T.real*30))')
for p in 0 1 2 3 4 5; do ( D=$(mktemp -d); tools/qa-snap.sh "$(node -e 'const [n,p]=process.argv.slice(1).map(Number),o=[];for(let i=Math.floor(n*p/6);i<Math.floor(n*(p+1)/6);i++)o.push(+(i/30).toFixed(4));console.log(o.join(","))' $N $p)" "$D" | grep -v '^ok\|^loaded'
python3 - "$D" $W <<'P'
import os,sys,glob
from PIL import Image
d,w=sys.argv[1],int(sys.argv[2])
for f in glob.glob(d+"/s-*.jpg"):
    t=float(os.path.basename(f)[2:-4]); Image.open(f).resize((w,w*16//9),Image.LANCZOS).save("snaps/fr/%05d.jpg"%round(t*30),quality=86)
P
rm -rf "$D" ) & done; wait; echo "$N frames"; ls snaps/fr | wc -l
