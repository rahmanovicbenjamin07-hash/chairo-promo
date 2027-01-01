#!/bin/bash
# tools/keysheet.sh out.jpg cols width prefix… : the key stills side by side
cd "$(dirname "$0")/../snaps/key"; O=$1; C=$2; W=$3; shift 3; F=(); for p in "$@"; do F+=($(ls $p*.jpg)); done; I=(); for f in "${F[@]}"; do I+=(-i "$f"); done; n=${#F[@]}; f=""; for ((i=0;i<n;i++)); do f+="[$i]scale=$W:-1[a$i];"; done; l=""; for ((i=0;i<n;i++)); do l+="[a$i]"; done; H=$((W*16/9)); lay=""; for ((i=0;i<n;i++)); do lay+="$(( (i%C)*(W+6) ))_$(( (i/C)*(H+6) ))|"; done; ffmpeg -v error -y "${I[@]}" -filter_complex "$f${l}xstack=inputs=$n:layout=${lay%|}:fill=white" -frames:v 1 -q:v 3 "../$O"
