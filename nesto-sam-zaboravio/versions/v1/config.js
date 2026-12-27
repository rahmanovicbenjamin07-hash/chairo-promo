/* config.js: "Nešto sam zaboravio" (2026-12-27). Engine: kolika-je-plata (2.5D drawn, no music). episodes/zaboravio.js = lines, zaboravio-cues.js = named moments, zaboravio-sound.js = sounds, zaboravio-picture.js = the picture.
   Voices: free edge-tts until the owner asks for ElevenLabs. tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "zaboravio", speed: 1,
  voices: {
    tata: { v: "bs-BA-GoranNeural", rate: "+3%", pitch: "+4Hz", pan: 0 },
    sin: { v: "bs-BA-VesnaNeural", rate: "+0%", pitch: "+48Hz", pan: 0.14 },
    zena: { v: "hr-HR-GabrijelaNeural", rate: "+2%", pitch: "+0Hz", pan: 0.16 },
  },
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" }   /* as sjedi / na-nulu / kolika-je-plata */,
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
