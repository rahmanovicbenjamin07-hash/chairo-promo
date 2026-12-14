  /* ================= the shots: a list of panels { s: set, C: camera, cy: where its middle sits on the screen, y0, y1: the cut } ================= */
  const BAR = 20, WH = 0.16;
  const SH = {
    o0: cam(36, 268, 1.94), o0b: cam(34, 272, 2.04), o1: cam(22, 318, 2.5), o1b: cam(20, 316, 2.6), sp: cam(16, 336, 2.36),
    h0: cam(BX + 14, 384, 2.4), h0b: cam(BX + 14, 378, 2.55), hb: cam(0, 182, 1.24), hbb: cam(0, 186, 1.3),
    car0: cam(46, 322, 1.92), car0b: cam(50, 316, 2.0), tr: cam(-140, 306, 2.3), km: cam(74, 284, 2.16), kmb: cam(78, 278, 2.26),
    s0: cam(10, 262, 2.0), s0b: cam(14, 252, 2.1), s1: cam(34, 262, 2.3), s1b: cam(40, 270, 2.36), s2: cam(78, 336, 2.62), s2b: cam(82, 338, 2.74),
    a0: cam(0, 96, 2.75, 0, 1240), a0b: cam(0, 104, 2.95, 0, 1240), a1: cam(0, 266, 2.06), a1b: cam(0, 270, 2.16), a2: cam(4, 268, 2.56), a2b: cam(6, 268, 2.68), a3: cam(-6, 352, 2.12), a3b: cam(-6, 354, 2.22),
    n0: cam(0, 336, 2.42), n0b: cam(0, 332, 2.5),
  };
  let camNow = cam(0, 300, 2);
  const M = (t, A, B, a, b) => mixC(A, B, sm(a, b, t));
  const W = (t, A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
  function shot(t) {
    const full = (s, C) => [{ s, C, cy: 960, y0: 0, y1: 1920 }];
    if (t < c.phOut + 0.04 && t < c.sal) {
      /* where the line between the two callers is */
      let sp = 0; if (t >= c.split) sp = lerp(0, 950, E(c.split, c.split + 0.24, t, eo));
      if (t >= c.big) sp = lerp(950, 1270, E(c.big, c.big + 0.22, t, (x) => backO(x, 0.6)));
      if (t >= c.back) sp = lerp(1270, 950, E(c.back, c.back + 0.26, t)); if (t >= c.hang) sp = lerp(950, 0, E(c.hang, c.hang + 0.2, t, e3));
      const b3 = lerp(0, 630, E(c.tri, c.tri + 0.24, t, eo) * (1 - E(c.kum, c.kum + 0.22, t))), e3y = lerp(1920, 1290, E(c.tri3, c.tri3 + 0.24, t, eo) * (1 - E(c.kum, c.kum + 0.22, t)));
      const top = t >= c.tri ? b3 : sp, y0 = top > 1 ? top + BAR : 0, y1 = e3y < 1919 ? e3y - BAR : 1920, cy = (y0 + y1) / 2, out = [];
      let C;
      if (t < c.sign) C = M(t, SH.o0, SH.o0b, 0, c.sign); else if (t < c.split) C = W(t, SH.o0b, M(t, SH.o1, SH.o1b, c.sign, c.split), c.sign, 0.26);
      else if (t < c.car) C = drift(W(t, SH.o1b, SH.sp, c.split, 0.26), t, 0.3);
      else if (t < c.tri) C = W(t, SH.sp, M(t, SH.car0, SH.car0b, c.car, c.tri), c.car + 0.04, 0.4);
      else if (t < c.kum) C = drift(W(t, SH.car0b, SH.tr, c.tri, 0.26), t, 0.3);
      else C = W(t, SH.tr, M(t, SH.km, SH.kmb, c.kum, c.phOut), c.kum, 0.26);
      C = jolt(C, t, c.car + 0.42, 1);
      if (t >= c.split && t < c.hang + 0.2) {
        const H = t < c.big ? M(t, SH.h0, SH.h0b, c.split, c.big) : t < c.back ? W(t, SH.h0b, M(t, SH.hb, SH.hbb, c.big, c.back), c.big, 0.22, (x) => backO(x, 0.5)) : W(t, SH.hbb, M(t, SH.h0, SH.h0b, c.back, c.hang), c.back, 0.26);
        out.push({ s: "hall", C: H, cy: sp <= 950 ? sp - 475 : sp / 2, y0: 0, y1: sp });
      }
      if (t >= c.tri && b3 > 1) out.push({ s: "w2", C: drift(cam(0, 300, 1.9), t, 0.4), cy: b3 - 315, y0: 0, y1: b3 });
      if (t >= c.tri3 && e3y < 1919) out.push({ s: "w3", C: drift(cam(0, 300, 1.9), t, 0.4), cy: e3y + 345, y0: e3y, y1: 1920 });
      out.push({ s: "str", C, cy, y0, y1 });
      return out;
    }
    if (t < c.hall) {
      const i = 1 - clamp((t - c.sal) / WH);
      let C = t < c.inv ? (t < c.svadba ? M(t, SH.s0, SH.s0b, c.sal, c.svadba) : W(t, SH.s0b, M(t, SH.s1, SH.s1b, c.svadba, c.inv), c.svadba, 0.4)) : t < c.same ? SH.s1b : W(t, SH.s1b, M(t, SH.s2, SH.s2b, c.same, c.hall), c.same, 0.18, (x) => backO(x, 0.7));
      if (t < c.sal + WH) C = Object.assign({}, C, { x: C.x - 380 * i * i * i });
      return full("sal", drift(C, t, 0.3));
    }
    const i = 1 - clamp((t - c.hall) / WH), nq = E(c.next, c.next + 0.24, t, eo), cut = lerp(1920, 950, nq);
    let C = t < c.table ? M(t, SH.a0, SH.a0b, c.hall, c.table) : t < c.down ? W(t, SH.a0b, M(t, SH.a1, SH.a1b, c.table, c.down), c.table, 0.36) : t < c.next ? W(t, SH.a1b, M(t, SH.a2, SH.a2b, c.down, c.next), c.down, 0.3) : W(t, SH.a2b, M(t, SH.a3, SH.a3b, c.next, c.logoUp + 0.4), c.next, 0.24);
    if (t < c.hall + WH) C = Object.assign({}, C, { x: C.x - 380 * i * i * i });
    const out = [{ s: "hall", C: drift(C, t, 0.3), cy: lerp(960, 475, nq), y0: 0, y1: cut }];
    if (t >= c.next) out.push({ s: "nx", C: drift(M(t, SH.n0, SH.n0b, c.next, c.logoUp), t, 0.3), cy: cut + BAR + 475, y0: cut + BAR, y1: 1920 });
    return out;
  }

  /* ================= the line between the callers + the notifications ================= */
  function barBuild() {
    const d = document.createElement("div"); d.id = "bars"; d.style.cssText = "position:absolute;inset:0;pointer-events:none";
    const ph = (id) => `<g id="${id}"><rect x="-20" y="0" width="1120" height="${BAR}" fill="#FFFFFF"/></g>`;
    d.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg">${ph("barA")}${ph("barB")}<g id="callI">${circ(0, 0, 52, "#FFFFFF")}${circ(0, 0, 42, "#2FBF5B")}<path transform="translate(-23 -23) scale(1.92)" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" fill="#FFFFFF"/></g></svg>`;
    host().parentNode.appendChild(d);
    ["bnP", "bnQ"].forEach((id, i) => { const e = byId(id), [m, s] = Z.push[i];
      e.innerHTML = `<div class="ai"><svg width="92" height="84" viewBox="232 262 560 500" fill="none" stroke="#F2EFE6" stroke-width="48" stroke-linecap="round" stroke-linejoin="round">${byId("logo-src").innerHTML}</svg></div><div class="tx"><div class="h"><span>Chairo</span><span>sada</span></div><div class="m">${m}</div><div class="s">${s}</div></div>`;
      e.style.visibility = "hidden"; });
  }
  function overAt(t, P) {
    const bar = (id, y, on) => { setA(id, "visibility", on ? "visible" : "hidden"); if (on) setA(id, "transform", `translate(0 ${f1(y)})`); };
    const st = P.find((p) => p.s === "str"), nx = P.find((p) => p.s === "nx"); let a = null, b = null;
    if (st) { if (st.y0 > 1) a = st.y0 - BAR; if (st.y1 < 1919) b = st.y1; } if (nx) a = nx.y0 - BAR;
    bar("barA", a || 0, a !== null); bar("barB", b || 0, b !== null);
    const call = (t >= c.split && t < c.hang + 0.2) || t >= c.next; setA("callI", "visibility", call && a !== null ? "visible" : "hidden"); if (call && a !== null) setA("callI", "transform", `translate(540 ${f1(a + BAR / 2)}) scale(${f1(10 * (1 + 0.06 * fl(t, 8))) / 10})`);
    ["bnP", "bnQ"].forEach((id, i) => { const e = byId(id), t0 = c.push + i * 0.5, on = t >= t0 && t < c.next; if (e.__v !== on) { e.style.visibility = on ? "visible" : "hidden"; e.__v = on; } if (!on) return;
      const q = backO(clamp((t - t0) / 0.2), 1.3), shove = i === 0 ? 214 * E(c.push + 0.5, c.push + 0.66, t, eo) : 0; e.style.transform = `translate(540px,${f1(1432 + shove)}px) scale(${(0.4 + 0.6 * q).toFixed(3)})`; });
  }

  /* ================= build + one frame ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    streetSet(); hallSet(); smallSets(); shopSet(); barBuild();
  }
  let lastBlur = "", PANELS = [];
  const POSE = { str: poseStr, hall: poseHall, sal: poseSal, w2: (t) => poseSmall("w2", t), w3: (t) => poseSmall("w3", t), nx: (t) => poseSmall("nx", t) };
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), P = shot(t); PANELS = P; camNow = P[0].C;
    for (const n in SETS) { const v = P.some((p) => p.s === n), q = SETS[n]; if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; q.vis = v; } }
    for (const p of P) {
      const set = SETS[p.s], C0 = p.C, one = P.length === 1, dy = p.cy - 960, rt = one ? `rotate(${C0.r.toFixed(3)}deg)` : `translateY(${dy.toFixed(2)}px)`, cl = one ? "none" : `inset(${(p.y0 - dy).toFixed(2)}px 0px ${(1920 - (p.y1 - dy)).toFixed(2)}px 0px)`;
      if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; } if (set.__cl !== cl) { set.el.style.clipPath = cl; set.__cl = cl; }
      for (const L of set.L) {
        const vis = L.Z - C0.z >= 190 && (!L.on || L.on(t)); if (vis !== L.v) { L.el.style.display = vis ? "block" : "none"; L.v = vis; } if (!vis) continue;
        const k = 1000 / (L.Z - C0.z), tr = `translate(${(540 - k * C0.x).toFixed(2)}px,${(960 - k * C0.y).toFixed(2)}px) scale(${k.toFixed(5)})`;
        if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
      }
      POSE[p.s](t);
    }
    overAt(t, P); bubbleAt(t);
    const w = [c.sal, c.hall].map((q) => t - q).find((d) => d >= -0.04 && d < 0.1), bx = w === undefined ? 0 : 22 * (1 - Math.max(0, w) / 0.1), bl = `${bx.toFixed(1)} 0`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx > 0.4 ? `scale(${(1 + 0.0022 * bx).toFixed(4)})` : "none"; lastBlur = bl; }
  }

  /* ================= the SPEECH BUBBLES: centred; on the upper panel they sit under the face, on the lower one over it ================= */
  const HEAD = {
    dm: (t) => ({ s: "str", x: DMX(t) }), mb: () => ({ s: "hall", x: BX, y: 0 }), a2: () => ({ s: "w2", x: 0 }), a3: () => ({ s: "w3", x: 0 }), km: (t) => ({ s: "str", x: carX(t) + 8 }), ed: () => ({ s: "sal", x: RX }), ct: () => ({ s: "sal", x: 0 }), dn: () => ({ s: "hall", x: NX }), nv: () => ({ s: "nx", x: 0 }),
  };
  const BUBS = [
    { who: "dm", dn: 1, bot: 650, a: LS("g1") - 0.04, b: c.sign, lines: ["Majstore, gdje si?"] },
    { who: "dm", dn: 1, bot: 500, a: c.sign, b: c.split, lines: ["Ženim se danas!"] },
    { who: "mb", Tp: 690, a: LS("b1") - 0.05, b: LS("g2") - 0.07, lines: ["Na svadbi sam."] },
    { who: "dm", dn: 1, bot: 1140, a: LS("g2") - 0.05, b: c.mstop + 0.22, lines: ["Na čijoj?"] },
    { who: "mb", Tp: 1010, a: LS("b2") - 0.05, b: c.back - 0.1, lines: ["Na tvojoj."] },
    { who: "dm", dn: 1, bot: 1140, a: LS("g3") - 0.05, b: LS("b3") - 0.07, lines: ["A ko će mene ošišati?"] },
    { who: "mb", Tp: 690, a: LS("b3") - 0.05, b: LS("b4") - 0.07, lines: ["Mislio sam", "da si se ošišao."] },
    { who: "mb", Tp: 690, a: LS("b4") - 0.05, b: c.hang, lines: ["Moram ići,", "stiglo pečenje!"] },
    { who: "km", dn: 1, bot: 480, a: LS("k1") - 0.05, b: c.tri, lines: ["Kume, vjenčanje", "je u dva!"] },
    { who: "a2", Tp: 470, a: LS("a2") - 0.05, b: LS("a3") - 0.07, lines: ["I ja sam na svadbi."] },
    { who: "a3", dn: 1, bot: 1420, a: LS("a3") - 0.05, b: c.kum, lines: ["Subota je, brate."] },
    { who: "km", dn: 1, bot: 500, a: LS("k2") - 0.05, b: c.phIn + 0.04, lines: ["U Chairu", "ima termin."] },
    { who: "ed", dn: 1, bot: 330, a: LS("d1") - 0.05, b: wT("d1", "žena") - 0.05, lines: ["Samo brzo."] },
    { who: "ed", dn: 1, bot: 360, a: wT("d1", "žena") - 0.05, b: LS("g4") - 0.07, lines: ["Žena me vodi", "na neku svadbu."] },
    { who: "ct", Tp: 1560, a: LS("g4") - 0.05, b: c.inv + 0.1, lines: ["Na čiju?"] },
    { who: "ed", Tp: 590, a: LS("d2") - 0.05, b: c.hall, lines: ["Na tvoju."] },
    { who: "mb", dn: 1, bot: 946, a: LS("h1") - 0.05, b: LS("h2") - 0.07, lines: ["Nisam u salonu,", "na svadbi sam!"] },
    { who: "mb", dn: 1, bot: 946, a: LS("h2") - 0.05, b: LS("d3") - 0.07, lines: ["Što tebe", "niko ne zove?"] },
    { who: "dn", dn: 1, bot: 946, a: LS("d3") - 0.05, b: c.next, lines: ["Sami zakažu."] },
    { who: "nv", dn: 1, bot: 1140, a: LS("x1") - 0.05, b: wT("x1", "Ženim") - 0.05, lines: ["Majstore, gdje si?"] },
    { who: "nv", dn: 1, bot: 1140, a: wT("x1", "Ženim") - 0.05, b: LS("b5") - 0.07, lines: ["Ženim se danas!"] },
    { who: "mb", Tp: 700, a: LS("b5") - 0.05, b: c.logoUp, lines: ["Na svadbi sam."] },
  ];
  const BF = 60, BLH = 70, BPX = 40, BPY = 22, H_OF = (n) => n * BLH + 2 * BPY - 6;
  function bubbleBuild() {
    byId("bub").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    const e = byId("bubT0");
    for (const B of BUBS) { B.w = Math.max(...B.lines.map((ln) => { e.textContent = ln; return e.getComputedTextLength(); })); const H = H_OF(B.lines.length); if (B.dn) { B.Bm = B.bot; B.Tp = B.Bm - H; } else B.Bm = B.Tp + H; }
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
    const d = bubPath(L, B.Tp, R, B.Bm, tx, ty), sc = backOut(clamp((t - B.a) / 0.12 + 0.2)), key = d + sc.toFixed(3) + B.lines.join("|");
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    [0, 1].forEach((i) => { const e = byId(`bubT${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", 540); e.setAttribute("y", f1(B.Tp + BPY + BF * 0.88 + i * BLH)); });
    G.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`); G.setAttribute("opacity", 1);
  }
