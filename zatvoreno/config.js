/* config.js — THE source of truth for "Zatvoreno" (idea card 2026-12-04-2 C5; the pljacka low-poly NIGHT shop, 128 BPM
   sneaky-to-hard trap). Every on-screen string, voice line, cue and sound lives here. ROUGH ANIMATIC (Phase 4).
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     npm run build                    → speaks the stand-in voices (edge-tts), writes timing.js, mixes assets/audio/mix.wav
     node tools/capture-screens.mjs   → the phone screens (lib/phones.js) as frames for the 3D phones

   Story: 20:01, dark shop, lights off. Kenan flat on the floor behind the chair with the mop while a fist bangs the glass over
   „ZATVORENO" → a phone flashlight sweeps the mirrors, he rolls behind the coat stand (thinner than him), the beam finds his
   sneakers → Faruk: „Kenane, vidim ti patike!" → Kenan, eyes shut: „Nisam Kenan. Ja sam vješalica." → the knocking stops, he
   peeks over the chair: FOUR faces on the glass, his phone rings, „EVO GA!" → Faruk: „Ima l' sutra?!" → Dino, on his phone:
   „Šta vičeš, zakaži se ko čovjek." → shows Faruk his „Zakazano", all four book → four „Novi termin" pushes on Kenan's phone on
   the floor → the faces leave, he nods and keeps mopping lying down → the shared comment CTA → logo.
   TIME: every cue comes from the voice (L.s / L.e / L.w), snapped to the 128 BPM grid where it matters. */
