  /* ================= the shots: a list of panels { s: set, C: camera, cy: where its middle sits on the screen, y0, y1: the cut } ================= */
  const BAR = 20, WH = 0.16;
  const SH = {
    a0: cam(0, 330, 1.86), a0b: cam(0, 324, 1.98), pe: cam(0, 10, 2.28), peb: cam(0, 10, 2.44), ph: cam(186, -15, 5.1, 0, 1060), phb: cam(186, -15, 5.5, 0, 1060), w1: cam(XI - 4, 262, 2.9), w1b: cam(XI - 4, 258, 3.06), m1: cam(XO + 4, 270, 2.8), m1b: cam(XO + 6, 266, 2.95),
    tw: cam(XI - 2, 262, 2.75), twb: cam(XI - 2, 260, 2.95), tm: cam(0, 24, 2.3), tmb: cam(0, 20, 2.6), in1: cam(34, 350, 2.1), in1b: cam(38, 344, 2.22), b0: cam(0, 330, 1.86), b0b: cam(0, 324, 1.96), n1: cam(XO + 8, 270, 2.8), n1b: cam(XO + 10, 266, 2.95), n2: cam(XI - 4, 268, 2.8), n2b: cam(XI - 4, 262, 3.1), e0: cam(0, 320, 2.0),
  };
  let camNow = cam(0, 300, 2);
  const M = (t, A, B, a, b) => mixC(A, B, sm(a, b, t));
  const W = (t, A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
  const HALF = 950, BK1 = (x) => backO(x, 0.7);
  function shot(t) {
    const full = (s, C) => [{ s, C, cy: 960, y0: 0, y1: 1920 }], slide = (C, t0, d = 1) => { if (t < t0 || t >= t0 + WH) return C; const i = 1 - clamp((t - t0) / WH); return Object.assign({}, C, { x: C.x - d * 380 * i * i * i }); };
    const punch = (C, q) => Object.assign({}, C, { z: 1000 - (1000 - C.z) / lerp(1.16, 1, q) });
    const inn = (A, B, a, b) => { const C = M(t, A, B, a, b), q = E(a, a + 0.2, t, eo); return Object.assign({}, C, { z: 1000 - (1000 - C.z) / lerp(0.55, 1, q) }); };
    if (t < c.peep) return full("hall", jolt(drift(M(t, SH.a0, SH.a0b, 0, c.peep), t, 0.3), t, c.knock, 1));
    if (t < c.photo) return full("peep", drift(inn(SH.pe, SH.peb, c.peep, c.photo), t, 0.3));
    if (t < c.back) return full("hall", drift(W(t, cam(186, 20, 3.4, 0, 1060), M(t, SH.ph, SH.phb, c.photo, c.back), c.photo, 0.2, BK1), t, 0.2));
    if (t < c.prove) return full("hall", slide(drift(M(t, SH.a0, SH.a0b, c.back, c.prove), t, 0.3), c.back));
    if (t < c.wife1) return full("peep", drift(inn(SH.pe, SH.peb, c.prove, c.wife1), t, 0.3));
    if (t < c.both) return full("hall", slide(drift(M(t, SH.w1, SH.w1b, c.wife1, c.both), t, 0.3), c.wife1));
    if (t < c.him1) return full("hall", drift(W(t, SH.w1b, M(t, SH.a0, SH.a0b, c.both, c.him1), c.both, 0.22), t, 0.3));
    if (t < c.test) return full("hall", drift(W(t, SH.a0b, M(t, SH.m1, SH.m1b, c.him1, c.test), c.him1, 0.24), t, 0.3));
    if (t < c.it) { const q = E(c.test, c.test + 0.18, t, eo), z = sm(c.sweat, c.it, t); return [{ s: "hall", C: punch(drift(mixC(SH.tw, SH.twb, z), t, 0.3), q), cy: HALF / 2, x: 0, y0: 0, y1: HALF }, { s: "peep", C: punch(drift(mixC(SH.tm, SH.tmb, z), t, 0.3), q), cy: 1445, x: 0, y0: HALF + BAR, y1: 1920 }]; }
    if (t < c.day2) return full("hall", drift(t < c.open ? M(t, SH.tw, SH.w1b, c.it, c.open) : W(t, SH.w1b, M(t, SH.in1, SH.in1b, c.open, c.day2), c.open, 0.3), t, 0.3));
    if (t < c.knock2) return full("hall", slide(drift(M(t, SH.ph, SH.phb, c.day2, c.knock2), t, 0.2), c.day2));
    if (t < c.peep2) return full("hall", jolt(drift(W(t, SH.phb, M(t, SH.b0, SH.b0b, c.knock2, c.peep2), c.knock2, 0.3), t, 0.3), t, c.knock2 + 0.26, 0.8));
    if (t < c.test2) return full("peep", drift(inn(SH.pe, SH.peb, c.peep2, c.test2), t, 0.3));
    if (t < c.it2) { const q = E(c.test2, c.test2 + 0.18, t, eo), z = sm(c.test2, c.it2, t); return [{ s: "hall", C: punch(drift(mixC(SH.tw, SH.twb, z), t, 0.3), q), cy: HALF / 2, x: 0, y0: 0, y1: HALF }, { s: "peep", C: punch(drift(mixC(SH.tm, SH.tmb, z), t, 0.3), q), cy: 1445, x: 0, y0: HALF + BAR, y1: 1920 }]; }
    if (t < c.open2) return full("hall", drift(M(t, SH.tw, SH.w1b, c.it2, c.open2), t, 0.3));
    if (t < c.meni) return full("hall", drift(W(t, SH.w1b, M(t, SH.b0, SH.b0b, c.open2, c.meni), c.open2, 0.26), t, 0.3));
    if (t < c.him3) return full("hall", drift(W(t, SH.b0b, M(t, SH.n1, SH.n1b, c.meni, c.him3), c.meni, 0.2), t, 0.3));
    if (t < c.slam - 0.62) return full("hall", drift(W(t, SH.n1b, M(t, SH.n2, SH.n2b, c.him3, c.slam - 0.6), c.him3, 0.2), t, 0.3));
    return full("hall", jolt(drift(W(t, SH.n2b, SH.e0, c.slam - 0.62, 0.3), t, 0.3), t, c.slam, 0.8));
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
    doorSet(); peepSet(); barBuild();
  }
  let lastBlur = "", PANELS = [];
  const POSE = { hall: poseHall, peep: posePeep };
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
    const w = [c.back, c.wife1, c.day2].map((q) => t - q).find((d) => d >= -0.04 && d < 0.1), bx = w === undefined ? 0 : 22 * (1 - Math.max(0, w) / 0.1), bl = `${bx.toFixed(1)} 0`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx > 0.4 ? `scale(${(1 + 0.0022 * bx).toFixed(4)})` : "none"; lastBlur = bl; }
  }

  /* ================= the SPEECH BUBBLES: centred; on the upper panel they sit under the face, on the lower one over it ================= */
  const HEAD = { out: () => ({ s: "hall", x: XO }), in: () => ({ s: "hall", x: XI }), kd: () => ({ s: "hall", x: XK - 180 }), pm: () => ({ s: "peep", x: 0 }), off: () => ({ s: "hall", x: 186 }) };
  const BUBS = [
    { who: "in", dn: 1, bot: 590, a: -1, b: LS("h1") - 0.04, lines: ["Ko je?"] },
    { who: "out", dn: 1, bot: 590, a: LS("h1") - 0.04, b: LS("z2") - 0.05, lines: ["Ja."] },
    { who: "in", dn: 1, bot: 590, a: LS("z2") - 0.05, b: LS("h2") - 0.05, lines: ["Ko ja?"] },
    { who: "out", dn: 1, bot: 590, a: LS("h2") - 0.05, b: c.peep + 0.02, lines: ["Tvoj muž!"] },
    { who: "off", plain: 1, dn: 1, bot: 1560, a: c.photo + 0.02, b: c.back, lines: ["Moj muž je čupav."] },
    { who: "out", dn: 1, bot: 590, a: LS("h3") - 0.05, b: LS("z4") - 0.07, lines: ["Pa ošišao sam se!"] },
    { who: "in", dn: 1, bot: 590, a: LS("z4") - 0.05, b: c.prove, lines: ["Dokaži."] },
    { who: "in", dn: 1, bot: 610, a: LS("z5") - 0.05, b: LS("z6") - 0.07, lines: ["Ni telefon te", "ne prepoznaje."] },
    { who: "in", dn: 1, bot: 590, a: LS("z6") - 0.05, b: c.him1, lines: ["A moj muž nikad", "ne nađe termin."] },
    { who: "out", dn: 1, bot: 600, a: LS("h4") - 0.05, b: c.phIn + 0.04, lines: ["Našao sam", "preko Chaira!"] },
    { who: "in", Tp2: 760, a: LS("z7") - 0.05, b: wT("z7", "Kad") - 0.05, lines: ["Dobro."] },
    { who: "in", Tp2: 760, a: wT("z7", "Kad") - 0.05, b: c.sweat + 0.5, lines: ["Kad mi je rođendan?"] },
    { who: "pm", Tp: 1700, a: LS("h5") - 0.05, b: c.it, lines: ["U proljeće?"] },
    { who: "in", dn: 1, bot: 610, a: LS("z8") - 0.05, b: c.open + 0.1, lines: ["On je."] },
    { who: "kd", dn: 1, bot: 590, a: LS("k1") - 0.05, b: LE("k1") + 0.5, lines: ["Tata!"] },
    { who: "in", dn: 1, bot: 590, a: LS("h6") - 0.05, b: LS("z9") - 0.04, lines: ["Ko je?"] },
    { who: "out", dn: 1, bot: 590, a: LS("z9") - 0.04, b: LS("h7") - 0.05, lines: ["Ja."] },
    { who: "in", dn: 1, bot: 590, a: LS("h7") - 0.05, b: LS("z10") - 0.05, lines: ["Ko ja?"] },
    { who: "out", dn: 1, bot: 590, a: LS("z10") - 0.05, b: c.peep2 + 0.02, lines: ["Tvoja žena!"] },
    { who: "pm", plain: 1, dn: 1, bot: 420, a: LS("h8") - 0.05, b: c.test2, lines: ["Moja žena", "je kovrdžava."] },
    { who: "in", Tp2: 760, a: LS("h9") - 0.05, b: LS("z11") - 0.04, lines: ["Kad mi je rođendan?"] },
    { who: "pm", Tp: 1680, a: LS("z11") - 0.04, b: wT("z11", "osam") - 0.12, lines: ["Dvanaestog maja,"] },
    { who: "pm", Tp: 1680, a: wT("z11", "osam") - 0.12, b: c.it2, lines: ["u osam i petnaest!"] },
    { who: "in", dn: 1, bot: 610, a: LS("h10") - 0.05, b: c.open2 + 0.12, lines: ["Ona je."] },
    { who: "out", dn: 1, bot: 600, a: LS("z12") - 0.05, b: c.him3 + 0.02, lines: ["A kad je meni?"] },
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
    const d = B.plain ? bubPath(L, B.Tp, R, B.Bm, bx, B.Bm) : bubPath(L, B.Tp, R, B.Bm, tx, ty), sc = backOut(clamp((t - B.a) / 0.12 + 0.2)), key = d + sc.toFixed(3) + B.lines.join("|");
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    [0, 1].forEach((i) => { const e = byId(`bubT${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(B.Tp + BPY + BF * 0.88 + i * BLH)); });
    G.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`); G.setAttribute("opacity", 1);
  }
