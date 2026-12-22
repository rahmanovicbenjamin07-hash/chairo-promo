/* config.js: "Kenan nije tu" (kenan-nije-tu/, 2026-12-22). Engine = kao-prosli-put. episodes/knt.js holds lines, cues, sounds; episodes/knt-picture.js the picture; lib/kosa.js the hair.
   NO MUSIC. Voices: ElevenLabs eleven_v4 since v6 (owner: "make voices"), cut by tools/v4-cut.py; remove `takes` to hear the free edge stand-ins of v1-v5 (and use ja-0..2.wav in knt.js). tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "knt", speed: 1,
  voices: {
    haris: { v: "hr-HR-SreckoNeural", rate: "+20%", pitch: "+22Hz", pan: 0.1 },
    dino: { v: "bs-BA-GoranNeural", rate: "+12%", pitch: "+20Hz", pan: -0.12 },
    tv: { v: "bs-BA-VesnaNeural", rate: "+12%", pitch: "-4Hz", pan: 0 },
    cop: { v: "bs-BA-GoranNeural", rate: "+2%", pitch: "-22Hz", pan: 0 },
    kom: { v: "hr-HR-SreckoNeural", rate: "+36%", pitch: "+6Hz", pan: 0 },
    gol: { v: "bs-BA-GoranNeural", rate: "+8%", pitch: "+44Hz", pan: 0 },
    emir: { v: "hr-HR-SreckoNeural", rate: "+4%", pitch: "-16Hz", pan: 0 },
    kenan: { v: "bs-BA-GoranNeural", rate: "+16%", pitch: "+0Hz", pan: 0 },
  },
  takes: { dir: "assets/vo-takes", tempo: { haris: 1.1, dino: 1.1, tv: 1.12, cop: 1.08, kom: 1.08, gol: 1.05, emir: 1.06, kenan: 1.06 } },
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Pošalji ovo frizeru", "koji ne smije", "na odmor."], barber: "Uzmi Chairo besplatno · link u bio" },
};
