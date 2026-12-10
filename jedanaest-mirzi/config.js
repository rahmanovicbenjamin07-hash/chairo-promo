/* config.js — THE source of truth for this film ("ulica" style: the flat street world, "…upravo si napravio Chairo").
   "Jedanaest Mirzi": built from cekam-tebe's engine, new story, new brand colour (light blue on navy, warm 5 pm sky).
   Read STYLE.md first. The browser loads this with <script src="config.js">; tools/build.mjs loads it with vm (plain JS).

     npm run build   → speaks / cuts the voice, writes timing.js, mixes assets/audio/mix.wav */
window.Z = {
  /* VOICE: the edge-tts stand-in first; the owner's ElevenLabs take later (snimak/tts/PROMPTS.md, STYLE.md §9). */
  // voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+15%" },
  voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", oneLevel: true },  /* the owner ElevenLabs takes (Ivan + Tomislav on v10) */

  /* THE SCRIPT (NARACIJA.md). One short line per beat at natural speed; captions one word at a time; last word Chairo. */
  vo: [
    { id: "v01", gap: 0.04, say: "Otvorio si frizerski salon." },
    { id: "v02", gap: 0.05, say: "I imaš četiri Mirze." },
    { id: "v03", gap: 0.05, say: "U pet ti je zakazan Mirza." },
    { id: "v04", gap: 0.05, say: "U pet ustanu trojica." },
    { id: "v05", gap: 0.05, say: "Pa si počeo pisati nadimke." },
    { id: "v06", gap: 0.05, say: "Dok jedan nije pročitao svoj nadimak." },
    { id: "v07", gap: 0.05, say: "Pa si pisao i brojeve telefona." },
    { id: "v08", gap: 0.05, say: "Onda stigne poruka: „Može sutra u pet?“" },
    { id: "v09", gap: 0.05, say: "A ti pitaš: „Ko je ovo?“" },
    { id: "v10", gap: 0.05, say: "„Šest godina se šišam kod tebe!“" },
    { id: "v11", gap: 0.05, say: "Pa si napravio da svaki Mirza zakaže sam." },
    { id: "v12", gap: 0.05, say: "Vidi samo slobodne termine i sam bira." },
    { id: "v13", gap: 0.05, say: "I u pet ustane samo jedan." },
    // "Chairo" is said "Čero" (speak = the stand-in only; captions keep the script text)
    { id: "v14", gap: 0.05, say: "Čestitam, upravo si napravio Chairo.", speak: "Čestitam, upravo si napravio Čero." },
    // r2 (owner: "have more CTAs"): the spoken CTA over the end card (not captioned: the card writes it)
    { id: "v15", gap: 0.35, noCap: true, say: "Napiši FRIZER u komentar, i dobiješ ga besplatno.", speak: "Napiši frizer u komentar, i dobiješ ga besplatno." },
  ],
  speed: 1.025,
  squeeze: { thr: -40, maxPause: 0.15, keep: 0.13, head: 0.02, tail: 0.05 },
  maxLength: 45,
  endHold: 0,
  endSeconds: 0,

  /* MUSIC: a real recorded track (no synth): Epidemic Sound "Musical, Loop, Soul, Funk, Rock, Guitar" (55 s, −25 LUFS,
     0.35 s of silence at the head → in: 0.35). Ducked under the voice by the build; fades out over the end card. */
  music: { file: "source/music.wav", volume: 0.34, in: 0.35, fadeOut: 2.6 },

  /* CUES: every picture/sound moment, from the voice. L.s(id) start · L.e(id) end · L.w(id, "word") that word's first letter. */
  cues: (L) => {
    const c = {};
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

    /* ---- 2+. THE STORY: eleven Mirzas → three stand up at five → nicknames (one reads his) → phone numbers (an unknown
       number: "six years I've been coming to you") → every Mirza books himself, sees only free times → at five exactly one
       stands up. Every beat ON its word. ---- */
    // v01 tail: the first client walks in during the push and sits tall; the cut starts
    c.c1walk = c.push1 + 0.08;
    c.c1sit = c.c1walk + 0.62;
    c.cut1 = c.c1sit + 0.15;
    // v02 "I imaš četiri Mirze." (r6, owner: say the number you see: four on the couch): pull to the shop wide; the couch pops, four Mirzas pop onto it, one per beat
    c.pull2 = L.s("v02") - 0.08;
    c.couch2 = L.w("v02", "imaš") - 0.04;
    c.crowd = [L.w("v02", "imaš") + 0.1, L.w("v02", "četiri"), L.w("v02", "četiri") + 0.2, L.w("v02", "Mirze")];
    // v03 "U pet ti je zakazan Mirza.": the sveska pops over the couch; four rows, every one "Mirza"; on "Mirza" the pencil
    // rings the 17:00 row
    c.cam3 = L.s("v03") - 0.06;
    c.nb3 = L.s("v03");
    c.rows3 = [0, 1, 2, 3].map((k) => L.s("v03") + 0.1 + k * 0.12);
    c.stripe3 = L.w("v03", "zakazan");
    c.ring3 = L.w("v03", "Mirza") - 0.04;
    // v04 "U pet ustanu trojica.": the sveska goes; the clock spins to five; three Mirzas stand at once; "?" over each
    c.cam4 = L.s("v04") - 0.06;
    c.nbOut4 = L.s("v04") - 0.04;
    c.clock4 = L.w("v04", "pet") - 0.1;
    c.up4 = L.w("v04", "ustanu");
    c.q4 = L.w("v04", "trojica");
    // v05 "Pa si počeo pisati nadimke.": they sit back down; the sveska again, close: the pencil adds a nickname to every row
    c.cam5 = L.s("v05") - 0.06;
    c.sit5 = L.s("v05");
    c.nb5 = L.s("v05") + 0.02;
    c.nick = [0, 1, 2, 3].map((k) => L.w("v05", "pisati") - 0.08 + k * 0.2);
    c.iconBook = L.w("v05", "nadimke");
    // v06 "Dok jedan nije pročitao svoj nadimak.": wide over couch + sveska: Ćelavi stands and reads; on "nadimak" he boils,
    // then storms out to the left
    c.cam6 = L.s("v06") - 0.06;
    c.read6 = L.w("v06", "jedan");
    c.find6 = L.w("v06", "pročitao");
    c.boil6 = L.w("v06", "nadimak") - 0.04;
    c.out6 = c.boil6 + 0.5;
    // v07 "Pa si pisao i brojeve telefona.": the sveska close again: the pencil strikes "Ćelavi"; numbers under every name
    c.cam7 = L.s("v07") - 0.06;
    c.strike7 = L.s("v07") + 0.05;
    c.nums = [0, 1, 2, 3].map((k) => L.w("v07", "brojeve") - 0.04 + k * 0.16);
    c.iconNum = L.w("v07", "brojeve");
    // v08 "Onda stigne poruka: „Može sutra u pet?“": Kenan's phone buzzes; he takes it out; an unknown number's bubble pops
    c.cam8 = L.s("v08") - 0.06;
    c.nbOut8 = L.s("v08") - 0.04;
    c.buzz8 = L.w("v08", "stigne");
    c.ph8 = L.w("v08", "stigne") + 0.12;
    c.msg8 = L.w("v08", "Može") - 0.06;
    // v09 "A ti pitaš: „Ko je ovo?“": his reply (light blue) pops under it
    c.look9 = L.w("v09", "ti");
    c.msg9 = L.w("v09", "Ko") - 0.06;
    // v10 "„Šest godina se šišam kod tebe!“": the big angry reply lands, the chat shakes, Kenan freezes; c1 turns to look
    c.msg10 = L.s("v10") - 0.02;
    c.shock10 = L.w("v10", "šišam");
    c.red10 = L.w("v10", "tebe");
    // v11 "Pa si napravio da svaki Mirza zakaže sam.": whip home: Mirza Kovrdža on the blue sofa books on his phone:
    // 1/3 Kenan "Danas u 17:00" (stripe) → 2/3 Fade
    c.whip11 = L.s("v11") - 0.16;
    c.barUp = c.whip11 - 0.3;
    c.phone11 = c.whip11 + 0.12;
    c.stripeK = L.w("v11", "svaki");
    c.tap11 = Math.max(L.w("v11", "zakaže") - 0.05, c.stripeK + 0.55);
    c.svc11 = c.tap11 + 0.2;
    c.iconPhone = L.w("v11", "sam");
    // v12 "Vidi samo slobodne termine i sam bira.": 3/3 only free times; the wheel rolls 15:30 → 17:00; Zakaži → Zakazano
    c.tapS = Math.max(L.s("v12") - 0.05, c.tap11 + 0.62);
    c.iconTime = L.w("v12", "slobodne");
    c.stripeT = L.w("v12", "slobodne") + 0.05;
    c.roll12 = L.w("v12", "termine");
    c.tapZ = Math.max(L.w("v12", "bira") - 0.1, c.roll12 + 0.5);
    c.done = c.tapZ + 0.08;
    // v13 "I u pet ustane samo jedan.": whip back to the shop; the phone is now Kenan's lock screen; "Novi termin" lands
    // (≥ 1.0 s readable); at five ONE Mirza stands up and walks into the chair
    c.whip13 = Math.max(L.s("v13") - 0.16, c.done + 0.45);
    c.lock13 = c.whip13 + 0.17;
    c.ban = c.whip13 + 0.3;
    c.bell = c.ban + 0.1;
    c.up13 = Math.max(L.w("v13", "ustane"), c.ban + 0.2);
    c.drop13 = c.ban + 1.08;
    c.walk13 = Math.max(L.w("v13", "jedan") - 0.1, c.up13 + 0.25);
    c.sit13 = c.walk13 + 0.8;
    c.green = [0.25, 0.37, 0.49].map((d) => c.bell + d);
    // v14 "Čestitam, upravo si napravio Chairo.": Kenan laughs and cuts; one pull back to the street; the sign turns into Chairo
    c.barOut = c.drop13 + 0.1;
    c.cut14 = c.sit13 + 0.35;
    c.sign = L.w("v14", "Chairo") - 0.05; // r2: the top bar flips into the Chairo logo here (the shop sign is gone)
    c.signFlipSnd = c.sign;
    c.out = Math.min(Math.max(c.sit13 + 0.3, L.s("v14")), c.sign - 0.9);

    /* ---- END (keep): the card rises 0.22 s after the last word, the written FRIZER CTA 1.25 s later ---- */
    c.card = L.e("v14") + 0.22;
    c.cardCta = Math.max(L.w("v15", "Napiši") - 0.05, c.card + 0.45);
    c.cardChip = L.w("v15", "besplatno") - 0.05;
    c.cardTag = L.e("v15") + 0.05;
    c.filmEnd = c.cardTag + 2.3;
    // r2: two comment CTAs inside the film (comment-style sticker above the TikTok caption zone)
    c.cta1In = L.e("v02") + 0.05;
    c.cta1Out = c.cam5 - 0.1;
    return c;
  },

  /* SOUND: [cue, file in assets/sfx, offset, volume, peak (s into the file), maxDur?]. One sound per beat; every effect
     ≈ −6 dB under the template defaults (memory "SFX quieter"). No religious sounds. */
  sfx: [
    ["signIn", "pop.mp3", 0, 0.21, 0.12],
    ["iconShop", "click-soft.mp3", 0, 0.28, 0.073],
    ["push1", "whoosh-short.mp3", 0.12, 0.21, 0.162],
    ["c1sit", "flap-light.wav", 0, 0.16, 0.05, 0.6],
    ["cut1", "clipper.mp3", 0, 0.09, 0.0, 0.5],
    ["pull2", "whoosh-short.mp3", 0.1, 0.18, 0.162],
    ["couch2", "thud.wav", 0, 0.14, 0.02],
    ["cam3", "whoosh-short.mp3", 0.1, 0.15, 0.162],
    ["nb3", "flip-b.mp3", 0, 0.22, 0.05],
    ["ring3", "pencil-draw.wav", 0, 0.2, 0.05, 0.45],
    ["cam4", "whoosh-short.mp3", 0.1, 0.15, 0.162],
    ["clock4", "tick.wav", 0, 0.22, 0.01],
    ["up4", "flap-light.wav", 0, 0.18, 0.05, 0.6],
    ["cam5", "whoosh-short.mp3", 0.1, 0.15, 0.162],
    ["iconBook", "click-soft.mp3", 0, 0.26, 0.073],
    ["cam6", "whoosh-short.mp3", 0.1, 0.14, 0.162],
    ["boil6", "scratch.wav", 0, 0.12, 0.02, 0.5],
    ["out6", "whoosh-short.mp3", 0.05, 0.14, 0.162],
    ["cam7", "whoosh-short.mp3", 0.1, 0.14, 0.162],
    ["strike7", "pencil-x1.wav", 0, 0.22, 0.02],
    ["iconNum", "click-soft.mp3", 0, 0.26, 0.073],
    ["cam8", "whoosh-short.mp3", 0.1, 0.14, 0.162],
    ["buzz8", "haptic.wav", 0, 0.28, 0],
    ["msg8", "pop.mp3", 0, 0.2, 0.12],
    ["msg9", "key-press.mp3", 0, 0.2, 0.02],
    ["msg10", "pop.mp3", 0, 0.24, 0.12],
    ["red10", "haptic.wav", 0, 0.24, 0],
    ["whip11", "whoosh-short.mp3", 0.1, 0.25, 0.162],
    ["phone11", "click-soft.mp3", 0, 0.25, 0.073],
    ["iconPhone", "sparkle.mp3", 0, 0.15, 0.1],
    ["tap11", "click-soft.mp3", 0, 0.26, 0.073],
    ["tapS", "click-soft.mp3", 0, 0.26, 0.073],
    ["iconTime", "sparkle.mp3", 0, 0.13, 0.1],
    ["tapZ", "click-soft.mp3", 0, 0.28, 0.073],
    ["done", "sparkle.mp3", 0, 0.16, 0.1],
    ["whip13", "whoosh-short.mp3", 0.1, 0.25, 0.162],
    ["ban", "notification.mp3", 0, 0.25, 0.05],
    ["bell", "haptic.wav", 0, 0.25, 0],
    ["sit13", "flap-light.wav", 0, 0.15, 0.05, 0.6],
    ["cut14", "clipper.mp3", 0, 0.08, 0.0, 0.5],
    ["out", "whoosh-short.mp3", 0.1, 0.18, 0.162],
    ["sign", "sparkle.mp3", 0, 0.2, 0.1],
    ["signFlipSnd", "whoosh-short.mp3", 0.05, 0.12, 0.162],
    ["card", "assets/sfx/ref/end-tone.wav", 0, 0.4, 0.25],
    ["cardCta", "pop.mp3", 0, 0.19, 0.12],
    ["cardTag", "pop.mp3", 0, 0.16, 0.12],
    ["cta1In", "pop.mp3", 0, 0.14, 0.12],
  ],
  ambience: [],
  sfxLists: [["crowd", "pop.mp3", 0.12, 0.12], ["nick", "pencil-x1.wav", 0.12, 0.02], ["nums", "pencil-x1.wav", 0.1, 0.02]],

  /* THE FEATURE BAR: one icon per idea (the first sits on the right). gold = tried, red = failed, grn = Chairo (✓; drawn
     light blue in this film: the brand colour). */
  bar: {
    icons: ["shop", "book", "num", "phone", "time", "bell"],
    extraIcons: {
      num: '<path d="M12 7 L17 7 L19 14 L15.5 16.5 Q18 22 23.5 24.5 L26 21 L33 23 L33 28 Q33 32 29 32 Q9 31 8 11 Q8 7 12 7Z"/>',
    },
    states: [
      ["shop", "gold", "iconShop"],
      ["book", "gold", "iconBook"], ["book", "red", "boil6"],
      ["num", "gold", "iconNum"], ["num", "red", "red10"],
      ["phone", "grn", "iconPhone"],
      ["time", "grn", "iconTime"],
      ["bell", "grn", "bell"],
    ],
  },

  /* THE CAST: [id, look, world x, z, visible at frame 0]. r7: Kenan at 820, z 19, in front of the chair (owner: he clipped
     through it); the couch moved 60 left, so the seats are 278 386 494 602. (Was: Kenan at 862, chair 977.) The four Mirzas on the 4-seat couch
     Mali (purple), Plavi (blue), Kovrdža (orange, curly: the one who books), Ćelavi (yellow, bald).
     mH = Kovrdža at home on the blue sofa (v11/v12). */
  cast: [["kenan", "kenan", 820, 19, true], ["c1", "c1j", 300, 22, false],
    ["mMali", "mali", 278, 20, false], ["mPlavi", "plavi", 386, 21, false], ["mKov", "kov", 494, 22, false], ["mCel", "cel", 602, 23, false],
    ["mH", "kov", -890, 11, true]],
  capes: ["cape1", "capeK"],
  // Kenan in the brand navy apron (the kit's LOOK, apron recoloured)
  /* r3 (owner: drop the jerseys; "more details"): every client in his own everyday clothes (lib/world.js TOP), so the
     eleven Mirzas read as different men at a glance: hair + skin + top + trousers + shoes all differ */
  looks: {
    c1j: { shirt: "#2E8B57", top: "polo", acc2: "#F2EFE6", pants: "#2A2F3A", hair: "fade", hairC: "#2a1d15", skin: "#E4AE84", shoe: "#3B2A1D" },
    mali: { shirt: "#8A9099", top: "hoodie", acc2: "#737983", pants: "#3B5B8C", hair: "short", hairC: "#3b2a1d", skin: "#F2C6A0", shoe: "#E5484D" },
    plavi: { shirt: "#F4F1EA", top: "stripe", acc2: "#2B3A67", pants: "#8B7355", hair: "side", hairC: "#E2B04A", skin: "#F2C6A0", browC: "#B4852C", shoe: "#2B3A67" },
    kov: { shirt: "#E2A93B", top: "tee", acc2: "#C98F27", pants: "#3B5B8C", hair: "curly", hairC: "#151515", skin: "#C98B62", browC: "#151515", shoe: "#1c1c1c" },
    cel: { shirt: "#B8443A", top: "flannel", acc2: "#2A2A2A", sh2: "#8E2F28", pants: "#2A2A2A", hair: "bald", hairC: "#3b2a1d", skin: "#A86E4A", shoe: "#6B4527" },
    kenan: { shirt: "#F4F4F0", hair: "short", hairC: "#1f1612", beard: "#1f1612", apron: "#1F4E85", skin: "#E4AE84", clipper: true, browC: "#1f1612" },
  },

  /* the sveska (lib/film.js draws it): [time, nickname, phone number] per row; row 2 (17:00) is Kovrdža, row 3 Ćelavi */
  sveska: [["15:00", "Mali", "061 482 913"], ["17:00", "Kovrdža", "062 317 058"], ["18:00", "Ćelavi", "061 905 244"], ["19:00", "Plavi", "063 771 402"]],
  chat: { from: "+387 61 559 120", a: "Može sutra u pet?", b: "Ko je ovo?", c: "Šest godina se šišam kod tebe!" },

  /* LOOK + COPY (app truth: STYLE.md). brand = this film's light blue (captions' last word, ✓ states, sign letters) */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3", brand: "#7CCBF5" },
  sign: "BRKO BARBER",
  prices: { title: "CIJENE", rows: [["Fade", "15 KM"], ["Klasično", "12 KM"], ["Fade + brada", "20 KM"]] },
  // Kovrdža books at 14:51 (petak 23. oktobar); Kenan's lock screen 14:52 with the barber push
  app: { status: ["14:51", "14:52"], lockDate: "Petak, 23. oktobar", lockTime: "14:52" },
  push: { title: "Novi termin", body: "Mirza: Fade, pet 23.10. u 17:00", app: "Chairo", when: "sada" },
  card: { name: "Chairo", url: "chairo.app", l1: "Napiši", word: "FRIZER", l2: "u komentar", chip: "besplatno za tvoj salon", tag: "Označi frizera s puno Mirzi" },
  // r4 end screen (lib/film.js endScreen): centred logo + name, the FRIZER line, free, and the seats left
  end: { l1: "Napiši", word: "FRIZER", l1b: "u komentar", l2: "i dobij aplikaciju", free: "besplatno", seatsA: "Ostalo još", seats: 27, seatsB: "besplatnih mjesta" },
  // r2: the in-film comment CTAs
  ctaMid: [{ q: "Koliko Mirzi imaš ti?", s: "Napiši broj u komentar" }], // r6: the Ćelavi sticker is gone (owner: unnoticeable)
  /* the real booking flow (lib/screens.js): one barber (Kenan, next free "Danas u 17:00") → Fade → Danas 17:00 */
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "14:51",
    barbers: [{ name: "Kenan", sub: "Fade, brada", next: "Danas u 17:00", look: "kenan" }],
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
      { label: "Danas", sub: "23. oktobar", long: "Petak, 23. oktobar", phrase: ["", "danas"] },
      { label: "Sutra", sub: "24. oktobar", long: "Subota, 24. oktobar", phrase: ["", "sutra"] },
      { label: "Ponedjeljak", sub: "26. oktobar", long: "Ponedjeljak, 26. oktobar", phrase: ["u ", "ponedjeljak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["15:30", "17:00", "18:30", "19:30"],
    timesPick: ["15:30", "17:00", "18:30", "19:30"],
    timePick: 1,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Kenan", " mi radi", "fade", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Petak, 23. oktobar"], ["Vrijeme", "17:00 – 17:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Brko Barber", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
