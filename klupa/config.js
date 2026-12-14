/* config.js — THE source of truth for "Klupa" (ulica style, built from preko-puta's kit). Read STYLE.md first.
   The browser loads this with <script src="config.js">; tools/build.mjs loads it with vm (plain JS).
     npm run build   → speaks the voice, writes timing.js, mixes assets/audio/mix.wav
   Story: five walk-ins on the bench, each sure he is next → STYLE BREAK: they all shout "JA!" and the shop turns into a
   boxing match (ring bell, gloves laced on, Senad vs Adnan nose to nose, announcer lower-third, crowd) → the real fixes
   (a paper list that gets lost; "ti si poslije njega" → he walks out and leaves one star; the full bench scares off new
   clients) → each client books his own free time in Chairo → Senad at 17:00, Adnan at 17:30, nobody waits → the empty
   bench gets carried out. Glass quick CTA. */
window.Z = {
  /* VOICE (r5, owner: "use elevenv4, the narrator is talking through his nose, use jJ1MUnCKtrOI23TlUUHc"): eleven_v4,
     Bosnian, narrator Ivan (clear Croatian narrator). r4 was eleven_v3 + Matijasević Boris (nasal). The ring announcer
     Marko (deep) with a light arena echo; Senad "Adnan - Energetic" (young), Adnan "Davor" (casual). line.tag = a v3 audio
     tag, sent but cut out of the word timings (tools/build.mjs). Was: edge-tts stand-ins (Goran / Srećko). */
  voice: { provider: "elevenlabs", id: "jJ1MUnCKtrOI23TlUUHc", model: "eleven_v4", language: "bs", settings: { stability: 0.5 }, tempo: 1.14 },
  voices: {
    spiker: { id: "ocaele7kOTNS1wQzhbSM", tempo: 1.05, fx: "aecho=0.8:0.55:60|130:0.2|0.1,acompressor=threshold=-18dB:ratio=3" },
    senad: { id: "FXFcxnjikw0naYO1PPrU", tempo: 1.2 },
    adnan: { id: "kpx2bGcCm6NK1UJ5jxMH", tempo: 1.12 },
  },

  /* THE SCRIPT (Bosnian, second person to the barber). gap = seconds after the previous line's tail. v02's gap holds the
     "JA!" + the whip into the ring + the ring bell; v03's gap is the nose-to-nose hold before the whip back. */
  vo: [
    { id: "v01", gap: 0.04, tag: "[energetic]", say: "Frizeru, pet ljudi na klupi, i svaki misli da je on sljedeći." },
    { id: "v01b", who: "senad", gap: 0.55, tag: "[angry]", say: "Ja sam bio prvi!" },
    { id: "v01c", who: "adnan", gap: 0.02, tag: "[angry]", say: "Ma kakav ti, ja sam!" },
    // r2 (owner): a loud boxing-announcer call, "ko će se šišati u 17:00" (said "u pet", the clock people say)
    { id: "v02", who: "spiker", gap: 1.35, tag: "[shouting]", say: "Senad protiv Adnana! Ko će se šišati u pet?!" },
    { id: "v03", gap: 1.05, tag: "[sarcastic]", say: "Pa si imena pisao na papir. Papir se izgubio, svađa ispočetka." },
    { id: "v04", gap: 0.05, say: "Pa si jednom rekao: „Ti si drugi, poslije njega.“ A drugi ustade, izađe, i ostavi ti jednu zvjezdicu." },
    { id: "v05", gap: 0.05, tag: "[frustrated]", say: "A najgore? Novi ljudi vide punu klupu, i odu kod drugog." },
    { id: "v06", gap: 0.05, tag: "[confident]", say: "Zato sad svako sam izabere slobodno vrijeme u Chairu i zakaže.", speak: "Zato sad svako sam izabere slobodno vrijeme u Čeru i zakaže." },
    { id: "v07", gap: 0.3, say: "Senad dođe u pet. Adnan u pola šest. Niko ne čeka." },
    { id: "v08", gap: 0.05, tag: "[amused]", say: "A klupa? Iznesi je. Ne treba ti više." },
  ],
  speed: 1.025,
  squeeze: { thr: -40, maxPause: 0.15, keep: 0.13, head: 0.02, tail: 0.05 },
  maxLength: 50,
  endHold: 0,
  endSeconds: 0,

  /* MUSIC: the story-shaped synth bed (tools/build.mjs arc): the bench groove builds with each failed fix (steps), the
     ring is an arena stomp-clap (ring), a breath at the turn (breath), the clean lift for the app, the hit on the bench
     going out (hit), a light pulse under the CTA. */
  music: { synth: true, arc: true, bpm: 112, volume: 0.32, steps: ["whip3b", "point4", "wide5"], ring: ["whipR", "whipB"], breath: "whip6", hit: "carry8" },

  cues: (L) => {
    const c = {};
    const W = (id, w) => L.w(id, w);
    c.chase = 0.16;
    // v01 "Frizeru, pet ljudi na klupi, i svaki misli da je on sljedeći." — frame 0: Kenan mid-cut (Mirza in the chair),
    // the full bench of five already fidgeting; on "pet" a slow push to the bench; on "svaki" they lean in one by one
    c.push1 = W("v01", "pet") - 0.05;
    c.svaki = W("v01", "svaki");
    c.sljed = W("v01", "sljedeći");
    // THE BREAK: all five hands up "JA!" → whip into the ring: the bell rings three times, gloves go on, the announcer,
    // the lower-third, the face-off nose to nose, the crowd → whip back into the shop
    c.ja = L.e("v01") + 0.06;
    // r2 (owner: "make sure 2 of those guys actually want to fight, then boxing ring"): Senad jumps up at Adnan ("Ja sam bio
    // prvi!"), Adnan up in his face ("Ma kakav ti, ja sam!"), shoving, both flushing; the others lean away; then the ring
    c.senUp = L.s("v01b") - 0.08;
    c.adnUp = L.s("v01c") - 0.06;
    c.shove = [W("v01c", "kakav") - 0.04, W("v01c", "ja sam") - 0.04];
    // r3 (owner: "while they are arguing in shop, do the bells and in meantime transition to box scene ... part by part"):
    // the bell pops in over the shop on the second shove and rings; the two become the boxers in place (gloves pop on),
    // the shop darkens, the crowd rises from below, the ring builds around them; then the announcer
    c.bell1 = c.shove[1] + 0.06;
    c.build = c.shove[1] + 0.26;
    c.whipR = c.build;
    c.bells = [c.bell1, c.build + 0.42, c.build + 0.86];
    c.gloveS = c.build + 0.06;
    c.gloveA = c.build + 0.18;
    c.crowdUp = c.build + 0.36;
    c.ringFull = c.build + 1.3;
    c.ltS = W("v02", "Senad") - 0.04;
    c.ltA = W("v02", "Adnana") - 0.04;
    c.walkF = W("v02", "Ko") - 0.1;
    c.touch = W("v02", "šišati") + 0.05;
    c.ltQ = W("v02", "Ko") - 0.05;
    // r3 (owner: "as boxing scene ends we need one guy to hit the other, a hook to the head"): Senad's hook lands on Adnan
    c.punch = L.e("v02") + 0.16;
    c.whipB = Math.max(L.s("v03") - 0.16, c.punch + 0.62);
    // v03 "Pa si imena pisao na papir. Papir se izgubio, svađa ispočetka." — the paper on the wall, five names; it flutters
    // off; everyone up again, the bell once more
    c.list3 = W("v03", "imena") - 0.08;
    c.write3 = W("v03", "pisao");
    c.lost3 = W("v03", "Papir se") - 0.05;
    c.whip3b = W("v03", "svađa") - 0.2;
    c.fight3 = W("v03", "svađa");
    // v04 (r3 line) "Pa si jednom rekao: „Ti si drugi, poslije njega.“ A drugi ustade, izađe, i ostavi ti jednu zvjezdicu."
    c.cam4 = L.s("v04") - 0.1;
    c.point4 = W("v04", "Ti si") - 0.08;
    c.boil4 = W("v04", "njega") + 0.05;
    c.up4 = W("v04", "ustade") - 0.05;
    c.out4 = W("v04", "izađe") - 0.05;
    c.star4 = W("v04", "jednu") - 0.05;
    // v05 "A najgore? Novi ljudi vide punu klupu, i odu kod drugog." — the street wide: two passers-by stop at the shop,
    // look at the full bench, turn and walk off; "−15 KM" rises off each
    c.wide5 = L.s("v05") - 0.16;
    c.walk5 = L.s("v05") + 0.05;
    c.look5 = W("v05", "vide") - 0.05;
    c.leave5 = W("v05", "i odu") - 0.08;
    c.km5 = [W("v05", "kod"), W("v05", "drugog")];
    // v06 THE TURN "Zato sad svako sam izabere slobodno vrijeme u Chairu i zakaže." — whip to Senad on his sofa, phone up,
    // Kenan's real booking flow: 1/3 Kenan → 2/3 Fade → 3/3 danas, the free times (17:00) → Zakaži → Zakazano
    c.whip6 = L.s("v06") - 0.16;
    c.barUp6 = c.whip6;
    c.phone6 = L.s("v06") + 0.02;
    c.tapB6 = c.phone6 + 0.62;
    c.svc6 = c.tapB6 + 0.3;
    c.tapS6 = Math.max(W("v06", "slobodno") - 0.1, c.tapB6 + 0.62);
    c.free6 = W("v06", "vrijeme") - 0.05;
    c.tapZ6 = Math.max(W("v06", "zakaže") - 0.08, c.tapS6 + 0.75);
    c.done6 = c.tapZ6 + 0.18;
    // v07 "Senad dođe u pet. Adnan u pola šest. Niko ne čeka." — the shop at 17:00, the bench empty: Senad walks in and
    // sits on "pet"; 17:30: Adnan walks in, fist bump with Senad (the ring, made up), Adnan sits; "Niko": the empty bench
    c.whip7 = Math.max(L.s("v07") - 0.16, c.done6 + 0.75);
    c.senIn7 = c.whip7 + 0.2;
    c.sit7 = W("v07", "pet");
    c.adn7 = W("v07", "Adnan") - 0.1;
    c.bump7 = W("v07", "pola") + 0.05;
    c.sit7b = W("v07", "šest");
    c.niko7 = W("v07", "Niko") - 0.12;
    // v08 "A klupa? Iznesi je. Ne treba ti više." — Kenan + Senad lift the empty bench and carry it out of the shop
    c.grab8 = L.s("v08") + 0.05;
    c.carry8 = W("v08", "Iznesi");
    c.gone8 = W("v08", "Ne treba");
    // END: the glass quick CTA over the still-playing shop
    c.card = L.e("v08") + 0.1;
    c.cta = c.card;
    c.ctaType = c.cta + 0.08;
    c.ctaAll = c.cta + 0.3;
    c.filmEnd = L.e("v08") + 2.9;
    return c;
  },

  /* SOUND: [cue, file in assets/sfx, offset, volume, peak, maxDur?]. ring-bell / crowd = tools/sfx-klupa.py (synth);
     ja.wav = five layered edge-tts "Ja!" (stand-in); dl/punch-* = Freesound CC0 (unfa 259714, Kinoton 503277, via pljacka). */
  sfx: [
    ["push1", "whoosh-short.mp3", 0.1, 0.25, 0.162],
    ["ja", "ja.wav", 0, 0.9, 0.04],
    ["senUp", "flap-short.wav", 0, 0.35, 0.0],
    ["adnUp", "whoosh-short.mp3", 0.1, 0.25, 0.162],
    ["crowdUp", "whoosh-short.mp3", 0.1, 0.35, 0.162],
    ["crowdUp", "crowd.wav", 0.05, 0.42, 0, 3.6],
    ["punch", "assets/sfx/dl/punch-k2.wav", 0, 0.75, 0.01],
    ["punch", "assets/sfx/dl/punch-u1.wav", 0, 0.5, 0.01],
    ["punch", "crowd.wav", 0.05, 0.5, 0.05, 1.4],
    ["punch", "ring-bell.wav", 0.3, 0.32, 0, 1.0],
    ["gloveS", "assets/sfx/dl/punch-u6.wav", 0, 0.45, 0.01],
    ["gloveA", "assets/sfx/dl/punch-u9.wav", 0, 0.45, 0.01],
    ["touch", "assets/sfx/dl/punch-k2.wav", 0, 0.3, 0.01],
    ["whipB", "whoosh-short.mp3", 0.1, 0.5, 0.162],
    ["list3", "pop.mp3", 0, 0.4, 0.12],
    ["write3", "pencil-draw.wav", 0, 0.35, 0.0, 1.1],
    ["lost3", "flap-short.wav", 0, 0.45, 0.0],
    ["fight3", "ring-bell.wav", 0, 0.32, 0.0, 1.0],
    ["point4", "whoosh-short.mp3", 0.1, 0.2, 0.162],
    ["out4", "door-bell.mp3", 0.2, 0.3, 0.0],
    ["star4", "thud.wav", 0, 0.6, 0.02],
    ["wide5", "whoosh-short.mp3", 0.1, 0.4, 0.162],
    ["whip6", "whoosh-short.mp3", 0.1, 0.45, 0.162],
    ["tapB6", "click-soft.mp3", 0, 0.45, 0.073],
    ["tapS6", "click-soft.mp3", 0, 0.45, 0.073],
    ["tapZ6", "click-soft.mp3", 0, 0.5, 0.073],
    ["done6", "sparkle.mp3", 0, 0.4, 0.1],
    ["whip7", "whoosh-short.mp3", 0.1, 0.45, 0.162],
    ["sit7", "flap-light.wav", 0, 0.3, 0.05],
    ["bump7", "assets/sfx/dl/punch-u2.wav", 0, 0.3, 0.01],
    ["sit7b", "flap-light.wav", 0, 0.3, 0.05],
    ["niko7", "whoosh-short.mp3", 0.1, 0.3, 0.162],
    ["carry8", "scrape.wav", 0, 0.35, 0.0, 0.9],
    ["gone8", "thud.wav", 0, 0.4, 0.02],
    ["card", "assets/sfx/ref/end-tone.wav", 0, 0.75, 0.25],
  ],
  ambience: [],
  sfxLists: [["bells", "ring-bell.wav", 0.55, 0.0], ["km5", "pop.mp3", 0.35, 0.12], ["shove", "assets/sfx/dl/punch-u1.wav", 0.32, 0.01]],

  // no feature bar in this film (the hook + the ring carry the opening)
  bar: { icons: [], states: [] },

  /* THE CAST: [id, look, world x, z, visible at 0]. The bench (klupa, x 130…710): Emir (sage), Senad, Adnan, Haris (red),
     Edin (next to Kenan, the one he points at). Mirza in the chair at frame 0. Passers-by p1/p2, the refill p3, Senad at home (senadH). */
  cast: [
    ["kenan", "kenan", 780, 19, true],
    ["sage", "sage", 200, 14, true], ["senad", "senad", 310, 15, true], ["adnan", "adnan", 420, 16, true],
    ["red", "red", 530, 17, true], ["edin", "edin", 640, 18, true],
    ["mirza", "mirza", 977, 16, true],
    ["p3", "p3", 640, 18, false],
    ["p1", "p1", 2300, 45, false], ["p2", "p2", 2500, 44, false],
    ["senadH", "senad", -890, 11, true],
  ],
  capes: ["capeM", "capeS", "capeA"],
  benchX: [200, 310, 420, 530, 640],
  looks: {
    p1: { shirt: "#F2C230", hair: "curly", hairC: "#5A3A22", skin: "#F2C6A0" },
    p2: { shirt: "#4A8BD6", hair: "buzz", hairC: "#1f1612", skin: "#E4AE84" },
    p3: { shirt: "#E7845A", hair: "short", hairC: "#151515", skin: "#E4AE84" },
  },
  // the paper list (v03), in the order they sat down
  list: ["Senad", "Adnan", "Edin", "Haris", "Emir"],

  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3", brand: "#7CE3A4" },
  sign: "BRKO BARBER",
  dSign: "DINO BARBER",
  prices: { title: "CIJENE", rows: [["Fade", "15 KM"], ["Klasično", "12 KM"], ["Fade + brada", "20 KM"]] },
  // the boxing break (screen space)
  ring: { red: "SENAD", blue: "ADNAN", vs: "vs", q: "KO SE ŠIŠA U 17:00?" },

  cta: { mode: "comment", quick: true, glass: true, glassDark: 0.5, glassBlur: 14, ask: false, kicker: false, lines: { l1: "Napiši", l2: "u komentar" },
    url: "chairo.app", zIndex: 75, chip: "i dobij aplikaciju besplatno" },
  card: { name: "Chairo", url: "chairo.app", l1: "Napiši", word: "FRIZER", l2: "u komentar", chip: "besplatno za tvoj salon" },
  // v06: the real client booking flow (bsaas-app booking-flow-modal), Senad at 13:20 books today 17:00 with Kenan
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "13:20",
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
      { label: "Danas", sub: "11. decembar", long: "Četvrtak, 11. decembar", phrase: ["", "danas"] },
      { label: "Sutra", sub: "12. decembar", long: "Petak, 12. decembar", phrase: ["", "sutra"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["17:00", "18:30", "19:00", "19:30"],
    timesPick: ["17:00", "18:30", "19:00", "19:30"],
    timePick: 0,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Kenan", " mi radi", "fade", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Četvrtak, 11. decembar"], ["Vrijeme", "17:00 – 17:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Brko Barber", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
