/* config.js: the source of truth for "Na tvojoj" (2026-12-14, overnight). Brief: BRIEF.md. The world is lib/split2d.js: a phone-call split screen.
   Every time is a named cue computed from the voice; nothing is hard-coded in lib/. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS); the owner records the real ones */
  voice: { provider: "edge", lufs: -19, tempo: 1.0 },
  voices: {
    damir: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+22%", pitch: "+8Hz" },
    majstor: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+8%", pitch: "-16Hz" },
    kum: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+22%", pitch: "+16Hz" },
    f2: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+16%", pitch: "-14Hz" },
    f3: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+10%", pitch: "-4Hz" },
    denis: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+14%", pitch: "-8Hz" },
    sljedeci: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+24%", pitch: "+24Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "g1", who: "damir", gap: 0.12, say: "Majstore, gdje si? Ženim se danas" },
    { id: "b1", who: "majstor", gap: 0.32, say: "Na svadbi sam" },
    { id: "g2", who: "damir", gap: 0.26, say: "Na čijoj" },
    { id: "b2", who: "majstor", gap: 0.55, say: "Na tvojoj" },
    { id: "g3", who: "damir", gap: 0.95, say: "A ko će mene ošišati" },
    { id: "b3", who: "majstor", gap: 0.26, say: "Mislio sam da si se ošišao" },
    { id: "b4", who: "majstor", gap: 0.22, say: "Moram ići, stiglo pečenje" },
    { id: "k1", who: "kum", gap: 0.56, say: "Kume, vjenčanje je u dva" },
    { id: "a2", who: "f2", gap: 0.56, say: "I ja sam na svadbi" },
    { id: "a3", who: "f3", gap: 0.32, say: "Subota je, brate" },
    { id: "k2", who: "kum", gap: 0.6, say: "U Čeiru ima termin, danas u jedan" },
    { id: "d1", who: "denis", gap: 1.1, say: "Samo brzo, žena me vodi na neku svadbu" },
    { id: "g4", who: "damir", gap: 0.3, say: "Na čiju" },
    { id: "d2", who: "denis", gap: 0.85, say: "Na tvoju" },
    { id: "h1", who: "majstor", gap: 1.75, say: "Nisam u salonu, na svadbi sam" },
    { id: "h2", who: "majstor", gap: 0.42, say: "Što tebe niko ne zove" },
    { id: "d3", who: "denis", gap: 0.5, say: "Sami zakažu" },
    { id: "x1", who: "sljedeci", gap: 0.9, say: "Majstore, gdje si? Ženim se danas" },
    { id: "b5", who: "majstor", gap: 0.5, say: "Na svadbi sam" },
  ],
  maxLength: 44, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: REAL recorded tracks only ---------- */
  music: { file: "assets/audio/music-bigband.wav", volume: 0.43, floorDb: -36,
    edit: { stops: [["mstop", "mres"], ["mstop2", "mres2"], ["mstop3", "mres3"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    c.sign = L.w("g1", "Ženim") - 0.1;                 // the camera sees the suit and the flower
    c.split = L.s("b1") - 0.22;                        // he answers: the picture splits
    c.ask = L.s("g2") - 0.06;
    c.mstop = L.e("g2") + 0.1;                         // he turns his head: the music stops
    c.turn = c.mstop + 0.04;
    c.big = L.s("b2") - 0.06;                          // the hall opens up: the banner with Damir's face
    c.mres = L.e("b2") + 0.06;
    c.wave = c.mres;                                   // all the guests wave
    c.back = L.s("g3") - 0.16;
    c.roast = L.w("b4", "stiglo") - 0.1;
    c.hang = L.e("b4") + 0.08;                         // he hangs up
    c.car = L.s("k1") - 0.42;
    c.tri = L.s("a2") - 0.34; c.tri3 = L.s("a3") - 0.2;
    c.kum = L.s("k2") - 0.2;
    c.phIn = L.w("k2", "ima") + 0.1; c.appIn = c.phIn;
    c.tapB = c.phIn - 1.5; c.svc = c.phIn - 1.2; c.tapS = c.phIn - 0.6;
    c.roll = c.phIn + 0.24; c.stripeT = c.roll + 0.2;
    c.tapZ = L.e("k2") + 0.12; c.done = c.tapZ + 0.08; c.phOut = c.done + 0.7; c.back2 = c.phOut + 0.02;
    /* Denis's shop */
    c.sal = c.phOut + 0.04;
    c.svadba = L.w("d1", "neku") - 0.1;
    c.mstop2 = L.e("g4") + 0.08;
    c.inv = c.mstop2 + 0.06;                           // the invitation comes out of the pocket
    c.same = L.s("d2") - 0.24;                         // closer: the same face twice
    c.mres2 = L.e("d2") + 0.34;
    /* the wedding */
    c.hall = L.s("h1") - 1.3;                          // first the couple: the finished haircut
    c.table = L.s("h1") - 0.3;
    c.down = L.e("h1") + 0.04;                         // he puts the phone down
    c.push = L.s("d3") - 0.34;
    c.ring2 = L.e("d3") + 0.22;
    c.next = L.s("x1") - 0.2;                          // the next groom: the first line of the film again
    c.mstop3 = L.e("x1") + 0.06;
    c.stare = c.mstop3 + 0.04;
    c.logoUp = L.e("b5") + 0.42; c.mres3 = c.logoUp;
    c.endCard = c.logoUp + 0.18; c.filmEnd = c.endCard + 2.3; c.brand = c.filmEnd;
    c.whooshes = [c.split, c.back, c.tri, c.sal, c.hall, c.next];
    c.taps = [c.tapZ];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["big", "pop.mp3", 0.0, 0.14, 0.0],
    ["hang", "click-soft.mp3", 0.0, 0.16, 0.0],
    ["car", "scrape.wav", 0.1, 0.08, 0.0, 0.5],
    ["tri3", "whoosh-short.mp3", 0.0, 0.05, 0.0],
    ["sal", "door-bell.mp3", 0.12, 0.07, 0.0, 0.9],
    ["sal", "snip.wav", 0.3, 0.1, 0.0],
    ["inv", "flap-short.wav", 0.0, 0.14, 0.0, 0.3],
    ["same", "pop.mp3", 0.0, 0.1, 0.0],
    ["push", "ting.wav", 0.0, 0.08, 0.0, 0.8],
    ["ring2", "buzz-wood-s.wav", 0.0, 0.14, 0.0, 0.6],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.05, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  lock: { date: "subota, 19. decembar", time: "12:09", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  push: [["Novi termin", "Emir · ponedjeljak · 10:00"], ["Novi termin", "Goran · utorak · 16:30"]],
  /* the real Chairo client app (lib/screens.js): today, one o'clock */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "12:09",
    barbers: [{ name: "Denis", sub: "Šišanje, brada", next: "Danas u 13:00", look: "leo" }],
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
    timesStart: ["13:00"], timesPick: ["13:00"], timePick: 0, endTime: "13:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Denis", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Subota, 19. decembar"], ["Vrijeme", "13:00 – 13:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Kod Denisa", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
