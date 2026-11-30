"""Copy the barber's Raspored screen VERBATIM from ../dizajn.html into lib/dz.js (window.DZ), with only these edits
(all listed in SPEC.md -> OBJECTS):

  - the day is the one he comes back to: "Ponedjeljak, 5. oktobar" (the board's week strip Pon 5 ... Sub 10, the cream chip
    moved from Sri 7 to Pon 5); every row is in the future, so the board's past-row dimming (.42) and done-checks go, and
    those rows show their price like the other rows (prices from the board's own analytics: Fade 15, Samo brada 8,
    Skin fade 18, Klasicno 12, Fade + brada 20 KM);
  - the "SAD" chip, the now-line and Mirza's "current" ring come off (nothing is happening now: he is on holiday);
  - Senad's guest row (booked BY the barber) becomes Tarik (an app client, Klasicno 12 KM); the board's free 15:30 row becomes
    Edin (Fade 15 KM). Tarik / Edin get the board's two portraits the Raspored screen doesn't use;
  - the five rows clients book while he rests (Dino, Faruk, Emir, Tarik, Edin) hold BOTH states: the board's free row
    ("Slobodno · <duration>" + "Zakazi", its own dashed markup) under the booked row, so film.js can land each booking;
  - the header count "N termina · N KM" holds every state from 3 termina · 50 KM to 8 termina · 123 KM;
  - the bell's badge starts empty (it counts the new bookings as they land, quietly: no banner, no buzz);
  - the board CSS is scoped under .iph-content (reused from ../poziv/lib/dz.js), ids for the film to grab.

    python tools/dz-extract.py
"""
import json, os, re, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(os.path.join(ROOT, "..", "dizajn.html"), encoding="utf8").read()


def elem_at(h, i):
    depth = 0
    for m in re.finditer(r"<(/?)div\b[^>]*>", h[i:]):
        depth += -1 if m.group(1) else 1
        if depth == 0:
            return h[i:i + m.end()]
    raise ValueError("unbalanced")


def once(h, a, b):
    assert h.count(a) == 1, (h.count(a), a[:90])
    return h.replace(a, b)


i = s.index("7 termina · 108 KM")
R = elem_at(s, s.rindex('<div class="ph"', 0, i))
PORTRAITS = re.findall(r'<svg viewBox="0 0 100 120".*?</svg>', s, flags=re.S)
used = set(re.findall(r'<svg viewBox="0 0 100 120".*?</svg>', R, flags=re.S))
spare = []
for p in PORTRAITS:
    if p not in used and p not in spare:
        spare.append(p)
assert len(spare) >= 2, len(spare)

ROW = '<div class="r" style="gap:12px;align-items:stretch;padding:3px 0'


def row_of(h, tm):
    k = h.index(">" + tm + "<")
    a = h.rindex(ROW, 0, k)
    return a, elem_at(h, a)


# ---- header: day + count + bell ----
R = once(R, '<span style="font-size:15px;font-weight:700">Srijeda, 7. oktobar</span>',
         '<span id="dz-date" style="font-size:15px;font-weight:700">Ponedjeljak, 5. oktobar</span>')
SEL = '<div style="flex:1;text-align:center;padding:8px 0;border-radius:16px;background:#F2EFE6;color:#141414"><div style="font-size:11px;font-weight:600;opacity:.65">Sri</div>'
UNSEL = '<div style="flex:1;text-align:center;padding:8px 0;border-radius:16px;background:rgba(255,255,255,.08)"><div style="font-size:11px;font-weight:600;opacity:.65">'
R = once(R, SEL, UNSEL + "Sri</div>")
R = once(R, UNSEL + "Pon</div>", SEL.replace(">Sri<", ">Pon<"))
COUNTS = ["3 termina · 50 KM", "4 termina · 70 KM", "5 termina · 88 KM", "6 termina · 96 KM", "7 termina · 108 KM", "8 termina · 123 KM"]
stack = "".join(f'<span class="dz-cn" id="dz-cn{k}" style="position:absolute;right:0;top:0;white-space:nowrap;opacity:{1 if k == 0 else 0}">{c}</span>' for k, c in enumerate(COUNTS))
R = once(R, '<span style="font-size:13px;opacity:0.6">7 termina · 108 KM</span>',
         f'<span id="dz-count" style="font-size:13px;opacity:0.6;position:relative;display:inline-block;width:130px;height:17px;overflow:hidden">{stack}</span>')
R = R.replace('<div class="r sp" style="margin-top:4px"><span id="dz-date"', '<div class="r sp" id="dz-dayrow" style="margin-top:4px"><span id="dz-date"', 1)
BADGE = '<span style="position:absolute;right:-3px;top:-3px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#F2EFE6;color:#141414;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px #141414">3</span>'
R = once(R, BADGE, BADGE.replace('<span style="position:absolute;', '<span id="dz-badge" style="opacity:0;position:absolute;').replace(">3</span>", '><span id="dz-bn" style="position:relative;display:inline-block;width:8px;height:13px;line-height:13px;overflow:hidden">'
         + "".join(f'<span class="dz-bn" id="dz-bn{k}" style="position:absolute;left:0;right:0;top:0;text-align:center;opacity:{1 if k == 1 else 0}">{k}</span>' for k in range(1, 6)) + "</span></span>"))

