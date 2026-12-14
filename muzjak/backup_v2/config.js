/* config.js: the source of truth for "Mužjak" (2026-12-14, overnight). Brief: BRIEF.md. The world is lib/wild2d.js: a hidden phone camera films a friend like a
   wildlife documentary. Every time is a named cue computed from the voice; nothing is hard-coded in lib/. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS (never sr-RS); the owner records the real ones */
  voice: { provider: "edge", lufs: -19, tempo: 1.0 },
  voices: {
    tarik: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+14%", pitch: "-10Hz", volume: "-10%" },
    samir: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+20%", pitch: "+12Hz" },
    lejla: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+10%", pitch: "+4Hz" },
    edo: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+4%", pitch: "-18Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "n1", who: "tarik", gap: 0.14, say: "Tiho. Mužjak traži frizera" },
    { id: "n2", who: "tarik", gap: 0.26, say: "Večeras ima prvi dejt" },
    { id: "n4", who: "tarik", gap: 0.6, say: "Broji suparnike" },
    { id: "n5", who: "tarik", gap: 0.42, say: "I pravi se da je samo prolazio" },
    { id: "n6", who: "tarik", gap: 0.5, say: "Podne. Drugi pokušaj" },
    { id: "n7", who: "tarik", gap: 0.42, say: "Mlađi mužjak je brži" },
    { id: "n8", who: "tarik", gap: 0.5, say: "Mužjak zove" },
    { id: "n9", who: "tarik", gap: 0.62, say: "Majstor se ne javlja" },
    { id: "s1", who: "samir", gap: 0.8, say: "Brate, šta radiš u žbunju" },
    { id: "t1", who: "tarik", gap: 0.5, say: "Snimam dokumentarac" },
    { id: "s2", who: "samir", gap: 0.35, say: "A jesi li vidio sebe" },
    { id: "t2", who: "tarik", gap: 0.7, say: "Tiho. Još jedan" },
    { id: "s3", who: "samir", gap: 0.7, say: "U Čeiru ima mjesta za obojicu" },
    { id: "t3", who: "tarik", gap: 0.42, say: "Mužjak zakazuje" },
    { id: "b1", who: "edo", gap: 0.9, say: "Obojica na vrijeme. Rijetka vrsta" },
    { id: "s4", who: "samir", gap: 0.75, say: "Tiho. Frizer prilazi" },
    { id: "b2", who: "edo", gap: 0.7, say: "Čujem te" },
    { id: "t4", who: "tarik", gap: 0.5, say: "Prvi dejt. Zasad ide dobro" },
    { id: "l1", who: "lejla", gap: 0.55, say: "Ko je ono u žbunju" },
    { id: "s5", who: "samir", gap: 0.42, say: "Ne znam ga" },
    { id: "t5", who: "tarik", gap: 0.42, say: "Tiho. Mužjak laže" },
  ],
  maxLength: 44, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: REAL recorded tracks only ---------- */
  music: { file: "assets/audio/music-trumpet.wav", volume: 0.27, floorDb: -36,
    edit: { stops: [["mstop", "mres"], ["mstop2", "mres2"], ["mstop3", "mres3"], ["mstop4", "mres4"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* attempt 1, ten o'clock */
    c.open = 0.02;                                     // the leaves part
    c.dt = L.s("n2") - 0.14;                           // snap zoom: the comb, the rose
    c.comb = c.dt + 0.16; c.stuck = c.comb + 0.36;
    c.rose = L.w("n2", "dejt") - 0.14;
    c.app1 = L.s("n4") - 0.56;                         // his back, he goes to the window
    c.stare = L.w("n4", "suparnike") - 0.06;          // four heads turn
    c.pass = L.s("n5") - 0.14;
    c.whis = L.w("n5", "samo") - 0.1;
    /* attempt 2, noon */
    c.noon = L.s("n6") - 0.3;
    c.tip = L.w("n6", "Drugi") - 0.16;
    c.teen = L.s("n7") - 0.42;
    c.teenIn = c.teen + 0.62;
    c.shutD = c.teenIn + 0.36;
    /* attempt 3, three o'clock */
    c.three = L.s("n8") - 0.34;
    c.call = L.s("n8") + 0.06;
    c.ring = L.e("n8") + 0.02;
    c.shrug = L.s("n9") - 0.1;
    /* he is caught */
    c.mstop = L.e("n9") + 0.16;
    c.spot = c.mstop + 0.04;                           // his head turns to the camera
    c.run = c.spot + 0.38;
    c.face = L.s("s1") - 0.1;
    c.rev = L.s("t1") - 0.24;
    c.mres = c.rev + 0.02;
    c.flip = L.s("s2") + 0.5;                          // the phone turns round
    c.self = L.e("s2") + 0.22;
    c.mstop2 = c.self - 0.04; c.mres2 = L.e("t2") + 0.24;
    c.duo = L.s("s3") - 0.3;
    /* the app: the time, the button, done */
    c.phIn = L.e("s3") - 0.06; c.appIn = c.phIn;
    c.tapB = c.phIn - 1.5; c.svc = c.phIn - 1.2; c.tapS = c.phIn - 0.6;
    c.roll = c.phIn + 0.24;
    c.stripeT = c.roll + 0.2;
    c.tapZ = L.e("t3") + 0.06;
    c.done = c.tapZ + 0.08;
    c.phOut = c.done + 0.66;
    c.back = c.phOut + 0.02;
    /* the shop */
    c.shop = c.phOut + 0.04;
    c.rare = L.s("b1") + 0.0;
    c.vrsta = L.w("b1", "Rijetka") - 0.08;
    c.vf2 = L.s("s4") - 0.34;
    c.clipOn = L.w("s4", "Frizer") - 0.1;
    c.mstop3 = L.e("s4") + 0.1; c.look = c.mstop3 + 0.06;
    c.near = L.s("b2") - 0.1;
    c.mres3 = L.e("b2") + 0.06;
    /* the date: the same hidden phone, the same question */
    c.date = L.e("b2") + 0.14;
    c.caught = L.s("l1") - 0.12;
    c.mstop4 = c.caught - 0.02;
    c.deny = L.s("s5") - 0.16;
    c.bush2 = L.s("t5") - 0.28;                        // the friend in the bush: a clean haircut, the pigeon stayed
    c.hide = L.e("t5") + 0.3;                          // the leaves close
    c.mres4 = c.hide;
    c.logoUp = c.hide + 0.34;
    c.endCard = c.logoUp + 0.18;
    c.filmEnd = c.endCard + 2.3;
    c.brand = c.filmEnd;
    c.whooshes = [c.dt, c.noon, c.three, c.rev, c.shop, c.vf2, c.date, c.bush2];
    c.taps = [c.tapZ];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    ["open", "flap-light.wav", 0.0, 0.14, 0.0, 0.5],
    ["stuck", "click-soft.mp3", 0.0, 0.2, 0.0],
    ["stare", "pop.mp3", 0.0, 0.12, 0.0],
    ["whis", "whistle.wav", 0.0, 0.05, 0.0, 0.5],
    ["teen", "whoosh-short.mp3", 0.0, 0.14, 0.0],
    ["teenIn", "door-bell.mp3", 0.0, 0.08, 0.0, 0.9],
    ["shutD", "thud.wav", 0.0, 0.18, 0.0],
    ["ring", "buzz-wood-s.wav", 0.0, 0.16, 0.0, 0.6],
    ["face", "flap-light.wav", 0.0, 0.2, 0.0, 0.5],
    ["flip", "flap-short.wav", 0.0, 0.1, 0.0, 0.3],
    ["self", "pop.mp3", 0.0, 0.12, 0.0],
    ["shop", "door-bell.mp3", 0.12, 0.07, 0.0, 0.9],
    ["rare", "snip.wav", -0.5, 0.12, 0.0],
    ["clipOn", "clipper-on.wav", 0.0, 0.12, 0.0, 1.1],
    ["near", "impact-bass-1.mp3", 0.0, 0.06, 0.0, 0.8],
    ["caught", "pop.mp3", 0.0, 0.1, 0.0],
    ["hide", "flap-light.wav", 0.0, 0.18, 0.0, 0.5],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  lock: { date: "petak, 18. decembar", time: "15:06", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js): today, five o'clock */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "15:06",
    barbers: [{ name: "Edo", sub: "Šišanje, brada", next: "Danas u 17:00", look: "leo" }],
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
      { label: "Sutra", sub: "19. decembar", long: "Subota, 19. decembar", phrase: ["", "sutra"] },
      { label: "Ponedjeljak", sub: "21. decembar", long: "Ponedjeljak, 21. decembar", phrase: ["u ", "ponedjeljak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["17:00", "17:30"], timesPick: ["17:00", "17:30"], timePick: 0, endTime: "17:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Edo", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Petak, 18. decembar"], ["Vrijeme", "17:00 – 17:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Kod Ede", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
