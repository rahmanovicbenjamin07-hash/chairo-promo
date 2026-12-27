/* config.js: "Na nulu" (2026-12-24). Engine: sjedi (no-music build). episodes/na-nulu.js = lines, cues, sounds; episodes/na-nulu-picture.js = the picture.
   NO MUSIC. Voices: ElevenLabs since v10 (owner: "generate voices"): Dino = Dominik, Kenan = Ivan, Haris = Luka, one take per character, cut by tools/v4-cut.py; cta = the take of sjedi (Ivan).
   Remove `takes` for the free edge-tts voices (`voices`; their rates, `say` and `keep` are still in episodes/na-nulu.js). tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "na-nulu", speed: 1,
  voices: {
    dino: { v: "hr-HR-SreckoNeural", rate: "+4%", pitch: "+0Hz", pan: -0.1 },
    kenan: { v: "bs-BA-GoranNeural", rate: "+2%", pitch: "-6Hz", pan: 0.14 },
    haris: { v: "bs-BA-GoranNeural", rate: "+4%", pitch: "+30Hz", pan: 0.1 },
  },
  takes: { dir: "assets/vo-takes", tempo: { dino: 1.2, kenan: 1.1, haris: 1.2 } },   /* most lines have their own: `takeTempo` in the episode */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" }   /* as sjedi / samo-sekunda */,
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
