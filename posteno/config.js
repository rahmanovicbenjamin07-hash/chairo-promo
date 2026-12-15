/* config.js: the source of truth for "Da izgledam pošteno" v6 (2026-12-14). Dado turned back the kilometres on his Golf and brags about it to
   his barber; the buyer sits on the next chair. Brief: BRIEF.md. World: lib/posteno2d.js (shop, street, dashboard, ad, bus, bus stop).
   Every time is a named cue computed from the voice; nothing is hard-coded in lib/. */
window.Z = {
  /* ---------- 1. voice ----------  the real takes; voices{} below = the old edge-tts stand-ins (only used with provider "edge") */
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19,   // v5: the owner's ElevenLabs takes (tools/split-takes.mjs)
    tempo: { dado: 1.18, dadoT: 1.2, dadoH: 1.12, dadoS: 1.08, senad: 1.15, braco: 1.12 } },
  voices: {
    dado: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+22%", pitch: "+10Hz" },
    dadoT: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+18%", pitch: "+10Hz" },
    dadoH: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+8%", pitch: "+10Hz" },         // on the phone: slower, or it swallows "gdje"
    dadoS: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+2%", pitch: "+18Hz" },        // caught
    braco: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+16%", pitch: "+14Hz" },
    senad: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+9%", pitch: "-24Hz" },       // the buyer: calm, deep
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "d1", who: "dadoT", gap: 0.12, say: "Šefe, sredi me da izgledam dobro, danas prodajem auto" },
    { id: "d2", who: "dado", gap: 0.2, say: "Golfa, prešao pola miliona, ja vratio na sto pedeset" },
    { id: "b2", who: "braco", gap: 0.3, say: "I ko to kupuje" },
    { id: "d3", who: "dadoT", gap: 0.14, say: "Neki Senad, dolazi u pet, levat, sve vjeruje" },
    { id: "d4", who: "dadoH", gap: 1.7, say: "Halo, ej, Senade, gdje si" },      // v3: the BUYER calls him
    { id: "s2", who: "senad", gap: 0.3, say: "Kraj tebe" },
    { id: "d5", who: "dadoS", gap: 0.45, say: "Otkud ti ovdje?" },
    { id: "s3", who: "senad", gap: 0.3, say: "Došao sam ranije, a na Čeiru jedan termin, u četiri" },
    { id: "s4", who: "senad", gap: 1.55, say: "Koliko je ono prešao" },
    { id: "d6", who: "dadoS", gap: 0.4, say: "Dvjesto hiljada" },
    { id: "d8", who: "dadoS", gap: 1.0, say: "Pola miliona!" },                             // v3: the clipper buzzes ALONE in this gap
    { id: "s5", who: "senad", gap: 0.55, say: "Ti vratio kilometre, ja ću vratiti cijenu" },
    { id: "d7", who: "dado", gap: 0.42, say: "A kako ću ja kući" },
    { id: "s6", who: "senad", squeeze: false, gap: 0.3, say: "Autobusom, u šest, levate" },
  ],
  maxLength: 42, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: a REAL recorded track. Stops for the ring, dead again on "Kraj tebe", back for the app ---------- */
  // 2026-12-15: NO MUSIC (the owner: no music that is not halal) → volume 0; voice + effects only. Was volume 0.27.
  music: { file: "assets/audio/music.src.wav", volume: 0, floorDb: -36, edit: { stops: [["ring", "answer"], ["turn", "mres"], ["ask", "mres2"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* 1. the hook: the sunglasses come off */
    c.shades = L.w("d1", "dobro") - 0.04;
    c.two = Math.max(L.w("d1", "danas") - 0.02, c.shades + 0.4);              // back to the barber and the window with the car
    /* 2. the Golf, the dashboard */
    c.car = L.s("d2") - 0.04;
    c.dash = L.w("d2", "prešao") - 0.06;
    c.back = L.w("d2", "vratio") - 0.02;               // the digits roll back (PEAK 1)
    c.backE = L.e("d2") + 0.05;
    c.shop2 = L.s("b2") - 0.12;
    /* 3. who buys it? the man on the next chair */
    c.pan = L.w("d3", "Senad") - 0.1;
    c.ad = L.w("d3", "dolazi") - 0.04;                 // his phone: the same Golf
    c.adOut = L.w("d3", "levat") - 0.12;
    c.lookUp = L.w("d3", "levat") + 0.16;              // "levat": he looks up (PEAK 2)
    /* v4: one shot, no phone-to-phone cuts: Senad taps his phone and lifts it; the phone rings under Dado's cape; he pulls it out and answers */
    c.tapCall = L.e("d3") + 0.2;
    c.lift = c.tapCall + 0.12;
    c.earS = c.lift + 0.3;
    c.wide = c.tapCall + 0.06;                         // the camera pulls back to both of them
    c.ring = c.tapCall + 0.5;                          // under the cape
    c.ring2 = c.ring + 0.12;                           // the barber hears it
    c.pull = c.ring + 0.26;                            // out comes the phone
    c.pick = L.s("d4") - 0.32;                         // up to the ear
    c.earD = c.pick + 0.24;
    c.answer = c.pick + 0.16;
    c.turn = L.s("s2") - 0.02;                         // "Kraj tebe." the music dies (PEAK 3)
    c.stare = L.e("s2") + 0.1;
    /* 4. how he got here + the app */
    c.bus = L.s("s3") - 0.1;
    c.mres = c.bus;
    c.phIn = L.w("s3", "Čeiru") - 0.28;
    c.appIn = c.phIn;
    c.tapB = c.phIn - 0.2;
    c.svc = c.phIn + 0.16;
    c.tapS = c.svc + 0.46;
    c.roll = c.tapS + 0.28;
    c.stripeT = 0;
    c.tapZ = Math.max(L.w("s3", "četiri") + 0.16, c.roll + 0.62);
    c.done = c.tapZ + 0.08;
    c.phOut = c.done + 0.68;
    c.shelf = c.phOut + 0.08;
    c.push = c.shelf + 0.18;
    c.shelfOut = L.s("s4") - 0.14;
    /* 5. the truth */
    c.ask = L.s("s4") - 0.06;
    c.buzz = L.e("d6") + 0.1;                          // after "dvjesto hiljada": the clipper, by his ear, alone
    c.buzzE = L.s("d8") - 0.1;
    c.truth = L.s("d8") - 0.05;
    /* 6. the street: the new price, the ticket */
    c.street = L.s("s5") - 0.34;
    c.mres2 = c.street;
    c.cross = L.w("s5", "vratiti") + 0.1;
    c.half = c.cross + 0.34;
    c.home = L.s("d7") - 0.12;
    c.keys = L.s("s6") - 0.06;                         // he already has the keys
    c.late = L.w("s6", "levate") - 0.04;
    c.us = L.e("s6") + 0.06;                           // v4: no bus stop; the film ends on his face
    c.logoUp = c.us + 0.6;
    c.endCard = c.logoUp + 0.18;
    c.filmEnd = c.endCard + 2.3;
    c.brand = c.filmEnd;
    c.whooshes = [c.car, c.shop2, c.ad, c.bus, c.shelf, c.street];
    c.taps = [c.tapS, c.tapZ];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["shades", "flap-short.wav", 0.0, 0.07, 0.0, 0.3],
    ["shades", "ting.wav", 0.18, 0.05, 0.0],
    ["dash", "thud.wav", 0.02, 0.08, 0.0],
    ["back", "tick.wav", 0.0, 0.14, 0.0], ["back", "tick.wav", 0.14, 0.14, 0.0], ["back", "tick.wav", 0.28, 0.14, 0.0], ["back", "tick.wav", 0.42, 0.14, 0.0], ["back", "tick.wav", 0.56, 0.14, 0.0],
    ["lookUp", "pop.mp3", 0.0, 0.07, 0.0],
    ["tapCall", "click-soft.mp3", 0.0, 0.1, 0.0],
    ["ring", "ring.wav", 0.0, 0.3, 0.0, "answer"],
    ["answer", "click-soft.mp3", 0.0, 0.1, 0.0],
    ["stare", "impact-bass-1.mp3", 0.0, 0.07, 0.0, 0.6],
    ["push", "ting.wav", 0.06, 0.09, 0.0],
    ["push", "haptic.wav", 0.04, 0.1, 0.0],
    ["buzz", "clipper-on.wav", 0.0, 0.85, 0.0, "buzzE"],
    ["cross", "scrape.wav", 0.0, 0.14, 0.0, 0.3],
    ["half", "thud.wav", 0.0, 0.1, 0.0],
    ["keys", "ting.wav", 0.06, 0.07, 0.0],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "BRACO" },
  push: { app: "Chairo", when: "sada", title: "Novi termin", body: "Senad · danas · 16:00" },
  lock: { date: "subota, 19. decembar", time: "15:31", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js): today only 16:00 is left */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "15:30",
    barbers: [{ name: "Braco", sub: "Šišanje, brada", next: "Danas u 16:00", look: "leo" }],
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
    timesStart: ["16:00"], timesPick: ["16:00"], timePick: 0, endTime: "16:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Braco", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Subota, 19. decembar"], ["Vrijeme", "16:00 – 16:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Braco", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
