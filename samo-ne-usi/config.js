/* config.js: the source of truth for "Samo ne uši" v1 (2026-12-14). One barber chair, 22 years: the boy who was afraid for his ears becomes the barber, and the old barber books an appointment with him.
   Brief: BRIEF.md. World: lib/usi2d.js (one shop, three years: 2004, 2014, 2026). Every time is a named cue computed from the voice. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS): the owner records / generates the real ones */
  voice: { provider: "edge", lufs: -19 },
  voices: {
    kid: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+14%", pitch: "+50Hz" },
    meho: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+6%", pitch: "-12Hz" },
    teen: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+16%", pitch: "+22Hz" },
    tarik: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+12%", pitch: "-2Hz" },
    old: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "-4%", pitch: "-22Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    /* 2004 */
    { id: "k1", who: "kid", gap: 0.12, say: "Samo ne uši" },
    { id: "m1", who: "meho", gap: 0.3, say: "Ne boj se, Tarik" },
    { id: "m2", who: "meho", gap: 1.05, say: "Evo, obje su tu" },
    /* 2014 */
    { id: "m3", who: "meho", gap: 1.75, say: "Kako ćemo, Tarik" },
    { id: "t1", who: "teen", gap: 0.25, say: "Samo ne uši" },
    { id: "t2", who: "teen", gap: 0.95, say: "Nemam para, majstore" },
    { id: "m4", who: "meho", gap: 0.35, say: "Eno metla" },
    { id: "t3", who: "teen", gap: 1.2, say: "Mogu li ja probati" },
    { id: "m5", who: "meho", gap: 0.25, say: "Na kome" },
    { id: "m6", who: "meho", gap: 1.25, say: "Na meni" },
    { id: "m7", who: "meho", gap: 1.5, say: "Odlično" },
    { id: "t4", who: "teen", gap: 0.3, say: "Stvarno" },
    { id: "m8", who: "meho", gap: 0.45, say: "Ne" },
    { id: "m9", who: "meho", gap: 0.4, say: "Sutra opet" },
    /* 2026 */
    { id: "o1", who: "old", gap: 2.0, say: "Ima li mjesta" },
    { id: "a1", who: "tarik", gap: 0.25, say: "Imaš li termin, majstore" },
    { id: "o2", who: "old", gap: 0.35, say: "Zar i ja" },
    { id: "a2", who: "tarik", gap: 0.25, say: "Svi, na Čeiru" },
    { id: "a3", who: "tarik", gap: 4.35, say: "Kako ćemo, majstore" },
    { id: "o3", who: "old", gap: 0.45, say: "Samo ne uši" },
  ],
  maxLength: 50, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: a REAL recorded track (calm jazz, trumpet). It stops when Meho sees what the boy did to his hair, and again for the last "Samo ne uši" ---------- */
  music: { file: "assets/audio/music.src.wav", volume: 0.34, floorDb: -36, edit: { stops: [["w4", "cal2"], ["w5", "boy"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* 2004: the boy */
    c.w1 = L.e("m1") + 0.16;                            // the cape: his first haircut
    c.ears = L.s("m2") + 0.3;                           // he lets go of his ears
    c.cal1 = L.e("m2") + 0.16;                          // into the calendar: ten years
    c.back1 = c.cal1 + 1.1;
    /* 2014: sixteen */
    c.w2 = L.e("t1") + 0.12;
    c.broom = L.s("m4") - 0.1;
    c.w3 = L.e("m4") + 0.22;
    c.who = L.e("m5") + 0.1;                            // the customer covers his head
    c.me = L.s("m6") - 0.2;
    c.w4 = L.e("m6") + 0.2;                             // PEAK: what he did to his own teacher
    c.see = c.w4 + 0.6;
    c.no = L.s("m8") - 0.06;
    c.cal2 = L.e("m9") + 0.2;                           // into the calendar: twelve years
    c.back2 = c.cal2 + 1.25;
    /* 2026 */
    c.in = L.s("o1") - 0.5;
    c.phIn = L.e("a2") + 0.04;
    c.appIn = c.phIn; c.tapB = c.phIn - 0.2; c.svc = c.phIn + 0.16;
    c.tapS = c.svc + 0.56;
    c.roll = c.tapS + 0.26;
    c.stripeT = 0;
    c.tapZ = c.roll + 0.72;
    c.done = c.tapZ + 0.08;
    c.phOut = c.done + 0.62;
    c.shelf = c.phOut + 0.06;
    c.push = c.shelf + 0.14;
    c.shelfOut = c.push + 0.72;
    c.w5 = c.shelfOut + 0.26;
    c.boy = L.e("o3") + 0.5;                            // and on the chair by the door, the next one
    c.us = c.boy;
    c.logoUp = c.boy + 1.45;
    c.endCard = c.logoUp + 0.18;
    c.filmEnd = c.endCard + 2.3;
    c.brand = c.filmEnd;
    c.whooshes = [c.cal1, c.cal2, c.shelf];
    c.cloths = [c.w1, c.w2, c.w3, c.w4, c.w5];
    c.taps = [c.tapS, c.tapZ];
    c.pages = [c.cal1 + 0.42, c.cal1 + 0.56, c.cal1 + 0.7, c.cal1 + 0.84, c.cal2 + 0.42, c.cal2 + 0.56, c.cal2 + 0.7, c.cal2 + 0.84, c.cal2 + 0.98];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["who", "pop.mp3", 0.06, 0.1, 0.0],
    ["in", "door-bell.mp3", 0.0, 0.07, 0.0, 1.2],
    ["push", "ting.wav", 0.06, 0.09, 0.0],
    ["push", "haptic.wav", 0.04, 0.1, 0.0],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.025, 0.0], ["cloths", "flap-light.wav", 0.12, 0.0], ["pages", "flap-short.wav", 0.05, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "MEHO" },
  push: { app: "Chairo", when: "sada", title: "Novi termin", body: "Meho · danas · 10:00" },
  lock: { date: "subota, 19. decembar", time: "09:54", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js): half past five is free */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "09:53",
    barbers: [{ name: "Tarik", sub: "Šišanje, brada", next: "Danas u 10:00", look: "leo" }],
    services: [
      { name: "Brada", sub: "20 min", price: "5 €" },
      { name: "Muško šišanje", sub: "30 min", price: "10 €" },
      { name: "Šišanje + brada", sub: "45 min", price: "15 €" },
      { name: "Dječije šišanje", sub: "30 min", price: "7 €" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 4 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "19. decembar", long: "Subota, 19. decembar", phrase: ["", "danas"] },
      { label: "Ponedjeljak", sub: "21. decembar", long: "Ponedjeljak, 21. decembar", phrase: ["u ", "ponedjeljak"] },
      { label: "Utorak", sub: "22. decembar", long: "Utorak, 22. decembar", phrase: ["u ", "utorak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["10:00"], timesPick: ["10:00"], timePick: 0, endTime: "10:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Tarik", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Subota, 19. decembar"], ["Vrijeme", "10:00 – 10:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Tarik", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
