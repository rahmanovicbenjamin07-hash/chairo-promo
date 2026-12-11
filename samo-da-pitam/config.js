/* config.js — THE source of truth for "Samo da pitam" (ulica style + an EPIC documentary layer). Read STYLE.md + SPEC.md.
   The browser loads this with <script src="config.js">; tools/build.mjs loads it with vm (plain JS).

     npm run build   → speaks the voices, cuts the interrupted lines, writes timing.js, mixes assets/audio/mix.wav

   Two genres take turns: EPIC (a calm nature-documentary narrator tells Kenan's legend: letterbox bars, warm grade, grain,
   light shafts, serif lower third + subtitles, a 70 BPM cinematic bed) and REAL (Kenan's day: the bright ulica world, one-word
   captions, the 112 BPM groove). Every interruption truncates the narrator mid-word (line.cut) and the film collapses from
   EPIC to REAL; every restart re-dresses the epic look. Times come from the voice (cues), never typed into lib/film.js. */
const PHONE_EQ = "highpass=f=330,lowpass=f=3300,equalizer=f=1600:t=q:w=1.2:g=5,acompressor=threshold=0.08:ratio=4:attack=5:release=80";
window.Z = {
  /* VOICE: ElevenLabs eleven_v4 for every role (Z.voices[line.who]), native BCS voices (r5; edge stand-ins before). Phone-band EQ (af) on Mirza's call and Edin's voice message. */
  voice: { provider: "elevenlabs", model: "eleven_v4", language: "bs", settings: { stability: 0.5, similarity_boost: 0.75 } },
  voices: {
    // r5 (owner: "use elevenlabs for other voices also, so it all feels natural"): every role on eleven_v4, native BCS voices
    N: { id: "F2kYsMGahtg8auErVXgY", settings: { stability: 0.55, similarity_boost: 0.75 } },   // Dylan: the documentary narrator
    K: { id: "kpx2bGcCm6NK1UJ5jxMH" },                  // Davor (conversational, casual): Kenan
    mirza: { id: "FXFcxnjikw0naYO1PPrU", af: PHONE_EQ },  // Adnan (young, energetic): on the phone
    adnan: { id: "olecVpv03asgm9w2Vs6l" },              // Luka (pleasant, approachable): the DM, read in his voice
    senad: { id: "ocaele7kOTNS1wQzhbSM", settings: { stability: 0.75, similarity_boost: 0.75 } },  // Marko (deep, calm): at the door (r6: Bosanac's pitch wobbled)
    edin: { id: "ORj2QX1ZOw3xbwFO9F41", af: PHONE_EQ },   // Matijašević Boris (chatty): the 4-minute voice message
  },

  /* THE SCRIPT (= NARACIJA.md). say = the caption text ("|" = a subtitle phrase break in EPIC lines); speak = what the stand-in
     says when it differs (same letters up to the cut: "fade" is said "fejd", "Chairo" "Čero"; the truncated restarts speak the
     whole sentence and are CUT inside the word: cut = [word, fraction of the word heard], 15 ms fade, no tail).
     mode: epic = serif subtitles, pop = the ulica one-word captions. over = starts that many s after the previous line's start
     (plays over it); under = quieter from that point; cutOn = cut off where that word starts. */
  vo: [
    { id: "v01", who: "N", mode: "epic", gap: 0.05, say: "Ovo je Kenan. | Najbolji fade u gradu. | Kenan ima jedan san—", speak: "Ovo je Kenan. Najbolji fejd u gradu. Kenan ima jedan san da šiša u miru.", cut: ["san", 0.85] },
    { id: "v02", who: "mirza", mode: "pop", gap: 0.62, say: "Brate, jel imaš danas nešto?" },
    { id: "v03", who: "K", mode: "pop", gap: 0.08, say: "U pet." },
    { id: "v04", who: "N", mode: "epic", gap: 0.42, say: "Kenan ima jedan s—", speak: "Kenan ima jedan san da šiša u miru.", cut: ["san", 0.45] },
    { id: "v05", who: "adnan", mode: "pop", gap: 0.38, say: "Koliko je fade?", speak: "Koliko je fejd?" },
    { id: "v06", who: "K", mode: "pop", gap: 0.08, say: "Petnaest." },
    { id: "v07", who: "N", mode: "epic", gap: 0.38, say: "Kenan im—", speak: "Kenan ima jedan san da šiša u miru.", cut: ["ima", 0.6] },
    { id: "v08", who: "senad", mode: "pop", gap: 0.48, say: "Može za deset minuta?" },
    { id: "v09", who: "K", mode: "pop", gap: 0.06, say: "Ne može." },
    { id: "v10", who: "N", mode: "epic", gap: 0.3, say: "Ken—", speak: "Kenan ima jedan san da šiša u miru.", cut: ["Kenan", 0.8] },
    { id: "v11", who: "edin", mode: "pop", gap: 0.34, say: "Ćao brate, slušaj, ovako ti je bilo, juče sam…",
      speak: "Ćao brate, slušaj, ovako ti je bilo, juče sam bio kod rođaka na kafi, i on meni kaže, slušaj, ima jedan frizer na Ilidži, i ja kažem",
      under: { from: "v12", gain: -12 }, cutOn: ["v12", "snimati"] },
    { id: "v12", who: "N", mode: "pop", over: 2.05, say: "Četiri minute?! Ja ovo više ne mogu snimati." },
    { id: "v13", who: "N", mode: "pop", gap: 0.1, say: "Onda je Kenan stavio termine u Chairo.", speak: "Onda je Kenan stavio termine u Čero." },
    { id: "v14", who: "N", mode: "pop", gap: 0.05, say: "Sad raja sama vidi kad je slobodan, i zakaže." },
    { id: "v15", who: "N", mode: "epic", gap: 0.95, squeeze: { keep: 0.3 }, say: "Ovo je Kenan. | Kenan ima jedan san: | da šiša u miru." },
  ],
  speed: 1.025,
  squeeze: { thr: -40, maxPause: 0.15, keep: 0.13, head: 0.02, tail: 0.05 },
  maxLength: 45,
  endHold: 0,
  endSeconds: 0,

  /* MUSIC: two synthesized beds (tools/build.mjs `two`): the EPIC cinematic bed (~70 BPM, swells in mid-phrase on every
     restart, tape-stops on every collapse) and the REAL 112 BPM groove; cues.epicSegs / grooveSegs say which plays when. */
  music: { two: true, bpm: 112, epicBpm: 70, volume: 0.34, epicGain: 1.35, grooveGain: 1.6 },

  cues: (L) => {
    const c = {};
    const W = (id, w) => L.w(id, w);
    c.chase = 0.16; // the sign's marquee bulbs (kit)
    /* ---- 0. EPIC hook: frame 0 already pushing on Kenan, "Ovo je Kenan." on screen; lower third on "Kenan" ---- */
    c.lt1 = W("v01", "Kenan.") - 0.05;
    c.ltOut1 = W("v01", "Kenan ima") - 0.1;
    /* ---- BREAK 1: the ring lands ON "san" (the narrator is cut 0.1 s later); collapse + whip to the split call ---- */
    c.x1 = L.e("v01") - 0.23;
    c.split1 = c.x1 + 0.12;           // the split frame slides in (Mirza on his sofa on top, Kenan below)
    c.k3 = W("v03", "pet") - 0.05;    // Kenan answers without stopping the clipper
    /* ---- RESTART 1 → BREAK 2 (the DM) ---- */
    c.r1 = L.s("v04") - 0.38;         // bars slide back in, grade warms, the bed swells in mid-phrase
    c.x2 = L.e("v04") - 0.32;         // the DM ping on top of "s—"
    c.bub2 = c.x2 + 0.22;             // the bubble floats up from the counter phone
    c.k6 = W("v06", "Petnaest") - 0.1;
    /* ---- RESTART 2 → BREAK 3 (the door) ---- */
    c.r2 = L.s("v07") - 0.36;
    c.x3 = L.e("v07") - 0.23;         // the door bell
    c.door3 = c.x3 + 0.14;            // the door opens
    c.lean3 = c.door3 + 0.12;         // Senad leans in through it
    c.no9 = W("v09", "Ne") - 0.05;    // Kenan shakes his head
    c.bye9 = L.e("v09") + 0.02;       // Senad leans back out, the door shuts
    /* ---- RESTART 3 (bars barely in) → BREAK 4 (the voice message) ---- */
    c.r3 = L.s("v10") - 0.28;
    c.x4 = Math.max(L.s("v10") + 0.12, L.e("v10") - 0.23);         // the voice message pops + auto-plays
    c.vm4 = c.x4 + 0.12;
    /* ---- RE-HOOK: the narrator loses it ---- */
    c.loose = W("v12", "Četiri") - 0.02;     // the top bar's right end comes loose and swings down
    c.fall = W("v12", "Ja ovo") - 0.06;      // it falls through the frame; the bottom bar slides off; the letters drop
    c.thud = c.fall + 0.42;                  // the bar hits the floor
    c.vmOff = W("v12", "snimati");           // the voice message is cut (build: cutOn)
    /* ---- TURN (REAL, calm): Kenan puts his times in Chairo; Mirza books himself ---- */
    c.k13 = L.s("v13") + 0.05;
    c.whip14 = W("v13", "u Chairo") - 0.16;
    c.phone14 = c.whip14 + 0.22;
    c.tapB = Math.max(W("v14", "raja") - 0.05, c.phone14 + 0.75);
    c.svc = c.tapB + 0.3;
    c.tapS = Math.max(W("v14", "vidi") - 0.05, c.tapB + 0.68);
    c.free = Math.max(W("v14", "slobodan") - 0.1, c.tapS + 0.3);
    c.tapZ = Math.max(W("v14", "zakaže") - 0.08, c.tapS + 0.8);
    c.done = c.tapZ + 0.18;
    /* ---- PAYOFF (EPIC again, bars glide in, the bed huge): 17:00, Mirza in the chair, the phone silent ---- */
    c.w15 = Math.max(L.s("v15") - 0.42, c.done + 0.85);
    c.payHit = c.w15 + 0.2;
    c.lt15 = W("v15", "Kenan.") - 0.05;
    c.smile = W("v15", "miru") - 0.05;
    /* ---- END: the glass CTA over the still-playing epic scene (lib/cta.js quick + glass) ---- */
    c.card = L.e("v15") + 0.3;
    c.cta = c.card;
    c.ctaType = c.cta + 0.08;
    c.ctaAll = c.cta + 0.3;
    c.filmEnd = L.e("v15") + 3.0;
    /* ---- the beds: which plays when ---- */
    c.epicSegs = [0, c.x1, c.r1, c.x2, c.r2, c.x3, c.r3, c.x4, c.w15, c.filmEnd + 1];
    c.grooveSegs = [c.x1 + 0.12, c.r1, c.x2 + 0.12, c.r2, c.x3 + 0.12, c.r3, c.x4 + 0.12, c.w15];
    c.realA = [c.x1 + 0.1, c.x2 + 0.1, c.x3 + 0.1, c.x4 + 0.1];  // shop sound comes up in the REAL stretches
    return c;
  },

  /* SOUND: [cue, file in assets/sfx, offset, volume, peak (s into the file), maxDur?]. One sound per beat. */
  sfx: [
    ["x1", "ring.wav", 0, 0.62, 0.02],
    ["split1", "whoosh-short.mp3", 0.05, 0.42, 0.162],
    ["r1", "whoosh-short.mp3", 0.1, 0.22, 0.162],
    ["x2", "notification.mp3", 0, 0.6, 0.05],
    ["r2", "whoosh-short.mp3", 0.1, 0.22, 0.162],
    ["x3", "door-bell.mp3", 0, 0.55, 0.05],
    ["r3", "whoosh-short.mp3", 0.1, 0.2, 0.162],
    ["x4", "pop.mp3", 0, 0.5, 0.12],
    ["whip14", "whoosh-short.mp3", 0.1, 0.45, 0.162],
    ["tapB", "click-soft.mp3", 0, 0.45, 0.073],
    ["tapS", "click-soft.mp3", 0, 0.45, 0.073],
    ["tapZ", "click-soft.mp3", 0, 0.5, 0.073],
    ["done", "sparkle.mp3", 0, 0.45, 0.1],
    ["w15", "whoosh-short.mp3", 0.1, 0.4, 0.162],
    ["card", "assets/sfx/ref/end-tone.wav", 0, 0.7, 0.25],
  ],
  // [file, from cue, to cue, volume]: the shop + the clipper buzz under every REAL stretch
  ambience: [
    ["shop-ambience.mp3", "x1", "r1", 0.16], ["clipper.mp3", "x1", "r1", 0.07],
    ["shop-ambience.mp3", "x2", "r2", 0.16], ["clipper.mp3", "x2", "r2", 0.07],
    ["shop-ambience.mp3", "x3", "r3", 0.16], ["clipper.mp3", "x3", "r3", 0.07],
    ["shop-ambience.mp3", "x4", "w15", 0.13],
  ],
  sfxLists: [],

  bar: { icons: [], states: [] }, // no feature bar in this film (the epic layer owns the frame edges)

  /* THE CAST: [id, look, world x, z, visible at frame 0]. Kenan (preko-puta v7 place: clear of the chair, in front of it)
     cuts c1 (teal, own cape) all day; Senad comes to the door; Mirza at home on his sofa (indoor room), later in the chair. */
  cast: [
    ["kenan", "kenan", 780, 19, true], ["c1", "c1", 977, 16, true],
    ["senad", "senad", 1253, 10, false],
    ["mirzaH", "mirza", -890, 11, true], ["mirzaC", "mirza", 977, 16, false],
  ],
  capes: ["cape1", "capeM"],
  room: true, // Mirza's sofa stands in an indoor room (recepcija lib/world.js room())
  looks: {},

  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3", brand: "#7CE3A4" },
  sign: "BRKO BARBER",
  prices: { title: "CIJENE", rows: [["Fade", "15 KM"], ["Klasično", "12 KM"], ["Fade + brada", "20 KM"]] },
  // the epic lower third + the messenger bubbles (generic, no brand look)
  doc: { name: "KENAN", sub: "Brko Barber · Sarajevo" },
  dm: { who: "Adnan", text: "Koliko je fade?", time: "16:41" },
  vm: { who: "Edin", len: "4:12" },
  app: { shop: "Brko Barber", hi: "Ćao Mirza", day: "Danas · petak", time: "17:00", line: "Kenan · fade · 15 KM", dur: "17:00 – 17:30 · 30 min",
    left: [40], status: ["16:44"], lockDate: "Petak, 23. oktobar" },
  push: { title: "Zakazano", body: "", app: "Chairo", when: "sada" },
  cta: { mode: "comment", quick: true, glass: true, glassDark: 0.5, glassBlur: 14, ask: false, kicker: false, lines: { l1: "Napiši", l2: "u komentar" },
    url: "chairo.app", zIndex: 75, chip: "i dobij aplikaciju besplatno" },
  card: { name: "Chairo", url: "chairo.app", l1: "Napiši", word: "FRIZER", l2: "u komentar", chip: "besplatno za tvoj salon" },
  // Mirza's booking (the real client flow, lib/screens.js): Kenan → Fade → danas 17:00 → Zakaži · 15 KM → Zakazano
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "16:44",
    barbers: [{ name: "Kenan", sub: "Fade, brada", next: "Danas u 17:00", look: "kenan" }],
    services: [
      { name: "Klasično", sub: "30 min", price: "12 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Fade + brada", sub: "45 min", price: "20 KM" },
    ],
    serviceStart: 0, servicePick: 1,
    barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 3 }, { label: "Brada" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "23. oktobar", long: "Petak, 23. oktobar", phrase: ["", "danas"] },
      { label: "Sutra", sub: "24. oktobar", long: "Subota, 24. oktobar", phrase: ["", "sutra"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["17:00", "17:30", "18:00", "18:30", "19:00"],
    timesPick: ["17:00", "17:30", "18:00", "18:30", "19:00"],
    timePick: 0,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Kenan", " mi radi", "fade", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Petak, 23. oktobar"], ["Vrijeme", "17:00 – 17:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Brko Barber", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
