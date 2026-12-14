  const SH = {
    k0: cam(4, 300, 2.46), k0b: cam(10, 296, 2.62), kd: cam(60, 290, 2.66), kdb: cam(66, 290, 2.78), kp: cam(MX, 452, 2.3), kpb: cam(MX, 448, 2.4),
    ks: cam(22, 290, 2.36), ksb: cam(30, 288, 2.46), kl: cam(96, 236, 1.84), klb: cam(106, 238, 1.86), km: cam(-60, 296, 2.3), kmb: cam(-66, 296, 2.42), card: cam(PCARD.x, PCARD.y + 6, 4.5, 0, PCARD.Z), cardb: cam(PCARD.x, PCARD.y + 6, 4.9, 0, PCARD.Z), ke: cam(MX, 272, 3.9), keb: cam(MX, 274, 4.5),
    sB: cam(XB + 14, 250, 1.66), sBb: cam(XB + 22, 252, 1.74), sBm: cam(XB - 96, 262, 2.7), sBn: cam(XB - 112, 268, 3.2),
    sC: cam(XC + 130, 250, 1.95, 0, 1200), sCb: cam(XC + 136, 254, 2.05, 0, 1200), sW: cam(XC - 40, 440, 2.15), sWb: cam(XC - 154, 490, 2.7),
    m: cam(-404, 290, 2.2, 0, 1080), mb: cam(-404, 280, 2.7, 0, 1080), two: cam(24, 232, 2.16), twob: cam(26, 234, 2.28), tw: cam(-70, 236, 1.72), twb: cam(-66, 240, 1.8), fr: cam(-130, 296, 2.2), frb: cam(-126, 296, 2.3),
    tag: cam(TAG.x - 4, 424, 3.5, 0, 985), tagb: cam(TAG.x - 4, 432, 4.0, 0, 985), ef: cam(-206, 310, 3.9, 0, 985), efb: cam(-206, 312, 4.3, 0, 985), r3: cam(52, 150, 2.7), r3b: cam(52, 146, 2.9), r4: cam(-64, 242, 1.84), r4b: cam(-66, 250, 2.02),
  };
  let camNow = cam(0, 300, 2);
  const WH = 0.16;
  function shot(t) {
    const W = (A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
    if (t < c.street) {
      let C0;
      if (t < c.den) C0 = mixC(SH.k0, SH.k0b, sm(0, c.den, t));
      else if (t < c.phUp) C0 = W(SH.k0b, mixC(SH.kd, SH.kdb, sm(c.den, c.phUp, t)), c.den, 0.24);
      else if (t < c.phDown) C0 = W(SH.kdb, mixC(SH.kp, SH.kpb, sm(c.phUp, c.phDown, t)), c.phUp, 0.24);
      else if (t < c.leave - 0.1) C0 = W(SH.kpb, mixC(SH.ks, SH.ksb, sm(c.phDown, c.leave, t)), c.phDown, 0.24);
      else if (t < c.slam + 0.06) C0 = W(SH.ksb, mixC(SH.kl, SH.klb, sm(c.leave, c.slam, t)), c.leave - 0.1, 0.34);
      else if (t < c.card) C0 = W(SH.klb, mixC(SH.km, SH.kmb, sm(c.slam, c.card, t)), c.slam + 0.06, 0.24);
      else if (t < c.eyes1) C0 = W(SH.kmb, mixC(SH.card, SH.cardb, sm(c.card, c.eyes1, t)), c.card, 0.26);
      else C0 = W(SH.cardb, mixC(SH.ke, SH.keb, sm(c.eyes1, c.street, t)), c.eyes1, 0.22);
      C0 = jolt(C0, t, c.slam, 1.4);
      const o = clamp((t - (c.street - 0.12)) / 0.12); return { s: "home", C: Object.assign(drift(C0, t, 0.3), { x: C0.x + 300 * o * o * o }) };
    }
    if (t < c.burst) {
      let C0; const i = 1 - clamp((t - c.street) / WH);
      if (t < c.stall) { C0 = cam(walkX(t) - 64, 296, lerp(1.86, 2.0, sm(c.street, c.stall, t))); C0.x -= 420 * i * i * i; }
      else if (t < c.door) { C0 = W(cam(walkX(c.stall) - 64, 296, 2.0), mixC(SH.sB, SH.sBb, sm(c.stall, c.pop, t)), c.stall, 0.36); C0 = mixC(C0, mixC(SH.sBm, SH.sBn, sm(c.pop + 0.3, c.door, t)), E(c.pop - 0.02, c.pop + 0.3, t)); }
      else { C0 = W(SH.sBn, mixC(SH.sC, SH.sCb, sm(c.door, c.shut, t)), c.door, 0.36); C0 = mixC(C0, mixC(SH.sW, SH.sWb, sm(c.boil, c.burst, t)), E(c.shut - 0.02, c.shut + 0.3, t)); if (t > c.boil) C0 = Object.assign({}, C0, { x: C0.x + Math.sin(t * 120) * E(c.boil, c.burst, t) }); }
      return { s: "street", C: drift(C0, t, 0.25) };
    }
    if (t < c.home2) {
      let C0;
      if (t < c.reveal) C0 = jolt(mixC(SH.m, SH.mb, E(c.burst, c.reveal, t, eo)), t, c.burst, 2, 0.4);
      else if (t < c.close) C0 = W(SH.mb, mixC(SH.two, SH.twob, sm(c.reveal, c.close, t)), c.reveal, 0.26);
      else if (t < c.back) C0 = W(SH.twob, mixC(SH.tw, SH.twb, sm(c.close, c.phIn, t)), c.close, 0.4);
      else if (t < c.ann) C0 = mixC(SH.fr, SH.frb, sm(c.back, c.ann, t));
      else if (t < c.forgot) C0 = W(SH.frb, mixC(SH.tag, SH.tagb, sm(c.ann, c.forgot, t)), c.ann, 0.3);
      else if (t < c.wise) C0 = W(SH.tagb, mixC(SH.ef, SH.efb, sm(c.forgot, c.wise, t)), c.forgot, 0.26);
      else if (t < c.mres3) C0 = W(SH.efb, mixC(SH.r3, SH.r3b, sm(c.wise, c.mres3, t)), c.wise, 0.28);
      else C0 = W(SH.r3b, mixC(SH.r4, SH.r4b, sm(c.mres3, c.home2, t)), c.mres3, 0.34);
      const o = clamp((t - (c.home2 - 0.12)) / 0.12);
      return { s: "shop", C: Object.assign(drift(C0, t, 0.3), { x: C0.x + 300 * o * o * o }) };
    }
    {
      let C0; const i = 1 - clamp((t - c.home2) / WH);
      if (t < c.who2) C0 = mixC(SH.kp, SH.kpb, sm(c.home2, c.who2, t));
      else if (t < c.lookUs) C0 = W(SH.kpb, mixC(SH.kd, SH.kdb, sm(c.who2, c.lookUs, t)), c.who2, 0.24);
      else C0 = mixC(SH.kdb, cam(HDX - 6, 280, 3.4), E(c.lookUs, c.lookUs + 0.3, t));
      C0 = Object.assign({}, C0, { x: C0.x - 420 * i * i * i });
      return { s: "home", C: drift(C0, t, 0.3) };
    }
  }

  /* ================= build + one frame ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    homeSet(); streetSet(); shopSet();
  }
  let lastBlur = "", lastCam = null;
  const SHARP = [[c.slam, c.slam + 0.3], [c.burst, c.reveal - 0.02], [c.eyes1 + 0.24, c.street - 0.13]];
  const POSE = { home: poseHome, street: poseStreet, shop: poseShop };
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60), sh = shot(t), C0 = sh.C; camNow = C0;
    for (const n in SETS) { const v = n === sh.s, q = SETS[n]; if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; q.vis = v; } }
    const set = SETS[sh.s], rt = `rotate(${C0.r.toFixed(3)}deg)`; if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; }
    if (sh.s === "street") { const q = byId("mj").parentNode, v = t >= ST && t < DO ? "polygon(-9000px -9000px, 9000px -9000px, 9000px 612px, -9000px 612px)" : "none"; if (q.__cp !== v) { q.style.clipPath = v; q.__cp = v; } }
    for (const L of set.L) {
      const Zl = L.zf ? L.zf(t) : L.Z, vis = Zl - C0.z >= 190 && (!L.on || L.on(t));
      if (vis !== L.v) { L.el.style.display = vis ? "block" : "none"; L.v = vis; }
      if (!vis) continue;
      const k = 1000 / (Zl - C0.z), tr = `translate(${(540 - k * C0.x).toFixed(2)}px,${(960 - k * C0.y).toFixed(2)}px) scale(${k.toFixed(5)})`;
      if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
    }
    POSE[sh.s](t);
    bubbleAt(t, C0);
    const p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.sh : shot(Math.max(0, t - 1 / 30));
    const ok = p.s === sh.s && !SHARP.some(([a, b]) => t >= a && t < b), k = 1000 / Math.max(300, 1000 - C0.z);
    const vx = Math.abs(C0.x - p.C.x) * k, vy = Math.abs(C0.y - p.C.y) * k;
    let bx = ok && vx > 30 ? Math.min(26, (vx - 30) * 0.2) : 0; const by = ok && vy > 30 ? Math.min(20, (vy - 30) * 0.17) : 0;
    if (p.s !== sh.s && [c.street, c.home2].some((q) => Math.abs(t - q) < 0.04)) bx = 24;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx + by > 0.4 ? `scale(${(1 + 0.0022 * (bx + by)).toFixed(4)})` : "none"; lastBlur = bl; }
    lastCam = { t: tIn, sh };
  }

  /* ================= the SPEECH BUBBLES ================= */
  const HEAD = {
    hl: () => ({ Zl: 1000, x: MX, y: GY - 452 }), hr: () => ({ Zl: 1000, x: HDX, y: GY - 420 }),
    md: () => ({ Zl: 1080, x: -404, y: 620 - 440 }), mj: () => ({ Zl: 985, x: -206, y: 640 - 448 }), mi: () => ({ Zl: 1000, x: RX, y: RY - 428 * RS }), sd: () => ({ Zl: 1000, x: 0, y: TOP + SIT + 14 }),
  };
  const g = 0.07;
  const BUBS = [
    { who: "hl", a: 0, b: c.den - 0.02, lines: ["Ko je Mirela?"] },
    { who: "hr", a: LS("d1") - 0.05, b: c.phUp + 0.04, lines: ["Koja Mirela?"], at: LS("d1") + 0.4 },
    { who: "hl", a: LS("m2") - 0.02, b: c.phDown + 0.02, lines: ["Ova što te čeka", "danas u šest."], at: c.phDown - 0.2, bot: 386 },
    { who: "hr", a: LS("d2") - 0.05, b: wT("d2", "na utakmicu") - 0.04, lines: ["Ma idem ja", "kod Damira,"], at: LS("d2") + 0.5 },
    { who: "hr", a: wT("d2", "na utakmicu") - 0.04, b: c.leave + 0.5, lines: ["na utakmicu!"], at: wT("d2", "na utakmicu") },
    { who: "hl", a: LS("m3") - 0.05, b: c.card + 0.06, lines: ["Damir je"], at: LS("m3") + 0.2 },
    { who: "up", a: c.card + 0.06, b: c.eyes1 - 0.02, lines: ["u Beču."] },
    { who: "md", a: LS("m8") - 0.04, b: c.reveal + 0.04, lines: ["Ko je Mirela?!"], at: LE("m8") },
    { who: "mi", a: LS("r1") - 0.05, b: LS("r2") - g, lines: ["Ja, dušo."], at: LS("r1") + 0.4 },
    { who: "mi", a: LS("r2") - 0.05, b: c.close + 0.06, lines: ["Zatvori vrata,", "promaja!"], at: LS("r2") + 0.7 },
    { who: "mj", a: LS("m9") - 0.05, b: LS("d4") - g, lines: ["Frizerka?!"], at: LS("m9") + 0.4 },
    { who: "sd", a: LS("d4") - 0.05, b: c.phIn + 0.02, lines: ["Zakazao sam", "preko Chaira."], at: LS("d4") + 0.3 },
    { who: "mj", a: LS("m10") - 0.05, b: LS("d5") - g, lines: ["A što si slagao?"], at: LS("m10") + 0.4 },
    { who: "sd", a: LS("d5") - 0.05, b: c.forgot - 0.12, lines: ["Godišnjica nam je."], at: LS("d5"), bot: 480 },
    { who: "mj", a: LS("m12") - 0.05, b: c.wise - 0.02, lines: ["Danas?!"], at: LS("m12") + 0.3, bot: 330 },
    { who: "mi", a: LS("r3") - 0.05, b: wT("r3", "došao") - 0.04, lines: ["Zakazao,"], at: LS("r3") + 0.5 },
    { who: "mi", a: wT("r3", "došao") - 0.04, b: c.mres3 - 0.02, lines: ["došao na vrijeme."], at: LE("r3") },
    { who: "mi", a: LS("r4") - 0.05, b: wT("r4", "takvog") - 0.05, lines: ["Takvog ne prati,"], at: LS("r4") + 0.5 },
    { who: "mi", a: wT("r4", "takvog") - 0.05, b: c.home2 - 0.1, lines: ["takvog čuvaj."], at: c.cuvaj },
    { who: "hl", a: LS("d6") - 0.05, b: c.who2 + 0.04, lines: ["Ko je Marko?"], bot: 366 },
    { who: "hr", a: LS("m11") - 0.05, b: c.logoUp - 0.06, lines: ["Koji Marko?"], at: LS("m11") + 0.3 },
  ];
