#!/bin/bash
# tools/strip.sh <mp4> <from> <dur> <fps> <cols>x<rows> <name> → snaps/<name>.jpg
cd "$(dirname "$0")/.."; ffmpeg -v error -y -ss $2 -t $3 -i "$1" -vf "fps=${4},scale=240:427,tile=${5}" -frames:v 1 -q:v 3 "snaps/$6.jpg"
