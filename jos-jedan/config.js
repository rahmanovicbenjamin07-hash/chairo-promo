/* config.js: the source of truth for "Još samo jedan" v1 (2026-12-14). A barber keeps saying "još samo jedan"; his daughter books a time with him, just to sit with her dad.
   Brief: BRIEF.md. World: lib/jedan2d.js (shop and home next to each other, one camera, the barber's cape wipes the time away). Every time is a named cue computed from the voice. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS): the owner records / generates the real ones */
  voice: { provider: "edge", lufs: -19 },
  voices: {
    hana: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+8%", pitch: "+70Hz" },       // a real child is best
    adi: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+12%", pitch: "-4Hz" },
    mama: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+8%", pitch: "-14Hz" },
    klijent: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+12%", pitch: "-8Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "h1", who: "hana", gap: 0.12, say: "Tata, kad dolaziš kući" },
    { id: "t1", who: "adi", gap: 0.42, say: "Još samo jedan, pa dolazim" },
    { id: "h2", who: "hana", gap: 0.48, say: "Tata" },
    { id: "t2", who: "adi", gap: 0.38, say: "Još samo jedan" },
    { id: "h3", who: "hana", gap: 0.5, say: "Tata" },
    { id: "t3", who: "adi", gap: 0.38, say: "Još samo jedan" },
    { id: "m1", who: "mama", gap: 1.25, say: "Čekala te" },
    { id: "h4", who: "hana", gap: 1.15, say: "Mama, kako drugi dođu do tate" },
    { id: "m2", who: "mama", gap: 0.25, say: "Zakažu na Čeiru" },
    { id: "h5", who: "hana", gap: 0.5, say: "Onda ću i ja" },
    { id: "t4", who: "adi", gap: 3.3, say: "Nova mušterija, i ona se zove Hana" },
    { id: "t7", who: "adi", gap: 2.2, say: "Hana, otkud ti" },
    { id: "h6", who: "hana", gap: 0.4, say: "Imam termin" },
    { id: "t8", who: "adi", gap: 0.75, say: "Šta ćemo" },
    { id: "h7", who: "hana", gap: 0.35, say: "Ništa, samo pola sata s tobom" },
    { id: "t9", who: "adi", gap: 1.2, say: "A ko je poslije tebe" },
    { id: "h8", who: "hana", gap: 0.3, say: "Opet ja" },
    { id: "c2", who: "klijent", gap: 1.95, say: "Majstore, ima li šta večeras" },
    { id: "t11", who: "adi", gap: 0.4, say: "Nema, sve mi je zauzeto" },
  ],
  maxLength: 42, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: a REAL recorded track (a guitar and a trumpet). It stops when she falls asleep, and again when she stands at the door ---------- */
  music: { file: "assets/audio/music.src.wav", volume: 0.27, floorDb: -36, edit: { stops: [["b3", "idea"], ["door", "melt"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* 1. the phone calls: home <-> shop, three evenings in one (PEAK 1: she falls asleep) */
    c.s1 = L.e("h1") + 0.02; c.b1 = L.e("t1") + 0.06;          // sN = the slide to the shop, bN = back home
    c.s2 = L.e("h2") + 0.02; c.b2 = L.e("t2") + 0.06;
    c.s3 = L.e("h3") + 0.02; c.b3 = L.e("t3") + 0.06;
    c.home = c.b3 + 0.5;                               // he comes in, with snow on his hat
    /* 2. the next morning */
    c.morn = L.e("m1") + 0.06;                         // up to the window: the sun comes up, and down again
    c.idea = L.e("m2") + 0.04;
    c.find = L.s("h5") - 0.1;
    c.phIn = L.s("h5") + 0.42;
    c.appIn = c.phIn; c.tapB = c.phIn - 0.2; c.svc = c.phIn + 0.16;
    c.tapS = c.svc + 0.56;
    c.roll = c.tapS + 0.26;
    c.stripeT = 0;
    c.tapZ = c.roll + 0.72;
    c.done = c.tapZ + 0.08;
    c.phOut = c.done + 0.62;
    c.shelf = c.phOut + 0.06;
    c.push = c.shelf + 0.14;
    c.shelfOut = L.s("t4") - 0.3;
    /* 3. the shop: "I moja se zove Hana." */
    c.mine = L.w("t4", "ona") - 0.05;
    c.wipe1 = L.e("t4") + 0.12;                         // the cape whips across: it is half past five
    c.call = c.wipe1 + 0.3;
    c.bell = c.wipe1 + 0.5;
    c.door = c.bell + 0.1;                             // the camera goes to the door, then down to her (PEAK 2)
    c.low = c.door + 0.4;
    c.know = L.s("t7") - 0.06;
    c.term = L.s("h6") - 0.06;
    c.wipe2 = L.e("h6") + 0.16;                        // the cape lands on her
    c.half = L.s("h7") - 0.06;
    c.melt = L.e("h7") + 0.1;
    c.p1 = L.s("h8") + 0.06; c.p2 = c.p1 + 0.26; c.p3 = c.p2 + 0.26;   // her other bookings pop up (PEAK 3)
    c.pOut = c.p3 + 0.72;
    c.wipe3 = c.pOut + 0.02;                           // now he is in the chair
    c.out = c.wipe3 + 0.26;
    c.ring = L.s("c2") - 0.34;
    c.full = L.s("t11") - 0.06;
    c.pull = L.e("t11") - 0.4;                          // the camera goes out through the window, into the snow
    c.us = L.e("t11") + 0.1;
    c.logoUp = c.us + 0.85;
    c.endCard = c.logoUp + 0.18;
    c.filmEnd = c.endCard + 2.3;
    c.brand = c.filmEnd;
    c.whooshes = [c.s1, c.b1, c.s2, c.b2, c.s3, c.b3, c.shelf, c.shelfOut];
    c.cloths = [c.wipe1, c.wipe2, c.wipe3];
    c.taps = [c.tapS, c.tapZ];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["push", "ting.wav", 0.06, 0.09, 0.0],
    ["push", "haptic.wav", 0.04, 0.1, 0.0],
    ["bell", "door-bell.mp3", 0.0, 0.12, 0.0, 1.4],
    ["p1", "ting.wav", 0.04, 0.08, 0.0],
    ["p2", "ting.wav", 0.04, 0.08, 0.0],
    ["p3", "ting.wav", 0.04, 0.08, 0.0],
    ["ring", "ring.wav", 0.0, 0.08, 0.0, 0.5],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.025, 0.0], ["cloths", "flap-light.wav", 0.12, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "ADI" },
  push: { app: "Chairo", when: "sada", title: "Novi termin", body: "Hana · danas · 17:30" },
  lock: { date: "subota, 19. decembar", time: "09:13", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js): half past five is free */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "09:12",
    barbers: [{ name: "Adi", sub: "Šišanje, brada", next: "Danas u 17:30", look: "leo" }],
    services: [
      { name: "Brada", sub: "20 min", price: "5 €" },
      { name: "Muško šišanje", sub: "30 min", price: "10 €" },
      { name: "Šišanje + brada", sub: "45 min", price: "15 €" },
      { name: "Dječije šišanje", sub: "30 min", price: "7 €" },
    ],
    serviceStart: 0, servicePick: 3, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 4 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "19. decembar", long: "Subota, 19. decembar", phrase: ["", "danas"] },
      { label: "Ponedjeljak", sub: "21. decembar", long: "Ponedjeljak, 21. decembar", phrase: ["u ", "ponedjeljak"] },
      { label: "Utorak", sub: "22. decembar", long: "Utorak, 22. decembar", phrase: ["u ", "utorak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["17:30"], timesPick: ["17:30"], timePick: 0, endTime: "18:00",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 7 €",
    title: ["Adi", " mi radi", "dječije šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Dječije šišanje · 30 min", price: "7 €",
      rows: [["Dan", "Subota, 19. decembar"], ["Vrijeme", "17:30 – 18:00"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Adi", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
