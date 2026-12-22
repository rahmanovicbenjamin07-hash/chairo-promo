/* config.js: "Dobro je" (dobro-je/, 2026-12-22). Engine = kao-prosli-put / platio-na-maturi. episodes/dj.js holds lines, cues, sounds; episodes/dj-picture.js the picture.
   NO MUSIC (owner). Voices: ElevenLabs v4 since v8 (owner ok): Kenan = Ivan, Edin + his reflections = Martin (Treći 1 semitone lower), cut by tools/v4-cut.py; remove `takes` for the free ones. tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "dj", speed: 1,
  voices: {
    kenan: { v: "bs-BA-GoranNeural", rate: "+16%", pitch: "+0Hz" },
    edin: { v: "hr-HR-SreckoNeural", rate: "+14%", pitch: "+14Hz" },
    drugi: { v: "hr-HR-SreckoNeural", rate: "-2%", pitch: "+10Hz", hollow: 0.2, gain: -3 },
    treci: { v: "hr-HR-SreckoNeural", rate: "+2%", pitch: "-10Hz" },
  },
  takes: { dir: "assets/vo-takes", tempo: { kenan: 1.08, edin: 1.06, drugi: 1.06, treci: 1.06 } },
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Pošalji ovo frizeru", "kojem uvijek kažeš", "„dobro je”."], barber: "Uzmi Chairo besplatno · link u bio" },
  note: "Malo krivo iza uha. Treći.",
};
