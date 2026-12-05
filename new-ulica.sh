#!/usr/bin/env bash
# Start a new film in the "ulica" style (flat street, "…upravo si napravio Chairo") from _template-ulica/:
#   ./new-ulica.sh <slug> ["Human name"]        e.g.  ./new-ulica.sh dm-haos "DM haos"
# Then read <slug>/STYLE.md first.
set -euo pipefail
cd "$(dirname "$0")"
slug="${1:?usage: ./new-ulica.sh <slug> [\"Name\"]}"
name="${2:-$slug}"
[ -e "$slug" ] && { echo "$slug/ already exists"; exit 1; }
rsync -a --exclude .hyperframes --exclude renders --exclude snaps --exclude 'assets/vo/*' --exclude 'assets/audio/*' \
  --exclude timing.js --exclude 'snimak/tts/*.mp3' --exclude 'snimak/tts/v*.json' --exclude 'snimak/tts/full.json' \
  --exclude .DS_Store _template-ulica/ "$slug/"
mkdir -p "$slug/renders" "$slug/snaps" "$slug/assets/vo" "$slug/assets/audio" "$slug/snimak/tts"
today="$(date -u +%Y-%m-%dT%H:%M:%S.000Z)"
sed -i '' "s/\"chairo-ulica\"/\"chairo-$slug\"/; s/\"Chairo Ulica\"/\"Chairo $name\"/; s/\"createdAt\": \"[^\"]*\"/\"createdAt\": \"$today\"/" "$slug/meta.json"
sed -i '' "s/\"name\": \"chairo-ulica\"/\"name\": \"chairo-$slug\"/" "$slug/package.json"
sed -i '' "s|<title>Chairo — Ulica</title>|<title>Chairo — $name</title>|" "$slug/index.html"
sed -i '' "s/{{NAME}}/$name/g; s/{{DATE}}/$(date +%Y-%m-%d)/g" "$slug/SPEC.md" "$slug/NARACIJA.md" "$slug/REVIEW.md" "$slug/snimak/tts/PROMPTS.md"
echo "created $slug/  →  next: read $slug/STYLE.md, write the script (NARACIJA.md + config.js vo[]), then cd $slug && npm run build"
