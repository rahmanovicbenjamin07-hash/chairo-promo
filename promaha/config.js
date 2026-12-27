/* config.js: "Promaha" (2026-12-24). Engine: sjedi (no-music build). episodes/promaha.js = lines, cues, sounds; episodes/promaha-picture.js = the picture.
   NO MUSIC. Voices: ElevenLabs v4 since v3 (owner: "generate voices"): Kenan = Ivan, Haris = Luka, Tarik = Martin, Edin + Faruk's shout = Davor, Dino = Dominik, Emir = Boris, cut by tools/v4-cut.py; remove `takes` for the free ones (their choir = tools/shout.py). tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "promaha", speed: 1,
  voices: {
    kenan: { v: "bs-BA-GoranNeural", rate: "+22%", pitch: "-6Hz", pan: 0.12 },
    haris: { v: "hr-HR-SreckoNeural", rate: "+30%", pitch: "+38Hz", pan: 0 },
    tarik: { v: "bs-BA-GoranNeural", rate: "+26%", pitch: "+40Hz", pan: -0.3 },
    edin: { v: "hr-HR-SreckoNeural", rate: "+34%", pitch: "-6Hz", pan: -0.3 },
    emir: { v: "bs-BA-GoranNeural", rate: "+12%", pitch: "-26Hz", pan: -0.25 },
    dino: { v: "hr-HR-SreckoNeural", rate: "+34%", pitch: "-28Hz", pan: 0.28 },
  },
  takes: { dir: "assets/vo-takes", tempo: { kenan: 1.14, haris: 1.2, tarik: 1.12, edin: 1.25, emir: 1.16, dino: 1.18 } },
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
