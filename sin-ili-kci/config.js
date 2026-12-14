/* config.js: the source of truth for "Sin ili kći" v2 (2026-12-13). ONE situation told in time order, two places: the road and the barber shop.
   Filip is stopped for speeding and lies that his wife is giving birth; he was only hurrying to the barber, and the policeman is the next client.
   Brief: BRIEF-v2.md (v1 = src-v1/). The world is lib/policajac2d.js (road, go, front, shop). Every time is a named cue computed from the
   voice; nothing is hard-coded in lib/. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS) */
  voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+16%", pitch: "+8Hz", lufs: -19 },
  voices: {
    filip: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+24%", pitch: "+14Hz" },      // in the chair: bright, pleased
    filipP: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+26%", pitch: "+30Hz" },     // panic on the road
    filipW: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+14%", pitch: "+26Hz" },     // the two tiny lines
    pol: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+14%", pitch: "-22Hz" },        // stern, low
    polW: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+22%", pitch: "-12Hz" },      // warm, happy to help
    polD: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+0%", pitch: "-24Hz" },       // slow, deadpan
    boris: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+26%", pitch: "+26Hz" },     // lighter, higher
  },
  squeeze: { thr: -40, maxPause: 0.16, keep: 0.13, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "p1", who: "pol", gap: 0.12, say: "Devedeset kroz grad, gdje žurite" },
    { id: "f1", who: "filipP", gap: 0.22, say: "Žena mi se porađa" },
    { id: "p2", who: "polW", gap: 0.5, say: "Pa što ne kažete, vozite" },
    { id: "f2", who: "filip", gap: 3.05, say: "Rekao sam policajcu da mi se žena porađa" },
    { id: "b1", who: "boris", gap: 0.16, say: "Kakva žena, ti nemaš ni curu" },
    { id: "f3", who: "filip", gap: 0.18, say: "Zato sam i došao, večeras mi je prvi dejt" },
    { id: "b2", who: "boris", gap: 0.28, say: "A što si toliko jurio" },
    { id: "f4", who: "filip", gap: 0.16, say: "Na Čeiru je bio još samo jedan termin, u pet" },
    { id: "p3", who: "pol", gap: 2.12, say: "Dobar dan, imam termin u pola šest" },
    { id: "f5", who: "filipW", gap: 0.5, say: "Pokrij me" },
    { id: "p4", who: "polW", gap: 0.95, say: "Danas sam jednog pustio, žena mu se porađa" },
    { id: "b3", who: "boris", gap: 0.35, say: "A je l' sin, ili kći" },
    { id: "p5", who: "polD", gap: 1.15, say: "Sin, ili kći" },
    { id: "f6", who: "filipW", gap: 0.3, say: "Frizura" },
    { id: "p6", who: "pol", gap: 0.6, say: "Drugi put zakaži ranije, pa ne moraš juriti" },
    { id: "p7", who: "polW", gap: 0.88, say: "Meni isto" },
  ],
  maxLength: 48, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: a REAL recorded track (the funk track). Dead stop when the policeman walks in; back when he sits down; a second dead
     stop when the towel comes off, back with the ticket ---------- */
  music: { file: "assets/audio/music-funk.wav", volume: 0.27, floorDb: -36, edit: { stops: [["mstop", "mres"], ["mstop2", "mres2"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* 1. THE ROAD: stopped */
    c.ask = L.w("p1", "gdje") - 0.05;                  // the second half of his line
    c.lie = L.s("f1") - 0.06;                          // to Filip
    c.melt = L.e("f1") - 0.1;                          // to the policeman's face: it melts
    c.go = L.w("p2", "vozite") - 0.14;                 // he stops the traffic and waves him through
    c.drive = c.go + 0.75;                             // the red car pulls away
    /* 2. THE FRONT: we expect a hospital */
    c.front = c.go + 1.6;
    c.brake = c.front + 0.5;
    c.tilt = c.front + 0.72;                           // the camera tilts up …
    c.sign = c.tilt + 0.36;                            // … BORIS, FRIZERSKI SALON
    /* 3. THE SHOP: the chair */
    c.chair = L.s("f2") - 0.3;
    c.stop = L.s("b1") - 0.06;                         // Boris stops combing
    c.letgo = L.s("f3") + 0.3;                         // the comb stays stuck in the hair
    c.point = L.w("f3", "večeras") - 0.1;              // he points at it
    c.why = L.s("b2") - 0.1;
    /* 4. the real app: an illustration of his answer */
    c.phIn = L.s("f4") - 0.1;
    c.appIn = c.phIn;
    c.tapB = c.phIn + 0.66;                            // Boris
    c.svc = c.tapB + 0.24;
    c.tapS = c.svc + 0.46;                             // Muško šišanje
    c.roll = c.tapS + 0.1;                             // only 17:00 is free
    c.stripeT = c.roll + 0.06;
    c.tapZ = c.tapS + 1.02;
    c.done = c.tapZ + 0.08;
    c.phOut = c.done + 0.64;
    /* 5. (v10: the push "Novi termin 17:30" is OUT: if 17:30 was still free at 17:22, "još samo jedan termin, u pet" was not true) */
    /* 6. the door: the same policeman */
    c.shelf = c.shelfOut = L.s("p3") - 1.34;           // straight from the app to the door
    c.door = c.shelfOut + 0.14;                        // the bell
    c.mstop = c.door + 0.02;                           // MUSIC DEAD STOP
    c.step = c.door + 0.22;
    c.face = L.s("p3") + 0.02;                         // the push to his face: the same framing as on the road
    c.eyes = L.e("p3") + 0.04;                         // Filip has seen him
    /* 7. the towel */
    c.twl = L.e("f5") + 0.36;                          // it lands on his face
    c.seat = c.twl + 0.34;                             // to the two chairs: he hangs up his cap
    c.capOn = c.seat + 0.3;
    c.sit = c.capOn + 0.16;
    c.mres = c.sit + 0.1;                              // the music comes back
    c.grip = L.w("p4", "žena") - 0.1;                  // to the fingers on the armrest
    c.ask2 = L.s("b3") - 0.1;
    c.look = L.e("b3") - 0.06;                         // Boris looks at the towel
    c.mstop2 = L.e("b3") + 0.06;
    c.whip = L.e("b3") + 0.14;                         // the towel comes off
    c.facing = c.whip + 0.2;
    c.brow = L.s("p5") - 0.1;                          // one eyebrow
    c.tiny = L.s("f6") - 0.06;
    /* 8. the ticket */
    c.write = L.s("p6") - 0.3;
    c.mres2 = c.write + 0.05;
    c.cut = L.w("p6", "pa");                           // Boris finishes the other half behind him
    c.cutEnd = L.e("p6") - 0.1;
    c.tear = L.e("p6") + 0.04;
    c.stick = c.tear + 0.32;                           // on the cape
    /* 9. the same haircut, please */
    c.same = L.s("p7") - 0.16;                         // he points at the hair
    c.snap = L.e("p7") + 0.4;                          // side by side
    c.us = c.snap + 0.6;                               // Filip looks at us
    c.logoUp = c.snap + 1.5;
    c.endCard = c.logoUp + 0.18;
    c.filmEnd = c.endCard + 2.3;
    c.brand = c.filmEnd;
    c.whooshes = [c.go, c.front, c.shelf, c.seat];
    c.taps = [c.tapB, c.tapS, c.tapZ];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["go", "whistle.wav", 0.1, 0.05, 0.0, 0.4],
    ["brake", "scrape.wav", -0.1, 0.07, 0.0, 0.4],
    ["sign", "ting.wav", 0.0, 0.08, 0.0],
    ["letgo", "pop.mp3", 0.0, 0.05, 0.0],
    ["door", "door-bell.mp3", 0.0, 0.13, 0.0, 1.0],
    ["eyes", "impact-bass-1.mp3", 0.0, 0.05, 0.0, 0.6],
    ["twl", "flap-light.wav", 0.0, 0.15, 0.0, 0.5],
    ["capOn", "pop.mp3", 0.0, 0.05, 0.0],
    ["sit", "thud.wav", 0.24, 0.07, 0.0],
    ["whip", "flap-light.wav", 0.0, 0.2, 0.0, 0.5],
    ["cut", "clipper-on.wav", 0.0, 0.12, 0.0, 0.9],
    ["tear", "tear-short.mp3", 0.0, 0.12, 0.0],
    ["stick", "thud.wav", 0.0, 0.14, 0.0],
    ["snap", "impact-bass-1.mp3", 0.0, 0.06, 0.0, 0.6],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "BORIS" },
  push: null,
  lock: { date: "petak, 18. decembar", time: "17:22", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js): today only 17:00 is left */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "16:40",
    barbers: [{ name: "Boris", sub: "Šišanje, brada", next: "Danas u 17:00", look: "leo" }],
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
    timesStart: ["17:00"], timesPick: ["17:00"], timePick: 0, endTime: "17:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Boris", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Petak, 18. decembar"], ["Vrijeme", "17:00 – 17:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Boris", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
