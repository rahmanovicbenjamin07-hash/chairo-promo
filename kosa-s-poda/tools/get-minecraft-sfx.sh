#!/usr/bin/env bash
# Downloads the Minecraft XP orb sound (Mojang's own file) and makes assets/sfx/mc/orb0-7.wav (8 pitches, a semitone apart,
# starting 2 semitones down). These files are Mojang's, so they are NOT in the public repo (see .gitignore); run this once
# after cloning, before `node tools/build.mjs`.
#   bash tools/get-minecraft-sfx.sh
set -euo pipefail
cd "$(dirname "$0")/.."
SHA=8a04a60d5c28fc60df472a877ca57f37eabc78d7   # minecraft/sounds/random/orb.ogg in the game's asset index
tmp=$(mktemp -d)
curl -fsS -o "$tmp/orb.ogg" "https://resources.download.minecraft.net/${SHA:0:2}/$SHA"
[ "$(sha1sum "$tmp/orb.ogg" | cut -d' ' -f1)" = "$SHA" ] || { echo "checksum mismatch" >&2; exit 1; }
mkdir -p assets/sfx/mc
for i in 0 1 2 3 4 5 6 7; do
  r=$(python -c "print(round(48000*2**(($i-2)/12)))")
  ffmpeg -v error -y -i "$tmp/orb.ogg" -af "aresample=48000,asetrate=$r,aresample=48000,volume=-1dB" -ac 2 "assets/sfx/mc/orb$i.wav"
done
rm -rf "$tmp"
echo "assets/sfx/mc/orb0-7.wav ready"
