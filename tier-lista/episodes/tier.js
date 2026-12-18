/* episodes/tier.js: "Tier lista" (owner-approved script, NARACIJA.md, outro B).
   Part 1 (node + browser): lines, cues, music stops, sfx.  Part 2 (browser): Z.picture: Brko Barber + five tier clips that play INSIDE the
   polaroids (engine2d sh.zoom pushes the shop into the photo, sh.pip draws the clip in the photo's rect: one smooth move in, one out). */
Object.assign(window.Z, {
  vo: [
    /* owner round 7 (2026-12-18): Haris "Kakva su ovo slova, brate?" (spoken without the comma: no pause) → Kenan switches the clipper off and lowers it,
       "Eh, pazi sad ovo. Tier lista klijenata." (one run; "Tir lista" for the TTS, as r6) → his free hand takes the top polaroid, holds it up, slaps it on F during
       line 1 "U F ti ide ko ne dođe…" ("ef" for the TTS). No trimmer toss, no pick-up (r6's are gone). */
    { id: "h1", who: "haris", gap: 0.03, say: "Kakva su ovo slova, brate?", speak: "Kakva su ovo slova brate?" },
    { id: "h2", who: "kenan", gap: 0.2, say: "Eh, pazi sad ovo. Tier lista klijenata.", speak: "Eh, pazi sad ovo. Tir lista klijenata." },
    /* r3: SHIFT = a multiple of 0.1 s (3 frames), so everything from v2 lands whole frames later. r7: line 1 is placed so it ENDS exactly where v7's did on the
       picture clock (τ 2.84): every line, cue and frame after it is v7's, SHIFT − 3.0 s later (see c.shift) */
    { id: "l1", who: "kenan", gap: 0.1, startAt: 4.35, say: "U F ti ide ko ne dođe, ne javi, a sutra pita jesi slobodan.", speak: "U ef ti ide ko ne dođe, ne javi, a sutra pita jesi slobodan." },
    { id: "l2", who: "haris", gap: 0.1, say: "Ovo je lično." },
    { id: "l3", who: "kenan", gap: 0.12, say: "D. Dovede dijete bez najave.", speak: "De. Dovede dijete bez najave." },
    { id: "l4", who: "faruk", gap: -0.3, say: "Može i mali, kad smo već tu?", speak: "Može i mali kad smo već tu?" },
    { id: "l5", who: "tarik", gap: 0.08, db: -2, pan: -0.2, say: "D je gore od F!", speak: "De je gore od ef!" },
    { id: "l6", who: "dino", gap: 0.04, db: -3, pan: -0.25, say: "Nema šanse." },
    { id: "l7", who: "kenan", gap: 0.14, say: "D bar plati dvojicu.", speak: "De bar plati dvojicu.", squeeze: { tail: 0.04 } },   // owner round 4 (was "F bar ne dovede nikoga."); tail 10 ms shorter: the line is exactly 0.20 s (6 frames) shorter than v4's
    /* owner round 9: Dino on the "eto" bench shot, right after Kenan's verdict (Dino's line-6 voice) */
    { id: "l7b", who: "dino", gap: 0.06, db: -3, pan: -0.25, say: "Jesam reko." },
    { id: "l8", who: "kenan", gap: 0.22, startAt: 16.96,   /* r9: v9 16.14 + 0.8 (line 7b + a short beat; a multiple of 0.1 s) */
    say: "C. „Samo malo skrati.“", speak: "Ce. Samo malo skrati." },
    { id: "l9", who: "edin", gap: -0.3, say: "Malo. Ovako." },
    { id: "l10", who: "haris", gap: 0.16, say: "Ja sam ti pokazao jednom...", speak: "Ja sam ti pokazao jednom." },
    { id: "l11", who: "kenan", gap: 0.2, say: "A. Kasni pet minuta, al' javi.", speak: "A! Kasni pet minuta al javi." },
    { id: "l12", who: "haris", gap: 0.32, say: "To sam ja!" },
    { id: "l13", who: "kenan", gap: 0.1, say: "Ti ne javiš." },
    { id: "l14", who: "kenan", gap: 0.85, say: "S. Dođe na vrijeme, plati, šuti i ostavi recenziju.", speak: "Es. Dođe na vrijeme, plati, šuti i ostavi recenziju." },
    { id: "l15", who: "haris", gap: 0.12, say: "Pa to sam...", speak: "Pa, to sam" },   // owner round 10: the v4 take is cut after "sam" in tools/v4-cut.mjs (was edge + to: 0.5),
    { id: "l16", who: "kenan", gap: -0.03, say: "S šuti.", speak: "Es šuti." },
    { id: "l17", who: "kenan", gap: 0.32, say: "Zato S ima svoju cijenu. Posebni klijenti, Mirza, minus dvadeset.", speak: "Zato es ima svoju cijenu. Posebni klijenti, Mirza, minus dvadeset." },
    { id: "l18", who: "tarik", gap: 0.1, db: -2, pan: -0.2, say: "A mi ostali?" },
    { id: "l19", who: "kenan", gap: 0.1, say: "Svako šesto šišanje besplatno. Ko ne dođe, ne broji se.", speak: "Svako šesto šišanje besplatno. Ko ne dođe ne broji se." },
    { id: "l20", who: "haris", gap: 0.18, say: "A ja? Jesam li S?", speak: "A ja? Jesam li es?" },
    { id: "l21", who: "kenan", gap: 0.1, say: "Sad si možda B.", speak: "Sad si možda Be." },   // owner round 6 (was "Sad si A.")
    /* owner round 5: the owner's outro copy, one run (the question's pause squeezed to 0.2 s); round 10: v4 Ivan reads plain "frizer" (edge needed "frizér") */
    { id: "cta", who: "kenan", gap: 0.25, say: "Imaš li ti svoju listu klijenata? Napiši FRIZER u komentar i dobiješ aplikaciju besplatno.", speak: "Imaš li ti svoju listu klijenata? Napiši frizer u komentar i dobiješ aplikaciju besplatno.", squeeze: { maxPause: 0.25, keep: 0.2 } },
  ],
  music: Object.assign({}, window.Z.music, { edit: { stops: [["stopA", "backA"], ["stopB", "backB"], ["stopC", "backC"]], endFade: "cta", endFadeLen: 1.9, endGain: 0.3, tailFade: 1.0,   // r5: the track fades to 0 over the film's last 1.0 s
    shift: "shift", preLoop: 48.0 } }),   // r3: the track starts at cue shift (as in v2); before it, the bars that lead into 48.0 s (a 2-bar repeat of 0.0, 140 BPM)
  cues: (L) => {
    const c = {}, s = (i) => L.s(`l${i}`), e = (i) => L.e(`l${i}`), w = (i, x) => L.w(`l${i}`, x);
    /* the five tiers: slap (polaroid on the row), push in, the clip, pull out (each move 0.6 s) */
    const MV = 0.6;
    /* r3: the opening (h1, h2) runs before v2's frame 0; c.shift = v2's frame 0 on the film clock. Everything below is v2, shifted.
       r7: line 1 ends exactly at v7's τ 2.84 (startAt), so c.shift = 5.0 (v7 3.0) and everything after line 1 is v7's, 2.0 s later */
    const O = c.shift = Math.round((e(1) - 2.84) * 1000) / 1000;
    /* r7 opening (no toss, no pick-up): the clipper runs through h1; as Haris ends Kenan switches it off (clipDie) and lowers it to his side (lowK,
       still in his hand). On "Eh, pazi" his free hand takes the top polaroid off the stack (reachP, liftP: the lift sound) and lifts it up beside
       his head, face to us, 1.8× (upP, as r4–r6); held there, then from putP the r5 move down-left onto the F row, slapF on "ef" (end of the word).
       Inside the F clip (the shop hidden) the clipper hand goes back up to Haris's head (raise0 → raise1), so he comes out of the photo cutting. */
    c.clipRun = 0; c.clipDie = L.e("h1") - 0.12; c.lowK = c.clipDie + 0.05;
    /* r8 (owner: "putting down the F frame is slow"): the put-down is one quick 0.28 s move (putP → the row at slapF − 0.02, ease-in + a settle);
       the face-to-camera hold stays 0.8 s, so the reach / lift start 0.32 s later than v8 (the lift sound moves with the lift) */
    c.slapF = L.we("l1", "ef") + 0.02; c.putP = c.slapF - 0.3;
    c.upP = c.putP - 0.8; c.liftP = c.upP - 0.6; c.reachP = c.liftP - 0.34;
    c.inF = c.slapF + 0.4; c.outF = Math.max(c.inF + MV + 1.2, w(1, "slobodan") - 0.05);   // r7: push-in 0.4 s after the slap (v7 0.16) so the first bubble "U F ti ide ko ne dođe," reads before it
    c.raise0 = c.inF + MV + 0.1; c.raise1 = c.raise0 + 0.5;
    c.spin = c.inF + MV + 0.05; c.dm = w(1, "sutra") - 0.1;
    c.slapD = s(3) + 0.06; c.inD = c.slapD + 0.2; c.door = c.inD + MV - 0.15; c.climb = L.w("l4", "mali") - 0.05; c.outD = Math.max(c.inD + MV + 1.2, e(4) - 0.15);
    c.stand = s(5) - 0.04; c.pull = s(6) - 0.02;
    c.cutD = s(5) - 0.04;   // owner round 9b: no pull-back out of the D photo; hard cut from inside the D clip to the bench on Tarik's line
    c.stopA = s(7) - 0.04; c.backA = e(7) + 0.12; c.eto = e(7) - 0.55;   // r4: Dino's "eto!" just before "dvojicu" (measured in the take: the word starts ~0.52 s before the line's end; the build's Whisper words put it 0.3 s late)
    /* r4: everything after line 7 hangs off the line's END (as in v4: slapC = e(7) + 0.523), so the new take only shifts it */
    /* r9: line 7b (Dino "Jesam reko.") lengthens the eto bench shot; A = where v9's e(7) now sits for everything after it (l8 keeps its 0.22 s gap to A) */
    const A = c.r9A = L.s("l8") - 0.22;
    c.slapC = A + 0.523; c.etoOut = A + 0.403;   // etoOut = v4's eto + 1.0 (the cut back to the tier list)
    c.inC = c.slapC + 0.2; c.closeC = L.w("l9", "Ovako") - 0.25; c.outC = Math.max(c.closeC + 1.15, e(9) - 0.05);
    c.lift = s(10) + 0.85;
    c.slapA = s(11) + 0.04; c.inA = c.slapA + 0.2; c.dmA = c.inA + 0.3; c.doorA = c.inA + 1.2; c.thumb = c.doorA + 0.5; c.outA = Math.max(c.doorA + 0.8, e(11) - 0.3);
    c.point = s(12) + 0.05; c.uuu = L.w("l13", "javiš") + 0.12; c.handDn = s(13) + 0.2;
    c.slapS = s(14) - 0.1; c.inS = c.slapS + 0.2; c.sitS = c.inS + MV; c.payS = w(14, "plati") - 0.1; c.outsideS = w(14, "ostavi") - 0.3; c.stars = c.outsideS + 0.25; c.outS = Math.max(c.stars + 0.65, e(14) - 0.5);
    c.on1 = s(7) - 0.4; c.die1 = s(10) + 0.1; c.shut = s(16) - 0.02; c.stopB = s(16) - 0.02; c.backB = s(17) - 0.02;
    c.reach = s(17) + 0.05; c.grab = c.reach + 0.38; c.up = c.grab + 0.5; c.tapAdd = w(17, "Posebni") - 0.05; c.type = c.tapAdd + 0.36; c.tapPct = w(17, "minus") - 0.18; c.tapSave = w(17, "dvadeset") + 0.12; c.row = c.tapSave + 0.05;
    c.scroll = s(19) - 0.25; c.tapInfo = w(19, "Ko") - 0.3; c.str = w(19, "dođe") - 0.05; c.putDown = e(19) + 0.05; c.down = c.putDown + 0.5;
    c.hold = s(20) + 0.25; c.take = s(21) - 0.05; c.stick = w(21, "Be.") + 0.05; c.stopC = c.stick; c.laugh = c.stick + 0.1;
    c.cta = L.s("cta") + 0.1; c.backC = L.s("cta"); c.filmEnd = L.e("cta") + 0.6; c.brand = c.filmEnd; c.endCard = c.cta;
    /* r5: the outro text in three steps, each as Kenan starts saying it: the question (glass + c.cta), the big instruction, the sub line */
    c.big = L.w("cta", "Napiši") - 0.06; c.sub = L.w("cta", "dobiješ") - 0.12;
    c.slaps = [c.slapF, c.slapD, c.slapC, c.slapA, c.slapS, c.stick];
    c.taps = [c.tapAdd, c.tapPct, c.tapSave, c.tapInfo];
    c.runs = [c.doorA + 0.12, c.doorA + 0.34, c.doorA + 0.56];
    c.keys = Array.from({ length: 6 }, (_, i) => c.type + 0.06 + i * 0.075);
    return c;
  },
  /* [cue, file, offset, volume, peak (= the file's measured onset), maxDur] */
  sfx: [
    ["clipDie", "clipper-die.wav", 0, 0.2, 0, 0.7], ["liftP", "flip-a.mp3", 0, 0.4, 0, 0.5],   // r3: the opening (r5: the bite tear and v2's tear at shift + 0.02 are gone: no tape in the teeth any more)
    ["dm", "buzz-0.42.wav", 0, 0.5, 0], ["spin", "tick.wav", 0, 0.3, 0.016],
    ["door", "door-bell.mp3", 0, 0.42, 0.012, 1.3], ["climb", "thud.wav", 0, 0.3, 0],
    ["stand", "flip-a.mp3", 0, 0.3, 0, 0.5], ["pull", "assets/sfx/dl/cloth.mp3", 0, 1.2, 0, 0.6],
    ["closeC", "whoosh-short.mp3", 0, 0.14, 0.067],
    ["on1", "clipper-on.wav", 0, 0.18, 0.028, 1.0], ["die1", "clipper-die.wav", 0, 0.2, 0, 0.7], ["lift", "clipper-on.wav", 0, 0.2, 0.028, 1.0], ["dmA", "buzz-0.42.wav", 0, 0.45, 0], ["doorA", "assets/sfx/dl/slam.mp3", 0, 0.32, 0.587, 1.2],
    ["uuu", "ooh-fade.wav", 0, 0.3, 0, 1.3], ["payS", "assets/sfx/dl/money.wav", 0, 0.5, 0.197], ["stars", "chime-tight.wav", 0, 0.32, 0.021],
    ["shut", "clipper-die.wav", 0, 0.22, 0, 0.7], ["grab", "flip-a.mp3", 0, 0.45, 0, 0.5],
    ["row", "chime-tight.wav", 0, 0.3, 0.021], ["scroll", "whoosh-short.mp3", 0, 0.1, 0.067], ["str", "whoosh-short.mp3", 0, 0.12, 0.067],
    ["putDown", "thud.wav", 0.35, 0.22, 0], ["laugh", "laugh-short.wav", 0, 0.35, 0, "cta"],   // owner round 10: the laugh stops at the outro (cta, the glass), 0.12 s fade
  ],
  ambience: [["clipper-on.wav", "clipRun", "clipDie", 0.18], ["shop-ambience.mp3", "stopA", "backA", 0.05], ["shop-ambience.mp3", "stopB", "backB", 0.05], ["shop-ambience.mp3", "stopC", "backC", 0.05]],
  sfxLists: [["slaps", "slap.wav", 0.5, 0.0], ["taps", "click-soft.mp3", 0.45, 0.045], ["runs", "assets/sfx/dl/step.wav", 0.35, 0.062], ["keys", "key-press.mp3", 0.25, 0.073]],   // r7: r6's steps0/steps1 (walk, pick-up) are gone
});
