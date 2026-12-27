#!/bin/bash
# tools/tile.sh out.jpg cols width files… : contact sheet with ffmpeg
O=$1; C=$2; W=$3; shift 3; T=$(mktemp -d); i=0; for f in "$@"; do ffmpeg -v error -y -i "$f" -vf "scale=$W:-2,pad=iw+8:ih+8:4:4:white" "$T/$(printf %03d $i).png"; i=$((i+1)); done
ffmpeg -v error -y -i "$T/%03d.png" -vf "tile=${C}x$(( (i+C-1)/C ))" -frames:v 1 -q:v 3 "$O"; rm -rf "$T"
