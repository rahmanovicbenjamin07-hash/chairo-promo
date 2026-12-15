  const SH = {
    l1: cam(2, 396, 2.42), l2: cam(2, 392, 2.56), l3: cam(2, 372, 2.7), l4: cam(2, 366, 2.78), out: cam(4, 226, 1.56), out2: cam(8, 222, 1.62), tag: cam(0, 484, 4.5),
    s1: cam(8, 318, 2.0), s2: cam(8, 316, 2.08), em: cam(-66, 262, 1.56), em2: cam(-60, 260, 1.62), dr: cam(14, 236, 1.78), dr2: cam(16, 244, 1.86), ph: cam(44, 130, 2.3), ph2: cam(44, 126, 2.4),
    t15: cam(0, 476, 3.5), t15b: cam(0, 474, 3.6), cal: cam(92, 280, 1.78), cal2: cam(92, 284, 1.84), sum: cam(86, 300, 1.96), sum2: cam(86, 302, 2.02),
    hc: cam(0, 372, 2.0), hc2: cam(0, 366, 2.1), hp: cam(0, 384, 1.9), hp2: cam(0, 380, 2.0), sk: cam(0, 380, 2.1), sk2: cam(0, 376, 2.22),
    kn: cam(30, 190, 1.8), kn2: cam(30, 186, 1.86), ag: cam(10, 256, 1.66), ag2: cam(10, 262, 1.76), run: cam(-104, 262, 1.6), run2: cam(-100, 258, 1.66),
    ch: cam(2, 330, 2.0), ch2: cam(2, 340, 2.12), zr: cam(2, 372, 2.46), zr2: cam(2, 374, 2.56),
  };
  let camNow = cam(0, 300, 2);
  function shot(t) {
    /* [from, the set, where it rests, where it creeps to, how long the move takes (0 = a cut; -1 = a whip from the side)] */
    const K = [[0, "london", SH.l1, SH.l2, 0], [c.look, "london", SH.l3, SH.l4, 0.22], [c.out, "london", SH.out, SH.out2, 0.42], [c.into, "london", SH.tag, SH.tag, c.shop - c.into],
      [c.shop, "shop", SH.s1, SH.s2, 0.4, SH.tag], [c.empty, "shop", SH.em, SH.em2, 0.44], [c.drop, "shop", SH.dr, SH.dr2, 0.4], [c.call, "shop", SH.ph, SH.ph2, 0.3],
      [c.home, "home", SH.hc, SH.hc2, -1], [c.back, "shop", SH.t15, SH.t15b, -1], [c.cal, "shop", SH.cal, SH.cal2, 0.34], [c.sum, "shop", SH.sum, SH.sum2, 0.16],
      [c.h2, "home", SH.hp, SH.hp2, -1], [c.sick, "home", SH.sk, SH.sk2, 0], [c.phK, "shop", SH.kn, SH.kn2, 0], [c.again, "shop", SH.ag, SH.ag2, 0], [c.phM, "home", SH.hp, SH.hp2, 0], [c.phR, "shop", SH.kn, SH.kn2, 0],
      [c.run2, "shop", SH.run, SH.run2, 0], [c.cut, "shop", SH.ch, SH.ch2, 0.0], [c.zero, "shop", SH.zr, SH.zr2, 0.2], [c.filmEnd]];
    let i = K.length - 2; while (i > 0 && t < K[i][0]) i--;
    const [t0, s, A, B, d, from] = K[i]; let C0 = mixC(A, B, sm(t0, K[i + 1][0], t));
    if (d > 0) C0 = mixC(from || K[i - 1][3], C0, E(t0, t0 + d, t, t0 === c.into ? (x) => x * x * x : t0 === c.shop ? eo : e3));
    if (d < 0) { const q = 1 - clamp((t - t0) / 0.18); C0 = Object.assign({}, C0, { x: C0.x + 400 * q * q * q }); }
    C0 = jolt(C0, t, c.rec + 0.14, 0.6); C0 = jolt(C0, t, c.sum, 1.1); C0 = jolt(C0, t, c.zero, 0.7); C0 = jolt(C0, t, c.joj, 0.6);
    return { s, C: drift(C0, t, inW(t, c.into, c.shop + 0.3) ? 0 : 0.3) };
  }
