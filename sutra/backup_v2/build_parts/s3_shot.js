  /* ================= the shots: a list of panels { s: set, C: camera, cy: where its middle sits on the screen, y0, y1: the cut } ================= */
  const BAR = 20, WH = 0.16;
  const SH = {
    a0: cam(0, 322, 1.95), a0b: cam(0, 312, 2.2), h1: cam(XH - 4, 286, 3.1), h1b: cam(XH - 4, 282, 3.35), w1: cam(XW + 6, 292, 3.1), w1b: cam(XW + 6, 288, 3.35),
    b0: cam(0, 296, 2.42), b0b: cam(0, 290, 2.6), st: cam(34, 290, 2.6), stb: cam(60, 286, 2.95), n0: cam(8, 318, 2.3), n0b: cam(16, 330, 2.62), q0: cam(16, 262, 1.74), q0b: cam(12, 272, 1.86),
    p1: cam(XP + 4, 262, 3.5), p1b: cam(XP + 4, 258, 3.75), m0: cam(-206, 320, 2.0), m0b: cam(-208, 316, 2.1), tu: cam(-10, 292, 2.46), tub: cam(-34, 288, 2.72), cd: cam(-18, 352, 3.1), cdb: cam(-20, 354, 3.3), e0: cam(0, 296, 2.36), e0b: cam(0, 292, 2.5),
  };
  let camNow = cam(0, 300, 2);
  const M = (t, A, B, a, b) => mixC(A, B, sm(a, b, t));
  const W = (t, A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
  const HALF = 950, BK1 = (x) => backO(x, 0.7);
  function shot(t) {
    const full = (s, C) => [{ s, C, cy: 960, y0: 0, y1: 1920 }], slide = (C, t0, d = 1) => { if (t < t0 || t >= t0 + WH) return C; const i = 1 - clamp((t - t0) / WH); return Object.assign({}, C, { x: C.x - d * 380 * i * i * i }); };
    const inn = (A, B, a, b) => { const C = M(t, A, B, a, b), q = E(a, a + 0.2, t, eo); return Object.assign({}, C, { z: 1000 - (1000 - C.z) / lerp(0.55, 1, q) }); };
    const road = (C) => full("road", C), car = (C) => full("front", Object.assign({}, C, { y: C.y + (moving(t) ? 1.1 * Math.sin(t * 23) + 0.8 * Math.sin(t * 37) : 0) }));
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
    frontSet(); roadSet(); barBuild();
  }
  let lastBlur = "", PANELS = [];
  const POSE = { front: poseFront, road: poseRoad };
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), P = shot(t); PANELS = P; camNow = P[0].C;
    for (const n in SETS) { const v = P.some((p) => p.s === n), q = SETS[n]; if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; q.vis = v; } }
    for (const p of P) {
      const set = SETS[p.s], C0 = p.C, one = P.length === 1, dy = p.cy - 960, rt = one ? `rotate(${C0.r.toFixed(3)}deg)` : `translate(${(p.x || 0).toFixed(1)}px,${dy.toFixed(2)}px)`, cl = one ? "none" : `inset(${(p.y0 - dy).toFixed(2)}px 0px ${(1920 - (p.y1 - dy)).toFixed(2)}px 0px)`;
      if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; } if (set.__cl !== cl) { set.el.style.clipPath = cl; set.__cl = cl; }
      for (const L of set.L) {
        const Zl = L.zf ? L.zf(t) : L.Z, vis = Zl - C0.z >= 130 && (!L.on || L.on(t)); if (vis !== L.v) { L.el.style.display = vis ? "block" : "none"; L.v = vis; } if (!vis) continue;
        const k = 1000 / (Zl - C0.z), tr = `translate(${(540 - k * C0.x).toFixed(2)}px,${(960 - k * C0.y).toFixed(2)}px) scale(${k.toFixed(5)})`;
        if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; } if (L.zf) { const zi = Math.round(2900 - Zl / 4); if (L.zi !== zi) { L.el.style.zIndex = zi; L.zi = zi; } }
      }
      POSE[p.s](t);
    }
    overAt(t, P); bubbleAt(t);
    const w = [c.nav1, c.mon, c.wed, c.thu, c.now, c.nav2].map((q) => t - q).find((d) => d >= -0.04 && d < 0.1), bx = w === undefined ? 0 : 22 * (1 - Math.max(0, w) / 0.1), bl = `${bx.toFixed(1)} 0`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx > 0.4 ? `scale(${(1 + 0.0022 * bx).toFixed(4)})` : "none"; lastBlur = bl; }
  }

  /* ================= the SPEECH BUBBLES: centred; on the upper panel they sit under the face, on the lower one over it ================= */
  const HEAD = { h: () => ({ s: "front", x: XH }), w: () => ({ s: "front", x: XW }), p: () => ({ s: "front", x: XP }), m: () => ({ s: "front", x: XM }), nav: () => ({ s: "road", x: 66 }) };
  const BUBS = [
    { who: "w", dn: 1, bot: 596, a: -1, b: c.him0 + 0.02, lines: ["Svadba je za sat,", "gdje si skrenuo?"] },
    { who: "h", dn: 1, bot: 530, a: LS("h1") - 0.05, b: c.nav1, lines: ["Prečica."] },
    { who: "nav", Tp2: 1440, a: LS("n1") - 0.05, b: c.stare, lines: ["Stigli ste", "kod frizera."] },
    { who: "w", dn: 1, bot: 660, a: LS("z2") - 0.05, b: LS("h2") - 0.06, lines: ["Sad ćeš", "na šišanje?!"] },
    { who: "h", dn: 1, bot: 530, a: LS("h2") - 0.05, b: LS("z3") - 0.06, lines: ["Rekla si da", "se ošišam."] },
    { who: "w", dn: 1, bot: 660, a: LS("z3") - 0.05, b: c.mon, lines: ["U ponedjeljak!"] },
    { who: "w", dn: 1, bot: 600, a: LS("z4") - 0.05, b: LS("h3") - 0.05, lines: ["Ošišaj se."] },
    { who: "h", dn: 1, bot: 600, a: LS("h3") - 0.05, b: c.wed, lines: ["Sutra."] },
    { who: "w", dn: 1, bot: 600, a: LS("z5") - 0.05, b: LS("h4") - 0.04, lines: ["Ošišaj se!"] },
    { who: "h", dn: 1, bot: 600, a: LS("h4") - 0.04, b: c.thu, lines: ["Sutra."] },
    { who: "h", dn: 1, bot: 600, a: LS("h5") - 0.05, b: c.now, lines: ["Sutra."] },
    { who: "w", dn: 1, bot: 600, a: LS("z9") - 0.05, b: LS("z6") - 0.06, lines: ["Tebi je sve sutra!"] },
    { who: "w", dn: 1, bot: 600, a: LS("z6") - 0.05, b: LS("h6") - 0.06, lines: ["I sad ćemo još", "red čekati?"] },
    { who: "h", dn: 1, bot: 530, a: LS("h6") - 0.05, b: wT("h6", "Zakazao") - 0.08, lines: ["Nećemo."] },
    { who: "h", dn: 1, bot: 530, a: wT("h6", "Zakazao") - 0.08, b: c.phIn + 0.04, lines: ["Zakazao sam", "jutros."] },
    { who: "h", dn: 1, bot: 600, a: LS("h7") - 0.05, b: LS("z7") - 0.05, lines: ["Evo me!"] },
    { who: "w", dn: 1, bot: 600, a: LS("z7") - 0.05, b: c.mil, lines: ["Već?"] },
    { who: "p", dn: 1, bot: 560, a: LS("p1") - 0.05, b: c.go, lines: ["E zete, sad", "možeš na slike!"] },
    { who: "nav", Tp2: 1440, a: LS("n2") - 0.05, b: c.empty, lines: ["Stigli ste", "na svadbu."] },
    { who: "w", dn: 1, bot: 600, a: LS("z8") - 0.05, b: c.cika, lines: ["A gdje su svi?"] },
    { who: "m", dn: 1, bot: 780, a: LS("m1") - 0.05, b: c.turn, lines: ["Svadba je sutra."] },
    { who: "h", dn: 1, bot: 530, a: LS("h8") - 0.05, b: LS("h9") - 0.06, lines: ["Eto."] },
    { who: "h", dn: 1, bot: 560, a: LS("h9") - 0.06, b: c.logoUp - 0.04, lines: ["I njima je", "sve sutra."] },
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
