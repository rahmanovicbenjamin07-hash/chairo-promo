#!/bin/bash
# tools/at.sh out.jpg cols width t1 t2 …  (t = story seconds, or a cue / line name with ±s: "stop+.2", "l3+.1") : stills in one sheet
cd "$(dirname "$0")/.."; o=$1; c=$2; w=$3; shift 3
q=$(node -e 'global.window={Z:{}};require("./timing.js");const T=window.Z.T,k=T.speed,g=(x)=>{const m=x.match(/^([a-zA-Z]\w*?)(?:\[(\d)\])?([+-][\d.]+)?$/);if(!m)return +x;let v=T.cues[m[1]];if(v===undefined)v=T.lines[m[1]].start;if(m[2])v=v[+m[2]];return v+ +(m[3]||0)};console.log(process.argv.slice(1).map(x=>+(Math.round(Math.max(0,g(x))/k*30)/30).toFixed(4)).join(" "))' "$@")
d=$(mktemp -d); tools/qa-snap.sh "$(echo $q | tr ' ' ',')" "$d" | grep -v '^ok\|^loaded'; f=(); for x in $q; do f+=("$d/s-$x.jpg"); done
python3 - "$o" "$c" "$w" "${f[@]}" <<'P'
import sys
from PIL import Image
out,cols,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); ims=[Image.open(f).convert("RGB") for f in sys.argv[4:]]; h=w*16//9; rows=(len(ims)+cols-1)//cols; S=Image.new("RGB",(cols*(w+6),rows*(h+6)),"#222")
for i,im in enumerate(ims): S.paste(im.resize((w,h),Image.LANCZOS),((i%cols)*(w+6),(i//cols)*(h+6)))
S.save(out,quality=88)
P
rm -rf "$d"
