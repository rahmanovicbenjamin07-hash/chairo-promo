/* config.js: "I ti si se oslobodio" (oslobodio-se/, 2026-12-17). Source of truth for the film (script: NARACIJA.md).
   Engine = jesi-otvoren / dolazim-27 (lib/engine2d.js + lib/people2d.js, kod-njenih 2.5D drawn style). episodes/oslobodio.js = lines,
   cues, sfx, the picture; lib/film.js = the real phones + the glass outro. Voices: free edge-tts stand-ins only. */
window.Z = {
  episode: "oslobodio",

  /* ---------- 1. voice: edge-tts stand-ins (tools/tts.py), one voice per role; the narrator differs from every in-scene voice ---------- */
  /* v6: ElevenLabs eleven_v4, one take per line (tools/eleven-v4.mjs → v4-pick.mjs): Sara = Ajla, Martin = Tarik, Ivan = Kenan */
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19, tempo: { ajla: 1.16, tarik: 1.14, kenan: 1.16 } },
  voiceEq: "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2",   // the owner's cleanup EQ (memory.md)
  /* the old edge-tts stand-ins (v1–v5), unused with provider "files" */
  voices: {
    tarik: { id: "bs-BA-GoranNeural", rate: "+10%" },
    ajla: { id: "hr-HR-GabrijelaNeural", rate: "+10%" },
    kenan: { id: "hr-HR-SreckoNeural", rate: "+10%", pitch: "-14Hz" },
  },
  squeeze: { thr: -38, maxPause: 0.12, keep: 0.08, head: 0.02, tail: 0.05 },
  captions: false,
  headline: null,
  maxLength: 40, endHold: 0.6, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 2. music: kod-njenih's real recorded funk track at a fixed level; the episode sets the dead stop ---------- */
  music: { file: "assets/audio/music-funk.wav", volume: 0.3, floorDb: -27, edit: { stops: [], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },
  ambience: [], ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 3. look ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "BRKO BARBER" },

  /* ---------- 4. the end card (dolazim-27 v5 default: glass + one big line + one white label; no logo, no comment ask) ---------- */
  endCta: { lines: ["Pošalji ovo frizeru kod kojeg ne možeš uhvatiti termin."], barber: "Uzmi Chairo besplatno · link u bio" },

  /* ---------- 5. app truth (bsaas-app growth-features: i18n bs/bookings.ts, send-push/copy.ts, marketing screens 05-03 / 02-05) ---------- */
  push: { title: "Oslobodio se termin", body: "Šišanje · Kenan, pet 18.12. Zakaži dok je slobodan." },
  kenPush: [["Novi termin", "Tarik: Šišanje, pet 18.12. u 15:00"], ["Termin otkazan", "Dino: Šišanje, pet 18.12. u 15:00"]],
  clock: { mon: "19:20", wed: "17:42", wedDate: "srijeda, 16. decembar" },
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "17:42",
    barbers: [{ name: "Kenan", sub: "Šišanje, brada", next: "Pet 18.12. u 15:00", look: "kenan" }], services: [{ name: "Šišanje", sub: "30 min", price: "15 KM" }],
    chips: [], days: [{ label: "Petak", sub: "18. decembar", long: "Petak, 18. decembar", phrase: ["u ", "petak"] }], dayPick: 0, barberPick: 0, timePick: 0, timesStart: [], timesPick: ["15:00"],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Šišanje · 30 min", price: "15 KM",
      tile: ["18", "DEC"], range: "15:00 – 15:30", when: "Petak, 18. decembar · za 2 dana",
      rows: [["Plaćanje", "U salonu"], ["Gdje", "Brko Barber", "Upute"]],
      calendar: "Dodaj u kalendar", button: "Gotovo",
    },
    title: ["Kenan", " mi radi", "šišanje", ","],
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: { date: window.Z.clock.wedDate, time: window.Z.clock.wed, count: 0, messages: [] } };
