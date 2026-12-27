#!/bin/bash
# tools/make-shouts.sh : the two spoken shouts of the slow motion (free edge-tts: Haris = Goran, Tarik = Srećko; "Neeee!"). Effect only, no line. nemoj-sound.js slows them down.
# Haris: only his first "Neeee", made longer at the same pitch (the slow motion needs 1.4 s of him); Tarik a little longer too (1.15 s)
cd "$(dirname "$0")/.."; T=${TMPDIR:-/tmp}/shout-$$
TTS_PITCH=+90Hz python3 tools/tts.py bs-BA-GoranNeural -20% $T-h.mp3 $T-h.json "Neeee, neeee!"; TTS_PITCH=+60Hz python3 tools/tts.py hr-HR-SreckoNeural -40% $T-t.mp3 $T-t.json "Neeeeeee!"
ffmpeg -v error -y -ss 0.24 -t 0.64 -i $T-h.mp3 -af "atempo=0.5,atempo=0.86" -ar 48000 -ac 1 assets/sfx/shout-haris.wav; ffmpeg -v error -y -ss 0.24 -t 1.0 -i $T-t.mp3 -af "atempo=0.8" -ar 48000 -ac 1 assets/sfx/shout-tarik.wav; rm -f $T-*
