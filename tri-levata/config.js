/* config.js — THE source of truth for "Tri levata u 19:55" (round 1, 2026-12-14). Built on ja-sam-prvi's code (drawn 2D world,
   lib/people2d.js figures, the red-tape headline, bubbles, whips, punch-ins); the story is SPEC.md / NARACIJA.md.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (plain JS, no imports).
     npm run build → speaks the lines (edge-tts stand-ins), writes timing.js, mixes assets/audio/mix.wav (synth music + sfx)
   Dates: tonight = Monday 14.12.2026 (19:55 → 20:00); the booking = Tuesday 15.12. 09:00. */
window.Z = {
  /* ---------- 1. the voices ---------- edge-tts stand-ins ONLY (memory 2026-12-13: no ElevenLabs until the owner asks).
     Natural brisk rates; config.squeeze trims dead air, never tempo. The announcer is pitched down + a short echo tail (line.af). */
  voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+8%" },
  voices: {
    leo: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+8%" },
    l1: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+12%", pitch: "+8Hz" },
    l2: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+6%", pitch: "-16Hz" }   /* sr-RS Nicholas came back as gibberish (Whisper), dropped */,
    l3: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "-2%", pitch: "-22Hz" },
    ann: { provider: "edge", id: "bs-BA-GoranNeural", rate: "-6%", pitch: "-6Hz" },
    all: { provider: "edgeMix", parts: [{ id: "hr-HR-SreckoNeural", rate: "+10%", pitch: "+6Hz" }, { id: "bs-BA-GoranNeural", rate: "+6%", pitch: "-16Hz" }, { id: "hr-HR-SreckoNeural", rate: "+2%", pitch: "-22Hz" }] },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,
  headline: null,

  /* ---------- 2. the script (NARACIJA.md, word for word) ----------  gap = silence BEFORE the line (negative = overlap).
     Sound-only stretches the script designs in (music + sfx carry them, never silence): the fantasy hits before ann2 / ann3, the
     snap before v06, the 20:00 exterior + the whip to 09:00 before v10. The booking runs UNDER v07–v08 (orchestrator decision). */
  vo: [
    { id: "v01", who: "leo", gap: 0.0, say: "Pet do osam, zadnja mušterija gotova, a cura me čeka u autu." },
    { id: "v02", who: "l1", gap: 0.06, say: "Brate, nas trojicu na nulu, dvije minute svaki." },
    { id: "v03", who: "leo", gap: 0.06, say: "Ni \"selam\", ni \"radiš li\". Samo \"na nulu\".", speak: "Ni selam, ni radiš li. Samo na nulu." },
    { id: "v04", who: "l2", gap: -0.05, say: "Ajde ba, šta se mrštiš, nula je to." },
    { id: "v05", who: "leo", gap: 0.06, say: "Nula je dvije minute. Ja sam s curom od osam." },
    { id: "ann1", who: "ann", gap: 0.1, say: "Runda prva!", af: "asetrate=24000*0.9,aresample=24000,atempo=1.1111,aecho=0.8:0.5:60|120:0.22|0.12,volume=1.5" },
    { id: "ann2", who: "ann", gap: 2.3, say: "Završi ga!", af: "asetrate=24000*0.9,aresample=24000,atempo=1.1111,aecho=0.8:0.5:60|120:0.22|0.12,volume=1.5" },
    { id: "ann3", who: "ann", gap: 0.9, say: "Savršen fade!", speak: "Savršen fejd!", af: "asetrate=24000*0.9,aresample=24000,atempo=1.1111,aecho=0.8:0.5:60|120:0.22|0.12,volume=1.5" },
    { id: "v06", who: "l3", gap: 0.6, say: "Brate, jesi ti tu?" },
    { id: "v07", who: "leo", gap: 0.06, say: "Link je na vratima. Zakažite se." },
    { id: "v08", who: "l1", gap: 0.08, say: "A što ne danas?!" },
    { id: "v09", who: "leo", gap: 0.06, say: "Jer je danas cura." },
    { id: "v10", who: "all", gap: 1.7, say: "Dobro jutro, majstore!" },
    { id: "v11", who: "leo", gap: 0.06, say: "Vidi kako ste fini kad imate termin." },
    { id: "v12", who: "leo", gap: 0.08, say: "Frizeru, napiši FRIZER u komentar.", speak: "Frizeru, napiši frizer u komentar." },
  ],

  maxLength: 42,
  endHold: 0.6,
  fadeOut: 0.25,
  endSeconds: 0,

  /* ---------- 3. music ---------- synthesized in tools/build.mjs (style "fight", TODO): trap/drill bed in the shop → arcade fight
     track in the fantasy (hits on impacts) → record scratch + dead cut ≤ 0.4 s on the snap → beat back on v07 → lift on "cura". */
  music: { synth: true, style: "fight", bpm: 140, volume: 0.5, floorDb: -34 },
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {}, mx = Math.max;
    c.hook = 0;
    c.capeOff = L.w("v01", "gotova") - 0.05;
    c.toWin = L.w("v01", "cura") - 0.1;
    c.hookOff = c.toWin;
    c.doorBang = L.s("v02") - 0.12;
    c.point = L.w("v02", "nulu") - 0.05;
    c.leoFace = L.s("v03") - 0.08;
    c.chairDrop = L.s("v04") - 0.05;
    c.honk1 = L.e("v04") - 0.1;
    c.twitch = L.s("v05") - 0.06;
    c.flick = L.w("v05", "osam") - 0.1;
    /* the fantasy */
    c.fight = L.s("ann1") - 0.08;
    c.hit1 = L.e("ann1") + 0.25;
    c.hit2 = c.hit1 + 0.75;
    c.honkF = c.hit2 + 0.55;
    c.hit3 = c.honkF + 0.4;
    c.finish = L.s("ann2") - 0.04;
    c.fadeMid = L.e("ann2") + 0.1;
    c.land = L.s("ann3") - 0.05;
    c.snap = L.e("ann3") + 0.15;
    /* back to reality */
    c.nose = c.snap;
    c.pointDoor = L.s("v07") - 0.05;
    c.sticker = L.w("v07", "vratima") - 0.1;
    c.scan = c.sticker + 0.45;
    c.webIn = c.scan + 0.2;
    c.tapLeo = c.webIn + 0.32;
    c.tapSvc = c.tapLeo + 0.3;
    c.tapTime = c.tapSvc + 0.32;
    c.done = c.tapTime + 0.2;
    c.outrage = mx(c.done + 0.5, L.w("v08", "danas") - 0.1);
    c.jacket = L.s("v09") - 0.08;
    c.dark = L.w("v09", "cura") + 0.02;
    /* orchestrator 2026-12-14: the whole 20:00 exterior + the whip ≤ ~1.7 s: ONE ~1.1 s outside shot, the whip lands on the bench */
    c.ext = L.e("v09") + 0.12;
    c.lock = c.ext + 0.08;
    c.car = c.ext + 0.6;
    c.smile = c.car + 0.12;
    c.morning = L.s("v10") - 0.5;
    c.cape = L.s("v11") - 0.05;
    c.cta = L.s("v12") - 0.1;
    c.ctaAll = c.cta + 0.3;
    c.filmEnd = mx(c.cta + 2.7, L.e("v12") + 0.6);
    c.brand = c.filmEnd;
    c.taps = [c.tapLeo, c.tapSvc, c.tapTime];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  (TODO: full list) */
  sfx: [
    ["doorBang", "assets/sfx/x/door-kick.mp3", 0, 0.75, 0, 0.9], ["doorBang", "assets/sfx/es/doorbell-cut.wav", 0.06, 0.45, 0],
    ["point", "whoosh-short.mp3", -0.05, 0.25, 0],
    ["leoFace", "whoosh-short.mp3", -0.06, 0.3, 0],
    ["chairDrop", "thud.wav", 0.18, 0.5, 0],
    ["honk1", "assets/sfx/es/horn-cut.wav", 0, 0.55, 0], ["honk1", "assets/sfx/es/horn-cut.wav", 0.17, 0.55, 0],
    ["flick", "assets/sfx/dl/switch.mp3", 0, 0.3, 0], ["flick", "assets/sfx/dl/switch.mp3", 0.2, 0.25, 0],
    ["fight", "assets/sfx/dl/bell-ding.wav", 0, 0.5, 0, 1.2], ["fight", "impact-bass-1.mp3", 0.02, 0.5, 0],
    ["hit1", "assets/sfx/es/clipper-cut.wav", -0.18, 0.35, 0, 0.3], ["hit1", "assets/sfx/dl/punch-k2.wav", 0, 0.85, 0], ["hit1", "assets/sfx/dl/boing-short.wav", 0.3, 0.35, 0],
    ["hit2", "assets/sfx/dl/whip-crack.mp3", 0, 0.7, 0], ["hit2", "assets/sfx/x/door-kick.mp3", 0.34, 0.3, 0, 0.45],
    ["honkF", "assets/sfx/es/horn-cut.wav", 0, 0.6, 0], ["honkF", "assets/sfx/es/horn-cut.wav", 0.15, 0.6, 0],
    ["hit3", "assets/sfx/dl/spray.mp3", 0, 0.6, 0.17, 0.5], ["hit3", "assets/sfx/dl/spill.mp3", 0.2, 0.45, 0, 0.6],
    ["finish", "assets/sfx/dl/punch-u3.wav", 0, 0.5, 0],
    ["fadeMid", "assets/sfx/es/clipper-cut.wav", -0.1, 0.55, 0, 0.6], ["fadeMid", "whoosh-short.mp3", 0.35, 0.3, 0],
    ["land", "thud.wav", 0, 0.7, 0], ["land", "assets/sfx/dl/birds.mp3", 0.12, 0.35, 0, 1.3],
    ["snap", "assets/sfx/dl/rec-scratch.mp3", -0.04, 0.75, 0],
    ["pointDoor", "whoosh-short.mp3", -0.05, 0.3, 0],
    ["sticker", "pop.mp3", 0, 0.3, 0],
    ["scan", "ting.wav", 0, 0.3, 0],
    ["done", "chime.mp3", 0, 0.3, 0],
    ["outrage", "assets/sfx/dl/boing-short.wav", 0, 0.25, 0],
    ["jacket", "flap-short.wav", 0, 0.35, 0],
    ["dark", "assets/sfx/dl/switch.mp3", 0, 0.7, 0],
    ["lock", "assets/sfx/es/lock-cut.wav", 0, 0.6, 0],
    ["car", "assets/sfx/dl/car-door.mp3", 0, 0.75, 0],
    ["morning", "whoosh-short.mp3", -0.12, 0.5, 0],
    ["cape", "flap-short.wav", 0, 0.5, 0],
    ["cta", "whoosh-short.mp3", -0.05, 0.3, 0], ["ctaAll", "pop.mp3", 0, 0.3, 0],
  ],
  ambience: [["shop-ambience.mp3", "hook", "fight", 0.3], ["shop-ambience.mp3", "snap", "ext", 0.35], ["assets/sfx/es/street-amb.wav", "ext", "morning", 0.4], ["shop-ambience.mp3", "morning", "filmEnd", 0.25]],
  sfxLists: [["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null,
  clipper: null,
  buzzSfx: { msg: ["ting.wav", 0.1], call: ["ting.wav", 0.1], ping: null },
  buzzGain: [],
  cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  hookText: ["FRIZER, 19:55", "CURA ČEKA U AUTU."],
  sticker: { top: "ZAKAŽI ONLINE", url: "chairo.app/book/LEO" },
  /* the end: the glass quick CTA (lib/cta.js quick + glass), no logo, no counter; Leo says v12 over it */
  cta: { mode: "comment", quick: true, glass: true, glassDark: 0.5, glassBlur: 14, ask: false, kicker: false, lines: { l1: "Napiši", l2: "u komentar" },
    url: "chairo.app", zIndex: 75, chip: "i dobij aplikaciju besplatno" },
  booking: { appFont: "Plus Jakarta Sans" },   /* lib/screens.js reads it at load (only its reveal() is used here) */
  /* the web booking (bsaas-landing book.ts bs copy, word for word, as kako-radi round 13); "Tvoji podaci" + the email code skipped */
  web: { url: "chairo.app/book/LEO", shop: "Leo's Barbershop", barberTitle: "Izaberi frizera", serviceTitle: "Izaberi uslugu", timeTitle: "Izaberi dan i vrijeme",
    barbers: ["Leo"], services: [["Muško šišanje", "30 min", "15 KM"], ["Šišanje + brada", "45 min", "20 KM"], ["Brada", "20 min", "8 KM"]], pickService: 0,
    month: "decembar 2026.", days: [["pon", "14", "ponedjeljak, 14. decembar"], ["uto", "15", "utorak, 15. decembar"], ["sri", "16", "srijeda, 16. decembar"], ["čet", "17", "četvrtak, 17. decembar"], ["pet", "18", "petak, 18. decembar"]],
    fullDay: 0, pickDay: 1, times: ["09:00", "09:30", "10:00", "11:30", "13:00", "15:30"], pickTime: "09:00",
    doneTitle: "Termin je zakazan", doneBody: "Potvrdu s linkom za otkazivanje poslali smo na {email}.", email: "levat@email.com",
    reference: "Broj rezervacije", ref: "N9L3TQ", when: "Kada", whenValue: "utorak, 15. decembar 2026. u 09:00", barber: "Frizer", service: "Usluga", shopK: "Salon" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
