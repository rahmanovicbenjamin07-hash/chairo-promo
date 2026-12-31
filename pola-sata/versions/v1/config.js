/* config.js: "Pola sata" (2026-12-30). Engine: samo-upalim-masinicu / mali-pita-za-tebe (2.5D drawn, no music, no bed). episodes/sata.js = lines, sata-cues.js = named moments, sata-sound.js = sounds, sata-picture.js + the worlds = the picture.
   Voices: free edge-tts only (ElevenLabs only when the owner asks). speed 1 = as built; voices at their natural pace. tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "sata", speed: 1, voiceSpeed: 1,
  voices: {
    haris: { v: "hr-HR-SreckoNeural", rate: "+5%", pitch: "+4Hz", pan: -0.06 },
    otac: { v: "bs-BA-GoranNeural", rate: "+4%", pitch: "-10Hz", pan: 0.08 },
    dino: { v: "sr-RS-NicholasNeural", rate: "+5%", pitch: "+0Hz", pan: 0.12 },   /* reads Cyrillic only: `say` = the same words in Cyrillic */
    cura: { v: "bs-BA-VesnaNeural", rate: "+4%", pitch: "+0Hz", pan: 0 },
  },
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
