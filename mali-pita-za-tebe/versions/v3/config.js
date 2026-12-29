/* config.js: "Mali pita za tebe" (2026-12-29). Engine: nesto-sam-zaboravio (2.5D drawn, no music). episodes/pita.js = lines, pita-cues.js = named moments, pita-sound.js = sounds, pita-picture.js = the picture.
   Voices: free edge-tts stand-ins (ElevenLabs only when the owner asks). rs = resampled (the boy: a man's voice made smaller, not a woman pitched up). speed = the whole film (picture + voices), 1.1 = the owner's usual. tools/build.mjs → timing.js + assets/audio/mix.wav */
window.Z = {
  episode: "pita", speed: 1.1,
  voices: {
    lana: { v: "hr-HR-GabrijelaNeural", rate: "+2%", pitch: "+0Hz", pan: -0.12 },
    kenan: { v: "bs-BA-GoranNeural", rate: "+2%", pitch: "+0Hz", pan: 0.12 },
    mali: { v: "bs-BA-GoranNeural", rate: "-6%", pitch: "+70Hz", pan: 0, rs: 1.24 },
  },
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Klikni", "LINK", "u bio"], chip: "besplatno za tvoj salon", url: "chairo.app" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
