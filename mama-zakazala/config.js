/* config.js: the source of truth for "Mama zakazala" (2026-12-14, overnight). Brief: BRIEF.md. The world is lib/west2d.js: a western standoff in a barber shop.
   Every time is a named cue computed from the voice; nothing is hard-coded in lib/. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS); the owner records the real ones */
  voice: { provider: "edge", lufs: -19, tempo: 1.0 },
  voices: {
    crveni: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+18%", pitch: "+6Hz", volume: "-10%" },
    stari: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+6%", pitch: "-10Hz", volume: "-10%" },
    frizer: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+18%", pitch: "+20Hz" },
    medo: { provider: "edge", id: "bs-BA-GoranNeural", rate: "-4%", pitch: "-36Hz" },
    svi: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+8%", pitch: "-4Hz", volume: "+10%" },   // in the real recording: four men together
    mama: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+14%", pitch: "-12Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "c1", who: "crveni", gap: 0.12, say: "Ne gledaj ga" },
    { id: "o1", who: "stari", gap: 0.22, say: "Ko je to" },
    { id: "c2", who: "crveni", gap: 0.22, say: "Izbacivač. Izbacio je pola grada" },
    { id: "m1", who: "medo", gap: 0.5, say: "Šišanje" },
    { id: "b1", who: "frizer", gap: 0.45, say: "Imate li termin" },
    { id: "m2", who: "medo", gap: 1.35, say: "Imam" },
    { id: "m3", who: "medo", gap: 0.95, say: "Mama zakazala" },
    { id: "m4", who: "medo", gap: 0.4, say: "Sinoć, preko Čeira" },
    { id: "b2", who: "frizer", gap: 0.95, say: "A kako ćemo" },
    { id: "m5", who: "medo", gap: 0.3, say: "Čekaj" },
    { id: "a1", who: "mama", gap: 0.95, say: "Sine, jesi li jeo" },
    { id: "m6", who: "medo", gap: 0.3, say: "Jesam, mama" },
    { id: "a2", who: "mama", gap: 0.8, say: "Majstore, uši da mu se vide" },
    { id: "b3", who: "frizer", gap: 0.22, say: "Razumijem" },
    { id: "a3", who: "mama", gap: 0.35, say: "A ti u crvenom, sjedi pravo" },
    { id: "b4", who: "frizer", gap: 1.4, say: "Gotovo. I lizalica, mama rekla" },
    { id: "m7", who: "medo", gap: 0.6, say: "Ima li od jagode" },
    { id: "c3", who: "crveni", gap: 1.15, say: "Teta, zakažite i meni" },
    { id: "a4", who: "mama", gap: 0.3, say: "Hoću, sine. Jeste li svi jeli" },
    { id: "b5", who: "svi", gap: 0.4, say: "Jesmo, mama" },
  ],
  maxLength: 44, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: REAL recorded tracks only ---------- */
  music: { file: "assets/audio/music-agent.wav", volume: 0.27, floorDb: -36,
    edit: { stops: [["mstop", "mres", "assets/audio/music-trumpet.wav", 0], ["mstop2", "mres2"], ["mstop3", "mres3"], ["mstop4", "mres4"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    c.push = 0.5;                                      // the little doors swing open, he steps in
    c.who = L.w("c2", "Izbacio") - 0.1;                // full picture: his face
    c.m1 = L.s("m1") - 0.3;
    c.ask = L.s("b1") - 0.2;
    c.eyes = L.e("b1") + 0.12;                         // three pairs of eyes
    c.tick = c.eyes + 0.1;
    c.imam = L.s("m2") - 0.22;                         // his hand goes into the jacket
    c.reach = L.e("m2") + 0.05;
    c.draw = L.s("m3") - 0.42;                         // out comes... the phone
    c.mstop = c.draw; c.mres = L.e("m3") + 0.1;
    c.relief = L.e("m3") + 0.1;
    c.phIn = L.w("m4", "preko") - 0.02; c.appIn = c.phIn;
    c.tapB = c.phIn - 1.5; c.svc = c.phIn - 1.2; c.tapS = c.phIn - 0.6;
    c.roll = c.phIn + 0.2; c.stripeT = c.roll + 0.1;
    c.tapZ = c.phIn + 1.0; c.done = c.tapZ + 0.08; c.phOut = c.done + 0.66; c.back = c.phOut + 0.02;
    c.chair = c.phOut + 0.04;                          // he sits, the barber asks
    c.dial = L.e("m5") + 0.04;
    c.mom = L.s("a1") - 0.3;                           // the split: Mama on the phone above, he below
    c.mstop2 = c.mom; c.glare = L.e("m6") + 0.12; c.mres2 = L.s("a2") - 0.04;
    c.ears = L.w("a2", "uši") - 0.1;
    c.salute = L.s("b3") - 0.1;
    c.red = L.s("a3") - 0.16;
    c.straight = L.w("a3", "sjedi") + 0.2;
    c.cut = L.e("a3") + 0.5;                           // the haircut
    c.ready = L.s("b4") - 0.5;                         // the cape is off his face: done
    c.lolly = L.w("b4", "lizalica") - 0.22;
    c.mstop3 = L.e("b4") + 0.1;
    c.stare = c.mstop3 + 0.06;
    c.swap = L.e("m7") + 0.16; c.take = c.swap + 0.3;
    c.mres3 = c.take;
    c.bye = L.s("c3") - 0.5; c.lean = L.s("c3") - 0.2;
    c.last = L.w("a4", "svi") - 0.12;
    c.mstop4 = L.e("a4") - 0.02; c.mres4 = L.s("b5") + 0.02;
    c.logoUp = L.e("b5") + 0.5;
    c.endCard = c.logoUp + 0.18; c.filmEnd = c.endCard + 2.3; c.brand = c.filmEnd;
    c.whooshes = [c.who, c.draw, c.chair, c.mom, c.cut];
    c.taps = [c.tapZ];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["push", "thud.wav", 0.1, 0.16, 0.0],
    ["push", "thud.wav", 0.62, 0.14, 0.0],
    ["m1", "thud.wav", -0.1, 0.12, 0.0],
    ["tick", "click-soft.mp3", 0.1, 0.12, 0.0], ["tick", "click-soft.mp3", 0.5, 0.12, 0.0], ["tick", "click-soft.mp3", 0.9, 0.12, 0.0],
    ["draw", "flap-short.wav", 0.0, 0.16, 0.0, 0.3],
    ["dial", "ring.wav", 0.0, 0.08, 0.0, 0.7],
    ["mom", "pop.mp3", 0.04, 0.12, 0.0],
    ["straight", "scrape.wav", 0.0, 0.08, 0.0, 0.3],
    ["cut", "clipper-on.wav", 0.0, 0.1, 0.0, 0.9],
    ["lolly", "pop.mp3", 0.0, 0.1, 0.0],
    ["swap", "pop.mp3", 0.0, 0.12, 0.0],
    ["take", "flap-short.wav", 0.0, 0.1, 0.0, 0.3],
    ["bye", "pop.mp3", 0.04, 0.12, 0.0],
    ["lean", "flap-short.wav", 0.0, 0.1, 0.0, 0.3],
    ["last", "flap-short.wav", 0.0, 0.1, 0.0, 0.3],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.05, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  lock: { date: "četvrtak, 17. decembar", time: "20:14", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js), on Mama's phone the evening before: tomorrow, twelve o'clock */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "20:14",
    barbers: [{ name: "Adi", sub: "Šišanje, brada", next: "Sutra u 12:00", look: "leo" }],
    services: [
      { name: "Brada", sub: "20 min", price: "5 €" },
      { name: "Muško šišanje", sub: "30 min", price: "10 €" },
      { name: "Šišanje + brada", sub: "45 min", price: "15 €" },
      { name: "Dječije šišanje", sub: "20 min", price: "7 €" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 4 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Sutra", sub: "18. decembar", long: "Petak, 18. decembar", phrase: ["", "sutra"] },
      { label: "Subota", sub: "19. decembar", long: "Subota, 19. decembar", phrase: ["u ", "subotu"] },
      { label: "Ponedjeljak", sub: "21. decembar", long: "Ponedjeljak, 21. decembar", phrase: ["u ", "ponedjeljak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["11:30", "12:00", "12:30"], timesPick: ["11:30", "12:00", "12:30"], timePick: 1, endTime: "12:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Adi", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Petak, 18. decembar"], ["Vrijeme", "12:00 – 12:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Kod Adija", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
