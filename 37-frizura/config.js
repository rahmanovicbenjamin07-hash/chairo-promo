/* config.js — THE source of truth for "37 frizura" (a product-placement storytime, reach film, Dec 2026).
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     npm run build    → speaks the narration (edge-tts stand-ins), writes timing.js, mixes assets/audio/mix.wav

   The story (the user picked it 2026-12-06: "make the reason stronger"): Amar needed a haircut at midnight for his best friend's
   wedding; his barber did not answer; he found a salon with an online booking link (Chairo) and took the only free time — Saturday
   08:00. The barber was LEJLA. He could not think of another excuse to see her, so he booked again every Saturday (shorter every
   week), until she booked HIM (a "stalni termin" from her) … and on visit 37: "Brate, nemam ti više šta šišati." — "Onda me vodi na
   kafu." The wedding photo (taken in her salon, him bald) is the first and the last frame (a loop). Chairo is never pitched: the link,
   the booking, her stalni termin are just how the story happens.
     1. HOOK     the framed wedding photo on the salon counter; slow push-in
     2. NOĆ      flash → his flat, Friday 23:40, the mirror: hair a disaster, the best-man suit on the door; his barber does not answer
     3. LINK     the camera flows over his shoulder onto his phone: the salon's profile → the booking link → the web booking (Chairo):
                 Muško šišanje → subota → the ONE free time 08:00 → "Termin je zakazan"
     4. LEJLA    the salon at 08:00 (bell over the door): she turns from the chair and smiles; he freezes
     5. ŠALA     the mirror shot: she laughs at his joke while cutting; he is gone
     6. OPET     his phone: book again (Zakazano) → flash cuts: every Saturday, the seasons in the window, his hair shorter each time
     7. ONA      his phone: "Lejla ti nudi stalni termin" → Prihvati; he grins at her in the mirror
     8. 37       nearly bald; she lifts the clippers, stops, laughs: "Brate, nemam ti više šta šišati." — "Onda me vodi na kafu." She blushes.
     9. VJENČANJE  the same salon: her in white, him in a suit (bald), she "cuts" his head for the photo → flash → the photo (frame 0)
    10. CTA      the photo; "A šta ste vi najluđe uradili da vas neko primijeti? Pišite u komentare." → a small brand mark */
