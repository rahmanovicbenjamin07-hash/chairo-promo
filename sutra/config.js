/* config.js: the source of truth for "Sutra" (2026-12-14, overnight, film 7). Brief: BRIEF.md. The world is lib/car2d.js: a family car seen through
   the windshield, and the road seen from inside. Every time is a named cue computed from the voice; nothing is hard-coded in lib/. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS); the owner records the real ones */
  voice: { provider: "edge", lufs: -19, tempo: 1.0 },
  voices: {
    zena: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+16%", pitch: "+4Hz" },
    muz: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+14%", pitch: "+2Hz" },
    nav: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+4%", pitch: "-4Hz" },
    punica: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+6%", pitch: "-34Hz" },
    cika: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+6%", pitch: "-14Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "z1", who: "zena", gap: 0.14, say: "Svadba je za sat, gdje si skrenuo" },
    { id: "h1", who: "muz", gap: 0.22, say: "Prečica" },
    { id: "n1", who: "nav", gap: 0.42, say: "Stigli ste kod frizera" },
    { id: "z2", who: "zena", gap: 0.95, say: "Sad ćeš na šišanje" },
    { id: "h2", who: "muz", gap: 0.2, say: "Rekla si da se ošišam" },
    { id: "z3", who: "zena", gap: 0.16, say: "U ponedjeljak" },
    { id: "z4", who: "zena", gap: 0.42, say: "Ošišaj se" },
    { id: "h3", who: "muz", gap: 0.1, say: "Sutra" },
    { id: "z5", who: "zena", gap: 0.4, say: "Ošišaj se" },
    { id: "h4", who: "muz", gap: 0.06, say: "Sutra" },
    { id: "h5", who: "muz", gap: 0.85, say: "Sutra" },
    { id: "z9", who: "zena", gap: 0.46, say: "Tebi je sve sutra" },
    { id: "z6", who: "zena", gap: 0.16, say: "I sad ćemo još red čekati" },
    { id: "h6", who: "muz", gap: 0.2, say: "Nećemo. Zakazao sam jutros preko Čeira" },
    { id: "h7", who: "muz", gap: 2.3, say: "Evo me" },
    { id: "z7", who: "zena", gap: 0.3, say: "Već" },
    { id: "p1", who: "punica", gap: 0.3, say: "E zete, sad možeš na slike" },
    { id: "n2", who: "nav", gap: 0.75, say: "Stigli ste na svadbu" },
    { id: "z8", who: "zena", gap: 0.5, say: "A gdje su svi" },
    { id: "m1", who: "cika", gap: 0.45, say: "Svadba je sutra" },
    { id: "h8", who: "muz", gap: 1.35, say: "Eto" },
    { id: "h9", who: "muz", gap: 0.28, say: "I njima je sve sutra" },
  ],
  maxLength: 42, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: REAL recorded tracks only ---------- */
  music: { file: "assets/audio/music-guitar.src.wav", volume: 0.27, floorDb: -36,
    edit: { stops: [["mstop", "mres"], ["mstop2", "mres2"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    c.him0 = L.s("h1") - 0.14;                         // his innocent face
    c.nav1 = L.s("n1") - 0.34;                         // the phone on the dashboard + the barber shop ahead
    c.park1 = L.s("n1") + 0.35;                        // the car has stopped
    c.mstop = L.e("n1") + 0.02;
    c.stare = L.e("n1") + 0.2;                         // everybody looks at him
    c.mres = L.s("z4") - 0.3;
    c.wife1 = L.s("z2") - 0.12; c.him1 = L.s("h2") - 0.12; c.wife2 = L.s("z3") - 0.1;
    c.mon = L.s("z4") - 0.24;                          // the week, through the same windshield: rain, snow, night
    c.wed = L.s("z5") - 0.24;
    c.thu = L.s("h5") - 0.62; c.pre = L.s("h5");       // she only opens her mouth
    c.now = L.s("z9") - 0.2;                           // today again
    c.him2 = L.s("h6") - 0.12;
    c.phIn = L.w("h6", "preko") - 0.1; c.appIn = c.phIn;
    c.tapB = c.phIn - 1.5; c.svc = c.phIn - 1.2; c.tapS = c.phIn - 0.6;
    c.roll = c.phIn + 0.2; c.stripeT = c.roll + 0.1;
    c.tapZ = Math.max(L.e("h6") - 0.3, c.phIn + 1.0); c.done = c.tapZ + 0.08; c.phOut = c.done + 0.66; c.back2 = c.phOut + 0.02;
    c.wait = c.phOut + 0.04;                           // the two women wait in the car, the clock runs
    c.in = L.s("h7") - 0.26;                           // he is back in his seat
    c.wow = L.s("z7") - 0.1;
    c.mil = L.s("p1") - 0.12;
    c.go = L.e("p1") + 0.14;                           // they drive on
    c.nav2 = L.s("n2") - 0.3; c.park2 = L.s("n2") + 0.4;
    c.empty = L.s("z8") - 0.16;
    c.cika = L.s("m1") - 0.16;                         // a man with two chairs at the window
    c.mstop2 = L.e("m1") + 0.02;
    c.turn = L.e("m1") + 0.12;                         // everybody looks at her
    c.card = c.turn + 0.62;                            // the invitation: Saturday
    c.him3 = L.s("h8") - 0.14;
    c.mres2 = L.e("h9") + 0.04;
    c.fin = L.s("h9") + 0.5;                          // all three, he is very pleased
    c.logoUp = L.e("h9") + 0.8;
    c.endCard = c.logoUp + 0.18; c.filmEnd = c.endCard + 2.3; c.brand = c.filmEnd;
    c.whooshes = [c.nav1, c.mon, c.wed, c.thu, c.now, c.nav2];
    c.taps = [c.tapZ];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["park1", "scrape.wav", -0.3, 0.08, 0.0, 0.35],
    ["wait", "thud.wav", 0.0, 0.16, 0.0, 0.3],
    ["in", "thud.wav", 0.02, 0.2, 0.0, 0.3],
    ["wow", "ting.wav", 0.0, 0.1, 0.0, 0.9],
    ["card", "pop.mp3", 0.0, 0.14, 0.0],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.05, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  lock: { date: "petak, 18. decembar", time: "8:12", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js), on his phone that morning: today (Friday the 18th), 14:00 */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "8:12",
    barbers: [{ name: "Adi", sub: "Šišanje, brada", next: "Danas u 14:00", look: "leo" }],
    services: [
      { name: "Brada", sub: "20 min", price: "5 €" },
      { name: "Muško šišanje", sub: "30 min", price: "10 €" },
      { name: "Šišanje + brada", sub: "45 min", price: "15 €" },
      { name: "Dječije šišanje", sub: "20 min", price: "7 €" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 4 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "18. decembar", long: "Petak, 18. decembar", phrase: ["", "danas"] },
      { label: "Sutra", sub: "19. decembar", long: "Subota, 19. decembar", phrase: ["", "sutra"] },
      { label: "Ponedjeljak", sub: "21. decembar", long: "Ponedjeljak, 21. decembar", phrase: ["u ", "ponedjeljak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["14:00", "16:30", "17:00"], timesPick: ["14:00", "16:30", "17:00"], timePick: 0, endTime: "14:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Adi", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Petak, 18. decembar"], ["Vrijeme", "14:00 – 14:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Kod Adija", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
