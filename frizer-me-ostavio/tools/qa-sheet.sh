#!/bin/bash
# usage: sheet.sh <dir> <out.jpg> <cols> files...
d="$1"; out="$2"; cols="$3"; shift 3; args=(); n=0
for f in "$@"; do args+=(-i "$d/s-$f.jpg"); n=$((n+1)); done
ffmpeg -v error -y "${args[@]}" -filter_complex "$(for i in $(seq 0 $((n-1))); do printf "[$i:v]scale=360:640$(ffmpeg -hide_banner -filters 2>/dev/null | grep -q ' drawtext ' && echo ",drawtext=text='$( echo "$@" | cut -d' ' -f$((i+1)) )':x=8:y=8:fontsize=28:fontcolor=yellow:box=1:boxcolor=black")[v$i];"; done)$(for i in $(seq 0 $((n-1))); do printf "[v$i]"; done)xstack=inputs=$n:layout=$(for i in $(seq 0 $((n-1))); do c=$((i%cols)); r=$((i/cols)); printf "%s_%s|" $((c*360)) $((r*640)); done | sed 's/|$//')" -q:v 3 "$out"
