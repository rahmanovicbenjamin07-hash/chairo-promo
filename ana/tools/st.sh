#!/bin/bash
# tools/st.sh out.jpg cols width "t1,t2,…" (film seconds): stills straight from the page in one sheet, four browsers at once
cd "$(dirname "$0")/.."; D=$(mktemp -d); IFS=, read -ra T <<< "$4"; n=${#T[@]}; N=4; [ $n -lt 4 ] && N=$n
for ((p=0;p<N;p++)); do L=(); for ((i=p;i<n;i+=N)); do L+=("${T[$i]}"); done; (tools/qa-snap.sh "$(IFS=,; echo "${L[*]}")" "$D" | grep -v '^ok\|^loaded') & done; wait
python3 - "$D" "$1" "$2" "$3" "$4" <<'P'
import sys,os
from PIL import Image,ImageDraw
d,o,c,w=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); T=[x for x in sys.argv[5].split(",") if x]; h=w*16//9
im=Image.new("RGB",(c*(w+6)-6,-(-len(T)//c)*(h+6)-6),"white"); dr=ImageDraw.Draw(im)
for i,t in enumerate(T):
    f="%s/s-%s.jpg"%(d,("%f"%float(t)).rstrip("0").rstrip("."))
    if not os.path.exists(f): continue
    x,y=(i%c)*(w+6),i//c*(h+6); im.paste(Image.open(f).convert("RGB").resize((w,h),Image.LANCZOS),(x,y)); dr.text((x+5,y+4),t,fill=(220,0,0))
im.save(o,quality=88)
P
rm -rf "$D"
