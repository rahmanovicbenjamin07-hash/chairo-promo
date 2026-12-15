/* config.js — THE source of truth for this film. Every on-screen string, colour, voice line and sound lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     node tools/build.mjs     → speaks / reads the voice, writes timing.js, mixes assets/audio/mix.wav

   How time works: there are NO hand-typed seconds for the picture. The voice decides the timing.
   build.mjs measures every spoken word, then calls cues(L) below, so a cue like "the finger taps when he says
   'zakaži'" is written as L.w("v04", "Zakaži"). Change a line, rebuild, and the picture follows.

   EVERY SHOP GETS ITS OWN VERSION (round 5): `shops` below holds one entry per barbershop (name + its join code, address
   optional). The selected shop's name is on the wall sign, in every app screen, the messenger, the confirm sheet and the
   "{shop} × Chairo" end card; its code is typed into "Kod salona", printed on the mirror card and given on the end card.
     SHOP=stefan npm run build          → build one shop (default: defaultShop), then npm run render / npm run final
     node tools/render-shops.mjs        → build + render + final every shop → renders/kako-radi-<id>-final.mp4
     node tools/render-shops.mjs still  → only the shops named
   Ids starting with "_" (and `brko`) are internal test entries: render-shops never ships them.
   The voice never says the name (yet).

   See README.md → "Voiceover" for the three voice modes. */
