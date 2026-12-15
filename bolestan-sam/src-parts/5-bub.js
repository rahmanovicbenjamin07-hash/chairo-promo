  /* ================= the SPEECH BUBBLES: centred at x 540, the tail turns to the speaker ================= */
  const HEAD = {
    em: (t) => ({ Zl: 1000, x: -XX(t) + 8, y: 264 }), bo: (t) => ({ Zl: 1000, x: XX(t) - 8, y: 264 }), ta: (t) => (t < c.zoom + 0.2 ? { Zl: 1000, x: 0, y: 130 } : { Zl: TZ, x: 0, y: TY - 400 * TS }),
    sa: () => ({ Zl: 1000, x: OX.sara + 10, y: OY - 424 * OS }), boO: () => ({ Zl: 1000, x: OX.boss, y: OY - 428 * OS }), emO: () => ({ Zl: 1000, x: OX.emir - 10, y: OY - 432 * OS }),
  };
  const g = 0.07;
  const BUBS = [
    { who: "em", a: LS("e1") - 0.12, b: wT("e1", "ne") - 0.04, lines: ["Šefe,", "bolestan sam."], at: 0.9 },
    { who: "em", a: wT("e1", "ne") - 0.04, b: c.split + 0.02, lines: ["Ne mogu", "danas doći."], at: LE("e1") - 0.2 },
    { who: "bo", a: LS("s1") - 0.04, b: LS("e2") - g, lines: ["Šta ti je?"], at: LE("s1") },
    { who: "em", a: LS("e2") - 0.05, b: LS("s2") - g, lines: ["Temperatura. Ne", "mogu iz kreveta."], at: LE("e2") - 0.3 },
    { who: "bo", a: LS("s2") - 0.05, b: wT("s2", "ja") - 0.04, lines: ["Ništa, lezi."], at: LS("s2") + 0.4 },
    { who: "bo", a: wT("s2", "ja") - 0.04, b: LE("s2") + 0.25, lines: ["Ja sam na", "sastanku."], at: LE("s2") - 0.2 },
    { who: "bo", a: LS("s3") - 0.05, b: LS("e3") - g, lines: ["Šta to zuji?"], at: LE("s3") },
    { who: "em", a: LS("e3") - 0.05, b: LE("e3") + 0.22, lines: ["Inhalator."], at: LE("e3") },
    { who: "em", a: LS("e4") - 0.05, b: LS("s4") - g, lines: ["A šta to", "kod vas puše?"], at: LE("e4") - 0.3 },
    { who: "bo", a: LS("s4") - 0.05, b: LE("s4") + 0.22, lines: ["Klima."], at: LE("s4") },
    { who: "ta", a: LS("t1") - 0.05, b: wT("t1", "sjedite") - 0.05, lines: ["Ljudi,", "što se zovete?"], at: LS("t1") + 0.4 },
    { who: "ta", a: wT("t1", "sjedite") - 0.05, b: LE("t1") + 0.25, lines: ["Sjedite jedan", "do drugog."], at: LE("t1") },
    { who: "bo", a: LS("s5") - 0.05, b: LS("e5") - g, lines: ["Bolestan si?"], at: LE("s5") },
    { who: "em", a: LS("e5") - 0.05, b: LS("e6") - g, lines: ["A vi na", "sastanku?"], at: LE("e5") },
    { who: "em", a: LS("e6") - 0.05, b: c.bed + 0.02, lines: ["Šta ću…"], at: LS("e6") + 0.2 },
    { who: "bo", a: LS("s6") - 0.03, b: wT("s6", "ja") - 0.04, lines: ["Znam."], at: LS("s6") + 0.3 },
    { who: "bo", a: wT("s6", "ja") - 0.04, b: c.deal, lines: ["Ja uzeo onaj", "u pola deset."], at: LE("s6") - 0.3 },
    { who: "bo", a: LS("s7") - 0.05, b: LS("e7") - g, lines: ["Ja tebe", "nisam vidio."], at: LE("s7") - 0.2 },
    { who: "em", a: LS("e7") - 0.05, b: c.back + 0.06, lines: ["Ni ja vas, šefe."], at: LE("e7") - 0.3 },
    { who: "sa", a: LS("m1") - 0.05, b: LS("s8") - g, lines: ["Šefe, kako je", "prošao sastanak?"], at: LE("m1") - 0.4 },
    { who: "boO", a: LS("s8") - 0.05, b: LS("e8") - g, lines: ["Kratko."], at: LE("s8") },
    { who: "emO", a: LS("e8") - 0.05, b: c.logoUp - 0.1, lines: ["Sa strane."], at: LE("e8") },
  ];
