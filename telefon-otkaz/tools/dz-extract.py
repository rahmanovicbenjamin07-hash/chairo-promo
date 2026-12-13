"""Copy the Raspored and "Kome zakazuješ?" screens VERBATIM from ../dizajn.html into lib/dz.js (window.DZ).

    python3 tools/dz-extract.py

Only these edits are made (all agreed in SPEC.md → OBJECTS):
  - the "SAD" chip comes off Pauza and the now-line sits on the top edge of Mirza's 13:00–13:45 card (v4: clock 13:00);
  - the 14:00 slot holds BOTH states: the before-state free row ("Slobodno · 30 min" + "Zakaži", the board's own 15:30
    free-row markup with the time changed) on top of the board's Senad row, so film.js can cross-fade the row landing;
  - the header count holds both "6 termina · 96 KM" (before) and the board's "7 termina · 108 KM" (after);
  - v3: the board CSS is scoped under .iph-content (the phone screen) so it can't leak onto the CTA;
  - ids for the film to grab (rows, segment buttons, the name field, the Dalje button).
"""
import json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(os.path.join(ROOT, "..", "dizajn.html"), encoding="utf8").read()


def elem_at(h, i):
    depth = 0
    for m in re.finditer(r"<(/?)div\b[^>]*>", h[i:]):
        depth += -1 if m.group(1) else 1
        if depth == 0:
            return h[i:i + m.end()]
    raise ValueError("unbalanced")


def phone_with(text):
    i = s.index(text)
    return elem_at(s, s.rindex('<div class="ph"', 0, i))


ROW = '<div class="r" style="gap:12px;align-items:stretch;padding:3px 0'


def row(h, tm):
    i = h.index(">" + tm + "<")
    return elem_at(h, h.rindex(ROW, 0, i))


def once(h, a, b):
    assert h.count(a) == 1, (h.count(a), a[:80])
    return h.replace(a, b)


def tag_card(r, cid):
    """give the card (2nd child of a row) an id + room for a stripe"""
    i = r.index("<div", 1)
    j = r.index('style="', i) + len('style="')
    return r[:i] + f'<div id="{cid}"' + r[i + 4:j] + "position:relative;overflow:hidden;" + r[j:]


# ---------------- Raspored ----------------
R = phone_with("7 termina · 108 KM")
R = once(R, '<span style="padding:3px 8px;border-radius:999px;background:#F2EFE6;color:#141414;font-size:11px;font-weight:800">SAD</span>', "")
# v4: the clock reads 13:00, so the now-line sits on the TOP EDGE of Mirza's 13:00 card (the board's 381px is the top of
# Pauza; 431px puts the 8px dot's centre on Mirza's card border, above "Mirza" / "20 KM", nothing struck through)
R = once(R, "left:62px;right:18px;top:381px", "left:62px;right:18px;top:431px")
R = once(R, '<span style="font-size:13px;opacity:0.6">7 termina · 108 KM</span>',
         '<span id="dz-count" style="font-size:13px;opacity:0.6;position:relative;display:inline-block;white-space:nowrap">'
         '<span id="dz-c0">6 termina · 96 KM</span><span id="dz-c1" style="position:absolute;right:0;top:0;opacity:0">7 termina · 108 KM</span></span>')
senad, free = row(R, "14:00"), row(R, "15:30")
free14 = once(free, ">15:30<", ">14:00<")
free14 = once(free14, '<span style="font-size:14px;opacity:0.7">Slobodno · 30 min</span>',
              '<span id="dz-free-tx" style="font-size:14px;opacity:0.7">Slobodno · 30 min</span>')
free14 = free14.replace('<span class="r" style="gap:4px;font-size:13px;font-weight:700">', '<span id="dz-zakazi" class="r" style="gap:4px;font-size:13px;font-weight:700">', 1)
free14 = tag_card(free14, "dz-free")
senad_t = tag_card(senad, "dz-new")
slot = (f'<div id="dz-slot" style="position:relative">'
        f'<div id="dz-after">{senad_t}</div>'
        f'<div id="dz-before" style="position:absolute;left:0;right:0;top:0">{free14}</div></div>')
