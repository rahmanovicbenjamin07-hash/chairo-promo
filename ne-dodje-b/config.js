/* config.js — THE source of truth for "Ne dođe B" (poziv look + poziv shape, the no-show topic of ne-dodje/).
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (plain JS, no imports).

     npm run build   → speaks / reads the voice, writes timing.js, mixes assets/audio/mix.wav

   No hand-typed seconds for the picture: every cue below comes from the voice (L.w(id, "word")).
   lib/cta.js (loaded before this file) adds the shared end CTA lines + cues (comment mode, _template README §4b). */
window.Z = {
  /* ---------- 1. the voice ----------
     Round 5: the owner's ElevenLabs v3 takes, one file per line (snimak/tts/<id>.mp3, prompts in TTS-PROMPTS.md), as poziv.
     Words in snimak/tts/<id>.json are HAND-SET from the spectrogram (Whisper medium/large-v3 originals: <id>.whisper.json /
     <id>.whisper-large.json). Each take is trimmed to its speech (−50 dBFS) + 15 ms head / 60 ms tail, so the gaps below are
     the silence between lines minus ~0.075 s. Edge stand-in fallback: voice: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+5%" } */
  /* Round 6 (owner): every take ×1.1 (atempo, pitch kept; poziv's voice.tempo), the shared CTA takes too, so one pace throughout.
     The <id>.json word times stay on the take's own clock: build.mjs divides them (and from/to) by the tempo. */
  voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", tempo: 1.1 },
  voices: {
    nar:   { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+5%" },  // narrator
    kenan: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+8%" },  // the barber
    mirza: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+4%" }, // the client who forgets (no 3rd bs voice)
  },

  /* ---------- 2. the script (readable copy in NARACIJA.md; keep identical) ----------
     say: spoken ("|" splits the subtitle, not spoken) · cap: subtitle text when it differs · noCap: no subtitle (the app talks)
     gap: seconds added between this line's trimmed file and the previous one. Round 1 (owner: "gaps really minimal"): every TTS file
     keeps ~0.17–0.31 s of quiet head/tail, so the gaps are negative and set from the measured silence (vo.wav, −45 dB) to leave
     ≈ 0.10 s between one speaker's lines and ≈ 0.18 s where the speaker changes. "Chairo" is spoken "Čero" (stand-in respelling). */
  vo: [
    // ---- 1. hook: the shop, Saturday 10:00, the empty chair ----
    // round 5: v01 + v02 are ONE v3 take (snimak/tts/v01-02.mp3), split in the dead silence after "frizer." (1.47–1.77 s in the
    // file, −120 dB): v01 = file start → 1.62, v02 = 1.62 → end. The 0.32 s sentence pause is closed to ~0.11 s (gap).
    { id: "v01", who: "nar", gap: 0, head: 0.005, file: "snimak/tts/v01-02.mp3", to: 1.62, say: "Zamisli da si frizer.", noCap: true }, // the hook box IS the line; voice from 0.07 s
    { id: "v02", who: "nar", gap: -0.025, file: "snimak/tts/v01-02.mp3", from: 1.62, say: "Subota, gužva… | a Mirza u deset ne dođe.", cap: "Subota, gužva, | a Mirza u deset ne dođe." },
    // ---- 2. the call (split: Mirza asleep on top, the shop below) ----
    { id: "v03", who: "kenan", gap: 0.03, say: "Mirza, gdje si, brate?" },                           // he dials while v02 ends
    { id: "v04", who: "mirza", gap: -0.08, say: "Joj, bruda… zaboravio.", cap: "Joj, bruda, zaboravio." },    // he gropes for the phone during "brate"
    // ---- 3. the cost (round 2, owner's line: the waiting clients' whole day shifts, not "half an hour wasted") ----
    { id: "v05", who: "nar", gap: 0.05, say: "Dok se on javi, | cijeli dan ti se pomjeri." },
    // ---- 4. the turn: next Saturday, the app reminds Mirza 2 h before (the app talks: no subtitles) ----
    { id: "v06", who: "nar", gap: -0.01, say: "Sad mu Čero sam piše, dva sata prije.", cap: "Sad mu Chairo sam piše, dva sata prije.", noCap: true },
    { id: "v07", who: "mirza", gap: 0.04, say: "Uh, u deset ne mogu…", noCap: true },
    // his taps overlap v07/v08a: tap the push → his booking → Pomjeri → the time wheel 10:00 → 17:00 → Pomjeri (on "pomjeri")
    // v08 is the script's one line said as two (same words): "pomjeri" lands on his Pomjeri press, "Adnan" on the 2nd push
    { id: "v08a", who: "nar", gap: 0.08, say: "I samo ga pomjeri.", noCap: true },
    { id: "v08b", who: "nar", gap: 0.02, say: "A deset odmah uzme Adnan.", noCap: true },
    // ---- 5. payoff: 10:00 on the wall clock, Adnan sits, the cape goes on ----
    // round 1: said as two lines (same words) — as one TTS line it held a 0.93 s pause after "puna."
    { id: "v09a", who: "nar", gap: -0.02, say: "Stolica puna." },
    { id: "v09b", who: "nar", gap: -0.03, say: "A ti nikoga nisi zvao." },
  ],
  /* Round 6 (owner): the glass-blur CTA over the continuing scene (preko-puta / out-partying lib/cta.js `quick` + `glass`): the camera
     eases back to the opening wide, the shop keeps playing behind a dark blur. Round 7 (owner: "too much"): ONE centred block, no
     stagger, three levels: Napiši / FRIZER / u komentar · "i dobij aplikaciju besplatno" + "još 27 mjesta" in plain type (the
     number in gold; still while she talks, it ticks 27 → 24 from her last word "besplatno", then holds) · small chairo.app.
     No logo/typed "Chairo", no written ask (the voice says it), no chip, no pill. zIndex 75: over the captions (62). */
  cta: { mode: "comment", ask: true, askGap: 0.05, lineGap: 0.03, quick: true, glass: true, glassDark: 0.5, glassBlur: 14, kicker: false,
    quickTop: 530, lines: { l1: "Napiši", l2: "u komentar" }, offer: "i dobij aplikaciju besplatno", url: "chairo.app", zIndex: 75, hold: 1.2,
    count: { from: 27, to: 24, word: "besplatno", at: 0, step: 0.38, roll: 0.32, pre: "još", post: "mjesta" } },
  maxLength: 40,
  endHold: 0,
  endSeconds: 0,

  /* ---------- 3. music: poziv v2 instruments at 108 BPM, with a story arc (tools/build.mjs "music"):
     tense + sparse in D minor until cues.lift (the turn, v06), then the full groove, biggest at the CTA, resolves on the logo */
  music: { synth: true, bpm: 108, volume: 0.46 },

  /* ---------- 4. cues: every picture/sound moment, from the voice ----------
     L.s(id) line start · L.e(id) line end · L.w(id, "word") that word's first letter */
  cues: (L) => {
    const c = {};
    const B = 60 / 108, snap = (t, notBefore) => { let s = Math.round(t / B) * B; if (s < notBefore) s = Math.ceil(t / B) * B; return s; };
    // 1. hook — frame 0: wide shop at full light, Kenan by the EMPTY chair with the cape open, clock just past 10:00, two waiting
    c.musicIn = 0;
    c.hookWords = ["Zamisli", "da", "si", "frizer."].map((w, i) => (i ? L.w("v01", w) - 0.04 : 0));
    c.hookOut = L.s("v02") - 0.14;                  // the hook box is gone before the v02 subtitle takes the same spot
    c.push1 = L.w("v02", "a Mirza");                // the camera eases in on the empty chair + the clock
    c.door = L.w("v02", "Mirza") ;                  // Kenan looks at the door
    c.clock1 = L.w("v02", "deset") - 0.1;           // the minute hand ticks on to 10:15
    c.bench1 = L.w("v02", "ne dođe");               // the waiting guys look at the empty chair
    // 2. the call
    c.dial = L.s("v03") - 0.5;                       // Kenan's free hand brings the phone up to his ear (the cape hangs from the other)
    c.split = L.s("v03") - 0.5; c.splitDur = 0.6;   // r6: −0.5 (was −0.3), so the v03 subtitle on the seam is in with his voice, not 0.19 s late. Mirza asleep at home slides down over the top, the shop slides under it
    c.buzz = [c.split + 0.25, c.split + 1.25];       // his phone buzzes on the nightstand
    c.grab = L.w("v03", "brate") - 0.2;              // he gropes for the phone, brings it to his ear, eyes half open
    c.capV03 = c.split + c.splitDur - 0.05;
    // 3. the cost (round 2): Kenan hangs up; the bench guys check the time and get annoyed; the wall clock runs on
    c.splitOut = L.s("v05") - 0.3;                   // the split closes; the shop at full frame
    c.hangUp = c.splitOut + 0.1;                     // Kenan lowers the phone
    c.g1Watch = L.w("v05", "on") - 0.12;             // the curly guy lifts his wrist and looks at his watch
    c.g2Phone = L.w("v05", "javi") - 0.1;            // the guy in orange checks his phone
    c.clock2 = L.w("v05", "cijeli") - 0.05;          // the minute hand runs on 10:15 → 10:50 through "cijeli dan ti se pomjeri"
    c.clock2D = L.w("v05", "pomjeri") + 0.25 - c.clock2;
    c.g1Sigh = L.w("v05", "dan") - 0.05;             // watch down, a big sigh (shoulders up and down, eyes shut)
    c.g2Lean = L.w("v05", "ti se") - 0.05;           // phone down, he leans back against the wall, eyes to the ceiling
    // 4. the turn: next Saturday 08:00 (round 1: every phone is HELD in a hand inside a sharp scene, as poziv; Mirza upright)
    c.wipe = L.e("v05") - 0.3; c.wipeD = 0.45;       // Mirza's room slides in from the right (morning light) as "pomjeri" ends
    c.lift = snap(L.s("v06"), c.wipe);               // the music turns into the full groove (beat-snapped)
    c.mBuzz = Math.max(c.wipe + c.wipeD, L.s("v06") + 0.1);              // the push arrives: his phone lights + buzzes on the nightstand
    c.mWake = Math.max(c.mBuzz + 0.12, L.w("v06", "Čero") - 0.05);       // eyes open, his arm reaches for the phone
    c.mGrab = c.mWake + 0.32;                                            // he has it: picks it up off the nightstand, starts to get up
    // round 3 (owner: the 0.3 s lying shot "flickers"; no shot under ~1 s): the lying shot holds ≥ 1 s after the wipe lands, then
    // cut over his shoulder (sitting up, the push on his lock screen), then his face sitting on the bed edge ("Uh, u deset ne mogu…")
    c.mPov = c.wipe + c.wipeD + 1.02;                                    // cut: over his shoulder, the push "Termin uskoro"
    c.stripe6 = c.mPov + 0.28;                                           // the white band over "Termin uskoro" (after the frame settles)                                           // the white band over "Termin uskoro"
    // his taps run under v07 / v08a; the chain is anchored so his last Pomjeri lands on "pomjeri" (r2: a little tighter, so his
    // face fits in for "Uh, u deset ne mogu…": he taps the push in that shot, we cut back over his shoulder as his booking opens)
    c.tapM = L.w("v08a", "pomjeri");                 // presses Pomjeri
    c.flick = c.tapM - 0.5;                          // the time wheel rolls 10:00 → 17:00
    c.tapP = c.flick - 0.38;                         // taps Pomjeri on his booking → the time step
    c.home = c.tapP - 0.5;                           // his booking (Pomjeri / Upute / Otkaži) opens
    c.tapPush = c.home - 0.06;                       // he taps the push (in the face shot)
    c.mPov2 = c.home - 0.03;                         // cut: back over his shoulder as the booking opens
    c.appIn = c.mPov2;                               // a gentle push toward the phone in his hand (the room stays in frame, sharp)
    c.mFace = Math.max(c.mPov + 1.0, Math.min(L.s("v07") - 0.1, c.mPov2 - 1.0)); // cut: him sitting on the bed edge, his face, "Uh, u deset ne mogu…"
    c.mSit = c.mFace;
    // cut to the shop, over Kenan's shoulder: his phone in his left hand: "Termin pomjeren", then "Novi termin" (Adnan)
    c.toKenan = c.tapM + 0.2;
    c.slideD = 0.5;                                  // r7 (owner: the cuts at toKenan / outCut were too hard): a panel wipe centred on each cut
    c.banA = c.toKenan + 0.3;                        // r7: lands as the wipe clears (was +0.12)
    c.stripeA = c.banA + 0.38;
    c.rowIn = Math.max(L.w("v08b", "odmah") - 0.05, c.stripeA + 0.4); // "Novi termin" lands (music: the landing lift)
    c.stripeN = Math.max(L.w("v08b", "Adnan") - 0.15, c.rowIn + 0.4);
    // 5. payoff: back in the shop at 10:00
    c.out = Math.max(L.e("v08b") - 0.35, c.stripeN + 0.45);  // he lowers the phone out of frame (r3: a little earlier, room for the walk)
    c.outCut = c.out + 0.24;                         // cut to the wide shop (Kenan with the cape)
    c.clock3 = c.outCut + 0.05;                      // the clock sweeps 08:02 → 10:00
    // round 4 (owner: no small Adnan in the doorway): the door swings open as we cut; Adnan, at his normal shop size, steps in from
    // the left from behind the left door jamb (revealed as he comes out), walks across to the chair and sits
    c.doorOpen = c.outCut;                           // the leaf swings open as we cut (the door is in frame over Kenan's shoulder)
    c.adIn = c.outCut;                               // walking, still behind the jamb on the first frame of the wide
    c.adThru = c.adIn + 0.6;                         // fully out from behind the jamb (the leaf swings shut after this)
    c.sit = c.adIn + 1.7;                            // at the chair (5 steps, ~890 px): he sits
    c.cape = c.sit + 0.15;                           // Kenan throws the cape on
    c.clip = Math.max(c.cape + 0.45, L.w("v09b", "A ti") - 0.05); // clippers start
    // 6. the shared CTA (r6: quick + glass over the continuing shop; lib/cta.js gives cta, ctaType, ctaAll, ctaCount[] (from "besplatno"), filmEnd)
    Object.assign(c, window.ChairoCTA.cues(L, window.Z.cta, { start: L.e("v09b") - 0.25 }));
    return c;
  },

  /* ---------- 5. sound effects: [cue, file in assets/sfx, offset (s), volume, peak (s into the file)] — one per beat ---------- */
  sfx: [
    ["clock1", "tick.wav", 0, 0.5, 0],
    ["dial", "click-soft.mp3", 0.2, 0.35, 0.073],
    ["grab", "click-soft.mp3", 0.3, 0.3, 0.073],
    ["clock2", "tick.wav", 0, 0.5, 0],
    ["wipe", "whoosh-short.mp3", 0, 0.28, 0.162],
    ["mBuzz", "haptic.wav", 0.05, 0.6, 0],
    ["tapPush", "click-soft.mp3", 0, 0.6, 0.073],
    ["tapP", "click-soft.mp3", 0, 0.6, 0.073],
    ["flick", "tick.wav", 0.1, 0.3, 0],
    ["tapM", "click-soft.mp3", 0, 0.65, 0.073],
    ["banA", "haptic.wav", 0.1, 0.55, 0],
    ["rowIn", "haptic.wav", 0.1, 0.6, 0],
    ["clock3", "tick.wav", 0, 0.45, 0],
    ["sit", "thud.wav", 0, 0.45, 0],
    ["cape", "flap-short.wav", 0, 0.5, 0],
    ["toKenan", "whoosh-short.mp3", 0, 0.24, 0.162],  // r7: the wipe into Kenan's shop (peak on the cut)
    ["outCut", "whoosh-short.mp3", 0, 0.24, 0.162],   // r7: the wipe to the wide (peak on the cut)
    ["cta", "whoosh-short.mp3", 0.05, 0.28, 0.162],   // the glass comes down
  ],
  // looping beds: [file, from cue, to cue, volume]
  ambience: [["shop-ambience.mp3", "musicIn", "split", 0.55], ["shop-ambience.mp3", "split", "splitOut", 0.3], ["shop-ambience.mp3", "splitOut", "wipe", 0.55],
    ["shop-ambience.mp3", "toKenan", "filmEnd", 0.55], ["clipper.mp3", "clip", "filmEnd", 1.4]],   // r6: the shop keeps going under the glass
  sfxLists: [["buzz", "buzz-0.42.wav", 0.5, 0], ["ctaCount", "tick.wav", 0.3, 0]],   // r6: one soft tick per "mjesta" step

  /* ---------- 6. look + copy (app truth: _template README §6, memory.md) ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3" },
  hook: { lines: ["Zamisli da si", "frizer."] },
  // Mirza's phone, next Saturday 08:00: the 2-hours-before reminder (bsaas-app send-push booking_reminder, owner 2026-12-06)
  lockM: { date: "Subota, 12. decembar", time: "08:00" },
  push6: { title: "Termin uskoro", body: "Fade · Kenan, danas u 10:00" },
  // his booking in the client app (ne-dodje/ home card: dizajn.html copy) → Pomjeri → the time wheel (only free times)
  app: { shop: "Brko Barber", hi: "Ćao Mirza", day: "Danas · subota", time: "10:00", left: "još 2 h", line: "Kenan · fade · 15 KM", status: "08:00" },
  // Kenan's lock screen: the move, then the freed 10:00 booked by Adnan (barber pushes; body format as "Novi termin")
  lockK: { date: "Subota, 12. decembar", time: "08:02" },
  pushA: { title: "Termin pomjeren", body: "Mirza: Fade, sub 12.12. u 17:00" },
  pushN: { title: "Novi termin", body: "Adnan: Fade, sub 12.12. u 10:00" },
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "08:00",
    barbers: [{ name: "Kenan", sub: "Fade, brada", next: "Danas u 10:00", look: "kenan" }], barberStart: 0, barberPick: 0,
    services: [], chips: [], activeChip: 0, searchLabel: "Traži uslugu",
    continueLabel: "Pomjeri", bookLabel: "Pomjeri",
    days: [
      { label: "Danas", sub: "12. decembar", long: "Subota, 12. decembar", phrase: ["", "danas"] },
      { label: "Sutra", sub: "13. decembar", long: "Nedjelja, 13. decembar", phrase: ["", "sutra"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["10:00", "17:00", "17:30"], timesPick: ["10:00", "17:00", "17:30"], timePick: 1,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena",
    title: ["Kenan", " mi radi", "fade", ","],
    done: { rows: [] },
  },
};
window.Z.vo.push(...window.ChairoCTA.vo(window.Z.cta));
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
