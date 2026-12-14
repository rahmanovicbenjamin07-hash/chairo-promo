  /* ================= the shots: a list of panels { s: set, C: camera, cy: where its middle sits on the screen, y0, y1: the cut } ================= */
  const BAR = 20, WH = 0.16;
  const EY = 290;
  const SH = {
    o0: cam(-34, 306, 2.1), o0b: cam(-38, 304, 2.18), pt: cam(XH + 12, 258, 3.7, -3), ptb: cam(XH + 12, 256, 3.9, -3), nk: cam(XH + 2, 284, 3.0), nkb: cam(XH + 2, 280, 3.16),
    z1: cam(XE, 296, 2.7, -4), z2: cam(XE - 4, 288, 4.4, 4), z3: cam(XE, 280, 6.7, -2), z3b: cam(XE, 280, 7.2, -2), nj: cam(XH, 292, 3.1), njb: cam(XH, 288, 3.4),
    p0: cam(PXS[0] - 6, PY + 4, 4.5, -2, 1300), p1: cam(PXS[1], PY + 4, 4.6, 1, 1300), p2: cam(PXS[2] + 4, PY + 4, 4.9, -1, 1300), ce: cam(-6, 298, 2.2), ceb: cam(-20, 290, 2.5), zv: cam(XH + 4, 296, 2.75), zvb: cam(XH + 4, 292, 2.95),
    c0: cam(14, 262, 2.0, 0, 800), c0b: cam(10, 256, 2.16, 0, 800), w0: cam(0, 296, 2.2, 0, 900), w0b: cam(10, 290, 2.42, 0, 900), w1: cam(WXE - 10, 286, 2.8, 0, 860), w1b: cam(WXE - 6, 284, 3.3, 0, 860),
    vi: cam(XH + 4, 280, 3.1), vib: cam(XH + 4, 276, 3.35), gs: cam(XE - 2, 288, 3.6, 3), gsb: cam(XE - 2, 286, 4.0, 3), iz: cam(-4, 304, 2.06), izb: cam(-8, 302, 2.12),
    r0: cam(0, 330, 1.96), r0b: cam(0, 318, 2.16), n0: cam(-84, 342, 1.78), n0b: cam(-70, 336, 1.9), y1: cam(NX, 312, 2.7, 4, 960), y2: cam(NX + 4, 306, 4.0, -4, 960), y3: cam(NX, 302, 5.6, 2, 960), y3b: cam(NX, 302, 5.9, 2, 960),
    e2: cam(2, 330, 2.75), e2b: cam(2, 326, 2.95), s2: cam(34, 250, 2.02), s2b: cam(36, 244, 2.16), v0: cam(-104, 352, 2.04), v0b: cam(-104, 346, 2.3), j0: cam(-30, 262, 1.98), j0b: cam(-14, 246, 2.2),
  };
  let camNow = cam(0, 300, 2);
  const M = (t, A, B, a, b) => mixC(A, B, sm(a, b, t));
  const W = (t, A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
  const HALF = 950, BK1 = (x) => backO(x, 0.7);
  function shot(t) {
    const full = (s, C) => [{ s, C, cy: 960, y0: 0, y1: 1920 }], slide = (C, t0, d = 1) => { if (t < t0 || t >= t0 + WH) return C; const i = 1 - clamp((t - t0) / WH); return Object.assign({}, C, { x: C.x - d * 380 * i * i * i }); };
    const punch = (C, q) => Object.assign({}, C, { z: 1000 - (1000 - C.z) / lerp(1.16, 1, q) });
    const snap = (C, t, t0) => { const q = E(t0, t0 + 0.1, t, eo); return Object.assign({}, C, { z: 1000 - (1000 - C.z) / lerp(0.84, 1, q) }); };
    const inn = (A, B, a, b) => { const C = M(t, A, B, a, b), q = E(a, a + 0.2, t, eo); return Object.assign({}, C, { z: 1000 - (1000 - C.z) / lerp(0.55, 1, q) }); };
    if (t < c.point) return full("old", drift(M(t, SH.o0, SH.o0b, 0, c.point), t, 0.3));
    if (t < c.niko) return full("old", W(t, SH.o0b, M(t, SH.pt, SH.ptb, c.point, c.niko), c.point, 0.16, eo));
    if (t < c.tz1) return full("old", drift(W(t, SH.ptb, M(t, SH.nk, SH.nkb, c.niko, c.tz1), c.niko, 0.18), t, 0.2));
    /* the soap zoom: one, two, three */
    if (t < c.tz2) return full("old", snap(SH.z1, t, c.tz1)); if (t < c.tz3) return full("old", snap(SH.z2, t, c.tz2)); if (t < c.nije) return full("old", snap(M(t, SH.z3, SH.z3b, c.tz3, c.nije), t, c.tz3));
    if (t < c.pics) return full("old", drift(M(t, SH.nj, SH.njb, c.nije, c.pics), t, 0.2));
    if (t < c.cel) { const d = (c.cel - c.pics) / 3, a1 = c.pics + d, a2 = a1 + d; return full("old", t < a1 ? slide(SH.p0, c.pics) : t < a2 ? W(t, SH.p0, SH.p1, a1, 0.2) : W(t, SH.p1, SH.p2, a2, 0.2)); }
    if (t < c.zvao) return full("old", drift(M(t, SH.ce, SH.ceb, c.cel, c.zvao), t, 0.3));
    if (t < c.p14) return full("old", drift(W(t, SH.ceb, M(t, SH.zv, SH.zvb, c.zvao, c.p14), c.zvao, 0.18), t, 0.3));
    if (t < c.win) return full("p14", drift(M(t, SH.c0, SH.c0b, c.p14, c.win), t, 0.2));
    if (t < c.bolji) return full("win", slide(drift(M(t, SH.w0, SH.w0b, c.win, c.phOut), t, 0.3), c.win));
    if (t < c.vidi) return full("win", drift(M(t, SH.w1, SH.w1b, c.bolji, c.vidi), t, 0.2));
    if (t < c.gasp) return full("old", drift(M(t, SH.vi, SH.vib, c.vidi, c.gasp), t, 0.2));
    if (t < c.izl) return full("old", snap(M(t, SH.gs, SH.gsb, c.gasp, c.izl), t, c.gasp));
    if (t < c.rain) return full("old", jolt(W(t, SH.gsb, M(t, SH.iz, SH.izb, c.izl, c.rain), c.izl, 0.16, eo), t, c.izl + 0.1, 1.2));
    if (t < c.nova) return full("out", jolt(drift(M(t, SH.r0, SH.r0b, c.rain, c.nova), t, 0.3), t, c.rain, 1.2));
    if (t < c.ty1) return full("new", slide(drift(M(t, SH.n0, SH.n0b, c.nova, c.ty1), t, 0.3), c.nova));
    if (t < c.ty2) return full("new", snap(SH.y1, t, c.ty1)); if (t < c.ty3) return full("new", snap(SH.y2, t, c.ty2)); if (t < c.niko2) return full("new", snap(M(t, SH.y3, SH.y3b, c.ty3, c.niko2), t, c.ty3));
    if (t < c.slob) return full("new", drift(M(t, SH.e2, SH.e2b, c.niko2, c.slob), t, 0.2));
    if (t < c.vrati) return full("new", drift(W(t, SH.e2b, M(t, SH.s2, SH.s2b, c.slob, c.vrati), c.slob, 0.22), t, 0.2));
    if (t < c.aja) return full("new", drift(W(t, SH.s2b, M(t, SH.v0, SH.v0b, c.vrati, c.aja), c.vrati, 0.3), t, 0.3));
    return full("new", drift(W(t, SH.v0b, M(t, SH.j0, SH.j0b, c.aja, c.logoUp), c.aja, 0.2), t, 0.3));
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
    oldSet(); winSet(); callSet(); outSet(); newSet(); barBuild();
  }
  let lastBlur = "", PANELS = [];
  const POSE = { old: poseOld, win: poseWin, p14: poseCall, out: poseOut, new: poseNew };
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
    const w = [c.pics, c.win, c.nova].map((q) => t - q).find((d) => d >= -0.04 && d < 0.1), bx = w === undefined ? 0 : 22 * (1 - Math.max(0, w) / 0.1), bl = `${bx.toFixed(1)} 0`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx > 0.4 ? `scale(${(1 + 0.0022 * bx).toFixed(4)})` : "none"; lastBlur = bl; }
  }

  /* ================= the SPEECH BUBBLES: centred; on the upper panel they sit under the face, on the lower one over it ================= */
  const HEAD = { dn: () => ({ x: XH }), em: () => ({ x: XE }), em2: () => ({ x: WXE, Z: 860 }), dn2: () => ({ x: WXD, Z: 1180 }), em3: () => ({ x: 194, Z: 1120 }), dk: () => ({ x: NX, Z: 960 }), es: () => ({ x: 0 }), ta: () => ({ x: TX }) };
  const BUBS = [
    { who: "em", dn: 1, bot: 560, a: -1, b: LS("d1") - 0.06, lines: ["Ko te šišao?!"] },
    { who: "dn", dn: 1, bot: 560, a: LS("d1") - 0.05, b: c.tz1, lines: ["Niko."] },
    { who: "em", dn: 1, bot: 420, plain: 1, a: LS("e2") - 0.05, b: c.nije, lines: ["Pogledaj me u oči."] },
    { who: "dn", dn: 1, bot: 560, a: LS("d2") - 0.05, b: c.pics, lines: ["Nije to", "što misliš."] },
    { who: "em", plain: 1, dn: 1, bot: 420, a: LS("e3") - 0.05, b: c.cel, lines: ["Osam godina", "te šišam!"] },
    { who: "em", dn: 1, bot: 560, a: LS("e4") - 0.05, b: c.zvao, lines: ["Ćelu sam ti krio!"] },
    { who: "dn", dn: 1, bot: 560, a: LS("d3") - 0.05, b: c.p14, lines: ["Zvao sam te"] },
    { who: "em3", plain: 1, dn: 1, bot: 420, a: c.p14, b: LS("e5") - 0.07, lines: ["četrnaest puta!"] },
    { who: "em3", dn: 1, bot: 420, a: LS("e5") - 0.05, b: c.win, lines: ["Radio sam!"] },
    { who: "em2", dn: 1, bot: 560, a: LS("e6") - 0.05, b: LS("d4") - 0.06, lines: ["Gdje si ga našao?"] },
    { who: "dn2", dn: 1, bot: 560, a: LS("d4") - 0.05, b: c.phIn + 0.04, lines: ["Na Chairu."] },
    { who: "em2", dn: 1, bot: 500, a: LS("e7") - 0.05, b: c.vidi, lines: ["Je l' bolji od mene?"] },
    { who: "dn", dn: 1, bot: 520, a: LS("d5") - 0.05, b: c.gasp + 0.02, lines: ["Pa... vidi."] },
    { who: "em", dn: 1, bot: 560, a: LS("e8") - 0.05, b: c.rain, lines: ["Izlazi!"] },
    { who: "dk", dn: 1, bot: 560, a: LS("d6") - 0.05, b: c.spin + 0.16, lines: ["Dobar dan,", "imam u pet!"] },
    { who: "dk", dn: 1, bot: 420, plain: 1, a: LS("d7") - 0.05, b: c.niko2, lines: ["Ko te to šiša?!"] },
    { who: "es", Tp: 1400, a: LS("e9") - 0.05, b: LS("e10") - 0.07, lines: ["Niko."] },
    { who: "es", Tp: 1400, a: LS("e10") - 0.05, b: c.slob, lines: ["Nije to", "što misliš."] },
    { who: "es", Tp: 1400, a: LS("e11") - 0.05, b: c.vrati, lines: ["Bio je slobodan", "u pola pet."] },
    { who: "es", Tp: 1400, a: LS("e12") - 0.05, b: wT("e12", "Slobodan") - 0.06, lines: ["Vrati mi se."] },
    { who: "es", Tp: 1400, a: wT("e12", "Slobodan") - 0.06, b: c.aja, lines: ["Slobodan sam", "u petak u pet."] },
    { who: "ta", dn: 1, bot: 420, a: LS("t1") - 0.05, b: c.logoUp - 0.05, lines: ["A ja?"] },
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
    const W2 = B.w + 2 * BPX, L = 540 - W2 / 2, R = 540 + W2 / 2, h = HEAD[B.who](t), p = PANELS[0], k = 1000 / ((h.Z || 1000) - p.C.z), hx = clamp(540 + k * (h.x - p.C.x), 90, 990);
    const bx = clamp(hx, L + 62, R - 62), tx = bx + clamp(hx - bx, -46, 46), ty = B.dn ? B.Bm + 58 : B.Tp - 58;
    const d = B.plain ? bubPath(L, B.Tp, R, B.Bm, bx, B.Bm) : bubPath(L, B.Tp, R, B.Bm, tx, ty), sc = backOut(clamp((t - B.a) / 0.12 + 0.2)), key = d + sc.toFixed(3) + B.lines.join("|");
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    [0, 1].forEach((i) => { const e = byId(`bubT${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(B.Tp + BPY + BF * 0.88 + i * BLH)); });
    G.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`); G.setAttribute("opacity", 1);
  }
