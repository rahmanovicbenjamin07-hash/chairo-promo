/* Chairo — "Barber, off the clock" · E
   A copy of ../off-the-clock-d (left untouched) with the fourth round of notes (2026-11-06):
   - the window is back on the wall (still no pole lamp, poster or tool shelf);
   - she opens with "Are you the barber who gets tired all day, and needs some time to relax?";
   - he watches the film ~2.5 s; message 1: he looks, puts the phone down; message 2: same; then the flood (3 → 10), then STOP.
   D was:
   A copy of ../off-the-clock-c (left untouched) with the third round of notes (2026-11-06):
   - she opens with "Are you the barber who's getting interrupted?" (also the headline);
   - the wall behind him is blank: no barber pole lamp, no poster, no tool shelf, no window.
   C was:
   A copy of ../off-the-clock-b with the user's notes (2026-11-06, second round):
   - STOP: the whole picture behind the sign goes black, white and grey, and darker (the red sign is the only colour);
   - she opens with a question: "Do you ever get interrupted when you're trying to relax?" (shown as the headline);
   - she then explains, politely and a little slower, how Chairo works (four lines over the app scenes).
   Carried from B (../off-the-clock with the first notes):
   - far less voice: he sits down in silence; she says only "Movie time.", "Meet Chairo." and three short app lines;
   - only movie night: the DMs build inside it (one, a few, then a flood) — no game, no coffee;
   - STOP is a hard sound, no voice;
   - the usual dark end card (the chair draws itself, Chairo, chairo.app) — no "CUT HAIR / NOT DMs" lines.

   Every time below is in SECONDS of film time (30 fps). After changing anything here run:
       node tools/build.mjs
   It rewrites the timed clips in index.html, re-speaks changed voiceover lines, writes the
   caption timing (vo-timing.js) and re-synthesizes + masters the sound (assets/audio/mix.wav). */
