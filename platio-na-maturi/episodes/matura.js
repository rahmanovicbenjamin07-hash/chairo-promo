/* episodes/matura.js: "Platio je na maturi" (NARACIJA.md, approved 2026-12-17: every line, the order and the app flow are fixed).
   Part 1 (node + browser): lines, music stops, cues, sfx.  Part 2 (browser): the picture. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "haris", gap: 0.1, tempo: 1.3, say: "Brate, onaj nije platio!", speak: "Brate onaj nije platio!" },
    { id: "l2", who: "kenan", gap: 0.05, say: "Platio je. 2016.", speak: "Platio je. Dvije hiljade šesnaeste." },
    { id: "l3", who: "haris", gap: 0.1, say: "Kakve 2016.?!", speak: "Kakve šesnaeste?!", voice: { rate: "+14%" } },
    { id: "l4", who: "tell", gap: 0.12, say: "Imam šesnaest godina, garažu i prvog klijenta u životu.", speak: "Imam šesnaest godina, garažu i prvog klijenta u životu." },
    { id: "l5", who: "mirza18", gap: 0.08, say: "Sredi me za maturu. Radio si ovo prije?", speak: "Sredi me za maturu. Radio si ovo prije?", voice: { rate: "+6%" } },
    { id: "l6", who: "kid", gap: 0.05, tempo: 1.3, say: "Milion puta.", speak: "Milion puta." },
    { id: "l7", who: "kid", gap: 0.98, say: "A kad ti je matura?", speak: "A kad ti je matura?", voice: { rate: "+8%" } },
    { id: "l8", who: "mirza18", gap: 0.15, say: "Večeras.", speak: "Večeras." },
    { id: "l9", who: "kid", gap: 0.1, tempo: 1.28, say: "Imaš li kapu?", speak: "Imaš li kapu?" },
    { id: "l10", who: "foto", gap: 0.12, say: "Zadnji red, skini kapu!", speak: "Zadnji red, skini kapu!" },
    { id: "l11", who: "tell", gap: 1.0, say: "Sedam dana nisam otvarao garažu.", speak: "Sedam dana nisam otvarao garažu." },
    { id: "l12", who: "mirza18", gap: 0.6, say: "Može opet? Gore ne može biti.", speak: "Može opet? Gore ne može biti." },
    { id: "l13", who: "tell", gap: 0.12, say: "Svi su se smijali. Jedini on se vratio.", speak: "Svi su se smijali. Jedini on se vratio.", squeeze: { maxPause: 0.28, keep: 0.24 } },
    { id: "l14", who: "tell", gap: 0.15, say: "Na njegovoj glavi sam naučio zanat.", speak: "Na njegovoj glavi sam naučio zanat." },
    { id: "l15", who: "haris", gap: 0.15, say: "I svaki put to objašnjavaš?", speak: "I svaki put to objašnjavaš?" },
    { id: "l16", who: "kenan", gap: 0.05, say: "Od danas ne. Chairo, posebni klijenti, Mirza, besplatno.", speak: "Od danas ne. Čeiro, posebni klijenti, Mirza, besplatno.", squeeze: { maxPause: 0.34, keep: 0.3 } },
    { id: "l17", who: "tell", gap: 0.1, say: "I čim krene zakazivati, piše mu.", speak: "I čim krene zakazivati, piše mu." },
    { id: "l18", who: "mirza", gap: 0.1, say: "Za tebe besplatno. I zaslužio sam.", speak: "Za tebe besplatno. I zaslužio sam.", squeeze: { maxPause: 0.24, keep: 0.2 } },
    { id: "l19", who: "novi", gap: 0.56, say: "Brate, onaj nije platio!", speak: "Brate onaj nije platio!" },
    { id: "l20", who: "haris", gap: 0.16, say: "Platio je. 2016.", speak: "Platio je. Dvije hiljade šesnaeste.", voice: { rate: "+12%" } },
    { id: "cta", who: "kenan", gap: 0.6, say: "Pošalji ovo frizeru kod kojeg ideš od prvog dana.", speak: "Pošalji ovo frizeru kod kojeg ideš od prvog dana." },
  ],
  music: Object.assign({}, window.Z.music, { edit: { stops: [["stop1", "back1"], ["stop2", "back2"], ["stop3", "back3"]], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } }),
  cues: (L) => {
    const c = {};
    /* 1. the shop, now */
    c.out = 0; c.bell = 0.0;                                    // Mirza is already at the open door
    c.pan = L.s("l2") - 0.3; c.snap = L.s("l2") + 0.02;        // the camera glides to Kenan; he snaps the cape
    c.stop1 = L.w("l2", "Dvije") - 0.04; c.back1 = L.s("l4") + 0.1;
    c.hsit = L.s("l3") - 0.1;                                   // Haris drops into the chair
    /* 2. the garage, 2016: the roller door comes down over the shop ("2016" on it), rolls up on the garage */
    c.rollDn = L.e("l3") - 0.1; c.rollUp = L.w("l4", "garažu") - 0.55;
    c.fumble = L.w("l4", "prvog") - 0.02; c.catch = c.fumble + 0.46; c.two = L.s("l5") - 0.2; c.ask = L.w("l5", "Radio") - 0.02; c.close = L.s("l6") - 0.1;
    c.stop2 = L.e("l6") + 0.02; c.bz = L.e("l6") + 0.06; c.bzEnd = c.bz + 0.82; c.clump = c.bzEnd - 0.1;   // the stripe
    c.hide = L.s("l7") - 0.12; c.vec = L.s("l8") - 0.08; c.suit = L.s("l9") - 0.1;
    /* 3. matura */
    c.mat = L.s("l10") - 0.16; c.back2 = L.s("l10") - 0.02;
    c.capOff = L.w("l10", "kapu") + 0.05; c.flash = L.e("l10") + 0.22; c.laugh = c.flash + 0.02; c.photo = c.flash + 0.12;
    /* 4. seven days */
    c.shut = L.s("l11") + 0.22;
    c.steps = [0.3, 0.52, 0.74].map((d) => c.shut + d); c.knocks = [0.0, 0.17, 0.34].map((d) => L.e("l11") + d);
    c.lift = L.s("l12") - 0.12; c.msit = L.w("l12", "Gore") - 0.1;
    c.lower = L.s("l13") + 0.1; c.take = L.w("l13", "Jedini") - 0.1; c.broom = c.take - 0.06;
    /* 5. one move: garage → rented room → Brko Barber */
    c.ride = L.s("l14") - 0.05; c.rideEnd = L.e("l14") + 0.02;
    c.swap = L.s("l15") - 0.16;                                 // the cape flies up and lands: Haris is in the chair
    /* 6. the app (Kenan) */
    c.phUp = L.w("l16", "Čeiro") - 0.32; c.tapIcon = L.w("l16", "Čeiro") + 0.12; c.tapAdd = L.w("l16", "klijenti") + 0.12;
    c.type = L.w("l16", "Mirza") - 0.06; c.tapFree = L.w("l16", "besplatno") + 0.1; c.tapSave = L.e("l16") + 0.02; c.row = c.tapSave + 0.04;
    c.tapsK = [c.tapIcon, c.tapAdd, c.tapFree, c.tapSave];
    /* 7. the app (Mirza) */
    c.cafe = L.s("l17") + 0.76; c.forYou = L.w("l17", "piše") - 0.05;
    c.hand = L.w("l18", "zaslužio") - 0.35;
    c.tapNext1 = L.s("l18") + 0.5; c.tapNext2 = c.tapNext1 + 0.46; c.pull = L.w("l18", "zaslužio") + 0.08; c.tapBook = c.pull + 0.34; c.done = c.tapBook + 0.04;
    c.pushK = c.type - 0.08; c.pushM = c.cafe + 0.2;             // the camera pushes in on the key rows (set + hand + phone together)
    c.tapsM = [c.tapNext1, c.tapNext2, c.tapBook];
    /* 8. Mirza's next visit: the opening all over again, but now Haris gives the answer */
    c.shop2 = L.s("l19") - 0.32; c.again = c.shop2 + 0.2;        // c.again = the clock of the opening shot restarts (Mirza in the door, the leaf)
    c.turn3 = L.s("l20") - 0.22; c.stop3 = L.w("l20", "Dvije") - 0.04; c.back3 = L.e("l20") + 0.34;
    c.cta = L.s("cta") + 0.1; c.filmEnd = L.e("cta") + 0.6; c.brand = c.filmEnd; c.endCard = c.cta;
    return c;
  },
  /* [cue, file, offset, volume, peak, maxDur]: one real sound per event */
  sfx: [
    ["bell", "door-bell.mp3", 0, 0.4, 0, 0.7],
    ["snap", "assets/sfx/dl/cape.wav", 0, 0.8, 0, 0.5],
    ["rollDn", "assets/sfx/dl/garage.wav", 0, 0.55, 0, 0.5], ["rollUp", "assets/sfx/dl/garage.wav", 0, 0.6, 0, 0.9],
    ["bz", "clipper-on.wav", 0, 0.9, 0, "bzEnd"], ["clump", "flap-light.wav", 0.12, 0.8, 0, 0.5],
    ["catch", "flap-light.wav", 0.12, 0.5, 0, 0.3], ["broom", "thud.wav", 0, 0.35, 0, 0.4], ["flash", "shutter.wav", 0, 1.0, 0, 0.3], ["laugh", "assets/sfx/laugh-short.wav", 0, 1.8, 0, 1.5],
    ["lift", "assets/sfx/dl/garage.wav", 0, 0.5, 0, 0.8],
    ["swap", "assets/sfx/dl/cape.wav", 0, 0.7, 0, 0.5],
    ["done", "chime.mp3", 0, 0.35, 0, 1.0],
    ["again", "door-bell.mp3", 0, 0.4, 0, 0.7],
  ],
  sfxLists: [["steps", "assets/sfx/dl/step.wav", 0.45, 0.0], ["knocks", "assets/sfx/dl/knock.wav", 0.9, 0.0], ["tapsK", "click-soft.mp3", 0.35, 0.0], ["tapsM", "click-soft.mp3", 0.35, 0.0]],
});
