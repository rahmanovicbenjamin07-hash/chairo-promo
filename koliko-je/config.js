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
  // stand-in voices for the other speakers (edge-tts): the game-show host, Adnan on the phone at the door, Edin knocking
  voices: { host: { id: "sr-RS-NicholasNeural", rate: "+22%" }, adnan: { id: "hr-HR-SreckoNeural", rate: "+12%" }, edin: { id: "hr-HR-SreckoNeural", rate: "+0%" } },
  // voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", oneLevel: true },

  /* THE SCRIPT. One short line per beat, at the voice's natural speed: never a per-line rate/tempo to cram a line
     (owner: "less words instead of making it weirdly fast"). Captions are built from `say`, one word at a time; the last
     word (Chairo) is green. gap 0.05 = the next line starts 0.05 s after this one's trimmed tail (no waiting, ever). */
  vo: [
    // HOOK (2nd person, frame 0 already busy: Kenan answering the same DM again, the counter ticking)
    { id: "v01", gap: 0.04, say: "Frizeru, danas si 47 puta napisao: fade 15 KM.", speak: "Frizeru, danas si 47 puta napisao: fejd 15 KM." },
    // STYLE BREAK: the TV game show (host voice)
    { id: "v02", who: "host", gap: 0.55, say: "47! Čestitamo!" },
    // ESCALATION: the real fixes
    { id: "v03", gap: 0.5, say: "Pa si stavio cijenu u bio. Niko ne čita bio." },
    { id: "v04", gap: 0.05, say: "Pa si okačio cjenovnik u story. A oni na story: koliko je?" },
    { id: "v05", gap: 0.05, say: "Pa si zalijepio cijene na vrata." },
    // RE-HOOK: the guy in front of the door phones
    { id: "v06", who: "adnan", gap: 0.3, say: "Halo, brate, koliko je fade?", speak: "Halo, brate, koliko je fejd?" },
    // TURN: the app ("Chairo" is said "Čero"; two spaces keep the caption letters lined up)
    { id: "v07", gap: 0.15, say: "Sad u Chairu klijent vidi uslugu s cijenom i slobodne termine.", speak: "Sad u Čeru   klijent vidi uslugu s cijenom i slobodne termine." },
    { id: "v08", gap: 0.05, say: "I samo zakaže. I dođe." },
    // PAYOFF: the knock, the host returns
    { id: "v09", who: "edin", gap: 0.6, say: "Koliko je?" },
    { id: "v10", who: "host", gap: 0.7, say: "48?" },
    { id: "v11", gap: 0.55, say: "Cijena je već u Chairu.", speak: "Cijena je već u Čeru." },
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
  /* koliko-je: `arc` = the story-shaped bed in tools/build.mjs: a nervous groove under the inbox, the GAME SHOW (drums stop,
     a fanfare, the applause carries it), the groove back and busier with each fix, a hit + held chord on the re-hook, the clean
     lift on the app, the payoff to the end */
  music: { synth: true, arc: true, bpm: 118, volume: 0.32 },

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

    /* ---- 2+. THE STORY. Hook: Kenan mid-cut, answering the same DM again (the counter 45 → 47). Break: the counter
       grows over the frame and lands as the scoreboard of a TV game show: the host shouts "47! Čestitamo!", buzzer,
       applause, confetti. Escalation: the price in his bio (nobody reads it), a story with the price list (they reply
       "koliko je?"), the price list taped on the door (Adnan phones him while standing in front of it). Turn: Adnan books
       in Chairo (service with its price, the free times, Zakaži). Payoff: Edin knocks, "Koliko je?", Kenan points at his
       phone; the host pops in: "48?", Kenan shakes his head, wrong-answer buzzer. ---- */
    const W = (id, w) => L.w(id, w);
    // v01 "Frizeru, danas si 47 puta napisao: fade 15 KM." (frame 0: the inbox, Haris asks, the counter on 45)
    c.send1 = 0.32;                                // Haris gets "Fade 15 KM" (counter 46)
    c.new2 = W("v01", "danas") - 0.05;             // Emir's "koliko je?" slides in on top
    c.send2 = W("v01", "47") - 0.02;               // … answered: counter 47 (pops on the spoken "47")
    c.dead1 = W("v01", "napisao");                 // Kenan's eyes go dead
    c.stripe1 = W("v01", "fade") - 0.05;           // the white stripe over "Fade 15 KM"
    // THE BREAK: the counter grows over the whole frame, the camera jumps to the studio under it, the box lands as the scoreboard
    c.grow = L.e("v01") + 0.02;
    c.studio = c.grow + 0.26;
    c.land = c.studio + 0.02;
    c.buzz = c.land + 0.02;                         // the contestant buzzer + the lights flash
    c.host47 = W("v02", "47") - 0.02;              // the host: mic up, "47!"
    c.ding = W("v02", "47") + 0.25;                // the "correct" ding, the scoreboard flashes
    c.cheer = W("v02", "Čestitamo");               // confetti + applause + party horn
    c.whip3 = L.s("v03") - 0.16;                   // back to the shop (the story goes on)
    // v03 "Pa si stavio cijenu u bio. Niko ne čita bio."
    c.prof3 = c.whip3 + 0.1;
    c.stripe3 = W("v03", "cijenu") - 0.02;
    c.dm3a = W("v03", "Niko") - 0.04;
    c.dm3b = W("v03", "čita") - 0.02;
    // v04 "Pa si okačio cjenovnik u story. A oni na story: koliko je?"
    c.story4 = L.s("v04") - 0.05;
    c.card4 = W("v04", "cjenovnik") - 0.05;
    c.rp4 = [W("v04", "oni") - 0.02, W("v04", "story:") - 0.02, W("v04", "koliko") - 0.02];
    c.boil4 = W("v04", "koliko");
    // v05 "Pa si zalijepio cijene na vrata." — the phone drops, the camera pans to the door, he tapes the sheet on the glass
    c.drop5 = L.s("v05") - 0.12;
    c.pan5 = L.s("v05") - 0.08;
    c.sheet5 = W("v05", "cijene") - 0.04;
    c.tape5 = [c.sheet5 + 0.12, W("v05", "vrata") + 0.02];
    // v06 (Adnan, behind the glass, phone at his ear) "Halo, brate, koliko je fade?" — Kenan's phone rings
    c.adIn6 = L.e("v05") - 0.6;                    // he walks up behind the door glass, reads the sheet
    c.ring6 = L.s("v06") - 0.25;
    c.ear6 = L.s("v06") - 0.1;
    c.kEar6 = W("v06", "brate") - 0.05;            // Kenan answers
    c.boil6 = W("v06", "fade") - 0.02;             // the worst moment: Kenan boils, turns to the door
    // v07 "Sad u Chairu klijent vidi uslugu s cijenom i slobodne termine." — the door opens, Adnan books in Chairo
    c.open7 = L.s("v07") - 0.12;
    c.cam7 = L.s("v07") - 0.1;
    c.phone7 = L.s("v07") + 0.1;
    c.barUp7 = c.phone7 - 0.45;
    c.tapB7 = W("v07", "klijent") - 0.05;          // 1/3 Kenan → Nastavi
    c.svc7 = c.tapB7 + 0.3;                         // 2/3 the service drum rolls to Fade (15 KM)
    c.stripeS7 = W("v07", "cijenom") - 0.05;        // the stripe over "Fade · 15 KM"
    c.tapS7 = Math.max(W("v07", "i slobodne") - 0.12, c.stripeS7 + 0.55); // → 3/3
    c.free7 = W("v07", "termine") - 0.12;           // the stripe over the free times
    // v08 "I samo zakaže. I dođe."
    c.tapZ8 = W("v08", "zakaže") - 0.06;
    c.done8 = c.tapZ8 + 0.18;
    c.go8 = Math.max(W("v08", "I dođe") - 0.05, c.done8 + 0.55);
    c.cam8 = c.go8 + 0.05;
    c.sit8 = c.go8 + 0.75;                          // he walks in, sits; the clock has moved to his time
    // v09 (Edin, knocking on the glass) "Koliko je?" — Kenan, cutting, just points at the phone in Edin's hand
    c.edin9 = c.sit8 + 0.05;                       // (after Adnan is through the door and seated)
    c.knock9 = c.edin9 + 0.22;
    c.point9 = L.e("v09") + 0.05;
    c.look9 = c.point9 + 0.3;
    // v10 (the host pops in) "48?" — Kenan shakes his head, the wrong-answer buzzer
    c.host10 = L.s("v10") - 0.35;
    c.shake10 = L.e("v10") + 0.02;
    c.wrong10 = L.e("v10") + 0.12;
    c.hostOut10 = c.wrong10 + 0.35;
    // v11 "Cijena je već u Chairu." — one pull back to the street; the glass CTA after the last word
    c.out11 = L.s("v11") - 0.05;
    /* ---- END: the CTA over the continuing scene (lib/cta.js quick + glass), right after the last word ---- */
    c.card = L.e("v11") + 0.08;
    c.cta = c.card;
    c.ctaType = c.cta + 0.08;
    c.ctaAll = c.cta + 0.3;
    c.filmEnd = L.e("v11") + 2.8;
    return c;
  },

  /* SOUND: [cue, file in assets/sfx, offset, volume, peak (s into the file), maxDur?]. One sound per beat, never stacked. */
  sfx: [
    ["send1", "key-press.mp3", 0, 0.3, 0.0],
    ["new2", "pop.mp3", 0, 0.32, 0.12],
    ["send2", "key-press.mp3", 0, 0.32, 0.0],
    ["stripe1", "click-soft.mp3", 0, 0.3, 0.073],
    ["grow", "whoosh-short.mp3", 0.06, 0.55, 0.162],
    ["buzz", "assets/sfx/dl/buzzer.mp3", 0, 0.42, 0.15, 0.7],
    ["ding", "assets/sfx/dl/correct.mp3", 0, 0.45, 0.05],
    ["host47", "assets/sfx/dl/applause.mp3", 0.1, 0.5, 0.0, 2.2],
    ["cheer", "assets/sfx/dl/horn.mp3", 0, 0.32, 0.02, 1.0],
    ["whip3", "whoosh-short.mp3", 0.1, 0.5, 0.162],
    ["stripe3", "click-soft.mp3", 0, 0.3, 0.073],
    ["dm3a", "pop.mp3", 0, 0.35, 0.12],
    ["dm3b", "pop.mp3", 0, 0.32, 0.12],
    ["story4", "whoosh-short.mp3", 0.1, 0.3, 0.162],
    ["card4", "pop.mp3", 0, 0.35, 0.12],
    ["drop5", "whoosh-short.mp3", 0.1, 0.4, 0.162],
    ["sheet5", "assets/sfx/dl/tape.mp3", 0, 0.5, 0.05],
    ["ring6", "ring.wav", 0, 0.38, 0.05, 1.3],
    ["boil6", "thud.wav", 0, 0.45, 0.02],
    ["open7", "door-bell.mp3", 0.2, 0.22, 0.05],
    ["phone7", "click-soft.mp3", 0, 0.45, 0.073],
    ["tapB7", "click-soft.mp3", 0, 0.45, 0.073],
    ["tapS7", "click-soft.mp3", 0, 0.45, 0.073],
    ["tapZ8", "click-soft.mp3", 0, 0.5, 0.073],
    ["done8", "sparkle.mp3", 0, 0.4, 0.1],
    ["go8", "whoosh-short.mp3", 0.35, 0.4, 0.162],
    ["sit8", "flap-light.wav", 0, 0.35, 0.05, 0.6],
    ["knock9", "assets/sfx/dl/knock.mp3", 0, 0.6, 1.0, 1.15],
    ["point9", "whoosh-short.mp3", 0.1, 0.22, 0.162],
    ["host10", "pop.mp3", 0, 0.4, 0.12],
    ["wrong10", "assets/sfx/dl/wrong.mp3", 0, 0.16, 0.0],
    ["out11", "whoosh-short.mp3", 0.1, 0.35, 0.162],
    ["card", "assets/sfx/ref/end-tone.wav", 0, 0.75, 0.25],
  ],
  ambience: [],
  // one sound repeated at a list of cue times: [cue array name, file, volume, peak]
  sfxLists: [["rp4", "pop.mp3", 0.3, 0.12], ["tape5", "assets/sfx/dl/tape.mp3", 0.35, 0.05]],

  /* THE FEATURE BAR: one icon per idea, in story order (the first sits on the right). Icons: shop couch book phone time
     timer bell chat money repeat scissors star (lib/kit.js IC; add your own in bar.extraIcons). States: [icon, gold|red|grn, cue].
     gold = the barber tried it, red = it failed, grn = Chairo did it (✓). */
  /* no feature bar in this film (no measured opening, the hook is the inbox; the phone owns the lower half) */
  bar: { icons: [], states: [] },

  /* THE CAST: [id, look, world x, z, visible at frame 0]. Kenan (left of his chair, never behind it); Senad waits in the chair
     (caped) through the hook + escalation; Adnan = the guy at the door (behind the glass, z 10) who books, then sits; Edin
     knocks at the end; the studio set (world x 5600): Kenan's contestant double + the host; host2 = the host in the shop. */
  cast: [
    ["kenan", "kenan", 780, 19, true], ["senad", "senad", 977, 16, true],
    ["adnan", "adnan", 1250, 10, false], ["edin", "edin", 1250, 10, false],
    ["kenS", "kenan", 5430, 28, true], ["hostS", "host", 5930, 30, true], ["host2", "host", 1560, 40, false],
  ],
  capes: ["capeS", "capeA"],
  looks: {
    // the game-show host: a shiny purple jacket over a white shirt, slicked side hair, a moustache (bow tie + mic in film.js)
    host: { shirt: "#6A2BC2", hair: "side", hairC: "#141414", skin: "#F2C6A0", browC: "#141414", pants: "#24173f" },
  },

  /* LOOK + COPY (app truth: STYLE.md) */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3", brand: "#7CE3A4" },
  sign: "BRKO BARBER",
  prices: { title: "CIJENE", rows: [["Fade", "15 KM"], ["Klasično", "12 KM"], ["Fade + brada", "20 KM"]] },
  // the hook inbox (a generic messenger, no real brand): who asks, and the one answer he keeps typing
  inbox: {
    answer: "Fade 15 KM",
    rows: [
      { n: "Emir", c: "#E7845A", q: "koliko je?", t: "sada" },         // slides in on "danas", answered on "47"
      { n: "Haris", c: "#4A8BD6", q: "Koliko je fade?", t: "1 min" },  // frame 0: unread, answered at send1
      { n: "Tarik", c: "#3FB08E", q: "cijena?", t: "4 min", done: true },
      { n: "Faruk", c: "#C9A227", q: "koliko košta fade", t: "9 min", done: true },
      { n: "Dino", c: "#8E5BD0", q: "fade koliko?", t: "12 min", done: true },
      { n: "Emin", c: "#D9363E", q: "cijena šišanja?", t: "15 min", done: true },
      { n: "Haris B.", c: "#3F9FD6", q: "koliko je fade", t: "21 min", done: true },
    ],
  },
  // v03: the generic profile with the price in the bio; the two DMs that arrive anyway
  profile: { user: "brko.barber", name: "Brko Barber", bio: ["Frizerski salon · Ferhadija 12", "Pon–Sub 9–20h"], price: "Fade 15 KM · Klasično 12 KM",
    stats: [["124", "objave"], ["2.315", "pratioci"], ["180", "prati"]], dms: [{ n: "Faruk", c: "#C9A227", q: "koliko je fade?" }, { n: "Senad", c: "#8E5BD0", q: "cijena??" }] },
  // v04: the story with the price list; the replies
  story: { ago: "2 h", replies: [{ n: "Tarik", c: "#3FB08E", q: "koliko je?" }, { n: "Emir", c: "#E7845A", q: "koliko je fade" }, { n: "Haris", c: "#4A8BD6", q: "koliko je?" }] },
  card: { name: "Chairo", url: "chairo.app", l1: "Napiši", word: "FRIZER", l2: "u komentar", chip: "besplatno za tvoj salon" },
  /* END CTA: lib/cta.js comment mode, quick + glass (preko-puta v2/v3, recepcija): the scene keeps playing behind a dark blur;
     chair + "Chairo" typed, then Napiši / FRIZER / u komentar + the chip + chairo.app as one block, held to the end */
  cta: { mode: "comment", quick: true, glass: true, glassDark: 0.5, glassBlur: 14, ask: false, kicker: false, lines: { l1: "Napiši", l2: "u komentar" },
    url: "chairo.app", urlSize: 36, zIndex: 75, chip: "i dobij aplikaciju besplatno" },
  // v07–v08: Adnan books in the real client booking flow (bsaas-app booking-flow-modal), today 16:05, for 16:30
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "16:05",
    barbers: [{ name: "Kenan", sub: "Fade, brada", next: "Danas u 16:30", look: "kenan" }],
    services: [
      { name: "Klasično", sub: "30 min", price: "12 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Fade + brada", sub: "45 min", price: "20 KM" },
    ],
    serviceStart: 0, servicePick: 1,
    barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 3 }, { label: "Brada" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "11. decembar", long: "Petak, 11. decembar", phrase: ["", "danas"] },
      { label: "Sutra", sub: "12. decembar", long: "Subota, 12. decembar", phrase: ["", "sutra"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["16:30", "17:30", "18:00", "19:00", "19:30"],
    timesPick: ["16:30", "17:30", "18:00", "19:00", "19:30"],
    timePick: 0,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Kenan", " mi radi", "fade", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Petak, 11. decembar"], ["Vrijeme", "16:30 – 17:00"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Brko Barber", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
