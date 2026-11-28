/* Chairo — "Barber, off the clock" · D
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
  duration: 27.2,

  /* ---------------- scenes: [name, start, end] — cuts happen on these boundaries ---------------- */
  scenes: [
    ["hook", 0, 3.0],
    ["movie", 3.0, 8.9],
    ["stop", 8.9, 10.8],
    ["intro", 10.8, 13.8],
    ["join", 13.8, 17.2],
    ["book", 17.2, 20.4],
    ["today", 20.4, 23.4],
    ["end", 23.4, 27.2],
  ],

  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", grey: "#515151", green: "#3BB273", red: "#E5372B" },

  /* ---------------- scene 1: the headline (no voice) ---------------- */
  // it is her opening question, on screen as she asks it (that line has no separate caption)
  headline: { line1: "Are you the barber", line2: "who's getting ", em: "interrupted?", in: 0.4, in2: 0.85, out: 3.0 },

  /* ---------------- the barber's story beats (lib/room.js) ---------------- */
  hook: { drop: [0.15, 0.62], bounce: 0.62, exhale: [1.05, 2.1] },
  movie: {
    overShoulder: [3.0, 4.25], play: 3.45, popcorn: [4.3, 4.85], look: 5.25,
    pause: 6.4,            // he pauses the movie (a cut back to the TV, 6.4–6.9)
    storm: 7.0,            // the flood starts: he jolts, the popcorn flies
    spill: 7.06,
  },

  /* ---------------- buzzes: the phone vibrates (wobble + a small screen shake) ---------------- */
  buzzes: [4.9, 5.7, 6.1, 7.0, 7.2, 7.4, 7.58, 7.76, 7.94, 8.12, 8.3],

  /* ---------------- DM bubbles: pop above his phone like clouds, stack, drift up ---------------- */
  bubbles: [
    { at: 4.92, scene: "movie", name: "Jay", text: "hey, can we book tomorrow?", look: 0 },
    { at: 5.72, scene: "movie", name: "Marco", text: "can u fit me in today?", look: 1 },
    { at: 6.12, scene: "movie", name: "Tyler", text: "do you have anything at 5?", look: 2 },
    { at: 7.02, scene: "movie", name: "Nate", text: "hey 👋", look: 3 },
    { at: 7.22, scene: "movie", name: "Chris", text: "u free sat?", look: 4 },
    { at: 7.42, scene: "movie", name: "Leo", text: "how much for a fade?", look: 0 },
    { at: 7.6, scene: "movie", name: "Sam", text: "hello??", look: 1 },
    { at: 7.78, scene: "movie", name: "Ben", text: "can we book?", look: 2 },
    { at: 7.96, scene: "movie", name: "Omar", text: "bro you there", look: 3 },
  ],

  /* ---------------- the counter chip (top left): [time, value] ---------------- */
  counter: {
    label: "DMS TONIGHT", in: 4.95,
    keys: [[4.95, 1], [5.75, 2], [6.15, 3],
      [7.05, 4], [7.25, 5], [7.45, 6], [7.62, 7], [7.8, 8], [7.98, 9], [8.1, 10], [8.2, 11], [8.3, 12], [8.4, 13], [8.5, 14], [8.58, 15], [8.66, 16], [8.74, 17]],
  },

  /* ---------------- STOP: freeze, then one hard hit (no voice) ---------------- */
  stop: { freeze: 8.9, slam: 9.02, knock: 9.08, out: 10.7 },

  /* ---------------- the flip to gold ---------------- */
  flash: 10.8,

  /* ---------------- the phone (compositions/phone.html) ---------------- */
  phone: {
    in: 10.95,
    shop: { name: "Fade Factory", addr: "14 Main St", barbers: "3 barbers" },
    join: { typeAt: [14.05, 14.95], resultAt: 15.1, tap: 15.75, chipAt: 15.9 },
    book: {
      day: "Tomorrow", time: "2:30 PM", service: "Fade",
      tapDay: 17.75, tapTime: 18.35, tapBook: 19.0, doneAt: 19.15,
      services: [["Fade", "30 min"], ["Beard trim", "20 min"], ["Fade + beard", "45 min"]],
      days: ["Today", "Tomorrow", "Thu 14", "Fri 15"],
      times: ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM"],
    },
    today: {
      date: "Wednesday", newAt: 21.35,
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
    out: 23.3,
  },
  chips: [
    { text: "1 CLIENT → 1 BARBERSHOP", in: 15.9, out: 17.6 },
    { text: "APPOINTMENTS TODAY", count: [5, 6], countAt: 21.4, in: 20.65, out: 23.25 },
  ],

  /* ---------------- end card: the usual one (dark, the chair draws itself, Chairo, chairo.app) ---------------- */
  endCard: {
    fade: [23.15, 23.45],      // to black as the phone drops away
    in: 23.4,
    logoAt: 23.7, drawDuration: 1.0, drawStagger: 0.07,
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
    [0, "hook"], [2.95, "hookIn", "inOut"],
    [3.0, "shoulder"], [4.25, "shoulder"],
    [4.25, "movie"], [6.4, "movieIn", "inOut"],
    [6.4, "shoulder2"], [6.9, "shoulder2"],             // cut to the TV: paused
    [6.9, "storm"], [8.9, "stormIn", "inOut"],
    [10.8, "gold"], [20.35, "gold"],
    [20.4, "today"], [23.4, "today"],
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
    { id: "q1", at: 0.4, mood: "ask", say: "Are you the barber who's getting interrupted?", show: "" },
    { id: "i1", at: 11.0, mood: "polite", say: "Let me show you how Chairo works." },
    { id: "j1", at: 14.0, mood: "polite", say: "First, your clients join your barbershop." },
    { id: "b1", at: 17.45, mood: "polite", say: "Then they pick a day and a time," },
    { id: "b2", at: 19.0, mood: "polite", say: "and book on their own." },          // lands on the Book tap
    { id: "t1", at: 20.6, mood: "polite", say: "And you simply see your whole day." },
  ],
};
window.OC.captions = [];   // GENERATED into vo-timing.js by tools/build.mjs

window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" } };
