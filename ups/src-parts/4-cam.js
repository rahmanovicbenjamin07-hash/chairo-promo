  const R0 = (k, x, y, z) => cam(OX[k] + x, y, z);
  const SH = {
    k0: R0("kit", -6, 138, 1.6), k1: R0("kit", -4, 168, 1.84), up: R0("kit", 14, 140, 2.06), tw: R0("kit", -2, 214, 1.8), tw2: R0("kit", -2, 220, 1.9), f3: R0("kit", 0, 316, 2.35), hat: R0("kit", 0, 214, 1.82), f4: R0("kit", 0, 286, 2.2),
    d0: R0("desk", 0, 250, 1.95), d1: R0("desk", 0, 240, 2.05), c0: R0("chair", -14, 176, 1.8), c1: R0("chair", -10, 196, 1.95), c2: R0("chair", -6, 216, 2.02), c3: R0("chair", -8, 200, 1.95), ct: R0("chair", 0, 424, 3.0), tk: R0("chair", 178, 250, 1.5), tk2: R0("chair", 186, 262, 1.58),
    l0: R0("lunch", -112, 336, 1.96), l1: R0("lunch", -108, 340, 2.06), pr: R0("lunch", -2, 336, 2.2), da: R0("lunch", 300, 326, 2.2), da2: R0("lunch", 306, 324, 2.32),
    n0: R0("last", -6, 138, 1.6), n1: R0("last", -4, 168, 1.84), nu: R0("last", 14, 140, 2.06), nt: R0("last", -2, 220, 1.86), end: R0("last", 88, 236, 1.5),
  };
  function shot(t) {
    const seq = [   // [start, length, from (a drift pair), …]: one continuous move, no cuts
      [0, 0, SH.k0, SH.k1, c.ups], [c.ups - 0.04, 0.2, SH.up, SH.up, c.what], [c.what - 0.12, 0.4, SH.tw, SH.tw2, c.pic], [c.picOut - 0.1, 0.12, SH.f3, SH.f3, c.hat], [c.hat - 0.24, 0.36, SH.hat, SH.hat, LS("f4")], [LS("f4") - 0.16, 0.34, SH.f4, SH.f4, c.phIn],
      [c.phOut - 0.46, 0.56, SH.d0, SH.d1, c.shelfOut, 1], [c.shelfOut - 0.06, 0.52, SH.c0, SH.c1, c.fell, 1], [c.fell - 0.16, 0.36, SH.c2, SH.c2, LS("b2")], [LS("b2") - 0.1, 0.3, SH.c3, SH.c3, c.cut], [c.cut - 0.04, 0.24, SH.ct, SH.ct, c.took], [c.took - 0.02, 0.36, SH.tk, SH.tk2, c.lunch],
      [c.lunch, 0.62, SH.l0, SH.l1, c.proud, 1], [c.proud - 0.1, 0.26, SH.pr, SH.pr, c.dad], [c.dad, 0.36, SH.da, SH.da2, c.last], [c.last, 0.6, SH.n0, SH.n1, c.ups2, 1], [c.ups2 - 0.04, 0.2, SH.nu, SH.nu, c.what2], [c.what2 - 0.12, 0.4, SH.nt, SH.nt, c.us], [c.us, 0.42, SH.end, SH.end, DUR],
    ];
    let C = null;
    for (const [t0, d, A, B, t1, dip] of seq) { if (t < t0) break; const here = mixC(A, B, sm(t0, t1, t)); if (!C) { C = here; continue; } const p = E(t0, t0 + d, t); C = mixC(C, here, p); if (dip) C.z -= 130 * Math.sin(Math.PI * p); }
    return { s: "w", C: drift(jolt(jolt(C, t, c.ups, 0.6), t, c.ups2, 0.6), t, 0.22) };
  }
