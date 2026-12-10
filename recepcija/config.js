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
  // v6: the owner's ElevenLabs take (Boris, one take, snimak/tts/full.mp3 split by tools/split-take.mjs; words: local Whisper
  // large-v3, hand-checked against a spectrogram). The edge stand-in was: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+15%" }
  voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", oneLevel: true },

  /* THE SCRIPT. One short line per beat, at the voice's natural speed: never a per-line rate/tempo to cram a line
     (owner: "less words instead of making it weirdly fast"). Captions are built from `say`, one word at a time; the last
     word (Chairo) is green. gap 0.05 = the next line starts 0.05 s after this one's trimmed tail (no waiting, ever). */
  /* per-speaker stand-ins: the client's "Konačno." is a different male voice (hr-HR Srećko; one word, same in bs/hr) */
  voices: { client: { id: "hr-HR-SreckoNeural", rate: "+0%" } },
  vo: [
    { id: "v01", gap: 0.04, say: "Ti nisi frizer. Ti si recepcioner sa makazama." },
    // "fadea": the stand-in reads it as written; speak = "fejda" (same letter count, so caption/cue indexes still line up)
    { id: "v02", gap: 0.05, say: "A iza tebe čovjek sa pola fadea čeka dvadeset minuta.", speak: "A iza tebe čovjek sa pola fejda čeka dvadeset minuta." },
    { id: "v03", gap: 0.05, say: "Javljaš se na telefon, odgovaraš na poruke," },
    { id: "v04", gap: 0.02, say: "zoveš Mirzu da ne zaboravi, pomjeraš Senada na šest." },
    { id: "v04b", gap: 0.04, say: "Pa ti se klijent iznervirao i otišao." },
    { id: "v05", gap: 0.04, say: "Pa si otpustio recepcionera." },
    { id: "v06", gap: 0.05, say: "Sad klijent sam bira slobodno vrijeme i zakaže." },
    { id: "v07", gap: 0.05, say: "Dan prije mu stigne podsjetnik." },
    { id: "v08", gap: 0.05, say: "A ako ne može, pomjeri termin iz aplikacije." },
    // v4: v09 "A čovjek sa pola fadea?" + v10 "Konačno." removed (owner: the half-fade callback made no sense)
    // v5: the story closes on Mirza (owner: "ends too soon and sudden"): he comes in at 18:30 and sits in the chair
    { id: "v09n", gap: 0.05, say: "I u pola sedam sjedne tačno na svoje vrijeme." },
    { id: "v11", gap: 0.05, say: "Ti si opet frizer." },
  ],
  /* no gaps (owner v5: "fully dynamic, no stopping"): each line trimmed to its real signal (−40 dBFS, 0.02 s head, 0.05 s
     tail); any pause inside a line over 0.15 s is cut down to 0.13 s, in the silence only. Applies to TTS AND recordings. */
  /* SPEED: the whole film (voice, picture, music, sfx) runs this much faster, as one setting (STYLE.md §SPEED). The voice
     is laid out at its natural speed (the story clock); tools/build.mjs time-stretches the finished mix (atempo, pitch kept)
     and lib/kit.js K.publish() plays the timeline at this timeScale. Cues stay on the story clock. 1 = off.
     telefon-zvoni r2 ran at 1.05 (owner: "a bit faster"); the house default is 1.025 (ne-dodje r4). */
  speed: 1.025,
  // v6 (real take): trim each line to its signal only; no pause inside a sentence is cut (maxPause high), the take keeps its delivery
  squeeze: { thr: -40, maxPause: 9, keep: 0.13, head: 0.02, tail: 0.05 },
  maxLength: 45,
  endHold: 0,
  endSeconds: 0,

  /* MUSIC: the story-shaped synth bed (tools/build.mjs `arc`, from preko-puta): busy and stressed under v01–v04 (it gets
     busier with every chore), a hard stop + hit on "otpustio", the clean groove lifts when the app takes over (v06), the
     biggest bar on the payoff "Ti si opet frizer" and under the CTA. Energetic, never chill (memory). */
  music: { synth: true, arc: true, bpm: 118, volume: 0.32 },

  /* CUES: every picture/sound moment, from the voice. L.s(id) start · L.e(id) end · L.w(id, "word") that word's first letter.
     Never type seconds into lib/film.js; add a cue here. No measured opening here: frame 0 is the reception, already busy. */
  cues: (L) => {
    const c = {};
    const W = (id, w) => L.w(id, w);
    c.chase = 0.16; // the sign's marquee bulbs (the end wide)
    // v01 "Ti nisi frizer. Ti si recepcioner sa makazama.": frame 0 = Kenan behind the reception desk, headset, phone at the
    // ear, scissors up, the "Brko Barber, izvolite!" bubble; his scissors hand slaps the desk bell (ding) on frame 1; on
    // "recepcioner" the push in on the headset + scissors
    c.bell1 = 0.04;
    c.bubOut1 = W("v01", "Ti si") - 0.05;
    c.push1 = W("v01", "recepcioner") - 0.06;
    // v02 "A iza tebe čovjek sa pola fadea čeka dvadeset minuta.": RE-HOOK, whip to the chair: the half-fade client, arms
    // crossed, glaring; the wall clock spins 20 minutes on "čeka dvadeset minuta"
    c.whip2 = L.s("v02") - 0.16;
    c.glare2 = W("v02", "čovjek");
    c.spin2 = W("v02", "čeka") - 0.05;
    c.spin2e = Math.max(L.e("v02") - 0.05, c.spin2 + 0.9);
    // v03 "Javljaš se na telefon, odgovaraš na poruke,": whip back to the desk; the phone rings (shakes), to the ear;
    // on "odgovaraš" both hands on the phone, two DM bubbles pop over it
    c.whip3 = L.s("v03") - 0.16;
    c.ring3 = L.s("v03") + 0.02;
    c.ear3 = W("v03", "telefon") - 0.1;
    c.dm3 = W("v03", "odgovaraš") - 0.05;
    c.dm3b = W("v03", "poruke") - 0.05;
    // v04 "zoveš Mirzu da ne zaboravi, pomjeraš Senada na šest.": whip to Mirza at home answering (phone at his ear, Kenan's
    // bubble from it); whip back: the sveska on the desk, Senad 17:30 struck through, 18:00 written; the client taps his watch
    c.whip4 = L.s("v04") - 0.16;
    c.mRing4 = L.s("v04") + 0.05;
    c.mBub4 = W("v04", "Mirzu") + 0.05;
    c.whip4b = Math.max(W("v04", "pomjeraš") - 0.16, c.whip4 + 1.05);
    c.strike4 = W("v04", "Senada");
    c.write4 = W("v04", "šest") - 0.05;
    c.watch4 = Math.max(c.whip4b + 0.4, W("v04", "na šest") - 0.2);
    // v04b (v3) "Pa ti se klijent iznervirao i otišao.": the chair + the door: the half-fade client gets up, pulls the cape
    // off, walks to the door, opens it and goes out; it shuts behind him
    c.whipX = L.s("v04b") - 0.16;
    c.upX = Math.max(W("v04b", "iznervirao") - 0.1, c.whipX + 0.3);
    c.capeX = c.upX + 0.08;
    c.walkX = c.upX + 0.3;
    c.doorX = c.walkX + 0.32;
    c.inX = c.walkX + 0.5;
    c.shutX = Math.max(W("v04b", "otišao") + 0.05, c.inX + 0.3);
    // v05 "Pa si otpustio recepcionera.": the pull to the shop wide; on "otpustio" a cardboard box lands on the desk, the
    // headset, the bell and the vest fly into it (one hit, the music stops); on "recepcionera" he shoves the desk out of the
    // shop and it rolls off down the street (the camera holds the shop: v3, no follow right)
    c.wide5 = Math.max(L.s("v05") - 0.12, c.shutX + 0.3);
    c.box5 = L.s("v05") + 0.02;
    c.fire5 = W("v05", "otpustio") + 0.05;
    c.shove5 = Math.max(W("v05", "recepcionera") - 0.05, c.fire5 + 0.45);
    c.roll5 = c.shove5 + 0.15;
    // v06 "Sad klijent sam bira slobodno vrijeme i zakaže.": THE TURN. v5: one smooth move left from the shop into Mirza's room,
    // over his shoulder (the room slides in with the world, in lockstep): the back of his head, his left arm, his phone in his
    // hand (ONE phone, owner v4 "fix the two phones"): Kenan → Fade → Petak, 17:00 → Zakazano
    c.whip6 = L.s("v06") - 0.2;
    c.phone6 = c.whip6 + 0.36;
    c.tapB6 = c.phone6 + 0.5;
    c.svc6 = c.tapB6 + 0.28;
    c.tapS6 = c.tapB6 + 0.58;
    c.free6 = c.tapS6 + 0.25;
    c.tapZ6 = Math.max(W("v06", "zakaže") - 0.12, c.free6 + 0.3);
    c.done6 = c.tapZ6 + 0.16;
    // v07 "Dan prije mu stigne podsjetnik.": the same room, the evening comes in (the window goes dusk, the room dims, the lamp
    // clicks on) while his phone dips and comes back up on the lock screen, "Sutra imaš termin"
    c.eve7 = Math.max(L.s("v07") - 0.05, c.done6 + 0.8);   // Zakazano held ≥ ~1 s (with the dip)
    c.lamp7 = c.eve7 + 0.3;
    c.ban7m = Math.max(W("v07", "stigne") - 0.05, c.eve7 + 0.6);
    // v08 "A ako ne može, pomjeri termin iz aplikacije.": the same shot: Mirza taps the reminder, his booking opens → Pomjeri → 18:30
    c.tapN8 = Math.max(L.s("v08") + 0.1, c.ban7m + 0.9);   // the tap lands on the banner while it is still up (≥ 1.0 s with app8)
    c.app8 = c.tapN8 + 0.12;
    c.tapP8 = Math.max(W("v08", "pomjeri") - 0.05, c.app8 + 0.35);
    c.new8 = c.tapP8 + 0.22;
    // v09n (v5) "I u pola sedam sjedne tačno na svoje vrijeme.": one smooth move right from his room to the shop (the room slides
    // out in lockstep): the wall clock spins to 18:30 on "pola sedam"; the door opens, Mirza steps in through it, walks to the
    // chair and sits ("sjedne"); Kenan swings a fresh (charcoal) cape onto him on "tačno"
    // v6 (owner: arrival too rushed, and the 18:30 held ~1.4 s): the shop shot starts as soon as the 18:30 stripe has passed,
    // and the arrival runs across the whole line: the clock lands on 18:30 on "pola", the door opens with it, he steps in,
    // walks to the chair at a natural pace, sits; the cape lands on "svoje"; the pull back stays on "Ti si"
    c.slide9 = Math.max(c.new8 + 0.75, L.s("v09n") - 0.8);
    c.tick9 = Math.max(c.slide9 + 0.5, W("v09n", "pola") - 0.45);   // the hands land on 18:30 with "pola"
    c.door9 = c.tick9 + 0.35;                                        // the door opens as the clock lands
    c.out9 = c.door9 + 0.22;                                         // he steps in through it
    c.walk9 = c.out9 + 0.25;
    c.sit9 = Math.max(c.walk9 + 0.75, W("v09n", "tačno") - 0.05);   // one walk to the chair (≥ 0.75 s), he sits on "tačno"
    c.cape9 = Math.max(c.sit9 + 0.38, W("v09n", "svoje") - 0.1);
    // v11 "Ti si opet frizer.": the pull back to the wide street: Kenan cutting MIRZA, the desk down the street; the camera keeps
    // pulling back slowly; after the line Mirza checks the fresh cut and nods (sparkle) while Kenan keeps cutting
    c.wide11 = Math.max(L.s("v11") - 0.1, c.cape9 + 0.45);
    c.nod11 = L.e("v11") + 0.05;
    /* END: the glass quick CTA (preko-puta, lib/cta.js quick + glass, no wordmark) over the still-playing last scene */
    c.card = L.e("v11") + 0.75;   // v5: the wide breathes (the nod) before the CTA comes in over it
    c.cta = c.card;
    c.ctaType = c.cta + 0.08;
    c.ctaAll = c.cta + 0.22;
    c.filmEnd = c.card + 2.9;
    // the music's closing hit (tools/build.mjs): the last beat that leaves ≥ 1.3 s to ring out
    c.musicFin = c.filmEnd - 1.3;
    return c;
  },

  /* SOUND: [cue, file in assets/sfx, offset, volume, peak (s into the file), maxDur?]. One sound per beat, never stacked.
     bell-ding.wav = Freesound 221515 (AlaskaRobotics, CC0), cut raw; ring.wav from poziv. */
  sfx: [
    ["bell1", "bell-ding.wav", 0, 0.5, 0.0],
    ["push1", "whoosh-short.mp3", 0.12, 0.38, 0.162],
    ["whip2", "whoosh-short.mp3", 0.1, 0.45, 0.162],
    ["spin2", "tick.wav", 0, 0.4, 0],
    ["whip3", "whoosh-short.mp3", 0.1, 0.42, 0.162],
    ["ring3", "ring.wav", 0, 0.32, 0.0],
    ["dm3", "pop.mp3", 0, 0.4, 0.12],
    ["dm3b", "pop.mp3", 0, 0.4, 0.12],
    ["whip4", "whoosh-short.mp3", 0.1, 0.42, 0.162],
    ["whip4b", "whoosh-short.mp3", 0.1, 0.42, 0.162],
    ["strike4", "pencil-x1.wav", 0, 0.3, 0.0],
    ["write4", "pencil-draw.wav", 0, 0.28, 0.0, 0.5],
    ["whipX", "whoosh-short.mp3", 0.1, 0.42, 0.162],
    ["capeX", "flap-short.wav", 0, 0.4, 0.0],
    ["doorX", "door-bell.mp3", 0, 0.32, 0.0, 0.8],
    ["shutX", "thud.wav", 0, 0.3, 0.02],
    ["wide5", "whoosh-short.mp3", 0.1, 0.35, 0.162],
    ["box5", "thud.wav", 0, 0.4, 0.02],
    ["fire5", "flap-light.wav", 0, 0.4, 0.05, 0.6],
    ["shove5", "bell-ding.wav", 0.1, 0.3, 0.0],
    ["roll5", "scrape.wav", 0, 0.28, 0.0, 0.9],
    ["whip6", "whoosh-short.mp3", 0.1, 0.45, 0.162],
    ["tapB6", "click-soft.mp3", 0, 0.45, 0.073],
    ["tapS6", "click-soft.mp3", 0, 0.45, 0.073],
    ["tapZ6", "click-soft.mp3", 0, 0.5, 0.073],
    ["done6", "sparkle.mp3", 0, 0.4, 0.1],
    ["ban7m", "notification.mp3", 0, 0.45, 0.05],
    ["tapN8", "click-soft.mp3", 0, 0.45, 0.073],
    ["tapP8", "click-soft.mp3", 0, 0.5, 0.073],
    ["lamp7", "click-soft.mp3", 0, 0.4, 0.073],
    ["slide9", "whoosh-short.mp3", 0.1, 0.45, 0.162],
    ["tick9", "tick.wav", 0, 0.4, 0],
    ["door9", "door-bell.mp3", 0, 0.32, 0.0, 0.8],
    ["cape9", "flap-short.wav", 0, 0.4, 0.0],
    ["wide11", "whoosh-short.mp3", 0.1, 0.3, 0.162],
    ["nod11", "sparkle.mp3", 0, 0.35, 0.1],
  ],
  ambience: [],
  sfxLists: [],

  bar: { icons: [], states: [] },

  /* THE CAST: [id, look, world x, z, visible at frame 0]. Kenan behind the reception desk (x 450); the half-fade client in
     the chair the whole film; Mirza at home on the sofa. */
  cast: [["kenan", "kenan", 450, 13, true], ["hf", "hf", 977, 16, true], ["mirzaH", "mirza", -890, 11, true]],
  // v5: capeM = Mirza's cape in the shop (charcoal, set in lib/film.js); Adnan is no longer in the film
  capes: ["capeH", "capeM"],
  // v5 (owner: "put the sofa inside"): Mirza's sofa stands in an indoor room (lib/world.js room()), not in front of a house
  room: true,
  looks: {
    // the half-fade client: the "fade" base + a long right side (World HAIR.half, see lib/film.js), teal shirt
    hf: { shirt: "#3FB0B0", hair: "fade", hairC: "#2a1d15", skin: "#E4AE84" },
  },

  /* LOOK + COPY (app truth: STYLE.md, _template/README.md §6) */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3", brand: "#7CE3A4" },
  sign: "BRKO BARBER",
  prices: { title: "CIJENE", rows: [["Fade", "15 KM"], ["Klasično", "12 KM"], ["Fade + brada", "20 KM"]] },
  bubble1: "Brko Barber, izvolite!",
  dms: [{ who: "Adnan", c: "#4A8BD6", text: "Imaš li u pet?" }, { who: "Edin", c: "#E7845A", text: "Koliko je fade?" }],
  mirzaCall: "U pet, ne zaboravi!",
  sveska: [["Mirza", "17:00"], ["Senad", "17:30", "18:00"], ["Adnan", "16:00"]],
  // Mirza's reminder (the evening before); v4: the barber-side pushes ("Novi termin", "Termin pomjeren") are removed
  lockM: { date: "Četvrtak, 22. oktobar", time: "20:00" },
  pushM: { title: "Sutra imaš termin", body: "Fade · Kenan, sutra u 17:00", time: "sada" },
  // v08 (v3): Mirza moves his own booking from the reminder, the same evening on his sofa: 17:00 → 18:30 (a free time)
  move: { hi: "Ćao Mirza", day: "Petak · 23. okt.", from: "17:00", to: "18:30", line: "Kenan · fade · 15 KM", status: "20:01" },
  /* END CTA: lib/cta.js quick + glass (preko-puta), no wordmark (noBrand), FRIZER a size down (one focal point) */
  cta: { mode: "comment", quick: true, glass: true, glassDark: 0.5, glassBlur: 14, ask: false, kicker: false, lines: { l1: "Napiši", l2: "u komentar" },
    url: "chairo.app", urlSize: 36, zIndex: 75, noBrand: true, bigSize: 200, chip: "i dobij aplikaciju besplatno",
    quickTop: { l1: 560, big: 668, l2: 900, chip: 1040, url: 1180 } },
  card: { name: "Chairo", url: "chairo.app", l1: "Napiši", word: "FRIZER", l2: "u komentar", chip: "besplatno za tvoj salon" },
  // v06: the real client booking flow (bsaas-app booking-flow-modal), Mirza on Tuesday, for Friday 17:00
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "14:10",
    barbers: [{ name: "Kenan", sub: "Fade, brada", next: "Danas u 18:30", look: "kenan" }],
    services: [
      { name: "Klasično", sub: "30 min", price: "12 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Fade + brada", sub: "45 min", price: "20 KM" },
    ],
    serviceStart: 0, servicePick: 1,
    barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 3 }, { label: "Brada" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Petak", sub: "23. oktobar", long: "Petak, 23. oktobar", phrase: ["u ", "petak"] },
      { label: "Subota", sub: "24. oktobar", long: "Subota, 24. oktobar", phrase: ["u ", "subotu"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["16:00", "17:00", "18:30", "19:00"],
    timesPick: ["17:00", "18:30", "19:00", "19:30"],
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
