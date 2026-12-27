#!/bin/bash
# tools/key.sh [names…] → snaps/key/<nn-name>.jpg : the key stills, their times taken from the cues (never typed).
cd "$(dirname "$0")/.."; rm -rf snaps/.k$$; mkdir -p snaps/key
node -e '
global.window={Z:{}};require("./timing.js");const T=window.Z.T,c=T.cues,s=(i)=>T.lines[i].start,e=(i)=>T.lines[i].end,w=(i,n)=>T.lines[i].words[n],mid=(i,k=.5)=>s(i)+k*(e(i)-s(i));
const K={"01-frame0":0,"01b-brojis":c.glv+.2,"02-look":c.eye1+.25,"02b-cetiri":s("l2")+.3,"02c-majok":w("l2",2)+.1,"03-pitam":mid("l3",.2),"03b-skon":mid("l3",.8),"04-aha":mid("l4",.2),"04b-pet":c.pet+.32,"05-sedam":s("l5")+.3,"05b-odakle":c.oda+.35,"06-emire":mid("l6",.5),"07-nose":c.nose+.3,"07b-sedam":mid("l7",.5),"08-neviči":mid("l8",.5),"09-peek":c.peek+.38,"09b-lit":c.lit+.45,"10-evoga":mid("l10",.5),"11-laugh":c.laugh+.7,"12-stroke":c.stroke+.2,"13-skontali":mid("l12",.5),"14-sit12":c.sit12+.15,"15-zakazes":mid("l13",.5),"15b-look14":c.look14+.35,"16-phone":c.ph+.75,"17-zakazano":c.ok+.6,"18-walkin":c.shop+.55,"19-sit":c.sit+.3,"20-aoni":mid("l15",.5),"21-samosjede":mid("l16",.4),"21b-nod":c.nod+.25,"22-kauca":mid("l17",.5),"23-cta":c.cta+1.2};
const a=process.argv.slice(1);for(const k in K)if(!a.length||a.some(q=>k.startsWith(q)))console.log(k,Math.max(0,Math.round(K[k]/T.speed*30)/30).toFixed(4))' "$@" > snaps/.kt$$
tools/qa-snap.sh "$(awk '{print $2}' snaps/.kt$$ | paste -sd, -)" snaps/.k$$ | grep -v '^ok\|^loaded'
while read n t; do f=$(node -e 'console.log(Number(process.argv[1]))' $t); cp "snaps/.k$$/s-$f.jpg" "snaps/key/$n.jpg"; done < snaps/.kt$$; rm -rf snaps/.k$$ snaps/.kt$$
