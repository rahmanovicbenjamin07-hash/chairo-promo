/* config.js: "Ana" (2027-01-01, card 1 of ideas/2027-01-01). Engine: pod-peskirom (2.5D drawn, no music, no bed). episodes/ana.js = lines, ana-cues.js = named moments, ana-sound.js = sounds, ana-*.js = the picture.
   Voices: ElevenLabs v4 since v4 (owner 2027-01-01: "Generate voices so I can see if it's good. Go ahead."): Kenan + outro = Ivan, Haris = Slobodan, Lana = Sara (as in mali-pita-za-tebe), Dino = Dominik, cut by tools/v4-cut.py; remove `takes` for the free edge-tts voices (`voices`). speed = the whole film (picture + voices): 1.2 from the first render. tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "ana", speed: 1.2, voiceSpeed: 1.2,
  voices: {
    kenan: { v: "bs-BA-GoranNeural", rate: "+4%", pitch: "+0Hz", pan: 0.1 },
    haris: { v: "hr-HR-SreckoNeural", rate: "+0%", pitch: "+4Hz", pan: -0.06 },
    lana: { v: "hr-HR-GabrijelaNeural", rate: "+2%", pitch: "+0Hz", pan: -0.14 },   /* the same Lana as in mali-pita-za-tebe */
    dino: { v: "sr-RS-NicholasNeural", rate: "+4%", pitch: "-4Hz", pan: 0.3 },   /* reads Cyrillic only: `say` = the same words in Cyrillic */
    mirza: { v: "bs-BA-GoranNeural", rate: "+4%", pitch: "+22Hz", pan: -0.35 },
  },
  takes: { dir: "assets/vo-takes", tempo: { kenan: 1, haris: 1, lana: 1, dino: 1 } },   /* single lines: takeTempo, dbT (level), fxT (effect) in episodes/ana.js */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
