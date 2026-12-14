# makes w3_shot.js from na-tvojoj's n3_shot.js (one-off; w3_shot.js is edited by hand afterwards)
s = open('../na-tvojoj/build_parts/n3_shot.js', encoding='utf8').read()
a = s.index('  const SH = {'); b = s.index('  /* ================= the line between')
new = '''  const SH = {
    d0: cam(0, 330, 1.72), d0b: cam(0, 318, 1.86), d1: cam(0, 196, 2.75), d1b: cam(0, 192, 2.95), d2: cam(0, 250, 2.1), d2b: cam(0, 244, 2.3), d3: cam(26, 222, 2.45), d3b: cam(28, 220, 2.6), de: cam(0, 152, 5.2), deb: cam(0, 152, 5.7),
    b0: cam(4, 372, 2.5), b0b: cam(6, 370, 2.6), be: cam(R1 + 6, 338, 5.6), beb: cam(R1 + 6, 338, 6.1), br: cam(R1 + 34, 396, 2.9), brb: cam(R1 + 30, 392, 3.05), by: cam(-6, 372, 2.5), byb: cam(-4, 370, 2.64),
    s0: cam(40, 270, 2.1), s0b: cam(50, 262, 2.25), se: cam(RX, 190, 5.6), seb: cam(RX, 190, 6.1), c0: cam(36, 258, 1.9), c0b: cam(36, 252, 2.0), c1: cam(60, 236, 2.15), c1b: cam(62, 234, 2.25), sal: cam(84, 226, 2.35),
    k0: cam(16, 224, 2.0), k0b: cam(12, 220, 2.1), k1: cam(30, 226, 2.2), k1b: cam(40, 222, 2.36), k2: cam(60, 226, 2.66), k2b: cam(64, 226, 2.8), k3: cam(44, 250, 2.3), l0: cam(RX - 4, 250, 2.5), l0b: cam(RX, 240, 2.75),
    m0: cam(0, 0, 2.06),
  };
  let camNow = cam(0, 300, 2);
  const M = (t, A, B, a, b) => mixC(A, B, sm(a, b, t));
  const W = (t, A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
  const HALF = 950;
  function shot(t) {
    const full = (s, C) => [{ s, C, cy: 960, y0: 0, y1: 1920 }], slide = (C, t0, d = 1) => { if (t >= t0 + WH) return C; const i = 1 - clamp((t - t0) / WH); return Object.assign({}, C, { x: C.x - d * 380 * i * i * i }); };
    const two = (a, A, b, B, q = 1) => { const cut = lerp(1920, HALF, q); return [{ s: a, C: A, cy: lerp(960, HALF / 2, q), y0: 0, y1: cut }, { s: b, C: B, cy: cut + BAR + HALF / 2, y0: cut + BAR, y1: 1920 }]; };
    /* 1. the door above, the two on the bench below */
    if (t < c.who + 0.2) { const q = 1 - E(c.who, c.who + 0.2, t), D = t < c.who ? jolt(jolt(M(t, SH.d0, SH.d0b, 0, c.who), t, c.push + 0.12, 1), t, c.push + 0.64, 1.2) : W(t, SH.d0b, SH.d1, c.who, 0.2); return two("door", D, "bench", drift(M(t, SH.b0, SH.b0b, 0, c.who), t, 0.3), q); }
    if (t < c.m1) return full("door", drift(M(t, SH.d1, SH.d1b, c.who + 0.2, c.m1), t, 0.2));
    if (t < c.ask) return full("door", jolt(W(t, SH.d1b, M(t, SH.d2, SH.d2b, c.m1, c.ask), c.m1, 0.26), t, c.m1 + 0.02, 1));
    if (t < c.eyes) return full("sal", slide(drift(M(t, SH.s0, SH.s0b, c.ask, c.eyes), t, 0.3), c.ask));
    /* 2. three pairs of eyes */
    if (t < c.imam) { const p = (s, A, B, i) => { const q = E(c.eyes + i * 0.1, c.eyes + i * 0.1 + 0.14, t, eo), y0 = i * 647, y1 = y0 + 627; return { s, C: M(t, A, B, c.eyes, c.imam), cy: (y0 + y1) / 2 + (i === 1 ? 1 : -1) * 0 + (1 - q) * 0, x: (1 - q) * (i % 2 ? -1100 : 1100), y0, y1 }; }; return [p("door", SH.de, SH.deb, 0), p("sal", SH.se, SH.seb, 1), p("bench", SH.be, SH.beb, 2)]; }
    if (t < c.phOut + 0.04 && t < c.chair) return full("door", t < c.draw ? M(t, SH.d2, SH.d2b, c.imam, c.draw) : W(t, SH.d2b, M(t, SH.d3, SH.d3b, c.draw, c.phIn), c.draw, 0.16, (x) => backO(x, 0.8)));
    /* 3. the chair */
    if (t < c.mom) return full("sal", slide(drift(t < LS("m5") - 0.1 ? M(t, SH.c0, SH.c0b, c.chair, LS("m5")) : W(t, SH.c0b, M(t, SH.c1, SH.c1b, LS("m5"), c.mom), LS("m5") - 0.1, 0.3), t, 0.3), c.chair));
    if (t < c.cut) {
      const q = E(c.mom, c.mom + 0.22, t, eo), low = t < c.red, C = t < c.salute ? W(t, SH.c1b, cam(44, 262, 1.95), c.mom, 0.24) : W(t, cam(44, 262, 1.95), SH.sal, c.salute, 0.2), rq = E(c.red, c.red + 0.18, t, eo);
      const top = { s: "mom", C: drift(SH.m0, t, 0.2), cy: -480 + q * 955, y0: 0, y1: q * HALF }, y0 = q * HALF + BAR * q;
      const out = [top, { s: "sal", C: drift(C, t, 0.3), cy: lerp(960, 1445, q), y0, y1: 1920 }]; if (!low) { out[1] = { s: "bench", C: drift(M(t, SH.br, SH.brb, c.red, c.cut), t, 0.3), cy: 1445, x: (1 - rq) * 1100, y0: HALF + BAR, y1: 1920 }; if (rq < 1) out.splice(1, 0, { s: "sal", C: SH.sal, cy: 1445, x: -rq * 1100, y0: HALF + BAR, y1: 1920 }); }
      return out;
    }
    if (t < c.bye) { const C = t < c.ready ? M(t, SH.k0, SH.k0b, c.cut, c.ready) : t < c.stare ? W(t, SH.k0b, M(t, SH.k1, SH.k1b, c.ready, c.stare), c.ready, 0.3) : t < c.take ? W(t, SH.k1b, M(t, SH.k2, SH.k2b, c.stare, c.take), c.stare, 0.16, (x) => backO(x, 0.7)) : W(t, SH.k2b, SH.k3, c.take, 0.3); return full("sal", slide(drift(C, t, 0.25), c.cut)); }
    if (t < c.last) return full("bench", slide(drift(M(t, SH.by, SH.byb, c.bye, c.last), t, 0.3), c.bye));
    return full("sal", slide(drift(M(t, SH.l0, SH.l0b, c.last, c.logoUp), t, 0.3), c.last, -1));
  }

'''
s = s[:a] + new + s[b:]
# the bars: white lines wherever two panels meet
i, j = s.index('  function barBuild() {'), s.index('  /* ================= build + one frame')
s = s[:i] + '''  function barBuild() {
    const d = document.createElement("div"); d.id = "bars"; d.style.cssText = "position:absolute;inset:0;pointer-events:none";
    d.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg">${["barA", "barB"].map((id) => `<rect id="${id}" x="-20" y="0" width="1120" height="${BAR}" fill="#FFFFFF"/>`).join("")}</svg>`;
    host().parentNode.appendChild(d);
  }
  function overAt(t, P) {
    const ys = [...new Set(P.map((p) => p.y0).filter((y) => y > 1))].sort((a, b) => a - b);
    ["barA", "barB"].forEach((id, i) => { const on = ys[i] !== undefined; setA(id, "visibility", on ? "visible" : "hidden"); if (on) setA(id, "transform", `translate(0 ${f1(ys[i] - BAR)})`); });
  }

''' + s[j:]
s = s.replace('streetSet(); hallSet(); smallSets(); shopSet(); barBuild();', 'doorSet(); benchSet(); chairSet(); momSet(); barBuild();')
s = s.replace('const POSE = { str: poseStr, hall: poseHall, sal: poseSal, w2: (t) => poseSmall("w2", t), w3: (t) => poseSmall("w3", t), nx: (t) => poseSmall("nx", t) };', 'const POSE = { door: poseDoor, bench: poseBench, sal: poseSal, mom: poseMom };')
s = s.replace('`translateY(${dy.toFixed(2)}px)`', '`translate(${(p.x || 0).toFixed(1)}px,${dy.toFixed(2)}px)`').replace('0px ${(1920 - (p.y1 - dy)).toFixed(2)}px 0px)`', '0px ${(1920 - (p.y1 - dy)).toFixed(2)}px 0px)`')
s = s.replace('const vis = L.Z - C0.z >= 190', 'const Zl = L.zf ? L.zf(t) : L.Z, vis = Zl - C0.z >= 130').replace('const k = 1000 / (L.Z - C0.z), tr', 'const k = 1000 / (Zl - C0.z), tr')
s = s.replace('[c.sal, c.hall].map', '[c.ask, c.chair, c.cut, c.bye, c.last].map')
i, j = s.index('  const HEAD = {'), s.index('  const BF = 60')
s = s[:i] + '''  const HEAD = { md: () => ({ s: "door", x: 0 }), rd: () => ({ s: "bench", x: R1 }), ol: () => ({ s: "bench", x: R2 }), ba: () => ({ s: "sal", x: RX }), mh: () => ({ s: "sal", x: 0 }), mm: () => ({ s: "mom", x: 0 }) };
  const BUBS = [
    { who: "rd", dn: 1, bot: 1150, a: LS("c1") - 0.05, b: LS("o1") - 0.07, lines: ["Ne gledaj ga."] },
    { who: "ol", dn: 1, bot: 1150, a: LS("o1") - 0.05, b: LS("c2") - 0.07, lines: ["Ko je to?"] },
    { who: "rd", dn: 1, bot: 1150, a: LS("c2") - 0.05, b: c.who, lines: ["Izbacivač."] },
    { who: "md", Tp: 1430, off: 1, a: c.who + 0.02, b: c.m1 + 0.1, lines: ["Izbacio je", "pola grada."] },
    { who: "md", dn: 1, bot: 520, a: LS("m1") - 0.05, b: c.ask, lines: ["Šišanje."] },
    { who: "ba", dn: 1, bot: 560, a: LS("b1") - 0.05, b: c.eyes, lines: ["Imate li termin?"] },
    { who: "md", dn: 1, bot: 520, a: LS("m2") - 0.05, b: c.draw - 0.1, lines: ["Imam."] },
    { who: "md", dn: 1, bot: 500, a: LS("m3") - 0.05, b: LS("m4") - 0.07, lines: ["Mama zakazala."] },
    { who: "md", dn: 1, bot: 500, a: LS("m4") - 0.05, b: c.phIn + 0.02, lines: ["Sinoć, u Chairu."] },
    { who: "ba", dn: 1, bot: 420, a: LS("b2") - 0.05, b: LS("m5") - 0.07, lines: ["A kako ćemo?"] },
    { who: "mh", Tp: 1330, a: LS("m5") - 0.05, b: c.mom, lines: ["Čekaj."] },
    { who: "mm", dn: 1, bot: 0, Tp2: 770, a: LS("a1") - 0.05, b: LS("m6") - 0.07, lines: ["Sine, jesi li jeo?"] },
    { who: "mh", Tp: 1700, a: LS("m6") - 0.05, b: LS("a2") - 0.07, lines: ["Jesam, mama."] },
    { who: "mm", Tp2: 740, a: LS("a2") - 0.05, b: LS("b3") - 0.07, lines: ["Majstore, neka", "mu se vide uši."] },
    { who: "ba", Tp: 1600, a: LS("b3") - 0.05, b: c.red, lines: ["Razumijem!"] },
    { who: "mm", Tp2: 740, a: LS("a3") - 0.05, b: c.cut, lines: ["A ti u crvenom,", "sjedi pravo!"] },
    { who: "ba", dn: 1, bot: 400, a: LS("b4") - 0.05, b: wT("b4", "Lizalica") - 0.05, lines: ["Gotovo!"] },
    { who: "ba", dn: 1, bot: 400, a: wT("b4", "Lizalica") - 0.05, b: c.take - 0.1, lines: ["Lizalica?"] },
    { who: "mh", Tp: 1400, a: LS("m7") - 0.05, b: c.bye, lines: ["Ima li od jagode?"] },
    { who: "rd", dn: 1, bot: 600, a: LS("c3") - 0.05, b: c.last, lines: ["Mama, zakaži i meni."] },
    { who: "ba", dn: 1, bot: 470, a: LS("b5") - 0.05, b: c.logoUp, lines: ["Jesam, mama.", "Jeo sam."] },
  ];
''' + s[j:]
s = s.replace('if (B.dn) {', 'if (B.Tp2) { B.Tp = B.Tp2; B.dn = 0; B.Bm = B.Tp + H; } else if (B.dn) {')
open('build_parts/w3_shot.js', 'w', encoding='utf8', newline='\n').write(s)
