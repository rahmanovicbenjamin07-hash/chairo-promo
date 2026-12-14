"""Copy the client screens VERBATIM from ../dizajn.html into lib/dz.js (window.DZ).

    python tools/dz-extract.py

Screens (board section 1 "Klijent — zakazivanje" + 7 "Početna"):
  home      "Novi · više frizera" Početna (Zakaži termin)        edits: Ćao Dino → Ćao Mirza; the hero label "Dobrodošlica u
                                                                   Brko Barber" → the app's own copy "Dobro došli u salon Brko Barber"
                                                                   (home.ts hero.welcome: what Početna shows right after joining)
  frizer    1 · Frizer "Kod koga ćeš?"                            edit: "Fade, brade · tvoj frizer" → "Fade, brade" (Mirza is new:
                                                                   no "your barber" yet)
  usluga    2 · Usluga "Kenan mi radi…"                           the static drum rows are lifted out (film.js rebuilds the same
                                                                   rows so the drum can roll); "tvoje uobičajeno" dropped (new client)
  vrijeme   3 · Vrijeme "Kenan, fade + brada, u petak u 17:30"    the static day/time drum rows lifted out (film.js rolls them)
  zakazano  Zakazano                                              edit: Plaćanje "u salonu" → "U salonu" (bookings.ts payAtShop)
  booked    Početna with a booking (the hero card: 17:30, Pomjeri / Upute / Otkaži)
                                                                   edits: Ćao Mirza; "Danas · srijeda" → "Sutra · petak",
                                                                   "još 5 h" → "Još 23 h" (home.ts hero.inHours; seen Thursday 18:00);
                                                                   the "Opet isto?" and "Kosa" cards removed (a new client has no
                                                                   previous visit)
  termini   the Termini tab, built from the booked Početna: header "Termini" + "Nadolazeći / Prošli" (bookings.ts list),
            "Sljedeći", the same hero card, the shop's deadline line "Pomjeranje i otkazivanje moguće do …"
            (bookings.ts cancelUntil), the bottom menu with the calendar tab active ("Termini")
The board's shared CSS comes from ../poziv/lib/dz.js (already scoped under .iph-content).
"""
import json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(os.path.join(ROOT, "..", "dizajn.html"), encoding="utf8").read()


def elem_at(h, i, tag="div"):
    depth = 0
    for m in re.finditer(r"<(/?)" + tag + r"\b[^>]*>", h[i:]):
        depth += -1 if m.group(1) else 1
        if depth == 0:
            return h[i:i + m.end()]
    raise ValueError("unbalanced")


PH = [m.start() for m in re.finditer(r'<div class="ph"', s)]
phone = lambda k: elem_at(s, PH[k])


def once(h, a, b):
    assert h.count(a) == 1, (h.count(a), a[:90])
    return h.replace(a, b)


def drop_rows(h, starts):
    """remove every absolutely placed drum row whose style starts with one of `starts`"""
    for st in starts:
        while True:
            i = h.find('<div style="' + st)
            if i < 0:
                break
            h = h[:i] + h[i + len(elem_at(h, i)):]
    return h


GREET = '<div style="font-size:24px;font-weight:700;letter-spacing:-.6px;margin-top:2px">Ćao Dino</div>'

# ---------------- home (new client, several barbers) ----------------
home = phone(28)
home = once(home, GREET, GREET.replace("Ćao Dino", "Ćao Mirza"))
home = once(home, ">Dobrodošlica u Brko Barber<", ">Dobro došli u salon Brko Barber<")
home = once(home, '<div style="width:100%;height:56px;border-radius:28px;background:#515151;',
            '<div id="dz-zakazi" style="position:relative;overflow:hidden;isolation:isolate;width:100%;height:56px;border-radius:28px;background:#515151;')

# ---------------- 1 · frizer ----------------
fr = phone(1)
fr = once(fr, ">Fade, brade · tvoj frizer<", ">Fade, brade<")
fr = once(fr, '<div style="position:absolute;left:97px;top:196px">', '<div id="dz-kenan" style="position:absolute;left:97px;top:196px">')
NASTAVI = '<button style="width:100%;height:50px;border-radius:25px;background:#515151;'
fr = once(fr, NASTAVI, NASTAVI.replace("<button ", '<button id="dz-n1" '))

