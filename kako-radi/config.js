/* config.js — THE source of truth for this film. Every on-screen string, colour, voice line and sound lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     node tools/build.mjs     → speaks / reads the voice, writes timing.js, mixes assets/audio/mix.wav

   How time works: there are NO hand-typed seconds for the picture. The voice decides the timing.
   build.mjs measures every spoken word, then calls cues(L) below, so a cue like "the finger taps when he says
   'zakaži'" is written as L.w("v04", "Zakaži"). Change a line, rebuild, and the picture follows.

   ANOTHER SHOP: change `shop` (name + address) below and run `npm run build` + render. The name and address are swapped
   into every app screen, the messenger, the mirror card, the confirm sheet and the end card. The voice never says the name.

   See README.md → "Voiceover" for the three voice modes. */
window.Z = {
  /* ---------- 0. the shop (swap these two lines for any barbershop) ---------- */
  shop: { name: "Brko Barber", address: "Ferhadija 12" },
  client: "Mirza",   // the client in the film (Početna greets "Ćao Mirza")
  qr: { url: "https://chairo.app" }, // the printed QR on the mirror encodes this (node tools/qr.mjs → lib/qr.js)

  /* ---------- 1. the voice ----------
     Draft: free edge-tts stand-in, male (the shop speaking to its clients). Final: README §4 C (a recording). */
  voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+10%" },

  /* ---------- 2. the script (also kept readable in NARACIJA.md) ----------
     id / say ("|" splits subtitle chunks, not spoken) / gap (silence BEFORE the line) / cap (subtitle text) / noCap
     v03 and v08 are split at the "?" (no word changes): edge-tts leaves a fixed ~1.3 s pause after a question; split, the gap
     is ours. v05 is split at its commas so each pick gets its own moment on screen (clarity over speed). */
  vo: [
    // ---- story: the shop speaks (subtitled) ----
    { id: "v01", gap: 0.3, say: "Ne moraš nas više zvati, | ni čekati da odgovorimo | na poruku." },
    { id: "v02", gap: 0.2, say: "Termine kod nas sad zakazuješ | preko aplikacije Čero.", cap: "Termine kod nas sad zakazuješ | preko aplikacije Chairo.", capEnd: "chairoLand" },
    { id: "v03a", gap: 0.35, say: "Prvi put?", capEnd: "phoneUp" }, // the box is gone before his phone comes up
    { id: "v03b", gap: 0.45, say: "Skeniraj ku-er kod u salonu | i odmah si kod nas.", cap: "Skeniraj QR kod u salonu | i odmah si kod nas.", capStart: "phoneSet" },
    // ---- the app: no subtitles, the app does the talking ----
    // gap = the push into the phone + the cut to the stage + Početna's header first
    { id: "v04", gap: 1.2, say: "Na Početnoj dodirni Zakaži termin.", noCap: true },
    { id: "v05a", gap: 0.55, say: "Odaberi frizera,", noCap: true },
    { id: "v05b", gap: 1.0, say: "uslugu,", noCap: true },      // gap = tap Kenan → Nastavi → step 2 header
    { id: "v05c", gap: 1.0, say: "dan i vrijeme.", noCap: true }, // gap = the drum rolls to Fade + brada → Nastavi → step 3 header
    { id: "v06", gap: 0.6, say: "I to je to. Zakazano.", noCap: true }, // gap = the full sentence "Kenan, fade + brada, u petak u 17:30" reads
    { id: "v07", gap: 1.05, say: "Uveče prije termina stiže ti podsjetnik.", noCap: true }, // gap = stripes over Zakazano, Dan, Vrijeme (Zakazano stays up ≈ 2.3 s)
    { id: "v08a", gap: 0.4, say: "Ne stižeš?", noCap: true },  // gap = the reminder reads (the unlock starts with this line)
    { id: "v08b", gap: 0.5, say: "U Terminima ga pomjeriš ili otkažeš.", noCap: true },
    // ---- back in the shop ----
    { id: "v09", gap: 0.85, say: "Vidimo se u stolici." },     // gap = the stripes rest, the cut back to the shop
  ],
  maxLength: 42,   // an explainer of the whole journey (SPEC: ~35 s, hard max 42)
  endHold: 0.45,   // after "stolici." before the end card
  endSeconds: 2.9, // end card: the chair draws, "Chairo", two lines, chairo.app (the full groove under it, one hit as the draw completes)

  /* ---------- 3. music: percussion only (tools/build.mjs → "music"), 108 BPM, ducked to a fixed floor under the voice ---------- */
  // sections = gain per section (hook · after build 1 "Čero" · after build 2 "Zakazano" · end card); floorDb = the music level
  // (dBFS RMS, before volume) it is pulled down to while the voice speaks, so the voice keeps one margin over it everywhere
  music: { synth: true, bpm: 108, volume: 0.68, sections: [1.0, 1.4, 1.95, 1.8], floorDb: -39 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ----------
     L.s(id) line start · L.e(id) line end · L.w(id, "word") the moment that word starts · L.endHold */
  cues: (L) => {
    const c = {};
    // 1. hook (frame 0: the shop at full light, Kenan mid-cut, the shop phone buzzing on the counter, unanswered)
    c.hookIn = 0;
    c.buzzes = [0.02];                             // one long buzz (buzz-1.59.wav) under the hook shot: nobody picks up
    c.cutMsg = L.w("v01", "ni") - 0.12;            // cut: Mirza's phone, the chat with the shop
    c.seen = L.w("v01", "odgovorimo") - 0.05;      // "Viđeno" under his bubble, no reply
    // 2. turn: the chat empties, the phone glides out in ONE eased move, the room fades to plain paper, "Chairo" builds
    c.dissolve = L.s("v02") + 0.05;                // the bubble + "Viđeno" dissolve
    c.turn = c.dissolve + 0.3;                     // the phone starts its glide down (accelerating, power2.in)
    c.turnD = 1.2;
    c.whoosh = c.turn + c.turnD - 0.04;            // the whoosh PEAKS on the glide's fastest frame (the phone leaving the frame)
    c.chairo = L.w("v02", "Čero") - 0.42;          // "Chairo" builds letter by letter (the room is plain cream by now)
    c.chairoLand = c.chairo + 0.78;                // the last letter has landed: the subtitle "preko aplikacije Chairo." ends here
    c.bar = c.chairo + 0.42;                       // the thin bar draws under the letters
    c.build1 = L.w("v02", "Čero");                 // music: claps + four on the floor from here
    // 3. the mirror: scan → "Je li ovo tvoj salon?" → Pridruži se → Početna
    c.mirror = L.s("v03a") - 0.1;                  // hard cut to the shop mirror with the QR card
    c.phoneUp = L.e("v03a") + 0.02;                // Mirza's phone rises (after "Prvi put?" has gone), the scanner open
    c.phoneUpD = 0.6;
    c.phoneSet = c.phoneUp + 0.45;                 // ≈ settled (< 30 px to go): the next subtitle may come up
    c.scanLock = L.w("v03b", "kod") - 0.02;        // the QR is read (the frame pulses, haptic) and the confirm sheet comes up
    c.sheet = c.scanLock;
    c.join = L.w("v03b", "nas") - 0.1;             // tap "Pridruži se: <shop>" (the sheet has been readable ≥ 1.5 s)
    c.homeIn = c.join + 0.28;                      // Početna: "Dobro došli u salon <shop>"
    c.push = L.e("v03b") + 0.2;                    // the camera pushes into the phone, the hand lets go and slides out
    c.pushD = 0.85;
    c.stage = c.push + c.pushD;                    // the app stage has slid up over the shop behind the phone
    c.handOut = 0.4;                               // the hand lets go and slides out of frame in 0.4 s (opaque, 12 frames)
    c.stageIn = 0.4;                               // then the stage wipes up from the bottom (opaque, 12 frames) — after the hand is gone
    // 4. Početna → Zakaži termin
    c.zStripe = L.w("v04", "Zakaži") - 0.05;       // the stripe runs on the spoken words "Zakaži termin"
    c.tapZ = L.w("v04", "termin") + 0.36;
    c.frIn = c.tapZ + 0.18;                        // 1/3 Frizer slides in
    // 5. the picks
    c.tapKenan = L.w("v05a", "frizera") - 0.02;
    c.n1 = c.tapKenan + 0.5;                       // Nastavi
    c.usIn = c.n1 + 0.14;                          // 2/3 Usluga
    c.swipeS = L.w("v05b", "uslugu") - 0.12;       // the drum rolls Fade → Fade + brada
    c.n2 = c.swipeS + 0.85;
    c.vrIn = c.n2 + 0.14;                          // 3/3 Vrijeme
    c.swipeD = L.w("v05c", "dan") - 0.12;          // day drum: Danas → Pet 11.
    c.swipeT = L.w("v05c", "vrijeme") - 0.08;      // time drum: 15:30 → 17:30
    // 6. Zakazano (the payoff)
    c.tapBook = L.s("v06") - 0.05;                 // "Zakaži · 20 KM" on "I to je to" (haptic only: the payoff sound is the chime)
    c.zakIn = c.tapBook + 0.24;
    c.check = c.zakIn + 0.15;                      // the check pops
    c.build2 = c.check + 0.2;                      // chime + the music's biggest section land on the same frame
    c.zhStripe = L.w("v06", "Zakazano") + 0.08;    // stripe over "Zakazano" / the headline on the spoken word (the screen has settled)
    c.danStripe = c.zhStripe + 0.72;               // then Dan, then Vrijeme
    c.vrStripe = c.danStripe + 0.58;
    // 7. the reminder the evening before
    c.sleep = L.s("v07") + 0.3;                    // the screen sleeps → lock screen, Thursday 18:00
    c.notif = L.w("v07", "podsjetnik") - 0.4;      // "Sutra imaš termin" drops in
    c.nStripe = c.notif + 0.55;                    // stripe over the reminder text
    // 8. move or cancel
    c.unlock = L.s("v08a");                        // clock + reminder fade, the lock screen slides up → Početna with the booking
    c.tapTab = L.w("v08b", "Terminima") - 0.08;    // the calendar tab in the bottom menu
    c.tmIn = c.tapTab + 0.16;                      // Termini (the card stays where it is, the header slides)
    c.pStripe = L.w("v08b", "pomjeriš") - 0.18;
    c.oStripe = L.w("v08b", "otkažeš") - 0.18;
    // 9. back in the shop
    c.shop2 = L.s("v09") - 0.4;                    // cut: same mirror, Mirza already in Kenan's chair, Kenan's hand on his shoulder
    c.smile = L.w("v09", "stolici") - 0.35;        // Kenan smiles
    // end card
    c.endIn = L.e("v09") + L.endHold;
    c.filmEnd = c.endIn + window.Z.endSeconds;
    c.logoDraw = c.endIn + 0.1;
    c.drawn = c.logoDraw + 0.9;                    // the chair is fully drawn: one clean hit in the music
    c.endWord = c.endIn + 0.5;                     // the lines arrive while the chair draws, so each is up ≥ 2 s (closing lines)
    c.endLines = c.endIn + 0.66;
    c.endLine2 = c.endIn + 0.78;
    c.endUrl = c.endIn + 0.8;
    // one tap sound per tap (click + haptic), one soft click per drum landing
    c.taps = [c.join, c.tapZ, c.tapKenan, c.n1, c.n2, c.tapTab];
    c.haptics = [c.tapBook];
    c.ticks = [c.swipeS + 0.42, c.swipeD + 0.46, c.swipeT + 0.46];
    return c;
  },

  /* ---------- 5. sound effects ----------
     [cue name or seconds, file in assets/sfx, offset (s), volume, peak (s into the file)]
     The peak is placed one frame after its picture. One sound per story beat; never stack. */
  sfx: [
    ["whoosh", "whoosh-short.mp3", 0, 0.38, 0.161],   // v02: the phone glides out (peak on its fastest frame)
    ["scanLock", "haptic.wav", 0, 0.32, 0.002],       // v03: the QR is read
    ["build2", "chime.mp3", 0, 1.7, 0.416],           // v06: the payoff (+10 dB on round 1), on the same frame as the music accent
    ["notif", "notification.mp3", 0.1, 0.42, 0.227],  // v07: the reminder
  ],
  // looping room tone under a stretch: [file, from cue, to cue, volume]
  ambience: [["shop-ambience.mp3", "hookIn", "cutMsg", 0.55], ["clipper.mp3", "hookIn", "cutMsg", 1.3],
    ["shop-ambience.mp3", "mirror", "stage", 0.4], ["shop-ambience.mp3", "shop2", "endIn", 0.45],
    ["shop-ambience.mp3", "endIn", "filmEnd", 0.3]], // the room stays (quietly) under the logo: no holes between the hits
  // one sound repeated at a list of cue times: [cue array name, file, volume, peak]
  sfxLists: [["buzzes", "buzz-1.59.wav", 0.42, 0.046], ["taps", "click-soft.mp3", 0.62, 0.051], ["taps", "haptic.wav", 0.4, 0.002],
    ["haptics", "haptic.wav", 0.5, 0.002], ["ticks", "tick.wav", 0.7, 0.001]],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3",
    terracotta: "#C4683F", tile: "#2E7A6C", brass: "#C9A15A", sage: "#C9D6C3", stage: "#E9E3D3" },
  // the generic messenger (v01): not WhatsApp / Viber / iMessage
  chat: { out: "Imaš li slobodno sutra?", at: "21:14", seen: "Viđeno" },
  // real app copy (bsaas-app i18n) — see SPEC "SHOTS" and REVIEW.md for the source of each string
  app: {
    clockMsg: "21:14", clock: "12:07", lockDate: "Četvrtak, 10. decembar", lockTime: "18:00", clockAfter: "18:01",
    // auth.ts joinShop / qr / confirmShop + home.ts yourShop (the real in-app QR flow: QrScanner → ShopConfirmDrawer)
    join: { title: "Pronađi svoj salon", scan: "Zatvori kameru", scanHint: "Na pultu ili ogledalu u salonu", hint: "Usmjeri kameru prema QR kodu u salonu.",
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
  },
  mirrorCard: { lines: ["Zakaži preko", "Chairo"] },
  endCard: { word: "Chairo", lines: ["{shop} · {address}", "Zakaži za par sekundi"], url: "chairo.app", drawDuration: 0.9, drawStagger: 0.07 },

  // lib/screens.js reads window.CHAIRO when it loads (kept for the template; this film uses lib/dz.js, lifted from dizajn.html)
  booking: { appFont: "Plus Jakarta Sans", statusTime: "12:07", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
