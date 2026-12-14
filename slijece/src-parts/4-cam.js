  const R0 = (k, x, y, z, r = 0) => cam(OX[k] + x, y, z, r);
  const SH = {
    a0: R0("taxi", 0, 330, 1.42), a1: R0("taxi", -8, 300, 1.66), d0: R0("taxi", 96, 250, 2.36), d1: R0("taxi", 100, 248, 2.48), h0: R0("taxi", -30, 244, 2.36), h1: R0("taxi", -34, 240, 2.5),
    m0: R0("mir", 8, 236, 1.9), m1: R0("mir", 10, 226, 2.2), b0: R0("taxi", 20, 258, 1.96), b1: R0("taxi", 20, 254, 2.04), v0: R0("taxi", 104, 246, 2.5), v1: R0("taxi", 104, 244, 2.62), u0: R0("taxi", 0, 330, 1.4), c0: R0("taxi", 14, 254, 2.02), c1: R0("taxi", 14, 250, 2.12),
    s0: R0("shop", -40, 196, 1.7), s1: R0("shop", -38, 190, 1.78), k0: R0("shop", 120, 190, 1.46), k1: R0("shop", 128, 196, 1.52), t0: R0("shop", 136, 262, 1.5), t1: R0("shop", 140, 266, 1.56), n0: R0("shop", -38, 284, 1.9), n1: R0("shop", -40, 284, 2.02),
    r0: R0("air", 6, 300, 1.36), r1: R0("air", 10, 320, 1.44), r2: R0("air", 24, 380, 1.62), r3: R0("air", 26, 386, 1.72), x0: R0("air", 150, 300, 2.5), x1: R0("air", 158, 318, 2.86), l0: R0("air", -204, 316, 2.36), l1: R0("air", -206, 316, 2.5), q0: R0("air", 24, 366, 1.74), q1: R0("air", 24, 366, 1.8),
    e0: R0("taxi", 10, 262, 1.86), e1: R0("taxi", 8, 254, 2.0), e2: R0("taxi", 0, 320, 1.4),
  };
  function shot(t) {
    const seq = [   // [start, length, from (a drift pair), …]: one continuous move, whips between the places
      [0, 0, SH.a0, SH.a1, c.look], [c.look, 0.3, SH.d0, SH.d1, LS("h2")], [LS("h2") - 0.2, 0.3, SH.h0, SH.h1, c.grab], [c.grab - 0.04, 0.24, SH.m0, SH.m1, LS("h3")], [LS("h3") - 0.22, 0.28, SH.b0, SH.b1, c.seen], [c.seen - 0.14, 0.26, SH.v0, SH.v1, c.time], [c.time - 0.1, 0.3, SH.b0, SH.b1, c.turn],
      [c.turn, 0.4, SH.u0, SH.u0, c.where], [c.where - 0.1, 0.36, SH.c0, SH.c1, c.phIn + 0.4], [c.phOut - 0.5, 0.54, SH.s0, SH.s1, WP], [WP + W0, 0, SH.k0, SH.k1, c.meter], [c.meter - 0.14, 0.34, SH.t0, SH.t1, c.after], [c.after + W0, 0, SH.n0, SH.n1, c.air],
      [c.air - 0.04, 0.62, SH.r0, SH.r1, c.her], [c.her - 0.1, 0.6, SH.r2, SH.r3, c.hatOff], [c.hatOff - 0.06, 0.26, SH.x0, SH.x1, LE("m2")], [LE("m2") + 0.06, 0.32, SH.l0, SH.l1, c.name], [c.name - 0.1, 0.26, SH.q0, SH.q1, c.home],
      [c.home, 0.5, SH.e0, SH.e1, c.us], [c.us - 0.04, 0.5, SH.e2, SH.e2, DUR],
    ];
    let C = null;
    for (const [t0, d, A, B, t1, dip] of seq) { if (t < t0) break; const here = mixC(A, B, sm(t0, t1, t)); if (!C || !d) { C = here; continue; } const p = E(t0, t0 + d, t); C = mixC(C, here, p); if (dip) C.z -= 130 * Math.sin(Math.PI * p); }
    const q = SW(t); if (q >= 0) { C = Object.assign({}, C); C.r += 7 * Math.sin(2 * Math.PI * q) * (1 - 0.4 * q); C.y += 10 * Math.sin(Math.PI * 4 * q) * (1 - q); }
    return { s: "w", C: drift(C, t, 0.22) };
  }
