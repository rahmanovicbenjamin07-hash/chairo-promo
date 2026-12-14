/* config.js: the source of truth for "Kao tata" v1 (2026-12-14). A boy wants a haircut like his dad's; his dad is bald. And why are there two
   bookings? Brief: BRIEF.md. World: lib/tata2d.js (shop, home, the crayon drawing, the rest). Every time is a named cue computed from the voice. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS): the owner records / generates the real ones */
  voice: { provider: "edge", lufs: -19 },
  voices: {
    kid: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+10%", pitch: "+70Hz" },
    tata: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+14%", pitch: "-4Hz" },
    neno: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+14%", pitch: "+6Hz" },
    mama: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+16%", pitch: "-8Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "k1", who: "kid", gap: 0.12, say: "Majstore, hoću frizuru kao tata" },
    { id: "b1", who: "neno", gap: 1.15, say: "A kakvu ima tata" },
    { id: "k2", who: "kid", gap: 0.12, say: "Kratku" },
    { id: "b2", who: "neno", gap: 0.14, say: "Koliko kratku" },
    { id: "k3", who: "kid", gap: 0.16, say: "Skroz, sutra nas slikaju u školi" },
    { id: "b3", who: "neno", gap: 0.45, say: "Saša, može" },
    { id: "t1", who: "tata", gap: 0.16, say: "Može, može" },
    { id: "t2", who: "tata", gap: 0.85, say: "Uf, što je ovdje toplo" },
    { id: "k4", who: "kid", gap: 1.0, say: "Eto, kao tata" },
    { id: "t3", who: "tata", gap: 0.45, say: "Sine, ovo nije frizura, ovo su godine" },
    { id: "b4", who: "neno", gap: 0.6, say: "A za koga je drugi termin" },
    { id: "m1", who: "mama", gap: 1.3, say: "Vodi ga na šišanje" },
    { id: "t4", who: "tata", gap: 0.3, say: "Nađem na Čeiru termin za njega" },
    { id: "t5", who: "tata", gap: 1.8, say: "I jedan za mene" },
    { id: "b5", who: "neno", gap: 1.5, say: "A šta tebi da šišam" },
    { id: "t6", who: "tata", gap: 0.3, say: "Ništa, samo da sjedim pola sata u miru" },
    { id: "m2", who: "mama", gap: 1.75, say: "Gdje ste" },
    { id: "k5", who: "kid", gap: 0.2, say: "Tata se šiša" },
    { id: "m3", who: "mama", gap: 0.5, say: "Šta se šiša" },
  ],
  maxLength: 42, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: a REAL recorded track. Dead stop when the hat comes off, back for the flashback; silent again for the half hour of peace ---------- */
  music: { file: "assets/audio/music.src.wav", volume: 0.27, floorDb: -36, edit: { stops: [["hatOff", "mres"], ["peace", "mres2"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* 1. the hook, and the dad: he lifts the hat and scratches his head (PEAK 1: the viewer knows) */
    c.pan = L.w("k1", "tata") - 0.02;
    c.lift = L.e("k1") + 0.12;
    c.drop = c.lift + 0.52;
    c.two = L.s("b1") - 0.1;
    /* 2. what it will look like: his own drawing of the class photo (PEAK 2) */
    c.draw = L.w("k3", "sutra") - 0.06;
    c.flash1 = L.e("k3") - 0.3;
    c.ask = L.s("b3") - 0.14;
    c.may = L.s("t1") - 0.1;
    c.clipOn = L.e("t1") + 0.1;
    /* 3. the hat comes off; the clipper stops (PEAK 3) */
    c.hot = L.s("t2") - 0.1;
    c.hatOff = L.w("t2", "toplo") + 0.1;
    c.stare = c.hatOff + 0.4;
    c.stare2 = c.stare + 0.5;
    c.kao = L.s("k4") - 0.1;
    c.years = L.s("t3") - 0.1;
    c.second = L.s("b4") - 0.14;
    /* 4. earlier at home + the app, twice */
    c.back = L.e("b4") + 0.04;                         // into the clock on the wall: its hands run backwards
    c.home = L.s("m1") - 0.5;
    c.mres = c.home;
    c.find = L.s("t4") - 0.06;
    c.phIn = L.w("t4", "Čeiru") - 0.2;
    c.appIn = c.phIn; c.tapB = c.phIn - 0.2; c.svc = c.phIn + 0.16;
    c.tapS = c.svc + 0.48;
    c.roll = c.tapS + 0.26;
    c.tapZ = Math.max(L.e("t4") + 0.02, c.roll + 0.62);
    c.done = c.tapZ + 0.08;
    c.phOut = c.done + 0.66;
    c.chaos = c.phOut + 0.04;
    c.ball = c.chaos + 0.5;                            // the ball, off his head
    c.ph2In = L.s("t5") - 0.12;
    c.tapZ2 = Math.max(L.e("t5") + 0.04, c.ph2In + 0.75);
    c.done2 = c.tapZ2 + 0.6;                           // (off screen)
    c.ph2Out = c.tapZ2 + 0.2;                         // straight to his phone: the push says it is booked
    c.shelf = c.ph2Out + 0.06;
    c.push = c.shelf + 0.14;
    c.shelfOut = L.s("b5") - 0.14;
    /* 5. the answer: half an hour of peace */
    c.what = L.s("b5") - 0.06;
    c.none = L.s("t6") - 0.1;
    c.rest = L.w("t6", "pola") - 0.1;
    c.peace = L.e("t6") + 0.05;
    c.ring = L.s("m2") - 0.78;
    c.mom = L.s("m2") - 0.12;
    c.mres2 = c.ring;
    c.kid2 = L.s("k5") - 0.08;
    c.mom2 = L.e("k5") + 0.1;
    c.zoom = L.s("m3") - 0.04;
    c.us = L.e("m3") + 0.16;
    c.logoUp = c.us + 0.4;
    c.endCard = c.logoUp + 0.18;
    c.filmEnd = c.endCard + 2.3;
    c.brand = c.filmEnd;
    c.whooshes = [c.two, c.back, c.chaos, c.shelf, c.rest];
    c.taps = [c.tapS, c.tapZ, c.tapZ2];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["lift", "flap-short.wav", 0.0, 0.08, 0.0, 0.3],
    ["lift", "ting.wav", 0.14, 0.08, 0.0],
    ["flash1", "shutter.wav", 0.0, 0.14, 0.0, 0.5],
    ["clipOn", "clipper-on.wav", 0.0, 0.26, 0.0, "stare"],
    ["hatOff", "flap-light.wav", 0.0, 0.09, 0.0, 0.3],
    ["hatOff", "ting.wav", 0.16, 0.1, 0.0],
    ["stare", "impact-bass-1.mp3", 0.1, 0.06, 0.0, 0.6],
    ["chaos", "thud.wav", 0.05, 0.1, 0.0], ["chaos", "thud.wav", 0.3, 0.1, 0.0], ["chaos", "thud.wav", 0.75, 0.1, 0.0],
    ["ball", "pop.mp3", 0.0, 0.12, 0.0],
    ["push", "ting.wav", 0.06, 0.09, 0.0],
    ["push", "haptic.wav", 0.04, 0.1, 0.0],
    ["ring", "ring.wav", 0.0, 0.22, 0.0, "mom"],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "NENO" },
  push: { app: "Chairo", when: "sada", title: "Novi termin", body: "Saša · danas · 17:30" },
  lock: { date: "ponedjeljak, 14. decembar", time: "15:42", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
};
/* the real Chairo client app (lib/screens.js): 17:00 for the boy, then 17:30 for the dad */
(function () {
  const mk = (o) => ({
    appFont: "Plus Jakarta Sans", statusTime: "15:40",
    barbers: [{ name: "Neno", sub: "Šišanje, brada", next: "Danas u 17:00", look: "leo" }],
    services: [
      { name: "Muško šišanje", sub: "30 min", price: "10 €" },
      { name: "Dječije šišanje", sub: "30 min", price: "7 €" },
      { name: "Brada", sub: "20 min", price: "5 €" },
      { name: "Šišanje + brada", sub: "45 min", price: "15 €" },
    ],
    serviceStart: 0, servicePick: o.pick, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 4 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "14. decembar", long: "Ponedjeljak, 14. decembar", phrase: ["", "danas"] },
      { label: "Utorak", sub: "15. decembar", long: "Utorak, 15. decembar", phrase: ["u ", "utorak"] },
      { label: "Srijeda", sub: "16. decembar", long: "Srijeda, 16. decembar", phrase: ["u ", "srijedu"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: o.times, timesPick: o.times, timePick: 0, endTime: o.end,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: `Zakaži · ${o.price}`,
    title: ["Neno", " mi radi", o.svc, ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: `${o.svcL} · 30 min`, price: o.price,
      rows: [["Dan", "Ponedjeljak, 14. decembar"], ["Vrijeme", `${o.times[0]} – ${o.end}`], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Neno", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  });
  window.Z.booking = mk({ pick: 1, times: ["17:00", "17:30"], end: "17:30", price: "7 €", svc: "dječije šišanje", svcL: "Dječije šišanje" });
  window.Z.booking2 = mk({ pick: 0, times: ["17:30"], end: "18:00", price: "10 €", svc: "muško šišanje", svcL: "Muško šišanje" });
})();
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
