/* config.js: "Na zvučniku" (2027-01-01, card 1 of ideas/2027-01-01-2). Engine: pod-peskirom (2.5D drawn, no music, no bed). episodes/zvuk.js = lines, zvuk-cues.js = named moments, zvuk-sound.js = sounds, zvuk-*.js = the picture.
   Voices: ElevenLabs v4 since v5 (owner 2027-01-01: "Generate voices now, so I can test"): Kenan + outro = Ivan, Haris = Slobodan, Dino = Dominik, mum = Maja, the girlfriend = Sara, cut by tools/v4-cut.py; remove `takes` for the free edge-tts voices (`voices`). speed = the whole film (picture + voices): 1.2 from the first render (owner asks for it nearly every time). tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "zvuk", speed: 1.2, voiceSpeed: 1.2,
  takes: { dir: "assets/vo-takes", tempo: { kenan: 1, haris: 1, dino: 1, mama: 1, cura: 1 } },   /* single lines: takeTempo in episodes/zvuk.js */
  voices: {
    kenan: { v: "bs-BA-GoranNeural", rate: "+0%", pitch: "+0Hz", pan: 0.14 },
    haris: { v: "hr-HR-SreckoNeural", rate: "+0%", pitch: "+4Hz", pan: -0.08 },
    dino: { v: "sr-RS-NicholasNeural", rate: "+0%", pitch: "-4Hz", pan: 0.05 },   /* reads Cyrillic only: `say` = the same words in Cyrillic. The same voice live and out of the speaker */
    mama: { v: "bs-BA-VesnaNeural", rate: "-4%", pitch: "-14Hz", pan: -0.3 },
    cura: { v: "sr-RS-SophieNeural", rate: "+0%", pitch: "+6Hz", pan: -0.3 },   /* his girlfriend */
  },
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
