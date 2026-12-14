/* config.js — THE source of truth for this film ("ulica" style: the flat street world, "…upravo si napravio Chairo").
   Read STYLE.md first. The browser loads this with <script src="config.js">; tools/build.mjs loads it with vm (plain JS).

     npm run build   → speaks / cuts the voice, writes timing.js, mixes assets/audio/mix.wav

   What a new story changes here: vo[] (the script), the STORY cues (block 2+), sfx, bar (icons + states), cast/capes, copy.
   What it does NOT change: block 1 of the cues (the measured opening), squeeze, the look tokens. */
window.Z = {
  /* VOICE. Start with the edge-tts stand-in (free, instant). When the owner sends the ElevenLabs v3 one-take
     (snimak/tts/full.mp3 + full.json, see snimak/tts/PROMPTS.md), cut it into lines with
       node tools/split-take.mjs snimak/tts/full.mp3
     and swap to the recording line below. oneLevel: one gain for the whole take (keeps its dynamics). */
  // Round 5 (owner): ElevenLabs Eleven v4, "Ivan - Clear Croatian Narrator", per line (/with-timestamps), Bosnian.
  // voice: { provider: "elevenlabs", id: "jJ1MUnCKtrOI23TlUUHc", model: "eleven_v4", language: "bs" }, // Round 5 (v7), per line, default settings
  /* Round 6 (owner on v7: "talking like someone died … where are the emotions"): the same voice + model, but ONE take of the
     whole script with audio tags (each line's `speak` below, joined; stability 0.3, similarity 0.75, style 0.5), split with
     tools/split-take.mjs (snimak/tts/candidates/onetake-stab03-t2) — except v06, a per-line take with a real [laughs]
     (candidates/lines-stab03/v06-t2, +1.8 dB to match the take). The other takes to audition: snimak/tts/candidates/.
     `speak` is the TTS prompt only (tags would break the caption letter map in the elevenlabs mode: keep recording mode). */
  voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", oneLevel: true },
  // voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+15%" }, // the stand-in (Rounds 1–4)

  /* THE SCRIPT. One short line per beat, at the voice's natural speed: never a per-line rate/tempo to cram a line
     (owner: "less words instead of making it weirdly fast"). Captions are built from `say`, one word at a time; the last
     word (Chairo) is green. gap 0.05 = the next line starts 0.05 s after this one's trimmed tail (no waiting, ever). */
  vo: [
    { id: "v01", gap: 0.05, say: "Zamisli da si frizer. Trideset prvi decembar. Cijeli grad hoće fade do šest.", speak: "[excited] Zamisli da si frizer! Trideset prvi decembar. Cijeli grad hoće fade do šest!" },
    { id: "v02", gap: 0.05, say: "Pa si rekao: dođi rano.", speak: "[sarcastic] Pa si rekao: dođi rano." },
    { id: "v03", gap: 0.05, say: "I svi su došli u osam. Pa si tad i otvorio.", speak: "[frustrated] I svi su došli u osam! Pa si tad i otvorio." },
    // Round 4: the 06:00 beat (v04) is gone (owner: "not with the flow"); v03's CCTV leaves straight into v05's night shop.
    // v05 gap 0.2 = the burst's room after "otvorio" before the glitch (v04 had 0.3). The ids keep their numbers (no v04).
    { id: "v05", gap: 0.2, say: "I šišao si do ponoći.", speak: "[exasperated] I šišao si do ponoći." },
    { id: "v06", gap: 0.05, say: "I Novu godinu dočekao s mašinicom u ruci.", speak: "[laughs] I Novu godinu dočekao s mašinicom u ruci!" },
    { id: "v07", gap: 0.05, say: "Ove godine, sedmicu ranije, raja vidi kad si slobodan.", speak: "[excited] Ove godine, sedmicu ranije, raja vidi kad si slobodan!" },
    { id: "v08", gap: 0.05, say: "Mirza uzme zadnji termin. Pola šest.", speak: "[confident] Mirza uzme zadnji termin. Pola šest." },
    { id: "v09", gap: 0.05, say: "Kad se popuni, popunjeno je.", speak: "Kad se popuni, popunjeno je!" },
    { id: "v10", gap: 0.05, say: "Trideset prvi: Mirza sjedne u pola šest. U šest zaključavaš.", speak: "[relieved] Trideset prvi: Mirza sjedne u pola šest. U šest zaključavaš!" },
    { id: "v11", gap: 0.05, say: "A Novu godinu dočekaš sa svojima.", speak: "[warmly] A Novu godinu dočekaš sa svojima." },
    { id: "v12", gap: 0.05, say: "Čestitam, upravo si napravio Chairo.", speak: "[proud] Čestitam! Upravo si napravio Čero!" },
  ],
  /* no gaps (owner v5: "fully dynamic, no stopping"): each line trimmed to its real signal (−40 dBFS, 0.02 s head, 0.05 s
     tail); any pause inside a line over 0.15 s is cut down to 0.13 s, in the silence only. Applies to TTS AND recordings. */
  /* SPEED: the whole film (voice, picture, music, sfx) runs this much faster, as one setting (STYLE.md §SPEED). The voice
     is laid out at its natural speed (the story clock); tools/build.mjs time-stretches the finished mix (atempo, pitch kept)
     and lib/kit.js K.publish() plays the timeline at this timeScale. Cues stay on the story clock. 1 = off.
     telefon-zvoni r2 ran at 1.05 (owner: "a bit faster"); the house default is 1.025 (ne-dodje r4). */
  speed: 1.025,
  squeeze: { thr: -40, maxPause: 0.15, keep: 0.13, head: 0.02, tail: 0.05 },
  maxLength: 45,
  endHold: 0,
  endSeconds: 0,

  /* MUSIC: the story-shaped synth bed (tools/build.mjs `arc`, after recepcija): a driving, stressed minor groove through the
     tries (busier with each: whip2 · cctvIn · storm · whip5), muffled (low-passed) under the CCTV, a hit on 00:00 (the
     fireworks), a held chord to the turn, then a bright festive major groove with sleigh bells from whip7, biggest from the
     payoff (whip10) under the CTA, a closing hit (musicFin). Never silent. */
  music: { synth: true, arc: true, bpm: 124, volume: 0.32 },

  /* CUES: every picture/sound moment, from the voice. L.s(id) start · L.e(id) end · L.w(id, "word") that word's first letter.
     Never type seconds into lib/film.js; add a cue here. No measured opening: frame 0 is the shop on 31.12, already busy. */
  cues: (L) => {
    const c = {};
    const W = (id, w) => L.w(id, w);
    c.chase = 0.16; // the sign's marquee bulbs
    // v01 "Zamisli da si frizer. Trideset prvi decembar. Cijeli grad hoće fade do šest." (Round 6: was "Frizeru, …") — frame 0: the shop dressed for 31.12, Kenan
    // mid-cut, the couch full, faces pressed on the window + the door glass; one slow push; on "fade do šest" the punch to
    // the clock (16:00) and every head turns to it
    c.barIn = 0.02;
    c.iconClock = 0.1;
    c.grad1 = W("v01", "Cijeli") - 0.05;
    c.clock1 = W("v01", "fade") - 0.12;
    // v02 "Pa si rekao: dođi rano." — whip to the door: Kenan leans out to Mirza (front of the crowd); bubble on "dođi rano";
    // Mirza's thumbs up
    c.whip2 = L.s("v02") - 0.16;
    c.bub2 = W("v02", "dođi") - 0.05;
    c.thumb2 = W("v02", "rano") + 0.05;
    // v03 "I svi su došli u osam. Pa si tad i otvorio." — THE STYLE BREAK: the CCTV feed (CAM 02 · ULAZ), 07:59:59 → 08:00:00 on
    // "osam": the storm; the whole line plays inside the one CCTV shot, the door bursts open on "otvorio"
    c.cctvIn = L.s("v03") - 0.16;
    c.cctvOn = c.cctvIn + 0.17;          // the feed has landed (the timestamp reads 07:59:59)
    c.storm = W("v03", "osam") - 0.06;   // 08:00:00: the beep, the crowd sprints in from both edges
    c.bang = Math.max(c.storm + 0.6, W("v03", "otvorio") - 0.04); // the jam bursts the door open (bang, the camera shakes)
    c.slip = c.storm + 0.3;               // one slips on the snow
    c.beanie = c.storm + 0.54;            // a beanie flies (as in v4: the first wave hits the pile; lands before the glitch)
    c.tick1 = c.storm + 1.0;              // 08:00:01
    c.iconClockR = c.storm + 0.1;
    // v05 "I šišao si do ponoći." — the CCTV glitches out and whips back to colour straight into the night shop (landing on
    // "I"): the wall clock 23:55, Kenan cutting fast and tired, the couch still full. The shop is set to night under the feed.
    c.whip5 = L.s("v05") - 0.16;          // the whip back to colour (the feed slides out, the night shop slides in)
    c.cctvOut = c.whip5 - 0.2;            // the glitch before it
    c.ccSet = c.cctvIn + 0.6;             // the night shop is dressed while the feed fully covers the world
    c.barOffCC = c.cctvIn - 0.08; // the bar drops off-frame before the CCTV feed lands (Round 1b)
    c.barBackCC = c.whip5 + 0.18; // and rises back as the colour returns
    c.iconScis = L.s("v05") + 0.1;
    c.tick5 = W("v05", "ponoći") - 0.05;
    // v06 "I Novu godinu dočekao s mašinicom u ruci." — RE-HOOK: 00:00, fireworks, everyone cheers and hugs; Kenan keeps
    // clipping, deadpan; the punch in on his face on "mašinicom"
    c.midnight = W("v06", "Novu") - 0.08;
    c.iconScisR = c.midnight + 0.1;
    c.punch6 = W("v06", "mašinicom") - 0.1;
    // v07 "Ove godine, sedmicu ranije, raja vidi kad si slobodan." — THE TURN: whip to Thursday 24.12, Mirza on his sofa at
    // home, the wall calendar on 24; he lifts his phone; on "raja" the dissolve into his hand: the real booking flow
    c.whip7 = L.s("v07") - 0.16;
    c.cal7 = W("v07", "sedmicu") - 0.05;
    c.lift7 = Math.max(c.whip7 + 0.8, W("v07", "raja") - 0.5);
    c.barUp = c.lift7 - 0.05;
    c.ots7 = c.lift7 + 0.35;
    c.iconPhone = c.ots7 + 0.4;
    c.tapB = c.ots7 + 0.55;
    c.svc = c.tapB + 0.26;
    c.tapS = c.tapB + 0.62;
    c.day7 = c.tapS + 0.3;                 // the day drum rolls 24. → 31. decembar
    // v08 "Mirza uzme zadnji termin. Pola šest." — only the free times: 17:00, 17:30; he takes 17:30 → Zakaži → Zakazano
    c.free8 = Math.max(c.day7 + 0.75, W("v08", "zadnji") - 0.1);
    c.pick8 = Math.max(c.free8 + 0.55, W("v08", "Pola") - 0.2);
    c.tapZ = c.pick8 + 0.5;
    c.done8 = c.tapZ + 0.04;
    // v09 "Kad se popuni, popunjeno je." — the phone drops, the dissolve back to Mirza leaning back on his sofa
    c.drop9 = Math.max(c.done8 + 1.05, W("v09", "popuni") - 0.15); // Round 6: 1.05 story s = Zakazano ≥ 1.0 s real at speed 1.025
    c.iconCal = c.drop9 + 0.35;
    c.barDown = c.drop9 + 0.1;
    // v10 "Trideset prvi: Mirza sjedne u pola šest. U šest zaključavaš." — whip to the shop on 31.12 at 17:30, nobody
    // waiting; the door opens, Mirza walks in and sits tall on "sjedne"; at "U šest" the clock spins to 18:00, the cape
    // comes off, he leaves; Kenan flips the sign and locks the door
    c.whip10 = L.s("v10") - 0.16;
    c.iconClockG = L.s("v10") + 0.15;
    // Round 6: the faster read reaches "sjedne" sooner; the door opens up to ~1 s before it (never before the whip lands) so
    // Mirza sits on "sjedne" and keeps ~1.1 s in the chair
    c.door10 = Math.max(c.whip10 + 0.4, Math.min(W("v10", "prvi") + 0.05, W("v10", "sjedne") - 0.99));
    c.in10 = c.door10 + 0.2;
    c.walk10 = c.in10 + 0.22;
    c.sit10 = Math.max(c.walk10 + 0.55, W("v10", "sjedne") - 0.02);
    c.cape10 = c.sit10 + 0.3;
    c.six10 = W("v10", "U šest") - 0.1;
    c.up10 = c.six10 + 0.06;              // the cape off, he gets up and walks out (one shot: clock, chair and door in frame)
    c.out10 = c.up10 + 0.5;               // he steps out through the door
    c.shut10 = c.out10 + 0.14;
    c.flip10 = c.shut10 + 0.08;           // Kenan turns the sign to ZATVORENO
    c.lock10 = c.flip10 + 0.18;           // and turns the key
    // v11 "A Novu godinu dočekaš sa svojima." — whip to the house at midnight: Kenan on the sofa with his family, tea + baklava,
    // fireworks over the roof, he laughs
    c.whip11 = L.s("v11") - 0.16;
    c.iconHome = L.s("v11") + 0.15;
    c.fw11 = W("v11", "godinu") - 0.05;
    // v12 "Čestitam, upravo si napravio Chairo." — the pull back to the whole street at night, fireworks; the sign flips on "Chairo"
    c.wide12 = L.s("v12") - 0.1;
    c.sign = W("v12", "Chairo") - 0.05;
    c.barOut = c.sign - 0.2;
    /* END: the glass quick CTA (recepcija / preko-puta lib/cta.js quick + glass, no wordmark) over the still-playing wide */
    c.card = L.e("v12") + 0.45;
    c.cta = c.card;
    c.ctaType = c.cta + 0.08;
    c.ctaAll = c.cta + 0.22;
    c.filmEnd = c.card + 2.85;
    c.musicFin = c.filmEnd - 1.3;
    return c;
  },

  /* SOUND: [cue, file in assets/sfx, offset, volume, peak (s into the file), maxDur?]. One sound per beat, never stacked.
     dl/*.wav = sound effects from dijaspora/assets/sfx/es (fireworks, crowd, lock), cut raw. The CCTV's own sound (hum, hiss,
     the band-passed crowd roar, the 08:00:00 beep) is made in tools/build.mjs (`cctv`), from these cues. */
  sfx: [
    ["clock1", "whoosh-short.mp3", 0.12, 0.38, 0.162],
    ["whip2", "whoosh-short.mp3", 0.1, 0.45, 0.162],
    ["bub2", "pop.mp3", 0, 0.4, 0.12],
    ["cctvIn", "whoosh-short.mp3", 0.1, 0.45, 0.162],
    ["bang", "thud.wav", 0, 0.55, 0.02],
    ["beanie", "flap-short.wav", 0, 0.3, 0.0],
    ["whip5", "whoosh-short.mp3", 0.1, 0.45, 0.162],
    ["iconScis", "clipper.mp3", 0, 0.24, 0.0, 0.9],
    ["tick5", "tick.wav", 0, 0.45, 0],
    ["midnight", "impact-bass-1.mp3", 0, 0.3, 0.02],
    ["punch6", "clipper.mp3", 0, 0.26, 0.0, 0.9],
    ["whip7", "whoosh-short.mp3", 0.1, 0.45, 0.162],
    ["cal7", "flip-b.mp3", 0, 0.35, 0.0],
    ["lift7", "click-soft.mp3", 0, 0.4, 0.073],
    ["iconPhone", "sparkle.mp3", 0, 0.28, 0.1],
    ["tapB", "click-soft.mp3", 0, 0.45, 0.073],
    ["tapS", "click-soft.mp3", 0, 0.45, 0.073],
    ["free8", "tick.wav", 0, 0.35, 0],
    ["tapZ", "click-soft.mp3", 0, 0.5, 0.073],
    ["done8", "sparkle.mp3", 0, 0.4, 0.1],
    ["drop9", "whoosh-short.mp3", 0.1, 0.3, 0.162],
    ["iconCal", "sparkle.mp3", 0, 0.28, 0.1],
    ["whip10", "whoosh-short.mp3", 0.1, 0.45, 0.162],
    ["door10", "door-bell.mp3", 0, 0.3, 0.0, 0.8],
    ["sit10", "flap-light.wav", 0, 0.35, 0.05, 0.6],
    ["cape10", "flap-short.wav", 0, 0.35, 0.0],
    ["six10", "tick.wav", 0, 0.45, 0],
    ["shut10", "thud.wav", 0, 0.3, 0.02],
    ["flip10", "flip-a.mp3", 0, 0.4, 0.0],
    ["lock10", "assets/sfx/dl/lock-cut.wav", 0, 0.5, 0.05, 0.7],
    ["whip11", "whoosh-short.mp3", 0.1, 0.45, 0.162],
    ["iconHome", "sparkle.mp3", 0, 0.3, 0.1],
    ["wide12", "whoosh-short.mp3", 0.1, 0.32, 0.162],
    ["sign", "sparkle.mp3", 0, 0.4, 0.1],
    // the reference's own end tone, on the glass (every ulica film ends on it)
    ["card", "assets/sfx/ref/end-tone.wav", 0, 0.7, 0.25],
  ],
  // [file, from cue, to cue, volume] looped beds: the fireworks at midnight (shop) and over the house + the end wide
  ambience: [["assets/sfx/dl/fireworks-in.wav", "midnight", "whip7", 0.5], ["assets/sfx/dl/fireworks-in.wav", "whip11", "filmEnd", 0.42], ["assets/sfx/dl/queue-amb.wav", "midnight", "whip7", 0.3]],
  sfxLists: [],

  /* THE FEATURE BAR (story order, the first on the right): clock = "dođi rano" (gold → red at 08:00), scissors = until midnight (gold → red at 00:00); phone ✓ (they book), calendar ✓
     (full is full), home ✓ (New Year at home). */
  bar: {
    icons: ["clock", "scissors", "phone", "time", "home"],
    states: [["clock", "gold", "iconClock"], ["clock", "red", "iconClockR"],
      ["scissors", "gold", "iconScis"], ["scissors", "red", "iconScisR"], ["phone", "grn", "iconPhone"], ["time", "grn", "iconCal"], ["home", "grn", "iconHome"]],
    extraIcons: {
      clock: '<circle cx="20" cy="20" r="13"/><path d="M20 12 V20 L26 24"/>',
      home: '<path d="M7 19 L20 8 L33 19"/><path d="M11 16 V33 H29 V16"/><path d="M17 33 V25 H23 V33"/>',
    },
  },

  /* THE CAST: [id, look, world x, z, visible at frame 0]. Kenan (barber) never behind the chair (x 780, z 19). Senad in the
     chair at frame 0 (hook); Mirza (orange, curly) is the client we follow. The rest are the crowd. */
  cast: [["kenan", "kenan", 780, 19, true], ["senad", "senad", 977, 16, true], ["mirza", "mirza", 1253, 10, false]],
  capes: ["capeS", "capeM"],
  looks: {},

  /* LOOK + COPY (app truth: STYLE.md) */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3", brand: "#7CE3A4" },
  sign: "BRKO BARBER",
  prices: { title: "CIJENE", rows: [["Fade", "15 KM"], ["Klasično", "12 KM"], ["Fade + brada", "20 KM"]] },
  // notebook: null,   // set rows like [["Mirza", "17:00"], …] (+ booked: [...]) to build the handwritten notebook in the shop
  /* END CTA: lib/cta.js quick + glass (preko-puta / recepcija), no wordmark (noBrand) */
  cta: { mode: "comment", quick: true, glass: true, glassDark: 0.5, glassBlur: 14, ask: false, kicker: false, lines: { l1: "Napiši", l2: "u komentar" },
    url: "chairo.app", urlSize: 36, zIndex: 75, noBrand: true, bigSize: 200, chip: "i dobij aplikaciju besplatno",
    quickTop: { l1: 560, big: 668, l2: 900, chip: 1040, url: 1180 } },
  card: { name: "Chairo", url: "chairo.app", l1: "Napiši", word: "FRIZER", l2: "u komentar", chip: "besplatno za tvoj salon" },
  cctv: { cam: "CAM 02 · ULAZ", date: "31.12.2026", times: ["07:59:59", "08:00:00", "08:00:01", "08:00:02"] },
  bubble2: "Dođi rano!",
  // v07–v08: the real client booking flow (bsaas-app booking-flow-modal), Mirza on Thursday 24.12, for Thursday 31.12 17:30
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "18:40",
    barbers: [{ name: "Kenan", sub: "Fade, brada", next: "Danas u 19:30", look: "kenan" }],
    services: [
      { name: "Klasično", sub: "30 min", price: "12 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Fade + brada", sub: "45 min", price: "20 KM" },
    ],
    serviceStart: 0, servicePick: 1,
    barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 3 }, { label: "Brada" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Četvrtak", sub: "24. decembar", long: "Četvrtak, 24. decembar", phrase: ["u ", "četvrtak"] },
      { label: "Petak", sub: "25. decembar", long: "Petak, 25. decembar", phrase: ["u ", "petak"] },
      { label: "Subota", sub: "26. decembar", long: "Subota, 26. decembar", phrase: ["u ", "subotu"] },
      { label: "Ponedjeljak", sub: "28. decembar", long: "Ponedjeljak, 28. decembar", phrase: ["u ", "ponedjeljak"] },
      { label: "Utorak", sub: "29. decembar", long: "Utorak, 29. decembar", phrase: ["u ", "utorak"] },
      { label: "Srijeda", sub: "30. decembar", long: "Srijeda, 30. decembar", phrase: ["u ", "srijedu"] },
      { label: "Četvrtak", sub: "31. decembar", long: "Četvrtak, 31. decembar", phrase: ["u ", "četvrtak"] },
    ],
    dayStart: 0, dayPick: 6, durationMin: 30,
    // 24.12 still has a few free times; on 31.12 only the last two are free
    timesStart: ["19:30", "20:00"],
    timesPick: ["17:00", "17:30"],
    timePick: 1,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Kenan", " mi radi", "fade", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Četvrtak, 31. decembar"], ["Vrijeme", "17:30 – 18:00"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Brko Barber", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
