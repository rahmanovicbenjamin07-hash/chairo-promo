#!/bin/bash
# tools/seq.sh out.jpg cols width t0 t1 step : a contact sheet straight from the page (before a render)
cd "$(dirname "$0")/.."; rm -rf snaps/.q$$; L=$(python3 -c "import sys;a,b,s=map(float,sys.argv[1:]);n=int(round((b-a)/s))+1;print(','.join(f'{a+i*s:.4f}'.rstrip('0').rstrip('.') for i in range(n)))" $4 $5 $6); tools/qa-snap.sh "$L" snaps/.q$$ | grep -v '^ok\|^loaded'
F=(); for t in ${L//,/ }; do F+=("snaps/.q$$/s-$t.jpg"); done; tools/tile.sh "$1" $2 $3 "${F[@]}"; rm -rf snaps/.q$$
