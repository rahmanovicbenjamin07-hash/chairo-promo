/* config.js: the source of truth for "Ko ja?" (2026-12-14, overnight, film 6). Brief: BRIEF.md. The world is lib/door2d.js: a door cut in half, he outside, she inside.
   Every time is a named cue computed from the voice; nothing is hard-coded in lib/. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS); the owner records the real ones */
  voice: { provider: "edge", lufs: -19, tempo: 1.0 },
  voices: {
    zena: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+14%", pitch: "+4Hz" },
    muz: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+16%", pitch: "+4Hz" },
    mali: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+14%", pitch: "+45Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "z1", who: "zena", gap: 0.16, say: "Ko je" },
    { id: "h1", who: "muz", gap: 0.16, say: "Ja" },
    { id: "z2", who: "zena", gap: 0.2, say: "Ko ja" },
    { id: "h2", who: "muz", gap: 0.18, say: "Tvoj muž" },
    { id: "z3", who: "zena", gap: 0.62, say: "Moj muž je čupav" },
    { id: "h3", who: "muz", gap: 0.85, say: "Pa ošišao sam se" },
    { id: "z4", who: "zena", gap: 0.3, say: "Dokaži" },
    { id: "z5", who: "zena", gap: 1.3, say: "Ni telefon te ne prepoznaje" },
    { id: "z6", who: "zena", gap: 0.4, say: "A moj muž nikad ne nađe termin" },
    { id: "h4", who: "muz", gap: 0.3, say: "Našao na Čeiru, danas na pauzi" },
    { id: "z7", who: "zena", gap: 1.0, say: "Dobro. Kad mi je rođendan" },
    { id: "h5", who: "muz", gap: 1.35, say: "U proljeće" },
    { id: "z8", who: "zena", gap: 0.7, say: "E, on je" },
    { id: "k1", who: "mali", gap: 0.3, say: "Tata" },
    { id: "h6", who: "muz", gap: 1.95, say: "Ko je" },
    { id: "z10", who: "zena", gap: 0.14, say: "Tvoja žena" },
    { id: "h8", who: "muz", gap: 0.4, say: "Moja žena ima kovrdže" },
    { id: "h9", who: "muz", gap: 0.34, say: "Kad mi je rođendan" },
    { id: "z11", who: "zena", gap: 0.08, say: "Dvanaestog maja, u osam i petnaest" },
    { id: "h10", who: "muz", gap: 0.75, say: "Ona je" },
    { id: "z12", who: "zena", gap: 0.85, say: "A kad je meni" },
    { id: "h11", who: "muz", gap: 1.95, say: "Znam da nije u proljeće" },
  ],
  maxLength: 42, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: REAL recorded tracks only ---------- */
  music: { file: "assets/audio/music-funk.wav", volume: 0.27, floorDb: -36,
    edit: { stops: [["mstop", "mres"], ["mstop2", "mres2"], ["mstop3", "mres3"], ["mstop4", "mres4"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    c.knock = 0.02;
    c.peep = L.e("h2") + 0.1;                          // her eye at the peephole: a stranger
    c.photo = L.s("z3") + 0.3;               // the family photo: her husband
    c.mstop = c.photo; c.mres = L.s("h3") - 0.1;
    c.back = L.s("h3") - 0.3;
    c.prove = L.e("z4") + 0.06;                        // the peephole again: his phone
    c.face = c.prove + 0.5;                            // it doesn't know him
    c.wife1 = L.s("z5") - 0.16;
    c.both = L.s("z6") - 0.16;
    c.him1 = L.s("h4") - 0.14;
    c.phIn = L.w("h4", "danas") - 0.08; c.appIn = c.phIn;
    c.tapB = c.phIn - 1.5; c.svc = c.phIn - 1.2; c.tapS = c.phIn - 0.6;
    c.roll = c.phIn + 0.2; c.stripeT = c.roll + 0.1;
    c.tapZ = Math.max(L.e("h4") - 0.1, c.phIn + 1.0); c.done = c.tapZ + 0.08; c.phOut = c.done + 0.66; c.back2 = c.phOut + 0.02;
    c.test = c.phOut + 0.04;                           // two strips: she asks, he sweats
    c.mstop2 = L.e("z7") + 0.04;
    c.sweat = L.e("z7") + 0.1;
    c.mres2 = L.e("z8") + 0.06;
    c.it = L.s("z8") - 0.3;                            // both again
    c.open = L.e("z8") + 0.04;                         // the door
    c.day2 = L.s("h6") - 1.45; c.swap = c.day2 + 0.42;  // the family photo: the old one changes into a new one
    c.knock2 = L.s("h6") - 0.5;                        // another day, the other way round
    c.peep2 = L.e("z10") + 0.1;                        // now he is at the peephole
    c.test2 = L.s("h9") - 0.2;                         // the two strips again, swapped
    c.mstop3 = L.e("z11") + 0.02;
    c.it2 = L.s("h10") - 0.2;
    c.mres3 = L.e("h10") + 0.04;
    c.open2 = L.e("h10") + 0.06;
    c.meni = L.s("z12") - 0.12;
    c.mstop4 = L.e("z12") + 0.02;
    c.him3 = L.e("z12") + 0.08;                        // his face
    c.slam = L.s("h11") - 0.36;                        // he closes the door, slowly; the last line comes through it
    c.mres4 = L.e("h11") + 0.06;
    c.logoUp = L.e("h11") + 0.62;
    c.endCard = c.logoUp + 0.18; c.filmEnd = c.endCard + 2.3; c.brand = c.filmEnd;
    c.whooshes = [c.back, c.wife1, c.test, c.day2, c.test2];
    c.taps = [c.tapZ];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["knock", "thud.wav", 0.0, 0.2, 0.0, 0.2], ["knock", "thud.wav", 0.15, 0.2, 0.0, 0.3],
    ["peep", "pop.mp3", 0.0, 0.12, 0.0],
    ["prove", "flap-short.wav", 0.0, 0.1, 0.0, 0.3],
    ["face", "wrong.wav", 0.0, 0.09, 0.0, 0.6],
    ["open", "click-soft.mp3", -0.04, 0.14, 0.0], ["open2", "click-soft.mp3", -0.04, 0.14, 0.0],
    ["swap", "pop.mp3", 0.0, 0.14, 0.0], ["knock2", "thud.wav", 0.24, 0.18, 0.0, 0.2], ["knock2", "thud.wav", 0.38, 0.18, 0.0, 0.3],
    ["peep2", "pop.mp3", 0.0, 0.12, 0.0],
    ["slam", "click-soft.mp3", -0.02, 0.2, 0.0],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.05, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  lock: { date: "četvrtak, 17. decembar", time: "12:08", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js), on his phone in the lunch break: today, half past twelve */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "12:08",
    barbers: [{ name: "Adi", sub: "Šišanje, brada", next: "Danas u 12:30", look: "leo" }],
    services: [
      { name: "Brada", sub: "20 min", price: "5 €" },
      { name: "Muško šišanje", sub: "30 min", price: "10 €" },
      { name: "Šišanje + brada", sub: "45 min", price: "15 €" },
      { name: "Dječije šišanje", sub: "20 min", price: "7 €" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 4 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "17. decembar", long: "Četvrtak, 17. decembar", phrase: ["", "danas"] },
      { label: "Sutra", sub: "18. decembar", long: "Petak, 18. decembar", phrase: ["", "sutra"] },
      { label: "Ponedjeljak", sub: "21. decembar", long: "Ponedjeljak, 21. decembar", phrase: ["u ", "ponedjeljak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["12:30", "13:00", "16:30"], timesPick: ["12:30", "13:00", "16:30"], timePick: 0, endTime: "13:00",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Adi", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Četvrtak, 17. decembar"], ["Vrijeme", "12:30 – 13:00"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Kod Adija", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
