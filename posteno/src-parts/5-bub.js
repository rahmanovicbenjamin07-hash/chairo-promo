  /* ================= the SPEECH BUBBLES: centred at x 540, the tail turns to the speaker ================= */
  const HEAD = {
    dad: () => ({ Zl: 1000, x: 0, y: 262 }), brc: () => ({ Zl: 1000, x: ZX, y: ZY - 384 * ZS }), sen: () => ({ Zl: HZl, x: HX, y: 306 }),
    dS: () => ({ Zl: 1000, x: DS.x + 10, y: DS.y - 396 * DS.s }), sS: () => ({ Zl: 1000, x: SS.x - 10, y: SS.y - 396 * SS.s }),
    sB: () => ({ Zl: 1000, x: BX, y: 690 - 400 }), bk: () => ({ Zl: 1000, x: BB.x, y: BB.y - 434 * BB.s }),
  };
  const g = 0.07;
  const BUBS = [
    { who: "dad", a: LS("d1") - 0.12, b: wT("d1", "da") - 0.04, lines: ["Majstore,", "sredi me…"], at: 0.7 },
    { who: "dad", a: wT("d1", "da") - 0.04, b: c.two + 0.02, lines: ["da izgledam", "pošteno."], at: c.shades },
    { who: "brc", a: LS("b1") - 0.03, b: c.car - 0.12, lines: ["Šta prodaješ?"], at: LE("b1") - 0.2 },
    { who: "offL", a: c.dash + 0.08, b: c.back - 0.04, lines: ["Prešao", "pola miliona."], bot: 1500 },
    { who: "offL", a: c.back - 0.04, b: c.shop2, lines: ["Ja vratio na", "sto pedeset."], bot: 1500 },
    { who: "brc", a: LS("b2") - 0.04, b: LS("d3") - g, lines: ["I ko to kupuje?"], at: LE("b2") },
    { who: "dad", a: LS("d3") - 0.05, b: c.pan + 0.04, lines: ["Neki Senad."], at: LS("d3") + 0.1 },
    { who: "dad", a: LS("d4") - 0.04, b: c.ring, lines: ["Evo, zovem ga."], at: LE("d4") },
    { who: "sen", a: LS("s1") - 0.04, b: LS("d5") - g, lines: ["Halo?"], at: LE("s1") },
    { who: "dad", a: LS("d5") - 0.05, b: LS("s2") - g, lines: ["Senade,", "gdje ste?"], at: LE("d5") },
    { who: "sen", a: LS("s2") - 0.05, b: c.bus - 0.1, lines: ["Kraj vas."], at: LE("s2") + 0.4 },
    { who: "sB", a: LS("s3") - 0.04, b: c.phIn + 0.02, lines: ["Došao sam ranije."], at: LS("s3") + 0.5 },
    { who: "sen", a: LS("s4") - 0.05, b: LS("d6") - 0.16, lines: ["Koliko je", "ono prešao?"], at: LE("s4") },
    { who: "dad", a: LS("d6") - 0.05, b: c.buzz + 0.2, lines: ["Sto…"], at: LS("d6") + 0.2 },
    { who: "dad", a: c.buzz + 0.2, b: c.truth, lines: ["dvjesto…"], at: c.truth - 0.1 },
    { who: "dad", a: c.truth, b: c.street + 0.02, lines: ["Pola miliona."], at: c.truth + 0.5 },
    { who: "sS", a: LS("s5") - 0.05, b: wT("s5", "ja") - 0.04, lines: ["Vi vratili", "kilometre."], at: LS("s5") + 0.5 },
    { who: "sS", a: wT("s5", "ja") - 0.04, b: LE("s5") + 0.4, lines: ["Ja ću vratiti", "cijenu."], at: c.cross + 0.1 },
    { who: "dS", a: LS("d7") - 0.05, b: LS("s6") - g, lines: ["A kako ću", "ja kući?"], at: LE("d7") },
    { who: "sS", a: LS("s6") - 0.05, b: wT("s6", "autobus") - 0.04, lines: ["Evo moja karta."], at: LS("s6") + 0.5 },
    { who: "sS", a: wT("s6", "autobus") - 0.04, b: wT("s6", "nemojte") - 0.04, lines: ["Autobus u šest."], at: wT("s6", "nemojte") - 0.2 },
    { who: "sS", a: wT("s6", "nemojte") - 0.04, b: c.stop + 0.02, lines: ["Nemojte kasniti."], at: LE("s6") },
    { who: "bk", a: LS("n1") - 0.05, b: c.us + 0.16, lines: ["Sinko, baš", "pošteno izgledaš."], at: LE("n1") - 0.2 },
  ];
