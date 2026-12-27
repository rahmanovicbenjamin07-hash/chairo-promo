#!/bin/bash
# usage: tools/sheet.sh <dir> <out.jpg> <cols> t1 t2 …   (no drawtext in this ffmpeg: the times go in the file name order, row by row)
d="$1"; out="$2"; cols="$3"; shift 3; args=(); n=0
for f in "$@"; do args+=(-i "$d/s-$f.jpg"); n=$((n+1)); done
ffmpeg -v error -y "${args[@]}" -filter_complex "$(for i in $(seq 0 $((n-1))); do printf "[$i:v]scale=360:640[v$i];"; done)$(for i in $(seq 0 $((n-1))); do printf "[v$i]"; done)xstack=inputs=$n:layout=$(for i in $(seq 0 $((n-1))); do c=$((i%cols)); r=$((i/cols)); printf "%s_%s|" $((c*360)) $((r*640)); done | sed 's/|$//'):fill=black" -q:v 3 "$out"
