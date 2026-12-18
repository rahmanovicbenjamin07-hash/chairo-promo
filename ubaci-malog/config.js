/* config.js: "Ubaci malog" (ubaci-malog/, 2026-12-18). Engine = anketa / kod-njenih (lib/engine2d.js + people2d.js), one set: Brko Barber.
   Script of record: NARACIJA.md (v2, approved). The picture, lines, cues and sfx: episodes/ubaci.js. App screens: lib/app-screens.js.
   Voices (round 4, owner on v6: "generate voices"): ElevenLabs eleven_v4, every role, ONE call per character (tools/eleven-v4.mjs →
   assets/vo-takes/raw/<who>-all.mp3 → tools/v4-cut.mjs --words → assets/vo-takes/<line>.wav + words.json). Mirza = Ivan, Lik = Martin,
   Ajdin = Sara +4 semitones. The edge-tts stand-ins (v1–v6) are kept in assets/vo-takes/edge/. */
window.Z = {
  episode: "ubaci",
  voice: { provider: "files", dir: "assets/vo-takes", ext: "wav", lufs: -19, tempo: { mirza: 1.08, lik: 1.06, ajdin: 1.0 } },
  voiceEq: "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2",
  squeeze: { thr: -38, maxPause: 0.14, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false, headline: null, maxLength: 34, endHold: 0.6, fadeOut: 0.35, endSeconds: 0,
  music: { file: "assets/audio/music-funk.wav", volume: 0.3, floorDb: -27, edit: { stops: [], endFade: "cta", endFadeLen: 1.6, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },
  ambience: [], ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 }, clock: 16 * 60 + 40,
  /* the outro (owner's pick 2026-12-18): the FRIZER comment glass card, one block, all at once; Mirza's voice first, the card ~0.1 s after */
  endCta: { lines: ["Napiši", "FRIZER", "u komentar"], chip: "besplatno za tvoj salon", url: "chairo.app" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
