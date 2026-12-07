/* config.js — THE source of truth for "Napravio si Chairo" (beat-for-beat Bosnian remake of source/reference.mp4).
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (plain JS, no imports).

     node tools/build.mjs     → speaks the voice, writes timing.js, mixes assets/audio/mix.wav

   Picture times come from the voice (cues below). v5: every line follows the previous one at once (`gap`, no reference
   line's first word (source/reference-words.json) − 0.06 s (the build keeps 0.06 s of air before the first letter);
   a line longer than its slot pushes the next one (never overlaps). `rate` = edge-tts speed for that line. */
window.Z = {
  /* v7 (Round 7): the owner's final narrator, ONE ElevenLabs v3 take of the whole script (snimak/tts/full.mp3 + full.json, Scribe),
     cut into one file per line in the silences between lines (snimak/tts/v01…v14.mp3 + .json, word times sliced from full.json).
     Scribe hears "Chairo" as "Čero"; captions still show the script text (say). oneLevel: one gain for the whole take.
     To go back to the edge-tts stand-in, swap the two lines below. */
  // voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+15%" },   // ≤ v6: edge-tts stand-in (rate/tempo per line below)
  voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", oneLevel: true },

  /* the script (readable copy + reference slots + pictures: NARACIJA.md). Captions: ONE word at a time (lib/film.js). */
  // v7: `rate` only steers the edge stand-in; the stand-in's `tempo` (v01 1.14, v03 1.05) is gone, because the build
  // would also speed the recording up. Put it back if you swap to edge.
  vo: [
    { id: "v01", gap: 0.04, rate: "+38%", say: "Otvorio si frizerski salon." },
    { id: "v02", gap: 0.05, rate: "+22%", say: "Prvi klijent je došao, sjeo, ošišao se, otišao." },
    { id: "v03", gap: 0.05, rate: "+25%", say: "Ali salon je eksplodirao, i svi su počeli dolaziti odjednom." },
    { id: "v04", gap: 0.05, rate: "+18%", say: "Pa si dodao kauč, i kauč se napunio." },
    { id: "v05", gap: 0.05, rate: "+12%", say: "Sad ljudi čekaju dva sata, smore se i odu." },
    { id: "v06", gap: 0.05, rate: "+20%", say: "Pa si rekao: Svakog ću upisati u svesku." },
    // v4 (owner: "less words instead of making it weirdly fast"): from v07 on, shorter lines, all at the voice's base rate (+15 %,
    // no per-line rate or tempo). v5 (owner: "no waiting… fully dynamic, no stopping"): EVERY line follows the previous one at
    // once (gap 0.05 s after its trimmed tail; no reference-slot `at`), and pauses inside a line are squeezed (config.squeeze)
    { id: "v07", gap: 0.05, say: "Ali opet su svi tu. Sva četvorica u isto vrijeme." },
    { id: "v08", gap: 0.05, say: "Pa im termin odleti na telefon." },
    { id: "v09", gap: 0.05, say: "Sad čekaju kod kuće." },
    { id: "v10", gap: 0.05, say: "Svako ima svoje vrijeme." },
    { id: "v11", gap: 0.05, say: "Aplikacija zna koliko traje svako šišanje." },
    { id: "v12", gap: 0.05, say: "Kad se termin približi, stigne: Termin uskoro." },
    { id: "v13", gap: 0.05, say: "Uđe i sjedne pravo u stolicu." },
    { id: "v14", gap: 0.05, say: "Čestitam, upravo si napravio Chairo." },
  ],
  /* v5: each line trimmed to its real signal (−40 dBFS, 0.02 s head, 0.05 s tail) and any pause inside a line longer than
     0.15 s (sentence break / comma: "svi tu.", "Čestitam,") cut down to 0.13 s, in the silence only (tools/build.mjs squeeze) */
  squeeze: { thr: -40, maxPause: 0.15, keep: 0.13, head: 0.02, tail: 0.05 },
  maxLength: 42,
  endHold: 0,
  endSeconds: 0,

  /* music: the reference has NO continuous bed (measured: the gaps between lines fall to −28…−59 dB, no steady floor);
     its speech/edit rhythm autocorrelates at ~112 BPM. A light energetic synth groove at 112 BPM, kept low, never drops out. */
  music: { synth: true, bpm: 112, volume: 0.32 },

  /* cues: every picture/sound moment, from the voice. L.s(id) start · L.e(id) end · L.w(id, "word") that word's start */
  cues: (L) => {
    const c = {};
    // 1. the shop builds itself on the street. v5: every time here is a REFERENCE FRAME (30 fps), measured frame by frame from
    //    source/reference.mp4 (the curves themselves are in lib/film.js §1; table in REVIEW.md round 5): facade grows f0 ·
    //    camera slow zoom f5–f25 · cornice drops f6 · sign shows mid-air f11 · lamps unroll f11 · props pop f14–f19 · bar f16 ·
    //    shop icon lights f21 · barber drops f20 · push-in f31–f45
    const F = (n) => Math.max(0, c.build + (n - 0.02) / 30); // a hair before frame n (cues are rounded to 1 ms; frame n must already show it)
    c.build = 0;
    c.bFacade = F(0);
    c.zoomB = F(5);
    c.bCornice = F(6);
    c.bSign = F(11);
    c.bLamps = F(11);
    c.bProps = F(14);
    c.bKenan = F(20);
    c.signIn = F(14); // the sign's first landing (pop)
    c.barIn = F(16);
    c.iconShop = F(21);
    c.push1 = F(31); // the push-in (reference: 1.03 s, 0.47 s long)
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
    // v7: the push sets off ~0.3 s after the last of the crowd is in (the take's long "odjednom" left ~0.5 s of standing still)
    c.push4 = Math.min(L.s("v04") - 0.02, c.crowd[4] + 0.3);
    c.couch = L.w("v04", "kauč");
    // v6: the couch fills on the clause's first word ("i kauč se napunio"), one sitter after another through the clause
    c.fill = L.w("v04", "i kauč");
    // v7: spread the four sitters over the clause so the last one lands ~0.2 s before the pull (v6: 0.2 s fixed, which is this
  // same formula on the stand-in's timing; the take's slower "se napunio" left the couch full and still for ~0.4 s)
    c.pull5 = L.s("v05") - 0.02;
  c.fillStep = Math.max(0.2, (c.pull5 - c.fill - 0.45) / 3);
    // 5. two hours, bored, one leaves
    c.wait = L.w("v05", "čekaju");
    c.waitEnd = L.w("v05", "smore");
    c.bored = L.w("v05", "smore");
    c.angry = L.w("v05", "sata"); // one client boils over: red flush, steam, stress hops
    c.leave5 = L.w("v05", "odu") - 0.1; // then everyone leaves, fast
    c.back = L.w("v06", "Svakog") - 0.15; // the four come back in, one as each name is written (v6: from "Svakog")
    // 6. the notebook
    c.push6 = L.s("v06") - 0.02;
    // v6 (owner: "fully dynamic, no stopping"): the notebook pops on "rekao", while the push-in lands; the names write in
    // from "Svakog" through "svesku" (v5: pop on "Svakog", writing from "upisati": the empty couch held ~0.5 s)
    c.book = L.w("v06", "rekao") - 0.05;
    c.write = L.w("v06", "Svakog");
    c.iconBook = L.w("v06", "svesku");
    // 7. still sitting there: four people on the same 17:00
    c.nbBack = L.s("v07"); // v6: the notebook eases back from the line's first word until the "?" pops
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
    c.drift9 = c.whip9 + 0.34; // v6: a slow push-in on Mirza from the whip's landing to the next whip (no idle hold at home)
    // 10. the shop, empty couch; the phone rises with his booking
    c.whip10 = L.s("v10") - 0.16;
    c.phoneUp = L.w("v10", "ima") - 0.05;
    c.barUp = c.phoneUp - 0.45; // the bar is at the top before the phone rises into its path
    c.stripe10 = L.w("v10", "vrijeme") - 0.05;
    c.iconTime = L.w("v10", "vrijeme") + 0.15;
    // 11. home; the countdown runs
    c.whip11 = L.s("v11") - 0.16;
    c.dur = L.w("v11", "traje") - 0.05;
    c.tick0 = L.s("v11") - 0.1; // v6: the countdown starts with the line (v5: on "koliko", the phone sat still ~0.9 s)
    // 12. the reminder push
    // v7: the lock screen comes up at the latest ~0.45 s before the banner (the take's slow "približi, stigne" left the bare lock
    // screen still for ~0.4 s); its date and time have just settled when the banner lands
    c.lock = Math.max(L.w("v12", "približi") - 0.1, L.w("v12", "stigne") - 0.05 - 0.45);
    c.ban = L.w("v12", "stigne") - 0.05;
    c.bell = c.ban + 0.1; // the banner lands: haptic + the phone buzzes (ChairoNotif.arrive shake)
    // 13. he walks over and sits straight in the chair
    // v7: and the "Termin uskoro" banner stays up ≥ 1.0 s before the phone drops (v6: 0.8 s); with the ElevenLabs take this
  // lands on the start of "uskoro" itself
  c.go = Math.max(L.w("v12", "uskoro") - 0.12, c.ban + 1.05); // (the phone starts down at go − 0.05) // v6: he gets up as the push is read (v5: L.s("v13") − 0.12, a 0.9 s hold on "Termin uskoro")
    c.barDown = c.go + 0.2; // the bar drops back after the phone has started to leave
    c.sit13 = L.w("v13", "sjedne");
    c.chair13 = L.w("v13", "stolicu");
    c.arrive13 = c.chair13 - 0.25; // he reaches the chair and sits (one eased walk from c.go; same moment as v1)
    // 14. pull back to the street; the sign turns into Chairo; the end card
    c.barOut = L.s("v14") + 0.1;
    c.out14 = Math.min(L.e("v13"), c.arrive13 + 0.5); // v7: at the latest 0.5 s after he sits (the take's "stolicu" is long) // v6: the pull-back starts as line 13 ends and runs until the sign turns (v5: "upravo" − 0.2, 0.6 s long)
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
