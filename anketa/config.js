/* config.js: "Anketa" (anketa/, 2026-12-17). Engine = vjeran-frizeru / kod-njenih (lib/engine2d.js + people2d.js), two sets: a street and Brko Barber.
   Script of record: NARACIJA.md. The picture, lines, cues and sfx: episodes/anketa.js. App screens: lib/app-screens.js.
   Voices (v5): ElevenLabs eleven_v4, every role (tools/eleven-v4.mjs → cut → tools/v4-pick.mjs → tools/fix-words.mjs). The edge stand-ins: assets/vo-takes/edge/. */
window.Z = {
  episode: "anketa",
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19, tempo: { rep: 1.1, kenan: 1.1, mirza: 1.1, dino: 1.1, tarik: 1.12, edin: 1.1, b1: 1.1, b2: 1.1, b3: 1.12 } },
  voiceEq: "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2",   // the owner's cleanup EQ
  squeeze: { thr: -38, maxPause: 0.14, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false, headline: null, maxLength: 45, endHold: 0.6, fadeOut: 0.35, endSeconds: 0,
  music: { file: "assets/audio/music-funk.wav", volume: 0.3, floorDb: -27, edit: { stops: [], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },
  ambience: [], ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 }, clock: 17 * 60 + 12,
  mixGains: [1.9054607179632475,1.0715193052376064,1.023292992280754],   // v6: v5's sound gains pinned, so everything before the outro stays sample-identical
  endCta: { q: ["Frizeru, je l' istu", "muku mučiš?"], lines: ["Napiši", "FRIZER", "u komentar"], sub: "i šaljemo ti Chairo besplatno" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
