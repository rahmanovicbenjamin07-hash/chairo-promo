  const SH = {
    hook: cam(HX, 432, 2.34, 0, HZl), hook2: cam(HX + 4, 424, 2.5, 0, HZl),
    three: cam(-130, 290, 1.68), three2: cam(-124, 284, 1.74), suit: cam(SU.x + 101, SU.y + 34, 1.5, 0, 1500), suit2: cam(SU.x + 101, SU.y + 30, 1.6, 0, 1500),
    eye: cam(0, 372, 3.5), eye2: cam(-4, 370, 3.8), dig: cam(-130, 262, 1.72), dig2: cam(-126, 236, 1.78), gf: cam(-56, 236, 2.16), gf2: cam(-50, 240, 2.28), late: cam(-116, 248, 1.68), late2: cam(-112, 236, 1.74),
    clk: cam(-114, 230, 1.7), clk2: cam(-118, 214, 1.78), bed: cam(0, 330, 2.0), bed2: cam(0, 320, 1.6), shelf: cam(0, 250, 1.95), shelf2: cam(0, 240, 2.05),
    cape: cam(6, 184, 1.88), cape2: cam(10, 188, 1.96), off: cam(-66, 222, 1.74), off2: cam(-80, 290, 1.86), look: cam(HX + 4, 376, 4.1, 0, HZl), look2: cam(HX + 2, 380, 4.4, 0, HZl), tiny: cam(HX + 10, 396, 3.0, 0, HZl),
    up: cam(-134, 326, 1.6), up2: cam(-136, 316, 1.66), fl: cam(-196, 300, 1.98), fl2: cam(-200, 302, 2.08), ch: cam(20, 176, 1.94), ch2: cam(14, 206, 2.1), ch3: cam(-20, 280, 2.6), res: cam(4, 210, 2.2), res2: cam(2, 260, 2.5),
    hB: cam(-400, 262, 1.8, 0, 1150), hB2: cam(-392, 250, 1.92, 0, 1150), air: cam(-130, 60, 1.35), land: cam(190, 400, 1.86), two: cam(226, 350, 2.34), two2: cam(226, 346, 2.46), end: cam(224, 356, 2.78),
  };
  let camNow = cam(0, 300, 2);
  const WH = 0.16;
  function shot(t) {
    const W = (A, B, t0, d = 0.22, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
    if (t < c.hall) {
      let C0;
      if (t < c.two) C0 = mixC(SH.hook, SH.hook2, sm(0, c.two, t));
      else if (t < c.suit) C0 = W(SH.hook2, mixC(SH.three, SH.three2, sm(c.two, c.suit, t)), c.two, 0.34);
      else if (t < c.eye) C0 = W(SH.three2, mixC(SH.suit, SH.suit2, sm(c.suit, c.eye, t)), c.suit, 0.34);
      else if (t < c.dig) C0 = W(SH.suit2, mixC(SH.eye, SH.eye2, sm(c.eye, c.dig, t)), c.eye, 0.2);
      else if (t < c.gFace) C0 = W(SH.eye2, mixC(SH.dig, SH.dig2, sm(c.dig, c.gFace, t)), c.dig, 0.26);
      else if (t < c.late) C0 = W(SH.dig2, mixC(SH.gf, SH.gf2, sm(c.gFace, c.late, t)), c.gFace, 0.26);
      else if (t < c.clock) C0 = W(SH.gf2, mixC(SH.late, SH.late2, sm(c.late, c.clock, t)), c.late, 0.24);
      else if (t < c.bed) C0 = W(SH.late2, mixC(SH.clk, SH.clk2, sm(c.clock, c.bed, t)), c.clock, 0.2);
      else if (t < c.shelf) { const i = 1 - clamp((t - c.bed) / 0.18); C0 = mixC(SH.bed, SH.bed2, sm(c.bed, c.phIn + 0.6, t)); C0.x += 420 * i * i * i; return { s: "bed", C: drift(C0, t, 0.3) }; }
      else if (t < c.shelfOut) { const i = 1 - clamp((t - c.shelf) / WH); C0 = mixC(SH.shelf, SH.shelf2, sm(c.shelf, c.shelfOut, t)); C0.x += 420 * i * i * i; }
      else if (t < c.off) C0 = W(Object.assign({}, SH.cape, { x: SH.cape.x - 120 }), mixC(SH.cape, SH.cape2, sm(c.shelfOut, c.off, t)), c.shelfOut, 0.18, eo);
      else if (t < c.look) C0 = W(SH.cape2, mixC(SH.off, SH.off2, sm(c.off, c.look, t)), c.off, 0.2, eo);
      else if (t < c.stand) C0 = mixC(W(SH.off2, mixC(SH.look, SH.look2, sm(c.look, LS("h6"), t)), c.look, 0.16), SH.tiny, E(LS("h6") - 0.26, LS("h6") + 0.02, t));
      else if (t < c.chair) C0 = mixC(W(SH.tiny, mixC(SH.up, SH.up2, sm(c.stand, c.lean, t)), c.stand, 0.46), mixC(SH.fl, SH.fl2, sm(c.lean, c.chair, t)), E(c.lean, c.lean + 0.6, t));
      else if (t >= c.res) C0 = mixC(SH.res, SH.res2, E(c.res, c.hall, t, eo));
      else C0 = mixC(W(Object.assign({}, SH.ch, { x: SH.ch.x - 420 }), mixC(SH.ch, SH.ch2, sm(c.chair, c.buzz, t)), c.chair, 0.2, eo), SH.ch3, E(c.buzz - 0.1, c.hall, t));
      C0 = jolt(C0, t, c.palm + 0.04, 0.5); C0 = jolt(C0, t, c.off, 1.2); C0 = jolt(C0, t, c.stand + 0.2, 0.8); C0 = jolt(C0, t, c.flower, 0.8);
      if (t > c.buzz) C0 = Object.assign({}, C0, { x: C0.x + 0.9 * Math.sin(t * 150), y: C0.y + 0.7 * Math.sin(t * 131) });
      return { s: "shop", C: drift(C0, t, t < c.clock || t > c.phIn ? 0.35 : 0.1) };
    }
    let C0; const u = E(c.toss + 0.02, c.land, t, (x) => x * x * (3 - 2 * x)), i = 1 - clamp((t - c.hall) / 0.2);
    if (t < c.toss) C0 = mixC(SH.hB, SH.hB2, sm(c.hall, c.toss, t));
    else if (t < c.girl) C0 = u < 0.5 ? mixC(SH.hB2, SH.air, sm(0, 0.5, u)) : mixC(SH.air, SH.land, sm(0.5, 1, u));
    else C0 = mixC(W(SH.land, mixC(SH.two, SH.two2, sm(c.girl, c.wink, t)), c.girl, 0.3), SH.end, E(c.wink - 0.06, c.wink + 0.36, t));
    C0 = Object.assign({}, C0, { x: C0.x - 420 * i * i * i }); C0 = jolt(C0, t, c.land, 1.2);
    return { s: "hall", C: drift(C0, t, 0.3) };
  }
