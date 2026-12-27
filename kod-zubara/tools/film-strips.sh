#!/bin/bash
# tools/film-strips.sh [part 1-6 …] → snaps/strip-<n>.jpg : the whole film at 5 fps in six parts, straight from the page
cd "$(dirname "$0")/.."; for n in ${@:-1 2 3 4 5 6}; do read a b < <(node -e 'global.window={Z:{}};require("./timing-real.js");const T=window.Z.T.total,n=+process.argv[1]-1,N=Math.floor((T-0.02)*5)+1,k=Math.ceil(N/6);console.log((n*k/5).toFixed(4),(Math.min(N-1,(n+1)*k-1)/5).toFixed(4))' $n); tools/seq.sh snaps/strip-$n.jpg 11 180 $a $b 0.2; done
