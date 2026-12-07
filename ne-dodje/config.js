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
  // voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+15%" },   // the stand-in (r1–r4)
  voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", oneLevel: true }, // r5: the owner's ElevenLabs v3 one-take, split

  /* THE SCRIPT. One short line per beat, at the voice's natural speed: never a per-line rate/tempo to cram a line
     (owner: "less words instead of making it weirdly fast"). Captions are built from `say`, one word at a time; the last
     word (Chairo) is green. gap 0.05 = the next line starts 0.05 s after this one's trimmed tail (no waiting, ever). */
  vo: [
    // r5 (the owner's take): gaps under 0.05 on v02/v03/v04/v06/v08 overlap the quiet decay of the line before with the soft breath
    // this line opens on (−46 dB, above nothing squeeze may cut), so each join is ≤ ~0.18 s at −30 dB. The take itself is untouched.
    { id: "v01", gap: 0.04, say: "Otvorio si frizerski salon." },
    { id: "v02", gap: -0.05, say: "Zakazuješ termine, ali Mirza ne dođe." },
    { id: "v03", gap: 0.02, say: "Stolica prazna, sat bačen." },
    { id: "v04", gap: -0.03, say: "Pa si svakog zvao dan ranije." },
    { id: "v05", gap: 0.05, say: "Čitav dan na telefonu." },
    { id: "v06", gap: -0.03, say: "Pa si slao poruke." },
    // r6: the owner's retake (snimak/tts/v07.mp3; r5 line kept as v07-r5.mp3). gain = matched to the r5 line's speech RMS.
    { id: "v07", gap: 0.05, gain: 2.3, say: "Pola ih ne pročita." },
    { id: "v08", gap: -0.13, say: "Pa si rekao: „Javi ako ne možeš.“" },
    { id: "v09", gap: 0.05, say: "A on javi pet minuta prije." },
    { id: "v10", gap: 0.05, say: "Pa si napravio da mu telefon sam javi dan pred termin," },
    { id: "v11", gap: 0.05, say: "i dva sata prije termina," },
    { id: "v12", gap: 0.05, say: "a ako ne može, on ga samo pomjeri." },
    { id: "v13", gap: 0.05, say: "A termin u pet odmah uzme Adnan." },
    // r6: the owner's retake (v14.mp3, written "Čero"; Scribe hears "čejro", Whisper "čeiro"; r5 kept as v14-r5.mp3). Captions/sign
    // keep "Chairo" (v14.json: text Chairo, heard čejro, as split-take maps it). gain = matched to the r5 line's speech RMS;
    // gap −0.01: the retake opens on a soft breath, so the v13→v14 join stays ≤ 0.20 s at −30 dB.
    { id: "v14", gap: -0.01, gain: -1.6, say: "Čestitam, upravo si napravio Chairo." },
  ],
  /* no gaps (owner v5: "fully dynamic, no stopping"): each line trimmed to its real signal (−40 dBFS, 0.02 s head, 0.05 s
     tail); any pause inside a line over 0.15 s is cut down to 0.13 s, in the silence only. Applies to TTS AND recordings. */
  /* SPEED: the whole film (voice, picture, music, sfx) runs this much faster, as one setting (STYLE.md §SPEED). The voice
     is laid out at its natural speed (the story clock); tools/build.mjs time-stretches the finished mix (atempo, pitch kept)
     and lib/kit.js K.publish() plays the timeline at this timeScale. Cues stay on the story clock. 1 = off.
     telefon-zvoni r2 ran at 1.05 (owner: "a bit faster"). ne-dodje r4: 1.025 (owner: "the 1.025x speedup on everything"). */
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

    /* ---- 2+. THE STORY: Mirza doesn't come → calls → messages → "javi" → the app reminds, he moves, the slot refills.
       Every beat ON its word. ---- */
    // v02 "Zakazuješ termine, ali Mirza ne dođe.": the shop; 16:58 → 17:00 on "Mirza"; Kenan (cape ready) looks out; nobody
    c.cam2 = L.s("v02") - 0.05;
    c.clock2 = L.w("v02", "termine");   // he glances up at the clock
    c.look2 = L.w("v02", "ali");
    c.five2 = L.w("v02", "Mirza");
    c.q2 = L.w("v02", "dođe");
    c.shrug2 = c.q2 + 0.16;               // a small shrug, head tilts while the "?" hangs (no still frame before the push)
    // v03 "Stolica prazna, sat bačen.": close on the empty chair; the minute hand sweeps on; he taps the clipper on his palm
    c.cam3 = L.s("v03") - 0.05;
    c.chair3 = L.w("v03", "prazna");
    c.sat3 = L.w("v03", "sat");
    c.tap3 = L.w("v03", "bačen");
    // v04 "Pa si svakog zvao dan ranije." (r3): evening; notebook + phone at the ear, ticking names off; phone icon gold
    c.cam4 = L.s("v04") - 0.05;
    c.book4 = L.s("v04");
    c.ear4 = L.w("v04", "svakog");
    c.call4 = L.w("v04", "zvao");
    c.tick4 = [L.w("v04", "zvao") + 0.1, L.w("v04", "dan"), L.w("v04", "ranije")];
    // v05 "Čitav dan na telefonu." (r3): the page turns, the list keeps going, the clock spins hours; phone red
    c.page5 = L.s("v05") - 0.04;
    c.spin5 = L.s("v05");
    c.spin5e = L.e("v05");
    c.tick5 = [L.w("v05", "dan"), L.w("v05", "na"), L.w("v05", "telefonu"), L.w("v05", "telefonu") + 0.25];
    c.red5 = L.w("v05", "telefonu");
    // v06 "Pa si slao poruke.": the phone comes up: the reminder goes to Mirza, Senad, Adnan, Edin; chat gold
    c.cam6 = L.s("v06") - 0.12;
    c.phone6 = L.s("v06");
    c.barUp6 = c.phone6 - 0.45;
    c.sent6 = [L.w("v06", "slao") - 0.05, L.w("v06", "slao") + 0.12, L.w("v06", "poruke"), L.w("v06", "poruke") + 0.16];
    c.chat6 = L.w("v06", "poruke");
    // v07 "Pola ih ne pročita." (r6 retake): Senad + Adnan read and answer; Mirza + Edin stay on one grey tick; chat red
    c.read7 = [L.w("v07", "Pola"), L.w("v07", "Pola") + 0.14];
    c.stripe7 = L.w("v07", "ne");
    c.red7 = L.w("v07", "pročita");
    // v08 "Pa si rekao: „Javi ako ne možeš.“": next day, he sees a client out at the door and says it; "Važi."
    c.drop8 = L.s("v08");
    c.barDown8 = c.drop8 + 0.2;
    c.cam8 = L.s("v08") - 0.02;
    c.turn8 = L.w("v08", "rekao");     // r5: the take pauses before "Javi": Kenan turns to the client and starts the hand on "rekao"
    c.say8 = L.w("v08", "Javi");
    c.javi8 = L.w("v08", "Javi");
    c.ok8 = L.w("v08", "možeš");
    // v09 "A on javi pet minuta prije." (r2: "on" = the client): punch in; 16:55; the counter phone lights: "Brate ne mogu danas"; the cape drops; javi red
    c.cam9 = L.s("v09") - 0.06;
    c.ring9 = L.w("v09", "javi");
    c.msg9 = L.w("v09", "pet");
    c.huh9 = L.w("v09", "minuta");
    c.red9 = L.w("v09", "prije");
    // v10 "Pa si napravio da mu telefon sam javi dan pred termin," (r3/r4): whip home, evening; Mirza's lock screen: "Sutra imaš termin"
    c.whip10 = L.s("v10") - 0.16;
    c.phone10 = L.s("v10") + 0.05;
    c.barUp10 = c.whip10 - 0.05;     // r4: the bar leaves with the whip (at phone10 − 0.45 it sat over the sign for 0.3 s before the whip)
    c.lock10 = c.phone10 + 0.12;
    c.ban10 = L.w("v10", "javi") - 0.05;
    c.bell10 = c.ban10 + 0.1;
    // v11 "i dva sata prije termina," (r4): next day 15:00 (daylight), the second push: "Termin uskoro"
    c.day11 = L.s("v11");
    c.ban11 = L.w("v11", "sata") - 0.05;
    c.bell11 = c.ban11 + 0.1;
    // v12 "a ako ne može, on ga samo pomjeri." (r4, the owner's sentence, flows on from v10–v11): he opens the app; taps
    // Pomjeri on "može" → the time wheel rolls to 18:30 on "on" → presses Pomjeri on "pomjeri"; move ✓
    c.home12 = Math.max(L.s("v12"), c.ban11 + 1.05);
    c.tapP12 = L.w("v12", "može");
    c.flick12 = L.w("v12", "on");
    c.tapM12 = L.w("v12", "pomjeri");
    // v13 "A termin u pet odmah uzme Adnan." (r2: spoken "pet", personalised): whip to the shop; Kenan's lock: "Termin
    // pomjeren" on "termin", Adnan on his phone at the left walking up, "Novi termin" (Adnan, 17:00) on "odmah"; he walks in and
    // sits on "Adnan"; phone, chat, javi turn green
    c.whip13 = Math.max(L.s("v13") - 0.26, c.tapM12 + 0.28);
    c.lock13 = c.whip13 + 0.2;
    c.banA = L.w("v13", "termin") + 0.08;
    c.bellA = c.banA + 0.1;
    c.adnan13 = c.lock13;              // r2: the line is shorter; Adnan is already at the left on his phone as the lock lands (a 0.2 s walk looked like a slide)
    c.ban13 = L.w("v13", "odmah") - 0.05;
    c.bell13 = c.ban13 + 0.1;
    c.green13 = [0.3, 0.45, 0.6].map((d) => c.bell13 + d);
    c.walk13 = c.ban13 + 0.12;
    c.sit13 = Math.max(L.w("v13", "Adnan") + 0.15, c.walk13 + 0.9);
    c.go = Math.max(L.w("v13", "Adnan"), c.ban13 + 1.05);
    c.barDown = c.go + 0.2;
    // v14: Kenan cuts; one pull back to the street, the sign turns into Chairo on "Chairo"
    c.cut14 = c.sit13 + 0.15;
    c.sign = L.w("v14", "Chairo") - 0.05;
    c.rest14 = c.sign + 0.36;          // r6: the flip has landed (0.16 + 0.2 s, kit signFlip) → the slow push to the card starts
    c.out = Math.max(L.s("v14") + 0.05, c.sit13 + 0.35);
    c.barOut = L.s("v14") + 0.1;

    /* ---- END (keep): the card rises 0.22 s after the last word, the written FRIZER CTA 1.25 s later ---- */
    c.card = L.e("v14") + 0.22;
    c.cardCta = c.card + 1.25;
    c.filmEnd = c.card + 3.7;
    return c;
  },

  /* SOUND: [cue, file in assets/sfx, offset, volume, peak (s into the file), maxDur?]. One sound per beat, never stacked. */
  sfx: [
    ["signIn", "pop.mp3", 0, 0.42, 0.12],
    ["iconShop", "click-soft.mp3", 0, 0.55, 0.073],
    ["push1", "whoosh-short.mp3", 0.12, 0.42, 0.162],
    ["five2", "tick.wav", 0, 0.5, 0],
    ["q2", "pop.mp3", 0, 0.3, 0.12],
    ["cam3", "whoosh-short.mp3", 0.12, 0.3, 0.162],
    ["tap3", "clipper.mp3", 0, 0.14, 0.0, 0.35],
    ["book4", "flip-b.mp3", 0, 0.45, 0.02],
    ["call4", "click-soft.mp3", 0, 0.4, 0.073],
    ["page5", "flip-a.mp3", 0, 0.4, 0.02],
    ["red5", "pop.mp3", 0, 0.3, 0.12],
    ["phone6", "click-soft.mp3", 0, 0.5, 0.073],
    ["red7", "pop.mp3", 0, 0.3, 0.12],
    ["drop8", "whoosh-short.mp3", 0.35, 0.35, 0.162],
    ["say8", "pop.mp3", 0, 0.32, 0.12],
    ["ok8", "pop.mp3", 0, 0.26, 0.12],
    ["cam9", "whoosh-short.mp3", 0.12, 0.4, 0.162],
    ["ring9", "buzz-0.42.wav", 0, 0.55, 0],
    ["red9", "thud.wav", 0, 0.45, 0.02],
    ["whip10", "whoosh-short.mp3", 0.1, 0.5, 0.162],
    ["ban10", "notification.mp3", 0, 0.5, 0.05],
    ["bell10", "haptic.wav", 0, 0.45, 0],
    ["ban11", "notification.mp3", 0, 0.5, 0.05],
    ["bell11", "haptic.wav", 0, 0.45, 0],
    ["tapP12", "click-soft.mp3", 0, 0.55, 0.073],
    ["tapM12", "sparkle.mp3", 0, 0.3, 0.1],
    ["whip13", "whoosh-short.mp3", 0.1, 0.5, 0.162],
    ["banA", "notification.mp3", 0, 0.45, 0.05],
    ["ban13", "notification.mp3", 0, 0.5, 0.05],
    ["bell13", "haptic.wav", 0, 0.5, 0],
    ["go", "whoosh-short.mp3", 0.35, 0.4, 0.162],
    ["sit13", "flap-light.wav", 0, 0.32, 0.05, 0.6],
    ["cut14", "clipper.mp3", 0.2, 0.16, 0.0, 0.9],
    ["out", "whoosh-short.mp3", 0.1, 0.35, 0.162],
    ["sign", "sparkle.mp3", 0, 0.4, 0.1],
    // the reference's own end-card tone (cut raw from its silent tail): every ulica film ends on it
    ["card", "assets/sfx/ref/end-tone.wav", 0, 0.75, 0.25],
    ["cardCta", "pop.mp3", 0, 0.38, 0.12],
  ],
  ambience: [],
  // one sound repeated at a list of cue times: [cue array name, file, volume, peak]
  sfxLists: [["tick4", "pencil-x1.wav", 0.35, 0], ["tick5", "pencil-x1.wav", 0.35, 0], ["sent6", "pop.mp3", 0.22, 0.12]],

  /* THE FEATURE BAR: one icon per idea, in story order (the first sits on the right). Icons: shop couch book phone time
     timer bell chat money repeat scissors star (lib/kit.js IC; add your own in bar.extraIcons). States: [icon, gold|red|grn, cue].
     gold = the barber tried it, red = it failed, grn = Chairo did it (✓). */
  bar: {
    icons: ["shop", "phone", "chat", "javi", "bell", "repeat"],
    // javi = "javi ako ne možeš": a round speech bubble with an exclamation mark
    extraIcons: { javi: '<path d="M20 7 C28.5 7 34 12 34 18.5 C34 25 28.5 30 20 30 C18.4 30 17 29.8 15.6 29.4 L9 33 L10.6 27 C7.8 25 6 22 6 18.5 C6 12 11.5 7 20 7Z"/><path d="M20 13 V20 M20 24.5 V24.6"/>' },
    states: [
      ["shop", "gold", "iconShop"],
      ["phone", "gold", "call4"], ["phone", "red", "red5"],
      ["chat", "gold", "chat6"], ["chat", "red", "red7"],
      ["javi", "gold", "javi8"], ["javi", "red", "red9"],
      ["bell", "grn", "bell10"], ["bell", "grn", "bell11"],
      ["repeat", "grn", "tapM12"],
    ],
  },

  /* THE CAST: [id, look, world x, z, visible at frame 0]. Looks: kenan c1 sage mirza senad adnan edin red (lib/kit.js LOOK;
     add more in `looks`). Kenan is always the barber at x 862. mirzaH = Mirza at home on the sofa (x −890). */
  cast: [["kenan", "kenan", 862, 13, true], ["c1", "c1", 470, 22, false], ["adnan", "adnan", 300, 23, false], ["mirzaH", "mirza", -890, 11, true]],
  counterPhone: true,
  heldCape: true, // the cape folded over Kenan's left hand (ready for a client who doesn't come)
  capes: ["capeA"], // one cape per client who sits in the chair (the v5 cape: off-white, no outlines)
  looks: {},

  /* LOOK + COPY (app truth: STYLE.md) */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3", brand: "#7CE3A4" },
  sign: "BRKO BARBER",
  prices: { title: "CIJENE", rows: [["Fade", "15 KM"], ["Klasično", "12 KM"], ["Fade + brada", "20 KM"]] },
  // the notebook: the calls the evening before (page 1), the list keeps going (page 2, line 5); ticked off one by one
  notebook: [["Mirza", "17:00"], ["Senad", "17:30"], ["Adnan", "18:00"], ["Edin", "18:30"]],
  notebook2: [["Tarik", "9:00"], ["Dino", "9:30"], ["Faruk", "10:00"], ["Haris", "10:30"]],
  // the messenger (generic, no brand look): the same reminder to four clients; two read + answer, two stay on one grey tick
  msgs: { title: "Poruke", time: "19:42", rows: [
    { who: "Mirza", c: "#F08A3C", text: "Sutra u 17:00, vrijedi?", reply: null },
    { who: "Senad", c: "#8E5BD0", text: "Sutra u 17:30, vrijedi?", reply: "Važi." },
    { who: "Adnan", c: "#4A8BD6", text: "Sutra u 18:00, vrijedi?", reply: "Može." },
    { who: "Edin", c: "#C9A21E", text: "Sutra u 18:30, vrijedi?", reply: null },
  ] },
  say8: "Javi ako ne možeš.", ok8: "Važi.", msg9: "Brate ne mogu danas",
  // Mirza's phone: the reminder the evening before, then 2 h before (app truth: send-push booking_reminder)
  lockM: [{ date: "Četvrtak, 22. oktobar", time: "20:00" }, { date: "Petak, 23. oktobar", time: "15:00" }],
  push10: { title: "Sutra imaš termin", body: "Fade · Kenan, sutra u 17:00" },
  push11: { title: "Termin uskoro", body: "Fade · Kenan, danas u 17:00" },
  // the client home (kit look, dizajn.html copy) and the move: Pomjeri → the time wheel (only free times) → 18:30
  app: { shop: "Brko Barber", hi: "Ćao Mirza", day: "Danas · petak", time: "17:00", left: "još 2 h", line: "Kenan · fade · 15 KM", status: "15:00" },
  // Kenan's lock screen: the move, then the freed 17:00 booked by Adnan (barber pushes: "Termin pomjeren", "Novi termin")
  lockK: { date: "Petak, 23. oktobar", time: "15:01" },
  pushA: { title: "Termin pomjeren", body: "Mirza: Fade, pet 23.10. u 18:30" },
  push13: { title: "Novi termin", body: "Adnan: Fade, pet 23.10. u 17:00" },
  card: { name: "Chairo", url: "chairo.app", l1: "Napiši", word: "FRIZER", l2: "u komentar", chip: "besplatno za tvoj salon" },
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "15:00",
    barbers: [{ name: "Kenan", sub: "Fade, brada", next: "Danas u 17:00", look: "kenan" }], barberStart: 0, barberPick: 0,
    services: [], chips: [], activeChip: 0, searchLabel: "Traži uslugu",
    continueLabel: "Pomjeri", bookLabel: "Pomjeri",
    days: [
      { label: "Danas", sub: "23. oktobar", long: "Petak, 23. oktobar", phrase: ["", "danas"] },
      { label: "Sutra", sub: "24. oktobar", long: "Subota, 24. oktobar", phrase: ["", "sutra"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["17:00", "18:30", "19:00"], timesPick: ["17:00", "18:30", "19:00"], timePick: 1,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena",
    title: ["Kenan", " mi radi", "fade", ","],
    done: { rows: [] },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