R = once(R, senad, slot)
for tm, cid in (("13:00", "dz-mirza"), ("16:00", "dz-adnan"), ("17:30", "dz-dino")):
    r = row(R, tm)
    R = once(R, r, tag_card(r, cid))
i = R.index("Srijeda, 7. oktobar")
R = R[:R.rindex("<span", 0, i)] + '<span id="dz-date"' + R[R.rindex("<span", 0, i) + 5:]

# ---------------- Kome zakazuješ? ----------------
K = phone_with("Kome <span")
K = once(K, '<span style="flex:1;text-align:center;padding:9px 0;border-radius:999px;background:#F2EFE6;color:#141414;font-size:14px;font-weight:700">Iz aplikacije</span>',
         '<span id="dz-seg-app" style="flex:1;text-align:center;padding:9px 0;border-radius:999px;background:#F2EFE6;color:#141414;font-size:14px;font-weight:700">Iz aplikacije</span>')
K = once(K, '<span style="flex:1;text-align:center;padding:9px 0;font-size:14px;font-weight:600;opacity:0.75">Gost</span>',
         '<span id="dz-seg-gost" style="flex:1;text-align:center;padding:9px 0;border-radius:999px;font-size:14px;font-weight:600;opacity:0.75">Gost</span>')
K = once(K, '<span style="opacity:0.55">Ime ili broj telefona</span>',
         '<span style="position:relative;flex:1"><span id="dz-field-ph" style="opacity:0.55">Ime ili broj telefona</span>'
         '<span id="dz-field-tx" style="position:absolute;left:0;top:0;white-space:nowrap"></span></span>')
K = once(K, '<div class="r" style="gap:12px;padding:11px 10px;border-radius:18px;background:#F2EFE6;color:#141414">',
         '<div id="dz-recent0" class="r" style="gap:12px;padding:11px 10px;border-radius:18px;background:#F2EFE6;color:#141414">')
K = once(K, '<button style="width:100%;height:50px;border-radius:25px;background:#515151;',
         '<button id="dz-dalje" style="width:100%;height:50px;border-radius:25px;background:#515151;')

# the board's shared CSS (.ph .scr .r .sp .card …), as lifted in Phase 2 (directions/shared/dz.js)
import subprocess
# the selected-client check on the first recent row (deselected when "Gost" is tapped)
i = K.index('id="dz-recent0"')
j = K.index('<span style="width:24px;height:24px;border-radius:50%;background:#141414;', i)
K = K[:j] + '<span id="dz-recent0-chk" ' + K[j + 6:]
css = json.loads(subprocess.check_output(["node", "-e", "const c={window:{}};require('vm').runInNewContext(require('fs').readFileSync(process.argv[1],'utf8'),c);process.stdout.write(JSON.stringify(c.window.DZ.css))", os.path.join(ROOT, "directions", "shared", "dz.js")]))
# v3: scope the board CSS under the phone screen (.iph-content) so classes like .ph / .r can't leak onto the film's own
# elements (v2: the board's .ph phone body covered the CTA pill placeholder)
def scope(css):
    out = []
    for m in re.finditer(r"([^{}]+)\{([^{}]*)\}", css):
        sel = ",".join(".iph-content " + x.strip() for x in m.group(1).split(",") if x.strip())
        out.append(sel + "{" + m.group(2) + "}")
    return "\n".join(out)
css = scope(css)
out = ("/* GENERATED by tools/dz-extract.py from ../dizajn.html (verbatim, edits listed in that file). Do not edit. */\n"
       "window.DZ=" + json.dumps({"css": css, "raspored": R, "kome": K}, ensure_ascii=False) + ";\n")
open(os.path.join(ROOT, "lib", "dz.js"), "w", encoding="utf8").write(out)
print("lib/dz.js", len(out), "bytes")
