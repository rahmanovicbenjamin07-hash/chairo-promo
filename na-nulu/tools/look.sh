#!/bin/bash
# tools/look.sh <name> <cols> <from> <to> <step>  |  tools/look.sh <name> <cols> t1,t2,…   → snaps/<name>.jpg (contact sheet)
cd "$(dirname "$0")/.."; if [ -n "$4" ]; then T=$(node -e "const [a,b,s]=process.argv.slice(1).map(Number),o=[];for(let i=0;a+i*s<=b+1e-6;i++)o.push(+(a+i*s).toFixed(3));console.log(o.join(','))" $3 $4 $5); else T="$3"; fi
rm -rf "snaps/$1"; tools/qa-snap.sh "$T" "snaps/$1" | grep -v "^ok\|^loaded"; tools/sheet.sh "snaps/$1" "snaps/$1.jpg" "$2" $(node -e "console.log(process.argv[1].split(',').map(Number).join(' '))" "$T"); echo "$T"
