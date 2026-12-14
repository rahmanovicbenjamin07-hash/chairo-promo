#!/bin/bash
# usage: qa-sheet.sh <dir> <out.jpg> <cols> times...   (macOS ffmpeg has no drawtext: tiles in the given order, unlabelled)
d="$1"; out="$2"; cols="$3"; shift 3; args=(); n=0
for f in "$@"; do args+=(-i "$d/s-$f.jpg"); n=$((n+1)); done
ffmpeg -v error -y "${args[@]}" -filter_complex "$(for i in $(seq 0 $((n-1))); do printf "[$i:v]scale=270:480[v$i];"; done)$(for i in $(seq 0 $((n-1))); do printf "[v$i]"; done)xstack=inputs=$n:layout=$(for i in $(seq 0 $((n-1))); do c=$((i%cols)); r=$((i/cols)); printf "%s_%s|" $((c*270)) $((r*480)); done | sed 's/|$//')" -q:v 3 "$out"
