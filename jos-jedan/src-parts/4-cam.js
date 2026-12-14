  const R0 = (k, x, y, z) => cam(OX[k] + x, y, z);
  const SH = {
    h0: R0("home", 34, 344, 2.05), h1: R0("home", 34, 352, 2.24), h2: R0("home", 34, 356, 2.3), h3: R0("home", 34, 360, 2.44), h4: R0("home", 34, 370, 2.6),
    a1: R0("shop", 34, 158, 1.5), a2: R0("shop", 30, 166, 1.6), a3: R0("shop", 26, 172, 1.7), a4: R0("shop", 22, 176, 1.8),
    n0: R0("home", 64, 420, 1.22), n1: R0("home", 66, 424, 1.26), win: cam(OX.home + 320, -190, 1.5, 0, 1500), m0: R0("home", -88, 410, 1.8), m1: R0("home", -84, 412, 1.9), i0: R0("home", 74, 400, 2.54), i1: R0("home", 72, 406, 2.68),
    d0: R0("desk", 0, 250, 1.95), d1: R0("desk", 0, 240, 2.05), c0: R0("shop", 30, 166, 1.6), c1: R0("shop", -10, 160, 1.85), e0: R0("shop", 10, 140, 1.6),
    g0: R0("shop", 430, 60, 2.1), g1: R0("shop", 432, 372, 2.1), g2: R0("shop", 432, 378, 2.2), tw: R0("shop", 196, 236, 1.42), tw2: R0("shop", 198, 238, 1.46), t0: R0("shop", 446, 400, 2.3), t1: R0("shop", 446, 402, 2.4),
    b0: R0("shop", -18, 176, 1.74), b1: R0("shop", -16, 182, 1.82), k0: R0("shop", -14, 268, 1.98), k1: R0("shop", -12, 272, 2.06), l0: R0("shop", -28, 170, 1.9), l1: R0("shop", -26, 176, 1.98), p0: R0("shop", -16, 326, 1.6), p1: R0("shop", -16, 330, 1.64),
    f0: R0("shop", -20, 320, 2.2), f1: R0("shop", -18, 314, 2.3), q0: R0("shop", 122, 330, 1.72), q1: R0("shop", 126, 336, 1.8), w0: R0("shop", 74, 300, 2.04), w1: R0("shop", 74, 304, 2.12), o0: R0("shop", 6, 34, 1.2), o1: R0("shop", 5, 42, 1.28),
  };
  function shot(t) {
    const seq = [   // [start, length, from (a drift pair), …]: one continuous move, no cuts
      [0, 0, SH.h0, SH.h1, c.s1], [c.s1, 0.44, SH.a1, SH.a2, c.b1, 1], [c.b1, 0.4, SH.h2, SH.h3, c.s2, 1], [c.s2, 0.4, SH.a2, SH.a3, c.b2, 1], [c.b2, 0.4, SH.h3, SH.h4, c.s3, 1], [c.s3, 0.4, SH.a3, SH.a4, c.b3, 1], [c.b3, 0.56, SH.n0, SH.n1, c.morn, 1],
      [c.morn, 0.44, SH.win, SH.win, c.morn + 0.7], [c.morn + 0.62, 0.5, SH.m0, SH.m1, c.idea], [c.idea - 0.02, 0.34, SH.i0, SH.i1, c.phIn + 0.5],
      [c.phOut - 0.56, 0.5, SH.d0, SH.d1, c.shelfOut], [c.shelfOut - 0.06, 0.5, SH.c0, SH.c1, c.wipe1, 1], [c.wipe1 + W0, 0, SH.e0, SH.e0, c.door],
      [c.door, 0.36, SH.g0, SH.g0, c.low], [c.low, 0.42, SH.g1, SH.g2, c.know], [c.know - 0.06, 0.4, SH.tw, SH.tw2, c.term], [c.term - 0.14, 0.34, SH.t0, SH.t1, c.wipe2],
      [c.wipe2 + W0, 0, SH.b0, SH.b1, c.half], [c.half - 0.06, 0.4, SH.k0, SH.k1, c.melt], [c.melt, 0.6, SH.l0, SH.l1, LS("h8")], [LS("h8") - 0.2, 0.36, SH.p0, SH.p1, c.wipe3],
      [c.wipe3 + W0, 0, SH.f0, SH.f1, c.ring], [c.ring - 0.2, 0.34, SH.q0, SH.q1, c.full], [c.full - 0.16, 0.36, SH.w0, SH.w1, c.pull + 0.2], [c.pull, 0.9, SH.o0, SH.o1, DUR],
    ];
    let C = null;
    for (const [t0, d, A, B, t1, dip] of seq) { if (t < t0) break; const here = mixC(A, B, sm(t0, t1, t)); if (!C || !d) { C = here; continue; } const p = E(t0, t0 + d, t); C = mixC(C, here, p); if (dip) C.z -= 130 * Math.sin(Math.PI * p); }
    return { s: "w", C: drift(C, t, 0.22) };
  }
