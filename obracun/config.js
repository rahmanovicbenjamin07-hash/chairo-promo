/* config.js: "Obračun" (obracun/, 2026-12-17). Engine = vjeran-frizeru / kod-njenih (lib/engine2d.js + people2d.js), one room. Script of record: NARACIJA.md.
   The picture, lines, cues and sfx: episodes/obracun.js. Voices: ElevenLabs v4 (owner OK 2026-12-17; tools/eleven-v4.mjs + tools/v4-pick.mjs); the edge stand-ins are kept in assets/vo-takes-edge. */
window.Z = {
  episode: "obracun",
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19, tempo: { nar: 1.25, kenan: 1.2, adnan: 1.18, amar: 1.18 } },
  voiceEq: "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2",
  squeeze: { thr: -38, maxPause: 0.12, keep: 0.08, head: 0.02, tail: 0.05 },
  captions: false, headline: null, maxLength: 44, endHold: 0.6, fadeOut: 0.35, endSeconds: 0,
  music: { file: "assets/audio/music-funk.wav", volume: 0.3, floorDb: -27, edit: { stops: [], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },
  ambience: [], ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 }, clock: 21 * 60,
  endCta: { lead: ["Nemoj više trošiti", "vrijeme na obračun."], lines: ["Napiši", "FRIZER", "u komentar"], barber: "Chairo je besplatan za tvoj salon" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
