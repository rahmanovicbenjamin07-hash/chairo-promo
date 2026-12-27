/* config.js: "Kod zubara" (2026-12-27). Engine: kolika-je-plata (2.5D drawn, no music). episodes/kod-zubara.js = lines, -cues.js = named moments, -sound.js = sounds, -picture.js = the picture.
   Voices: ElevenLabs takes (`takes`); `voices` = the free edge-tts voices of v1. tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "kod-zubara", speed: 1.1,   /* v5, owner: "whole video should be at 1.1x" (picture, voices and sounds together, pitch unchanged) */
  voices: {
    kenan: { v: "bs-BA-GoranNeural", rate: "+4%", pitch: "+0Hz", pan: 0 },
    zubar: { v: "hr-HR-SreckoNeural", rate: "+2%", pitch: "-8Hz", pan: -0.2 },
    sestra: { v: "bs-BA-VesnaNeural", rate: "+4%", pitch: "+0Hz", pan: 0.22 },
    covjek: { v: "bs-BA-GoranNeural", rate: "+2%", pitch: "-32Hz", pan: -0.3 },
  },
  takes: { dir: "assets/vo-takes", tempo: { kenan: 1.1, zubar: 1.1, sestra: 1.1, covjek: 1.12 } },   /* ElevenLabs v4 since v2 (owner 2026-12-27: "generate voices"): Kenan = Ivan, zubar = Martin, sestra = Sara, čovjek = Davor, cut by tools/v4-cut.py; remove `takes` for the free edge-tts voices */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" }   /* as sjedi / na-nulu / kolika-je-plata */,
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
