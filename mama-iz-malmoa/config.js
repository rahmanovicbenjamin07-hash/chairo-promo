/* config.js — THE source of truth for "Mama slijeće u dva" (mama-iz-malmoa) v1, 2026-12-14.
   Built on ja-sam-prvi's code (lib/world2d.js multiplane drawn world, lib/people2d.js figures, lib/film.js DOM layer,
   tools/build.mjs voice + synthesized music + sfx). New sets + cast for this story; the engine is unchanged.
     npm run build    → speaks the lines (free edge-tts stand-ins, tools/tts.py), writes timing.js, mixes assets/audio/mix.wav

   The loop chain (stakes → question → head fake → rehook):
     1. Mama lands from Malmö at 14:10 and checks his HAIR first (forehead video call) → will he get a cut in time?
     2. three barbers: full, "sutra javi", no answer → he runs to Brko Barber → Kenan: "imaš termin u dvanaest" → who booked it?
     3. Kenan's push: booked at 03:12 → suspects (no girlfriend, the neighbour, the cat) → "mama ne zna ni kameru okrenut"
        (dramatic irony: the viewer suspects her)
     4. arrivals: Mama scans the fade (green beep) → "Otkud ti znaš da je Kenan?!" → she shows how SHE booked (Chairo on her
        phone, Kenan → Fade → 12:00 → Zakazano) → ★ "Ja iz Malmea nađem termin, a ti iz Sarajeva ne možeš?" → forehead selfie
     5. glass quick CTA over the selfie scene: "Pošalji ovo svom frizeru" + "Ko tebi zakazuje frizera, ti ili mama? 👇"
   Owner note 2026-12-14 (coordinator): the arrivals scene got v14b/v14c/v15/v15b (Mama asks why he didn't book, he called,
   she shows the Chairo booking on her phone). */
