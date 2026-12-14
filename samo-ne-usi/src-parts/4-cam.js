  const R0 = (x, y, z, r = 0) => cam(x, y, z, r), CAL = cam(CX, CY + 6, 3.7, 0, 1500), CAL2 = cam(CX, CY + 4, 4.1, 0, 1500);
  const SH = {
    a0: R0(0, 346, 2.02), a1: R0(0, 352, 1.98), b0: R0(6, 232, 1.56), b1: R0(4, 240, 1.66), c0: R0(4, 246, 1.62), c1: R0(2, 262, 1.76),
    d0: R0(14, 214, 1.54), d1: R0(10, 222, 1.64), e0: R0(34, 226, 1.52), e1: R0(38, 230, 1.6), f0: R0(34, 214, 1.3), f1: R0(34, 216, 1.36), f2: R0(-108, 306, 1.64), f3: R0(-106, 306, 1.7), f4: R0(84, 222, 1.2), f5: R0(90, 226, 1.25), g0: R0(300, 380, 2.2), g1: R0(304, 384, 2.3), h0: R0(-92, 92, 1.88), h1: R0(-94, 88, 1.96),
    i0: R0(0, 236, 1.88), i1: R0(0, 230, 1.96), i2: R0(-10, 222, 1.64), i3: R0(-10, 224, 1.72), i4: R0(0, 360, 2.14), i5: R0(0, 358, 2.2),
    j0: R0(132, 196, 1.34), j1: R0(136, 202, 1.4), s0: R0(-44, 196, 1.7), s1: R0(-42, 190, 1.78), k0: R0(112, 200, 1.4), k1: R0(114, 204, 1.45), l0: R0(-6, 234, 1.9), l1: R0(-6, 228, 1.97), n0: R0(296, 420, 2.36), n1: R0(300, 420, 2.5),
  };
  function shot(t) {
    const seq = [   // [start, length, from (a drift pair), …]: one continuous move; under the cape it jumps
      [0, 0, SH.a0, SH.a1, LS("m1") - 0.2], [LS("m1") - 0.22, 0.34, SH.b0, SH.b1, c.w1 + W0], [c.w1 + W0, 0, SH.c0, SH.c1, c.cal1], [c.cal1, 0.5, CAL, CAL2, c.back1], [c.back1 - 0.1, 0.55, SH.d0, SH.d1, c.w2 + W0],
      [c.w2 + W0, 0, SH.e0, SH.e1, c.w3 + W0], [c.w3 + W0, 0, SH.f0, SH.f1, LS("t3") - 0.1], [LS("t3") - 0.2, 0.4, SH.f2, SH.f3, LS("m5") - 0.2], [LS("m5") - 0.2, 0.36, SH.f4, SH.f5, c.who], [c.who - 0.06, 0.32, SH.g0, SH.g1, c.me], [c.me - 0.06, 0.36, SH.h0, SH.h1, c.w4 + W0],
      [c.w4 + W0, 0, SH.i0, SH.i1, LS("t4")], [LS("t4") - 0.16, 0.3, SH.i2, SH.i3, c.no], [c.no - 0.1, 0.26, SH.i4, SH.i5, c.cal2], [c.cal2, 0.5, CAL, CAL2, c.back2], [c.back2 - 0.1, 0.6, SH.j0, SH.j1, c.phIn + 0.4],
      [c.phOut - 0.5, 0.54, SH.s0, SH.s1, c.w5 + W0], [c.w5 + W0, 0, SH.k0, SH.k1, LS("o3") - 0.2], [LS("o3") - 0.24, 0.34, SH.l0, SH.l1, c.boy], [c.boy - 0.04, 0.4, SH.n0, SH.n1, DUR],
    ];
    let C = null;
    for (const [t0, d, A, B, t1] of seq) { if (t < t0) break; const here = mixC(A, B, sm(t0, t1, t)); if (!C || !d) { C = here; continue; } C = mixC(C, here, E(t0, t0 + d, t)); }
    return { s: "w", C: drift(C, t, 0.22) };
  }
