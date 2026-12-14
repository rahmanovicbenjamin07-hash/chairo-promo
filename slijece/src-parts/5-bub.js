  /* ================= the SPEECH BUBBLES: centred at x 540, the tail turns to the speaker ================= */
  const hp = (k, x, y, Zl = 1000) => () => ({ Zl, x: OX[k] + x, y });
  const HEAD = {
    hr: hp("taxi", PX0, PYY - 448 * PSC, 1050), tk: hp("taxi", TX, TY - 394 * TS, 1010), tm: hp("mir", -300, 560), ts: hp("shop", HX, DY + SIT - 394, 989), mi: hp("air", MN.x, MN.y - 426 * MN.s), mb: hp("air", MN.x, MN.y - 404 * MN.s), ha: hp("air", HA.x, HA.y - 424 * HA.s),
    m4: hp("taxi", 18, PYY + 10 - 404 * 0.92, 1050),
  };
  const g = 0.07;
  const BUBS = [
    { who: "hr", a: LS("h1") - 0.1, b: wT("h1", "slijeće") - 0.04, lines: ["Na aerodrom,", "brate."], at: 0.6 },
    { who: "hr", a: wT("h1", "slijeće") - 0.04, b: LS("t1") - g, lines: ["Slijeće mi cura!"], at: LE("h1") - 0.2 },
    { who: "tk", a: LS("t1") - 0.04, b: LS("h2") - g, lines: ["Takav?"], at: LE("t1") },
    { who: "hr", a: LS("h2") - 0.04, b: c.grab - 0.04, lines: ["Kakav?"], at: LE("h2") },
    { who: "tm", a: LS("t2") - 0.04, b: LS("h3") - g, lines: ["Koliko se", "niste vidjeli?"], bot: 560, tl: 1 },
    { who: "hr", a: LS("h3") - 0.04, b: LS("t3") - g, lines: ["Šest mjeseci."], at: LE("h3") - 0.2 },
    { who: "tk", a: LS("t3") - 0.04, b: LE("t3") + 0.26, lines: ["Vidi se."], at: LE("t3") },
    { who: "tk", a: LS("t4") - 0.04, b: LS("h4") - g, lines: ["Kad slijeće?"], at: LE("t4") },
    { who: "hr", a: LS("h4") - 0.04, b: LS("t8") - g, lines: ["Za sat i po."], at: LE("h4") - 0.1 },
    { who: "tk", a: LS("t8") - 0.04, b: c.turn + 0.22, lines: ["Prvo frizer."], at: LE("t8") },
    { who: "hr", a: LS("h5") - 0.04, b: LS("t5") - g, lines: ["Gdje ću sad", "naći frizera?"], at: LE("h5") - 0.2 },
    { who: "tk", a: LS("t5") - 0.04, b: c.phIn + 0.14, lines: ["Na Chairu."], at: LE("t5") },
    { who: "ts", a: LS("t6") - 0.04, b: wT("t6", "taksimetar") - 0.05, lines: ["Polako, majstore."], at: LS("t6") + 0.6 },
    { who: "ts", a: wT("t6", "taksimetar") - 0.05, b: c.after + 0.08, lines: ["Taksimetar radi."], at: LE("t6") - 0.2 },
    { who: "mi", a: LS("m1") - 0.04, b: LS("h6") - g, lines: ["Obećaj da se", "nećeš smijati."], at: LE("m1") - 0.2 },
    { who: "ha", a: LS("h6") - 0.04, b: c.hatOff + 0.04, lines: ["Čemu?"], at: LE("h6") - 0.05 },
    { who: "mb", a: LS("m2") - 0.04, b: LE("m2") + 0.2, lines: ["Sama sam", "se šišala."], at: LE("m2") - 0.1 },
    { who: "ha", a: LS("h7") - 0.04, b: LS("m3") - 0.14, lines: ["Lijepo ti stoji."], at: LE("h7") - 0.2 },
    { who: "mb", a: LS("m3") - 0.04, b: c.home + 0.08, lines: ["Harise."], at: LE("m3") },
    { who: "tk", a: LS("t7") - 0.04, b: LS("m4") - g, lines: ["Gdje ćemo?"], at: LE("t7") },
    { who: "m4", a: LS("m4") - 0.04, b: c.us + 0.2, lines: ["Kod frizera."], at: LE("m4") - 0.1 },
  ];
