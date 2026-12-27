/* config.js: "Samo nemoj zvat" (2026-12-27). Engine: kolika-je-plata (2.5D drawn, no music). episodes/nemoj.js = lines, nemoj-cues.js = named moments, nemoj-sound.js = sounds, nemoj-picture.js = the picture.
   Voices: ElevenLabs v4 since v4 (owner 2026-12-27: "generate voices"): Haris = Luka, Tarik = Martin, Kenan = Ivan, the sister = Maja +4 semitones, cut by tools/v4-cut.py; remove `takes` for the free edge-tts voices (`voices`). tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "nemoj", speed: 1,
  voices: {
    haris: { v: "bs-BA-GoranNeural", rate: "+3%", pitch: "+10Hz", pan: 0 },
    tarik: { v: "hr-HR-SreckoNeural", rate: "+4%", pitch: "+26Hz", pan: -0.2 },
    kenan: { v: "hr-HR-SreckoNeural", rate: "+2%", pitch: "-14Hz", pan: 0.12 },
    sestra: { v: "bs-BA-VesnaNeural", rate: "+0%", pitch: "+45Hz", pan: 0.18 },
  },
  takes: { dir: "assets/vo-takes", tempo: { haris: 1.05, tarik: 1.04, kenan: 1.05, sestra: 1.08 } },
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" }   /* as sjedi / na-nulu / kolika-je-plata */,
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
