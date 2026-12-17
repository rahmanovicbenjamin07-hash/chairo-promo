/* config.js: "Pola šest" (pola-sest/, 2026-12-17). Engine = vjeran-frizeru / kod-njenih (lib/engine2d.js + people2d.js) + panels.
   Script of record: NARACIJA.md (approved, outro A). The picture, lines, cues and sfx: episodes/pola-sest.js; the phone screens: lib/app.js + lib/film.js.
   Voices since v5: ElevenLabs eleven_v4 (owner ok 2026-12-17), one take per line (tools/eleven-v4.mjs, then tools/v4-pick.mjs): narrator = Sara, Kenan = Ivan,
   Emir = Martin, Dino = Dominik, Faruk = Slobodan, Haris (id amar) = Luka, Tarik = Boris, the bearded man = Jusuf. The free takes of v1-v4: assets/vo-takes/edge/. */
window.Z = {
  episode: "pola-sest",
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19, tempo: { nar: 1.3, kenan: 1.24, emir: 1.22, dino: 1.24, faruk: 1.2, amar: 1.24, tarik: 1.2, senad: 1.2 } },
  voiceEq: "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2",
  squeeze: { thr: -38, maxPause: 0.14, keep: 0.1, head: 0.02, tail: 0.04 },
  captions: false, headline: null, maxLength: 60, endHold: 0.6, fadeOut: 0.35, endSeconds: 0,
  music: { file: "assets/audio/music-funk.wav", volume: 0.3, floorDb: -27, edit: { stops: [], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },
  ambience: [], ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  /* outro A: one clear instruction, no logo, no counter */
  endCta: { lines: ["Hoćeš ovo", "u svoj salon?", 'Napiši <span class="fz">FRIZER</span>', "u komentar", "i dobiješ besplatno."] },
  /* app truth (growth-features: i18n bs/bookings.ts, send-push/copy.ts) */
  push: { cancel: ["Termin otkazan", "Dino: Šišanje, pet 18.12. u 18:00"], free: ["Oslobodio se termin", "Šišanje · Kenan, pet 18.12. Zakaži dok je slobodan."], novi: ["Novi termin", "Emir: Šišanje, pet 18.12. u 18:00"] },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: { appFont: "Plus Jakarta Sans", statusTime: "11:20", barbers: [{ name: "Kenan", sub: "Šišanje, brada", next: "", look: "kenan" }], services: [{ name: "Šišanje", sub: "30 min", price: "15 KM" }], chips: [], days: [{ label: "Petak", sub: "18. decembar", long: "Petak, 18. decembar", phrase: ["u ", "petak"] }], dayPick: 0, barberPick: 0, timePick: 0, timesStart: [], timesPick: [], done: { label: "", seeYou: "", service: "", price: "", tile: ["18", "DEC"], range: "", when: "", rows: [], calendar: "", button: "" }, title: ["Kenan", " mi radi", "šišanje", ","] }, lock: { date: "petak, 18. decembar", time: "17:31", count: 0, messages: [] } };
