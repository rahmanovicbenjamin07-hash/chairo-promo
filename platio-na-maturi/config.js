/* config.js: "Platio je na maturi" (platio-na-maturi/, 2026-12-17). Base = jesi-otvoren (newest copy of the evo-me-za-pet / dolazim-27 engine:
   tight bubble punctuation, bubbles over the speaker's head, `views` for slide transitions, the glass outro).
   episodes/matura.js holds the lines (vo), cues, sfx, and (browser) the picture. Voices since v13 (owner ok): ElevenLabs eleven_v4, one take per line (tools/eleven-v4.mjs, then
   tools/v4-pick.mjs): Kenan = Ivan (at 16: +3 semitones), Haris = Slobodan, Mirza = Martin, new client = Dominik, photographer = Sara. Free edge takes of v1-v12: assets/vo/. */
window.Z = {
  episode: "matura",
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19, tempo: { kenan: 1.24, tell: 1.26, kid: 1.2, mirza18: 1.2, mirza: 1.2, haris: 1.22, novi: 1.22, foto: 1.2 } },
  voiceEq: "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2",
  squeeze: { thr: -38, maxPause: 0.12, keep: 0.08, head: 0.02, tail: 0.05 },
  captions: false, headline: null,
  maxLength: 48, endHold: 0.6, fadeOut: 0.35, endSeconds: 0,
  music: { file: "assets/audio/music-funk.wav", volume: 0.3, floorDb: -27, edit: { stops: [], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },
  ambience: [], ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 }, shop: { sign: "BRKO BARBER" },
  endCta: { lines: ["Pošalji ovo frizeru", "kod kojeg ideš", "od prvog dana."], barber: "Uzmi Chairo besplatno · link u bio" },
  booking: { appFont: "Inter", statusTime: "9:41", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: {} };