# ---------------- 2 · usluga ----------------
us = phone(2)
us = drop_rows(us, ["position:absolute;left:34px;right:120px;top:", "position:absolute;right:36px;top:377px"])
BAND = '<div style="position:absolute;left:14px;right:14px;top:341px;height:108px;border-radius:30px;'
us = once(us, BAND, BAND.replace("<div ", '<div id="dz-sband" '))
# the drum rows are drawn AFTER the band (as on the board): the band's backdrop blur must not blur them
i = us.index('id="dz-sband"'); i = us.rindex("<div", 0, i); band = elem_at(us, i)
us = us.replace(band, band + '<div id="dz-sdrum" style="position:absolute;inset:0"></div>', 1)
us = once(us, NASTAVI, NASTAVI.replace("<button ", '<button id="dz-n2" '))

# ---------------- 3 · vrijeme ----------------
vr = phone(3)
vr = drop_rows(vr, ["position:absolute;left:32px;right:230px;top:", "position:absolute;left:150px;right:34px;top:"])
BAND3 = '<div style="position:absolute;left:14px;right:14px;top:418px;height:104px;border-radius:30px;'
vr = once(vr, BAND3, BAND3.replace("<div ", '<div id="dz-tband" ') + "")
# the drums sit ON the band (as on the board: rows are drawn after it)
i = vr.index('id="dz-tband"'); i = vr.rindex("<div", 0, i); band = elem_at(vr, i)
vr = vr.replace(band, band + '<div id="dz-ddrum" style="position:absolute;inset:0"></div><div id="dz-tdrum" style="position:absolute;inset:0"></div>', 1)
U = 'text-decoration:underline;text-decoration-color:#515151;text-decoration-thickness:5px;text-underline-offset:2px;text-decoration-skip-ink:none">'
vr = once(vr, ",<br>u petak u <span", ',<br><span id="dz-vday">u petak</span><span id="dz-vat"> u <span')
vr = once(vr, U + "17:30</span>", U + "17:30</span></span>")
ZAK = NASTAVI.replace("<button ", '<button id="dz-zak" ')
vr = once(vr, NASTAVI, ZAK)

# ---------------- zakazano ----------------
zk = phone(5)
zk = once(zk, '<span style="font-weight:600">u salonu</span>', '<span style="font-weight:600">U salonu</span>')
zk = once(zk, '<div class="r sp" style="padding:12px 0;">\n', '<div class="r sp" style="padding:12px 0;">\n') if '<div class="r sp" style="padding:12px 0;">\n' in zk else zk
zk = once(zk, '<div class="r sp" style="padding:12px 0;"><span style="opacity:0.6">Dan</span>',
          '<div id="dz-dan" class="r sp" style="padding:12px 0;position:relative;isolation:isolate;overflow:hidden"><span style="opacity:0.6">Dan</span>')
zk = once(zk, '<div class="r sp" style="padding:12px 0;border-top:1px solid rgba(255,255,255,.08)"><span style="opacity:0.6">Vrijeme</span>',
          '<div id="dz-vrijeme" class="r sp" style="padding:12px 0;border-top:1px solid rgba(255,255,255,.08);position:relative;isolation:isolate;overflow:hidden"><span style="opacity:0.6">Vrijeme</span>')
i = zk.index("Zakazano</div>"); i = zk.rindex("<span", 0, i)
zk = zk[:i] + '<span id="dz-check" ' + zk[i + 6:]

# ---------------- booked Početna ----------------
bk = phone(0)
bk = once(bk, GREET, GREET.replace("Ćao Dino", "Ćao Mirza"))
bk = once(bk, ">Danas · srijeda<", ">Sutra · petak<")
bk = once(bk, ">još 5 h<", ">Još 23 h<")
for txt in ("Opet isto?", ">Kosa<"):
    j = bk.index(txt)
    k = bk.rindex('<div style="background:rgba(255,255,255,.09)', 0, j)
    bk = bk[:k] + bk[k + len(elem_at(bk, k)):]
hero_i = bk.index('<div style="position:relative;height:330px;border-radius:30px;overflow:hidden">')
hero = elem_at(bk, hero_i)
bk = bk.replace(hero, hero.replace('<div style="position:relative;height:330px', '<div id="dz-hero" style="position:relative;height:330px', 1), 1)
# the bottom menu: four items (Početna active, Termini = calendar, salon, profil)
nav_i = bk.index('<div style="position:absolute;left:50%;bottom:30px;transform:translateX(-50%);display:flex')
nav = elem_at(bk, nav_i)
items, j = [], nav.index(">") + 1
while True:
    k = nav.find("<span", j)
    if k < 0:
        break
    e = elem_at(nav, k, "span"); items.append(e); j = k + len(e)
