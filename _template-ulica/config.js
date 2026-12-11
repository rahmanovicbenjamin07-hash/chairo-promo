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
  voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+15%" },
  // voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", oneLevel: true },

  /* THE SCRIPT. One short line per beat, at the voice's natural speed: never a per-line rate/tempo to cram a line
     (owner: "less words instead of making it weirdly fast"). Captions are built from `say`, one word at a time; the last
     word (Chairo) is green. gap 0.05 = the next line starts 0.05 s after this one's trimmed tail (no waiting, ever). */
  vo: [
    { id: "v01", gap: 0.04, say: "Otvorio si frizerski salon." },
    { id: "v02", gap: 0.05, say: "Prvi klijent je došao, sjeo, ošišao se, otišao." },
    { id: "v03", gap: 0.05, say: "Kad se termin približi, stigne: Termin uskoro." },
    { id: "v04", gap: 0.05, say: "Čestitam, upravo si napravio Chairo." },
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

  /* MUSIC: OPEN QUESTION (STYLE.md). The reference has no bed; napravio-si-chairo shipped this light 112 BPM synth groove
     at 0.32 and the owner never commented on it. Keep it until he decides; `music: null` turns it off. */
  music: { synth: true, bpm: 112, volume: 0.32 },

  /* CUES: every picture/sound moment, from the voice. L.s(id) start · L.e(id) end · L.w(id, "word") that word's first letter.
     Never type seconds into lib/film.js; add a cue here. */
  cues: (L) => {
    const c = {};
    /* ---- 1. THE OPENING (measured from the reference, frame by frame at 30 fps; DON'T CHANGE) ----
       facade grows f0 · camera slow zoom f5–f25 · cornice drops f6 · sign mid-air f11 · lamps unroll f11 · props pop f14–f19 ·
       bar f16 · first icon lights f21 · barber drops f20 · push-in f31–f45. The curves themselves are in lib/kit.js opening(). */
    const F = (n) => Math.max(0, c.build + (n - 0.02) / 30);
    c.build = 0;
    c.bFacade = F(0);
    c.zoomB = F(5);
    c.bCornice = F(6);
    c.bSign = F(11);
    c.bLamps = F(11);
    c.bProps = F(14);
    c.bKenan = F(20);
    c.signIn = F(14);
    c.barIn = F(16);
    c.iconShop = F(21);
    c.push1 = F(31);
    c.chase = 0.16; // the sign's marquee bulbs: one chase step (s), the whole film

    /* ---- 2+. THE STORY (example: 4 lines; replace with yours) ---- */
    // v02: one client walks in, sits tall, the cape drops, the cut, he leaves (every beat ON its word)
    c.c1walk = L.s("v02") - 0.1;
    c.c1sit = L.w("v02", "sjeo");
    c.c1cut = L.w("v02", "ošišao");
    c.c1leave = L.w("v02", "otišao");
    // v03: whip home; the bar goes up and the phone rises with his booking; he locks it; the push lands; he gets up and walks
    c.whip3 = L.s("v03") - 0.16;            // whips are cued 0.16 s before the line so they land on its first word
    c.phoneUp = L.s("v03") + 0.05;
    c.barUp = c.phoneUp - 0.45;             // the bar is at the top before the phone rises into its path
    c.iconPhone = c.phoneUp + 0.35;
    c.stripe3 = L.w("v03", "termin");
    c.lock = Math.max(L.w("v03", "približi") - 0.1, L.w("v03", "stigne") - 0.5); // the lock screen settles just before the push
    c.ban = L.w("v03", "stigne") - 0.05;
    c.bell = c.ban + 0.1;                   // the push lands: haptic + the phone buzzes
    c.go = Math.max(L.w("v03", "uskoro") - 0.12, c.ban + 1.05); // the push stays up ≥ 1.0 s before the phone drops
    c.barDown = c.go + 0.2;
    // v04: he reaches the chair and sits; the pull back to the street; the sign turns into Chairo on "Chairo"
    c.sign = L.w("v04", "Chairo") - 0.05;
    c.arrive = Math.min(c.go + 1.4, c.sign - 1.0);
    c.out = c.arrive + 0.35;                // the pull starts right after he sits and runs until the sign turns
    c.barOut = L.s("v04") + 0.1;
    // countdown steps on the phone between its rise and the lock screen (only if the app is up long enough: ≥ 0.4 s free)
    const span = c.lock - 0.1 - (c.phoneUp + 0.4);
    c.ticks = span >= 0.4 ? [1, 2, 3].map((i) => c.phoneUp + 0.4 + (span * i) / 3) : [];

    /* ---- END (keep): the glass CTA (lib/cta.js quick + glass) 0.3 s after the last word, over the still-playing last scene;
       no logo / "Chairo" on top (owner 2026-12-11: "too big and isnt needed at all"). The old white end card (K.endCard) is retired. */
    c.card = L.e("v04") + 0.3;
    c.cta = c.card;
    c.ctaAll = c.cta + 0.3;
    c.filmEnd = c.card + 2.7;
    return c;
  },

  /* SOUND: [cue, file in assets/sfx, offset, volume, peak (s into the file), maxDur?]. One sound per beat, never stacked. */
  sfx: [
    ["signIn", "pop.mp3", 0, 0.42, 0.12],
    ["iconShop", "click-soft.mp3", 0, 0.55, 0.073],
    ["push1", "whoosh-short.mp3", 0.12, 0.42, 0.162],
    ["c1walk", "door-bell.mp3", 0.25, 0.22, 0.05],
    ["c1sit", "flap-light.wav", 0, 0.35, 0.05, 0.6],
    ["c1cut", "clipper.mp3", 0, 0.22, 0.0, 0.9],
    ["whip3", "whoosh-short.mp3", 0.1, 0.5, 0.162],
    ["iconPhone", "sparkle.mp3", 0, 0.3, 0.1],
    ["ban", "notification.mp3", 0, 0.5, 0.05],
    ["bell", "haptic.wav", 0, 0.5, 0],
    ["go", "whoosh-short.mp3", 0.35, 0.4, 0.162],
    ["arrive", "flap-light.wav", 0, 0.35, 0.05, 0.6],
    ["out", "whoosh-short.mp3", 0.1, 0.35, 0.162],
    ["sign", "sparkle.mp3", 0, 0.4, 0.1],
    // the reference's own end-card tone (cut raw from its silent tail): every ulica film ends on it
    ["card", "assets/sfx/ref/end-tone.wav", 0, 0.75, 0.25],
  ],
  ambience: [],
  // one sound repeated at a list of cue times: [cue array name, file, volume, peak]
  sfxLists: [["ticks", "tick.wav", 0.5, 0]],

  /* THE FEATURE BAR: one icon per idea, in story order (the first sits on the right). Icons: shop couch book phone time
     timer bell chat money repeat scissors star (lib/kit.js IC; add your own in bar.extraIcons). States: [icon, gold|red|grn, cue].
     gold = the barber tried it, red = it failed, grn = Chairo did it (✓). */
  bar: {
    icons: ["shop", "phone", "bell"],
    states: [["shop", "gold", "iconShop"], ["phone", "grn", "iconPhone"], ["bell", "grn", "bell"]],
  },

  /* THE CAST: [id, look, world x, z, visible at frame 0]. Looks: kenan c1 sage mirza senad adnan edin red (lib/kit.js LOOK;
     add more in `looks`). Kenan is always the barber at x 862. mirzaH = Mirza at home on the sofa (x −890). */
  cast: [["kenan", "kenan", 862, 13, true], ["c1", "c1", -260, 22, false], ["mirzaH", "mirza", -890, 11, true]],
  capes: ["cape1", "capeM"], // one cape per client who sits in the chair (the v5 cape: off-white, no outlines)
  looks: {},

  /* LOOK + COPY (app truth: STYLE.md) */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3", brand: "#7CE3A4" },
  sign: "BRKO BARBER",
  prices: { title: "CIJENE", rows: [["Fade", "15 KM"], ["Klasično", "12 KM"], ["Fade + brada", "20 KM"]] },
  // notebook: null,   // set rows like [["Mirza", "17:00"], …] (+ booked: [...]) to build the handwritten notebook in the shop
  app: { shop: "Brko Barber", hi: "Ćao Mirza", day: "Danas · petak", time: "17:00", line: "Kenan · fade · 15 KM", dur: "17:00 – 17:30 · 30 min",
    left: [40, 30, 20, 15], status: ["16:20", "16:30", "16:40", "16:45"], lockDate: "Petak, 9. oktobar" },
  push: { title: "Termin uskoro", body: "Fade · Kenan, danas u 17:00", app: "Chairo", when: "sada" },
  // the end: the glass quick CTA (lib/cta.js), the same in every film: Napiši / FRIZER / u komentar + chip + chairo.app, no logo
  cta: { mode: "comment", quick: true, glass: true, glassDark: 0.5, glassBlur: 14, ask: false, kicker: false, lines: { l1: "Napiši", l2: "u komentar" },
    url: "chairo.app", zIndex: 75, chip: "i dobij aplikaciju besplatno" },
  booking: { appFont: "Plus Jakarta Sans", statusTime: "16:20", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
