  /* ================= the SPEECH BUBBLES: centred at x 540, the tail turns to the speaker; "cap" = a voice from outside the picture ================= */
  const HEAD = {
    al: () => ({ Zl: 1060, x: AH.x, y: AH.y - 448 * AH.s }), co: () => ({ Zl: 960, x: C1.x, y: C1.y - 428 * C1.s }),
    ve: () => ({ Zl: 1000, x: ZX, y: ZY - 408 * ZS }), as: () => ({ Zl: 1000, x: 0, y: 246 }),
    te: () => ({ Zl: 1040, x: TT.x, y: TT.y - 424 * TT.s }), ao: () => ({ Zl: 960, x: AO.x, y: AO.y - 452 * AO.s }),
  };
  const g = 0.07;
  const BUBS = [
    { who: "cap", a: LS("p1") - 0.12, b: c.road, lines: ["Ovo ste vi?"], bot: 1500, dn: 1 },
    { who: "al", a: LS("h1") - 0.05, b: LS("p2") - g, lines: ["Nažalost."], at: LE("h1") },
    { who: "co", a: LS("p2") - 0.05, b: c.laugh, lines: ["Kolega, dođi", "da vidiš!"], at: LE("p2") - 0.1 },
    { who: "cap", a: LS("h2") - 0.05, b: c.out0, lines: ["Taj dan nisam", "našao frizera."], bot: 1500 },
    { who: "cap", a: c.out0 + 0.1, b: LS("p3") - g, lines: ["I tako izgledam", "deset godina."], bot: 1506, tx: 330 },
    { who: "cap", a: LS("p3") - 0.05, b: c.four, lines: ["Pa ovo danas", "ističe."], bot: 1506, dn: 1 },
    { who: "al", a: LS("h3") - 0.02, b: LS("p4") - 0.1, lines: ["Znam. Slikam", "se u četiri."], at: LE("h3") },
    { who: "co", a: LS("p4") - 0.05, b: c.like + 0.42, lines: ["Takvi?"], at: LS("p4") + 0.05 },
    { who: "ve", a: LS("b1") - 0.02, b: LS("h5") - g, lines: ["Šta ćemo?"], at: LE("b1") },
    { who: "as", a: LS("h5") - 0.04, b: c.cut + 0.06, lines: ["Nešto za", "deset godina."], at: LE("h5") },
    { who: "cap", a: LS("k1") - 0.04, b: wT("k1", "tri") - 0.04, lines: ["Ne mrdajte."], bot: 400 },
    { who: "cap", a: wT("k1", "tri") - 0.04, b: wT("k1", "dva") - 0.04, lines: ["Tri…"], bot: 400 },
    { who: "cap", a: wT("k1", "dva") - 0.04, b: c.snap, lines: ["Dva…"], bot: 400 },
    { who: "ao", a: LS("h7") - 0.05, b: LS("k2") - g, lines: ["Može još", "jednom?"], at: LE("h7") },
    { who: "te", a: LS("k2") - 0.05, b: wT("k2", "za") - 0.04, lines: ["Može."], at: LS("k2") + 0.3 },
    { who: "te", a: wT("k2", "za") - 0.04, b: LE("k2") + 0.02, lines: ["Za deset godina."], at: LE("k2") - 0.22 },
    { who: "cap", a: LS("p5") - 0.05, b: LS("h8") - 0.12, lines: ["Ovo ste vi?"], bot: 1500, dn: 1 },
    { who: "al", a: LS("h8") - 0.05, b: LS("p6") - g, lines: ["Nažalost."], at: LE("h8") },
    { who: "co", a: LS("p6") - 0.05, b: c.us, lines: ["Frizura vam", "je odlična."], at: LE("p6") },
  ];
