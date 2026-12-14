#!/bin/bash
# Fast QA stills (own headless Chrome, seeks the GSAP timeline directly; ~0.5 s a frame):
#   tools/qa-snap.sh "0,5,12.4" <outdir>         → <outdir>/s-<t>.jpg
#   tools/qa-sheet.sh <outdir> <sheet.jpg> <cols> 0 5 12.4   → one contact sheet (360×640 tiles)
# Needs puppeteer-core from the npx cache (hyperframes pulls it in); set PP to another copy if this path is gone.
mkdir -p "$2"
cd "$(dirname "$0")/.." && PP="${PP:-$( [ "$(uname)" = Darwin ] && echo $HOME/.npm/_npx/702923228c2ce1e6/node_modules/puppeteer-core || echo C:/Users/Korisnik/AppData/Local/npm-cache/_npx/702923228c2ce1e6/node_modules/puppeteer-core )}" DIR="$(pwd -W 2>/dev/null || pwd)" OUT="$2" AT="$1" timeout 600 node tools/qa-snap.cjs
