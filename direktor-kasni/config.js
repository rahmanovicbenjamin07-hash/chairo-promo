/* config.js: the source of truth for "Direktor kasni" (2026-12-14, overnight, film 9). Brief: BRIEF.md. The world is lib/house2d.js: one building cut open like a doll's house; the camera rides the lift.
   Every time is a named cue computed from the voice; nothing is hard-coded in lib/. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS); the owner records the real ones */
  voice: { provider: "edge", lufs: -19, tempo: 1.0 },
  voices: {
    adi: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+24%", pitch: "+8Hz" },
    dir: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+14%", pitch: "-20Hz" },
    selma: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+18%", pitch: "-4Hz" },
    sek: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+16%", pitch: "+0Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "a1", who: "adi", gap: 0.1, say: "U deset imam razgovor za posao" },
    { id: "b1", who: "selma", gap: 0.35, say: "A termin" },
    { id: "a2", who: "adi", gap: 0.3, say: "Nemam" },
    { id: "r1", who: "dir", gap: 0.35, say: "Ja imam" },
    { id: "r2", who: "dir", gap: 0.55, say: "Gdje je razgovor" },
    { id: "a4", who: "adi", gap: 0.3, say: "Gore. Kažu da je direktor strašan" },
    { id: "r3", who: "dir", gap: 0.72, say: "Strašan" },
    { id: "a5", who: "adi", gap: 0.35, say: "Užas" },
    { id: "r4", who: "dir", gap: 0.48, say: "Sjedi" },
    { id: "a6", who: "adi", gap: 1.32, say: "Vi ste dobar čovjek" },
    { id: "s1", who: "sek", gap: 0.98, say: "Direktor kasni" },
    { id: "a7", who: "adi", gap: 0.3, say: "Eto, strašan" },
    { id: "b2", who: "selma", gap: 0.62, say: "A vi, direktore" },
    { id: "r5", who: "dir", gap: 0.4, say: "Ništa. Ima drugi na Čeiru" },
    { id: "a8", who: "adi", gap: 2.35, say: "Drago mi je, direktore" },
    { id: "r6", who: "dir", gap: 1.9, say: "Izvinite što kasnim. Pustio sam jednog preko reda" },
    { id: "r7", who: "dir", gap: 0.95, say: "Znači, ja sam strašan" },
    { id: "a9", who: "adi", gap: 0.38, say: "Strašno dobar" },
    { id: "r8", who: "dir", gap: 0.4, say: "Zašto da te primim" },
    { id: "a10", who: "adi", gap: 0.45, say: "Dobro sam ošišan" },
    { id: "r9", who: "dir", gap: 0.52, say: "Primljen" },
    { id: "a11", who: "adi", gap: 0.58, say: "Nije strašan" },
    { id: "s2", who: "sek", gap: 0.35, say: "Čekaj ponedjeljak" },
  ],
  maxLength: 42, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: REAL recorded tracks only ---------- */
  music: { file: "assets/audio/music-swing.wav", volume: 0.3, floorDb: -36,
    edit: { stops: [["mstop", "mres"], ["mstop2", "mres2"], ["mstop3", "mres3"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = { a1in: 0.02 };
    c.bar1 = L.s("b1") - 0.16;                         // the barber
    c.nem = L.s("a2") - 0.12;
    c.jaI = L.s("r1") - 0.2;                           // the man in the chair
    c.mol = L.e("r1") + 0.06;                          // please, sir
    c.gdje = L.s("r2") - 0.14;
    c.gore = L.s("a4") - 0.12;
    c.groz = L.e("a4") + 0.04;                         // her scissors stop
    c.mstop = c.groz;
    c.r3in = L.s("r3") - 0.3;
    c.uz = L.s("a5") - 0.14;
    c.sj = L.s("r4") - 0.5;                            // he gets up
    c.mres = L.e("r4") + 0.08;
    c.cut = L.e("r4") + 0.12; c.neat = c.cut + 0.78; c.cutEnd = c.cut + 1.2;   // the haircut
    c.run = L.e("a6") - 0.12; c.upA = c.run + 0.4; c.atA = c.upA + 0.76;       // lift, one: Adi goes up
    c.out1 = c.atA + 0.02;
    c.sek1 = L.s("s1") - 0.1;
    c.dive = L.e("a7") + 0.1; c.shop2 = c.dive + 0.42; // down again, through every floor
    c.phIn = L.w("r5", "na") - 0.1; c.appIn = c.phIn;
    c.tapB = c.phIn - 1.5; c.svc = c.phIn - 1.2; c.tapS = c.phIn - 0.6;
    c.roll = c.phIn + 0.2; c.stripeT = c.roll + 0.1;
    c.tapZ = Math.max(L.e("r5") + 0.1, c.phIn + 0.95); c.done = c.tapZ + 0.08; c.phOut = c.done + 0.62; c.back2 = c.phOut + 0.02;
    c.upD = c.phOut + 0.1; c.atD = L.e("a8") + 0.3;   // lift, two: the director goes up
    c.near = L.s("a8") - 0.16;
    c.ding = c.atD; c.mstop2 = L.s("r6") - 0.72; c.out2 = c.ding + 0.14;
    c.turn = c.out2 + 0.5; c.see = L.s("r6") - 0.72;       // he turns, smiles, and only then knows the face
    c.red = L.w("r6", "Pustio") - 0.05;                // the penny drops
    c.froze = L.e("r6") + 0.06;
    c.dak = L.s("r7") - 0.2;
    c.gd = L.s("a9") - 0.14;
    c.zas = L.s("r8") - 0.16;
    c.osi = L.s("a10") - 0.14;
    c.think = L.e("a10") + 0.06;
    c.prim = L.s("r9") - 0.1;
    c.mres2 = L.e("r9") + 0.02; c.leave = L.e("r9") + 0.1; c.door = c.leave + 0.5;
    c.psst = L.s("a11") - 0.3;
    c.mstop3 = L.s("s2") - 0.04; c.pon = L.s("s2") - 0.1;
    c.logoUp = L.e("s2") + 0.65; c.mres3 = c.logoUp;
    c.endCard = c.logoUp + 0.18; c.filmEnd = c.endCard + 2.3; c.brand = c.filmEnd;
    c.whooshes = [c.upA, c.dive];
    c.hits = [c.r3in, c.dak];
    c.taps = [c.tapZ];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["a1in", "door-bell.mp3", 0.0, 0.07, 0.0, 0.9],
    ["cut", "snip.wav", 0.08, 0.14, 0.0], ["cut", "snip.wav", 0.4, 0.14, 0.0], ["cut", "snip.wav", 0.72, 0.14, 0.0],
    ["neat", "pop.mp3", 0.0, 0.12, 0.0],
    ["atA", "ting.wav", -0.04, 0.12, 0.0],
    ["ding", "ting.wav", -0.04, 0.2, 0.0],
    ["door", "thud.wav", 0.16, 0.16, 0.0],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.05, 0.0], ["hits", "impact-bass-1.mp3", 0.09, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  lock: { date: "utorak, 15. decembar", time: "09:56", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js), the director books another time for today, twelve o'clock */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "9:56",
    barbers: [{ name: "Selma", sub: "Šišanje, brada", next: "Danas u 12:00", look: "leo" }],
    services: [
      { name: "Brada", sub: "20 min", price: "5 €" },
      { name: "Muško šišanje", sub: "30 min", price: "10 €" },
      { name: "Šišanje + brada", sub: "45 min", price: "15 €" },
      { name: "Dječije šišanje", sub: "20 min", price: "7 €" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 4 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "15. decembar", long: "Utorak, 15. decembar", phrase: ["", "danas"] },
      { label: "Sutra", sub: "16. decembar", long: "Srijeda, 16. decembar", phrase: ["", "sutra"] },
      { label: "Četvrtak", sub: "17. decembar", long: "Četvrtak, 17. decembar", phrase: ["u ", "četvrtak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["12:00", "12:30", "13:00"], timesPick: ["12:00", "12:30", "13:00"], timePick: 0, endTime: "12:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Selma", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Utorak, 15. decembar"], ["Vrijeme", "12:00 – 12:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Kod Selme", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
