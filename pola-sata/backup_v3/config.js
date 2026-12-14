/* config.js: the source of truth for "Pola sata" (2026-12-13, overnight). Brief: BRIEF.md. The world is lib/strip2d.js: one comic page, eight panels,
   the camera flies from panel to panel. Every time is a named cue computed from the voice; nothing is hard-coded in lib/. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS); the owner records the real ones */
  voice: { provider: "edge", lufs: -19, tempo: 1.0 },
  voices: {
    sanela: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+16%", pitch: "-4Hz" },
    mirza: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+18%", pitch: "+6Hz" },
    kemal: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+10%", pitch: "-12Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "s1", who: "sanela", gap: 0.14, say: "Rekao si pola sata" },
    { id: "m1", who: "mirza", gap: 0.3, say: "Bio sam kod frizera" },
    { id: "s2", who: "sanela", gap: 0.24, say: "Pet sati kod frizera" },
    { id: "m2", who: "mirza", gap: 0.62, say: "Ispred mene šest ljudi" },
    { id: "m3", who: "mirza", gap: 0.42, say: "Onda uđe čovjek sa tri sina" },
    { id: "m4", who: "mirza", gap: 0.72, say: "Onda majstor ode na ručak" },
    { id: "s3", who: "sanela", gap: 0.62, say: "Skini kapu" },
    { id: "s4", who: "sanela", gap: 1.75, say: "Pa ti se nisi ni ošišao" },
    { id: "m5", who: "mirza", gap: 0.42, say: "Nisam došao na red" },
    { id: "s5", who: "sanela", gap: 0.5, say: "Daj taj telefon" },
    { id: "s6", who: "sanela", gap: 0.5, say: "Evo ti Čeiro, sutra u deset" },
    { id: "k1", who: "kemal", gap: 1.25, say: "Mirza, izvoli" },
    { id: "m6", who: "mirza", gap: 1.5, say: "Evo me" },
    { id: "s7", who: "sanela", gap: 0.55, say: "Već" },
    { id: "m7", who: "mirza", gap: 0.3, say: "Rekao sam pola sata" },
    { id: "s8", who: "sanela", gap: 0.6, say: "Ko se ošiša za pola sata" },
    { id: "s9", who: "sanela", gap: 0.35, say: "Sjedi" },
  ],
  maxLength: 44, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: REAL recorded tracks only ---------- */
  music: { file: "assets/audio/music-strip.wav", volume: 0.27, floorDb: -36,
    edit: { stops: [["mstop", "mres"], ["mstop2", "mres2"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* panel 1: the questioning */
    c.lamp = 0.02;
    c.him = L.s("m1") - 0.14;
    c.clk = L.s("s2") - 0.12;                          // the wall clock: 13:00 -> 18:00
    /* panel 2: six men in front of him */
    c.pB = L.s("m2") - 0.3;
    c.panB = L.s("m2") - 0.02; c.panB2 = L.e("m2") + 0.12;
    c.six = L.w("m2", "šest");
    /* panel 3: the father with three sons */
    c.pC = L.s("m3") - 0.24;
    c.dad = L.w("m3", "uđe") - 0.05;
    c.son1 = L.w("m3", "tri") - 0.06; c.son2 = c.son1 + 0.2; c.son3 = c.son2 + 0.2;
    /* panel 4: the barber goes to lunch */
    c.pD = L.s("m4") - 0.26;
    c.sign = L.w("m4", "ode") - 0.04;
    c.gone = L.w("m4", "ručak");
    /* panel 5: the cap */
    c.pE = L.s("s3") - 0.4;
    c.mstop = L.e("s3") + 0.04;
    c.grab = L.e("s3") + 0.42;
    c.capOff = c.grab + 0.42;
    c.mres = L.s("m5") - 0.16;
    /* panel 6: closed */
    c.pF = L.s("m5") - 0.2;
    c.shutF = L.w("m5", "red") - 0.1;
    c.pE2 = L.s("s5") - 0.3;
    /* the app */
    c.phIn = L.s("s6") - 0.2; c.appIn = c.phIn;
    /* v1b: one screen, not three: the barber and the service are picked before the phone is seen; she only picks the time */
    c.tapB = c.phIn - 1.5;
    c.svc = c.phIn - 1.2;
    c.tapS = c.phIn - 0.6;
    c.roll = c.phIn + 0.5;
    c.stripeT = c.roll + 0.06;
    c.tapZ = Math.max(L.e("s6") + 0.04, c.roll + 0.72);
    c.done = c.tapZ + 0.08;
    c.phOut = c.done + 0.72;
    c.back = c.phOut + 0.02;
    /* panel 7: ten o'clock, his turn */
    c.pH = c.phOut + 0.04;
    c.cutH = L.e("k1") + 0.12;                         // the hair flies
    c.cutH2 = c.cutH + 0.62;                           // done
    /* panel 8: back in half an hour */
    c.pI = L.s("m6") - 0.42;
    c.enter = c.pI + 0.1;
    c.clk2 = L.e("m6") + 0.12;                         // she looks at the clock
    c.her2 = L.s("s7") - 0.12;
    c.him2 = L.s("m7") - 0.12;
    c.mstop2 = L.e("m7") + 0.06;
    c.lamp2 = L.s("s8") - 0.16;                        // KLIK
    c.mres2 = L.e("s9") + 0.02;
    c.sjedi = L.s("s9") - 0.08;
    c.lookUs = L.e("s9") + 0.1;
    c.page = c.lookUs + 0.62;                          // the whole page
    c.logoUp = c.page + 1.0;
    c.endCard = c.logoUp + 0.18;
    c.filmEnd = c.endCard + 2.3;
    c.brand = c.filmEnd;
    c.whooshes = [c.pB, c.pC, c.pD, c.pE, c.pF, c.pE2, c.pH, c.pI, c.page];
    c.taps = [c.tapZ];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["lamp", "click-soft.mp3", 0.0, 0.3, 0.0],
    ["clk", "click-soft.mp3", 0.06, 0.12, 0.0],
    ["clk", "click-soft.mp3", 0.4, 0.12, 0.0],
    ["dad", "door-bell.mp3", 0.0, 0.08, 0.0, 0.9],
    ["son1", "pop.mp3", 0.0, 0.07, 0.0],
    ["son2", "pop.mp3", 0.0, 0.07, 0.0],
    ["son3", "pop.mp3", 0.0, 0.07, 0.0],
    ["sign", "flap-short.wav", 0.0, 0.12, 0.0, 0.3],
    ["grab", "flap-short.wav", 0.0, 0.08, 0.0, 0.3],
    ["capOff", "flap-light.wav", 0.0, 0.2, 0.0, 0.5],
    ["capOff", "pop.mp3", 0.02, 0.16, 0.0],
    ["shutF", "thud.wav", 0.0, 0.2, 0.0],
    ["pH", "door-bell.mp3", 0.16, 0.07, 0.0, 0.9],
    ["cutH", "snip.wav", 0.0, 0.16, 0.0],
    ["cutH", "snip.wav", 0.24, 0.14, 0.0],
    ["cutH", "snip.wav", 0.46, 0.14, 0.0],
    ["clk2", "click-soft.mp3", 0.06, 0.12, 0.0],
    ["lamp2", "click-soft.mp3", 0.0, 0.34, 0.0],
    ["lamp2", "impact-bass-1.mp3", 0.02, 0.07, 0.0, 0.8],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  lock: { date: "petak, 18. decembar", time: "18:04", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js): tomorrow, ten o'clock */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "18:04",
    barbers: [{ name: "Kemal", sub: "Šišanje, brada", next: "Sutra u 9:30", look: "leo" }],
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
    timesStart: ["9:30", "10:00", "11:30"], timesPick: ["9:30", "10:00", "11:30"], timePick: 1, endTime: "10:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Kemal", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Subota, 19. decembar"], ["Vrijeme", "10:00 – 10:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Kod Kemala", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
