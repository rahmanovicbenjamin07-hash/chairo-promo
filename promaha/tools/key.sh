#!/bin/bash
# tools/key.sh <outdir> [names…] : the key stills, their times taken from the cues (never typed)
cd "$(dirname "$0")/.."; O=$1; shift; rm -rf .tmp/k; mkdir -p "$O"
node -e '
global.window={Z:{}};require("../timing.js".replace("..","'"$PWD"'"));const T=window.Z.T,c=T.cues,s=(i)=>T.lines[i].start,e=(i)=>T.lines[i].end;
const K={"01-frame0":0,"02-door1":s("l2")+.4,"03-cape-face":c.gust1+.26,"04-choir":c.s3+.35,"04b-shut":c.shut1-.12,"05-au-vrat":s("l4")+.5,"06-dryer":c.s5-.12,"07-edin":c.s5+.3,"07b-edin-close":c.s5b+.6,"08-22deg":c.crk3+.2,"09-emir":s("l6")+.6,"10-bench-hold":s("l7")+.6,"11-jesam":s("l8")+.7,"12-ear":c.knock+.1,"12b-faruk-door":c.s8c+.3,"13-ukocio":s("l9")+.5,"14-ne-mrdaj":s("l10")+.3,"14b-ne-mogu":s("l11")+.3,"15-cutting":c.cut0+.45,"16-pod-libelu":c.s13-.1,"17-a-sad":s("l13")+.3,"18-choir2":c.s14+.5,"19-slam":c.slam+.02,"20-snap":c.krc+.3,"21-comb":c.combGo+.36,"22-bench-tilt":c.s15p-.06,"23-pause":c.s15p+.36,"24-nakrivo":s("l16")+.55,"25-pet-do-sedam":c.pt16+.4,"26-tako-drzi":c.crk5+.3,"27-dokle":s("l18")+.2,"28-kaze-da":s("l19")+.4,"29-handle":c.hnd+.3,"30-stares":c.sR+.3,"31-phone":c.tap-.1,"32-zakazano":c.ok+.7,"33-kenan-cam":s("l21")+.7,"34-kenan2":e("l21")-.3,"35-cta":c.cta+1.2};
const a=process.argv.slice(1);for(const k in K)if(!a.length||a.some(q=>k.startsWith(q)))console.log(k,Math.max(0,Math.round(K[k]*30)/30).toFixed(4))' "$@" > .tmp/kt
tools/qa-snap.sh "$(awk '{print $2}' .tmp/kt | paste -sd, -)" .tmp/k | grep -v '^ok\|^loaded'
while read n t; do f=$(node -e 'console.log(Number(process.argv[1]))' $t); mv ".tmp/k/s-$f.jpg" "$O/$n.jpg"; done < .tmp/kt; rm -rf .tmp/k
