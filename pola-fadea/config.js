/* config.js — THE source of truth for "Pola fadea" (ne-dodje-b's flat shop + poziv shape; owner-picked idea 2026-12-12).
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (plain JS, no imports).

     npm run build   → lays out the picked ElevenLabs eleven_v4 takes (r4; Scribe word times), writes timing.js, mixes assets/audio/mix.wav

   No hand-typed seconds for the picture: every cue below comes from the voice (L.w(id, "word")).
   lib/cta.js (loaded before this file) adds the shared end CTA lines + cues (comment mode, quick + glass, as ne-dodje-b r6/r7). */
const PHONE_EQ = "highpass=f=330,lowpass=f=3300,equalizer=f=1600:t=q:w=1.2:g=5,acompressor=threshold=0.08:ratio=4:attack=5:release=80";
window.Z = {
  /* ---------- 1. the voice ----------
     Round 4 (owner: "u can do elevenlabs voices … use elevenlabs v4"): every role on ElevenLabs eleven_v4 (language bs, similarity
     0.75), emotion through v4 audio tags, 2–6 takes per line read back with Scribe (tools/eleven-v4.mjs → assets/vo/candidates/el/,
     prompts in candidates/el/prompts.json), the picks copied to assets/vo/<id>.mp3 + .json by tools/el-pick.py (Scribe word times).
     provider "takes" = build.mjs only lays the picked files out (nothing is spoken at build time). No tempo.
     Narrator + CTA = Sara 4vkn1E85GfXGoH86xgU7 (the owner's telefon-otkaz pick) · Kenan = Davor kpx2bGcCm6NK1UJ5jxMH ·
     Mirza = Marko "Deep, Calm" ocaele7kOTNS1wQzhbSM. The r2/r3 edge voices: REVIEW.md. */
  voice: { provider: "takes", model: "eleven_v4", language: "bs" },
  voices: {
    nar: { id: "4vkn1E85GfXGoH86xgU7" },     // Sara
    kenan: { id: "kpx2bGcCm6NK1UJ5jxMH" },   // Davor
    mirza: { id: "ocaele7kOTNS1wQzhbSM" },   // Marko
    cta: { id: "4vkn1E85GfXGoH86xgU7" },     // Sara (as telefon-otkaz: narrator + CTA, not the shared Katie v3 mp3s)
  },

  /* ---------- 2. the script (readable copy in NARACIJA.md; keep identical) ----------
     say: caption text ("|" splits the subtitle) · speak: what the TTS says when it differs (same letters up to the respelled word,
     so caption/cue letter indexes still line up: "fadea" → "fejda", "Chairo" → "Čeiro") · tts: the text sent to the engine (Cyrillic
     for Mirza's sr-RS voice) · noCap: no subtitle (hook type / the app talks) · af: ffmpeg filter (phone EQ)
     over = { word, under, fade }: the line starts as that word of the previous line ends; the previous line runs `under` s beneath it,
     then fades out in `fade` s (r2: Mirza cuts in on Kenan's "Halo, da"; under 0.26 = his 0.06 s head + 0.2 s under his voice) · gap: seconds between this line's trimmed audio and the
     previous one (lines run nearly end to end). */
  vo: [
    // r4: the v4 prompt (tags) of each picked take is in assets/vo/<id>.json (prompt) and in REVIEW.md round 4.
    // ---- 1. hook: Kenan mid-cut on Mirza's half fade; the phone rings on the counter. ONE continuous run, one breath ([excited] [playful]) ----
    { id: "v01", who: "nar", gap: 0, say: "Zamisli da si frizer usred šišanja i opet telefon", noCap: true },
    // ---- 2. he picks up, distracted ([distracted] [hurried]): "Halo, da…" and runs on ("utorak čekaj…") under Mirza ----
    { id: "v02", who: "kenan", gap: 0.06, say: "Halo, da…", speak: "Halo, da utorak čekaj da vidim kad imam." },
    // ---- 3. Mirza starts right on Kenan's "da"; Kenan talks on under him, −9 dB, for 0.74 s (Mirza's 0.06 s head + 0.5 s
    //      ducked + a 0.18 s fade-out); the freeze lands as Kenan's voice fades: only Mirza in colour, deadpan to camera ----
    //      (v4 says "fadea" as "fejda" by itself too; the take was sent "fejda")
    { id: "v03", who: "mirza", over: { word: "da", under: 0.74, fade: 0.18, duck: -9 }, say: "Ja sam čovjek sa pola fadea.", speak: "Ja sam čovjek sa pola fejda." },
    { id: "v04", who: "mirza", gap: 0.12, say: "Dvadeset minuta." },
    { id: "v05", who: "mirza", gap: 0.1, say: "Pričaju o terminu za utorak." },
    // ---- 4. colour back: he grabs Kenan's phone and talks to the caller (Adnan); v06b is heard on Adnan's phone ----
    { id: "v06a", who: "mirza", gap: 0.1, say: "Brate, Kenan ima Chairo.", speak: "Brate, Kenan ima Čero.", cap: "Brate, Kenan ima Chairo." },
    { id: "v06b", who: "mirza", gap: 0.06, say: "Vidiš slobodne termine i zakažeš sam.", af: PHONE_EQ, noCap: true },
    // ---- 5. back in the shop: the phone back, the trimmer on the long side ----
    { id: "v07", who: "mirza", gap: 0.38, say: "A sad šišaj." },
    // r4: the narrator asks, KENAN answers (owner): a little laugh, then "Ma, nek zakažu sami" — relaxed, he has the app.
    //     gap −0.2 (both edges are silent trim room) → his breath-laugh starts ~0.15 s after "zvoni?" fades. Candidates in assets/vo/candidates/el/v08b/.
    { id: "v08", who: "nar", gap: 0.1, say: "Šišaš, a telefon zvoni?" },
    { id: "v08b", who: "kenan", gap: -0.2, say: "Ma nek zakažu sami.", speak: "Ma, nek zakažu sami." },
  ],
  /* The glass quick CTA over the continuing shop, exactly as ne-dodje-b r6/r7 (lib/cta.js quick + glass, no logo). */
  cta: { mode: "comment", ask: true, askGap: 0.05, lineGap: 0.03, quick: true, glass: true, glassDark: 0.5, glassBlur: 14, kicker: false,
    quickTop: 560, lines: { l1: "Napiši", l2: "u komentar" }, offer: "i dobij aplikaciju besplatno", url: "chairo.app", zIndex: 75, hold: 1.2 },
  maxLength: 40,
  endHold: 0,
  endSeconds: 0,

  /* ---------- 3. music: the poziv v2 groove (tools/build.mjs): energetic from frame 0; at cues.freeze the bed tape-stops to a low
     hum under Mirza's deadpan, at cues.unfreeze it slams back in; biggest at the CTA ---------- */
  music: { synth: true, bpm: 108, volume: 0.46 },

  /* ---------- 4. cues: every picture/sound moment, from the voice ----------
     L.s(id) line start · L.e(id) line end · L.w(id, "word") that word's first letter */
  cues: (L) => {
    const c = {};
    c.musicIn = 0;
    // 1. hook: frame 0 Kenan mid-stroke on the long side; the type slams in word by word with the voice; the phone rings
    c.hookA = ["Zamisli", "da", "si", "frizer"].map((w, i) => (i ? L.w("v01", w) - 0.04 : 0));
    c.hookB = ["usred", "šišanja", "i opet", "opet", "telefon"].map((w) => L.w("v01", w) - 0.04);
    c.hookOut = L.e("v01") - 0.12;
    c.ring = L.w("v01", "i opet") - 0.1;              // the phone on the counter rings + buzzes
    c.look = c.ring + 0.2;                             // Kenan + Mirza look at it
    c.trimStop = c.ring + 0.5;                         // the trimmer stops (hand down)
    c.reach = c.trimStop + 0.05;                       // his left hand to the counter
    c.pick = c.reach + 0.32;                           // the phone in his hand (the ring stops)
    c.ear = c.pick + 0.38;                             // at his ear
    // 2. the record scratch: r2: the moment Mirza starts (right on Kenan's "da"; Kenan runs on 0.2 s under him, then is cut);
    //    the shop drains to grey and stops, Mirza stays in colour
    //    r3: the freeze lands as Kenan's voice fades out (his mouth talks to here, then freezes open), ~0.6 s after Mirza starts
    c.freeze = L.e("v02") - 0.12; c.scratch = c.freeze;
    c.push = c.freeze + 0.08;                          // the camera pushes in on Mirza (+ the clock, Kenan frozen at the edge)
    c.turn = L.s("v03") + 0.25;                        // Mirza slowly turns to camera (fourth wall), on his own voice (r3: same as v2)
    c.ePola = L.w("v03", "pola") - 0.05;               // his eyes flick to his long side, back on "fejda"
    c.eBack = L.w("v03", "fejda") + 0.2;
    c.clock = L.w("v04", "Dvadeset") - 0.05;           // the wall clock: 10:20 → 10:40 (the minute hand sweeps 20 minutes)
    c.clockD = Math.max(0.8, L.w("v04", "minuta") + 0.3 - c.clock);
    c.eKenan = L.w("v05", "terminu") - 0.05;           // a glance at Kenan, back to camera on "utorak"
    c.eBack2 = L.w("v05", "utorak");
    // 3. colour back: the music slams in, Kenan lowers the phone to check the date, Mirza grabs it and talks into it
    c.unfreeze = L.s("v06a") - 0.12;
    c.kLower = c.unfreeze + 0.02;
    c.mReach = c.unfreeze + 0.1;
    c.mTake = c.mReach + 0.3;                          // the phone changes hands
    c.mEar = c.mTake + 0.36;                           // at Mirza's ear
    // 4. the caller: a soft dissolve to Adnan on his sofa, over his shoulder, the real client flow (decembar-31 chain)
    c.ots = Math.max(c.unfreeze + 1.1, L.w("v06a", "Kenan") + 0.2); c.otsD = 0.4;
    c.tapB = c.ots + 0.62;                             // Kenan → Nastavi
    c.svc = c.tapB + 0.26;                             // the service drum to Fade
    c.tapS = c.tapB + 0.62;                            // Nastavi
    c.day7 = c.tapS + 0.3;                             // the day drum to Utorak, 15. decembar
    c.pick8 = c.day7 + 0.62;                           // the time drum 16:30 → 17:00
    c.tapZ = c.pick8 + 0.5;                            // Zakaži · 15 KM
    c.done8 = c.tapZ + 0.04;                           // Zakazano
    c.back = Math.max(c.done8 + 0.9, L.s("v07") - 0.35); c.backD = 0.4;
    // 5. back in the shop: the phone back to Kenan, his trimmer hand onto the long side, four quick strokes
    c.mGive = c.back + 0.05;                           // Mirza's hand from his ear to Kenan's free hand
    c.mGiven = c.mGive + 0.32;
    c.mWrist = c.mGiven + 0.3;                         // he takes Kenan's trimmer wrist
    c.lift = c.mWrist + 0.08;                          // lifts it onto the long side
    c.liftD = 0.42;
    c.mLet = c.lift + c.liftD + 0.05;                  // lets go, the arm back under the cape
    c.fin = [0, 1, 2, 3].map((k) => c.mLet + 0.12 + k * 0.56);
    c.finDone = c.fin[3] + 0.62;
    c.admire = c.finDone + 0.2;
    // 6. the shared CTA (quick + glass over the continuing shop; lib/cta.js gives cta, ctaType, ctaAll, filmEnd)
    Object.assign(c, window.ChairoCTA.cues(L, window.Z.cta, { start: L.e("v08b") - 0.25 }));
    return c;
  },

  /* ---------- 5. sound effects: [cue, file in assets/sfx, offset (s), volume, peak (s into the file)] — one per beat ---------- */
  sfx: [
    ["ring", "ring.wav", 0, 0.5, 0],
    ["scratch", "scratch.wav", 0, 0.75, 0.70],          // CC0 "Record Scratch #6" (musicvision31, freesound 431779): the first pull
    ["clock", "tick.wav", 0, 0.45, 0],
    ["ots", "whoosh-short.mp3", 0.1, 0.16, 0.162],
    ["tapB", "click-soft.mp3", 0, 0.45, 0.073],
    ["svc", "tick.wav", 0.1, 0.3, 0],
    ["tapS", "click-soft.mp3", 0, 0.45, 0.073],
    ["day7", "tick.wav", 0.15, 0.3, 0],
    ["pick8", "tick.wav", 0.12, 0.3, 0],
    ["tapZ", "click-soft.mp3", 0, 0.5, 0.073],
    ["done8", "chime.mp3", 0.05, 0.4, 0],
    ["back", "whoosh-short.mp3", 0.1, 0.16, 0.162],
    ["cta", "whoosh-short.mp3", 0.05, 0.28, 0.162],
  ],
  // looping beds: [file, from cue, to cue, volume] — the shop stops in the freeze; the trimmer runs only while it cuts
  ambience: [["shop-ambience.mp3", "musicIn", "freeze", 0.5], ["shop-ambience.mp3", "unfreeze", "ots", 0.5], ["shop-ambience.mp3", "back", "filmEnd", 0.5],
    ["clipper.mp3", "musicIn", "trimStop", 0.55], ["clipper.mp3", "lift", "finDone", 0.6]],

  /* ---------- 6. look + copy (app truth: _template README §6, memory.md) ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3" },
  hookA: ["Zamisli da si", "frizer"],
  hookB: ["usred šišanja", "i opet telefon"],
  // Saturday 12.12.2026, 10:20 on the wall clock → 10:40 after "Dvadeset minuta"; Adnan's phone 10:41, in the call (green pill)
  clockFrom: 620, clockTo: 640,
  // the real client flow (bsaas-app booking-flow-modal, as decembar-31): Kenan → Fade → Utorak, 15. decembar → 17:00 → Zakazano
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "10:41",
    barbers: [{ name: "Kenan", sub: "Fade, brada", next: "Danas u 11:30", look: "kenan" }],
    services: [
      { name: "Klasično", sub: "30 min", price: "12 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Fade + brada", sub: "45 min", price: "20 KM" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 3 }, { label: "Brada" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "12. decembar", long: "Subota, 12. decembar", phrase: ["", "danas"] },
      { label: "Ponedjeljak", sub: "14. decembar", long: "Ponedjeljak, 14. decembar", phrase: ["u ", "ponedjeljak"] },
      { label: "Utorak", sub: "15. decembar", long: "Utorak, 15. decembar", phrase: ["u ", "utorak"] },
    ],
    dayStart: 0, dayPick: 2, durationMin: 30,
    timesStart: ["11:30", "12:00"],
    timesPick: ["16:30", "17:00", "17:30"],
    timePick: 1,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Kenan", " mi radi", "fade", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Utorak, 15. decembar"], ["Vrijeme", "17:00 – 17:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Brko Barber", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
// r4: the CTA lines are Sara's own eleven_v4 takes (assets/vo/ctaAsk|ctaLine), not the shared Katie v3 recordings: no file
window.Z.vo.push(...window.ChairoCTA.vo(window.Z.cta).map((l) => { delete l.file; return l; }));
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
