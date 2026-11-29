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
    stefan: { name: "Barbershop Stefan", code: "MICA" },
    still: { name: "Frizerski Salon “STILL”", code: "STILL" },
    eman: { name: "Barbershop Eman", code: "EMAN" },
    kila: { name: "Barbershop Kila", code: "LAZAR" },
    beli: { name: "Barbershop Beli", code: "BELI" },
    harun: { name: "Barbershop Harun", code: "HARUN" },
    zile: { name: "Barbershop Zile", code: "ZILE" },
    // ---- internal test entries (never rendered by tools/render-shops.mjs) ----
    brko: { name: "Brko Barber", address: "Ferhadija 12", code: "FADEKING", test: true }, // the demo shop; FADEKING = the app's own placeholder example (auth.ts codePlaceholder)
    _long: { name: "Barbershop Gentlemen's Club", code: "GENTLEMAN1", test: true },        // fit test: a 27-character name + a 10-character code
  },
  defaultShop: "stefan",
  shop: null,        // the selected shop: timing.js sets it (SHOP=<id> at build time)
  client: "Mirza",   // the client in the film (Početna greets "Ćao Mirza")

  /* ---------- 1. the voice ----------
     v4: ElevenLabs Eleven v3, voice "Sarah", ONE prompt per sentence with emotion tags (snimak/tts/prompts.json, made by
     tools/eleven-lines.mjs: 3 takes each, sNN.mp3 = the pick, sNN-tN.mp3 = the takes; word times by Scribe in sNN.json).
     Layout: README §4 C "one file per line" — every vo line names its take in `file`; `from` / `to` (seconds in the take) cut
     away a stray sound, a breath or the end click; `fade: [in, out]` (s). voice.af = the light clean-up every take gets (high-pass
     80 Hz + a mild 2:1 compressor, nothing else); voice.lufs = every take is level-matched to this loudness before the mix.
     Draft stand-in (old): { provider: "edge", id: "bs-BA-GoranNeural", rate: "+10%" } */
  voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", af: "highpass=f=80:poles=2,acompressor=threshold=-22dB:ratio=2:attack=12:release=160:knee=6", lufs: -19, tempo: 1.12 }, // round 8: the whole narration ×1.12 (atempo, pitch kept; word times scale with it)

  /* ---------- 2. the script (also kept readable in NARACIJA.md) ----------
     id / say (what Sarah says; "|" splits subtitle chunks, not spoken) / gap (silence BEFORE the line) / cap (subtitle text) / noCap
     v05 is ONE take (s06) cut at Sarah's own pauses into v05a/b/c, so each pick gets its moment on screen (the cuts sit in
     −70 dB silence; one shared level). v06 is two takes: "I to je to." (s07) + "Zakazano!" (s08, the payoff on the Zakazano screen). */
  vo: [
    // ---- story: the shop speaks (subtitled) ----
    { id: "v01", gap: 0.1, file: "snimak/tts/s01.mp3", to: 4.05, say: "Ne moraš nas više zvati, | ni čekati da odgovorimo | na poruku." },
    { id: "v02", gap: 0.15, file: "snimak/tts/s02.mp3", to: 3.62, say: "Termine kod nas sad zakazuješ | preko aplikacije Čero.", cap: "Termine kod nas sad zakazuješ | preko aplikacije Chairo.", capEnd: "chairoLand" },
    { id: "v03a", gap: 0.15, file: "snimak/tts/s03.mp3", from: 0.15, to: 0.78, say: "Prvi put?", capEnd: "phoneUp" }, // to: cuts the breath after "put?" (0.82–0.98)
    // s04/s09/s11 were regenerated with a trailing [exhales] (round 4b): the old takes stopped inside the final s/š/k.
    // The words now decay naturally; `to` ends each line before the exhale (last word ends s04 3.20, s09 2.54, s11 2.90 s).
    // round 5: gap 0.4 → 0.75 so the code card on the mirror is readable before the phone comes up (≈ 1.25 s sharp) AND the first
    // subtitle chunk still gets its 1.5 s (it waits for the phone to settle).
    // NOTE: the words still say "Skeniraj QR kod" (the user re-records this line later); the picture now TYPES the shop's code.
    { id: "v03b", gap: 0.25, file: "snimak/tts/s04.mp3", to: 3.42, say: "Skeniraj QR kod u salonu | i odmah si kod nas.", capStart: "phoneSet", capEnd: "push" }, // the box is gone when the camera pushes in
    // ---- the app: no subtitles, the app does the talking ----
    // s05 opens with a stray 0.5 s sound before "Na" (0.10–0.58): from 0.85 skips it. gap = the confirm sheet → Pridruži se → the
    // push into the phone (round 5: 0.9 → 1.5: typing the code + "Nastavi" takes longer than a scan; the sheet stays readable 1.25 s)
    { id: "v04", gap: 0.25, file: "snimak/tts/s05.mp3", from: 0.85, fade: [0.008, 0.04], say: "Na Početnoj dodirni Zakaži termin.", noCap: true },
    { id: "v05a", gap: 0.2, file: "snimak/tts/s06.mp3", to: 1.45, say: "Odaberi frizera,", noCap: true },
    { id: "v05b", gap: 0.25, file: "snimak/tts/s06.mp3", from: 1.45, to: 2.37, say: "uslugu,", noCap: true },      // gap = tap Kenan → Nastavi → step 2 header
    { id: "v05c", gap: 0.3, file: "snimak/tts/s06.mp3", from: 2.37, to: 3.9, say: "dan i vrijeme.", noCap: true }, // gap = the drum rolls → Nastavi → step 3 header
    { id: "v06a", gap: 0.2, file: "snimak/tts/s07.mp3", to: 1.0, say: "I to je to.", noCap: true },  // gap = the full sentence "Kenan, fade + brada, u petak u 17:30" reads
    { id: "v06b", gap: 0.25, file: "snimak/tts/s08.mp3", to: 1.22, say: "Zakazano!", noCap: true },   // gap = the tap on Zakaži · 20 KM → Zakazano slides in → the check pops
    { id: "v07", gap: 0.1,  file: "snimak/tts/s09.mp3", to: 2.86, say: "Uveče prije termina stiže ti podsjetnik.", noCap: true }, // gap = stripes over Zakazano, Dan, Vrijeme
    { id: "v08a", gap: 0.22, file: "snimak/tts/s10.mp3", to: 0.95, say: "Ne stižeš?", noCap: true },  // gap = the reminder reads (the unlock starts with this line)
    { id: "v08b", gap: 0.15, file: "snimak/tts/s11.mp3", to: 3.02, say: "U Terminima ga pomjeriš ili otkažeš.", noCap: true },
    // ---- back in the shop ----
    { id: "v09", gap: 0.22, file: "snimak/tts/s12.mp3", to: 1.64, say: "Vidimo se u stolici." },     // gap = the stripes rest, the cut back to the shop
  ],
  maxLength: 32,   // round 8: a fast Reel (~28–30 s, hard max 32)
  endHold: 0.2,    // after "stolici." before the end card
  endSeconds: 2.2, // end card: the chair draws, "Chairo", two lines, chairo.app (the full groove under it, one hit as the draw completes)

  /* ---------- 3. music: percussion only (tools/build.mjs → "music"), 108 BPM, ducked to a fixed floor under the voice ---------- */
  // sections = gain per section (hook · after build 1 "Čero" · after build 2 "Zakazano" · end card); floorDb = the music level
  // (dBFS RMS, before volume) it is pulled down to while the voice speaks, so the voice keeps one margin over it everywhere
  music: { synth: true, bpm: 118, volume: 0.68, sections: [1.0, 1.4, 1.95, 1.8], floorDb: -39 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ----------
     L.s(id) line start · L.e(id) line end · L.w(id, "word") the moment that word starts · L.endHold */
  cues: (L) => {
    const c = {};
    // 1. hook (frame 0: the shop at full light, Kenan mid-cut, the shop phone buzzing on the counter, unanswered)
    c.hookIn = 0;
    c.buzzes = [0.02];                             // one long buzz (buzz-1.59.wav) under the hook shot: nobody picks up
    c.cutMsg = L.w("v01", "ni") - 0.12;            // cut: Mirza's phone, the chat with the shop
    c.seen = L.w("v01", "odgovorimo") - 0.05;      // "Viđeno" under his bubble, no reply
    // round 6: a second unanswered bubble ("Halo?") a moment later, also "Viđeno": the frustration
    c.halo = L.w("v01", "poruku") - 0.22;          // "Halo?" slides in under the first bubble (the first one moves up)
    c.seen2 = c.halo + 0.4;                        // … and is "Viđeno" too
    // 2. turn: the chat empties, the phone glides out in ONE eased move, the room fades to plain paper, "Chairo" builds
    c.dissolve = L.s("v02") + 0.2;                 // the bubble + "Viđeno" dissolve (v4: Sarah's v02 is longer, so the turn starts later)
    c.turn = c.dissolve + 0.2;                     // the phone starts its glide down (accelerating, power2.in)
    c.turnD = 0.9;                                 // round 8: 1.2 → 0.9
    c.whoosh = c.turn + c.turnD - 0.04;            // the whoosh PEAKS on the glide's fastest frame (the phone leaving the frame)
    // v4: "Chairo" builds from "aplikacije" so its last letter lands as Sarah says "Čero" (no empty cream frame before it)
    c.chairo = L.w("v02", "aplikacije") - 0.05;    // "Chairo" builds letter by letter (the room is plain cream by now)
    c.chairoLand = Math.max(c.chairo + 0.66, L.w("v02", "Čero") + 0.25); // the word is up AND spoken: the subtitle ends, the big word holds alone
    c.bar = c.chairo + 0.34;                       // the thin bar draws under the letters
    c.turnLogo = c.chairo - 0.08;                  // round 6: the chair mark draws itself above the word (the end card's mark)
    c.build1 = L.w("v02", "Čero");                 // music: claps + four on the floor from here
    // 3. the mirror (round 5: the shop's CODE, no QR): the code card on the mirror → "Pronađi svoj salon", the code typed into
    //    "Kod salona" letter by letter → Nastavi → "Je li ovo tvoj salon?" → Pridruži se → Početna
    c.mirror = L.s("v03a") - 0.1;                  // hard cut to the shop mirror with the code card (sharp, readable ≈ 1.3 s)
    c.phoneUp = L.s("v03b") - 0.15;                // the phone rises into the centre of the frame (after "Prvi put?" has gone), the join screen open
    c.phoneUpD = 0.5;                              // the phone floats; the mirror racks out of focus behind it as it comes up
    c.phoneSet = c.phoneUp + 0.38;                 // ≈ settled (< 30 px to go): the next subtitle may come up
    {
      // one key per letter, spread over "…QR kod u salonu" (the line still says "Skeniraj QR kod u salonu"), ≤ 0.12 s apart (round 8: brisk)
      const code = String(window.Z.shop.code), n = code.length;
      const a = L.w("v03b", "QR") - 0.04, b = L.w("v03b", "salonu") + 0.42;
      const step = n > 1 ? Math.min(0.12, (b - a) / (n - 1)) : 0, a0 = a + Math.max(0, (b - a) - step * (n - 1)) * 0.3; // a short code starts a little later
      c.keys = Array.from({ length: n }, (_, i) => a0 + i * step);
    }
    c.tapNext = Math.max(c.keys[c.keys.length - 1] + 0.22, L.w("v03b", "odmah") - 0.3); // "Nastavi"
    c.sheet = c.tapNext + 0.16;                     // the keyboard goes down, "Je li ovo tvoj salon?" comes up
    c.join = c.sheet + 0.8;                        // tap "Pridruži se: <shop>" (round 8: the sheet reads 0.8 s, ≈ on "nas")
    c.homeIn = c.join + 0.2;                       // Početna: "Dobro došli u salon <shop>"
    c.push = c.join + 0.45;                        // the camera pushes into the phone (ONE eased move, round 8: 0.8 → 0.6 s)
    c.pushD = 0.6;
    c.stage = c.push + c.pushD;                    // the app stage has slid up over the (blurred) shop behind the phone
    c.stageIn = 0.5;                               // v4: no hand to wait for — the stage wipes up DURING the push, in step with it
    // 4. Početna → Zakaži termin
    c.zStripe = L.w("v04", "Zakaži") - 0.05;       // the stripe runs on the spoken words "Zakaži termin"
    c.tapZ = L.w("v04", "termin") + 0.28;
    c.frIn = c.tapZ + 0.14;                        // 1/3 Frizer slides in
    // 5. the picks
    c.tapKenan = L.w("v05a", "frizera") - 0.02;
    c.n1 = c.tapKenan + 0.4;                       // Nastavi
    c.usIn = c.n1 + 0.12;                          // 2/3 Usluga
    c.swipeS = Math.max(L.w("v05b", "uslugu") - 0.12, c.usIn + 0.3); // the drum rolls Fade → Fade + brada (after the push has landed)
    c.rollS = 0.42; c.rollD = 0.45;                // round 8: drum rolls 0.55 / 0.6 → 0.42 / 0.45 s
    c.n2 = c.swipeS + c.rollS + 0.18;              // the roll has landed + its tick (and the flick dot has lifted)
    c.vrIn = c.n2 + 0.12;                          // 3/3 Vrijeme
    c.swipeD = Math.max(L.w("v05c", "dan") - 0.12, c.vrIn + 0.3);        // day drum: Danas → Pet 11.
    c.swipeT = Math.max(L.w("v05c", "vrijeme") - 0.08, c.swipeD + 0.6); // never two finger dots at once     // time drum: 15:30 → 17:30
    // 6. Zakazano (the payoff): "I to je to." over the full sentence → tap → Zakazano slides in → the check pops → "Zakazano!"
    c.tapBook = L.e("v06a") - 0.08;                // "Zakaži · 20 KM" as "I to je to." ends (haptic only: the payoff sound is the chime)
    c.zakIn = c.tapBook + 0.12;
    c.check = Math.max(L.s("v06b") - 0.08, c.zakIn + 0.22);                 // the check pops as Sarah starts "Zakazano!"
    c.build2 = c.check + 0.12;                     // chime + the music's biggest section land on the same frame, under the word
    c.zlStripe = L.w("v06b", "Zakazano") + 0.02;   // v4: stripe over the "Zakazano" label ON the spoken word
    c.zhStripe = c.zlStripe + 0.36;                // then the headline "Vidimo se u petak u 17:30." (round 8: the Dan stripe is cut: the headline has the day)
    // 7. the reminder the evening before
    c.sleep = Math.max(L.s("v07") + 0.15, c.zhStripe + 0.52);                   // the screen sleeps → lock screen, Thursday 18:00
    c.notif = L.w("v07", "podsjetnik") - 0.4;      // "Sutra imaš termin" drops in
    c.nStripe = c.notif + 0.42;                    // stripe over the reminder text
    // 8. move or cancel
    c.unlock = L.s("v08a");                        // round 6: he taps the reminder → the app opens out of the notification (Početna with the booking)
    c.tapNf = c.unlock + 0.06;                     // the tap on the notification (dot + soft click)
    c.openApp = c.tapNf + 0.1;                     // the app grows out of the notification
    c.tapTab = L.w("v08b", "Terminima") - 0.08;    // the calendar tab in the bottom menu
    c.tmIn = c.tapTab + 0.12;                      // Termini (the card stays where it is, the header slides)
    c.pStripe = L.w("v08b", "pomjeriš") - 0.18;
    c.oStripe = L.w("v08b", "otkažeš") - 0.18;
    // 9. back in the shop
    c.shop2 = L.s("v09") - 0.2;                    // cut: same mirror, Mirza already in Kenan's chair, Kenan's hand on his shoulder
    c.smile = L.w("v09", "stolici") - 0.35;        // Kenan smiles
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
    c.taps = [c.tapNext, c.join, c.tapZ, c.tapKenan, c.n1, c.n2, c.tapNf, c.tapTab];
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
  ],
  // looping room tone under a stretch: [file, from cue, to cue, volume]
  // v4: the hook's room tone + clipper −4 dB (they sat only 3.4 dB under the first line)
  ambience: [["shop-ambience.mp3", "hookIn", "cutMsg", 0.36], ["clipper.mp3", "hookIn", "cutMsg", 0.82],
    ["shop-ambience.mp3", "mirror", "stage", 0.4], ["shop-ambience.mp3", "shop2", "endIn", 0.45],
    ["shop-ambience.mp3", "endIn", "filmEnd", 0.3]], // the room stays (quietly) under the logo: no holes between the hits
  // one sound repeated at a list of cue times: [cue array name, file, volume, peak]
  // round 5: "keys" = one soft key click per typed letter of the code (key-press.mp3 peaks at 0.072 s and has decayed to −50 dB
  // before the next key, so the clicks never stack)
  sfxLists: [["keys", "key-press.mp3", 0.34, 0.072], ["buzzes", "buzz-1.59.wav", 0.3, 0.046],["taps", "click-soft.mp3", 0.62, 0.051], ["taps", "haptic.wav", 0.4, 0.002],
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
  },
  // the printed card on the mirror: "Kod salona" + the code (big) + the chair mark + "Chairo" (round 5: no QR anywhere;
  // round 6: "Zakaži preko Chairo" → just the brand: "preko Chairo" is ungrammatical and "u aplikaciji Chairo" does not fit the card)
  mirrorCard: { label: "Kod salona", foot: "Chairo" },
  // end card = a collaboration lockup: "{shop}" wordmark × the Chairo chair + "Chairo", then two lines + chairo.app
  // round 6: "Termine sad zakazuješ u aplikaciji Chairo" (never declines the name; "preko Chairo" was ungrammatical)
  endCard: { word: "Chairo", lines: ["Termine sad zakazuješ u aplikaciji Chairo", "Kod salona: {code}"], url: "chairo.app", drawDuration: 0.46, drawStagger: 0.04 },

  // lib/screens.js reads window.CHAIRO when it loads (kept for the template; this film uses lib/dz.js, lifted from dizajn.html)
  booking: { appFont: "Plus Jakarta Sans", statusTime: "12:07", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
