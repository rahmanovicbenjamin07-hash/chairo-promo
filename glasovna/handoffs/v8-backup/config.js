/* config.js — THE source of truth for "Glasovna poruka". Every on-screen string, colour, voice line and sound lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     node tools/make-glasovna.mjs   → Mirza's voice message (assets/sfx/glasovna.wav, from source/mirza/raw.mp3)
     npm run build                  → speaks the narration, writes timing.js, mixes assets/audio/mix.wav

   The film (idea #3 of chairo-promo/IDEJE.md, the user's structure, 2026-12-01): ~30 s, the look of "147 poruka" (real 3D).
     1. HOOK    the barbershop at evening; Kenan in his own barber chair; "Ti si frizer, i stigne ti glasovna poruka." — a voice
                card pops up: Mirza · 4:37
     2. BORED   it plays on speaker (Mirza rambles: the tetka in Zenica…); the progress barely moves; chin on his fist, a yawn,
                heavy eyelids; two more arrive (6:03, 2:51); his head SLIPS off the fist, he jolts awake… and dozes off: head back,
                mouth open, the message going muffled and far away, z z z
     3. TURN    grey freeze + silence: "Ne moraš ih slušati." — the logo on "koristi", "Chairo" on "Čero"
     4. HOW     the client's phone (the Chairo APP): Kenan → Fade + brada → the FREE times (a stripe over them) → he picks 17:30
                → Zakaži → Zakazano
     5. PAYOFF  back in the shop: Kenan awake, smiling; one quiet push "Novi termin · Mirza: Fade + brada, pet 4.12. u 17:30"
     6. CTA     DM PORUKA end card (bubbles stream; every line stays); the last frame dissolves into frame 0 (a loop) */
