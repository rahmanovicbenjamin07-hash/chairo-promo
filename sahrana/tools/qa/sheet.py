# sheet.py <dir> [cols] [width] [crop x0,y0,x1,y1 as fractions] → <dir>/sheet.jpg with time labels
import sys, glob, re
from PIL import Image, ImageDraw
d = sys.argv[1]; c = int(sys.argv[2]) if len(sys.argv) > 2 else 6; w = int(sys.argv[3]) if len(sys.argv) > 3 else 300
cr = [float(v) for v in sys.argv[4].split(",")] if len(sys.argv) > 4 else None
fs = sorted(glob.glob(d + "/frame-*.png"))
ims = []
for f in fs:
    im = Image.open(f).convert("RGB")
    if cr: W, H = im.size; im = im.crop((int(cr[0]*W), int(cr[1]*H), int(cr[2]*W), int(cr[3]*H)))
    im = im.resize((w, int(im.size[1] * w / im.size[0])))
    ImageDraw.Draw(im).rectangle((0, 0, 70, 18), fill="black"); ImageDraw.Draw(im).text((4, 3), re.search(r"at-([\d.]+)s", f).group(1), fill="yellow")
    ims.append(im)
h = ims[0].size[1]; r = (len(ims) + c - 1) // c
S = Image.new("RGB", (c * w, r * h))
for i, im in enumerate(ims): S.paste(im, ((i % c) * w, (i // c) * h))
S.save(d + "/sheet.jpg", quality=88)
