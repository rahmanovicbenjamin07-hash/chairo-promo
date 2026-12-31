/* config.js: "Pod peškirom" (2026-12-30, card 3 of ideas/2026-12-30-2). Engine: samo-upalim-masinicu (2.5D drawn, no music, no bed). episodes/peskir.js = lines, peskir-cues.js = named moments, peskir-sound.js = sounds, peskir-*.js = the picture.
   Voices: ElevenLabs v4 since v2 (owner 2026-12-31: "generate voices so i can judge how it is"): Kenan + outro = Ivan, Haris = Slobodan, Dino = Dominik, the neighbour = Sara, cut by tools/v4-cut.py; remove `takes` for the free edge-tts voices (`voices`).
   speed = the whole film (picture + voices): 1.1 since v2 (owner: "put at 1.1x"). voiceSpeed = the voices alone. tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "peskir", speed: 1.1, voiceSpeed: 1.1,
  voices: {
    kenan: { v: "bs-BA-GoranNeural", rate: "+4%", pitch: "+0Hz", pan: 0 },
    haris: { v: "hr-HR-SreckoNeural", rate: "+0%", pitch: "+4Hz", pan: -0.16 },
    dino: { v: "sr-RS-NicholasNeural", rate: "+4%", pitch: "-4Hz", pan: 0.16 },   /* reads Cyrillic only: `say` = the same words in Cyrillic */
    amra: { v: "bs-BA-VesnaNeural", rate: "+4%", pitch: "+0Hz", pan: 0.1 },   /* the neighbour */
  },
  takes: { dir: "assets/vo-takes", tempo: { kenan: 1, haris: 1, dino: 1, amra: 1 } },   /* single lines: takeTempo in episodes/peskir.js */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
