/* config.js: "Samo upalim mašinicu" (2026-12-29). Engine: vidio-je / brojim-glave (2.5D drawn, no music, no bed). episodes/masinica.js = lines, masinica-cues.js = named moments, masinica-sound.js = sounds, masinica-shop.js + masinica-home.js = the picture.
   Voices: ElevenLabs v4 since round 7 (owner 2026-12-29: "generate voices then well decide"): Kenan + outro = Ivan, the client = Davor, the wife = Sara, Haris = Luka, cut by tools/v4-cut.py; remove `takes` for the free edge-tts voices (`voices`). speed = the whole film (picture + voices): 1.2 since round 3 (owner's words). voiceSpeed = the voices alone: 1.1 since round 9 (owner: "we can speed up the talking in the video at least to 1.1x"), 1 = as spoken, round 4-8 ("narrator is really fast, but the motion speed is okay"); the picture waits for the longer words, its movements keep `speed`. tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "masinica", speed: 1.2, voiceSpeed: 1.1,
  voices: {
    kenan: { v: "bs-BA-GoranNeural", rate: "+4%", pitch: "+0Hz", pan: -0.08 },
    haris: { v: "hr-HR-SreckoNeural", rate: "-6%", pitch: "+4Hz", pan: 0.1 },
    zena: { v: "bs-BA-VesnaNeural", rate: "+2%", pitch: "+0Hz", pan: 0.12 },
    senad: { v: "sr-RS-NicholasNeural", rate: "+4%", pitch: "-14Hz", pan: 0 },   /* the one with the tea on the bench; Cyrillic like klijent */
    klijent: { v: "sr-RS-NicholasNeural", rate: "+6%", pitch: "+0Hz", pan: 0.1 },   /* reads Cyrillic only: `say` = the same words in Cyrillic */
  },
  takes: { dir: "assets/vo-takes", tempo: { kenan: 1, klijent: 1, zena: 1, haris: 1 } },   /* their own pace; single lines: takeTempo in episodes/masinica.js */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
