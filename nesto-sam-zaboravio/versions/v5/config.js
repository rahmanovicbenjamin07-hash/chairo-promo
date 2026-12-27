/* config.js: "Nešto sam zaboravio" (2026-12-27). Engine: kolika-je-plata (2.5D drawn, no music). episodes/zaboravio.js = lines, zaboravio-cues.js = named moments, zaboravio-sound.js = sounds, zaboravio-picture.js = the picture.
   Voices: ElevenLabs v4 since v2 (owner 2026-12-27: "we can generate voices"): Tata = Dominik, the wife = Sara, the boy = Teddy +3 semitones (since v4; Maja +4 = "sounds like a little girl"), cut by tools/v4-cut.py; remove `takes` for the free edge-tts voices (`voices`). tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "zaboravio", speed: 1.1,   /* owner, v3: the whole film (picture and voices) 1.1x, pitch unchanged. All cues are in story time = finished time x 1.1 */
 
  voices: {
    tata: { v: "bs-BA-GoranNeural", rate: "+3%", pitch: "+4Hz", pan: 0 },
    sin: { v: "bs-BA-VesnaNeural", rate: "+0%", pitch: "+48Hz", pan: 0.14 },
    zena: { v: "hr-HR-GabrijelaNeural", rate: "+2%", pitch: "+0Hz", pan: 0.16 },
  },
  takes: { dir: "assets/vo-takes", tempo: { tata: 1.08, sin: 1.04, zena: 1.06 } },   /* some lines have their own: `takeTempo` in the episode */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { pre: "Ako si frizer,", lines: ["klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" }   /* as sjedi / na-nulu / kolika-je-plata */,
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
