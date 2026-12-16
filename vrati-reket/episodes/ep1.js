/* episodes/ep1.js: "Vrati reket" · DIO 1 (the owner-approved script, SERIES.md / NARACIJA.md).
   Part 1 (runs in node for tools/build.mjs AND in the browser): the lines, the music stops, the cues, the sfx.
   Part 2 (browser only): the picture, registered as Z.picture(W) and called by lib/engine2d.js once the world is built.
   Every time is a named cue from the voice. */
Object.assign(window.Z, {
  /* ---------- the lines ----------  say = the bubble / script words; speak = what the TTS reads (no . ? ! inside where speech runs
     through). gap = silence BEFORE the line (s). Bubbles only for in-scene dialogue; Tarik's narration (who: tarikN) has none. */
  vo: [
    { id: "b1", who: "bad1", gap: 0.04,   /* r8: barked drill-sergeant take (b1-v8) */ say: "Četrnaest dana, pet hiljada maraka.", speak: "Četrnaest dana, pet hiljada maraka.", squeeze: { maxPause: 0.2, keep: 0.16 } },
    { id: "t1", who: "tarik", gap: 0.06, say: "A ako ne vratim?", speak: "A ako ne vratim?" },
    { id: "b2", who: "bad1", gap: 0.08, say: "Vratit ćeš.", speak: "Vratit ćeš." },
    { id: "n1", who: "tarikN", gap: 1.7, say: "Posudio si pare da impresioniraš Amru.", speak: "Posudio si pare da impresioniraš Amru." },   // r4: 2nd person (the narrator talks TO Tarik). The gap = he is dropped onto the sofa (r5: it BREAKS, +0.4 s to read it); bad guy 2 cracks his knuckles
    { id: "n2", who: "tarikN", gap: 0.12, say: "Otišla je s dostavljačem sušija.", speak: "Otišla je s dostavljačem sušija." },
    { id: "n3", who: "tarikN", gap: 0.25, say: "Sad moraš vratit te pare, a jedino što malo znaš je da šišaš.", speak: "Sad moraš vratit te pare, a jedino što malo znaš je da šišaš.", squeeze: { maxPause: 0.14, keep: 0.1 } },   // r4: back on the sofa, the counter
    { id: "n3b", who: "tarikN", gap: 0.12, say: "A zadnji put si šišao sebe, u osmom razredu.", speak: "A zadnji put si šišao sebe, u osmom razredu.", squeeze: { maxPause: 0.14, keep: 0.1 } },   // r4: the 8. razred photo (a botched self-cut), push in
    { id: "n4a", who: "tarikN", gap: 0.25, say: "Imaš dobar trimer.", speak: "Imaš dobar trimer." },
    { id: "n4b", who: "tarikN", gap: 2.28, say: "Dobro, možda malo korišten.", speak: "Dobro, možda malo korišten." },   // the gap = the music stops; he looks down, the split-screen insert (his back, BZZZ, blurred), then he looks at us; r4: he rinses it while this is said
    { id: "m1", who: "mama", gap: 0.3, say: "Tarik, ko su ovi ljudi pred kućom?", speak: "Tarik, ko su ovi ljudi pred kućom?" },
    { id: "t2", who: "tarik", gap: 0.1, say: "Klijenti, mama.", speak: "Klijenti mama." },
    { id: "n5", who: "tarikN", gap: 0.3, say: "Pozvo si raju, prvo šišanje džaba.", speak: "Pozvo si raju, prvo šišanje džaba.", squeeze: { maxPause: 0.16, keep: 0.12 } },
    { id: "n6", who: "tarikN", gap: 0.2, say: "Došao samo jedan lik.", speak: "Došao samo jedan lik." },   // r4: Haris alone in the doorway, then he drops into the chair
    { id: "h1", who: "haris", gap: 0.3, say: "Samo malo sa strane.", speak: "Samo malo sa strane." },
    { id: "h2", who: "haris", gap: 1.0, say: "Je l' to bilo sa strane?", speak: "Jel to bilo sa strane?" },   // the gap = BZZZ, one pass through the middle
    { id: "t3", who: "tarik", gap: 0.12, say: "Sad se tako nosi.", speak: "Sad se tako nosi." },
    /* r10 (owner): "Ma nosi se u tri pič…": the take (h3-v10) says the whole "… tri pičke materine!" for a natural delivery; the line is CUT
       inside "pičke" (to = 1.73 s in the raw take: the whole "pi" + the onset of the "č" hiss, before the k), a 50 ms fade, and the glass card
       swipes in on that frame. No fadeUnder any more (r9's −21 dB duck is gone). */
    { id: "h3", who: "haris", gap: 0.04, say: "Ma nosi se u tri pičke", speak: "Ma nosi se u tri pičke", to: 1.73, fade: [null, 0.05], squeeze: { maxPause: 0.2, keep: 0.16 } },
    { id: "nt", who: "tarikN", gap: 0.1, say: "Ahh, nećemo to.", speak: "Ahh, nećemo to." },   // r9: the narrator breaks the 4th wall (dry, embarrassed); r10: right after the cut, then straight into the CTA
    { id: "nd", who: "tarikN", gap: 0.1, say: "Moraš vratiti dug.", speak: "Moraš vratiti dug." },   // r12 (owner): the stakes again before the CTA (Dominik [firm]); the counter swaps to DUG 5.000 KM on "dug"
    { id: "cta", who: "tarikN", gap: 0.08, say: "Šta ćeš uraditi? Pozajmi još za mašinice ili šišaj sve iz zgrade za pet maraka. Pišite u komentar.", speak: "Šta ćeš uraditi? Pozajmi još za mašinice ili šišaj sve iz zgrade za pet maraka. Pišite u komentar.", squeeze: { maxPause: 0.12, keep: 0.1 } },   // r13: re-voiced whole (cta-v13, "šišaj sve iz zgrade"); r6: opens with "Šta ćeš uraditi?" (owner); r5: no dead air; the gap = the sunglasses at the window
  ],

  /* r12: the master gains of the v11 mix (tools/build.mjs prints them), replayed so adding "Moraš vratiti dug." leaves every sample before
     the outro identical to v11 (the −14 LUFS gain is global). Drop this line to let the build re-measure. */
  mixGains: [1.9498445997580456, 1.035142166679344],

  /* ---------- music: dead stop on the trimmer pass, back on the sunglasses at the window ---------- */
  music: Object.assign({}, window.Z.music, { edit: { stops: [["lookD", "rinse"], ["buzz", "win"]], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } }),

  /* ---------- cues ---------- */
  cues: (L) => {
    const c = {};
    /* 1. the basement doorway, frame 0: bad guy 1 speaks at once; the counter slams on */
    c.hud = 0.12;
    /* r2: bad guy 1 holds Tarik up in the air by the hoodie and SHAKES him, one shake per word; the controller falls and clatters */
    c.shk = ["Četrnaest", "dana", "pet", "hiljada", "maraka"].map((w) => Math.max(0.06, L.w("b1", w)));
    c.padDrop = c.shk[0] + 0.12;
    c.padLand = c.padDrop + 0.36;
    c.tk = L.s("t1") - 0.1;                          // punch on Tarik's face, dangling
    c.bg = L.s("b2") - 0.12;                         // bad guy 1 leans in close
    c.drop = L.e("b2") + 0.1;                        // … and drops him onto the sofa
    c.land = c.drop + 0.3;
    c.crack = c.land + 0.5;                          // bad guy 2: cracks his knuckles (no joke, a menacing beat); r5: +0.28 s so the broken sofa reads first
    c.hudOut = c.crack + 0.45;
    /* 2. the flashback (whip): one beat per prop, ~0.6 s each */
    c.fb = L.s("n1") - 0.12;
    c.car = L.w("n1", "Posudio") + 0.02;
    c.chain = L.w("n1", "pare") - 0.04;
    c.sushi = L.w("n1", "impresioniraš") - 0.02;
    c.bear = L.w("n1", "Amru") - 0.06;
    c.scoot = L.s("n2") - 0.05;                      // the sushi scooter pulls in
    c.hop = L.w("n2", "dostavljačem") - 0.05;        // she hops on behind the driver
    c.away = L.w("n2", "sušija") - 0.05;             // waves, rides off
    /* 3. r4: back on the sofa (whip), the counter slams back on: "Sad moraš vratit te pare…" (disappointed) */
    c.sofa2 = L.s("n3") - 0.1;
    c.hud2 = L.w("n3", "vratit") - 0.05;
    c.znas = L.w("n3", "jedino") - 0.05;           // he sinks a little on "a jedino što malo znaš"
    /* r4: the photo on the basement wall (the camera tilts up to it): "A zadnji put si šišao sebe, u osmom razredu." */
    c.photo = L.s("n3b") - 0.12;
    c.hud2Out = c.photo;
    c.sebe = L.w("n3b", "sebe") - 0.05;
    c.jednom = L.w("n3b", "razredu") - 0.05;     // the frame tilts (crooked) on the last word
    c.glass = c.jednom + 0.1;                    // r14 (owner): the photo's glass CRACKS mid-swing (3 frames, a tiny frame jolt, a glass-crack SFX)
    /* 4. the bathroom: the drawer, the trimmer (hopeful), the look down, the look at us, the tap */
    c.bath = L.s("n4a") - 0.12;
    c.drawer = L.s("n4a") + 0.02;
    c.pick = L.w("n4a", "dobar") - 0.05;
    c.lookD = L.e("n4a") + 0.04;                    // r2: the music stops; ~0.5 s head + eyes down to his pants, ~0.2 s hold …
    c.ins = c.lookD + 0.12;                         // r3: the split screen: the bottom half slides up = his BACK, hands at pant level, BZZZ, a blur patch
    c.insOut = c.ins + 1.25;                        // … it slides away again
    c.lookU = c.insOut + 0.2;                       // … ~0.4 s up to us (the camera), ~0.2 s hold, then "opraću ga"
    c.rinse = L.s("n4b") + 0.05;                   // r4: "Dobro, možda malo korišten." while he rinses it
    /* 5. outside: the bad guys at the fence; mama's curtain; the polite wave; Tarik's head out of the basement window */
    c.ext = L.s("m1") - 0.35;
    c.curtain = L.s("m1") - 0.2;
    c.wave = L.w("m1", "ljudi") - 0.05;
    c.pop = L.s("t2") - 0.2;
    /* 6. the phone: group chat "Raja" */
    c.ph = L.s("n5") - 0.12;
    c.msg1 = L.w("n5", "prvo") - 0.12;            // r4: "Šišam džaba" only (no "+ burek", no replies)
    c.phOut = L.s("n6") - 0.1;
    /* 7. r4: "Došao samo jedan lik.": Haris alone in the doorway, then he drops into the kitchen chair, the bedsheet cape; BZZZ (MUSIC DEAD STOP) */
    c.door = c.phOut;
    c.haris = L.w("n6", "lik") - 0.02;
    c.buzz = L.e("h1") + 0.12;
    c.pass = c.buzz + 0.08;                          // the trimmer goes straight through the middle (0.5 s)
    c.passEnd = c.pass + 0.5;
    c.react = L.s("h2") - 0.05;
    c.t3 = L.s("t3") - 0.05;
    /* r9 (owner): Haris snaps back ANGRY, leaning at Tarik; the sunglasses still press against the window during his line (v8's window
       beat, now under h3). r10: "Ma nosi se u tri pič…": the outro CUTS him off inside "pičke" (the card swipes in on the cut) */
    c.h3 = L.s("h3") - 0.04;
    c.win = L.w("h3", "u") - 0.12;                   // two pairs of sunglasses press against the small window; the counter: ZARADIO 0 KM
    c.earned = c.win + 0.2;
    c.cut = L.e("h3") - 0.05;                         // r10: the cut inside "pič…": the 50 ms fade starts here, the glass slams in on this frame
    c.jabs = [L.w("h3", "nosi"), L.w("h3", "tri"), L.w("h3", "pičke")].map((x) => x - 0.03);   // Haris jabs his head at Tarik on the hard words
    /* 8. the vote card over the still-playing scene; the film ends ~0.6 s after the last word */
    c.cta = c.cut;                                   // r10: the card swipes in on the cut; "Ahh, nećemo to." (nt) then the CTA
    c.filmEnd = L.e("cta") + 0.6;
    c.brand = c.filmEnd;
    c.endCard = c.cta;
    c.dug = L.w("nd", "dug") - 0.04;                  // r12: "Moraš vratiti dug.": the counter on the card swaps ZARADIO 0 KM → DUG 5.000 KM …
    c.dugBack = L.s("cta") + 0.5;                     // … and back to ZARADIO 0 KM as the CTA gets going
    c.optA = L.w("cta", "Pozajmi"); c.optB = L.w("cta", "šišaj");   // r6: each option lights up as it is spoken
    c.whooshes = [c.fb, c.sofa2, c.bath, c.ext, c.ph];
    return c;
  },

  /* ---------- sfx: [cue, file, offset (s), volume, peak, maxDur]  quiet, under the voice ---------- */
  sfx: [
    ["hud", "thud.wav", 0, 0.16, 0],
    ["hud2", "thud.wav", 0, 0.14, 0],
    ["padLand", "assets/sfx/dl/switch.mp3", 0, 0.08, 0, 0.3],
    ["land", "thud.wav", 0, 0.18, 0],
    ["land", "assets/sfx/dl/punch-u1.wav", 0, 0.05, 0, 0.4],
    ["land", "assets/sfx/dl/wood-break.mp3", 0, 0.32, 0, 0.85],   // r5: the sofa BREAKS: a loud wood crack (Freesound 443293, CC0) …
    ["land", "assets/sfx/dl/smash.mp3", 0.03, 0.18, 0, 1.0],      // … + a crash (Freesound 536777, CC0), layered with the thud
    ["crack", "assets/sfx/dl/crunch.wav", 0, 0.1, 0, 0.5],
    ["car", "assets/sfx/dl/car-door.mp3", 0.25, 0.07, 0, 0.6],
    ["chain", "chime.mp3", 0, 0.05, 0, 0.6],
    ["sushi", "pop.mp3", 0, 0.05, 0],
    ["bear", "thud.wav", 0, 0.1, 0],
    ["scoot", "buzz-0.42.wav", 0, 0.05, 0],
    ["away", "whoosh-short.mp3", 0, 0.06, 0],
    ["jednom", "scrape.wav", 0, 0.05, 0, 0.35],
    ["glass", "assets/sfx/dl/glass-crack.mp3", 0, 0.12, 0, 0.65],   // r14: "Hard Glass Impact" (Freesound 418194, CC0), under the voice
    ["drawer", "scrape.wav", 0, 0.06, 0, 0.4],
    ["ins", "whoosh-short.mp3", 0, 0.05, 0],
    ["ins", "buzz-1.59.wav", 0.14, 0.17, 0, 1.0],     // r3: the trimmer in the insert
    ["rinse", "assets/sfx/dl/spill.mp3", 0, 0.06, 0, 0.9],
    ["curtain", "flap-light.wav", 0, 0.05, 0, 0.4],
    ["pop", "pop.mp3", 0, 0.05, 0],
    ["msg1", "click-soft.mp3", 0, 0.07, 0],
    ["haris", "flap-light.wav", 0.12, 0.06, 0, 0.4],
    ["buzz", "buzz-1.59.wav", 0, 0.2, 0, 0.75],
    ["win", "thud.wav", 0, 0.1, 0],
    ["earned", "thud.wav", 0, 0.12, 0],
    ["cut", "whoosh-short.mp3", 0, 0.14, 0.16],     // r10: the glass swipes in on the cut (peak 0.16 s into the file, on the cut) …
    ["cut", "thud.wav", 0, 0.12, 0],                // … and lands with a hit
  ],
  sfxLists: [["shk", "flap-short.wav", 0.05, 0.0], ["whooshes", "whoosh-short.mp3", 0.06, 0.0]],

  /* ---------- copy ---------- */
  chat: { name: "Raja", members: "Haris, Edin, Mirza, Faruk i još 10", m1: "Šišam džaba" },   // r4: no "+ burek", no replies
  vote: {
    a: { tag: "A", main: "Pozajmi još za mašinice", sub: "dug +500 KM" },   // r5: the options as the (shorter) CTA says them
    b: { tag: "B", main: "Šišaj sve iz zgrade za\u00a05\u00a0maraka", sub: "trimerom" },   // r8: "pet maraka" (v4 stressed "petaka" like petak); r13 (owner): "sve iz zgrade", "5 maraka" (nbsp: wraps as "… zgrade / za 5 maraka", never "5 / maraka")
  },
});

