# one-off: s3_shot.js from ko-ja's y3_shot.js (already applied, do not run again)
s = open('build_parts/y3_shot.js', encoding='utf8').read()
def cut(a, b, new):
    global s
    i = s.index(a); j = s.index(b, i); s = s[:i] + new + s[j:]
cut('  const SH = {', '  let camNow', '''  const SH = {
    a0: cam(0, 322, 1.95), a0b: cam(0, 312, 2.2), h1: cam(XH - 4, 286, 3.1), h1b: cam(XH - 4, 282, 3.35), w1: cam(XW + 6, 292, 3.1), w1b: cam(XW + 6, 288, 3.35),
    b0: cam(0, 296, 2.42), b0b: cam(0, 290, 2.6), st: cam(34, 290, 2.6), stb: cam(60, 286, 2.95), n0: cam(8, 318, 2.3), n0b: cam(16, 330, 2.62), q0: cam(16, 262, 1.74), q0b: cam(12, 272, 1.86),
    p1: cam(XP + 4, 262, 3.5), p1b: cam(XP + 4, 258, 3.75), m0: cam(-178, 316, 2.16), m0b: cam(-182, 312, 2.28), tu: cam(-60, 290, 2.6), tub: cam(-92, 286, 3.0), cd: cam(-18, 352, 3.1), cdb: cam(-20, 354, 3.3), e0: cam(0, 296, 2.36), e0b: cam(0, 292, 2.5),
  };
''')
cut('    if (t < c.peep) return full', '  }\n\n  /* ================= the line between', '''    const road = (C) => full("road", C), car = (C) => full("front", Object.assign({}, C, { y: C.y + (moving(t) ? 1.1 * Math.sin(t * 23) + 0.8 * Math.sin(t * 37) : 0) }));
    if (t < c.him0) return car(drift(M(t, SH.a0, SH.a0b, 0, c.him0), t, 0.3));
    if (t < c.nav1) return car(drift(W(t, SH.a0b, M(t, SH.h1, SH.h1b, c.him0, c.nav1), c.him0, 0.22), t, 0.3));
    if (t < c.stare) return road(slide(drift(M(t, SH.n0, SH.n0b, c.nav1, c.stare), t, 0.2), c.nav1));
    if (t < c.wife1) return car(drift(M(t, SH.st, SH.stb, c.stare, c.wife1), t, 0.2));
    if (t < c.him1) return car(drift(W(t, SH.stb, M(t, SH.w1, SH.w1b, c.wife1, c.him1), c.wife1, 0.2), t, 0.2));
    if (t < c.wife2) return car(drift(W(t, SH.w1b, M(t, SH.h1, SH.h1b, c.him1, c.wife2), c.him1, 0.2), t, 0.2));
    if (t < c.mon) return car(drift(W(t, SH.h1b, M(t, SH.w1, SH.w1b, c.wife2, c.mon), c.wife2, 0.2), t, 0.2));
    for (const [a, b] of [[c.mon, c.wed], [c.wed, c.thu], [c.thu, c.now]]) if (t < b) return car(slide(drift(M(t, SH.b0, SH.b0b, a, b), t, 0.2), a));
    if (t < c.him2) return car(slide(drift(M(t, SH.b0, SH.b0b, c.now, c.him2), t, 0.2), c.now));
    if (t < c.wait) return car(drift(W(t, SH.b0b, M(t, SH.h1, SH.h1b, c.him2, c.wait), c.him2, 0.2), t, 0.2));
    if (t < c.in) return car(jolt(drift(M(t, SH.q0, SH.q0b, c.wait, c.in), t, 0.3), t, c.wait, 0.8));
    if (t < c.mil) return car(jolt(drift(W(t, SH.q0b, M(t, SH.b0, SH.b0b, c.in, c.mil), c.in, 0.24), t, 0.2), t, c.in + 0.04, 1));
    if (t < c.go) return car(drift(W(t, SH.b0b, M(t, SH.p1, SH.p1b, c.mil, c.go), c.mil, 0.2), t, 0.2));
    if (t < c.nav2) return car(drift(W(t, SH.p1b, M(t, SH.a0, SH.a0b, c.go, c.nav2), c.go, 0.24), t, 0.3));
    if (t < c.empty) return road(slide(drift(M(t, SH.n0, SH.n0b, c.nav2, c.empty), t, 0.2), c.nav2));
    if (t < c.cika) return car(drift(M(t, SH.b0, SH.b0b, c.empty, c.cika), t, 0.2));
    if (t < c.turn) return car(drift(W(t, SH.b0b, M(t, SH.m0, SH.m0b, c.cika, c.turn), c.cika, 0.22), t, 0.2));
    if (t < c.card) return car(drift(W(t, SH.m0b, M(t, SH.tu, SH.tub, c.turn, c.card), c.turn, 0.2), t, 0.2));
    if (t < c.him3) return road(drift(M(t, SH.cd, SH.cdb, c.card, c.him3), t, 0.2));
    if (t < c.fin) return car(drift(M(t, SH.h1, SH.h1b, c.him3, c.fin), t, 0.2));
    return car(drift(W(t, SH.h1b, M(t, SH.e0, SH.e0b, c.fin, c.endCard), c.fin, 0.24), t, 0.2));
''')
s = s.replace('doorSet(); peepSet(); barBuild();', 'frontSet(); roadSet(); barBuild();').replace('const POSE = { hall: poseHall, peep: posePeep };', 'const POSE = { front: poseFront, road: poseRoad };')
a = 'if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }'; assert s.count(a) == 1
s = s.replace(a, a + ' if (L.zf) { const zi = Math.round(2900 - Zl / 4); if (L.zi !== zi) { L.el.style.zIndex = zi; L.zi = zi; } }')
s = s.replace('[c.back, c.wife1, c.day2].map', '[c.nav1, c.mon, c.wed, c.thu, c.now, c.nav2].map')
cut('  const HEAD = {', '  const BF = 60', '''  const HEAD = { h: () => ({ s: "front", x: XH }), w: () => ({ s: "front", x: XW }), p: () => ({ s: "front", x: XP }), m: () => ({ s: "front", x: XM }), nav: () => ({ s: "road", x: 66 }) };
  const BUBS = [
    { who: "w", dn: 1, bot: 596, a: -1, b: c.him0 + 0.02, lines: ["Zašto smo", "skrenuli?"] },
    { who: "h", dn: 1, bot: 530, a: LS("h1") - 0.05, b: c.nav1, lines: ["Prečica."] },
    { who: "nav", dn: 1, bot: 560, a: LS("n1") - 0.05, b: c.stare, lines: ["Stigli ste", "kod frizera."] },
    { who: "w", dn: 1, bot: 660, a: LS("z2") - 0.05, b: LS("h2") - 0.06, lines: ["Svadba je", "za sat vremena!"] },
    { who: "h", dn: 1, bot: 530, a: LS("h2") - 0.05, b: LS("z3") - 0.06, lines: ["Rekla si da", "se ošišam."] },
    { who: "w", dn: 1, bot: 660, a: LS("z3") - 0.05, b: c.mon, lines: ["U ponedjeljak!"] },
    { who: "w", dn: 1, bot: 600, a: LS("z4") - 0.05, b: LS("h3") - 0.05, lines: ["Ošišaj se."] },
    { who: "h", dn: 1, bot: 600, a: LS("h3") - 0.05, b: c.wed, lines: ["Sutra."] },
    { who: "w", dn: 1, bot: 600, a: LS("z5") - 0.05, b: LS("h4") - 0.04, lines: ["Ošišaj se!"] },
    { who: "h", dn: 1, bot: 600, a: LS("h4") - 0.04, b: c.thu, lines: ["Sutra."] },
    { who: "h", dn: 1, bot: 600, a: LS("h5") - 0.05, b: c.now, lines: ["Sutra."] },
    { who: "w", dn: 1, bot: 600, a: LS("z6") - 0.05, b: LS("h6") - 0.06, lines: ["I sad ćemo", "čekati red?"] },
    { who: "h", dn: 1, bot: 530, a: LS("h6") - 0.05, b: c.phIn + 0.04, lines: ["Nećemo."] },
    { who: "h", dn: 1, bot: 600, a: LS("h7") - 0.05, b: LS("z7") - 0.05, lines: ["Evo me!"] },
    { who: "w", dn: 1, bot: 600, a: LS("z7") - 0.05, b: c.mil, lines: ["Već?"] },
    { who: "p", dn: 1, bot: 560, a: LS("p1") - 0.05, b: c.go, lines: ["Zete, sad si", "za slike!"] },
    { who: "nav", dn: 1, bot: 560, a: LS("n2") - 0.05, b: c.empty, lines: ["Stigli ste", "na svadbu."] },
    { who: "w", dn: 1, bot: 600, a: LS("z8") - 0.05, b: c.cika, lines: ["A gdje su svi?"] },
    { who: "m", dn: 1, bot: 780, a: LS("m1") - 0.05, b: c.turn, lines: ["Svadba je sutra."] },
    { who: "h", dn: 1, bot: 530, a: LS("h8") - 0.05, b: c.fin + 0.7, lines: ["Pa šta ja govorim", "cijelu sedmicu?"] },
  ];
''')
open('build_parts/s3_shot.js', 'w', encoding='utf8', newline='\n').write(s)
