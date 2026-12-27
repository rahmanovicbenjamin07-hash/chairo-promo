/* config.js: "Samo još jedan" (New Year special, 2026-12-24). Engine: auto-u-salonu (no-music build, 2.5D drawn). episodes/jedan.js = lines, cues, sounds; episodes/jedan-picture.js = the picture; lib/cast/cast.js = the cast.
   NO MUSIC. Voices: ElevenLabs v4 since v3 (owner ok 2026-12-24): Kenan = Ivan, Tarik 18/30/45 = Martin (45: -1.5 semitones), Tarik 70 = Jusuf, Amra = Sara (70: -2), son = Dominik +3, grandson = Luka +2, crowds = Dominik + Luka + Sara; cut by tools/v4-cut.py. Remove `takes` for the free ones. tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "jedan", speed: 1.1,
  voices: {
    kenan: { v: "bs-BA-GoranNeural", rate: "+14%", pitch: "-4Hz", pan: 0.18 },
    t18: { v: "hr-HR-SreckoNeural", rate: "+18%", pitch: "+18Hz", pan: -0.06 },
    t30: { v: "hr-HR-SreckoNeural", rate: "+16%", pitch: "+4Hz", pan: -0.06 },
    t45: { v: "hr-HR-SreckoNeural", rate: "+12%", pitch: "-10Hz", pan: -0.06 },
    t70: { v: "hr-HR-SreckoNeural", rate: "+6%", pitch: "-18Hz", pan: -0.06 },
    amra: { v: "bs-BA-VesnaNeural", rate: "+16%", pitch: "+0Hz", pan: -0.25 },
    amra70: { v: "hr-HR-GabrijelaNeural", rate: "+8%", pitch: "-14Hz", pan: -0.2 },
    sin: { v: "bs-BA-GoranNeural", rate: "+18%", pitch: "+30Hz", pan: -0.3 },
    unuk: { v: "bs-BA-GoranNeural", rate: "+20%", pitch: "+24Hz", pan: 0.1 },
    ua: { v: "bs-BA-GoranNeural", rate: "+8%", pitch: "+8Hz", pan: -0.5 },
    ub: { v: "hr-HR-SreckoNeural", rate: "+8%", pitch: "+10Hz", pan: 0.4 },
    uc: { v: "bs-BA-VesnaNeural", rate: "+8%", pitch: "+10Hz", pan: 0 },
  },
  takes: { dir: "assets/vo-takes", tempo: { kenan: 1.1, t18: 1.12, t30: 1.08, t45: 1.08, t70: 1.12, amra: 1.12, amra70: 1.1, sin: 1.1, unuk: 1.06, ua: 1.16, ub: 1.16, uc: 1.16 } },
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" }   /* as samo-sekunda / auto-u-salonu */,
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