assert len(items) == 4, len(items)
ACT = '<span class="r" style="gap:6px;padding:0 16px;height:44px;border-radius:22px;background:#515151;color:#FFFFFF;font-size:14px;font-weight:700">'
ICON = '<span style="width:44px;height:44px;display:flex;align-items:center;justify-content:center">'
svg_of = lambda e: e[e.index("<svg"):e.rindex("</svg>") + 6]
nav_head = nav[:nav.index(">") + 1]
nav_home = nav_head + "".join(items[:1]).replace(ACT, ACT.replace("<span ", '<span id="dz-tab-home" ')) + items[1].replace(ICON, ICON.replace("<span ", '<span id="dz-tab-termini" ')) + "".join(items[2:]) + "</div>"
nav_termini = nav_head + ICON + svg_of(items[0]) + "</span>" + ACT + svg_of(items[1]) + "Termini</span>" + "".join(items[2:]) + "</div>"
booked = bk.replace(nav, nav_home, 1)

# ---------------- Termini tab (built from the booked Početna, board parts only) ----------------
tm = bk.replace(nav, nav_termini, 1)
a = tm.index('<div class="scr"'); a = tm.index(">", a) + 1
b = tm.index('<div id="dz-hero"')
SEG = ('<div class="r" style="gap:2px;padding:3px;border-radius:999px;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)">'
       '<span style="flex:1;text-align:center;padding:9px 0;border-radius:999px;background:#F2EFE6;color:#141414;font-size:14px;font-weight:700">Nadolazeći</span>'
       '<span style="flex:1;text-align:center;padding:9px 0;font-size:14px;font-weight:600;opacity:0.75">Prošli</span></div>')
head = ('<div class="r sp" style="height:44px"><span style="font-size:24px;font-weight:700;letter-spacing:-.6px">Termini</span></div>' + SEG +
        '<div style="font-size:13px;opacity:0.6;margin-top:4px">Sljedeći</div>')
tm = tm[:a] + head + tm[b:]
tm = tm.replace('id="dz-hero"', 'id="dz-thero"', 1)
hero_t = elem_at(tm, tm.rindex("<div", 0, tm.index('id="dz-thero"')))
NOTE = ('<div id="dz-until" class="r" style="gap:10px;padding:2px 4px;font-size:13px;line-height:1.35;opacity:0.7">'
        '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style="display:block;flex-shrink:0"><g fill="none" stroke="#F2EFE6" style="stroke-width:2px;stroke-linecap:round;stroke-linejoin:round">'
        '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></g></svg>'
        '<span>Pomjeranje i otkazivanje moguće do {UNTIL}</span></div>')
tm = tm.replace(hero_t, hero_t + NOTE, 1)
for lbl, cid in (("Pomjeri", "dz-pomjeri"), ("Otkaži", "dz-otkazi")):
    j = tm.index(lbl + "</span>", tm.index('id="dz-thero"'))
    k = tm.rindex("<span class=\"r\"", 0, j)
    tm = tm[:k] + '<span id="' + cid + '" ' + tm[k + 6:]
    tm = tm.replace('<span id="' + cid + '" class="r" style="', '<span id="' + cid + '" class="r" style="position:relative;isolation:isolate;overflow:hidden;', 1)

# ---------------- round 2: app copy over board copy, first-time client, faces ----------------
# home.ts hero.firstFree "Prvi slobodan termin:" (the time on the next line); servicesFrom "Cijene od {{price}}";
# directionsSubtitle "Upute do salona"
home = once(home, '<div style="font-size:30px;font-weight:700;letter-spacing:-.8px;line-height:1.1">Prvi slobodan:<br>danas u 15:30</div>',
            '<div style="font-size:28px;font-weight:700;letter-spacing:-.8px;line-height:1.12">Prvi slobodan termin:<br>danas u 15:30</div>')
