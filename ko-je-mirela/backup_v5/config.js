/* config.js: the source of truth for "Ko je Mirela?" (2026-12-13). Brief: BRIEF.md. Engine: kod-njenih. World: lib/mirela2d.js
   (home · street with three stops · Mirela's shop). Every time is a named cue computed from the voice. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS); the owner records the real ones */
  voice: { provider: "edge", lufs: -19, tempo: 1.0 },
  voices: {
    maja: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+18%", pitch: "+10Hz" },
    majaN: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+24%", pitch: "+2Hz" },
    denis: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+22%", pitch: "+10Hz" },
    mirela: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+6%", pitch: "-22Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "m1", who: "maja", gap: 0.1, say: "Ko je Mirela" },
    { id: "d1", who: "denis", gap: 0.3, say: "Koja Mirela" },
    { id: "m2", who: "maja", gap: 0.2, say: "Ova što te čeka danas u šest" },
    { id: "d2", who: "denis", gap: 0.3, say: "Ma idem ja kod Damira, na utakmicu" },
    { id: "m3", who: "maja", gap: 0.55, say: "Damir je u Beču" },
    { id: "m4", who: "majaN", gap: 0.7, say: "I normalno, krenula sam za njim" },
    { id: "m5", who: "majaN", gap: 0.4, say: "Prvo je kupio cvijeće" },
    { id: "m6", who: "majaN", gap: 0.3, say: "Meni ga nije kupio od mature" },
    { id: "m7", who: "majaN", gap: 0.45, say: "Onda je ušao kod nje" },
    { id: "m8", who: "maja", gap: 1.75, say: "Ko je Mirela" },
    { id: "r1", who: "mirela", gap: 0.75, say: "Ja, dušo" },
    { id: "r2", who: "mirela", gap: 0.25, say: "Zatvori vrata, promaja" },
    { id: "m9", who: "maja", gap: 0.5, say: "Frizerka" },
    { id: "d4", who: "denis", gap: 0.35, say: "Jutros je u Čeiru imala samo jedan termin" },
    { id: "m10", who: "maja", gap: 0.8, say: "A što si slagao" },
    { id: "d5", who: "denis", gap: 0.4, say: "Godišnjica nam je" },
    { id: "m12", who: "maja", gap: 0.5, say: "Danas" },
    { id: "r3", who: "mirela", gap: 0.5, say: "Zakazao, došao na vrijeme" },
    { id: "r4", who: "mirela", gap: 0.25, say: "Takvog ne prati, takvog čuvaj" },
    { id: "d6", who: "denis", gap: 1.5, say: "Ko je Marko" },
    { id: "m11", who: "maja", gap: 0.35, say: "Koji Marko" },
  ],
  maxLength: 44, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: two REAL recorded tracks: funk (home, shop) and the spy track while she follows him ---------- */
  music: { file: "assets/audio/music-funk.wav", volume: 0.27, floorDb: -36,
    edit: { stops: [["mstop", "mres", "assets/audio/music-agent.wav", 0], ["mstop2", "mres2", "assets/audio/music-funk.wav", 16.0], ["mstop3", "mres3"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* 1. home */
    c.den = L.s("d1") - 0.12;                          // to Denis
    c.phUp = L.s("m2") - 0.12;                         // she holds the phone out: the push
    c.push = L.w("m2", "čeka") - 0.1;
    c.phDown = L.s("d2") - 0.16;
    c.spray1 = L.s("d2") + 0.1; c.spray2 = L.w("d2", "Damira") + 0.05;
    c.leave = L.w("d2", "utakmicu") - 0.1;
    c.slam = L.e("d2") + 0.34;
    c.card = L.w("m3", "Beču") - 0.12;                 // the postcard on the fridge
    c.mstop = c.card;
    c.eyes1 = L.e("m3") + 0.3;                         // her face
    /* 2. the street */
    c.street = L.s("m4") - 0.16;
    c.mres = c.street;
    c.peek = L.w("m4", "krenula") - 0.06;
    c.hide = L.e("m4") + 0.02;
    c.stall = L.s("m5") - 0.2;
    c.flow = L.w("m5", "cvijeće") - 0.08;
    c.pop = L.s("m6") - 0.08;                          // her head comes up out of the flowers
    c.prom = L.w("m6", "mature");
    c.door = L.s("m7") - 0.22;
    c.in = L.w("m7", "ušao") - 0.1;
    c.shut = L.e("m7") + 0.02;
    c.shadow = c.shut + 0.14;                          // the two shadows on the curtain
    c.boil = c.shadow + 0.6;
    /* 3. the shop */
    c.burst = L.s("m8") - 0.16;
    c.mstop2 = c.burst;
    c.reveal = L.e("m8") + 0.1;                        // whip to the chair
    c.ja = L.s("r1");
    c.wind = L.s("r2") - 0.1;
    c.close = L.e("r2") + 0.12;                        // the door closes
    c.mres2 = c.close + 0.12;
    c.ask = L.s("m9") - 0.2;
    /* the app */
    c.phIn = L.w("d4", "imala") - 0.2; c.appIn = c.phIn;
    c.tapB = c.phIn - 1.5;
    c.svc = c.phIn - 1.2;
    c.tapS = c.phIn - 0.6;
    c.roll = c.phIn + 0.2;
    c.stripeT = c.roll + 0.06;
    c.tapZ = Math.max(L.e("d4") + 0.04, c.roll + 0.6);
    c.done = c.tapZ + 0.08;
    c.phOut = c.done + 0.5;
    c.back = c.phOut + 0.02;
    c.ann = L.s("d5") + 0.02;            // the tag on the flowers
    c.mstop3 = c.ann;
    c.forgot = L.s("m12") - 0.2;                       // her eyes
    c.wise = L.s("r3") - 0.16;
    c.mres3 = L.s("r4") - 0.1;
    c.cuvaj = L.w("r4", "čuvaj");
    /* 4. home again: the roles are swapped */
    c.home2 = L.e("r4") + 0.42;
    c.push2 = c.home2 + 0.34;
    c.who2 = L.s("m11") - 0.12;
    c.ph2Down = c.who2 - 0.04;
    c.lookUs = L.e("m11") + 0.1;
    c.logoUp = c.lookUs + 0.85;
    c.endCard = c.logoUp + 0.18;
    c.filmEnd = c.endCard + 2.3;
    c.brand = c.filmEnd;
    c.whooshes = [c.phUp, c.street, c.stall, c.door, c.reveal, c.home2];
    c.taps = [c.tapZ];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["push", "ting.wav", 0.0, 0.09, 0.0],
    ["push", "haptic.wav", 0.0, 0.1, 0.0],
    ["spray1", "spray.wav", 0.0, 0.1, 0.0],
    ["spray2", "spray.wav", 0.0, 0.1, 0.0],
    ["slam", "thud.wav", 0.0, 0.3, 0.0],
    ["card", "impact-bass-1.mp3", 0.04, 0.06, 0.0, 0.7],
    ["hide", "flap-short.wav", 0.0, 0.07, 0.0, 0.3],
    ["pop", "flap-light.wav", 0.0, 0.12, 0.0, 0.5],
    ["shut", "thud.wav", 0.0, 0.14, 0.0],
    ["shadow", "impact-bass-1.mp3", 0.0, 0.06, 0.0, 0.9],
    ["burst", "thud.wav", 0.0, 0.4, 0.0],
    ["burst", "door-bell.mp3", 0.02, 0.1, 0.0, 0.9],
    ["reveal", "snip.wav", 0.34, 0.16, 0.0],
    ["reveal", "snip.wav", 0.6, 0.12, 0.0],
    ["wind", "wind.wav", 0.0, 0.12, 0.0],
    ["close", "thud.wav", 0.1, 0.16, 0.0],
    ["ann", "pop.mp3", 0.0, 0.07, 0.0],
    ["wise", "snip.wav", 0.02, 0.12, 0.0],
    ["push2", "ting.wav", 0.0, 0.09, 0.0],
    ["push2", "haptic.wav", 0.0, 0.1, 0.0],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "KOD MIRELE" },
  push: { app: "Chairo", when: "sada", title: "Termin uskoro", who: "Mirela", rest: ", danas u 18:00" },
  push2: { app: "Chairo", when: "sada", title: "Termin uskoro", who: "Marko", rest: ", danas u 18:00" },
  lock: { date: "petak, 18. decembar", time: "17:20", count: 0, messages: [] },
  lock2: { date: "petak, 25. decembar", time: "17:20", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js): today only 18:00 is left */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "08:10",
    barbers: [{ name: "Mirela", sub: "Šišanje, brada", next: "Danas u 18:00", look: "leo" }],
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
      { label: "Subota", sub: "19. decembar", long: "Subota, 19. decembar", phrase: ["u ", "subotu"] },
      { label: "Ponedjeljak", sub: "21. decembar", long: "Ponedjeljak, 21. decembar", phrase: ["u ", "ponedjeljak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["18:00"], timesPick: ["18:00"], timePick: 0, endTime: "18:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Mirela", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Petak, 18. decembar"], ["Vrijeme", "18:00 – 18:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Kod Mirele", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
