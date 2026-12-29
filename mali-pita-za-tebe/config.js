/* config.js: "Mali pita za tebe" (2026-12-29). Engine: nesto-sam-zaboravio (2.5D drawn, no music). episodes/pita.js = lines, pita-cues.js = named moments, pita-sound.js = sounds, pita-picture.js = the picture.
   Voices: ElevenLabs v4 since v4 (owner 2026-12-29: "generate voices then well see"): Lana = Sara, Kenan + outro = Ivan, the boy = Teddy 2 semitones lower, cut by tools/v4-cut.py; remove `takes` for the free edge-tts voices (`voices`; rs = resampled). speed = the whole film (picture + voices, pitch unchanged): 1.2 since v6 (owner: "put the video at 1.2x"), 1.1 before. tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "pita", speed: 1.2,
  voices: {
    lana: { v: "hr-HR-GabrijelaNeural", rate: "+2%", pitch: "+0Hz", pan: -0.12 },
    kenan: { v: "bs-BA-GoranNeural", rate: "+2%", pitch: "+0Hz", pan: 0.12 },
    mali: { v: "bs-BA-GoranNeural", rate: "-6%", pitch: "+70Hz", pan: 0, rs: 1.24 },
  },
  takes: { dir: "assets/vo-takes", tempo: { lana: 1.04, kenan: 1.04, mali: 1 } },   /* a line can have its own: takeTempo (and level dbT) in episodes/pita.js */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
