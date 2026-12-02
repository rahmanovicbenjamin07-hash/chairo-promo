/* config.js — "Ovako zarađuješ" · direction C: Blocky (toy-avatar 3D world, Three.js).
   THE source of truth: voice lines, cues, sounds, copy, palette. tools/build.mjs loads it with vm (plain JS).

     node tools/build.mjs     → speaks the voice (edge stand-in), writes timing.js, mixes assets/audio/mix.wav

   The picture: lib/world.js (the 3D world, a pure function of film time) + lib/film.js (DOM type, cards, brand close
   on the one paused GSAP timeline). Both read window.Z (this file) and window.Z.T (timing.js). */
window.Z = {
  voice: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+10%" },

  vo: [
    // ---- 1. hook: the narrator, close-up, straight into the lens ----
    { id: "v01", gap: 0.05, say: "Frizeru, ovako zarađuješ više.", noCap: true },   // the big type IS the line
    // ---- 2. before → after in the shop ----
    { id: "v02", gap: 0.55, say: "Dok ti šišaš, klijenti sami zakazuju.", noCap: true },
    // ---- 3. the client gets the reminder ----
    { id: "v03", gap: 0.45, say: "A aplikacija ih podsjeti da ne zaborave.", noCap: true },
  ],
  maxLength: 14,
  endHold: 0,
  endSeconds: 0,

  /* music: synthesized in tools/build.mjs ("bouncy" groove). 116 BPM, C major, kick on four, claps, offbeat hats,
     octave-bouncing pluck bass and a marimba hook; a lift into the "after"; bells + chord on the logo. */
  music: { synth: true, bpm: 116, volume: 0.5, style: "bouncy" },

  cues: (L) => {
    const c = {};
    const w = (id, word) => L.w(id, word);
    c.musicIn = 0;
    // 1. hook: word 1 is up on frame 0 (the thumbnail); the rest slam in as they are spoken
    c.hookWords = ["Frizeru,", "ovako", "zarađuješ", "više."].map((x, i) => (i ? w("v01", x) - 0.05 : 0));
    c.vise = w("v01", "više.");
    c.gesture = L.e("v01") - 0.15;                 // she turns and points to her side ("look")
    c.x1 = L.e("v01") + 0.05;                      // soft dissolve → the shop (0.45 s)
    c.x1e = c.x1 + 0.45;
    // 2. BEFORE: Kenan stopped mid-cut, phone buzzing, typing DMs; the client in the chair is annoyed
    c.buzz = c.x1 + 0.2;
    c.dms = [c.x1 + 0.3, c.x1 + 0.68];
    // AFTER: he puts the phone down on the station and cuts again; the phone lights up by itself
    c.flip = w("v02", "šišaš,") + 0.05;           // the switch starts (phone travels to the station)
    c.flipE = c.flip + 0.55;
    c.push1 = w("v02", "klijenti") - 0.08;        // "Novi termin" lights up on the station phone
    c.x2 = L.e("v02") + 0.35;                      // dissolve → Mirza's living room
    c.x2e = c.x2 + 0.45;
    // 3. the reminder
    c.push2 = w("v03", "podsjeti") - 0.15;
    c.ohRight = w("v03", "zaborave.") - 0.1;       // "oh right" face
    c.thumb = w("v03", "zaborave.") + 0.25;        // thumbs up
    // brand close
    c.brand = L.e("v03") + 0.55;                   // the dark comes down
    c.endIn = c.brand;
    c.endLogo = c.brand + 0.35;
    c.endWord = c.endLogo + 0.55;
    c.endUrl = c.endLogo + 0.85;
    c.filmEnd = c.endUrl + 2.15;
    return c;
  },

  /* [cue or seconds, file in assets/sfx, offset (s), volume, peak (s into the file)] — one sound per beat */
  sfx: [
    ["x1", "whoosh-short.mp3", 0.2, 0.22, 0.162],
    ["buzz", "buzz-0.42.wav", 0, 0.5, 0],
    ["flip", "thud.wav", 0.42, 0.35, 0],
    ["push1", "notification.mp3", 0, 0.42, 0.229],
    ["x2", "whoosh-short.mp3", 0.2, 0.18, 0.162],
    ["push2", "chime.mp3", 0, 0.32, 0.42],
    ["thumb", "pop.mp3", 0, 0.26, 0.12],
  ],
  ambience: [["shop-ambience.mp3", "x1", "x2e", 0.12], ["clipper.mp3", "flipE", "x2", 0.1]],
  sfxLists: [["dms", "pop.mp3", 0.22, 0.12]],

  /* ---------- look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151",
    yellow: "#FFD23F", orange: "#FF8A3D", mint: "#7CF2C4", lime: "#C6F432" },
  hook: { lines: [["Frizeru,"], ["ovako"], ["zarađuješ"], ["više."]] },
  dms: ["Ima li termin sutra?", "Možeš li u 5?"],          // the DMs he is stuck answering (generic bubbles)
  push1: { title: "Novi termin", body: "Mirza: Fade, pet 23.10. u 17:00" },
  push2: { title: "Sutra imaš termin", body: "Fade · Kenan, sutra u 17:00" },
  shopSign: "BRKO BARBER",
  url: "chairo.app",
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" } };