window.OC = {
  fps: 30,
  duration: 32.1,

  /* ---------------- scenes: [name, start, end] — cuts happen on these boundaries ---------------- */
  scenes: [
    ["hook", 0, 4.6],
    ["movie", 4.6, 13.8],
    ["stop", 13.8, 15.7],
    ["intro", 15.7, 18.7],
    ["join", 18.7, 22.1],
    ["book", 22.1, 25.3],
    ["today", 25.3, 28.3],
    ["end", 28.3, 32.1],
  ],

  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", grey: "#515151", green: "#3BB273", red: "#E5372B" },

  /* ---------------- scene 1: the headline (no voice) ---------------- */
  // it is her opening question, on screen as she asks it (that line has no separate caption)
  headline: { line1: "Are you the barber who gets tired all day", line2: "and needs ", em: "time to relax?", in: 0.4, in2: 2.0, out: 4.6 },

  /* ---------------- the barber's story beats (lib/room.js) ---------------- */
  hook: { drop: [0.15, 0.62], bounce: 0.62, exhale: [1.05, 2.1] },
  movie: {
    overShoulder: [4.6, 5.85], aim: [4.65, 5.75], play: 5.05, popcorn: [5.95, 6.5],
    // each message: [buzz, phone up, phone down] — he looks, sighs / shakes his head, puts it back down and returns to the film
    checks: [[7.6, 7.85, 9.0], [9.9, 10.1, 11.1]],
    storm: 11.9,           // the flood: the phone comes up and stays, he jolts, the popcorn flies
    spill: 11.96,
  },

  /* ---------------- buzzes: the phone vibrates (wobble + a small screen shake) ---------------- */
  buzzes: [7.6, 9.9, 11.9, 12.1, 12.3, 12.48, 12.66, 12.84, 13.02, 13.2, 13.38, 13.56],

  /* ---------------- DM bubbles: pop above his phone like clouds, stack, drift up ---------------- */
  // gone: the bubble fades as he puts the phone down
  bubbles: [
    { at: 7.62, gone: 9.0, scene: "movie", name: "Jay", text: "hey, can we book tomorrow?", look: 0 },
    { at: 9.92, gone: 11.1, scene: "movie", name: "Marco", text: "can u fit me in today?", look: 1 },
    { at: 11.92, scene: "movie", name: "Tyler", text: "do you have anything at 5?", look: 2 },
    { at: 12.12, scene: "movie", name: "Nate", text: "hey 👋", look: 3 },
    { at: 12.32, scene: "movie", name: "Chris", text: "u free sat?", look: 4 },
    { at: 12.5, scene: "movie", name: "Leo", text: "how much for a fade?", look: 0 },
    { at: 12.68, scene: "movie", name: "Sam", text: "hello??", look: 1 },
    { at: 12.86, scene: "movie", name: "Ben", text: "can we book?", look: 2 },
    { at: 13.04, scene: "movie", name: "Omar", text: "bro you there", look: 3 },
    { at: 13.22, scene: "movie", name: "Ali", text: "yo can i come now?", look: 4 },
  ],

  /* ---------------- the counter chip (top left): [time, value] ---------------- */
  counter: {
    label: "DMS TONIGHT", in: 7.65,
    keys: [[7.65, 1], [9.95, 2],
      [11.95, 3], [12.15, 4], [12.35, 5], [12.53, 6], [12.71, 7], [12.89, 8], [13.07, 9], [13.25, 10], [13.37, 11], [13.47, 12], [13.56, 13], [13.64, 14], [13.72, 15]],
  },

  /* ---------------- STOP: freeze, then one hard hit (no voice) ---------------- */
  stop: { freeze: 13.8, slam: 13.92, knock: 13.98, out: 15.6 },

  /* ---------------- the flip to gold ---------------- */
  flash: 15.7,

  /* ---------------- the phone (compositions/phone.html) ---------------- */
  phone: {
    in: 15.85,
    shop: { name: "Fade Factory", addr: "14 Main St", barbers: "3 barbers" },
    join: { typeAt: [18.95, 19.85], resultAt: 20, tap: 20.65, chipAt: 20.8 },
    book: {
      day: "Tomorrow", time: "2:30 PM", service: "Fade",
      tapDay: 22.65, tapTime: 23.25, tapBook: 23.9, doneAt: 24.05,
      services: [["Fade", "30 min"], ["Beard trim", "20 min"], ["Fade + beard", "45 min"]],
      days: ["Today", "Tomorrow", "Thu 14", "Fri 15"],
      times: ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM"],
    },
    today: {
      date: "Wednesday", newAt: 26.25,
      rows: [
        ["10:00 AM", "Mike", "Fade", "short"],
        ["11:30 AM", "Dan", "Beard trim", "kenan"],
        ["1:00 PM", "Alex", "Fade + beard", "curly"],
        ["2:30 PM", "Chris", "Skin fade", "long"],
        ["4:00 PM", null],
        ["5:30 PM", "Leo", "Fade", "short"],
      ],
      newRow: ["4:00 PM", "Sam", "Fade", "curly"],
    },
    out: 28.2,
  },
  chips: [
    { text: "1 CLIENT → 1 BARBERSHOP", in: 20.8, out: 22.5 },
    { text: "APPOINTMENTS TODAY", count: [5, 6], countAt: 26.3, in: 25.55, out: 28.15 },
  ],

  /* ---------------- end card: the usual one (dark, the chair draws itself, Chairo, chairo.app) ---------------- */
  endCard: {
    fade: [28.05, 28.35],      // to black as the phone drops away
    in: 28.3,
    logoAt: 28.6, drawDuration: 1.0, drawStagger: 0.07,
    word: "Chairo", url: "chairo.app",
  },

  /* ---------------- the room: camera shots ---------------- */
  shots: {
    hook:      { pos: [0.2, 1.2, 1.85], look: [-0.32, 1.05, -1.4], fov: 48, ap: 7 },
    hookIn:    { pos: [0.12, 1.18, 1.55], look: [-0.34, 1.05, -1.4], fov: 46, ap: 8 },
    shoulder:  { pos: [-0.62, 1.62, -2.2], look: [0.6, 0.35, 2.7], fov: 54, ap: 5 },
    shoulder2: { pos: [-0.6, 1.64, -2.18], look: [0.55, 0.3, 2.7], fov: 52, ap: 5 },
    movie:     { pos: [0.3, 1.2, 2.1], look: [-0.42, 0.92, -1.3], fov: 42, ap: 9 },
    movieIn:   { pos: [0.2, 1.18, 1.75], look: [-0.42, 0.95, -1.3], fov: 40, ap: 10 },
    storm:     { pos: [0.0, 1.25, 1.7], look: [-0.42, 0.98, -1.3], fov: 44, ap: 10 },
    stormIn:   { pos: [-0.05, 1.22, 1.35], look: [-0.42, 1.0, -1.3], fov: 42, ap: 11 },
    gold:      { pos: [0.1, 1.3, 2.6], look: [-0.4, 0.9, -1.4], fov: 48, ap: 6 },
    today:     { pos: [0.25, 1.0, 1.9], look: [-0.38, 1.6, -1.3], fov: 48, ap: 6 },
  },
  // [time, shot, ease into it] — a key with no ease is a CUT
  camera: [
    [0, "hook"], [4.55, "hookIn", "inOut"],
    [4.6, "shoulder"], [5.85, "shoulder"],
    [5.85, "movie"], [11.9, "movieIn", "inOut"],     // a slow push through the two check-ins
    [11.9, "storm"], [13.8, "stormIn", "inOut"],
    [15.7, "gold"], [25.25, "gold"],
    [25.3, "today"], [28.3, "today"],
  ],


  /* ---------------- sound (tools/build.mjs) ---------------- */
  audio: {
    musicVolume: 0.8, fxVolume: 1.0, voVolume: 1.0,
    ceiling: -1.5, voRms: -19, duckMusic: 7, duckFx: 3,
    nightBpm: 84, goldBpm: 112,
  },
};

/* ---------------- the voiceover: the question, then four polite lines ----------------
   Temporary voice (Kokoro "af_heart", generated locally) so the timing is real; swap it for the supplied narration later. */
window.OC.vo = {
  voice: "af_heart",
  moods: {
    ask: { speed: 1.0, pitch: 1.0 },       // the opening question: warm, unhurried
    polite: { speed: 0.98, pitch: 1.0 },   // the explanation: calm and kind, not a hard sell
  },
  lines: [
    { id: "q1", at: 0.4, mood: "ask", say: "Are you the barber who gets tired all day, and needs some time to relax?", show: "" },
    { id: "i1", at: 15.9, mood: "polite", say: "Let me show you how Chairo works." },
    { id: "j1", at: 18.9, mood: "polite", say: "First, your clients join your barbershop." },
    { id: "b1", at: 22.35, mood: "polite", say: "Then they pick a day and a time," },
    { id: "b2", at: 23.9, mood: "polite", say: "and book on their own." },          // lands on the Book tap
    { id: "t1", at: 25.5, mood: "polite", say: "And you simply see your whole day." },
  ],
};
window.OC.captions = [];   // GENERATED into vo-timing.js by tools/build.mjs

window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" } };
