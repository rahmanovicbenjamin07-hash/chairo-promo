  /* v2 (owner): one flowing camera: barber <-> client; the father stays in the background until he speaks */
  const SH = {
    hook: cam(-134, 306, 1.62), hook2: cam(-132, 306, 1.72), miro: cam(-104, 262, 1.94), miro2: cam(-106, 268, 1.98),
    cl: cam(-124, 304, 2.0), cl2: cam(-126, 306, 2.08), clB: cam(-112, 306, 2.08), clB2: cam(-114, 308, 2.16),
    dad: cam(HX + 8, 482, 1.95, 0, HZl), dad2: cam(HX + 6, 476, 2.08, 0, HZl), rev: cam(HX + 8, 484, 1.95, 0, HZl), rev2: cam(HX + 6, 478, 2.08, 0, HZl),
    fz: cam(-134, 314, 1.7), fz2: cam(-130, 318, 1.8), end: cam(-138, 300, 1.58), end2: cam(-134, 298, 1.63),
  };
  let camNow = cam(0, 300, 2);
  function shot(t) {
    const FL = 0.5, W = (A, B, t0, d = FL, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
    /* every stop: [from, where it rests, where it has crept to when the next one starts] */
    const K = [[0, SH.hook, SH.hook2], [c.q, SH.miro, SH.miro2], [c.desc, SH.cl, SH.cl2], [c.know, SH.miro, SH.miro2], [c.best, SH.cl, SH.cl2], [c.eyes, SH.dad, SH.dad2], [c.all, SH.clB, SH.clB2], [c.name, SH.dad, SH.dad2], [c.maja, SH.clB, SH.clB2], [c.rev, SH.rev, SH.rev2], [c.look, SH.fz, SH.fz2], [c.fix, SH.end, SH.end2], [c.filmEnd]];
    let i = K.length - 2; while (i > 0 && t < K[i][0]) i--;
    const now = mixC(K[i][1], K[i][2], sm(K[i][0], K[i + 1][0], t));
    let C0 = i ? W(K[i - 1][2], now, K[i][0], K[i][0] === c.look ? 0.34 : K[i][0] === c.rev ? 0.36 : FL) : now;
    C0 = jolt(C0, t, c.t1, 0.35, 0.22); C0 = jolt(C0, t, c.t2, 0.35, 0.22); C0 = jolt(C0, t, c.frz, 1.2);
    return { s: "shop", C: drift(C0, t, frozen(t) ? 0 : 0.3) };
  }
