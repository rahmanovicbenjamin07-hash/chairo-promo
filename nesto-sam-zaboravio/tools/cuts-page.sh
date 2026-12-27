#!/bin/bash
# tools/cuts-page.sh → snaps/cuts-page.jpg: every cut straight from the page, 3 frames before and 3 after, two cuts per row (before a render exists; tools/cuts.sh does the same from an mp4)
cd "$(dirname "$0")/.."; T=$(node -e 'global.window={Z:{}};require("./timing.js");const c=window.Z.T.cues;c.mene=window.Z.T.lines.l1.end+.1;const o=[],Q={boy:.06,she10:-.02,flo:.02};for(const k of "mene flat slide k5 boy fl she10 flo k12 bite ph k13 shop k15".split(" ")){const f=Math.ceil((c[k]+(Q[k]||0))*30-1e-6);for(let d=-3;d<3;d++)o.push(+((f+d)/30).toFixed(4))}console.log(o.join(","))')
D=snaps/.c$$; tools/qa-snap.sh "$T" $D | grep -v '^ok\|^loaded'; F=(); for t in ${T//,/ }; do F+=("$D/s-$t.jpg"); done; tools/tile.sh "${1:-snaps/cuts-page.jpg}" 12 180 "${F[@]}"; rm -rf $D
