#!/bin/bash
# key stills, full size, 2 browsers at a time: tools/stills.sh name=time …  → snaps/key/<name>.png
cd "$(dirname "$0")/.."; at=""; for a in "$@"; do at="$at${at:+,}${a#*=}"; done
rm -rf snaps/tmp; npx --yes hyperframes@0.9.94 snapshot --at "$at" --no-end --output snaps/tmp >snaps/log.txt 2>&1 || tail -20 snaps/log.txt
ls snaps/tmp
