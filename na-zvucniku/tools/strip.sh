#!/bin/bash
# tools/strip.sh out.jpg cols from to step [width] : a strip straight from the page (no full frame dump), four browsers at once. from / to = a cue with ±s ("go-.1") or seconds (film time); step = every n-th frame
cd "$(dirname "$0")/.."; D=$(mktemp -d); T=$(node -e 'global.window={Z:{}};require("./timing.js");const T=window.Z.T,k=T.speed,P=(x)=>{const m=/^([a-z]\w*)([+-][\d.]+)?$/i.exec(x);if(!m)return +x;if(T.cues[m[1]]==null)throw Error("no cue "+m[1]);return T.cues[m[1]]/k+ +(m[2]||0)};const [a,b,s]=process.argv.slice(1),o=[];for(let i=Math.max(0,Math.round(P(a)*30));i<=Math.min(Math.round(P(b)*30),Math.round(T.real*30)-1);i+=+s)o.push(+(i/30).toFixed(4));console.log(o.join(" "))' "$3" "$4" "$5")
for p in 0 1 2 3; do L=$(echo $T | tr ' ' '\n' | awk "NR%4==$p" | paste -sd, -); [ -n "$L" ] && tools/qa-snap.sh "$L" "$D" | grep -v '^ok\|^loaded' & done; wait
python3 - "$D" "$1" "$2" "${6:-240}" <<'P'
import sys,glob,os
from PIL import Image,ImageDraw
d,o,c,w=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); f=sorted(glob.glob(d+"/s-*.jpg"),key=lambda x:float(os.path.basename(x)[2:-4])); h=w*16//9; im=Image.new("RGB",(c*(w+4),-(-len(f)//c)*(h+4)),"white"); q=ImageDraw.Draw(im)
for i,x in enumerate(f): p=(i%c*(w+4),i//c*(h+4)); im.paste(Image.open(x).resize((w,h),Image.LANCZOS),p); q.text((p[0]+4,p[1]+3),os.path.basename(x)[2:-4][:6],fill=(200,0,0))
im.save(o,quality=86); print(len(f),"frames")
P
rm -rf "$D"
