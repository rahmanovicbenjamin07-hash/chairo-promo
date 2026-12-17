/* config.js: "Dvanaest recenzija" (dvanaest-recenzija/, 2026-12-17). Engine = vjeran-frizeru (lib/engine2d.js + people2d.js). Script of record: NARACIJA.md.
   Picture, lines, cues, sfx: episodes/recenzije.js. Voices: ElevenLabs eleven_v4, one call per character (tools/eleven-v4.mjs, raw/prompts.json), cut by tools/v4-cut.mjs; the free edge takes of v1 to v10 are in assets/vo-takes/edge/. */
window.Z = {
  episode: "recenzije",
  voice: { provider: "files", dir: "assets/vo-takes", ext: "wav", lufs: -19, fadeOut: 0.04, tempo: { nar: 1.15, kenan: 1.1, mirza: 1.12, dino: 1.14, tarik: 1.14, edin: 1.12 } },
  voiceEq: "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2",   // the owner's cleanup EQ (memory.md)
  squeeze: { thr: -46, maxPause: 0.12, keep: 0.08, head: 0.02, tail: 0.05 },
  captions: false, headline: null, maxLength: 46, endHold: 0.6, fadeOut: 0.35, endSeconds: 0,
  music: { file: "assets/audio/music-cut.wav", volume: 0.3, floorDb: -27, edit: { stops: [], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },
  ambience: [], ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 }, clock: 18 * 60 + 42,
  endCta: { lines: ["Hoćeš to za svoj salon?", "Napiši FRIZER", "u komentar"], barber: "Chairo · link u bio" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
