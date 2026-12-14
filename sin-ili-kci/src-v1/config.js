/* config.js: the source of truth for "Sin ili kći" v1 (2026-12-13). Filip tells his barber how he lied to a policeman that his wife was
   giving birth; the man under the hot towel in the next chair is that policeman. Brief: BRIEF.md. Engine: kod-njenih (people2d, bubbles,
   held phone + the real app, end card). The world is lib/policajac2d.js (shop, bathroom, three barbers, road x2, hospital). Every time is a
   named cue computed from the voice; nothing is hard-coded in lib/. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS) */
  voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+22%", pitch: "+6Hz", lufs: -19 },
  voices: {
    filip: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+28%", pitch: "+16Hz" },      // in the scene: bright, laughing
    filipP: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+34%", pitch: "+30Hz" },     // panic
    filipN: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+36%", pitch: "+4Hz" },      // the narrator
    pol: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+6%", pitch: "-22Hz" },        // low, slow
    polS: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+12%", pitch: "-20Hz" },      // the quotable line
    boris: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+26%", pitch: "+26Hz" },     // lighter, higher
    ema: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+14%", pitch: "+4Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "f1", who: "filip", gap: 0.1, say: "Slagao sam policajcu da mi se žena porađa" },
    { id: "b1", who: "boris", gap: 0.08, say: "Pravom policajcu" },
    { id: "f2", who: "filip", gap: 0.08, say: "Pravom, kapa, značka, lisice" },
    { id: "p1", who: "pol", gap: 0.3, say: "A je l' sin, ili kći", muffle: 2600 },
    { id: "f3", who: "filipN", gap: 0.9, say: "Od svih frizera u gradu, on zakazao kod mog" },
    { id: "f4", who: "filipN", gap: 0.12, say: "Večeras prosim curu, a jutros sam se sam ošišao" },
    { id: "f5", who: "filipN", gap: 0.12, say: "Jedan frizer ne diže, drugi ne može, a treći se samo smije" },
    { id: "f6", who: "filipN", gap: 0.12, say: "Na Čeiru jedan slobodan termin, za dvadeset minuta" },
    { id: "p2", who: "pol", gap: 1.55, say: "Gdje gorimo" },
    { id: "f7", who: "filipP", gap: 0.12, say: "Žena mi se porađa" },
    { id: "p3", who: "polS", gap: 3.94, say: "Gospođo, čestitam" },
    { id: "a1", who: "ema", gap: 0.16, say: "Na čemu" },
    { id: "p4", who: "pol", gap: 1.1, say: "Na prosidbi" },
    { id: "a2", who: "ema", gap: 0.38, say: "Da, ali prvo se ošišaj" },
    { id: "p5", who: "polS", gap: 0.16, say: "Drugi put zakaži ranije, pa ne moraš juriti" },
    { id: "f8", who: "filipP", gap: 0.54, say: "Žena mi se porađa" },
    { id: "p6", who: "pol", gap: 0.16, say: "Opet" },
  ],
  maxLength: 44, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: a REAL recorded track (the funk track, 65 s). Dead stop on the question from under the towel, back with the jump to
     the morning; a second dead stop on "Na čemu?" while the ring box falls, back on "Na prosidbi." ---------- */
  music: { file: "assets/audio/music-funk.wav", volume: 0.27, floorDb: -36, edit: { stops: [["mstop", "mres"], ["mstop2", "mres2"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* 1. the chair: the stripe in full view; the neighbour under the towel is half out of frame */
    c.knee = L.w("f1", "policajcu") + 0.3;              // he slaps his knee under the cape
    c.rise = L.s("b1") - 0.08;                         // up to Boris as he leans in (the wall clock says 17:05)
    c.lean = L.s("b1");
    /* 2. the next chair: one proof per word (the first 90) */
    c.hook = L.w("f2", "Pravom") + 0.2;                // the whip to the next chair
    c.kapa = L.w("f2", "kapa");
    c.znacka = L.w("f2", "značka");
    c.lisice = L.w("f2", "lisice");
    c.peek = L.e("f2") + 0.06;                         // to the towel
    /* 3. the question from under the towel (the second 90) */
    c.lift = L.s("p1") - 0.14;                         // a finger lifts the edge, one eye
    c.mstop = L.s("p1") - 0.04;                        // MUSIC DEAD STOP
    c.slide = L.e("p1") + 0.0;                         // the towel slides off, he sits up
    c.eyes = c.slide + 0.62;                           // Filip has seen him
    c.frozen = L.s("f3") + 0.3;                        // tiny Filip, the big policeman
    /* 4. back to the morning: the flip clock runs back 17:05 -> 08:10 */
    c.clk = L.e("f3") - 0.04;
    c.mres = c.clk + 0.04;
    c.bath = c.clk + 0.46;
    c.ring = c.bath + 0.18;                            // the ring + Ema's photo on the shelf
    c.cutIn = L.w("f4", "jutros") - 0.1;               // to him, clipper up
    c.buzz = L.w("f4", "jutros") + 0.1;                // BZZZ
    c.cut0 = L.w("f4", "jutros") + 0.3; c.cut1 = L.w("f4", "ošišao") + 0.06;   // the stripe opens
    c.cat = L.w("f4", "ošišao") + 0.2;                 // the cat covers its eyes
    /* 5. three barbers */
    c.b1 = L.s("f5") - 0.06;
    c.b2 = L.w("f5", "drugi") - 0.1;
    c.b3 = L.w("f5", "treći") - 0.12;
    c.slap = L.w("f5", "smije");
    /* 6. the app, 16:40 */
    c.phIn = L.s("f6") - 0.16;
    c.appIn = c.phIn;
    c.tapB = c.phIn + 0.46;                            // Boris
    c.svc = c.tapB + 0.24;
    c.tapS = c.svc + 0.38;                             // Muško šišanje
    c.roll = c.tapS + 0.1;                            // only 17:00 is free
    c.stripeT = c.roll + 0.06;
    c.tapZ = L.w("f6", "minuta") + 0.02;
    c.done = c.tapZ + 0.08;
    c.phOut = c.done + 0.5;
    /* 7. Boris's phone */
    c.shelf = c.phOut + 0.1;
    c.push = c.shelf + 0.1;
    c.speed = L.s("p2") - 0.7;                         // past the "50" sign
    c.lightsOn = c.speed + 0.22;                       // the police car behind it switches its lights on
    c.shelfOut = c.speed;
    /* 8. stopped on the road */
    c.road = c.speed + 0.55;
    c.panic = L.s("f7") - 0.06;
    /* 9. the escort, the sign, the side door */
    c.esc = L.e("f7") + 0.04;
    c.brake = c.esc + 0.78;
    c.sneak = c.esc + 1.32;
    /* 10. the policeman's day is over: the cap on the hook, under the towel; the clock ends on 17:05 */
    c.capUp = c.sneak + 0.82;
    c.capOn = c.capUp + 0.24;                          // the cap sits on the hook
    c.lie = c.capUp + 0.34;
    c.twl = c.lie + 0.26;                              // the towel lands
    c.ret = c.twl + 0.13;                              // the clock: 16:55 -> 17:05
    c.back = c.ret + 0.28;                              // the same two-shot as before the jump
    /* 11. Ema */
    c.door = L.s("p3") - 0.42;
    c.emaIn = c.door + 0.06;
    c.mstop2 = L.s("a1") - 0.04;
    c.drop = L.e("a1") + 0.04;                         // the ring box slips out
    c.land = c.drop + 0.2;
    c.look = c.drop + 0.66;                            // all three look at each other
    c.mres2 = L.s("p4");
    c.kneel = L.w("p4", "prosidbi") + 0.16;
    c.mouth = c.kneel + 0.2;                           // her hand over her mouth
    c.da = L.s("a2");
    c.point = L.w("a2", "prvo");
    c.clipUp = L.w("a2", "ošišaj");                    // Boris raises the clipper
    c.stern = L.s("p5") - 0.1;
    c.hand = L.w("p5", "ne");                          // the heavy friendly hand
    /* 12. September, the same road */
    c.cal = L.e("p5") + 0.02;
    c.tear = c.cal + 0.22;
    c.sept = c.cal + 0.6;
    c.show = L.w("f8", "se") - 0.04;                   // he points at the passenger seat
    c.opet = L.s("p6");
    c.see = L.e("p6") + 0.06;                          // then he sees her
    c.capOn2 = c.see + 0.36;
    c.lights = c.see + 0.5;                            // lights on
    c.logoUp = c.lights + 0.38;
    c.endCard = c.logoUp + 0.18;
    c.filmEnd = c.endCard + 2.3;
    c.brand = c.filmEnd;
    c.whooshes = [c.hook, c.frozen, c.b1, c.b2, c.b3, c.shelf, c.speed];
    c.taps = [c.tapB, c.tapS, c.tapZ];
    c.flips = [c.clk + 0.12, c.clk + 0.32, c.ret + 0.06, c.ret + 0.16];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["knee", "thud.wav", 0.0, 0.05, 0.0],
    ["kapa", "pop.mp3", 0.0, 0.05, 0.0],
    ["znacka", "ting.wav", 0.0, 0.05, 0.0],
    ["lisice", "keys.mp3", 0.0, 0.1, 0.0, 0.4],
    ["slide", "flap-light.wav", 0.0, 0.14, 0.0, 0.5],
    ["eyes", "impact-bass-1.mp3", 0.0, 0.05, 0.0, 0.6],
    ["buzz", "clipper-on.wav", 0.0, 0.3, 0.0, "cat"],
    ["cat", "flap-short.wav", 0.0, 0.07, 0.0, 0.3],
    ["b1", "buzz-wood-l.wav", 0.1, 0.12, 0.0],
    ["b3", "laugh.mp3", 0.1, 0.05, 0.0, 1.0],
    ["slap", "thud.wav", 0.0, 0.1, 0.0],
    ["push", "ting.wav", 0.06, 0.09, 0.0],
    ["push", "haptic.wav", 0.04, 0.1, 0.0],
    ["esc", "siren-chirp.wav", 0.06, 0.07, 0.0],
    ["capOn", "pop.mp3", 0.0, 0.05, 0.0],
    ["twl", "flap-light.wav", 0.0, 0.13, 0.0, 0.5],
    ["door", "door-bell.mp3", 0.0, 0.11, 0.0, 1.0],
    ["land", "tick.wav", 0.0, 0.3, 0.0],
    ["land", "click-soft.mp3", 0.14, 0.12, 0.0],
    ["kneel", "thud.wav", 0.1, 0.09, 0.0],
    ["clipUp", "clipper-on.wav", 0.0, 0.14, 0.0, 0.5],
    ["hand", "thud.wav", 0.0, 0.2, 0.0],
    ["tear", "tear-short.mp3", 0.0, 0.08, 0.0],
    ["capOn2", "pop.mp3", 0.0, 0.06, 0.0],
    ["lights", "siren-chirp.wav", 0.0, 0.07, 0.0],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0], ["flips", "flip-a.mp3", 0.05, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "BORIS" },
  push: { app: "Chairo", when: "sada", title: "Novi termin", body: "Filip · danas · 17:00" },
  lock: { date: "petak, 18. decembar", time: "16:40", count: 0, messages: [] },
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
