/* config.js: the SERIES config for "Vrati reket" (vrati-reket/, 2026-12-15). One project, one episode per render.
   `episode` picks the file episodes/<episode>.js: it adds the lines (vo), the cues, the sfx and the picture for that episode.
   tools/build.mjs loads this file, then the episode file, and points index.html at the episode script.
   STYLE = kod-njenih (drawn 2.5D multiplane world, people2d figures, centred speech bubbles for dialogue only, no moving mouths,
   narration without bubble or captions, the real funk track with dead stops, glass end card over the still-playing scene).
   Engine = jesi-budan (lib/budan2d.js) split into lib/engine2d.js + lib/set/* + lib/cast/* + lib/hud/*.
   Voices: v1–v6 free edge-tts stand-ins; v7 every role on ElevenLabs v4 (owner OK, 2026-12-15). Never sr-RS.
   ep2 r2 (owner, 2026-12-16): NO ElevenLabs until the owner says "generate": new / changed lines = edge stand-ins via voice.map in the episode. */
window.Z = {
  episode: "ep4",

  /* ---------- 1. voice ----------  v7 (owner: "u can generate elevenlabs v4 voices"): EVERY role on ElevenLabs eleven_v4, ONE take per
     line (credits are scarce). tools/eleven-v7.mjs → assets/vo-takes/raw (prompts.json = the exact texts + audio tags; API speed 1.1,
     Davor 1.0), free local Whisper (tools/transcribe.mjs --free; doubtful lines re-checked with Whisper large-v3 + parakeet),
     tools/v7-pick.mjs → assets/vo-takes/<id>.mp3 + words.json. Retried once: n3 ("Sad" lost), h2 ("bilo" heard "bio"). v8: b1 re-voiced (shouting drill sergeant), cta "za pet maraka". v9: + h3 (Haris, Slobodan, angry) and nt (narrator aside "Ahh, nećemo to.").
     Tarik (in scene) = Ivan jJ1MUnCKtrOI23TlUUHc · narrator (2nd person + CTA) = Dominik 5yVJCbHWDunWzfyT4PLW · bad guy 1 = Davor
     kpx2bGcCm6NK1UJ5jxMH · Haris = Slobodan adxhr4Ei7ASJ3Cz7fxwX · Mama = Sara 4vkn1E85GfXGoH86xgU7. voice.tempo (atempo, pitch
     kept) narrator 1.18, Tarik / Haris / Mama 1.12, bad guy 1 1.0 (slow, menacing); the owner's voiceEq on every line; inner pauses squeezed (per-line squeeze in the
     episode). v1–v6 edge stand-ins: git history / REVIEW.md. */
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19, tempo: { tarik: 1.12, tarikN: 1.18, haris: 1.12, mama: 1.12, bad1: 1.0 } },
  voiceEq: "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2",
  squeeze: { thr: -36, maxPause: 0.08, keep: 0.06, head: 0.02, tail: 0.04 },
  captions: false,
  headline: null,
  maxLength: 68, endHold: 0.6, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 2. music: kod-njenih's REAL recorded funk track at a fixed level; the episode sets the dead stops ---------- */
  music: { file: "assets/audio/music-funk.wav", volume: 0.27, floorDb: -36, edit: { stops: [], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },
  ambience: [], ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 3. look ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "" },

  /* ---------- 4. the series HUD (lib/hud/hud.js): the debt counter + the A/B vote card ---------- */
  series: {
    days: 14, debt: 5000,
    labels: { day: "DAN", debt: "DUG", earned: "ZARADIO" },
    vote: { kicker: "PART 2 · VI BIRATE", label: "Imaš bolju ideju? Napiši je, možda se pojaviš u partu 2.", foot: "Svaki komentar = 1 KM manje duga", follow: "Prati za part 2" },   // v7: owner wants the English "part"
  },
  booking: { appFont: "Plus Jakarta Sans", statusTime: "9:41", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: {} };
