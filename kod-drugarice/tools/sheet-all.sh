#!/bin/bash
# usage: tools/sheet-all.sh <dir> <out.jpg> [cols]  → every s-<t>.jpg in <dir>, sorted by time, as one labelled contact sheet
d="$1"; out="$2"; cols="${3:-5}"
ts=$(ls "$d" | sed -n 's/^s-\([0-9.]*\)\.jpg$/\1/p' | sort -g | tr '\n' ' ')
bash "$(dirname "$0")/qa-sheet.sh" "$d" "$out" "$cols" $ts 2>&1 | grep -v Fontconfig
