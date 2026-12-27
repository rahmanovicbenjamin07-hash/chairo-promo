#!/bin/bash
# tools/hear.sh <wav> : local Whisper large-v3 on a wav (free)
ffmpeg -v error -y -i "$1" -ar 16000 -ac 1 ${TMPDIR:-/tmp}/hear-$$.wav; whisper-cli -m ~/.cache/hyperframes/whisper/models/ggml-large-v3.bin -l bs -nt -np -f ${TMPDIR:-/tmp}/hear-$$.wav 2>/dev/null; rm ${TMPDIR:-/tmp}/hear-$$.wav
