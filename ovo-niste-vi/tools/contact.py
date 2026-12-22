"""contact.py <dir> <out.jpg> <cols> <w> t1 t2 …: labelled sheet of tools/qa-snap.sh stills (this ffmpeg has no drawtext)."""
import sys, os
from PIL import Image, ImageDraw, ImageFont
d, out, cols, w = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); ts = sys.argv[5:]; h = w * 16 // 9
rows = -(-len(ts) // cols); S = Image.new("RGB", (cols * w, rows * h)); f = ImageFont.load_default(size=max(14, w // 14))
for i, t in enumerate(ts):
    p = next(q for q in (f"{d}/s-{t}.jpg", f"{d}/s-{t}.png", f"{d}/s-{float(t):g}.jpg", f"{d}/s-{float(t):g}.png") if os.path.exists(q)); im = Image.open(p).convert("RGB").resize((w, h), Image.LANCZOS)
    ImageDraw.Draw(im).text((6, 4), t, fill="yellow", font=f, stroke_width=3, stroke_fill="black"); S.paste(im, (i % cols * w, i // cols * h))
S.save(out, quality=88)
