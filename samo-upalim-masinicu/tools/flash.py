"""tools/flash.py : over snaps/fr (every frame): the straight cuts found, and single frames that differ from BOTH neighbours while the neighbours agree (a flash); frozen stretches"""
import glob, numpy as np
from PIL import Image
f = sorted(glob.glob("snaps/fr/*.jpg")); a = [np.asarray(Image.open(x).convert("RGB").resize((90, 160)), np.float32) for x in f]
d1 = np.array([np.abs(a[i] - a[i - 1]).mean() for i in range(1, len(a))]); d2 = np.array([np.abs(a[i + 1] - a[i - 1]).mean() for i in range(1, len(a) - 1)])
print("cuts:", [(round((i + 1) / 30, 2), round(float(v), 1)) for i, v in enumerate(d1) if v > 14])
print("flashes:", [round((i + 1) / 30, 2) for i in range(len(d2)) if min(d1[i], d1[i + 1]) > 2.5 and d2[i] < .5 * min(d1[i], d1[i + 1])])
r, o = 0, []
for i, v in enumerate(d1):
    r = r + 1 if v < .02 else 0
    if r == 12: o.append(round((i - 11) / 30, 2))
print("frozen > 0.4 s from:", o)
