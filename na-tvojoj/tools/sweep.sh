#!/bin/bash
# usage: tools/sweep.sh <new-name> <from> <to> <step> [cols]   → snaps/<new-name>/ + snaps/<new-name>.jpg  (use a fresh name every time)
cd "$(dirname "$0")/.."
[ -e "snaps/$1" ] && { echo "snaps/$1 exists, pick a new name"; exit 1; }
T=$(node -e 'const [a,b,s]=process.argv.slice(1).map(Number);let o=[];for(let t=a;t<b;t+=s)o.push(t.toFixed(2));console.log(o.join(","))' "$2" "$3" "$4")
bash tools/qa-snap.sh "$T" "snaps/$1" > /dev/null
bash tools/sheet-all.sh "snaps/$1" "snaps/$1.jpg" "${5:-10}"
ls -la "snaps/$1.jpg"
