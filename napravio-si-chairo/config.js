/* config.js — THE source of truth for "Napravio si Chairo" (beat-for-beat Bosnian remake of source/reference.mp4).
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (plain JS, no imports).

     node tools/build.mjs     → speaks the voice, writes timing.js, mixes assets/audio/mix.wav

   Picture times come from the voice (cues below). Each line keeps the reference line's slot: `at` = the reference
   line's first word (source/reference-words.json) − 0.06 s (the build keeps 0.06 s of air before the first letter);
   a line longer than its slot pushes the next one (never overlaps). `rate` = edge-tts speed for that line. */
window.Z = {
  voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+15%" },

  /* the script (readable copy + reference slots + pictures: NARACIJA.md). Captions: ONE word at a time (lib/film.js). */
  vo: [
    { id: "v01", at: 0.04, rate: "+38%", tempo: 1.14, say: "Otvorio si frizerski salon." },
    { id: "v02", at: 1.28, rate: "+22%", say: "Prvi klijent je došao, sjeo, ošišao se, otišao." },
    { id: "v03", at: 4.12, rate: "+25%", tempo: 1.05, say: "Ali salon je eksplodirao, i svi su počeli dolaziti odjednom." },
    { id: "v04", at: 7.22, rate: "+18%", say: "Pa si dodao kauč, i kauč se napunio." },
    { id: "v05", at: 9.5, rate: "+12%", say: "Sad ljudi čekaju dva sata, smore se i odu." },
    { id: "v06", at: 12.52, rate: "+20%", say: "Pa si rekao: Svakog ću upisati u svesku." },
    // v4 (owner: "less words instead of making it weirdly fast"): from v07 on, shorter lines, all at the voice's base rate (+15 %,
    // no per-line rate or tempo), laid end to end (gap) instead of waiting for the reference slots
    { id: "v07", gap: 0.1, say: "Ali opet su svi tu. Sva četvorica u isto vrijeme." },
    { id: "v08", gap: 0.1, say: "Pa im termin odleti na telefon." },
    { id: "v09", gap: 0.1, say: "Sad čekaju kod kuće." },
    { id: "v10", gap: 0.1, say: "Svako ima svoje vrijeme." },
    { id: "v11", gap: 0.1, say: "Aplikacija zna koliko traje svako šišanje." },
    { id: "v12", gap: 0.1, say: "Kad se termin približi, stigne: Termin uskoro." },
    { id: "v13", gap: 0.1, say: "Uđe i sjedne pravo u stolicu." },
    { id: "v14", gap: 0.1, say: "Čestitam, upravo si napravio Chairo." },
  ],
  maxLength: 42,
  endHold: 0,
  endSeconds: 0,

  /* music: the reference has NO continuous bed (measured: the gaps between lines fall to −28…−59 dB, no steady floor);
     its speech/edit rhythm autocorrelates at ~112 BPM. A light energetic synth groove at 112 BPM, kept low, never drops out. */
  music: { synth: true, bpm: 112, volume: 0.32 },

  /* cues: every picture/sound moment, from the voice. L.s(id) start · L.e(id) end · L.w(id, "word") that word's start */
  cues: (L) => {
    const c = {};
    // 1. the shop builds itself on the street (order, motion and timing copied from the reference's frames 0–30 at 30 fps:
    //    facade grows up 0.03 · cornice drops 0.20 · sign + lamps drop 0.37 · props pop 0.47–0.60 · barber drops 0.67), then the push
    c.build = 0;
    c.bFacade = c.build + 0.03;
    c.bCornice = c.build + 0.2;
    c.bSign = c.build + 0.37;
    c.bLamps = c.build + 0.37;
    c.bProps = c.build + 0.47;
    c.bKenan = c.build + 0.67;
    c.signIn = c.bSign + 0.1; // the sign lands (pop)
    c.barIn = c.signIn + 0.14;
    c.iconShop = L.w("v01", "salon") + 0.05;
    c.push1 = L.w("v01", "salon") + 0.08; // reference: the push starts 0.12 s into "shop"
    c.chase = 0.16; // the sign's marquee bulbs: one chase step (s), the whole film
    // 2. one client: walks in, sits, cut, leaves
    c.c1walk = L.s("v02") - 0.1;
    c.c1sit = L.w("v02", "sjeo");
    c.c1cut = L.w("v02", "ošišao");
    c.c1leave = L.w("v02", "otišao");
    // 3. the crowd
    c.pull3 = L.s("v03") - 0.02;
    c.boom = L.w("v03", "eksplodirao");
    c.crowd = [L.w("v03", "svi"), L.w("v03", "su po"), L.w("v03", "počeli"), L.w("v03", "dolaziti"), L.w("v03", "odjednom")];
    // 4. the couch
    c.push4 = L.s("v04") - 0.02;
    c.couch = L.w("v04", "kauč");
    c.fill = L.w("v04", "napunio") - 0.1;
    // 5. two hours, bored, one leaves
    c.pull5 = L.s("v05") - 0.02;
    c.wait = L.w("v05", "čekaju");
    c.waitEnd = L.w("v05", "smore");
    c.bored = L.w("v05", "smore");
    c.angry = L.w("v05", "sata"); // one client boils over: red flush, steam, stress hops
    c.leave5 = L.w("v05", "odu") - 0.1; // then everyone leaves, fast
    c.back = L.w("v06", "upisati") - 0.15; // the four come back in, one as each name is written
    // 6. the notebook
    c.push6 = L.s("v06") - 0.02;
    c.book = L.w("v06", "Svakog") - 0.05;
    c.write = L.w("v06", "upisati");
    c.iconBook = L.w("v06", "svesku");
    // 7. still sitting there: four people on the same 17:00
    c.q = L.w("v07", "svi");
    c.point = L.w("v07", "četvorica") - 0.05; // they look at each other, annoyed, and shrug
    c.bookRed = L.w("v07", "isto");
    c.same = L.w("v07", "isto"); // "u isto vrijeme": the four 17:00s pulse together
    // 8. each line flies to a phone
    c.push8 = L.s("v08") - 0.02;
    c.phones = L.w("v08", "termin") - 0.1;
    c.fly = L.w("v08", "odleti");
    c.iconPhone = L.w("v08", "telefon");
    // 9. home
    c.whip9 = L.s("v09") - 0.16;
    // 10. the shop, empty couch; the phone rises with his booking
    c.whip10 = L.s("v10") - 0.16;
    c.phoneUp = L.w("v10", "ima") - 0.05;
    c.barUp = c.phoneUp - 0.45; // the bar is at the top before the phone rises into its path
    c.stripe10 = L.w("v10", "vrijeme") - 0.05;
    c.iconTime = L.w("v10", "vrijeme") + 0.15;
    // 11. home; the countdown runs
    c.whip11 = L.s("v11") - 0.16;
    c.dur = L.w("v11", "traje") - 0.05;
    c.tick0 = L.w("v11", "koliko");
    // 12. the reminder push
    c.lock = L.w("v12", "približi") - 0.1;
    c.ban = L.w("v12", "stigne") - 0.05;
    c.bell = c.ban + 0.1; // the banner lands: haptic + the phone buzzes (ChairoNotif.arrive shake)
    // 13. he walks over and sits straight in the chair
    c.go = L.s("v13") - 0.12;
    c.barDown = c.go + 0.2; // the bar drops back after the phone has started to leave
    c.sit13 = L.w("v13", "sjedne");
    c.chair13 = L.w("v13", "stolicu");
    c.arrive13 = c.chair13 - 0.25; // he reaches the chair and sits (one eased walk from c.go; same moment as v1)
    // 14. pull back to the street; the sign turns into Chairo; the end card
    c.barOut = L.s("v14") + 0.1;
    c.out14 = L.w("v14", "upravo") - 0.2;
    c.sign = L.w("v14", "Chairo") - 0.05;
    c.card = L.e("v14") + 0.22;
    c.cardCta = c.card + 1.25;
    c.filmEnd = c.card + 3.7;
    // lists: bar icons that light without their own beat sound, and the countdown steps (app.left) from "koliko" to the lock
    c.icons = [c.iconBook, c.bookRed, c.iconTime];
    c.ticks = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => c.tick0 + ((c.lock - 0.15 - c.tick0) * i) / 8);
    return c;
  },

  /* sound effects: [cue, file in assets/sfx, offset, volume, peak (s into the file), maxDur?] — one sound per beat */
  sfx: [
    ["signIn", "pop.mp3", 0, 0.42, 0.12],
    ["iconShop", "click-soft.mp3", 0, 0.55, 0.073],
    ["push1", "whoosh-short.mp3", 0.12, 0.42, 0.162],
    ["c1walk", "door-bell.mp3", 0.25, 0.22, 0.05],
    ["c1sit", "flap-light.wav", 0, 0.35, 0.05, 0.6],
    ["c1cut", "clipper.mp3", 0, 0.22, 0.0, 0.9],
    ["pull3", "whoosh-short.mp3", 0.0, 0.25, 0.162],
    ["couch", "thud.wav", 0.3, 0.6, 0.02],
    ["fill", "flap-light.wav", 0.15, 0.4, 0.05, 0.7],
    ["bored", "click-soft.mp3", 0, 0.5, 0.073],
    ["leave5", "whoosh-short.mp3", 0.05, 0.35, 0.162],
    ["book", "flip-b.mp3", 0, 0.5, 0.05],
    ["write", "pencil-draw.wav", 0, 0.38, 0.0, 1.3],
    ["q", "pop.mp3", 0, 0.35, 0.12],
    ["phones", "haptic.wav", 0, 0.45, 0],
    ["fly", "whoosh-short.mp3", 0.05, 0.4, 0.162],
    ["iconPhone", "sparkle.mp3", 0, 0.3, 0.1],
    ["whip9", "whoosh-short.mp3", 0.1, 0.5, 0.162],
    ["whip10", "whoosh-short.mp3", 0.1, 0.5, 0.162],
    ["phoneUp", "click-soft.mp3", 0.15, 0.5, 0.073],
    ["whip11", "whoosh-short.mp3", 0.1, 0.5, 0.162],
    ["dur", "click-soft.mp3", 0, 0.45, 0.073],
    ["ban", "notification.mp3", 0, 0.5, 0.05],
    ["bell", "haptic.wav", 0, 0.5, 0],
    ["go", "whoosh-short.mp3", 0.35, 0.4, 0.162],
    ["chair13", "flap-light.wav", 0, 0.35, 0.05, 0.6],
    ["out14", "whoosh-short.mp3", 0.1, 0.35, 0.162],
    ["sign", "sparkle.mp3", 0, 0.4, 0.1],
    // the reference's own end-card tone, cut raw from its silent tail (35.50–38.60 s, edge fades only)
    ["card", "assets/sfx/ref/end-tone.wav", 0, 0.75, 0.25],
    ["cardCta", "pop.mp3", 0, 0.38, 0.12],
  ],
  ambience: [],
  // one sound repeated at a list of cue times: [cue array name, file, volume, peak]
  sfxLists: [["crowd", "pop.mp3", 0.22, 0.12], ["icons", "click-soft.mp3", 0.5, 0.073], ["ticks", "tick.wav", 0.5, 0]],

  /* look + copy */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3", brand: "#7CE3A4" },
  sign: "BRKO BARBER",
  prices: { title: "CIJENE", rows: [["Fade", "15 KM"], ["Klasično", "12 KM"], ["Fade + brada", "20 KM"]] },
  // the notebook: written by hand, all four on the SAME time (the double-booking); booked = the times the app gives them (line 8)
  notebook: [["Mirza", "17:00"], ["Senad", "17:00"], ["Adnan", "17:00"], ["Edin", "17:00"]],
  booked: ["17:00", "17:30", "18:00", "18:30"],
  app: { shop: "Brko Barber", hi: "Ćao Mirza", day: "Danas · petak", time: "17:00", line: "Kenan · fade · 15 KM", dur: "17:00 – 17:30 · 30 min",
    left: [40, 36, 33, 30, 27, 24, 21, 18, 15], status: ["16:20", "16:24", "16:27", "16:30", "16:33", "16:36", "16:39", "16:42", "16:45"] },
  push: { title: "Termin uskoro", body: "Fade · Kenan, danas u 17:00", app: "Chairo", when: "sada" },
  card: { name: "Chairo", url: "chairo.app", l1: "Napiši", word: "FRIZER", l2: "u komentar", chip: "besplatno za tvoj salon" },
  booking: { appFont: "Plus Jakarta Sans", statusTime: "16:20", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
