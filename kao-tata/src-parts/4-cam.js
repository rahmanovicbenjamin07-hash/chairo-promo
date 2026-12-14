  const SH = {
    hook: cam(0, 400, 2.72), hook2: cam(0, 392, 2.95), dad: cam(HX - 8, 392, 2.3, 0, HZl), dad2: cam(HX - 4, 378, 2.6, 0, HZl),
    two: cam(-14, 168, 1.8), two2: cam(-10, 166, 1.88), draw: cam(0, 150, 0.94), draw2: cam(0, 350, 1.4),
    both: cam(136, 212, 1.64), both2: cam(138, 214, 1.7), clip: cam(-22, 356, 2.9), clip2: cam(-18, 358, 3.2), hot: cam(HX - 8, 392, 2.2, 0, HZl), hot2: cam(HX - 4, 376, 2.5, 0, HZl),
    kid: cam(0, 392, 2.5), yrs: cam(HX - 6, 384, 2.5, 0, HZl), yrs2: cam(HX - 4, 376, 2.9, 0, HZl),
    home: cam(6, 330, 1.46), home2: cam(16, 336, 1.54), cha: cam(96, 380, 1.96), cha2: cam(60, 388, 2.2), find: cam(20, 352, 1.66),
    shelf: cam(0, 250, 1.95), shelf2: cam(0, 240, 2.05), rest: cam(128, 296, 1.54), rest2: cam(132, 300, 1.6), pc: cam(-6, 290, 1.82), pc2: cam(-4, 296, 1.94),
    ktel: cam(132, 300, 1.6), ktel2: cam(140, 306, 1.7), mom: cam(MH.x, 372, 2.1, 0, 960), mom2: cam(MH.x, 366, 2.2, 0, 960), momZ: cam(MH.x, 372, 3.7, 0, 960),
  };
  const CKS = cam(CLK.x, CLK.y, 4.8, 0, 1500), CKH = cam(78, -206, 5.05, 0, 1400);
  function shot(t) {
    const W = (A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f)), dr = (s, C, a = 0.3) => ({ s, C: drift(C, t, a) });
    const whip = (C, t0, dir = 1) => { const i = 1 - clamp((t - t0) / 0.18); return Object.assign({}, C, { x: C.x + dir * 420 * i * i * i }); };
    if (t < c.pan) return dr("shop", mixC(SH.hook, SH.hook2, sm(0, c.pan, t)), 0.12);
    if (t < c.two) return dr("shop", W(SH.hook2, mixC(SH.dad, SH.dad2, sm(c.pan + 0.3, c.two, t)), c.pan, 0.34), 0.12);
    if (t < c.draw) return dr("shop", whip(mixC(SH.two, SH.two2, sm(c.two, c.draw, t)), c.two, -1));
    if (t < c.ask) return dr("draw", mixC(SH.draw, SH.draw2, E(c.draw + 0.1, c.ask, t, (x) => x * x * (3 - 2 * x))), 0.2);
    if (t < c.clipOn) return dr("shop", mixC(SH.both, SH.both2, sm(c.ask, c.clipOn, t)), 0.2);
    if (t < c.hot) return dr("shop", W(SH.both2, mixC(SH.clip, SH.clip2, sm(c.clipOn, c.hot, t)), c.clipOn, 0.26), 0.1);
    if (t < c.stare) return dr("shop", W(SH.clip2, mixC(SH.hot, SH.hot2, sm(c.hot, c.stare, t)), c.hot, 0.3), 0.1);
    if (t < c.kao) return dr("shop", jolt(mixC(SH.two2, SH.two, sm(c.stare, c.kao, t)), t, c.stare, 0.5), 0.1);
    if (t < c.years) return dr("shop", W(SH.two, SH.both, c.kao, 0.3), 0.15);
    if (t < c.second) return dr("shop", W(SH.both, mixC(SH.yrs, SH.yrs2, sm(c.years, c.second, t)), c.years, 0.34), 0.12);
    if (t < c.home) return dr("shop", W(W(SH.yrs2, mixC(SH.both, SH.both2, sm(c.second, c.home, t)), c.second, 0.32), CKS, c.back, 0.42), 0.2);
    if (t < c.find) return dr("home", W(CKH, mixC(SH.home, SH.home2, sm(c.home, c.find, t)), c.home + 0.06, 0.46), 0.3);
    if (t < c.phOut) return dr("home", W(SH.home2, SH.find, c.find, 0.5), 0.3);
    if (t < c.shelf) return dr("home", whip(mixC(SH.cha, SH.cha2, sm(c.chaos, c.ph2In + 0.3, t)), c.chaos), 0.4);
    if (t < c.shelfOut) return dr("shop", whip(mixC(SH.shelf, SH.shelf2, sm(c.shelf, c.shelfOut, t)), c.shelf));
    if (t < c.none) return dr("shop", mixC(SH.both, SH.both2, sm(c.what, c.none, t)), 0.2);
    if (t < c.rest) return dr("shop", W(SH.both2, SH.yrs, c.none, 0.3), 0.15);
    if (t < c.ring) return dr("rest", whip(mixC(SH.pc, SH.pc2, sm(c.rest, c.ring, t)), c.rest), 0.3);
    if (t < c.mom) return dr("rest", W(SH.pc2, mixC(SH.rest, SH.rest2, sm(c.ring, c.mom, t)), c.ring, 0.3), 0.2);
    if (t < c.kid2) return dr("home", mixC(SH.mom, SH.mom2, sm(c.mom, c.kid2, t)), 0.2);
    if (t < c.mom2) return dr("rest", mixC(SH.ktel, SH.ktel2, sm(c.kid2, c.mom2, t)), 0.2);
    return dr("home", mixC(SH.mom2, SH.momZ, E(c.zoom - 0.1, c.us, t, (x) => x * x * (3 - 2 * x))), 0.12);
  }
