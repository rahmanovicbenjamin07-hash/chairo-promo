/* config.js: "Auto u salonu" (2026-12-23). Engine: kenan-nije-tu (no-music build) + the platio-na-maturi shop. episodes/auto.js = lines, cues, sounds; episodes/auto-picture.js = the picture; lib/auto.js = the car.
   NO MUSIC (owner). Voices: ElevenLabs v4 since v9 (owner ok): Kenan = Ivan, Emir = Luka, Tarik = Martin, cut by tools/v4-cut.py; remove `takes` for the free ones. tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "auto", speed: 1.1,
  voices: {
    kenan: { v: "bs-BA-GoranNeural", rate: "+25%", pitch: "-4Hz", pan: 0.12 },
    emir: { v: "hr-HR-SreckoNeural", rate: "+31%", pitch: "+14Hz", pan: 0 },
    tarik: { v: "bs-BA-GoranNeural", rate: "+29%", pitch: "+34Hz", pan: -0.2 },
  },
  takes: { dir: "assets/vo-takes", tempo: { kenan: 1.12, emir: 1.14, tarik: 1.14 } },
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" }   /* as samo-sekunda */,
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
