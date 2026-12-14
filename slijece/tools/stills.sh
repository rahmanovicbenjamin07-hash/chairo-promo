#!/bin/bash
# tools/stills.sh <name> <cols> t1 t2 …   → snaps/<name>/s-<t>.jpg + snaps/<name>.jpg (contact sheet)
cd "$(dirname "$0")/.."
n="$1"; cols="$2"; shift 2
rm -rf "snaps/$n"; mkdir -p "snaps/$n"
bash tools/qa-snap.sh "$(echo "$@" | tr ' ' ',')" "snaps/$n" | grep -v "^loaded"
bash tools/qa-sheet.sh "snaps/$n" "snaps/$n.jpg" "$cols" "$@"
