/* config.js: the source of truth for "Ne javljaj se" v1 (2026-12-12). A realistic incoming call drops in at the top of the VIEWER'S
   screen; Kenan, mid-haircut, looks up at it and begs the viewer not to pick up. The caller (Mirza) sits on the bench two metres away.
   Base: var-provjera (the drawn barbershop) + aukcija v5.2 (people, held phone, real app flow, bubbles, end card).
   Rule of the film: the call banner is a sharp, realistic phone UI (lib/film.js #bn*), the world is the matte cartoon (lib/shop2d.js),
   and the cartoon can SEE and TOUCH the banner. No headline: the banner is the hook.
   Every time is a named cue computed from the voice (cues below); nothing is hard-coded in lib/. */
window.Z = {
  /* ---------- 1. voice ----------  v2: the owner's ElevenLabs takes (2026-12-13), cut by tools/split-takes.mjs:
     b1 Sini = Kenan, b2 Dominik = Mirza, b3 Dominik = Senad (lowered 3 semitones so he is another man). The edge stand-ins stay for reference. */
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19, tempo: 1.22 },
  voiceEdge: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+14%", pitch: "-8Hz", lufs: -19 },
  voices: {
    kenan: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+14%", pitch: "-6Hz" },
    kenanP: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+26%", pitch: "+6Hz" },    // panic
    kenanQ: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+4%", pitch: "-12Hz" },    // quiet, done with it all
    senad: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+4%", pitch: "-24Hz" },      // deadpan, low
    mirza: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+10%", pitch: "+24Hz" },     // light, friendly
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "k01", who: "kenanP", gap: 0.2, say: "Ne javljaj se! Peti put me zove danas." },
    { id: "k02", who: "kenan", gap: 0.3, say: "Hvala ti, brate." },
    { id: "k03", who: "kenanP", gap: 0.62, say: "Zove s maminog!" },
    { id: "s01", who: "senad", gap: 0.3, say: "Ja sam došao u dva.", tempo: 1.1 },
    { id: "k04", who: "kenanQ", gap: 3.84, say: "Halo?" },
    { id: "m01", who: "mirza", gap: 0.25, say: "E brate, imaš li šta slobodno?" },
    { id: "k05", who: "kenan", gap: 0.5, say: "Pa sjediš tu!" },
    { id: "m02", who: "mirza", gap: 0.4, say: "Nisam htio smetat.", tempo: 1.12 },
    { id: "k06", who: "kenan", gap: 0.35, say: "Evo ti Čeiro. Zakaži sam." },
    { id: "s02", who: "senad", gap: 2.9, say: "To je to?", tempo: 1.1 },
    { id: "k07", who: "kenanQ", gap: 0.15, say: "To je to." },
  ],
  phoneTo: { m01: "room" },   // Mirza's voice: the phone speaker until the camera finds him, then the room

  maxLength: 30,
  endHold: 0.4,
  fadeOut: 0.35,
  endSeconds: 0,

  /* ---------- 3. music: a REAL recorded track (Epidemic Sound "Big Band, Agent Movie", from trideset-prvi; +4.1 dB = the level of the
     house funk track). Dead stop on the reveal, back on "Evo ti Čeiro"; silent under the last push + "To je to."; back with the mark. ---------- */
  music: { file: "assets/audio/music-agent.wav", volume: 0.27, floorDb: -36, edit: { stops: [["mstop", "mres"], ["mstop2", "mres2"]], endFade: "endCard", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {}, mx = Math.max;
    /* 1. the hook: the banner is already dropping on frame 0 */
    c.call1 = 0;
    c.freeze = 0.1;                                   // the clippers stop in mid-air, his eyes go up
    c.push1 = L.w("k01", "Peti") - 0.1;               // the camera goes in on Kenan
    c.tapNo = L.e("k01") + 0.04;                      // the viewer's finger: the red button
    c.gone1 = c.tapNo + 0.07;                         // the banner flies up
    c.relief = L.s("k02") - 0.1;
    /* 2. it rings again, from other numbers (the first 90) */
    c.call2 = L.e("k02") + 0.02;                      // "Mirza posao"
    c.call3 = c.call2 + 0.42;                         // "Mirzina mama" pushes it down
    c.panic = c.call3 + 0.06;
    /* 3. Senad, half a haircut; the clock */
    c.sen = L.s("s01") - 0.16;
    c.clock = L.w("s01", "dva") - 0.02;               // the tilt up to 17:00
    /* 4. the grab: pulls the banner off the viewer's screen, the drawer */
    c.grabIn = L.e("s01") + 0.42;                     // whip back to Kenan
    c.grab = c.grabIn + 0.34;                         // both hands on it
    c.yank = c.grab + 0.1;                            // off the top of the screen, into his world
    c.stuff = c.yank + 0.38;                          // into the drawer
    c.slam = c.stuff + 0.26;
    c.rattle = c.slam + 0.46;                         // … it buzzes in there
    c.rattleEnd = c.rattle + 0.62;
    /* 5. he gives in */
    c.out = c.rattleEnd;                              // the drawer opens, the banner comes out
    c.green = c.out + 0.46;                           // he presses green himself
    c.ear = c.green + 0.1;                            // at his ear
    c.halo = L.s("k04");
    /* 6. the voice is in the room */
    c.hear = L.s("m01");
    c.eyes = L.w("m01", "brate") - 0.02;              // Kenan's eyes slide sideways, Senad's too
    c.pan = L.w("m01", "imaš") - 0.12;                // the slow pan to the bench
    c.room = c.pan + 0.34;                            // the voice opens up from the phone to the room
    c.paper = L.w("m01", "slobodno") - 0.06;          // the newspaper comes down
    c.mstop = c.paper + 0.1;                          // MUSIC DEAD STOP
    c.tu = L.s("k05") - 0.14;                         // wide: Kenan points at him, two metres away
    c.smet = L.s("m02") - 0.16;                       // ★ Mirza, deadpan
    /* 7. Chairo: the real app on Mirza's phone */
    c.evo = L.s("k06") - 0.14;
    c.mres = L.s("k06") - 0.04;
    c.phIn = L.w("k06", "Zakaži") - 0.12;
    c.appIn = c.phIn;
    c.tapB = c.phIn + 0.46;                           // Kenan
    c.svc = c.tapB + 0.26;
    c.tapS = c.svc + 0.4;                             // Muško šišanje
    c.roll = c.tapS + 0.3;
    c.stripeT = c.roll - 0.16;                        // "Samo slobodna vremena"
    c.tapZ = c.roll + 0.5;                            // Danas 17:30 → Zakaži
    c.done = c.tapZ + 0.08;
    c.phOut = c.done + 0.6;
    /* 8. something drops in at the top again … it is only the push */
    c.calm = c.phOut + 0.2;                           // the phone is gone, the wide again
    c.mstop2 = c.calm + 0.06;
    c.push = c.calm + 0.16;
    c.duck = c.push + 0.04;
    c.peek = L.s("s02") - 0.18;                       // Senad comes up first
    c.up = L.s("k07") - 0.12;
    c.pushOut = L.e("k07") + 0.1;                     // the push leaves the way it came
    c.clip2 = L.e("k07") + 0.14;                      // the clippers are back on
    /* 9. the mark springs up, the card lands round it */
    c.logoUp = c.clip2 + 0.52;
    c.mres2 = c.logoUp;
    c.endCard = c.logoUp + 0.2;
    c.filmEnd = c.endCard + 2.2;
    c.brand = c.filmEnd;
    /* lists for the sounds */
    c.whooshes = [c.sen, c.grabIn, c.tu, c.smet, c.evo, c.phOut];
    c.flys = [c.gone1, c.yank];
    c.drops = [c.call2, c.call3, c.push];
    c.taps = [c.tapB, c.tapS, c.tapZ];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  /* the ring: our own marimba phrase + vibration (skijanje-3d/tools/make-ringtone.mjs; no commercial ringtone); it drops under every word */
  ring: { file: "assets/sfx/ring.wav", vol: 0.2, duck: -17, windows: [["call1", "gone1"], ["call2", "call3"], ["call3", "stuff"], ["stuff", "rattle", 1, 0.5], ["rattle", "out", 1], ["out", "green"]] },
  sfx: [
    ["call1", "clipper-on.wav", 0.0, 0.2, 0.0, 0.16],       // the clippers, cut off in mid-air
    ["tapNo", "click-soft.mp3", 0.0, 0.12, 0.0],
    ["clock", "whoosh-short.mp3", 0.0, 0.016, 0.0],
    ["grab", "flap-short.wav", 0.0, 0.1, 0.0, 0.3],         // hands on the banner
    ["stuff", "scrape.wav", 0.02, 0.5, 0.0],                // into the drawer
    ["slam", "thud.wav", 0.0, 0.3, 0.0],
    ["slam", "impact-bass-1.mp3", 0.0, 0.05, 0.0, 0.35],
    ["rattle", "buzz-wood-s.wav", 0.0, 0.22, 0.0],
    ["rattle", "buzz-wood-s.wav", 0.3, 0.2, 0.0],
    ["out", "scrape.wav", 0.0, 0.5, 0.0],
    ["green", "click-soft.mp3", 0.0, 0.12, 0.0],
    ["paper", "flap-light.wav", 0.0, 0.2, 0.0, 0.5],        // the newspaper
    ["duck", "flap-light.wav", 0.02, 0.09, 0.0, 0.35],      // … and up again
    ["push", "ting.wav", 0.12, 0.06, 0.0],                  // ONE soft ping
    ["clip2", "clipper-on.wav", 0.0, 0.2, 0.0, 0.75],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [
    ["whooshes", "whoosh-short.mp3", 0.02, 0.0],
    ["flys", "whoosh-short.mp3", 0.04, 0.0],
    ["drops", "pop.mp3", 0.03, 0.0],
    ["taps", "click-soft.mp3", 0.07, 0.0],
  ],
  ringback: null, clipper: null,
  buzzSfx: { msg: ["ting.wav", 0.1], call: ["ting.wav", 0.1], ping: null }, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "KENAN BARBER", clock: "17:00" },
  calls: [   // the incoming-call banners, in order
    { ini: "M", col: "#5B7BC0", name: "Mirza", sub: "poziv…" },
    { ini: "MP", col: "#7A6A9A", name: "Mirza posao", sub: "poziv…" },
    { ini: "MM", col: "#A8665E", name: "Mirzina mama", sub: "poziv…" },
  ],
  /* app truth: the barber push = title "Novi termin", body "Ime: usluga, dan d.m. u hh:mm" (bsaas-app send-push/copy.ts when()) */
  push: { app: "Chairo", when: "sada", title: "Novi termin", who: "Mirza:", body: "Muško šišanje, pet 18.12. u 17:30" },
  endCta: { ask: "Napiši u komentare", word: "FRIZER", sub: "besplatno" },
  /* the real Chairo client app (lib/screens.js): Mirza books TODAY (the app's day drum starts with "Danas": booking-flow-modal dayRowLabel) */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "17:02",
    barbers: [{ name: "Kenan", sub: "Fade, brada, styling", next: "Danas u 17:30", look: "leo" }],
    services: [
      { name: "Brada", sub: "20 min", price: "5 €" },
      { name: "Muško šišanje", sub: "30 min", price: "10 €" },
      { name: "Šišanje + brada", sub: "45 min", price: "15 €" },
      { name: "Fade", sub: "30 min", price: "12 €" },
      { name: "Dječije šišanje", sub: "20 min", price: "7 €" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 5 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "18. decembar", long: "Petak, 18. decembar", phrase: ["", "danas"] },
      { label: "Sutra", sub: "19. decembar", long: "Subota, 19. decembar", phrase: ["", "sutra"] },
      { label: "Ponedjeljak", sub: "21. decembar", long: "Ponedjeljak, 21. decembar", phrase: ["u ", "ponedjeljak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["17:30", "18:30", "19:00"],
    timesPick: ["17:30", "18:30", "19:00"],
    timePick: 0, endTime: "18:00",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Kenan", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Petak, 18. decembar"], ["Vrijeme", "17:30 – 18:00"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Kenan Barber", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking };
