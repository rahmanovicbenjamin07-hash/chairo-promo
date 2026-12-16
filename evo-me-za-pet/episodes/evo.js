/* episodes/evo.js: "Evo me za pet" (the owner-approved script, NARACIJA.md).
   Part 1 (node + browser): lines, music stops, cues, sfx.  Part 2 (browser): the picture (Z.picture).  Part 3: the DOM layer (Z.film). */
Object.assign(window.Z, {
  /* r7 (ElevenLabs takes): a5 gap 1.75 → 1.9 (a4 is 0.15 s shorter: the 3rd car pass → door keeps v6's 0.55 s); n2 gap 2.0533 → 1.7533
     (n1 is 0.30 s longer: D5, Lejla's "?", keeps v6's ≈ 1.0 s) */
  vo: [
    { id: "a1", who: "adnan", gap: 0.12, say: "Evo me za pet minuta brate", speak: "Evo me za pet minuta brate" },
    { id: "k1", who: "kenan", gap: 0.08, say: "Znači pola jedanaest.", speak: "Znači pola jedanaest." },
    { id: "a2", who: "adnan", gap: 0.12, say: "Krenuo sam", speak: "Krenuo sam" },
    { id: "a3", who: "adnan", gap: 0.42, say: "Skrećem", speak: "Skrećem" },
    { id: "a4", who: "adnan", gap: 0.42, say: "Parkiram", speak: "Parkiram!" },
    { id: "a5", who: "adnan", gap: 1.9, say: "Sorry brate, malo sam zakasnio...", speak: "Sori brate malo sam zakasnio" },
    { id: "a6", who: "adnan", gap: 0.06, say: "...a možeš mi i bradu?", speak: "A možeš mi i bradu?" },
    { id: "e1", who: "edin", gap: 1.5, say: "Ja sam bio u pola jedanaest", speak: "Ja sam bio u pola jedanaest" },
    { id: "n1", who: "nar", gap: -0.146791666666667, say: "I tako ti ode cijela subota.", speak: "I tako ti ode cijela subota." },   // r8: e1 (Martin) ends 14.6568 (v7 14.61): this gap keeps n1 at v7's exact 14.51, so everything after e1 is unchanged
    { id: "n2", who: "nar", gap: 1.7533, say: "Sljedeće subote Kenan radi preko Čeira.", speak: "Sljedeće subote Kenan radi preko Čeira." },
    { id: "n3", who: "nar", gap: 0.1, say: "Dva sata prije termina Adnanu stigne podsjetnik.", speak: "Dva sata prije termina Adnanu stigne podsjetnik." },
    { id: "a7", who: "adnan", gap: 0.75, say: "Ma bolje pola dvanaest", speak: "Ma bolje pola dvanaest" },
    { id: "n4", who: "nar", gap: 1.0, say: "A u deset mu je mjesto već zauzeto.", speak: "A u deset mu je mjesto već zauzeto." },
    { id: "k2", who: "kenan", gap: 0.45, say: "Tvojih pet minuta je moja subota.", speak: "Tvojih pet minuta je moja subota." },
    { id: "cta", who: "kenan", gap: 0.15, say: "Koliko si ti najviše kasnio? Napiši u komentar.", speak: "Koliko si ti najviše kasnio? Napiši u komentar.", squeeze: { maxPause: 0.12, keep: 0.1 } },   // r7: ElevenLabs take = one call with the "?" (the squeeze cuts its pause); r4: the comment ask (no "?" in the TTS: it left 0.9 s of dead air)
  ],
  /* ---------- music: ONE dead stop: from "…bradu?" until the domino starts (the bench turns to the clock, Edin under its tail) ---------- */
  /* r8 (Edin recast to Martin, his −5 dB dropped): v7's VREF (sfx levels) and master gains replayed, so every sample outside e1 stays v7's */
  vref: 0.5794793963432312, mixGains: [1.9724227361148534, 1.0592537251772889],
  music: Object.assign({}, window.Z.music, { edit: { stops: [["stop", "domino"]], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } }),

  /* ---------- cues (every time from the voice) ---------- */
  cues: (L) => {
    const c = {};
    /* 1. frame 0: the split. Top: Adnan in bed typing. Bottom: Kenan mid-cut, his phone on the counter lights up */
    c.dm1 = L.w("a1", "pet") - 0.1;                 // the DM pops out of Adnan's phone (top) + lands on Kenan's lock screen (bottom)
    c.unsplit = L.s("k1") - 0.22;                    // the top panel slides up, the shop takes the whole frame
    c.nod = L.w("k1", "jedanaest") - 0.05;           // Kenan: a small nod, never looks up
    /* 2. three lies vs the truth (one shot each, >= 1 s) */
    c.sofa = L.s("a2") - 0.12; c.dm2 = L.s("a2") + 0.02;
    c.kiosk = L.s("a3") - 0.12; c.dm3 = L.s("a3") + 0.02;
    c.bench = L.s("a4") - 0.12; c.dm4 = L.s("a4") + 0.02;
    c.car1 = c.bench + 0.1; c.car2 = c.car1 + 0.78; c.car3 = c.car2 + 0.78;    // the car passes the shop window 3 times; the 3rd: the bench follows it
    c.cars = [c.car1, c.car2, c.car3];
    /* 3. he comes in (10:26), sits; "…a možeš mi i bradu?" → DEAD STOP: the bench turns to the clock */
    c.door = L.s("a5") - 0.4;
    c.walk = c.door + 0.38;
    c.sit = L.e("a5") - 0.12;
    c.flat = L.w("a6", "bradu") - 0.15;              // Kenan: a small flat look (no overacting)
    c.stop = L.e("a6") + 0.03;                       // the music stops dead
    c.turn = c.stop + 0.1;                           // the bench: heads + eyes to the wall clock (~0.5 s), hold
    c.clockPan = c.turn + 0.62;                     // the camera follows their eyes up to the clock (10:27)
    c.edin = L.s("e1") - 0.12;                       // the camera finds Edin (the 10:30)
    /* 4. r3: THE DOMINO, one planned chain (owner on v2 17–21 s: "insanely boring… I want to close the video"). n1 starts as Edin's
       line ends; every beat is CAUSED by the one before, the camera never stops, a real sound on every event, each beat >= 0.9 s:
       D1 the cards fall (the camera trucks right with the wave, the clock whirls, the window warms) → D2 the wave hits the 16:40
       "Pauza" card: the camera lands on Kenan biting a sandwich mid-cut, the next client taps his watch → D3 the 19:00 card tips:
       the street goes dark, the streetlight clunks on, the clock lands on 20:45 (tick), the 19:00 client nods off → D4 Kenan's glance
       leads to his gym bag: his mate knocks on the door glass, taps his wrist, shrugs, leaves → D5 his phone buzzes: Lejla "?" */
    /* r4 (owner on v3: the cards "too high, no one will catch the reference"; 17–19 s "so many scene changes and zooms, no one gets
       what happened"): D1 = the day's booking cards BIG on a board right over the bench (their own faces on them), the camera trucks
       right with the wave; then ONE steady shot (Kenan, the chair, the side window + the clock): 16:40 the bite + the client taps his
       watch → ONE time jump on a clock tick (window dark, hands sweep to 20:45, the 19:00 client dozing); one calm pan to the door (D4);
       D5 as before. */
    c.domino = L.s("n1") - 0.05; c.d1 = c.domino;                          // D1 (the music picks up, Adnan's card tips)
    c.d2 = c.d1 + 1.15; c.d3 = c.d1 + 2.2; c.d5 = c.d1 + 2.85;   // r6 (n2 gap 3.72 → 2.0533: everything after D5 moves exactly 50 frames = 1.667 s earlier) (owner: the mate knocking "is not connected, no one understands"): D4 (the pan to the door + the mate) is cut; the steady shot ends where the pan began and D5 follows (d3 = only the 19:00 client's nod phase)
    /* the cards (0 = 10:00 Adnan, 1 = 10:30 Edin, 2 = 11:00 (bC), 3 = 12:00 (bA), … 8 = 16:40 Pauza): cardHit[i] = card i lands on card
       i + 1; the wave speeds up (8 clacks), the last ones run on past the frame */
    { const G = [0.18, 0.15, 0.13, 0.11, 0.1, 0.09, 0.08]; let h = c.d1 + 0.32; c.cardHit = [h]; G.forEach((g) => c.cardHit.push(h += g)); }
    c.cardTip = c.cardHit.map((h, i) => (i ? c.cardHit[i - 1] : c.d1 + 0.1));
    c.clacks = c.cardHit.slice(0, 8);                                       // heard: the 8 hits
    c.lunch = c.d1 + 0.7;                                                    // (off screen) the next client is in the chair
    c.d2m = c.d2 - 0.12;                                                     // the whip D1 → the steady shot lands at d2 (its whoosh: d2m + 0.12)
    c.bite = c.d2 + 0.5;                                                     // a) 16:40 the big bite (standing, mid-cut)
    c.sweep0 = c.d2 + 0.8;                                                   // b) the hands start to sweep, the window goes dark …
    c.dusk = c.sweep0; c.lamp = c.d2 + 0.98;                                  // … the streetlight clunks on …
    c.tick2 = c.d2 + 1.16;                                                   // … the hands land on 20:45 (one hard tick) = the soft swap
    c.late = c.tick2;                                                        // the 19:00 client is in the chair (a soft swap on the tick)
    c.d3m = c.tick2;
    c.glance = c.d1 + 2.7;                                                   // Kenan's tired glance down, just before the whip to his phone
    c.night = c.d1 + 2.6;                                                    // the door glass turns see-through (night) as in v5
    c.creepEnd = c.d1 + 4.5;                                                 // the clock creeps 20:45 → 20:52 at v5's rate (the steady shot's frames stay as v5)
    c.gf = c.d5; c.gfIn = c.gf + 0.2;                                        // D5: the foreground phone, Lejla's "?"
    /* 5. next Saturday 08:00: the reminder, he moves it himself */
    c.bed = L.s("n2") - 0.12;
    c.buzz = L.w("n2", "Čeira") - 0.05;
    c.sitUp = L.s("n3") - 0.05;
    c.ph = L.s("n3") + 0.3;
    c.sweep = L.w("n3", "podsjetnik") - 0.05;
    c.tapNf = L.e("n3") + 0.02;
    c.tapPom = L.s("a7") + 0.04;
    c.next = c.tapPom + 0.62;                         // Kenan is already the card in the middle: "Nastavi"
    c.swipe = c.next + 0.16;                         // the time drum rolls to 11:30 under "pola dvanaest"
    c.tapMove = L.e("a7") + 0.14;
    c.done = c.tapMove + 0.1;
    c.taps = [c.tapNf, c.tapPom, c.next, c.tapMove];
    /* 6. the shop, 10:00 sharp: Kenan's lock screen (moved + the new booking), Tarik in the chair */
    /* r2: "Pomjereno" holds >= 1 s (it runs 0.3 s into n4), then the whip to the shop; the lock screen wakes after the whip
       (sharp on arrival), both banners hold sharp ~1 s, then the move to Tarik on "zauzeto" */
    c.shop2 = L.s("n4") + 0.3;
    c.phOut = c.shop2;
    c.wake = c.shop2 + 0.17;
    c.pull = L.w("n4", "zauzeto") + 0.18;
    /* 7. 19:00: he locks the door on time, bag on his shoulder: the line over his shoulder */
    c.front = L.s("k2") - 0.45;
    c.key = c.front + 0.12;
    c.turnK = L.s("k2") - 0.08;
    /* 8. the glass outro over the still-playing scene; the film ends ~0.6 s after the last word */
    c.cta = L.s("cta") - 0.05; c.endCard = c.cta;
    c.filmEnd = L.e("cta") + 0.6; c.brand = c.filmEnd;
    c.whooshes = [c.sofa, c.kiosk, c.bench, c.domino, c.d2m + 0.12, c.gf, c.bed, c.shop2, c.front];   // r3: a whoosh on every whip
    c.steps = [c.walk + 0.1, c.walk + 0.55, c.walk + 1.0, c.walk + 1.42];   // Adnan's steps to the chair
    c.keysS = c.sofa + 0.3; c.flop = c.sofa + 0.69;                          // the sofa: the keys slide out under the lifted cushion; it flops back
    c.pour = c.kiosk + 0.04; c.cupDown = c.kiosk + 0.92;                     // the kiosk: the machine pours, the cup is set on the counter
    c.push2 = c.wake + 0.42;                                                 // r3: the two pushes on Kenan's phone land one after the other
    return c;
  },

  /* ---------- r3: THE SOUND PASS (tools/build.mjs Z.fx): ONE real sound per story event, its PEAK set relative to the voice (db),
     the effects duck under a word (never the voice). Files: assets/sfx (film library) + assets/sfx/dl (Freesound CC0, CREDITS.md). ---------- */
  sfx: [], sfxLists: [],
  fxDuckDb: -4, bedDuckDb: -7,
  fx: (() => {
    const F = [];
    const ev = (name, at, f, db, o = {}) => F.push(Object.assign({ name, at, f, db }, o));
    /* the clipper bed under every shop shot (stops dead with the music on "…bradu?") */
    [["0", "sofa"], ["bench", "stop"], ["d1", "bed"], ["shop2", "front"]].forEach(([a, b], i) => F.push({ name: `clipper bed ${i + 1}`, bed: true, at: a === "0" ? 0 : a, to: b, f: "es/clipper-cut.wav", ss: 0.45, db: -20, fadeIn: 0.15, fade: 0.2 }));
    /* 1. the split: the DM goes out of Adnan's phone; Kenan's phone buzzes on the counter */
    ev("DM sent: evo me", "dm1", "dl/msg-send.wav", -5, { off: -0.08 });
    ev("Kenan's phone buzzes (counter)", "dm1", "dl/vibrate-wood.wav", -7, { off: 0.3, len: 0.62 });
    /* 2. three lies vs the truth */
    ev("whoosh (whip to sofa)", "sofa", "dl/whoosh.wav", -10, { peak: 0.28, len: 0.75, fade: 0.3 });
    ev("DM sent: krenuo sam", "dm2", "dl/msg-send.wav", -5, { off: -0.04 });
    ev("keys jingle (under the cushion)", "keysS", "dl/keys.wav", -6);
    ev("cushion flop", "flop", "dl/cushion.wav", -5);
    ev("whoosh (whip to kiosk)", "kiosk", "dl/whoosh.wav", -10, { peak: 0.28, len: 0.75, fade: 0.3 });
    ev("DM sent: skrećem", "dm3", "dl/msg-send.wav", -5, { off: -0.04 });
    ev("coffee machine pours", "pour", "dl/coffee-pour.wav", -6, { len: 0.85, fade: 0.3 });
    ev("cup set on the counter", "cupDown", "dl/cup-down.wav", -6);
    ev("whoosh (whip to bench)", "bench", "dl/whoosh.wav", -10, { peak: 0.28, len: 0.6, fade: 0.25 });
    ev("DM sent: parkiram", "dm4", "dl/msg-send.wav", -5, { off: -0.02 });
    ev("car pass 1", "car1", "dl/car-pass.wav", -7, { off: 0.36, peak: 0.45, fade: 0.3 });
    ev("car pass 2 (louder)", "car2", "dl/car-pass.wav", -5, { off: 0.36, peak: 0.45, fade: 0.3 });
    ev("car pass 3 (loudest)", "car3", "dl/car-pass.wav", -3, { off: 0.36, peak: 0.45, fade: 0.35 });
    ev("bench heads turn (rustle)", "car3", "dl/rustle.wav", -9, { off: 0.08 });
    /* 3. he comes in, sits; the dead stop */
    ev("door handle", "door", "dl/door-handle.wav", -7, { off: -0.08, peak: 0.07, len: 0.45, fade: 0.15 });
    ev("door bell", "door", "door-bell.mp3", -6, { off: 0.18, len: 1.1, fade: 0.4 });
    [0, 1, 2, 3].forEach((k) => ev(`footstep ${k + 1}`, "walk", "dl/step.wav", -12, { off: [0.1, 0.55, 1.0, 1.42][k], len: 0.45, fade: 0.2 }));
    ev("chair takes his weight", "sit", "dl/chair-sit.wav", -6, { off: -0.05 });
    ev("DEAD STOP: one hard wall-clock tick", "turn", "dl/clock-tick.wav", -1, { off: 0.02 });
    ev("whoosh (whip to D1)", "domino", "dl/whoosh.wav", -10, { peak: 0.28, len: 0.6, fade: 0.25 });
    /* 4. D1–D5 (the planned chain) */
    for (let i = 0; i < 8; i++) ev(`D1 domino clack ${i + 1}`, `clacks.${i}`, i % 2 ? "dl/clack-b.wav" : "dl/clack-a.wav", -7 + i * 0.4, { peak: 0.004 });
    ev("whoosh (D2: board → the steady shot)", "d2m", "dl/whoosh.wav", -10, { off: 0.12, peak: 0.28, len: 0.6, fade: 0.25 });
    ev("16:40 the big bite", "bite", "dl/bite.wav", -4, { peak: 0.13 });
    ev("time jump: streetlight clunks on", "lamp", "dl/streetlight-clunk.wav", -4, { peak: 0.05 });
    ev("time jump: clock lands on 20:45 (hard tick)", "tick2", "dl/clock-tick.wav", -4);
    ev("whoosh (D5: whip to the counter)", "gf", "dl/whoosh.wav", -10, { peak: 0.28, len: 0.55, fade: 0.25 });
    ev("D5 the phone buzzes hard: Lejla ?", "gfIn", "dl/vibrate-wood.wav", -3, { len: 0.68 });
    /* 5. next Saturday */
    ev("whoosh (whip to bed)", "bed", "dl/whoosh.wav", -10, { peak: 0.28, len: 0.6, fade: 0.25 });
    ev("phone buzzes on the pillow (strong)", "buzz", "dl/vibrate-strong.wav", -3, { peak: 0.04 });
    ev("notification: Termin uskoro", "ph", "notification.mp3", -6, { off: 0.12, len: 1.0, fade: 0.4 });
    ["tapNf", "tapPom", "next", "tapMove"].forEach((k) => ev(`tap (${k})`, k, "click-soft.mp3", -7, { off: -0.02 }));
    ev("confirm: Pomjereno", "done", "ting.wav", -6, { off: 0.04 });
    /* 6. the shop, 10:00 */
    ev("whoosh (whip to the shop)", "shop2", "dl/whoosh.wav", -10, { peak: 0.28, len: 0.6, fade: 0.25 });
    ev("push 1 on Kenan's phone (Termin pomjeren)", "wake", "notification.mp3", -6, { off: 0.02, len: 0.45, fade: 0.2 });
    ev("push 2 on Kenan's phone (Novi termin)", "push2", "notification.mp3", -6, { len: 0.7, fade: 0.3 });
    /* 7. 19:00: keys, the lock, the bag on his shoulder */
    ev("whoosh (whip to 19:00)", "front", "dl/whoosh.wav", -10, { peak: 0.28, len: 0.6, fade: 0.25 });
    ev("keys at the lock", "front", "dl/keys.wav", -7, { off: 0.0, ss: 0.25, len: 0.55, fade: 0.2 });
    ev("lock click", "key", "es/lock-cut.wav", -5, { off: 0.1, ss: 0.95, len: 0.6, fade: 0.25 });
    ev("gym bag onto his shoulder", "turnK", "dl/bag-shoulder.wav", -7, { off: -0.02 });
    return F;
  })(),
});

/* ================================================================ PART 2: THE PICTURE (browser only) ================================================================
   Sets (one plane at Z 1000 = the people; the wall just behind at Z 1030; the floor planks at the people's plane):
     shop   Brko Barber: front window (the street, the car) · the waiting bench (3 guys) · the door · the gym bag · the side window ·
            the analog clock · mirror + chair (Kenan beside it, never behind) · the counter with Kenan's phone in a stand · the domino shelf
     home   Adnan's room: the bed (one sock), bedside table + headphones, TV + console, the sofa (keys), the window
     kiosk  the coffee counter (coffee to go), the street behind
     front  the shop from outside at 19:00 (door, sign, window)
   Times of day only through the windows (and the clock); the room light never changes. */
window.Z.picture = function (W) {
  const { c, LS, LE, E, sm, eo, e3, lin, inW, clamp, lerp, f1, blink, setA, setT, setO, cam, mixC, drift, jolt, face, whipIn, whipOut, mover, zArm, drawArm, shoulder, svgAt, rect, circ, ell, path, line, txt, planks, clockG, poseClock, S, INK, GOLD, CHROME, CHROME2 } = W;
  const PROP = W.PROP, byId = W.byId;
  const g = (id, x, y, body, s = 1, r = 0) => `<g id="${id}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${body}</g>`;
  const SMO = (x) => x * x * (3 - 2 * x);
  P2.MOOD.dozing = ["eyesC", "browN", "mF"];   // r3: the 19:00 client nodding off (eyes shut, flat mouth)

  /* ---------------- the cast (Kenan = the established 2D Kenan of jesi-budan: yellow tee, quiff) ---------------- */
  const LOOK = {
    kenan: { shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", hairC: "#2A1D15", skin: S.b, pants: "#2B2B33", browC: "#2A1D15", browW: 6, belt: false },
    adnan: { shirt: "#3E8E6A", top: "hoodie", acc2: "#2F7354", hair: "side", hairC: "#6B4020", skin: S.a, pants: "#33405E", browC: "#4A2A18", browW: 6, belt: false },
    edin: { shirt: "#4C7FC9", top: "tee", acc2: "#3A68AA", hair: "fade", hairC: "#1b1512", beard: true, beardC: "#1b1512", skin: S.c, pants: "#2B2B33", browC: "#1b1512", belt: false },
    benA: { shirt: "#C8463C", top: "puffer", hair: "short", hairC: "#2A1D15", skin: S.b, pants: "#3B4870", browC: "#2A1D15", belt: false },
    benC: { shirt: "#7C5EA6", top: "sweater", acc2: "#6A4E92", hair: "curly", hairC: "#3A2716", skin: S.a, pants: "#2B2B33", browC: "#3A2716", belt: false },
    c0: { shirt: "#E9E4D8", top: "tee", hair: "buzz", hairC: "#1b1512", skin: S.b, pants: "#2B2B33", browC: "#1b1512", belt: false },
    cL: { shirt: "#E9E4D8", top: "tee", hair: "short", hairC: "#8A5A2B", skin: S.a, pants: "#2B2B33", browC: "#6B4420", belt: false, stache: "#8A5A2B" },
    cN: { shirt: "#E9E4D8", top: "tee", hair: "curly", hairC: "#1b1512", skin: S.c, pants: "#2B2B33", browC: "#1b1512", belt: false },
    tarik: { shirt: "#E9E4D8", top: "tee", hair: "side", hairC: "#1b1512", skin: S.b, pants: "#2B2B33", browC: "#1b1512", belt: false, beard: true, beardC: "#2a1d15" },
    /* r3: Kenan's gym mate (D4): young, a charcoal gym hoodie, a tight fade, darker skin; nobody else in the film looks like him */
    pDino: { shirt: "#5E8F4A", top: "tee", hair: "short", hairC: "#3A2716", skin: S.c, browC: "#3A2716", belt: false },
    pEmir: { shirt: "#C27A3A", top: "tee", hair: "buzz", hairC: "#1b1512", skin: S.b, browC: "#1b1512", belt: false, beard: true, beardC: "#1b1512" },
    pHaris: { shirt: "#3E6E9E", top: "tee", hair: "curly", hairC: "#6B4020", skin: S.a, browC: "#4A2A18", belt: false },
    pKerim: { shirt: "#8A4E8E", top: "tee", hair: "side", hairC: "#14100e", skin: S.b, browC: "#14100e", belt: false },
    mate: { shirt: "#3D4450", top: "hoodie", acc2: "#2E343E", hair: "fade", hairC: "#14100e", skin: S.d, pants: "#1E2026", browC: "#14100e", browW: 6, belt: false },
  };
  /* Adnan at home: boxers (bare legs), ONE sock (white, his left foot), the other foot bare */
  const boxerize = (svg, L) => svg
    .replace(/(<g class="legL"><rect [^>]*?)fill="[^"]*"/, `$1fill="${L.skin}"`).replace(/(<g class="legR"><rect [^>]*?)fill="[^"]*"/, `$1fill="${L.skin}"`)
    .replace(/(<g class="legL">[\s\S]*?<ellipse [^>]*?)fill="[^"]*"/, `$1fill="#F4F2EC"`).replace(/(<g class="legR">[\s\S]*?<ellipse [^>]*?)fill="[^"]*"/, `$1fill="${L.skin}"`)
    .replace('<g class="legL">', `<g class="legL"><rect x="52" y="384" width="23" height="34" rx="6" fill="#F4F2EC"/>`)
    .replace('<g class="upper">', `<path d="M34 292 L126 292 L124 352 L84 352 L80 330 L76 352 L36 352Z" fill="#3B5A9A"/><path d="M48 300 V346 M70 300 V340 M92 300 V340 M114 300 V346" stroke="rgba(255,255,255,.22)" stroke-width="5"/><g class="upper">`);
  const elBoxers = (id, L, x, y) => `<div class="pp" id="${id}" style="left:${x - 80}px;top:${y - 432}px">${P2.wrap(boxerize(P2.svg(id, L), L))}</div>`;

  /* ---------------- shared props ---------------- */
  const LEATHER = "#2B2C30", LEATH2 = "#1E1F22";
  const chairBack = () => rect(-56, 330, 112, 60, LEATHER, 24) + rect(-20, 350, 40, 40, CHROME2, 6) + rect(-156, 376, 312, 218, LEATHER, 44) + rect(-128, 398, 256, 174, LEATH2, 32);
  const chairFront = () => rect(-160, 564, 320, 50, LEATHER, 22) + rect(-160, 596, 320, 18, LEATH2, 8) + rect(-194, 492, 46, 106, LEATHER, 18) + rect(148, 492, 46, 106, LEATHER, 18)
    + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10) + rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME);
  const shins = (x, col, y0 = 552) => [-1, 1].map((sx) => { const x0 = x + (sx < 0 ? -36 : 6); return rect(x0, y0, 30, 636 - y0, col, 12) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); }).join("");
  /* the cape: ONE clean drape from the neck, no outlines (memory) */
  const cape = (x, col, y = 640 - 432 + 70) => `<g transform="translate(${x} 0)"><path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="${col}"/><path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="rgba(255,255,255,.35)"/></g>`;
  const cup = () => rect(-16, -30, 32, 48, "#F4F1EA", 6) + rect(-18, -38, 36, 10, "#2B2C30", 4) + rect(-16, -12, 32, 14, "#B07A4A", 2);   // coffee to go, origin = grip centre
  const sandwich = () => path("M-34 -6 Q-36 -22 -18 -24 L22 -24 Q38 -22 34 -6Z", "#E2B26B") + rect(-36, -8, 72, 8, "#6FA24E", 3) + rect(-34, -2, 68, 6, "#D2563F", 3) + path("M-34 4 L34 4 Q36 14 22 16 L-22 16 Q-36 14 -34 4Z", "#E2B26B");
  const gymBag = (shadow = true) => path("M-120 -10 Q-124 -96 -60 -100 L60 -100 Q124 -96 120 -10 Q118 0 104 0 L-104 0 Q-118 0 -120 -10Z", "#2E3F5C") + rect(-118, -64, 236, 10, "rgba(0,0,0,.18)", 5)
    + path("M-60 -98 Q0 -176 60 -98", "none", 'stroke="#1E2A40" stroke-width="12"') + rect(-26, -100, 52, 14, "#1E2A40", 5) + path("M-90 -40 Q-60 -54 -30 -40", "none", 'stroke="#E7C266" stroke-width="6"') + (shadow ? ell(0, 4, 128, 10, "rgba(0,0,0,.16)") : "");   // r6: the floor shadow only when it stands on the floor
  const msgIcon = () => `<svg viewBox="0 0 24 24" width="26" height="26"><path d="M12 4C7 4 3.5 7.2 3.5 11.2c0 2.1 1 4 2.6 5.3L5.6 20l3.6-1.8c.9.3 1.8.4 2.8.4 5 0 8.5-3.2 8.5-7.4S17 4 12 4z" fill="#fff"/></svg>`;

  /* ---------------- the time of day in the windows (the room light never changes) ---------------- */
  const SKY = { day: ["#BFE1F0", "#E8F3F6"], after: ["#F2C98E", "#F8E2B8"], night: ["#1C2742", "#2A3858"], dusk: ["#2A3456", "#4A4E78"], morn: ["#CDE6F2", "#F6E9CC"] };
  const hexMix = (a, b, q) => "#" + [1, 3, 5].map((k) => Math.round(lerp(parseInt(a.substr(k, 2), 16), parseInt(b.substr(k, 2), 16), q)).toString(16).padStart(2, "0")).join("");
  /* r3: D1 the window warms (day → afternoon) while the cards fall; r4: the time jump darkens it (afternoon → night, 0.36 s, on the sweep) */
  const skyAt = (t) => (t >= c.d1 && t < c.dusk) ? [hexMix(SKY.day[0], SKY.after[0], E(c.d1, c.d2, t, SMO)), 0]
    : (t >= c.dusk && t < c.bed) ? [hexMix(SKY.after[0], SKY.night[0], E(c.dusk, c.tick2, t, SMO)), 0.55 * E(c.dusk, c.tick2, t, SMO)]
    : (t >= c.front) ? [SKY.dusk[0], 0.55] : (t >= c.bed && t < c.shop2) ? [SKY.morn[0], 0] : [SKY.day[0], 0];
  /* the wall clock (minutes since 00:00) */
  /* r4: D1 the hands whirl 10:27 → 16:40 (off frame); the steady shot: 16:40 … one sweep to 20:45 (lands with a hard tick); D4 20:52; D5 21:10 */
  const clockAt = (t) => t < c.door ? 600 + 2 + Math.floor(E(0, c.door, t, lin) * 20) : t < c.domino ? 626 + (t >= c.edin ? 1 : 0)
    : t < c.d2 ? 627 + 373 * E(c.d1, c.d2 - 0.05, t, SMO)
    : t < c.sweep0 ? 1000 + 2 * E(c.d2, c.sweep0, t, lin)
    : t < c.tick2 ? 1002 + 243 * E(c.sweep0, c.tick2, t, (x) => x * x)
    : t < c.gf ? 1245 + 7 * E(c.tick2, c.creepEnd, t, lin) : t < c.bed ? 1270 : 600;
  const winStreet = (id, w, h, opt = {}) => {   // a street seen through a window (0,0 = the window's top-left)
    let s = `<rect id="${id}Sky" x="0" y="0" width="${w}" height="${h}" fill="${SKY.day[0]}"/>`;
    s += [[0.02, 0.38, "#D9B8A0"], [0.36, 0.3, "#C7CFC4"], [0.64, 0.42, "#E2D2B4"]].map(([x, ww, col], i) => `<g class="bld">${rect(x * w, h * (0.18 + 0.08 * i), ww * w, h, col)}${[0, 1, 2].map((r) => [0, 1].map((q) => rect(x * w + 18 + q * (ww * w / 2), h * (0.26 + 0.08 * i) + r * 74, Math.max(6, ww * w / 2 - 36), 44, "rgba(40,50,70,.28)", 4)).join("")).join("")}</g>`).join("");
    s += rect(0, h * 0.78, w, h * 0.22, "#8E9297") + rect(0, h * 0.78, w, 8, "#B9BCBF");
    s += `<rect id="${id}Dark" x="0" y="0" width="${w}" height="${h}" fill="#0E1426" opacity="0"/>`;
    /* r3: a streetlight (it clunks on at dusk in the domino): the post, the arm, the head; the warm pool of light once it is on */
    if (opt.lamp) { const lx = w * opt.lamp, ty = h * 0.3, gy = h * 0.78, hx = lx - Math.min(70, w * 0.28);
      s += `<g id="${id}LampOn" opacity="0"><path d="M${f1(hx - 18)} ${f1(ty + 14)} L${f1(hx - w * 0.42)} ${f1(gy + 20)} L${f1(hx + w * 0.42)} ${f1(gy + 20)} L${f1(hx + 18)} ${f1(ty + 14)}Z" fill="#FFD98A" opacity=".22"/>${ell(hx, gy + 8, w * 0.4, 14, "#FFD98A", 'opacity=".35"')}${circ(hx, ty + 14, 34, "#FFE7A8", 'opacity=".45"')}</g>`
        + rect(lx - 5, ty, 10, gy - ty + 8, "#2B2C30") + path(`M${f1(lx)} ${f1(ty + 4)} Q${f1(lx)} ${f1(ty - 12)} ${f1(hx + 12)} ${f1(ty - 8)} L${f1(hx)} ${f1(ty - 8)}`, "none", 'stroke="#2B2C30" stroke-width="8"')
        + path(`M${f1(hx - 22)} ${f1(ty + 6)} Q${f1(hx)} ${f1(ty - 16)} ${f1(hx + 22)} ${f1(ty + 6)}Z`, "#2B2C30") + `<rect id="${id}Bulb" x="${f1(hx - 14)}" y="${f1(ty + 4)}" width="28" height="8" rx="4" fill="#5A5E66"/>`; }
    if (opt.car) s += `<g id="${opt.car}" transform="translate(-600 ${h * 0.95}) scale(0.6)">${PROP.car("#3F6FB0")}</g>`;
    return `<svg x="${opt.x}" y="${opt.y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="hidden">${s}</svg>`;
  };
  const poseWin = (id, t) => { const k = skyAt(t); setA(`${id}Sky`, "fill", k[0]); setO(`${id}Dark`, k[1]);
    if (byId(`${id}LampOn`)) { const on = t >= c.lamp && t < c.bed; setO(`${id}LampOn`, on ? (t < c.lamp + 0.06 ? 0.5 : 1) : 0); setA(`${id}Bulb`, "fill", on ? "#FFF3C9" : "#5A5E66"); } };

  /* ================= SHOP ================= */
  const MATE = { x: -535 };
  const FGZ = 700, KX = 110, CX = 310, BX = [-1150, -1048, -946], DOOR = { x0: -640, x1: -430 }, CLK = { x: 0, y: -60, r: 62 }, BAG = { x: -320, y: 640 }, PH = { x: 700, y: 300, s: 0.4 };
  /* r5: where the side window + clock hang in 16.16–19.51 (transforms of #swG / #clkG; window = (-340…-80, -190…150), clock = (0, -60)) */
  const NEAR = { sw: "translate(-78 140) scale(0.54) translate(340 190)", clk: "translate(118 118) scale(0.75) translate(0 60)" };
  const SHOPWALL = "#ECE5D8", SLAT = "#D9C3A2", SLAT2 = "#CDB492";
  /* r3: the day's bookings on a high shelf over the windows (left of the clock): Adnan's 10:00 knocks the whole Saturday over */
  const DOM0 = -1720, DY = -430;   // v3's high shelf (kept in the wall: it is in the untouched shots' frames)
  /* r4: D1 the day's booking cards BIG on a board right over the bench: each card = time, client name, his round face (like the app's
     portraits); 10:30 Edin over Edin, 11:00 over the curly guy (bC), 12:00 = the guy in the red puffer (bA). Shown only in D1. */
  const CARDS = [["10:00", "Adnan", "#C8343B", "adnan"], ["10:30", "Edin", 0, "edin"], ["11:00", "Mirza", 0, "benC"], ["12:00", "Senad", 0, "benA"], ["13:00", "Dino", 0, "pDino"],
    ["14:00", "Emir", 0, "pEmir"], ["15:00", "Haris", 0, "pHaris"], ["16:00", "Kerim", 0, "pKerim"], ["16:40", "Pauza", "#E0A93A", 0]];
  const BX0 = -1180, BSP = 140, BY = 236, CW = 50, CHT = 262;   // card i: bottom-right pivot at (BX0 + i·BSP + CW, BY)
  const BOARD = { x0: -1226, x1: -240 };
  function shopWall() {
    let s = rect(-2600, -2400, 6200, 3050, SHOPWALL);
    for (let x = 60; x < 1000; x += 34) s += rect(x, -700, 20, 1350, x % 68 < 34 ? SLAT : SLAT2);                // oak slats behind the mirror + counter
    for (let x = 1140; x < 3100; x += 34) s += rect(x, -700, 20, 1350, x % 68 < 34 ? SLAT : SLAT2);              // … and behind the domino shelf
    s += rect(-2600, 600, 6200, 40, "#CFC6B6");                                                                  // the skirting
    /* the front window (floor-high, the street, the car) */
    s += rect(-1640, -320, 410, 900, "#2B2C30", 10) + winStreet("fw", 380, 870, { x: -1625, y: -305, car: "carW" }) + rect(-1640, 120, 410, 12, "#2B2C30");
    /* the door (the glass panel shows the street) */
    s += rect(DOOR.x0 - 16, -250, DOOR.x1 - DOOR.x0 + 32, 890, "#3A3B40", 8);
    s += `<g id="doorOut">${winStreet("dw", DOOR.x1 - DOOR.x0, 870, { x: DOOR.x0, y: -235, lamp: 0.85 })}</g>`;
    /* the side window + the clock above it */
    s += `<g id="swG">` + rect(-340, -190, 260, 340, "#2B2C30", 10) + winStreet("sw", 236, 316, { x: -328, y: -178, lamp: 0.72 }) + `</g>`;   // r5: grouped (moved near the people in 16.16–19.51)
    s += `<g id="clkG">` + clockG("clk", CLK.x, CLK.y, CLK.r) + `</g>`;
    /* the mirror (behind the chair) and the sign */
    s += rect(CX - 130, -280, 260, 560, "#2B2C30", 30) + rect(CX - 118, -268, 236, 536, "#C9DDE3", 22) + path(`M${CX - 70} -268 L${CX - 20} -268 L${CX - 118} -60 L${CX - 118} -170Z M${CX + 30} -268 L${CX + 54} -268 L${CX - 80} 268 L${CX - 104} 268Z`, "rgba(255,255,255,.4)");
    s += rect(-40, -520, 760, 120, INK, 18) + txt(340, -437, 64, "#F2EFE6", "BRKO BARBER", 'letter-spacing="6"');
    /* r3: the domino shelf (a long oak ledge over the windows, two brackets) */
    s += rect(DOM0 - 70, DY, -45 - (DOM0 - 70), 24, "#8E6A45", 6) + rect(DOM0 - 70, DY + 24, -45 - (DOM0 - 70), 9, "rgba(0,0,0,.15)");
    [DOM0 + 40, -300].forEach((x) => { s += path(`M${x} ${DY + 24} h22 v40 Q${x + 22} ${DY + 70} ${x} ${DY + 70}Z`, "#6E5034"); });
    return s;
  }
  function doorPanel() {   // the door leaf (opens towards us: it narrows to the hinge on the left)
    /* r3: the leaf is a frame round a real glass opening (x0+20 … x1−20, −205 … 520). By day the glass reads as before (the upper pane
       a solid blue-grey, the lower part door-coloured); at night (D4) it turns see-through: the dark street, the streetlight, his mate */
    const gx = DOOR.x0 + 20, gw = DOOR.x1 - DOOR.x0 - 40;
    return `<g id="doorLeaf"><path d="M${DOOR.x0} -235 h${DOOR.x1 - DOOR.x0} v875 h${-(DOOR.x1 - DOOR.x0)}Z M${gx} -205 v725 h${gw} v-725Z" fill="#4A4C52" fill-rule="evenodd"/>`
      + `<g id="glassDay"><rect x="${gx}" y="-205" width="${gw}" height="430" fill="#798D98"/><rect x="${gx}" y="225" width="${gw}" height="295" fill="#4A4C52"/></g>`
      + `<rect id="glassNight" x="${gx}" y="-205" width="${gw}" height="725" fill="#9FC3D2" opacity="0"/>`
      + `<rect x="${DOOR.x1 - 36}" y="300" width="14" height="70" rx="7" fill="${CHROME}"/></g>`;
  }
  function bench() {
    return rect(-1210, 548, 540, 34, "#8E6A45", 8) + rect(-1190, 582, 22, 58, "#5E4630", 4) + rect(-712, 582, 22, 58, "#5E4630", 4);
  }
  function counter() {
    let s = rect(520, 470, 400, 170, "#3A3B40", 10) + rect(510, 462, 420, 18, "#8E6A45", 6);
    s += rect(560, 380, 34, 82, "#2E7A78", 9) + rect(569, 368, 16, 14, INK, 4) + rect(820, 398, 30, 64, "#C8343B", 8) + rect(858, 410, 26, 52, GOLD, 8);   // bottles
    s += path(`M${PH.x - 60} 462 L${PH.x + 60} 462 L${PH.x + 40} 420 L${PH.x - 40} 420Z`, "#1E1F22");                                                       // the phone stand
    return s;
  }
  const kphHost = `<div id="kphH" style="position:absolute;left:${PH.x}px;top:${PH.y}px;width:0;height:0;transform:scale(${PH.s})"></div>`;
  function cardsSvg() {
    /* drawn right to left so a falling card lies IN FRONT of the next one (v3) */
    const face = (i, lk) => `<clipPath id="pfc${i}" clipPathUnits="userSpaceOnUse"><circle cx="80" cy="112" r="68"/></clipPath>`
      + `<g transform="translate(0 -176) scale(0.6) translate(-80 -112)"><circle cx="80" cy="112" r="72" fill="#E6DFD0"/><g clip-path="url(#pfc${i})"><circle cx="80" cy="112" r="68" fill="#DCE7EE"/>${P2.svg(`pf${i}`, LOOK[lk])}</g></g>`;
    const icon = () => `<g transform="translate(0 -176) scale(1.25)">${circ(0, 0, 34, "#F6E3B4")}<g transform="translate(0 2) scale(0.78)">${sandwich()}</g></g>`;
    return CARDS.map((q, i) => [q, i]).reverse().map(([[tm, nm, hc, lk], i]) => `<g id="dc${i}" transform="translate(${BX0 + i * BSP} ${BY})">`
      + `<rect x="${-CW - 3}" y="${-CHT - 3}" width="${2 * CW + 6}" height="${CHT + 6}" rx="15" fill="rgba(0,0,0,.18)"/>`
      + `<rect x="${-CW}" y="${-CHT}" width="${2 * CW}" height="${CHT}" rx="13" fill="#FBF8F0"/>`
      + `<path d="M${-CW} ${-CHT + 13} Q${-CW} ${-CHT} ${-CW + 13} ${-CHT} H${CW - 13} Q${CW} ${-CHT} ${CW} ${-CHT + 13} V${-CHT + 26} H${-CW}Z" fill="${hc || "#2B2C30"}"/>`
      + (lk ? face(i, lk) : icon())
      + `<text x="0" y="-86" font-family="Plus Jakarta Sans" font-weight="800" font-size="37" letter-spacing="-1.5" fill="${INK}" text-anchor="middle">${tm}</text>`
      + `<text x="0" y="-44" font-family="Plus Jakarta Sans" font-weight="700" font-size="25" fill="#55585E" text-anchor="middle">${nm}</text></g>`).join("");
  }
  /* the board: a dark "SUBOTA" header + an oak ledge over the bench (D1 only; its cards fall) */
  function boardSvg() {
    const { x0, x1 } = BOARD;
    return rect(x0, -122, x1 - x0, 74, INK, 10) + txt(-1015, -73, 34, "#F2EFE6", "SUBOTA · TERMINI", 'letter-spacing="3"')
      + rect(x0, BY, x1 - x0, 20, "#8E6A45", 6) + rect(x0, BY + 20, x1 - x0, 8, "rgba(0,0,0,.15)")
      + [x0 + 40, -700, x1 - 40].map((x) => path(`M${x} ${BY + 20} h18 v30 Q${x + 18} ${BY + 56} ${x} ${BY + 56}Z`, "#6E5034")).join("")
      + `<g>${cardsSvg()}</g>`;
  }
  /* r3: D2 Kenan cuts with one hand (kA + the trimmer) and eats with the other (kB + half a sandwich; bitten after the bite) */
  const sandBit = () => path("M-34 -6 Q-36 -22 -18 -24 L4 -24 Q-6 -14 4 -4 Q-6 6 4 16 L-22 16 Q-36 14 -34 4Z", "#E2B26B") + rect(-36, -8, 40, 8, "#6FA24E", 3) + rect(-34, -2, 36, 6, "#D2563F", 3);
  const kenArms = svgAt(-600, -600, 1400, 1400, zArm("kA", LOOK.kenan.shirt, S.b, 30) + zArm("kB", LOOK.kenan.shirt, S.b, 30) + `<g id="kTrim">${PROP.trimmer()}</g><g id="kSand" opacity="0"><g id="kSand0">${sandwich()}</g><g id="kSand1" opacity="0">${sandBit()}</g></g>`);
  const adnWalkArms = svgAt(-1200, -600, 2000, 1400, zArm("aA", LOOK.adnan.shirt, S.a, 30) + `<g id="aCup">${cup()}</g>`);
  W.SET.shop = () => [
    { Z: 1030, html: svgAt(-2600, -2400, 6200, 3050, shopWall()) },
    /* r4: D1 the booking board over the bench (only in D1: it comes in on the whip and leaves on the next one) */
    { Z: 1029, on: (t) => inW(t, c.domino, c.d2), html: svgAt(-1300, -200, 1200, 500, boardSvg()) },
    { Z: 1000, html: svgAt(-2600, 560, 6200, 1200, planks(600, 1700, 640, { tones: ["#C9A27A", "#BE9670", "#D1AB84", "#B88E66"], ln: "#A47E58" })) },
    /* r3: D4 his mate outside the door (gym hoodie, his own bag), seen only through the door glass (clipped to it) */
    { Z: 1000, html: `<div style="position:absolute;left:${DOOR.x0 + 20}px;top:-205px;width:${DOOR.x1 - DOOR.x0 - 40}px;height:725px;overflow:hidden"><div id="mateW" style="position:absolute;left:${-(DOOR.x0 + 20)}px;top:205px;width:0;height:0">${P2.el("mate", LOOK.mate, MATE.x, 640)}${svgAt(MATE.x - 300, 100, 600, 600, `<g id="mBag"><path d="M${MATE.x + 58} 492 L${MATE.x - 34} 410" stroke="#1E2A40" stroke-width="11" stroke-linecap="round"/><g transform="translate(${MATE.x + 66} 538) scale(0.5)">${gymBag().replace("#2E3F5C", "#7A2F35")}</g></g>` + zArm("mA", LOOK.mate.shirt, LOOK.mate.skin, 28) + `<g id="mWatch" opacity="0">${rect(-9, -7, 18, 14, "#141414", 4)}</g>` + zArm("mB", LOOK.mate.shirt, LOOK.mate.skin, 28) + `<g id="mKnock" opacity="0" fill="none" stroke="#F2EFE6" stroke-width="4" stroke-linecap="round"><path d="M14 -20 L22 -32 M22 -6 L36 -10 M18 10 L30 16"/></g>`)}</div><div id="mateNight" style="position:absolute;left:0;top:0;width:100%;height:100%;background:rgba(14,20,38,.28)"></div></div>` },
    { Z: 1000, html: svgAt(-1300, -300, 1000, 1000, `<g id="doorL">${doorPanel()}</g>`) },
    /* the bench + the three guys */
    { Z: 1000, html: P2.el("bA", LOOK.benA, BX[0], 640) + P2.el("bE", LOOK.edin, BX[1], 640) + P2.el("bC", LOOK.benC, BX[2], 640) },
    { Z: 1000, html: svgAt(-1300, 400, 800, 400, bench() + shins(BX[0], LOOK.benA.pants, 582) + shins(BX[1], LOOK.edin.pants, 582) + shins(BX[2], LOOK.benC.pants, 582)) },
    /* the gym bag by the door (untouched all day) */
    { Z: 1000, html: svgAt(BAG.x - 200, 300, 400, 400, g("bagG", BAG.x, BAG.y, gymBag())) },
    /* the chair + whoever sits in it + the cape */
    { Z: 1000, html: svgAt(-200, 100, 1000, 700, `<g transform="translate(${CX} 0)">${chairBack()}</g>`) },
    { Z: 1000, html: P2.el("c0", LOOK.c0, CX, 640) + P2.el("cL", LOOK.cL, CX, 640) + P2.el("cN", LOOK.cN, CX, 640) + P2.el("cT", LOOK.tarik, CX, 640) + P2.el("adC", LOOK.adnan, CX, 640) },
    { Z: 1000, html: svgAt(-200, 100, 1000, 700, `<g transform="translate(${CX} 0)">${chairFront()}</g><g id="chShins">${shins(CX, "#2B2B33")}</g>${["c0", "cL", "cN", "cT"].map((k, i) => `<g id="cape_${k}">${cape(CX, ["#2E7A78", "#D9843A", "#6B4FA0", "#3F6FB0"][i])}</g>`).join("")}<g id="adCup">${cup()}</g>`
      /* r3: D2 the waiting client's arms come up under the cape (cape-coloured sleeves): the left wrist with the watch, the right hand taps it */
      + zArm("wL", "#D9843A", S.a, 26) + `<g id="wWatch" opacity="0">${rect(-10, -8, 20, 16, "#141414", 4)}${rect(-6, -4, 12, 8, "#9FC3D2", 2)}</g>` + zArm("wR", "#D9843A", S.a, 26)) },
    /* the counter, the phone in its stand */
    { Z: 1000, html: svgAt(400, 300, 700, 400, counter()) + kphHost },
    /* Kenan (beside the chair, in front of its arm) + Adnan walking in */
    { Z: 1000, html: P2.el("ken", LOOK.kenan, KX, 640) + kenArms },
    { Z: 1000, html: P2.el("adW", LOOK.adnan, -530, 640) + adnWalkArms },

    /* r2: the counter in the FOREGROUND with Kenan's phone in its stand (only at 21:10 and 10:00): the phone sits low right, true-scale
       lock screen; Kenan cutting behind it stays readable */
    { Z: FGZ, on: (t) => inW(t, c.gf, c.bed) || inW(t, c.shop2, c.front), html: fgCounter() },
  ];
  function fgCounter() {
    const C = SH.fg, kf = 1000 / (FGZ - C.z), at = (sx, sy) => [C.x + (sx - 540) / kf, C.y + (sy - 960) / kf], u = (px) => px / kf;
    const W0 = 430, ps = W0 / 412 / kf, [cx, cy] = at(820, 1792 - 433 * W0 / 412), [x0, y0] = at(-600, 1792), [x1] = at(1700, 0), [, yb] = at(0, 2600);
    let v = rect(x0, y0, x1 - x0, u(30), "#9C7650", u(6)) + rect(x0, y0 + u(26), x1 - x0, u(10), "rgba(0,0,0,.18)") + rect(x0, y0 + u(34), x1 - x0, yb - y0, "#3A3B40");
    const [sx0, sy0] = at(820 - 150, 1792 - 60), [sx1] = at(820 + 150, 0);
    v += path(`M${f1(sx0)} ${f1(sy0)} L${f1(sx1)} ${f1(sy0)} L${f1(sx1 + u(30))} ${f1(y0)} L${f1(sx0 - u(30))} ${f1(y0)}Z`, "#1E1F22");   // the stand's lip in front of the phone's foot
    return `<div id="kph2H" style="position:absolute;left:${f1(cx)}px;top:${f1(cy)}px;width:0;height:0;transform:scale(${ps.toFixed(5)})"></div>` + svgAt(x0, y0 - u(80), x1 - x0, yb - y0 + u(80), v);
  }

  /* ================= HOME ================= */
  const AB = { x: -610, y: 602 }, HIP = { x: -610, y: 470 }, SOF = { x: 1180, y: 640 }, PP = { x: -772, y: 420 };
  function homeWall() {
    let s = rect(-2600, -2400, 5600, 3050, "#D7DEE2");
    s += rect(-2600, 600, 5600, 40, "#C2CACF");
    s += rect(-320, -330, 380, 470, "#F4F4F2", 12) + winStreet("hw", 340, 430, { x: -300, y: -310 }) + rect(-130, -310, 10, 430, "#F4F4F2");   // the window over the bed
    s += rect(1050, -260, 300, 220, "#E9A86B", 8) + rect(1066, -244, 268, 188, "#2E7A78", 6) + circ(1200, -150, 50, "#E7C266");                // a poster (plain shapes)
    return s;
  }
  function bedBack() {
    return rect(-830, 230, 100, 410, "#5A6478", 22) + rect(-820, 470, 1010, 110, "#EDEAE2", 18) + rect(-820, 560, 1010, 60, "#8E6A45", 8) + rect(-810, 620, 26, 20, "#5E4630") + rect(160, 620, 26, 20, "#5E4630")
      + `<g id="pillow">${ell(-690, 448, 92, 44, "#FBF9F4")}${path("M-760 440 Q-690 420 -620 440", "none", 'stroke="#E2DED4" stroke-width="5"')}</g>`
      /* r2: the phone on the pillow, face up (tilted to us): dark while he sleeps; on the buzz the screen lights (a glow round it,
         the banner bar on it) and it shakes between small vibration lines */
      + `<g id="pPhoneG" transform="translate(${PP.x} ${PP.y})"><ellipse id="pGlow" cx="0" cy="0" rx="92" ry="46" fill="#CFE3FF" opacity="0"/><g id="pPhone" transform="rotate(-6)"><rect x="-42" y="-21" width="84" height="42" rx="10" fill="#141414"/><rect x="-37" y="-17" width="74" height="34" rx="7" fill="#2A3140"/><g id="pScr" opacity="0"><rect x="-37" y="-17" width="74" height="34" rx="7" fill="#9DB4D8"/><rect x="-32" y="-11" width="64" height="13" rx="4" fill="#F4F6FA"/><rect x="-28" y="-8" width="7" height="7" rx="2" fill="#141414"/><rect x="-18" y="-7" width="30" height="3" rx="1.5" fill="#141414"/><rect x="-18" y="-2" width="22" height="2.5" rx="1.2" fill="#8A93A3"/></g></g>`
      + `<g id="pVib" opacity="0" fill="none" stroke="#141414" stroke-width="5" stroke-linecap="round"><path d="M-56 -14 Q-64 0 -56 14"/><path d="M-68 -22 Q-80 0 -68 22"/><path d="M56 -14 Q64 0 56 14"/><path d="M68 -22 Q80 0 68 22"/></g></g>`
      + rect(-1010, 450, 150, 190, "#8E6A45", 10) + path("M-990 448 Q-935 380 -880 448", "none", 'stroke="#232327" stroke-width="14" stroke-linecap="round"') + rect(-1004, 428, 30, 40, "#232327", 10) + rect(-896, 428, 30, 40, "#232327", 10)   // bedside table + headphones
      + rect(300, 470, 480, 170, "#3A3B40", 10) + rect(330, 180, 420, 270, INK, 14) + `<svg x="346" y="196" width="388" height="238" viewBox="0 0 388 238"><rect width="388" height="238" fill="#4E9E54"/><g id="tvGame">${rect(0, 0, 388, 60, "#6A7FA8")}${circ(194, 150, 40, "none", 'stroke="#F2EFE6" stroke-width="4"')}<g id="tvBall">${circ(0, 0, 9, "#fff")}</g></g></svg>`
      + rect(520, 450, 120, 20, "#232327", 5) + rect(400, 500, 110, 50, "#1E1F22", 8) + ell(600, 520, 40, 16, "#232327");   // TV, console, controller
  }
  /* r2: the blanket. Sitting up against the headboard: it covers him from the waist, a hill over the bent knees, and his two feet
     poke out under its hem (his left in the white sock, the right one bare). Lying (next Saturday, asleep): flat up to his neck.
     One path, the same commands in both states, so sitting up morphs it (lie 0 … 1). */
  const BLK_UP = [[-740, 458], [-660, 448], [-584, 452], [-584, 384], [-530, 384], [-476, 388], [-480, 456], [-468, 576], [-740, 576]];
  const BLK_LIE = [[-700, 438], [-500, 433], [-300, 430], [-80, 440], [140, 462], [176, 470], [172, 560], [172, 576], [-760, 576]];
  const blkD = (lie) => { const P = BLK_UP.map((p, i) => [f1(lerp(p[0], BLK_LIE[i][0], lie)), f1(lerp(p[1], BLK_LIE[i][1], lie))]);
    return `M${P[0]} Q${P[1]} ${P[2]} Q${P[3]} ${P[4]} Q${P[5]} ${P[6]} L${P[7]} L${P[8]}Z`.replace(/,/g, " "); };
  const feet = () => `<g id="bFeet" transform="translate(-56 0)">`
    + ell(-394, 449, 35, 15, "#CFC9BB") + ell(-395, 445, 33, 12, "#FFFFFF") + rect(-430, 434, 18, 24, "#3B5A9A", 5) + ell(-366, 446, 8, 7, "rgba(0,0,0,.05)")                     // his left foot (further back): the white sock, blue band
    + ell(-388, 468, 34, 14, S.a) + circ(-358, 463, 8, S.a) + path("M-366 470 Q-360 474 -354 470", "none", 'stroke="rgba(0,0,0,.12)" stroke-width="2.5" stroke-linecap="round"')   // the bare right foot (in front), the big toe
    + `</g>`;
  function blanket() {
    return feet() + `<path id="blkt" d="${blkD(0)}" fill="#7FA6C9"/>` + `<path id="blktL" d="M-700 492 Q-620 482 -570 488 M-560 420 Q-530 404 -500 410" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="8" stroke-linecap="round"/>`;
  }
  /* r2: his phone in bed next Saturday: a real DOM iPhone INSIDE the room layer (it scales with the camera, true size to him), held at
     his chest; his hoodie arms (the film's own zArm: sleeve to the wrist, round hands) come up to its lower corners, the hands behind it */
  const PA = { x: -610, y: 398, s: 0.14 };
  const phAHost = `<div id="phAH" style="position:absolute;left:${PA.x}px;top:${PA.y}px;width:0;height:0;opacity:0"><div id="phAS" style="position:absolute;left:0;top:0;width:0;height:0;transform:scale(${PA.s})"></div></div>`;
  const bedArms = svgAt(-900, 200, 600, 500, zArm("bL", LOOK.adnan.shirt, S.a, 28) + zArm("bR", LOOK.adnan.shirt, S.a, 28));
  function sofa() {
    return rect(SOF.x - 20, 360, 560, 150, "#B85A3C", 30) + rect(SOF.x - 60, 420, 70, 220, "#A84E33", 24) + rect(SOF.x + 510, 420, 70, 220, "#A84E33", 24) + rect(SOF.x - 10, 520, 540, 110, "#A84E33", 16)
      /* r3: his keys, under the cushion (they jingle out when he lifts it) */
      + `<g id="sKeys" transform="translate(${SOF.x + 200} 512)">${circ(0, 0, 13, "none", 'stroke="#C9CED3" stroke-width="5"')}${path("M8 6 L34 18 L32 24 L26 22 L24 28 L18 25 L6 12Z", "#E7C266")}${path("M-6 8 L-14 36 L-8 38 L-6 32 L0 33 L4 12Z", "#C9CED3")}</g>`;
  }
  const homeArms = svgAt(-1200, -200, 3000, 1200, zArm("hL", LOOK.adnan.shirt, S.a, 30) + zArm("hR", LOOK.adnan.shirt, S.a, 30));
  W.SET.home = () => [
    { Z: 1030, html: svgAt(-2600, -2400, 5600, 3050, homeWall()) },
    { Z: 1000, html: svgAt(-2600, 560, 5600, 1200, planks(600, 1700, 640, { tones: ["#B9A18A", "#AE957E", "#C2AA92", "#A88E76"], ln: "#96806A" })) },
    { Z: 1000, near: 60, html: svgAt(-1100, 100, 2000, 600, bedBack()) + svgAt(SOF.x - 100, 300, 800, 400, sofa()) },
    { Z: 1000, near: 60, html: `<div id="adBW" style="position:absolute;left:0;top:0;width:0;height:0;transform-origin:${HIP.x}px ${HIP.y}px">${elBoxers("adB", LOOK.adnan, AB.x, AB.y)}</div>` },
    { Z: 1000, near: 60, html: svgAt(-1100, 300, 1400, 400, blanket()) },
    { Z: 1000, near: 60, html: bedArms },
    { Z: 1000, near: 60, html: phAHost },
    { Z: 1000, html: elBoxers("adS", LOOK.adnan, SOF.x - 40, SOF.y) + svgAt(SOF.x - 100, 300, 800, 400, `<g id="cush">${rect(-10, -70, 260, 80, "#C9694A", 24)}</g>`) + homeArms },
  ];

  /* ================= KIOSK ================= */
  W.SET.kiosk = () => [
    { Z: 1200, html: svgAt(-2600, -2400, 5200, 3400, rect(-2600, -2400, 5200, 3400, "#CFE6F0")) + winStreet("kw", 2400, 1100, { x: -1200, y: -560 }) },
    { Z: 1000, html: svgAt(-1400, -700, 2800, 1500, rect(-1400, -700, 2800, 260, "#2B2C30") + txt(0, -520, 96, "#F2EFE6", "KAFA", 'letter-spacing="10"') + rect(-1400, -440, 140, 1100, "#2B2C30") + rect(1260, -440, 140, 1100, "#2B2C30")) },
    { Z: 1000, html: P2.el("adK", LOOK.adnan, 90, 640) },
    { Z: 1000, html: svgAt(-1400, 300, 2800, 900, rect(-1400, 556, 2800, 500, "#B98A5E") + rect(-1400, 640, 2800, 14, "rgba(0,0,0,.12)") + rect(-1420, 540, 2840, 24, "#8E6A45", 8)
      + rect(-290, 330, 170, 214, "#232327", 18) + rect(-276, 282, 142, 60, "#2B2C30", 14) + rect(-232, 380, 50, 30, CHROME2, 6) + `<rect id="kStream" x="-213" y="410" width="12" height="60" fill="#6B3E22"/>` + g("kCup", -207, 520, cup(), 1.1)
      + rect(420, 470, 130, 76, "#F4F1EA", 10) + rect(432, 452, 106, 24, "#E0D8C6", 8) + ell(-560, 540, 70, 14, "#E2B26B") + ell(-560, 528, 56, 14, "#E9BE7E")) },
  ];

  /* ================= FRONT (19:00) ================= */
  W.SET.front = () => [
    { Z: 1300, html: svgAt(-3000, -2600, 6000, 3400, `<rect id="frSky" x="-3000" y="-2600" width="6000" height="3400" fill="${SKY.dusk[0]}"/>`) },
    { Z: 1030, html: svgAt(-2600, -1400, 5200, 2100, rect(-2600, -900, 5200, 1540, "#E2D2B4") + rect(-160, -560, 980, 130, INK, 18) + txt(330, -470, 70, "#F2EFE6", "BRKO BARBER", 'letter-spacing="6"')
      + rect(-150, -330, 300, 970, "#2B2C30", 10) + rect(-126, -306, 252, 480, "#41506E") + rect(110, 260, 14, 70, CHROME, 7)
      + rect(250, -330, 640, 640, "#2B2C30", 10) + rect(266, -314, 608, 608, "#41506E") + `<g opacity=".5" transform="translate(560 -10)">${chairBack()}</g>` + rect(-1200, -330, 900, 640, "#2B2C30", 10) + rect(-1184, -314, 868, 608, "#41506E")) },
    { Z: 1000, html: svgAt(-2600, 560, 5200, 1200, rect(-2600, 640, 5200, 1100, "#A9ADB1") + rect(-2600, 630, 5200, 16, "#C9CDD0")) },
    { Z: 1000, html: P2.el("kF", LOOK.kenan, 20, 640) + P2.el("kBk", LOOK.kenan, 20, 640, true) + svgAt(-400, -100, 800, 900, `<g id="fBag">${gymBag(false)}</g>` + zArm("fL", LOOK.kenan.shirt, S.b, 30) + zArm("fA", LOOK.kenan.shirt, S.b, 30) + `<g id="fKey">${rect(-6, -14, 12, 28, CHROME, 4)}${circ(0, -18, 10, GOLD)}</g>`) },
  ];

  /* ================= the camera ================= */
  const SH = {
    /* the split (frame 0): bottom = Kenan cutting, the phone on the counter; top = Adnan typing in bed */
    spB: face(400, 314, 1.42, 1210), spT: face(-592, 276, 2.7, 869),   // r2: top = Adnan in bed big (head + torso fill the top half), feet in frame
    k1: face(215, 314, 2.1, 780), k1b: face(225, 314, 2.2, 770),
    sofa: face(SOF.x + 40, 300, 2.15, 740), sofa2: face(SOF.x + 60, 300, 2.25, 740),
    kiosk: face(-40, 314, 2.35, 760), kiosk2: face(-30, 314, 2.45, 760),
    bench: face(-1120, 384, 1.85, 1060), bench2: face(-1110, 384, 1.92, 1060),
    door: face(-500, 314, 1.95, 790), walk: face(-120, 314, 1.8, 790), chair: face(205, 380, 2.15, 760),
    benchC: face(-1035, 380, 2.05, 840), clock: cam(CLK.x - 60, CLK.y + 120, 2.0), edin: face(-1035, 380, 2.35, 860),
    /* r4: D1 the board over the bench (cards centred, the bench heads in the lower third); the steady shot (side window + clock + Kenan +
       the chair, a slow gentle push); D4 the door at the SAME scale (one calm pan, no zoom) */
    dom0: cam(-1130, 140, 2.2), dom1: cam(-900, 140, 2.2),
    /* r5: tighter (heads ≈ y 600–800, people ≈ 55 % of the frame), the window + clock moved down next to them (NEAR); same behaviour */
    st0: cam(175, 365, 2.5), st1: cam(176, 368, 2.56),
    d4: cam(-402, 368, 2.56), d4b: cam(-405, 370, 2.6),   // r5: the mate in the door glass left third, Kenan's gym bag right, both whole
    phone: cam(PH.x, 262, 3.9), phone2: cam(PH.x, 262, 4.1), gfA: cam(PH.x, 236, 4.7), gfB: cam(PH.x, 236, 5.0),
    n4: face(120, 314, 1.72, 1000),
    /* r2: the counter in the foreground (Kenan's phone in its stand, Z FGZ) with Kenan cutting behind it (21:10 and 10:00), then the move to Tarik */
    fg: face(300, 330, 1.75, 800), fg2: face(314, 334, 1.84, 800), tarik: face(215, 330, 2.35, 900),
    /* r2: asleep: the head + the pillow phone; the push on the buzz */
    bed: face(-690, 420, 3.0, 960), bed2: face(-722, 424, 3.35, 960),
    /* r2: sitting up with the phone at his chest (true size): upper body big; push to the banner; the app; back out on Pomjereno */
    up: face(-610, 206, 5.6, 330), ban: face(-610, 386, 8, 1280), app: face(-610, 380, 7.2, 1150),
    front: face(30, 314, 2.5, 900), front2: face(30, 314, 2.6, 890),   // r5: was k 2.1/2.2 (Kenan ≈ 45 %, a grey pavement band under him); same push, tighter
  };
  const sharp = [[c.flat - 0.02, c.flat + 0.2], [c.clockPan - 0.02, c.edin + 0.4], [c.stop - 0.02, c.stop + 0.4],
    [c.gf + 0.17, c.bed - 0.17], [c.buzz - 0.3, c.shop2 - 0.17], [c.shop2 + 0.17, c.front - 0.17],
    [c.d1 + 0.17, c.d2 - 0.16], [c.d2 + 0.16, c.gf]];   // r3/r4: the truck along the cards stays sharp (the times must read); the steady shot   // r2: no blur on the phone beats
  function shot(t) {
    const W_ = mover(t);
    if (t < c.sofa) {
      let C0 = mixC(SH.spB, SH.spB, 0);
      let top = { s: "home", C: drift(SH.spT, t, 0.3), off: 960 * E(c.unsplit, c.unsplit + 0.36, t, e3) };
      if (t >= c.unsplit) C0 = W_(SH.spB, mixC(SH.k1, SH.k1b, sm(c.unsplit + 0.4, c.sofa, t)), c.unsplit, 0.4, e3);
      return { s: "shop", C: whipOut(drift(C0, t, 0.3), t, c.sofa, 1, 520), top: t < c.unsplit + 0.4 ? top : null };
    }
    if (t < c.kiosk) return { s: "home", C: whipOut(whipIn(mixC(SH.sofa, SH.sofa2, sm(c.sofa, c.kiosk, t)), t, c.sofa, 1, 420), t, c.kiosk, 1, 520) };
    if (t < c.bench) return { s: "kiosk", C: whipOut(whipIn(drift(mixC(SH.kiosk, SH.kiosk2, sm(c.kiosk, c.bench, t)), t, 0.3), t, c.kiosk, 1, 420), t, c.bench, 1, 520) };
    if (t < c.domino) {
      let C0 = whipIn(mixC(SH.bench, SH.bench2, sm(c.bench, c.door, t)), t, c.bench, 1, 420);
      if (t >= c.door - 0.3) C0 = W_(SH.bench2, SH.door, c.door - 0.3, 0.4, e3);                     // a pan right to the door (same room)
      if (t >= c.walk + 0.2) C0 = W_(SH.door, SH.walk, c.walk + 0.2, 0.7, e3);                       // follow him in
      if (t >= c.sit - 0.35) C0 = W_(SH.walk, SH.chair, c.sit - 0.35, 0.45, e3);                      // he drops into the chair
      if (t >= c.stop) C0 = W_(SH.chair, SH.benchC, c.stop, 0.34, e3);                                // dead stop: the bench …
      if (t >= c.clockPan) C0 = W_(SH.benchC, SH.clock, c.clockPan, 0.4, e3);
      if (t >= c.edin) C0 = W_(SH.clock, SH.edin, c.edin, 0.36, e3);                                  // … Edin (the 10:30)
      C0 = jolt(C0, t, c.sit + 0.12, 0.5);
      return { s: "shop", C: whipOut(drift(C0, t, 0.25), t, c.domino, 1, 520) };
    }
    /* r4: D1 the truck along the board (sharp) → whip → ONE steady shot (Kenan, the chair, the side window + clock; only a slow push)
       → the whip to the counter (D5); r6: the pan to the door + D4 are cut */
    if (t < c.d2) return { s: "shop", C: whipOut(whipIn(mixC(SH.dom0, SH.dom1, E(c.d1 + 0.05, c.d2, t, SMO)), t, c.domino, 1, 420), t, c.d2, 1, 520) };
    if (t < c.gf) {
      const C0 = whipIn(mixC(SH.st0, SH.st1, E(c.d2, c.gf, t, lin)), t, c.d2, 1, 420);   // r6: no pan to the door (D4 cut); the push ends on the whip to D5
      return { s: "shop", C: whipOut(drift(C0, t, 0.12), t, c.gf, 1, 520) };
    }
    if (t < c.bed) return { s: "shop", C: whipOut(whipIn(drift(mixC(SH.fg, SH.fg2, sm(c.gf, c.bed, t)), t, 0.2), t, c.gf, 1, 420), t, c.bed, 1, 520) };
    if (t < c.shop2) {
      let C0 = whipIn(SH.bed, t, c.bed, 1, 420);
      if (t >= c.buzz - 0.1) C0 = W_(SH.bed, SH.bed2, c.buzz - 0.1, 0.5, e3);                       // the push on the buzz
      if (t >= c.sitUp) C0 = W_(SH.bed2, SH.up, c.sitUp, 0.5, e3);                                    // he sits up: his upper body + the phone
      if (t >= c.ph + 0.35) C0 = W_(SH.up, SH.ban, c.ph + 0.35, 0.6, e3);                              // a calm push to the banner (true size)
      if (t >= c.tapNf + 0.02) C0 = W_(SH.ban, SH.app, c.tapNf + 0.02, 0.4, e3);                       // the app
      if (t >= c.done) C0 = W_(SH.app, SH.up, c.done, 0.55, e3);                                       // Pomjereno: back out to his face
      return { s: "home", C: whipOut(drift(C0, t, 0.12), t, c.shop2, 1, 520) };
    }
    if (t < c.front) {
      let C0 = whipIn(drift(mixC(SH.fg, SH.fg2, sm(c.shop2, c.pull, t)), t, 0.2), t, c.shop2, 1, 420);
      if (t >= c.pull) C0 = W_(C0, SH.tarik, c.pull, 0.4, e3);
      return { s: "shop", C: whipOut(C0, t, c.front, 1, 520) };
    }
    return { s: "front", C: drift(whipIn(mixC(SH.front, SH.front2, sm(c.front, c.cta + 2.36, t)), t, c.front, 1, 420), t, 0.25) };   // r4: the push keeps v3's length (the longer outro line must not change k2)
  }

  /* ================= the poses (pure functions of t) ================= */
  const KH = (t) => [CX - 62 + 6 * Math.sin(t * 7), 640 - 432 + 70 + 96 + 26 * Math.sin(t * 5.3)];   // the trimmer hand at the client's temple: short strokes up the side
  function poseShop(t, C0) {
    poseClock("clk", CLK.x, CLK.y, clockAt(t));
    /* r5 (owner: "from 00:17 … we are looking at the insanely tall walls"): in the steady shot, the pan and D4 the side window and the
       clock hang lower, right by the people (the camera is tighter); the rest of the film keeps them where they were */
    const near = inW(t, c.d2, c.gf);
    setT("swG", near ? NEAR.sw : "");
    setT("clkG", near ? NEAR.clk : "");
    ["fw", "dw", "sw"].forEach((id) => poseWin(id, t));
    /* the car: three passes left → right across the front window */
    const pass = c.cars.findIndex((t0) => t >= t0 && t < t0 + 0.72);
    setT("carW", pass >= 0 ? `translate(${f1(-260 + 900 * E(c.cars[pass], c.cars[pass] + 0.72, t, lin))} 826) scale(0.5)` : "translate(-900 826) scale(0.5)");
    /* the door: opens (narrows to the hinge) for Adnan, closes behind him */
    const op = E(c.door, c.door + 0.3, t, eo) * (1 - E(c.walk + 0.55, c.walk + 0.85, t, e3));
    setT("doorLeaf", `translate(${DOOR.x0} 0) scale(${(1 - 0.82 * op).toFixed(3)} 1) translate(${-DOOR.x0} 0)`);
    /* the bench: bored; the 3rd car pass: all heads follow it; the dead stop: heads + eyes to the clock (up, right), hold */
    const p3 = E(c.car3, c.car3 + 0.72, t, lin), follow = inW(t, c.car3 - 0.05, c.car3 + 1.0) ? 1 : 0;
    const tc = E(c.turn, c.turn + 0.5, t, e3);
    ["bA", "bE", "bC"].forEach((id, i) => {
      const st = { sit: 70, noLegs: 1, bob: 0.8 * Math.sin(t * 1.6 + i), head: 1.5 * Math.sin(t * 0.9 + i * 2), blink: blink(t, 0.7 + i), look: 2 * Math.sin(t * 0.7 + i), lookY: 2, mood: i === 1 ? "flat" : "bored" };
      if (follow) Object.assign(st, { head: -10 + 18 * p3, look: -9 + 16 * p3, lookY: 0, blink: 0, mood: "flat" });
      if (t >= c.turn) Object.assign(st, { head: lerp(st.head, 9, tc), headX: 4 * tc, look: lerp(st.look, 9, tc), lookY: lerp(2, -9, tc), blink: 0, mood: i === 1 ? (t >= c.edin ? "stern" : "flat") : "stern" });
      if (t >= c.d1) {   // r4: D1 they look up at the board, eyes on the wave; when THEIR card tips, the face drops
        let wi = 0; c.cardTip.forEach((t0, k) => { if (t >= t0) wi = k; });
        const wx = BX0 + wi * BSP + 40 * E(c.cardTip[wi], c.cardHit[wi], t, lin), own = [3, 1, 2][i], dr = E(c.cardTip[own], c.cardTip[own] + 0.16, t, eo);
        Object.assign(st, { head: lerp(-3, 7, dr), headX: 0, headY: 7 * dr, look: lerp(clamp((wx - BX[i]) / 14, -9, 9), 2, dr), lookY: lerp(-9, 3, dr), blink: 0, mood: dr > 0.4 ? "sad" : "stunned" }); }
      P2.pose(byId(id), st);
    });
    /* who sits in the chair */
    const occ = t < c.door ? "c0" : t < c.lunch ? "adC" : t < c.late ? "cL" : t < c.bed ? "cN" : "cT";
    /* r4: the 16:40 client (orange) → the 19:00 client (purple, dozing): a soft swap on the clock's tick (a 0.2 s dissolve, not a cut) */
    const swp = E(c.late - 0.07, c.late + 0.07, t, lin), swapping = swp > 0 && swp < 1;
    const pdy = 0;
    const adIn = occ === "adC" ? t >= c.sit : true;
    ["c0", "cL", "cN", "cT", "adC"].forEach((k) => {
      const on = (k === occ && adIn) || (swapping && (k === "cL" || k === "cN"));
      const op = !swapping ? 1 : k === "cL" ? 1 - swp : k === "cN" ? swp : 1;
      { const bx = byId(k), o = String(+op.toFixed(3)); if (bx.__op !== o) { bx.style.opacity = o; bx.__op = o; } }
      const st = { on, sit: 70, noLegs: 1, noL: 1, noR: 1, y: k === "cN" ? pdy : 0, bob: 0.8 * Math.sin(t * 1.7), head: 1.2 * Math.sin(t * 1.1), blink: blink(t, 1.3), look: -4, lookY: 1, mood: "flat" };
      if (k === "adC") Object.assign(st, { noL: 0, noR: 1, armL: -6, mood: t >= LS("a6") ? "smile" : "grin", look: -7, head: -3 + 1.5 * Math.sin(t * 1.4) });   // relaxed, a grin: he expects it
      if (k === "cL") Object.assign(st, { look: -4, lookY: 9, mood: "stern", head: -4 });   // r3: eyes on his watch (tapping it)
      if (k === "cN") { const nod = ((t - c.d3) * 1.1 % 1 + 1) % 1; Object.assign(st, { mood: "dozing", blink: 0, head: -2 + 13 * nod * nod, headY: 4 * nod, look: 0 }); }   // r3: nodding off
      if (k === "cT") Object.assign(st, { mood: "smile", look: -3 });
      P2.pose(byId(k), st);
      if (k !== "adC") setO(`cape_${k}`, on ? op : 0), setT(`cape_${k}`, `translate(0 ${f1(st.y)})`);
    });
    /* r3: D2 the waiting client: his left forearm up under the cape (the watch on the wrist), his right hand taps it, impatient */
    if (occ === "cL" || (swapping && t < c.late + 0.1)) {
      /* both forearms come out from under the cape's front edge (a cape-coloured cuff at the edge, bare skin above) */
      const tap = Math.max(0, Math.sin((t - c.lunch) * 15)), A0 = [CX - 92, 612], HL0 = [CX - 14, 520];
      const HL = drawArm("wL", A0, HL0, 0, { need: 1, sleeve: -0.45 });
      const wx = lerp(A0[0], HL[0], 0.74), wy = lerp(A0[1], HL[1], 0.74);
      drawArm("wR", [CX + 92, 612], [wx + 10, wy - 24 - 12 * tap], 1, { need: 1, sleeve: -0.45 });
      setT("wWatch", `translate(${f1(wx)} ${f1(wy)}) rotate(-50)`); const fo = swapping ? 1 - swp : 1; setO("wWatch", fo); setO("wL", fo); setO("wR", fo);
    } else { drawArm("wL", [0, 0], [0, 0], 0, { off: 1 }); drawArm("wR", [0, 0], [0, 0], 1, { off: 1 }); setO("wWatch", 0); }
    setO("chShins", (occ !== "adC" || adIn) ? 1 : 0); setT("chShins", `translate(0 ${f1(occ === "cN" ? pdy : 0)})`);
    /* Adnan's coffee in the chair: in his right hand, on his knee (in front of the cape-less body) */
    setO("adCup", occ === "adC" && adIn ? 1 : 0); setT("adCup", `translate(${CX + 52} ${560 + 1.5 * Math.sin(t * 1.7)})`);
    /* Kenan: cutting (dry, never looks up), the flat look, the lunch sandwich, the 20:45 client, 10:00 sharp */
    const lunch = inW(t, c.lunch, c.late + 0.1);
    const ks = { noL: 0, noR: 1, armL: 0, bob: 1.2 * Math.sin(t * 1.9 + 1), head: -3 + 1.4 * Math.sin(t * 1.4), blink: blink(t, 2.1), look: 7, lookY: 3, mood: "flat", lean: 3 };
    if (inW(t, c.nod, c.nod + 0.4)) ks.head += 5 * Math.sin((t - c.nod) / 0.4 * Math.PI);                          // the small nod
    if (t >= c.walk && t < c.stop) Object.assign(ks, { look: -6, lookY: 0, mood: "flat" });                         // he clocks Adnan coming in
    if (t >= c.flat && t < c.domino) Object.assign(ks, { mood: "dead", look: 7, lookY: 0, head: 1, lean: 0 });      // the small flat look
    if (lunch) Object.assign(ks, { mood: "flat", look: 6, lookY: 3, lean: 0, noL: 1 });                                   // r3: eating standing, eyes on the cut
    if (inW(t, c.late, c.bed)) Object.assign(ks, { mood: "disappointed", look: 6, lookY: 3, head: -2 });              // r3: 20:45, tired, still cutting
    if (inW(t, c.glance, c.gf)) Object.assign(ks, { look: -9, lookY: 7, head: -5, mood: "disappointed" });              // r3: D4 the glance down at his gym bag
    if (t >= c.shop2) Object.assign(ks, { mood: t >= c.pull ? "smile" : "flat", look: t < c.pull ? 9 : 6, lookY: t < c.pull ? 2 : 3 });   // he glances at the phone, keeps cutting
    P2.pose(byId("ken"), ks);
    const sh = shoulder(KX, 640, 1, ks, 1);
    { const H = drawArm("kA", sh, KH(t), 1, { reach: 124 });   // the trimmer hand never stops (r3: not even at lunch)
      setT("kTrim", `translate(${f1(H[0])} ${f1(H[1] - 30)}) rotate(${f1(-20 + 6 * Math.sin(t * 5.3))})`); setO("kTrim", 1); }
    if (lunch) {   // r3: the free hand: half a sandwich up to his mouth, ONE big bite (c.bite), down again
      const up = E(c.bite - 0.22, c.bite - 0.02, t, e3) * (1 - E(c.bite + 0.16, c.bite + 0.4, t, e3));
      const sh0 = shoulder(KX, 640, 1, ks, 0), mouth = [KX - 6, 640 - 432 + 140 - (ks.bob || 0) + 4];
      const H = drawArm("kB", sh0, [lerp(KX - 34, mouth[0] - 10, up), lerp(640 - 432 + 262, mouth[1] + 16, up)], 0, { reach: 124 });
      setT("kSand", `translate(${f1(H[0] + 10)} ${f1(H[1] - 14)}) rotate(${f1(-12 + 8 * up)})`); setO("kSand", 1);
      setO("kSand0", t < c.bite + 0.02 ? 1 : 0); setO("kSand1", t < c.bite + 0.02 ? 0 : 1);
      if (swapping) { setO("kSand", 1 - swp); setO("kB", 1 - swp); }   // r4: the sandwich leaves with the 16:40 client
    } else { drawArm("kB", [0, 0], [0, 0], 0, { off: 1 }); setO("kSand", 0); }
    /* Adnan walking in: from the door to the chair, coffee in hand */
    const wOn = inW(t, c.door + 0.1, c.sit);
    const wx = lerp(-560, CX - 40, E(c.walk, c.sit - 0.08, t, (x) => x)), stepping = inW(t, c.walk, c.sit - 0.1);
    const ws = { on: wOn, x: wx + 530, bob: stepping ? 4 * Math.abs(Math.sin(t * 11)) : 0, legL: stepping ? 16 * Math.sin(t * 11) : 0, legR: stepping ? -16 * Math.sin(t * 11) : 0, noR: 1, mood: "grin", look: 6, lookY: 1, head: 2, blink: blink(t, 0.3) };
    P2.pose(byId("adW"), ws);
    if (wOn) { const s0 = shoulder(-530, 640, 1, ws, 1), H = drawArm("aA", s0, [s0[0] + 30, s0[1] + 92], 1, { reach: 122 }); setT("aCup", `translate(${f1(H[0])} ${f1(H[1] - 10)})`); setO("aCup", 1); }
    else { drawArm("aA", [0, 0], [0, 0], 1, { off: 1 }); setO("aCup", 0); }
    /* r4: the domino on the board: card i tips at cardTip[i] (hit by the one before) about its bottom-right corner, lands on card i + 1
       at cardHit[i] (a small bounce); the last one (16:40 Pauza) falls flat. Only seen in D1. */
    if (inW(t, c.domino, c.d2)) {
      /* real domino kinematics, so the cards never pile over each other's faces: card i falls freely from cardTip[i] (it reaches the next
         card exactly at cardHit[i]) but can only lean as far as card i + 1 lets it (its top corner rests on that card's face); the row
         settles at acos(w / spacing) ≈ 44°, every card still readable. The last (16:40 Pauza) falls flat. */
      const R = Math.PI / 180, K = Math.asin((BSP - 2 * CW) / CHT) / R, n = CARDS.length, A = [];
      const amax = (b) => Math.min(90, b + Math.asin(clamp((BSP * Math.cos(b * R) - 2 * CW) / CHT, -1, 1)) / R);
      for (let i = n - 1; i >= 0; i--) {
        const t0 = i < c.cardTip.length ? c.cardTip[i] : c.cardHit[i - 1], t1 = c.cardHit[i] ?? (t0 + 0.2);
        let a = t < t0 ? 0 : Math.min(90, K * ((t - t0) / (t1 - t0)) ** 2);
        if (i < n - 1) a = Math.min(a, amax(A[i + 1]));
        A[i] = a;
      }
      A.forEach((a, i) => setT(`dc${i}`, `translate(${BX0 + i * BSP + CW} ${BY}) rotate(${f1(a)}) translate(${-CW} 0)`));
    }
    /* r3: D4 the door glass turns see-through at night; his mate outside: walks in, knocks twice, taps his wrist, shrugs, walks off */
    const night = inW(t, c.night, c.gf + 0.2);
    setO("glassDay", night ? 0 : 1); setO("glassNight", night ? 0.22 : 0);
    { const mn = byId("mateNight"); const v = night ? "visible" : "hidden"; if (mn.__v !== v) { mn.style.visibility = v; mn.__v = v; } }
    /* r6: D4 is cut (owner: "not connected, no one understands"): the mate never appears */
    P2.pose(byId("mate"), { on: false }); setO("mBag", 0);
    drawArm("mA", [0, 0], [0, 0], 0, { off: 1 }); drawArm("mB", [0, 0], [0, 0], 1, { off: 1 }); setO("mWatch", 0); setO("mKnock", 0);
    /* the gym bag: never moves */
  }
  function poseHome(t) {
    poseWin("hw", t);
    setT("tvBall", `translate(${f1(194 + 120 * Math.sin(t * 1.8))} ${f1(150 + 50 * Math.sin(t * 2.9 + 1))})`);
    /* in bed: (split) sitting up against the headboard, typing; (next Saturday) asleep lying down → sits up on n3 */
    const next = t >= c.bed, upK = next ? E(c.sitUp, c.sitUp + 0.45, t, e3) : 1, lie = 1 - upK;
    const W0 = byId("adBW"), tr = `translate(${f1(150 * lie)}px,${f1(-6 * lie)}px) rotate(${f1(-82 * lie)}deg)`; if (W0.__t !== tr) { W0.style.transform = tr; W0.__t = tr; }
    const bs = { noLegs: 1, bob: 0.8 * Math.sin(t * 1.5), head: next ? (lie > 0.5 ? 0 : -3) : 3 + 1.5 * Math.sin(t * 1.2), blink: next && t < c.sitUp ? 1 : blink(t, 0.4), look: next ? 0 : 0, lookY: next ? 6 : 8, mood: next ? (t < c.sitUp ? "closed" : t >= LS("a7") ? "smile" : "flat") : "grin", phone: next ? 0 : 1, noL: next ? 1 : 0, noR: next ? 1 : 0 };
    if (next && t >= c.ph) Object.assign(bs, { look: 0, lookY: 9, head: 0 });
    P2.pose(byId("adB"), bs);
    setA("blkt", "d", blkD(lie)); setO("blktL", lie > 0.5 ? 0 : 1 - 2 * lie); setO("bFeet", 1 - lie);
    /* r2: the phone on the pillow (next Saturday): dark while he sleeps; on the buzz the screen lights + glows, it shakes between
       vibration lines (two pulses, like a real buzz); gone once he has it in his hands */
    const pOn = next && t < c.ph - 0.05, lit = pOn && t >= c.buzz, bz = lit && inW(t, c.buzz, c.buzz + 0.6);   // r3: one long hard buzz (matches the vibration sound)
    setO("pPhoneG", pOn ? 1 : 0); setO("pScr", lit ? 1 : 0); setO("pGlow", lit ? 0.55 + 0.15 * Math.sin((t - c.buzz) * 9) : 0); setO("pVib", bz ? 1 : 0);
    setT("pPhone", bz ? `translate(${f1(3.5 * Math.sin(t * 95))} 0) rotate(-6)` : "rotate(-6)");
    /* r2: the phone in his hands (sitting up): it comes up from his lap at c.ph, his arms follow it; hands behind its lower corners */
    const hold = next && t >= c.ph - 0.05, rise = 1 - E(c.ph - 0.05, c.ph + 0.25, t, eo), py = PA.y + 70 * rise + 0.8 * Math.sin(t * 1.5);
    const H0 = byId("phAH"), hs = hold ? `translate(0px,${f1(py - PA.y)}px)` : "none", ho = hold ? String(+(1 - rise * 0.9).toFixed(3)) : "0";
    if (H0.__t !== hs) { H0.style.transform = hs; H0.__t = hs; } if (H0.__o !== ho) { H0.style.opacity = ho; H0.__o = ho; }
    if (hold) { const hw = 412 * PA.s / 2, hy = py + 866 * PA.s / 2 - 16;
      drawArm("bL", shoulder(AB.x, AB.y, 1, bs, 0), [PA.x - hw + 6, hy], 0, { reach: 124, sleeve: 0.82 });
      drawArm("bR", shoulder(AB.x, AB.y, 1, bs, 1), [PA.x + hw - 6, hy], 1, { reach: 124, sleeve: 0.82 }); }
    else { drawArm("bL", [0, 0], [0, 0], 0, { off: 1 }); drawArm("bR", [0, 0], [0, 0], 1, { off: 1 }); }
    /* the sofa: boxers + one sock, he lifts the cushion: no keys */
    const lift = 0.5 + 0.5 * Math.sin((t - c.sofa) * 7);
    const ss = { x: 0, lean: 8, bob: 2 * Math.sin(t * 3), head: 6, headX: 6, noL: 1, noR: 1, mood: "nervous", look: 8, lookY: 8, blink: 0 };
    P2.pose(byId("adS"), ss);
    setT("cush", `translate(${SOF.x + 30} 530) rotate(${f1(-14 - 18 * lift)} 0 0) translate(0 0)`);
    const sx = SOF.x - 40, cushTip = [SOF.x + 30 + 240 * Math.cos((-14 - 18 * lift) * Math.PI / 180) * 0.45, 530 + 240 * Math.sin((-14 - 18 * lift) * Math.PI / 180) * 0.45 - 30];
    drawArm("hR", shoulder(sx, SOF.y, 1, ss, 1), cushTip, 1, { reach: 124 });
    drawArm("hL", shoulder(sx, SOF.y, 1, ss, 0), [sx + 10, 520 + 6 * Math.sin(t * 6)], 0, { reach: 120, down: 1 });
  }
  function poseKiosk(t) {
    poseWin("kw", t);
    P2.pose(byId("adK"), { phone: 1, bob: 1 * Math.sin(t * 2), head: 4 + 1.5 * Math.sin(t * 1.3), blink: blink(t, 0.8), look: 0, lookY: 9, mood: "grin", lean: 1 });
    /* r3: the machine pours (from the kiosk whip), stops, and the cup is set out on the counter (the cup sound) */
    setA("kStream", "height", f1((10 + 50 * E(c.kiosk, c.kiosk + 0.3, t)) * (1 - E(c.cupDown - 0.3, c.cupDown - 0.2, t, lin))));
    const cs = E(c.cupDown - 0.2, c.cupDown, t, e3);
    setT("kCup", `translate(${f1(-207 + 150 * cs)} ${f1(520 - 14 * Math.sin(Math.PI * cs))}) rotate(0) scale(1.1)`);
  }
  function poseFront(t) {
    const turned = t >= c.turnK, k = E(c.turnK, c.turnK + 0.2, t, e3);
    const bob = 1 * Math.sin(t * 2);
    /* r6: the back figure was "kB", the same id as Kenan's shop arm (zArm "kB"), so byId found the shop arm: this figure was never
       posed (always on, its own two arms hanging under the film's arms = 3 arms). Renamed "kBk"; it stays on the whole shot exactly as
       every render so far showed it (the line is said from behind); both its hanging arms are now hidden and drawn by the film
       (fL = the bag hand, fA = the key hand). */
    P2.pose(byId("kBk"), { on: true, bob, noR: 1, noL: 1 });
    P2.pose(byId("kF"), { on: turned, bob, head: -4 + 4 * k, look: 8 * (1 - k), lookY: 1, mood: "cool", blink: blink(t, 0.6), noR: 0, noL: 1 });
    /* the bag on his shoulder (in front of the body), the key at the lock (back view), pocketed once he turns */
    /* r6 (owner on v5: "bag should probably be in his left hand, the bag has shadow in air"): the bag hangs by its handles from his
       LEFT hand (viewer-left, he is seen from behind), arm down by his side; no shadow while carried; the same place the whole shot */
    const BS = 0.56, HL = drawArm("fL", shoulder(20, 640, 1, { bob }, 0), [-50, 538 - bob], 0, { reach: 124, down: 1, sleeve: -0.45 });
    setT("fBag", `translate(${f1(HL[0])} ${f1(HL[1] + 137 * BS)}) scale(${BS})`);
    if (!turned) { const st = { x: 0 }, s0 = shoulder(20, 640, 1, {}, 1), H = drawArm("fA", s0, [118, 330 + 3 * Math.sin(t * 9)], 1, { reach: 124 }); setT("fKey", `translate(${f1(H[0])} ${f1(H[1] - 14)}) rotate(${f1(E(c.key, c.key + 0.18, t) * 80)})`); setO("fKey", 1); }
    else { drawArm("fA", [0, 0], [0, 0], 1, { off: 1 }); setO("fKey", 0); }
  }

  /* ================= the bubbles (dialogue only; DMs are messenger bubbles in film; narration has none) ================= */
  const BE = (id, x = 0.12) => LE(id) + x;
  const bubbles = [
    { who: "ken", a: LS("k1") - 0.05, b: BE("k1", 0.08), lines: ["Znači pola jedanaest."], at: LS("k1") + 0.5 },
    { who: "adW", a: LS("a5") - 0.05, b: LE("a5") + 0.03, lines: ["Sorry brate,", "malo sam zakasnio..."], top: 392 },   // r5: was 300 (it covered the 10:26 sticker); now a clear gap under it
    { who: "adC", a: LS("a6") - 0.03, b: BE("a6", 0.1), lines: ["...a možeš mi", "i bradu?"], at: LS("a6") + 0.4 },
    { who: "bE", a: LS("e1") - 0.05, b: c.domino, lines: ["Ja sam bio u", "pola jedanaest"], at: LS("e1") + 0.4 },
    { who: "kF", a: LS("k2") - 0.05, b: BE("k2", 0.06), lines: ["Tvojih pet minuta", "je moja subota."], at: LS("k2") + 0.5 },
  ];
  const heads = {
    ken: () => ({ Zl: 1000, x: KX, y: 640 - 432 + 40 }),
    adW: (t) => ({ Zl: 1000, x: lerp(-560, CX - 40, E(c.walk, c.sit - 0.08, t, (x) => x)), y: 640 - 432 + 40 }),
    adC: () => ({ Zl: 1000, x: CX, y: 640 - 432 + 70 + 40 }),
    bE: () => ({ Zl: 1000, x: BX[1], y: 640 - 432 + 70 + 40 }),
    kF: () => ({ Zl: 1000, x: 20, y: 640 - 432 + 40 }),
  };
  return {
    sets: [["shop"], ["home"], ["kiosk"], ["front"]],
    shot, sharp, bubbles, heads,
    pose: { shop: poseShop, home: poseHome, kiosk: poseKiosk, front: poseFront },
  };
};

/* ================================================================ PART 3: the DOM layer (lib/film.js calls it) ================================================================ */
window.Z.film = function (tl, F) {
  const Z = window.Z, c = Z.T.cues, $ = F.$, esc = F.esc, IR = F.IR;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, p) => a + (b - a) * p;
  const st = document.createElement("style");
  st.textContent = DZ.css + `.iph-content .ph{box-shadow:none!important;border-radius:0!important}
    .lk{position:absolute;inset:0;color:#fff;font-family:"Inter",system-ui,sans-serif;overflow:hidden}
    .lk .dt{position:absolute;top:84px;left:0;right:0;text-align:center;font-size:20px;font-weight:600;opacity:.85}
    .lk .tm{position:absolute;top:100px;left:0;right:0;text-align:center;font-size:96px;font-weight:700;letter-spacing:-2px;font-feature-settings:"tnum"}
    .off{position:absolute;inset:0;background:#000;z-index:9}
    .dmb{position:absolute;max-width:640px;padding:20px 30px 22px;border-radius:40px;border-bottom-right-radius:12px;background:#2A6FDB;color:#fff;font:600 46px/1.2 Inter,sans-serif;letter-spacing:-.5px;
      box-shadow:0 10px 30px rgba(0,0,0,.28);opacity:0;white-space:nowrap;z-index:53;pointer-events:none}
    .dmb small{font:600 22px/1 Inter,sans-serif;opacity:.75;margin-left:12px}
    .stk2{position:absolute;left:108px;top:292px;z-index:52;padding:10px 18px 11px;border-radius:12px;background:#141414;color:#F2EFE6;font:800 40px/1 "Plus Jakarta Sans",sans-serif;letter-spacing:-.5px;
      font-feature-settings:"tnum";opacity:0;transform:rotate(-2deg);box-shadow:0 6px 18px rgba(0,0,0,.25);white-space:nowrap}
    .tapd{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:rgba(255,255,255,.42);box-shadow:0 0 0 1.5px rgba(255,255,255,.75),0 2px 10px rgba(0,0,0,.35);opacity:0;z-index:40}
    .swp{position:absolute;top:0;bottom:0;width:120px;left:-140px;opacity:0;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.35) 50%,rgba(255,255,255,0));transform:skewX(-18deg)}`;
  document.head.appendChild(st);
  ChairoNotif.inject();
  const lock = (id, date, time, cards) => `<div class="lay lk" id="${id}" style="visibility:visible;background:linear-gradient(170deg,#3B4A6A 0%,#1E2230 55%,#141414 100%)"><div class="dt">${esc(date)}</div><div class="tm">${esc(time)}</div>${cards}</div>`;
  const MSG = `<svg viewBox="0 0 24 24" width="26" height="26"><path d="M12 4C7 4 3.5 7.2 3.5 11.2c0 2.1 1 4 2.6 5.3L5.6 20l3.6-1.8c.9.3 1.8.4 2.8.4 5 0 8.5-3.2 8.5-7.4S17 4 12 4z" fill="#fff"/></svg>`;
  const P = Z.push;

  /* ---------- Kenan's phone in its stand on the counter (in the drawn shop; it scales with the camera): the 10:02 DM ---------- */
  const kp = IPhone.create($("#kphH"), { id: "kp", time: "10:02", battery: 71, glare: false });
  kp.content.innerHTML =
    lock("kl1", "Subota, 19. decembar", "10:02", ChairoNotif.html({ id: "kn1", title: P.dm.title, body: P.dm.body, ic: MSG, icBg: "#2FBF5B" })) +
    `<div class="off" id="koff"></div>`;
  /* the screen is dark until the DM arrives */
  gsap.set("#koff", { opacity: 1 });
  tl.fromTo("#koff", { opacity: 1 }, { opacity: 0, duration: 0.15, ...IR }, c.dm1);
  ChairoNotif.arrive(tl, "#kn1", c.dm1);
  tl.set("#koff", { opacity: 1 }, c.gf);   // dark again from 21:10 (the foreground phone takes over)
  /* r2: the same phone, seen in its stand on the counter in the FOREGROUND (21:10 Lejla, 10:00 the moved + the new booking);
     a second DOM phone in the foreground layer (lib/engine2d layer at Z FGZ), true-scale lock screen */
  const kp2 = IPhone.create($("#kph2H"), { id: "kp2", time: "21:10", battery: 34, glare: false });
  kp2.content.innerHTML =
    lock("kl2", "Subota, 19. decembar", "21:10", ChairoNotif.html({ id: "kn2", title: P.gf.title, body: P.gf.body, ic: MSG, icBg: "#2FBF5B" })) +
    lock("kl3", "Subota, 26. decembar", "10:00", ChairoNotif.html({ id: "kn3b", title: P.fresh.title, body: P.fresh.body, time: "prije 2 h" }) + ChairoNotif.html({ id: "kn3a", title: P.moved.title, body: P.moved.body, time: "prije 2 h", top: 362 })) +
    `<div class="off" id="koff2"></div>`;
  const kst2 = kp2.status.querySelector(".tm");
  gsap.set("#kl3", { autoAlpha: 0 });
  tl.set("#kl2", { autoAlpha: 0 }, c.bed); tl.set("#kl3", { autoAlpha: 1 }, c.bed);
  if (kst2) { tl.set(kst2, { textContent: "21:10" }, 0); tl.set(kst2, { textContent: "10:00" }, c.bed); }
  gsap.set("#koff2", { opacity: 1 });
  tl.fromTo("#koff2", { opacity: 1 }, { opacity: 0, duration: 0.15, ...IR }, c.gfIn);
  tl.set("#koff2", { opacity: 1 }, c.bed); tl.fromTo("#koff2", { opacity: 1 }, { opacity: 0, duration: 0.15, ...IR }, c.wake);
  ChairoNotif.arrive(tl, "#kn2", c.gfIn);
  /* 10:00: the screen wakes after the whip with both pushes on it (they came at 08:00: "prije 2 h"), a soft settle, then they hold sharp */
  gsap.set(["#kn3a", "#kn3b"], { opacity: 0 });
  tl.fromTo("#kn3a", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out", ...IR }, c.wake + 0.02);
  tl.fromTo("#kn3b", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out", ...IR }, c.push2);   // r3: the second push lands on its own (its own sound)

  /* ---------- the DMs (what Adnan sends; messenger bubbles, out of his phone) ---------- */
  const root = $("#root");
  const dms = [["dm1", "evo me za 5 min brate", 760, 560, c.unsplit + 0.15], ["dm2", "krenuo sam", 560, 400, c.kiosk], ["dm3", "skrećem", 560, 400, c.bench], ["dm4", "parkiram", 420, 400, c.door - 0.3]];
  dms.forEach(([id, tx, x, y, out]) => {
    root.insertAdjacentHTML("beforeend", `<div class="dmb" id="${id}" style="left:${x}px;top:${y}px;transform:translateX(-50%)">${esc(tx)}<small>✓✓</small></div>`);
    tl.fromTo(`#${id}`, { opacity: 0, y: 40, scale: 0.85 }, { opacity: 1, y: 0, scale: 1, duration: 0.24, ease: "back.out(2)", ...IR }, c[id]);
    tl.to(`#${id}`, { opacity: 0, duration: 0.12, ease: "power1.in" }, out - 0.12);
  });

  /* ---------- the time sticker (day + time per scene) ---------- */
  const STK = [[0, "SUBOTA 10:02"], [c.sofa, "10:09"], [c.kiosk, "10:17"], [c.bench, "10:24"], [c.door, "10:26"], [c.domino, null], [c.d2 + 0.1, "16:40"], [c.tick2 - 0.08, "20:45"], [c.gf, "21:10"],
    [c.bed, "SLJEDEĆA SUBOTA 08:00"], [c.shop2, null], [c.pull, null], [c.front, "19:00"], [c.cta, null]];
  STK.forEach(([t0, tx], i) => {
    if (!tx) return; const t1 = STK[i + 1] ? STK[i + 1][0] : 999, id = `stk${i}`;
    root.insertAdjacentHTML("beforeend", `<div class="stk2" id="${id}">${esc(tx)}</div>`);
    tl.fromTo(`#${id}`, { opacity: 0, scale: 1.25 }, { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(2.5)", ...IR }, t0 + (i ? 0.12 : 0.05));
    tl.set(`#${id}`, { opacity: 0 }, t1);
  });

  /* ---------- Adnan's phone in his hands (next Saturday, sitting up in bed): the reminder → Termini → Pomjeri → 11:30 → Pomjereno ---------- */
  /* r2: the phone is a DOM iPhone inside the room layer (#phAS, lib/engine2d scales it with the camera); his drawn arms hold it (poseHome) */
  const ph = IPhone.create($("#phAS"), { id: "pa", time: "8:00", battery: 42, glare: false });
  const tm = DZ.termini.replace("Sutra · petak", "Danas · subota").replace("Još 23 h", "Još 2 h").replace(">17:30<", ">10:00<").replace(/<div id="dz-until"[\s\S]*?<\/div>/, "");
  const fr = DZ.frizer.replace(">1/3<", ">1/2<").replace("danas od 15:30", "danas od 11:30").replace(/(<div class="r" style="gap:6px">)(<span[^>]*><\/span>)(<span[^>]*><\/span>)<span[^>]*><\/span>/, "$1$2$3");
  const vr = DZ.vrijeme.replace(">3/3<", ">2/2<").replace(/(<div class="r" style="gap:6px">)(<span[^>]*><\/span>)(<span[^>]*><\/span>)<span[^>]*><\/span>/, "$1$2$3")
    .replace('<span id="dz-vday">u petak</span>', '<span id="dz-vday">danas</span>').replace(/(<span id="dz-vat"> u <span [^>]*>)17:30/, '$1<span id="vat0">13:00</span><span id="vat1" style="display:none">11:30</span>')
    .replace("17:30 – 18:15 · samo slobodna vremena", '<span id="vcap0">13:00 – 13:45</span><span id="vcap1" style="display:none">11:30 – 12:15</span> · samo slobodna vremena').replace("Zakaži · 20 KM", "Pomjeri");
  const zk = DZ.zakazano.replace(">Zakazano<", ">Pomjereno<").replace("Vidimo se<br>u <span", "Vidimo se<br><span").replace(">petak<", ">danas<").replace(">17:30<", ">11:30<")
    .replace("Petak, 9. oktobar", "Subota, 26. decembar").replace("17:30 – 18:15", "11:30 – 12:15");
  ph.content.innerHTML = lock("al", "Subota, 26. decembar", "8:00", ChairoNotif.html({ id: "an", title: P.remind.title, body: P.remind.body, time: "sada" })) +
    `<div class="lay" id="aT">${tm}</div><div class="lay" id="aF">${fr}</div><div class="lay" id="aV">${vr}</div><div class="lay" id="aZ">${zk}</div>`;
  $("#an").insertAdjacentHTML("beforeend", `<div class="swp" id="anS"></div>`); $("#an").style.overflow = "hidden";
  /* the time drum: free times, rolled from 13:00 up to 11:30 */
  const TIMES = ["11:30", "12:15", "13:00", "14:30", "15:15"], P0 = 2, P1 = 0, BAND = 470;
  const drum = $("#aV #dz-tdrum");
  TIMES.forEach((x, i) => drum.insertAdjacentHTML("beforeend", `<div class="dr" id="dr${i}" style="position:absolute;right:34px;top:0;font:700 62px/1 Inter,sans-serif;letter-spacing:-2.8px;font-feature-settings:'tnum'">${x}</div>`));
  $("#aV #dz-ddrum").innerHTML = `<div style="position:absolute;left:32px;top:${BAND - 14}px;font:700 24px/1 Inter,sans-serif;letter-spacing:-1px">Danas</div>`;
  const drPose = (p) => TIMES.forEach((_, i) => { const d = i - p; gsap.set(`#dr${i}`, { y: BAND - 31 + d * 64, opacity: Math.max(0, 1 - 0.55 * Math.abs(d)), scale: 1 - 0.12 * Math.min(2, Math.abs(d)), transformOrigin: "100% 50%" }); });
  drPose(P0);
  const ePi = gsap.parseEase("power3.inOut");
  for (let k = 0; k <= 14; k++) { const t = c.swipe + k * (0.45 / 14), p = lerp(P0, P1, ePi(k / 14)); TIMES.forEach((_, i) => { const d = i - p; tl.set(`#dr${i}`, { y: BAND - 31 + d * 64, opacity: Math.max(0, 1 - 0.55 * Math.abs(d)), scale: 1 - 0.12 * Math.min(2, Math.abs(d)) }, t); }); }
  tl.set(["#vat0", "#vcap0"], { display: "none" }, c.swipe + 0.4); tl.set(["#vat1", "#vcap1"], { display: "inline" }, c.swipe + 0.4);
  /* positions (screen points) of what he taps */
  const ptOf = (el) => { let x = 0, y = 0, e = el; const top = ph.content; while (e && e !== top) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return { x: x + el.offsetWidth / 2, y: y + el.offsetHeight / 2 }; };
  const show = (sel, t) => tl.set(sel, { visibility: "visible" }, t), hide = (sel, t) => tl.set(sel, { visibility: "hidden" }, t);
  gsap.set(["#aT", "#aF", "#aV", "#aZ"], { visibility: "hidden" });
  /* a screen comes in already hidden, then its rows rise in one after another (never a full frame first) */
  const reveal = (sel, t) => { const it = `${sel} .scr > *`; tl.fromTo(it, { opacity: 0, y: 16 }, { opacity: 0, y: 16, duration: 0.001, ...IR }, t - 0.004);
    const extra = [...document.querySelectorAll(sel + " .ph > div:not(.scr):not(.hi)")].slice(1);
    if (extra.length) tl.fromTo(extra, { opacity: 0 }, { opacity: 0, duration: 0.001, ...IR }, t - 0.004);
    show(sel, t); tl.fromTo(sel, { opacity: 0 }, { opacity: 1, duration: 0.14, ease: "power1.out", ...IR }, t); tl.fromTo(it, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.16, stagger: 0.03, ease: "power2.out", ...IR }, t);
    if (extra.length) tl.fromTo(extra, { opacity: 0 }, { opacity: 1, duration: 0.22, stagger: 0.04, ease: "power1.out", ...IR }, t + 0.08); };
  const dot = document.createElement("div"); dot.className = "tapd"; ph.content.append(dot);
  const tap = (p, t) => { tl.set(dot, { left: p.x, top: p.y }, t - 0.12); tl.fromTo(dot, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.1, ease: "power2.out", ...IR }, t - 0.12);
    tl.to(dot, { scale: 0.8, duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut" }, t - 0.02); tl.to(dot, { opacity: 0, duration: 0.08, ease: "power1.in" }, t + 0.06); };
  tl.fromTo("#anS", { opacity: 1, x: 0 }, { opacity: 1, x: 560, duration: 0.42, ease: "power1.inOut", ...IR }, c.sweep);
  tap(ptOf($("#an")), c.tapNf); hide("#al", c.tapNf + 0.1); reveal("#aT", c.tapNf + 0.06);
  tap(ptOf($("#aT #dz-pomjeri")), c.tapPom); hide("#aT", c.tapPom + 0.24); reveal("#aF", c.tapPom + 0.02);
  const nastavi = [...document.querySelectorAll("#aF button, #aF div")].find((e) => e.children.length === 0 && /^\s*Nastavi\s*$/.test(e.textContent)) || $("#aF button");
  tap(ptOf(nastavi), c.next); hide("#aF", c.next + 0.24); reveal("#aV", c.next + 0.02);
  tap(ptOf($("#aV #dz-zak")), c.tapMove); hide("#aV", c.done + 0.04); reveal("#aZ", c.done);

  /* ---------- the END: frizer-me-ostavio-b's glass quick CTA over the still-playing scene (all at once; no logo, no counter) ---------- */
  const E = Z.endCta;
  /* r4: the comment ask (owner: "comment the most you were late… so we increase reach"): the question big, the gold ask, the barber pill */
  E.lines.forEach((ln, i) => { $(`#eq${i}`).textContent = ln; });
  $("#eq4").textContent = `${E.ask} ↓`; $("#eq5").textContent = E.barber;
  tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, c.cta);
  tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", ...IR }, c.cta + 0.3);
};
