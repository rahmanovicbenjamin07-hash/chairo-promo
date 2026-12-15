  /* ================= the SPEECH BUBBLES: centred at x 540, the tail turns to the speaker ================= */
  const HEAD = {
    guy: () => ({ Zl: 1000, x: 0, y: 284 }), miro: () => ({ Zl: 1000, x: ZX, y: ZY - 394 * ZS }), dad: (t) => ({ Zl: HZl, x: HX, y: t < c.bald ? 292 : 318 }),
  };
  const g = 0.07;
  const BUBS = [
    { who: "guy", a: LS("g1") - 0.12, b: wT("g1", "Večeras") - 0.03, lines: ["Majstore, sredi me!"], at: 0.6 },
    { who: "guy", a: wT("g1", "Večeras") - 0.03, b: wT("g1", "a njen") - 0.02, lines: ["Večeras prvi dejt,"], at: 1.6 },
    { who: "guy", a: wT("g1", "a njen") - 0.02, b: LS("m1") - g, lines: ["a njen otac", "ne smije znati."], at: 2.6 },
    { who: "miro", a: LS("m1") - 0.04, b: c.desc, lines: ["Zašto, kakav je?"], at: LE("m1") - 0.2 },
    { who: "guy", a: c.desc, b: wT("g2", "brkat") - 0.03, lines: ["Kažu ćelav,"], at: c.bald + 0.2 },
    { who: "guy", a: wT("g2", "brkat") - 0.03, b: wT("g2", "i od") - 0.02, lines: ["brkat,"], at: c.brk + 0.2 },
    { who: "guy", a: wT("g2", "i od") - 0.02, b: c.know + 0.1, lines: ["i od novina", "ne diže glavu."], at: c.turn + 0.2 },
    { who: "miro", a: LS("m2") - 0.05, b: LS("g3") - g, lines: ["Možda je bolje", "da šutimo."], at: LS("m2") + 0.6 },
    { who: "guy", a: LS("g3") - 0.05, b: wT("g3", "Rekla") - 0.04, lines: ["Ma čekaj, sad", "dolazi najbolje!"], at: LS("g3") + 0.7 },
    { who: "guy", a: wT("g3", "Rekla") - 0.04, b: c.eyes + 0.03, lines: ["Rekla mu je", "da uči"], at: c.said + 0.6 },
    { who: "guy", a: c.eyes + 0.03, b: LE("g3") + 0.24, lines: ["kod drugarice!"], bot: 560 },
    { who: "dad", a: LS("f1") - 0.04, b: LS("g4") - g, lines: ["I on povjerovao?"], at: LS("f1") + 0.4 },
    { who: "guy", a: LS("g4") - 0.04, b: c.name + 0.04, lines: ["Sve!"], at: LS("g4") + 0.25 },
    { who: "dad", a: LS("f2") - 0.04, b: c.maja, lines: ["A kako se", "zove cura?"], at: LS("f2") + 0.5 },
    { who: "guy", a: LS("g5") - 0.04, b: c.rev, lines: ["Maja."], at: LS("g5") + 0.3 },
    { who: "dad", a: LS("f3") - 0.04, b: c.look + 0.02, lines: ["Kod drugarice,"], at: c.look - 0.1 },
    { who: "dad", a: c.look + 0.02, b: LS("n1") - 0.1, lines: ["kažeš?"], at: c.look + 0.5 },
  ];
