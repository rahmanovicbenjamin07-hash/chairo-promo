  /* ================= the SPEECH BUBBLES: centred at x 540, the tail turns to the speaker ================= */
  const hp = (k, x, y, Zl = 1000) => () => ({ Zl, x: OX[k] + x, y });
  const HEAD = {
    ek: hp("kit", ZX, ZY - 412 * ES), fk: hp("kit", 0, 262), sc: hp("chair", ZX, ZY - 398 * ZS), fc: hp("chair", 0, 262), ec: hp("chair", WX, 246, 985),
    mu: hp("lunch", LP.mama.x, LP.mama.y - 436 * LP.mama.s, 1040), eu: hp("lunch", LP.ena.x, LP.ena.y - 412 * LP.ena.s, 1040), tu: hp("lunch", LP.tata.x, LP.tata.y - 470 * LP.tata.s, 1040), en: hp("last", ZX, ZY - 412 * ES), tn: hp("last", 0, 226),
  };
  const g = 0.07;
  const BUBS = [
    { who: "ek", a: LS("e1") - 0.1, b: wT("e1", "ja") - 0.06, lines: ["Šta će ti frizer,", "ljubavi?"], at: 0.9 },
    { who: "ek", a: wT("e1", "ja") - 0.06, b: c.buzz + 0.12, lines: ["Ja ću te ošišati."], at: LE("e1") },
    { who: "ek", a: LS("e2") - 0.04, b: LS("f1") - g, lines: ["Ups."], at: LS("e2") + 0.1 },
    { who: "fk", a: LS("f1") - 0.04, b: LS("e3") - g, lines: ["Šta „ups“?"], at: LE("f1") },
    { who: "ek", a: LS("e3") - 0.04, b: LS("f2") - g, lines: ["Ništa. Samo ne", "diraj pozadi."], at: LE("e3") },
    { who: "fk", a: LS("f2") - 0.04, b: c.snap, lines: ["Slikaj."], at: LE("f2") },
    { who: "fk", a: LS("f3") - 0.04, b: LS("e4") - g, lines: ["Za dva sata upoznajem", "tvoje roditelje!"], at: LE("f3") },
    { who: "ek", a: LS("e4") - 0.04, b: LS("f4") - g, lines: ["Stavi kapu."], at: LE("e4") },
    { who: "fk", a: LS("f4") - 0.04, b: LE("f4") + 0.2, lines: ["Na ručku?"], at: LE("f4") },
    { who: "sc", a: LS("b1") - 0.04, b: LS("f6") - 0.2, lines: ["Ko ti je ovo radio?"], at: LE("b1") },
    { who: "fc", a: LS("f6") - 0.04, b: LS("b2") - g, lines: ["Pao sam."], at: LE("f6") },
    { who: "sc", a: LS("b2") - 0.04, b: c.cut - 0.06, lines: ["Na mašinicu?"], at: LE("b2") },
    { who: "ec", a: LS("e5") - 0.02, b: c.lunch + 0.02, lines: ["Vidiš kako sam ti", "lijepo počela."], at: LE("e5") - 0.2 },
    { who: "mu", a: LS("m1") - 0.04, b: wT("m1", "ko te") - 0.05, lines: ["Što ti je lijepa", "frizura!"], at: LS("m1") + 0.8 },
    { who: "mu", a: wT("m1", "ko te") - 0.05, b: LS("e6") - g, lines: ["Ko te šišao?"], at: LE("m1") - 0.1 },
    { who: "eu", a: LS("e6") - 0.04, b: c.dad, lines: ["Ja!"], at: LE("e6") },
    { who: "tu", a: LS("d1") - 0.04, b: c.last + 0.04, lines: ["Možeš i mene?"], at: LE("d1") },
    { who: "en", a: LS("e7") - 0.04, b: LS("d2") - g, lines: ["Ups."], at: LS("e7") + 0.1 },
    { who: "tn", a: LS("d2") - 0.04, b: c.us + 0.05, lines: ["Šta „ups“?"], at: LE("d2") },
  ];
