#!/bin/bash
# tools/film-sheet.sh renders/vN.mp4 → snaps/<vN>-film.jpg: the rendered file, one frame every 0.5 s, 12 per row
cd "$(dirname "$0")/.."; n=$(basename "$1" .mp4); ffmpeg -v error -y -i "$1" -vf "fps=2:round=down,scale=270:480,tile=12x10" -frames:v 1 -q:v 3 "snaps/$n-film.jpg"
