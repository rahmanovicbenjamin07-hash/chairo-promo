#!/bin/bash
# Frame sweep of a render: 0–3 s every 0.25 s, then every 0.5 s to the end → <outdir>/sheetN.jpg (6 × 4 tiles, row by row in time order; no stamps: this ffmpeg has no drawtext)
# usage: tools/sweep.sh renders/v2-final.mp4 snaps/sweep-v2
set -e; V="$1"; O="$2"; rm -rf "$O"; mkdir -p "$O/f"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V")
T=$(python3 -c "d=$D;ts=[i*0.25 for i in range(12)]+[3+i*0.5 for i in range(int((d-3)/0.5)+1) if 3+i*0.5<d-0.02];print(' '.join('%.2f'%t for t in ts))")
i=0; for t in $T; do ffmpeg -v error -ss $t -i "$V" -frames:v 1 -vf "scale=240:427" "$O/f/$(printf %03d $i).png"; i=$((i+1)); done
n=0; for s in $(seq 0 24 $((i-1))); do ffmpeg -v error -start_number $s -i "$O/f/%03d.png" -frames:v 1 -vf "tile=6x4:padding=4" "$O/sheet$((n+1)).jpg"; n=$((n+1)); done
echo "$i frames, $n sheets in $O"
