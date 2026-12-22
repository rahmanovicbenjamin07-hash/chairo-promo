/* config.js: "Kao prošli put?" (kao-prosli-put/, 2026-12-22). Engine = platio-na-maturi. episodes/kps.js holds lines, cues, sounds; episodes/kps-picture.js the picture.
   NO MUSIC (owner). Voices: ElevenLabs eleven_v4 since v9 (owner ok): Kenan = Ivan, Emir = Martin, cut by tools/v4-cut.py; the free edge takes of v1-v8 stay in assets/vo (remove `takes` to hear them). tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "kps",
  speed: 1.05,   // the whole film: every time in timing.js / the picture is STORY time; the root timeline, the voices (pitch kept) and the sound times run 1.05x (owner, round 4)
  voices: {
    kenan: { v: "bs-BA-GoranNeural", rate: "+16%", pitch: "+0Hz" },
    emir: { v: "hr-HR-SreckoNeural", rate: "+14%", pitch: "+16Hz" },
  },
  takes: { dir: "assets/vo-takes", tempo: { kenan: 1.08, emir: 1.06 } },
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Pošalji ovo frizeru", "kod kojeg se uvijek", "šišaš „kao prošli put”."], barber: "Uzmi Chairo besplatno · link u bio" },
  note: { a: "Dvojka sa strane, gore makazama. Šiške ostaju." },
};
