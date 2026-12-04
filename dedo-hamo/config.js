/* config.js — THE source of truth for "Dedo Hamo". Every on-screen string, colour, voice line and sound lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     npm run build    → speaks the narration (edge-tts stand-in), writes timing.js, mixes assets/audio/mix.wav

   The film (SPEC.md, v1 2026-12-03): kill the objection "my clients are older, they won't use an app".
     1. HOOK     frame 0: the 3D shop (blurred, Kenan cutting) + a big TikTok "reply to comment" sticker
     2. DEDO     the sticker flies past → Dedo Hamo (78) in his armchair at home, evening; his phone lights up on the side table
     3. LINK     the camera dives onto the phone → the 2D phone: Kenan's message with the link card → tap → the web booking page
                 (chairo.app/book/kenan): frizer → usluga → dan i vrijeme → podaci → kod → "Termin je zakazan"
     4. KENAN    a rail pan to Kenan's phone: ONE push "Novi termin"
     5. TURN     logo + "Chairo" + Besplatno (all at once)
     6. MORNING  the shop at 10:00: Dedo in the chair, Kenan cutting, a thumbs up, a wink
     7. CTA      the messenger: send this video to a barber → the logo draws + a comment field types "Moj ima 91 😄" */
window.Z = {
  /* ---------- 1. the voice ----------  stand-in: edge-tts Vesna. Final = ElevenLabs Sara, line by line ("Ceiro" spelling). */
  voice: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+12%", lufs: -19 },
  voices: {},
  captions: false,
  headline: null,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line */
  vo: [
    { id: "v01", gap: 0.15, say: "Kažeš da su tvoji klijenti prestari za aplikaciju?" },
    { id: "v02", gap: 0.35, say: "Upoznaj dedu Hamu. Ima sedamdeset osam godina." },
    { id: "v03", gap: 0.3, say: "Ti mu pošalješ svoj link." },
    { id: "v04", gap: 0.3, say: "Ne mora ništa skidati. Samo klikne." },
    { id: "v05", gap: 0.25, say: "Izabere tebe, šišanje i termin," },
    { id: "v06", gap: 0.15, say: "upiše svoje podatke, potvrdi, i gotovo." },
    { id: "v07", gap: 0.55, say: "A tebi samo stigne: novi termin." },
    { id: "v08", gap: 0.4, say: "Bez aplikacije. Samo tvoj link." },
    { id: "v09", gap: 0.45, say: "Sutra u deset, dedo Hamo je prvi u stolici." },
    { id: "v10", gap: 0.3, say: "Ako može dedo Hamo, mogu i tvoji klijenti." },
    { id: "v11", gap: 0.45, say: "Pošalji ovo frizeru koji kaže da njegovi neće." },
    { id: "v12", gap: 0.4, say: "A koliko godina ima tvoj najstariji klijent?" },
  ],

  maxLength: 46,
  endHold: 1.2,
  fadeOut: 0.3,
  endSeconds: 3,

  /* ---------- 3. music ----------  the warm synthesized groove from frame 0 (no "bore" theme); an accent on the turn */
  music: { synth: true, bpm: 110, volume: 0.42, sections: [0.85, 0.9, 1.0], floorDb: -40 },
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {}, Z = window.Z;
    // 1. the hook: the sticker is there on frame 0; it flies past the camera as v02 starts, the room is behind it
    c.stickOut = L.s("v02") - 0.3;
    c.home = c.stickOut + 0.2;
    // 2. Dedo: the phone on the side table lights up ("sedamdeset"), he turns to it + puts his glasses right
    c.phLit = L.w("v02", "sedamdeset") - 0.1;
    c.look = c.phLit + 0.15;
    c.glass = c.phLit + 0.55;
    // 3. the dive onto his phone → the 2D chat; Kenan's message (+ the link card) lands on "link"
    c.dive0 = L.s("v03") - 0.45;
    c.dive1 = c.dive0 + 0.95;
    c.chatOpen = c.dive1 + 0.2;
    c.typIn = c.chatOpen + 0.15;
    c.msgIn = Math.max(c.typIn + 0.3, L.w("v03", "link") - 0.05);
    // v04: the link card lights up on "skidati", the tap on "klikne" → the browser opens
    c.cardHi = Math.max(c.msgIn + 0.45, L.w("v04", "skidati") - 0.1);
    c.tapLink = Math.max(c.cardHi + 0.5, L.w("v04", "klikne") - 0.05);
    c.web = c.tapLink + 0.05;
    // v05: Kenan ("tebe") → Šišanje ("šišanje") → 10:00 ("termin"); every tap answers at once
    c.wKenan = Math.max(c.web + 0.55, L.w("v05", "tebe") - 0.05);
    c.wUs = c.wKenan + 0.05;
    c.wSvc = Math.max(c.wUs + 0.42, L.w("v05", "šišanje") - 0.05);
    c.wVr = c.wSvc + 0.05;
    c.wTime = Math.max(c.wVr + 0.5, L.w("v05", "termin") - 0.05);
    // v06: the details type in fast → Nastavi → the code fills → Potvrdi termin → done
    c.wPod = c.wTime + 0.05;
    c.type0 = c.wPod + 0.3;
    c.typeD = 0.95;
    c.nast = c.type0 + c.typeD + 0.08;
    c.wKod = c.nast + 0.05;
    c.code0 = c.wKod + 0.3;
    c.potv = c.code0 + 0.42;
    c.done = c.potv + 0.05;
    c.check = c.done + 0.12;
    c.doneHi = c.done + 0.4;
    // 4. the rail pan to Kenan's phone (lock screen over the night shop): ONE push "Novi termin"
    c.pan = Math.max(c.done + 1.0, L.s("v07") - 0.25);
    c.shop = c.pan + 0.3;
    c.push1 = Math.max(c.pan + 0.7, L.w("v07", "novi") - 0.12);
    // 5. the turn: Kenan's phone flies past, the brand comes out of the depth (logo + word + label at once)
    c.turn = L.s("v08") - 0.1;
    c.replay = c.turn;
    c.mornSet = c.turn + 0.1;
    c.storm0 = 0;
    // 6. the next morning, 10:00: the brand flies past → the shop, sharp; Dedo in the chair, thumbs up, the wink
    c.morn = L.s("v09") - 0.3;
    c.thumb = L.w("v09", "prvi") - 0.2;
    c.thumbEnd = Math.max(c.thumb + 1.6, L.w("v10", "klijenti") - 0.3);
    c.wink = L.w("v10", "mogu") - 0.05;
    // 7. the CTA: the messenger rises over the soft shop; tap "Edo frizer" ("frizeru") → + → the video → send ("neće") → ✓✓
    c.endIn = L.s("v11") - 0.3;
    c.brand = c.endIn;
    c.pick = Math.max(c.endIn + 0.65, L.w("v11", "frizeru") - 0.05);
    c.chatIn = c.pick + 0.05;
    c.plus = c.chatIn + 0.4;
    c.attach = c.plus + 0.1;
    c.send = Math.max(c.attach + 0.5, L.w("v11", "neće") - 0.15);
    c.sentIn = c.send + 0.04;
    c.sent = c.sentIn + 0.42;
    // v12: the logo draws, "Chairo", the comment field types "Moj ima 91 😄"
    c.logoDraw = Math.max(c.sent + 0.4, L.s("v12") - 0.05);
    c.endWord = c.logoDraw + 0.3;
    c.cmIn = c.logoDraw + 0.5;
    c.cmType = Math.max(c.cmIn + 0.35, L.w("v12", "najstariji") - 0.2);
    c.cmSend = c.cmType + 0.9;
    c.filmEnd = Math.max(c.cmSend + 1.2, L.e("v12") + 1.1);
    Z.endSeconds = c.filmEnd - c.endIn;
    // lists for the sounds
    c.taps = [c.tapLink, c.wKenan, c.wSvc, c.wTime, c.nast, c.potv, c.pick, c.plus, c.send];
    c.whooshes = [c.stickOut, c.dive0, c.pan, c.morn, c.endIn];
    c.pushes = [c.push1];
    c.checks = [c.check];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur | cue]  QUIET (−6 dB
     under the old v1 levels); one sound per beat; voice + music lead */
  sfx: [
    ["phLit", "ting.wav", 0.0, 0.05, 0.0],                 // his phone lights up on the side table
    ["msgIn", "pop.mp3", 0.0, 0.05, 0.012],                // Kenan's message lands
    ["turn", "sparkle.mp3", 0.0, 0.08, 0.0],               // the brand
    ["sentIn", "whoosh-short.mp3", 0.0, 0.06, 0.0],        // the video bubble lands in the chat
    ["sent", "pop.mp3", 0.0, 0.05, 0.012],                 // ✓✓
    ["logoDraw", "whoosh-short.mp3", 0.0, 0.045, 0.0],
    ["cmSend", "pop.mp3", 0.0, 0.05, 0.012],               // the comment is posted
  ],
  ambience: [],
  sfxLists: [
    ["taps", "click-soft.mp3", 0.13, 0.0],
    ["whooshes", "whoosh-short.mp3", 0.05, 0.0],
    ["pushes", "ting.wav", 0.07, 0.0],
    ["checks", "chime.mp3", 0.11, 0.416],                  // "Termin je zakazan"
  ],
  buzzSfx: { msg: ["ting.wav", 0.1], call: ["ting.wav", 0.1], ping: null },
  buzzGain: [],
  cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  // the 2D phone: its scale, rig y (its centre = 960 + y) and unscaled height; the 3D dive lands on exactly this
  phone: { sc: 2.05, y: 40, h: 844 },
  // the hook: a TikTok-style "reply to comment" sticker
  sticker: { user: "@berber.iz.mahale", label: "Odgovor korisniku", text: "Moji klijenti su stariji, neće oni preko aplikacije." },
  // Dedo's phone (Thursday 3 Dec, 19:40): the chat with Kenan; his question, Kenan's answer + the link card
  chat: { name: "Kenan frizer", color: "#C9B8A6", clock: "19:40", day: "Danas 19:38",
    ask: "Kenane sine, imaš li sutra slobodno?", msg: "Dedo, evo link, zakaži se sam 👍",
    card: { url: "chairo.app/book/kenan", title: "Zakaži termin u Kenan Barber" } },
  // the web booking page (bsaas-landing src/content/book.ts, bs copy word for word; booking = Kenan · Šišanje · pet 4.12. 10:00)
  web: { url: "chairo.app/book/kenan", shop: "Kenan Barber",
    barbers: ["Kenan", "Edo"],
    services: [["Šišanje", "30 min", "10 KM"], ["Brada", "20 min", "7 KM"], ["Šišanje + brada", "45 min", "15 KM"]], pickService: 0,
    month: "Decembar 2026.",
    days: [["čet", "3", "Četvrtak, 3. decembar", true], ["pet", "4", "Petak, 4. decembar"], ["sub", "5", "Subota, 5. decembar"], ["pon", "7", "Ponedjeljak, 7. decembar"], ["uto", "8", "Utorak, 8. decembar"]], pickDay: 1,
    times: ["09:00", "09:30", "10:00", "10:30", "11:30", "12:00"], pickTime: 2,
    detailsBody: "Salon ih vidi uz termin. Na email ti šaljemo kod i potvrdu termina.",
    fields: [["Ime", "Hamo"], ["Prezime", "Hadžić"], ["Email", "hamo.hadzic@mail.ba"], ["Broj telefona", "61 234 567"]],
    codeBody: "Poslali smo šestocifreni kod na hamo.hadzic@mail.ba. Kod važi 10 minuta.", code: "482915",
    doneBody: "Potvrdu s linkom za otkazivanje poslali smo na hamo.hadzic@mail.ba.",
    summary: [["Kada", "Petak, 4. decembar u 10:00"], ["Frizer", "Kenan"], ["Usluga", "Šišanje"], ["Salon", "Kenan Barber"]],
    appTitle: "Sljedeći put zakaži u aplikaciji" },
  // Kenan's lock screen + the REAL push for a new booking (send-push/copy.ts)
  lock: { clock: "19:42", date: "Četvrtak, 3. decembar" },
  pushes: [["Novi termin", "Hamo: Šišanje, pet 4.12. u 10:00"]],
  // the CTA: a generic messenger (neutral light UI); [initial, name, preview, time, colour]
  share: { chats: [["E", "Edo frizer", "Moji su stari, neće oni to", "10:12", "#E8C46A"], ["M", "Mama", "Javi se kad stigneš", "09:40", "#B9A8D6"],
      ["A", "Amar", "Utakmica u 8?", "Jučer", "#9FC2B8"], ["L", "Lejla", "Poslala sam ti slike", "Jučer", "#E39A6E"], ["D", "Damir", "Hvala!", "Jučer", "#8FB3E0"]],
    pick: 0, clock: "10:14", videoLen: "0:38" },
  // the end: a comment field types the answer to the question
  comment: { placeholder: "Dodaj komentar…", text: "Moj ima 91 😄" },
  endCard: { word: "Chairo", drawDuration: 0.6, drawStagger: 0.05 },
};

/* THE CLOCK — one function for the 3D wall clock + the sky: the hook (an afternoon, 15:10), Thursday evening at the shop (19:42,
   Kenan's push), Friday morning 10:00 (Dedo in the chair). Returns hours (float). */
window.Z.hourAt = (t, c) => {
  if (t >= c.mornSet) return 10 + Math.max(0, t - c.morn) / 60;
  if (t >= c.home) return 19 + 42 / 60 + Math.max(0, t - c.pan) / 60;
  return 15 + 10 / 60 + t / 60;
};
/* the sky (lib/shop3d.js setDay u): 0 = night … 0.1 dawn … 0.9 dusk … 1 night; an hour → u (sunrise ~7:00, sunset ~16:30) */
window.Z.dayU = (h) => (h < 7 ? 0.04 + 0.06 * (h - 6) : h < 16.5 ? 0.1 + 0.8 * (h - 7) / 9.5 : Math.min(1, 0.9 + 0.1 * (h - 16.5) / 2.5));
