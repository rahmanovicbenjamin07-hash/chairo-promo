#!/bin/bash
# tools/stills.sh "t1,t2,…" <out.jpg> [width]: QA stills tiled 4 across
T=/private/tmp/claude-501/s/136494774878/scratchpad/st; rm -rf $T; mkdir -p $T; cd "$(dirname "$0")/.."
bash tools/qa-snap.sh "$1" $T | grep -E "PAGEERROR|CONSOLE|TIMEOUT" | sort | uniq -c | head -5
i=0; IFS=,; for t in $1; do f=$(ls $T/s-$t.jpg 2>/dev/null); [ -n "$f" ] && mv "$f" $(printf "$T/q%03d.jpg" $i); i=$((i+1)); done
ffmpeg -v error -y -framerate 1 -i $T/q%03d.jpg -vf "scale=${3:-480}:-1,tile=4x$(( (i+3)/4 ))" -frames:v 1 -q:v 3 "$2"
