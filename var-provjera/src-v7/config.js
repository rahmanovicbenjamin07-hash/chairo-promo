/* config.js: the source of truth for "VAR provjera" v1 (2026-12-11). Idea round 2026-12-11, pitch A1 (council 25), the owner
   picked it ("the third one") and asked for a strong hook, a short film, a fast pace. Kviz look (drawn 2.5D multiplane, the same
   people language, centred speech bubbles instead of mouths, the real iPhone + the real app, a music dead stop on the comic beat).

   The loop chain (stakes → question → head fake → rehook):
     1. Frame 0: two men dive at ONE barber chair, the headline "DVOJICI SI REKAO / MOŽE U 5." → the crash (the football commentator
        in his glass booth over the door: "Sudar u sedamnaest nula nula!")
     2. "Meni je rekao u pet!" / "I meni u pet!" → Kenan the barber: "Ljudi… ovo je neki nesporazum." → we expect a shrug
        → SNAP: Braco (the guy on the waiting bench, a whistle round his neck) blows it: "VAR!" and draws the TV box
     3. He takes Kenan's phone ("Brate, to je moj telefon." / "Sad je VAR.") → the replay: 14:02 Instagram, 14:02 Viber, both
        "Može u 5 👍" → music dead stop → ★ "Pogledao sam snimak. Faul je napravio frizer." → the RED CARD to the barber
     4. Rehook: "A sad, Liga prvaka. Frizer ima Čeiro." The wall clock spins back to 14:02: the same two men on ONE tram-stop bench,
        strangers, the same minute: Mirza books 17:00 in the real app; Senad, the same minute, 17:00 is not there → 17:30
     5. Kenan's lock screen: two "Novi termin" ("Frizer ne napiše ni slova.") → Saturday 17:00 again: calm. "Nema sudara. Nema
        VAR-a. Nema ni mene." (the commentator takes off his headset) → CTA "napiši FRIZER" + the end card (≤ 3 s)
   npm run build → speaks the lines (edge-tts stand-ins), writes timing.js, mixes assets/audio/mix.wav */
