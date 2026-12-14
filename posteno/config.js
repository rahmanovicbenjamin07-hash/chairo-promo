/* config.js: the source of truth for "Da izgledam pošteno" v1 (2026-12-14). Dado turned back the kilometres on his Golf and brags about it to
   his barber; the buyer sits on the next chair. Brief: BRIEF.md. World: lib/posteno2d.js (shop, street, dashboard, ad, bus, bus stop).
   Every time is a named cue computed from the voice; nothing is hard-coded in lib/. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS): the owner records / generates the real ones */
  voice: { provider: "edge", lufs: -19 },
  voices: {
    dado: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+22%", pitch: "+10Hz" },
    dadoS: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+2%", pitch: "+18Hz" },        // caught
    braco: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+16%", pitch: "+14Hz" },
    senad: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+9%", pitch: "-24Hz" },       // the buyer: calm, deep
    baka: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+3%", pitch: "-22Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "d1", who: "dado", gap: 0.12, say: "Majstore, sredi me da izgledam pošteno" },
    { id: "b1", who: "braco", gap: 0.12, say: "Šta prodaješ" },
    { id: "d2", who: "dado", gap: 0.16, say: "Golfa, prešao pola miliona, ja vratio na sto pedeset" },
    { id: "b2", who: "braco", gap: 0.3, say: "I ko to kupuje" },
    { id: "d3", who: "dado", gap: 0.14, say: "Neki Senad, dolazi u pet, sve mi vjeruje" },
    { id: "d4", who: "dado", gap: 0.7, say: "Evo, zovem ga" },
    { id: "s1", who: "senad", gap: 1.25, say: "Halo" },
    { id: "d5", who: "dadoS", gap: 0.35, say: "Senade, gdje ste" },
    { id: "s2", who: "senad", gap: 0.35, say: "Kraj vas" },
    { id: "s3", who: "senad", gap: 0.9, say: "Došao sam ranije, a na Čeiru jedan termin, u četiri" },
    { id: "s4", who: "senad", gap: 1.5, say: "Koliko je ono prešao" },
    { id: "d6", who: "dadoS", gap: 0.5, say: "Sto, dvjesto, pola miliona" },
    { id: "s5", who: "senad", gap: 0.7, say: "Vi vratili kilometre, ja ću vratiti cijenu" },
    { id: "d7", who: "dado", gap: 0.6, say: "A kako ću ja kući" },
    { id: "s6", who: "senad", gap: 0.25, say: "Evo moja karta, autobus u šest, nemojte kasniti" },
    { id: "n1", who: "baka", gap: 1.15, say: "Sinko, baš pošteno izgledaš" },
  ],
  maxLength: 42, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: a REAL recorded track. Dead stop when the phone rings in the next chair, back for the app ---------- */
  music: { file: "assets/audio/music.src.wav", volume: 0.27, floorDb: -36, edit: { stops: [["ring", "mres"], ["ask", "mres2"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* 1. the hook: the sunglasses come off */
    c.shades = L.w("d1", "pošteno") - 0.04;
    c.two = L.s("b1") - 0.1;
    /* 2. the Golf, the dashboard */
    c.car = L.s("d2") - 0.04;
    c.dash = L.w("d2", "prešao") - 0.06;
    c.back = L.w("d2", "vratio") - 0.02;               // the digits roll back (PEAK 1)
    c.backE = L.e("d2") + 0.05;
    c.shop2 = L.s("b2") - 0.12;
    /* 3. who buys it? the man on the next chair */
    c.pan = L.w("d3", "Senad") - 0.1;
    c.ad = L.w("d3", "dolazi") - 0.04;                 // his phone: the same Golf
    c.adOut = L.w("d3", "sve") + 0.24;
    c.lookUp = c.adOut + 0.16;                         // he looks up (PEAK 2)
    c.call = L.s("d4") - 0.14;
    c.dial = L.w("d4", "zovem") + 0.2;
    c.ring = L.e("d4") + 0.3;                         // it rings in the next chair; the music dies (PEAK 3)
    c.ring2 = c.ring + 0.5;
    c.pick = L.s("s1") - 0.1;
    c.turn = L.s("s2") - 0.02;
    c.stare = L.e("s2") + 0.1;
    /* 4. how he got here + the app */
    c.bus = L.s("s3") - 0.1;
    c.mres = c.bus;
    c.phIn = L.w("s3", "Čeiru") - 0.28;
    c.appIn = c.phIn;
    c.tapB = c.phIn - 0.2;
    c.svc = c.phIn + 0.16;
    c.tapS = c.svc + 0.46;
    c.roll = c.tapS + 0.28;
    c.stripeT = 0;
    c.tapZ = Math.max(L.w("s3", "četiri") + 0.16, c.roll + 0.62);
    c.done = c.tapZ + 0.08;
    c.phOut = c.done + 0.68;
    c.shelf = c.phOut + 0.08;
    c.push = c.shelf + 0.18;
    c.shelfOut = L.s("s4") - 0.14;
    /* 5. the truth */
    c.ask = L.s("s4") - 0.06;
    c.buzz = L.w("d6", "dvjesto") - 0.3;               // the clipper, by his ear
    c.truth = L.w("d6", "pola") - 0.05;
    /* 6. the street: the new price, the ticket */
    c.street = L.s("s5") - 0.34;
    c.mres2 = c.street;
    c.cross = L.w("s5", "vratiti") + 0.1;
    c.half = c.cross + 0.34;
    c.home = L.s("d7") - 0.12;
    c.ticket = L.s("s6") - 0.06;
    c.late = L.w("s6", "nemojte") - 0.04;
    /* 7. the bus stop */
    c.stop = L.e("s6") + 0.2;
    c.pass = c.stop + 0.2;                             // the Golf drives past, honks
    c.baka = L.s("n1") - 0.16;
    c.us = L.e("n1") + 0.14;
    c.logoUp = c.us + 0.7;
    c.endCard = c.logoUp + 0.18;
    c.filmEnd = c.endCard + 2.3;
    c.brand = c.filmEnd;
    c.whooshes = [c.car, c.shop2, c.ad, c.bus, c.shelf, c.street, c.stop];
    c.taps = [c.tapS, c.tapZ];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["shades", "flap-short.wav", 0.0, 0.07, 0.0, 0.3],
    ["shades", "ting.wav", 0.18, 0.05, 0.0],
    ["dash", "thud.wav", 0.02, 0.08, 0.0],
    ["back", "tick.wav", 0.0, 0.14, 0.0], ["back", "tick.wav", 0.14, 0.14, 0.0], ["back", "tick.wav", 0.28, 0.14, 0.0], ["back", "tick.wav", 0.42, 0.14, 0.0], ["back", "tick.wav", 0.56, 0.14, 0.0],
    ["lookUp", "pop.mp3", 0.0, 0.07, 0.0],
    ["dial", "click-soft.mp3", 0.0, 0.1, 0.0],
    ["ring", "ring.wav", 0.0, 0.3, 0.0, 1.1],
    ["pick", "click-soft.mp3", 0.0, 0.1, 0.0],
    ["stare", "impact-bass-1.mp3", 0.0, 0.07, 0.0, 0.6],
    ["push", "ting.wav", 0.06, 0.09, 0.0],
    ["push", "haptic.wav", 0.04, 0.1, 0.0],
    ["buzz", "clipper-on.wav", 0.0, 0.3, 0.0, "truth"],
    ["cross", "scrape.wav", 0.0, 0.14, 0.0, 0.3],
    ["half", "thud.wav", 0.0, 0.1, 0.0],
    ["ticket", "flap-short.wav", 0.1, 0.12, 0.0, 0.3],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "BRACO" },
  push: { app: "Chairo", when: "sada", title: "Novi termin", body: "Senad · danas · 16:00" },
  lock: { date: "subota, 19. decembar", time: "15:31", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js): today only 16:00 is left */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "15:30",
    barbers: [{ name: "Braco", sub: "Šišanje, brada", next: "Danas u 16:00", look: "leo" }],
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
    timesStart: ["16:00"], timesPick: ["16:00"], timePick: 0, endTime: "16:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Braco", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Subota, 19. decembar"], ["Vrijeme", "16:00 – 16:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Braco", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
