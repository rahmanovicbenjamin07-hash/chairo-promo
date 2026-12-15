/* config.js: the source of truth for "Bolestan sam" v4 (2026-12-14: pauses tightened, see REVIEW.md). Emir calls in sick from the barber chair; his boss, "in a meeting", sits in the
   next barber chair. The split-screen line turns out to be the real partition between them. Brief: BRIEF.md. Engine: bivsa/kod-njenih.
   World: lib/bolestan2d.js (shop · office). Every time is a named cue computed from the voice; nothing is hard-coded in lib/. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS): the owner records / generates the real ones */
  /* v5: the owner's ElevenLabs takes (2026-12-14), cut by tools/split-takes.mjs: b1 Ivan = Emir, b2 Davor = the boss, b3 Dominik = Tarik,
     b4 Sara = the colleague. The edge voices below are only the old stand-ins. */
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19, tempo: 1.12 },
  voices: {
    emir: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+12%", pitch: "-4Hz" },          // "sick": slower, lower
    emirN: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+24%", pitch: "+12Hz" },        // his real voice
    boss: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+10%", pitch: "-24Hz" },
    tarik: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+20%", pitch: "+24Hz" },
    sara: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+10%", pitch: "+2Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "e1", who: "emir", gap: 0.12, say: "Šefe, bolestan sam, ne mogu danas doći", tempo: 1.2 },
    { id: "s1", who: "boss", gap: 0.26, say: "Šta ti je" },
    { id: "e2", who: "emir", gap: 0.15, say: "Temperatura, ne mogu iz kreveta", tempo: 1.18 },
    { id: "s2", who: "boss", gap: 0.12, say: "Ništa, lezi, ja sam na sastanku" },
    { id: "s3", who: "boss", gap: 0.38, say: "Šta to zuji" },
    { id: "e3", who: "emir", gap: 0.15, say: "Inhalator", tempo: 1.04 },
    { id: "e4", who: "emir", gap: 0.36, say: "A šta to kod vas puše" },
    { id: "s4", who: "boss", gap: 0.15, say: "Klima", tempo: 1.0 },
    { id: "t1", who: "tarik", gap: 0.35, say: "Ljudi, što se zovete, sjedite jedan do drugog" },
    { id: "s5", who: "boss", gap: 0.88, say: "Bolestan si", tempo: 1.05 },
    { id: "e5", who: "emirN", gap: 0.18, say: "A vi na sastanku" },
    { id: "e6", who: "emirN", gap: 0.2, say: "Šta ću, jutros na Čeiru samo jedan termin, u deset" },
    { id: "s6", who: "boss", gap: 0.97, say: "Znam, ja uzeo onaj u pola deset", to: 2.33 },
    { id: "s7", who: "boss", gap: 0.3, say: "Ja tebe nisam vidio", tempo: 1.06 },
    { id: "e7", who: "emirN", gap: 0.16, say: "Ni ja vas, šefe" },
    { id: "m1", who: "sara", gap: 0.9, say: "Šefe, kako je prošao sastanak" },
    { id: "s8", who: "boss", gap: 0.24, say: "Kratko", tempo: 1.0 },
    { id: "e8", who: "emirN", gap: 0.24, say: "Sa strane", tempo: 1.0 },
  ],
  maxLength: 42, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: a REAL recorded track. Dead stop when the partition rolls away, back with "Ni ja vas, šefe" ---------- */
  // 2026-12-15: NO MUSIC (the owner: no music that is not halal) → volume 0; voice + effects only. Was volume 0.27.
  music: { file: "assets/audio/music.src.wav", volume: 0, floorDb: -36, edit: { stops: [["mstop", "mres"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* 1. the call */
    c.cut0 = 0.08;                                     // the clipper passes by his ear
    c.split = L.s("s1") - 0.22;                         // the boss's half slams in: he is in a barber chair too (PEAK 1)
    c.lie1 = L.s("e2");
    c.lie2 = L.w("s2", "ja");
    c.buzz = L.e("s2") + 0.02;                         // the clipper starts next to his ear
    c.inh = L.s("e3");
    c.blow = L.e("e3") + 0.02;                         // the hair dryer starts on the boss
    c.klima = L.s("s4");
    /* 2. the partition */
    c.hand = L.s("t1") - 0.2;                          // fingers on the split line
    c.zoom = L.w("t1", "zovete") + 0.12;               // the camera pulls back: the line is a partition, the barber stands behind it
    c.pull = L.w("t1", "sjedite") + 0.3;               // ... and he rolls it away: one room (PEAK 2)
    c.mstop = c.pull;
    c.turn = L.e("t1") + 0.1;                          // two heads turn
    c.ask = L.s("s5") - 0.1;
    /* 3. the app */
    c.bed = L.w("e6", "jutros") - 0.15;                           // this morning, in bed (healthy as a horse)
    c.phIn = c.bed + 0.4;
    c.appIn = c.phIn;
    c.tapB = c.phIn - 0.2;                          // v2: the app opens on the service
    c.svc = c.phIn + 0.16;
    c.tapS = c.svc + 0.46;
    c.roll = c.tapS + 0.24;
    c.stripeT = c.roll + 0.06;
    c.tapZ = Math.max(L.w("e6", "deset"), c.roll + 0.62);
    c.done = c.tapZ + 0.08;
    c.phOut = c.done + 0.48;
    c.shelf = c.phOut + 0.06;
    c.push = c.shelf + 0.12;
    c.shelfOut = L.s("s6") - 0.1;
    /* 4. the deal */
    c.deal = L.s("s7") - 0.2;
    c.mres = L.s("e7") - 0.02;
    c.back = L.e("e7") + 0.04;                         // the partition rolls back: split screen again (PEAK 3)
    c.cough = c.back + 0.62;
    /* 5. the office, next day */
    c.office = L.s("m1") - 0.16;
    c.short = L.s("s8");
    c.side = L.s("e8");
    c.stare = L.e("e8") + 0.06;                        // Sara looks at two identical haircuts
    c.logoUp = c.stare + 0.7;
    c.endCard = c.logoUp + 0.18;
    c.filmEnd = c.endCard + 2.3;
    c.brand = c.filmEnd;
    c.whooshes = [c.split, c.pull, c.bed, c.shelf, c.shelfOut, c.back, c.office];
    c.taps = [c.tapS, c.tapZ];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["cut0", "clipper-on.wav", 0.0, 0.1, 0.0, 0.5],
    ["split", "thud.wav", 0.18, 0.14, 0.0],
    ["buzz", "clipper-on.wav", 0.0, 0.3, 0.0, 1.5],
    ["blow", "flap-light.wav", 0.0, 0.14, 0.0, 0.8],
    ["hand", "thud.wav", 0.06, 0.08, 0.0],
    ["pull", "scrape.wav", 0.0, 0.16, 0.0, 0.5],
    ["turn", "impact-bass-1.mp3", 0.0, 0.06, 0.0, 0.6],
    ["push", "ting.wav", 0.06, 0.09, 0.0],
    ["push", "haptic.wav", 0.04, 0.1, 0.0],
    ["back", "scrape.wav", 0.0, 0.14, 0.0, 0.4],
    ["back", "thud.wav", 0.34, 0.12, 0.0],
    ["side", "pop.mp3", 0.1, 0.05, 0.0],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "TARIK" },
  push: { app: "Chairo", when: "sada", title: "Novi termin", body: "Emir · danas · 10:00" },
  lock: { date: "četvrtak, 17. decembar", time: "07:32", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js): today only 10:00 is left */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "07:31",
    barbers: [{ name: "Tarik", sub: "Šišanje, brada", next: "Danas u 10:00", look: "leo" }],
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
      { label: "Ponedjeljak", sub: "21. decembar", long: "Ponedjeljak, 21. decembar", phrase: ["u ", "ponedjeljak"] },
      { label: "Utorak", sub: "22. decembar", long: "Utorak, 22. decembar", phrase: ["u ", "utorak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["10:00"], timesPick: ["10:00"], timePick: 0, endTime: "10:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Tarik", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Četvrtak, 17. decembar"], ["Vrijeme", "10:00 – 10:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Tarik", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
