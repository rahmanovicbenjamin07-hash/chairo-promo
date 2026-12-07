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
    { id: "v02", gap: 0.05, say: "Posla preko glave, pa si zaposlio Amela." },
    { id: "v03", gap: 0.05, say: "Dobar je. Možda i bolji od tebe." },
    { id: "v04", gap: 0.05, say: "Ali Amela niko neće." },
    { id: "v05", gap: 0.05, say: "Pa si rekao: „Sljedeći ide kod Amela.“" },
    { id: "v06", gap: 0.05, say: "A Edin: „Ma čekat ću ja tebe.“" },
    { id: "v07", gap: 0.05, say: "Pa si Amelu napravio Instagram." },
    { id: "v08", gap: 0.05, say: "Svi lajkaju, a onda pišu tebi." },
    { id: "v09", gap: 0.05, say: "Pa si svima dao njegov broj." },
    { id: "v10", gap: 0.05, say: "Sad zovu Amela da pitaju je li Kenan tu." },
    { id: "v11", gap: 0.05, say: "Pa si napravio da svako vidi kad je koji frizer slobodan." },
    { id: "v12", gap: 0.05, say: "Ko neće da čeka, uzme Amela." },
    { id: "v13", gap: 0.05, say: "A Edin? „Čekat ću ja Amela.“" },
    // "Chairo" is said "Čero" (speak = the stand-in only; captions keep the script text; the owner's take says it himself)
    { id: "v14", gap: 0.05, say: "Čestitam, upravo si napravio Chairo.", speak: "Čestitam, upravo si napravio Čero." },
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

  /* MUSIC (owner, this film): NOT the synth ("shit"); the real recorded track in source/music.wav (65 s, −25 LUFS, it starts
     at full level, no weak intro: measured, so in: 0). Ducked −7 dB under the voice by the build. volume tuned so the music
     sits ~20–23 dB under the voice during speech (measured on the stems, REVIEW.md). fadeOut: the track fades to silence
     over the end card and ends exactly on the last frame (tools/build.mjs, film-local option). */
  music: { file: "source/music.wav", volume: 0.34, in: 0, fadeOut: 2.6 },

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

    /* ---- 2+. THE STORY: Kenan hires Amel → nobody wants Amel → three real fixes fail → each client sees each barber's
       next free time and books himself → whoever won't wait takes Amel → Edin now waits for Amel. Every beat ON its word. ---- */
    const FR = 1 / 30;
    // v01 tail: the first client walks in during the push and sits tall; the cut starts
    c.c1walk = c.push1 + 0.08;
    c.c1sit = c.c1walk + 0.62;
    c.cut1 = c.c1sit + 0.15;
    // v02 "Posla preko glave, pa si zaposlio Amela.": pull to the shop wide; the couch pops in and fills (one client per word);
    // on "Amela" his station pops (mirror, chair, lamp: the opening's measured curves) and Amel drops in like Kenan did
    c.pull2 = L.w("v02", "Posla") - 0.08;
    c.crowd = [L.w("v02", "Posla") + 0.05, L.w("v02", "preko"), L.w("v02", "glave")];
    c.st2 = L.w("v02", "Amela") - 0.1;          // station props start (= the opening's f14 props)
    c.amelIn = c.st2 + 6 * FR;                  // Amel drops 6 frames after the props (Kenan: f20 vs f14)
    c.iconAmel = c.amelIn + 2 * FR;             // the icon lights as he lands (opening: f21 vs f20)
    // v03 "Dobar je. Možda i bolji od tebe.": both stations; Amel flips the clipper, two strokes, the fade appears; Kenan glances over
    c.cam3 = L.s("v03") - 0.06;
    c.flip3 = L.w("v03", "Dobar");
    c.cut3 = L.w("v03", "je") - 0.06;
    c.fade3 = L.w("v03", "Možda");
    c.look3 = L.w("v03", "bolji") - 0.05;
    // v04 "Ali Amela niko neće.": wide; the training head goes, Amel sits in his own empty chair, chin on fist; every head on
    // the couch turns to Kenan's chair
    c.cam4 = L.s("v04") - 0.06;
    c.mqOut = L.s("v04") - 0.02;
    c.amelSit = Math.max(L.w("v04", "Amela") + 0.1, c.mqOut + 0.47); // he walks in once the training head is gone
    c.turn4 = L.w("v04", "niko");
    // v05 "Pa si rekao: „Sljedeći ide kod Amela.“": Kenan points to Amel's chair ("Sljedeći!"); Amel jumps up, cape open
    c.cam5 = L.s("v05") - 0.06;
    c.point5 = L.w("v05", "Sljedeći") - 0.04;
    c.amelUp5 = L.w("v05", "ide") - 0.06;
    c.cape5 = L.w("v05", "kod");
    // v06 "A Edin: „Ma čekat ću ja tebe.“": Edin waves Amel off, crosses his arms, leans back; the couch nods; the cape droops
    c.cam6 = L.s("v06") - 0.06;
    c.edin6 = L.w("v06", "Edin");
    c.wave6 = L.w("v06", "Ma") - 0.04;
    c.cross6 = L.w("v06", "čekat") + 0.04;
    c.nod6 = L.w("v06", "ja") - 0.04;
    c.droop6 = L.w("v06", "tebe");
    // v07 "Pa si Amelu napravio Instagram.": Kenan takes Amel's photo (small phone, flash), Amel poses; three photo tiles pop
    c.cam7 = L.s("v07") - 0.06;
    c.photo7 = L.w("v07", "Amelu") - 0.05;
    c.flash7 = L.w("v07", "napravio");
    c.tiles = [0, 0.12, 0.24].map((d) => L.w("v07", "Instagram") + d);
    // v08 "Svi lajkaju, a onda pišu tebi.": phones up on the couch, hearts float up to the photos; then messages fly past Amel
    // to Kenan's counter phone, which lights and buzzes
    c.cam8 = L.s("v08") - 0.06;
    c.phones8 = L.w("v08", "Svi");
    c.hearts = [0, 0.16, 0.32].map((d) => L.w("v08", "lajkaju") + d);
    c.msgs = [0, 0.1, 0.2].map((d) => L.w("v08", "pišu") - 0.12 + d);
    c.buzz8 = L.w("v08", "tebi");
    // v09 "Pa si svima dao njegov broj.": Kenan deals Amel's cards across the room, one to each client
    c.cam9 = L.s("v09") - 0.06;
    c.cards = [L.w("v09", "svima"), L.w("v09", "svima") + 0.2, L.w("v09", "dao") + 0.05];
    c.iconNum = L.w("v09", "dao");
    c.read9 = L.w("v09", "broj") - 0.05;
    // v10 "Sad zovu Amela da pitaju je li Kenan tu.": everyone on the couch calls; Amel's phone rings, he answers happy; on
    // "Kenan" his face drops, on "tu" he holds the phone out to Kenan
    c.cam10 = L.s("v10") - 0.06;
    c.call10 = L.w("v10", "zovu");
    c.ring10 = L.w("v10", "zovu") + 0.1;
    c.answer10 = L.w("v10", "Amela") + 0.12;
    c.drop10 = L.w("v10", "Kenan");
    c.out10 = L.w("v10", "tu") - 0.04;
    // v11 "Pa si napravio da svako vidi kad je koji frizer slobodan.": Senad's phone (the real flow, step 1/3): Kenan's card
    // "Sutra u 18:30" → swipe → Amel "Danas u 15:00" (stripe); then 2/3 service and 3/3 day + time, quick (every step shown)
    c.phone11 = L.s("v11") + 0.03;
    c.barUp = c.phone11 - 0.45;
    c.cam11 = L.s("v11") - 0.12;
    c.stripeK = L.w("v11", "napravio") + 0.1;
    c.swipe11 = Math.max(L.w("v11", "svako") + 0.08, c.stripeK + 0.45);
    c.stripeA = c.swipe11 + 0.5;                // the card has settled on Amel: the stripe crosses his "Danas u 15:00"
    c.iconBarbers = c.swipe11 + 0.5;
    c.tap11 = Math.max(L.w("v11", "frizer") + 0.15, c.stripeA + 0.55); // Nastavi → 2/3 service
    c.svc11 = c.tap11 + 0.2;                    // the service drum rolls Makaze → Fade
    c.tapS = c.tap11 + 0.62;                    // Nastavi → 3/3 Danas · 15:00
    c.iconTime = c.tapS + 0.12;
    c.tapZ = c.tapS + 0.5;                      // Zakaži · 15 KM
    c.done = c.tapZ + 0.08;                     // Zakazano
    // v12 "Ko neće da čeka, uzme Amela.": Senad gets up, the camera follows him to Amel's chair (the phone stays: now it is
    // AMEL's lock screen), "Novi termin" lands, Senad sits on "uzme", the cape, Amel cuts; every red icon turns green
    // r2 (owner: the 0.5 s move into Amel's chair "looks like a hop"): Senad gets up on "Ko" (still booking on his phone)
    // and walks the whole way (K.stride + one eased x move) so he sits on "uzme" as before
    c.stand12 = L.w("v12", "Ko");
    c.pan12 = c.done + 0.3;
    c.lock12 = c.pan12 + 0.2;                   // mid-pan: the screen is Amel's lock screen
    c.ban = c.pan12 + 0.36;
    c.bell = c.ban + 0.1;
    c.sit12 = Math.max(L.w("v12", "uzme"), c.pan12 + 0.36);
    c.cut12 = c.sit12 + 0.35;
    c.green = [0.3, 0.42, 0.54, 0.66, 0.78].map((d) => c.bell + d);
    // v13 "A Edin? „Čekat ću ja Amela.“": whip home (the push stayed readable ≥ 1.0 s): Edin on the blue sofa, the same
    // carousel on his phone (Kenan "Danas u 16:00", Amel "Sutra u 11:00"): he swipes to Amel and picks him
    c.whip13 = Math.max(L.w("v13", "Edin") - 0.16, c.ban + 0.86);
    c.swipeE = Math.max(L.w("v13", "Čekat") - 0.02, c.whip13 + 0.45);
    c.stripeE = c.swipeE + 0.5;
    c.tapE = Math.max(L.w("v13", "Amela") + 0.05, c.stripeE + 0.3);
    // v14 "Čestitam, upravo si napravio Chairo.": whip back: Kenan frozen by his chair; the phone drops; one pull back to the
    // street, both chairs busy, the couch empty; the sign turns into Chairo on "Chairo"
    c.whipBack = Math.max(L.s("v14") - 0.16, c.tapE + 0.3);
    c.go = c.whipBack - 0.12; // r1: the phone drops with the whip (it showed Edin's screen over the shop)
    c.barOut = c.whipBack + 0.06;
    c.unfreeze = c.whipBack + 0.75;
    c.sign = L.w("v14", "Chairo") - 0.05;
    c.out = Math.min(c.unfreeze, c.sign - 0.9);

    /* ---- END (keep): the card rises 0.22 s after the last word, the written FRIZER CTA 1.25 s later ---- */
    c.card = L.e("v14") + 0.22;
    c.cardCta = c.card + 1.25;
    c.filmEnd = c.card + 3.7;
    return c;
  },

  /* SOUND: [cue, file in assets/sfx, offset, volume, peak (s into the file), maxDur?]. One sound per beat, never stacked.
     Owner (this film + memory "SFX quieter"): every effect ≈ −6 dB under the template defaults (volumes × 0.5): impacts still
     audible, never harsh; voice + music lead. No religious sounds. */
  sfx: [
    ["signIn", "pop.mp3", 0, 0.21, 0.12],
    ["iconShop", "click-soft.mp3", 0, 0.28, 0.073],
    ["push1", "whoosh-short.mp3", 0.12, 0.21, 0.162],
    ["c1sit", "flap-light.wav", 0, 0.16, 0.05, 0.6],
    ["cut1", "clipper.mp3", 0, 0.09, 0.0, 0.5],
    ["pull2", "whoosh-short.mp3", 0.1, 0.18, 0.162],
    ["st2", "pop.mp3", 0, 0.22, 0.12],
    ["iconAmel", "click-soft.mp3", 0, 0.26, 0.073],
    ["cam3", "whoosh-short.mp3", 0.1, 0.16, 0.162],
    ["cut3", "clipper.mp3", 0, 0.11, 0.0, 0.55],
    ["fade3", "sparkle.mp3", 0, 0.18, 0.1],
    ["mqOut", "pop.mp3", 0, 0.14, 0.12],
    ["amelSit", "flap-light.wav", 0, 0.15, 0.05, 0.6],
    ["cam5", "whoosh-short.mp3", 0.1, 0.16, 0.162],
    ["point5", "pop.mp3", 0, 0.2, 0.12],
    ["cape5", "flap-light.wav", 0, 0.18, 0.05, 0.6],
    ["wave6", "whoosh-short.mp3", 0.05, 0.12, 0.162],
    ["droop6", "pop.mp3", 0, 0.15, 0.12],
    ["flash7", "click-soft.mp3", 0, 0.32, 0.073],
    ["buzz8", "haptic.wav", 0, 0.28, 0],
    ["cam9", "whoosh-short.mp3", 0.1, 0.14, 0.162],
    ["ring10", "buzz-0.42.wav", 0, 0.28, 0],
    ["answer10", "click-soft.mp3", 0, 0.22, 0.073],
    ["out10", "pop.mp3", 0, 0.16, 0.12],
    ["phone11", "click-soft.mp3", 0, 0.25, 0.073],
    ["iconBarbers", "sparkle.mp3", 0, 0.15, 0.1],
    ["tap11", "click-soft.mp3", 0, 0.26, 0.073],
    ["tapS", "click-soft.mp3", 0, 0.26, 0.073],
    ["tapZ", "click-soft.mp3", 0, 0.28, 0.073],
    ["done", "sparkle.mp3", 0, 0.16, 0.1],
    ["pan12", "whoosh-short.mp3", 0.1, 0.18, 0.162],
    ["ban", "notification.mp3", 0, 0.25, 0.05],
    ["bell", "haptic.wav", 0, 0.25, 0],
    ["sit12", "flap-light.wav", 0, 0.15, 0.05, 0.6],
    ["whip13", "whoosh-short.mp3", 0.1, 0.25, 0.162],
    ["tapE", "click-soft.mp3", 0, 0.26, 0.073],
    ["whipBack", "whoosh-short.mp3", 0.1, 0.25, 0.162],
    ["out", "whoosh-short.mp3", 0.1, 0.18, 0.162],
    ["sign", "sparkle.mp3", 0, 0.2, 0.1],
    // the reference's own end-card tone (cut raw from its silent tail): every ulica film ends on it
    ["card", "assets/sfx/ref/end-tone.wav", 0, 0.4, 0.25],
    ["cardCta", "pop.mp3", 0, 0.19, 0.12],
  ],
  ambience: [],
  // one sound repeated at a list of cue times: [cue array name, file, volume, peak]
  sfxLists: [["crowd", "pop.mp3", 0.12, 0.12], ["tiles", "pop.mp3", 0.14, 0.12], ["hearts", "pop.mp3", 0.08, 0.12], ["cards", "flip-a.mp3", 0.2, 0.02]],

  /* THE FEATURE BAR: one icon per idea, in story order (the first sits on the right). gold = the barber tried it, red = it
     failed, grn = Chairo did it (✓). At the end every earlier icon turns green (lib/film.js, after the barber's push). */
  bar: {
    icons: ["shop", "amel", "next", "insta", "num", "barbers", "time"],
    extraIcons: {
      amel: '<circle cx="17" cy="14" r="6"/><path d="M6 33 Q6 22 17 22 Q28 22 28 33"/><path d="M31 9 V19 M26 14 H36"/>',
      next: '<path d="M8 9 H32 Q34 9 34 11 V25 Q34 27 32 27 H18 L11 33 V27 H8 Q6 27 6 25 V11 Q6 9 8 9Z"/><path d="M13 18 H26 M22 14 L26 18 L22 22"/>',
      insta: '<rect x="6" y="11" width="28" height="21" rx="5"/><circle cx="20" cy="21.5" r="5.5"/><path d="M14 11 L16.5 7 H23.5 L26 11"/>',
      num: '<path d="M12 7 L17 7 L19 14 L15.5 16.5 Q18 22 23.5 24.5 L26 21 L33 23 L33 28 Q33 32 29 32 Q9 31 8 11 Q8 7 12 7Z"/>',
      barbers: '<circle cx="14" cy="14" r="5"/><path d="M5 31 Q5 22 14 22 Q23 22 23 31"/><circle cx="27" cy="14" r="5"/><path d="M24 22.4 Q25.5 22 27 22 Q36 22 36 31"/>',
    },
    states: [
      ["shop", "gold", "iconShop"],
      ["amel", "gold", "iconAmel"],
      ["next", "gold", "point5"], ["next", "red", "droop6"],
      ["insta", "gold", "flash7"], ["insta", "red", "buzz8"],
      ["num", "gold", "iconNum"], ["num", "red", "drop10"],
      ["barbers", "grn", "iconBarbers"],
      ["time", "grn", "iconTime"],
    ],
  },

  /* THE CAST: [id, look, world x, z, visible at frame 0]. Kenan the barber at 862 (chair 977); Amel at 555 (chair 670,
     lib/world.js station2). Couch (3 seats): Adnan 160, Senad 272, Edin 384. c1 in Kenan's chair the whole film.
     edinH = Edin at home on the blue sofa (v13). */
  station2: true,
  counterPhone: true,
  cast: [["kenan", "kenan", 862, 13, true], ["amel", "amel", 555, 13, false], ["c1", "c1", 300, 22, false],
    ["adnan", "adnan", 160, 20, false], ["senad", "senad", 272, 21, false], ["edin", "edin", 384, 22, false], ["edinH", "edin", -890, 11, true]],
  capes: ["cape1", "capeS"], // c1 in Kenan's chair; Senad in Amel's chair (placed at x 670 by lib/film.js)
  /* Amel: clearly not Kenan: no beard, a fade (dark brown), lighter skin, white shirt + a dark-grey apron, cordless clipper */
  looks: { amel: { shirt: "#F4F4F0", hair: "fade", hairC: "#3b2a1d", skin: "#F2C6A0", apron: "#3A3F44", clipper: true, browC: "#3b2a1d" } },

  /* LOOK + COPY (app truth: STYLE.md) */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3", brand: "#7CE3A4" },
  sign: "BRKO BARBER",
  prices: { title: "CIJENE", rows: [["Fade", "15 KM"], ["Klasično", "12 KM"], ["Fade + brada", "20 KM"]] },
  // notebook: null,   // set rows like [["Mirza", "17:00"], …] (+ booked: [...]) to build the handwritten notebook in the shop
  // the phone: Senad's booking (today = petak 23. oktobar, 14:51), Amel's lock screen (14:52) with the barber push, Edin's phone
  app: { status: ["14:51", "13:20"], lockDate: "Petak, 23. oktobar", lockTime: "14:52" },
  push: { title: "Novi termin", body: "Senad: Fade, pet 23.10. u 15:00", app: "Chairo", when: "sada" },
  say5: "Sljedeći!",
  card: { name: "Chairo", url: "chairo.app", l1: "Napiši", word: "FRIZER", l2: "u komentar", chip: "besplatno za tvoj salon" },
  /* the real booking flow (lib/screens.js, as in telefon-zvoni). Today = Friday 23 October, 14:51: Kenan is full until
     tomorrow 18:30, Amel is free today at 15:00 (his first free time, so the 3/3 time wheel opens on it). */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "14:51",
    barbers: [
      { name: "Kenan", sub: "Fade, brada", next: "Sutra u 18:30", look: "kenan" },
      { name: "Amel", sub: "Fade, skin fade", next: "Danas u 15:00", look: "short" },
    ],
    // v13, a later day: Edin's carousel (same shop, other free times)
    barbersEdin: [
      { name: "Kenan", sub: "Fade, brada", next: "Danas u 16:00", look: "kenan" },
      { name: "Amel", sub: "Fade, skin fade", next: "Sutra u 11:00", look: "short" },
    ],
    services: [
      { name: "Klasično", sub: "30 min", price: "12 KM" },
      { name: "Makaze", sub: "45 min", price: "18 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Fade + brada", sub: "45 min", price: "20 KM" },
      { name: "Skin fade", sub: "40 min", price: "18 KM" },
    ],
    serviceStart: 1, servicePick: 2,
    barberStart: 0, barberPick: 1,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 5 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "23. oktobar", long: "Petak, 23. oktobar", phrase: ["", "danas"] },
      { label: "Sutra", sub: "24. oktobar", long: "Subota, 24. oktobar", phrase: ["", "sutra"] },
      { label: "Ponedjeljak", sub: "26. oktobar", long: "Ponedjeljak, 26. oktobar", phrase: ["u ", "ponedjeljak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["15:00", "15:30", "16:30", "17:00"],
    timesPick: ["15:00", "15:30", "16:30", "17:00"],
    timePick: 0,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Amel", " mi radi", "fade", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Petak, 23. oktobar"], ["Vrijeme", "15:00 – 15:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Brko Barber", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
