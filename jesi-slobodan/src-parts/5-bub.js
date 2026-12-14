  /* ================= the SPEECH BUBBLES: centred at x 540, the tail turns to the speaker ================= */
  const hd = (id, Zl = 1000) => () => { const h = HEADP[id] || { x: 0, y: -200 }; return { Zl, x: h.x, y: h.y }; };
  const HEAD = { l1: hd("lej1"), a1: hd("adi1"), w: () => ({ Zl: 1300, x: 60, y: -800 }), w2: () => ({ Zl: 1300, x: 60, y: -700 }), l2: hd("lej2"), a2: hd("adi2"), ab: hd("adiB") };
  const wT2 = wT("l7", "A njegov");                   // the second half of her line
  const g = 0.07, BY = 640;                                     // the bottom of the bubbles at the table: above both heads
  const BUBS = [
    { who: "l1", a: LS("l1") - 0.04, b: LS("a1") - g, lines: ["Ko je Vanja?"], bot: BY },
    { who: "a1", a: LS("a1") - 0.04, b: c.va - 0.1, lines: ["Klijent."], bot: BY },
    { who: "l1", a: LS("l2") - 0.04, b: LS("a2") - g, lines: ["A Saša?"], bot: BY },
    { who: "a1", a: LS("a2") - 0.04, b: c.sa - 0.1, lines: ["I Saša je klijent."], bot: BY },
    { who: "l1", a: LS("l3") - 0.04, b: LS("a3") - g, lines: ["Koliko ih imaš?"], bot: BY },
    { who: "a1", a: LS("a3") - 0.02, b: LS("l4") - 0.08, lines: ["Dvjesto."], bot: BY },
    { who: "l1", a: LS("l4") - 0.02, b: LS("a4") - g, lines: ["Dvjesto?!"], bot: BY - 60 },
    { who: "a1", a: LS("a4") - 0.02, b: LS("l5") - g, lines: ["Frizer sam!"], bot: BY + 60 },
    { who: "l1", a: LS("l5") - 0.02, b: c.up + 0.16, lines: ["Naravno."], bot: BY + 60 },
    { who: "w", a: LS("w1") - 0.04, b: LS("l6") - g, lines: ["Izvini, jesi", "slobodan sutra?"], bot: 420 },
    { who: "l1", a: LS("l6") - 0.04, b: c.tray + 0.02, lines: ["I on?!"], bot: 420, tl: 210 },
    { who: "w2", a: LS("w2") - 0.02, b: c.sit + 0.1, lines: ["Za šišanje."], bot: 400 },
    { who: "a1", a: LS("a5") - 0.04, b: c.bed - 0.1, lines: ["Pišu mi i u tri", "ujutro."], bot: BY },
    { who: "ab", a: c.bed + 0.06, b: c.bedOut - 0.1, lines: ["Pišu mi i u tri", "ujutro."], bot: BY + 10 },
    { who: "l1", a: LS("l7") - 0.02, b: wT2 - 0.06, lines: ["Moj brat zakaže", "na Chairu."], bot: BY },
    { who: "l1", a: wT2 - 0.02, b: c.phIn - 0.08, lines: ["A njegov frizer", "večera."], bot: BY },
    { who: "a2", a: LS("a6") - 0.04, b: c.push - 0.04, lines: ["Sedam dana mi", "niko nije pisao."], bot: BY },
    { who: "cap", a: LS("a7") - 0.04, b: LS("a7") + 0.42, lines: ["A ti?"], bot: 960 },
    { who: "cap", a: LS("a7") + 0.46, b: c.lift - 0.3, lines: ["Jesi slobodna", "sutra?"], bot: 1010 },
    { who: "l2", a: LS("l8") - 0.04, b: c.logoUp + 0.06, lines: ["Zakaži."], bot: 470 },
  ];
