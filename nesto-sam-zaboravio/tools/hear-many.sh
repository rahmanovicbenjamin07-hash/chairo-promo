#!/bin/bash
# tools/hear-many.sh <sound files…> : local Whisper large-v3 on many short files with ONE process (the model is loaded once; three processes at a time choke the machine). Prints "name: text"
D=$(mktemp -d); A=(); for f in "$@"; do n=$(basename "${f%.*}"); ffmpeg -nostdin -v error -y -i "$f" -af "apad=pad_dur=1" -ar 16000 -ac 1 "$D/$n.wav"; A+=(-f "$D/$n.wav"); done
whisper-cli -m ~/.cache/hyperframes/whisper/models/ggml-large-v3.bin -l bs -nt -np -otxt "${A[@]}" </dev/null >/dev/null 2>&1; for f in "$@"; do n=$(basename "${f%.*}"); echo "$n: $(tr '\n' ' ' < "$D/$n.wav.txt")"; done; rm -rf "$D"
