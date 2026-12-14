  /* ================= the SPEECH BUBBLES: centred at x 540, the tail turns to the speaker ================= */
  const hp = (x, y, Zl = 1000) => () => ({ Zl, x, y });
  const HEAD = {
    kd: hp(0, KY - 416 * KS), me: hp(ZX, ZY - 396 * ZS), tl: hp(0, DY + SIT - 448), tc: hp(0, DY + SIT - 424), ts: hp(TSW.x, TSW.y - 424 * TSW.s, 982), tb: hp(ZX, TBY - 424 * TS), mx: hp(0, DY + SIT - 428), ta: hp(ZX, ZY - 424 * ZS), os: hp(OLD.x, OLD.y - 388 * OLD.s, 982), oc: hp(0, DY + SIT - 388),
  };
  const g = 0.07;
  const BUBS = [
    { who: "kd", a: 0.02, b: LS("m1") - 0.12, lines: ["Samo ne uši!"], at: 0.7 },
    { who: "me", a: LS("m1") - 0.02, b: c.w1 + 0.08, lines: ["Ne boj se, Tarik."], at: LE("m1") },
    { who: "me", a: LS("m2") - 0.04, b: c.cal1 + 0.08, lines: ["Evo. Obje su tu."], at: LE("m2") },
    { who: "me", a: LS("m3") - 0.04, b: LS("t1") - g, lines: ["Kako ćemo, Tarik?"], at: LE("m3") },
    { who: "tl", a: LS("t1") - 0.04, b: c.w2 + 0.08, lines: ["Samo ne uši."], at: LE("t1") - 0.2 },
    { who: "tc", a: LS("t2") - 0.04, b: LS("m4") - g, lines: ["Nemam para, majstore."], at: LE("t2") - 0.2 },
    { who: "me", a: LS("m4") - 0.04, b: c.w3 + 0.08, lines: ["Eno metla."], at: LE("m4") },
    { who: "ts", a: LS("t3") - 0.04, b: LS("m5") - 0.16, lines: ["Mogu li ja probati?"], at: LE("t3") - 0.4 },
    { who: "me", a: LS("m5") + 0.02, b: c.who + 0.04, lines: ["Na kome?"], at: LE("m5") },
    { who: "me", a: LS("m6") - 0.02, b: c.w4 + 0.08, lines: ["Na meni."], at: LE("m6") },
    { who: "mx", a: LS("m7") - 0.04, b: LS("t4") - 0.12, lines: ["Odlično."], at: LE("m7") },
    { who: "tb", a: LS("t4") - 0.02, b: c.no - 0.12, lines: ["Stvarno?"], at: LE("t4") },
    { who: "mx", a: LS("m8") - 0.03, b: LS("m9") - g, lines: ["Ne."], at: LE("m8") },
    { who: "mx", a: LS("m9") - 0.04, b: c.cal2 + 0.08, lines: ["Sutra opet."], at: LE("m9") - 0.2 },
    { who: "os", a: LS("o1") - 0.04, b: LS("a1") - g, lines: ["Ima li mjesta?"], at: LE("o1") - 0.1 },
    { who: "ta", a: LS("a1") - 0.04, b: LS("o2") - g, lines: ["Imaš li termin, majstore?"], at: LE("a1") - 0.5 },
    { who: "os", a: LS("o2") - 0.04, b: LS("a2") - g, lines: ["Zar i ja?"], at: LE("o2") },
    { who: "ta", a: LS("a2") - 0.04, b: c.phIn + 0.1, lines: ["Svi. Na Chairu."], at: LE("a2") - 0.2 },
    { who: "ta", a: LS("a3") - 0.04, b: LS("o3") - 0.22, lines: ["Kako ćemo, majstore?"], at: LE("a3") - 0.3 },
    { who: "oc", a: LS("o3") - 0.02, b: c.boy + 0.02, lines: ["Samo ne uši."], at: LE("o3") },
  ];
