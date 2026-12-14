/* config.js: the source of truth for "Jesi slobodan?" v1 (2026-12-14). A first date seen from INSIDE the barber's phone on the table: "Ko je Vanja?"
   Brief: BRIEF.md. World: lib/slobodan2d.js (the restaurant from below, Vanja, Saša, the bed at three in the morning). Every time is a named cue computed from the voice. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS): the owner records / generates the real ones */
  voice: { provider: "edge", lufs: -19 },
  voices: {
    lejla: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+12%", pitch: "+4Hz" },
    adi: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+14%", pitch: "-2Hz" },
    waiter: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+8%", pitch: "-6Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "l1", who: "lejla", gap: 0.62, say: "Ko je Vanja" },
    { id: "a1", who: "adi", gap: 0.22, say: "Klijent" },
    { id: "l2", who: "lejla", gap: 1.95, say: "A Saša" },
    { id: "a2", who: "adi", gap: 0.2, say: "I Saša je klijent" },
    { id: "l3", who: "lejla", gap: 1.55, say: "Koliko ih imaš" },
    { id: "a3", who: "adi", gap: 0.3, say: "Dvjesto" },
    { id: "l4", who: "lejla", gap: 0.6, say: "Dvjesto" },
    { id: "a4", who: "adi", gap: 0.16, say: "Frizer sam" },
    { id: "l5", who: "lejla", gap: 0.3, say: "Naravno" },
    { id: "w1", who: "waiter", gap: 0.75, say: "Izvini, jesi slobodan sutra" },
    { id: "l6", who: "lejla", gap: 0.3, say: "I on" },
    { id: "w2", who: "waiter", gap: 0.6, say: "Za šišanje" },
    { id: "a5", who: "adi", gap: 0.95, say: "Pišu mi i u tri ujutro" },
    { id: "l7", who: "lejla", gap: 0.55, say: "Moj brat zakaže na Čeiru. A njegov frizer večera" },
    { id: "a6", who: "adi", gap: 3.95, say: "Sedam dana mi niko nije pisao" },
    { id: "a7", who: "adi", gap: 2.05, say: "A ti? Jesi slobodna sutra" },
    { id: "l8", who: "lejla", gap: 0.95, say: "Zakaži" },
  ],
  maxLength: 50, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: a REAL recorded track (a calm small jazz band, like in a restaurant). It stops at "Dvjesto", and when the phone lies face down ---------- */
  music: { file: "assets/audio/music.src.wav", volume: 0.34, floorDb: -36, edit: { stops: [["hush", "tray"], ["flip", "lift"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    c.m1 = 0.1;                                         // "Vanja: Jesi slobodan večeras?"
    c.va = L.e("a1") + 0.12;                            // who Vanja is
    c.vaOut = c.va + 1.05;
    c.m2 = c.vaOut + 0.1;                               // "Saša: Trebaš mi hitno!"
    c.sa = L.e("a2") + 0.12;
    c.saOut = c.sa + 1.05;
    c.hush = L.s("a3") - 0.06;                          // "Dvjesto."
    c.storm = L.s("a4") + 0.2;                          // and now they all write
    c.up = L.e("l5") - 0.14;                             // she gets up
    c.msgOut = c.up + 0.06;
    c.waiter = L.s("w1") - 0.5;
    c.tray = L.s("w2") - 0.34;                          // the tray comes down: his hair
    c.sit = L.e("w2") + 0.2;
    c.bed = L.s("a5") + 0.12;                           // three in the morning
    c.bedOut = L.e("a5") + 0.3;
    c.phIn = L.e("l7") + 0.04;
    c.appIn = c.phIn; c.tapB = c.phIn - 0.2; c.svc = c.phIn + 0.16;
    c.tapS = c.svc + 0.56;
    c.roll = c.tapS + 0.26;
    c.stripeT = 0;
    c.tapZ = c.roll + 0.72;
    c.done = c.tapZ + 0.08;
    c.phOut = c.done + 0.66;
    c.week = c.phOut + 0.06;                            // the same table, a week later
    c.push = L.e("a6") + 0.24;
    c.hand = c.push + 1.0;                              // he reaches for the phone
    c.flip = c.hand + 0.34;                             // face down
    c.lift = L.e("a7") + 0.36;                          // she picks it up
    c.logoUp = L.e("l8") + 0.75;
    c.endCard = c.logoUp + 0.18;
    c.filmEnd = c.endCard + 2.3;
    c.brand = c.filmEnd;
    c.whooshes = [c.va - 0.04, c.sa - 0.04, c.bed - 0.04, c.week - 0.04];
    c.taps = [c.tapS, c.tapZ];
    c.storms = [0, 1, 2, 3, 4].map((i) => c.storm + i * 0.2);
    c.storms.forEach((v, i) => { c[`storm${i}`] = v; });
    c.bedM = c.bed + 0.3;
    c.buzz = [c.m1, c.m2, ...c.storms, c.bed + 0.3, c.push];
    c.turns = [c.flip + 0.14];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["tray", "pop.mp3", 0.08, 0.1, 0.0],
    ["push", "ting.wav", 0.04, 0.09, 0.0],
    ["flip", "thud.wav", 0.2, 0.16, 0.0],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0], ["buzz", "buzz-wood-s.wav", 0.16, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  push: { app: "Chairo", when: "sada", title: "Novi termin", body: "Vanja · sutra · 10:00" },
  /* the messages that drop on HIS (= the viewer's) screen: [cue, name, text, right-hand text, out cue] */
  msgs: [
    ["m1", "Vanja", "Jesi slobodan večeras?", "sada", "vaOut"],
    ["m2", "Saša", "Trebaš mi hitno!", "sada", "saOut"],
    ["storm0", "Dado", "Imaš li mjesta sutra?", "sada", "msgOut"],
    ["storm1", "Mirza", "Jel može danas?", "sada", "msgOut"],
    ["storm2", "Saša", "Gdje si???", "sada", "msgOut"],
    ["storm3", "Kenan", "Evo me za 5 min", "sada", "msgOut"],
    ["storm4", "Vanja", "Jesi slobodan?", "sada", "msgOut"],
    ["bedM", "Vanja", "Spavaš?", "03:07", "bedOut"],
  ],
  lock: { date: "subota, 19. decembar", time: "09:54", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js): Vanja books tomorrow at ten */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "22:41",
    barbers: [{ name: "Adi", sub: "Šišanje, brada", next: "Sutra u 10:00", look: "leo" }],
    services: [
      { name: "Brada", sub: "20 min", price: "5 €" },
      { name: "Muško šišanje", sub: "30 min", price: "10 €" },
      { name: "Šišanje + brada", sub: "45 min", price: "15 €" },
      { name: "Dječije šišanje", sub: "30 min", price: "7 €" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 4 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Sutra", sub: "19. decembar", long: "Subota, 19. decembar", phrase: ["", "sutra"] },
      { label: "Ponedjeljak", sub: "21. decembar", long: "Ponedjeljak, 21. decembar", phrase: ["u ", "ponedjeljak"] },
      { label: "Utorak", sub: "22. decembar", long: "Utorak, 22. decembar", phrase: ["u ", "utorak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["10:00"], timesPick: ["10:00"], timePick: 0, endTime: "10:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Adi", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Subota, 19. decembar"], ["Vrijeme", "10:00 – 10:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Adi", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
