#!/bin/bash
# tools/hear-many.sh <audio files…> : Whisper large-v3 on many short files with ONE model load (whisper-cli takes several -f), one line per file
T=$(mktemp -d); a=(); for f in "$@"; do n=$(basename "${f%.*}"); ffmpeg -nostdin -v error -y -i "$f" -af "adelay=150|150,apad=pad_dur=0.3" -ar 16000 -ac 1 "$T/$n.wav"; a+=(-f "$T/$n.wav"); done
whisper-cli -m ~/.cache/hyperframes/whisper/models/ggml-large-v3.bin -l bs -nt -np -otxt "${a[@]}" >/dev/null 2>&1
for f in "$@"; do n=$(basename "${f%.*}"); echo "$n: $(tr '\n' ' ' < "$T/$n.wav.txt")"; done; rm -rf "$T"
