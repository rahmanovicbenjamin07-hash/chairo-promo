/* config.js: "Vidio je" (2026-12-29). Engine: brojim-glave (2.5D drawn, no music). episodes/vidio.js = lines, vidio-cues.js = named moments, vidio-sound.js = sounds, vidio-picture.js = the picture.
   Voices: ElevenLabs v4 since round 2 (owner 2026-12-29: "generate voices also for this"): Haris = Slobodan (round 3; Luka before), Faruk = Martin, Edin = Dominik, Kenan = Ivan, client = Davor, cut by tools/v4-cut.py; remove `takes` for the free stand-ins. speed = the whole film (picture + voices), 1.2 = owner, round 3. tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "vidio", speed: 1.2,
  voices: {
    haris: { v: "bs-BA-GoranNeural", rate: "+3%", pitch: "+8Hz", pan: 0.08 },
    faruk: { v: "hr-HR-SreckoNeural", rate: "+4%", pitch: "+20Hz", pan: -0.2 },
    edin: { v: "hr-HR-SreckoNeural", rate: "+3%", pitch: "-8Hz", pan: -0.04 },
    kenan: { v: "bs-BA-GoranNeural", rate: "+2%", pitch: "-18Hz", pan: 0.1 },
    klijent: { v: "hr-HR-SreckoNeural", rate: "+1%", pitch: "-20Hz", pan: -0.12 },
  },
  takes: { dir: "assets/vo-takes", tempo: { haris: 1, faruk: 1, edin: 1, kenan: 1, klijent: 1 } },   /* their own pace; single lines: takeTempo in episodes/vidio.js */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" }   /* as sjedi / brojim-glave */,
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
