  const SH = {
    hook: cam(-152, 318, 1.64), hook2: cam(-142, 318, 1.78), ask: cam(-44, 214, 1.92), ask2: cam(-48, 208, 2.0),
    dad: cam(HX, 404, 3.2, 0, HZl), dad2: cam(HX + 2, 408, 3.5, 0, HZl), three: cam(-146, 262, 1.68), three2: cam(-142, 256, 1.78),
    guy: cam(0, 356, 2.7), guy2: cam(0, 352, 2.95), two: cam(-152, 300, 1.68), two2: cam(-156, 306, 1.78),
    eyes: cam(HX + 4, 372, 3.5, 0, HZl), eyes2: cam(HX + 8, 372, 4.0, 0, HZl), maja: cam(0, 356, 3.0), maja2: cam(0, 354, 3.2),
    rev: cam(HX + 8, 420, 2.8, 0, HZl), rev2: cam(HX + 10, 410, 3.1, 0, HZl), fz: cam(-166, 318, 1.7), fz2: cam(-164, 322, 1.84), end: cam(-164, 300, 1.58), end2: cam(-162, 298, 1.64),
  };
  let camNow = cam(0, 300, 2);
  function shot(t) {
    const W = (A, B, t0, d = 0.24, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));
    let C0;
    if (t < c.q) C0 = mixC(SH.hook, SH.hook2, sm(0, c.q, t));
    else if (t < c.desc) C0 = W(SH.hook2, mixC(SH.ask, SH.ask2, sm(c.q, c.desc, t)), c.q, 0.34);
    else if (t < c.know) C0 = W(SH.ask2, mixC(SH.dad, SH.dad2, sm(c.desc, c.know, t)), c.desc, 0.28);
    else if (t < c.best) C0 = W(SH.dad2, mixC(SH.three, SH.three2, sm(c.know, c.best, t)), c.know, 0.28);
    else if (t < c.said) C0 = W(SH.three2, mixC(SH.guy, SH.guy2, sm(c.best, c.said, t)), c.best, 0.26);
    else if (t < c.eyes) C0 = W(SH.guy2, mixC(SH.two, SH.two2, sm(c.said, c.eyes, t)), c.said, 0.32);
    else if (t < c.all) C0 = W(SH.two2, mixC(SH.eyes, SH.eyes2, sm(c.eyes, c.all, t)), c.eyes, 0.26);
    else if (t < c.name) C0 = W(SH.eyes2, SH.guy, c.all, 0.2);
    else if (t < c.maja) C0 = W(SH.guy, mixC(SH.three, SH.three2, sm(c.name, c.maja, t)), c.name, 0.28);
    else if (t < c.rev) C0 = W(SH.three2, mixC(SH.maja, SH.maja2, sm(c.maja, c.rev, t)), c.maja, 0.22);
    else if (t < c.look) C0 = W(SH.maja2, mixC(SH.rev, SH.rev2, sm(c.rev, c.look, t)), c.rev, 0.22);
    else if (t < c.fix) C0 = W(SH.rev2, mixC(SH.fz, SH.fz2, sm(c.look, c.fix, t)), c.look, 0.2);
    else C0 = mixC(SH.fz2, mixC(SH.end, SH.end2, sm(c.fix, c.filmEnd, t)), E(c.fix, c.fix + 0.5, t));
    C0 = jolt(C0, t, c.brk, 0.8); C0 = jolt(C0, t, c.crush, 1.1, 0.4); C0 = jolt(C0, t, c.frz, 1.2);
    return { s: "shop", C: drift(C0, t, frozen(t) ? 0 : 0.3) };
  }
