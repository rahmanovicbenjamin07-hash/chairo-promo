/* config.js: the source of truth for "Deset godina" v1 (2026-12-14). The terrible photo on the ID card, ten years long. Today it expires.
   Brief: BRIEF.md. World: lib/deset2d.js (the road, the card, the photo, the shop, the counter). Every time is a named cue computed from the voice. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS): the owner records / generates the real ones */
  voice: { provider: "edge", lufs: -19 },
  voices: {
    alen: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+18%", pitch: "+10Hz" },
    cop: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+12%", pitch: "-22Hz" },
    vedo: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+16%", pitch: "+16Hz" },
    teta: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+12%", pitch: "-16Hz" },     // the lady at the counter
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "p1", who: "cop", gap: 0.14, say: "Ovo ste vi" },
    { id: "h1", who: "alen", gap: 0.5, say: "Nažalost" },
    { id: "p2", who: "cop", gap: 0.25, say: "Kolega, dođi da vidiš" },
    { id: "h2", who: "alen", gap: 1.0, say: "Taj dan nisam našao frizera, i tako izgledam deset godina" },
    { id: "p3", who: "cop", gap: 0.45, say: "Pa ovo danas ističe" },
    { id: "h3", who: "alen", gap: 0.2, say: "Znam, slikam se u četiri" },
    { id: "p4", who: "cop", gap: 0.55, say: "Takvi" },
    { id: "h4", who: "alen", gap: 0.9, say: "Na Čeiru nađem termin u tri" },
    { id: "b1", who: "vedo", gap: 2.1, say: "Šta ćemo" },
    { id: "h5", who: "alen", gap: 0.2, say: "Nešto za deset godina" },
    { id: "k1", who: "teta", gap: 2.0, say: "Ne mrdajte, tri, dva" },
    { id: "h6", who: "alen", gap: 0.25, say: "Apćiha" },
    { id: "h7", who: "alen", gap: 1.3, say: "Može još jednom" },
    { id: "k2", who: "teta", gap: 0.3, say: "Može, za deset godina" },
    { id: "p5", who: "cop", gap: 0.9, say: "Ovo ste vi" },
    { id: "h8", who: "alen", gap: 0.3, say: "Nažalost" },
    { id: "p6", who: "cop", gap: 0.35, say: "Frizura vam je odlična" },
  ],
  maxLength: 42, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: a REAL recorded track. Dead stop on "Takvi?", back for the app; silent for the photo, back on the road ---------- */
  music: { file: "assets/audio/music.src.wav", volume: 0.27, floorDb: -36, edit: { stops: [["like", "mres"], ["photo", "mres2"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* 1. the card, then the man: the same hair (PEAK 1) */
    c.road = L.e("p1") + 0.12;
    c.call = L.s("p2") - 0.1;
    c.laugh = L.e("p2") + 0.02;                        // the colleague pops up, both laugh
    /* 2. into the photo: ten years ago, the flash */
    c.card = L.s("h2") - 0.2;
    c.dive = c.card + 0.16;
    c.diveE = c.dive + 0.62;
    c.snap0 = L.e("h2") > 0 ? L.w("h2", "frizera") + 0.42 : 0;
    c.out0 = L.w("h2", "izgledam") - 0.06;
    c.exp = L.s("p3") - 0.1;                           // the date: today
    c.four = L.s("h3") - 0.1;
    /* 3. "Takvi?" (PEAK 2) */
    c.like = L.s("p4") - 0.16;
    c.boing = L.e("p4") + 0.12;
    c.find = L.s("h4") - 0.12;
    c.mres = c.find;
    c.phIn = L.w("h4", "Čeiru") - 0.26;
    c.appIn = c.phIn; c.tapB = c.phIn - 0.2; c.svc = c.phIn + 0.16;
    c.tapS = c.svc + 0.48;
    c.roll = c.tapS + 0.26;
    c.stripeT = 0;
    c.tapZ = Math.max(L.w("h4", "tri") + 0.12, c.roll + 0.62);
    c.done = c.tapZ + 0.08;
    c.phOut = c.done + 0.66;
    c.shelf = c.phOut + 0.06;
    c.push = c.shelf + 0.14;
    c.shelfOut = L.s("b1") - 0.16;
    /* 4. the haircut */
    c.shop = c.shelfOut;
    c.cut = L.e("h5") + 0.1;                           // the clipper, then the new hair
    c.fresh = c.cut + 0.6;
    c.photo = L.s("k1") - 0.3;
    /* 5. the photo: one hair on the nose (PEAK 3) */
    c.hair = L.w("k1", "tri") - 0.3;                   // one cut hair comes down
    c.nose = L.w("k1", "dva") + 0.06;
    c.snap = L.s("h6") + 0.26;
    c.card2 = c.snap + 0.34;                           // the frozen photo flies out: the new card
    c.count = L.s("h7") - 0.3;
    c.stamp = L.s("k2") - 0.06;
    /* 6. the same policeman, the same evening */
    c.road2 = L.s("p5") - 0.5;
    c.mres2 = c.road2;
    c.sorry = L.s("h8") - 0.1;
    c.nice = L.s("p6") - 0.1;
    c.us = L.e("p6") + 0.18;
    c.logoUp = c.us + 0.5;
    c.endCard = c.logoUp + 0.18;
    c.filmEnd = c.endCard + 2.3;
    c.brand = c.filmEnd;
    c.whooshes = [c.road, c.dive, c.out0, c.shelf, c.photo, c.card2, c.road2];
    c.taps = [c.tapS, c.tapZ];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["laugh", "pop.mp3", 0.0, 0.09, 0.0],
    ["snap0", "shutter.wav", 0.0, 0.16, 0.0, 0.5],
    ["exp", "tick.wav", 0.1, 0.12, 0.0],
    ["like", "impact-bass-1.mp3", 0.1, 0.06, 0.0, 0.6],
    ["boing", "flap-light.wav", 0.0, 0.1, 0.0, 0.3],
    ["push", "ting.wav", 0.06, 0.09, 0.0],
    ["push", "haptic.wav", 0.04, 0.1, 0.0],
    ["cut", "clipper-on.wav", 0.0, 0.26, 0.0, "fresh"],
    ["fresh", "ting.wav", 0.06, 0.1, 0.0],
    ["snap", "shutter.wav", 0.0, 0.18, 0.0, 0.5],
    ["stamp", "thud.wav", 0.0, 0.14, 0.0],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "VEDO" },
  push: { app: "Chairo", when: "sada", title: "Novi termin", body: "Alen · danas · 15:00" },
  lock: { date: "ponedjeljak, 14. decembar", time: "14:21", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js): today only 15:00 is left */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "14:20",
    barbers: [{ name: "Vedo", sub: "Šišanje, brada", next: "Danas u 15:00", look: "leo" }],
    services: [
      { name: "Brada", sub: "20 min", price: "5 €" },
      { name: "Muško šišanje", sub: "30 min", price: "10 €" },
      { name: "Šišanje + brada", sub: "45 min", price: "15 €" },
      { name: "Dječije šišanje", sub: "20 min", price: "7 €" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 4 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "14. decembar", long: "Ponedjeljak, 14. decembar", phrase: ["", "danas"] },
      { label: "Utorak", sub: "15. decembar", long: "Utorak, 15. decembar", phrase: ["u ", "utorak"] },
      { label: "Srijeda", sub: "16. decembar", long: "Srijeda, 16. decembar", phrase: ["u ", "srijedu"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["15:00"], timesPick: ["15:00"], timePick: 0, endTime: "15:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Vedo", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Ponedjeljak, 14. decembar"], ["Vrijeme", "15:00 – 15:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Vedo", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
