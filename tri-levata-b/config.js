/* config.js: the source of truth for "Tri levata u 19:55" in the KOD-NJENIH style (tri-levata-b, round 1, 2026-12-14).
   Same story / script as tri-levata/ (SPEC.md, NARACIJA.md); look, sound and end card copied from kod-njenih/:
   the drawn 2.5D multiplane world (lib/levati2d.js, from kod-njenih lib/njenih2d.js), people2d figures, centred speech bubbles,
   the held iPhone, the funk track with dead stops. Round 2: real boxing fantasy, the snap-back to Leo's same face, frizer-me-ostavio's glass CTA. Every time is a named cue computed from the voice.
   Dates: tonight = Monday 14.12.2026 (19:55 → 20:00); the booking = Tuesday 15.12. 09:00. */
window.Z = {
  /* ---------- 1. voice ----------  round 3: EVERY role on ElevenLabs eleven_v4 (the owner OK'd ElevenLabs for this film), one take per
     line, picked from 3–6 candidates by Scribe transcript (word-exact) + shortest natural length (tools/eleven-r3.mjs →
     assets/vo-takes/raw/cand, tools/r3-pick.py → assets/vo-takes/<id>.wav + words.json = Scribe words, phrase starts fixed from the
     signal). Leo = Ivan (jJ1MUnCKtrOI23TlUUHc), Levat 1 = Davor (kpx2bGcCm6NK1UJ5jxMH), Levat 2 = Slobodan (adxhr4Ei7ASJ3Cz7fxwX),
     Levat 3 = Dominik (5yVJCbHWDunWzfyT4PLW), v10 = the three layered; announcer (English) = "Tyler - Energetic Arena Announcer"
     (library GyIXYY876myKNtA1j8NI) + hall + low end (r3-pick.py). voice.tempo 1.1 (atempo, pitch kept; kod-njenih ran 1.22) on the characters only: the owner wants it fast; the announcer is untouched (line.tempo 1). Inner pauses squeezed.
     The owner's rule: no comma before a trailing address (brate / ba / majstore) or anywhere v4 would pause; bubbles keep punctuation. */
  voice: { provider: "files", dir: "assets/vo-takes", ext: "wav", lufs: -19, tempo: 1.1 },
  /* telefon-otkaz v6: the owner's cleanup EQ on every voice line (raw v4 takes sound hollow); the announcer has it baked in before
     his hall (line.noEq) */
  voiceEq: "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2",
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,
  headline: null,

  /* ---------- 2. the script (NARACIJA.md; round 2: v12 = the spoken frizer-me-ostavio outro) ----------
     gap = silence BEFORE the line (negative = overlap). Sound-only stretches: the fantasy hits, the snap, 20:00 → 09:00. */
  vo: [
    { id: "v01", who: "leo", gap: 0.0, say: "Pet do osam zadnja mušterija gotova a cura me čeka u autu" },
    { id: "v02", who: "l1", gap: 0.06, say: "Brate nas trojicu na nulu dvije minute svaki" },
    { id: "v03", who: "leo", gap: 0.06, say: "Ni selam ni radiš li samo na nulu" },
    { id: "v04", who: "l2", gap: -0.04, say: "Ajde ba šta se mrštiš nula je to" },
    { id: "v05", who: "leo", gap: 0.06, say: "Nula je dvije minute ja sam s curom od osam" },
    { id: "ann1", who: "ann", gap: 0.1, say: "Round one", tempo: 1, noEq: true, squeeze: false, to: 2.45, fade: [0.008, 0.25] },
    /* round 2: ONE announcer word at the knockout; round 3: the English fighting-game call "K.O." (was "Nokaut") */
    { id: "ann2", who: "ann", gap: 0.77, say: "K.O.", tempo: 1, noEq: true, squeeze: false, to: 1.45, fade: [0.008, 0.25] },
    { id: "v06", who: "l3", gap: 0.54, say: "Brate jesi ti tu" },
    { id: "v07", who: "leo", gap: 0.06, say: "Link je na vratima zakažite se" },
    { id: "v08", who: "l1", gap: 0.08, say: "A što ne danas" },
    { id: "v09", who: "leo", gap: 0.06, say: "Jer je danas cura" },
    { id: "v10", who: "all", gap: 1.7, say: "Dobro jutro majstore" },
    { id: "v11", who: "leo", gap: 0.06, say: "Vidi kako ste fini kad imate termin" },
    /* round 2: the frizer-me-ostavio outro, spoken by Leo over the glass CTA (no "." "?" inside a TTS line: commas) */
    { id: "v12", who: "leo", gap: 0.06, say: "Pošalji ovo svom frizeru a ti napiši jesi li ti nekad bio levat" },
  ],
  maxLength: 42, endHold: 0.6, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: kod-njenih's REAL recorded funk track (from aukcija, 65 s), dead stops on the big beats:
     the snap (it dies with the scratch, back on Leo's point), the lights-off on "cura" (back on the whip to the morning). ---------- */
  music: { file: "assets/audio/music-funk.wav", volume: 0.27, floorDb: -36, edit: { stops: [["mstop", "mres"], ["mstop2", "mres2"]], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {}, mx = Math.max;
    /* 1. 19:55, the cape comes off; the cura's headlights in the window */
    c.capeOff = L.w("v01", "gotova") - 0.05;
    c.toWin = L.w("v01", "cura") - 0.12;                // the camera swings to the window: the car, the cura
    /* 2. the three come in */
    c.doorBang = L.s("v02") - 0.14;
    c.point = L.w("v02", "nulu") - 0.05;
    c.leoFace = L.s("v03") - 0.06;
    c.chairDrop = L.s("v04") + 0.05;
    c.honk1 = L.e("v04") - 0.12;
    c.l3in = c.chairDrop + 0.35;                        // round 2: Levat 3 wanders up next to Leo (he is the one who waves at him after the fantasy)
    c.twitch = L.s("v05") - 0.04;
    c.flick = L.w("v05", "osam") - 0.1;
    /* 3. the fantasy (round 2): ACTUAL boxing, ~4.3 s, a hit every ~0.3 s, four continuous camera moves (lib/levati2d.js shot()).
       Leo tosses the trimmer, gloves pop on, guard up → jab-jab-cross (L1) → slips L2's haymaker → body shot + hook (L2 spins) →
       HONK (CURA bar) → big uppercut (L3 up in the air) → L1 + L2 charge from both sides, he ducks: heads bonk (double KO) →
       L3 staggers back in: the knockout straight, out through the door → "Nokaut!" → SNAP */
    const F = c.fight = L.s("ann1") - 0.08;
    c.toss = F + 0.1;                                   // the trimmer flies aside
    c.gloves = F + 0.28;                                // boxing gloves pop on, guard up
    c.j1 = F + 0.62; c.j2 = c.j1 + 0.3; c.cross = c.j2 + 0.3;      // Levat 1: jab, jab, cross
    c.slip = c.cross + 0.28;                            // Levat 2's haymaker over Leo's head
    c.body = c.slip + 0.22; c.hook = c.body + 0.3;      // body shot, hook (L2 spins)
    c.honkF = c.hook + 0.17;                            // HONK: the CURA bar drops
    c.upper = c.hook + 0.36;                            // the big uppercut (Levat 3 up in the air)
    c.bonk = c.upper + 0.4;                             // L1 + L2 charge, Leo ducks: heads bonk = double KO
    c.ko = mx(L.s("ann2") - 0.12, c.bonk + 0.4);        // the knockout straight: Levat 3 out through the door
    c.hits = [c.j1, c.j2, c.cross, c.body, c.hook, c.upper, c.bonk, c.ko];
    c.snap = L.e("ann2") + 0.24;                        // record scratch, hard cut back to Leo's SAME face
    c.mstop = c.snap - 0.02;                            // MUSIC DEAD STOP
    c.wave = c.snap + 0.08;                             // Levat 3's hand waves in front of Leo's eyes
    c.pull = c.snap + 0.3;                              // the camera pulls back: the three untouched
    c.wake = L.e("v06") - 0.12;                         // Leo blinks, snaps out of it
    /* 4. back to reality */
    c.pointDoor = L.s("v07") - 0.06;
    c.mres = c.pointDoor;
    c.l3back = c.pointDoor - 0.12;                      // Levat 3 steps back out of Leo's pointing arm
    c.sticker = L.w("v07", "vratima") - 0.08;
    c.scan = c.sticker + 0.5;
    c.webIn = c.scan + 0.12;
    c.tapLeo = c.webIn + 0.34;
    c.tapSvc = c.tapLeo + 0.32;
    c.tapTime = c.tapSvc + 0.34;
    c.done = c.tapTime + 0.16;
    c.outrage = mx(c.done + 0.55, L.w("v08", "danas") - 0.12);
    c.jacket = L.s("v09") - 0.1;
    c.dark = L.w("v09", "cura") + 0.02;
    c.mstop2 = c.dark;                                  // MUSIC DEAD STOP on the lights-off
    /* 5. 20:00 outside (one shot), then the whip to the morning */
    c.ext = L.e("v09") + 0.14;
    c.lock = c.ext + 0.1;
    c.car = c.ext + 0.62;
    c.smile = c.car + 0.12;
    c.morning = L.s("v10") - 0.5;
    c.mres2 = c.morning;
    c.cape = L.s("v11") - 0.05;
    /* 6. the frizer-me-ostavio outro: glass + dark over the still-playing morning, the whole block at once; ends ~0.6 s after the last word */
    c.cta = L.s("v12") - 0.04;
    c.filmEnd = L.e("v12") + 0.6;
    c.brand = c.filmEnd;
    c.whooshes = [c.toWin, c.leoFace, c.pointDoor, c.ext - 0.04, c.morning - 0.1];
    c.taps = [c.tapLeo, c.tapSvc, c.tapTime];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET: always below the voice
     (kod-njenih levels). Paths with a "/" are from the project root; the CC0 set in assets/sfx/dl (licences: tri-levata/REVIEW.md). */
  sfx: [
    ["capeOff", "flap-short.wav", 0, 0.09, 0, 0.35],
    ["doorBang", "assets/sfx/x/door-kick.mp3", 0, 0.32, 0, 0.8], ["doorBang", "door-bell.mp3", 0.05, 0.13, 0, 1.0],
    ["chairDrop", "thud.wav", 0.05, 0.2, 0],
    ["honk1", "assets/sfx/es/horn-cut.wav", 0, 0.22, 0], ["honk1", "assets/sfx/es/horn-cut.wav", 0.17, 0.22, 0],
    ["flick", "assets/sfx/dl/switch.mp3", 0, 0.12, 0], ["flick", "assets/sfx/dl/switch.mp3", 0.2, 0.1, 0],
    ["fight", "assets/sfx/dl/bell-ding.wav", 0, 0.22, 0, 1.2], ["fight", "impact-bass-1.mp3", 0.02, 0.16, 0],
    ["toss", "whoosh-short.mp3", 0, 0.1, 0], ["gloves", "flap-short.wav", 0, 0.12, 0, 0.3],
    ["j1", "assets/sfx/dl/punch-k4.wav", 0, 0.3, 0.057], ["j2", "assets/sfx/dl/punch-u1.wav", 0, 0.3, 0.055], ["cross", "assets/sfx/dl/punch-k3.wav", 0, 0.36, 0.08],
    ["slip", "whoosh-short.mp3", -0.08, 0.14, 0],
    ["body", "assets/sfx/dl/punch-u1.wav", 0, 0.32, 0.055], ["hook", "assets/sfx/dl/punch-k4.wav", 0, 0.34, 0.057],
    ["honkF", "assets/sfx/es/horn-cut.wav", 0, 0.24, 0], ["honkF", "assets/sfx/es/horn-cut.wav", 0.15, 0.24, 0],
    ["upper", "assets/sfx/dl/punch-k3.wav", 0, 0.38, 0.08], ["upper", "impact-bass-1.mp3", 0.01, 0.12, 0],
    ["bonk", "assets/sfx/dl/punch-u5.wav", 0, 0.34, 0.075], ["bonk", "assets/sfx/dl/birds.mp3", 0.2, 0.12, 0, 1.2],
    ["ko", "assets/sfx/dl/punch-k3.wav", 0, 0.4, 0.08], ["ko", "impact-bass-1.mp3", 0.01, 0.16, 0], ["ko", "assets/sfx/x/door-kick.mp3", 0.3, 0.16, 0, 0.6],
    ["snap", "assets/sfx/dl/rec-scratch.mp3", -0.06, 0.3, 0],
    ["sticker", "pop.mp3", 0, 0.1, 0],
    ["scan", "ting.wav", 0, 0.1, 0], ["scan", "haptic.wav", 0.02, 0.1, 0],
    ["done", "ting.wav", 0.02, 0.1, 0],
    ["outrage", "assets/sfx/dl/boing-short.wav", 0, 0.1, 0],
    ["jacket", "flap-short.wav", 0, 0.12, 0, 0.35],
    ["dark", "assets/sfx/dl/switch.mp3", 0, 0.3, 0],
    ["lock", "assets/sfx/es/lock-cut.wav", 0, 0.24, 0],
    ["car", "assets/sfx/dl/car-door.mp3", 0, 0.3, 0],
    ["cape", "flap-short.wav", 0, 0.18, 0, 0.35],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "LEO" },
  hookText: ["FRIZER, 19:55", "CURA ČEKA U AUTU."],
  sticker: { top: "ZAKAŽI ONLINE", url: "chairo.app/book/LEO" },
  /* round 2: the frizer-me-ostavio glass quick CTA (its config.js endCta + film.js/index.html #endg/#endq), copied as is */
  endCta: { lines: ["Pošalji ovo svom frizeru.", "Jesi li ti nekad bio levat?"], ask: "Napiši u komentar", barber: "Frizeri: Chairo je besplatan · link u biu" },
  booking: { appFont: "Plus Jakarta Sans" },   /* lib/screens.js reads it at load (only its reveal() is used here) */
  /* the web booking (bsaas-landing book.ts bs copy, word for word, as tri-levata / kako-radi) */
  web: { url: "chairo.app/book/LEO", shop: "Leo's Barbershop", barberTitle: "Izaberi frizera", serviceTitle: "Izaberi uslugu", timeTitle: "Izaberi dan i vrijeme",
    barbers: ["Leo"], services: [["Muško šišanje", "30 min", "15 KM"], ["Šišanje + brada", "45 min", "20 KM"], ["Brada", "20 min", "8 KM"]], pickService: 0,
    month: "decembar 2026.", days: [["pon", "14", "ponedjeljak, 14. decembar"], ["uto", "15", "utorak, 15. decembar"], ["sri", "16", "srijeda, 16. decembar"], ["čet", "17", "četvrtak, 17. decembar"], ["pet", "18", "petak, 18. decembar"]],
    fullDay: 0, pickDay: 1, times: ["09:00", "09:30", "10:00", "11:30", "13:00", "15:30"], pickTime: "09:00",
    doneTitle: "Termin je zakazan", doneBody: "Potvrdu s linkom za otkazivanje poslali smo na {email}.", email: "levat@email.com",
    reference: "Broj rezervacije", ref: "N9L3TQ", when: "Kada", whenValue: "utorak, 15. decembar 2026. u 09:00", barber: "Frizer", service: "Usluga", shopK: "Salon" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