/* ================================================================ PART 2: THE PICTURE (browser only) ================================================================
   Sets: basement (hook · photo · phone · Haris · the window · the vote card), flash (the street, evening), bathroom, exterior. */
window.Z.picture = function (W) {
  const { c, LS, LE, E, sm, eo, eb, e3, lin, inW, clamp, lerp, f1, blink, setA, setT, setO, cam, mixC, drift, jolt, face, whipIn, whipOut, mover, zArm, drawArm, shoulder, svgAt, rect, circ, ell, path, line, PROP, S } = W;
  const { LOOK, BG } = window.CAST, X = W.SETX.basement, BX = W.SETX.bathroom, EX = W.SETX.exterior;
  const byId = W.byId;
  const SMO = (x) => x * x * (3 - 2 * x);
  const g = (id, x, y, body, s = 1, r = 0) => `<g id="${id}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${body}</g>`;

  /* ---------------- BASEMENT ---------------- */
  const BG1 = { x: 330, y: 650 }, BG2 = { x: 545, y: 650 };
  const HT = { x: -46, y: 380 }; HT.cy = HT.y - 432 + 190;            // r2: Tarik held up in the air by the hoodie (feet off the floor); cy = the collar
  const TS = { x: X.TAR.x, y: 640, sit: 70 };                         // Tarik on the sofa
  const HC = { x: X.CHAIR.x, y: 640, sit: 70 };                       // Haris in the kitchen chair
  const TH = { x: X.STAND.x, y: 640 };                                // Tarik standing beside the chair
  const HD = { x: 470, y: 640 };                                      // r4: Haris alone in the doorway ("Došao samo jedan lik.")
  const shins = (x, col) => [-1, 1].map((sx) => { const x0 = x + (sx < 0 ? -36 : 6); return rect(x0, 552, 30, 84, col, 12) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); }).join("");
  const kid = (() => { let s = P2.svg("kid", LOOK.tarikKid);   // r5 (owner): the 8. razred kid is SHOCKED at his own cut: wide eyes, brows up, a big "O" mouth
    s = s.replace('class="mS"', 'class="mS" style="display:none"').replace('<g class="browN"', '<g class="browN" style="display:none"').replace('<g class="browU" opacity="0"', '<g class="browU" transform="translate(0 -5)"')
      .replace('<g class="eyesO">', '<g class="eyesO" transform="translate(-19.2 -25.4) scale(1.24)">').replace('<g class="mT" opacity="0">', '<g class="mT" transform="translate(-36 -82) scale(1.45 1.57)">');
    return s; })();
  const winFaces = [["bad1", -205], ["bad2", -60]].map(([k, x], i) => `<g id="wf${i}" transform="translate(${x} -470)"><g transform="scale(0.78) translate(-170 -60)">${BG.headSvg(window.CAST.BGL[k])}</g></g>`).join("");
  const tarArms = `<svg class="lsvg" style="left:-700px;top:0px" width="1200" height="800" viewBox="-700 0 1200 800" overflow="visible">${zArm("tcL", LOOK.tarik.shirt, S.b, 30)}${zArm("tcR", LOOK.tarik.shirt, S.b, 30)}<g id="padG">${PROP.pad()}</g>${zArm("tpU", LOOK.tarik.shirt, S.b, 30)}</svg>`;
  const standArms = `<svg class="lsvg" style="left:-400px;top:0px" width="1200" height="800" viewBox="-400 0 1200 800" overflow="visible">${zArm("thA", LOOK.tarik.shirt, S.b, 30)}<g id="trimH">${PROP.trimmer()}</g><g id="hairBits" opacity="0">${[0, 1, 2, 3, 4, 5].map((i) => `<g id="hb${i}">${ell(0, 0, 13, 7, LOOK.haris.hairC)}</g>`).join("")}</g>${zArm("thB", LOOK.tarik.shirt, S.b, 30)}</svg>`;
  const basement = ["basement", {
    shop: ["chair"], shopOn: (t) => t >= c.haris - 0.1, tableOn: (t) => t < c.haris - 0.1,
    door: BG.el("bg2", "bad2", BG2.x, BG2.y) + BG.el("bg1", "bad1", BG1.x, BG1.y) + P2.el("harD", LOOK.haris, HD.x, HD.y) +
      `<div id="holdW" style="position:absolute;left:0;top:0;width:0;height:0;transform-origin:${HT.x}px ${HT.cy}px">${P2.el("tarL", LOOK.tarik, HT.x, HT.y).replace('<ellipse class="lshad" cx="80" cy="432" rx="66" ry="9" fill="rgba(0,0,0,.16)"/>', "")}` +
      svgAt(-400, -400, 800, 1200, `<g id="gripG" transform="translate(${HT.x + 4} ${HT.cy + 6})">${path("M-42 -6 Q-28 -26 0 -22 Q28 -26 42 -6 L36 20 Q0 32 -36 20Z", "#C9612A")}${circ(0, 0, 31, window.CAST.BGL.bad1.skin)}${line("M-20 -10 H18 M-22 2 H20 M-18 14 H16", "rgba(0,0,0,.14)", 4)}</g>`) + `</div>` +
      svgAt(-400, -400, 900, 1200, `<g id="padF">${PROP.pad()}</g>`) + svgAt(-400, 500, 800, 300, `<g id="holdSh">${ell(HT.x, 652, 70, 12, "rgba(0,0,0,.16)")}</g>`),
    window: winFaces,
    photo: `<g transform="translate(${X.PHOTO.x - 150} ${X.PHOTO.y - 150}) scale(1.85)">${kid}</g>`,
    sofa: "breaks",   // r5: intact until c.land, then broken for the rest of the episode (ep2+: sofa: "broken")
    sofaWho: P2.el("tarS", LOOK.tarik, TS.x, TS.y),
    shins: `<g id="tsShins">${shins(TS.x, LOOK.tarik.pants)}</g>`,
    sofaArms: tarArms,
    chairWho: P2.el("har", LOOK.haris, HC.x, HC.y),
    chairShins: shins(HC.x, LOOK.haris.pants),
    sheet: W.SETX.sheetSvg(HC.x, HC.y - 432 + HC.sit + 180),
    standWho: P2.el("tarH", LOOK.tarik, TH.x, TH.y) + standArms,
  }];

  /* ---------------- FLASH (the street, evening) ---------------- */
  const FT = { x: -230, y: 640 }, FA = { x: 60, y: 640 }, BEAR = { x: 330, y: 650 }, CAR = { x: 40, y: 600 }, SC = { y: 700 };
  const flash = ["street", {
    sign: "SUSHI",
    back: svgAt(-2000, -400, 4000, 1100, g("carG", CAR.x, CAR.y, PROP.car("#F6F6F3"), 1.05)),
    who: P2.el("fTar", LOOK.tarik, FT.x, FT.y) + P2.el("fAmra", LOOK.amra, FA.x, FA.y) +
      svgAt(-800, -400, 1600, 1100, `${zArm("ftL", LOOK.tarik.shirt, S.b, 30)}${zArm("ftR", LOOK.tarik.shirt, S.b, 30)}${zArm("faL", LOOK.amra.shirt, S.a, 28)}${zArm("faR", LOOK.amra.shirt, S.a, 28)}<g id="sushiG">${PROP.sushi()}</g><g id="chainG">${PROP.chain()}</g>`),
    front: svgAt(-1200, -600, 2400, 1400, g("bearG", BEAR.x, BEAR.y, PROP.teddy(), 0.85)) +
      `<div id="scG" style="position:absolute;left:0;top:0;width:0;height:0">${P2.el("drv", LOOK.driver, -60, SC.y - 40)}${P2.el("rAmra", LOOK.amra, 50, SC.y - 50)}${svgAt(-400, 200, 800, 600, `<g transform="translate(0 ${SC.y}) scale(-1 1)">${PROP.scooter("#D8463C")}</g>${W.txt(166, SC.y - 212, 30, W.INK, "SUSHI", 'letter-spacing="2"')}${zArm("rwA", LOOK.amra.shirt, S.a, 28)}`)}</div>`,
  }, "flash"];

  /* ---------------- BATHROOM ---------------- */
  const BT = { x: 0, y: 640 }, TAP = { x: BX.TAP.x, y: BX.TAP.y + BX.SHIFT };
  const bathroom = ["bathroom", {
    who: P2.el("tarB", LOOK.tarik, BT.x, BT.y),
    inDrawer: rect(-150, 440, 80, 18, "#F2EFE6", 6) + rect(40, 438, 110, 14, "#D8708C", 6) + `<g id="trimD" transform="translate(-20 446) rotate(90)">${PROP.trimmer()}</g>`,
    arms: svgAt(-600, 0, 1200, 900, `${zArm("baA", LOOK.tarik.shirt, S.b, 30)}<g id="trimB">${PROP.trimmer()}</g><g id="drops" opacity="0">${[0, 1, 2, 3].map((i) => `<g id="dp${i}">${path("M0 -10 Q8 2 0 8 Q-8 2 0 -10Z", "#9ED2EA")}</g>`).join("")}</g>`),
  }];

  /* ---------------- EXTERIOR ---------------- */
  const E1 = { x: -260, y: 740 }, E2 = { x: 300, y: 740 };
  const BW = EX.BWIN, BWC = { x: (BW.x0 + BW.x1) / 2, y: (BW.y0 + BW.y1) / 2 };
  const mamaSvg = (() => { let s = P2.svg("mam", LOOK.mama); s = s.replace('class="mS"', 'class="mS" style="display:none"').replace('<path class="mF" opacity="0"', '<path class="mF"').replace('<g class="browU" opacity="0"', '<g class="browU"').replace('<g class="browN"', '<g class="browN" style="display:none"'); return s; })();
  const exterior = ["exterior", {
    mama: `<g transform="translate(${EX.MWIN.x - 80 * 1.5} ${EX.MWIN.y0 + 20}) scale(1.5)">${mamaSvg}</g>`,
    bwin: `<div style="position:absolute;left:${BW.x0}px;top:${BW.y0 - 300}px;width:${BW.x1 - BW.x0}px;height:${BW.y1 - BW.y0 + 300}px;overflow:hidden"><div style="position:absolute;left:${-BW.x0}px;top:${-(BW.y0 - 300)}px">${P2.el("tarW", LOOK.tarik, BWC.x, BWC.y - 106 + 432 - 10)}</div></div>`,
    atFence: BG.el("eb1", "bad1", E1.x, E1.y, true) + BG.el("eb2", "bad2", E2.x, E2.y, true),
  }];

  /* ================= the camera ================= */
  const SAG = X.SOFA.sagAt(1);                                        // r5: how far he sinks into the broken sofa
  const SH = {
    hold0: cam(110, 150, 2.1), hold1: cam(115, 140, 2.3),
    tarH: face(HT.x + 40, HT.y - 432 + 106, 2.9, 900),
    lean: cam(110, 60, 2.6),
    sofa: face(TS.x, TS.y - 432 + TS.sit + 106 + SAG, 2.15, 900),
    crack: face(BG2.x, BG2.y - 810 + 200, 2.05, 700),
    /* the flashback */
    fbW: cam(-70, 420, 1.5), fbT: face(FT.x + 40, FT.y - 432 + 106, 2.1, 700), fbA: face(FA.x, FA.y - 432 + 106, 2.0, 650), fbB: cam(100, 400, 1.35), fbS: cam(40, 440, 1.3), fbGo: cam(-290, 430, 1.45),   // r9: fbS / fbGo keep Tarik in frame (his angry hops, the run after the scooter)
    /* the photo above the sofa */
    ph0: cam(-290, 190, 1.75), ph1: cam(X.PHOTO.x, X.PHOTO.y + 10, 2.4), ph2: cam(X.PHOTO.x, X.PHOTO.y + 10, 2.75), ph3: cam(X.PHOTO.x, X.PHOTO.y + 14, 3.15),
    /* r4: back on the sofa for "Sad moraš vratit te pare…" (a slow push; he sinks on "jedino što malo znaš") */
    so0: face(TS.x, TS.y - 432 + TS.sit + 106 + SAG, 2.35, 830), so1: face(TS.x, TS.y - 432 + TS.sit + 106 + SAG, 2.6, 820),
    /* the bathroom */
    ba0: cam(0, 430, 2.15), ba1: cam(-10, 440, 2.3), baU: face(0, BT.y - 432 + 106, 2.7, 720), baR: cam(10, 450, 2.35),
    /* outside */
    ex0: cam(-30, 80, 0.95), ex1: cam(-20, 110, 1.02), exW: cam(-40, 200, 1.05), exB: cam(BWC.x, BW.y0 - 80, 3.2),
    /* the phone (held low, his face above) */
    phn: face(TS.x, TS.y - 432 + TS.sit + 106 + SAG, 1.9, 430), phn2: face(TS.x, TS.y - 432 + TS.sit + 106 + SAG, 2.05, 420),
    /* Haris */
    door: face(HD.x, HD.y - 432 + 106, 2.1, 720), door1: face(HD.x, HD.y - 432 + 106, 2.3, 740),   // r4: Haris in the doorway
    ha0: cam(150, 400, 1.85), haCut: face(HC.x + 20, HC.y - 432 + HC.sit + 106, 2.6, 860), haH: face(HC.x, HC.y - 432 + HC.sit + 106, 2.55, 980), haT: face(TH.x - 60, TH.y - 432 + 106, 2.3, 900),
    haA: face(150, HC.y - 432 + HC.sit + 80, 2.3, 860),   // r9: the two-shot: Haris yelling at Tarik, both big
    win: cam(-40, 70, 1.42), cta: cam(-30, 60, 1.34),
  };
  const sharp = [[c.tk - 0.02, c.tk + 0.2], [c.bg - 0.02, c.bg + 0.22], [c.chain - 0.02, c.chain + 0.2], [c.sushi - 0.02, c.sushi + 0.2], [c.sebe - 0.02, c.sebe + 0.2],
    [c.lookU - 0.02, c.lookU + 0.2], [c.pass - 0.1, c.pass + 0.2], [c.react - 0.02, c.react + 0.2], [c.t3 - 0.02, c.t3 + 0.2], [c.h3 - 0.02, c.h3 + 0.24], [c.pop - 0.05, c.pop + 0.3]];
  function shot(t) {
    const W_ = mover(t);
    if (t < c.fb) {
      let C0 = mixC(SH.hold0, SH.hold1, E(0, c.tk, t, lin));
      if (t >= c.tk) C0 = W_(SH.hold1, SH.tarH, c.tk, 0.16, eo);
      if (t >= c.bg) C0 = W_(SH.tarH, SH.lean, c.bg, 0.3, eo);
      if (t >= c.drop) C0 = W_(SH.lean, SH.sofa, c.drop, 0.24, e3);
      if (t >= c.crack - 0.12) C0 = W_(SH.sofa, SH.crack, c.crack - 0.12, 0.2, eo);
      C0 = jolt(C0, t, c.hud, 0.6);
      c.shk.forEach((t0) => { C0 = jolt(C0, t, t0, 1.3, 0.28); });
      C0 = jolt(C0, t, c.land, 3.2, 0.5);   // r5: the sofa breaks: a bigger shake
      return { s: "basement", C: whipOut(drift(C0, t, 0.3), t, c.fb, 1, 520) };
    }
    if (t < c.sofa2) {
      let C0 = whipIn(mixC(SH.fbW, Object.assign({}, SH.fbW, { z: SH.fbW.z + 15 }), sm(c.fb, c.chain, t)), t, c.fb, 1, 420);
      if (t >= c.chain - 0.05) C0 = W_(C0, SH.fbT, c.chain - 0.05, 0.18, eo);
      if (t >= c.sushi - 0.05) C0 = W_(SH.fbT, SH.fbA, c.sushi - 0.05, 0.2, eo);
      if (t >= c.bear - 0.05) C0 = W_(SH.fbA, SH.fbB, c.bear - 0.05, 0.22, eo);
      if (t >= c.scoot - 0.05) C0 = W_(SH.fbB, SH.fbS, c.scoot - 0.05, 0.3);
      if (t >= c.away + 0.3) C0 = W_(SH.fbS, SH.fbGo, c.away + 0.3, 0.46);   // r10: the camera follows him left only once he turns to chase
      C0 = jolt(C0, t, c.bear + 0.05, 0.6);
      return { s: "flash", C: whipOut(drift(C0, t, 0.3), t, c.sofa2, 1, 520) };
    }
    if (t < c.bath) {
      /* r4: the sofa (disappointed, the counter back on) → the camera tilts up to the 8. razred photo and pushes in on the botched cut */
      let C0 = whipIn(mixC(SH.so0, SH.so1, sm(c.sofa2, c.photo, t)), t, c.sofa2, 1, 420);
      if (t >= c.photo) C0 = W_(mixC(SH.so0, SH.so1, sm(c.sofa2, c.photo, c.photo)), mixC(SH.ph1, SH.ph2, sm(c.photo + 0.35, c.sebe, t)), c.photo, 0.35, eo);
      if (t >= c.sebe - 0.05) C0 = W_(SH.ph2, mixC(SH.ph2, SH.ph3, sm(c.sebe + 0.15, c.bath, t)), c.sebe - 0.05, 0.2, eo);
      C0 = jolt(C0, t, c.jednom, 0.5);
      return { s: "basement", C: whipOut(drift(C0, t, 0.25), t, c.bath, 1, 520) };
    }
    if (t < c.ext) {
      let C0 = whipIn(mixC(SH.ba0, SH.ba1, sm(c.bath, c.lookD, t)), t, c.bath, 1, 420);
      if (t >= c.lookU) C0 = W_(SH.ba1, SH.baU, c.lookU, 0.4, SMO);
      if (t >= c.rinse - 0.05) C0 = W_(SH.baU, SH.baR, c.rinse - 0.05, 0.3);
      return { s: "bathroom", C: whipOut(drift(C0, t, 0.25), t, c.ext, 1, 520) };
    }
    if (t < c.ph) {
      let C0 = whipIn(mixC(SH.ex0, SH.ex1, sm(c.ext, c.wave, t)), t, c.ext, 1, 420);
      if (t >= c.wave - 0.1) C0 = W_(SH.ex1, SH.exW, c.wave - 0.1, 0.35);
      if (t >= c.pop - 0.08) C0 = W_(SH.exW, SH.exB, c.pop - 0.08, 0.3, eo);
      /* r14 (owner: the basement window behind the fence bars "twitched" before Tarik popped out): the idle drift's tiny camera roll
         (±0.075°) + sub-pixel sway re-stepped the long horizontal edges (window / fence rails / grass, three parallax layers) every frame,
         a crawling 1-px staircase on the high-contrast dark window behind the bars. The drift now fades out during the move to exW, so the
         frame is dead still while mama asks, and the pop-in starts from a still frame. */
      const da = 0.3 * (1 - E(c.wave - 0.1, c.wave + 0.25, t, SMO));
      return { s: "exterior", C: whipOut(da > 0 ? drift(C0, t, da) : C0, t, c.ph, 1, 520) };
    }
    let C0 = whipIn(mixC(SH.phn, SH.phn2, sm(c.ph, c.phOut, t)), t, c.ph, 1, 420);
    if (t >= c.door) C0 = W_(SH.phn2, mixC(SH.door, SH.door1, sm(c.door + 0.3, c.haris, t)), c.door, 0.3, eo);   // r4: pan to the doorway: one guy
    if (t >= c.haris - 0.1) C0 = W_(SH.door1, SH.ha0, c.haris - 0.1, 0.3, eo);                                   // … and he drops into the chair
    if (t >= c.pass - 0.1) C0 = W_(SH.ha0, SH.haCut, c.pass - 0.1, 0.2, eo);
    if (t >= c.react) C0 = W_(SH.haCut, SH.haH, c.react, 0.18, eo);
    if (t >= c.t3) C0 = W_(SH.haH, SH.haT, c.t3, 0.18, eo);
    if (t >= c.h3) C0 = W_(SH.haT, SH.haA, c.h3, 0.22, eo);                                                   // r9: Haris snaps back (two-shot)
    if (t >= c.win - 0.1) C0 = W_(SH.haA, SH.win, c.win - 0.1, 0.32);                                         // the sunglasses at the window (v8 beat, now under his line)
    if (t >= c.cta) C0 = W_(SH.win, SH.cta, c.cta, 1.2, (x) => x * (2 - x));                                  // r9: the outro takes over
    C0 = jolt(C0, t, c.haris + 0.12, 0.45);
    C0 = jolt(C0, t, c.pass + 0.05, 0.5);
    C0 = jolt(C0, t, c.win + 0.2, 0.5);
    return { s: "basement", C: drift(C0, t, 0.3) };
  }

  /* ================= the poses (one frame each; pure functions of t) ================= */
  const hookOn = (t) => t < c.fb;
  function poseBasement(t) {
    W.SETX.poseTV(t);
    setT("bulbG", `rotate(${f1(1.2 * Math.sin(t * 1.4))} ${X.BULB.x} -1600)`);
    /* r2: bad guy 1 holds Tarik up in the air by the hoodie and shakes him, one shake per word; leans in on "Vratit ćeš", then drops him */
    const on = hookOn(t);
    const shk = c.shk.reduce((a, t0) => { const d = t - t0; return d < 0 ? a : a + Math.exp(-d * 7) * Math.sin(d * 34); }, 0);
    const held = t < c.drop + 0.16, lean = E(c.bg, c.bg + 0.3, t, eo), thr = E(c.drop, c.drop + 0.16, t, (x) => x * x);
    const hx = 26 * shk - 330 * thr, hy = -10 * Math.abs(shk) - 18 * lean + 260 * thr;
    const hw = byId("holdW"), htr = `translate(${f1(hx)}px,${f1(hy)}px) rotate(${f1(7 * shk - 40 * thr)}deg)`; if (hw.__t !== htr) { hw.style.transform = htr; hw.__t = htr; }
    hw.style.visibility = on && held ? "visible" : "hidden"; setO("holdSh", on && held ? 1 : 0); setT("holdSh", `translate(${f1(hx)} 0)`);
    const tl = { on: on && held, noL: 0, noR: 0, legL: 10 * Math.sin(t * 9) + 14 * shk, legR: -8 * Math.sin(t * 9 + 1) - 14 * shk, armL: 28 + 16 * Math.sin(t * 11), armR: 28 + 16 * Math.sin(t * 11 + 2),
      head: 7 * shk, mood: "fearD", look: 6, lookY: -4, blink: 0, bob: 0 };
    if (t >= c.tk - 0.05 && t < c.bg) Object.assign(tl, { mood: "fear", look: 5, lookY: -6 });          // "A ako ne vratim?" (dangling)
    if (t >= c.bg) Object.assign(tl, { mood: "fearD", look: 8, lookY: -8, head: -4 });                   // the giant face leans in
    P2.pose(byId("tarL"), tl);
    /* bad guy 1: the grip at the collar (his own forearm runs behind Tarik; the fist + the bunched hoodie sit in front) */
    const L1 = BG1.x - 170, T1 = BG1.y - 810;
    BG.pose(byId("bg1"), { on, tt: t, bob: 1.5 * Math.sin(t * 1.8) + 4 * shk, lean: -3 * shk - 9 * lean, head: -4 * lean + 2 * shk, headX: -26 * lean, headY: 28 * lean,
      handL: held ? [HT.x + 4 + hx - L1, HT.cy + 6 + hy - T1] : undefined, browUp: 0 });
    /* bad guy 2: one pair of sunglasses, stands still; cracks his knuckles after the drop (a menacing beat, no joke) */
    const kn = E(c.crack - 0.25, c.crack, t, eo), kj = (t >= c.crack ? Math.exp(-(t - c.crack) * 14) : 0) + (t >= c.crack + 0.2 ? Math.exp(-(t - c.crack - 0.2) * 14) : 0);
    const st2 = { on, tt: t + 1, bob: 1.5 * Math.sin(t * 1.8 + 1), head: 1.0 * Math.sin(t * 1.2 + 2) - 5 * kj };
    if (kn > 0) { st2.handL = [lerp(72, 150, kn), lerp(520, 352, kn) - 8 * kj]; st2.handR = [lerp(268, 192, kn), lerp(520, 352, kn) + 8 * kj]; }
    BG.pose(byId("bg2"), st2);
    /* the controller: it falls out of his hand on the first shake and clatters on the floor */
    const pf = E(c.padDrop, c.padLand, t, (x) => x * x), pb = t > c.padLand ? Math.abs(Math.sin((t - c.padLand) * 14)) * Math.exp(-(t - c.padLand) * 9) : 0;
    const p0 = [HT.x - 70 + 26 * shk, HT.y - 432 + 290], p1 = [HT.x - 120, 652];
    setO("padF", on ? 1 : 0); setT("padF", `translate(${f1(lerp(p0[0], p1[0], pf))} ${f1(lerp(p0[1], p1[1], pf) - 40 * pb)}) rotate(${f1(-10 + 200 * pf + 30 * pb)}) scale(0.9)`);
    /* Tarik on the sofa: the controller (hook), the thumb up at the photo (photo), the phone (n5); off while he stands at the chair */
    const sofa = t < c.haris && t >= c.drop + 0.1;
    const sag = X.SOFA.sagAt(W.SETX.poseSofa(t, c.land));   // r5: the sofa breaks on the landing and stays broken; he sinks into the V
    const ts = { on: sofa, sit: TS.sit, noLegs: 1, noL: 1, noR: 1, bob: 1.1 * Math.sin(t * 2), head: 1.2 * Math.sin(t * 1.3), blink: blink(t, 0.3), look: -6, lookY: 2, mood: "flat" };
    if (t < c.fb) {   /* r2: dropped onto the sofa from above (lands on c.land, a squash), then looks up at them, trembling */
      const fall = E(c.drop + 0.1, c.land, t, (x) => x * x), sq = t > c.land ? Math.sin(Math.min(1, (t - c.land) / 0.25) * Math.PI) * Math.exp(-(t - c.land) * 4) : 0;
      Object.assign(ts, { y: -300 * (1 - fall) + sag, sy: 1 - 0.1 * sq, mood: "fearD", look: 7, lookY: -6, head: 4, blink: 0, bob: 0.5 * Math.sin(t * 30) });
    } else if (t < c.bath) {
      /* r4: "Sad moraš vratit te pare, a jedino što malo znaš je da šišaš." disappointed; he sinks a little on "jedino" */
      const sink = E(c.znas, c.znas + 0.4, t, SMO);
      Object.assign(ts, { mood: "disappointed", look: t >= c.sebe ? -3 : 2 * (1 - sink), lookY: t >= c.sebe ? -7 : 2 + 5 * sink, head: t >= c.sebe ? -5 : -4 * sink, faceY: 3 * sink, y: 10 * sink + sag, blink: t < c.photo ? blink(t, 0.6) : 0 });
    } else {
      Object.assign(ts, { mood: inW(t, c.msg1 + 0.3, c.haris + 1) ? "disappointed" : "flat", look: t >= c.door ? 8 : 0, lookY: t >= c.door ? 0 : 7, faceY: t >= c.door ? 0 : 4, head: 2, y: sag });   // r4: 0 replies = disappointed (no smirk)
    }
    P2.pose(byId("tarS"), ts);
    setO("tsShins", sofa ? 1 : 0);
    const SL = shoulder(TS.x, TS.y, 1, ts, 0), SR = shoulder(TS.x, TS.y, 1, ts, 1);
    const pad = false, padY = TS.y - 432 + TS.sit + 268 - (ts.bob || 0) + (pad && t >= c.tk ? 30 * E(c.tk, c.tk + 0.2, t, eo) : 0);
    drawArm("tcL", SL, [TS.x - 34, padY + 4], 0, { off: !pad, need: 140 }); drawArm("tcR", SR, [TS.x + 34, padY + 4], 1, { off: !pad, need: 140 });
    setO("padG", pad ? 1 : 0); setT("padG", `translate(${TS.x} ${f1(padY)}) rotate(${f1(-6 + 3 * Math.sin(t * 7))}) scale(1.0)`);
    /* the photo scene: his thumb points up at the photo */
    const thumb = sofa && inW(t, c.photo + 0.1, c.bath);
    drawArm("tpU", SR, [TS.x + 60, TS.y - 432 + TS.sit + 60 + sag - (ts.bob || 0)], 1, { off: !thumb, need: 150, hrot: -80 });
    /* the photo: crooked on "jednom" */
    W.SETX.posePhoto(t, { tilt: c.jednom, crack: c.glass });   // r14: + the glass cracks as it swings (stays cracked: a pure function of t)

    /* ---- the shop slot: Haris in the kitchen chair, Tarik with the trimmer ---- */
    const pass = E(c.pass, c.passEnd, t, lin);
    const hs = { sit: HC.sit, noLegs: 1, noL: 1, noR: 1, bob: 1.0 * Math.sin(t * 2), head: 1.2 * Math.sin(t * 1.3), blink: blink(t, 0.9), look: 5, lookY: 0, mood: "smile", cut: t >= c.pass ? pass : 0 };
    if (t >= c.buzz) Object.assign(hs, { mood: "flat", look: 0, lookY: -2, blink: 1 * (t < c.react) });          // eyes shut tight on the buzz
    if (t >= c.react) Object.assign(hs, { mood: "stunned", look: 0, lookY: -9, blink: 0, head: -3 });             // he looks UP at his own head
    /* r9 (owner): ANGRY from "Sad se tako nosi." on: the scowl, he turns and leans towards Tarik; on his own line he yells at him
       (furious, leaning in further, a jab of the head on the hard words) and stays at it under the vote card */
    if (t >= c.t3) { const k = E(c.t3 + 0.1, c.t3 + 0.5, t, eo); Object.assign(hs, { mood: "angry", look: 9, lookY: 1, head: 2 + 4 * k, lean: 4 * k, headX: 4 * k, blink: 0 }); }
    if (t >= c.h3) { const k = E(c.h3, c.h3 + 0.18, t, eo), jab = c.jabs.reduce((a, t0) => a + (t >= t0 ? Math.exp(-(t - t0) * 9) * Math.sin(Math.min(Math.PI, (t - t0) * 14)) : 0), 0);
      Object.assign(hs, { mood: "furious", look: 10, lookY: 2, head: 6 + 3 * k + 3 * jab, lean: 4 + 5 * k + 2 * jab, headX: 4 + 6 * k, bob: 1.0 * Math.sin(t * 2) + 3 * jab }); }
    /* r4: he drops into the chair (with the sheet) on "lik": from above, a squash on landing */
    const plop = E(c.haris - 0.1, c.haris + 0.08, t, (x) => x * x), psq = t > c.haris + 0.08 ? Math.sin(Math.min(1, (t - c.haris - 0.08) / 0.22) * Math.PI) * Math.exp(-(t - c.haris - 0.08) * 5) : 0;
    const pdy = -110 * (1 - plop);
    Object.assign(hs, { y: pdy, sy: 1 - 0.07 * psq });
    if (t < c.buzz) Object.assign(hs, { look: t < c.haris + 0.5 ? -4 : 5 });
    setT("sheet", `translate(0 ${f1(pdy)})`); setT("chairShins", `translate(0 ${f1(pdy)})`);
    P2.pose(byId("har"), hs);
    /* r4: Haris alone in the big doorway ("Došao samo jedan lik."): a small awkward wave of the head, looks around */
    const hdOn = inW(t, c.door - 0.05, c.haris - 0.08);
    P2.pose(byId("harD"), { on: hdOn, bob: 1.3 * Math.sin(t * 2.2), head: 3 * Math.sin((t - c.door) * 4), blink: blink(t, 0.4), look: -6 + 4 * Math.sin((t - c.door) * 3), lookY: 1, mood: "smile", lean: 0 });
    /* r9 (owner: "arms too long, intertwined"): natural arms. The trimmer arm is a zArm at the people2d arm length (REACH, an arm never
       stretches); the free arm is his own hanging people2d arm (noR: 0), so nothing crosses the torso. For the pass he steps IN to the
       chair (a short step, legs swing) and leans over, so the trimmer reaches the top of Haris's head with a real arm, then steps back. */
    const REACH = 122;
    const stepIn = E(c.buzz - 0.3, c.buzz - 0.05, t, eo) * (1 - E(c.passEnd + 0.12, c.passEnd + 0.42, t, eo));
    const stepping = inW(t, c.buzz - 0.3, c.buzz - 0.05) || inW(t, c.passEnd + 0.12, c.passEnd + 0.42);
    const th = { on: !sofa, noL: 1, noR: 0, armR: 4, x: -130 * stepIn, bob: 1.3 * Math.sin(t * 1.9 + 1), head: -2 + 1.4 * Math.sin(t * 1.4), blink: blink(t, 2.1), look: -6, lookY: 2, mood: "cool", lean: -3 - 7 * stepIn,
      legL: stepping ? 14 * Math.sin(t * 22) : 0, legR: stepping ? -14 * Math.sin(t * 22) : 0 };   // r3: cool only at the confident start of the cut
    /* r2: from the pass on he is SCARED (wide eyes, the mouth pressed tight), not smirking */
    if (t >= c.buzz) Object.assign(th, { mood: "scared", look: -5, lookY: -3, blink: 0 });
    if (t >= c.react) Object.assign(th, { mood: "scared", look: -4, lookY: 0 });
    if (t >= c.t3) Object.assign(th, { mood: "scared", look: 6, lookY: 0, head: 3, lean: 0 });                    // to us: "Sad se tako nosi."
    if (t >= c.h3) Object.assign(th, { mood: "scared", look: -7, lookY: -1, head: -4, lean: 3 });                 // r9: Haris snaps at him: he shrinks back from him
    if (t >= c.win) Object.assign(th, { mood: "fear", look: -6, lookY: -10, head: -3 });
    P2.pose(byId("tarH"), th);
    const hL = shoulder(TH.x, TH.y, 1, th, 0);
    const head = [HC.x, HC.y - 432 + HC.sit + 106];
    let H;
    if (t < c.pass) H = [TH.x + th.x - 98 + 4 * Math.sin(t * 3), TH.y - 432 + 246 - 30 * E(c.buzz - 0.3, c.buzz, t, eo)];   // the trimmer held up, ready (it buzzes on c.buzz)
    else if (t < c.passEnd + 0.15) { const q = E(c.pass, c.passEnd, t, (x) => x); H = [lerp(head[0] + 22, head[0] + 18, q), lerp(head[1] + 6, head[1] - 84, q)]; }   // r9: hand from the brow over the crown (the blade sits ~64 above the hand)
    else H = [lerp(head[0] + 18, TH.x - 78, E(c.passEnd + 0.15, c.passEnd + 0.45, t, eo)), lerp(head[1] - 84, TH.y - 432 + 298, E(c.passEnd + 0.15, c.passEnd + 0.45, t, eo))];   // r9: down to his side, the trimmer in his hand by his hip
    H = drawArm("thA", hL, H, 0, { off: sofa, need: REACH, reach: REACH, down: t < c.pass || t > c.passEnd + 0.3 });
    const buzz = inW(t, c.buzz, c.passEnd + 0.1) ? 1.6 * Math.sin(t * 160) : 0;
    setO("trimH", sofa ? 0 : 1); setT("trimH", `translate(${f1(H[0] + buzz)} ${f1(H[1] - 26)}) rotate(${inW(t, c.pass, c.passEnd + 0.15) ? -10 : t > c.passEnd + 0.3 ? -22 : -12})`);
    drawArm("thB", hL, H, 1, { off: true });
    /* hair bits fly off the trimmer during the pass */
    const bitsOn = inW(t, c.pass, c.passEnd + 0.5); setO("hairBits", bitsOn ? 1 : 0);
    if (bitsOn) for (let i = 0; i < 6; i++) { const t0 = c.pass + i * 0.08, u = clamp((t - t0) / 0.6); const sx = (i % 2 ? 1 : -1) * (40 + 18 * i);
      const y0 = lerp(head[1] - 60, head[1] - 150, clamp((t0 - c.pass) / 0.5));
      setT(`hb${i}`, `translate(${f1(head[0] + sx * u)} ${f1(y0 - 60 * u + 260 * u * u)}) rotate(${f1(200 * u * (i % 2 ? 1 : -1))})`); setO(`hb${i}`, u > 0 && u < 1 ? 1 : 0); }
    /* the window: two pairs of sunglasses press against the glass */
    const wn = E(c.win, c.win + 0.22, t, eb), sq = t >= c.win + 0.2 ? 0.05 * Math.sin((t - c.win) * 3) : 0;
    [0, 1].forEach((i) => { const d = E(c.win + i * 0.1, c.win + 0.22 + i * 0.1, t, eb); setT(`wf${i}`, `translate(${[-205, -60][i]} ${f1(-470 - 160 * (1 - d))}) scale(${f1(1 + 0.06 * d + sq)} ${f1(1 - 0.05 * d)})`); });
  }

  function poseFlash(t) {
    /* the car slides in behind them (a stop + a dip), the chain drops onto his neck, the sushi pops into her hands, the bear lands */
    const car = E(c.car - 0.1, c.car + 0.32, t, eo);
    setT("carG", `translate(${f1(CAR.x + 1500 * (1 - car))} ${f1(CAR.y + (t > c.car + 0.32 ? 0 : 6 * Math.sin(clamp((t - c.car - 0.1) / 0.3) * Math.PI)))}) scale(1.05)`);
    const ch = E(c.chain, c.chain + 0.26, t, eb), neck = [FT.x, FT.y - 432 + 198];
    const su = E(c.sushi, c.sushi + 0.22, t, eb);
    const amraOn = t < c.hop;
    const fa = { on: amraOn, noL: t >= c.sushi, noR: t >= c.sushi, bob: 1.2 * Math.sin(t * 2), head: 1.5 * Math.sin(t * 1.3), blink: blink(t, 0.5), look: -5, mood: t >= c.sushi ? "happy" : "smile", lean: 0 };
    if (t >= c.scoot) Object.assign(fa, { look: 7, mood: "cheer", head: 4 });
    if (t >= c.hop - 0.12) Object.assign(fa, { bob: 60 * Math.sin(clamp((t - c.hop + 0.12) / 0.12) * Math.PI / 2) });
    P2.pose(byId("fAmra"), fa);
    const aL = shoulder(FA.x, FA.y, 1, fa, 0), aR = shoulder(FA.x, FA.y, 1, fa, 1), hy = FA.y - 432 + 250 - (fa.bob || 0);
    drawArm("faL", aL, [FA.x - 40, hy], 0, { off: !(amraOn && t >= c.sushi), need: 140 }); drawArm("faR", aR, [FA.x + 40, hy], 1, { off: !(amraOn && t >= c.sushi), need: 140 });
    setO("sushiG", amraOn && t >= c.sushi ? 1 : 0); setT("sushiG", `translate(${FA.x} ${f1(hy - 4)}) scale(${f1(Math.max(0.01, su))})`);
    const bear = E(c.bear, c.bear + 0.28, t, eb);
    setT("bearG", `translate(${BEAR.x} ${f1(BEAR.y - 700 * (1 - Math.min(1, bear)))}) scale(${f1(0.85 * (t >= c.bear ? 1 : 0.001))} ${f1(0.85 * (t >= c.bear ? (1 - 0.08 * Math.sin(clamp((t - c.bear - 0.2) / 0.2) * Math.PI)) : 0.001))})`);
    /* Tarik: proud on every prop … then left standing with the chain and the bear */
    const ft = { bob: 1.2 * Math.sin(t * 2 + 1), head: 1.3 * Math.sin(t * 1.4), blink: blink(t, 1.2), look: 6, mood: "grin", lean: 0 };
    if (t >= c.chain) Object.assign(ft, { mood: "happy", head: 3 });
    if (t >= c.scoot) Object.assign(ft, { mood: "surprised", look: 8, head: 0 });
    /* r9 (owner): she hops on → he is ANGRY: two angry hops with both fists up, then he runs a few steps after the scooter as it rides off */
    const mad = t >= c.hop;
    if (mad) {
      const hopY = [c.hop + 0.06, c.hop + 0.4].reduce((a, t0) => a + (inW(t, t0, t0 + 0.28) ? -64 * Math.sin(Math.PI * (t - t0) / 0.28) : 0), 0);
      /* r10 (owner): he runs TOWARDS them first (right, at the scooter) straight after the 2nd hop; the scooter rides off past him as he
         gets there; he turns on the spot and chases it (left, its direction) */
      const hopEnd = c.hop + 0.68, turn = c.away + 0.3, chEnd = c.away + 0.76;
      const go = E(hopEnd, turn - 0.02, t, SMO), back = E(turn + 0.02, chEnd, t, (x) => x * (2 - x));
      const charging = inW(t, hopEnd, turn - 0.02), chasing = inW(t, turn + 0.02, chEnd), running = charging || chasing, left = t >= turn;
      Object.assign(ft, { mood: "furious", look: left ? -9 : 9, lookY: 0, head: (left ? -4 : 4) + 3 * Math.sin(t * 26) * (running ? 0 : 1), noL: 1, noR: 1,
        x: 170 * go - 360 * back, y: hopY + (running ? -10 * Math.abs(Math.sin(t * 20)) : 0), lean: charging ? 8 : chasing ? -8 : 0, legL: running ? 30 * Math.sin(t * 20) : hopY ? -10 : 0, legR: running ? -30 * Math.sin(t * 20) : hopY ? 10 : 0, blink: 0, bob: 0 });
    }
    P2.pose(byId("fTar"), ft);
    setT("chainG", `translate(${f1(neck[0] + (ft.x || 0))} ${f1(lerp(neck[1] - 500, neck[1], ch) + (ft.y || 0) - (ft.bob || 0))}) scale(${f1(t >= c.chain ? 1 : 0.001)})`);   // r9: the chain stays on his neck as he hops / runs
    { const sh = 6 * Math.sin(t * 30), pump = t >= c.hop + 0.68 ? 16 * Math.sin(t * 20) : 0, tL = shoulder(FT.x, FT.y, 1, ft, 0), tR = shoulder(FT.x, FT.y, 1, ft, 1);
      drawArm("ftL", tL, [tL[0] - 52 + sh, tL[1] - 84 + pump], 0, { off: !mad, need: 122, reach: 122 });   // r9: fists up, shaking (natural arm length)
      drawArm("ftR", tR, [tR[0] + 52 - sh, tR[1] - 84 - pump], 1, { off: !mad, need: 122, reach: 122 }); }
    /* the scooter: in from the right, she hops on behind the driver, waves, off to the left */
    const sIn = E(c.scoot - 0.05, c.scoot + 0.4, t, eo), sOut = E(c.away + 0.1, c.away + 0.7, t, (x) => x * x);
    const sx = lerp(1400, 230, sIn) - 1900 * sOut, vib = 1.2 * Math.sin(t * 50);
    const sc = byId("scG"), tr = `translate(${f1(sx)}px,${f1(vib)}px)`; if (sc.__t !== tr) { sc.style.transform = tr; sc.__t = tr; }
    P2.pose(byId("drv"), { sit: 60, noL: 1, noR: 1, mood: t >= c.hop - 0.1 ? "happy" : "grin", look: -4, bob: 1 * Math.sin(t * 3), head: t >= c.hop ? 4 : 0 });   // r9 (owner): the sushi driver is HAPPY (a big grin)
    const riding = t >= c.hop;
    const ra = { on: riding, sit: 60, noL: 1, noR: 1, mood: "cheer", look: -6, bob: 1 * Math.sin(t * 3 + 1), head: 4 };   // r11: no noLegs on the scooter riders: their shoes on the floorboard stay as in v10 (noLegs now really hides the legs)
    P2.pose(byId("rAmra"), ra);
    const wv = Math.sin((t - c.away) * 16);
    drawArm("rwA", shoulder(50, SC.y - 50, 1, ra, 1), [50 + 96 + 12 * wv, SC.y - 50 - 432 + 140 + 10 * Math.abs(wv)], 1, { off: !(riding && t >= c.away - 0.2), need: 150 });
  }

  function poseBathroom(t) {
    const tb = { bob: 1.2 * Math.sin(t * 2), head: 1.2 * Math.sin(t * 1.4), blink: blink(t, 0.7), look: -3, lookY: 7, mood: "flat", noL: 1, noR: 1 };
    if (t >= c.pick) Object.assign(tb, { mood: "hopeful", look: -2, lookY: 3 });   // r3: "Imam trimer…" an idea, not a smirk
    if (t >= c.lookD) {   /* r2: the music stops; head + eyes slowly down to his pants (~0.5 s), hold, then up to us (~0.4 s), hold */
      const d = E(c.lookD, c.lookD + 0.5, t, SMO), u = E(c.lookU, c.lookU + 0.4, t, SMO);
      Object.assign(tb, { mood: u > 0.5 ? "dead" : "flat", look: lerp(-2 * (1 - d), 0, u), lookY: lerp(lerp(3, 13, d), 0, u), head: lerp(10 * d, 0, u), faceY: lerp(6 * d, 0, u), blink: 0 });
    }
    if (t >= c.rinse) Object.assign(tb, { mood: "flat", look: 4, lookY: 6, head: 3, sit: 40 * E(c.rinse - 0.1, c.rinse + 0.2, t, eo) });   // r9: he bends over the sink (a real arm reaches the tap)
    P2.pose(byId("tarB"), tb);
    /* the drawer opens towards us; the trimmer comes out */
    const op = E(c.drawer, c.drawer + 0.22, t, eo);
    setT("drw", `translate(0 ${f1(34 * op)}) scale(1 ${f1(1 + 0.08 * op)})`); setO("drwIn", op > 0.05 ? 1 : 0);
    const picked = t >= c.pick + 0.12; setO("trimD", picked ? 0 : 1);
    const SR = shoulder(BT.x, BT.y, 1, tb, 0);
    let H = [BT.x - 90, BT.y - 432 + 330];
    if (t >= c.drawer) H = [lerp(BT.x - 90, -20, E(c.drawer, c.pick, t)), lerp(BT.y - 432 + 330, 480 + BX.SHIFT, E(c.drawer, c.pick, t))];
    if (t >= c.pick + 0.12) H = [lerp(-20, -80, E(c.pick + 0.12, c.pick + 0.4, t, eo)), lerp(480 + BX.SHIFT, 420, E(c.pick + 0.12, c.pick + 0.4, t, eo))];
    /* r9: natural arm length (REACH 122, never stretched): for the rinse he holds the trimmer sideways, the blade into the stream */
    if (t >= c.rinse) { const q = E(c.rinse, c.rinse + 0.25, t, eo); H = [lerp(-80, TAP.x + 6, q) + 6 * Math.sin((t - c.rinse) * 26) * q, lerp(420, TAP.y + 14, q)]; }
    H = drawArm("baA", SR, H, 0, { need: 122, reach: 122, down: 1 });
    const rq = t >= c.rinse ? E(c.rinse, c.rinse + 0.25, t, eo) : 0;
    setO("trimB", picked ? 1 : 0); setT("trimB", `translate(${f1(H[0] + 4 * rq)} ${f1(H[1] - 24 * (1 - rq))}) rotate(${f1(lerp(-14, 90, rq))})`);
    const water = t >= c.rinse - 0.05; setO("tapW", water ? 1 : 0);
    setO("drops", water ? 1 : 0);
    if (water) for (let i = 0; i < 4; i++) { const u = (((t - c.rinse) * 2.2 + i / 4) % 1 + 1) % 1; setT(`dp${i}`, `translate(${f1(TAP.x + 40 + (i - 1.5) * 18 * u * 3)} ${f1(TAP.y + 70 + 120 * u * u)})`); }
  }

  function poseExterior(t) {
    /* the curtains part, mama looks out (stern, suspicious) */
    const cu = E(c.curtain, c.curtain + 0.4, t, eo);
    setT("curL", `translate(${f1(-120 * cu)} 0)`); setT("curR", `translate(${f1(120 * cu)} 0)`);
    /* the bad guys from behind at the fence: bad guy 2 gives a polite little wave up to her window */
    const wv = t >= c.wave ? E(c.wave, c.wave + 0.25, t, eo) : 0, fl = Math.sin((t - c.wave) * 14);
    BG.pose(byId("eb1"), { tt: t, bob: 1.5 * Math.sin(t * 1.8), head: t >= c.pop ? 8 * E(c.pop, c.pop + 0.25, t) : -3 * cu, headY: -4 * cu });
    const s2 = { tt: t + 1, bob: 1.5 * Math.sin(t * 1.8 + 1), head: t >= c.pop ? -8 * E(c.pop, c.pop + 0.25, t) : 2 * cu, headY: -4 * cu };
    if (wv > 0 && t < c.pop + 0.3) s2.handR = [lerp(296, 310, wv) + 10 * fl * wv, lerp(520, 70, wv)];
    BG.pose(byId("eb2"), s2);
    /* Tarik's head pops out of the basement window, he looks UP at her */
    const pp = E(c.pop, c.pop + 0.22, t, eb);
    P2.pose(byId("tarW"), { y: 150 * (1 - pp) - 95 * pp, on: t >= c.pop - 0.05, mood: "nervous", sweat: E(c.pop + 0.15, c.pop + 1.0, t, lin), look: 2, lookY: -8, head: -4, blink: blink(t, 0.2), noL: 1, noR: 1 });   // r3: a nervous lie
  }

  /* ================= the bubbles (dialogue only; narration has none) + the speakers' heads ================= */
  const BE = (id, x = 0.12) => LE(id) + x;
  const bubbles = [
    { who: "bg1", a: 0, b: BE("b1", 0.06), lines: ["14 dana. 5.000 KM."], at: 1.0, top: 340 },
    { who: "tarL", a: LS("t1") - 0.05, b: BE("t1", 0.04), lines: ["A ako ne vratim?"], at: LS("t1") + 0.3 },
    { who: "bg1", a: LS("b2") - 0.05, b: BE("b2", 0.05), lines: ["Vratit ćeš."], at: LS("b2") + 0.3 },
    { who: "mama", a: LS("m1") - 0.05, b: BE("m1", 0.04), lines: ["Tarik, ko su ovi", "ljudi pred kućom?"], top: 640 },
    { who: "tarW", a: LS("t2") - 0.05, b: BE("t2", 0.1), lines: ["Klijenti, mama."], at: LS("t2") + 0.3 },
    { who: "har", a: LS("h1") - 0.05, b: BE("h1", 0.06), lines: ["Samo malo", "sa strane."], at: LS("h1") + 0.3 },
    { who: "har", a: LS("h2") - 0.05, b: BE("h2", 0.06), lines: ["Je l' to bilo", "sa strane?"], at: LS("h2") + 0.3 },
    { who: "tarH", a: LS("t3") - 0.05, b: BE("t3", 0.02), lines: ["Sad se tako nosi."], at: LS("t3") + 0.3 },
    { who: "har", a: LS("h3") - 0.03, b: LE("h3") + 0.1, lines: ["Ma nosi se", "u tri p***"], at: LS("h3") + 0.25 },   // r10 (owner): censored; the glass covers it at the cut
  ];
  const heads = {
    bg1: () => ({ Zl: 1062, x: BG1.x, y: BG1.y - 810 + 40 }),
    tarS: () => ({ Zl: 1000, x: TS.x, y: TS.y - 432 + TS.sit + 30 + X.SOFA.sagAt(1) }),
    tarL: () => ({ Zl: 1062, x: HT.x, y: HT.y - 432 + 20 }),
    mama: () => ({ Zl: 1300, x: EX.MWIN.x, y: EX.MWIN.y0 + 215 }),
    tarW: () => ({ Zl: 1300, x: BWC.x, y: BW.y0 - 130 }),
    har: () => ({ Zl: 990, x: HC.x, y: HC.y - 432 + HC.sit + 10 }),
    tarH: () => ({ Zl: 985, x: TH.x, y: TH.y - 432 + 30 }),
  };
  /* ================= r3: the SPLIT SCREEN insert (owner): the bottom half slides up over the bathroom while he looks down:
     Tarik from BEHIND at the bathroom wall, elbows out, his hands down at pant level (hidden in front of him), the trimmer buzzing,
     that area covered by a blur patch. Screen-fixed (outside the camera), posed every frame by a frame hook (seek-safe). ================= */
  const IK = 2.5, IX = 540 - 80 * IK, IY = -40;                      // the back figure: 2.5×, head at the top of the panel, knees at the bottom
  const insHtml = () => {
    let wall = rect(0, 0, 1080, 960, "#CFE8E0");
    for (let y = 0; y < 960; y += 96) wall += rect(0, y, 1080, 5, "#F4FBF8");
    for (let x = 12; x < 1080; x += 96) wall += rect(x, 0, 5, 960, "#F4FBF8");
    wall += rect(0, 236, 1080, 30, "#7FB8AA");
    const sl = LOOK.tarik.shirt, arm = (id) => `<g id="${id}"><path class="sk" fill="none" stroke="${S.b}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${sl}" stroke-width="27" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    const body = P2.svgBack("tarI", LOOK.tarik).replace('<g class="armsDown">', '<g class="armsDown" style="display:none">').replace('<g class="head">', '<g class="head" transform="translate(0 7)">');
    /* the censor patch: a backdrop blur + a soft mosaic of the hoodie / jeans colours (deterministic) */
    const cols = ["#E8742E", "#C85E20", "#2E3A5C", "#3B4870", "#D96A2A", "#26314F"];
    let mos = ""; for (let r = 0; r < 7; r++) for (let q = 0; q < 11; q++) mos += `<div style="position:absolute;left:${q * 30}px;top:${r * 30}px;width:30px;height:30px;background:${cols[(r * 3 + q * 5 + (r * q) % 4) % 6]};opacity:.42"></div>`;
    return `<svg width="1080" height="960" viewBox="0 0 1080 960" style="position:absolute;left:0;top:0">${wall}${ell(540, 1010, 260, 30, "rgba(0,0,0,.12)")}
      <g id="insFig" transform="translate(${IX} ${IY}) scale(${IK})">${arm("iaL")}${arm("iaR")}<g id="insBody">${body}</g></g></svg>
      <div id="insBlur" style="position:absolute;left:380px;top:590px;width:320px;height:200px;border-radius:30px;overflow:hidden;backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px)">${mos}</div>
      <div style="position:absolute;left:0;top:0;width:1080px;height:10px;background:#F2EFE6;box-shadow:0 4px 14px rgba(0,0,0,.25)"></div>`;
  };
  function poseIns(t) {
    const P = byId("insP"); if (!P) return;
    const a = E(c.ins, c.ins + 0.22, t, eo), b = E(c.insOut, c.insOut + 0.22, t, (x) => x * x), on = t >= c.ins && t < c.insOut + 0.24;
    const vis = on ? "visible" : "hidden"; if (P.__v !== vis) { P.style.visibility = vis; P.__v = vis; } if (!on) return;
    const tr = `translateY(${f1(960 * (1 - a) + 960 * b)}px)`; if (P.__t !== tr) { P.style.transform = tr; P.__t = tr; }
    /* the buzz: the elbows work and jitter, the shoulders shake a little (pure functions of t) */
    const bz = inW(t, c.ins + 0.14, c.insOut + 0.1) ? 1 : 0, j = bz * Math.sin(t * 190), w = bz * Math.sin(t * 11);
    setT("insBody", `translate(${f1(1.2 * j)} ${f1(0.8 * Math.abs(j))})`);
    [["iaL", 30, -1], ["iaR", 130, 1]].forEach(([id, sx, sg]) => {
      const S0 = [sx + 1.2 * j, 200], El = [sx + sg * 22 + sg * 3 * w + 2 * j, 262 + 4 * w], H = [80 + sg * 26 + 2 * j, 292 + 3 * w];   // the elbows out, the forearms go IN FRONT of him (hidden by the body)
      const g = byId(id); const d = `M${f1(S0[0])} ${f1(S0[1])} L${f1(El[0])} ${f1(El[1])} L${f1(H[0])} ${f1(H[1])}`;
      g.querySelector(".sk").setAttribute("d", d); g.querySelector(".sl").setAttribute("d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(El[0])} ${f1(El[1])} L${f1(lerp(El[0], H[0], 0.45))} ${f1(lerp(El[1], H[1], 0.45))}`);
    });
  }
  function init() {
    const d = document.createElement("div"); d.id = "insP";
    d.style.cssText = "position:absolute;left:0;top:960px;width:1080px;height:960px;overflow:hidden;z-index:50;visibility:hidden;pointer-events:none";
    d.innerHTML = insHtml(); byId("bub").before(d);
    window.__frameHooks = (window.__frameHooks || []).concat([poseIns]);
  }
  return {
    sets: [basement, flash, bathroom, exterior],
    shot, sharp, bubbles, heads, init,
    pose: { basement: poseBasement, flash: poseFlash, bathroom: poseBathroom, exterior: poseExterior },
  };
};

