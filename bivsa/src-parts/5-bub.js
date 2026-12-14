  /* ================= the SPEECH BUBBLES: centred at x 540, the tail turns to the speaker ================= */
  const HEAD = {
    adn: () => ({ Zl: HZl, x: HX + 6, y: 232 }), adnC: () => ({ Zl: 1000, x: 0, y: 232 }), ken: (t) => ({ Zl: 1000, x: ZX, y: ZY - 394 * ZS + (inW(t, c.shelfOut, c.off) ? 64 : 0) }), dam: () => ({ Zl: 1000, x: 0, y: 274 }),
    damS: (t) => ({ Zl: DZ, x: DX - 34 * E(c.lean, c.lean + 0.4, t), y: DSY - 436 * DSS }), adnH: () => ({ Zl: 1000, x: AX, y: HY - 470 }), mia: () => ({ Zl: 1000, x: MX, y: HY - 452 }),
  };
  const g = 0.07;
  const BUBS = [
    { who: "adn", a: LS("h1") - 0.12, b: c.two + 0.02, lines: ["Majstore, danas mi", "se udaje bivša."], at: 0.9 },
    { who: "ken", a: LS("b1") - 0.03, b: LS("h2") - g, lines: ["A za koga?"], at: LE("b1") },
    { who: "adn", a: LS("h2") - 0.05, b: c.suit + 0.05, lines: ["Za nekog Damira", "iz Beča."], at: LS("h2") + 0.3 },
    { who: "offL", a: c.suit + 0.05, b: LE("h2") + 0.28, lines: ["Nikad ga", "nisam vidio."], bot: 1580 },
    { who: "adn", a: LS("h3") - 0.05, b: wT("h3", "da") - 0.03, lines: ["Samo me sredi,"], at: LS("h3") + 0.3 },
    { who: "adn", a: wT("h3", "da") - 0.03, b: LE("h3") + 0.34, lines: ["da budem ljepši", "od njega."], at: LE("h3") },
    { who: "dam", a: LS("g1") - 0.05, b: c.late, lines: ["A što te", "ostavila?"], at: LS("g1") + 0.4 },
    { who: "adn", a: LS("h4") - 0.05, b: LS("g2") - g, lines: ["Ma stalno", "sam kasnio."], at: LS("h4") + 0.5 },
    { who: "dam", a: LS("g2") - 0.05, b: LS("h5") - g, lines: ["A danas uranio?"], at: LE("g2") },
    { who: "adn", a: LS("h5") - 0.05, b: c.bed + 0.02, lines: ["Morao sam."], at: LS("h5") + 0.2 },
    { who: "ken", a: LS("b2") - 0.05, b: c.off + 0.1, lines: ["Gotovo, mladoženja."], at: LS("b2") + 0.4 },
    { who: "adn", a: LS("h6") - 0.03, b: c.stand + 0.02, lines: ["Čestitam."], at: LS("h6") + 0.3 },
    { who: "damS", a: LS("g3") - 0.05, b: wT("g3", "nek") - 0.04, lines: ["Majstore,", "sredi ga."], at: LS("g3") + 0.5 },
    { who: "damS", a: wT("g3", "nek") - 0.04, b: LE("g3") + 0.14, lines: ["Nek bude ljepši", "od mene."], at: LE("g3") - 0.5 },
    { who: "damS", a: LS("g4") - 0.05, b: c.chair + 0.02, lines: ["Ja sam došao", "na vrijeme."], at: LE("g4") },
    { who: "ken", a: LS("b3") - 0.05, b: wT("b3", "kako") - 0.03, lines: ["Svadba je u šest."], at: LS("b3") + 0.4 },
    { who: "ken", a: wT("b3", "kako") - 0.03, b: LS("h7") - g, lines: ["Kako ćemo?"], at: LE("b3") },
    { who: "adnC", a: LS("h7") - 0.05, b: c.buzz + 0.12, lines: ["Isto kao njega."], at: LS("h7") + 0.4 },
    { who: "mia", a: LS("c1") - 0.05, b: LS("h8") - g, lines: ["Kafa, sutra u pet?"], at: LS("c1") + 0.5 },
    { who: "adnH", a: LS("h8") - 0.05, b: c.logoUp - 0.1, lines: ["Dolazim u četiri."], at: LS("h8") + 0.5 },
  ];
