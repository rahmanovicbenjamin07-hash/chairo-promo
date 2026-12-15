/* config.js: the source of truth for "Bivša se udaje" v1 (2026-12-13). Adnan's ex gets married today; he asks the barber to make him prettier
   than the groom, and the groom is the man in the chair. Brief: BRIEF.md. Engine: kod-njenih (people2d, bubbles, the real app, end card).
   The world is lib/bivsa2d.js (shop · wedding hall). Every time is a named cue computed from the voice; nothing is hard-coded in lib/. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS): the owner records / generates the real ones */
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19,   // v8: the owner's ElevenLabs takes (tools/split-takes.mjs)
    tempo: { adnan: 1.2, adnanT: 1.0, damir: 1.13, kenan: 1.16, mia: 1.18 } },
  voices: {
    adnan: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+24%", pitch: "+14Hz" },
    adnanT: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+4%", pitch: "+26Hz" },       // tiny: "Čestitam"
    kenan: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+22%", pitch: "+14Hz" },
    damir: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+12%", pitch: "-26Hz" },       // the groom: calm, deep
    mia: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+14%", pitch: "+4Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "h1", who: "adnan", gap: 0.12, say: "Majstore, danas mi se udaje bivša" },
    { id: "b1", who: "kenan", gap: 0.1, say: "A za koga" },
    { id: "h2", who: "adnan", gap: 0.1, say: "Za nekog smotanog Damira iz Beča, sigurno nosi leptir-mašnu" },
    { id: "h3", who: "adnan", gap: 1.1, say: "Samo me sredi da budem ljepši od njega" },
    { id: "g1", who: "damir", gap: 0.62, say: "A što te ostavila" },
    { id: "h4", who: "adnan", gap: 0.12, say: "Ma stalno sam kasnio" },
    { id: "g2", who: "damir", gap: 0.18, say: "A danas uranio" },
    { id: "h5", who: "adnan", gap: 0.18, say: "Morao sam, sinoć na Čeiru ostao samo jedan termin, u sedam ujutro" },
    { id: "b2", who: "kenan", gap: 1.2, say: "Gotovo, mladoženja" },
    { id: "h6", who: "adnanT", gap: 0.75, say: "Čestitam" },
    { id: "g3", who: "damir", gap: 0.42, say: "Majstore, sredi ga, nek bude ljepši od mene" },
    { id: "c1", who: "mia", gap: 2.1, say: "Kafa, sutra u pet" },
    { id: "h8", who: "adnan", gap: 0.22, say: "Dolazim u četiri" },
  ],
  maxLength: 41.5, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: a REAL recorded track. Dead stop on "mladoženja", back when the flower lands in his hair ---------- */
  music: { file: "assets/audio/music.src.wav", volume: 0.27, floorDb: -36, edit: { stops: [["mstop", "mres"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* 1. the hook: the invitation + the hair */
    c.invite = 0.06;
    c.lower = L.w("h1", "bivša") + 0.1;                // the invitation comes down
    /* 2. who is the groom? */
    c.two = L.s("b1") - 0.1;                           // out to the three of them
    c.shrug = L.s("h2");
    c.suit = L.w("h2", "sigurno") - 0.06;                // pan to the suit, the tag, the bouquet
    c.bow = L.w("h2", "leptir");                        // v7: the bow tie on the suit jumps
    c.goofy = L.w("h2", "smotanog") - 0.05;
    c.eye = L.e("h2") + 0.36;                          // the client opens his eyes (PEAK 1)
    /* 3. he keeps digging */
    c.dig = L.s("h3") - 0.12;
    c.no = L.w("h3", "ljepši") - 0.1;                  // Kenan: NO, with his whole body
    c.gFace = L.s("g1") - 0.14;
    c.late = L.s("h4") - 0.1;
    c.palm = L.w("h4", "kasnio");                      // Kenan covers his eyes
    c.him = c.no + 0.66;                               // v5: the finger down: it is HIM
    c.clock = L.w("g2", "uranio") - 0.05;              // 06:50: the wall clock jumps
    /* 4. the app */
    c.bed = L.w("h5", "sinoć") - 0.08;                 // last night, in bed
    c.phIn = c.bed + 0.62;
    c.appIn = c.phIn;
    c.tapB = c.phIn - 0.2;                          // v4: the app opens on the service (one screen less to read)
    c.svc = c.phIn + 0.16;
    c.tapS = c.svc + 0.46;
    c.roll = c.tapS + 0.28;
    c.stripeT = c.roll + 0.06;
    c.tapZ = L.w("h5", "sedam") + 0.14;
    c.done = c.tapZ + 0.08;
    c.phOut = c.done + 0.56;
    c.shelf = c.phOut + 0.1;
    c.push = c.shelf + 0.18;
    c.shelfOut = L.s("b2") - 0.14;
    /* 5. the cape comes off */
    c.off = L.w("b2", "mladoženja") + 0.16;
    c.mstop = c.off;
    c.look = c.off + 0.56;                             // Adnan's eyes
    /* 6. he stands up */
    c.stand = L.e("h6") + 0.14;
    c.toBarber = L.s("g3");
    /* v6 (owner): "sredi ga, nek bude ljepši od mene" (v7) and straight to the wedding. The flower, the chair and the haircut are out: their cues sit past the end */
    c.hall = L.e("g3") + 0.26;
    c.lean = 990;
    c.nek = L.w("g3", "nek");
    c.flower = c.chair = c.six = c.how = c.buzz = c.res = 999;
    c.mres = c.hall + 0.02;
    /* 7. the hall */
    c.toss = c.hall + 0.52;
    c.land = c.toss + 0.84;                            // the bouquet lands in his arms
    c.girl = L.s("c1") - 0.3;
    c.four = L.w("h8", "četiri");
    c.wink = L.e("h8") + 0.16;
    c.logoUp = c.wink + 1.02;                          // v5: the wink lands, she laughs
    c.endCard = c.logoUp + 0.18;
    c.filmEnd = c.endCard + 2.3;
    c.brand = c.filmEnd;
    c.whooshes = [c.two, c.suit, c.gFace, c.bed, c.shelf, c.hall];
    c.taps = [c.tapS, c.tapZ];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["invite", "flap-short.wav", 0.0, 0.06, 0.0, 0.3],
    ["bow", "pop.mp3", 0.0, 0.06, 0.0],
    ["eye", "pop.mp3", 0.0, 0.07, 0.0],
    ["no", "flap-short.wav", 0.05, 0.05, 0.0, 0.3],
    ["palm", "thud.wav", 0.1, 0.1, 0.0],
    ["clock", "tick.wav", 0.16, 0.12, 0.0],
    ["push", "ting.wav", 0.06, 0.09, 0.0],
    ["push", "haptic.wav", 0.04, 0.1, 0.0],
    ["off", "flap-light.wav", 0.0, 0.3, 0.0, 0.6],
    ["off", "whoosh-short.mp3", 0.04, 0.09, 0.0],
    ["look", "impact-bass-1.mp3", 0.0, 0.07, 0.0, 0.6],
    ["stand", "thud.wav", 0.1, 0.14, 0.0],
    ["hall", "clipper-on.wav", -0.2, 0.3, 0.0, 0.55],          // the haircut, heard over the cut
    ["toss", "whoosh-short.mp3", 0.0, 0.06, 0.0],
    ["land", "flap-short.wav", 0.0, 0.14, 0.0, 0.35],
    ["land", "pop.mp3", 0.05, 0.08, 0.0],
    ["four", "pop.mp3", 0.2, 0.05, 0.0],
    ["wink", "ting.wav", 0.12, 0.05, 0.0],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "KENAN" },
  push: { app: "Chairo", when: "sada", title: "Novi termin", body: "Adnan · sutra · 07:00" },
  lock: { date: "petak, 18. decembar", time: "20:53", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js): booked on Friday evening, Saturday has only 07:00 left */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "20:52",
    barbers: [{ name: "Kenan", sub: "Šišanje, brada", next: "Sutra u 07:00", look: "leo" }],
    services: [
      { name: "Brada", sub: "20 min", price: "5 €" },
      { name: "Muško šišanje", sub: "30 min", price: "10 €" },
      { name: "Šišanje + brada", sub: "45 min", price: "15 €" },
      { name: "Dječije šišanje", sub: "20 min", price: "7 €" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 4 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Sutra", sub: "19. decembar", long: "Subota, 19. decembar", phrase: ["", "sutra"] },
      { label: "Ponedjeljak", sub: "21. decembar", long: "Ponedjeljak, 21. decembar", phrase: ["u ", "ponedjeljak"] },
      { label: "Utorak", sub: "22. decembar", long: "Utorak, 22. decembar", phrase: ["u ", "utorak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["07:00"], timesPick: ["07:00"], timePick: 0, endTime: "07:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Kenan", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Subota, 19. decembar"], ["Vrijeme", "07:00 – 07:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Kenan", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
