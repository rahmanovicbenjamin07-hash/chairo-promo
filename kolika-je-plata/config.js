/* config.js: "Kolika je plata?" (2026-12-27). Engine: na-nulu / drzi-ovo (2.5D drawn, no music). episodes/plata.js = lines, plata-cues.js = named moments, plata-sound.js = sounds, plata-picture.js = the picture.
   Voices: ElevenLabs v4 since v4 (owner 2026-12-27: "generate voices"): Edin = Luka, Dino = Dominik, Tarik = Martin, Faruk = Davor, Kenan = Ivan, Senad = Boris, cut by tools/v4-cut.py; remove `takes` for the free edge-tts voices (`voices`). tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "plata", speed: 1.1,   /* owner on v5: the whole film (picture and voices) 1.1x, pitch unchanged; v7: no line held back, only the scream l16 keeps its own tempo. All cues are in story time = finished time x 1.1; timing-real.js has the finished seconds, for the check tools */
 
  voices: {
    edin: { v: "bs-BA-GoranNeural", rate: "+4%", pitch: "+6Hz", pan: 0 },
    dino: { v: "hr-HR-SreckoNeural", rate: "+2%", pitch: "-8Hz", pan: -0.16 },
    tarik: { v: "hr-HR-SreckoNeural", rate: "+2%", pitch: "+30Hz", pan: -0.28 },
    faruk: { v: "bs-BA-GoranNeural", rate: "+2%", pitch: "-30Hz", pan: -0.36 },
    kenan: { v: "bs-BA-GoranNeural", rate: "+2%", pitch: "-14Hz", pan: 0.18 },
    senad: { v: "hr-HR-SreckoNeural", rate: "-2%", pitch: "-32Hz", pan: -0.3 },
  },
  takes: { dir: "assets/vo-takes", tempo: { edin: 1.05, dino: 1.05, tarik: 1.08, faruk: 1.08, kenan: 1.08, senad: 1.02 } },   /* some lines have their own: `takeTempo` in the episode */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" }   /* as sjedi / na-nulu */,
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
