/* config.js: "Vjeran samo frizeru" (vjeran-frizeru/, 2026-12-17). Engine = dolazim-27 / kod-njenih (lib/engine2d.js + people2d.js), one room.
   Script of record: NARACIJA.md. The picture, lines, cues and sfx: episodes/vjeran.js. Voices: ElevenLabs eleven_v4 since v4 (owner ok), one take per line (tools/eleven-v4.mjs, then tools/v4-pick.mjs): Kenan = Ivan, Ona = Sara, Emir = Martin,
   Tarik = Slobodan, Dino = Dominik. The free edge-tts takes of v1-v3 are in assets/vo-takes/edge/. */
window.Z = {
  episode: "vjeran",
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19, tempo: { kenan: 1.2, ona: 1.22, emir: 1.22, tarik: 1.2, dino: 1.2 } },
  voiceEq: "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2",
  squeeze: { thr: -38, maxPause: 0.12, keep: 0.08, head: 0.02, tail: 0.05 },
  captions: false, headline: null, maxLength: 40, endHold: 0.6, fadeOut: 0.35, endSeconds: 0,
  music: { file: "assets/audio/music-funk.wav", volume: 0.3, floorDb: -27, edit: { stops: [], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },
  ambience: [], ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 }, clock: 18 * 60 + 42,
  endCta: { lines: ["Pošalji ovo nekome", "ko je vjeran", "samo frizeru."], barber: "Uzmi Chairo besplatno · link u bio" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
