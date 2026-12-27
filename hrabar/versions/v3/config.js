/* config.js: "Hrabar" (2026-12-27). Engine: na-nulu (no-music build). episodes/hrabar.js = lines, cues, sounds; episodes/hrabar-picture.js = the picture.
   NO MUSIC. Free edge-tts voices only (tools/tts.py). Size of the man = pitch of his voice, never the rate. tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "hrabar", speed: 1,
  voices: {
    haris: { v: "bs-BA-GoranNeural", rate: "+0%", pitch: "+0Hz", pan: 0 },      /* tiny: pitch "+60Hz", giant: "-35Hz", set per line */
    sef: { v: "hr-HR-SreckoNeural", rate: "+0%", pitch: "-12Hz", pan: 0 },      /* phone: low, fx "phone"; in person: "+60Hz" */
    kenan: { v: "bs-BA-GoranNeural", rate: "+0%", pitch: "-6Hz", pan: -0.14 },
  },
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" }   /* as na-nulu */,
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
