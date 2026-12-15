  const gz = (x, y) => [GF.x + GF.s * x, GF.y + GF.s * y];
  const SH = {
    hook: cam(2, 424, 2.3), hook2: cam(2, 410, 2.5), two: cam(-14, 262, 1.84), two2: cam(-10, 256, 1.92),
    winB: cam(250, 60, 2.6), car: cam(76, 352, 1.36, 0, 1060), car2: cam(40, 356, 1.56, 0, 1060), glass: cam(gz(30, -226)[0], gz(30, -226)[1], 4.6, 0, 1060),
    dash: cam(0, -10, 1.42), dash2: cam(0, 60, 1.74),
    sen: cam(HX - 20, 404, 2.4, 0, HZl), senF: cam(HX - 10, 372, 3.3, 0, HZl), ad: cam(0, -10, 1.72), ad2: cam(0, 0, 1.84), adIn: cam(0, 60, 1.5),
    dad: cam(-6, 402, 2.5), dad2: cam(-4, 396, 2.66), rg: cam(112, 356, 1.64), rg2: cam(108, 366, 1.72), both: cam(150, 336, 1.7), both2: cam(160, 350, 1.82), near: cam(158, 384, 2.02),
    bus: cam(0, 300, 1.66), bus2: cam(-4, 320, 1.8), shelf: cam(0, 250, 1.95), shelf2: cam(0, 240, 2.05),
    ask: cam(HX - 26, 384, 2.7, 0, HZl), tru: cam(-34, 330, 2.1), bz: cam(-40, 346, 2.62), bz2: cam(-36, 352, 2.86), tru2: cam(-10, 376, 3.0),
    st: cam(0, 356, 1.5), st2: cam(0, 350, 1.54), cr: cam(-12, 344, 1.62), cr2: cam(-10, 340, 1.68), hm: cam(0, 356, 1.52), hm2: cam(0, 352, 1.56),
    us: cam(DS.x + 18, 352, 2.5),
  };
  const WH = 0.16;
  function shot(t) {
    const W = (A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f)), dr = (s, C, a = 0.3) => ({ s, C: drift(C, t, a) });
    const whip = (C, t0, dir = 1) => { const i = 1 - clamp((t - t0) / 0.18); return Object.assign({}, C, { x: C.x + dir * 420 * i * i * i }); };
    if (t < c.two) return dr("shop", mixC(SH.hook, SH.hook2, sm(0, c.two, t)), 0.12);
    if (t < c.car - 0.16) return dr("shop", W(SH.hook2, mixC(SH.two, SH.two2, sm(c.two, c.car, t)), c.two, 0.32));
    if (t < c.car) return dr("shop", mixC(SH.two2, SH.winB, E(c.car - 0.16, c.car + 0.02, t, ei)), 0);          // through the window …
    if (t < c.dash) return dr("street", mixC(mixC(SH.car, SH.car2, sm(c.car, c.dash - 0.14, t)), SH.glass, E(c.dash - 0.16, c.dash, t, ei)), 0);   // … and through the windscreen
    if (t < c.shop2) return dr("dash", mixC(SH.dash, SH.dash2, E(c.dash, c.back + 0.3, t, (x) => x * x * (3 - 2 * x))), 0.15);
    if (t < c.pan) return dr("shop", whip(mixC(SH.two, SH.two2, sm(c.shop2, c.pan, t)), c.shop2, -1));
    if (t < c.ad) return dr("shop", W(SH.two2, mixC(SH.sen, SH.sen, 0), c.pan, 0.34));
    if (t < c.adOut) return dr("ad", W(SH.adIn, mixC(SH.ad, SH.ad2, sm(c.ad, c.adOut, t)), c.ad, 0.16, eo), 0.2);
    if (t < c.wide) return dr("shop", mixC(SH.sen, SH.senF, E(c.adOut, c.lookUp + 0.4, t, eo)), 0.15);
    if (t < c.bus) return dr("shop", jolt(mixC(W(SH.senF, mixC(mixC(SH.rg, SH.rg2, sm(c.wide, c.earD, t)), SH.both2, E(c.earD, c.earD + 1.2, t)), c.wide, 0.5), SH.near, E(c.turn + 0.05, c.stare + 0.3, t)), t, c.turn, 0.6), 0.1);
    if (t < c.shelf) return dr("bus", whip(mixC(SH.bus, SH.bus2, sm(c.bus, c.phIn + 0.6, t)), c.bus));
    if (t < c.shelfOut) return dr("shop", whip(mixC(SH.shelf, SH.shelf2, sm(c.shelf, c.shelfOut, t)), c.shelf));
    if (t < LS("d6") - 0.16) return dr("shop", whip(SH.ask, c.shelfOut, -1), 0.2);
    if (t < c.street) return dr("shop", jolt(W(SH.ask, mixC(mixC(SH.tru, mixC(SH.bz, SH.bz2, sm(c.buzz, c.buzzE, t)), E(c.buzz - 0.12, c.buzz + 0.12, t)), SH.tru2, E(c.buzzE, c.truth + 0.2, t)), LS("d6") - 0.16, 0.28), t, c.buzz, 0.8, 0.5), 0.1);
    if (t < c.home) return dr("street", jolt(whip(mixC(mixC(SH.st, SH.st2, sm(c.street, c.cross, t)), mixC(SH.cr, SH.cr2, sm(c.cross, c.home, t)), E(c.cross - 0.4, c.cross, t)), c.street), t, c.half, 0.5), 0.2);
    return dr("street", mixC(W(SH.cr2, mixC(SH.hm, SH.hm2, sm(c.home, c.us, t)), c.home, 0.36), SH.us, E(c.us, c.us + 0.3, t)), 0.25);
  }
