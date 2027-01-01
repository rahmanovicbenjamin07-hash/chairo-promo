#!/bin/bash
# tools/try-voices.sh <list> : voice variants side by side. Each line of <list>: name|voice|pitch|rate|fx|text  →  Whisper on the dry take and on the coloured one
cd "$(dirname "$0")/.."; D=$(mktemp -d)
while IFS='|' read -r n v p r f x; do ( TTS_PITCH=$p python3 tools/tts.py $v "$r" $D/$n.mp3 $D/$n.json "$x" && python3 tools/fxtest.py $D/$n.mp3 $D/$n-fx.wav "$f"; python3 tools/fxtest.py $D/$n.mp3 $D/$n-dry.wav "" ) & done < "$1"; wait
tools/hear-many.sh $D/*.wav; [ -n "$KEEP" ] && mkdir -p "$KEEP" && cp $D/*.wav $D/*.mp3 "$KEEP"; rm -rf "$D"
