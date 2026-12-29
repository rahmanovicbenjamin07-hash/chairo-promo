#!/bin/bash
# tools/key.sh [names…] → snaps/key/<nn-name>.jpg : the key stills, their times taken from the cues (never typed)
cd "$(dirname "$0")/.."; mkdir -p snaps/key
node -e '
global.window={Z:{}};require("./timing.js");const T=window.Z.T,c=T.cues,s=(i)=>T.lines[i].start,e=(i)=>T.lines[i].end,w=(i,n)=>T.lines[i].words[n],mid=(i,k=.5)=>s(i)+k*(e(i)-s(i));
const K={"01-frame0":0,"02-show":c.show+.4,"03-pitam":mid("l2",.3),"04-invest":w("l2",7)+.2,"05-tri":c.tri0+.45,"06-tri2":c.tri1-.02,"07-wide":c.wide+.25,"08-jedini":mid("l3",.8),"10-home":mid("l4",.5),"11-policu":mid("l5",.75),"12-pull":c.pull+.1,"13-b2":c.brow+.2,"14-take":c.take+.1,"15-hand":c.b2e+.18,"16-grab":c.b2e+.5,"17-drill":c.drl+.05,"18-lookus":c.lookUs+.28,"20-day":c.day+.1,"21-hug":c.hug+.36,"22-clap":c.clap,"23-small":c.clap2+.25,"30-kenane":s("l8")+.2,"31-pitam":w("l8",2),"32-thumb":c.thumb+.1,"33-press":c.press+.3,"34-bil":mid("l9",.8),"35-b3":c.b3+.25,"36-down":c.mir-.1,"40-mir":c.mir+.2,"41-die":c.die+.3,"42-reko":mid("l10",.5),"43-nista":mid("l11",.2),"44-glup":mid("l11",.8),"50-harise":mid("l12",.5),"51-kum":c.kum+.2,"52-hit":c.hit+.35,"60-turn":c.turn+.06,"61-tears":c.wipe-.05,"62-wipe":c.wipe+.35,"63-da":mid("l14",.5),"64-nod":c.nod+.25,"70-us":mid("o1",.2),"71-mas":c.mas+.3,"72-app":c.app+.3,"73-blur":c.cta+.35,"74-cta":c.cta+1.6};
const a=process.argv.slice(1);for(const k in K)if(!a.length||a.some(q=>k.startsWith(q)))console.log(k,Math.max(0,Math.round(K[k]/T.speed*30)/30).toFixed(4))' "$@" > snaps/.kt$$
tools/qa-snap.sh "$(awk '{print $2}' snaps/.kt$$ | paste -sd, -)" snaps/.k$$ | grep -v '^ok\|^loaded'
while read n t; do f=$(node -e 'console.log(Number(process.argv[1]))' $t); cp "snaps/.k$$/s-$f.jpg" "snaps/key/$n.jpg"; done < snaps/.kt$$; rm -rf snaps/.k$$ snaps/.kt$$
