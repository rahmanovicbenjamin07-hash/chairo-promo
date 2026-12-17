#!/bin/bash
# tools/sweep.sh <mp4> <prefix> [fps] [from] [dur]: sheets of 8 × 4 frames, 240 px wide, row by row
ffmpeg -v error -y ${4:+-ss $4} ${5:+-t $5} -i "$1" -vf "fps=${3:-2}:round=up,scale=240:-1,tile=8x4:padding=4" -q:v 3 "$2-%d.jpg"
