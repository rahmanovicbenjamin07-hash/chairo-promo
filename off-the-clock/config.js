/* Chairo — "Barber, off the clock"
   A barber finally sits down at night. Every time he tries to relax (movie, game, coffee)
   his phone buzzes with booking DMs, until a STOP sign slams in. The room flips to a warm
   golden mood and Chairo shows how clients join his shop, book on their own, and how he
   sees his day without a single DM.

   Every time below is in SECONDS of film time (30 fps). After changing anything here run:
       node tools/build.mjs
   It rewrites the timed clips in index.html, re-speaks changed voiceover lines, writes the
   caption timing (vo-timing.js) and re-synthesizes + masters the sound (assets/audio/mix.wav).
   The 3D room (lib/room.js), the overlay, the phone and the end card read this file directly. */
window.OC = {
  fps: 30,
  duration: 32.0,

  /* ---------------- scenes: [name, start, end] — cuts happen on these boundaries ---------------- */
  scenes: [
    ["hook", 0, 3.0],
    ["movie", 3.0, 7.0],
    ["game", 7.0, 10.2],
    ["coffee", 10.2, 13.6],
    ["stop", 13.6, 15.4],
    ["intro", 15.4, 18.8],
    ["join", 18.8, 22.4],
    ["book", 22.4, 25.6],
    ["today", 25.6, 28.6],
    ["end", 28.6, 32.0],
  ],

  /* ---------------- colours ---------------- */
  colors: {
    ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", grey: "#515151",
    navy: "#1C2B4A",          // the end card's "CUT HAIR." (the night mood's colour)
    gold: "#B1812E",          // the end card's "NOT DMs." (the golden mood's colour)
    green: "#3BB273",         // checks: joined, booked, new booking
    red: "#E5372B",           // the STOP sign + unread dots
  },

  /* ---------------- scene 1: the headline ---------------- */
  headline: { line1: "You're a barber.", line2: "You're ", em: "off the clock.", in: 0.55, out: 2.8 },

  /* ---------------- the barber's story beats (lib/room.js) ---------------- */
  hook: { drop: [0.15, 0.62], bounce: 0.62, exhale: [1.05, 2.1] },
  movie: { overShoulder: [3.0, 4.25], play: 3.45, popcorn: [4.3, 4.85], look: 5.25, pause: 5.95 },
  game: { dropController: 9.25 },
  coffee: { sip: [10.35, 10.95], splash: 11.2 },

  /* ---------------- buzzes: the phone vibrates (wobble + a small camera shake) ---------------- */
  buzzes: [4.9, 7.7, 8.5, 8.85, 11.0, 11.22, 11.42, 11.6, 11.78, 11.95, 12.15, 12.35],

  /* ---------------- DM bubbles: pop above his phone like clouds, stack, drift up ----------------
     at = spring-in time · scene = the scene they live in (they go at its cut) · look = avatar colour */
  bubbles: [
    { at: 4.92, scene: "movie", name: "Jay", text: "hey, can we book tomorrow?", look: 0 },
    { at: 7.72, scene: "game", name: "Marco", text: "can u fit me in today?", look: 1 },
    { at: 8.52, scene: "game", name: "Tyler", text: "do you have anything at 5?", look: 2 },
    { at: 11.02, scene: "coffee", name: "Nate", text: "hey 👋", look: 3 },
    { at: 11.24, scene: "coffee", name: "Chris", text: "u free sat?", look: 4 },
    { at: 11.44, scene: "coffee", name: "Leo", text: "how much for a fade?", look: 0 },
    { at: 11.62, scene: "coffee", name: "Sam", text: "hello??", look: 1 },
    { at: 11.8, scene: "coffee", name: "Ben", text: "can we book?", look: 2 },
    { at: 11.97, scene: "coffee", name: "Omar", text: "bro you there", look: 3 },
  ],

  /* ---------------- the counter chip (top left): [time, value] ---------------- */
  counter: {
    label: "DMS TONIGHT", in: 4.95, out: 13.6,
    keys: [[4.95, 1], [7.75, 2], [8.55, 3], [8.88, 4],
      [11.05, 5], [11.25, 6], [11.45, 7], [11.62, 8], [11.8, 9], [11.97, 10], [12.1, 11], [12.2, 12], [12.3, 13], [12.4, 14], [12.5, 15], [12.58, 16], [12.66, 17]],
  },

  /* ---------------- scene 5: STOP ---------------- */
  stop: { freeze: 13.6, slam: 13.72, knock: 13.78, out: 15.3 },

  /* ---------------- scene 6: the flip to gold ---------------- */
  flash: 15.4,              // white flash; the room is golden underneath when it clears

  /* ---------------- the phone (compositions/phone.html) ---------------- */
  phone: {
    in: 15.55,              // floats up into frame
    shop: { name: "Fade Factory", addr: "14 Main St", barbers: "3 barbers" },
    join: { typeAt: [19.05, 19.95], resultAt: 20.1, tap: 20.75, chipAt: 21.0 },
    book: {
      day: "Tomorrow", time: "2:30 PM", service: "Fade",
      tapDay: 22.95, tapTime: 23.55, tapBook: 24.2, doneAt: 24.35,
      services: [["Fade", "30 min"], ["Beard trim", "20 min"], ["Fade + beard", "45 min"]],
      days: ["Today", "Tomorrow", "Thu 14", "Fri 15"],
      times: ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM"],
    },
    today: {
      date: "Wednesday", newAt: 26.55,
      // [time, name, service, portrait]; the `null` row is the slot the new booking slides into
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
    out: 28.5,
  },
  chips: [
    { text: "1 CLIENT → 1 BARBERSHOP", in: 20.9, out: 22.65 },
    { text: "APPOINTMENTS TODAY", count: [5, 6], countAt: 26.6, in: 25.85, out: 28.45 },
  ],

  /* ---------------- end card ---------------- */
  endCard: {
    in: 28.6,
    logoAt: 28.7, drawDuration: 0.9, drawStagger: 0.07,
    label: "BOOKING AUTOMATION FOR BARBERS", labelAt: 29.15,
    head1: "CUT HAIR.", head2: "NOT DMs.", headAt: 29.35,
    cta: "Get Chairo →", ctaAt: 29.85, url: "chairo.app",
  },

  /* ---------------- the room: camera shots ----------------
     pos / look (look = the focus point) / fov (vertical, degrees) / ap (blur strength) */
  shots: {
    hook:      { pos: [0.2, 1.2, 1.85], look: [-0.32, 1.05, -1.4], fov: 48, ap: 7 },
    hookIn:    { pos: [0.12, 1.18, 1.55], look: [-0.34, 1.05, -1.4], fov: 46, ap: 8 },
    shoulder:  { pos: [-0.62, 1.62, -2.2], look: [0.6, 0.35, 2.7], fov: 54, ap: 5 },
    shoulder2: { pos: [-0.6, 1.64, -2.18], look: [0.55, 0.3, 2.7], fov: 52, ap: 5 },
    movie:     { pos: [0.3, 1.2, 2.1], look: [-0.42, 0.92, -1.3], fov: 42, ap: 9 },
    movieIn:   { pos: [0.2, 1.18, 1.75], look: [-0.42, 0.95, -1.3], fov: 40, ap: 10 },
    game:      { pos: [-0.85, 1.05, 1.85], look: [-0.4, 0.92, -1.25], fov: 42, ap: 10 },
    gameIn:    { pos: [-0.75, 1.05, 1.5], look: [-0.4, 0.95, -1.25], fov: 40, ap: 11 },
    coffee:    { pos: [0.0, 1.25, 1.7], look: [-0.42, 0.98, -1.3], fov: 44, ap: 10 },
    coffeeIn:  { pos: [-0.05, 1.22, 1.35], look: [-0.42, 1.0, -1.3], fov: 42, ap: 11 },
    gold:      { pos: [0.1, 1.3, 2.6], look: [-0.4, 0.9, -1.4], fov: 48, ap: 6 },
    today:     { pos: [0.25, 1.0, 1.9], look: [-0.38, 1.6, -1.3], fov: 48, ap: 6 },
  },
  // [time, shot, ease into it] — a key with no ease is a CUT
  camera: [
    [0, "hook"], [2.95, "hookIn", "inOut"],
    [3.0, "shoulder"], [4.25, "shoulder"],
    [4.25, "movie"], [5.95, "movieIn", "inOut"],
    [5.95, "shoulder2"], [6.45, "shoulder2"],           // cut back to the TV: paused
    [6.45, "movieIn"], [6.95, "movieIn"],
    [7.0, "game"], [10.15, "gameIn", "inOut"],
    [10.2, "coffee"], [13.6, "coffeeIn", "inOut"],
    [15.4, "gold"], [25.55, "gold"],
    [25.6, "today"], [28.6, "today"],
  ],

  /* ---------------- sound (tools/build.mjs) ---------------- */
  audio: {
    musicVolume: 0.8, fxVolume: 1.0, voVolume: 1.0,
    ceiling: -1.5, voRms: -19, duckMusic: 7, duckFx: 3,
    nightBpm: 84,          // the lo-fi bed under the problem scenes
    goldBpm: 112,          // the warm groove from the flash on
  },
};

/* ---------------- the voiceover ----------------
   Temporary voice (Kokoro "af_heart", generated locally) so the timing is real; swap it for the
   supplied narration later. at = when the line starts (pushed later if the previous line is still talking),
   say = spoken text, show = caption (null = no caption: the words are already on screen). */
window.OC.vo = {
  voice: "af_heart",
  moods: {
    wry: { speed: 1.06, pitch: 1.0 },
    firm: { speed: 0.92, pitch: 0.97 },
    happy: { speed: 1.14, pitch: 1.03 },
  },
  lines: [
    { id: "h1", at: 0.3, mood: "wry", say: "You cut hair all day. Now you finally sit down." },
    { id: "m1", at: 3.15, mood: "wry", say: "Movie night. Play.", show: "Movie night. Play." },
    { id: "m2", at: 5.05, mood: "wry", say: "...and a message.", show: "…and a message." },
    { id: "g1", at: 7.1, mood: "wry", say: "Okay. Game time." },
    { id: "g2", at: 9.3, mood: "wry", say: "Nope.", show: "…nope." },
    { id: "c1", at: 10.35, mood: "wry", say: "Coffee?" },
    { id: "c2", at: 11.7, mood: "wry", say: "You get the idea." },
    { id: "s1", at: 13.85, mood: "firm", say: "Stop.", show: null },
    { id: "i1", at: 15.55, mood: "happy", say: "Meet Chairo." },
    { id: "i2", at: 16.5, mood: "happy", speed: 1.2, say: "The booking app that runs your appointments for you." },
    { id: "j1", at: 19.0, mood: "happy", say: "Clients join your barbershop by name." },
    { id: "j2", at: 21.0, mood: "happy", say: "And only yours." },
    { id: "b1", at: 22.55, mood: "happy", say: "They book on their own." },
    { id: "b2", at: 24.3, mood: "happy", say: "No more DMs." },
    { id: "t1", at: 25.75, mood: "happy", say: "You just see your day, and show up to cut." },
    { id: "e1", at: 28.9, mood: "happy", say: "Chairo.", show: null },
    { id: "e2", at: 29.7, mood: "happy", say: "Cut hair, not DMs.", show: null },
  ],
};
window.OC.captions = [];   // GENERATED into vo-timing.js by tools/build.mjs

window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" } };
