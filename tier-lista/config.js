/* config.js: "Tier lista" (tier-lista/, 2026-12-18). Engine = anketa / vjeran-frizeru / kod-njenih (lib/engine2d.js + people2d.js), one room: Brko Barber.
   Script of record: NARACIJA.md (approved 2026-12-18, outro B). Lines, cues, sfx and the picture: episodes/tier.js. App screens: lib/app-posebni.js (Posebni klijenti +
   Kartica vjernosti, ported 1:1 from growth-features). The five tier clips play inside the polaroids (engine2d `sh.pip` + `sh.zoom`).
   Voices: owner round 10 (2026-12-18, owner OK'd ElevenLabs): every role on ElevenLabs eleven_v4, one call per character (tools/eleven-v4.mjs, raw takes
   assets/vo-takes/raw/<who>-all.mp3) cut per line by tools/v4-cut.mjs; the edge-tts stand-ins of v1–v12 are in assets/vo-takes/edge/. */
window.Z = {
  episode: "tier",
  voice: { provider: "files", dir: "assets/vo-takes", ext: "wav", lufs: -19, tempo: { kenan: 1.1, haris: 1.14, tarik: 1.12, dino: 1.2, faruk: 1.2, edin: 1.1 } },   // owner round 10: ElevenLabs v4 takes (tools/eleven-v4.mjs → tools/v4-cut.mjs), atempo per character
  voiceEq: "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2",   // the owner's cleanup EQ
  squeeze: { thr: -38, maxPause: 0.14, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false, headline: null, maxLength: 48, endHold: 0.8, fadeOut: 0.35, endSeconds: 0,
  music: { file: "assets/audio/music-funk.wav", volume: 0.3, floorDb: -27, edit: { stops: [], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },
  ambience: [], ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 }, clock: 17 * 60 + 20,
  endCta: { q: "Imaš li ti svoju listu klijenata?", lines: ["Napiši", "FRIZER", "u komentar"], sub: "i dobiješ aplikaciju besplatno" },   // owner round 5
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