# ---- nothing is "now" ----
R = once(R, '<span style="padding:3px 8px;border-radius:999px;background:#F2EFE6;color:#141414;font-size:11px;font-weight:800">SAD</span>', "")
R = re.sub(r'<div style="position:absolute;left:62px;right:18px;top:381px">.*?</div></div>', "", R, count=1, flags=re.S)
R = once(R, ";box-shadow:inset 0 0 0 1.5px #F2EFE6", "")
R = R.replace('padding:3px 0;opacity:.42"', 'padding:3px 0"')
CHECK = re.compile(r'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style="display:block;flex-shrink:0"><g fill="none" stroke="#F2EFE6" style="stroke-width:2.4px;stroke-linecap:round;stroke-linejoin:round"><path d="M5 12.5 L10 17.5 L19 7"></path></g></svg>')
PRICE = lambda p: f'<span class="t" style="font-size:13px;font-weight:700">{p} KM</span>'
prices = iter(["15", "8", "18"])  # Haris (Fade), Emir (Samo brada), Faruk (Skin fade): the order they appear
R = CHECK.sub(lambda m: PRICE(next(prices)), R)
assert next(prices, None) is None

# ---- Tarik (was Senad, guest) / Edin (was the free 15:30 row) ----
a, senad = row_of(R, "14:00")
_, mirza = row_of(R, "13:00")
_, adnan = row_of(R, "16:00")
AV = re.search(r'<span style="display:block;width:32px;height:32px;border-radius:50%;overflow:hidden;flex-shrink:0;"><div aria-hidden="true".*?</div></div></span>', adnan, flags=re.S).group(0)


def avatar(portrait, g):
    v = re.sub(r'<svg viewBox="0 0 100 120".*?</svg>', lambda m: portrait, AV, count=1, flags=re.S)
    return re.sub(r"linear-gradient\(160deg,[^)]*\)", g, v, count=1)


def booked_row(tm, name, svc, until, price, av):
    r = adnan.replace(">16:00<", f">{tm}<").replace(">Adnan<", f">{name}<").replace(">Fade · do 16:30<", f">{svc} · do {until}<").replace(">15 KM<", f">{price} KM<")
    return re.sub(r'<span style="display:block;width:32px;height:32px;border-radius:50%;overflow:hidden;flex-shrink:0;"><div aria-hidden="true".*?</div></div></span>', lambda m: av, r, count=1, flags=re.S)


tarik = booked_row("14:00", "Tarik", "Klasično", "14:30", "12", avatar(spare[0], "linear-gradient(160deg,#CFC3B2,#958776)"))
R = R[:a] + tarik + R[a + len(senad):]
a, free = row_of(R, "15:30")
FREE = free
edin = booked_row("15:30", "Edin", "Fade", "16:00", "15", avatar(spare[1], "linear-gradient(160deg,#C6BCB0,#8A8072)"))
R = R[:a] + edin + R[a + len(free):]

# ---- the five landing rows hold both states: the free row underneath, the booked card on top (in flow, so the row's height
#      never changes when it lands) ----
FREE_TIME = '<span class="t" style="width:44px;font-size:13px;font-weight:700;padding-top:12px;opacity:0.5">15:30</span>'
FREE_CARD = FREE[FREE.index('<div class="r sp" style="flex:1;'):-len("</div>")]
assert FREE_CARD.count("Slobodno · 30 min") == 1
LAND = [("17:30", "dino", "45 min"), ("11:00", "faruk", "40 min"), ("09:45", "emir", "20 min"), ("14:00", "tarik", "30 min"), ("15:30", "edin", "30 min")]
for tm, rid, dur in LAND:
    a, r = row_of(R, tm)
    tspan = re.match(r'<div class="r"[^>]*>(<span class="t"[^>]*>' + tm + "</span>)", r).group(1)
    card = r[len(re.match(r'<div class="r"[^>]*>', r).group(0)) + len(tspan):-len("</div>")]
    fcard = FREE_CARD.replace("Slobodno · 30 min", f"Slobodno · {dur}").replace('style="flex:1;', 'style="position:absolute;inset:0;', 1)
    bcard = card.replace('<div class="r" style="flex:1;', f'<div class="r" id="dz-bk-{rid}" style="flex:1;opacity:0;', 1)
    new = (f'<div class="r" id="dz-row-{rid}" style="gap:12px;align-items:stretch;padding:3px 0">'
           f'<span class="t" style="width:44px;font-size:13px;font-weight:700;padding-top:12px;position:relative">'
           f'<span id="dz-tf-{rid}" style="opacity:0.5">{tm}</span></span>'
           f'<div style="flex:1;position:relative;display:flex">'
           + fcard.replace('<div class="r sp" style="', f'<div class="r sp" id="dz-fr-{rid}" style="', 1) + bcard + "</div></div>")
    R = R[:a] + new + R[a + len(r):]
assert R.count("Slobodno ·") == 5

css = json.loads(subprocess.check_output(["node", "-e", "const c={window:{}};require('vm').runInNewContext(require('fs').readFileSync(process.argv[1],'utf8'),c);process.stdout.write(JSON.stringify(c.window.DZ.css))", os.path.join(ROOT, "..", "poziv", "lib", "dz.js")]))
out = ("/* GENERATED by tools/dz-extract.py from ../dizajn.html (Raspored, salon side). Do not edit by hand. */\n"
       "window.DZ=" + json.dumps({"css": css, "rasp": R, "counts": COUNTS}, ensure_ascii=False) + ";\n")
open(os.path.join(ROOT, "lib", "dz.js"), "w", encoding="utf8").write(out)
print("lib/dz.js", len(out), "bytes")