window.Z = {
  /* ---------- 1. the voices (edge-tts stand-ins until the owner likes the film; never sr-RS) ---------- */
  /* v7: the owner's ElevenLabs takes (website, v4, 2026-12-12), 2 lines per block: assets/vo-takes/raw/b1–b10 = the downloads,
     untouched; tools/split-takes.mjs cuts them into assets/vo-takes/<line id>.mp3. Commentator = "Ivan - Clear Croatian
     Narrator" (b1–b5), Braco = "Davor - Conversational, Casual" (b6–b7), Kenan = "Sini - Calm, Clear & Narrative" (b8),
     Mirza = "Dominik - Casual" (b9), Senad = "Vuk - Deep Serbian Documentary Narrator" (b10). Word times: tools/sara-words.mjs
     (parakeet) → assets/vo-takes/words.json. The edge stand-ins (voiceEdge + voices) stay for reference only. */
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19, tempo: 1.22 },   // v7: 1.22 (1.15 made the film 37.3 s; keep it short)
  voiceEdge: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+22%", pitch: "+4Hz", lufs: -19 },   // the commentator: fast, up
  voices: {
    mirza: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+14%", pitch: "+14Hz" },
    senad: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+8%", pitch: "-14Hz" },
    kenan: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+4%", pitch: "-10Hz" },
    braco: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+16%", pitch: "+30Hz" },
    bracoS: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "-6%", pitch: "+18Hz" },   // the verdict: slower, dead serious
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,
  headline: null,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line */
  vo: [
    { id: "l01", gap: 0.24, say: "Sudar u sedamnaest nula nula!" },
    { id: "l03", who: "mirza", gap: 0.12, say: "Meni je rekao u pet!" },
    { id: "l04", who: "senad", gap: 0.08, say: "I meni u pet!" },
    { id: "l05", who: "kenan", gap: 0.18, say: "Ljudi… ovo je neki nesporazum." },
    { id: "l06", who: "braco", gap: 0.72, say: "VAR!" },
    { id: "l07", who: "kenan", gap: 0.62, say: "Brate, to je moj telefon." },
    { id: "l08", who: "braco", gap: 0.08, say: "Sad je VAR." },
    { id: "l09", gap: 0.3, say: "Četrnaest nula dva, Instagram… četrnaest nula dva, Viber!" },
    { id: "l10", who: "bracoS", gap: 0.4, say: "Pogledao sam snimak. Faul je napravio frizer." },
    { id: "l11", gap: 0.5, say: "Crveni karton! Frizeru! U vlastitom salonu!" },
    { id: "l12", gap: 0.25, say: "A sad, Liga prvaka. Frizer ima Čeiro." },
    { id: "l13", gap: 0.2, say: "Mirza se sam zakaže. Pet sati." },
    { id: "l14", gap: 0.2, say: "Senad, isti minut: pet više nema. Uzme pola šest." },
    { id: "l15", gap: 0.2, say: "Frizer ne napiše ni slova." },
    { id: "l16", gap: 0.25, say: "Nema sudara. Nema VAR-a." },
    { id: "l16b", gap: 0.3, say: "Nema ni mene." },   // v3: its own line, on the booth (the headset comes off)
    { id: "l17", gap: 0.2, say: "Ako si i ti dvojici rekao „može u pet”, napiši FRIZER." },
  ],

  maxLength: 45,
  endHold: 0.6,
  fadeOut: 0.25,
  endSeconds: 0,

  /* ---------- 3. music: the REAL recorded track (the kviz funk); a dead stop on the verdict, back on "Crveni karton" ---------- */
  music: { file: "assets/audio/music-funk.wav", volume: 0.27, floorDb: -36, edit: { stop: "mstop", resume: "mres", endFade: "endCard", endFadeLen: 1.2, endGain: 0.3 } },
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {}, mx = Math.max;
    /* 1. the hook: they dive at the chair from both sides; the crash on "Sudar" */
    c.hook = 0;
    c.bang = L.s("l01") + 0.14;
    c.shove = L.w("l01", "nula") - 0.1;               // v2: l02 "Dva igrača, jedna stolica!" cut (the headline says it)
    c.mir = L.s("l03") - 0.12;
    c.sen = L.s("l04") - 0.1;
    c.hookOff = c.mir;                                 // v3: back on Mirza's line (his bubble sits where the headline was)
    c.ken = L.s("l05") - 0.12;
    c.sweat = L.w("l05", "nesporazum") - 0.2;
    /* 2. the whistle + "VAR!" + the TV box drawn in the air */
    c.whistle = L.s("l06") - 0.62;
    c.var = L.s("l06") - 0.05;
    c.box = L.e("l06") - 0.06;
    c.boxEnd = c.box + 0.36;
    /* 3. he takes Kenan's phone; the replay on it (Braco's hands), the two chats, the telestrator circles */
    c.grab = mx(L.s("l07") - 0.18, c.boxEnd + 0.12);
    c.sadje = L.s("l08") - 0.06;
    c.chatIn = L.e("l08") + 0.02;
    c.circ1 = L.w("l09", "Instagram") - 0.12;
    c.swipe = L.w("l09", 4) - 0.16;                    // the second "četrnaest"
    c.circ2 = L.w("l09", "Viber") - 0.12;
    c.chatOut = L.s("l10") - 0.12;
    c.mstop = L.s("l10") - 0.1;
    c.verdict = c.chatOut;
    c.faul = L.w("l10", "Faul") - 0.08;
    c.card = L.e("l10") + 0.08;                        // the red card comes out
    c.mres = L.s("l11") - 0.04;
    c.kom = L.s("l11") - 0.08;                          // the commentator, in his booth
    c.kenRed = L.w("l11", "Frizeru") - 0.08;
    /* 4. the rehook: the clock spins back to 14:02 → the tram stop */
    c.clock = L.s("l12") - 0.06;
    c.spin = c.clock + 0.3;
    c.stop = L.w("l12", "Frizer") - 0.15;
    c.phIn = mx(c.stop + 0.55, L.w("l12", "ima") - 0.2);               // Mirza's phone comes up as he says "Čeiro"
    c.appIn = c.phIn;
    c.tapB = mx(L.s("l13") - 0.05, c.phIn + 0.55);
    c.svc = c.tapB + 0.28;
    c.tapS = c.svc + 0.42;
    c.roll = mx(c.tapS + 0.3, L.w("l13", "Pet") - 0.3);
    c.stripeT = c.roll - 0.2;
    c.tapZ = c.roll + 0.48;
    c.done = c.tapZ + 0.08;
    c.toSen = mx(L.s("l14") - 0.08, c.done + 0.4);
    c.phOut = c.toSen;
    c.sIn = c.toSen + 0.06;                             // Senad's phone: already on the times
    c.sRoll = mx(c.sIn + 0.55, L.w("l14", "nema") - 0.1);
    c.sTapZ = mx(c.sRoll + 0.5, L.w("l14", "Uzme") + 0.05);
    c.sDone = c.sTapZ + 0.08;
    /* 5. Kenan's lock screen: two pushes, no typing */
    c.lockIn = mx(L.s("l15") - 0.12, c.sDone + 0.35);
    c.sOut = c.lockIn;
    c.push1 = c.lockIn + 0.42;
    c.push2 = c.push1 + 0.42;
    c.lockOut = L.e("l15") + 0.12;
    /* 6. Saturday 17:00 again: calm. The commentator takes off his headset on "ni mene" */
    c.calm = c.lockOut;
    c.var2 = L.w("l16", "VAR") - 0.2;                 // "Nema VAR-a": the bench (Braco, bored, Senad relaxed)
    c.booth = L.s("l16b") - 0.22;                      // v3: the booth holds for "Nema ni mene."
    c.niMene = L.w("l16b", "mene") - 0.05;
    c.cta = L.s("l17") - 0.1;
    c.endCard = mx(L.s("l17") + 0.25, L.e("l17") + 0.6 - 2.9);
    c.filmEnd = L.e("l17") + 0.6;
    c.brand = c.filmEnd;
    /* bubble special ends */
    c.bubEnd10 = c.card + 0.55;
    /* lists for the sounds */
    c.whooshes = [c.mir, c.sen, c.ken, c.var - 0.1, c.grab, c.chatIn, c.swipe, c.kom, c.stop, c.toSen, c.lockIn, c.calm, c.var2, c.booth];
    c.taps = [c.tapB, c.tapS, c.tapZ, c.sTapZ];
    c.dones = [c.done, c.sDone];
    c.pings = [c.push1, c.push2];
    c.circles = [c.circ1, c.circ2];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (−6 dB house rule) */
  sfx: [
    ["bang", "thud.wav", 0.0, 0.2, 0.0],
    ["bang", "impact-bass-1.mp3", 0.0, 0.12, 0.02, 0.6],   // v4: capped (v3: a 2.1 s rumble under the first lines)
    ["whistle", "whistle.wav", 0.0, 0.26, 0.0],          // v4: up (v3 peaked 20 dB under the voice: the signature sound was lost)
    ["box", "assets/sfx/x/pencil-x1.wav", 0.0, 0.08, 0.0],
    ["card", "assets/sfx/x/flap-short.wav", 0.0, 0.16, 0.02],
    ["card", "whistle.wav", 0.06, 0.16, 0.0],
    ["spin", "rewind.wav", 0.0, 0.1, 0.0, 0.9],
    ["niMene", "click-soft.mp3", 0.1, 0.1, 0.0],
    ["var2", "whistle.wav", 0.32, 0.05, 0.0, 0.3],   // v3: Braco's half-hearted "pfft" on the bench
  ],
  ambience: [],
  sfxLists: [
    ["whooshes", "whoosh-short.mp3", 0.02, 0.0],
    ["taps", "click-soft.mp3", 0.07, 0.0],
    ["dones", "pop.mp3", 0.02, 0.012],
    ["pings", "ting.wav", 0.065, 0.0],                  // v4: the two pushes a touch louder
    ["circles", "assets/sfx/x/pencil-x1.wav", 0.06, 0.0],
  ],
  ringback: null,
  clipper: null,
  buzzSfx: { msg: ["ting.wav", 0.1], call: ["ting.wav", 0.1], ping: null },
  buzzGain: [],
  cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  hookText: ["DVOJICI SI REKAO", "„MOŽE U 5.”"],
  shop: { sign: "KENAN BARBER", live: "UŽIVO" },
  /* the replay on Kenan's phone: the same minute, two apps, the same answer */
  chats: [
    { app: "ig", who: "mirza.h", day: "Petak", msgs: [["m", "Brate, imaš li sutra termin?", "14:01"], ["k", "Može u 5 👍", "14:02"]] },
    { app: "vb", who: "Senad", day: "Petak", msgs: [["m", "Ima li išta sutra popodne?", "14:01"], ["k", "Može u 5 👍", "14:02"]] },
  ],
  stopClock: "14:02",
  endCta: { ask: "Dvojici rekao „može u 5”?", askSub: "Napiši FRIZER u komentar", barber: "Chairo je besplatan za frizere" },
  /* Kenan's pushes (app truth: barber push title "Novi termin", body "Ime: usluga, dan dd.mm. u hh:mm") */
  pushes: [
    { app: "Chairo", title: "Novi termin", body: "Mirza: Muško šišanje, sub 12.12. u 17:00" },
    { app: "Chairo", title: "Novi termin", body: "Senad: Muško šišanje, sub 12.12. u 17:30" },
  ],
  lockDate: "Petak, 11. decembar", lockTime: "14:02",
  /* the real Chairo client app (lib/screens.js): Mirza's booking */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "14:02",
    barbers: [{ name: "Kenan", sub: "Fade, brada, styling", next: "Sub, 12.12. u 11:30", look: "leo" }],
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
      { label: "Subota", sub: "12. decembar", long: "Subota, 12. decembar", phrase: ["u ", "subotu"] },
      { label: "Ponedjeljak", sub: "14. decembar", long: "Ponedjeljak, 14. decembar", phrase: ["u ", "ponedjeljak"] },
      { label: "Utorak", sub: "15. decembar", long: "Utorak, 15. decembar", phrase: ["u ", "utorak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["11:30", "17:00", "17:30", "18:30"],
    timesPick: ["11:30", "17:00", "17:30", "18:30"],
    timePick: 1, endTime: "17:30",
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 10 €",
    title: ["Kenan", " mi radi", "muško šišanje", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Muško šišanje · 30 min", price: "10 €",
      rows: [["Dan", "Subota, 12. decembar"], ["Vrijeme", "17:00 – 17:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Kenan Barber", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
/* Senad's booking: the same minute, 17:00 is already gone (the app shows only free times) */
window.Z.bookingSenad = Object.assign({}, window.Z.booking, {
  timesStart: ["11:30", "17:30", "18:30", "19:00"],
  timesPick: ["11:30", "17:30", "18:30", "19:00"],
  timePick: 1, endTime: "18:00",
  done: Object.assign({}, window.Z.booking.done, { rows: [["Dan", "Subota, 12. decembar"], ["Vrijeme", "17:30 – 18:00"], ["Plaćanje", "U salonu"]] }),
});
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking };
