/* config.js: "Zgrada" (2026-12-30). Engine: samo-upalim-masinicu / platio-na-maturi (2.5D drawn, no music, no bed). episodes/zgrada.js = lines, zgrada-cues.js = named moments, zgrada-sound.js = sounds, lib/building.js = the building + camera + lift, zgrada-*.js = the picture.
   Voices: ElevenLabs v4 since v4 (owner 2026-12-31: "this looks cool put it at 1.1x generate voices"): Kenan + outro = Ivan, Haris = Luka, Mirza = Martin, the groom = Dominik, the wife = Sara, cut by tools/v4-cut.py (also NE! and the scream); remove `takes` for the free edge-tts voices (`voices`). speed = picture + voices (1.1 in v5, 1.2 since v6, both the owner's words), voiceSpeed = the voices alone. tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "zgrada", speed: 1.2, voiceSpeed: 1.2,
  voices: {
    kenan: { v: "bs-BA-GoranNeural", rate: "+8%", pitch: "+0Hz", pan: 0 },
    haris: { v: "hr-HR-SreckoNeural", rate: "+5%", pitch: "+4Hz", pan: 0.08 },
    zena: { v: "bs-BA-VesnaNeural", rate: "+4%", pitch: "+0Hz", pan: -0.1 },
    mirza: { v: "sr-RS-NicholasNeural", rate: "+4%", pitch: "-14Hz", pan: 0 },   /* reads Cyrillic only: `say` = the same words in Cyrillic */
    mladoz: { v: "sr-RS-NicholasNeural", rate: "+8%", pitch: "+18Hz", pan: 0 },
  },
  takes: { dir: "assets/vo-takes", tempo: { kenan: 1, haris: 1, zena: 1, mirza: 1, mladoz: 1 } },   /* single lines: takeTempo in episodes/zgrada.js */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
