  const SH = {
    hook: cam(-XS, 344, 2.72), hook2: cam(-XS, 336, 2.95), sp: cam(0, 296, 2.5), sp2: cam(0, 292, 2.58),
    wide: cam(0, 236, 1.42), wide2: cam(0, 250, 1.5), two: cam(0, 356, 1.88), two2: cam(0, 362, 1.98), deal: cam(0, 366, 2.0), deal2: cam(0, 368, 2.1),
    cB: cam(168, 392, 2.7), cB2: cam(172, 388, 2.86), cE: cam(-168, 392, 2.7), cE2: cam(-172, 388, 2.86), bed: cam(0, 330, 2.0), bed2: cam(0, 320, 1.6), shelf: cam(0, 540, 1.7), shelf2: cam(0, 530, 1.76),
    off: cam(18, 372, 1.7), off2: cam(20, 362, 1.74), st: cam(118, 322, 2.36),
  };
  let camNow = cam(0, 300, 2);
  const WH = 0.16;
  function shot(t) {
    const W = (A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
    if (t < c.office) {
      let C0;
      if (t < c.split) C0 = mixC(SH.hook, SH.hook2, sm(0, c.split, t));
      else if (t < c.zoom) C0 = W(SH.hook2, mixC(SH.sp, SH.sp2, sm(c.split, c.zoom, t)), c.split, 0.26, eo);
      else if (t < c.turn) C0 = W(SH.sp2, mixC(SH.wide, SH.wide2, sm(c.zoom, c.turn, t)), c.zoom, 0.5);
      else if (t < c.ask) C0 = W(SH.wide2, mixC(SH.two, SH.two2, sm(c.turn, c.bed, t)), c.turn, 0.6);
      else if (t < LS("e5") - 0.1) C0 = W(mixC(SH.two, SH.two2, sm(c.turn, c.bed, t)), mixC(SH.cB, SH.cB2, sm(c.ask, LS("e5"), t)), c.ask, 0.26);
      else if (t < c.bed) C0 = W(SH.cB2, mixC(SH.cE, SH.cE2, sm(LS("e5"), c.bed, t)), LS("e5") - 0.1, 0.28);
      else if (t < c.shelf) { const i = 1 - clamp((t - c.bed) / 0.18); C0 = mixC(SH.bed, SH.bed2, sm(c.bed, c.phIn + 0.6, t)); C0.x += 420 * i * i * i; return { s: "bed", C: drift(C0, t, 0.3) }; }
      else if (t < c.shelfOut) { const i = 1 - clamp((t - c.shelf) / WH); C0 = mixC(SH.shelf, SH.shelf2, sm(c.shelf, c.shelfOut, t)); C0.x += 420 * i * i * i; }
      else if (t < c.back) { const i = 1 - clamp((t - c.shelfOut) / WH); C0 = mixC(mixC(SH.cB, SH.cB2, sm(c.shelfOut, c.deal, t)), mixC(SH.deal, SH.deal2, sm(c.deal, c.back, t)), E(c.deal, c.deal + 0.4, t)); C0.x -= 420 * i * i * i; }
      else C0 = W(SH.deal2, mixC(SH.sp, SH.sp2, sm(c.back, c.office, t)), c.back, 0.42);
      C0 = jolt(C0, t, c.split + 0.2, 1); C0 = jolt(C0, t, c.back + 0.34, 0.9);
      return { s: "shop", C: drift(C0, t, (t >= c.split && t < c.zoom) || t >= c.back ? 0 : 0.3) };
    }
    const i = 1 - clamp((t - c.office) / 0.2);
    const C0 = mixC(mixC(SH.off, SH.off2, sm(c.office, c.side, t)), SH.st, E(c.side - 0.05, c.side + 0.45, t));
    C0.x += 420 * i * i * i;
    return { s: "office", C: drift(C0, t, 0.3) };
  }
