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
  // voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+15%" },   // the stand-in (r1–r2)
  voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", oneLevel: true }, // r3: the owner's ElevenLabs v3 one-take, split

  /* THE SCRIPT. One short line per beat, at the voice's natural speed: never a per-line rate/tempo to cram a line
     (owner: "less words instead of making it weirdly fast"). Captions are built from `say`, one word at a time; the last
     word (Chairo) is green. gap 0.05 = the next line starts 0.05 s after this one's trimmed tail (no waiting, ever). */
  vo: [
    { id: "v01", gap: 0.04, say: "Otvorio si frizerski salon." },
    { id: "v02", gap: 0.05, say: "Klijenti te zovu da zakažu." },
    { id: "v03", gap: 0.05, say: "Javljaš se usred šišanja, a mušterija čeka." },
    { id: "v04", gap: 0.05, say: "Pa si prestao da se javljaš." },
    { id: "v05", gap: 0.05, say: "Propuštaš pozive, gubiš mušterije." },
    { id: "v06", gap: 0.05, say: "Pa si prešao na poruke." },
    { id: "v07", gap: 0.05, say: "Za jedan termin dopisuješ se deset minuta." },
    { id: "v08", gap: 0.05, say: "Pa si slobodne termine stavio na story." },
    { id: "v09", gap: 0.05, say: "Dvojica uzmu isti termin." },
    { id: "v10", gap: 0.05, say: "Pa si napravio da klijent sam vidi slobodne termine." },
    { id: "v11", gap: 0.05, say: "I sam zakaže." },
    { id: "v12", gap: 0.05, say: "Tebi samo stigne notifikacija." },
    { id: "v13", gap: 0.05, say: "A ti mirno šišaš dalje." },
    { id: "v14", gap: 0.05, say: "Čestitam, upravo si napravio Chairo." },
  ],
  /* no gaps (owner v5: "fully dynamic, no stopping"): each line trimmed to its real signal (−40 dBFS, 0.02 s head, 0.05 s
     tail); any pause inside a line over 0.15 s is cut down to 0.13 s, in the silence only. Applies to TTS AND recordings. */
  /* SPEED: the whole film (voice, picture, music, sfx) runs this much faster, as one setting. The voice is laid out at its
     natural speed (the story clock); tools/build.mjs time-stretches the finished mix (atempo, pitch kept) and lib/kit.js
     K.publish() plays the timeline at this timeScale. Cues stay on the story clock. 1 = off. Owner r2: "1.05x, a bit faster". */
  speed: 1.025,
  squeeze: { thr: -40, maxPause: 0.15, keep: 0.13, head: 0.02, tail: 0.05 },
  maxLength: 60,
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

    /* ---- 2+. THE STORY: phone → messages → story → Chairo. Every beat ON its word. ---- */
    // v01 tail: the first client walks in during the push and sits; Senad waits on the couch (pops in with the props)
    c.c1walk = c.push1 + 0.08;
    c.c1sit = c.c1walk + 0.62;
    c.cut2 = c.c1sit + 0.12;
    // v02 "Klijenti te zovu da zakažu.": the phone on the counter rings
    c.ring2 = L.w("v02", "zovu");
    // v03 "Javljaš se usred šišanja, a mušterija čeka.": he answers mid-cut; the client turns, waits, looks at the clock; Senad sighs
    c.answer = L.w("v03", "Javljaš") - 0.04;
    c.turn3 = L.w("v03", "usred");
    c.clock3 = L.w("v03", "mušterija");
    c.sigh3 = L.w("v03", "čeka");
    // v04 "Pa si prestao da se javljaš.": phone back on the counter, he cuts on; it rings again, he ignores it; phone icon red
    c.hangup4 = L.w("v04", "prestao") - 0.12; // r3: the phone goes down on "prestao", then it rings again (ignored)
    c.ring4 = L.w("v04", "prestao") + 0.22;
    c.red4 = L.w("v04", "javljaš");
    // v05 "Propuštaš pozive, gubiš mušterije.": the phone rises with missed calls stacking; a caller outside hangs up, walks off
    c.cam5 = L.s("v05") - 0.12;
    c.phone5 = L.s("v05");
    c.barUp5 = c.phone5 - 0.45;
    c.miss = [0.3, 0.6, 0.92, 1.2, 1.5].map((d) => c.phone5 + d);
    c.miss[2] = Math.max(c.miss[2], L.w("v05", "pozive") + 0.05);
    c.miss[3] = Math.max(L.w("v05", "gubiš"), c.miss[2] + 0.2);
    c.miss[4] = Math.max(L.w("v05", "mušterije"), c.miss[3] + 0.2);
    c.hangup5 = L.w("v05", "pozive") + 0.1;   // r2: he hangs up early (red "call ended" badge), then turns and walks off on "gubiš"
    c.walk5 = L.w("v05", "gubiš") - 0.05;
    // v06 "Pa si prešao na poruke.": phone down; he texts between cuts; the first message floats up; chat icon
    c.drop6 = L.s("v06");
    c.barDown6 = c.drop6 + 0.2;
    c.text6 = L.w("v06", "prešao");
    c.chat6 = L.w("v06", "poruke");
    c.msg = [L.w("v06", "poruke"), L.w("v07", "jedan"), L.w("v07", "dopisuješ"), L.w("v07", "deset"), L.w("v07", "minuta") + 0.08];
    // v07 "Za jedan termin dopisuješ se deset minuta.": the clock runs 10 minutes, the client waits half-cut; chat red
    c.clock7 = L.s("v07");
    c.clock7e = L.e("v07");
    c.red7 = L.w("v07", "deset");
    // v08 "Pa si slobodne termine stavio na story.": the phone shows his story with today's free times
    c.cam8 = L.s("v08") - 0.12;
    c.phone8 = L.s("v08");
    c.barUp8 = c.phone8 - 0.45;
    c.story8 = L.w("v08", "slobodne");
    c.times8 = [L.w("v08", "termine"), L.w("v08", "termine") + 0.18, L.w("v08", "stavio")];
    c.icon8 = L.w("v08", "story");
    // v09 "Dvojica uzmu isti termin.": two clients come in at once, bump, both point at themselves: "17:00!"; he shrugs; story red
    c.drop9 = L.s("v09");
    c.barDown9 = c.drop9 + 0.2;
    c.come9 = L.s("v09") - 0.05;
    c.bump9 = L.w("v09", "uzmu") - 0.12;     // r2: a real shoulder bump (both knocked back with a hop + thud)
    c.say9 = Math.max(c.bump9 + 0.3, L.w("v09", "isti") - 0.12); // r3: "17:00!" × 2 on "isti", held to the whip
    c.step9 = c.bump9 + 0.35;                 // Kenan steps between them
    c.shrug9 = L.w("v09", "termin") + 0.05;
    // v10 "Pa si napravio da klijent sam vidi slobodne termine.": whip home; Mirza opens the real booking flow
    c.whip10 = L.s("v10") - 0.16;
    c.phone10 = L.s("v10") + 0.05;
    c.barUp10 = c.phone10 - 0.45;
    c.icon10 = L.w("v10", "klijent");
    // r2: the full flow: barber (swipe to Kenan) → Nastavi → service (Fade) → Nastavi → time drum → Zakaži.
    // r3 (the slower real take): each step readable: the service step ≥ ~0.9 s, every title line lands when its drum
    // settles, before the tap (2/3 "fade," at the service settle; 3/3 "danas u 17:00" ≥ 0.25 s before Zakaži)
    c.swipe10 = c.phone10 + 0.39;
    c.tap10 = Math.max(L.w("v10", "klijent") + 0.12, c.swipe10 + 0.54); // Nastavi → 2/3 service (after the swipe settles)
    c.svc10 = c.tap10 + 0.32;                 // the service drum rolls to Fade (step in at tap + 0.2)
    c.tapS10 = c.tap10 + 0.95;                // Nastavi → 3/3 day + time
    c.flick10 = c.tapS10 + 0.3;
    c.timeAt10 = c.flick10 + 0.52;            // the time drum settles on 17:00, the title reads "danas u 17:00"
    // v11 "I sam zakaže.": he taps Zakaži → Zakazano
    c.tap11 = Math.max(L.w("v11", "sam"), c.timeAt10 + 0.25);
    c.done11 = Math.max(L.w("v11", "zakaže"), c.tap11 + 0.18);
    // v12 "Tebi samo stigne notifikacija.": whip to the shop; Kenan's lock screen; the real "Novi termin" push lands on "notifikacija" (lib/notif.js); all icons green
    c.whip12 = L.s("v12") - 0.16;
    c.lock12 = L.s("v12") + 0.1;
    c.ban = L.w("v12", "notifikacija") - 0.05;
    c.bell = c.ban + 0.1;
    c.green12 = [0.3, 0.45, 0.6, 0.75].map((d) => c.bell + d);
    // v13 "A ti mirno šišaš dalje.": the phone drops after ≥ 1.0 s; calm cutting, the phone quiet
    c.go = Math.max(L.s("v13"), c.ban + 1.05);
    c.barDown = c.go + 0.2;
    c.cam13 = c.go + 0.02;
    // v14: one pull back to the street, the sign turns into Chairo on "Chairo"
    c.sign = L.w("v14", "Chairo") - 0.05;
    c.out = L.s("v14") + 0.05;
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
    ["c1sit", "flap-light.wav", 0, 0.3, 0.05, 0.6],
    ["cut2", "clipper.mp3", 0, 0.16, 0.0, 0.5],
    ["ring2", "buzz-0.42.wav", 0, 0.55, 0],
    ["answer", "click-soft.mp3", 0, 0.45, 0.073],
    ["ring4", "buzz-0.42.wav", 0, 0.55, 0],
    ["red4", "pop.mp3", 0, 0.3, 0.12],
    ["phone5", "click-soft.mp3", 0, 0.5, 0.073],
    ["hangup5", "pop.mp3", 0.04, 0.3, 0.12],
    ["walk5", "whoosh-short.mp3", 0.1, 0.25, 0.162],
    ["drop6", "whoosh-short.mp3", 0.35, 0.35, 0.162],
    ["clock7", "tick.wav", 0, 0.35, 0],
    ["red7", "pop.mp3", 0, 0.3, 0.12],
    ["phone8", "click-soft.mp3", 0, 0.5, 0.073],
    ["drop9", "whoosh-short.mp3", 0.35, 0.35, 0.162],
    ["bump9", "thud.wav", 0, 0.8, 0.02],
    ["tapS10", "click-soft.mp3", 0, 0.5, 0.073],
    ["whip10", "whoosh-short.mp3", 0.1, 0.5, 0.162],
    ["tap10", "click-soft.mp3", 0, 0.55, 0.073],
    ["tap11", "click-soft.mp3", 0, 0.55, 0.073],
    ["done11", "sparkle.mp3", 0, 0.3, 0.1],
    ["whip12", "whoosh-short.mp3", 0.1, 0.5, 0.162],
    ["ban", "notification.mp3", 0, 0.5, 0.05],
    ["bell", "haptic.wav", 0, 0.5, 0],
    ["go", "whoosh-short.mp3", 0.35, 0.4, 0.162],
    ["cam13", "clipper.mp3", 0.2, 0.18, 0.0, 0.9],
    ["out", "whoosh-short.mp3", 0.1, 0.35, 0.162],
    ["sign", "sparkle.mp3", 0, 0.4, 0.1],
    // the reference's own end-card tone (cut raw from its silent tail): every ulica film ends on it
    ["card", "assets/sfx/ref/end-tone.wav", 0, 0.75, 0.25],
    ["cardCta", "pop.mp3", 0, 0.38, 0.12],
  ],
  ambience: [],
  // one sound repeated at a list of cue times: [cue array name, file, volume, peak]
  sfxLists: [["miss", "haptic.wav", 0.32, 0], ["msg", "pop.mp3", 0.28, 0.12]],

  /* THE FEATURE BAR: one icon per idea, in story order (the first sits on the right). Icons: shop couch book phone time
     timer bell chat money repeat scissors star (lib/kit.js IC; add your own in bar.extraIcons). States: [icon, gold|red|grn, cue].
     gold = the barber tried it, red = it failed, grn = Chairo did it (✓). */
  bar: {
    icons: ["shop", "phone", "chat", "story", "time"],
    extraIcons: { story: '<circle cx="20" cy="20" r="13" stroke-dasharray="7 3.2"/><path d="M20 14.5 V25.5 M14.5 20 H25.5"/>' },
    states: [
      ["shop", "gold", "iconShop"],
      ["phone", "gold", "ring2"], ["phone", "red", "red4"],
      ["chat", "gold", "chat6"], ["chat", "red", "red7"],
      ["story", "gold", "icon8"], ["story", "red", "say9"],
      ["time", "grn", "icon10"],
    ],
  },

  /* THE CAST: [id, look, world x, z, visible at frame 0]. Looks: kenan c1 sage mirza senad adnan edin red (lib/kit.js LOOK;
     add more in `looks`). Kenan is always the barber at x 862. mirzaH = Mirza at home on the sofa (x −890). */
  cast: [["kenan", "kenan", 862, 13, true], ["c1", "c1", -260, 22, false], ["senad", "senad", 338, 20, false],
    ["caller", "red", 1560, 24, false], ["adnan", "adnan", -260, 23, false], ["edin", "edin", 1600, 23, false], ["mirzaH", "mirza", -890, 11, true]],
  counterPhone: true,
  capes: ["cape1"], // one cape per client who sits in the chair (the v5 cape: off-white, no outlines)
  looks: {},

  /* LOOK + COPY (app truth: STYLE.md) */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3", brand: "#7CE3A4" },
  sign: "BRKO BARBER",
  prices: { title: "CIJENE", rows: [["Fade", "15 KM"], ["Klasično", "12 KM"], ["Fade + brada", "20 KM"]] },
  // notebook: null,   // set rows like [["Mirza", "17:00"], …] (+ booked: [...]) to build the handwritten notebook in the shop
  app: { status: "16:20", lockDate: "Petak, 23. oktobar" },
  missed: { title: "Propušteni poziv", who: ["Edin", "+387 61 482 913", "Tarik", "Dino", "Faruk"] },
  story: { user: "brkobarber", ago: "sada", title: "Slobodno danas", times: ["14:00", "15:30", "17:00"], reply: "Pošalji poruku" },
  chat: [["in", "Imaš li u pet?"], ["out", "U pet ne, može šest?"], ["in", "Šest ne mogu…"], ["out", "A sedam?"], ["in", "A sutra?"]],
  say9: "17:00!",
  push: { title: "Novi termin", body: "Mirza: Fade, pet 23.10. u 17:00", app: "Chairo", when: "sada" },
  card: { name: "Chairo", url: "chairo.app", l1: "Napiši", word: "FRIZER", l2: "u komentar", chip: "besplatno za tvoj salon" },
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "16:21",
    barbers: [
      { name: "Amar", sub: "Skin fade, dizajn", next: "Sutra u 12:30", look: "curly" },
      { name: "Kenan", sub: "Fade, brada", next: "Danas u 17:00", look: "kenan" },
      { name: "Haris", sub: "Klasično, makaze", next: "Sutra u 9:00", look: "short" },
    ],
    // r2: the service step (2/3) is shown: the drum rolls from Makaze to Fade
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
    timesStart: ["14:00", "15:30", "17:00", "18:30"],
    timesPick: ["14:00", "15:30", "17:00", "18:30"],
    timePick: 2,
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
