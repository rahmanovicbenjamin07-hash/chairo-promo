/* episodes/ep2.js: "Vrati reket" · PART 2 "Investitori" (the owner-LOCKED script: episodes/ep2-SCRIPT.md, 2026-12-16).
   Ep1's vote: A won with 77 % ("Pozajmi još za mašinice": dug +500 KM). 26 comments = 26 KM bakšiš, taken OFF the debt.
   Part 1 (node + browser): the lines, the music stops, the cues, the sfx. Part 2 (browser): the picture (Z.picture). Part 3: the DOM layer (Z.film).
   Every time is a named cue from the voice. */
Object.assign(window.Z, {
  /* ep2 voices: the ep1 table + the 3rd bad guy (Jusuf from r9, Martin before) + client 3 (r11: Marko "Conversational, Detached" `peXmQaCErbfrWCM5FqjH`, tools/v7-pick.mjs PICK e2c3 → e2c3-v11; Adnan sounded echoey, his take raw/e2c3.mp3 stays on disk) */
  /* r8 (owner: "generate voices where they are missing"): all 7 stand-in lines below now play their ElevenLabs take (voice.map is empty);
     the list stays as the record of the stand-ins still on disk.
     r2 (owner, 2026-12-16): NO ElevenLabs until the owner says "generate". New lines and lines whose text / delivery changed get a free edge-tts
     STAND-IN in assets/vo-takes/edge/<id>.mp3 (tools/tts.py; bs-BA / hr-HR voices, never sr-RS). voice.map points a line at its stand-in;
     the ElevenLabs takes stay on disk untouched (assets/vo-takes/<id>.mp3). Re-voice later = generate the EL take as <id>.mp3 and DELETE
     that line's entry here (one line). Lines without an entry play their ElevenLabs take.
       e2n2  narrator   hr-HR-SreckoNeural +0% +8Hz    "…od još sumnjivijeg lika." (singular, r2 note 2)
       e2t1  Tarik      bs-BA-GoranNeural +0% −6Hz ×1.12 "Investitori." → edge/e2t1f (r6 owner: FAST, disappointed, on the wide;
                                                        the r2 slow prolonged stand-in edge/e2t1.mp3 stays on disk)
       e2h3  Haris      hr-HR-SreckoNeural +4% −18Hz   "A sredina? Vrati mi kosu u sredini!" (new, GTA beat; Brian/Andrew garbled it)
       e2t3  Tarik      bs-BA-GoranNeural +0% +0Hz     "Druže, nije ti ovo getea." → edge/e2t3g (r7 owner: GTA said the Bosnian way, "getea";
                                                        the r2 "Dži Ti Ej" take edge/e2t3.mp3 stays on disk)
       e2n6  narrator   hr-HR-SreckoNeural +0% +8Hz    "Za deset maraka … a zadužio si se za još petsto maraka." (rewrite, r2 note 10)
       e2b3  3rd guy    bs-BA-GoranNeural −6% −14Hz    "Petsto?! Vraćaš sedamsto!" (confident, firm, not whispering; r2 note 6/10)
       e2h2  Haris      hr-HR-SreckoNeural +4% −18Hz   "Gdje si učio šišat?" (r5 owner: he just complained → a suspicious question, not praise;
                                                        the EL take e2h2.mp3 "Brate… ko te ovo naučio?" stays on disk) */
  voice: Object.assign({}, window.Z.voice, { tempo: Object.assign({}, window.Z.voice.tempo, { bad3: 1.0, client3: 1.12 }),
    /* r8 (owner: "generate voices where they are missing"): every line plays its ElevenLabs take again (tools/v7-pick.mjs PICK: e2n2-v8,
       e2t1-v8, e2h3, e2t3, e2h2-v8, e2n6-v8, e2b3-v8). The r2–r7 edge stand-ins stay on disk: to hear one again, put it back here, e.g.
       map: { e2n2: "edge/e2n2", e2t1: "edge/e2t1f", e2h3: "edge/e2h3", e2t3: "edge/e2t3g", e2n6: "edge/e2n6", e2b3: "edge/e2b3", e2h2: "edge/e2h2" } */
    map: {} }),
  /* ---------- the lines ----------  say = the bubble / script words; speak = what the TTS read (the take's text, tags dropped) */
  vo: [
    { id: "e2n1", who: "tarikN", gap: 0.04, say: "Vi ste izabrali.", speak: "Vi ste izabrali." },
    { id: "e2n2", who: "tarikN", gap: 0.12, say: "Posudio si još petsto maraka od još sumnjivijeg lika.", speak: "Posudio si još petsto maraka od još sumnjivijeg lika." },
    /* row 3: the silent three-way stare lives in this gap (r2: 5 shots ≥ 0.9 s, steps, record stop, heartbeat); then Tarik, slow + shy */
    /* r6 (owner: the punch-in on "Investitori" was the weakest scene): no close-up; said FAST + disappointed on the stare wide, then straight on */
    { id: "e2t1", who: "tarik", gap: 4.02, say: "…Investitori.", speak: "Investitori." },   // r9 (owner: "proud and fast" → disappointed, pitch DOWN, slower): take e2t1-v9 "[disappointed, resigned] Investiitori..." (API speed 1.0; no leading sigh, so no `from`; r8 had from: 0.38)
    { id: "e2n3", who: "tarikN", gap: 0.3, say: "Prošla su tri dana. Gledao si tutorijale na YouTubeu i nisi spavao uopšte.", speak: "Prošla su tri dana. Gledao si tutorijale na Jutjubu i nisi spavao uopšte.", squeeze: { maxPause: 0.14, keep: 0.1 } },
    { id: "e2h1", who: "haris", gap: 0.62, say: "Popravi ovo. I ne pričaj.", speak: "Popravi ovo. I ne pričaj.", squeeze: { maxPause: 0.16, keep: 0.12 } },
    /* r2 the GTA beat: the gap = the cut (new clippers, the fade) + the game "apply" fantasy (the middle grows back) + the snap back (still empty)
       + his look down into the mirror (music stops) */
    { id: "e2h3", who: "haris", gap: 2.55, say: "A sredina? Vrati mi kosu u sredini.", speak: "A sredina? Vrati mi kosu u sredini!", squeeze: { maxPause: 0.16, keep: 0.12 } },
    { id: "e2t3", who: "tarik", gap: 0.12, say: "Druže, nije ti ovo GTA.", speak: "Druže nije ti ovo getea.", squeeze: { maxPause: 0.12, keep: 0.08 } },
    /* r6 (owner, raised 3×): NO mirror look-down / hold before it: he asks Tarik straight away, looking at him */
    { id: "e2h2", who: "haris", gap: 0.2, say: "Gdje si učio šišat?", speak: "Gdje si učio šišat?", squeeze: { maxPause: 0.16, keep: 0.12 } },
    { id: "e2t2", who: "tarik", gap: 0.12, say: "YouTube.", speak: "Jutjub." },
    { id: "e2n4", who: "tarikN", gap: 0.85, say: "Ljudi iz komentara su ostavili bakšiš. Dvadeset šest maraka.", speak: "Ljudi iz komentara su ostavili bakšiš. Dvadeset šest maraka.", squeeze: { maxPause: 0.16, keep: 0.12 } },   // r10 (owner gave up on "raja"): take e2n4-v10 "[warm] Ljudi iz komentara su ostavili bakšiš. …" (Dominik reads "raja" as "rađa" even mid-sentence)   // r9 (owner: "radja", not "raja"): take e2n4-v9-r; a sentence-initial "Raja" came out "Rađa" twice (d-closure), "A raja" (lowercase, mid-sentence as in ep1 "Pozvo si raju") = a clean glide
    { id: "e2n5", who: "tarikN", gap: 0.12, say: "Haris je okačio frizuru, i telefon nije stao.", speak: "Haris je okačio frizuru i telefon nije stao." },
    { id: "e2c3", who: "client3", gap: 0.1, say: "Platit ću ti sutra.", speak: "Platit ću ti sutra." },
    { id: "e2n6", who: "tarikN", gap: 0.5, say: "Za deset maraka trebaš šišati pedeset ljudi dnevno, a zadužio si se za još petsto maraka.", speak: "Za deset maraka trebaš šišati pedeset ljudi dnevno a zadužio si se za još petsto maraka.", squeeze: { maxPause: 0.12, keep: 0.1 } },
    { id: "e2b3", who: "bad3", gap: 0.2, say: "Petsto? Vraćaš sedamsto.", speak: "Petsto? Vraćaš sedamsto.", to: 2.6, fade: [null, 0.05], squeeze: { maxPause: 0.3, keep: 0.26, tail: 0.08 } },   // r12 (owner: "sedamsto" cut mid-word): r9's `to: 2.31` sat in the "t" closure and dropped "-to" (2.32–2.48, creaky, −37 dB), not a puff; now to 2.6 (−72 dB) and a longer squeeze tail so the decay plays out   // r9 (owner: not deep enough, sounded surprised): NEW VOICE Jusuf mP6GNwIkel9neaN9zZIg, take e2b3-v9 "[calm, deep, mocking, dismissive] Petsto? Vraćaš sedamsto."; `to` drops a short breathy puff after "sedamsto"
    { id: "e2cta", who: "tarikN", gap: 0.12, say: "Sumnjivi lik ti je udario kamatu. Ostalo ti je deset dana. Šta ćeš uraditi? Digni cijenu na dvadeset maraka, ili radi od sedam do ponoći. Pišite u komentar.", speak: "Sumnjivi lik ti je udario kamatu. Ostalo ti je deset dana. Šta ćeš uraditi? Digni cijenu na dvadeset maraka ili radi od sedam do ponoći. Pišite u komentar.", squeeze: { maxPause: 0.12, keep: 0.1 } },
  ],

  /* ---------- music: dead stop on the three-way stare (until the night montage), and on Haris's mirror look (until "YouTube.") ---------- */
  music: Object.assign({}, window.Z.music, { edit: { stops: [["land", "night"], ["snap", "t3s"], ["h2m", "t2s"]], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } }),

  /* ---------- the series copy for PART 3 (the card) ---------- */
  series: Object.assign({}, window.Z.series, { vote: { kicker: "PART 3 · VI BIRATE", label: "Imaš bolju ideju? Napiši je, možda se pojaviš u partu 3.", foot: "Svaki komentar = 1 KM bakšiša", follow: "Prati za part 3" } }),
  vote: {
    a: { tag: "A", main: "Digni cijenu na 20 KM", sub: "manje ljudi, više para" },
    b: { tag: "B", main: "Radi od 7 do ponoći", sub: "više ljudi, nema spavanja" },
  },
  recap: { kicker: "VI STE IZABRALI", a: { tag: "A", main: "Pozajmi još za mašinice" }, pct: "77 %" },
  /* the debt (script table): 5.000 → 5.500 → 5.490 → 5.464 → 5.444 → TREBA 544 KM/DAN → 5.644; PLAĆENO = paid ÷ (paid + remaining) */
  money: { d0: 5000, d1: 5500, haris: 5490, tips: 5464, split: [5454, 5444], need: 544, kamata: 5644 },

  /* ---------- cues ---------- */
  cues: (L) => {
    const c = {};
    /* 1. the glass recap over the garage at night; the narrator speaks at once */
    c.rec = 0; c.hud = 0.1; c.stamp = L.w("e2n1", "izabrali") - 0.04;
    c.recOut = L.s("e2n2") - 0.06;
    /* 2. behind the garages: the 3rd guy steps out of the dark, opens his coat (clippers inside), hands Tarik a box */
    c.dug500 = L.w("e2n2", "petsto") - 0.02;
    c.b3in = L.s("e2n2") - 0.02;
    c.open = L.w("e2n2", "od") - 0.08;
    c.give = L.w("e2n2", "lika") - 0.05;
    c.take = c.give + 0.32;
    /* 3. the basement: Tarik unboxing, the 3rd guy sinking into the broken sofa; bad guys 1 + 2 come down the stairs. The silent stare. */
    /* r2 (owner: "boring… not tense"): five shots, each ≥ 0.9 s: wide (unboxing, heavy steps off screen) → LOW ANGLE on the stairs (they
       come down, land: record stop + boom, the heartbeat starts) → close on both pairs of sunglasses (they look at the 3rd guy) → the 3rd
       guy close (shades slide down, he looks back) → wide: all three turn to Tarik → Tarik "…Investitoriii." */
    c.base = L.e("e2n2") + 0.1;                     // whip into the basement (wide)
    c.unbox = c.base + 0.08;
    c.lowA = c.base + 0.88;                         // the low angle on the stairs
    /* r3 (owner: "already too long, becoming boring"): the close on the two pairs of sunglasses is cut; they turn their heads to the
       3rd guy at the end of the low angle instead (c.gl), then his close (eyes already on them, only the shades drop), then the wide */
    c.land = c.lowA + 0.62;                         // they reach the bottom: MUSIC DEAD STOP (record stop), boom
    c.desc = c.land - 1.1;                          // … heavy steps down the stairs (starts in the wide, off screen → on screen)
    c.gl = c.land;                                  // (in the low angle) both heads turn to the 3rd guy
    c.s3 = c.lowA + 1.2;                            // the 3rd guy close: the shades drop down his nose (his eyes are already on them)
    c.wide2 = c.s3 + 1.0;                           // the wide: the hold …
    /* r5 (owner: the bulb breaks "when they are watching between"): the pop is in the wide, while the three still look at each other */
    c.pop = c.wide2 + 0.12;
    c.turn = c.wide2 + 0.3;                         // … then all three turn slowly to Tarik (0.5 s)
    c.tk = L.s("e2t1") - 0.06;                      // Tarik's face: "…Investitoriii." (tiny shrug)
    c.hb = c.land + 0.1;                          // the heartbeat under the stare
    c.shrug = L.s("e2t1") + 0.1;
    /* r4 (owner: "make the lightbulb break/explode from the tension in the room" while Tarik says his line): ONE pop on the long "…iii",
       one brief light dip (never a strobe); from here on the bulb stays broken (the basement's bulb state "broken") */
    /* 5. three days: night (window), the phone light, the eye bags, the cans, DAN 1 → 4; the teddy fade; the old trimmer in the bin */
    c.night = L.s("e2n3") - 0.12;
    c.can = [L.w("e2n3", "Prošla"), L.w("e2n3", "tri"), L.w("e2n3", "dana"), L.w("e2n3", "dana") + 0.3];
    c.day = L.w("e2n3", "Prošla") + 0.05; c.dayEnd = L.w("e2n3", "dana") + 0.35;
    c.tut = L.w("e2n3", "Gledao") - 0.1;             // the teddy in the chair, he practises (the new clippers)
    c.tfade = L.w("e2n3", "YouTubeu");                // the teddy's shag turns into a fade
    c.toss = L.w("e2n3", "spavao") - 0.05;          // the old ep1 trimmer flies into the bin …
    c.binIn = c.toss + 0.42;
    c.nod = L.e("e2n3") + 0.08;                     // … one nod at the teddy
    /* 6. Haris in the doorway in a cap; cap off: ep1's stripe; "Popravi ovo. I ne pričaj." */
    c.har = L.s("e2h1") - 0.14;
    c.cap = L.w("e2h1", "ovo") - 0.22;
    c.cut0 = L.e("e2h1") + 0.1;                     // whip into the cut: the new clippers, two passes, the fade (the middle stays EMPTY)
    c.pass = [c.cut0 + 0.18, c.cut0 + 0.56];
    c.fadeOn = c.cut0 + 0.92;
    /* r2 the GTA beat (owner): a game-style "apply" fantasy: the middle grows back … snap back to reality: still empty */
    c.gta0 = c.fadeOn + 0.15;                       // close on Haris's head: the game card slides up, the cursor sits on "VRATI KOSU"
    /* r4 (owner: "remove the hair-filling-the-middle part … not connected at all"): no fantasy, no growth, no tint, no flash. The cut is
       done → "GOTOVO ✓" pops (game sound) → Haris looks up at the middle: still EMPTY → the music stops (c.snap = his realisation) */
    c.gok = c.gta0 + 0.12;                          // "GOTOVO ✓" pops
    c.snap = c.gok + 0.7;                           // he realises: the middle is empty (music stops, record scratch)
    c.mir = c.snap + 0.16;                          // eyes + head down into the propped mirror
    c.h3s = L.s("e2h3"); c.t3s = L.s("e2t3");   // music: stops on the snap, back on Tarik's deadpan, stops again for the mirror verdict
    /* 7. the mirror (music stopped): "…Brate." then ~0.4 s to the camera */
    /* r5: "Gdje si učio šišat?": the music stops as he looks down into the mirror (0.45 s), holds, then head + eyes turn to TARIK
       (0.3 s) and he asks him (owner: he looked bottom-left while talking) */
    c.h2d = L.s("e2h2") - 0.12;   // r6: the cut back to Haris; he already looks at Tarik (no look-down, no hold)
    c.h2m = c.h2d - 0.04;
    /* 8. "YouTube." the first earned smirk; Haris pays (−10) */
    c.t2s = L.s("e2t2"); c.t2 = L.s("e2t2") - 0.08;
    c.pay = L.e("e2t2") + 0.06; c.paid = c.pay + 0.5;   // r2: Haris's hand + the note only come AFTER the line (no early frame)
    /* 9. the BAKŠIŠ jar: 26 coins, tiny dings; the bar fills (−26) */
    c.jar = L.s("e2n4") - 0.12;
    c.coin0 = L.w("e2n4", "Ljudi") + 0.05;   /* r10: on the first word, as "raja" was */
    c.coin1 = L.w("e2n4", "maraka") + 0.2;
    c.coins = Array.from({ length: 26 }, (_, i) => c.coin0 + (c.coin1 - c.coin0) * Math.pow(i / 25, 0.9));
    c.coinsLand = c.coins.map((x) => x + 0.28);
    c.dings = c.coinsLand.filter((_, i) => i % 2 === 0);
    /* 10. the 3-way split-screen timelapse: the phone buzzes in every panel; +10, +10, "Platit ću ti sutra." (+0) */
    c.split = L.s("e2n5") - 0.06;
    c.p1 = c.split; c.p2 = L.w("e2n5", "telefon") - 0.3; c.p3 = L.s("e2c3") - 0.45;
    c.plus1 = L.w("e2n5", "frizuru") + 0.15; c.plus2 = L.w("e2n5", "stao") + 0.05;
    c.leave = L.e("e2c3") + 0.02; c.zero = c.leave + 0.18;
    c.phBuzz = [c.p1 + 0.3, c.p2 + 0.3, c.p3 + 0.3];
    /* 11. "Po deset maraka…": TREBA 544 KM / DAN, his face drops */
    c.needSw = L.w("e2n6", "trebaš") - 0.04; c.need = c.needSw - 0.3; c.drop = L.w("e2n6", "pedeset") - 0.05; c.zad = L.w("e2n6", "zadužio") - 0.05;   // the panels stay through "Po deset maraka" (the +0 reads)
    /* 12. the 3rd guy at the bottom of the stairs: "Petsto. Vraćaš sedamsto." the bar goes BACK */
    c.b3 = L.s("e2b3") - 0.16; c.dugSw = L.s("e2b3") + 0.05; c.vrac = L.w("e2b3", "Vraćaš") - 0.12; c.kam = L.w("e2b3", "sedamsto") - 0.02;
    /* 13. the CTA starts on Tarik's face, the glass card swipes in on "Šta" */
    c.ctaF = L.s("e2cta") - 0.08;
    c.cta = L.w("e2cta", "Šta") - 0.06;
    c.optA = L.w("e2cta", "Digni"); c.optB = L.w("e2cta", 20);
    c.filmEnd = L.e("e2cta") + 0.6; c.brand = c.filmEnd; c.endCard = c.cta;
    c.whooshes = [c.base, c.night, c.har, c.cut0, c.jar, c.need, c.b3, c.lowA, c.gta0];
    /* r4 (owner: "the step sound hits only once"): one heavy boot per visible step, on the lead guy's foot-down (his hop reaches 0 at
       u = k/5 of the descent, desc → land − 0.04 = 1.06 s); the 5th foot-down is the landing (record stop + boom + thud) */
    [1, 2, 3, 4].forEach((k) => { c["st" + k] = c.desc + k * 0.212; });
    c.b3steps = [c.b3 - 0.1, c.b3 + 0.18];
    return c;
  },

  /* ---------- sfx: [cue, file, offset (s), volume, peak, maxDur]  r2 (owner: "more sound effects, stronger, easier to notice"): about 2–3× the
     v1 levels, plus new real sounds (assets/sfx/dl/CREDITS.md: stamp, stairs, heartbeat, drone, boom, game coin-up, till). The voice keeps ≥ 8 dB. ---------- */
  sfx: [
    /* 1. the recap SLAMS on (stamp + low boom + the screen shake), the 77 % stamp hits on "izabrali" */
    ["rec", "assets/sfx/dl/stamp.wav", 0.03, 0.55, 0, 0.6],
    ["rec", "assets/sfx/dl/boom.wav", 0.08, 0.15, 0, 1.2],
    ["stamp", "assets/sfx/dl/stamp.wav", 0.05, 0.6, 0, 0.6],
    ["stamp", "assets/sfx/dl/punch-k2.wav", 0.06, 0.28, 0, 0.35],
    ["recOut", "whoosh-short.mp3", 0, 0.18, 0],
    ["dug500", "wrong.wav", 0, 0.12, 0, 0.5],
    ["open", "flap-light.wav", 0, 0.22, 0, 0.4],
    ["open", "chime.mp3", 0.12, 0.12, 0, 0.6],
    ["take", "flap-short.wav", 0, 0.16, 0, 0.3],
    /* 3. the stare: unboxing, heavy boots on the stairs, the record stop + boom on the landing, the heartbeat + a low drone in the silence */
    ["unbox", "tear-short.mp3", 0, 0.16, 0, 0.5],
    /* r4: four single boots (cut from the CC0 stairs recording, two takes, two pitched down), each a little different in level + pitch */
    ["st1", "assets/sfx/dl/step-c.wav", -0.03, 0.7, 0, 0.24],
    ["st2", "assets/sfx/dl/step-b.wav", -0.03, 0.95, 0, 0.24],
    ["st3", "assets/sfx/dl/step-a.wav", -0.03, 0.8, 0, 0.24],
    ["st4", "assets/sfx/dl/step-d.wav", -0.03, 1.0, 0, 0.24],
    ["land", "assets/sfx/dl/rec-scratch.mp3", -0.25, 0.3, 0, 0.6],
    ["land", "assets/sfx/dl/boom.wav", 0.02, 0.3, 0, 1.6],
    ["land", "thud.wav", 0, 0.3, 0],
    ["land", "assets/sfx/dl/drone.wav", 0.05, 0.09, 0, "night"],
    ["hb", "assets/sfx/dl/heartbeat-fast.wav", 0, 0.42, 0, "tk"],
    ["gl", "flap-light.wav", 0.25, 0.1, 0, 0.3],
    ["s3", "scrape.wav", 0.12, 0.12, 0, 0.3],
    ["turn", "scrape.wav", 0, 0.14, 0, 0.3],
    /* r4: the bulb: a short electric fizz, then the glass pops */
    ["pop", "buzz-0.25.wav", -0.2, 0.1, 0, 0.22],
    ["pop", "assets/sfx/dl/glass-crack.mp3", 0, 0.26, 0, 0.65],
    /* 5. the night: the mugs clink down, DAN ticks, the practice buzz, the old trimmer in the bin */
    ["day", "tick.wav", 0, 0.14, 0],
    ["tfade", "buzz-0.42.wav", 0, 0.16, 0],
    ["tut", "buzz-0.42.wav", 0.1, 0.16, 0],
    ["binIn", "assets/sfx/dl/smash.mp3", 0, 0.16, 0, 0.4],
    /* 6. Haris: cap off, the clippers on, the passes; the GTA fantasy (key, coin-up, sparkle) and the snap back (record scratch) */
    ["cap", "flap-light.wav", 0, 0.16, 0, 0.4],
    ["cut0", "clipper-on.wav", 0, 0.3, 0, 1.0],
    ["cut0", "clipper.mp3", 0.15, 0.14, 0, "fadeOn"],   // the clippers buzz through both passes
    ["fadeOn", "sparkle.mp3", 0, 0.1, 0, 0.6],
    ["gok", "assets/sfx/dl/game-coinup.wav", 0, 0.3, 0, 0.9],   // r4: "GOTOVO ✓" (the growth + sparkles are gone)
    ["snap", "assets/sfx/dl/rec-scratch.mp3", -0.2, 0.34, 0, 0.6],
    /* 8. Haris pays: the till */
    ["paid", "assets/sfx/dl/till.wav", 0, 0.24, 0, 1.2],
    /* 10. the split screen */
    ["plus1", "assets/sfx/dl/bell-ding.wav", 0, 0.14, 0, 0.5],
    ["plus2", "assets/sfx/dl/bell-ding.wav", 0, 0.14, 0, 0.5],
    ["zero", "wrong.wav", 0, 0.18, 0, 0.5],
    ["zero", "assets/sfx/dl/punch-k3.wav", 0, 0.12, 0, 0.3],
    /* 11–12. TREBA, the kamata */
    ["needSw", "thud.wav", 0, 0.28, 0],
    ["drop", "whoosh-rev.wav", 0, 0.1, 0, 0.5],
    ["zad", "assets/sfx/dl/heartbeat-fast.wav", 0, 0.22, 0, 0.9],
    ["kam", "impact-bass-1.mp3", 0, 0.15, 0, 0.9],
    ["kam", "assets/sfx/dl/boom.wav", 0, 0.1, 0, 1.2],
    ["kam", "wrong.wav", 0.05, 0.1, 0, 0.5],
    ["cta", "whoosh-short.mp3", 0, 0.22, 0.16],
    ["cta", "thud.wav", 0.16, 0.2, 0],
  ],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.16, 0.0], ["b3steps", "thud.wav", 0.18, 0.0], ["dings", "ting.wav", 0.07, 0.0], ["phBuzz", "buzz-0.42.wav", 0.14, 0.0], ["can", "ting.wav", 0.09, 0.0], ["can", "thud.wav", 0.1, 0.0]],
});

