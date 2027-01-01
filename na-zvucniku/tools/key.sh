#!/bin/bash
# tools/key.sh [names…] → snaps/key/<name>.jpg : key stills, times taken from the cues (never typed); four browsers at once
cd "$(dirname "$0")/.."; mkdir -p snaps/key; D=$(mktemp -d)
node -e '
global.window={Z:{}};require("./timing.js");const T=window.Z.T,c=T.cues,w=(i,n)=>T.lines[i].words[n];
const K={"01-frame0":0,"02-gasi":1.3,"03-okej":c.pause+.12,"04-nove":c.shw+.35,"06-eura":c.val+.3,"07-again":c.again+.3,"08-ears":c.again+.9,"09-zvuk":c.nod+.5,"10-pjevac":c.pj+.5,"11a-tel":c.cutTel+.2,"11b-tap":c.play+.02,"11c-on":c.play+.3,"12-sine":c.hit+.16,"12b-open":c.cutB+.2,"13-gace":c.lol+.3,"14-lol":c.lol2+.25,"15-shop":c.cutC+.3,"16-turn":c.turn+.2,"17-sta":T.lines.l4.start+.2,"18-left":c.turn2+.3,"19-back":c.back+.3,"19b-tel":c.cutG+.3,"19c-tap":c.tap2+.3,"19d-slide":c.sl2+.2,"20-soba":c.sl2+.46,"21-bend":c.pick-.06,"22-up":c.pick+.3,"23-gl":c.gl+.3,"24-brate":c.d+.3,"25-ken":c.ken+.4,"26-x":c.x1+.12,"27-head":c.hd+.16,"28-eyes":c.ey+.14,"23b-tap3":c.tap3,"28b-burst":c.bl+.1,"29-ne":c.no+.35,"30-sink":c.no2+.35,"30c-dino":c.din2+.3,"30d-sta":c.din3+.3,"30e-dry":c.dinoE+.35,"30f-after":c.cutV+.3,"31-vadi":T.lines.l5.start+.6,"32-uha":w("l5",3)+.2,"33-out":c.b+.3,"34-volim":c.love+.4,"35-medo":c.love+.85,"36-conn":c.cutS+.5,"37-face":c.cutF+.3,"37b-aj":c.aj+.3,"38-red":c.boom-.1,"39-boom":c.boom+.16,"40-hide":c.hide+.5,"41-glavu":c.last+.5,"42-card":c.cta+2};
const a=process.argv.slice(1);for(const k in K)if(!a.length||a.some(q=>k.startsWith(q)))console.log(k,Number(Math.max(0,Math.round(K[k]/T.speed*30)/30).toFixed(4)))' "$@" > "$D/l"
N=$(wc -l < "$D/l"); [ "$N" -gt 4 ] && { timeout 25 tools/qa-snap.sh 1 "$D" 2>&1 | grep PAGEERROR -A2 && exit 1; }   # one frame first: a broken page stops here
for p in 0 1 2 3 4 5; do L=$(awk -v p=$p 'NR%6==p{print $2}' "$D/l" | paste -sd, -); [ -n "$L" ] && tools/qa-snap.sh "$L" "$D" | grep -v '^ok\|^loaded' & done; wait
while read n t; do cp "$D/s-$t.jpg" "snaps/key/$n.jpg"; done < "$D/l"; rm -rf "$D"