window.Z = {
  /* ---------- 1. the voice ---------- stand-ins (edge-tts): Amar = Goran (narrator + his line), Lejla = Vesna. The final takes
     come from the user (ElevenLabs) only after they like the film. */
  voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+8%", lufs: -19 },
  voices: { lejla: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+6%" } },
  captions: false,
  headline: null,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line */
  vo: [
    { id: "v01", gap: 0.3, say: "Ošišao sam se trideset i sedam puta, da bih oženio jednu ženu." },
    { id: "v02", gap: 0.55, say: "Petak, dvadeset do ponoći. Sutra sam kum, a kosa mi je katastrofa." },
    { id: "v03", gap: 0.2, say: "Moj frizer se ne javlja." },
    { id: "v04", gap: 0.35, say: "Nađem salon koji zakazuje preko linka, i uzmem jedini slobodan termin." },
    { id: "v05", gap: 0.45, say: "Subota, osam ujutro. Frizerka se zvala Lejla." },
    { id: "v06", gap: 0.3, say: "Nasmijala se mojoj glupoj šali, i ja sam bio gotov." },
    { id: "v07", gap: 0.35, say: "Nisam znao kako da je opet vidim. Pa sam zakazao opet. I opet. I opet." },
    { id: "v08", gap: 0.35, say: "A onda je i ona počela zakazivati mene." },
    { id: "v09", gap: 0.45, say: "Termin trideset sedam." },
    { id: "v10", who: "lejla", gap: 0.3, say: "Brate, nemam ti više šta šišati." },
    { id: "v11", gap: 0.25, say: "Onda me vodi na kafu." },
    { id: "v12", gap: 0.55, say: "Na vjenčanje sam, naravno, došao ošišan." },
    { id: "v13", gap: 0.5, say: "A šta ste vi najluđe uradili da vas neko primijeti? Pišite u komentare." },
  ],

  maxLength: 56,
  endHold: 1.0,
  fadeOut: 0.3,
  endSeconds: 0,

  /* ---------- 3. music ---------- "romance" (tools/build.mjs): a warm, light groove in D (D – Bm – G – A); in the night part only a
     pad, a ticking clock and a soft pluck; the full groove from the salon (cues.salonIn) with a music box; it stops dead under
     Lejla's line (cues.stop) and comes back on "kafu" (cues.kafa); bells at the wedding */
  music: { synth: true, style: "romance", bpm: 100, volume: 0.36, floorDb: -40 },
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {}, mx = Math.max;
    /* 1. HOOK: the photo on the counter, a slow push-in */
    c.hook = 0;
    /* 2. NOĆ: a white flash into his flat (the camera is his mirror) */
    c.homeIn = L.s("v02") - 0.25;
    c.hairGrab = L.w("v02", "katastrofa") - 0.35;
    /* his barber: the phone goes up to his ear (ringing ×3), nobody answers, it comes down */
    c.callUp = L.s("v03") - 0.35;
    c.rings = [c.callUp + 0.35, c.callUp + 1.35, c.callUp + 2.35];
    c.callDown = mx(L.e("v03") + 0.35, c.rings[2] + 0.6);
    /* 3. LINK: he looks at the phone; the camera flows over his shoulder onto it; the 2D phone takes over */
    c.flowIn = mx(c.callDown + 0.25, L.s("v04") - 0.1);
    c.pov = c.flowIn + 0.7;
    c.phIn = c.pov - 0.12;
    c.tapLink = mx(c.phIn + 0.55, L.w("v04", "linka") - 0.05);
    c.wbLoad = c.tapLink + 0.22;
    c.tapSvc = mx(c.wbLoad + 0.55, L.w("v04", "uzmem") - 0.25);
    c.wbTime = c.tapSvc + 0.06;
    c.tapSlot = mx(c.wbTime + 0.55, L.w("v04", "slobodan"));
    c.wbDone = c.tapSlot + 0.3;
    c.phOut = mx(c.wbDone + 0.9, L.e("v04") + 0.4);
    /* 4. LEJLA: a flash into the salon (the bell over the door); she turns from the chair; on "Lejla" she smiles; the camera orbits to
       his face (frozen, a dazed little smile) */
    c.salonIn = mx(c.phOut + 0.25, L.s("v05") - 0.15);
    c.turnL = L.w("v05", "Frizerka") - 0.3;
    c.smileL = L.w("v05", "Lejla") - 0.25;
    c.amarFace = mx(c.smileL + 0.7, L.e("v05") - 0.25);
    /* 5. ŠALA: the mirror shot (he is in the chair, she cuts); "Nasmijala" → she laughs; "gotov" → the push-in on his face */
    c.chairIn = L.s("v06") - 0.2;
    c.laugh = L.w("v06", "Nasmijala") - 0.05;
    c.gone = L.w("v06", "gotov") - 0.3;
    /* 6. OPET: "Pa sam zakazao" → his phone (the app: Lejla · Sub · 08:00 → Zakaži → Zakazano); "I opet" ×2 → flash cuts to the next
       Saturdays (another season in the window, his hair shorter) */
    c.ph2In = L.w("v07", 7) - 0.2;              // "Pa"
    c.tapBook = L.w("v07", 9) + 0.05;            // "zakazao"
    c.booked = c.tapBook + 0.04;
    c.ph2Out = mx(c.booked + 0.55, L.w("v07", 11) - 0.12);
    c.cut2 = c.ph2Out + 0.18;                    // stage 2 (autumn), right as the phone is gone
    c.cut3 = mx(c.cut2 + 0.55, L.w("v07", 13) - 0.06);   // stage 3 (winter) on the second "I"
    /* 7. ONA: stage 4 (spring): his phone buzzes in his hand → the push "Lejla ti nudi stalni termin" → tap → the offer → Prihvati
       → back: he grins at her in the mirror, she smiles and looks down */
    c.cut4 = mx(c.cut3 + 0.6, L.s("v08") - 0.35);
    c.buzz = c.cut4 + 0.35;
    c.ph3In = c.buzz + 0.12;
    c.push = c.ph3In + 0.32;
    c.tapPush = mx(c.push + 0.55, L.w("v08", "zakazivati") - 0.1);
    c.tapAcc = mx(c.tapPush + 0.75, L.w("v08", "mene") - 0.05);
    c.acc = c.tapAcc + 0.04;
    c.ph3Out = c.acc + 0.55;
    c.grin = c.ph3Out + 0.1;
    /* 8. 37: stage 5 (summer), nearly bald; she lifts the clippers … stops; her line; she laughs; his line; she blushes */
    c.cut5 = mx(c.grin + 0.8, L.s("v09") - 0.2);
    c.lift = L.e("v09") - 0.1;
    c.stop = L.s("v10") - 0.12;                  // the music stops dead under her line
    c.lineL = L.s("v10");
    c.laugh2 = L.e("v10") - 0.25;
    c.kafa = L.w("v11", "kafu") - 0.08;
    c.blush = c.kafa + 0.1;
    /* 9. VJENČANJE: a flash into the same salon, decorated; she in white lifts the clippers over his bald head, both laugh at the
       lens; on "ošišan" the camera's flash → the frame freezes → it is the photo on the counter (frame 0) */
    c.wedIn = mx(c.blush + 1.0, L.s("v12") - 0.2);
    c.snap = L.e("v12") + 0.05;
    c.photo = c.snap + 0.12;
    /* 10. CTA over the photo (the hook framing), then a small brand mark, then it loops */
    c.brand = 0; // (set below)
    c.endCard = mx(L.e("v13") + 0.3, c.photo + 3.0);
    c.filmEnd = c.endCard + 2.1;
    c.brand = c.filmEnd;
    /* the music sections */
    c.bed = c.homeIn;
    c.turn = c.salonIn;
    c.whip8 = c.wedIn;
    /* lists for the sounds */
    c.taps = [c.tapLink, c.tapSvc, c.tapSlot, c.tapBook, c.tapPush, c.tapAcc];
    c.flashes = [c.homeIn, c.salonIn, c.cut2, c.cut3, c.cut4, c.cut5, c.wedIn];
    c.shutters = [c.snap];
    c.pushes = [c.push];
    c.whooshes = [c.flowIn, c.chairIn - 0.1];
    c.dones = [c.wbDone, c.booked, c.acc];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file)]  QUIET; one sound per beat */
  sfx: [
    ["salonIn", "chime.mp3", 0.0, 0.05, 0.416],
    ["buzz", "buzz-0.30.wav", 0.0, 0.12, 0.0],
    ["endCard", "sparkle.mp3", 0.0, 0.05, 0.0],
  ],
  ambience: [],
  sfxLists: [
    ["taps", "click-soft.mp3", 0.13, 0.0],
    ["whooshes", "whoosh-short.mp3", 0.03, 0.0],
    ["flashes", "shutter.wav", 0.05, 0.0],
    ["shutters", "shutter.wav", 0.09, 0.0],
    ["pushes", "notification.mp3", 0.045, 0.0],
    ["dones", "pop.mp3", 0.03, 0.012],
  ],
  /* the ringback (synthesized in build.mjs: 425 Hz, the European tone) on cues.rings, + the clipper buzz under the cutting */
  ringback: { volume: 0.05 },
  clipper: { file: "clipper.mp3", volume: 0.035, spans: ["chairIn", "ph2In", "cut2", "buzz", "cut5", "lift"] },
  buzzSfx: { msg: ["ting.wav", 0.1], call: ["ting.wav", 0.1], ping: null },
  buzzGain: [],
  cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  /* the 2D phone: centred at x 470 (clear of the TikTok/IG buttons), scale 2.0 */
  phone: { sc: 2.0, x: 470, y: 960 },
  moves: { pan: 0.4 },
  /* 3D framings [pos, target, fov, aperture, set] (metres, in each set's own frame).
     S = the SALON: the barber chair at the origin facing +z (the mirror wall at z +1.3, the camera "in the mirror" for the mirror
     shots); the back wall z −2.4 with the glass door (x +0.95) and the window (x −1.3). H = his FLAT: Amar standing at the origin
     facing +z, the camera is his mirror. */
  shots3d: {
    photo: [[0.5, 1.13, 0.62], [0.78, 1.05, 1.08], 30, 0.0016, "S"],
    photoIn: [[0.56, 1.11, 0.71], [0.78, 1.05, 1.08], 28, 0.0016, "S"],
    mirror: [[0.0, 1.56, 1.55], [0.02, 1.5, 0.0], 38, 0.0008, "H"],
    mirrorIn: [[0.0, 1.6, 1.05], [0.0, 1.58, 0.0], 36, 0.001, "H"],
    door: [[1.0, 1.7, -2.35], [0.3, 1.45, -0.42], 30, 0.0012, "S"],
    doorIn: [[0.99, 1.69, -2.32], [0.3, 1.5, -0.42], 23, 0.0014, "S"],
    amar: [[0.42, 1.62, -1.15], [0.95, 1.6, -2.0], 30, 0.0016, "S"],
    two: [[0.14, 1.42, 1.2], [0.14, 1.38, -0.2], 44, 0.0009, "S"],
    twoIn: [[0.02, 1.3, 0.8], [0.0, 1.3, -0.1], 30, 0.0014, "S"],
    wed: [[0.1, 1.44, 1.15], [0.1, 1.4, -0.3], 44, 0.0008, "S"],
  },

  /* the dates (Oct 2026 → summer 2027): his first booking is Saturday 10 Oct 2026 at 08:00 */
  shop: null,
  salon: { name: "Studio Lejla", handle: "studio.lejla", bio: "Frizerski salon · muško i žensko šišanje", city: "Sarajevo", link: "chairo.app/book/lejla",
    posts: "214", followers: "3.180", following: "390" },
  /* the web booking (bsaas-landing src/content/book.ts, bs, word for word); "Tvoji podaci" + the email code are skipped (the bar
     jumps); the real time picker shows only FREE times: that Saturday has exactly one left */
  web: { url: "chairo.app/book/lejla", serviceTitle: "Izaberi uslugu", timeTitle: "Izaberi dan i vrijeme", barber: "Lejla",
    services: [["Muško šišanje", "30 min", "12 KM"], ["Šišanje + brada", "45 min", "17 KM"], ["Pranje i feniranje", "30 min", "10 KM"]], pickService: 0,
    month: "oktobar 2026.", days: [["sub", "10", "subota, 10. oktobar"], ["pon", "12", "ponedjeljak, 12. oktobar"], ["uto", "13", "utorak, 13. oktobar"], ["sri", "14", "srijeda, 14. oktobar"]],
    times: ["08:00"],
    doneTitle: "Termin je zakazan", doneBody: "Potvrdu s linkom za otkazivanje poslali smo na amar@email.com.",
    reference: "Broj rezervacije", ref: "L8Q4TZ", when: "Kada", whenValue: "subota, 10. oktobar 2026. u 08:00", barberK: "Frizer", service: "Usluga", shopK: "Salon" },
  /* the app (client): book the same again (Zakazano) — the second Saturday */
  app: { title: "Zakaži termin", barber: "Lejla", service: "Muško šišanje · 30 min · 12 KM", day: "Sub 17. okt", time: "08:00", book: "Zakaži", done: "Zakazano", doneSub: "Sub 17.10. u 08:00 · Lejla" },
  /* her recurring offer (bookings.ts series.offerFrom / offerNote / decline; common.accept) — the push title = the offer line */
  offer: { app: "Chairo", now: "sada", pushTitle: "Lejla ti nudi stalni termin", pushBody: "Svake sedmice, subotom u 08:00 · Studio Lejla",
    lockTime: "08:21", lockDate: "Subota, 6. mart",
    from: "Lejla ti nudi stalni termin", t1: "Svake sedmice", t2: "subotom u 08:00", meta: "Muško šišanje · 30 min · 12 KM", firstK: "Prvi termin", first: "Sub 13.3. u 08:00",
    note: "Ne moraš svaki put zakazivati. Kad ne možeš, otkaži samo taj dan, ostali ostaju.", decline: "Ne, hvala", accept: "Prihvati" },
  endCard: { word: "Chairo" },
};
