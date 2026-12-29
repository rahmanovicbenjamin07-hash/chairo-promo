#!/bin/bash
# tools/key.sh [names…] → snaps/key/<nn-name>.jpg : the key stills, their times taken from the cues (never typed).
cd "$(dirname "$0")/.."; rm -rf snaps/.k$$; mkdir -p snaps/key
node -e '
global.window={Z:{}};require("./timing.js");const T=window.Z.T,c=T.cues,s=(i)=>T.lines[i].start,e=(i)=>T.lines[i].end,w=(i,n)=>T.lines[i].words[n],mid=(i,k=.5)=>s(i)+k*(e(i)-s(i));
const K={"01-frame0":0,"02-iseen":c.iSeen+.5,"03-fno":c.fNo+.4,"04-l2":mid("l2"),"05-l4":mid("l4"),"06-l5a":mid("l5a"),"07-ion":c.iOn+.3,"08-l6":mid("l6"),"09-jump":c.jump+.12,"10-l7":mid("l7",.32),"11-ring":c.iRing+.4,"12-story":c.opn+.4,"13-l8":mid("l8",.7),"14-iwait":mid("l9"),"15-fwait":c.fWait+.05,"15b-sigh":s("l10")+.55,"16-fall":c.fall+.35,"17-fall2":c.fall+.7*(c.horn-c.fall),"18-horn":c.horn+.1,"19-shop":c.shop+.2,"20-bz3":c.bz3+.2,"21-l11":mid("l11",.3),"22-l11b":w("l11",3)+.1,"23-ans":c.ans+.3,"24-bz5":c.bz5+.35,"25-svi":c.svi+.3,"26-bz7":c.bz7+.2,"27-l12b":w("l12",8)+.2,"28-osisao":w("l12",11)+.3,"29-bz10":c.bz10+.25,"30-eye":c.eye+.3,"31-l14":w("l14",3)+.06,"32-link":c.iLink+.5,"33-l15":mid("l15"),"34-ph":c.ph+.3,"35-l16":mid("l16"),"36-ok":c.ok+.35,"37-l17":mid("l17"),"38-cut":(c.cut0+c.cut1)/2,"39-l18":mid("l18"),"40-l19":w("l19",1)+.1,"40b-termin":w("l19",5),"41-look":c.turn+.4,"42-l20":mid("l20"),"43-cta":c.cta+1.2};
const a=process.argv.slice(1);for(const k in K)if(!a.length||a.some(q=>k.startsWith(q)))console.log(k,Math.max(0,Math.round(K[k]/T.speed*30)/30).toFixed(4))' "$@" > snaps/.kt$$
tools/qa-snap.sh "$(awk '{print $2}' snaps/.kt$$ | paste -sd, -)" snaps/.k$$ | grep -v '^ok\|^loaded'
while read n t; do f=$(node -e 'console.log(Number(process.argv[1]))' $t); cp "snaps/.k$$/s-$f.jpg" "snaps/key/$n.jpg"; done < snaps/.kt$$; rm -rf snaps/.k$$ snaps/.kt$$
