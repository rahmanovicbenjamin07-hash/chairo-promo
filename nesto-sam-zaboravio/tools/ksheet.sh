#!/bin/bash
# tools/ksheet.sh <out.jpg> <cols> <width> names… : labelled contact sheet of snaps/key stills (no names = all)
cd "$(dirname "$0")/.."; python3 - "$@" <<'PY'
import sys, glob, os
from PIL import Image, ImageDraw, ImageFont
out, cols, w = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); names = sys.argv[4:]
fs = sorted(glob.glob("snaps/key/*.jpg")); fs = [f for f in fs if not names or any(os.path.basename(f).startswith(n) for n in names)]
h = round(w * 16 / 9); lab = max(16, w // 14); rows = -(-len(fs) // cols); im = Image.new("RGB", (cols * (w + 6), rows * (h + lab + 8)), "#222")
try: ft = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", lab - 3)
except Exception: ft = ImageFont.load_default()
d = ImageDraw.Draw(im)
for i, f in enumerate(fs):
    x, y = (i % cols) * (w + 6), (i // cols) * (h + lab + 8); d.text((x + 4, y + 1), os.path.basename(f)[:-4], fill="#fff", font=ft); im.paste(Image.open(f).resize((w, h), Image.LANCZOS), (x, y + lab + 2))
im.save(out, quality=86); print(out, im.size, len(fs))
PY
