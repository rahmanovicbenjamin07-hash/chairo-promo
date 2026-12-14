  /* ================= the shots: a list of panels { s: set, C: camera, cy: where its middle sits on the screen, y0, y1: the cut } ================= */
  const BAR = 20, WH = 0.16;
  const EY = 290;
  const K3 = F3;
  const SH = {
    s0: cam(-112, -268, 2.0), s0b: cam(-122, -274, 2.16), ba: cam(196, -286, 2.7), bab: cam(192, -288, 2.86), nm: cam(-188, -296, 2.9), nmb: cam(-188, -298, 3.0), ja: cam(34, -266, 3.1), jab: cam(34, -268, 3.3),
    mo: cam(-80, -262, 2.16), mob: cam(-80, -266, 2.3), go: cam(-176, -290, 2.5), gob: cam(-168, -290, 2.7), gz: cam(150, -318, 3.1, 2), gzb: cam(158, -322, 3.4, 2), r3: cam(40, -278, 4.5, -2), r3b: cam(40, -280, 5.0, -2), uz: cam(-188, -300, 3.0), uzb: cam(-188, -302, 3.15),
    sj: cam(-74, -262, 2.1), sjb: cam(-70, -264, 2.2), cu: cam(60, -288, 2.5, -1), cub: cam(60, -294, 2.9, 1), th: cam(-120, -262, 2.1), thb: cam(-112, -264, 2.2),
    t3: cam(-104, K3 - 262, 1.86), t3b: cam(-100, K3 - 268, 2.02), sh: cam(30, -262, 1.94), shb: cam(-40, -276, 2.4),
    wd: cam(96, -1440, 0.56), wdb: cam(100, -1530, 0.62), pl: cam(6, K3 - 276, 2.36), plb: cam(6, K3 - 278, 2.5), nr: cam(222, K3 - 268, 1.42), nrb: cam(230, K3 - 270, 1.5), dl: cam(DRS + 26, K3 - 300, 3.0), dlb: cam(DRS + 22, K3 - 304, 3.25), ou: cam(196, K3 - 266, 1.78), oub: cam(192, K3 - 268, 1.86), rd: cam(ADX, K3 - 306, 3.4), rdm: cam(ADX, K3 - 310, 4.0), rdb: cam(ADX, K3 - 316, 5.6),
    dk: cam(DRS, K3 - 304, 3.5, 2), dkb: cam(DRS, K3 - 308, 3.9, 2), gd: cam(ADX + 6, K3 - 290, 2.7), gdb: cam(ADX + 6, K3 - 292, 2.85), za: cam(190, K3 - 268, 1.9), zab: cam(190, K3 - 272, 2.04), os: cam(ADX + 8, K3 - 300, 2.8), osb: cam(ADX + 8, K3 - 304, 3.0),
    tk: cam(DRS, K3 - 308, 3.6), tkb: cam(DRS, K3 - 314, 4.4), lv: cam(192, K3 - 266, 1.84), lvb: cam(170, K3 - 266, 1.9), ps: cam(-104, K3 - 266, 1.9), psb: cam(-104, K3 - 270, 2.02), po: cam(SKX + 30, K3 - 272, 2.9), pob: cam(SKX + 30, K3 - 276, 3.15), fi: cam(ADX - 6, K3 - 300, 3.1), fib: cam(ADX - 6, K3 - 306, 3.6),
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
    const H = (C) => full("house", C), D = (C, a = 0.25) => H(drift(C, t, a));
    if (t < c.bar1) return D(M(t, SH.s0, SH.s0b, 0.2, c.bar1));
    if (t < c.nem) return D(M(t, SH.ba, SH.bab, c.bar1, c.nem));
    if (t < c.jaI) return D(M(t, SH.nm, SH.nmb, c.nem, c.jaI));
    if (t < c.mol) return H(snap(M(t, SH.ja, SH.jab, c.jaI, c.mol), t, c.jaI));
    if (t < c.gore) return D(M(t, SH.mo, SH.mob, c.mol, c.gore));
    if (t < c.groz) return D(W(t, SH.mob, M(t, SH.go, SH.gob, c.gore, c.groz), c.gore, 0.26));
    if (t < c.r3in) return H(snap(M(t, SH.gz, SH.gzb, c.groz, c.r3in), t, c.groz));
    if (t < c.uz) return H(snap(M(t, SH.r3, SH.r3b, c.r3in, c.uz), t, c.r3in));
    if (t < c.sj) return D(M(t, SH.uz, SH.uzb, c.uz, c.sj));
    if (t < c.cut) return D(M(t, SH.sj, SH.sjb, c.sj, c.cut));
    if (t < c.cutEnd) return H(jolt(snap(M(t, SH.cu, SH.cub, c.cut, c.cutEnd), t, c.cut), t, c.neat, 1));
    /* the lift: the camera rides along, past every floor */
    if (t < c.sek1 + 0.1) { const x = M(t, SH.th, SH.thb, c.cutEnd, c.run), q = E(c.run, c.upA + 0.1, t), r = cam(300, cabY(t) - 262, 1.5), C = mixC(x, r, q); const q2 = E(c.atA - 0.1, c.sek1 + 0.1, t); return H(q2 > 0 ? mixC(C, SH.t3, q2) : C); }
    if (t < c.dive) return D(M(t, SH.t3, SH.t3b, c.sek1 + 0.1, c.dive), 0.2);
    if (t < c.shop2) { const q = E(c.dive, c.shop2, t), m = Math.sin(Math.PI * q), C = mixC(SH.t3b, SH.sh, q); return H(Object.assign({}, C, { x: C.x + 150 * m, z: C.z - 220 * m })); }
    if (t < c.phOut) return D(W(t, SH.sh, M(t, SH.shb, SH.shb, c.shop2, c.phOut), LS("r5") - 0.3, 0.4), 0.3);
    /* the whole house: the director rises, upstairs somebody shakes hands with a plant */
    if (t < c.near) return H(M(t, SH.wd, SH.wdb, c.phOut, c.near));
    if (t < LE("a8") + 0.02) return D(M(t, SH.pl, SH.plb, c.near, LE("a8")));
    if (t < c.out2) return H(M(t, SH.nr, SH.nrb, LE("a8"), c.out2));
    if (t < c.see) return D(W(t, SH.nrb, M(t, SH.ou, SH.oub, c.out2, c.see), c.out2, 0.3), 0.2);
    if (t < LS("r6") - 0.1) return H(W(t, SH.oub, M(t, SH.rd, SH.rdm, c.see, LS("r6")), c.see, 0.2));
    if (t < c.froze) return D(M(t, SH.dl, SH.dlb, LS("r6") - 0.1, c.froze), 0.2);
    if (t < c.dak) return H(M(t, SH.rdm, SH.rdb, c.froze, c.dak));
    if (t < c.gd) return H(snap(M(t, SH.dk, SH.dkb, c.dak, c.gd), t, c.dak));
    if (t < c.zas) return D(M(t, SH.gd, SH.gdb, c.gd, c.zas));
    if (t < c.osi) return D(M(t, SH.za, SH.zab, c.zas, c.osi));
    if (t < c.think) return D(M(t, SH.os, SH.osb, c.osi, c.think));
    if (t < c.prim) return H(M(t, SH.tk, SH.tkb, c.think, c.prim));
    if (t < c.psst + 0.1) return D(W(t, SH.tkb, M(t, SH.lv, SH.lvb, c.prim, c.psst + 0.1), c.prim, 0.16, eo));
    if (t < c.pon) return D(W(t, SH.lvb, M(t, SH.ps, SH.psb, c.psst, c.pon), c.psst + 0.1, 0.26));
    if (t < LE("s2") + 0.02) return D(W(t, SH.psb, M(t, SH.po, SH.pob, c.pon, LE("s2")), c.pon, 0.2));
    return H(snap(M(t, SH.fi, SH.fib, LE("s2") + 0.02, c.logoUp), t, LE("s2") + 0.02));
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
    houseSet(); barBuild();
  }
  let lastBlur = "", PANELS = [];
  const POSE = { house: poseHouse };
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
    const C2 = shot(Math.max(0, t - 1 / 60))[0].C, vy = Math.abs(camNow.y - C2.y) * 1000 / (1000 - camNow.z), bx = vy > 60 && ((t > c.run && t < c.sek1 + 0.1) || (t > c.dive && t < c.shop2)) ? Math.min(16, vy * 0.045) : 0, bl = `0 ${bx.toFixed(1)}`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx > 0.4 ? `scale(${(1 + 0.0022 * bx).toFixed(4)})` : "none"; lastBlur = bl; }
  }

  /* ================= the SPEECH BUBBLES: centred; on the upper panel they sit under the face, on the lower one over it ================= */
  const HEAD = { ad: (t) => ({ x: adPos(t)[0] }), sit: () => ({ x: CX }), sel: () => ({ x: SX }), sek: () => ({ x: SKX }), dr: (t) => ({ x: drPos(t)[0] }) };
  const BUBS = [
    { who: "ad", dn: 1, bot: 540, a: -1, b: c.bar1, lines: ["U deset imam", "razgovor za posao!"] },
    { who: "sel", dn: 1, bot: 500, a: LS("b1") - 0.05, b: c.nem, lines: ["A termin?"] },
    { who: "ad", dn: 1, bot: 480, a: LS("a2") - 0.05, b: c.jaI, lines: ["Nemam."] },
    { who: "sit", dn: 1, bot: 560, a: LS("r1") - 0.05, b: c.mol, lines: ["Ja imam."] },
    { who: "sit", dn: 1, bot: 540, a: LS("r2") - 0.05, b: c.gore, lines: ["Gdje je razgovor?"] },
    { who: "ad", dn: 1, bot: 440, a: LS("a4") - 0.05, b: wT("a4", "Kažu") - 0.06, lines: ["Gore."] },
    { who: "ad", dn: 1, bot: 440, a: wT("a4", "Kažu") - 0.06, b: c.groz + 0.02, lines: ["Kažu da je", "direktor strašan."] },
    { who: "sit", dn: 1, bot: 440, plain: 1, a: LS("r3") - 0.05, b: c.uz, lines: ["Strašan?"] },
    { who: "ad", dn: 1, bot: 450, a: LS("a5") - 0.05, b: c.sj, lines: ["Užas."] },
    { who: "sit", dn: 1, bot: 520, a: LS("r4") - 0.05, b: c.cut, lines: ["Sjedi."] },
    { who: "ad", dn: 1, bot: 540, a: LS("a6") - 0.05, b: c.run + 0.14, lines: ["Vi ste dobar čovjek!"] },
    { who: "sek", dn: 1, bot: 560, a: LS("s1") - 0.02, b: LS("a7") - 0.07, lines: ["Direktor kasni."] },
    { who: "ad", dn: 1, bot: 540, a: LS("a7") - 0.05, b: c.dive + 0.04, lines: ["Eto. Strašan."] },
    { who: "sel", dn: 1, bot: 560, a: LS("b2") - 0.05, b: LS("r5") - 0.07, lines: ["A vi, direktore?"] },
    { who: "dr", dn: 1, bot: 500, a: LS("r5") - 0.05, b: c.phIn + 0.04, lines: ["Ništa. Ima drugi."] },
    { who: "ad", dn: 1, bot: 500, a: LS("a8") - 0.05, b: LE("a8") + 0.02, lines: ["Drago mi je, direktore!"] },
    { who: "dr", dn: 1, bot: 555, a: LS("r6") - 0.05, b: c.red, lines: ["Izvinite što kasnim."] },
    { who: "dr", dn: 1, bot: 555, a: c.red + 0.04, b: c.froze, lines: ["Pustio sam jednog", "preko reda."] },
    { who: "dr", dn: 1, bot: 510, a: LS("r7") - 0.05, b: c.gd, lines: ["Znači, ja sam", "strašan?"] },
    { who: "ad", dn: 1, bot: 490, a: LS("a9") - 0.05, b: c.zas, lines: ["Strašno... dobar!"] },
    { who: "dr", dn: 1, bot: 440, a: LS("r8") - 0.05, b: c.osi, lines: ["Zašto da te primim?"] },
    { who: "ad", dn: 1, bot: 470, a: LS("a10") - 0.05, b: c.think, lines: ["Dobro sam ošišan."] },
    { who: "dr", dn: 1, bot: 440, a: LS("r9") - 0.05, b: c.leave + 0.2, lines: ["Primljen."] },
    { who: "ad", dn: 1, bot: 540, a: LS("a11") - 0.05, b: c.pon, lines: ["Nije strašan!"] },
    { who: "sek", dn: 1, bot: 470, a: LS("s2") - 0.05, b: LE("s2") + 0.02, lines: ["Čekaj ponedjeljak."] },
  ];
  const BF = 66, BLH = 76, BPX = 40, BPY = 22, H_OF = (n) => n * BLH + 2 * BPY - 6;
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
