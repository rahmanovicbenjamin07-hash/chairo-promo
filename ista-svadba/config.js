/* config.js: "Ista svadba" (ista-svadba/, 2026-12-17). Engine = vjeran-frizeru. Script of record: NARACIJA.md; picture, lines, cues, sfx: episodes/svadba.js.
   Voices: free edge-tts only (tools/edge-takes.mjs, then tools/v4-pick.mjs). */
window.Z = {
  episode: "svadba",
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19, tempo: { nar: 1.24, adnan: 1.18, kenan: 1.24, amar: 1.22, faruk: 1.2, haris: 1.2, tarik: 1.24, dino: 1.2, mirza: 1.2 } },
  squeeze: { thr: -38, maxPause: 0.12, keep: 0.08, head: 0.02, tail: 0.05 },
  captions: false, headline: null, maxLength: 53, endHold: 0.5, fadeOut: 0.35, endSeconds: 0,
  music: { file: "assets/audio/music-funk.wav", volume: 0.3, floorDb: -27, edit: { stops: [], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },
  ambience: [], ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 }, clock: 10 * 60,
  endCta: { lines: ['Napiši <span style="color:#E7C266">FRIZER</span>', "u komentar", ""], barber: "i dobiješ besplatno" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
