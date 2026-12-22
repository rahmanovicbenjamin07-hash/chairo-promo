/* config.js: "Ovo niste vi" (ovo-niste-vi/, 2026-12-22). Engine = platio-na-maturi (newest 2.5D copy). Script: NARACIJA.md.
   episodes/<episode>.js holds lines, cues, sfx; episodes/<…>-picture.js the picture.
   episode "film" = the whole film; "signature" = the approved ~4 s test (renders/test-signature-v2.mp4). NO MUSIC in this film (owner 2026-12-22): music is null, only voices, effects and room sound. */
window.Z = {
  episode: "film",
  /* THE PHOTO: one place on the screen for the whole film (a passport photo, 35 × 45). Nothing may animate these numbers.
     y was 1060 in the test clip; the whole scene sits 140 px lower now, so the bubbles above the heads clear the platform header. */
  PHOTO: { x: 540, y: 1200, w: 440, h: 566, border: 22 },
  /* SPEED of the whole film (owner, v4: 1.1). Everything below and in episodes/ stays written in STORY seconds (speed 1); the picture's clock runs at this rate at a
     native 30 fps, voices are stretched ONCE from their source take (tempo × speed, pitch kept), effects, beds, pauses and the outro shrink with it. */
  speed: 1.1,
  /* v7 (owner 2026-12-22: "use elevenlabs for the voices"): eleven_v4, one call per character (assets/vo-takes/raw), cut by tools/v4-cut.py, word starts by tools/v4-words.mjs.
     tempo here = the TOTAL stretch of the take (config.speed is not multiplied in); a line can override it (line.tempo). */
  voice: { provider: "files", dir: "assets/vo-takes", ext: "wav", lufs: -18, tempo: { pol: 1.28, tarik: 1.2, tell: 1.32, t20: 1.22, tel: 1.18, sal: 1.24, bank: 1.22, rec: 1.2, mat: 1.05, lej: 1.2, kenan: 1.2 } },
  voiceEq: "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2",   // the owner's cleanup EQ
  voices: {   // the free edge-tts stand-ins of v1–v6 (used only with provider "edge")
    pol: { id: "bs-BA-GoranNeural", pitch: "-10Hz", rate: "-2%", tempo: 1.12 },
    tarik: { id: "hr-HR-SreckoNeural", rate: "-4%", tempo: 1.2 },
    tell: { id: "hr-HR-SreckoNeural", rate: "+6%", tempo: 1.22 },
    t20: { id: "hr-HR-SreckoNeural", pitch: "+8Hz", rate: "-4%", tempo: 1.2 },
    tel: { id: "bs-BA-GoranNeural", rate: "+8%", tempo: 1.2 },
    sal: { id: "bs-BA-VesnaNeural", pitch: "-12Hz", rate: "-6%", tempo: 1.16 },
    bank: { id: "bs-BA-VesnaNeural", pitch: "+34Hz", rate: "+6%", tempo: 1.14 },
    rec: { id: "bs-BA-GoranNeural", pitch: "+16Hz", tempo: 1.12 },
    mat: { id: "hr-HR-SreckoNeural", pitch: "-16Hz", rate: "-4%", tempo: 1.12 },
    lej: { id: "bs-BA-VesnaNeural", pitch: "+8Hz", rate: "+2%", tempo: 1.18 },   // script: Gabrijela for bank + Lejla; edge-tts returned no audio for that voice on 2026-12-22
    kenan: { id: "bs-BA-GoranNeural", tempo: 1.2 },
  },
  squeeze: { thr: -38, maxPause: 0.14, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false, headline: null,
  maxLength: 52, endHold: 0.6, fadeOut: 0.3, endSeconds: 0,
  music: null,
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  endCta: { lines: ["Pošalji ovo nekome", "ko ima najgoru", "sliku u pasošu."], barber: "Uzmi Chairo besplatno · link u bio" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, lock: {} };
