#!/bin/bash
# tools/seq.sh out.jpg cols from to step [width]: a strip from snaps/fr; from / to = a cue name with ±s ("pull-.1") or seconds
cd "$(dirname "$0")/.."; python3 - "$@" <<'P'
import sys,re,json,subprocess
from PIL import Image,ImageDraw
o,c,a,b,s=sys.argv[1],int(sys.argv[2]),sys.argv[3],sys.argv[4],int(sys.argv[5]); w=int(sys.argv[6]) if len(sys.argv)>6 else 200
q=json.loads(subprocess.run(["node","-e",'global.window={Z:{}};require("./timing.js");const T=window.Z.T,k=T.speed||1,o={};for(const n in T.cues)if(typeof T.cues[n]==="number")o[n]=T.cues[n]/k;console.log(JSON.stringify(o))'],capture_output=True,text=True).stdout)
def T(x):
    m=re.match(r"^([a-z]\w*)([+-][\d.]+)?$",x,re.I); return q[m[1]]+float(m[2] or 0) if m else float(x)
fr=list(range(round(T(a)*30),round(T(b)*30)+1,s)); h=w*16//9; im=Image.new("RGB",(c*(w+4),-(-len(fr)//c)*(h+4)),"white"); d=ImageDraw.Draw(im)
for i,f in enumerate(fr):
    x,y=(i%c)*(w+4),i//c*(h+4); im.paste(Image.open("snaps/fr/%05d.jpg"%f).resize((w,h)),(x,y)); d.text((x+4,y+3),"%.2f"%(f/30),fill=(200,0,0))
im.save(o,quality=88)
P
