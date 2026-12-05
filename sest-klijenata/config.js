/* config.js — THE source of truth for "Šest klijenata". Every on-screen string, colour, voice line and sound lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     npm run build    → speaks the narration (edge-tts stand-in), writes timing.js, mixes assets/audio/mix.wav

   The film (SPEC.md, v1 2026-12-03): reach. Six client archetypes every barber knows; Chairo is one short magic moment inside.
     v3: the GRID is the hub. Each client = a quick zoom into his numbered card → stable shots + hard cuts → a pull-back.
     1. GRID     frame 0: a 3D gallery of six live portrait cards (numbered 1–6), each = that client in Kenan's chair
     2. ONE      card 1 → the shop: the footballer photo (2D phone) → cut: three hairs on a bald head → cut: Kenan looks at us
     3. TWO      card 2 → long hair, "samo malo" → cut: clippers from the side → cut: a buzz cut → cut: his face, a tear
     4. THREE    card 3 → Kenan asleep in his bedroom; his phone lights up → his lock screen 23:58 → Mirza's DM
     5. TURN     logo + "Chairo" + Besplatno (all at once) over the blurred bedroom
     6. LINK     Mirza's phone: Kenan's link → chairo.app/book/kenan: Kenan → Šišanje → 08:00 → zakazan → Kenan's push, he sleeps on
     7. FOUR–SIX cards 4–6, the morning shop: the phone talker, the door crasher + the full bench, the two-year mop + the calendar
     8. LOOP     pull back out of card 6 into the same grid; a small logo under it; the cards wave */