/* ================================================================ PART 2: THE PICTURE (browser only) ================================================================
   Sets: garage (night: the recap glass, the investor), basement (the stare · the night montage · Haris · the jar · TREBA · the kamata · the card).
   The 3-way split-screen timelapse is screen-fixed (DOM panels over the world, posed by a frame hook, like ep1's insert). */
window.Z.picture = function (W) {
  const { c, LS, LE, E, sm, eo, eb, e3, lin, inW, clamp, lerp, f1, blink, setA, setT, setO, cam, mixC, drift, jolt, face, whipIn, whipOut, mover, zArm, drawArm, shoulder, svgAt, rect, circ, ell, path, line, PROP, S } = W;
  const { LOOK, BG, BG3 } = window.CAST, X = W.SETX.basement;
  const byId = W.byId, M = window.Z.money;
  const SMO = (x) => x * x * (3 - 2 * x);
  const K = 1.25, PANEL = { chX: 330, tX: 560 }; PANEL.cx = PANEL.chX * K; PANEL.headY = (490 - 432 + 70 + 20) * K;   // the split-screen panels (local 864 × 512, shown at 1.25×)
  const g = (id, x, y, body, s = 1, r = 0) => `<g id="${id}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${body}</g>`;
  const once = (t, t0, d) => (t >= t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0);

  /* ---------------- GARAGE (night) ---------------- */
  const GT = { x: -190, y: 640 }, G3 = { x: 160, y: 650 };
  const garage = ["garage", {
    who: P2.el("gTar", LOOK.tarik, GT.x, GT.y) + BG3.el("g3", G3.x, G3.y) +
      svgAt(-800, -400, 1600, 1200, `${zArm("gtA", LOOK.tarik.shirt, S.b, 30)}${zArm("gtB", LOOK.tarik.shirt, S.b, 30)}<g id="gBox">${PROP.box()}</g>`),
  }];

  /* ---------------- BASEMENT ---------------- */
  const kid = (() => { let s = P2.svg("kid", LOOK.tarikKid);   // ep1's 8. razred photo (shocked at his own cut), crooked + cracked for good
    return s.replace('class="mS"', 'class="mS" style="display:none"').replace('<g class="browN"', '<g class="browN" style="display:none"').replace('<g class="browU" opacity="0"', '<g class="browU" transform="translate(0 -5)"')
      .replace('<g class="eyesO">', '<g class="eyesO" transform="translate(-19.2 -25.4) scale(1.24)">').replace('<g class="mT" opacity="0">', '<g class="mT" transform="translate(-36 -82) scale(1.45 1.57)">'); })();
  const BG1 = { x: 330, y: 650 }, BG2 = { x: 545, y: 650 }, B3D = { x: 640, y: 650 };
  const SX = X.SOFA.SX, SAG = X.SOFA.sagAt(1);
  const TS = { x: X.TAR.x, y: 640, sit: 70 };                         // Tarik on the sofa (the night)
  const TK = { x: -40, y: 640 };                                      // Tarik kneeling behind the coffee table (unboxing)
  const HC = { x: X.CHAIR.x, y: 640, sit: 70 };                       // the client chair
  const TH = { x: X.STAND.x, y: 640 };                                // Tarik standing beside it
  const HD = { x: 470, y: 640 };                                      // Haris in the doorway
  const B3SIT = 290;                                                  // the 3rd guy's upper body drops onto the seat (his coat folded: hip at local ~500)
  const TOOL = X.TOOLS, MIR = { x: TOOL.x + 18, y: TOOL.top - 80 }, JAR = { x: TOOL.x + 86, y: TOOL.top };
  /* r3 (owner: the 3rd guy stood stiff in front of the sofa): he SITS, sunk into the broken middle, legs CROSSED: the left leg's knee up,
     its shin down to the floor; the right leg over it (thigh from the hip up onto the left knee, the shin hanging out to the left, a
     pointed shoe). World points (Z 1000, drawn in front of the seat front). B3K = his crossed knee (his left hand rests on it),
     B3R = his right hand on the backrest. */
  const B3K = { x: SX - 22, y: 484 }, B3R = { x: SX + 215, y: 394 };
  const PNT = "#141416", PNT2 = "#1E1E22", SHOE = "#0A0A0B";
  const leg = (d, w, col) => `<path d="${d}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  const shinsB3 = `<g id="b3Shins">` +
    /* the bottom (left) leg: hip → knee up high → shin down to the floor, the shoe pointing out */
    leg(`M${SX - 26} 606 L${SX - 44} 512`, 40, PNT) + leg(`M${SX - 44} 512 L${SX - 54} 668`, 30, PNT) +
    path(`M${SX - 68} 662 Q${SX - 106} 666 ${SX - 114} 680 L${SX - 42} 680 L${SX - 40} 660Z`, SHOE) +
    /* the top (right) leg: hip → over the left knee → the shin hanging out to the left, the foot raised */
    leg(`M${SX + 24} 608 Q${SX + 6} 520 ${B3K.x} ${B3K.y}`, 42, PNT2) + leg(`M${B3K.x} ${B3K.y} L${SX - 130} 540`, 30, PNT2) +
    path(`M${SX - 122} 526 Q${SX - 170} 530 ${SX - 186} 550 Q${SX - 160} 560 ${SX - 124} 556Z`, SHOE) +
    path(`M${SX + 8} 540 Q${SX - 10} 506 ${B3K.x - 6} ${B3K.y - 12}`, "none", 'stroke="rgba(255,255,255,.06)" stroke-width="5" stroke-linecap="round"') + `</g>`;
  /* r3 (owner: "Tarik has no legs" on the sofa at night): his own seated legs in front of the seat (knees up, shins, shoes) */
  const shinsTS = `<g id="tsShins" opacity="0">${[-1, 1].map((sx) => { const kx = TS.x + sx * 26; return leg(`M${kx} 590 L${kx + sx * 4} 684`, 32, LOOK.tarikZ.pants) + ell(kx, 588, 22, 16, LOOK.tarikZ.pants) + ell(kx + sx * 10, 692, 24, 11, "#1c1c1c"); }).join("")}</g>`;
  const night = `<g id="winNight" opacity="0">${rect(X.WIN.x0, X.WIN.y0, X.WIN.x1 - X.WIN.x0, X.WIN.y1 - X.WIN.y0, "#1B2140")}${circ(X.WIN.x0 + 260, X.WIN.y0 + 40, 18, "#EFE9CF")}${circ(X.WIN.x0 + 268, X.WIN.y0 + 34, 16, "#1B2140")}${circ(X.WIN.x0 + 60, X.WIN.y0 + 30, 3, "#E9E6D8")}${circ(X.WIN.x0 + 150, X.WIN.y0 + 60, 3, "#E9E6D8")}${path(`M${X.WIN.x0} ${X.WIN.y1 - 34} Q${X.WIN.x0 + 80} ${X.WIN.y1 - 56} ${X.WIN.x0 + 170} ${X.WIN.y1 - 44} Q${X.WIN.x0 + 260} ${X.WIN.y1 - 60} ${X.WIN.x1} ${X.WIN.y1 - 40} V${X.WIN.y1} H${X.WIN.x0}Z`, "#1F3A2A")}</g>`;
  /* r2 (owner: the energy cans "feel bad"): empty coffee mugs pile up instead (the 4th stacked on the 2nd) */
  const MUG = [[-440, 662, 0], [-388, 662, 0], [-334, 662, 0], [-386, 617, -4]];
  const cans = ["#E8742E", "#2A6FDB", "#F2EFE6", "#C8343B"].map((col, i) => `<g id="can${i}" opacity="0" transform="translate(${MUG[i][0]} ${MUG[i][1]}) rotate(${MUG[i][2]})">${PROP.mug(col)}</g>`).join("");
  const tableItems = `<g id="tbBox" transform="translate(-250 662)">${PROP.box()}</g>${cans}`;
  /* Tarik's arms at the table (the new clippers out of the box) */
  const kneelArms = svgAt(-600, 0, 1200, 900, `${zArm("tkA", LOOK.tarik.shirt, S.b, 30)}<g id="tkClip">${PROP.clippers()}</g>${zArm("tkB", LOOK.tarik.shirt, S.b, 30)}`);
  /* Tarik on the sofa with the phone (the night) */
  const phoneArms = svgAt(-700, 0, 1200, 800, `${zArm("tpL", LOOK.tarik.shirt, S.b, 30)}${zArm("tpR", LOOK.tarik.shirt, S.b, 30)}<g id="tpPh">${rect(-34, -56, 68, 112, "#141414", 10)}${rect(-28, -50, 56, 100, "#CFE6FF", 6)}${rect(-22, -38, 44, 28, "#5A6270", 4)}${path("M-5 -30 L7 -24 L-5 -18Z", "#fff")}${rect(-22, -4, 44, 5, "#9AA3AE", 2)}${rect(-22, 6, 30, 5, "#9AA3AE", 2)}</g>`);
  /* the standing barber's arms: thA = the cutting arm (towards the chair) with the new clippers; thB = the other arm (the old trimmer,
     the note); the cap / note / bits */
  const standArms = svgAt(-500, 0, 1300, 900, `${zArm("thA", LOOK.tarik.shirt, S.b, 30)}<g id="clipH">${PROP.clippers()}</g><g id="hairBits" opacity="0">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<g id="hb${i}">${ell(0, 0, 12, 6, LOOK.haris.hairC)}</g>`).join("")}</g>` +
    `${zArm("thB", LOOK.tarik.shirt, S.b, 30)}<g id="oldTrim">${PROP.trimmer()}</g>${zArm("hpA", LOOK.haris.shirt, S.a, 28)}<g id="noteG">${PROP.note10()}</g>`);
  const teddy = svgAt(-300, 0, 700, 800, `<g id="tdG">${g("td", HC.x, 568, PROP.teddy({ id: "tdH" }), 0.5)}</g>`);
  /* the cap (Haris in the doorway) + his arm taking it off */
  const capSvg = svgAt(-200, -400, 1200, 1300, `${zArm("hcA", LOOK.haris.shirt, S.a, 28)}<g id="capG"><path d="M-62 8 Q-64 -52 0 -56 Q64 -52 62 8Z" fill="#C8343B"/><path d="M-62 8 Q0 -2 62 8 L64 18 Q0 8 -64 18Z" fill="#A82A30"/><path d="M40 10 Q96 8 112 22 Q80 30 40 24Z" fill="#A82A30"/>${circ(0, -56, 7, "#A82A30")}</g>`);
  /* falling coins (the jar close-up): 26 coins in the tools layer */
  const fall = Array.from({ length: 26 }, (_, i) => `<g id="fc${i}" opacity="0">${PROP.coin(i)}</g>`).join("");
  const basement = ["basement", {
    shop: ["chair", "tools"], shopOn: (t) => t >= c.tut, tableOn: (t) => t < c.tut,
    toolsOn: (t) => t >= c.har, toolsFront: fall,
    tableItems,
    doorClip: true,
    door: BG.el("bg2", "bad2", BG2.x, BG2.y) + BG.el("bg1", "bad1", BG1.x, BG1.y) + P2.el("harD", LOOK.haris, HD.x, HD.y) + capSvg + BG3.el("b3d", B3D.x, B3D.y),
    window: night,
    photo: `<g transform="translate(${X.PHOTO.x - 150} ${X.PHOTO.y - 150}) scale(1.85)">${kid}</g>`,
    sofa: "broken",
    sofaWho: BG3.el("b3s", SX, 640) + P2.el("tarS", LOOK.tarikZ, TS.x, TS.y),
    shins: shinsB3 + shinsTS,
    sofaArms: phoneArms,
    chairWho: P2.el("har", LOOK.haris, HC.x, HC.y) + P2.el("harF", LOOK.harisF, HC.x, HC.y) + teddy,
    chairShins: [-1, 1].map((sx) => { const x0 = HC.x + (sx < 0 ? -36 : 6); return rect(x0, 552, 30, 84, LOOK.haris.pants, 12) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); }).join(""),
    sheet: W.SETX.sheetSvg(HC.x, HC.y - 432 + HC.sit + 180),
    standWho: P2.el("tarH", LOOK.tarikZ, TH.x, TH.y) + standArms,
    front: P2.el("tarK", LOOK.tarik, TK.x, TK.y) + kneelArms,
  }];

  /* ================= the camera ================= */
  const SH = {
    /* garage */
    /* r2 (owner: the 3rd guy hidden behind the labels): framed lower so his whole head sits under the counter (head top ≥ ~420 px) */
    g0: cam(-10, 120, 1.5), g1: cam(40, 130, 1.6), g2: cam(-30, 110, 1.75),
    /* the stare (r2: wide · LOW ANGLE on the stairs (dutch tilt, feet low, push in) · both pairs of sunglasses · the 3rd guy · wide) */
    w1: cam(110, 210, 1.04), w2: cam(100, 190, 1.1),   // r5: w2 a little higher so the bulb (it pops here) sits clearly in frame
    lo: cam(450, 150, 1.32, -5), lo1: cam(445, 175, 1.5, -3.5),
    s3: face(SX, 640 - 860 + 110 + B3SIT + SAG, 2.6, 760),
    /* r4: Tarik's "…Investitoriii" now also frames the bare bulb above him (it bursts during the line): his head low, the bulb at the top */
    tk: face(TK.x, TK.y - 432 + 106, 2.6, 760),   // r5: back to the v3 face close (the bulb now pops in the stare wide)
    /* the night */
    n1: face(TS.x, TS.y - 432 + TS.sit + 106 + SAG, 2.3, 760), n1b: face(TS.x, TS.y - 432 + TS.sit + 106 + SAG, 2.6, 760),
    n2: cam(150, 300, 1.9), n3: cam(220, 330, 1.75),
    /* Haris */
    door: face(HD.x, HD.y - 432 + 106, 2.25, 760), door1: face(HD.x, HD.y - 432 + 106, 2.45, 760),
    cut: cam(150, 330, 2.05),
    /* r2 the GTA beat: close on Haris's head (the gap in the middle of the fade), then Tarik deadpan */
    gta: face(HC.x, HC.y - 432 + HC.sit + 106, 3.1, 720), gta1: face(HC.x, HC.y - 432 + HC.sit + 106, 3.5, 720),
    t3: face(TH.x, TH.y - 432 + 106, 2.5, 780), t3b: face(TH.x, TH.y - 432 + 106, 2.75, 780),
    mir: cam(-60, 330, 2.35), mir1: cam(-30, 320, 2.7),
    t2: face(TH.x, TH.y - 432 + 106, 2.7, 760), pay: cam(170, 320, 2.0),
    /* the jar */
    jar: cam(JAR.x, JAR.y - 80, 3.3), jar1: cam(JAR.x, JAR.y - 76, 3.6),
    /* TREBA · the kamata · the card */
    nd: face(TH.x, TH.y - 432 + 106, 2.45, 760), nd1: face(TH.x, TH.y - 432 + 106, 2.75, 760),
    b3: face(B3D.x, B3D.y - 860 + 110, 2.1, 860), b3w: cam(470, 60, 1.5),   // r2: his head well under the bubble + the counter
    cf: face(TH.x, TH.y - 432 + 106, 2.6, 760), cta: cam(250, 260, 1.5),
  };
  const sharp = [[c.lowA - 0.02, c.lowA + 0.2], [c.gta0 - 0.02, c.gta0 + 0.2], [c.h3s - 0.08, c.h3s + 0.16], [c.t3s - 0.08, c.t3s + 0.16], [c.h2d - 0.08, c.h2d + 0.16],
    [c.s3 - 0.02, c.s3 + 0.2], [c.wide2 - 0.02, c.wide2 + 0.2], [c.t2 - 0.02, c.t2 + 0.2], [c.mir - 0.02, c.mir + 0.24], [c.ctaF - 0.02, c.ctaF + 0.2]];
  function shot(t) {
    const W_ = mover(t);
    if (t < c.base) {
      let C0 = mixC(SH.g0, Object.assign({}, SH.g0, { z: SH.g0.z + 20 }), sm(0, c.open, t));
      if (t >= c.open - 0.05) C0 = W_(C0, SH.g1, c.open - 0.05, 0.3, eo);
      if (t >= c.give - 0.05) C0 = W_(SH.g1, SH.g2, c.give - 0.05, 0.3, eo);
      return { s: "garage", C: whipOut(drift(C0, t, 0.3), t, c.base, 1, 520) };
    }
    if (t < c.night) {
      let C0 = whipIn(mixC(SH.w1, Object.assign({}, SH.w1, { z: SH.w1.z + 15 }), sm(c.base, c.lowA, t)), t, c.base, 1, 420);
      if (t >= c.lowA) C0 = mixC(SH.lo, SH.lo1, sm(c.lowA, c.s3, t));             // r2: the low angle on the stairs (they come down)
      if (t >= c.s3) C0 = mixC(SH.s3, Object.assign({}, SH.s3, { z: SH.s3.z + 14 }), sm(c.s3, c.wide2, t));   // a cut (held ≥ 1 s)
      if (t >= c.wide2) C0 = mixC(SH.w2, Object.assign({}, SH.w2, { z: SH.w2.z + 25 }), sm(c.wide2, c.night, t));   // r6: the wide holds through "…Investitori." (no punch-in)
      C0 = jolt(C0, t, c.land, 0.5);
      return { s: "basement", C: whipOut(t >= c.lowA ? C0 : drift(C0, t, 0.25), t, c.night, 1, 520) };
    }
    if (t < c.har) {
      let C0 = whipIn(mixC(SH.n1, SH.n1b, sm(c.night, c.tut, t)), t, c.night, 1, 420);
      if (t >= c.tut) C0 = mixC(SH.n2, Object.assign({}, SH.n2, { z: SH.n2.z + 15 }), sm(c.tut, c.toss, t));
      if (t >= c.toss - 0.1) C0 = W_(SH.n2, SH.n3, c.toss - 0.1, 0.45, SMO);
      return { s: "basement", C: whipOut(C0, t, c.har, 1, 520) };          // no idle drift at night (still frames, steady light)
    }
    if (t < c.jar) {
      let C0 = whipIn(mixC(SH.door, SH.door1, sm(c.har, c.cut0, t)), t, c.har, 1, 420);
      if (t >= c.cut0 - 0.16) C0 = whipIn(SH.cut, t, c.cut0, 1, 420);
      if (t >= c.gta0) C0 = mixC(SH.gta, SH.gta1, sm(c.gta0, c.h3s, t));                       // r2: the game fantasy + the snap, on his head
      if (t >= c.h3s - 0.06) C0 = mixC(SH.mir, Object.assign({}, SH.mir, { z: SH.mir.z + 18 }), sm(c.h3s, c.t3s, t));   // "A sredina?" in the mirror
      if (t >= c.t3s - 0.06) C0 = mixC(SH.t3, SH.t3b, sm(c.t3s, c.h2d, t));               // Tarik, deadpan: "nije ti ovo GTA"
      if (t >= c.h2d - 0.06) C0 = mixC(SH.mir, SH.mir1, sm(c.h2d, LE("e2h2"), t));             // r5: the mirror look, then the question
      if (t >= c.t2) C0 = SH.t2;
      if (t >= c.pay) C0 = W_(SH.t2, SH.pay, c.pay, 0.3, eo);
      C0 = jolt(jolt(C0, t, c.fadeOn, 0.3), t, c.snap, 0.6, 0.3);   // r4: a small jolt on the record scratch (no snap-back from a fantasy any more)
      return { s: "basement", C: whipOut(drift(C0, t, t >= c.gta0 && t < c.t2 ? 0.05 : 0.25), t, c.jar, 1, 520) };
    }
    if (t < c.need - 0.22) {   // r5: as the split panels slide out (need − 0.22 → need) the TREBA shot is already underneath (the jar no longer flashes between them)
      const C0 = whipIn(mixC(SH.jar, SH.jar1, sm(c.jar, c.coin1 + 0.4, t)), t, c.jar, 1, 420);
      return { s: "basement", C: C0 };                                     // (from c.split the panels cover the frame)
    }
    if (t < c.b3) {
      const C0 = mixC(SH.nd, SH.nd1, sm(c.need, c.b3, t));
      return { s: "basement", C: whipOut(drift(C0, t, 0.2), t, c.b3, 1, 520) };
    }
    if (t < c.ctaF) {
      let C0 = whipIn(SH.b3, t, c.b3, 1, 420);
      if (t >= c.vrac) C0 = W_(SH.b3, SH.b3w, c.vrac, 0.4, eo);
      C0 = jolt(C0, t, c.kam, 1.0, 0.4);
      return { s: "basement", C: drift(C0, t, 0.2) };
    }
    let C0 = mixC(SH.cf, Object.assign({}, SH.cf, { z: SH.cf.z + 12 }), sm(c.ctaF, c.cta, t));
    if (t >= c.cta) C0 = W_(C0, SH.cta, c.cta, 1.2, (x) => x * (2 - x));
    return { s: "basement", C: drift(C0, t, 0.25) };
  }

  /* ================= the poses ================= */
  function poseGarage(t) {
    /* Tarik waits in the lamp light (nervous); the 3rd guy steps out of the dark, opens his coat like a watch dealer, holds out a box */
    const tg = { bob: 1.2 * Math.sin(t * 2), head: 1.2 * Math.sin(t * 1.4), blink: blink(t, 0.4), look: 6, lookY: -6, mood: "nervous", noL: 1, noR: 1 };
    if (t >= c.open + 0.1) Object.assign(tg, { mood: "hopeful", look: 7, lookY: -2, wide: 1.1 });
    if (t >= c.take) Object.assign(tg, { mood: "nervous", look: 6, lookY: -8, sweat: E(c.take, c.take + 0.8, t, lin) });
    P2.pose(byId("gTar"), tg);
    const inn = E(c.b3in, c.b3in + 0.45, t, eo), op = E(c.open, c.open + 0.32, t, eb) * (1 - E(c.give - 0.1, c.give + 0.3, t, eo));   // r4: the coat closes fully as he hands the box over (the lining goes with it)
    const st = { x: 260 * (1 - inn), bob: 1.2 * Math.sin(t * 1.7), open: op, head: -4 + 1.2 * Math.sin(t * 1.1), look: -4, pick: 8 * Math.sin(t * 5), legL: inn < 1 ? 12 * Math.sin(t * 14) : 0, legR: inn < 1 ? -12 * Math.sin(t * 14) : 0 };
    const gv = E(c.give - 0.1, c.give + 0.15, t, eo), tk = E(c.take - 0.12, c.take + 0.2, t, eo);
    if (t >= c.give - 0.1) st.handL = [lerp(150 - 150 * op, -40, gv), lerp(330, 470, gv)];   // his left hand brings the box out to Tarik
    BG3.pose(byId("g3"), st);
    /* the box: in his hand (local → world: box at x G3.x − 150, y G3.y − 860), then in Tarik's two hands */
    const HB = st.handL ? [G3.x - 150 + st.x + st.handL[0], G3.y - 860 + st.handL[1] - (st.bob || 0)] : null;
    const TB = [GT.x + 70, GT.y - 432 + 300];
    setO("gBox", t >= c.give - 0.02 ? 1 : 0);
    const B = HB ? [lerp(HB[0], TB[0], tk), lerp(HB[1] + 30, TB[1], tk)] : TB;
    setT("gBox", `translate(${f1(B[0])} ${f1(B[1] + 30)}) scale(0.8)`);
    const tL = shoulder(GT.x, GT.y, 1, tg, 0), tR = shoulder(GT.x, GT.y, 1, tg, 1), hold = t >= c.take - 0.12;
    drawArm("gtA", tL, [B[0] - 50, B[1] + 6], 0, { off: !hold, need: 130, reach: 124 });
    drawArm("gtB", tR, [B[0] + 54, B[1] + 6], 1, { off: !hold, need: 130, reach: 124 });
    if (!hold) { setO("gtA", 0); setO("gtB", 0); }
    P2.pose(byId("gTar"), Object.assign(tg, { noL: hold ? 1 : 0, noR: hold ? 1 : 0 }));
  }

  function poseBasement(t, C0) {
    W.SETX.poseTV(t);
    if (C0) W.SETX.poseDoorClip(C0);                                     // r3: the doorway clip follows the camera (nobody shows over the wall)
    W.SETX.poseBulb(t, { state: "breaks", at: c.pop });                 // r5: the bulb bursts in the stare (they look at each other) and stays broken for the rest of ep2
    W.SETX.posePhoto(t, { tilt: -10, crack: -10 });                     // ep1: crooked + cracked, for good
    /* r5 (owner: a glitched frame at 00:09, a 2nd Tarik on the sofa + the night window in the "Investitori" shot): every scene's people /
       props switch on exactly at the cut into their shot (they used to start 0.05–0.2 s early, inside the previous shot) */
    const isNight = inW(t, c.night, c.har);
    setO("winNight", isNight ? 1 : 0);
    const stare = inW(t, c.base - 0.1, c.night);

    /* ---- the doorway: bad guys 1 + 2 come down the stairs, the stare ---- */
    const dk = (d) => E(c.desc + d, c.land + d - 0.04, t, lin);
    [["bg1", 0, 0], ["bg2", 0.1, 1]].forEach(([id, d, k]) => {
      const u = dk(d), stepping = u > 0 && u < 1, hop = stepping ? Math.abs(Math.sin(u * Math.PI * 5)) : 0;   // r2: five heavy steps
      const lk = E(c.gl + 0.08 + d, c.gl + 0.4 + d, t, SMO), tn = E(c.turn + 0.1 * k, c.turn + 0.5 + 0.1 * k, t, SMO);   // r3: they look at the 3rd guy at the end of the low angle
      BG.pose(byId(id), { on: stare, tt: t + k, x: 170 * (1 - u), y: -276 * (1 - u) - 14 * hop, bob: 1.5 * Math.sin(t * 1.8 + k), legL: stepping ? 16 * Math.sin(u * Math.PI * 5) : 0, legR: stepping ? -16 * Math.sin(u * Math.PI * 5) : 0,
        head: lerp(-7 * lk, k ? 6 : 8, tn) + (k ? 2 * once(t, c.wide2, 0.5) : 0), headX: lerp(-12 * lk, -6, tn), headY: 10 * tn, browUp: 6 * lk * (1 - tn) + (k ? 0 : 3 * tn), lean: -3 * tn });
    });
    /* the 3rd guy on the broken sofa: he drops in (a sink + the spring), keeps sinking; the shades slide down for the look */
    const sink = E(c.base, c.base + 0.3, t, eb) * 0 + 34 * E(c.base, c.night, t, (x) => Math.sqrt(x));
    /* r3 (owner: "eyes already there, just the sunglasses drop"): his eyes are on the two from the start (behind the shades); only the
       shades slide down. r3 (owner: "what is this pose"): SEATED, slouched back in the broken sofa, his right arm along the backrest,
       the left hand on his crossed knee, the coat open over the lap (coat 0.52), legs crossed (shinsB3). */
    const pk = E(c.s3 + 0.1, c.s3 + 0.38, t, SMO), lk3 = 1, tn3 = E(c.turn + 0.05, c.turn + 0.55, t, SMO);
    const b3sit = B3SIT + SAG + sink;
    BG3.pose(byId("b3s"), { on: stare, sit: b3sit, coat: 0.52, lean: 4, bob: 0.8 * Math.sin(t * 1.6), head: lerp(-2 + 4 * lk3, -8, tn3), headX: lerp(6 * lk3, 4, tn3), look: lerp(5 * lk3, 6, tn3), lookY: lerp(-1, -2, tn3), peek: pk, pick: 10 * Math.sin(t * 4) + 6 * once(t, c.wide2, 0.4), browUp: 4 * once(t, c.s3 + 0.3, 0.5),
      /* r7 (owner: his arm changed position on the last frames of the scene): the sink went on to c.night, so the backrest hand drifted
         out of reach and the elbow snapped straight at ~8.3 s. The arm keeps the sink of c.night − 0.3 (bent, as in the rest of the scene). */
      handR: [B3R.x - SX + 150, B3R.y + 220 - (B3SIT + SAG + 34 * E(c.base, c.night, Math.min(t, c.night - 0.3), (x) => Math.sqrt(x)))], needR: 182, handL: [B3K.x - SX + 150, B3K.y + 220 - b3sit] });
    setO("b3Shins", stare ? 1 : 0);
    /* Tarik behind the coffee table: the new clippers out of the box (hopeful), then frozen, eyes jumping between them; "…Investitori." */
    const lift = E(c.unbox, c.unbox + 0.35, t, eb);
    /* r2 (owner: "our guy has no legs"): he STANDS behind the coffee table, legs drawn (no noLegs, no drop) */
    const tkS = { on: stare, y: 0, noL: 1, noR: 1, bob: 1.1 * Math.sin(t * 2), head: 1.2 * Math.sin(t * 1.3), blink: blink(t, 0.3), mood: "hopeful", look: -2, lookY: 4 };
    if (t >= c.desc + 0.35) Object.assign(tkS, { mood: "nervous", look: 9, lookY: -6, blink: 0 });   // the boots on the stairs: he looks up
    if (t >= c.land - 0.1) Object.assign(tkS, { mood: "fear", look: lerp(8, -8, sm(c.gl + 0.3, c.s3 + 0.6, t)), lookY: -6, blink: 0, head: 0 });
    if (t >= c.turn) Object.assign(tkS, { mood: "fear", look: 4 * Math.sin((t - c.turn) * 9), lookY: -4, wide: 1.1 });
    if (t >= c.tk - 0.05) { const sh = once(t, c.shrug, 0.45); Object.assign(tkS, { mood: "disappointed", look: 0, lookY: 0, head: -3 * sh, y: -10 * sh, sweat: E(c.tk, c.tk + 1.0, t, lin) }); }   // r10 (owner): DISAPPOINTED face (heavy lids, worried brows, mouth down) to match the falling voice; still at the camera, same shrug / sweat / timing   // r7 (owner): "…Investitori." with a SCARED face, head + eyes at the camera (was disappointed, eyes on the two)
    if (inW(t, c.pop, c.pop + 0.5)) { const fl = once(t, c.pop, 0.5); Object.assign(tkS, { look: 5 * fl, lookY: lerp(2, -9, fl), y: (tkS.y || 0) + 8 * fl, head: (tkS.head || 0) - 2 * fl }); }   // r4/r5: the bulb pops (in the stare wide): a small flinch, eyes up to it
    P2.pose(byId("tarK"), tkS);
    const kL = shoulder(TK.x, TK.y, 1, tkS, 0), kR = shoulder(TK.x, TK.y, 1, tkS, 1);
    const CL = [lerp(kR[0] + 30, kR[0] + 20, lift), lerp(kR[1] + 112, kR[1] - 70, lift)];   // r2 standing: from his waist up to his chest
    const shr = once(t, c.shrug, 0.45);
    const HCL = drawArm("tkA", kR, [CL[0] + 10 * shr, CL[1] - 14 * shr], 1, { off: !stare, need: 124, reach: 120 });
    setO("tkClip", stare ? 1 : 0); setT("tkClip", `translate(${f1(HCL[0])} ${f1(HCL[1] - 20)}) rotate(${f1(lerp(-80, 8, lift))})`);
    drawArm("tkB", kL, [kL[0] - 30 - 14 * shr, kL[1] + 96 - 30 * shr], 0, { off: !stare, need: 124, reach: 120 });
    setO("tbBox", t < c.night - 0.1 ? 1 : 0);

    /* ---- the night: on the sofa with the phone (cold light), the bags grow, cans pile up ---- */
    const sofaN = inW(t, c.night, c.tut);
    const bags = E(c.night, c.tut + 0.3, t, lin);
    const ts = { on: sofaN, sit: TS.sit, noLegs: 1, noL: 1, noR: 1, y: SAG, bob: 0.6 * Math.sin(t * 2), head: -3 + 0.8 * Math.sin(t * 1.3), blink: 0, look: 0, lookY: 9, faceY: 4, mood: "dead", bags: 0.35 + 0.65 * bags, glow: 1 };
    P2.pose(byId("tarS"), ts); setO("tsShins", sofaN ? 1 : 0);
    const SL = shoulder(TS.x, TS.y, 1, ts, 0), SR = shoulder(TS.x, TS.y, 1, ts, 1), PH = [TS.x + 4, TS.y - 432 + TS.sit + 250 + SAG];
    drawArm("tpL", SL, [PH[0] - 30, PH[1] + 30], 0, { off: !sofaN, need: 140 }); drawArm("tpR", SR, [PH[0] + 30, PH[1] + 30], 1, { off: !sofaN, need: 140 });
    setO("tpPh", sofaN ? 1 : 0); setT("tpPh", `translate(${PH[0]} ${PH[1]}) rotate(-8) scale(0.85)`);
    c.can.forEach((t0, i) => { const a = E(t0, t0 + 0.2, t, eb); setO(`can${i}`, t >= t0 ? 1 : 0); });
    c.can.forEach((t0, i) => { const a = E(t0, t0 + 0.2, t, eb); setT(`can${i}`, `translate(${MUG[i][0]} ${f1(MUG[i][1] - 60 * (1 - a))}) rotate(${MUG[i][2]})`); });

    /* ---- the chair: the teddy (the night) → Haris (cap, the stripe → the fade) → empty ---- */
    const teddyOn = inW(t, c.tut, c.har);
    setO("tdG", teddyOn ? 1 : 0);
    const tf = E(c.tfade, c.tfade + 0.8, t, lin);
    setO("tdHShag", f1(1 - tf)); setO("tdHFade", f1(tf));
    const tdNod = once(t, c.nod + 0.1, 0.4);
    setT("td", `translate(${HC.x} 568) rotate(${f1(1.5 * Math.sin(t * 22) * (inW(t, c.tut, c.toss) ? 1 : 0))}) scale(0.5)`);
    const harOn = inW(t, c.cut0 - 0.16, c.jar);
    const faded = t >= c.fadeOn;
    const hs = { sit: HC.sit, noLegs: 1, noL: 1, noR: 1, bob: 1.0 * Math.sin(t * 2), head: 1.2 * Math.sin(t * 1.3), blink: blink(t, 0.9), look: 3, lookY: 0, mood: "stern", cut: 1 };
    if (inW(t, c.pass[0], c.fadeOn)) Object.assign(hs, { mood: "flat", blink: 1, lookY: -2 });
    if (t >= c.fadeOn) Object.assign(hs, { mood: "flat", look: 2, lookY: 2, blink: 0 });
    if (inW(t, c.gta0, c.snap)) Object.assign(hs, { mood: "hopeful", look: 0, lookY: -7, blink: 0, head: 0 });   // r4: "GOTOVO ✓": eyes up at the middle of his head, hopeful
    if (inW(t, c.snap, c.mir)) Object.assign(hs, { mood: "surprised", look: 0, lookY: -4, blink: 0, head: 0 });    // the snap
    /* r3 (owner: "looking at the bottom-left corner while talking about the middle"): through "A sredina? Vrati mi kosu u sredini." his
       eyes stay UP on the middle of his head (the empty stripe), confused; on Tarik's line he looks at Tarik; only for "…Brate." do head +
       eyes go DOWN into the mirror (~0.5 s, on screen), hold, then ~0.4 s to the camera */
    if (inW(t, c.mir, c.t3s - 0.05)) Object.assign(hs, { mood: t >= c.h3s - 0.1 ? "confused" : "surprised", look: 0, lookY: -9, head: 0, headX: 0, blink: 0 });
    if (inW(t, c.t3s - 0.05, c.h2d)) Object.assign(hs, { mood: "confused", look: 9, lookY: 0, head: 3, headX: 0, blink: 0 });     // he looks up at Tarik
    /* r5 (owner: "looking at the bottom-left while talking", and the line is now a question): head + eyes down into the mirror (0.45 s),
       a hold, then head + eyes to TARIK (his right, like on the GTA line) for "Gdje si učio šišat?": suspicious, one brow up, half lids */
    /* r6 (owner, 3rd time): the look-down is GONE: head + eyes on Tarik (his right) from the first frame of the shot, suspicious */
    if (t >= c.h2d) Object.assign(hs, { mood: "suspicious", look: 9, lookY: 0, head: 3, headX: 0, blink: 0 });
    if (t >= c.t2) Object.assign(hs, { mood: "surprised", look: 8, lookY: 0, head: 3, headX: 0 });
    if (t >= c.pay) Object.assign(hs, { mood: "annoyed", look: 8, lookY: 1 });   // r7 (owner): he pays a bit annoyed, no smile
    P2.pose(byId("har"), Object.assign({}, hs, { on: harOn && !faded }));
    /* r4: the fade keeps the EMPTY middle (cut 1) on every frame: nothing grows back */
    P2.pose(byId("harF"), Object.assign({}, hs, { on: harOn && faded, cut: 1 }));
    setO("sheet", harOn ? 1 : 0); setO("chairShins", harOn ? 1 : 0);

    /* ---- Haris in the doorway: cap on; on "ovo" he takes it off (ep1's stripe shows); "I ne pričaj." stern ---- */
    const hdOn = inW(t, c.har, c.cut0 - 0.16);
    const capA = E(c.cap - 0.18, c.cap, t, eo), capOff = E(c.cap, c.cap + 0.3, t, eo);
    const hd = { on: hdOn, cut: 1, bob: 1.3 * Math.sin(t * 2.2), head: 1.5 * Math.sin(t * 1.6), blink: blink(t, 0.4), look: -6, lookY: 0, mood: t >= c.cap + 0.2 ? "stern" : "flat", noR: 1 };
    P2.pose(byId("harD"), hd);
    const capHome = [HD.x, HD.y - 432 + 64 - (hd.bob || 0)], capSide = [HD.x + 120, HD.y - 432 + 300];
    const cp = capOff < 1 && t < c.cap ? capHome : [lerp(capHome[0] + 20, capSide[0], capOff), lerp(capHome[1] - 70 * Math.sin(Math.PI * Math.min(1, capOff * 1.4)), capSide[1], capOff)];
    setO("capG", hdOn ? 1 : 0); setT("capG", `translate(${f1(cp[0])} ${f1(cp[1])}) rotate(${f1(lerp(-4, 30, capOff))})`);
    const hR = shoulder(HD.x, HD.y, 1, hd, 1);
    drawArm("hcA", hR, t >= c.cap - 0.18 ? [lerp(hR[0] + 30, cp[0] + 40, Math.max(capA, capOff > 0 ? 1 : 0)), lerp(hR[1] + 110, cp[1] + 10, Math.max(capA, capOff > 0 ? 1 : 0))] : [hR[0] + 12, hR[1] + 118], 1, { off: !hdOn, need: 128, reach: 124, down: t < c.cap - 0.18 });

    /* ---- the barber standing at the chair ---- */
    const standOn = t >= c.tut;
    const night = t < c.har;
    const cutting = night ? inW(t, c.tut, c.toss) : inW(t, c.cut0 - 0.1, c.fadeOn + 0.15);
    const stepIn = (night ? E(c.tut - 0.05, c.tut + 0.2, t, eo) * (1 - E(c.toss - 0.25, c.toss, t, eo)) : E(c.cut0 - 0.1, c.cut0 + 0.12, t, eo) * (1 - E(c.fadeOn + 0.1, c.fadeOn + 0.4, t, eo)));
    const stepping = night ? (inW(t, c.tut - 0.05, c.tut + 0.2) || inW(t, c.toss - 0.25, c.toss)) : (inW(t, c.cut0 - 0.1, c.cut0 + 0.12) || inW(t, c.fadeOn + 0.1, c.fadeOn + 0.4));
    const th = { on: standOn, noL: 1, noR: 1, x: -100 * stepIn, bob: 1.3 * Math.sin(t * 1.9 + 1), head: -2 + 1.4 * Math.sin(t * 1.4), blink: blink(t, 2.1), look: -6, lookY: 2, mood: "hopeful", lean: -3 - 7 * stepIn,
      legL: stepping ? 14 * Math.sin(t * 22) : 0, legR: stepping ? -14 * Math.sin(t * 22) : 0, bags: night ? 0.35 + 0.65 * bags : 0.55 };
    if (night && t >= c.tut) Object.assign(th, { mood: "dead", look: -7, lookY: 3, blink: 0 });                        // dead tired, practising
    if (night && t >= c.toss - 0.25) Object.assign(th, { mood: "flat", look: 6, lookY: 0 });
    if (night && t >= c.nod) Object.assign(th, { mood: "hopeful", look: -6, lookY: 2, head: 4 * once(t, c.nod, 0.4), headY: 6 * once(t, c.nod, 0.4) });   // one nod at the teddy
    if (!night) Object.assign(th, { mood: "nervous", look: -6, lookY: 0 });
    if (!night && t >= c.cut0 - 0.1) Object.assign(th, { mood: "hopeful", look: -7, lookY: 2, blink: 0 });            // focused on the cut
    if (t >= c.mir) Object.assign(th, { mood: "nervous", look: -8, lookY: 0 });                                         // waits for the verdict
    if (inW(t, c.t3s - 0.1, LS("e2h2") - 0.05)) Object.assign(th, { mood: "dead", look: -7, lookY: 1, head: -1, blink: 0 });   // r2: deadpan "Druže, nije ti ovo GTA."
    if (t >= c.t2) Object.assign(th, { mood: "cool", look: -6, lookY: 0, head: -2 });   // r6: he answers Haris (to his left)                                    // r: the FIRST earned smirk
    if (t >= c.pay) Object.assign(th, { mood: "cool", look: -7, lookY: 2, head: -2 });
    if (t >= c.need - 0.22) Object.assign(th, { mood: "hopeful", look: 2, lookY: 0, head: 0 });   // r5: from the panel exit (the TREBA shot is under them)
    if (t >= c.drop) { const k = E(c.drop, c.drop + 0.4, t, SMO); Object.assign(th, { mood: "disappointed", look: 0, lookY: 0, head: 0, faceY: 3 * k }); }   // his face drops (r6: eyes stay on the camera, no look-down)
    if (t >= c.b3) Object.assign(th, { mood: "terrified", look: 9, lookY: -2, head: 3, wide: 1.1, faceY: 0, sweat: E(c.kam, c.kam + 1.0, t, lin) });
    if (t >= c.ctaF) Object.assign(th, { mood: "terrified", look: 0, lookY: 0, head: -2, wide: 1.12, sweat: 0 });
    th.noR = night || inW(t, c.pay + 0.12, c.paid + 0.4) ? 1 : 0;   // his own hanging right arm, except while the zArm holds the old trimmer / takes the note
    P2.pose(byId("tarH"), th);
    /* his cutting arm: the clippers ready by his chest, over the head in passes while cutting */
    const hL = shoulder(TH.x, TH.y, 1, th, 0), hR2 = shoulder(TH.x, TH.y, 1, th, 1);
    const headC = night ? [HC.x, 568 - 420 * 0.5] : [HC.x, HC.y - 432 + HC.sit + 106];
    let H;
    if (cutting) { const ph = (t * (night ? 3.2 : 4.2)) % 1, sw = Math.sin(ph * Math.PI * 2); H = [headC[0] + 60 + 10 * sw, headC[1] + 20 - 50 * (0.5 + 0.5 * Math.sin(ph * Math.PI * 2 + 1))]; }
    else H = [hL[0] - 14, hL[1] + 116];   // resting: the arm hangs at his side (never across the body)
    H = drawArm("thA", hL, H, 0, { off: !standOn, need: cutting ? 122 : 112, reach: 122 });   // resting: a nearly straight arm at his side
    const bz = cutting ? 1.6 * Math.sin(t * 160) : 0;
    setO("clipH", standOn ? 1 : 0); setT("clipH", `translate(${f1(H[0] + bz)} ${f1(H[1] - 26)}) rotate(${cutting ? -14 : -18})`);
    /* the other arm: the old ep1 trimmer at his hip → tossed into the bin (night); later the 10 KM note from Haris */
    const tossK = E(c.toss, c.binIn, t, lin);
    const tossing = night && t >= c.toss - 0.2;
    let H2 = [hR2[0] + 16, hR2[1] + 116];
    if (night && inW(t, c.toss - 0.2, c.toss + 0.1)) H2 = [lerp(hR2[0] + 16, hR2[0] + 70, E(c.toss - 0.2, c.toss, t, eo)), lerp(hR2[1] + 116, hR2[1] - 10, E(c.toss - 0.2, c.toss, t, eo))];
    /* r2 (owner: a hand + money frame BEFORE anything happens): the note only appears after "YouTube." (pay = line end), rising from his lap */
    const take = !night && inW(t, c.pay + 0.12, c.paid + 0.4);   // only while the note changes hands; then the arm hangs again
    const nt = E(c.pay + 0.12, c.paid, t, eo), rise = E(c.pay + 0.12, c.pay + 0.3, t, eo);
    const HNote = [lerp(HC.x + 110, TH.x + th.x - 60, nt), lerp(HC.y - 432 + HC.sit + 250 + 70 * (1 - rise), TH.y - 432 + 250, nt)];
    if (take) H2 = [HNote[0] + 30, HNote[1] + 6];
    H2 = drawArm("thB", hR2, H2, 1, { off: !standOn || (!night && !take), need: take ? 122 : 112, reach: 122 });
    const trimInHand = night && t < c.toss + 0.02;
    const TB = [lerp(hR2[0] + 70, X.BIN.x, tossK), lerp(hR2[1] - 10, 560, tossK) - 160 * Math.sin(Math.PI * tossK)];
    setO("oldTrim", night && standOn && t < c.binIn ? 1 : 0);
    setT("oldTrim", trimInHand ? `translate(${f1(H2[0])} ${f1(H2[1] - 22)}) rotate(-10)` : `translate(${f1(TB[0])} ${f1(TB[1])}) rotate(${f1(-10 + 540 * tossK)})`);
    /* Haris pays: his arm + the note → Tarik's hand */
    const hpOn = harOn && t >= c.pay + 0.12 && t < c.paid + 0.1;
    const hsR = shoulder(HC.x, HC.y, 1, hs, 1);
    drawArm("hpA", hsR, [HNote[0] - 20, HNote[1] + 10], 1, { off: !hpOn, need: 128, reach: 124 });
    setO("noteG", harOn && t >= c.pay + 0.12 ? (t < c.paid + 0.4 ? 1 : 0) : 0);
    setT("noteG", `translate(${f1(HNote[0])} ${f1(HNote[1])}) rotate(${f1(-12 + 10 * nt)}) scale(0.6)`);
    /* hair bits fly during the passes (Haris) */
    const bitsOn = !night && inW(t, c.pass[0], c.fadeOn + 0.5); setO("hairBits", bitsOn ? 1 : 0);
    if (bitsOn) for (let i = 0; i < 8; i++) { const t0 = c.pass[0] + i * 0.1, u = clamp((t - t0) / 0.6), sx = (i % 2 ? 1 : -1) * (40 + 14 * i);
      setT(`hb${i}`, `translate(${f1(headC[0] + sx * u)} ${f1(headC[1] - 70 - 60 * u + 260 * u * u)}) rotate(${f1(200 * u * (i % 2 ? 1 : -1))})`); setO(`hb${i}`, u > 0 && u < 1 ? 1 : 0); }

    /* ---- the tools: the jar fills, coin by coin; the falling coins ---- */
    c.coins.forEach((t0, i) => {
      const u = E(t0, t0 + 0.28, t, (x) => x * x), on = t >= t0 && t < t0 + 0.28;
      setO(`fc${i}`, on ? 1 : 0);
      if (on) setT(`fc${i}`, `translate(${f1(JAR.x - 30 + (i * 37) % 60)} ${f1(lerp(JAR.y - 330, JAR.y - 60, u))}) rotate(${f1((i % 2 ? 1 : -1) * 30 * u)})`);
      setO(`jarc${i}`, t >= t0 + 0.28 ? 1 : 0);
    });
    setO("tlClip", t >= c.fadeOn ? 1 : 0);
    setO("tlBin", t < c.har ? 1 : 0);   // the bin only matters the night the old trimmer goes in   // the new clippers rest on the towel after the cut

    /* ---- the 3rd guy at the bottom of the stairs (the kamata) ---- */
    const b3On = t >= c.b3;
    BG3.pose(byId("b3d"), { on: b3On, bob: 1.0 * Math.sin(t * 1.6), head: -5 + 1.0 * Math.sin(t * 1.1), look: -4, pick: 10 * Math.sin(t * 4) + 18 * once(t, c.kam, 0.3), peek: 0, open: 0 });
  }

  /* ================= the bubbles (dialogue only) + the speakers' heads ================= */
  const BE = (id, x = 0.12) => LE(id) + x;
  /* r5 (owner: no frame may show two scenes): a bubble never outlives its shot (the "Popravi ovo", "Gdje si…" and "Petsto?!" bubbles
     used to hang over the next shot for 1–4 frames) */
  const bubbles = [
    { who: "tarK", a: LS("e2t1") - 0.05, b: BE("e2t1", 0.1), lines: ["…Investitori."], at: LS("e2t1") + 0.3 },
    { who: "harD", a: LS("e2h1") - 0.05, b: Math.min(BE("e2h1", 0.06), c.cut0 - 0.17), lines: ["Popravi ovo.", "I ne pričaj."], at: LS("e2h1") + 0.3 },
    { who: "har", a: LS("e2h3") - 0.05, b: BE("e2h3", 0.06), lines: ["A sredina?", "Vrati mi kosu u sredini."], top: 330 },   // r10 (owner, 00:19): 100 px lower (was 230)
    { who: "tarH", a: LS("e2t3") - 0.05, b: Math.min(BE("e2t3", 0.06), c.h2d - 0.07), lines: ["Druže, nije ti ovo GTA."], top: 380 },
    { who: "har", a: LS("e2h2") - 0.05, b: Math.min(BE("e2h2", 0.06), c.t2 - 0.01), lines: ["Gdje si učio šišat?"], top: 700 },   // r6 (owner: too high, hard to read): lower, just above his head
    { who: "tarH", a: LS("e2t2") - 0.05, b: BE("e2t2", 0.1), lines: ["YouTube."], top: 430 },
    { who: "pc3", a: LS("e2c3") - 0.05, b: BE("e2c3", 0.12), lines: ["Platit ću ti sutra."], top: 1330 },
    { who: "b3d", a: LS("e2b3") - 0.05, b: Math.min(BE("e2b3", 0.06), c.ctaF - 0.01), lines: ["Petsto?", "Vraćaš 700."], top: 450 },   // r7 (owner: it touched the PLAĆENO bar): 30 px lower (~38 px gap; more pushes the tail into his hair on the wide)
  ];
  /* a screen point → the world point the bubble tail aims at (the split-screen panels are screen-fixed) */
  const screenHead = (sx, sy) => () => { const C = W.curC || cam(0, 0, 1), k = 1000 / (1000 - C.z); return { Zl: 1000, x: C.x + (sx - 540) / k, y: C.y + (sy - 960) / k }; };
  const heads = {
    tarK: () => ({ Zl: 980, x: TK.x, y: TK.y - 432 + 30 }),
    harD: () => ({ Zl: 1062, x: HD.x, y: HD.y - 432 + 20 }),
    har: () => ({ Zl: 990, x: HC.x, y: HC.y - 432 + HC.sit + 10 }),
    tarH: () => ({ Zl: 985, x: TH.x, y: TH.y - 432 + 30 }),
    b3d: () => ({ Zl: 1062, x: B3D.x, y: B3D.y - 860 + 40 }),
    pc3: screenHead(PANEL.cx, 1278 + 26 + PANEL.headY),
  };

  /* ================= the 3-way SPLIT-SCREEN timelapse (screen-fixed panels, 1080 × 636 each, posed by a frame hook) =================
     Each panel: the basement wall + a wall clock racing, the kitchen chair + a client under the bedsheet, Tarik cutting with the new
     clippers (fast: a timelapse), the phone buzzing on a stool. Client 1 and 2 get a fade and pay (+10 KM); client 3 gets his fade,
     says "Platit ću ti sutra." and walks out (+0 KM). */
  const ins = (i) => {
    const pfx = `p${i}`, cl = [LOOK.cl1, LOOK.cl2, LOOK.cl3][i], clF = Object.assign({}, cl, { hair: "fade" });
    let wall = rect(0, 0, 864, 512, "#EAD7AE");
    for (let y = 0, r = 0; y < 512; y += 60, r++) { wall += rect(0, y, 864, 4, "#D7BF8E"); for (let x = (r % 2) * 64; x < 864; x += 128) wall += rect(x, y, 4, 60, "#D7BF8E"); }
    wall += rect(0, 470, 864, 42, "#C99A66") + W.clockG(`${pfx}k`, 760, 96, 46, "#2F5E73");
    wall += rect(90, 380, 110, 14, "#8A5A3B", 5) + rect(100, 394, 14, 76, "#6B4426", 4) + rect(176, 394, 14, 76, "#6B4426", 4);   // the stool
    const chairB = rect(PANEL.chX - 74, 240, 18, 232, "#94663A", 7) + rect(PANEL.chX + 56, 240, 18, 232, "#94663A", 7) + rect(PANEL.chX - 78, 240, 156, 32, "#B8834E", 10);
    const chairF = rect(PANEL.chX - 92, 452, 184, 24, "#B8834E", 8);
    return `<svg width="864" height="512" viewBox="0 0 864 512" style="position:absolute;left:0;top:0" overflow="visible">${wall}${chairB}</svg>` +
      `<div style="position:absolute;left:0;top:0">${P2.el(`${pfx}c`, cl, PANEL.chX, 490)}${P2.el(`${pfx}cF`, clF, PANEL.chX, 490)}${P2.el(`${pfx}t`, LOOK.tarikZ, PANEL.tX, 490)}</div>` +
      `<svg width="864" height="512" viewBox="0 0 864 512" style="position:absolute;left:0;top:0" overflow="visible"><g id="${pfx}sh">${W.SETX.sheetSvg(PANEL.chX, 490 - 432 + 70 + 180).replace(/id="flw"/g, `id="flw${i}"`).replace(/url\(#flw\)/g, `url(#flw${i})`)}</g>${chairF}` +
      `${zArm(`${pfx}A`, LOOK.tarik.shirt, S.b, 30)}<g id="${pfx}cl">${PROP.clippers()}</g><g id="${pfx}ph">${PROP.phone(`${pfx}pp`)}</g>` +
      `<g id="${pfx}bz" opacity="0">${line("M-52 -30 Q-62 0 -52 30 M52 -30 Q62 0 52 30", "#141414", 5)}</g>` +
      `<g id="${pfx}hb" opacity="0">${[0, 1, 2, 3].map((q) => `<g id="${pfx}hb${q}">${ell(0, 0, 10, 5, cl.hairC)}</g>`).join("")}</g></svg>` +
      `<div id="${pfx}plus" data-layout-allow-safe-zone style="position:absolute;left:100px;top:200px;width:260px;white-space:nowrap;text-align:center;font:800 64px/1 'Plus Jakarta Sans',sans-serif;letter-spacing:-1px;color:${i === 2 ? "#C8343B" : "#2F8A4E"};-webkit-text-stroke:0;text-shadow:0 3px 0 #FBF8F0,0 -3px 0 #FBF8F0,3px 0 0 #FBF8F0,-3px 0 0 #FBF8F0,0 6px 16px rgba(0,0,0,.3);opacity:0">${i === 2 ? "+0 KM" : "+10 KM"}</div>`;
  };
  const panelT = (i) => [c.p1, c.p2, c.p3][i];
  const C3 = window.Z.T.lines.e2c3, C3V = [...C3.text].map((ch, k) => (/[aeiou]/i.test(ch) ? C3.times[k] : null)).filter((x) => x != null);
  const talkC3 = (t) => (t < C3.start || t > C3.end ? 0 : Math.max(0, ...C3V.map((v) => once(t, v - 0.03, 0.12))));
  function poseSplit(t) {
    const on = t >= c.p1 && t < c.need + 0.02;
    const R = byId("split"); const vis = on ? "block" : "none"; if (R.__v !== vis) { R.style.display = vis; R.__v = vis; } if (!on) return;
    const out = E(c.need - 0.22, c.need, t, (x) => x * x);
    for (let i = 0; i < 3; i++) {
      const P = byId(`pan${i}`), t0 = panelT(i), a = E(t0, t0 + 0.26, t, eo), sg = i % 2 ? 1 : -1;
      const pv = t >= t0 ? "visible" : "hidden"; if (P.__v !== pv) { P.style.visibility = pv; P.__v = pv; }
      const tr = `translateX(${f1(sg * 1080 * (1 - a) - sg * 1080 * out)}px)`; if (P.__t !== tr) { P.style.transform = tr; P.__t = tr; }
      if (t < t0) continue;
      const pfx = `p${i}`, lt = t - t0;
      /* the timelapse: the clock races, the clippers flick fast, the hair changes */
      W.poseClock(`${pfx}k`, 760, 96, 600 + 900 * lt);
      const doneT = i === 2 ? c.leave - t0 - 0.5 : (i === 0 ? c.plus1 : c.plus2) - t0 - 0.25, done = lt >= doneT;
      const leaving = i === 2 && t >= c.leave, lv = i === 2 ? E(c.leave, c.leave + 0.55, t, lin) : 0;
      const cs = { sit: 70 - 70 * E(c.leave - 0.05, c.leave + 0.15, t, eo), noLegs: !leaving ? 1 : 0, noL: 1, noR: 1, bob: 1.0 * Math.sin(t * 2 + i), head: 1.2 * Math.sin(t * 1.3 + i), blink: 0, look: 3, lookY: 0, mood: done ? "smile" : "flat",
        x: -560 * lv, legL: leaving ? 22 * Math.sin(t * 20) : 0, legR: leaving ? -22 * Math.sin(t * 20) : 0 };
      if (i === 2 && t >= LS("e2c3") - 0.1) Object.assign(cs, { mood: "smile", look: 9, head: 4 });
      if (leaving) Object.assign(cs, { look: -9, head: -3, mood: "smile" });
      /* r7 (owner): client 3's mouth moves while "Platit ću ti sutra." plays (only him, only this line): one open/close flap per vowel */
      if (i === 2) cs.talk = talkC3(t);
      P2.pose(byId(`${pfx}c`), Object.assign({}, cs, { on: !done }));
      P2.pose(byId(`${pfx}cF`), Object.assign({}, cs, { on: done }));
      setO(`${pfx}sh`, leaving ? 0 : 1);
      const cutting = !done;
      const ts = { noL: 1, noR: 1, x: cutting ? -70 : 0, bob: 1.2 * Math.sin(t * 2 + i), head: 1.2 * Math.sin(t * 1.4), blink: 0, look: -6, lookY: 2, mood: "hopeful", bags: 0.5, lean: cutting ? -6 : -2 };
      if (done && i < 2) Object.assign(ts, { mood: "cool", look: -4, lookY: 0 });
      if (i === 2 && t >= LS("e2c3")) Object.assign(ts, { mood: "nervous", look: -6, lookY: 0 });
      if (i === 2 && t >= c.zero) Object.assign(ts, { mood: "disappointed", look: -8, lookY: 2 });
      P2.pose(byId(`${pfx}t`), ts);
      const sL = shoulder(PANEL.tX, 490, 1, ts, 0), head = [PANEL.chX, 490 - 432 + 70 + 106];
      const ph = (t * 6 + i * 0.3) % 1;
      const H = cutting ? [head[0] + 58 + 10 * Math.sin(ph * 6.28), head[1] + 10 - 50 * (0.5 + 0.5 * Math.sin(ph * 6.28 + 1))] : [PANEL.tX + ts.x - 90, 490 - 432 + 270];
      const Hd = drawArm(`${pfx}A`, sL, H, 0, { need: 122, reach: 122, down: !cutting });
      setT(`${pfx}cl`, `translate(${f1(Hd[0] + (cutting ? 1.6 * Math.sin(t * 160) : 0))} ${f1(Hd[1] - 26)}) rotate(-14)`);
      const bzOn = Math.sin((t - t0) * 9) > 0.2 && lt < (i === 2 ? 99 : doneT + 0.6);
      setT(`${pfx}ph`, `translate(${f1(145 + (bzOn ? 2.5 * Math.sin(t * 120) : 0))} 352) rotate(-90) scale(0.62)`);
      setO(`${pfx}bz`, bzOn ? 1 : 0); setT(`${pfx}bz`, `translate(145 352)`);
      setO(`${pfx}hb`, cutting ? 1 : 0);
      if (cutting) for (let q = 0; q < 4; q++) { const u = ((t * 2.2 + q / 4) % 1 + 1) % 1, sx = (q % 2 ? 1 : -1) * (30 + 14 * q); setT(`${pfx}hb${q}`, `translate(${f1(head[0] + sx * u)} ${f1(head[1] - 60 - 40 * u + 200 * u * u)})`); }
      /* the money pop */
      const pt = i === 0 ? c.plus1 : i === 1 ? c.plus2 : c.zero, pa = E(pt, pt + 0.2, t, eb), pf = E(pt + 1.0, pt + 1.3, t, lin);
      const pl = byId(`${pfx}plus`), po = t >= pt ? f1(1 - pf) : 0, ptr = `translateY(${f1(30 * (1 - pa) - 20 * pf)}px) scale(${f1(0.6 + 0.4 * pa)})`;
      if (pl.__o !== po) { pl.style.opacity = po; pl.__o = po; } if (pl.__t !== ptr) { pl.style.transform = ptr; pl.__t = ptr; }
    }
  }
  function init() {
    const d = document.createElement("div"); d.id = "split"; d.className = "w2s";   // .w2s: the figure boxes (.pp) are positioned like in the world
    d.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:50;display:none;pointer-events:none";
    d.innerHTML = [0, 1, 2].map((i) => `<div id="pan${i}" style="position:absolute;left:0;top:${i ? i * 642 - 6 : 0}px;width:1080px;height:${i ? 646 : 640}px;overflow:hidden;visibility:hidden;background:#EAD7AE;box-sizing:border-box;${i ? "border-top:6px solid #141414;" : ""}"><div style="position:absolute;left:0;top:${i ? 26 : 20}px;width:864px;height:512px;transform:scale(${K});transform-origin:0 0">${ins(i)}</div></div>`).join("");
    byId("bub").before(d);
    window.__frameHooks = (window.__frameHooks || []).concat([poseSplit]);
  }
  return {
    sets: [garage, basement],
    shot, sharp, bubbles, heads, init,
    pose: { garage: poseGarage, basement: poseBasement },
  };
};

