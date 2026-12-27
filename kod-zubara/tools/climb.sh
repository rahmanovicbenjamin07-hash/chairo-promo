#!/bin/bash
# tools/climb.sh → snaps/climb-steps.jpg (6 steps of the way up) + snaps/slide-steps.jpg (6 steps down), times from the cues
cd "$(dirname "$0")/.."
node -e 'global.window={Z:{}};require("./timing-real.js");const c=window.Z.T.cues;const q=(a,b)=>console.log(a.toFixed(4),b.toFixed(4),((b-a)/5).toFixed(5));q(c.climb+.05,c.top-.02);q(c.slide+.02,c.seat+.1)' > snaps/.ct$$
i=0; while read a b s; do n=$([ $i = 0 ] && echo climb || echo slide); tools/seq.sh snaps/$n-steps.jpg 6 400 $a $b $s; i=$((i+1)); done < snaps/.ct$$; rm snaps/.ct$$
