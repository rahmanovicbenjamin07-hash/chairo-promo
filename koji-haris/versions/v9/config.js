/* config.js: "Ti si umro?!" (folder koji-haris; v5, 2027-01-01, the owner's own idea and notes). Engine: pod-peskirom (timeline, bubbles, outro, audio); the picture is drawn fresh for every frame (episodes/haris-*.js, lib/draw.js, lib/face.js, lib/folk.js).
   episodes/haris.js = lines, haris-cues.js = named moments, haris-sound.js = sounds. Voices: ElevenLabs v4 since v9 (owner 2027-01-01: "Make voices with elevenlabs"): Kenan + outro = Ivan, Haris = Slobodan, Selma = Sara (her laugh too), cut by tools/v4-cut.py; remove `takes` for the free edge-tts voices. speed = the whole film (picture + voices): 1.2 from the first render. tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "haris", speed: 1.2, voiceSpeed: 1.2,
  voices: {
    kenan: { v: "bs-BA-GoranNeural", rate: "+4%", pitch: "+0Hz", pan: 0.14 },
    haris: { v: "hr-HR-SreckoNeural", rate: "+0%", pitch: "+4Hz", pan: -0.12 },
    dino: { v: "sr-RS-NicholasNeural", rate: "+4%", pitch: "-4Hz", pan: -0.1 },   /* reads Cyrillic only: `say` = the same words in Cyrillic */
    selma: { v: "bs-BA-VesnaNeural", rate: "+4%", pitch: "+0Hz", pan: 0.16 },   /* only a voice in the phone */
mirza: { v: "hr-HR-SreckoNeural", rate: "-4%", pitch: "-22Hz", pan: 0.2 },
  },
  takes: { dir: "assets/vo-takes", tempo: { kenan: 1, haris: 1, selma: 1 } },   /* single lines: takeTempo, dbT (level), fxT (effect) in episodes/haris.js */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
