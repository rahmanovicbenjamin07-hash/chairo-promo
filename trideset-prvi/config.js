/* config.js — THE source of truth for this film ("ulica" style: the flat street world, "…upravo si napravio Chairo").
   "Trideset prvi": built from jedanaest-mirzi's engine (kit, world, phone, build), new story, a winter street.
   Read STYLE.md first. The browser loads this with <script src="config.js">; tools/build.mjs loads it with vm (plain JS).

     npm run build   → speaks / cuts the voice, writes timing.js, mixes assets/audio/mix.wav */
window.Z = {
  /* VOICE: the edge-tts stand-in (narrator Goran; the client on v10 = a second male voice). No ElevenLabs in v1. */
  voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+15%" },
  voices: { client: { id: "hr-HR-SreckoNeural", rate: "+12%" } },

  /* THE SCRIPT (NARACIJA.md). Lines run straight into each other; each gets its own picture. No captions. */
  vo: [
    { id: "v01", gap: 0.04, say: "Otvorio si frizerski salon." },
    { id: "v02", gap: 0.05, say: "I dođe decembar." },
    { id: "v03", gap: 0.05, say: "Svi bi da se šišaju trideset prvog." },
    { id: "v04", gap: 0.05, say: "Pa si ih upisivao u svesku još od novembra." },
    { id: "v05", gap: 0.05, say: "A taj dan ti je bio pun za dva dana." },
    // "story" is spoken "stori" by the stand-in (same length, so cue letters line up)
    { id: "v06", gap: 0.05, say: "Pa si stavio story: „Ko prvi javi, njegov termin.“", speak: "Pa si stavio stori: „Ko prvi javi, njegov termin.“" },
    { id: "v07", gap: 0.05, say: "I za deset minuta, dvjesto poruka." },
    { id: "v08", gap: 0.05, say: "Pa si za taj dan digao cijenu." },
    { id: "v09", gap: 0.05, say: "A svaki ti na kasi kaže:" },
    { id: "v10", gap: 0.05, who: "client", say: "„Prošli put je bilo deset!“" },
    { id: "v11", gap: 0.05, say: "Pa si napravio da klijent sam vidi slobodne termine." },
    { id: "v12", gap: 0.05, say: "I cijenu, prije nego što zakaže." },
    { id: "v13", gap: 0.05, say: "Tebi samo stigne: „Novi termin.“" },
    { id: "v14", gap: 0.05, say: "A prvi januar si zaključao za sebe." },
    // "Chairo" is said "Čero"
    { id: "v15", gap: 0.05, say: "Čestitam, upravo si napravio Chairo.", speak: "Čestitam, upravo si napravio Čero." },
    { id: "v16", gap: 0.12, noCap: true, say: "Napiši FRIZER u komentar i dobiješ ga besplatno.", speak: "Napiši frizer u komentar i dobiješ ga besplatno." },
  ],
  speed: 1.025,
  squeeze: { thr: -40, maxPause: 0.15, keep: 0.13, head: 0.02, tail: 0.05 },
  maxLength: 45,
  endHold: 0,
  endSeconds: 0,

  /* MUSIC: a real recorded track, new for this film (never used before in this repo): Epidemic Sound "Musical, Song &
     Phrase, Jazz, Big Band, Agent Movie" (id 844f76ff-7fe6-499d-83bc-564c250738d6, 32.0 s), downloaded 2026-12-08 via the
     Higgsfield Epidemic tool → source/music.wav. Fixed level (duck: 0), ~21 dB under the voice. */
  music: { file: "source/music.wav", volume: 0.3, in: 0, fadeOut: 0.6, duck: 0 },

  /* CUES: every picture/sound moment, from the voice. L.s(id) start · L.e(id) end · L.w(id, "word") that word's first letter. */
  cues: (L) => {
    const c = {};
    const mx = Math.max;
    /* ---- 1. THE OPENING (measured from the reference, frame by frame at 30 fps; DON'T CHANGE) ---- */
    const F = (n) => Math.max(0, c.build + (n - 0.02) / 30);
    c.build = 0;
    c.bFacade = F(0);
    c.zoomB = F(5);
    c.bCornice = F(6);
    c.bSign = F(11);
    c.bLamps = F(11);
    c.bProps = F(14);
    c.bKenan = F(20);
    c.signIn = F(14);
    c.barIn = F(16);
    c.iconShop = F(21);
    c.push1 = F(31);
    c.chase = 0.16;

    /* ---- 2+. THE STORY: December → everyone wants the 31st → sveska (full in two days) → story "Ko prvi javi" (200
       DMs in ten minutes) → holiday price ("Prošli put je bilo deset!") → the client sees free times + the price
       himself → "Novi termin" → 1.1. locked for himself → Chairo. Every beat ON its word. ---- */
    // v01: c1 is already in the chair (pops with it), Kenan lands and cuts at once
    c.c1In = F(16);
    c.cut1 = F(27);
    // v02 "I dođe decembar.": push to the wall calendar; the November page flips up on "decembar"; 31 gets ringed; the snow thickens
    c.cam2 = L.s("v02") - 0.08;
    c.snow2 = L.w("v02", "dođe");
    c.flip2 = L.w("v02", "decembar") - 0.06;
    c.ring2 = c.flip2 + 0.3;
    // v03 "Svi bi da se šišaju trideset prvog.": pull out to the street; five clients pop onto the sidewalk, a "31.?" over each
    c.cam3 = L.s("v03") - 0.08;
    c.crowd = [L.w("v03", "Svi"), L.w("v03", "bi"), L.w("v03", "šišaju"), L.w("v03", "trideset"), L.w("v03", "prvog")];
    c.cta1In = L.s("v03") + 0.25;
    // v04 "Pa si ih upisivao u svesku još od novembra.": the sveska close; header "31.12. · četvrtak"; nine names fill fast
    c.cam4 = L.s("v04") - 0.08;
    c.nb4 = L.s("v04");
    c.iconBook = L.w("v04", "svesku");
    c.names = [...Array(9)].map((_, k) => L.w("v04", "upisivao") + k * ((L.e("v04") - 0.12 - L.w("v04", "upisivao")) / 9));
    c.cta1Out = L.e("v04") - 0.1;
    // v05 "A taj dan ti je bio pun za dva dana.": the page is full; a taped slip unrolls under it, the pen keeps writing; book red
    c.cam5 = L.s("v05") - 0.06;
    c.slip5 = L.s("v05") + 0.02;
    c.more = [0, 1, 2, 3].map((k) => L.s("v05") + 0.3 + k * ((L.w("v05", "dva") - L.s("v05") - 0.25) / 4));
    c.bookRed = L.w("v05", "dva");
    // v06 "Pa si stavio story: „Ko prvi javi, njegov termin.“": Kenan's phone up over the shop: the story frame; chat gold
    c.cam6 = L.s("v06") - 0.1;
    c.phone6 = L.s("v06") - 0.02;
    c.iconChat = L.w("v06", "story");
    c.story6 = L.w("v06", "Ko") - 0.04;
    // v07 "I za deset minuta, dvjesto poruka.": the DM inbox; clock 10:00 → 10:10, count 0 → 200, rows pop + scroll; chat red
    c.dm7 = mx(L.s("v07") - 0.05, c.story6 + 0.5);
    c.clock7 = L.w("v07", "minuta");
    c.count0 = L.w("v07", "deset");
    c.count1 = L.w("v07", "poruka") + 0.1;
    c.chatRed = L.w("v07", "dvjesto");
    // v08 "Pa si za taj dan digao cijenu.": the phone drops; the price board: every price flips up, a red 31.12. tag; money gold
    c.drop8 = L.s("v08") - 0.12;
    c.cam8 = L.s("v08") - 0.06;
    c.tag8 = L.w("v08", "taj") - 0.04;
    c.flips = [L.w("v08", "digao") - 0.04, L.w("v08", "digao") + 0.16, L.w("v08", "cijenu") - 0.02];
    c.iconMoney = L.w("v08", "cijenu");
    // v09 "A svaki ti na kasi kaže:": the kasa: c1 pays (card held out), the register shows 15 KM, Kenan behind the desk
    c.cam9 = L.s("v09") - 0.06;
    c.pay9 = L.w("v09", "kasi") - 0.05;
    // v10 "„Prošli put je bilo deset!“" (the client's voice): the big bubble, c1 angry, Kenan freezes; money red
    c.bub10 = L.s("v10") - 0.02;
    c.moneyRed = L.w("v10", "deset");
    c.cta2In = L.s("v09") + 0.1;
    // v11 "Pa si napravio da klijent sam vidi slobodne termine.": whip home: Mirza on his sofa, his phone, the real flow:
    // 1/3 Kenan → 2/3 the service list with prices (Fade · 15 KM) → 3/3 the day rolls to čet 31.12., only free times
    c.whip11 = L.s("v11") - 0.16;
    c.cta2Out = c.whip11 - 0.12;
    c.phone11 = c.whip11 + 0.12;
    c.stripeK = L.w("v11", "napravio");
    c.tap11 = mx(L.w("v11", "klijent") - 0.05, c.phone11 + 0.6);
    c.svc11 = c.tap11 + 0.2;
    c.tapS = mx(L.w("v11", "vidi") - 0.02, c.tap11 + 0.62);
    c.day11 = c.tapS + 0.36;
    c.iconTime = L.w("v11", "slobodne");
    c.stripeT = L.w("v11", "slobodne") + 0.05;
    c.roll11 = L.w("v11", "termine");
    // v12 "I cijenu, prije nego što zakaže.": the stripe passes "Zakaži · 15 KM"; tap → Zakazano; money ✓
    c.stripeP = mx(L.s("v12"), c.roll11 + 0.45);
    c.iconPrice = L.w("v12", "cijenu");
    c.tapZ = mx(L.w("v12", "zakaže") - 0.08, c.stripeP + 0.55);
    c.done = c.tapZ + 0.08;
    // v13 "Tebi samo stigne: „Novi termin.“": whip to the shop, the phone is Kenan's lock screen; the push lands; bell ✓
    c.whip13 = mx(L.s("v13") - 0.16, c.done + 0.5);
    c.lock13 = c.whip13 + 0.17;
    c.ban = mx(L.w("v13", "Novi") - 0.12, c.lock13 + 0.25);
    c.bell = c.ban + 0.1;
    // v14 "A prvi januar si zaključao za sebe.": Raspored on Pet 1.1.: "Neradni dan"; lock ✓; the phone drops; the shutter
    // comes down on the snowy shop and Kenan walks off happy
    c.rasp14 = mx(L.s("v14") - 0.3, c.ban + 1.0);
    c.day14 = mx(L.w("v14", "januar") - 0.05, c.rasp14 + 0.45);
    c.iconOff = L.w("v14", "zaključao");
    c.drop14 = mx(L.w("v14", "zaključao") + 0.25, c.day14 + 0.85);
    c.cam14 = c.drop14 - 0.05;
    c.shut14 = c.drop14 + 0.15;
    c.lockClick = c.shut14 + 0.55;
    // v15 "Čestitam, upravo si napravio Chairo.": pull to the street; the bar flips into the Chairo logo on "Chairo"
    c.out = mx(L.s("v15") - 0.05, c.lockClick + 0.15);
    c.sign = L.w("v15", "Chairo") - 0.05;
    c.signFlipSnd = c.sign;
    c.green = [0.18, 0.32].map((d) => c.iconOff + d); // every tried fix turns ✓ once the app has done its job

    /* ---- END (≈3 s): the blurred end screen; the FRIZER line on "Napiši", "besplatno" on its word, the seats pill ---- */
    c.card = L.e("v15") + 0.05;
    c.cardCta = mx(L.w("v16", "Napiši") - 0.05, c.card + 0.3);
    c.cardChip = c.cardCta; // all end-card text at once (turn-text-at-once)
    c.cardTag = c.cardCta;
    c.filmEnd = L.e("v16") + 0.55;
    return c;
  },

  /* SOUND: [cue, file in assets/sfx, offset, volume, peak (s into the file), maxDur?]. One sound per beat; every effect
     ≈ −6 dB under the template defaults (memory "SFX quieter"). No religious sounds (no bells). */
  sfx: [
    ["signIn", "pop.mp3", 0, 0.2, 0.12],
    ["iconShop", "click-soft.mp3", 0, 0.26, 0.073],
    ["push1", "whoosh-short.mp3", 0.12, 0.2, 0.162],
    ["cut1", "clipper.mp3", 0, 0.08, 0.0, 0.6],
    ["cam2", "whoosh-short.mp3", 0.1, 0.16, 0.162],
    ["flip2", "flip-b.mp3", 0, 0.24, 0.05],
    ["ring2", "pencil-draw.wav", 0, 0.18, 0.05, 0.4],
    ["cam3", "whoosh-short.mp3", 0.1, 0.16, 0.162],
    ["cta1In", "pop.mp3", 0, 0.12, 0.12],
    ["cam4", "whoosh-short.mp3", 0.1, 0.15, 0.162],
    ["nb4", "flip-b.mp3", 0, 0.2, 0.05],
    ["iconBook", "click-soft.mp3", 0, 0.24, 0.073],
    ["slip5", "tear-short.mp3", 0, 0.14, 0.02, 0.5],
    ["bookRed", "click-soft.mp3", 0, 0.24, 0.073],
    ["cam6", "whoosh-short.mp3", 0.1, 0.16, 0.162],
    ["phone6", "click-soft.mp3", 0, 0.22, 0.073],
    ["iconChat", "click-soft.mp3", 0, 0.22, 0.073],
    ["story6", "pop.mp3", 0, 0.16, 0.12],
    ["dm7", "haptic.wav", 0, 0.2, 0],
    ["chatRed", "click-soft.mp3", 0, 0.24, 0.073],
    ["drop8", "whoosh-short.mp3", 0.1, 0.16, 0.162],
    ["tag8", "pop.mp3", 0, 0.15, 0.12],
    ["iconMoney", "click-soft.mp3", 0, 0.22, 0.073],
    ["cam9", "whoosh-short.mp3", 0.1, 0.14, 0.162],
    ["pay9", "key-press.mp3", 0, 0.18, 0.02],
    ["bub10", "pop.mp3", 0, 0.22, 0.12],
    ["moneyRed", "thud.wav", 0, 0.12, 0.02],
    ["cta2In", "pop.mp3", 0, 0.12, 0.12],
    ["whip11", "whoosh-short.mp3", 0.1, 0.24, 0.162],
    ["phone11", "click-soft.mp3", 0, 0.22, 0.073],
    ["tap11", "click-soft.mp3", 0, 0.24, 0.073],
    ["tapS", "click-soft.mp3", 0, 0.24, 0.073],
    ["iconTime", "sparkle.mp3", 0, 0.12, 0.1],
    ["iconPrice", "sparkle.mp3", 0, 0.12, 0.1],
    ["tapZ", "click-soft.mp3", 0, 0.26, 0.073],
    ["done", "sparkle.mp3", 0, 0.15, 0.1],
    ["whip13", "whoosh-short.mp3", 0.1, 0.24, 0.162],
    ["ban", "notification.mp3", 0, 0.24, 0.05],
    ["bell", "haptic.wav", 0, 0.22, 0],
    ["rasp14", "click-soft.mp3", 0, 0.2, 0.073],
    ["iconOff", "sparkle.mp3", 0, 0.12, 0.1],
    ["cam14", "whoosh-short.mp3", 0.1, 0.18, 0.162],
    ["shut14", "scrape.wav", 0, 0.1, 0.02, 0.55],
    ["lockClick", "key-press.mp3", 0, 0.2, 0.02],
    ["out", "whoosh-short.mp3", 0.1, 0.16, 0.162],
    ["sign", "sparkle.mp3", 0, 0.18, 0.1],
    ["card", "assets/sfx/ref/end-tone.wav", 0, 0.36, 0.25],
    ["cardCta", "pop.mp3", 0, 0.17, 0.12],
  ],
  ambience: [],
  sfxLists: [["crowd", "pop.mp3", 0.12, 0.12], ["names", "pencil-x1.wav", 0.09, 0.02], ["more", "pencil-x1.wav", 0.09, 0.02], ["flips", "flip-a.mp3", 0.12, 0.02]],

  /* THE FEATURE BAR: one icon per idea (the first sits on the right). gold = tried, red = failed, grn = Chairo (✓, drawn
     light blue: the brand colour). The price icon goes gold → red → ✓ (the app shows the price before booking). */
  bar: {
    icons: ["shop", "book", "chat", "money", "time", "bell", "off"],
    slot: 108,
    extraIcons: {
      off: '<rect x="10" y="18" width="20" height="16" rx="3"/><path d="M14 18 V13 Q14 7 20 7 Q26 7 26 13 V18"/><path d="M20 24 V28"/>',
    },
    states: [
      ["shop", "gold", "iconShop"],
      ["book", "gold", "iconBook"], ["book", "red", "bookRed"],
      ["chat", "gold", "iconChat"], ["chat", "red", "chatRed"],
      ["money", "gold", "iconMoney"], ["money", "red", "moneyRed"],
      ["time", "grn", "iconTime"],
      ["money", "grn", "iconPrice"],
      ["bell", "grn", "bell"],
      ["off", "grn", "iconOff"],
    ],
  },

  /* THE CAST: [id, look, world x, z, visible at frame 0]. Kenan at 820 (in front of the chair, Mirzi r7). c1 sits in the
     chair from the build and later pays at the kasa. The crowd (v03) stands on the snowy sidewalk. c2 is in the chair on
     v13. mH = Mirza at home on the blue sofa (v11/v12; same outfit as crowd Mirza). */
  cast: [["kenan", "kenan", 820, 19, true], ["c1", "c1w", 977, 16, false], ["c2", "c2w", 977, 16, false],
    ["cr0", "crA", 90, 41, false], ["cr1", "crB", 250, 42, false], ["cr2", "mirza", 410, 43, false], ["cr3", "crC", 570, 44, false], ["cr4", "crD", 730, 45, false],
    ["mH", "mirza", -890, 11, true]],
  capes: ["cape1", "cape2"],
  looks: {
    c1w: { shirt: "#2E8B57", top: "polo", acc2: "#F2EFE6", pants: "#2A2F3A", hair: "fade", hairC: "#2a1d15", skin: "#E4AE84", shoe: "#3B2A1D" },
    c2w: { shirt: "#8A9099", top: "hoodie", acc2: "#737983", pants: "#3B5B8C", hair: "short", hairC: "#3b2a1d", skin: "#F2C6A0", shoe: "#E5484D" },
    crA: { shirt: "#B8443A", top: "flannel", acc2: "#2A2A2A", sh2: "#8E2F28", pants: "#2A2A2A", hair: "bald", hairC: "#3b2a1d", skin: "#A86E4A", shoe: "#6B4527", beanie: "#2B3A67", scarf: "#E2B550" },
    crB: { shirt: "#F4F1EA", top: "stripe", acc2: "#2B3A67", pants: "#8B7355", hair: "side", hairC: "#E2B04A", skin: "#F2C6A0", browC: "#B4852C", shoe: "#2B3A67", scarf: "#D9363E" },
    mirza: { shirt: "#E2A93B", top: "hoodie", acc2: "#C98F27", pants: "#3B5B8C", hair: "curly", hairC: "#151515", skin: "#C98B62", browC: "#151515", shoe: "#1c1c1c" },
    crC: { shirt: "#4A8BD6", top: "tee", acc2: "#2F6FC4", pants: "#2A2F3A", hair: "buzz", hairC: "#1f1612", skin: "#E4AE84", shoe: "#F2EFE6", beanie: "#D9363E", scarf: "#F2EFE6" },
    crD: { shirt: "#6B4E9B", top: "hoodie", acc2: "#553C80", pants: "#2A2A2A", hair: "short", hairC: "#3b2a1d", skin: "#F2C6A0", shoe: "#1c1c1c", scarf: "#3FB08E" },
    kenan: { shirt: "#F4F4F0", hair: "short", hairC: "#1f1612", beard: "#1f1612", apron: "#1F4E85", skin: "#E4AE84", clipper: true, browC: "#1f1612" },
  },

  /* the sveska (lib/film.js draws it): the 31.12. page: nine names (two columns), four more on the taped slip */
  sveska: { head: "31.12. · četvrtak", rows: [["09:00", "Mirza"], ["09:30", "Senad"], ["10:00", "Adnan"], ["10:30", "Edin"], ["11:00", "Tarik"], ["11:30", "Dino"], ["12:00", "Faruk"], ["12:30", "Haris"], ["13:00", "Emir"]],
    slip: [["13:30", "Amar"], ["14:00", "Kerim"], ["14:30", "Nedim"], ["15:00", "Alen"]] },
  story: { user: "brkobarber", big: "31.12.", text: "Ko prvi javi, njegov termin." },
  dms: { title: "Poruke", total: 200, clock: ["10:00", "10:10"],
    rows: [["Mirza", "Ima li 31. išta?"], ["Senad", "Ja prvi!! 31."], ["Adnan", "31. bilo kad, brate"], ["Edin", "Jesam li stigao?"], ["Tarik", "31. ujutro?"], ["Dino", "Upiši me 31."], ["Faruk", "Javio sam prvi"], ["Haris", "Ima li mjesta 31.?"], ["Emir", "31. poslije podne?"], ["Amar", "Može 31.?"], ["Kerim", "Ja sam prvi javio"], ["Nedim", "31. u 10?"]] },

  /* LOOK + COPY (app truth: STYLE.md). brand = light blue (✓ states, the end screen) */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3", brand: "#7CCBF5" },
  winter: true,
  sign: "BRKO BARBER",
  // the board before / after the holiday price (spoken: "Prošli put je bilo deset!" → Fade was 10, now 15 = the app's price)
  prices: { title: "CIJENE", rows: [["Fade", "10 KM"], ["Klasično", "8 KM"], ["Fade + brada", "15 KM"]], after: ["15 KM", "12 KM", "20 KM"], tag: "31.12." },
  calendar: { from: "NOVEMBAR", to: "DECEMBAR" },
  bubble: "Prošli put je bilo deset!",
  // Mirza books on Tuesday 29.12. at 10:41; Kenan's lock screen 10:42 with the barber push
  app: { status: ["10:41", "10:42"], lockDate: "Utorak, 29. decembar", lockTime: "10:42" },
  push: { title: "Novi termin", body: "Mirza: Fade, čet 31.12. u 14:00", app: "Chairo", when: "sada" },
  rasp: { title: "Raspored", week: [["Uto", "29"], ["Sri", "30"], ["Čet", "31"], ["Pet", "1"], ["Sub", "2"]], from: 2, to: 3,
    dates: ["Četvrtak, 31. decembar", "Petak, 1. januar"], counts: ["9 termina", ""], off: "Neradni dan", offSub: "Ovaj dan je slobodan." },
  end: { l1: "Napiši", word: "FRIZER", l1b: "u komentar", l2: "i dobij aplikaciju", free: "besplatno", seatsA: "Ostalo još", seats: 27, seatsB: "besplatnih mjesta" },
  ctaMid: [{ q: "Kad se ti šišaš za Novu godinu?", s: "Napiši u komentar" }, { q: "Označi frizera koji radi 31.", s: "Označi ga u komentaru" }],
  /* the real booking flow (lib/screens.js): one barber (Kenan) → Fade · 15 KM → Četvrtak 31. decembar, only free times → 14:00 */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "10:41",
    barbers: [{ name: "Kenan", sub: "Fade, brada", next: "Sutra u 10:30", look: "kenan" }],
    services: [
      { name: "Klasično", sub: "30 min", price: "12 KM" },
      { name: "Makaze", sub: "45 min", price: "18 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Fade + brada", sub: "45 min", price: "20 KM" },
      { name: "Skin fade", sub: "40 min", price: "18 KM" },
    ],
    serviceStart: 1, servicePick: 2,
    barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 5 }, { label: "Brada" }, { label: "Paketi" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "29. decembar", long: "Utorak, 29. decembar", phrase: ["", "danas"] },
      { label: "Sutra", sub: "30. decembar", long: "Srijeda, 30. decembar", phrase: ["", "sutra"] },
      { label: "Četvrtak", sub: "31. decembar", long: "Četvrtak, 31. decembar", phrase: ["u ", "četvrtak"] },
    ],
    dayStart: 0, dayPick: 2, durationMin: 30,
    timesStart: ["11:30", "14:00", "17:30"],
    timesPick: ["11:30", "14:00", "17:30"],
    timePick: 1,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Kenan", " mi radi", "fade", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Četvrtak, 31. decembar"], ["Vrijeme", "14:00 – 14:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Brko Barber", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
