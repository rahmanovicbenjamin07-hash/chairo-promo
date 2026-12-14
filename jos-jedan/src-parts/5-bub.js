  /* ================= the SPEECH BUBBLES: centred at x 540, the tail turns to the speaker ================= */
  const hp = (k, x, y, Zl = 1000) => () => ({ Zl, x: OX[k] + x, y });
  const HEAD = {
    hh: hp("home", HK.x, HK.y - 412 * KS, 1020), ad: hp("shop", ZX, ZY - 398 * ZS), mh: hp("home", MH.x, MH.y - 412 * MH.s, 970), hd: hp("shop", DH.x, DH.y - 424 * DH.s, 980), hc: hp("shop", 0, KY - 412 * KS),
    ph: hp("shop", PHN.x + 34, PHN.y - 70, 990), dc: hp("shop", 26, 312),
  };
  const g = 0.07;
  const BUBS = [
    { who: "hh", a: LS("h1") - 0.1, b: c.s1 + 0.05, lines: ["Tata, kad", "dolaziš kući?"], at: 0.9 },
    { who: "ad", a: LS("t1") - 0.04, b: c.b1 + 0.02, lines: ["Još samo jedan,", "pa dolazim."], at: LE("t1") - 0.2 },
    { who: "hh", a: LS("h2") - 0.04, b: c.s2 + 0.05, lines: ["Tata?"], at: LE("h2") },
    { who: "ad", a: LS("t2") - 0.04, b: c.b2 + 0.02, lines: ["Još samo jedan."], at: LE("t2") - 0.1 },
    { who: "hh", a: LS("h3") - 0.04, b: c.s3 + 0.05, lines: ["Tata…"], at: LE("h3") },
    { who: "ad", a: LS("t3") - 0.04, b: c.b3 + 0.02, lines: ["Još samo jedan."], at: LE("t3") - 0.1 },
    { who: "mh", a: LS("m1") - 0.04, b: c.morn + 0.02, lines: ["Čekala te."], bot: 640, tl: 190 },
    { who: "hh", a: LS("h4") - 0.04, b: LS("m2") - g, lines: ["Mama, kako drugi", "dođu do tate?"], bot: 664 },
    { who: "mh", a: LS("m2") - 0.04, b: c.idea + 0.1, lines: ["Zakažu na Chairu."], at: LE("m2") },
    { who: "hh", a: LS("h5") - 0.04, b: c.phIn + 0.06, lines: ["Onda ću i ja."], at: LS("h5") + 0.3 },
    { who: "ad", a: LS("t4") - 0.04, b: wT("t4", "i") - 0.04, lines: ["Nova mušterija."], at: LS("t4") + 0.6 },
    { who: "ad", a: wT("t4", "i") - 0.04, b: c.wipe1 + 0.06, lines: ["I ona se", "zove Hana."], at: LE("t4") },
    { who: "ad", a: LS("t7") - 0.04, b: LS("h6") - 0.24, lines: ["Hana? Otkud ti?"], bot: 356, tl: 170 },
    { who: "hd", a: LS("h6") - 0.04, b: c.wipe2 + 0.06, lines: ["Imam termin."], at: LE("h6") },
    { who: "ad", a: LS("t8") - 0.04, b: LS("h7") - g, lines: ["Šta ćemo?"], at: LE("t8") },
    { who: "hc", a: LS("h7") - 0.04, b: wT("h7", "samo") - 0.04, lines: ["Ništa."], at: LS("h7") + 0.4 },
    { who: "hc", a: wT("h7", "samo") - 0.04, b: LE("h7") + 0.4, lines: ["Samo pola sata", "s tobom."], at: LE("h7") - 0.2 },
    { who: "ad", a: LS("t9") - 0.04, b: LS("h8") - 0.12, lines: ["A ko je", "poslije tebe?"], at: LE("t9") - 0.2 },
    { who: "hc", a: LS("h8") - 0.04, b: c.pOut, lines: ["Opet ja."], at: LE("h8") },
    { who: "ph", a: LS("c2") - 0.04, b: LS("t11") - g, lines: ["Majstore, ima", "li šta večeras?"], bot: 862 },
    { who: "dc", a: LS("t11") - 0.04, b: c.pull + 0.3, lines: ["Nema. Sve mi", "je zauzeto."], at: LS("t11") + 0.5 },
  ];
