/* config.js: "Brojim glave" (2026-12-27). Engine: kolika-je-plata / na-nulu (2.5D drawn, no music). episodes/glave.js = lines, glave-cues.js = named moments, glave-sound.js = sounds, glave-picture.js = the picture.
   Voices: ElevenLabs v4 since v4 (owner 2026-12-27: "then generate voices"): Haris = Luka, Kenan = Ivan, Dino = Dominik, the watch = Sara, Emir = Teddy (a real boy's voice, since v5), cut by tools/v4-cut.py; remove `takes` for the free ones (`voices`). tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "glave", speed: 1.2,
  voices: {
    haris: { v: "bs-BA-GoranNeural", rate: "+4%", pitch: "+8Hz", pan: 0 },
    emir: { v: "bs-BA-VesnaNeural", rate: "+2%", pitch: "+60Hz", pan: 0.1 },
    kenan: { v: "bs-BA-GoranNeural", rate: "+2%", pitch: "-14Hz", pan: 0.16 },
    dino: { v: "hr-HR-SreckoNeural", rate: "+2%", pitch: "-8Hz", pan: -0.16 },
    sat: { v: "bs-BA-VesnaNeural", rate: "+4%", pitch: "+0Hz", pan: 0 },
  },
  takes: { dir: "assets/vo-takes", tempo: { haris: 1, emir: 1, kenan: 1, dino: 1, sat: 1 } },   /* their own pace; the whole film runs at `speed` */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" }   /* as sjedi / na-nulu / kolika-je-plata */,
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
