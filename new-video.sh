#!/usr/bin/env bash
# Start a new film from _template/:   ./new-video.sh <slug> ["Human name"]
#   ./new-video.sh otkazivanje "Otkazivanje termina"
set -euo pipefail
cd "$(dirname "$0")"
slug="${1:?usage: ./new-video.sh <slug> [\"Name\"]}"
name="${2:-$slug}"
[ -e "$slug" ] && { echo "$slug/ already exists"; exit 1; }
rsync -a --exclude .hyperframes --exclude renders --exclude snaps --exclude 'assets/vo/*' --exclude 'assets/audio/*' --exclude timing.js _template/ "$slug/"
mkdir -p "$slug/renders" "$slug/snaps" "$slug/assets/vo"
# the shared CTA voice (lib/cta.js): Katie's v3 takes + word timings, used as vo lines by every film
rsync -a _template/assets/vo/cta/ "$slug/assets/vo/cta/"
today="$(date -u +%Y-%m-%dT%H:%M:%S.000Z)"
sed -i '' "s/\"chairo-template\"/\"chairo-$slug\"/; s/\"Chairo Template\"/\"Chairo $name\"/; s/\"createdAt\": \"[^\"]*\"/\"createdAt\": \"$today\"/" "$slug/meta.json"
sed -i '' "s/\"name\": \"chairo-template\"/\"name\": \"chairo-$slug\"/" "$slug/package.json"
sed -i '' "s|<title>Chairo — Template</title>|<title>Chairo — $name</title>|" "$slug/index.html"
sed -i '' "s/{{NAME}}/$name/g; s/{{DATE}}/$(date +%Y-%m-%d)/g" "$slug/SPEC.md" "$slug/NARACIJA.md" "$slug/REVIEW.md"
echo "created $slug/  →  next: fill $slug/SPEC.md (see _template/README.md → Workflow)"
