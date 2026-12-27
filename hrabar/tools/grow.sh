#!/bin/bash
# tools/grow.sh → snaps/size-grow.jpg: eight moments of the film in the chair where the size is .5 .62 .72 .88 1 1.2 1.4 1.6 (found by asking sizeAt; nothing is posed for this strip)
cd "$(dirname "$0")/.."; D=snaps/.g$$
T=$(node -e '
global.window={Z:{}};require("./timing.js");const c=window.Z.T.cues,sm3=x=>x*x*(3-2*x),clamp=x=>Math.max(0,Math.min(1,x)),lerp=(a,b,q)=>a+(b-a)*q,src=require("fs").readFileSync("episodes/hrabar-picture.js","utf8"),n=k=>+new RegExp("\\b"+k+" = ([\\d.]+)").exec(src)[1],TINY=n("TINY"),BIG=n("BIG");
const sizeAt=eval("(()=>{"+/\/\*SIZE\*\/([\s\S]*?)\/\*END\*\//.exec(src)[1]+";return sizeAt})()"),find=(s)=>{for(let t=c.g1;t<c.six;t+=1/240)if(sizeAt(t)>=s)return t};
console.log([0,find(.62),c.g1b,find(.88),c.g1e+.4,find(1.19),find(1.4),c.g2e+.02].map(t=>+t.toFixed(3)).join(","))')
echo "$T"; tools/qa-snap.sh "$T" $D | grep -v '^ok\|^loaded'; F=$(for t in ${T//,/ }; do echo $D/s-$t.jpg; done)
mkdir -p snaps/grow; i=1; for f in $F; do cp $f snaps/grow/g$i.jpg; i=$((i+1)); done
tools/tile.sh snaps/size-grow.jpg 8 330 $F; rm -rf $D
