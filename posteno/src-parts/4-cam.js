  const gz = (x, y) => [GF.x + GF.s * x, GF.y + GF.s * y];
  const SH = {
    hook: cam(2, 424, 2.3), hook2: cam(2, 410, 2.5), two: cam(-14, 262, 1.84), two2: cam(-10, 256, 1.92),
    winB: cam(250, 60, 2.6), car: cam(76, 352, 1.36, 0, 1060), car2: cam(40, 356, 1.56, 0, 1060), glass: cam(gz(30, -226)[0], gz(30, -226)[1], 4.6, 0, 1060),
    dash: cam(0, -10, 1.42), dash2: cam(0, 60, 1.74),
    sen: cam(HX - 20, 404, 2.4, 0, HZl), senF: cam(HX - 10, 372, 3.3, 0, HZl), ad: cam(0, -10, 1.72), ad2: cam(0, 0, 1.84), adIn: cam(0, 60, 1.5),
    dad: cam(-6, 402, 2.5), dad2: cam(-4, 396, 2.66), ring: cam(0, -40, 1.8), both: cam(160, 336, 1.7), both2: cam(160, 350, 1.82), near: cam(158, 384, 2.02),
    bus: cam(0, 300, 1.66), bus2: cam(-4, 320, 1.8), shelf: cam(0, 250, 1.95), shelf2: cam(0, 240, 2.05),
    ask: cam(HX - 26, 384, 2.7, 0, HZl), tru: cam(-34, 330, 2.1), tru2: cam(-16, 372, 2.9),
    st: cam(0, 356, 1.5), st2: cam(0, 350, 1.54), cr: cam(-12, 344, 1.62), cr2: cam(-10, 340, 1.68), hm: cam(0, 356, 1.52), hm2: cam(0, 352, 1.56),
    sp: cam(10, 300, 1.5), sp2: cam(14, 320, 1.66), bk: cam(22, 348, 1.98), bk2: cam(20, 344, 2.06), us: cam(DB.x + 6, 330, 2.7),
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
    if (t < c.call) return dr("shop", mixC(SH.sen, SH.senF, E(c.adOut, c.call, t, eo)), 0.15);
    if (t < c.ring) return dr("shop", W(SH.senF, mixC(SH.dad, SH.dad2, sm(c.call, c.ring, t)), c.call, 0.3));
    if (t < c.ring2) return dr("ad", mixC(SH.ring, SH.ad2, sm(c.ring, c.ring2, t)), 0.1);
    if (t < c.bus) return dr("shop", jolt(mixC(mixC(SH.both, SH.both2, sm(c.ring2, c.turn, t)), SH.near, E(c.turn + 0.1, c.stare + 0.5, t)), t, c.ring2, 0.5), 0.1);
    if (t < c.shelf) return dr("bus", whip(mixC(SH.bus, SH.bus2, sm(c.bus, c.phIn + 0.6, t)), c.bus));
    if (t < c.shelfOut) return dr("shop", whip(mixC(SH.shelf, SH.shelf2, sm(c.shelf, c.shelfOut, t)), c.shelf));
    if (t < LS("d6") - 0.16) return dr("shop", whip(SH.ask, c.shelfOut, -1), 0.2);
    if (t < c.street) return dr("shop", W(SH.ask, mixC(SH.tru, SH.tru2, E(c.buzz - 0.1, c.truth + 0.5, t)), LS("d6") - 0.16, 0.28), 0.1);
    if (t < c.home) return dr("street", jolt(whip(mixC(mixC(SH.st, SH.st2, sm(c.street, c.cross, t)), mixC(SH.cr, SH.cr2, sm(c.cross, c.home, t)), E(c.cross - 0.4, c.cross, t)), c.street), t, c.half, 0.5), 0.2);
    if (t < c.stop) return dr("street", W(SH.cr2, mixC(SH.hm, SH.hm2, sm(c.home, c.stop, t)), c.home, 0.36), 0.25);
    const C0 = mixC(mixC(SH.sp, SH.sp2, sm(c.stop, c.baka, t)), mixC(SH.bk, SH.bk2, sm(c.baka, c.us, t)), E(c.baka - 0.2, c.baka + 0.3, t));
    return dr("stop", whip(mixC(C0, SH.us, E(c.us, c.us + 0.34, t)), c.stop), 0.25);
  }
