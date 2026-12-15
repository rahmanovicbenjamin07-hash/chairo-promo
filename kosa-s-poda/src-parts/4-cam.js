  const SH = {
    h1: cam(62, 196, 2.3), h2: cam(62, 200, 2.42), h3: cam(62, 214, 2.62), h4: cam(62, 214, 2.7), h5: cam(62, 178, 2.2), h6: cam(62, 176, 2.28),
    tw: cam(56, 300, 1.62), tw2: cam(52, 296, 1.68), q1: cam(4, 300, 2.2), q2: cam(2, 298, 2.3), pr: cam(6, 300, 1.86), pr2: cam(4, 304, 1.92),
    rg: cam(176, 96, 2.3), rg2: cam(186, 96, 2.4), ph: cam(50, 130, 2.3), ph2: cam(50, 126, 2.4), no: cam(58, 116, 2.5), no2: cam(58, 112, 2.58), ey: cam(56, 70, 3.1), ey2: cam(56, 66, 3.25),
    sw: cam(40, 400, 1.42), sw2: cam(44, 380, 1.5), sd: cam(62, 214, 2.35), sd2: cam(62, 214, 2.42), wh: cam(0, 330, 2.5), wh2: cam(0, 326, 2.8), dv: cam(0, 318, 5.1), h0: cam(44, 340, 1.66),
    m0: cam(0, 318, 5.1), m3: cam(0, 320, 1.12), m4: cam(0, 306, 1.24),
    r1: cam(62, 60, 1.46), r2: cam(62, 56, 1.5), f1: cam(-40, -20, 1.72), f2: cam(62, -20, 1.72), f3: cam(164, -20, 1.72), my: cam(62, 120, 2.0), my2: cam(62, 124, 2.1), np: cam(62, 130, 2.25), np2: cam(62, 130, 2.36), en: cam(40, 130, 1.86), en2: cam(44, 130, 1.94), kp: cam(50, 140, 2.1), kp2: cam(46, 142, 2.18),
    hm: cam(6, 300, 1.66), hm2: cam(10, 296, 1.74), hl: cam(54, 250, 1.9), hl2: cam(56, 246, 1.98),
    lw: cam(62, 170, 1.9), lw2: cam(62, 180, 1.96), lt: cam(62, 260, 2.1), lt2: cam(62, 270, 2.2), mn: cam(62, 190, 2.1), mn2: cam(62, 186, 2.18), bl: cam(52, 230, 1.6), bl2: cam(52, 226, 1.64),
    nt: cam(30, 250, 1.5), nt2: cam(24, 240, 1.54), lk: cam(-108, 30, 1.74), lk2: cam(-118, 16, 1.84), dy: cam(44, 180, 1.8), dy2: cam(44, 176, 1.86),
  };
  let camNow = cam(0, 300, 2);
  function shot(t) {
    /* [from, the set, where it rests, where it creeps to, how long the move takes (0 = a cut; -1 = a whip from the side), from where] */
    const K = [[0, "shop", SH.h0, SH.h0, 0], [c.grab + 0.42, "shop", SH.h1, SH.h2, 0.75], [c.price, "shop", SH.h3, SH.h4, 0.2], [c.court, "shop", SH.h5, SH.h6, 0.2],
      [c.town, "shop", SH.tw, SH.tw2, -1], [c.quiet, "shop", SH.q1, SH.q2, 0.4], [c.press, "shop", SH.pr, SH.pr2, 0.24],
      [c.ring, "shop", SH.rg, SH.rg2, 0], [c.pick, "shop", SH.ph, SH.ph2, 0.24], [c.no, "shop", SH.no, SH.no2, 0.12], [c.ring2, "shop", SH.rg, SH.rg2, 0.2], [c.offer, "shop", SH.ph, SH.ph2, 0.12], [c.eyes, "shop", SH.ey, SH.ey2, 0.22],
      [c.sweep, "shop", SH.sw, SH.sw2, 0.3], [c.sold, "shop", SH.sd, SH.sd2, 0.22], [c.who, "shop", SH.wh, SH.wh2, 0], [c.dive, "shop", SH.dv, SH.dv, c.moon - c.dive],
      [c.moon, "moon", SH.m3, SH.m4, 0.6, SH.m0],
      [c.room, "room", SH.r1, SH.r2, -1], [c.f1, "room", SH.f1, SH.f1, 0.26], [c.f2, "room", SH.f2, SH.f2, 0.26], [c.f3, "room", SH.f3, SH.f3, 0.26], [c.mine, "room", SH.my, SH.my2, 0.3],
      [c.home, "home", SH.hm, SH.hm2, -1], [c.learn, "home", SH.hl, SH.hl2, 0.24], [c.back, "shop", SH.ph, SH.ph2, 0], [c.nope, "room", SH.np, SH.np2, 0],
      [c.law, "shop", SH.lw, SH.lw2, 0], [c.letter, "shop", SH.lt, SH.lt2, 0.26], [c.money, "shop", SH.mn, SH.mn2, 0.26], [c.bills, "shop", SH.bl, SH.bl2, 0.28],
      [c.end1, "room", SH.en, SH.en2, -1], [c.keep, "room", SH.kp, SH.kp2, 0.2], [c.night, "shop", SH.nt, SH.nt2, 0], [c.look, "shop", SH.lk, SH.lk2, 0.7], [c.phIn + 0.2, "shop", SH.dy, SH.dy2, 0], [c.filmEnd]];
    let i = K.length - 2; while (i > 0 && t < K[i][0]) i--;
    const [t0, s, A, B, d, from] = K[i]; let C0 = mixC(A, B, sm(t0, K[i + 1][0], t));
    if (d > 0) C0 = mixC(from || K[i - 1][3], C0, E(t0, t0 + d, t, t0 === c.dive ? ei : t0 === c.moon ? eo : e3));
    if (d < 0) { const q = 1 - clamp((t - t0) / 0.18); C0 = Object.assign({}, C0, { x: C0.x + 400 * q * q * q }); }
    C0 = jolt(C0, t, c.court + 0.14, 1.1); C0 = jolt(C0, t, c.eyes, 0.6); C0 = jolt(C0, t, c.mine + 0.1, 0.5); C0 = jolt(C0, t, c.nope + 0.14, 0.8); C0 = jolt(C0, t, c.letter, 0.7);
    return { s, C: drift(C0, t, inW(t, c.dive, c.moon + 0.4) ? 0 : 0.3) };
  }

  /* ================= the SPEECH BUBBLES (the phone, the barber, the collector; the narrator has none; Armstrong never speaks) ================= */