window.Z = {
  /* ---------- 1. the voice ----------  stand-in: edge-tts Vesna. Final = ElevenLabs Sara, line by line ("Ceiro" spelling). */
  voice: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+18%", lufs: -19 },
  voices: {},
  captions: false,
  headline: null,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (v3: tight; a grid hop = pull-back + hold + zoom ≈ 1 s
     overlaps the end of one line and the first words of the next, so the number word lands with its card) */
  vo: [
    { id: "v01", gap: 0.1, say: "Svaki frizer ima ovih šest klijenata." },
    { id: "v02", gap: 0.15, say: "A ti si sigurno jedan od njih." },
    { id: "v03", gap: 0.2, say: "Prvi donese sliku fudbalera… a na glavi ima tri dlake." },
    { id: "v04", gap: 0.55, say: "Drugi kaže: samo malo skrati. Pa plače što je kratko." },
    { id: "v05", gap: 0.5, say: "Treći ti piše u ponoć: brate, jesi budan?" },
    { id: "v06", gap: 0.25, say: "Za njega postoji Ceiro." },
    { id: "v07", gap: 0.2, say: "Pošalješ mu link, sam se zakaže, a ti spavaš." },
    { id: "v08", gap: 1.45, say: "Četvrti cijelo šišanje priča na telefon." },
    { id: "v09", gap: 0.5, say: "Peti upadne bez najave: imaš li sad pet minuta?" },
    { id: "v10", gap: 0.5, say: "A šesti kaže: isto ko prošli put. A bio je prije dvije godine." },
    { id: "v11", gap: 0.3, say: "Pošalji ovo svom frizeru, pa neka ti kaže koji si." },
  ],

  maxLength: 40,
  endHold: 1.0,
  fadeOut: 0.3,
  endSeconds: 3,

  /* ---------- 3. music ----------  a playful, bouncy synthesized groove (tools/build.mjs "bouncy"); softer in the night */
  music: { synth: true, style: "bouncy", bpm: 118, volume: 0.42, floorDb: -40 },
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0, bells: 0 },

  /* the grid hub (v3): every client = zoom into his card → his segment (stable shots + hard cuts) → pull back to the grid */
  hop: { zin: 0.52, out: 0.42, hold: 0.08 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {}, Z = window.Z, H = Z.hop;
    c.storm0 = 0;
    /* a segment starts with the zoom into card n (inN → landN: the card fills the frame = the live shot), ends with the pull-back
       (outN → gN: the card is small again in the grid). The zoom starts just before the line, so "Drugi", "Treći"… land with it. */
    const zin = (n, line) => { c[`in${n}`] = L.s(line) - 0.08; c[`land${n}`] = c[`in${n}`] + H.zin; };
    const out = (n, next) => { c[`g${n}`] = c[`in${next}`] - H.hold; c[`out${n}`] = c[`g${n}`] - H.out; };
    /* 1. GRID: full on frame 0 (a slow push); "A ti si sigurno jedan od njih" over it; the zoom into card 1 lands on "Prvi" */
    zin(1, "v03");
    /* 2. client 1 (medium): the phone comes up ("donese"), the drawn footballer cuts in ("sliku"); cut to the bald head close-up
       (word 4 "a"), the three hairs spring up ("tri"); cut to Kenan, who looks at us ("dlake") */
    c.phUp = L.w("v03", "donese") - 0.15;
    c.fbIn = L.w("v03", "sliku") - 0.1;
    c.fbOut = L.w("v03", 4) - 0.05;
    c.hairs = L.w("v03", "tri") - 0.05;
    c.kLook = L.w("v03", "dlake") - 0.05;
    zin(2, "v04"); out(1, 2);
    /* 3. client 2 (medium): "samo malo" (the pinch); at "skrati" cut to his side: clippers, hair falls; the swap to the buzz cut
       hides in a cut back to the front; "plače": cut to his face, mouth down, a tear */
    c.pinch = L.w("v04", "samo") - 0.05;
    c.cut0 = L.w("v04", "skrati") - 0.05;
    c.cutSwap = c.cut0 + 0.55;
    c.cut1 = c.cut0 + 1.0;
    c.cry = L.w("v04", "plače") - 0.08;
    c.tear = c.cry + 0.2;
    zin(3, "v05"); out(2, 3);
    /* 4. card 3 opens into Kenan's bedroom at night (he sleeps, the phone on the nightstand lights up: "piše"); his lock screen
       cuts in at "ponoć" (23:58, Mirza's message); the chat opens ("jesi") */
    c.bed = c.in3;
    c.kLit = Math.max(c.land3 + 0.05, L.w("v05", "piše"));
    c.lockIn = Math.max(c.kLit + 0.45, L.w("v05", "ponoć") - 0.05);
    c.chatOpen = Math.max(c.lockIn + 0.4, L.w("v05", "jesi") - 0.15);
    /* 5. the turn: the phone flies past, the brand at once; it flies past into Mirza's phone */
    c.turn = L.s("v06") - 0.1;
    c.replay = c.turn;
    c.unturn = L.e("v06") + 0.1;
    /* 6. Mirza's phone: Kenan's link lands, he taps it ("link"), the web page: Kenan → Šišanje → 08:00 → zakazan ("sam se zakaže");
       a rail pan to Kenan's lock screen: the push ("a ti"); it dims away: Kenan asleep, smiling ("spavaš") */
    c.mIn = c.unturn;
    c.typIn = c.mIn + 0.15;
    c.msgIn = Math.max(c.mIn + 0.32, L.s("v07") + 0.05);
    c.tapLink = Math.max(c.msgIn + 0.45, L.w("v07", "link"));
    c.web = c.tapLink + 0.05;
    c.wKenan = c.web + 0.4;
    c.wUs = c.wKenan + 0.05;
    c.wSvc = c.wUs + 0.33;
    c.wVr = c.wSvc + 0.05;
    c.wTime = c.wVr + 0.37;
    c.done = c.wTime + 0.05;
    c.check = c.done + 0.12;
    c.panK = Math.max(c.check + 0.3, L.w("v07", -3) - 0.05);
    c.push1 = c.panK + 0.28;
    c.sleep = Math.max(L.w("v07", "spavaš") + 0.25, c.push1 + 0.6);
    c.dim = c.sleep - 0.2;
    zin(4, "v08"); out(3, 4);
    /* 7. the morning shop: client 4 on the phone, Kenan chases the angle; cut wider on "priča" */
    c.cu4 = L.w("v08", "priča") - 0.05;
    zin(5, "v09"); out(4, 5);
    /* 8. card 5 opens onto the glass door: it bursts open ("upadne"), client 5 leans in waving; cut to the full bench ("imaš") */
    c.door = Math.max(c.land5 + 0.1, L.w("v09", "upadne") - 0.05);
    c.bench = L.w("v09", "imaš") - 0.02;
    zin(6, "v10"); out(5, 6);
    /* 9. client 6 (medium): the mop + the beard; cut to his face + the cobweb ("isto"); the calendar flips 2024 → 2026 ("dvije");
       cut to Kenan, who blinks twice ("godine") */
    c.cu6 = L.w("v10", "isto") - 0.05;
    c.calCut = L.w("v10", "dvije") - 0.3;
    c.calFlip = c.calCut + 0.12;
    c.kenCut = L.w("v10", "godine") - 0.02;
    c.kBlink = c.kenCut + 0.3;
    /* 10. the loop: pull back out of card 6 into the grid (= frame 0); the logo under it, the cards wave ("frizeru") */
    c.out6 = Math.max(L.e("v10") + 0.05, c.kBlink + 0.55);
    c.gBack = c.out6 + 0.5;
    c.gSettle = c.gBack + 0.6;
    c.logoDraw = c.gBack - 0.1;
    c.wave = Math.max(c.gSettle, L.w("v11", "frizeru") - 0.1);
    c.filmEnd = Math.max(L.e("v11") + 0.6, c.gSettle + 1.9);
    c.brand = c.out6;
    Z.endSeconds = c.filmEnd - c.brand;
    /* lists for the sounds: a soft whoosh per grid zoom (+ the last pull-back); the taps; the push; the check */
    c.taps = [c.tapLink, c.wKenan, c.wSvc, c.wTime];
    c.whooshes = [c.in1, c.in2, c.in3, c.in4, c.in5, c.in6, c.out6];
    c.pushes = [c.push1];
    c.checks = [c.check];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur | cue]  QUIET (−6 dB
     under the old v1 levels); one sound per beat; voice + music lead */
  sfx: [
    ["fbIn", "pop.mp3", 0.0, 0.045, 0.012],
    ["cut0", "clipper.mp3", 0.0, 0.05, 0.0, 1.0],
    ["kLit", "buzz-wood-s.wav", 0.0, 0.09, 0.0],
    ["chatOpen", "pop.mp3", 0.0, 0.04, 0.012],
    ["turn", "sparkle.mp3", 0.0, 0.08, 0.0],
    ["msgIn", "pop.mp3", 0.0, 0.05, 0.012],
    ["land4", "clipper.mp3", 0.0, 0.03, 0.0, "out4"],
    ["door", "thud.wav", 0.0, 0.1, 0.0],
    ["calFlip", "flip-a.mp3", 0.0, 0.09, 0.0],
    ["logoDraw", "whoosh-short.mp3", 0.0, 0.035, 0.0],
  ],
  ambience: [["room-night.wav", "land3", "out3", 0.05]],
  sfxLists: [
    ["taps", "click-soft.mp3", 0.13, 0.0],
    ["whooshes", "whoosh-short.mp3", 0.04, 0.0],
    ["pushes", "ting.wav", 0.07, 0.0],
    ["checks", "chime.mp3", 0.1, 0.416],
  ],
  buzzSfx: { msg: ["ting.wav", 0.1], call: ["ting.wav", 0.1], ping: null },
  buzzGain: [],
  cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  /* the 2D phone: its scale (screen 390 × 2.05 = 800 px wide, x 140–940; 1730 px tall, centre y 1000), rig y, unscaled height */
  phone: { sc: 2.05, y: 40, h: 844 },
  /* the grid: six cards in the safe box (px on the 1080 × 1920 frame) — 2 columns × 3 rows; the numbers 1–6 */
  grid: { x0: 161, y0: 228, w: 366, h: 372, gx: 26, gy: 26, logoY: 1440 },
  /* client 1's phone: a drawn footballer (an illustration, nobody real) */
  photo: { clock: "16:10", title: "Fotografije" },
  /* Kenan's phone (Thursday 3 Dec, 23:58): Mirza's DM */
  dm: { name: "Mirza", color: "#9FC2B8", clock: "23:58", date: "Četvrtak, 3. decembar", text: "Brate jesi budan? 😅 Može sutra u 8?" },
  /* Mirza's phone: the chat with Kenan; his question, Kenan's answer + the link card */
  chat: { name: "Kenan frizer", color: "#C9B8A6", clock: "23:59", day: "Danas 23:58",
    ask: "Brate jesi budan? 😅 Može sutra u 8?", msg: "Evo link, zakaži se sam 👍",
    card: { url: "chairo.app/book/kenan", title: "Zakaži termin u Kenan Barber" } },
  /* the web booking page (bsaas-landing src/content/book.ts, bs copy word for word; booking = Kenan · Šišanje · pet 4.12. 08:00) */
  web: { url: "chairo.app/book/kenan", shop: "Kenan Barber",
    barbers: ["Kenan", "Edo"],
    services: [["Šišanje", "30 min", "10 KM"], ["Brada", "20 min", "7 KM"], ["Šišanje + brada", "45 min", "15 KM"]], pickService: 0,
    month: "Decembar 2026.",
    days: [["čet", "3", "Četvrtak, 3. decembar", true], ["pet", "4", "Petak, 4. decembar"], ["sub", "5", "Subota, 5. decembar"], ["pon", "7", "Ponedjeljak, 7. decembar"], ["uto", "8", "Utorak, 8. decembar"]], pickDay: 1,
    times: ["08:00", "08:30", "09:00", "10:00", "11:30", "12:00"], pickTime: 0,
    doneBody: "Potvrdu s linkom za otkazivanje poslali smo na mirza.begic@mail.ba.",
    summary: [["Kada", "Petak, 4. decembar u 08:00"], ["Frizer", "Kenan"], ["Usluga", "Šišanje"], ["Salon", "Kenan Barber"]],
    appTitle: "Sljedeći put zakaži u aplikaciji" },
  /* Kenan's lock screen + the REAL push for a new booking (send-push/copy.ts) */
  lock: { clock: "23:59", date: "Četvrtak, 3. decembar" },
  pushes: [["Novi termin", "Mirza: Šišanje, pet 4.12. u 08:00"]],
  endCard: { word: "Chairo", drawDuration: 0.6, drawStagger: 0.05 },
};

/* THE CLOCK — one function for the 3D wall clock + the sky: clients 1 + 2 in the late afternoon (16:10); while card 3 fills the
   frame (the bedroom, 23:58, only the phones show the time) the shop turns to Friday morning 08:05 (clients 4–6). Returns hours. */
window.Z.hourAt = (t, c) => (t >= c.land3 ? 8 + 5 / 60 + Math.max(0, t - c.land3) / 60 : 16 + 10 / 60 + t / 60);
/* the sky (lib/shop3d.js setDay u): 0 = night … 0.1 dawn … 0.9 dusk … 1 night; an hour → u (sunrise ~7:00, sunset ~16:30) */
window.Z.dayU = (h) => (h < 7 ? 0.04 + 0.06 * (h - 6) : h < 16.5 ? 0.1 + 0.8 * (h - 7) / 9.5 : Math.min(1, 0.9 + 0.1 * (h - 16.5) / 2.5));
