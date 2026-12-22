#!/bin/bash
# Fast QA stills (own headless Chrome, seeks the GSAP timeline directly):
#   tools/qa-snap.sh "0,5,12.4" <outdir>         → <outdir>/s-<t>.jpg
# macOS port (mama-iz-malmoa): puppeteer-core from the npx cache, the system Chrome.
mkdir -p "$2"
OUTABS="$(cd "$2" && pwd)"
cd "$(dirname "$0")/.." && PP="${PP:-$HOME/.npm/_npx/702923228c2ce1e6/node_modules/puppeteer-core}" CHROME="${CHROME:-$HOME/.cache/hyperframes/chrome/chrome-headless-shell/mac_arm-158.0.8127.107/chrome-headless-shell-mac-arm64/chrome-headless-shell}" DIR="$(pwd)" OUT="$OUTABS" AT="$1" node tools/qa-snap.cjs
