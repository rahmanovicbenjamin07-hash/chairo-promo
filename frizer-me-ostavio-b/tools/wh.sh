#!/bin/bash
# whisper-cli large-v3 (bs) on each mp3/wav given: prints "<file>: <text>"
M=~/.cache/hyperframes/whisper/models/ggml-large-v3.bin
for f in "$@"; do t=$(mktemp -t wh).wav; ffmpeg -v error -y -i "$f" -ac 1 -ar 16000 "$t"; printf "%s: " "$(basename "$f")"; whisper-cli -m $M -l bs -nt -np "$t" 2>/dev/null | tr -s ' \n' ' '; echo; rm -f "$t"; done