window.Z = {
  /* ---------- 1. the voices: free edge-tts stand-ins ONLY (no ElevenLabs until the owner asks) ---------- */
  voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+12%" },
  voices: {
    haris: { id: "bs-BA-GoranNeural", rate: "+18%" },
    mama: { id: "bs-BA-VesnaNeural", rate: "+18%", pitch: "+4Hz" },
    kenan: { id: "hr-HR-SreckoNeural", rate: "+10%", pitch: "-4Hz" },
    b1: { id: "bs-BA-GoranNeural", rate: "+10%", pitch: "-14Hz" },
    b2: { id: "hr-HR-SreckoNeural", rate: "+14%", pitch: "+14Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,
  headline: null,

  /* ---------- 2. the script (approved; v14b–v15b = the owner's note). gap = time BEFORE the line (negative = it cuts in) ---------- */
  vo: [
    { id: "v01", who: "haris", gap: 0.0, say: "Mama slijeće iz Švedske u dva, a ja nisam bio kod frizera od njenog zadnjeg dolaska." },
    { id: "v02", who: "mama", gap: 0.06, say: "Sine, vidiš li me? Ja tebe ne vidim! Okreni se da ti vidim kosu!" },
    { id: "v03", who: "haris", gap: 0.06, say: "Ona prvo pogleda kosu, pa tek onda mene." },
    { id: "v04", who: "b1", gap: 0.3, say: "Pun sam do petka." },
    { id: "v05", who: "b2", gap: 0.3, say: "Sutra javi." },
    { id: "v06", who: "haris", gap: 0.95, say: "Treći se ni ne javlja." },
    { id: "v07", who: "kenan", gap: 0.3, say: "Haris? Sjedi, imaš termin u dvanaest." },
    { id: "v08", who: "haris", gap: -0.2, say: "Ja nisam zakazivao." },
    { id: "v09", who: "kenan", gap: 0.04, say: "Neko jeste." },
    { id: "v10", who: "haris", gap: 0.32, say: "Ko zakazuje u tri ujutro?!" },
    { id: "v11", who: "haris", gap: 0.08, say: "Cure nemam, komšija me ne podnosi, a mačka nema prste." },
    { id: "v12", who: "haris", gap: 0.08, say: "A mama ne zna ni kameru okrenut." },
    { id: "v13", who: "mama", gap: 0.22, say: "E, Kenan te lijepo sredio." },
    { id: "v14", who: "haris", gap: -0.12, say: "Otkud ti znaš da je Kenan?!" },
    { id: "v14b", who: "mama", gap: -0.12, say: "A što se ti nisi zakazao?" },
    { id: "v14c", who: "haris", gap: 0.02, say: "Zvao sam sve, niko se ne javlja!" },
    { id: "v15", who: "mama", gap: 0.04, say: "A kako sam ti ja zakazala? Gledaj!" },
    { id: "v15b", who: "mama", gap: 0.25, say: "Ja iz Malmea nađem termin, a ti iz Sarajeva ne možeš?" },
    { id: "v16", who: "haris", gap: 0.45, say: "Pošalji ovo svom frizeru. Ko tebi zakazuje, ti ili mama?" },
  ],

  maxLength: 46,
  endHold: 0.6,
  fadeOut: 0.25,
  endSeconds: 0,

  /* ---------- 3. music: synthesized in tools/build.mjs, style "malmo" (~125 BPM, A harmonic minor: an accordion hook, a brass
     section on the off-beats, four-on-the-floor kick, claps, shaker, a pumping bass; a brass stab + kick on the green beep;
     energy kept through the punchlines; ducked under the voice to floorDb) ---------- */
  music: { synth: true, style: "malmo", bpm: 125, volume: 0.42, floorDb: -33 },
  ringback: { volume: 0.22 },
  clipper: { file: "assets/sfx/clipper.mp3", volume: 0.07, spans: ["cutStart", "cutEnd"] },
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {}, mx = Math.max, mn = Math.min;
    /* loop 1 (v01–v03): the flat; frame 0 = Haris (huge hair) holding the phone up to the video call, Mama's forehead in it; the
       flight card MALMÖ → SARAJEVO 14:10; the headline tape on frame 0, off ~3 s */
    c.hook = 0;
    c.hookOff = mn(3.0, L.e("v01") - 0.3);
    c.board = L.w("v01", "Švedske") - 0.1;               // the flight card pops (also on frame 0 under the tape? no: it pops here)
    c.call = L.s("v02") - 0.1;                            // punch into the phone in his hand
    c.turnPh = L.w("v02", "Okreni") + 0.25;               // he turns the phone to his hair
    c.gasp = L.w("v02", "kosu") - 0.05;                   // she gasps at the hair
    c.deadpan = L.s("v03") - 0.08;                        // punch on Haris
    /* loop 2 (v04–v06): the call montage (split panels): barber 1 mid-cut, barber 2 cutting, an empty counter ringing */
    c.calls = L.s("v04") - 0.32;
    c.p1 = c.calls;
    c.p2 = L.s("v05") - 0.22;
    c.p3 = L.e("v05") + 0.1;
    c.rings = [c.p3 + 0.05];
    c.drop = L.s("v06") - 0.22;                          // Haris's face drops
    c.run = L.w("v06", "javlja") - 0.05;                 // he runs out the door
    /* loop 3 (v07–v12): Brko Barber: Kenan sweeping the chair, not looking up; the analog clock ~12:00 */
    c.shop = L.s("v07") - 0.3;
    c.point = L.w("v07", "Sjedi") - 0.05;
    c.confused = L.s("v08") - 0.06;
    c.kenanPh = L.s("v08") + 0.55;                       // Kenan lifts his phone off the stand (as Haris protests)
    c.ban = L.s("v09") + 0.05;                           // the push readable on HIS phone (held through "u tri ujutro")
    c.chair = L.w("v10", "ujutro") + 0.05;              // Haris in the chair, cape on, Kenan cutting
    c.cutStart = c.chair + 0.1;
    c.bub1 = L.w("v11", "Cure") - 0.05;
    c.bub2 = L.w("v11", "komšija") - 0.05;
    c.bub3 = L.w("v11", "mačka") - 0.05;
    c.x1 = L.w("v11", "nemam") + 0.05;
    c.x2 = L.w("v11", "podnosi") + 0.05;
    c.x3 = L.w("v11", "prste") + 0.05;
    c.bub4 = L.w("v12", "mama") - 0.05;
    c.wave = L.w("v12", "kameru") + 0.05;                // he waves bubble 4 away
    c.smirk = L.w("v12", "okrenut") - 0.1;               // Kenan smirks
    c.cutEnd = L.e("v12") + 0.25;
    /* loop 4 (v13–v15b): Sarajevo airport arrivals */
    c.arr = L.s("v13") - 0.3;
    c.scan = c.arr + 0.2;
    c.beep = L.w("v13", "sredio") - 0.02;
    c.shock = L.s("v14") - 0.05;
    c.ask = L.s("v14b") - 0.05;
    c.defend = L.s("v14c") - 0.05;
    c.phIn = L.s("v15") + 0.25;                          // Mama raises her phone
    c.appIn = c.phIn;
    c.tapIcon = mx(c.phIn + 0.35, L.w("v15", "zakazala") - 0.15);  // her thumb on the Chairo icon
    c.tapB = c.tapIcon + 0.62;                           // Kenan → Nastavi
    c.svc = c.tapB + 0.26;
    c.tapS = c.svc + 0.4;                                // Fade → Nastavi
    c.roll = c.tapS + 0.28;
    c.stripeT = c.roll - 0.25;
    c.tapZ = c.roll + 0.42;                              // Zakaži
    c.done = c.tapZ + 0.08;
    c.punch = L.w("v15b", "a ti") - 0.12;                // ★ punch in on Mama
    c.phOut = c.punch - 0.05;
    c.selfie = L.e("v15b") + 0.05;                       // the forehead selfie
    c.shutter = c.selfie + 0.55;
    /* v16 + the glass quick CTA over the still-moving selfie scene */
    c.cta = mx(L.s("v16") + 0.45, c.shutter + 0.5);      // the selfie gag reads ≥ 1 s before the glass
    c.ctaAll = c.cta + 0.3;
    c.endCard = c.cta;
    c.filmEnd = mx(L.e("v16") + 0.6, c.ctaAll + 3.2);
    c.brand = c.filmEnd;
    /* lists for the sounds */
    c.taps = [c.tapIcon, c.tapB, c.tapS, c.tapZ];
    c.whooshes = [c.calls, c.shop, c.chair, c.arr, c.selfie];
    c.pops = [c.board, c.bub1, c.bub2, c.bub3, c.bub4];
    c.flips = [c.x1, c.x2, c.x3];
    c.dones = [c.done];
        c.steps = []; for (let i = 0; i < 6; i++) c.steps.push(+(c.run + 0.04 + i * 0.16).toFixed(3));
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur] */
  sfx: [
    ["call", "assets/sfx/chirp-b.mp3", 0.0, 0.12, 0.0],
    ["shop", "assets/sfx/x/door-bell.mp3", 0.05, 0.12, 0.05],
    ["beep", "assets/sfx/ping.wav", 0.0, 0.22, 0.0],
    ["kenanPh", "assets/sfx/haptic.wav", 0.0, 0.25, 0.0],
    ["chair", "assets/sfx/x/flip-b.mp3", 0.0, 0.1, 0.05],
    ["scan", "assets/sfx/tick.wav", 0.0, 0.06, 0.0],
    ["shutter", "assets/sfx/shutter.wav", 0.0, 0.2, 0.0],
  ],
  ambience: [],
  sfxLists: [
    ["taps", "click-soft.mp3", 0.08, 0.0],
    ["whooshes", "whoosh-short.mp3", 0.03, 0.0],
    ["steps", "tick.wav", 0.03, 0.0],
    ["pops", "pop.mp3", 0.03, 0.012],
    ["flips", "flip-a.mp3", 0.12, 0.0],
    ["dones", "pop.mp3", 0.025, 0.012],
  ],
  buzzSfx: { msg: ["ting.wav", 0.1], call: ["ting.wav", 0.1], ping: null },
  buzzGain: [],
  cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  hookText: ["MAMA SLIJEĆE", "U DVA."],
  flight: { from: "MALMÖ", to: "SARAJEVO", time: "14:10", no: "FR 4512" },
  /* Kenan's push (app truth: barber push "Novi termin", body "Ime: usluga, dan dd.mm. u hh:mm"); it arrived at 03:12 */
  push: { app: "Chairo", title: "Novi termin", body: "Haris: Fade, sri 16.12. u 12:00", at: "03:12" },
  /* the end: the glass quick CTA (lib/cta.js quick + glass, no logo, no counter); the block = ja-sam-prvi's end phrasing */
  cta: { mode: "comment", quick: true, glass: true, glassDark: 0.62, glassBlur: 14, kicker: false, zIndex: 75,
    block: [
      { cls: "s", top: 560, text: "Pošalji ovo svom frizeru" },
      { cls: "q", top: 700, text: "Ko tebi zakazuje frizera,<br>ti ili mama?" },
      { cls: "g", top: 920, text: "Napiši u komentar 👇" },
      { cls: "url", top: 1060, text: "chairo.app" },
    ] },
  /* the real Chairo client app (lib/screens.js), on Mama's phone */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "02:58",
    barbers: [{ name: "Kenan", sub: "Fade, brada, styling", next: "Sri, 16.12. u 12:00", look: "kenan" }],
    services: [
      { name: "Brada", sub: "20 min", price: "8 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Muško šišanje", sub: "30 min", price: "15 KM" },
      { name: "Šišanje + brada", sub: "45 min", price: "20 KM" },
      { name: "Dječije šišanje", sub: "20 min", price: "10 KM" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 5 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Srijeda", sub: "16. decembar", long: "Srijeda, 16. decembar", phrase: ["u ", "srijedu"] },
      { label: "Četvrtak", sub: "17. decembar", long: "Četvrtak, 17. decembar", phrase: ["u ", "četvrtak"] },
      { label: "Petak", sub: "18. decembar", long: "Petak, 18. decembar", phrase: ["u ", "petak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["09:00", "10:30", "12:00", "13:30"],
    timesPick: ["09:00", "10:30", "12:00", "13:30"],
    timePick: 2,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Kenan", " mi radi", "fade", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Srijeda, 16. decembar"], ["Vrijeme", "12:00 – 12:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Brko Barber", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
