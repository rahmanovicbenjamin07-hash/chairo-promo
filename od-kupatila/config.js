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
  // voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+15%" },   // the stand-in (v1–v2)
  voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", oneLevel: true }, // v3: the owner's ElevenLabs v3 one-take (fifa.mp3), split

  /* THE SCRIPT. One short line per beat, at the voice's natural speed: never a per-line rate/tempo to cram a line
     (owner: "less words instead of making it weirdly fast"). Captions are built from `say`, one word at a time; the last
     word (Chairo) is green. gap 0.05 = the next line starts 0.05 s after this one's trimmed tail (no waiting, ever). */
  vo: [
    // HOOK (approved deviation from STYLE §1: the shop is NOT line 1, it builds itself on line 4)
    { id: "v01", gap: 0.04, say: "Imaš četrnaest godina i šišaš raju u kupatilu." },
    { id: "v02", gap: 0.05, say: "Pročulo se. Red ti ide do ulice." },
    { id: "v03", gap: 0.05, say: "Pa ti je došla inspekcija." },
    { id: "v04", gap: 0.05, say: "Pa si otvorio pravi salon." },
    { id: "v05", gap: 0.05, say: "Ali raji dosadno dok čeka." },
    // speak: the stand-in reads the brand as written ("Plej-stej-šn"); captions keep "PlayStation" (the owner's wording)
    { id: "v06", gap: 0.05, say: "Pa si dodao zvučnike i PlayStation." },
    { id: "v07", gap: 0.05, say: "Sad je salon pun, a niko se ne šiša." },
    { id: "v08", gap: 0.05, say: "Pitaš: „Ko je sljedeći?“" },
    { id: "v09", gap: 0.05, say: "Pa si napravio da svako sam uzme svoje vrijeme." },
    { id: "v10", gap: 0.05, say: "I sjedne tačno kad je red." },
    { id: "v11", gap: 0.05, say: "A FIFA? FIFA ostaje." },
    // v3: the owner's separate take (cestitke.mp3 → snimak/tts/v12.mp3; the one-take's line kept as v12-take.mp3). gain = matched
    // to the one-take line's speech level. Captions/sign keep "Chairo" (Scribe hears "čejro").
    { id: "v12", gap: 0.05, gain: -0.6, say: "Čestitam, upravo si napravio Chairo." },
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
  music: { synth: true, bpm: 112, volume: 0.32, lift: "spk6" }, // lift: the full groove kicks in when the speakers go up (v06)

  /* CUES: every picture/sound moment, from the voice. L.s(id) start · L.e(id) end · L.w(id, "word") that word's first letter.
     Never type seconds into lib/film.js; add a cue here. */
  cues: (L) => {
    const c = {};
    /* ---- 1. THE OPENING (measured from the reference, frame by frame at 30 fps; DON'T CHANGE) ----
       facade grows f0 · camera slow zoom f5–f25 · cornice drops f6 · sign mid-air f11 · lamps unroll f11 · props pop f14–f19 ·
       bar f16 · first icon lights f21 · barber drops f20 · push-in f31–f45. The curves themselves are in lib/kit.js opening(). */
    // od-kupatila: block 1 unchanged, but the build starts on line 4 (c.build set below): open(t) = the measured cues from t
    const open = (b) => {
      const F = (n) => Math.max(0, b + (n - 0.02) / 30);
      return { bFacade: F(0), zoomB: F(5), bCornice: F(6), bSign: F(11), bLamps: F(11), bProps: F(14), bKenan: F(20), signIn: F(14),
        iconShop: F(21), push1: F(31) };
    };
    c.chase = 0.16; // the sign's marquee bulbs: one chase step (s), the whole film

    /* ---- 2+. THE STORY: 14, cutting the gang in the bathroom → the queue to the street → inspection → the real salon
       (the measured opening, moved to line 4) → they're bored → speakers + console → nobody gets a haircut → "Ko je
       sljedeći?" every hand → each books his own time → sits on his time → FIFA stays. Every beat ON its word. ---- */
    // v01 "Imaš četrnaest godina i šišaš raju u kupatilu." HOOK: frame 0, kid Kenan already cutting his mate on the tub edge
    c.barIn = 0.05;                        // od-kupatila: the bar is up from the hook (the shop only builds on line 4)
    c.cut1 = 0;
    c.scis1 = L.w("v01", "šišaš");
    c.raju1 = L.w("v01", "raju");
    c.kup1 = L.w("v01", "kupatilu");
    // v02 "Pročulo se. Red ti ide do ulice.": pull back; the queue pops in from the bathroom door out; mom bangs on the door
    c.pull2 = L.s("v02") - 0.05;
    c.kids2 = L.w("v02", "Pročulo");
    c.knock2 = [L.w("v02", "se"), L.w("v02", "se") + 0.13, L.w("v02", "se") + 0.26];
    c.red2 = L.w("v02", "Red");
    c.ulice2 = L.w("v02", "ulice");
    // v03 "Pa ti je došla inspekcija.": the inspector walks in along the queue; the stamp; the kids scatter; scissors red
    c.cam3 = L.s("v03") - 0.05;
    c.insp3 = L.s("v03") - 0.1;
    c.dosla3 = L.w("v03", "došla");
    c.stamp3 = L.w("v03", "inspekcija") + 0.05;
    // v04 "Pa si otvorio pravi salon.": whip to the street, and the shop builds itself (block 1 runs from here)
    c.whip4 = L.s("v04") - 0.16;
    c.build = L.s("v04") + 0.02;
    Object.assign(c, open(c.build));
    // v05 "Ali raji dosadno dok čeka.": the waiting room fills (pop), everyone bored, the clock spins hours, one falls asleep
    c.cam5 = Math.max(L.s("v05") - 0.05, c.push1 + 14 / 30);
    c.pop5 = c.cam5 + 0.05;
    c.dos5 = L.w("v05", "dosadno");
    c.zzz5 = L.w("v05", "čeka");
    // v06 "Pa si dodao zvučnike i PlayStation.": speakers drop (the music lifts), the TV + console; controllers handed round
    c.cam6 = L.s("v06") - 0.05;
    c.spk6 = L.w("v06", "zvučnike");
    c.ps6 = L.w("v06", "PlayStation");
    c.pads6 = c.ps6 + 0.25;
    // v07 "Sad je salon pun, a niko se ne šiša.": the half-cut client jumps out to play, one more walks in with his own pad;
    // pull wide (full); push to Kenan alone at the empty chair
    c.cam7 = L.s("v07") - 0.05;
    c.run7 = L.w("v07", "Sad");
    c.pun7 = L.w("v07", "pun");
    c.niko7 = L.w("v07", "niko") - 0.05;
    c.sisa7 = L.w("v07", "šiša");
    // v08 "Pitaš: „Ko je sljedeći?“": Kenan asks (bubble); every hand goes up at once; console red
    c.cam8 = L.s("v08") - 0.05;
    c.say8 = L.w("v08", "Ko");
    c.hands8 = L.w("v08", "sljedeći");
    // v09 "Pa si napravio da svako sam uzme svoje vrijeme.": phones out; Kenan's phone up: three "Novi termin" stack; phone ✓
    c.cam9 = L.s("v09") - 0.05;
    c.barUp9 = L.s("v09") - 0.05;
    c.phones9 = L.s("v09") + 0.05;
    c.phone9 = L.s("v09") + 0.3;
    c.lock9 = c.phone9 + 0.12;
    // one push per word, so the stack is complete by "uzme" and stays readable ≥ 1.0 s before the phone drops on v10
    c.ban9 = [L.w("v09", "svako") - 0.05, L.w("v09", "sam") - 0.05, L.w("v09", "uzme") - 0.05];
    c.bell9 = c.ban9[0] + 0.1;
    c.grn9 = c.ban9[0] + 0.3;
    // v10 "I sjedne tačno kad je red.": phone down; the wall clock hits 17:00; Mirza puts the pad down, sits; clock ✓
    c.go10 = Math.max(L.s("v10") - 0.05, c.ban9[2] + 1.05);
    c.barDown10 = c.go10 + 0.2;
    c.cam10 = c.go10 + 0.05;
    c.clock10 = L.w("v10", "tačno");
    c.walk10 = c.clock10 + 0.05;
    c.sit10 = Math.max(L.w("v10", "red") + 0.1, c.walk10 + 0.75);
    // v11 "A FIFA? FIFA ostaje.": push to the couch, still playing; on "ostaje" a goal on the TV, pads up
    c.cam11 = Math.max(L.s("v11") - 0.05, c.sit10 + 0.2);
    c.fifa11 = L.w("v11", "FIFA");
    c.goal11 = L.w("v11", "ostaje");
    // v12: 17:30, Mirza out, Senad sits on his time (the chair never empty); one pull back; the sign turns on "Chairo"
    c.out = L.s("v12") + 0.05;
    c.leave12 = L.s("v12");
    c.walk12 = L.s("v12") + 0.12;
    c.sit12 = c.walk12 + 0.85;
    c.cut12 = c.sit12 + 0.2;
    c.sign = L.w("v12", "Chairo") - 0.05;
    c.rest12 = c.sign + 0.36;
    c.barOut = L.s("v12") + 0.1;

    /* ---- END (v2, owner: use preko-puta's updated outro): right after the last word the scene keeps playing behind the
       glass (lib/cta.js quick + glass); "Chairo" typed from ctaType, the whole CTA at ctaAll (fully on ~0.55 s after card),
       held to the end ---- */
    c.card = L.e("v12") + 0.08;
    c.cta = c.card;
    c.ctaType = c.cta + 0.08;
    c.ctaAll = c.cta + 0.3;
    c.filmEnd = L.e("v12") + 2.8;
    return c;
  },

  /* SOUND: [cue, file in assets/sfx, offset, volume, peak (s into the file), maxDur?]. One sound per beat, never stacked. */
  sfx: [
    ["cut1", "clipper.mp3", 0, 0.24, 0.0, 0.9],
    ["scis1", "click-soft.mp3", 0, 0.5, 0.073],
    ["pull2", "whoosh-short.mp3", 0.12, 0.35, 0.162],
    ["kids2", "pop.mp3", 0, 0.36, 0.12],
    ["ulice2", "pop.mp3", 0, 0.3, 0.12],
    ["stamp3", "thud.wav", 0, 0.62, 0.02],
    ["whip4", "whoosh-short.mp3", 0.1, 0.5, 0.162],
    ["signIn", "pop.mp3", 0, 0.42, 0.12],
    ["iconShop", "click-soft.mp3", 0, 0.55, 0.073],
    ["push1", "whoosh-short.mp3", 0.12, 0.42, 0.162],
    ["pop5", "pop.mp3", 0, 0.34, 0.12],
    ["spk6", "thud.wav", 0, 0.5, 0.02],
    ["ps6", "click-soft.mp3", 0, 0.55, 0.073],
    ["pads6", "key-press.mp3", 0, 0.3, 0.0],
    ["run7", "whoosh-short.mp3", 0.1, 0.3, 0.162],
    ["niko7", "clipper.mp3", 0, 0.14, 0.0, 0.35],
    ["say8", "pop.mp3", 0, 0.32, 0.12],
    ["hands8", "thud.wav", 0, 0.4, 0.02],
    ["phone9", "click-soft.mp3", 0, 0.5, 0.073],
    ["bell9", "haptic.wav", 0, 0.45, 0],
    ["go10", "whoosh-short.mp3", 0.35, 0.4, 0.162],
    ["clock10", "tick.wav", 0, 0.5, 0],
    ["sit10", "flap-light.wav", 0, 0.32, 0.05, 0.6],
    ["goal11", "pop.mp3", 0, 0.36, 0.12],
    ["out", "whoosh-short.mp3", 0.1, 0.35, 0.162],
    ["sit12", "flap-light.wav", 0, 0.3, 0.05, 0.6],
    ["cut12", "clipper.mp3", 0.1, 0.16, 0.0, 0.9],
    ["sign", "sparkle.mp3", 0, 0.4, 0.1],
    // the reference's own end-card tone (cut raw from its silent tail): every ulica film ends on it
    ["card", "assets/sfx/ref/end-tone.wav", 0, 0.75, 0.25],
  ],
  ambience: [],
  // one sound repeated at a list of cue times: [cue array name, file, volume, peak]
  sfxLists: [["knock2", "thud.wav", 0.3, 0.02], ["ban9", "notification.mp3", 0.45, 0.05]],

  /* THE FEATURE BAR: one icon per idea, in story order (the first sits on the right). Icons: shop couch book phone time
     timer bell chat money repeat scissors star (lib/kit.js IC; add your own in bar.extraIcons). States: [icon, gold|red|grn, cue].
     gold = the barber tried it, red = it failed, grn = Chairo did it (✓). */
  bar: {
    icons: ["scissors", "shop", "pad", "phone", "clock"],
    extraIcons: {
      // a generic game controller (no brand marks)
      pad: '<path d="M12 13 H28 Q35 13 36 21 L37.5 29 Q38 34 33.5 33 L28 27 H12 L6.5 33 Q2 34 2.5 29 L4 21 Q5 13 12 13Z"/><path d="M11 18 V24 M8 21 H14"/><path d="M27 19 V19.1 M31 23 V23.1"/>',
      // a wall clock at 17:00
      clock: '<circle cx="20" cy="20" r="13"/><path d="M20 12 V20 L14 24"/>',
    },
    states: [
      ["scissors", "gold", "scis1"], ["scissors", "red", "stamp3"],
      ["shop", "gold", "iconShop"],
      ["pad", "gold", "ps6"], ["pad", "red", "hands8"],
      ["phone", "grn", "grn9"],
      ["clock", "grn", "clock10"],
    ],
  },

  /* THE CAST: [id, look, world x, z, visible at frame 0]. Looks: kenan c1 sage mirza senad adnan edin red (lib/kit.js LOOK;
     add more in `looks`). Kenan is always the barber at x 862. mirzaH = Mirza at home on the sofa (x −890). */
  /* od-kupatila cast. Line 1–3 (the flat): kidK = 14-year-old Kenan (no beard, green T-shirt, clipper), mate on the tub edge,
     mom, nine schoolkids with backpacks (scale 0.78), the inspector. Line 4+ (the shop): Kenan, c1 in the chair, five on
     the couch (Mirza on the right end, nearest the chair), red walks in with his own pad. */
  cast: [
    ["kidK", "kidK", -1372, 22, true], ["mate", "mate", -1165, 20, true], ["mom", "mom", -735, 20, false],
    ...[["k1", "#E04848", "buzz", "#2E6FD0"], ["k2", "#F2C230", "side", "#E04848"], ["k3", "#8E5BD0", "curly", "#F2C230"], ["k4", "#3FB08E", "short", "#E07A9B"],
      ["k5", "#4A8BD6", "fade", "#F08A3C"], ["k6", "#F08A3C", "buzz", "#3FB08E"], ["k7", "#E07A9B", "side", "#4A8BD6"], ["k8", "#9DB384", "short", "#8E5BD0"], ["k9", "#E7845A", "curly", "#2E6FD0"]]
      .map(([id], i) => [id, id, -590 + i * 140, 22 + (i % 2), false]),
    ["insp", "insp", 980, 26, false],
    ["kenan", "kenan", 862, 13, true], ["c1", "c1", 977, 16, false],
    ["sage", "sage", 300, 13, false], ["edin", "edin", 390, 14, false], ["adnan", "adnan", 480, 13, false], ["senad", "senad", 570, 14, false], ["mirza", "mirza", 660, 15, false],
    ["red", "red", -60, 22, false],
  ],
  bathroom: true,   // the house is the family flat with the bathroom (lib/world.js bathroom())
  gameCorner: true, // the speakers + TV + console (hidden until v06)
  capes: ["capeC1", "capeM", "capeS"], // c1 (lines 5–6), Mirza (17:00), Senad (17:30)
  looks: {
    kidK: { shirt: "#1E6B47", hair: "short", hairC: "#1f1612", skin: "#E4AE84", clipper: true, browC: "#1f1612" },
    mate: { shirt: "#F2C230", hair: "curly", hairC: "#5A3A22", skin: "#F2C6A0", pants: "#2E4A7A" },
    mom: { shirt: "#E07A9B", hair: "bob", hairC: "#4A2E1E", skin: "#F2C6A0", pants: "#5A4A7A", browC: "#4A2E1E" },
    insp: { shirt: "#6B7B8C", hair: "cap", hairC: "#2B3A55", skin: "#E4AE84", tie: "#1F2B48", stache: "#3b2a1d", board: true, pants: "#3B4654" },
    ...Object.fromEntries([["k1", "#E04848", "buzz", "#2E6FD0"], ["k2", "#F2C230", "side", "#E04848"], ["k3", "#8E5BD0", "curly", "#F2C230"], ["k4", "#3FB08E", "short", "#E07A9B"],
      ["k5", "#4A8BD6", "fade", "#F08A3C"], ["k6", "#F08A3C", "buzz", "#3FB08E"], ["k7", "#E07A9B", "side", "#4A8BD6"], ["k8", "#9DB384", "short", "#8E5BD0"], ["k9", "#E7845A", "curly", "#2E6FD0"]]
      .map(([id, shirt, hair, pack], i) => [id, { shirt, hair, pack, hairC: ["#2a1d15", "#5A3A22", "#151515", "#6b4a2c"][i % 4], skin: ["#F2C6A0", "#E4AE84", "#C98B62", "#F2C6A0", "#A86E4A"][i % 5] }])),
  },

  /* LOOK + COPY (app truth: STYLE.md) */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3", brand: "#7CE3A4" },
  sign: "BRKO BARBER",
  prices: { title: "CIJENE", rows: [["Fade", "15 KM"], ["Klasično", "12 KM"], ["Fade + brada", "20 KM"]] },
  // notebook: null,   // set rows like [["Mirza", "17:00"], …] (+ booked: [...]) to build the handwritten notebook in the shop
  // Kenan's lock screen in v09: three clients book their own free times from the couch (barber push "Novi termin")
  lockK: { date: "Petak, 23. oktobar", time: "16:52" },
  pushes: [
    { who: "mirza", chip: "17:00", title: "Novi termin", body: "Mirza: Fade, pet 23.10. u 17:00" },
    { who: "senad", chip: "17:30", title: "Novi termin", body: "Senad: Fade, pet 23.10. u 17:30" },
    { who: "adnan", chip: "18:00", title: "Novi termin", body: "Adnan: Klasično, pet 23.10. u 18:00" },
  ],
  say8: "Ko je sljedeći?",
  stamp: "ZATVORENO",
  /* END CTA (v2, copied from preko-puta): lib/cta.js comment mode, `quick` + `glass`: the scene keeps playing behind a dark
     blur; chair + "Chairo" typed, then Napiši / FRIZER / u komentar + chip + chairo.app as one block, held. No voice, no
     stagger. zIndex 75: over the captions (70) */
  cta: { mode: "comment", quick: true, glass: true, glassDark: 0.5, glassBlur: 14, ask: false, kicker: false, lines: { l1: "Napiši", l2: "u komentar" },
    url: "chairo.app", zIndex: 75, chip: "i dobij aplikaciju besplatno" },
  card: { name: "Chairo", url: "chairo.app", l1: "Napiši", word: "FRIZER", l2: "u komentar", chip: "besplatno za tvoj salon" },
  booking: { appFont: "Plus Jakarta Sans", statusTime: "16:52", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