home = once(home, ">Šišanje od 12 KM · brada od 8 KM<", ">Cijene od 12 KM<")
home = once(home, ">Otvoreno danas do 20:00<", ">Upute do salona<")
# the service picker shows the "Uobičajeno" chip only when the client has booked before (service-picker.tsx: if (mine.length));
# Mirza is new → no chip (the board's "Tvoje" is that chip)
us = once(us, '<span style="flex-shrink:0;padding:9px 15px;border-radius:999px;font-size:14px;font-weight:600;background:rgba(255,255,255,.08)">Tvoje</span>', "")
# the hero cards: an id (film.js dims it while the stripe runs on Zakaži termin) and head + shoulders framing (meet, not a
# face-filling slice that read as a "beige egg")
HERO_H = '<div style="position:relative;height:320px;border-radius:30px;overflow:hidden">'
hi = home.index(HERO_H); hero = elem_at(home, hi)
home = home.replace(hero, hero.replace(HERO_H, HERO_H.replace("<div ", '<div id="dz-homehero" '), 1).replace('preserveAspectRatio="xMidYMax slice"', 'preserveAspectRatio="xMidYMax meet"'), 1)
for name in ("booked", "tm"):
    h = globals()[name] if name != "booked" else booked
    for hid in ("dz-hero", "dz-thero"):
        if 'id="' + hid + '"' in h:
            i = h.rindex("<div", 0, h.index('id="' + hid + '"') + 1); e = elem_at(h, i)
            h = h.replace(e, e.replace('preserveAspectRatio="xMidYMax slice"', 'preserveAspectRatio="xMidYMax meet"'), 1)
    if name == "booked":
        booked = h
    else:
        tm = h
# Kenan's name on the 1 · Frizer card (the tap lands on the name, not on his face)
fr = once(fr, '<div style="font-size:30px;font-weight:700;letter-spacing:-.7px">Kenan</div>', '<div id="dz-kname" style="font-size:30px;font-weight:700;letter-spacing:-.7px">Kenan</div>')


def faces(h):
    """the board's portraits are faceless; add the allowed dot eyes, brows and a small mouth on every portrait (viewBox 0 0 100 120)"""
    def one(m):
        svg = m.group(0)
        f = re.search(r'<ellipse cx="([\d.]+)" cy="([\d.]+)" rx="([\d.]+)" ry="([\d.]+)"', svg)
        if not f:
            return svg
        cx, cy, rx, ry = map(float, f.groups())
        ex, ey, er = rx * 0.4, cy + ry * 0.04, max(1.6, rx * 0.085)
        feat = (f'<g aria-hidden="true"><circle cx="{cx - ex:.1f}" cy="{ey:.1f}" r="{er:.2f}" fill="#2A1D15"/><circle cx="{cx + ex:.1f}" cy="{ey:.1f}" r="{er:.2f}" fill="#2A1D15"/>'
                f'<path d="M{cx - ex - rx * 0.17:.1f} {ey - ry * 0.2:.1f} Q{cx - ex:.1f} {ey - ry * 0.27:.1f} {cx - ex + rx * 0.17:.1f} {ey - ry * 0.21:.1f} M{cx + ex - rx * 0.17:.1f} {ey - ry * 0.21:.1f} Q{cx + ex:.1f} {ey - ry * 0.27:.1f} {cx + ex + rx * 0.17:.1f} {ey - ry * 0.2:.1f}" fill="none" stroke="#3A281C" stroke-width="{rx * 0.09:.2f}" stroke-linecap="round" opacity=".85"/>'
                f'<path d="M{cx - rx * 0.2:.1f} {cy + ry * 0.47:.1f} Q{cx:.1f} {cy + ry * 0.58:.1f} {cx + rx * 0.2:.1f} {cy + ry * 0.47:.1f}" fill="none" stroke="#7A3F30" stroke-width="{rx * 0.08:.2f}" stroke-linecap="round" opacity=".8"/></g>')
        return svg.replace("</svg>", feat + "</svg>")
    return re.sub(r'<svg viewBox="0 0 100 120"[\s\S]*?</svg>', one, h)


home, fr, zk, booked, tm = faces(home), faces(fr), faces(zk), faces(booked), faces(tm)

css = json.loads(__import__("subprocess").check_output(["node", "-e", "const c={window:{}};require('vm').runInNewContext(require('fs').readFileSync(process.argv[1],'utf8'),c);process.stdout.write(JSON.stringify(c.window.DZ.css))", os.path.join(ROOT, "..", "poziv", "lib", "dz.js")]))
out = ("/* GENERATED by tools/dz-extract.py from ../dizajn.html (verbatim, edits listed in that file). Do not edit. */\n"
       "window.DZ=" + json.dumps({"css": css, "home": home, "frizer": fr, "usluga": us, "vrijeme": vr, "zakazano": zk, "booked": booked, "termini": tm}, ensure_ascii=False) + ";\n")
open(os.path.join(ROOT, "lib", "dz.js"), "w", encoding="utf8").write(out)
print("lib/dz.js", len(out), "bytes")
