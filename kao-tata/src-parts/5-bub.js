  /* ================= the SPEECH BUBBLES: centred at x 540, the tail turns to the speaker ================= */
  const HEAD = {
    kid: () => ({ Zl: 1000, x: 0, y: 296 }), nen: () => ({ Zl: 1000, x: ZX, y: ZY - 392 * ZS }), dad: () => ({ Zl: HZl, x: HX, y: 306 }),
    dH: () => ({ Zl: 1000, x: DH.x, y: DH.y - 322 }), mo: () => ({ Zl: 960, x: MH.x, y: MH.y - 404 * MH.s }), dR: () => ({ Zl: 1000, x: 0, y: 292 }), kR: () => ({ Zl: HZl, x: HX, y: 268 }),
  };
  const g = 0.07;
  const BUBS = [
    { who: "kid", a: LS("k1") - 0.12, b: c.pan + 0.1, lines: ["Hoću frizuru", "kao tata!"], at: c.pan - 0.1 },
    { who: "nen", a: LS("b1") - 0.02, b: LS("k2") - g, lines: ["A kakvu", "ima tata?"], at: LE("b1") },
    { who: "kid", a: LS("k2") - 0.04, b: LS("b2") - g, lines: ["Kratku."], at: LE("k2") },
    { who: "nen", a: LS("b2") - 0.04, b: LS("k3") - g, lines: ["Koliko kratku?"], at: LE("b2") },
    { who: "cap", a: c.draw + 0.05, b: c.ask, lines: ["Sutra nas", "slikaju u školi."], bot: 1530 },
    { who: "nen", a: LS("b3") - 0.04, b: LS("t1") - g, lines: ["Saša, može?"], at: LE("b3") },
    { who: "dad", a: LS("t1") - 0.04, b: c.clipOn + 0.1, lines: ["Može, može."], at: LE("t1") },
    { who: "dad", a: LS("t2") - 0.04, b: c.hatOff + 0.02, lines: ["Uf, što je", "ovdje toplo."], at: c.hatOff },
    { who: "kid", a: LS("k4") - 0.04, b: LS("t3") - g, lines: ["Eto, kao tata!"], at: LE("k4") },
    { who: "dad", a: LS("t3") - 0.04, b: wT("t3", "ovo su") - 0.04, lines: ["Sine, ovo", "nije frizura."], at: LS("t3") + 0.8 },
    { who: "dad", a: wT("t3", "ovo su") - 0.04, b: LS("b4") - g, lines: ["Ovo su godine."], at: LE("t3") },
    { who: "nen", a: LS("b4") - 0.04, b: c.back + 0.1, lines: ["A za koga je", "drugi termin?"], at: LE("b4") },
    { who: "mo", a: LS("m1") - 0.05, b: c.find + 0.04, lines: ["Vodi ga", "na šišanje!"], at: LE("m1") },
    { who: "nen", a: LS("b5") - 0.04, b: LS("t6") - g, lines: ["A šta tebi", "da šišam?"], at: LE("b5") },
    { who: "dad", a: LS("t6") - 0.04, b: wT("t6", "samo") - 0.04, lines: ["Ništa."], at: LS("t6") + 0.3 },
    { who: "dad", a: wT("t6", "samo") - 0.04, b: c.rest + 0.02, lines: ["Samo da sjedim…"], at: c.rest - 0.05 },
    { who: "dR", a: c.rest + 0.02, b: c.peace + 0.3, lines: ["…pola sata", "u miru."], at: c.peace },
    { who: "mo", a: LS("m2") - 0.05, b: c.kid2 + 0.02, lines: ["Gdje ste?"], at: LE("m2") },
    { who: "kR", a: LS("k5") - 0.05, b: c.mom2 + 0.02, lines: ["Tata se šiša!"], at: LE("k5") },
    { who: "mo", a: LS("m3") - 0.05, b: c.us + 0.2, lines: ["ŠTA se šiša?!"], at: c.us },
  ];
