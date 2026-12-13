/* config.js — THE source of truth for "Telefon daje otkaz" (ne-dodje-b's flat shop + rig, the poziv hook).
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (plain JS, no imports).

     npm run build   → reads the voice takes, writes timing.js, mixes assets/audio/mix.wav

   No hand-typed seconds for the picture: every cue below comes from the voice (L.w(id, "word")).
   lib/cta.js (loaded before this file) adds the shared end CTA lines + cues (comment mode, quick + glass as ne-dodje-b r7). */
window.Z = {
  /* ---------- 1. the voice ----------
     v5 (owner OK for ElevenLabs, round 5): every role on ElevenLabs eleven_v4 with audio tags (tools/eleven-v5.mjs, prompts in
     snimak/v5/prompts.json, candidates in snimak/v5/cand/), one file per line in snimak/v5/<id>.mp3 (raw takes, no cuts).
     Words: Scribe (snimak/v5/<id>.scribe.json) with phrase starts fixed from the signal → snimak/v5/<id>.json (tools/v5-pick.py).
       narrator + CTA = owner's pick 4vkn1E85GfXGoH86xgU7 (v01 ×1.05)
       phone          = Slobodan adxhr4Ei7ASJ3Cz7fxwX since v7; v8 = angry no-sigh takes in snimak/v8/ (tools/eleven-v8.mjs,
                        tools/v8-pick.py, no tempo)
                        (round 7: Marko sounded roomy; owner pick after
                        snimak/phone-audition/), takes in snimak/v7/ (tools/eleven-v7.mjs, tools/v7-pick.py; v02 ×1.08, v05 ×1.05)
       Kenan          = Davor (as v1)
     The v2–v4 edge-tts stand-ins stay in snimak/edge/ (unused). */
  voice: { provider: "recording", lines: "snimak/v5/{id}.mp3" },
  /* v6 (round 6, owner picked E in snimak/ab/): cleanup EQ on EVERY voice line (narrator, phone, Kenan, CTA), after any atempo,
     against the hollow "inside a well" sound: cut mud at 380 Hz, lift presence at 3.8 kHz and air at 9 kHz. Same takes, same timing. */
  voiceEq: "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2",

  /* ---------- 2. the script (readable copy in NARACIJA.md; keep identical) ----------
     say: the words ("|" splits the subtitle) · cap: subtitle text when it differs · noCap: no subtitle · gap: s before the line */
  vo: [
    // hook: frame 0 Kenan mid-cut on Mirza, the phone on the counter buzzing; the hook type IS the line
    // v3 (owner note 1): ONE continuous run, regenerated as one sentence with a comma (edge leaves a ~0.1 s breath, no stop)
    // v5: ElevenLabs take with no pause anywhere (no silence >= 60 ms under -45 dB between "frizer" and "telefon"), ×1.05
    { id: "v01", who: "nar", gap: 0, tempo: 1.05, say: "Zamisli da si frizer, | usred šišanja, i opet telefon!", noCap: true },
    // re-hook (gap = the jump): the buzzing stops, the phone jumps up off the counter, gets its legs mid-air, lands
    // upright and the tired face comes on as it lands; "Brate." right away (v3 note 2: no lock-screen hold, no silent-sigh wait)
    // v5: the take opens with a real sigh (~1 s, Scribe [uzdah]); gap 0.98 = the sigh starts 0.1 s after the landing
    // (c.upLand = L.e(v01) + 0.88), after the pop/thud and once the boing has faded; "Brate." follows the sigh
    // v7: Slobodan take v02-6 (Scribe [uzdah] 0.06–1.38 then the words exactly), ×1.08 (slow, exhausted read)
    // v8 (owner, round 8: no sigh, it rants AS it jumps): Slobodan take v02-1 `[furious] [shouting] [fast]`, no sigh/breath (voiced
    // from 0.095 s in the file), no tempo. gap 0.60 = the line starts 0.22 s after take-off (c.sitUp = L.e(v01) + 0.38),
    // i.e. "Brate!" begins mid-jump, before the landing (c.upLand = take-off + 0.5)
    { id: "v02", who: "phone", file: "snimak/v8/v02.mp3", gap: 0.6, say: "Brate! | Četrdeset sedmi poziv danas!" },
    // v8: angry/decisive v03-3, snappy back-and-forth: gaps v03 0.05 → v04 0.03 → v05 0 (it snaps back right after Kenan)
    { id: "v03", who: "phone", file: "snimak/v8/v03.mp3", gap: 0.05, say: "Ja dajem otkaz!" },
    { id: "v04", who: "kenan", gap: 0.03, say: "A ko će mi zakazivat?", cap: "A ko će mi zakazivat’?" },
    // the app: the phone turns its screen to Kenan (over his shoulder), the real client booking flow plays on it
    // v5: from 0.36 s skips the take's 0.3 s lead-in breath (noise, zcr 5–7 kHz) before "Čero"; ×1.05
    // v7: Slobodan take v05-2 has no lead-in breath (0.10 s is the "Č" itself), so no `from`
    // v8: v05-5 `[shouting] Čero! [defiant] [fast]` = the inat snap, no gap after Kenan; v06-1 `[defiant] [cocky] [fast]`
    { id: "v05", who: "phone", file: "snimak/v8/v05.mp3", gap: 0, say: "Čero! Klijenti vide slobodne termine i zakažu sami!", cap: "Chairo! Klijenti vide slobodne termine i zakažu sami!", noCap: true },
    { id: "v06", who: "phone", file: "snimak/v8/v06.mp3", gap: 0.06, say: "Ja idem na more!" },
    // payoff: the phone walks out of the shop → the beach, "Novi termin" banners land on its screen
    { id: "v07", who: "nar", gap: 0.1, say: "Telefon ne može više? | Ne mora. Neka zakažu sami." },
  ],
  cta: { mode: "comment", ask: true, askGap: 0.05, lineGap: 0.03, quick: true, glass: true, glassDark: 0.5, glassBlur: 14, kicker: false,
    quickTop: 530, lines: { l1: "Napiši", l2: "u komentar" }, offer: "i dobiješ aplikaciju besplatno", url: "chairo.app", zIndex: 75, hold: 1.2,
    /* v2: no counter (owner note 6: the "još 27 mjesta" label + countdown removed; lib/cta.js draws none without count) */ },
  maxLength: 40,
  endHold: 0,
  endSeconds: 0,

  /* ---------- 3. music: poziv v2 groove at 108 BPM from frame 0 (cues.lift = 0: no tense intro), a bell on the first banner
     (cues.rowIn), the biggest at the CTA (tools/build.mjs). The beach adds the sea under it; the groove never drops. */
  music: { synth: true, bpm: 108, volume: 0.46 },

  /* ---------- 4. cues: every picture/sound moment, from the voice ----------
     L.s(id) line start · L.e(id) line end · L.w(id, "word") that word's first letter */
  cues: (L) => {
    const c = {};
    c.musicIn = 0; c.lift = 0;
    // 1. hook: the type slams in with the words, two boxes
    c.hookA = ["Zamisli", "da", "si", "frizer,"].map((w, i) => (i ? L.w("v01", w) - 0.04 : 0));
    c.hookSwap = L.w("v01", "usred") - 0.06;
    c.hookB = ["usred", "šišanja,", "i opet", "opet", "telefon!"].map((w) => L.w("v01", w) - 0.04);
    c.hookOut = L.e("v01") + 0.02;
    c.buzz = [0.02, L.w("v01", "frizer,") - 0.1, L.w("v01", "šišanja,") + 0.05, L.w("v01", "telefon!") - 0.05];   // the vibrate pattern
    // v3 note 1: shot 1 is ONE continuous shot: a single slow eased push from frame 0 to c.stop (lib/film.js), no cut/punch-in
    // 2. re-hook: the buzzing stops → silence beat → it sits up → tired face → legs push it up → arms
    c.stop = L.e("v01") + 0.08;
    c.freeze = c.stop + 0.05;                         // Kenan's clipper stops mid-stroke
    c.sitUp = c.stop + 0.3;                           // v2: it JUMPS up off the counter (no pivot rotation)
    c.upLand = c.sitUp + 0.5;                         // … lands upright on its new legs (squash + settle)
    c.legs = c.sitUp + 0.14;                          // the legs grow mid-air
    c.stare = c.sitUp + 0.1;                          // Kenan + Mirza turn to the counter
    c.arms = c.upLand + 0.14;                         // arms out onto its hips after the landing
    c.face = c.sitUp;                                 // v8: the ANGRY face fades on at take-off (0.3 s), so "Brate!" is seen mid-jump
    c.camOut = c.upLand + 0.45;                       // v8: the camera eases back out of the face where it did in v7 (was v02 start + 0.35)
    c.camRe = c.sitUp - 0.05;
    // v02 / v03: angry brows/lids from the face on (v8: the tired droop is gone; c.sigh only times a blink now); v03: the bag
    c.sigh = c.face + 0.1;
    c.bag = L.w("v03", "dajem") - 0.15; c.sling = c.bag + 0.32;
    // v04 Kenan panics (mid-stroke, clipper back on); the phone puts its sunglasses on while he says it
    c.unfreeze = L.s("v04") - 0.05;
    c.glasses = L.w("v04", "ko") - 0.05; c.zip = c.glasses + 0.12; c.glassesOn = c.glasses + 0.6;
    c.camK = L.s("v04") - 0.1;
    // 3. the app: it turns its screen to Kenan (squash) → cut over Kenan's shoulder on the turn (same-place action)
    c.turn = L.s("v05") - 0.2;
    c.ots = c.turn + 0.2;                             // the OTS shot: it finishes the turn, sunglasses pushed up, the app on
    c.tap1 = L.w("v05", "Klijenti") - 0.05;           // 1/3 Kenan → Nastavi
    c.svc = c.tap1 + 0.32;                            // 2/3 the service drum rolls to Fade
    c.tap2 = Math.max(L.w("v05", "slobodne"), c.svc + 0.5);   // Nastavi → 3/3
    c.day = c.tap2 + 0.36;                            // the day drum rolls Danas → Utorak
    c.time = c.day + 0.36;                            // the time drum rolls to 17:00
    c.tapZ = Math.max(L.w("v05", "zakažu"), c.time + 0.48);   // Zakaži
    c.done = c.tapZ + 0.06;                           // Zakazano
    c.faceBack = L.s("v06") + 0.12;                   // Zakazano → its face again, the sunglasses drop
    // 4. out: back to the wide; it hops off the counter, walks to the door, pushes it open, walks out
    c.wide = L.w("v06", "more!") - 0.08;
    c.hop = c.wide + 0.25; c.land = c.hop + 0.42;
    c.door = c.land + 0.08; c.walk0 = c.land + 0.12; c.walk1 = c.walk0 + 1.05;
    c.doorShut = c.walk1 + 0.05;
    c.nSteps = 10; c.steps = Array.from({ length: c.nSteps }, (_, i) => c.walk0 + (i + 0.5) * (c.walk1 - c.walk0) / c.nSteps);
    // 5. payoff: the beach (soft dissolve on "Ne mora."), the "Novi termin" banners land one by one
    c.beach = L.w("v07", "Ne mora") - 0.32; c.beachD = 0.5;
    c.ban1 = L.w("v07", "Neka") - 0.05;
    c.ban2 = Math.max(L.w("v07", "zakažu"), c.ban1 + 0.5);
    c.ban3 = Math.max(L.w("v07", "sami."), c.ban2 + 0.5);
    c.rowIn = c.ban1;                                 // music: the bell on the first banner
    // 6. the shared CTA: glass over the continuing beach (lib/cta.js: cta, ctaType, ctaAll, ctaCount[], filmEnd)
    Object.assign(c, window.ChairoCTA.cues(L, window.Z.cta, { start: c.ban3 + 0.7 }));
    return c;
  },

  /* ---------- 5. sound effects: [cue, file in assets/sfx, offset (s), volume, peak (s into the file)] — one per beat ---------- */
  sfx: [
    // v3 note 3: the jump is heard: a cartoon spring boing on take-off (Freesound #731262, CC0, cut to 0.65 s, fade 0.3–0.65 s so it is gone before "Brate.":
    // assets/sfx/dl/boing-cut.wav) and a light pop + soft thud on the landing (repo pop.mp3 / thud.wav); v2's whoosh + mid-air pop out
    // v8: "Brate!" now starts 0.22 s after take-off, so the boing is shortened to 0.22 s (fade 0.10–0.22, assets/sfx/dl/boing-short.wav
    // cut from boing-cut.wav): gone before the first word; the landing pop lands inside "Brate!", so it is lowered 0.7 → 0.5
    ["sitUp", "assets/sfx/dl/boing-short.wav", 0, 0.6, 0],
    ["upLand", "pop.mp3", 0, 0.5, 0.116],
    ["upLand", "thud.wav", 0, 0.35, 0],
    ["sling", "flap-short.wav", 0, 0.35, 0],
    ["zip", "assets/sfx/dl/zip-cut.wav", 0, 0.5, 0.15],
    ["glassesOn", "click-soft.mp3", 0, 0.45, 0.073],
    ["turn", "whoosh-short.mp3", 0, 0.2, 0.162],
    ["tap1", "click-soft.mp3", 0, 0.6, 0.073],
    ["svc", "tick.wav", 0.1, 0.3, 0],
    ["tap2", "click-soft.mp3", 0, 0.6, 0.073],
    ["day", "tick.wav", 0.1, 0.3, 0],
    ["time", "tick.wav", 0.1, 0.3, 0],
    ["tapZ", "click-soft.mp3", 0, 0.65, 0.073],
    ["done", "chime.mp3", 0.05, 0.4, 0],
    ["land", "thud.wav", 0, 0.35, 0],
    ["door", "door-bell.mp3", 0.05, 0.45, 0],
    ["beach", "whoosh-short.mp3", 0.1, 0.18, 0.162],
    ["ban1", "haptic.wav", 0.1, 0.5, 0],
    ["ban2", "haptic.wav", 0.1, 0.45, 0],
    ["ban3", "haptic.wav", 0.1, 0.45, 0],
    ["cta", "whoosh-short.mp3", 0.05, 0.28, 0.162],
  ],
  // v3 note 3: the music stays ducked from the end of the hook line through the jump into "Brate." (no unducked drum hit
  // masking the boing; tools/build.mjs duckSpans) — the boing/pop sit over the bed and under the voice (REVIEW.md round 3)
  duckSpans: [["hookOut", "upLand"]],
  // looping beds: [file, from cue, to cue, volume]
  ambience: [["shop-ambience.mp3", "musicIn", "beach", 0.55], ["clipper.mp3", "musicIn", "freeze", 1.3], ["clipper.mp3", "unfreeze", "beach", 1.1],
    ["sea-waves.mp3", "beach", "filmEnd", 0.5]],
  sfxLists: [["buzz", "buzz-0.42.wav", 0.55, 0], ["steps", "tick.wav", 0.16, 0]],

  /* ---------- 6. look + copy (app truth: _template README §6, memory.md) ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3" },
  hookA: ["Zamisli da si", "frizer."],
  hookB: ["Usred šišanja,", "i opet telefon!"],
  // today: Saturday 12 December 2026, 14:32 (Kenan's phone)
  lock: { date: "Subota, 12. decembar", time: "14:32" },   // v3 note 2: the "47" missed-call badge removed (no `missed`: nothing draws)
  // the beach: Kenan's phone keeps getting bookings (barber push "Novi termin", body "<client>: <service>, <day> <d.m.> u <hh:mm>")
  pushes: [
    { title: "Novi termin", body: "Adnan: Fade, uto 15.12. u 17:30" },
    { title: "Novi termin", body: "Senad: Fade + brada, sri 16.12. u 10:00" },
    { title: "Novi termin", body: "Edin: Klasično, čet 17.12. u 16:00" },
  ],
  beachLock: { time: "16:05" },
  // the client booking flow shown on its screen (lib/screens.js; cekam-tebe config shape)
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "14:33",
    barbers: [{ name: "Kenan", sub: "Fade, brada", next: "Utorak u 17:00", look: "kenan" }], barberStart: 0, barberPick: 0,
    services: [
      { name: "Klasično", sub: "30 min", price: "12 KM" },
      { name: "Makaze", sub: "45 min", price: "18 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Fade + brada", sub: "45 min", price: "20 KM" },
      { name: "Skin fade", sub: "40 min", price: "18 KM" },
    ],
    serviceStart: 0, servicePick: 2,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 5 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "12. decembar", long: "Subota, 12. decembar", phrase: ["", "danas"] },
      { label: "Ponedjeljak", sub: "14. decembar", long: "Ponedjeljak, 14. decembar", phrase: ["u ", "ponedjeljak"] },
      { label: "Utorak", sub: "15. decembar", long: "Utorak, 15. decembar", phrase: ["u ", "utorak"] },
      { label: "Srijeda", sub: "16. decembar", long: "Srijeda, 16. decembar", phrase: ["u ", "srijedu"] },
    ],
    dayStart: 0, dayPick: 2, durationMin: 30,
    timesStart: ["19:00", "19:30"],
    timesPick: ["10:00", "16:30", "17:00", "17:30"], timePick: 2,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Kenan", " mi radi", "fade", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Utorak, 15. decembar"], ["Vrijeme", "17:00 – 17:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Brko Barber", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.Z.vo.push(...window.ChairoCTA.vo(window.Z.cta));
// v5: the CTA lines are the narrator's own ElevenLabs takes (voice 4vkn1E85GfXGoH86xgU7; never the shared Katie mp3s)
for (const l of window.Z.vo) if (l.who === "cta") l.file = `snimak/v5/${l.id}.mp3`;
// v4 (owner note 2): "dobij" → "dobiješ" in this film only (voice + offer line; lib/cta.js's shared default text untouched).
// v5: ElevenLabs take of "Napiši FRIZER u komentar i dobiješ je besplatno!" (snimak/v5/ctaLine.*)
for (const l of window.Z.vo) if (l.id === "ctaLine") l.say = "Napiši FRIZER u komentar | i dobiješ je besplatno!";
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
