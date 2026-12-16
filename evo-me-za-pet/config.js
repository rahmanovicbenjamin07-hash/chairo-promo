/* config.js: "Evo me za pet" (evo-me-za-pet/, 2026-12-16). THE source of truth for the film.
   Engine = vrati-reket (lib/engine2d.js + lib/people2d.js, kod-njenih 2.5D drawn style): flat matte layers at depths, one camera,
   people2d figures, speech bubbles for dialogue only, no moving mouths, narration without bubble or captions, the REAL funk track
   (kod-njenih music-funk.wav) with dead stops, frizer-me-ostavio-b's glass outro over the still-playing last scene.
   `episode` picks episodes/<episode>.js: the lines (vo), cues, sfx, the picture (Z.picture) and the DOM layer (Z.film).
   Voices: r1–r6 free edge-tts stand-ins; r7 every role on ElevenLabs v4 (owner asked, 2026-12-16). Never sr-RS. */
window.Z = {
  episode: "evo",

  /* ---------- 1. voice ----------  r7 (owner: "go generate elevenlabs voices for this"): EVERY role on ElevenLabs eleven_v4, ONE take per
     line (credits are scarce). tools/eleven-v7.mjs → assets/vo-takes/raw (prompts.json = the exact texts + audio tags; API speed 1.1),
     free local Whisper (tools/transcribe.mjs --free; large-v3 for doubtful lines), tools/v7-pick.mjs → assets/vo-takes/<id>.mp3 + words.json
     (hand fixes carry a `note`). Cast: Kenan = Ivan jJ1MUnCKtrOI23TlUUHc · Adnan = Slobodan adxhr4Ei7ASJ3Cz7fxwX · Edin = Martin
     CgDf4YS1Sotf0h6n2vtV (r8; r7 was Marko "Conversational, Detached" at −5 dB: owner "so muted") · narrator = Dominik 5yVJCbHWDunWzfyT4PLW. voice.tempo = atempo (pitch kept) after the
     API speed; the owner's voiceEq on every line; inner pauses squeezed. v1–v6 edge stand-ins: assets/vo/ (kept on disk), REVIEW.md. Never sr-RS. */
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19, tempo: { kenan: 1.12, adnan: 1.12, edin: 1.12, nar: 1.18 } },
  voiceEq: "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2",
  squeeze: { thr: -36, maxPause: 0.08, keep: 0.06, head: 0.02, tail: 0.04 },
  captions: false,
  headline: null,
  maxLength: 44, endHold: 0.6, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 2. music: kod-njenih's real recorded funk track at a fixed level; the episode sets the dead stops ---------- */
  music: { file: "assets/audio/music-funk.wav", volume: 0.27, floorDb: -36, edit: { stops: [], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },
  ambience: [], ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 3. look ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "BRKO BARBER" },

  /* ---------- 4. the end card (frizer-me-ostavio-b endCta, the glass quick CTA; no logo, no counter) ---------- */
  endCta: { lines: ["Koliko si ti", "najviše kasnio", "kod frizera?"], ask: "Napiši u komentar", barber: "Frizeri: Chairo je besplatan · link u biu" },   // r4: the comment ask for reach

  /* ---------- 5. app truth (bsaas-app copy) ---------- */
  push: {
    dm: { title: "Adnan", body: "evo me za 5 min brate" },                                   // the DM on Kenan's lock screen (generic messenger)
    gf: { title: "Lejla ❤", body: "?" },                                                     // his girlfriend, 20:45
    remind: { title: "Termin uskoro", body: "Fade + brada · Kenan, danas u 10:00" },         // client reminder, 2 h before
    moved: { title: "Termin pomjeren", body: "Adnan: Fade + brada, sub u 11:30" },            // barber push
    fresh: { title: "Novi termin", body: "Tarik: Fade, sub u 10:00" },                        // barber push
  },
  booking: { appFont: "Plus Jakarta Sans", statusTime: "9:41", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: {} };
