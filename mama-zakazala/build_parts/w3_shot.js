  /* ================= the shots: a list of panels { s: set, C: camera, cy: where its middle sits on the screen, y0, y1: the cut } ================= */
  const BAR = 20, WH = 0.16;
  const SH = {
    d0: cam(0, 330, 1.72), d0b: cam(0, 318, 1.86), d1: cam(0, 190, 2.5), d1b: cam(0, 182, 2.75), d2: cam(0, 256, 2.02), d2b: cam(0, 250, 2.14), d3: cam(30, 232, 2.95), d3b: cam(32, 230, 3.12), de: cam(0, 152, 5.2), deb: cam(0, 152, 5.7),
    b0: cam(4, 372, 2.5), b0b: cam(6, 370, 2.6), be: cam(R1 + 16, 338, 5.4), beb: cam(R1 + 16, 338, 5.9), br: cam(R1 + 34, 396, 2.9), brb: cam(R1 + 30, 392, 3.05), by: cam(-4, 396, 2.6), byb: cam(-8, 388, 2.78),
    s0: cam(46, 262, 2.05), s0b: cam(54, 256, 2.18), se: cam(RX, 190, 5.6), seb: cam(RX, 190, 6.1), c0: cam(36, 258, 1.9), c0b: cam(36, 252, 2.0), c1: cam(60, 236, 2.15), c1b: cam(62, 234, 2.25), sal: cam(84, 226, 2.35),
    k0: cam(16, 224, 2.0), k0b: cam(12, 220, 2.1), k1: cam(30, 226, 2.2), k1b: cam(40, 222, 2.36), k2: cam(76, 236, 2.3), k2b: cam(80, 236, 2.42), k3: cam(52, 250, 2.15), l0: cam(RX - 4, 250, 2.5), l0b: cam(RX, 240, 2.75),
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
    if (t < c.m1 + 0.2) { const q = 1 - E(c.m1, c.m1 + 0.2, t), D = t < c.who ? jolt(jolt(M(t, SH.d0, SH.d0b, 0, c.who), t, c.push + 0.12, 1), t, c.push + 0.64, 1.2) : t < c.m1 ? W(t, SH.d0b, M(t, SH.d1, SH.d1b, c.who + 0.1, c.m1), c.who, 0.16, (x) => backO(x, 0.8)) : W(t, SH.d1b, SH.d2, c.m1, 0.26); return two("door", D, "bench", drift(M(t, SH.b0, SH.b0b, 0, c.m1), t, 0.3), q); }
    if (t < c.ask) return full("door", jolt(W(t, SH.d1b, M(t, SH.d2, SH.d2b, c.m1, c.ask), c.m1, 0.26), t, c.m1 + 0.02, 1));
    if (t < c.eyes) return full("sal", slide(drift(M(t, SH.s0, SH.s0b, c.ask, c.eyes), t, 0.3), c.ask));
    /* 2. three pairs of eyes */
    if (t < c.imam) { const p = (s, A, B, i) => { const q = E(c.eyes, c.eyes + 0.16 + i * 0.1, t, (x) => backO(x, 0.9)), y0 = i * 647, y1 = y0 + 627, C = M(t, A, B, c.eyes, c.imam); return { s, C: Object.assign({}, C, { z: 1000 - (1000 - C.z) / lerp(0.72, 1, q) }), cy: (y0 + y1) / 2, y0, y1 }; }; return [p("door", SH.de, SH.deb, 0), p("sal", SH.se, SH.seb, 1), p("bench", SH.be, SH.beb, 2)]; }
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
    const q = E(c.bye, c.bye + 0.22, t, eo), y0 = q * HALF + BAR * q, G0 = cam(-34, 270, 1.78), G1 = cam(-40, 266, 1.86);
    return [{ s: "mom", C: drift(SH.m0, t, 0.2), cy: -480 + q * 955, y0: 0, y1: q * HALF }, { s: "sal", C: drift(W(t, SH.k3, M(t, G0, G1, c.bye + 0.2, c.logoUp), c.bye, 0.24), t, 0.3), cy: lerp(960, 1445, q), y0, y1: 1920 }];
  }

  /* ================= the line between the callers + the notifications ================= */
  function barBuild() {
    const d = document.createElement("div"); d.id = "bars"; d.style.cssText = "position:absolute;inset:0;pointer-events:none";
    d.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg">${["barA", "barB"].map((id) => `<rect id="${id}" x="-20" y="0" width="1120" height="${BAR}" fill="#FFFFFF"/>`).join("")}</svg>`;
    host().parentNode.appendChild(d);
  }
  function overAt(t, P) {
    const ys = [...new Set(P.map((p) => p.y0).filter((y) => y > 1))].sort((a, b) => a - b);
    ["barA", "barB"].forEach((id, i) => { const on = ys[i] !== undefined; setA(id, "visibility", on ? "visible" : "hidden"); if (on) setA(id, "transform", `translate(0 ${f1(ys[i] - BAR)})`); });
  }

  /* ================= build + one frame ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    doorSet(); benchSet(); chairSet(); momSet(); barBuild();
  }
  let lastBlur = "", PANELS = [];
  const POSE = { door: poseDoor, bench: poseBench, sal: poseSal, mom: poseMom };
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), P = shot(t); PANELS = P; camNow = P[0].C;
    for (const n in SETS) { const v = P.some((p) => p.s === n), q = SETS[n]; if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; q.vis = v; } }
    for (const p of P) {
      const set = SETS[p.s], C0 = p.C, one = P.length === 1, dy = p.cy - 960, rt = one ? `rotate(${C0.r.toFixed(3)}deg)` : `translate(${(p.x || 0).toFixed(1)}px,${dy.toFixed(2)}px)`, cl = one ? "none" : `inset(${(p.y0 - dy).toFixed(2)}px 0px ${(1920 - (p.y1 - dy)).toFixed(2)}px 0px)`;
      if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; } if (set.__cl !== cl) { set.el.style.clipPath = cl; set.__cl = cl; }
      for (const L of set.L) {
        const Zl = L.zf ? L.zf(t) : L.Z, vis = Zl - C0.z >= 130 && (!L.on || L.on(t)); if (vis !== L.v) { L.el.style.display = vis ? "block" : "none"; L.v = vis; } if (!vis) continue;
        const k = 1000 / (Zl - C0.z), tr = `translate(${(540 - k * C0.x).toFixed(2)}px,${(960 - k * C0.y).toFixed(2)}px) scale(${k.toFixed(5)})`;
        if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
      }
      POSE[p.s](t);
    }
    overAt(t, P); bubbleAt(t);
    const w = [c.ask, c.chair, c.cut].map((q) => t - q).find((d) => d >= -0.04 && d < 0.1), bx = w === undefined ? 0 : 22 * (1 - Math.max(0, w) / 0.1), bl = `${bx.toFixed(1)} 0`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx > 0.4 ? `scale(${(1 + 0.0022 * bx).toFixed(4)})` : "none"; lastBlur = bl; }
  }

  /* ================= the SPEECH BUBBLES: centred; on the upper panel they sit under the face, on the lower one over it ================= */
  const HEAD = { md: () => ({ s: "door", x: 0 }), rd: () => ({ s: "bench", x: R1 }), ol: () => ({ s: "bench", x: R2 }), ba: () => ({ s: "sal", x: RX }), mh: () => ({ s: "sal", x: 0 }), mm: () => ({ s: "mom", x: 0 }), rs: () => ({ s: "sal", x: -170 }) };
  const BUBS = [
    { who: "rd", dn: 1, bot: 1150, a: -1, b: LS("o1") - 0.07, lines: ["Ne gledaj ga."] },
    { who: "ol", dn: 1, bot: 1150, a: LS("o1") - 0.05, b: LS("c2") - 0.07, lines: ["Ko je to?"] },
    { who: "rd", dn: 1, bot: 1150, a: LS("c2") - 0.05, b: c.who - 0.04, lines: ["Izbacivač."] },
    { who: "rd", dn: 1, bot: 1150, a: c.who + 0.02, b: c.m1, lines: ["Izbacio je", "pola grada."] },
    { who: "md", Tp: 1130, a: LS("m1") - 0.05, b: c.ask, lines: ["Šišanje."] },
    { who: "ba", dn: 1, bot: 610, a: LS("b1") - 0.05, b: c.eyes, lines: ["Imate li termin?"] },
    { who: "md", Tp: 1390, a: LS("m2") - 0.05, b: c.draw - 0.1, lines: ["Imam."] },
    { who: "md", Tp: 1290, a: LS("m3") - 0.05, b: LS("m4") - 0.07, lines: ["Mama zakazala."] },
    { who: "md", Tp: 1290, a: LS("m4") - 0.05, b: c.phIn + 0.02, lines: ["Sinoć..."] },
    { who: "ba", dn: 1, bot: 650, a: LS("b2") - 0.05, b: LS("m5") - 0.07, lines: ["A kako ćemo?"] },
    { who: "mh", Tp: 1330, a: LS("m5") - 0.05, b: c.mom, lines: ["Čekaj."] },
    { who: "mm", dn: 1, bot: 0, Tp2: 770, a: LS("a1") - 0.05, b: LS("m6") - 0.07, lines: ["Sine, jesi li jeo?"] },
    { who: "mh", Tp: 1700, a: LS("m6") - 0.05, b: LE("m6") + 0.12, lines: ["Jesam, mama."] },
    { who: "mm", Tp2: 740, a: LS("a2") - 0.05, b: LS("b3") - 0.07, lines: ["Majstore, uši", "da mu se vide!"] },
    { who: "ba", dn: 1, bot: 1190, a: LS("b3") - 0.05, b: c.red, lines: ["Razumijem!"] },
    { who: "mm", Tp2: 740, a: LS("a3") - 0.05, b: c.cut, lines: ["A ti u crvenom,", "sjedi pravo!"] },
    { who: "ba", dn: 1, bot: 720, a: LS("b4") - 0.05, b: wT("b4", "lizalica") - 0.16, lines: ["Gotovo!"] },
    { who: "ba", dn: 1, bot: 720, a: wT("b4", "lizalica") - 0.16, b: LE("b4") + 0.35, lines: ["I lizalica,", "mama rekla."] },
    { who: "mh", Tp: 1400, a: LS("m7") - 0.05, b: c.take + 0.1, lines: ["Ima li od jagode?"] },
    { who: "rs", dn: 1, bot: 1140, a: LS("c3") - 0.05, b: LS("a4") - 0.07, lines: ["Teta, zakažite i meni."] },
    { who: "mm", Tp2: 770, a: LS("a4") - 0.05, b: wT("a4", "Jeste") - 0.05, lines: ["Hoću, sine."] },
    { who: "mm", Tp2: 770, a: wT("a4", "Jeste") - 0.05, b: LS("b5") - 0.07, lines: ["Jeste li svi jeli?"] },
    { who: "mh", plain: 1, dn: 1, bot: 1130, a: LS("b5") - 0.05, b: c.logoUp, lines: ["Jesmo, mama!"] },
  ];
  const BF = 60, BLH = 70, BPX = 40, BPY = 22, H_OF = (n) => n * BLH + 2 * BPY - 6;
  function bubbleBuild() {
    byId("bub").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    const e = byId("bubT0");
    for (const B of BUBS) { B.w = Math.max(...B.lines.map((ln) => { e.textContent = ln; return e.getComputedTextLength(); })); const H = H_OF(B.lines.length); if (B.Tp2) { B.Tp = B.Tp2; B.dn = 0; B.Bm = B.Tp + H; } else if (B.dn) { B.Bm = B.bot; B.Tp = B.Bm - H; } else B.Bm = B.Tp + H; }
    e.textContent = "";
  }
  const backOut = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  function bubPath(L, Tp, R, Bm, tx, ty) {
    const r = 32, hw = 24, P = (x, y) => `${f1(x)} ${f1(y)}`, bx = clamp(tx, L + r + hw + 6, R - r - hw - 6), up = ty < Tp;
    return `M${P(L + r, Tp)} ${up ? `H${f1(bx - hw)} L${P(tx, ty)} L${P(bx + hw, Tp)} ` : ""}H${f1(R - r)} Q${P(R, Tp)} ${P(R, Tp + r)} V${f1(Bm - r)} Q${P(R, Bm)} ${P(R - r, Bm)} ${up ? "" : `H${f1(bx + hw)} L${P(tx, ty)} L${P(bx - hw, Bm)} `}H${f1(L + r)} Q${P(L, Bm)} ${P(L, Bm - r)} V${f1(Tp + r)} Q${P(L, Tp)} ${P(L + r, Tp)}Z`;
  }
  let bubLast = "";
  function bubbleAt(t) {
    const G = byId("bubG"); if (!G) return; const B = BUBS.find((q) => t >= q.a && t < q.b);
    if (!B) { if (bubLast !== "off") { G.setAttribute("opacity", 0); bubLast = "off"; } return; }
    const W2 = B.w + 2 * BPX, L = 540 - W2 / 2, R = 540 + W2 / 2, h = HEAD[B.who](t), p = PANELS.find((q) => q.s === h.s) || PANELS[0], k = 1000 / (1000 - p.C.z), hx = clamp(540 + k * (h.x - p.C.x), 90, 990);
    const bx = clamp(hx, L + 62, R - 62), tx = bx + clamp(hx - bx, -46, 46), ty = B.dn ? B.Bm + 58 : B.Tp - 58;
    const d = B.plain ? bubPath(L, B.Tp, R, B.Bm, tx, B.Bm) : bubPath(L, B.Tp, R, B.Bm, tx, ty), sc = backOut(clamp((t - B.a) / 0.12 + 0.2)), key = d + sc.toFixed(3) + B.lines.join("|");
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    [0, 1].forEach((i) => { const e = byId(`bubT${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(B.Tp + BPY + BF * 0.88 + i * BLH)); });
    G.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`); G.setAttribute("opacity", 1);
  }
