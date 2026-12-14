/* config.js: the source of truth for "Ko te šišao?" (2026-12-14, overnight, film 8). Brief: BRIEF.md. The world is lib/soap2d.js: a TV soap in two barber shops.
   Every time is a named cue computed from the voice; nothing is hard-coded in lib/. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS); the owner records the real ones */
  voice: { provider: "edge", lufs: -19, tempo: 1.0 },
  voices: {
    emir: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+16%", pitch: "-16Hz" },
    dino: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+22%", pitch: "+6Hz" },
    tarik: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+14%", pitch: "+26Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "e1", who: "emir", gap: 0.1, say: "Ko te šišao" },
    { id: "d1", who: "dino", gap: 0.4, say: "Niko" },
    { id: "e2", who: "emir", gap: 0.62, say: "Pogledaj me u oči" },
    { id: "d2", who: "dino", gap: 0.5, say: "Nije to što misliš" },
    { id: "e3", who: "emir", gap: 0.5, say: "Osam godina te šišam" },
    { id: "e4", who: "emir", gap: 0.5, say: "Ćelu sam ti krio" },
    { id: "d3", who: "dino", gap: 0.62, say: "Zvao sam te četrnaest puta" },
    { id: "e5", who: "emir", gap: 0.45, say: "Radio sam" },
    { id: "e6", who: "emir", gap: 0.8, say: "Gdje si ga našao" },
    { id: "d4", who: "dino", gap: 0.4, say: "Na Čeiru. Bio je slobodan u pet" },
    { id: "e7", who: "emir", gap: 1.15, say: "Jel bolji od mene" },
    { id: "d5", who: "dino", gap: 0.95, say: "Pa vidi" },
    { id: "e8", who: "emir", gap: 0.7, say: "Izlazi" },
    { id: "d6", who: "dino", gap: 3.1, say: "Dobar dan, imam u pet" },
    { id: "d7", who: "dino", gap: 1.25, say: "Ko te to šiša" },
    { id: "e9", who: "emir", gap: 0.5, say: "Niko" },
    { id: "e10", who: "emir", gap: 0.5, say: "Nije to što misliš" },
    { id: "e11", who: "emir", gap: 0.55, say: "Bio je slobodan u pola pet" },
    { id: "e12", who: "emir", gap: 0.7, say: "Vrati mi se. Više ne moraš zvati, samo zakažeš" },
    { id: "t1", who: "tarik", gap: 0.6, say: "A ja" },
  ],
  maxLength: 42, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: REAL recorded tracks only ---------- */
  music: { file: "assets/audio/music-serenade.wav", volume: 0.3, floorDb: -36,
    edit: { stops: [["mstop", "mres"], ["mstop2", "mres2"], ["mstop3", "mres3"], ["mstop4", "mres4"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    c.point = L.w("e1", "šišao") - 0.12;               // crash zoom to the fresh haircut
    c.niko = L.s("d1") - 0.12;
    c.tz1 = L.s("e2") - 0.36; c.tz2 = c.tz1 + 0.26; c.tz3 = c.tz2 + 0.26;   // the soap zoom: three times closer
    c.mstop = c.tz1 - 0.02;
    c.nije = L.s("d2") - 0.14; c.mres = L.s("e3") - 0.2;
    c.pics = L.s("e3") - 0.2;                          // eight years in three photos
    c.cel = L.s("e4") - 0.22;                          // his crown
    c.zvao = L.s("d3") - 0.16;
    c.p14 = L.w("d3", "četrnaest") - 0.2;              // the phone nobody hears
    c.win = L.s("e6") - 0.6;                           // he stares out of the window
    c.phIn = L.w("d4", "Bio") - 0.1; c.appIn = c.phIn;
    c.tapB = c.phIn - 1.5; c.svc = c.phIn - 1.2; c.tapS = c.phIn - 0.6;
    c.roll = c.phIn + 0.2; c.stripeT = c.roll + 0.1;
    c.tapZ = Math.max(L.e("d4") - 0.2, c.phIn + 1.0); c.done = c.tapZ + 0.08; c.phOut = c.done + 0.66; c.back2 = c.phOut + 0.02;
    c.bolji = c.phOut + 0.04;
    c.mstop2 = L.e("e7") + 0.06;
    c.vidi = L.e("e7") + 0.14;                         // he strokes the fade
    c.gasp = L.e("d5") + 0.06;
    c.izl = L.s("e8") - 0.14;
    c.rain = L.e("e8") + 0.2;                          // outside, a box with his things
    c.mres2 = c.rain;
    c.sun = c.rain + 0.95; c.grow1 = c.sun + 0.42; c.grow2 = c.grow1 + 0.64;   // the hair grows back
    c.nova = L.s("d6") - 0.42;                         // the other shop
    c.spin = L.e("d6") + 0.06;                         // the chair turns round
    c.mstop3 = c.spin + 0.34;
    c.ty1 = L.s("d7") - 0.5; c.ty2 = c.ty1 + 0.24; c.ty3 = c.ty2 + 0.24;
    c.niko2 = L.s("e9") - 0.14;
    c.slob = L.s("e11") - 0.14;
    c.vrati = L.s("e12") - 0.3;
    c.mres3 = c.vrati;
    c.aja = L.s("t1") - 0.2;
    c.mstop4 = c.aja; c.look3 = L.e("t1") + 0.12;
    c.logoUp = L.e("t1") + 1.0; c.mres4 = c.logoUp;
    c.endCard = c.logoUp + 0.18; c.filmEnd = c.endCard + 2.3; c.brand = c.filmEnd;
    c.whooshes = [c.pics, c.win, c.rain, c.nova];
    c.hits = [c.tz1, c.tz2, c.tz3, c.ty1, c.ty2, c.ty3];
    c.taps = [c.tapZ];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["point", "snip.wav", 0.0, 0.12, 0.0],
    ["cel", "pop.mp3", 0.0, 0.1, 0.0],
    ["p14", "buzz-wood-s.wav", 0.0, 0.16, 0.0, 0.6], ["p14", "buzz-wood-s.wav", 0.72, 0.16, 0.0, 0.6],
    ["gasp", "impact-bass-1.mp3", 0.0, 0.07, 0.0, 0.8],
    ["rain", "thud.wav", 0.0, 0.26, 0.0],
    ["grow1", "pop.mp3", 0.0, 0.12, 0.0], ["grow2", "pop.mp3", 0.0, 0.14, 0.0],
    ["nova", "door-bell.mp3", 0.1, 0.08, 0.0, 0.9],
    ["spin", "scrape.wav", 0.0, 0.07, 0.0, 0.4],
    ["aja", "pop.mp3", 0.0, 0.12, 0.0],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.05, 0.0], ["hits", "impact-bass-1.mp3", 0.09, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  lock: { date: "srijeda, 16. decembar", time: "12:20", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js), on his phone today, five o'clock */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "12:20",
    barbers: [{ name: "Tarik", sub: "Šišanje, brada", next: "Danas u 17:00", look: "leo" }],
    services: [
      { name: "Brada", sub: "20 min", price: "5 €" },
      { name: "Muško šišanje", sub: "30 min", price: "10 €" },
      { name: "Šišanje + brada", sub: "45 min", price: "15 €" },
      { name: "Dječije šišanje", sub: "20 min", price: "7 €" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 4 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "16. decembar", long: "Srijeda, 16. decembar", phrase: ["", "danas"] },
      { label: "Sutra", sub: "17. decembar", long: "Četvrtak, 17. decembar", phrase: ["", "sutra"] },
      { label: "Petak", sub: "18. decembar", long: "Petak, 18. decembar", phrase: ["u ", "petak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["17:00", "17:30", "18:00"], timesPick: ["17:00", "17:30", "18:00"], timePick: 0, endTime: "17:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Tarik", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Srijeda, 16. decembar"], ["Vrijeme", "17:00 – 17:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Kod Tarika", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
