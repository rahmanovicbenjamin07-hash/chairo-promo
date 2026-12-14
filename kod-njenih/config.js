/* config.js: the source of truth for "Kod njenih" v1 (2026-12-13). Dino comes from Vienna with one side of his hair slept flat; tonight he
   meets his girlfriend's father. In the chair he describes the father (bald, moustache, shouts at the TV), and the barber with the
   clipper is bald, has a moustache and a TV on. Brief: BRIEF.md. Engine: ne-javljaj-se (people2d, bubbles, held phone + the real app, end card).
   The world is lib/njenih2d.js (shop · coach stop · three barbers · the landing). Every time is a named cue computed from the voice;
   nothing is hard-coded in lib/. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS) */
  /* v3: the owner's ElevenLabs takes (2026-12-13), cut by tools/split-takes.mjs: b1 Ivan = Dino, b2 Davor = Zlatko, b3 Sara = Lana */
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19, tempo: 1.22 },
  voices: {
    dino: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+26%", pitch: "+14Hz" },       // in the scene: light, cheerful
    dinoN: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+30%", pitch: "+4Hz" },       // the narrator
    zlatko: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+14%", pitch: "-20Hz" },     // low, slow
    zlatkoS: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "-2%", pitch: "-24Hz" },   // slow and dangerous
    zlatkoV: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+16%", pitch: "+10Hz" },    // shouts at the TV
    lana: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+8%", pitch: "+4Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "d1", who: "dino", gap: 0.12, say: "Majstore, sredite me, večeras upoznajem njenog oca" },
    { id: "z1", who: "zlatko", gap: 0.1, say: "Kakav je", tempo: 1.1 },
    { id: "d2", who: "dino", gap: 0.1, say: "Kažu ćelav, brkat, i stalno viče na televizor" },
    { id: "z2", who: "zlatkoS", gap: 0.26, say: "A kako se zove cura", tempo: 1.08 },
    { id: "d3", who: "dino", gap: 0.24, say: "Lana", tempo: 1.0 },
    { id: "d4", who: "dinoN", gap: 1.12, say: "Zaboravila mi je reći da joj je otac frizer" },
    { id: "d5", who: "dinoN", gap: 0.3, say: "Stigao sam iz Beča, deset sati spavao na jednoj strani" },
    { id: "d6", who: "dinoN", gap: 0.3, say: "Prvi frizer se ne javlja, drugi kaže petak, a treći ne kaže koji petak" },
    { id: "d7", who: "dinoN", gap: 0.16, say: "Onda u Čeiru nađem jedan slobodan termin, danas u šest" },
    { id: "z3", who: "zlatkoS", gap: 1.46, say: "Ćelav, kažeš", tempo: 1.06 },
    { id: "d8", who: "dinoN", gap: 0.8, say: "U osam sam pozvonio" },
    { id: "l1", who: "lana", gap: 0.84, say: "Ko te ovako sredio", tempo: 1.15 },
    { id: "z4", who: "zlatkoS", gap: 0.42, say: "Ja", tempo: 1.0 },
    { id: "z5", who: "zlatko", gap: 0.3, say: "Ko zakaže i dođe na vrijeme, taj mi može biti zet", tempo: 1.14 },
    { id: "z6", who: "zlatkoV", gap: 0.3, say: "Ma kakav faul", tempo: 1.12 },
  ],
  maxLength: 40, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: a REAL recorded track (the funk track from aukcija, 65 s). Dead stop on "Lana.", back on the whip back one hour;
     a second short stop while Zlatko comes to the door ("Ja."), back on the TV shout. ---------- */
  music: { file: "assets/audio/music-funk.wav", volume: 0.27, floorDb: -36, edit: { stops: [["mstop", "mres"], ["mstop2", "mres2"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* 1. the chair: Zlatko is cropped at the chest */
    c.tug = 0.1;                                       // the comb tries to flatten the wild side; it springs back
    c.spring = L.w("d1", "me") + 0.02;
    c.spring2 = L.w("d1", "njenog");
    /* 2. the description = the barber (the first 90) */
    c.rise = L.s("d2") - 0.06;                         // the camera goes up
    c.celav = L.w("d2", "ćelav");
    c.brkat = L.w("d2", "brkat");
    c.tvpan = L.w("d2", "stalno") + 0.02;
    c.tv = L.w("d2", "televizor");
    c.loom = L.e("d2") - 0.04;                         // back to the two of them: Zlatko has stopped moving
    /* 3. Lana */
    c.lana = L.s("d3");
    c.photo = L.s("d3") + 0.2;                         // the push to the photo
    c.mstop = L.w("d3", "Lana") + 0.12;                // MUSIC DEAD STOP
    c.buzz = c.photo + 0.2;                            // BZZZ
    c.eyes = c.photo + 0.82;                           // Dino has seen it
    c.frozen = L.s("d4") - 0.1;
    c.pat = L.w("d4", "otac");                         // Zlatko's hand lands on his shoulder
    /* 4. one hour back: the clock spins from 18:05 to 17:00 */
    c.back = L.e("d4") - 0.02;
    c.mres = c.back + 0.02;
    c.street = c.back + 0.46;
    c.step = c.street + 0.1;                           // he steps off the coach
    c.flat = L.w("d5", "deset") - 0.05;                // the head turns: the flat side
    c.wild = L.w("d5", "jednoj") - 0.02;               // … and the wild side
    c.pig = L.w("d5", "strani") - 0.04;                // the pigeon settles
    /* 5. three barbers */
    c.b1 = L.s("d6") - 0.06;
    c.b2 = L.w("d6", "drugi") - 0.1;
    c.b3 = L.w("d6", "treći") - 0.12;
    c.petak = L.w("d6", "petak");
    c.koji = L.w("d6", "koji");
    c.qm = c.b3 + 0.3;                                 // the question mark over the third barber
    /* 6. the app */
    c.phIn = L.s("d7") - 0.16;
    c.appIn = c.phIn;
    c.tapB = c.phIn + 0.5;                             // Zlatko
    c.svc = c.tapB + 0.24;
    c.tapS = c.svc + 0.38;                             // Muško šišanje
    c.roll = c.tapS + 0.26;                            // only 18:00 is free
    c.stripeT = c.roll + 0.06;
    c.tapZ = L.w("d7", "šest") + 0.18;
    c.done = c.tapZ + 0.08;
    c.phOut = c.done + 0.52;
    /* 7. Zlatko's phone on the counter */
    c.shelf = c.phOut + 0.1;
    c.push = c.shelf + 0.2;
    c.shelfOut = L.s("z3") - 0.22;
    /* 8. back in the chair: the clipper comes down over the middle */
    c.chair = c.shelfOut;
    c.desc = L.e("z3") - 0.2;
    c.buzz2 = c.chair + 0.06;
    c.cut = L.s("d8") - 0.06;                          // cut before it touches
    /* 9. the door, 20:00 */
    c.ring = L.w("d8", "pozvonio") + 0.04;
    c.open = L.e("d8") + 0.16;
    c.lower = c.open + 0.26;
    c.hair = c.lower + 0.16;
    c.zin = L.s("z4") - 0.3;
    c.mstop2 = c.zin + 0.06;
    c.zet = L.w("z5", "zet");
    c.hand = L.w("z5", "može");
    c.spin = L.s("z6") - 0.2;
    c.mres2 = c.spin;
    c.faul = L.w("z6", "faul");
    c.lookA = L.e("z6") + 0.04;
    c.lookB = c.lookA + 0.46;
    c.logoUp = c.lookB + 0.46;
    c.endCard = c.logoUp + 0.18;
    c.filmEnd = c.endCard + 2.3;
    c.brand = c.filmEnd;
    c.whooshes = [c.rise, c.photo, c.back, c.b1, c.b2, c.b3, c.shelf];
    c.taps = [c.tapB, c.tapS, c.tapZ];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["spring", "pop.mp3", 0.0, 0.035, 0.0],
    ["buzz", "clipper-on.wav", 0.0, 0.34, 0.0, 1.0],
    ["frozen", "clipper-on.wav", 0.0, 0.05, 0.1, "pat"],
    ["pat", "thud.wav", 0.0, 0.16, 0.0],
    ["pig", "flap-light.wav", -0.3, 0.16, 0.0, 0.5],
    ["b1", "buzz-wood-l.wav", 0.1, 0.12, 0.0],
    ["petak", "flap-short.wav", 0.0, 0.06, 0.0, 0.3],
    ["qm", "pop.mp3", 0.0, 0.07, 0.0],
    ["koji", "flap-light.wav", 0.0, 0.08, 0.0, 0.5],
    ["push", "ting.wav", 0.06, 0.09, 0.0],
    ["push", "haptic.wav", 0.04, 0.1, 0.0],
    ["buzz2", "clipper-on.wav", 0.0, 0.07, 0.0, "desc"],
    ["desc", "clipper-on.wav", 0.05, 0.36, 0.0, "cut"],
    ["ring", "door-bell.mp3", 0.0, 0.13, 0.0, 1.0],
    ["lower", "flap-short.wav", 0.0, 0.08, 0.0, 0.35],
    ["hair", "pop.mp3", 0.06, 0.07, 0.0],
    ["zin", "impact-bass-1.mp3", 0.1, 0.055, 0.0, 0.6],
    ["hand", "thud.wav", 0.04, 0.23, 0.0],
    ["faul", "whistle.wav", -0.12, 0.05, 0.0, 0.5],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "ZLATKO" },
  push: { app: "Chairo", when: "sada", title: "Novi termin", body: "Dino · danas · 18:00" },
  lock: { date: "subota, 19. decembar", time: "17:05", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js): today only 18:00 is left */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "17:04",
    barbers: [{ name: "Zlatko", sub: "Šišanje, brada", next: "Danas u 18:00", look: "leo" }],
    services: [
      { name: "Brada", sub: "20 min", price: "5 €" },
      { name: "Muško šišanje", sub: "30 min", price: "10 €" },
      { name: "Šišanje + brada", sub: "45 min", price: "15 €" },
      { name: "Dječije šišanje", sub: "20 min", price: "7 €" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 4 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "19. decembar", long: "Subota, 19. decembar", phrase: ["", "danas"] },
      { label: "Ponedjeljak", sub: "21. decembar", long: "Ponedjeljak, 21. decembar", phrase: ["u ", "ponedjeljak"] },
      { label: "Utorak", sub: "22. decembar", long: "Utorak, 22. decembar", phrase: ["u ", "utorak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["18:00"], timesPick: ["18:00"], timePick: 0, endTime: "18:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Zlatko", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Subota, 19. decembar"], ["Vrijeme", "18:00 – 18:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Zlatko", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
