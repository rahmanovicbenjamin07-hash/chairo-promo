#!/bin/bash
# tools/frames.sh [width] [from s] [to s] : every frame of the film straight from the page → snaps/fr/00000.jpg …, four browsers at once (about 30 s); then tools/seq.sh cuts strips out of them
cd "$(dirname "$0")/.."; W=${1:-360}; mkdir -p snaps/fr; [ -z "$2" ] && rm -f snaps/fr/*.jpg; N=$(node -e 'global.window={Z:{}};require("./timing.js");console.log(Math.round(window.Z.T.real*30))')
for p in 0 1 2 3; do ( D=$(mktemp -d); tools/qa-snap.sh "$(node -e 'const [n,p]=process.argv.slice(1).map(Number),o=[];const A=Math.round((process.argv[3]||0)*30),B=Math.min(n,process.argv[4]?Math.round(process.argv[4]*30):n),m=B-A;for(let i=A+Math.floor(m*p/4);i<A+Math.floor(m*(p+1)/4);i++)o.push(+(i/30).toFixed(4));console.log(o.join(","))' $N $p $2 $3)" "$D" | grep -v '^ok\|^loaded'
python3 - "$D" $W <<'P'
import os,sys,glob
from PIL import Image
d,w=sys.argv[1],int(sys.argv[2])
for f in glob.glob(d+"/s-*.jpg"):
    t=float(os.path.basename(f)[2:-4]); Image.open(f).resize((w,w*16//9),Image.LANCZOS).save("snaps/fr/%05d.jpg"%round(t*30),quality=86)
P
rm -rf "$D" ) & done; wait; echo "$N frames"; ls snaps/fr | wc -l