/* ================================================================ PART 3: the DOM layer (lib/film.js calls it with its helpers) ================================================================ */
window.Z.film = function (tl, F) {
  const Z = window.Z, c = Z.T.cues, S = Z.series, M = Z.money, L = S.labels;
  const day = (n) => ["day", L.day, `${n}/${S.days}`], debt = (n) => ["debt", L.debt, `${HUD.fmt(n)} KM`];
  const paid = (rem) => (M.d1 - rem) / ((M.d1 - rem) + rem);   // PLAĆENO = paid ÷ (paid + remaining); paid = 5.500 − what is left (before the kamata)
  const P0 = 0, P1 = paid(M.haris), P2_ = paid(M.tips), P3 = paid(M.split[0]), P4 = paid(M.split[1]);
  const P5 = (M.d1 - M.split[1]) / ((M.d1 - M.split[1]) + M.kamata);   // the kamata: paid stays 56, remaining jumps to 5.644 → the fill goes BACK
  HUD.mount();
  /* 1. the glass recap over the garage; the counter DUG 5.000 → 5.500 on "petsto" */
  HUD.recap2(tl, c.rec, c.recOut, Object.assign({ stampAt: c.stamp }, Z.recap));
  HUD.bar(tl, c.hud, [day(1), debt(M.d0)]); HUD.count(tl, c.hud, "day", 0.999, 1, 0.01, L.day, `/${S.days}`); HUD.count(tl, c.hud, "debt", M.d0 - 0.001, M.d0, 0.01, L.debt);   // (from ≠ to, else GSAP makes no property tween)
  HUD.prog(tl, c.hud, true, P0);
  HUD.count(tl, c.dug500, "debt", M.d0, M.d1, 0.45, L.debt);
  HUD.barOut(tl, c.base); HUD.prog(tl, c.base, false);
  /* 5. the night: DAN 1 → 4 */
  HUD.bar(tl, c.night + 0.12, [day(1), debt(M.d1)]); HUD.prog(tl, c.night + 0.12, true, P0);
  HUD.count(tl, c.day, "day", 1, 4, c.dayEnd - c.day, L.day, `/${S.days}`);
  HUD.barOut(tl, c.har); HUD.prog(tl, c.har, false);
  /* r4 the GTA beat (owner: "remove the hair-filling-the-middle part … we can have the GOTOVO"): the cut is done → a game-style
     "GOTOVO ✓" pops under his head (coin-up sound) → it fades as he realises the middle is still EMPTY. No tint, no sparkles, no growth,
     no white flash (the r2/r3 fantasy is gone). No GTA logo, font, colours or art. */
  {
    const root = document.getElementById("root");
    root.insertAdjacentHTML("beforeend", `<style>
      #gok { position: absolute; left: 0; right: 0; top: 1150px; z-index: 66; pointer-events: none; text-align: center; font: 800 76px/1 'Plus Jakarta Sans', sans-serif; color: #7CE38B; letter-spacing: -1px; opacity: 0;
        text-shadow: 0 4px 0 #0C1022, 4px 0 0 #0C1022, -4px 0 0 #0C1022, 0 -4px 0 #0C1022, 0 10px 24px rgba(0,0,0,.4); }
      #dip { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; z-index: 50; background: #000; opacity: 0; pointer-events: none; }
    </style><div id="gok" data-layout-ignore>GOTOVO ✓</div><div id="dip" data-layout-ignore></div>`);
    const IR = { immediateRender: false };
    tl.fromTo("#gok", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(2)", ...IR }, c.gok);
    tl.fromTo("#gok", { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.9, duration: 0.2, ease: "power1.in", ...IR }, c.snap + 0.1);
    /* r4 the bulb pop: ONE brief light dip (0.05 s down to 35 %, 0.35 s back), never repeated; the room is fully lit again after it */
    tl.fromTo("#dip", { opacity: 0 }, { keyframes: [{ opacity: 0.35, duration: 0.05 }, { opacity: 0, duration: 0.35 }], ease: "none", ...IR }, c.pop);
  }
  /* 8. Haris pays: 5.500 → 5.490 */
  HUD.bar(tl, c.pay, [day(4), debt(M.d1)]); HUD.prog(tl, c.pay, true, P0);
  HUD.count(tl, c.paid, "debt", M.d1, M.haris, 0.35, L.debt); HUD.progTo(tl, c.paid, P0, P1, 0.4);
  /* 9. the comments' bakšiš: 5.490 → 5.464 while the coins fall */
  HUD.count(tl, c.coin0 + 0.28, "debt", M.haris, M.tips, c.coin1 - c.coin0, L.debt); HUD.progTo(tl, c.coin0 + 0.28, P1, P2_, c.coin1 - c.coin0);
  /* 10. the split screen: +10, +10, +0 (the counter shakes) */
  HUD.count(tl, c.plus1, "debt", M.tips, M.split[0], 0.3, L.debt); HUD.progTo(tl, c.plus1, P2_, P3, 0.3);
  HUD.count(tl, c.plus2, "debt", M.split[0], M.split[1], 0.3, L.debt); HUD.progTo(tl, c.plus2, P3, P4, 0.3);
  HUD.shake(tl, c.zero, "debt");
  /* over the split screen the counter sits on the line between panel 1 and 2 (the heads stay free) */
  tl.set("#hudbar", { top: 516 }, c.split); tl.set("#hudprog", { top: 620 }, c.split);
  tl.set("#hudbar", { top: 214 }, c.need); tl.set("#hudprog", { top: 318 }, c.need);
  /* 11. TREBA 544 KM / DAN */
  HUD.barSwap(tl, c.needSw, [day(4), ["need", "TREBA", `${M.need} KM/DAN`]]);
  /* 12. the kamata: DUG 5.444 → 5.644, the fill goes back */
  HUD.barSwap(tl, c.dugSw, [day(4), debt(M.split[1])]);
  HUD.count(tl, c.kam, "debt", M.split[1], M.kamata, 0.5, L.debt); HUD.progTo(tl, c.kam, P4, P5, 0.5, true);
  HUD.prog(tl, c.cta - 0.1, false);
  /* 13. the vote card over the still-playing scene */
  HUD.vote(tl, c.cta, { kicker: S.vote.kicker, a: Z.vote.a, b: Z.vote.b, label: S.vote.label, foot: S.vote.foot, follow: S.vote.follow, litA: c.optA, litB: c.optB });
};
