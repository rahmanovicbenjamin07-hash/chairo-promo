/* config.js — THE source of truth for "Dvoboj u 17h" (ulica style, lead shape). Read STYLE.md first.
   Base: recepcija (the over-the-shoulder booking rig, the door, the glass quick CTA). The new piece is the STYLE BREAK:
   at 17:00 the shop clock becomes the town clock of a spaghetti-western main street (sepia, letterbox, whistle, toll,
   tumbleweed, the two clients' eyes, hands twitching over the revolvers in their holsters, the draw, cut before the shot), then the story carries on.

     npm run build   → speaks / cuts the voice, writes timing.js, mixes assets/audio/mix.wav */
window.Z = {
  voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", oneLevel: true },   // ElevenLabs eleven_v4, Ivan (jJ1MUnCKtrOI23TlUUHc), one take (take-v4a); v3 Boris = take2.mp3; stand-in was edge Goran +15%

  /* THE SCRIPT (second person, to the barber). Hook word for word from the owner's card. v02 comes in over the western
     after the toll + title have played (the break's own silence on purpose: gap 1.45). */
  vo: [
    { id: "v01", gap: 0.04, say: "Frizeru, dva klijenta, jedan termin. Sedamnaest nula nula." },
    { id: "v02", gap: 1.6, say: "Ko prvi sjedne, taj se šiša." },
    { id: "v03", gap: 1.45, say: "Pa si termine pisao u svesku. I prolio kafu po njoj." },
    { id: "v04", gap: 0.05, say: "Pa si ih pisao u telefon. Telefon se ugasio." },
    // "story": the stand-in reads it "stori" (same letter count, so caption/cue indexes still line up)
    { id: "v05", gap: 0.05, say: "Pa si slobodne termine stavio na story.", speak: "Pa si slobodne termine stavio na stori." },
    { id: "v06", gap: 0.05, say: "Javila se dvojica. Za isto vrijeme." },
    { id: "v07", gap: 0.05, say: "I opet obojica u pet. U jednoj stolici." },
    { id: "v08", gap: 0.05, say: "Pa si prešao na Chairo.", speak: "Pa si prešao na Čero." },
    { id: "v09", gap: 0.05, say: "Kad Mirza zakaže pet, to vrijeme nestane za sve ostale." },
    { id: "v10", gap: 0.05, say: "Senad vidi pola šest i sam ga uzme." },
    { id: "v11", gap: 0.1, say: "U pet sjedne samo Mirza." },
    { id: "v12", gap: 0.05, say: "A Senad dođe u pola šest. Na svoje vrijeme." },
  ],
  speed: 1.025,
  squeeze: { thr: -40, maxPause: 0.15, keep: 0.13, head: 0.02, tail: 0.05 },
  maxLength: 45,
  endHold: 0,
  endSeconds: 0,

  /* MUSIC (tools/build.mjs `western`): a tense, driving 120 BPM groove under the hook; at the break it STOPS for the
     western: the toll, wind, a whistled Morricone-style phrase over a twangy guitar and a slow "clip-clop"; back in the
     shop a galloping, busier-with-every-fix groove (boom-chicka bass, twang stabs); a hit on the re-hook; a clean lift for
     the app; at 17:30 the groove drops away and the whistle plays ONE soft last note; a light bed under the CTA. */
  music: { synth: true, western: true, shootout: { file: "assets/music/staza.mp3", from: 0, gain: 0.5 }, bpm: 120, volume: 0.32 },

  cues: (L) => {
    const c = {};
    const W = (id, w) => L.w(id, w);
    c.chase = 0.16;
    // v01 "Frizeru, dva klijenta, jedan termin. Sedamnaest nula nula." — frame 0: both men jammed in the doorway at once,
    // shoving; on "dva" they burst through into the shop; on "jedan" Kenan between them (?); on "Sedamnaest" the push into
    // the clock; on the second "nula" its minute hand clicks onto 12
    c.burst = W("v01", "dva") - 0.05;
    c.one = W("v01", "jedan") - 0.05;
    c.push17 = W("v01", "Sedamnaest") - 0.05;
    c.tick17 = Math.max(W("v01", "nula nula") + 0.2, c.push17 + 0.45);
    // THE BREAK. brk: the clock face dissolves into the town clock (sepia, letterbox bars slide in), the TOLL
    c.brk = Math.max(L.e("v01") + 0.02, c.tick17 + 0.3);
    c.title = c.brk + 0.42;            // "DVOBOJ U 17h" slams into the lower bar
    c.weed = c.brk + 0.25;             // tumbleweed rolls across
    c.eyes = Math.max(c.brk + 1.4, L.s("v02") - 0.25);
    c.capOn = W("v02", "Ko") + 0.01;  // the eye strips (≥ 1.2 s on the wide)
    c.squint = c.eyes + 0.45;
    c.hands = Math.max(c.eyes + 1.05, W("v02", "taj") - 0.12);
    c.twitch = c.hands + 0.2;
    c.draw = Math.max(c.hands + 0.85, L.e("v02") + 0.02);  // both DRAW: the revolvers come out of the holsters
    c.grab = c.draw - 0.2;             // the hands close on the grips
    c.aim = c.draw + 0.1;              // the aim shot: two arms swing up from the edges, barrels at each other
    c.cock = c.aim + 0.4;              // the hammers click back (Mirza, then Senad)
    c.trig = c.aim + 0.8;           // fingers tighten on the triggers…
    c.back = c.aim + 1.0;              // …and we cut away before the shot: slide back to the shop (colour returns)
    c.shot = c.back + 0.02;            // the gunshot, behind the narrator
    c.rek = c.back + 0.3;              // "Rekao si u pet!" / "I meni!"
    // v03 "Pa si termine pisao u svesku. I prolio kafu po njoj." — the counter: the sveska, Mirza 17:00 written; the cup tips,
    // coffee floods the page; on "njoj" Senad gets written into the brown blob at 17:00 again
    c.whip3 = Math.max(W("v03", "svesku") - 0.4, c.rek + 0.85);
    c.write3 = c.whip3 + 0.36;
    c.spill3 = W("v03", "prolio") - 0.05;
    c.flood3 = c.spill3 + 0.18;
    c.write3b = Math.max(W("v03", "njoj") - 0.1, c.flood3 + 0.4);
    // v04 "Pa si ih pisao u telefon. Telefon se ugasio." — Kenan's phone up big in his hand: notes "17:00 Mirza", 1 % red;
    // on "ugasio" the screen dies (black, empty battery)
    c.whip4 = L.s("v04") - 0.16;
    c.type4 = W("v04", "telefon") - 0.1;
    c.low4 = W("v04", "Telefon se") - 0.05;
    c.die4 = W("v04", "ugasio");
    // v05 "Pa si slobodne termine stavio na story." — a story card pops beside him: SLOBODNO DANAS 17:00
    c.whip5 = L.s("v05") - 0.16;
    c.story5 = W("v05", "slobodne");
    c.slot5 = W("v05", "story") - 0.05;
    // v06 "Javila se dvojica. Za isto vrijeme." — two DM replies at once: "Uzimam 17h!" (Mirza) + "Moje 17h!" (Senad)
    c.dm6a = W("v06", "dvojica") - 0.05;
    c.dm6b = c.dm6a + 0.12;
    c.same6 = W("v06", "isto") - 0.05;
    // v07 RE-HOOK "I opet obojica u pet. U jednoj stolici." — whip to the chair: both sit in it at once, shoving; Kenan
    // holds his head
    c.whip7 = L.s("v07") - 0.16;
    c.sit7 = W("v07", "obojica") - 0.05;
    c.shove7 = W("v07", "jednoj") - 0.05;
    // v08 "Pa si prešao na Chairo." — THE TURN: one smooth move left into Senad's room, over his shoulder, his phone in hand
    c.whip8 = L.s("v08") - 0.2;
    c.phone8 = c.whip8 + 0.36;
    c.tapB8 = Math.max(W("v08", "Chairo") + 0.1, c.phone8 + 0.45);
    c.svc8 = c.tapB8 + 0.28;
    c.tapS8 = c.tapB8 + 0.6;
    // v09 "Kad Mirza zakaže pet, to vrijeme nestane za sve ostale." — the time step: 17:00 in the band; on "nestane" the 17:00
    // row vanishes and 17:30 rolls up into the band
    c.time9 = c.tapS8 + 0.06;
    c.mark9 = W("v09", "pet") - 0.05;        // the white stripe over 17:00
    c.gone9 = W("v09", "nestane") - 0.05;
    // v10 "Senad vidi pola šest i sam ga uzme." — the stripe over 17:30; Zakaži on "uzme" → Zakazano
    c.see10 = W("v10", "pola") - 0.05;
    c.tapZ10 = Math.max(W("v10", "uzme") - 0.12, c.see10 + 0.45);
    c.done10 = c.tapZ10 + 0.16;
    // v11 "U pet sjedne samo Mirza." — one smooth move right into the shop: the clock on 17:00, the door opens, ONLY Mirza
    // walks in and sits; the cape
    c.slide11 = Math.max(c.done10 + 1.0, L.s("v11") - 0.45);
    c.door11 = Math.max(c.slide11 + 0.45, W("v11", "pet") - 0.1);
    c.in11 = c.door11 + 0.2;
    c.walk11 = c.in11 + 0.22;
    c.sit11 = Math.max(c.walk11 + 0.7, W("v11", "Mirza") - 0.05);
    c.cape11 = c.sit11 + 0.32;
    // v12 "A Senad dođe u pola šest. Na svoje vrijeme." — Kenan cuts; the clock spins to 17:30; the door opens and Senad
    // strolls in on his own time (his cowboy hat from the western), tips it; Mirza in the chair nods; the whistle's last note
    c.spin12 = Math.max(c.cape11 + 0.25, L.s("v12") - 0.1);
    c.spin12e = c.spin12 + 0.6;
    c.door12 = Math.max(W("v12", "pola") - 0.15, c.spin12e - 0.05);
    c.in12 = c.door12 + 0.2;
    c.walk12 = c.in12 + 0.22;
    c.whistle = c.in12 + 0.05;               // the music's soft last whistle note (tools/build.mjs)
    c.tip12 = Math.max(W("v12", "svoje") - 0.1, c.walk12 + 0.7);
    c.nod12 = c.tip12 + 0.1;
    c.wide12 = Math.max(L.e("v12") + 0.1, c.tip12 + 0.45);
    /* END: the glass quick CTA over the still-playing shop */
    c.card = c.wide12 + 0.55;
    c.cta = c.card;
    c.ctaType = c.cta + 0.08;
    c.ctaAll = c.cta + 0.22;
    c.filmEnd = c.card + 2.9;
    c.musicFin = c.filmEnd - 1.3;
    return c;
  },

  /* SOUND: [cue, file in assets/sfx, offset, volume, peak (s into the file), maxDur?]. One sound per beat.
     dl/ = Freesound CC0 previews (licences in REVIEW.md): toll.wav (73678), tumble-wind.wav (666249), spurs.wav (400593),
     spill.wav (319418). bell-ding.wav = Freesound 221515 (CC0, from recepcija). */
  sfx: [
    ["burst", "thud.wav", 0, 0.32, 0.02],
    ["one", "pop.mp3", 0, 0.35, 0.12],
    ["push17", "whoosh-short.mp3", 0.1, 0.4, 0.162],
    ["tick17", "tick.wav", 0, 0.55, 0],
    ["brk", "toll.wav", 0, 0.75, 0.15],
    ["brk", "tumble-wind.wav", 0.05, 0.5, 0, 3.4],
    ["title", "thud.wav", 0, 0.35, 0.02],
    ["eyes", "spurs.wav", 0, 0.45, 0.1, 1.0],
    ["draw", "whoosh-short.mp3", 0.06, 0.5, 0.162],
    ["cock", "cock.wav", 0, 0.7, 0.05],
    ["shot", "shot.wav", 0, 0.55, 0],
    ["rek", "pop.mp3", 0, 0.35, 0.12],
    ["whip3", "whoosh-short.mp3", 0.1, 0.42, 0.162],
    ["write3", "pencil-draw.wav", 0, 0.28, 0.0, 0.45],
    ["spill3", "spill.wav", 0, 0.7, 0.3],
    ["write3b", "pencil-draw.wav", 0, 0.28, 0.0, 0.45],
    ["whip4", "whoosh-short.mp3", 0.1, 0.42, 0.162],
    ["type4", "key-press.mp3", 0, 0.3, 0.0],
    ["low4", "tick.wav", 0, 0.3, 0],
    ["die4", "thud.wav", 0, 0.3, 0.02],
    ["whip5", "whoosh-short.mp3", 0.1, 0.42, 0.162],
    ["story5", "pop.mp3", 0, 0.38, 0.12],
    ["dm6a", "notification.mp3", 0, 0.32, 0.05],
    ["same6", "pop.mp3", 0, 0.35, 0.12],
    ["whip7", "whoosh-short.mp3", 0.1, 0.45, 0.162],
    ["sit7", "flap-light.wav", 0, 0.4, 0.05, 0.6],
    ["shove7", "thud.wav", 0, 0.38, 0.02],
    ["whip8", "whoosh-short.mp3", 0.1, 0.45, 0.162],
    ["tapB8", "click-soft.mp3", 0, 0.45, 0.073],
    ["tapS8", "click-soft.mp3", 0, 0.45, 0.073],
    ["gone9", "flip-a.mp3", 0, 0.35, 0.0],
    ["tapZ10", "click-soft.mp3", 0, 0.5, 0.073],
    ["done10", "sparkle.mp3", 0, 0.4, 0.1],
    ["slide11", "whoosh-short.mp3", 0.1, 0.45, 0.162],
    ["door11", "door-bell.mp3", 0, 0.3, 0.0, 0.8],
    ["cape11", "flap-short.wav", 0, 0.4, 0.0],
    ["spin12", "tick.wav", 0, 0.4, 0],
    ["door12", "door-bell.mp3", 0, 0.3, 0.0, 0.8],
    ["wide12", "whoosh-short.mp3", 0.1, 0.3, 0.162],
  ],
  ambience: [],
  sfxLists: [],

  bar: { icons: [], states: [] },

  /* THE CAST: Kenan behind the chair; Mirza + Senad jammed in the doorway at frame 0 (lib/film.js places them). */
  cast: [["kenan", "kenan", 780, 19, true], ["mirza", "mirza", 1230, 10, true], ["senad", "senad", 1280, 10, true]],
  capes: ["capeM"],
  room: true,

  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3", brand: "#7CE3A4" },
  sign: "BRKO BARBER",
  prices: { title: "CIJENE", rows: [["Fade", "15 KM"], ["Klasično", "12 KM"], ["Fade + brada", "20 KM"]] },
  west: { title: "DVOBOJ U 17h", town: ["ŠERIF", "POŠTA", "BRKO BARBER", "HOTEL"] },
  rek: ["Rekao si u pet!", "I meni!"],
  sveska: [["Mirza", "17:00"], ["Senad", "17:00"]],
  notes: { title: "Termini", rows: [["17:00", "Mirza"]], battery: "1%" },
  story: { shop: "Brko Barber", l1: "SLOBODNO", l2: "DANAS", time: "17:00" },
  dms: [{ who: "Mirza", c: "#F08A3C", text: "Uzimam 17h!" }, { who: "Senad", c: "#8E5BD0", text: "Moje 17h!" }],

  cta: { mode: "comment", quick: true, glass: true, glassDark: 0.5, glassBlur: 14, ask: false, kicker: false, lines: { l1: "Napiši", l2: "u komentar" },
    url: "chairo.app", urlSize: 36, zIndex: 75, noBrand: true, bigSize: 200, chip: "i dobij aplikaciju besplatno",
    quickTop: { l1: 560, big: 668, l2: 900, chip: 1040, url: 1180 } },
  card: { name: "Chairo", url: "chairo.app", l1: "Napiši", word: "FRIZER", l2: "u komentar", chip: "besplatno za tvoj salon" },
  // v08–v10: the real client booking flow (bsaas-app booking-flow-modal), Senad, today: 17:00 is taken while he looks → 17:30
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
      { label: "Danas", sub: "23. oktobar", long: "Petak, 23. oktobar", phrase: ["", "danas"] },
      { label: "Sutra", sub: "24. oktobar", long: "Subota, 24. oktobar", phrase: ["", "sutra"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["17:00", "17:30", "18:00", "18:30"],
    timesPick: ["17:00", "17:30", "18:00", "18:30"],
    timePick: 1,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Kenan", " mi radi", "fade", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Petak, 23. oktobar"], ["Vrijeme", "17:30 – 18:00"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Brko Barber", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