window.Z = {
  /* ---------- 0. the shops ----------
     name: as the shop writes it (curly quotes etc. are fine: Plus Jakarta / Inter carry them) · code: the shop's join code from
     the admin panel (4–20 letters, digits or dashes; the film's layout is tested up to 10) · address: OPTIONAL — only when the
     shop has given it. Without an address the app hides the "Upute do salona" row and "Gdje" shows the shop name (the app's own
     fallback, booking-flow-modal.tsx: businessAddress ?? businessName); nothing invents one. */
  shops: {
    /* round 9: voice = the shop's own recording (the user's voice, phone, snimak/ja/rNN.m4a + Scribe words rNN.json): two sentences,
       cut into v02 / v03a / v03b at the silences (from / to = seconds in the file). say = what he actually says in THAT file
       (he reads the app as "Čairo", "Čero" in r04; "sada" in r06); kod = the code as he says it (the typing lands on it).
       v04: { gap } = per shop: his v03b ends at a different distance from the code, so the gap before "Dodirni" is set per shop so
       the Zakaži stripe lands on his word (0.55 s default + the lag the build measured; cues.zStripe − cues.zWord = 0). */
    stefan: { name: "Barbershop Stefan", code: "MICA", voice: { file: "snimak/ja/r02.m4a", kod: "Mica",
        v02: { from: 2.79, to: 6.24, say: "Termine kod Barbershop Stefan sad zakazuješ u aplikaciji Čairo." },
        v03a: { from: 6.7, to: 7.37, say: "Prvi put?" },
        v03b: { from: 7.59, to: 10.55, say: "Unesi naš kod Mica i odmah si kod nas." } } },
    still: { name: "Frizerski Salon “STILL”", code: "STILL", voice: { file: "snimak/ja/r03.m4a", kod: "Still",
        v02: { from: 1.34, to: 5.31, say: "Termine kod frizerski salon Still sad zakazuješ u aplikaciji Čairo." },
        v03a: { from: 5.65, to: 6.35, say: "Prvi put?" },
        v03b: { from: 6.49, to: 9.47, say: "Unesi naš kod Still i odmah si kod nas." } } },
    eman: { name: "Barbershop Eman", code: "EMAN", voice: { file: "snimak/ja/r04.m4a", kod: "Eman",
        v02: { from: 0.59, to: 4.13, say: "Termine kod Barbershop Eman sad zakazuješ u aplikaciji Čero." },
        v03a: { from: 4.53, to: 5.19, say: "Prvi put?" },
        v03b: { from: 5.555, to: 8.14, say: "Unesi naš kod Eman i odmah si kod nas." }, // from 5.555: skips a 20 ms click before "Unesi"
        v04: { gap: 0.57 } } },
    kila: { name: "Barbershop Kila", code: "LAZAR", voice: { file: "snimak/ja/r05.m4a", kod: "Lazar",
        v02: { from: 0.83, to: 4.23, say: "Termine kod Barbershop Kila sad zakazuješ u aplikaciji Čairo." },
        v03a: { from: 4.59, to: 5.26, say: "Prvi put?" },
        v03b: { from: 5.47, to: 7.9, say: "Unesi naš kod Lazar i odmah si kod nas." },
        v04: { gap: 0.77 } } }, // Scribe heard "Kiva"
    beli: { name: "Barbershop Beli", code: "BELI", voice: { file: "snimak/ja/r06.m4a", kod: "Beli",
        v02: { from: 0.76, to: 4.23, say: "Termine kod Barbershop Beli sada zakazuješ u aplikaciji Čairo." },
        v03a: { from: 4.43, to: 5.05, say: "Prvi put?" },
        v03b: { from: 5.28, to: 7.82, say: "Unesi naš kod Beli i odmah si kod nas." },
        v04: { gap: 0.59 } } },
    harun: { name: "Barbershop Harun", code: "HARUN", voice: { file: "snimak/ja/r07.m4a", kod: "Harun",
        v02: { from: 0.77, to: 4, say: "Termine kod Barbershop Harun sad zakazuješ u aplikaciji Čairo." },
        v03a: { from: 4.27, to: 4.95, say: "Prvi put?" },
        v03b: { from: 5.19, to: 7.78, say: "Unesi naš kod Harun i odmah si kod nas." },
        v04: { gap: 0.69 } } },
    zile: { name: "Barbershop Zile", code: "ZILE", voice: { file: "snimak/ja/r08.m4a", kod: "Zile",
        v02: { from: 0.83, to: 4.17, say: "Termine kod Barbershop Zile sad zakazuješ u aplikaciji Čairo." },
        v03a: { from: 4.43, to: 5.1, say: "Prvi put?" },
        v03b: { from: 5.36, to: 7.94, say: "Unesi naš kod Zile i odmah si kod nas." },
        v04: { gap: 0.65 } } },
    // 2026-12-04: two new shops (Sara only, see the narrator switch at the end). The code is ONE word on screen; Sara says it as two
    // ("Hajder Barbershop", "Barber Krle"), so the say joins them and the letter-level match spreads the typing over both words.
    hajder: { name: "Hajder Barbershop", code: "HAJDER", voice: { kod: "Hajder" } },   // 2026-12-04: code HAJDERBARBERSHOP → HAJDER (the user)
    krle: { name: "Barber Krle", code: "BARBERKRLE", voice: { kod: "Barberkrle" } },
    // 2026-12-05: Sara says the code as two words ("Hodža Fades"); the say joins them so the typing spreads over both
    hodza: { name: "Hodža Fades", code: "HODZAFADES", voice: { kod: "Hodžafades" } },
    // 2026-12-08: Sara says the code as two words ("Strbi Barbershop"); the say joins them so the typing spreads over both
    strbi: { name: "Strbi Barbershop", code: "STRBIBARBERSHOP", voice: { kod: "Strbibarbershop" } },
    // 2026-12-09: two new shops (Bosnian, Sara). Sara says only the shop name, which is also the code; she says "Baba Kartel" as two words
    inas: { name: "Inas", code: "INAS", voice: { kod: "Inas" } },
    babacartell: { name: "Babacartell", code: "BABACARTELL", voice: { kod: "Babakartel" } },   // 2026-12-09: K → C, "Cartell" (the user); voice unchanged
    // 2026-12-09 (afternoon): four new shops (Bosnian, Sara, [playful] only). English names spelled for Sara as said ("Kat baj", "Fejds", "Kats");
    // two-word codes are joined in the say so the typing spreads over both words. Svjetlost Barbershop's code is MIKI.
    andrija: { name: "Cut by Andrija", code: "CUTBYANDRIJA", voice: { kod: "Katbajandrija" } },
    svjetlost: { name: "Svjetlost Barbershop", code: "MIKI", voice: { kod: "Miki" } },
    alifades: { name: "Ali Fades", code: "ALIFADES", voice: { kod: "Alifejds" } },
    haruncutz: { name: "Harun Cutz", code: "HARUNCUTZ", voice: { kod: "Harunkats" } },
    // 2026-12-09 (evening): Bosnian, Sara; the name is also the code (HRCA). Waiting for the user's two Sara lines.
    hrca: { name: "Hrca", code: "HRCA", voice: { kod: "Hrca" } },
    // 2026-12-10: two new shops (Bosnian, Sara); the name is also the code. Sara says "Fejd King" (two words, joined in the say)
    fadeking: { name: "Fade King", code: "FADEKING", voice: { kod: "Fejdking" }, test: true },   // 2026-12-15: the shop is now House Cutz (same code) → housecutz below
    dino: { name: "Dino", code: "DINO", voice: { kod: "Dino" } },
    veldin: { name: "Veldin", code: "VELDIN", voice: { kod: "Veldin" } },
    // 2026-12-10 (afternoon): three new shops (Bosnian, Sara, [playful] only). Sara says the codes as two words ("Barbershop Portofino",
    // "Bake Kats", "Art A"); the say joins them so the typing spreads over both. Names inferred from the codes (the user gave codes only).
    portofino: { name: "Barbershop Portofino", code: "BARBERSHOPPORTOFINO", voice: { kod: "Barbershopportofino" } },
    bakecuts: { name: "Bake Cuts", code: "BAKECUTS", voice: { kod: "Bakekats" } },
    arta: { name: "Art-A", code: "ART-A", voice: { kod: "Arta" } },
    // 2026-12-11: new shop (Bosnian, Sara, [playful] only); name inferred from the code. Sara says "Eldin Kats" (two words, joined in the say)
    eldincuts: { name: "Eldin Cuts", code: "ELDINCUTS", voice: { kod: "Eldinkats" } },
    // 2026-12-15: four shops (Bosnian, Sara, [playful] only). Sara says the English names as spelled for her ("Ajdins", "Freš Fejd",
    // "Golden Sizors", "Haus Kats"); two-word codes are joined in the say. House Cutz = the old Fade King shop (code FADEKING):
    // a new name line, the Fade King code take a2506 reused.
    ajdin: { name: "Ajdin's Barbershop", code: "FRESHFADE", voice: { kod: "Frešfejd" }, noMusic: true },
    rega: { name: "Barbershop Rega", code: "REGA", voice: { kod: "Rega" }, noMusic: true },
    goldenscissors: { name: "Golden Scissors", code: "GOLDEN-SCISSORS", voice: { kod: "Goldensizors" }, noMusic: true },
    housecutz: { name: "House Cutz", code: "FADEKING", voice: { kod: "Fejdking" }, noMusic: true },
    // 2026-12-08: the first ENGLISH version (lang "en" → Z.applyLang at the end of this file: English voice + the app's own English
    // copy on every screen). One Sara take, Downloads "ElevenLabs_2026-12-08T10_14_48_Sara…" → snimak/en/young.mp3 (Parakeet words in
    // young.json). The code is 12345678 and is NOT spoken (the user, 2026-12-08): the take's "Enter our code Youngclippers and you're
    // straight in with us." (8.70–11.76 s) is cut out; after "First time?" the code is typed on screen in silence.
    // round 23 (the user): the code is YOUNGSCUTS (spoken again, typed on the word) and the web link is chairo.app/en/book/youngsclipers
    youngclippers: { name: "Young Clippers", code: "YOUNGSCUTS", lang: "en", url: "chairo.app/en/book/youngsclipers", voice: { file: "snimak/en/young.mp3",
        v02: { from: 4.1, to: 7.45, say: "You can now book your appointments at Young Clippers in the Chairo app." },
        v03a: { from: 7.7, to: 8.4, say: "First time?" } } },
    // 2026-12-09: the first SLOVENIAN versions (lang "sl" → Z.applyLang): the same two shops as inas / alifades above, same codes.
    // One Sara take per shop (Downloads ElevenLabs_2026-12-09T14_32_48 = Ali Fades, 14_33_35 = Inas → snimak/sl/s3248 / s3335.mp3).
    // The prompt sheet had the names wrong ("Ines", "Ali Fejds Tu"), so the takes are PATCHED (snimak/sl/ali.wav, inas.wav):
    //   ali  = s3248 with "Tu" cut out (5.93 → 6.22, the pause before it shortened)
    //   inas = s3335 with "Ines" (4.635–4.935) replaced by Sara's own "Inas" from the Bosnian take x3228 (0.825–1.175)
    // Both checked with Parakeet ("pri Ali Fates. Zdaj…", "pri Inas zdaj…"). Word times: tools/sl-words.mjs → snimak/sl/<take>.json.
    // cuts = [from, to] per line in the take (in the silences, silencedetect −40 dB). The code is not spoken (the take goes
    // "Vpiši našo kodo · in že si pri nas"): it is typed over "našo kodo" and her pause after it.
    inas_sl: { name: "Inas", code: "INAS", lang: "sl", voice: { file: "snimak/sl/inas.wav", name: "Inas", cuts: {
        v01: [0, 3.64], v02: [3.9, 7.28], v03a: [7.57, 8.17], v03b: [8.38, 10.95], v04: [11.15, 12.83], v05: [13.07, 15.53], v06a: [15.74, 16.75],
        v06b: [16.93, 17.94], v07: [18.13, 20.23], v08a: [20.44, 21.39], v08b: [21.63, 23.73], w01: [23.99, 27.37], v09: [27.63, 28.9] } } },
    alifades_sl: { name: "Ali Fades", code: "ALIFADES", lang: "sl", voice: { file: "snimak/sl/ali.wav", name: "Ali Fejds", cuts: {
        v01: [0, 3.82], v02: [4.1, 8.0], v03a: [8.25, 8.87], v03b: [9.05, 11.6], v04: [11.83, 13.6], v05: [13.84, 16.19], v06a: [16.41, 17.38],
        v06b: [17.59, 18.53], v07: [18.81, 20.95], v08a: [21.2, 22.18], v08b: [22.41, 24.6], w01: [24.88, 28.21], v09: [28.48, 29.8] } } },
    // ---- internal test entries (never rendered by tools/render-shops.mjs) ----
    brko: { name: "Brko Barber", address: "Ferhadija 12", code: "FADEKING", test: true }, // the demo shop; FADEKING = the app's own placeholder example (auth.ts codePlaceholder)
    _long: { name: "Barbershop Gentlemen's Club", code: "GENTLEMAN1", test: true },        // fit test: a 27-character name + a 10-character code
  },
  defaultShop: "stefan",
  shop: null,        // the selected shop: timing.js sets it (SHOP=<id> at build time)
  client: "Mirza",   // the client in the film (Početna greets "Ćao Mirza")

  /* ---------- 1. the voice ----------
     round 9 (v10): THE USER'S OWN VOICE (native Bosnian, phone recordings, snimak/ja/): r01.m4a = every shared line, in order;
     r02–r08 = one file per shop (v02 + v03a/b, see shops[id].voice). Word times by Scribe next to each file (rNN.json).
     Layout: README §4 C "one file per line": every vo line names its file + from / to (seconds in the file) = hard cut points chosen
     in the silences between his words (never inside a word: the breaths and lip clicks before "Dodirni", "Vidimo" and after the
     "put?"s are left outside); fade: [in, out] (s). voice.af = the light clean-up every file gets: high-pass 80 Hz, a mild FFT
     de-noise (afftdn 8 dB, the rooms sit at ≈ −60 dBFS) and a mild 2:1 compressor, no EQ. voice.lufs = every file is level-matched
     to this loudness, measured over exactly the parts the film uses (the shop file to the same level as r01).
     tempo 1.0: his own pace is the reference. (The old ElevenLabs Sarah takes are kept on disk in snimak/tts/, not used.) */
  voice: { provider: "recording", lines: "snimak/ja/{id}.m4a", af: "highpass=f=85:poles=2,afftdn=nr=12:nf=-55:tn=1,equalizer=f=120:t=q:w=1:g=1.5,equalizer=f=260:t=q:w=1.2:g=-2.5,equalizer=f=3500:t=q:w=1.4:g=2.5,highshelf=f=9000:g=2,deesser=i=0.45:m=0.5:f=0.55:s=o,acompressor=threshold=-24dB:ratio=3:attack=6:release=120:knee=4:makeup=2",
    // round 11 (v12): "professional voice" pass on his own recording (free; the ElevenLabs credits ran out): warmth +1.5 dB @120,
    // mud −2.5 dB @260, presence +2.5 dB @3.5k, air shelf +2 dB @9k, de-esser, 3:1 broadcast compressor. Was (v11): highpass 80,
    // afftdn nr 8, 2:1 compressor, no EQ.
    lufs: -19, match: "line", matchMax: 3, tempo: 1.0 },
  // round 9: the user asked for the subtitles to go once the new narration was in. false = none; true brings them back (each line's
  // say, "|" = chunks; noCap lines never get one). The story still reads without text: the "Viđeno" chat, the code card, the sign.
  captions: false,

  /* ---------- 2. the script (also kept readable in NARACIJA.md / NARACIJA-v2.md) ----------
     id / say (what he says, letter-matched to the file's Scribe words) / gap (silence BEFORE the line) / file + from / to.
     shop: true = the line is cut from the selected shop's own file (shops[id].voice: file, say, from, to).
     round 10 (user): v05 "Odaberi frizera, uslugu i vrijeme." plays as ONE continuous piece of r01, exactly as he said it (no cut, no
     inserted silence inside a sentence). The PICTURE adapts: the picks are cued on his words, and what the screens still need after
     "vrijeme" (day + time drums) runs on into the short gap before "I to je to.". Gaps are only ever BETWEEN sentences.
     v06 = "I to je to." + "Zakazano." (two sentences; his own 0.3 s pause at 8.85–8.93), so "Zakazano" gets its own moment. */
  vo: [
    { id: "v01", gap: 0.1, file: "snimak/ja/r01.m4a", from: 0.05, to: 3.3, say: "Ne moraš nas više zvati ni čekati odgovor na poruku." },
    { id: "v02", gap: 0.15, shop: true },                // "Termine kod {SHOP} sad zakazuješ u aplikaciji Čairo." (the turn, "Chairo" builds)
    { id: "v03a", gap: 0.15, shop: true },               // "Prvi put?" (the mirror with the code card)
    { id: "v03b", gap: 0.2, shop: true },                // "Unesi naš kod {KOD} i odmah si kod nas." (the code typed ON the spoken code)
    { id: "v04", noCap: true, gap: 0.55, file: "snimak/ja/r01.m4a", from: 3.54, to: 5.36, say: "Dodirni Zakaži termin." },  // from 3.54: a lip click at 3.47–3.50
    { id: "v05", noCap: true, gap: 0.2, file: "snimak/ja/r01.m4a", from: 5.52, to: 7.85, say: "Odaberi frizera, uslugu i vrijeme." }, // round 10: ONE piece, exactly as he said it
    { id: "v06a", noCap: true, gap: 0.05, file: "snimak/ja/r01.m4a", from: 7.88, to: 8.85, say: "I to je to." },
    { id: "v06b", noCap: true, gap: 0.1, file: "snimak/ja/r01.m4a", from: 8.93, to: 9.95, say: "Zakazano." },           // gap = tap → Zakazano slides in → the check
    { id: "v07", noCap: true, gap: 0.15, file: "snimak/ja/r01.m4a", from: 10.06, to: 12.15, say: "Uveče prije termina stiže podsjetnik." },
    { id: "v08a", noCap: true, gap: 0.25, file: "snimak/ja/r01.m4a", from: 12.25, to: 13.08, say: "Ne stižeš?" },        // to 13.08: an inhale follows
    { id: "v08b", noCap: true, gap: 0.4, file: "snimak/ja/r01.m4a", from: 13.38, to: 15.12, say: "Pomjeri ili otkaži u terminima." }, // gap = the app opens → Termini
    /* round 13: WEB BOOKING (chairo.app/book/<code>, the same code as the join code). One line shared by every shop; the URL is only
       on screen, never spoken. STAND-IN: edge-tts bs-BA-GoranNeural +10 % (free), snimak/stand-in/w01.mp3 + w01.json (word times,
       Scribe format). When the user records it: put his file in snimak/ja/ (e.g. w01.m4a), node tools/transcribe.mjs <file>, then
       change ONLY this line's file / from / to (the silences around the sentence) and say (what he said). The web montage is cued on
       "linka" + the line's end (cues below), so the picture re-times itself; if his line is much shorter, lower v09's gap. */
    // round 14: the user's own take (Downloads "74260 8.m4a" → snimak/ja/r09.m4a, Scribe r09.json); speech 0.08–2.86, silent after
    // round 15: his re-take with a better tone (Downloads "74260 12.m4a" → snimak/ja/r10.m4a); speech 1.25–4.30. r10.json word times
    // are ESTIMATED from the loudness envelope (ElevenLabs STT quota out, no local Whisper) — re-run transcribe.mjs when credits reset.
    { id: "w01", noCap: true, gap: 0.3, file: "snimak/ja/r10.m4a", from: 1.2, to: 4.42, say: "Nemaš aplikaciju? Zakaži preko našeg linka." },
    // round 13: gap 0.22 → 3.5: the web montage (Kenan → Fade + brada → Pet 11. 17:30 → "Termin je zakazan") runs on after his
    // sentence into this gap (house rule: the picture adapts to the voice, never silence inside a sentence)
    { id: "v09", gap: 3.5, file: "snimak/ja/r01.m4a", from: 15.465, to: 17.08, say: "Vidimo se u stolici." }, // from 15.465: a lip click at 15.45; to: a sound at 17.13
  ],
  maxLength: 36,   // round 8: a fast Reel (~28–30 s, hard max 32) · round 13: + the web booking beat (target ≤ ~35 s, hard max 36)
  endHold: 0.2,    // after "stolici." before the end card
  endSeconds: 2.7, // round 9: 2.2 → 2.7 (his voice left the time: each closing line reads ≥ 2 s). end card: the chair draws, "Chairo", two lines, chairo.app (the full groove under it, one hit as the draw completes)

  /* ---------- 3. music: percussion only (tools/build.mjs → "music"), 108 BPM, ducked to a fixed floor under the voice ---------- */
  // sections = gain per section (hook · after build 1 "Čero" · after build 2 "Zakazano" · end card); floorDb = the music level
  // (dBFS RMS, before volume) it is pulled down to while the voice speaks, so the voice keeps one margin over it everywhere
  music: { synth: true, bpm: 118, volume: 0.68, sections: [1.0, 1.4, 1.95, 1.8], floorDb: -39 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ----------
     L.s(id) line start · L.e(id) line end · L.w(id, "word") the moment that word starts · L.endHold */
  cues: (L) => {
    const c = {};
    // 2026-12-08: the English version (lang "en") cues on its own words; no code line (v03b) and no web line (w01) there
    const EN = window.Z.lang === "en", SL = window.Z.lang === "sl", has = (id) => window.Z.vo.some((l) => l.id === id);
    // 1. hook (frame 0: the shop at full light, Kenan mid-cut, the shop phone buzzing on the counter, unanswered)
    c.hookIn = 0;
    c.buzzes = [0.02];                             // one long buzz (buzz-1.59.wav) under the hook shot: nobody picks up
    c.cutMsg = L.w("v01", EN ? 8 : SL ? 4 : "ni") - 0.12;  // en: word 8 = "or" ("anymore" holds "or" too)            // cut: Mirza's phone, the chat with the shop
    c.seen = L.w("v01", EN ? "answer" : SL ? "odgovorimo" : "odgovor") - 0.05;        // "Viđeno" under his bubble, no reply
    // round 6: a second unanswered bubble ("Halo?") a moment later, also "Viđeno": the frustration
    c.halo = Math.max(L.w("v01", EN ? "message" : SL ? "sporočilo" : "poruku") - 0.22, c.seen + 0.5); // round 9: his v01 is quicker: the first "Viđeno" has fully read before it goes · "Halo?" slides in under the first bubble (the first one moves up)
    c.seen2 = c.halo + 0.4;                        // … and is "Viđeno" too
    // 2. turn: the chat empties, the phone glides out in ONE eased move, the room fades to plain paper, "Chairo" builds
    // round 9: his v02 opens with the shop's name ("Termine kod Barbershop Stefan sad…"), so the turn is timed BACK from "Chairo":
    // the phone leaves the frame as the word starts to build (no empty cream frames); the chat ("Viđeno") holds until then
    c.chairo = L.w("v02", EN ? -4 : "aplikaciji") - 0.05; // en: "…in the Chairo app." → from "in"    // "Chairo" builds letter by letter, its last letter as he says the app's name
    c.turnD = 0.9;                                 // round 8: 1.2 → 0.9
    c.turn = Math.max(L.s("v02") + 0.4, c.chairo - c.turnD - 0.05); // the phone starts its glide down (accelerating, power2.in)
    c.dissolve = c.turn - 0.2;                     // the bubble + "Viđeno" dissolve just before
    c.whoosh = c.turn + c.turnD - 0.04;            // the whoosh PEAKS on the glide's fastest frame (the phone leaving the frame)
    // (L.w(id, -1) = the line's last word: "Čairo" in most shop takes, "Čero" in r04)
    c.chairoLand = Math.max(c.chairo + 0.66, L.w("v02", -1) + 0.25); // the word is up AND spoken: the big word holds alone
    c.bar = c.chairo + 0.34;                       // the thin bar draws under the letters
    c.turnLogo = c.chairo - 0.08;                  // round 6: the chair mark draws itself above the word (the end card's mark)
    c.build1 = L.w("v02", -1);                     // music: claps + four on the floor from here
    // 3. the mirror (round 5: the shop's CODE, no QR): the code card on the mirror → "Pronađi svoj salon", the code typed into
    //    "Kod salona" letter by letter → Nastavi → "Je li ovo tvoj salon?" → Pridruži se → Početna
    c.mirror = L.s("v03a") - 0.1;                  // hard cut to the shop mirror with the code card (sharp, readable ≈ 1.3 s)
    c.phoneUp = has("v03b") ? L.s("v03b") - 0.15 : L.e("v03a") + 0.15;                // the phone rises into the centre of the frame (after "Prvi put?" has gone), the join screen open
    c.phoneUpD = 0.5;                              // the phone floats; the mirror racks out of focus behind it as it comes up
    c.phoneSet = c.phoneUp + 0.38;                 // ≈ settled (< 30 px to go): the next subtitle may come up
    {
      // round 9: one key per letter, ≤ 0.12 s apart, the LAST letter lands as he finishes saying the code ("…naš kod MICA"):
      // kod = the code word in the shop's own say (word 3 of "Unesi naš kod {KOD} i odmah si kod nas.")
      const code = String(window.Z.shop.code), n = code.length, K = 3;
      if (SL) {
        // 2026-12-09 (sl): the code is not spoken ("Vpiši našo kodo · in že si pri nas"): typed over "našo kodo", the last key
        // in her pause after "kodo", just before "in"
        const a = Math.max(c.phoneSet + 0.05, L.w("v03b", 1)), b = L.w("v03b", 3) - 0.08;
        const step = n > 1 ? Math.min(0.12, (b - a) / (n - 1)) : 0;
        c.keys = Array.from({ length: n }, (_, i) => b - (n - 1 - i) * step);
      } else if (has("v03c")) {
        // round 21 (en): the code is typed in the pause after "Enter our code", the last key just before "and you're straight in…"
        const a = Math.max(L.e("v03b") + 0.08, c.phoneSet + 0.05), b = L.s("v03c") - 0.12;
        const step = n > 1 ? Math.min(0.12, (b - a) / (n - 1)) : 0;
        c.keys = Array.from({ length: n }, (_, i) => b - (n - 1 - i) * step);
      } else if (has("v03b")) {
        const b = L.we("v03b", K) - 0.04, a = Math.max(c.phoneSet + 0.05, L.w("v03b", K) - 0.3);
        const step = n > 1 ? Math.min(0.12, (b - a) / (n - 1)) : 0;
        c.keys = Array.from({ length: n }, (_, i) => b - (n - 1 - i) * step);
      } else c.keys = Array.from({ length: n }, (_, i) => c.phoneSet + 0.1 + i * 0.11); // no spoken code: typed at an even pace
    }
    c.tapNext = c.keys[c.keys.length - 1] + 0.22;  // "Nastavi" right after the last letter
    // round 17: every screen answers its tap at once (≤ 0.04 s; was 0.1–0.2 s and read as a pause after each click)
    c.sheet = c.tapNext + 0.04;                     // the keyboard goes down, "Je li ovo tvoj salon?" comes up
    // 4. Početna → Zakaži termin: the stripe runs on the spoken "Zakaži termin"; the join → push → stage chain is laid out BACK
    //    from it (the stage has landed ≥ 0.55 s before the stripe), the confirm sheet reads ≥ 0.8 s (longer when his line leaves time)
    c.zWord = L.w("v04", EN ? "Book" : "Zakaži") - 0.05;
    c.pushD = 0.6;
    c.push = Math.max(c.sheet + 0.8 + 0.45, c.zWord - 0.55 - c.pushD); // the camera pushes into the phone (ONE eased move)
    c.join = c.push - 0.45;                        // tap "Pridruži se: <shop>"
    c.homeIn = c.join + 0.04;                      // Početna: "Dobro došli u salon <shop>"
    c.stage = c.push + c.pushD;                    // the app stage has slid up over the (blurred) shop behind the phone
    c.stageIn = 0.5;                               // v4: no hand to wait for — the stage wipes up DURING the push, in step with it
    c.zStripe = Math.max(c.zWord, c.stage + 0.45); // guard: never before the stage camera has settled on Početna
    c.tapZ = EN ? L.w("v04", "appointment") + 0.35 : L.w("v04", "termin") + 0.28;
    c.frIn = c.tapZ + 0.04;                        // 1/3 Frizer slides in
    // 5. the picks
    // round 10: his sentence runs on without a pause ("frizera" → "uslugu" 0.72 s → "vrijeme" 0.44 s), so the chain is tighter:
    // quick taps (the dot lifts 0.06 s after the press, film.js), service roll 0.36 s, drum rolls 0.4 s. One finger dot at a time:
    // a tap holds the dot [t − 0.1, t + 0.14], a flick [t − 0.18, t + 0.7·roll + 0.1].
    c.tapKenan = L.w("v05", EN ? "barber" : SL ? "frizerja" : "frizera") - 0.12;     // the press on Kenan's name as "frizera" starts
    c.n1 = c.tapKenan + 0.36;                      // Nastavi
    c.usIn = c.n1 + 0.04;                          // 2/3 Usluga (push 0.34 s, power3.out)
    c.rollS = 0.36; c.rollD = 0.4;                 // round 10: 0.42 / 0.45 → 0.36 / 0.4 s
    c.swipeS = Math.max(L.w("v05", EN ? "service" : SL ? "storitev" : "uslugu") - 0.13, c.usIn + 0.3);  // the service drum: Fade → Fade + brada LANDS on "uslugu" (screen landed)
    c.n2 = c.swipeS + 0.7 * c.rollS + 0.1 + 0.2;   // Nastavi as the flick dot has lifted (≈ on "vrijeme")
    c.vrIn = c.n2 + 0.04;                          // 3/3 Vrijeme comes in on "vrijeme"
    // he says "uslugu i vrijeme" (no "dan"): the day drum (Danas → Pet 11.) rolls once 3/3 has landed, then the time drum
    // (15:30 → 17:30); both run on after his sentence, into the gap before "I to je to."
    c.swipeD = c.vrIn + 0.28;
    c.swipeT = c.swipeD + 0.7 * c.rollD + 0.1 + 0.18; // never two finger dots at once
    // 6. Zakazano (the payoff): "I to je to." over the full sentence → tap → Zakazano slides in → the check pops → "Zakazano."
    // round 18: "big pause between the click and the appointment": 17:30 landed ~0.7 s before the Zakaži tap and the check then waited
    // for the voice. Now the tap follows the time drum at once and Zakazano + check + chime answer it immediately; v06a/v06b gaps tightened.
    c.tapBook = c.swipeT + 0.5;                    // "Zakaži · 20 KM" right after 17:30 lands + "u 17:30"
    c.zakIn = c.tapBook + 0.04;
    c.check = c.zakIn + 0.2;                       // the check pops as the Zakazano screen lands, never waiting for the voice
    c.build2 = c.check + 0.12;                     // chime + the music's biggest section land on the same frame, under the word
    c.zlStripe = L.w("v06b", EN ? "Booked" : SL ? "Rezervirano" : "Zakazano") + 0.02;   // v4: stripe over the "Zakazano" label ON the spoken word
    c.zhStripe = c.zlStripe + 0.36;                // then the headline "Vidimo se u petak u 17:30." (round 8: the Dan stripe is cut: the headline has the day)
    // 7. the reminder the evening before
    c.sleep = Math.max(L.s("v07") + 0.15, c.zhStripe + 0.52);                   // the screen sleeps → lock screen, Thursday 18:00
    c.notif = L.w("v07", EN ? "reminder" : SL ? "opomnik" : "podsjetnik") - 0.4;      // "Sutra imaš termin" drops in
    c.nStripe = c.notif + 0.42;                    // stripe over the reminder text
    // 8. move or cancel
    c.unlock = L.s("v08a");                        // round 6: he taps the reminder → the app opens out of the notification (Početna with the booking)
    c.tapNf = c.unlock + 0.06;                     // the tap on the notification (dot + soft click)
    c.openApp = c.tapNf + 0.04;                    // the app grows out of the notification
    // round 9: he says "Pomjeri ili otkaži u terminima." — Pomjeri comes first, so Termini is open BEFORE it (the tab is tapped in
    // the gap after "Ne stižeš?") and the stripes run on "Pomjeri" / "otkaži"
    const wMove = EN ? "Move" : SL ? "Prestavi" : "Pomjeri", wCancel = EN ? "cancel" : SL ? "odpovej" : "otkaži";
    c.tapTab = Math.max(c.openApp + 0.45, L.w("v08b", wMove) - 0.62); // the calendar tab in the bottom menu
    c.tmIn = c.tapTab + 0.04;                      // Termini (the card stays where it is, the header slides)
    c.pStripe = Math.max(L.w("v08b", wMove) - 0.1, c.tmIn + 0.35);
    c.oStripe = Math.max(L.w("v08b", wCancel) - 0.12, c.pStripe + 0.4);
    // 8b. (round 13) WEB BOOKING: "Nemaš aplikaciju? Zakaži preko našeg linka." — the phone switches from Termini to a generic mobile
    //     browser (a new tab: the address bar focused above the keyboard, empty) → the URL chairo.app/book/<code> is typed letter by
    //     letter over "Zakaži preko našeg" → "Idi" on "linka" → the booking page fades up → Izaberi frizera (Kenan) → Izaberi uslugu
    //     (Fade + brada) → Izaberi dan i vrijeme (Pet 11 → 17:30) → "Termin je zakazan" + the summary card, a white stripe over it
    if (has("w01")) {
    c.webIn = Math.max(c.oStripe + 0.5, L.s("w01") - 0.3);   // the app-switch slide: Termini out left, the browser in from the right
    c.webInD = 0.5;
    {
      // the URL, one key per character, the last one just before "linka" (≤ 0.075 s apart); then "Idi" ON "linka"
      const url = window.Z.bookUrl(), n = url.length;   // the language is in the path (chairo.app/sl/book/<code>)
      c.webGo = L.w("w01", SL ? "povezave" : "linka") - 0.04;                  // "Idi" (the keyboard's return key)
      const b = c.webGo - 0.16, a = Math.max(c.webIn + c.webInD + 0.3, L.w("w01", SL ? "Rezerviraj" : "Zakaži") - 0.05);
      const step = n > 1 ? Math.min(0.075, (b - a) / (n - 1)) : 0;
      c.urlKeys = Array.from({ length: n }, (_, i) => b - (n - 1 - i) * step);
    }
    c.webLoad = c.webGo + 0.24;                              // the keyboard drops, the page fades up (the site's animate-fade-up)
    c.wKenan = Math.max(c.webLoad + 0.5, L.e("w01") - 0.05);  // 1/5 Izaberi frizera → tap Kenan as the sentence ends
    c.wUs = c.wKenan + 0.04;                                 // 2/5 Izaberi uslugu fades up
    c.wService = c.wUs + 0.5;                                // tap Fade + brada
    c.wVr = c.wService + 0.04;                               // 3/5 Izaberi dan i vrijeme
    c.wDay = c.wVr + 0.48;                                   // tap "pet 11"
    c.wTime = c.wDay + 0.4;                                  // tap 17:30 (it fills cream)
    c.wDone = c.wTime + 0.25;                                // (Tvoji podaci + the email code are skipped) "Termin je zakazan"
    c.wStripe = c.wDone + 0.3;                               // the stripe over "Termin je zakazan"
    c.wPay = c.wDone + 0.04;                                 // a light payoff (smaller than the in-app Zakazano chime)
    } else c.urlKeys = [];                                   // (en: no web beat)
    // 9. back in the shop
    c.shop2 = L.s("v09") - 0.2;                    // cut: same mirror, Mirza already in Kenan's chair, Kenan's hand on his shoulder
    c.smile = L.w("v09", EN ? "chair" : SL ? "stolu" : "stolici") - 0.35;        // Kenan smiles
    // end card
    c.endIn = L.e("v09") + L.endHold;
    c.filmEnd = c.endIn + window.Z.endSeconds;
    // round 5: the collaboration lockup "{shop} × Chairo" — the shop's wordmark comes down, the Chairo mark (the chair drawing
    // itself) comes up, they LOCK on one frame: the × snaps in between them with the music's one clean hit (cues.drawn)
    c.logoDraw = c.endIn + 0.03;
    c.lock = c.endIn + 0.5; 
    c.drawn = c.lock;                              // the chair is fully drawn as the marks lock: one clean hit in the music
    c.endLines = c.lock + 0.02;                    // "Termine sad zakazuješ preko Chairo" (each closing line is up ≥ 2 s: checker)
    c.endLine2 = c.lock + 0.07;                     // "Kod salona: <code>"
    c.endUrl = c.lock + 0.11;                      // chairo.app
    // one tap sound per tap (click + haptic), one soft key click per typed letter, one soft click per drum landing
    c.taps = [c.tapNext, c.join, c.tapZ, c.tapKenan, c.n1, c.n2, c.tapNf, c.tapTab, c.wKenan, c.wService, c.wDay, c.wTime].filter(Number.isFinite);
    c.webKeys = has("w01") ? [...c.urlKeys, c.webGo] : [];           // round 13: one soft key click per URL character + "Idi"
    c.haptics = [c.tapBook];
    c.ticks = [c.swipeS + 0.77 * c.rollS, c.swipeD + 0.77 * c.rollD, c.swipeT + 0.77 * c.rollD]; // the landing frame of each roll
    return c;
  },

  /* ---------- 5. sound effects ----------
     [cue name or seconds, file in assets/sfx, offset (s), volume, peak (s into the file)]
     The peak is placed one frame after its picture. One sound per story beat; never stack. */
  sfx: [
    ["whoosh", "whoosh-short.mp3", 0, 0.38, 0.161],   // v02: the phone glides out (peak on its fastest frame)
    ["build2", "chime.mp3", 0, 1.15, 0.416],          // v06: the payoff, on the same frame as the music accent (v4: 1.7 → 1.15, it sits under "Zakazano!")
    ["notif", "notification.mp3", 0.1, 0.42, 0.227],  // v07: the reminder
    ["wPay", "chime.mp3", 0, 0.5, 0.416],             // round 13: "Termin je zakazan" on the web — the same chime, ≈ 7 dB smaller than Zakazano
  ],
  // looping room tone under a stretch: [file, from cue, to cue, volume]
  // v4: the hook's room tone + clipper −4 dB (they sat only 3.4 dB under the first line)
  ambience: [["shop-ambience.mp3", "hookIn", "cutMsg", 0.36], ["clipper.mp3", "hookIn", "cutMsg", 0.82],
    ["shop-ambience.mp3", "mirror", "stage", 0.4], ["shop-ambience.mp3", "shop2", "endIn", 0.45],
    ["shop-ambience.mp3", "endIn", "filmEnd", 0.3]], // the room stays (quietly) under the logo: no holes between the hits
  // one sound repeated at a list of cue times: [cue array name, file, volume, peak]
  // round 5: "keys" = one soft key click per typed letter of the code (key-press.mp3 peaks at 0.072 s and has decayed to −50 dB
  // before the next key, so the clicks never stack)
  // round 13: "webKeys" = the URL typed fast (≈ 0.06 s apart): the same key click, a little softer so the run never builds up
  sfxLists: [["keys", "key-press.mp3", 0.34, 0.072], ["webKeys", "key-press.mp3", 0.24, 0.072], ["buzzes", "buzz-1.59.wav", 0.3, 0.046],["taps", "click-soft.mp3", 0.62, 0.051], ["taps", "haptic.wav", 0.4, 0.002],
    ["haptics", "haptic.wav", 0.5, 0.002], ["ticks", "tick.wav", 0.7, 0.001]],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3",
    terracotta: "#C4683F", tile: "#2E7A6C", brass: "#C9A15A", sage: "#C9D6C3", stage: "#E9E3D3" },
  // the generic messenger (v01): not WhatsApp / Viber / iMessage
  chat: { out: "Imaš li slobodno sutra?", out2: "Halo?", at: "21:14", at2: "21:14", seen: "Viđeno" },
  // real app copy (bsaas-app i18n) — see SPEC "SHOTS" and REVIEW.md for the source of each string
  app: {
    clockMsg: "21:14", clock: "12:07", lockDate: "Četvrtak, 10. decembar", lockTime: "18:00", clockAfter: "18:01",
    // round 5: the shop's CODE (auth.ts joinShop / confirmShop + home.ts yourShop + common.ts continue; join-shop.tsx → FormField →
    // ShopConfirmDrawer). The app's "ili / Skeniraj QR kod" card and the friend-invite row are left out on purpose: the code is the one way in.
    join: { title: "Pronađi svoj salon", intro: "Unesi kod svog salona ili skeniraj QR kod u salonu.", codeLabel: "Kod salona",
      placeholder: "npr. FADEKING", noCode: "Nemaš kod? Pitaj svog frizera, nalazi se u profilu salona.", next: "Nastavi",
      label: "Tvoj salon", confirm: "Je li ovo tvoj salon?", message: "Termine ćeš zakazivati samo u ovom salonu. Kasnije ga možeš promijeniti na Profilu.",
      yes: "Pridruži se: {shop}", no: "Nije moj salon" },
    // send-push/copy.ts booking_reminder, kind evening (sent 18:00 shop time the day before): title + "<service> · <barber>, sutra u <time>"
    reminder: { title: "Sutra imaš termin", body: "Fade + brada · Kenan, sutra u 17:30" },
    // bookings.ts cancelUntil — the deadline is set per shop (here: 2 h before)
    until: "pet 11.12. u 15:30",
    // the booked day on Zakazano (board: "Petak, 9. oktobar"; moved to December 2026 so the film is current when posted)
    bookDate: "Petak, 11. decembar",
    // the drums (board 2 · Usluga, 3 · Vrijeme); prices / durations from the board (Fade 15 KM, 30 min; Fade + brada 20 KM, 45 min)
    services: [["Fade", "15 KM", "30 min"], ["Fade + brada", "20 KM", "45 min"], ["Skin fade"], ["Klasično"], ["Makaze"]],
    days: ["Danas", "Sutra", "Pet 11.", "Sub 12.", "Pon 14."], // "Danas" = srijeda 9. decembar 2026
    times: ["15:30", "16:30", "17:30", "18:00", "18:30"], // the first slot matches Početna "danas u 15:30" / Kenan "danas od 15:30"
    /* round 13: the WEB booking page chairo.app/book/<code> (bsaas-landing: src/content/book.ts `bs` strings, word for word;
       layout from components/auth-card.tsx + booking/booking-ui.tsx, booking-steps.tsx, booking-summary.tsx, booking-flow.tsx;
       dates as lib/booking-time.ts writes them). Same booking as the app part: Kenan · Fade + brada (20 KM, 45 min) · Pet 11. u 17:30.
       The page shows only the barbers / services the film already has (no invented names or prices). The steps "Tvoji podaci" and
       "Upiši kod iz emaila" are skipped in the montage. email = a clearly generic demo address (not a real-looking one). */
    web: {
      url: "chairo.app/book/{code}",           // {code} = the shop's code, lower case (the route upper-cases it)
      barberTitle: "Izaberi frizera", serviceTitle: "Izaberi uslugu", timeTitle: "Izaberi dan i vrijeme",
      barbers: ["Kenan"],                      // the in-app "Kod koga ćeš?" has only Kenan (+ "Bilo ko")
      services: [["Fade", "30 min", "15 KM"], ["Fade + brada", "45 min", "20 KM"]], pickService: 1,
      month: "decembar 2026.",                  // monthLabel (first letter upper-cased by CSS, as on the site)
      days: [["sri", "9", "srijeda, 9. decembar"], ["čet", "10", "četvrtak, 10. decembar"], ["pet", "11", "petak, 11. decembar"],
        ["sub", "12", "subota, 12. decembar"], ["pon", "14", "ponedjeljak, 14. decembar"]], pickDay: 2,
      pickTime: "17:30",
      doneTitle: "Termin je zakazan", doneBody: "Potvrdu s linkom za otkazivanje poslali smo na {email}.", email: "mirza@email.com",
      reference: "Broj rezervacije", ref: "K7M2QX",  // demo: 6 capitals/digits like appointments.reference (^[A-Z0-9]{6}$)
      when: "Kada", whenValue: "petak, 11. decembar 2026. u 17:30", barber: "Frizer", service: "Usluga", shop: "Salon",
    },
  },
  // the printed card on the mirror: "Kod salona" + the code (big) + the chair mark + "Chairo" (round 5: no QR anywhere;
  // round 6: "Zakaži preko Chairo" → just the brand: "preko Chairo" is ungrammatical and "u aplikaciji Chairo" does not fit the card)
  mirrorCard: { label: "Kod salona", foot: "Chairo" },
  // end card = a collaboration lockup: "{shop}" wordmark × the Chairo chair + "Chairo", then two lines + chairo.app
  // round 6: "Termine sad zakazuješ u aplikaciji Chairo" (never declines the name; "preko Chairo" was ungrammatical)
  // round 13: the small line is the shop's web booking link (was "chairo.app"); {code} lower case
  endCard: { word: "Chairo", lines: ["Termine sad zakazuješ u aplikaciji Chairo", "Kod salona: {code}"], url: "chairo.app/book/{code}", drawDuration: 0.46, drawStagger: 0.04 },

  // lib/screens.js reads window.CHAIRO when it loads (kept for the template; this film uses lib/dz.js, lifted from dizajn.html)
  booking: { appFont: "Plus Jakarta Sans", statusTime: "12:07", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };

/* ---------- round 16 (2026-11-30): NARRATOR SWITCH ----------
   "sara" = ElevenLabs "Sara - Sharp & Professional" (Eleven v4), made by the user on the website: one file per line in snimak/sara/
   (named s<mmss> by generation time), word times by Parakeet (hyperframes) in <file>.json, text = the script line. "Prvi put?" was
   made once and is shared by every shop. "ja" = his own recorded voice (v12–v15, everything above). Missing takes point at a
   MISSING-… file so that shop's build stops with a clear error instead of mixing two voices. */
window.Z.narrator = "sara";
if (window.Z.narrator === "sara") (function (Z) {
  const S = (id) => `snimak/sara/${id}.mp3`;
  const shared = { v01: "s2649", v04: "t2851", v05: "s2827", v06a: "s2859", v06b: "s2933", v07: "s3025", v08a: "s3046", v08b: "s3104", w01: "s3119", v09: "s3155" };
  Z.vo = Z.vo.map((l) => (shared[l.id] ? { ...l, file: S(shared[l.id]), from: undefined, to: undefined } : l));
  Z.vo.find((l) => l.id === "v06b").duck = -2.5;   // "Zakazano." sits on the music's build: +9.5 dB over it without this (house min 10)
  // a clean TTS take needs no de-noise / room EQ: high-pass + a gentle compressor only
  // tempo 1.12: Sara reads ~20 % slower than his own voice (film 38.7 s at 1.0); pitch kept (atempo). maxLength 36 → 37 (Still).
  Z.maxLength = 37;
  Z.voice = { ...Z.voice, tempo: 1.12, af: "highpass=f=70:poles=2,acompressor=threshold=-22dB:ratio=2:attack=8:release=150:knee=4:makeup=1" };
  const prvi = { file: S("s3558"), say: "Prvi put?" };
  const set = (id, v02, v02say, v03b, v03bsay) => {
    Z.shops[id].voice = { file: S(v02), kod: Z.shops[id].voice?.kod,
      v02: { file: v02.startsWith("MISSING") ? `snimak/sara/${v02}.mp3` : S(v02), say: v02say },
      v03a: prvi,
      v03b: { file: v03b.startsWith("MISSING") ? `snimak/sara/${v03b}.mp3` : S(v03b), say: v03bsay } };
  };
  const t = (name) => `Termine kod ${name} sad zakazuješ u aplikaciji Čairo.`, u = (kod) => `Unesi naš kod ${kod} i odmah si kod nas.`;
  // round 19 (2026-11-30 18:21–18:28): new "[joyful] … barberšop … Čeiro" takes for every shop (t<mmss>) + a new v04 "Dodirni Zakaži termin." (t2851)
  set("stefan", "t2702", t("Barbershop Stefan"), "t2723", u("Mica"));
  set("still", "t2627", t("frizerski salon Stil"), "t2643", u("Stil"));
  set("eman", "t2552", t("Barbershop Eman"), "t2609", u("Eman"));
  set("kila", "t2511", t("Barbershop Kila"), "t2533", u("Lazar"));
  set("beli", "t2432", t("Barbershop Beli"), "t2452", u("Beli"));                 // v03b made later (12:03)
  set("harun", "t2355", t("Barbershop Harun"), "t2413", u("Harun"));              // v02 made later (12:04)
  // 2026-12-04 (Downloads ElevenLabs_2026-12-04T07_43…07_48 → u<mmss>, Parakeet-checked): hajder u4359/u4810 → retakes 08:10 u1051b/u1001b → code line 10:07 u0714c (says "Hajder") · krle u4436/u4722
  set("hajder", "u1051b", t("Hajder Barbershop"), "u0714c", u("Hajder"));
  set("krle", "u4436", t("Barber Krle"), "u4722", u("Barberkrle"));
  // 2026-12-05 (Downloads ElevenLabs_2026-12-05T12_52 / 12_53 → v5213 / v5304, Parakeet-checked)
  set("hodza", "v5213", t("Hodža Fades"), "v5304", u("Hodžafades"));
  // 2026-12-08 (Downloads ElevenLabs_2026-12-08T20_50_31 / 20_50_56 → w5031 / w5056, Parakeet-checked)
  set("strbi", "w5031", t("Strbi Barbershop"), "w5056", u("Strbibarbershop"));
  // 2026-12-09 (Downloads ElevenLabs_2026-12-09T06_32_00…06_33_07 → x<mmss>, Parakeet-checked)
  set("inas", "x3228", t("Inas"), "x3252", u("Inas"));
  set("babacartell", "x3200", t("Baba Kartel"), "x3307", u("Babakartel"));
  // 2026-12-09 (Downloads ElevenLabs_2026-12-09T10_42_13…10_45_17 → y<mmss>, Parakeet-checked)
  set("andrija", "y4213", t("Kat baj Andrija"), "y4317", u("Katbajandrija"));
  set("svjetlost", "y4344", t("Svjetlost Barbershop"), "y4404", u("Miki"));
  set("alifades", "y4422", t("Ali Fejds"), "y4441", u("Alifejds"));
  set("haruncutz", "y4500", t("Harun Kats"), "y4517", u("Harunkats"));
  // 2026-12-09 evening (Downloads ElevenLabs_2026-12-09T18_42_29 / 18_42_49 → z4229 / z4249, Parakeet-checked; its words were
  // partly Cyrillic, so the .json holds the script's words at Parakeet's times)
  set("hrca", "z4229", t("Hrca"), "z4249", u("Hrca"));
  // 2026-12-10 (Downloads ElevenLabs_2026-12-10T06_24_55…06_26_41 → a<mmss>, Parakeet-checked; the .json holds the script's words
  // at Parakeet's times). "ne koristiti za veldina.mp3" (the user's reject) is not used.
  set("fadeking", "a2455", t("Fejd King"), "a2506", u("Fejdking"));
  set("dino", "a2527", t("Dino"), "a2538", u("Dino"));
  set("veldin", "a2641", t("Veldin"), "a2607", u("Veldin"));
  // 2026-12-10 afternoon (Downloads ElevenLabs_2026-12-10T15_45_02…15_46_14 → b<mmss>, Parakeet-checked + loudness for the words it
  // missed ("Kats" in b4541, "t A" in b4614); the .json holds the script's words)
  set("portofino", "b4502", t("Barbershop Portofino"), "b4513", u("Barbershopportofino"));
  set("bakecuts", "b4541", t("Bake Kats"), "b4549", u("Bakekats"));
  set("arta", "b4601", t("Art A"), "b4614", u("Arta"));
  // 2026-12-11 (Downloads ElevenLabs_2026-12-11T13_17_45…13_18_23 → c<mmss>, Parakeet-checked; the .json holds the script's words).
  // Bake Cuts re-made by the user with the Čeiro/Termiine prompts → the new takes replace b4541 / b4549.
  set("eldincuts", "c1745", t("Eldin Kats"), "c1758", u("Eldinkats"));
  set("bakecuts", "c1809", t("Bake Kats"), "c1823", u("Bakekats"));
  // 2026-12-15 (Downloads ElevenLabs_2026-12-15T09_59_30…10_03_10 → d<mmss>, Parakeet-checked; the .json holds the script's words)
  set("ajdin", "d5930", t("Ajdins Barbershop"), "d5942", u("Frešfejd"));
  set("rega", "d5959", t("Barbershop Rega"), "d0016", u("Rega"));
  set("goldenscissors", "d0213", t("Golden Sizors"), "d0252", u("Goldensizors"));
  set("housecutz", "d0310", t("Haus Kats"), "a2506", u("Fejdking"));
  set("zile", "t2141", t("Barbershop Zile"), "t2218", u("Zile"));                 // two v02 takes: s3913 and s3932 (the retake, used)
})(window.Z);

/* ---------- 2026-12-08: ENGLISH (a shop with lang: "en", e.g. youngclippers) ----------
   tools/build.mjs and lib/film.js call Z.applyLang(shop.lang) once the shop is known. It swaps in:
   - the voice: ONE Sara take (snimak/en/young.mp3, Parakeet words in young.json), cut at its silences (from / to = seconds in the
     file). v02 / v03a come from the shop's own voice entry. NO v03b: the code is not spoken (the user); it is typed in silence
     after "First time?" (cues: c.keys). NO w01 (the take has no web-link line): the web montage is left out.
   - the copy: the Chairo app's own English (bsaas-app src/i18n/locales/en: home, bookings, auth, common; send-push/copy.ts for the
     reminder). Board-only demo text (Fade, brade · Bilo ko · Paketi…) is translated plainly. Prices stay in KM.
   - i18n: Bosnian board text (lib/dz.js) → English, matched per text node (lib/film.js tr / translateDom). */
window.Z.applyLang = function (lang) {
  const Z = this;
  if (lang === "sl") return Z.applySlovenian();
  if (lang !== "en" || Z.lang === "en") return;
  Z.lang = "en";
  const F = "snimak/en/young.mp3";
  Z.vo = [
    { id: "v01", gap: 0.1, file: F, from: 0, to: 3.95, say: "You don't have to call us anymore, or wait for us to answer your message." },
    { id: "v02", gap: 0.15, shop: true },   // "You can now book your appointments at {SHOP} in the Chairo app."
    { id: "v03a", gap: 0.15, shop: true },  // "First time?" → the code card
    // round 23: the user's take with the code spoken (Downloads ElevenLabs_2026-12-08T10_46_02 → snimak/en/code2.mp3); the code is
    // typed ON the spoken word (cues: c.keys, word 3 = "Youngscuts")
    { id: "v03b", gap: 0.2, file: "snimak/en/code2.mp3", say: "Enter our code Youngscuts and you're straight in with us." },
    // gap: set so the Book stripe lands on the spoken "Book" (cues.zStripe − cues.zWord = 0)
    { id: "v04", noCap: true, gap: 0.3, file: F, from: 12.1, to: 14.3, say: "On Home, tap Book appointment." },
    { id: "v05", noCap: true, gap: 0.2, file: F, from: 14.55, to: 17.3, say: "Pick your barber, the service, the day and time." },
    { id: "v06a", noCap: true, gap: 0.05, file: F, from: 17.48, to: 18.35, say: "And that's it." },
    { id: "v06b", noCap: true, gap: 0.1, file: F, from: 18.58, to: 19.15, say: "Booked." },
    { id: "v07", noCap: true, gap: 0.15, file: F, from: 19.38, to: 21.4, say: "The evening before, you'll get a reminder." },
    { id: "v08a", noCap: true, gap: 0.25, file: F, from: 21.65, to: 22.5, say: "Can't make it?" },
    { id: "v08b", noCap: true, gap: 0.4, file: F, from: 22.72, to: 24.75, say: "Move or cancel it in Appointments." },
    { id: "v09", gap: 0.45, file: F, from: 24.97, say: "See you in the chair." },
  ];
  Z.vo.find((l) => l.id === "v06b").duck = -2.5;
  Z.voice = { ...Z.voice, tempo: 1.0 };            // her English pace as recorded
  Z.sfx = Z.sfx.filter((s) => s[0] !== "wPay");    // (the web beat's chime)
  Z.chat = { ...Z.chat, out: "Are you free tomorrow?", out2: "Hello?", seen: "Seen" };
  Z.app = { ...Z.app,
    lockDate: "Thursday, December 10",
    join: { title: "Find your barbershop", intro: "Enter the code from your barbershop, or scan the QR code at the shop.", codeLabel: "Shop code",
      placeholder: "e.g. FADEKING", noCode: "No code? Ask your barber, it's in the shop's profile.", next: "Continue",
      label: "Your shop", confirm: "Is this your shop?", message: "You'll book with this shop only. You can change it later in Profile.",
      yes: "Join {shop}", no: "Not my shop" },
    reminder: { title: "Appointment tomorrow", body: "Fade + beard · Jake, tomorrow at 17:30" },
    until: "Dec 11 at 15:30",
    bookDate: "Friday, December 11",
    services: [["Fade", "15 KM", "30 min"], ["Fade + beard", "20 KM", "45 min"], ["Skin fade"], ["Classic"], ["Scissors"]],
    days: ["Today", "Tomorrow", "Fri 11", "Sat 12", "Mon 14"],
  };
  Z.mirrorCard = { ...Z.mirrorCard, label: "Shop code" };
  Z.endCard = { ...Z.endCard, lines: ["Book your appointments in the Chairo app", "Shop code: {code}"] };
  // exact text (trimmed text node) → English; prefixes for text that carries the shop's name or a date
  Z.i18n = {
    "Ćao Mirza": "Hi Mirza", "Prvi slobodan termin:": "First free slot:", "danas u 15:30": "today at 15:30",
    "Kenan · još 2 frizera u salonu": "Kenan · 2 more barbers at the shop", "Zakaži termin": "Book", "Usluge i cijene": "Services and prices",
    "Cijene od 12 KM": "Prices from 12 KM", "Upute do salona": "Directions to the shop", "Početna": "Home",
    "Kod koga ćeš?": "Who with?", "Fade, brade": "Fades, beards", "danas od 15:30": "today from 15:30", "Bilo ko · prvi slobodan": "Anyone · first free",
    "Nastavi": "Continue", "mi radi…": "does my…", "Šišanje": "Haircuts", "Brada": "Beard", "Paketi": "Packages", "Bojanje": "Coloring",
    "Traži uslugu": "Find a service", "fade + brada": "fade + beard", "u petak": "on Friday", "u": "at", "Drugi datum": "Another date",
    "17:30 – 18:15 · samo slobodna vremena": "17:30 – 18:15 · free times only", "Zakaži · 20 KM": "Book · 20 KM",
    "Zakazano": "Booked", "Vidimo se": "See you", "petak": "Friday", "Fade + brada · 45 min": "Fade + beard · 45 min",
    "Dan": "Day", "Vrijeme": "Time", "Plaćanje": "Payment", "U salonu": "At the shop", "Gdje": "Where", "Upute": "Directions",
    "Dodaj u kalendar": "Add to calendar", "Gotovo": "Done", "Sutra · petak": "Tomorrow · Friday", "Još 23 h": "In 23 h",
    "Kenan · fade + brada · 20 KM": "Kenan · fade + beard · 20 KM", "Pomjeri": "Move", "Otkaži": "Cancel", "Termini": "Bookings",
    "Nadolazeći": "Upcoming", "Prošli": "Past", "Sljedeći": "Next",
    // lib/film.js's own strings
    "Dolazni poziv": "Incoming call", "Danas": "Today", "Poruka": "Message", "razmak": "space", "Idi": "go", "sada": "now",
  };
  // round 21 (the user: "everything English, the names too"): the barber Kenan → Jake, the client Mirza → Ryan (every text node)
  Z.names = { Kenan: "Jake", Mirza: "Ryan" };
  Z.client = "Ryan";
  Z.i18nPrefix = [["Dobro došli u salon ", "Welcome to "], ["Pomjeranje i otkazivanje moguće do ", "You can move or cancel until "]];
};

/* 2026-12-09 (the user): the web booking link carries the film's LANGUAGE in the path — chairo.app/sl/book/<code> for a Slovenian
   film, chairo.app/en/book/<code> for English; Bosnian (the site's default locale) has no prefix: chairo.app/book/<code>.
   Used for the typed URL in the web beat and the end card. A shop may still give its own link (shops[id].url). */
window.Z.bookUrl = function () {
  const Z = this, lang = Z.lang || "bs";
  if (Z.shop.url) return Z.shop.url;
  return "chairo.app/" + (lang === "bs" ? "" : lang + "/") + "book/" + String(Z.shop.code).toLowerCase();
};

/* ---------- 2026-12-09: SLOVENIAN (a shop with lang: "sl", e.g. inas_sl / alifades_sl) ----------
   The Chairo app has no Slovenian (bsaas-app i18n: bs + en, default bs), so a Slovenian client really sees the Bosnian app:
   every APP screen, the web booking page and the app's reminder push stay Bosnian, and the voice names the buttons as they read
   ("Pritisni Zakaži termin", "v Terminih"). What is the PHONE's own (OS) or the film's own text turns Slovenian: the chat with the
   shop, "Prebrano", the lock-screen date, the keyboard keys, "Dohodni klic", the code card on the mirror and the end card.
   Voice: the shop's ONE Sara take (shops[id].voice.file), cut per line at shops[id].voice.cuts; word times in <take>.json. */
window.Z.applySlovenian = function () {
  const Z = this;
  if (Z.lang === "sl") return;
  Z.lang = "sl";
  const sv = Z.shop.voice, F = sv.file, cut = (id) => ({ file: F, from: sv.cuts[id][0], to: sv.cuts[id][1] });
  Z.vo = [
    { id: "v01", gap: 0.1, ...cut("v01"), say: "Ni več treba klicati ali čakati, da odgovorimo na sporočilo." },
    { id: "v02", gap: 0.15, ...cut("v02"), say: `Termine pri ${sv.name} zdaj rezerviraš v aplikaciji Čeiro.` },
    { id: "v03a", gap: 0.15, ...cut("v03a"), say: "Prvič?" },
    { id: "v03b", gap: 0.2, ...cut("v03b"), say: "Vpiši našo kodo in že si pri nas." },
    { id: "v04", noCap: true, gap: 0.55, ...cut("v04"), say: "Pritisni Zakaži termin." },
    { id: "v05", noCap: true, gap: 0.2, ...cut("v05"), say: "Izberi frizerja, storitev in uro." },
    { id: "v06a", noCap: true, gap: 0.05, ...cut("v06a"), say: "In to je vse." },
    { id: "v06b", noCap: true, gap: 0.1, ...cut("v06b"), say: "Rezervirano." },
    { id: "v07", noCap: true, gap: 0.15, ...cut("v07"), say: "Zvečer pred terminom dobiš opomnik." },
    { id: "v08a", noCap: true, gap: 0.25, ...cut("v08a"), say: "Ne moreš priti?" },
    { id: "v08b", noCap: true, gap: 0.4, ...cut("v08b"), say: "Prestavi ali odpovej ga v Terminih." },
    { id: "w01", noCap: true, gap: 0.3, ...cut("w01"), say: "Nimaš aplikacije? Rezerviraj kar prek naše povezave." },
    { id: "v09", gap: 3.5, ...cut("v09"), say: "Se vidimo na stolu." },
  ];
  Z.vo.find((l) => l.id === "v06b").duck = -2.5;
  Z.vo.find((l) => l.id === "v08a").duck = -8;     // "Ne moreš priti?": the music swells in the 0.25 s gap before it; 8.7 → 10.4 dB over the music (house min 10)
  Z.chat = { ...Z.chat, out: "Imaš jutri prosto?", out2: "Halo?", seen: "Prebrano" };
  Z.app = { ...Z.app, lockDate: "Četrtek, 10. december" };
  Z.mirrorCard = { ...Z.mirrorCard, label: "Koda salona" };
  Z.endCard = { ...Z.endCard, lines: ["Termine zdaj rezerviraš v aplikaciji Chairo", "Koda salona: {code}"] };
  // OS strings only (lib/film.js tr); the app's own Bosnian copy is never in this table
  Z.i18n = { "Dolazni poziv": "Dohodni klic", "razmak": "presledek", "Idi": "Pojdi", "Danas": "Danes", "Poruka": "Sporočilo", "sada": "zdaj" };
  Z.i18nPrefix = [];
};
