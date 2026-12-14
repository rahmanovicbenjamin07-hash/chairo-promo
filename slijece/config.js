/* config.js: the source of truth for "Slijeće mi cura" v1 (2026-12-14). His girlfriend lands in an hour and a half, after six months. The taxi driver looks in the mirror and refuses to drive him there like that.
   Brief: BRIEF.md. World: lib/slijece2d.js (the taxi from the front, a street, the barbershop, the airport). Every time is a named cue computed from the voice. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS): the owner records / generates the real ones */
  voice: { provider: "edge", lufs: -19 },
  voices: {
    haris: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+16%", pitch: "+2Hz" },
    taksi: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+8%", pitch: "-14Hz" },
    mina: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+12%", pitch: "+8Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "h1", who: "haris", gap: 0.12, say: "Na aerodrom, brate, slijeće mi cura" },
    { id: "t1", who: "taksi", gap: 0.35, say: "Takav" },
    { id: "h2", who: "haris", gap: 0.3, say: "Kakav" },
    { id: "t2", who: "taksi", gap: 1.05, say: "Koliko se niste vidjeli" },
    { id: "h3", who: "haris", gap: 0.25, say: "Šest mjeseci" },
    { id: "t3", who: "taksi", gap: 0.25, say: "Vidi se" },
    { id: "t4", who: "taksi", gap: 0.45, say: "Kad slijeće" },
    { id: "h4", who: "haris", gap: 0.2, say: "Za sat i po" },
    { id: "t8", who: "taksi", gap: 0.18, say: "Prvo frizer" },
    { id: "h5", who: "haris", gap: 1.0, say: "Gdje ću sad naći frizera" },
    { id: "t5", who: "taksi", gap: 0.2, say: "Na Čeiru" },
    { id: "t6", who: "taksi", gap: 4.6, say: "Polako, majstore, taksimetar radi" },
    { id: "m1", who: "mina", gap: 3.4, say: "Obećaj da se nećeš smijati" },
    { id: "h6", who: "haris", gap: 0.3, say: "Čemu" },
    { id: "m2", who: "mina", gap: 1.15, say: "Sama sam se šišala" },
    { id: "h7", who: "haris", gap: 0.8, say: "Lijepo ti stoji" },
    { id: "m3", who: "mina", gap: 0.5, say: "Harise" },
    { id: "t7", who: "taksi", gap: 1.1, say: "Gdje ćemo" },
    { id: "m4", who: "mina", gap: 0.3, say: "Kod frizera" },
  ],
  maxLength: 42, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: a REAL recorded track (bossa nova, piano). It stops when he sees himself in the mirror, and again when her hat comes off ---------- */
  music: { file: "assets/audio/music.src.wav", volume: 0.27, floorDb: -36, edit: { stops: [["mirror", "turn"], ["hatOff", "home"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* 1. the taxi */
    c.look = L.s("t1") - 0.12;                          // the driver's eyes go to the mirror
    c.grab = L.e("h2") + 0.06;                          // he turns the mirror to him
    c.mirror = c.grab + 0.2;                            // PEAK 1: Haris sees himself
    c.six = L.s("t2") - 0.14;
    c.seen = L.s("t3") - 0.06;
    c.time = L.s("t4") - 0.06;
    c.turn = L.e("t8") + 0.02;                           // PEAK 2: he swings the car round
    c.turned = c.turn + 0.75;
    c.where = L.s("h5") - 0.1;
    c.phIn = L.e("t5") + 0.04;
    c.appIn = c.phIn; c.tapB = c.phIn - 0.2; c.svc = c.phIn + 0.16;
    c.tapS = c.svc + 0.56;
    c.roll = c.tapS + 0.26;
    c.stripeT = 0;
    c.tapZ = c.roll + 0.72;
    c.done = c.tapZ + 0.08;
    c.phOut = c.done + 0.62;
    /* 2. the barbershop */
    c.shelf = c.phOut + 0.06;
    c.push = c.shelf + 0.14;
    c.shelfOut = c.push + 0.72;
    c.cut = c.shelfOut + 0.3;
    c.meter = L.s("t6") - 0.1;                          // the driver on the waiting chair; the meter runs
    c.after = L.e("t6") + 0.12;                         // the cape comes off: the haircut
    c.show = c.after + 0.17;
    /* 3. the airport */
    c.air = c.after + 1.05;                             // the street rushes by, arrivals
    c.doors = c.air + 0.75;                             // the doors open
    c.her = c.doors + 0.3;
    c.hold = L.s("m1") - 0.06;
    c.hatOff = L.e("h6") + 0.08;                        // PEAK 3: the hat comes off
    c.bangs = c.hatOff + 0.26;
    c.lie = L.s("h7") - 0.06;
    c.name = L.s("m3") - 0.04;
    /* 4. the taxi again, two on the back seat */
    c.home = L.e("m3") + 0.1;
    c.ask = L.s("t7") - 0.06;
    c.same = L.s("m4") - 0.06;
    c.us = L.e("m4") + 0.1;
    c.turn2 = c.us - 0.04;                              // and he swings the car round again
    c.logoUp = c.us + 1.0;
    c.endCard = c.logoUp + 0.18;
    c.filmEnd = c.endCard + 2.3;
    c.brand = c.filmEnd;
    c.whooshes = [c.grab, c.shelf, c.air, c.home];
    c.cloths = [c.cut - 0.1, c.after];
    c.taps = [c.tapS, c.tapZ];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["grab", "tick.wav", 0.06, 0.16, 0.0],
    ["turn", "skid.mp3", 0.0, 0.16, 0.0, 0.95],
    ["push", "ting.wav", 0.06, 0.09, 0.0],
    ["push", "haptic.wav", 0.04, 0.1, 0.0],
    ["hatOff", "pop.mp3", 0.06, 0.12, 0.0],
    ["turn2", "skid.mp3", 0.0, 0.12, 0.0, 0.8],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.025, 0.0], ["cloths", "flap-light.wav", 0.12, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "KEMO" },
  push: { app: "Chairo", when: "sada", title: "Novi termin", body: "Haris · danas · 17:15" },
  lock: { date: "subota, 19. decembar", time: "16:58", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js): half past five is free */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "16:57",
    barbers: [{ name: "Kemo", sub: "Šišanje, brada", next: "Danas u 17:15", look: "leo" }],
    services: [
      { name: "Brada", sub: "20 min", price: "5 €" },
      { name: "Muško šišanje", sub: "30 min", price: "10 €" },
      { name: "Šišanje + brada", sub: "45 min", price: "15 €" },
      { name: "Dječije šišanje", sub: "30 min", price: "7 €" },
    ],
    serviceStart: 0, servicePick: 2, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 4 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "19. decembar", long: "Subota, 19. decembar", phrase: ["", "danas"] },
      { label: "Ponedjeljak", sub: "21. decembar", long: "Ponedjeljak, 21. decembar", phrase: ["u ", "ponedjeljak"] },
      { label: "Utorak", sub: "22. decembar", long: "Utorak, 22. decembar", phrase: ["u ", "utorak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 45,
    timesStart: ["17:15"], timesPick: ["17:15"], timePick: 0, endTime: "18:00",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 €",
    title: ["Kemo", " mi radi", "šišanje + bradu", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Šišanje + brada · 45 min", price: "15 €",
      rows: [["Dan", "Subota, 19. decembar"], ["Vrijeme", "17:15 – 18:00"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Kemo", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
