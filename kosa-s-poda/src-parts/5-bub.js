  const HEAD = { fr: () => ({ Zl: 1000, x: 62, y: -14 }), phone: () => ({ Zl: 1000, x: -16, y: 10 }), co: () => ({ Zl: 1000, x: 62, y: -14 }) };
  const BUBS = [
    { who: "phone", a: LS("k1") - 0.04, b: LS("f1") - 0.04, lines: ["Prodaj mi", "njegovu kosu!"], at: LS("k1") + 0.5 },
    { who: "fr", a: LS("f1") - 0.04, b: c.ring2, lines: ["Ne!"], at: LS("f1") + 0.3 },
    { who: "phone", a: LS("k2") - 0.04, b: c.sweep, lines: ["3.000 dolara!"], at: c.eyes + 0.6 },
    { who: "co", a: LS("k3") - 0.04, b: c.law, lines: ["Ne dam!"], at: LS("k3") + 0.3 },
  ];
