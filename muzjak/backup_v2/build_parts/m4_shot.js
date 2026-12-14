  const SH = {
    h0: cam(-24, 270, 1.94), h0b: cam(-20, 264, 2.06), hd: cam(4, 304, 3.5), hdb: cam(8, 306, 3.72), w0: cam(-104, 250, 2.3, 0, 1200), w0b: cam(-104, 236, 2.46, 0, 1200), w1: cam(-104, 226, 2.9, 0, 1200), w1b: cam(-104, 222, 3.06, 0, 1200),
    ck: cam(FCL.x, FCL.y, 3.6, 0, 1200), ckb: cam(FCL.x, FCL.y, 3.9, 0, 1200), p0: cam(-10, 268, 1.9), p0b: cam(150, 268, 1.96), n0: cam(-40, 268, 1.9), n0b: cam(40, 266, 2.0), n1: cam(40, 262, 2.2),
    c0: cam(30, 256, 1.9), c0b: cam(32, 252, 1.98), c1: cam(34, 240, 2.1), c1b: cam(36, 238, 2.18), sp: cam(116, 258, 2.6), spb: cam(116, 256, 2.75), fc: cam(96, 270, 3.9, 0, 800), fcb: cam(96, 272, 4.15, 0, 800),
    b0: cam(56, 228, 2.4), b0b: cam(58, 226, 2.54), b1: cam(70, 226, 2.7), b1b: cam(72, 224, 2.86), se: cam(TX, 196, 3.0), seb: cam(TX, 194, 3.2), du: cam(-44, 244, 1.94), dub: cam(-40, 242, 2.02),
    s0: cam(-40, 262, 1.82), s0b: cam(-34, 254, 1.92), s1: cam(-26, 214, 2.02), s1b: cam(-24, 208, 2.14), v0: cam(22, 280, 2.2), v0b: cam(30, 274, 2.4), v1: cam(60, 108, 3.5), v1b: cam(60, 106, 3.8), d0: cam(-6, 318, 2.1), d0b: cam(6, 310, 2.22), d1: cam(26, 296, 2.62), d1b: cam(22, 294, 2.72), d2: cam(-22, 294, 2.72), d2b: cam(-24, 292, 2.8),
  };
  let camNow = cam(0, 300, 2);
  const WH = 0.16;
  function shot(t) {
    const W = (A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f)), M = (A, B, a, b) => mixC(A, B, sm(a, b, t));
    /* a hand-held phone: a little sway, never a shake */
    const hand = (C0, a = 1) => Object.assign({}, C0, { x: C0.x + a * (3.4 * Math.sin(t * 1.7) + 1.6 * Math.sin(t * 3.1 + 1)), y: C0.y + a * (2.8 * Math.sin(t * 1.3 + 2) + 1.3 * Math.sin(t * 2.7)), r: C0.r + a * 0.5 * Math.sin(t * 1.1) });
    if (t < c.rev) {
      let C0;
      if (t < c.dt) C0 = M(SH.h0, SH.h0b, 0, c.dt);
      else if (t < c.app1) C0 = W(SH.h0b, M(SH.hd, SH.hdb, c.dt, c.app1), c.dt, 0.2, (x) => backO(x, 0.7));
      else if (t < c.stare) C0 = W(SH.hdb, M(SH.w0, SH.w0b, c.app1, c.stare), c.app1, 0.3);
      else if (t < c.pass) C0 = W(SH.w0b, M(SH.w1, SH.w1b, c.stare, c.pass), c.stare, 0.16, (x) => backO(x, 0.7));
      else if (t < c.noon) C0 = W(SH.w1b, M(SH.p0, SH.p0b, c.pass + 0.3, c.noon), c.pass, 0.3);
      else if (t < c.tip) C0 = W(SH.p0b, M(SH.ck, SH.ckb, c.noon, c.tip), c.noon, 0.2);
      else if (t < c.shutD) C0 = W(SH.ckb, M(SH.n0, SH.n0b, c.tip, c.teenIn), c.tip, 0.3);
      else if (t < c.three) C0 = W(SH.n0b, SH.n1, c.shutD, 0.5);
      else if (t < c.ring) C0 = M(SH.c0, SH.c0b, c.three, c.ring);
      else if (t < c.spot) C0 = W(SH.c0b, M(SH.c1, SH.c1b, c.ring, c.spot), c.ring, 0.4);
      else if (t < c.run) C0 = W(SH.c1b, M(SH.sp, SH.spb, c.spot, c.run), c.spot, 0.16);
      else C0 = W(SH.spb, M(SH.fc, SH.fcb, c.face, c.rev), c.run, c.face + 0.1 - c.run, (x) => x * x);
      C0 = jolt(jolt(C0, t, c.shutD, 1), t, c.face + 0.04, 1.4);
      return { s: "front", C: hand(C0, t >= c.face ? 0.5 : 1) };
    }
    if (t < c.shop) {
      let C0;
      if (t < c.flip - 0.3) C0 = M(SH.b0, SH.b0b, c.rev, c.flip);
      else if (t < c.self) C0 = W(SH.b0b, M(SH.b1, SH.b1b, c.flip, c.self), c.flip - 0.3, 0.4);
      else if (t < c.duo) C0 = hand(M(SH.se, SH.seb, c.self, c.duo), 0.8);
      else C0 = W(SH.seb, M(SH.du, SH.dub, c.duo, c.shop), c.duo, 0.26);
      const i = 1 - clamp((t - c.rev) / WH); if (t < c.self) C0 = Object.assign({}, C0, { x: C0.x - 380 * i * i * i });
      return { s: "bush", C: drift(C0, t, 0.3) };
    }
    if (t < c.date) {
      let C0; const i = 1 - clamp((t - c.shop) / WH);
      if (t < c.vrsta) C0 = M(SH.s0, SH.s0b, c.shop, c.vrsta);
      else if (t < c.vf2) C0 = W(SH.s0b, M(SH.s1, SH.s1b, c.vrsta, c.vf2), c.vrsta, 0.26);
      else if (t < c.near) C0 = M(SH.v0, SH.v0b, c.vf2, c.near);
      else C0 = W(SH.v0b, M(SH.v1, SH.v1b, c.near, c.date), c.near, 0.18, (x) => backO(x, 0.6));
      if (t < c.shop + WH) C0 = Object.assign({}, C0, { x: C0.x - 380 * i * i * i });
      return { s: "shop", C: t >= c.vf2 ? hand(C0, 0.8) : drift(C0, t, 0.3) };
    }
    const D0 = t < c.caught ? M(SH.d0, SH.d0b, c.date, c.caught) : t < c.deny ? W(SH.d0b, M(SH.d1, SH.d1b, c.caught, c.deny), c.caught, 0.18, (x) => backO(x, 0.7)) : W(SH.d1b, M(SH.d2, SH.d2b, c.deny, c.bush2), c.deny, 0.24);
    if (t >= c.bush2) return { s: "bush2", C: hand(M(SH.se, SH.seb, c.bush2, c.logoUp), 0.8) };
    return { s: "date", C: hand(D0, 0.8) };
  }

  /* ================= the hidden camera: the leaves at the edges + the recording frame (screen px) ================= */
  const LEAVES = [];
  {
    const G1 = ["#2F6746", "#3B7A54", "#4A8F63", "#5BA474"], D1 = ["#27583B", "#326B48", "#3F7E56", "#4E9365"];
    const add = (x, y, a, L, W, k, ox, oy) => LEAVES.push({ x, y, a, L, W, k, ox, oy });
    for (let i = 0; i < 9; i++) { add(-70, 60 + i * 220 + (i * 37) % 60, -34 + (i * 53) % 70, 250 + (i * 31) % 70, 54, i % 4, -1, 0); add(1150, 120 + i * 215 + (i * 41) % 60, 180 + 34 - (i * 47) % 70, 240 + (i * 29) % 70, 54, (i + 2) % 4, 1, 0); }
    for (let i = 0; i < 9; i++) add(-20 + i * 140, 2010, -90 + ((i * 41) % 70 - 35), 330 + (i * 37) % 90, 66, (i + 1) % 4, 0, 1);
    for (let i = 0; i < 6; i++) add(30 + i * 210, -90, 90 + ((i * 53) % 60 - 30), 210 + (i * 23) % 50, 50, (i + 3) % 4, 0, -1);
    LEAVES.html = LEAVES.map((l, i) => `<g id="lv${i}">${leaf(l.L, l.W, G1[l.k], D1[l.k])}</g>`).join("");
  }
  const vfOn = (t) => t < c.rev || inW(t, c.self, c.duo) || inW(t, c.vf2, c.logoUp);
  /* how open the leaves are: 1 = only the edges, < 1 = closing over the picture, > 1 = pushed away */
  const openK = (t) => (t < c.face - 0.16 ? Math.min(lerp(0.3, 1, E(0, 0.42, t, eo)), t < c.three ? lerp(1, 0.12, E(c.three - 0.2, c.three, t, ei)) : lerp(0.12, 1, E(c.three, c.three + 0.34, t, eo))) : t < c.rev ? lerp(1, 2.6, E(c.face - 0.16, c.face + 0.14, t, eo)) : t < c.self ? 9 : t < c.duo ? 1.15 : t < c.vf2 ? 9 : t < c.date ? lerp(0.35, 1, E(c.vf2, c.vf2 + 0.34, t, eo)) : t < c.hide ? lerp(0.2, 1, E(c.date, c.date + 0.36, t, eo)) + 0.42 * E(c.caught, c.caught + 0.2, t) : lerp(1.42, 0.62, E(c.hide, c.hide + 0.3, t, e3)));
  const pad = (v) => String(Math.floor(v)).padStart(2, "0");
  const code = (t) => { const b = t < c.noon ? 3 + t : t < c.three ? 7204 + t : t < c.vf2 ? 18006 + t : t < c.date ? 2 + t - c.vf2 : 1440 + t - c.date; return `${pad(b / 3600)}:${pad((b / 60) % 60)}:${pad(b % 60)}`; };
  function vfBuild() {
    const d = document.createElement("div"); d.id = "vf"; d.style.cssText = "position:absolute;inset:0;pointer-events:none";
    const br = (x, y, sx, sy) => `<path d="M${x + 74 * sx} ${y} H${x} V${y + 74 * sy}" stroke="#FFFFFF" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    d.innerHTML = `<div id="tint" style="position:absolute;inset:0;background:#FF8A3C;opacity:0"></div><svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="lvs">${LEAVES.html}</g><g id="vfU">${br(74, 200, 1, 1)}${br(1006, 200, -1, 1)}${br(74, 1590, 1, -1)}${br(1006, 1590, -1, -1)}${rect(415, 196, 250, 62, "#D8322B", 14)}${circ(449, 227, 10, "#FFFFFF", 'id="recD"')}<text id="vfT" x="556" y="241" font-family="Inter" font-weight="700" font-size="40" fill="#FFFFFF" text-anchor="middle" style="font-feature-settings:'tnum'">00:00:00</text></g></svg>`;
    host().parentNode.appendChild(d);
  }
  function vfAt(t) {
    const o = openK(t); setA("lvs", "visibility", o < 5 ? "visible" : "hidden");
    if (o < 5) LEAVES.forEach((l, i) => { const q = (o - 1) * 420, sw = 2.6 * Math.sin(t * 1.6 + i * 0.9) + (t >= c.face ? 5 * Math.sin(t * 9 + i) * Math.exp(-(t - c.face) * 3) : 0); setA(`lv${i}`, "transform", `translate(${f1(l.x + l.ox * q)} ${f1(l.y + l.oy * q)}) rotate(${f1(l.a + sw)})`); });
    const u = vfOn(t); setA("vfU", "visibility", u ? "visible" : "hidden"); if (u) { const e = byId("vfT"), v = code(t); if (e.textContent !== v) e.textContent = v; setA("recD", "opacity", t % 1 < 0.6 ? 1 : 0.15); }
    const tn = t >= c.three && t < c.shop ? 0.1 : 0, T2 = byId("tint"); if (T2.style.opacity !== String(tn)) T2.style.opacity = tn;
  }

  /* ================= build + one frame ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    frontSet(); backSet(); shopSet(); dateSet(); bush2Set(); vfBuild();
  }
  let lastBlur = "", lastCam = null;
  const SHARP = [[c.shutD, c.shutD + 0.3], [c.face - 0.05, c.face + 0.36], [c.self - 0.02, c.self + 0.1]];
  const POSE = { front: poseFront, bush: poseBush, shop: poseShop, date: poseDate, bush2: poseBush2 };
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), sh = shot(t), C0 = sh.C; camNow = C0;
    for (const n in SETS) { const v = n === sh.s, q = SETS[n]; if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; q.vis = v; } }
    const set = SETS[sh.s], rt = `rotate(${C0.r.toFixed(3)}deg)`; if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; }
    for (const L of set.L) {
      const Zl = L.zf ? L.zf(t) : L.Z, vis = Zl - C0.z >= 190 && (!L.on || L.on(t));
      if (vis !== L.v) { L.el.style.display = vis ? "block" : "none"; L.v = vis; }
      if (!vis) continue;
      const k = 1000 / (Zl - C0.z), tr = `translate(${(540 - k * C0.x).toFixed(2)}px,${(960 - k * C0.y).toFixed(2)}px) scale(${k.toFixed(5)})`;
      if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
    }
    POSE[sh.s](t); vfAt(t); bubbleAt(t, C0);
    const p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.sh : shot(Math.max(0, t - 1 / 30));
    const ok = p.s === sh.s && !SHARP.some(([a, b]) => t >= a && t < b), k = 1000 / Math.max(300, 1000 - C0.z);
    const vx = Math.abs(C0.x - p.C.x) * k, vy = Math.abs(C0.y - p.C.y) * k;
    let bx = ok && vx > 30 ? Math.min(26, (vx - 30) * 0.2) : 0; const by = ok && vy > 30 ? Math.min(20, (vy - 30) * 0.17) : 0;
    if (p.s !== sh.s && [c.rev, c.shop].some((q) => Math.abs(t - q) < 0.04)) bx = 24;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx + by > 0.4 ? `scale(${(1 + 0.0022 * (bx + by)).toFixed(4)})` : "none"; lastBlur = bl; }
    lastCam = { t: tIn, sh };
  }

  /* ================= the SPEECH BUBBLES: the whisper (who: "cam") has a dashed line and points at us ================= */
  const HEAD = {
    sm: () => ({ Zl: 800, x: 96, y: GY - 452 }), tr: () => ({ Zl: 1000, x: TX, y: TY - 500 }), sb: () => ({ Zl: 900, x: SX, y: SY - 410 }), ed: () => ({ Zl: 1000, x: RX, y: RY - 400 * RS }),
    dl: () => ({ Zl: 1000, x: DX, y: DGY - 440 }), ds: () => ({ Zl: 1000, x: -DX, y: DGY - 440 }),
  };
  const g = 0.07, cut = (id, w) => wT(id, w) - 0.05;
  const BUBS = [
    { who: "cam", a: 0.06, b: cut("n1", "Mužjak"), lines: ["Tiho."] },
    { who: "cam", a: cut("n1", "Mužjak"), b: LS("n2") - g, lines: ["Mužjak traži", "frizera."] },
    { who: "cam", a: LS("n2") - 0.05, b: c.app1, lines: ["Večeras ima", "prvi dejt."] },
    { who: "cam", a: LS("n4") - 0.05, b: c.pass, lines: ["Broji suparnike."] },
    { who: "cam", a: LS("n5") - 0.05, b: c.noon, lines: ["I pravi se da je", "samo prolazio."] },
    { who: "cam", a: LS("n6") - 0.05, b: cut("n6", "Drugi"), lines: ["Podne."] },
    { who: "cam", a: cut("n6", "Drugi"), b: c.teen, lines: ["Drugi pokušaj."] },
    { who: "cam", a: LS("n7") - 0.05, b: c.three - 0.02, lines: ["Mlađi mužjak", "je brži."] },
    { who: "cam", a: LS("n8") - 0.05, b: LS("n9") - g, lines: ["Mužjak zove."] },
    { who: "cam", a: LS("n9") - 0.05, b: c.spot + 0.1, lines: ["Majstor se", "ne javlja."] },
    { who: "up", a: LS("s1") - 0.05, b: c.rev, lines: ["Brate, šta radiš", "u žbunju?"], Tp: 1300, tx: 560 },
    { who: "tr", a: LS("t1") - 0.05, b: LS("s2") - g, lines: ["Snimam", "dokumentarac."], at: LS("t1") + 0.5 },
    { who: "cam", say: 1, a: LS("s2") - 0.05, b: c.self - 0.02, lines: ["A jesi li", "vidio sebe?"] },
    { who: "cam", a: LS("t2") - 0.05, b: cut("t2", "Još"), lines: ["Tiho."] },
    { who: "cam", a: cut("t2", "Još"), b: c.duo, lines: ["Još jedan."] },
    { who: "sb", a: LS("s3") - 0.05, b: c.phIn + 0.02, lines: ["U Chairu ima", "mjesta za obojicu."], at: LS("s3") + 0.2, bot: 440 },
    { who: "cam", a: LS("t3") - 0.05, b: Math.min(c.tapZ - 0.12, LE("t3") + 0.1), lines: ["Mužjak zakazuje."], bot: 720 },
    { who: "ed", a: LS("b1") - 0.05, b: c.vrsta, lines: ["Obojica", "na vrijeme."], at: LS("b1") + 0.4 },
    { who: "ed", a: c.vrsta, b: c.vf2, lines: ["Rijetka vrsta."], at: c.vrsta + 0.5 },
    { who: "cam", a: LS("s4") - 0.05, b: cut("s4", "Frizer"), lines: ["Tiho."] },
    { who: "cam", a: cut("s4", "Frizer"), b: c.look + 0.14, lines: ["Frizer prilazi."] },
    { who: "ed", a: LS("b2") - 0.05, b: c.date, lines: ["Čujem te."], at: LE("b2") },
    { who: "cam", a: LS("t4") - 0.05, b: cut("t4", "Zasad"), lines: ["Prvi dejt."] },
    { who: "cam", a: cut("t4", "Zasad"), b: c.caught, lines: ["Zasad ide dobro."] },
    { who: "dl", a: LS("l1") - 0.05, b: LS("s5") - g, lines: ["Ko je ono", "u žbunju?"], at: LE("l1") - 0.2 },
    { who: "ds", a: LS("s5") - 0.05, b: c.bush2, lines: ["Ne znam ga."], at: LE("s5") },
    { who: "cam", a: LS("t5") - 0.05, b: cut("t5", "Mužjak"), lines: ["Tiho."] },
    { who: "cam", a: cut("t5", "Mužjak"), b: c.logoUp, lines: ["Mužjak laže."] },
  ];