/* ================================================================ PART 3: the DOM layer (lib/film.js calls it with its helpers) ================================================================ */
window.Z.film = function (tl, F) {
  const Z = window.Z, c = Z.T.cues, S = Z.series, $ = F.$;
  /* the debt counter: frame 0 (DAN + DUG), lifts away after the sunglasses gag; back at the window (DAN + ZARADIO) */
  HUD.mount();
  HUD.bar(tl, c.hud, [["day", S.labels.day, `1/${S.days}`], ["debt", S.labels.debt, `${HUD.fmt(S.debt)} KM`]]);
  HUD.barOut(tl, c.hudOut);
  /* r4: back on the sofa, "Sad moraš vratit te pare": the counter slams on again (DAN + DUG), lifts away as the camera tilts up to the photo */
  HUD.bar(tl, c.hud2, [["day", S.labels.day, `1/${S.days}`], ["debt", S.labels.debt, `${HUD.fmt(S.debt)} KM`]]);
  HUD.barOut(tl, c.hud2Out);
  /* r12: GSAP parses the bar's CSS translateX(−50%) into xPercent −50 + a tiny px residual that depends on the bar's width at parse time
     (v11: −0.031 px; the tighter "5.000" made it −0.133). Pinned to the v11 residual so the ZARADIO bar at the window stays pixel-identical. */
  tl.set("#hudbar", { x: -0.031 }, 0);
  tl.set("#hudbar", { top: 430 }, c.hud2 - 0.01); tl.set("#hudbar", { top: 214 }, c.hud2Out + 0.22);   // r4: on the wall between the photo (above) and his head, not over the photo
  HUD.bar(tl, c.earned, [["day", S.labels.day, `1/${S.days}`], ["earned", S.labels.earned, "0 KM"]]);
  /* r12: "Moraš vratiti dug." — the counter over the vote card pulses to the debt, then back */
  HUD.barSwap(tl, c.dug, [["day", S.labels.day, `1/${S.days}`], ["debt", S.labels.debt, `${HUD.fmt(S.debt)} KM`]]);
  HUD.barSwap(tl, c.dugBack, [["day", S.labels.day, `1/${S.days}`], ["earned", S.labels.earned, "0 KM"]]);
  /* the phone: the group chat "Raja" in Tarik's hands on the sofa */
  F.groupChat({ rig: "#rigA", ph: "#phA", chat: Z.chat, inT: c.ph, msg1: c.msg1, out: c.phOut, sleeve: "#E8742E", skin: P2.SKIN.b, time: "14:12" });
  /* the vote card over the still-playing last scene */
  HUD.vote(tl, c.cta, { hard: 1, kicker: S.vote.kicker, a: Z.vote.a, b: Z.vote.b, label: S.vote.label, foot: S.vote.foot, follow: S.vote.follow, litA: c.optA, litB: c.optB });
};
