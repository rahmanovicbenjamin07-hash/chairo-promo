#!/bin/bash
# tools/key.sh [names…] → snaps/key/<nn-name>.jpg : the key stills, their times taken from the cues (never typed)
cd "$(dirname "$0")/.."; mkdir -p snaps/key
node -e '
global.window={Z:{}};require("./timing.js");const T=window.Z.T,c=T.cues,s=(i)=>T.lines[i].start,e=(i)=>T.lines[i].end,w=(i,n)=>T.lines[i].words[n],mid=(i,k=.5)=>s(i)+k*(e(i)-s(i));
const K={"01-frame0":0,"05-tri":c.tri0+.45,"08-jedini":mid("l3",.8),"10-home":mid("l4",.5),"11-policu":mid("l5",.75),"12-b2":c.b2+.12,"13-brow":c.mad-.05,"14-mad":c.mad+.3,"15-mad2":c.b2e-.05,"20-day":c.day+.15,"21-pitam":mid("l6",.35),"22-milion":w("l6",9)+.15,"23-horn":c.horn+.3,"24-slit":c.slit+.1,"25-slit2":c.slit+.34,"26-croak":c.slitE+.15,"27-ben1":c.ben1+.55,"30-air":c.out+.05,"31-land":c.land+.04,"32-paw":c.bull+.3,"33-run1":c.run1+.17,"34-run2":c.run2+.18,"35-atus":c.run3+.32,"36-mat":c.mat+.2,"37-ole1":c.ole1+.2,"38-ole1b":c.ole1+.5,"39-ole2":c.ole2+.2,"40-bow":c.bow+.2,"41-drop":c.sit+.12,"42-sat":c.sat+.07,"43-sat2":c.sat+.4,"44-off":c.b3e+.2,"45-ask":mid("l7",.6),"46-da":mid("l8",.4),"47-laugh":c.laugh+.35,"48-floor":c.thump+.4,"49-back":c.back1+.25,"50-back2":c.back1+.7,"51-back3":c.back1+1.2,"60-blur":c.cta+.35,"61-cta":c.cta+1.6};
const a=process.argv.slice(1);for(const k in K)if(!a.length||a.some(q=>k.startsWith(q)))console.log(k,Math.max(0,Math.round(K[k]/T.speed*30)/30).toFixed(4))' "$@" > snaps/.kt$$
tools/qa-snap.sh "$(awk '{print $2}' snaps/.kt$$ | paste -sd, -)" snaps/.k$$ | grep -v '^ok\|^loaded'
while read n t; do f=$(node -e 'console.log(Number(process.argv[1]))' $t); cp "snaps/.k$$/s-$f.jpg" "snaps/key/$n.jpg"; done < snaps/.kt$$; rm -rf snaps/.k$$ snaps/.kt$$