const BPM = 128, BEAT = 60 / BPM;                                 // 0.46875 s
const up = (t) => Math.ceil(t / BEAT - 1e-6) * BEAT;              // the next beat at or after t
const near = (t) => Math.round(t / BEAT) * BEAT;                  // the nearest beat
window.Z = {
  /* ---------- 1. the voice: free edge-tts stand-ins (listen-checked with tools/transcribe.mjs --free, REVIEW Round 0) ---------- */
  voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+8%" },
  voices: {
    kenan: { id: "hr-HR-SreckoNeural", rate: "+20%", pitch: "-4Hz" },       // Kenan: hushed (a high-pass + quieter in the mix)
    faruk: { id: "bs-BA-GoranNeural", rate: "+12%", pitch: "+6Hz" },       // Faruk: loud, through the glass
    dino: { id: "bs-BA-GoranNeural", rate: "+14%", pitch: "-16Hz" },        // Dino: flat, bored, eyes on his phone
    evo2: { id: "hr-HR-SreckoNeural", rate: "+10%", pitch: "+10Hz" },      // the other three under Faruk's „EVO GA!"
    evo3: { id: "bs-BA-GoranNeural", rate: "+6%", pitch: "-10Hz" },
    evo4: { id: "hr-HR-SreckoNeural", rate: "+4%", pitch: "-14Hz" },
  },
  vo: [
    // HOOK: Kenan, whispering, frozen on the floor (the big type IS this line, word for word)
    { id: "v01", who: "kenan", gap: 0.15, vol: 0.95, say: "Frizer. Krijem se u vlastitoj radnji.", noCap: true,
      fx: { eq: [["hp", 180, 0, 0.7], ["peak", 3200, 3, 0.9]] } },
    // REWARD: the beam finds his sneakers
    { id: "v02", who: "faruk", gap: 2.8, vol: 1.0, say: "Kenane, vidim ti patike!", noCap: true },
    // ★ Kenan, eyes shut, behind the coat stand
    { id: "v03", who: "kenan", gap: 0.3, vol: 0.95, say: "Nisam Kenan. Ja sam vješalica.", noCap: true,
      fx: { eq: [["hp", 180, 0, 0.7], ["peak", 3200, 3, 0.9]] } },
    // RE-HOOK: four faces on the glass, his phone rings: all four „EVO GA!" (Faruk leads, three layers under him)
    { id: "v04", who: "faruk", gap: 2.6, vol: 1.0, say: "Evo ga!", noCap: true },
    { id: "v04b", who: "evo2", with: "v04", delay: 0.06, vol: 0.6, pan: -0.45, lp: 7000, say: "Evo ga!", noCap: true },
    { id: "v04c", who: "evo3", with: "v04", delay: 0.09, vol: 0.55, pan: 0.5, lp: 6500, say: "Evo ga!", noCap: true },
    { id: "v04d", who: "evo4", with: "v04", delay: 0.04, vol: 0.5, pan: 0.1, lp: 6000, say: "Evo ga!", noCap: true },
    // REWARD: Faruk yells; Dino, flat, never looks up from his phone. Stand-in spelling „Imal" (the script: „Ima l' sutra?!")
    { id: "v05", who: "faruk", gap: 0.2, vol: 1.0, say: "Imal sutra?!", noCap: true },
    { id: "v06", who: "dino", gap: 0.2, vol: 1.0, say: "Šta vičeš, zakaži se ko čovjek.", noCap: true },
  ],
  maxLength: 36,
  endHold: 0, endSeconds: 0,

  /* ---------- the end: the shared CTA (lib/cta.js comment mode + the ask line) over the continuing scene, then the logo ---------- */
  // askGap: the ask line starts right after the four pushes + the faces leaving (cues.cta + 0.3)
  cta: { mode: "comment", ask: true, askGap: 3.9, bpm: BPM, closeLines: ["Šišaj.", "Ne skrivaj se."] },

  /* ---------- 3. music: synthesized in tools/build.mjs (style "zatvoreno": sneaky intro with a stab per knock → snare-roll build
     into the four faces → full trap → a drop on the phones out, a hit per push → biggest at the CTA → logo bells) ---------- */
  music: { synth: true, bpm: BPM, volume: 0.42, key: "F minor", style: "heist-trap", noDropHit: true },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    c.beat = BEAT; c.hookIn = 0; c.musicIn = 0;
    // HOOK 0 → the low angle on the glass
    c.sLow = near(1.5);                                   // 1.41: low angle up at the silhouette knocking
    c.sBeam = up(L.e("v01") - 0.1);                       // the flashlight clicks on, the beam sweeps the mirrors
    c.beamOn = c.sBeam + 0.1;
    c.sRoll = c.sBeam + 2 * BEAT;                         // he rolls behind the coat stand …
    c.rollEnd = c.sRoll + 0.55; c.standUp = c.rollEnd + 0.35;   // … and springs up behind it, stiff as a hanger
    c.sSneak = Math.min(c.sRoll + 2 * BEAT, L.s("v02") - 0.7);   // the beam slides down onto his sneakers
    c.beamFeet = c.sSneak + 0.25;
    c.sFaruk = L.s("v02") - 0.12;                         // Faruk at the glass, phone light up
    c.sStar = L.s("v03") - 0.15;                          // ★ Kenan behind the coat stand, eyes shut
    // the knocks: a fist banging the glass (three quick bangs per knock). The last one comes right after the ★ line, then: silence
    c.knockLast = L.e("v03") + 0.12;
    c.knocks = [0.0, c.sLow + 0.08, c.sBeam - 0.35, c.knockLast];
    c.sPeek = c.knockLast + 0.5;                          // the knocking has stopped; he peeks over the chair
    c.sFaces = c.sPeek + 0.7;                            // FOUR faces pressed on the glass (the stop-hit)
    c.ring = c.sFaces + 0.7;                             // the phone in his pocket rings at full volume, lights his face
    c.sEvo = L.s("v04") - 0.06;                           // all four: „EVO GA!"
    c.sFaruk2 = L.s("v05") - 0.06;                        // „Ima l' sutra?!"
    c.sDino = L.s("v06") - 0.06;                          // Dino, eyes on his phone
    c.sShow = L.e("v06") + 0.05;                          // he turns his phone to Faruk: „Zakazano"
    c.zakIn = c.sDino + 0.3; c.zakStripe = c.sShow + 0.15;
    c.phonesOut = c.sShow + 0.5;                          // all four pull their phones out (the drop)
    c.pushes = [0, 1, 2, 3].map((i) => up(c.phonesOut + 0.4) + i * BEAT);   // four „Novi termin" on Kenan's phone, one per beat
    c.sFloor = c.pushes[0] - 0.3;                         // cut: Kenan on his back on the floor, phone over his face
    c.sLeave = c.pushes[3] + 0.45;                         // the faces peel off the glass; he nods and keeps mopping lying down
    c.nod = c.pushes[3] + 0.2;                         // he nods (on his lit face)
    c.cta = c.sLeave + 0.9;                                 // the CTA comes down over the continuing scene
    Object.assign(c, window.ChairoCTA.cues(L, window.Z.cta, { start: c.cta }));
    // music (tools/build.mjs synth): intro (sneaky) → build from the peek → the hit on the faces → full; drop on the phones out
    c.slam = c.sPeek; c.dmCut = c.sPeek; c.dolazimo = c.sFaces; c.button = c.phonesOut;
    c.stabs = [...c.knocks, ...c.pushes];
    return c;
  },

  /* ---------- 5. sound effects: [cue or seconds, file, offset (s), volume, peak (s into the file), until (cue), fadeOut] ----------
     One sound per beat, natural tails. CC0 Freesound previews in assets/sfx/dl/ (licences in REVIEW.md). */
  sfx: [
    ["beamOn", "click-soft.mp3", 0, 0.35, 0.073],                    // the flashlight clicks on (outside)
    ["sRoll", "assets/sfx/dl/cloth2.mp3", 0, 0.5, 0],                // the roll across the tiles
    ["standUp", "thud.wav", 0, 0.25, 0],                             // he lands against the coat stand
    ["sPeek", "assets/sfx/dl/cloth.mp3", 0, 0.3, 0],
    ["ring", "assets/sfx/dl/ring-1.wav", 0, 1.0, 0],                 // the phone, FULL volume
    ["ring", "assets/sfx/dl/ring-1.wav", 1.05, 0.9, 0],
    ["phonesOut", "assets/sfx/dl/cloth2.mp3", 0, 0.3, 0],
    ["sLeave", "assets/sfx/dl/boots.mp3", 0.1, 0.35, 0],             // the four walk off
    ["nod", "scrape.wav", 0.15, 0.22, 0],                            // the mop on the tiles
    ["cta", "whoosh-short.mp3", 0.1, 0.3, 0.162],
    ["endWord", "chime.mp3", 0, 0.42, 0.42],
  ],
  sfxSeq: [["knocks", ["assets/sfx/dl/knock-1.wav", "assets/sfx/dl/knock-2.wav", "assets/sfx/dl/knock-3.wav", "assets/sfx/dl/knock-4.wav"], [0.85, 0.8, 0.8, 0.85], 0.0]],
  sfxLists: [["pushes", "notification.mp3", 0.34, 0.229]],
  ambience: [["room-night.wav", "hookIn", "cta", 0.2]],
  chokes: [], stings: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3", cold: "#2b4a6b" },
  // the hook type = the spoken words (v01), word by word with the voice
  hook: { id: "v01", lines: ["FRIZER.", "KRIJEM SE", "U VLASTITOJ", "RADNJI."] },
  sign: "ZATVORENO",
  cast: { barber: "Kenan", glass: ["Dino", "Faruk", "Haris", "Tarik"] },
  // Kenan's lock screen + the four barber pushes (app truth: „Novi termin" + `Name: Service, day time`; bodies as the card)
  lockDate: "petak, 23. oktobar", lockTime: "20:01",
  pushes: [{ title: "Novi termin", body: "Dino: Fade, sub 09:00" }, { title: "Novi termin", body: "Faruk: Fade, sub 09:30" },
    { title: "Novi termin", body: "Haris: Fade, sub 10:00" }, { title: "Novi termin", body: "Tarik: Fade, sub 10:30" }],
  // Dino's „Zakazano" (lib/screens.js done(): the design board's screen)
  booking: { appFont: "Plus Jakarta Sans", statusTime: "20:01",
    barbers: [{ name: "Kenan", sub: "Tvoj frizer", next: "Subota u 09:00", look: "kenan" }], barberPick: 0,
    days: [{ label: "Subota", sub: "24. oktobar", long: "Subota, 24. oktobar", phrase: ["u ", "subotu"] }], dayPick: 0,
    timesPick: ["09:00"], timePick: 0,
    done: { label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Subota, 24. oktobar"], ["Vrijeme", "09:00 – 09:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Brko Barber, Ferhadija 12", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo" } },
};
// the CTA voice lines go last (lib/cta.js is loaded before this file, in index.html and in tools/build.mjs)
window.Z.vo.push(...window.ChairoCTA.vo(window.Z.cta));
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
