/* config.js: "Samo sekunda" (samo-sekunda/, 2026-12-23). Engine = platio-na-maturi / kod-njenih, newest fork (ubaci-malog/lib: elbows that never flip,
   bubbles beside the head, two bubbles at once). Script of record: NARACIJA.md (approved). One set, the tall column: lib/world.js.
   Lines + cues: episodes/sekunda.js · the picture: episodes/sekunda-picture.js · cast: lib/cast/cast.js · hands: lib/hands.js.
   NO MUSIC anywhere (owner, 2026-12-23): voices, real effects, room tone. */
window.Z = {
  episode: "sekunda",
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19, tempo: {} },
  voiceEq: "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2",
  squeeze: { thr: -38, maxPause: 0.14, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false, headline: null, maxLength: 50, endHold: 0.6, fadeOut: 0.35, endSeconds: 0,
  music: null,
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },
  ambience: [], ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
