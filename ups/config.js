/* config.js: the source of truth for "Šta ups?" v1 (2026-12-14). His girlfriend cuts his hair at home, two hours before he meets her parents.
   Brief: BRIEF.md. World: lib/ups2d.js (one long shot: the camera slides through the walls, room to room). Every time is a named cue computed from the voice. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS): the owner records / generates the real ones */
  voice: { provider: "edge", lufs: -19 },
  voices: {
    faris: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+18%", pitch: "+8Hz" },
    ena: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+16%", pitch: "+10Hz" },
    sule: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+14%", pitch: "-14Hz" },
    mama: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+8%", pitch: "-26Hz" },      // Ena's mother
    tata: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+8%", pitch: "-22Hz" },          // Ena's father
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "e1", who: "ena", gap: 0.12, say: "Šta će ti frizer ljubavi, ja ću te ošišati" },
    { id: "e2", who: "ena", gap: 1.05, say: "Ups" },
    { id: "f1", who: "faris", gap: 0.5, say: "Šta ups" },
    { id: "e3", who: "ena", gap: 0.3, say: "Ništa, samo ne diraj pozadi" },
    { id: "f2", who: "faris", gap: 0.35, say: "Slikaj" },
    { id: "f3", who: "faris", gap: 1.65, say: "Za dva sata upoznajem tvoje roditelje" },
    { id: "e4", who: "ena", gap: 0.22, say: "Stavi kapu" },
    { id: "f4", who: "faris", gap: 0.3, say: "Na ručku" },
    { id: "f5", who: "faris", gap: 0.45, say: "Na Čeiru nađem termin za pola sata" },
    { id: "b1", who: "sule", gap: 2.15, say: "Ko ti je ovo radio" },
    { id: "f6", who: "faris", gap: 0.5, say: "Pao sam" },
    { id: "b2", who: "sule", gap: 0.4, say: "Na mašinicu" },
    { id: "e5", who: "ena", gap: 1.3, say: "Vidiš kako sam ti lijepo počela" },
    { id: "m1", who: "mama", gap: 0.95, say: "Što ti je lijepa frizura, ko te šišao" },
    { id: "e6", who: "ena", gap: 0.35, say: "Ja" },
    { id: "d1", who: "tata", gap: 1.0, say: "Možeš i mene" },
    { id: "e7", who: "ena", gap: 1.5, say: "Ups" },
    { id: "d2", who: "tata", gap: 0.45, say: "Šta ups" },
  ],
  maxLength: 42, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: a REAL recorded track. Dead stop on "Ups.", back when he sees the photo; dead stop on the second "Ups." ---------- */
  music: { file: "assets/audio/music.src.wav", volume: 0.27, floorDb: -36, edit: { stops: [["ups", "picOut"], ["ups2", "endCard"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* 1. the kitchen: she cuts his hair (PEAK 1: "Ups.") */
    c.buzz = L.e("e1") + 0.04;
    c.ups = L.s("e2") - 0.12;
    c.what = L.s("f1") - 0.05;
    c.nista = L.s("e3") - 0.05;
    /* 2. the photo of the back of his head */
    c.aim = L.s("f2") + 0.1;                           // her phone comes up behind him
    c.snap = L.e("f2") + 0.2;
    c.pic = c.snap + 0.2;                              // the photo, big
    c.picOut = L.s("f3") - 0.16;
    c.hat = L.s("e4") - 0.02;                          // the beanie comes down over it
    c.hatOn = L.e("e4") + 0.08;
    /* 3. the app; behind the phone the camera slides through the wall into the shop */
    c.find = L.s("f5") - 0.12;
    c.mres = c.find;
    c.phIn = L.w("f5", "Čeiru") - 0.26;
    c.appIn = c.phIn; c.tapB = c.phIn - 0.2; c.svc = c.phIn + 0.16;
    c.tapS = c.svc + 0.48;
    c.roll = c.tapS + 0.26;
    c.stripeT = 0;
    c.tapZ = Math.max(L.w("f5", "pola") + 0.2, c.roll + 0.62);
    c.done = c.tapZ + 0.08;
    c.phOut = c.done + 0.66;
    c.shelf = c.phOut + 0.06;
    c.push = c.shelf + 0.14;
    c.shelfOut = L.s("b1") - 0.34;
    /* 4. the barber's chair (PEAK 2: "Na mašinicu?") */
    c.lift = L.s("b1") - 0.1;                          // the beanie comes off
    c.fell = L.s("f6") - 0.1;
    c.cut = L.e("b2") + 0.3;
    c.fresh = c.cut + 0.6;
    c.took = L.s("e5") - 0.16;                         // the camera finds Ena on the waiting chair
    /* 5. lunch at her parents' */
    c.lunch = L.e("e5") + 0.1;                         // the slide starts
    c.proud = L.s("e6") - 0.08;
    c.dad = L.s("d1") - 0.42;                          // the camera finds her father
    /* 6. the last room: the opening picture again, with her father (PEAK 3) */
    c.last = L.e("d1") + 0.16;
    c.ups2 = L.s("e7") - 0.12;
    c.what2 = L.s("d2") - 0.05;
    c.us = L.e("d2") + 0.12;                           // Faris holds up his phone
    c.logoUp = c.us + 0.85;
    c.endCard = c.logoUp + 0.18;
    c.filmEnd = c.endCard + 2.3;
    c.brand = c.filmEnd;
    c.whooshes = [c.pic, c.shelf, c.shelfOut, c.lunch, c.dad, c.last];
    c.taps = [c.tapS, c.tapZ];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["buzz", "clipper-on.wav", 0.0, 0.24, 0.0, "ups"],
    ["ups", "impact-bass-1.mp3", 0.02, 0.06, 0.0, 0.6],
    ["snap", "shutter.wav", 0.0, 0.16, 0.0, 0.5],
    ["hatOn", "flap-light.wav", -0.06, 0.1, 0.0, 0.3],
    ["push", "ting.wav", 0.06, 0.09, 0.0],
    ["push", "haptic.wav", 0.04, 0.1, 0.0],
    ["lift", "flap-light.wav", 0.02, 0.1, 0.0, 0.3],
    ["cut", "clipper-on.wav", 0.0, 0.24, 0.0, "fresh"],
    ["fresh", "ting.wav", 0.06, 0.1, 0.0],
    ["last", "clipper-on.wav", 0.6, 0.24, 0.0, "ups2"],
    ["ups2", "impact-bass-1.mp3", 0.02, 0.06, 0.0, 0.6],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "SULE" },
  push: { app: "Chairo", when: "sada", title: "Novi termin", body: "Faris · danas · 12:30" },
  lock: { date: "subota, 19. decembar", time: "12:02", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js): today 12:30 is free */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "12:01",
    barbers: [{ name: "Sule", sub: "Šišanje, brada", next: "Danas u 12:30", look: "leo" }],
    services: [
      { name: "Brada", sub: "20 min", price: "5 €" },
      { name: "Muško šišanje", sub: "30 min", price: "10 €" },
      { name: "Šišanje + brada", sub: "45 min", price: "15 €" },
      { name: "Dječije šišanje", sub: "20 min", price: "7 €" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 4 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "19. decembar", long: "Subota, 19. decembar", phrase: ["", "danas"] },
      { label: "Ponedjeljak", sub: "21. decembar", long: "Ponedjeljak, 21. decembar", phrase: ["u ", "ponedjeljak"] },
      { label: "Utorak", sub: "22. decembar", long: "Utorak, 22. decembar", phrase: ["u ", "utorak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["12:30"], timesPick: ["12:30"], timePick: 0, endTime: "13:00",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Sule", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Subota, 19. decembar"], ["Vrijeme", "12:30 – 13:00"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Sule", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