window.Z = {
  /* ---------- 1. the voice ----------  stand-in: edge-tts Vesna (female, like Sara). The final narration = the user's ElevenLabs Sara
     takes (one file per line → voice: { provider: "files", dir: "source/sara-raw", … } as in skijanje-3d). */
  voice: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+14%", lufs: -19 },   // v6: quicker (pace)
  voices: {},
  captions: false,
  // the one line on the grey freeze
  headline: ["Ne moraš ih", "slušati."],

  /* ---------- 2. the script ----------  gap = silence BEFORE the line. v02's gap is computed below (it waits for the doze). */
  vo: [
    // v2 HOOK (user: "you need a good hook"): frame 0 = "Mirza snima glasovnu poruku…", the timer racing 0:00 → 4:37 (lands on "četiri")
    { id: "v01", gap: 0.15, say: "Usred šišanja, a klijent ti snima glasovnu… od četiri minute." },   // v3: the INTERRUPTION in the hook
    { id: "v02", gap: 7.6, say: "Ne moraš ih slušati." },
    { id: "v03", gap: 0.2, say: "Ako nećeš, koristi Čero.", cap: "Ako nećeš, koristi Chairo." },
    // v6 (#4): Kenan replies with a 2-second voice note ("Zakaži u Čeru, brate.", config.clips) before v04 — v04 waits for it
    { id: "v04", gap: 2.35, say: "Klijent sam vidi slobodne termine," },
    { id: "v05", gap: 0.1, say: "izabere vrijeme, i gotovo." },
    // v3 (user: "show the benefits"): he cuts in peace while bookings land silently on the phone
    { id: "v06", gap: 0.6, say: "Bez glasovnih, bez prekidanja." },
    { id: "v07", gap: 0.2, say: "Ti šišaš na miru, a termini se pune sami." },
    { id: "v08", gap: 0.45, say: "Pošalji mi u DM riječ poruka, i šaljem ti besplatan link.", cap: "Pošalji mi u DM riječ PORUKA, i šaljem ti besplatan link." },
  ],
  /* Mirza's voice message (tools/make-glasovna.mjs): his rambling, the long pauses shortened; from dreamAt it turns muffled and
     far away (he is dozing off). The film plays it once at cues.msg0 (the build's "meme" path: into the voice stem, it ducks
     the music like the voice does). */
  msg: { file: "glasovna.wav", roomTone: "assets/sfx/room-night.wav", room: 0.35,
    // v6: [take, from, to, at (s into the message), gain, near|far] — "je l' me čuješ?" → mama "Mirza! Ručak!" → "Čekaj, mama!"
    // → "Nego, šta sam ono htio…" (it goes muffled right there: Kenan is dozing off) → "Ima li šta u petak?…" (far away)
    parts: [
      ["source/mirza/parts/m1.mp3", 0.23, 2.8, 0.0, 1.0, "near"],
      ["source/mirza/parts/mama.mp3", 0.19, 0.64, 2.72, 0.55, "far"],
      ["source/mirza/parts/mama.mp3", 1.54, 2.06, 3.2, 0.55, "far"],
      ["source/mirza/parts/m3.mp3", 0.22, 1.16, 3.82, 1.0, "near"],
      ["source/mirza/parts/m3.mp3", 2.06, 3.59, 4.55, 1.0, "near"],
      ["source/mirza/parts/m4.mp3", 0.22, 1.41, 6.2, 1.0, "near"],
      ["source/mirza/parts/m4.mp3", 2.45, 6.19, 7.5, 1.0, "near"],
    ],
    dreamAt: 4.7, dreamFade: 1.0, dreamLevel: 0.25 },
  // v6 (#4): Kenan's reply (stand-in: edge-tts hr-HR-SreckoNeural; speech 0.19–1.65 s of source/kenan-reply.mp3)
  clips: [["reply", "source/kenan-reply.mp3", 1.0, 0.15, 1.72],
    // v7 (#5): Mirza, muffled + far, one more time right before the freeze: "…i još nešto…" → the freeze cuts him off
    ["jos", "source/mirza/parts/jos.mp3", 0.75, 0.2, 1.12, "lowpass=f=1000,aecho=0.8:0.5:90:0.3"]],
  meme: { file: "glasovna.wav", plays: [[0.0, 1.0, null]], stopAt: "freeze" },   // v4b (user): the message stops at the grey freeze
  /* the acting inside the message (seconds after msg0). v2 (user: the slip + jolt awake was "too dramatic, not natural"): he drifts
     off like people really do: chin on the fist, a yawn, heavy lids, two slow small NODS (the head dips and drifts back up, no
     snap, no startle), then the head slowly sinks back onto the headrest */
  act: { chin: 0.55, yawn: 1.05, nod1: 2.2, nod2: 3.45, doze: 4.3, freeze: 6.3 },   // v6: ~12 % tighter (pace)
  maxLength: 38,
  endHold: 1.2,
  fadeOut: 0.35,                          // the master fade at the very end (short: the film loops into frame 0)
  endSeconds: 2.7,

  /* ---------- 3. music ----------  the skijanje synth (122 BPM, sleigh bells): soft + lulling while the message drags on (the
     "intro" section: a pad, light hats, bells), cut at the freeze, a light bed under the app, the full groove for the payoff */
  music: { synth: true, bpm: 122, volume: 0.5, sections: [1.0, 0.9, 1.05], floorDb: -40,
    /* v3 (user: "the music can't be happy the whole video — it should spread the boring emotion through the first part"): from frame 0
       to the freeze a slow, sleepy, BORING theme (tools/build.mjs "bore", into the fx stem so Mirza's message does not duck it away):
       the wall clock's tik-tak every second, a low drowsy drone, a lazy music-box tune every 2 s that droops (pitch + tempo) as he dozes.
       The happy groove only starts when Chairo takes over (cues.musicIn = the colour) */
    bore: { tick: 0.06, drone: 0.55, tune: 0.11, droop: 1.6 } },
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0.4, bells: 0.45 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {};
    const Z = window.Z, A = Z.act;
    c.hookIn = 0;
    // 1. HOOK (v2): frame 0 = the big "Mirza snima glasovnu poruku…" card over the blurred shop; the timer races 0:00 → 4:37 and
    //    lands on "četiri"; the message is sent (a ting), the card shrinks into the voice-message card at the top, the shop comes
    //    into focus: Kenan looking at his phone; he taps play
    c.rec0 = 0.05;
    c.hookLand = L.w("v01", "četiri") - 0.04;
    c.msgIn = c.hookLand + 0.05;                     // the message is sent: the phone buzzes, the barber looks down at it
    c.hookOut = Math.max(c.hookLand + 0.45, L.e("v01") - 0.25);
    // v7 (#1): right after the hook, a CLOSE-UP of Kenan's reaction to "4:37": the eyes slowly close, a long exhale
    c.react = c.hookOut + 0.02; c.reactEnd = c.react + 1.05;
    c.play = Math.max(c.hookOut + 0.55, L.e("v01") + 0.15);
    c.msg0 = c.play + 0.1;
    c.memes = [c.msg0];
    // 2. bored → asleep (Z.act, seconds into the message)
    c.chin = c.msg0 + A.chin; c.yawn = c.msg0 + A.yawn; c.nod1 = c.msg0 + A.nod1; c.nod2 = c.msg0 + A.nod2; c.doze = c.msg0 + A.doze;
    c.tings = [];                                    // v3 (user): ONE message only
    c.zzz = c.doze + 1.3;
    // 3. the freeze: grey + silence, the headline on v02, the logo on "koristi", "Chairo" on "Čero"
    c.freeze = c.msg0 + A.freeze;
    c.crash = c.freeze;                              // (the build's music cut)
    c.push = c.freeze;                               // (the whole message is the music's soft "intro" section)
    c.cap1 = Math.max(c.freeze + 0.15, L.s("v02") - 0.02);
    c.cap2 = L.w("v02", "slušati") - 0.05;
    c.brandIn = L.w("v03", "koristi") - 0.12;
    c.wordIn = L.w("v03", "Čero") - 0.08;
    // 4. the client's phone, the Chairo APP: Kod koga ćeš? → Kenan → Nastavi → (Fade + brada) Nastavi → dan + vrijeme → Zakaži → Zakazano
    c.color = Math.max(c.wordIn + 0.45, L.e("v03") + 0.02);
    c.hush = [c.freeze, c.color];
    // v6 (#4 punchline): Mirza's phone shows their chat — his 4:37 — and Kenan's reply: a 0:02 voice note, "Zakaži u Čeru, brate."
    c.chatIn = c.color;
    c.reply = c.color + 0.5;                         // Kenan's bubble drops in + plays (config.clips)
    c.replyEnd = c.reply + 1.55;
    c.toApp = c.replyEnd + 0.12;                     // Mirza opens Chairo
    c.sw0 = c.toApp + 0.1;                           // (#5) the stopwatch starts
    c.aBarber = c.toApp + 0.5;
    c.aN1 = c.aBarber + 0.3;
    c.aUs = c.aN1 + 0.08;
    c.aN2 = c.aUs + 0.42;
    c.aVr = c.aN2 + 0.08;
    c.aDay = Math.max(c.aVr + 0.38, L.w("v04", "vidi") - 0.1);
    c.free = Math.max(c.aDay + 0.55, L.w("v04", "slobodne") - 0.2);   // the white stripe over the free times
    c.roll = 0.5;
    c.scan = 0.65;                                    // the time drum scrolls through every free time of the day
    c.aTime = Math.max(c.free + c.scan + 0.05, L.w("v05", "izabere") - 0.05);
    c.aZakazi = c.aTime + c.roll + 0.08;             // (no idle hold: the tap follows the landed time at once)
    c.aDone = c.aZakazi + 0.06;
    c.aCheck = c.aDone + 0.16;
    c.aStripe = c.aCheck + 0.25;
    c.sw1 = c.aCheck;                                // the stopwatch stops on Zakazano: 0:09
    c.taps = [c.aBarber, c.aN1, c.aN2, c.aZakazi];
    c.swipes = [c.aDay, c.aTime];
    // 5. the payoff: back in the shop, awake; Mirza's push
    c.pay = Math.max(c.aStripe + 0.6, L.s("v06") - 0.3);
    c.replay = c.pay;                                // (the build: the full groove comes back here)
    // the benefits: three bookings land SILENTLY on his phone while he keeps cutting (he does not even look)
    c.pushes = [c.pay + 0.45, 0, 0];
    // v7 (#2) the client's payback: HIS phone gets a long voice message (Mama · 6:12); he rolls his eyes, Kenan grins and keeps cutting
    c.mama = c.pushes[0] + 0.65; c.mamaOut = c.mama + 1.35;
    c.pushes[1] = Math.max(c.pay + 1.3, L.w("v07", "termini") - 0.1, c.mamaOut - 0.15);
    c.pushes[2] = Math.max(c.pushes[1] + 0.55, L.w("v07", "sami") - 0.05);
    c.rpBan = c.pushes[0];
    // 6. the CTA end card
    c.endIn = L.s("v08") + 0.25;
    c.brand = c.endIn;
    c.logoDraw = c.endIn + 0.05;
    c.endWord = c.endIn + 0.25;
    c.ctaL0 = c.endIn + 0.38;
    c.pill = Math.min(c.ctaL0 + 0.15, L.w("v08", "poruka") - 0.35);
    c.keys = [];
    { const k0 = Math.max(c.pill + 0.3, L.w("v08", "poruka") - 0.05); for (let i = 0; i < Z.endCard.dmWord.length; i++) c.keys.push(k0 + i * 0.075); }
    c.send = c.keys[c.keys.length - 1] + 0.25;
    c.ctaL1 = Math.max(c.send + 0.22, L.w("v08", "šaljem") - 0.05);
    c.endUrl = Math.max(c.ctaL1 + 0.4, L.w("v08", "link") - 0.05);
    Z.endSeconds = L.e("v08") + 1.15 - c.endIn;      // chairo.app stays ≥ 1.6 s before the loop dissolve
    c.filmEnd = c.endIn + Z.endSeconds;
    c.loop0 = c.filmEnd - 0.35;                      // the end card dissolves into frame 0
    c.whips = [c.color, c.pay];
    c.jos = c.freeze - 0.95;                         // (#5)
    c.buzz2 = c.mama;
    // v6 (#6) shot variety inside the message: the push-in → an INSERT of the window (snow piling up, the plant wilting: #3 time
    // passing) → a CLOSE-UP of Kenan's eyelids drooping through the nods → a lower two-shot of both of them asleep (the freeze holds it)
    c.shIns = Math.max(c.reactEnd + 0.9, c.msg0 + 1.45); c.shInsEnd = c.shIns + 1.6;   // v8: a whole day goes by (the sun rises + sets)
    c.shCU = c.shInsEnd; c.shTwo = c.doze + 0.45;
    c.musicIn = c.color;                             // the happy groove starts on a downbeat when Chairo takes over
    c.clipOn = 0; c.clipOff = c.msgIn;               // the clipper buzzes until the message lands (the interruption)
    c.buzzes = [c.msgIn];
    c.buzzLen = c.buzzes.map(() => 0.3);
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file)]  (quiet: voice + music lead) */
  sfx: [
    ["play", "click-soft.mp3", 0.0, 0.25, 0.0],          // he taps play
    ["rec0", "pop.mp3", 0.0, 0.12, 0.012],               // the recording starts
    ["hookOut", "whoosh-short.mp3", 0.0, 0.08, 0.0],     // the card shrinks into the message
    ["brandIn", "whoosh-short.mp3", 0.0, 0.11, 0.0],     // the logo draws
    ["color", "sparkle.mp3", 0.0, 0.13, 0.0],            // the colour comes back
    ["free", "tick.wav", 0.0, 0.08, 0.0],                // the stripe over the free times
    ["aCheck", "chime.mp3", 0.0, 0.21, 0.416],           // "Zakazano"
    // v3: the clipper (real recording): buzzing from frame 0, it STOPS when the message lands; back on in the payoff (under the voice)
    ["freeze", "scratch.wav", -0.03, 0.12, 0.0, 0.35],   // v7 (#5): a short, quiet scratch as the freeze cuts Mirza off
    ["buzz2", "ting.wav", 0.0, 0.12, 0.0],              // (#2) the client's phone
    ["clipOn", "clipper.mp3", 0.0, 2.0, 0.0, "clipOff"],     // (the file is quiet: −35 LUFS; ×2 ≈ −29 LUFS, 10 dB under the voice)
    ["pay", "clipper.mp3", 0.0, 1.3, 0.0, "endIn"],
  ],
  ambience: [],
  sfxLists: [
    ["whips", "whoosh-short.mp3", 0.14, 0.0],
    ["taps", "click-soft.mp3", 0.25, 0.0],
    ["taps", "haptic.wav", 0.17, 0.0],
    ["swipes", "tick.wav", 0.12, 0.0],
    ["keys", "key-press.mp3", 0.15, 0.0],
  ],
  // the message arriving: one soft ting
  buzzSfx: { msg: ["ting.wav", 0.17], call: ["ting.wav", 0.17], ping: null },
  buzzGain: [1],
  cards: [{ kind: "msg" }, { kind: "msg" }, { kind: "msg" }],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  // the voice-message cards (a generic messenger, no brand): [who, length]; the first one plays (its timer runs, the dot barely moves)
  notes: [
    { who: "Mirza", len: "4:37", secs: 277 },   // v3 (user): only ONE message
  ],
  /* the client's phone: the Chairo APP booking (screens from dizajn.html via kako-radi/lib/dz.js → lib/dzapp.js; app truth:
     Zakazano shows the service, the price in KM, Dan / Vrijeme / Plaćanje "U salonu", Gdje, "Dodaj u kalendar", "Gotovo").
     "Danas" = utorak, 1. decembar 2026; the booking = petak, 4. decembar u 17:30. */
  app: { clock: "17:52", date: "Utorak, 1. decembar",
    days: ["Danas", "Sutra", "Pet 4.", "Sub 5.", "Pon 7."], pickDay: 2,
    times: ["15:30", "16:30", "17:30", "18:00", "18:30"], pickTime: 2,
    services: [["Fade", "15 KM", "30 min"], ["Fade + brada", "20 KM", "45 min"], ["Skin fade"], ["Klasično"], ["Makaze"]], pickService: 1,
    bookDate: "Petak, 4. decembar" },
  /* the payoff's push = the REAL Chairo push to the barber for a new booking (bsaas-app supabase/functions/send-push/copy.ts, bs,
     staff_bookings / booking_created: "Novi termin", `${client}: ${service}, ${weekday d.m.} u ${H:MM}`) */
  replayPush: { title: "Novi termin", body: "Mirza: Fade + brada, pet 4.12. u 17:30" },
  // v3: the payoff's silent bookings (same push format; Mirza first)
  pushes: [["Novi termin", "Mirza: Fade + brada, pet 4.12. u 17:30"], ["Novi termin", "Senad: Fade, pet 4.12. u 18:00"], ["Novi termin", "Adnan: Klasično, sub 5.12. u 10:30"]],
  /* TikTok + Instagram Reels safe zones (1080×1920): TOP y 0–200, RIGHT x 900–1080 × y 650–1600, BOTTOM y 1520–1920, ≥ 60 px left.
     notesY  the voice cards' tops (the playing one, then the two that arrive under it) · pushY the payoff push
     phone   the app phone while it floats [y, scale] · phoneIn its entry pose · dmW the end card's DM box width */
  // v8 (user): the app phone CENTRED (phoneX 0), level, 601 px wide (x 239–841), its top 293 / bottom 1557; the stopwatch above it at 206;
  // the pushes 140 high from 212 (the 3rd ends at 648, above the right-hand button column); Mama's card at 410 (out of the button column)
  safe: { notesY: [236, 452, 612], zzz: [690, 1000], pushY: 212, phone: { y: [-35, -43], scale: [1.46, 1.47] }, phoneIn: { rig7: [430, 1.3] }, phoneX: 0, swY: 206, mamaY: 410, dmW: 700 },
  endCard: { word: "Chairo", ask: ["Najduža glasovna koju si dobio?", "Napiši u komentar."], lines: ["Pošalji mi u DM:", "Šaljem ti besplatan link."], dmWord: "PORUKA", dmPlaceholder: "Poruka…", url: "chairo.app", drawDuration: 0.5, drawStagger: 0.04 },
};
/* v02 waits for the doze: it starts 0.3 s after the freeze (the freeze = msg0 + act.freeze; msg0 = e(v01) + 0.22) */
(function (Z) { const v02 = Z.vo.find((l) => l.id === "v02"); v02.gap = Math.round((0.4 + Z.act.freeze + 0.3) * 1000) / 1000; })(window.Z);

/* ---------- v7 (#7): per-shop versions ----------  Z.shopKey = "kenan" (generic) | a real shop's code (from the user's admin panel).
   The shop's name goes on the chat header, its booking link (chairo.app/book/<code>) into Kenan's reply + the end card.
   Render one, get it approved, then the rest (tools/render-shops.mjs). */
window.Z.SHOPS = {
  kenan: { name: "Kenan Barber", code: null },
  mica: { name: "Barbershop Stefan", code: "mica" },
  still: { name: "Frizerski Salon STILL", code: "still" },
  eman: { name: "Barbershop Eman", code: "eman" },
  lazar: { name: "Barbershop Kila", code: "lazar" },
  beli: { name: "Barbershop Beli", code: "beli" },
  harun: { name: "Barbershop Harun", code: "harun" },
  zile: { name: "Barbershop Zile", code: "zile" },
};
window.Z.shopKey = "kenan";
window.Z.shop = window.Z.SHOPS[window.Z.shopKey];
