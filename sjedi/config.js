/* config.js: "Sjedi" (2026-12-24). Engine: auto-u-salonu (no-music build). episodes/sjedi.js = lines, cues, sounds; episodes/sjedi-picture.js = the picture.
   NO MUSIC (owner). Voices: ElevenLabs v4 since v13 (owner ok 2026-12-24): Kenan = Ivan, Tarik = Martin, Edin = Davor, Dino = Dominik, Mirza = Boris, Haris = Luka, cut by tools/v4-cut.py; remove `takes` for the free ones. tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "sjedi", speed: 1,
  voices: {
    kenan: { v: "bs-BA-GoranNeural", rate: "+28%", pitch: "-6Hz", pan: 0.14 },
    tarik: { v: "hr-HR-SreckoNeural", rate: "+30%", pitch: "+4Hz", pan: -0.12 },
    edin: { v: "bs-BA-GoranNeural", rate: "+16%", pitch: "-26Hz", pan: -0.26 },
    dino: { v: "hr-HR-SreckoNeural", rate: "+22%", pitch: "-26Hz", pan: -0.34 },
    mirza: { v: "bs-BA-GoranNeural", rate: "+26%", pitch: "+34Hz", pan: 0.18 },
    haris: { v: "hr-HR-SreckoNeural", rate: "+28%", pitch: "+36Hz", pan: 0 },
  },
  takes: { dir: "assets/vo-takes", tempo: { kenan: 1.15, tarik: 1.18, edin: 1.2, dino: 1.2, mirza: 1.24, haris: 1.24 } },
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" }   /* as samo-sekunda / auto-u-salonu v19 */,
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
