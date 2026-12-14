  const SH = {
    id0: cam(0, -50, 1.14), id1: cam(0, -56, 1.19), dive: cam(PH.cx, 16, 5.1), dive2: cam(PH.cx, 18, 5.2), idOut: cam(0, -52, 1.16), idExp: cam(118, 20, 1.84), idExp2: cam(124, 22, 1.92),
    rd: cam(-44, 316, 1.62), rd2: cam(-44, 312, 1.72), lg: cam(0, 250, 1.46), lg2: cam(0, 246, 1.5), al: cam(AH.x - 30, 262, 2.1, 0, 1060), lk: cam(AH.x - 2, 206, 3.1, 0, 1060), lk2: cam(AH.x, 200, 3.3, 0, 1060), fd: cam(AH.x, 280, 2.3, 0, 1060),
    shelf: cam(0, 250, 1.95), shelf2: cam(0, 240, 2.05), sh: cam(-14, 180, 1.8), sh2: cam(-10, 190, 1.9), ct: cam(0, 390, 2.8), ct2: cam(0, 386, 3.05),
    bo: cam(0, 40, 1.72), bo2: cam(0, 26, 1.86), bo3: cam(0, 14, 2.5), of: cam(14, 210, 1.46), of2: cam(18, 216, 1.54), ofA: cam(AO.x - 10, 290, 2.5, 0, 960),
    end: cam(AH.x - 10, 258, 2.7, 0, 1060),
  };
  function shot(t) {
    const W = (A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f)), dr = (s, C, a = 0.3) => ({ s, C: drift(C, t, a) });
    const whip = (C, t0, dir = 1) => { const i = 1 - clamp((t - t0) / 0.18); return Object.assign({}, C, { x: C.x + dir * 420 * i * i * i }); };
    const ss = (x) => x * x * (3 - 2 * x);
    if (t < c.road) return dr("idc", mixC(SH.id0, SH.id1, sm(0, c.road, t)), 0.12);
    if (t < c.laugh - 0.1) return dr("road", whip(mixC(SH.rd, SH.rd2, sm(c.road, c.laugh, t)), c.road), 0.2);
    if (t < c.card) return dr("road", W(SH.rd2, mixC(SH.lg, SH.lg2, sm(c.laugh, c.card, t)), c.laugh - 0.1, 0.22), 0.3);
    if (t < c.out0) return dr("idc", t < c.diveE ? mixC(SH.id0, SH.dive, E(c.dive, c.diveE, t, ss)) : mixC(SH.dive, SH.dive2, sm(c.diveE, c.out0, t)), 0);
    if (t < c.exp) return dr("idc", mixC(SH.dive2, SH.idOut, E(c.out0, c.out0 + 0.5, t, eo)), 0.15);
    if (t < c.four) return dr("idc", W(SH.idOut, mixC(SH.idExp, SH.idExp2, sm(c.exp, c.four, t)), c.exp, 0.32), 0.1);
    if (t < c.like) return dr("road", whip(mixC(SH.lg, SH.rd, sm(c.four, c.like, t)), c.four), 0.2);
    if (t < c.find) return dr("road", mixC(SH.rd, mixC(SH.lk, SH.lk2, sm(c.boing, c.find, t)), E(c.like + 0.3, c.boing, t)), 0.08);
    if (t < c.shelf) return dr("road", W(SH.lk2, SH.fd, c.find, 0.3), 0.2);
    if (t < c.shelfOut) return dr("shop", whip(mixC(SH.shelf, SH.shelf2, sm(c.shelf, c.shelfOut, t)), c.shelf));
    if (t < c.cut) return dr("shop", whip(mixC(SH.sh, SH.sh2, sm(c.shop, c.cut, t)), c.shop, -1), 0.2);
    if (t < c.photo) return dr("shop", jolt(W(SH.sh2, mixC(SH.ct, SH.ct2, sm(c.cut, c.photo, t)), c.cut, 0.26), t, c.fresh, 0.5), 0.1);
    if (t < c.card2) return dr("booth", whip(mixC(mixC(SH.bo, SH.bo2, sm(c.photo, c.hair + 0.3, t)), SH.bo3, E(c.nose - 0.3, c.snap, t, ss)), c.photo), 0.1);
    if (t < c.count) return dr("idc", mixC(SH.dive, SH.idOut, E(c.card2, c.card2 + 0.6, t, eo)), 0.12);
    if (t < c.road2) return dr("office", jolt(mixC(mixC(SH.of, SH.of2, sm(c.count, c.stamp, t)), SH.ofA, E(LE("k2") - 0.2, LE("k2") + 0.2, t)), t, c.stamp, 0.5), 0.15);
    if (t < LS("h8") - 0.12) return dr("idc", whip(mixC(SH.id0, SH.id1, sm(c.road2, LS("h8"), t)), c.road2), 0.12);
    if (t < c.us) return dr("road", mixC(SH.rd, SH.rd2, sm(LS("h8"), c.us, t)), 0.2);
    return dr("road", mixC(SH.rd2, SH.end, E(c.us, c.us + 0.4, t)), 0.1);
  }
