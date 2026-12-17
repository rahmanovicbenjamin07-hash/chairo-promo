/* episodes/oslobodio.js: "I ti si se oslobodio" (the owner-approved script, NARACIJA.md).
   Part 1 (node + browser): lines, music stops, cues, sfx.  Part 2 (browser): the picture (Z.picture). The phones = lib/film.js. */
Object.assign(window.Z, {
  vo: [
    { id: "a1", who: "ajla", gap: 0.1, say: "Tarik, moramo razgovarati.", speak: "Tarik moramo razgovarati." },
    { id: "a2", who: "ajla", gap: 0.28, say: "Nije do tebe, do mene je.", speak: "Nije do tebe, do mene je." },
    { id: "a3", who: "ajla", gap: 0.14, say: "Samo mislim da smo se nas dvoje udaljili.", speak: "Samo mislim da smo se nas dvoje udaljili." },
    { id: "t1", who: "tarik", gap: 0.62, say: "Kod Kenana u petak u tri, čekam ga od ponedjeljka.", speak: "Kod Kenana u petak u tri, čekam ga od ponedjeljka." },
    { id: "a4", who: "ajla", gap: 0.42, say: "Ti nisi tu ni kad si tu.", speak: "Ti nisi tu ni kad si tu." },
    { id: "a5", who: "ajla", gap: 1.5, say: "Slušaš li ti mene?", speak: "Slušaš li ti mene?" },
    { id: "t2", who: "tarik", gap: 0.72, say: "Slušam.", speak: "Slušam." },
    { id: "a6", who: "ajla", gap: 0.8, say: "Šta si sad uradio?", speak: "Šta si sad uradio?" },
    { id: "t3", who: "tarik", gap: 0.16, say: "Petak u tri. Čekam ga od ponedjeljka.", speak: "Petak u tri. Čekam ga od ponedjeljka." },
    { id: "a7", who: "ajla", gap: 0.24, say: "Šta, frizer?!", speak: "Šta, frizer?!", voice: { rate: "+6%", pitch: "+28Hz" }, db: 1 },
    { id: "a8", who: "ajla", gap: 0.24, say: "Prekidamo!", speak: "Prekidamo!", voice: { rate: "+3%", pitch: "+30Hz" }, db: 2.5 },
    { id: "k1", who: "kenan", gap: 1.95, say: "Jedan otkazao, drugi uskočio. Ja nisam ni mašinicu spustio.", speak: "Jedan otkazao, drugi uskočio. Ja nisam ni mašinicu spustio." },
    { id: "k2", who: "kenan", gap: 0.6, say: "Raskid?", speak: "Raskid?" },
    { id: "t4", who: "tarik", gap: 0.16, say: "Kako znaš?", speak: "Kako znaš?" },
    { id: "k3", who: "kenan", gap: 0.3, say: "Petkom su ili raskidi ili svadbe.", speak: "Petkom su ili raskidi ili svadbe." },
    { id: "cta", who: "tarik", gap: 0.3, say: "Pošalji ovo frizeru kod kojeg ne možeš uhvatiti termin.", speak: "Pošalji ovo frizeru kod kojeg ne možeš uhvatiti termin" },
  ],
  /* music: dead stop on the Zakazano tap, slam back in on "PREKIDAMO!"; a short stop before the beat returns on "Petkom" */
  music: Object.assign({}, window.Z.music, { edit: { stops: [["rew", "mon"], ["tapZ", "slam"], ["stop2", "back2"]], bass: ["snap2", "tapZ"], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } }),
  cues: (L) => {
    const c = {};
    /* 1-3 the café */
    c.buzz = L.e("a1") - 0.12;                 // BZZ: the push lands, the spoon rattles
    c.down = c.buzz + 0.1;                     // the camera goes down onto the phone
    c.close = L.s("a3") - 0.1;                 // and back up to Tarik
    c.looks = [0.35, 0.8, 1.2, 1.6].map((d) => L.s("a3") + d);
    c.nod = L.w("a3", "dvoje");
    c.drag = L.w("a3", "se") ;                 // one finger on the phone
    /* 4 Monday */
    c.mon = L.s("t1") - 0.1;                   // r4: the cut to Monday, out of the ◀◀ rewind
    c.rew = c.mon - 0.55;                      // r4: ◀◀ + the DJ spin-back (dolazim-27), the music stops for it
    c.full = L.w("t1", "petak"); c.tapW = L.w("t1", "čekam") - 0.06; c.joined = c.tapW + 0.22;   // r3: the dot is gone before the label changes
    c.cafe = L.s("a4") - 0.24;                 // r4: the cut back, under a short ▶▶
    c.ff = c.cafe - 0.26;
    /* 5-7 r3: the sneaky booking on the table. She looks away → creep, tap the push; she turns → snap back to the cup;
       she looks into her cup → creep; she leans in → snap back into the hair; eyes locked → the finger finds Zakaži */
    const A = L.s("a4"), B5 = L.s("a5");
    c.cr1 = A + 0.12; c.tapP = A + 1.12; c.opened = c.tapP + 0.07; c.turn = A + 1.5; c.snap1 = c.turn + 0.12;
    c.cr2 = A + 2.28; c.lean = B5 + 0.2; c.snap2 = c.lean + 0.14;
    c.cr3 = L.e("a5") + 0.02; c.miss = L.s("t2") + 0.12;
    c.tapZ = L.e("t2") + 0.04; c.done = c.tapZ + 0.07;
    c.ang = L.s("a6") - 0.1;
    c.eyes = L.w("a6", "uradio");
    c.show = L.s("t3") + 0.1;
    c.cu = L.s("a7") - 0.12; c.drop = L.w("a7", "frizer");
    c.slam = L.s("a8") + 0.02; c.stand = c.slam + 0.42; c.gone = c.stand + 0.86;
    /* 12 the shop, the same minute */
    c.shop = L.s("k1") - 0.22; c.p1 = c.shop + 0.25; c.p2 = L.w("k1", "drugi"); c.lookP = L.w("k1", "uskočio"); c.clip = L.w("k1", "Ja");
    /* 13-15 Friday */
    c.fri = L.s("k2") - 0.5; c.spinE = c.fri + 0.5;
    c.off = L.s("t4") + 0.1; c.stop2 = L.e("t4") + 0.02; c.back2 = L.s("k3") ; c.shake = L.s("k3") + 0.15;
    c.cta = L.s("cta") + 0.1;
    c.k1end = L.e("k1") + 0.1;
    c.filmEnd = L.e("cta") + 0.6; c.brand = c.filmEnd; c.endCard = c.cta;
    return c;
  },
  /* [cue, file, offset, volume, peak, maxDur] */
  sfx: [
    ["buzz", "buzz-wood-s.wav", 0, 0.8, 0, 0.6],
    ["buzz", "ting.wav", 0.14, 0.22, 0, 0.5],             // the spoon on the saucer
    ["drag", "scrape.wav", 0, 0.32, 0, 0.8],              // the phone along the wood
    ["rew", "assets/sfx/dl/rewind-b.mp3", 0, 0.4, 0, 0.95],  // r4: DJ vinyl spin-back (Freesound 162493, CC0), as in dolazim-27
    ["ff", "whoosh-rev.wav", 0, 0.2, 0, 0.5],             // … and ▶▶ back to the café
    ["tapW", "click-soft.mp3", 0, 0.5, 0, 0.4],
    ["joined", "ping.wav", 0.02, 0.28, 0, 0.7],
    ["tapP", "click-soft.mp3", 0, 0.65, 0, 0.3],          // the push
    ["snap1", "whoosh-short.mp3", 0, 0.5, 0, 0.3],        // the arm back
    ["snap1", "ting.wav", 0.17, 0.2, 0, 0.4],             // … onto the cup
    ["snap2", "whoosh-short.mp3", 0, 0.5, 0, 0.3],
    ["miss", "tick.wav", 0, 0.5, 0, 0.2],                 // the finger feels the wood next to the phone first
    ["tapZ", "click-soft.mp3", 0, 0.65, 0, 0.3],
    ["done", "chime.mp3", 0, 0.95, 0, 1.4],
    ["show", "scrape.wav", 0.05, 0.3, 0, 0.5],            // the phone turns on the wood
    ["slam", "thud.wav", 0, 0.85, 0, 0.4],                // both hands on the table
    ["slam", "ting.wav", 0.02, 0.4, 0, 0.6],              // the cups jump
    ["stand", "scrape.wav", 0, 0.5, 0, 0.6],              // her chair
    ["p1", "notification.mp3", 0, 0.4, 0, 0.8],
    ["p2", "notification.mp3", 0, 0.45, 0, 0.8],
    ["fri", "whoosh-short.mp3", 0, 0.4, 0, 0.6],          // the chair spins
    ["off", "flip-a.mp3", 0, 0.5, 0, 0.5],                // the cape comes off
  ],
  ambience: [["assets/sfx/clipper.mp3", "shop", "k1end", 0.1]],
  sfxLists: [],   // r4: the three cape-shake sounds are gone (owner)
});

/* ======================================================================================================================
   Part 2 (browser): the picture. Sets: cafe (the two of them at the table; the table top runs toward us, the phone lies on it),
   mon (Monday evening, his kitchen: the memory), shop (Brko Barber: the same minute, then Friday).
   World: feet on y 640 at Z 1000; seated heads at y 384. Every pose is a pure function of t (seek-safe).
   ====================================================================================================================== */
window.Z.picture = function (W) {
  const { c, LS, LE, E, sm, eo, e3, clamp, lerp, f1, blink, setA, setT, setO, mixC, drift, svgAt, rect, circ, ell, path, line, txt, planks, zArm, drawArm, zLimb, limb, clockG, poseClock, INK, GOLD, CHROME, CHROME2 } = W;
  P2.MOOD.brow = ["eyesO", "browK", "mF"];   // Ajla: one eyebrow up, a flat mouth
  const S = P2.SKIN, byId = W.byId, FY = 640, SIT = 70, HY = FY - 432 + 106, HS = HY + SIT;
  const CC = (k, wx, wy, sx = 540, sy = 960) => ({ x: wx - (sx - 540) / k, y: wy - (sy - 960) / k, z: 1000 - 1000 / k, r: 0, oy: 0 });
  const pose = (id, st) => { const e = byId(id); if (e) P2.pose(e, st); };
  const blinkS = (t, ph, t0) => (t - t0 < 0.35 ? 0 : blink(t, ph));
  const sm2 = (x) => x * x * (3 - 2 * x);
  const T0 = (t, a, b) => t >= a && t < b;
  const LK = {
    tarik: { shirt: "#3F6E8C", top: "sweater", acc2: "#335B75", hair: "long", hairC: "#2E1E14", skin: S.a, pants: "#2B2B33", browC: "#2E1E14", belt: false },
    ajla: { shirt: "#B8584A", top: "tee", acc2: "#94443A", hair: "lady", hairC: "#4A2A1A", skin: S.a, pants: "#2E3A5C", browC: "#4A2A1A", lashes: 1, lipC: "#B8434F", browW: 4.5, belt: false, earrings: "#E7C266" },
    kenan: Object.assign({}, window.CAST.LOOK.kenan, { apron: "#2B3036" }),
    client: { shirt: "#8A8F96", top: "tee", hair: "short", hairC: "#3A2716", skin: S.b, pants: "#2B2B33", browC: "#2A1D15", belt: false, beard: 1, beardC: "#3A2716" },
  };
  LK.tarikF = Object.assign({}, LK.tarik, { hair: "curlfade" });                              // Friday: the same face, a clean fresh cut

  /* ================================================ CAFÉ ================================================ */
  const AX = -88, TX = 92, TOP = 566, TR = 190;          // Ajla, Tarik, the table's far edge (y), its right end (x)
  const PH0 = [31, 676], PW = 0.132, PROT = -5;   // r2: phone-sized next to the cups, a little turned: it lies on the table
  const CA = [-54, 650], CT = [112, 618], PH1 = [33, 682], PW1 = 0.156;   // r3 PH1: where the phone lies from line 5 on
            // her cup, his cup
                        // the phone on the table (world centre) and its world scale (rig units → world)
  const plant = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[-50, -25, 0, 25, 50].map((a, i) => `<ellipse cx="0" cy="-62" rx="17" ry="56" fill="${i % 2 ? "#4E8F6E" : "#3E7A5C"}" transform="rotate(${a} 0 0)"/>`).join("")}${path("M-30 -8 H30 L22 46 H-22Z", "#F2EFE6")}</g>`;
  const cafeWall = () => {
    let s = rect(-1600, -1600, 3200, 2400, "#E9D8BE") + rect(-1600, 330, 3200, 500, "#C9A27A");
    for (let x = -1600; x < 1600; x += 46) s += rect(x, 330, 5, 500, "rgba(90,50,20,.16)");
    s += rect(-1600, 322, 3200, 14, "#A87E58");
    /* the window: a winter street, calm */
    s += rect(-520, -330, 560, 560, "#FBF6EA", 14) + rect(-496, -306, 512, 512, "#CFE3EC") + rect(-496, 40, 512, 166, "#E6EEF0") + rect(-470, -170, 150, 260, "#DDB892") + rect(-300, -230, 140, 320, "#C98F6B") + rect(-140, -140, 140, 230, "#E5CBA4");
    for (let i = 0; i < 12; i++) s += rect([-450, -390, -280, -220, -120, -64][i % 6], i < 6 ? -110 : -30, 30, 44, "#A9CFE0", 3);
    s += rect(-250, -306, 16, 512, "#FBF6EA") + rect(-540, 226, 600, 20, "#A87E58", 6);
    /* a shelf with cups, a plant; one warm shade */
    s += rect(150, -60, 330, 14, "#8A5E3A", 5) + [180, 232, 284].map((x, i) => rect(x, -96, 36, 36, ["#B8584A", "#F2EFE6", "#3F6E8C"][i], 7)).join("") + plant(400, -106, 0.95);
    s += rect(296, -1600, 6, 1190, "#3A3330") + path("M240 -330 Q244 -412 299 -412 Q354 -412 358 -330Z", "#E7C266") + ell(299, -330, 59, 9, "#FFF1CE");
    return s + plant(-560, 300, 1.5);
  };
  const cup = (id, x, y, col) => `<g id="${id}" transform="translate(${x} ${y})">${ell(0, 24, 47, 13, "rgba(70,35,10,.22)")}${ell(0, 18, 44, 13, "#F7F3E8")}${ell(0, 16, 30, 7, "#DDD3C0")}<path d="M24 -14 Q46 -14 42 2 Q38 14 18 10" stroke="${col}" stroke-width="7" fill="none"/>${path("M-28 -24 H28 Q28 16 10 18 H-10 Q-28 16 -28 -24Z", col)}${ell(0, -24, 28, 8, "#F7F3E8")}${ell(0, -23, 23, 6, "#5A3521")}</g>`;
  const tableTop = (x0, x1) => { let s = rect(x0, TOP, x1 - x0, 700, "#C28A58", 26); for (let i = 0; i < 9; i++) s += rect(x0 + 12, TOP + 34 + i * 74, x1 - x0 - 24, 4, "rgba(90,50,20,.14)", 2); return s + rect(x0 + 4, TOP, x1 - x0 - 8, 10, "#D9A26E", 5); };
  const chairB = (x) => rect(x - 74, 420, 148, 200, "#7A5234", 26) + rect(x - 56, 440, 112, 120, "#8E6240", 18);
  /* r2: her coat: over the back of her chair from the first frame; on the last line she takes it and throws it over her shoulders.
     Drawn round the middle of her shoulder line (0, 0). Back = behind her, front = the two open front panels with the empty sleeves. */
  const CO = "#C9A06A", CO2 = "#B0854F", CO3 = "#94703F";
  const coatBack = `<path d="M-30 -24 Q-58 -18 -66 8 L-80 150 Q0 162 80 150 L66 8 Q58 -18 30 -24 Q0 -34 -30 -24Z" fill="${CO2}"/><path d="M-26 -24 Q0 -36 26 -24 L22 -8 Q0 -18 -22 -8Z" fill="${CO3}"/>`;
  const coatPanel = (m) => `<g transform="scale(${m} 1)"><path d="M18 -27 Q52 -24 66 6 L82 152 Q58 160 34 156 L26 60 Q26 10 18 -27Z" fill="${CO}"/><path d="M50 -10 Q66 -2 68 20 L78 122 Q68 130 58 124 L48 30Z" fill="${CO2}"/><path d="M58 112 L77 110" stroke="${CO3}" stroke-width="5"/><path d="M16 -29 Q34 -24 44 8 L30 44 Q27 8 16 -29Z" fill="${CO3}"/></g>`;
  const coatChair = `<g id="coatCh"><path d="M${AX - 82} 440 Q${AX - 82} 410 ${AX - 54} 410 H${AX + 54} Q${AX + 82} 410 ${AX + 82} 440 L${AX + 86} 566 H${AX - 86}Z" fill="${CO}"/><path d="M${AX - 60} 412 L${AX - 70} 566 M${AX + 60} 412 L${AX + 70} 566" stroke="${CO2}" stroke-width="6" stroke-linecap="round"/><path d="M${AX - 40} 404 H${AX + 40} L${AX + 30} 426 H${AX - 30}Z" fill="${CO3}"/></g>`;
  W.SET.cafe = () => [
    { Z: 1380, html: svgAt(-1600, -1600, 3200, 2400, cafeWall()) },
    { Z: 1030, html: svgAt(-400, 300, 800, 400, chairB(AX) + chairB(TX) + coatChair) },
    { Z: 1001, near: 60, html: svgAt(-700, 0, 1400, 900, `<g id="coatB" opacity="0">${coatBack}</g>`) + P2.el("aj", LK.ajla, AX, FY) + svgAt(-700, 0, 1400, 900, zLimb("aB0", LK.ajla.shirt, LK.ajla.acc2, S.a, 30) + zLimb("aB1", LK.ajla.shirt, LK.ajla.acc2, S.a, 30) + `<g id="coatF" opacity="0"><g id="coatF0">${coatPanel(-1)}</g><g id="coatF1">${coatPanel(1)}</g></g>`) },
    { Z: 1000, near: 60, html: P2.el("ta", LK.tarik, TX, FY) },
    { Z: 999, near: 60, html: svgAt(-700, 400, 1400, 900, rect(TR - 6, TOP + 26, 500, 800, "#B58A63") + tableTop(-620, TR) + `<g id="phSh">${rect(-29, -57, 62, 121, "rgba(60,28,8,.13)", 12)}${rect(-28, -57, 59, 118, "rgba(60,28,8,.2)", 10)}${rect(-27.4, -55, 55, 114.4, "#3A3D42", 8)}</g>`) },
    { Z: 998, near: 60, html: svgAt(-400, 300, 800, 800, cup("cupA", CA[0], CA[1], "#B8584A") + `<g id="spoon" transform="translate(0 0)"><g transform="translate(${CA[0] + 104} ${CA[1] - 652})">${line("M-154 680 L-114 668", CHROME, 5)}${ell(-158, 681, 10, 6, CHROME)}</g></g>` + cup("cupT", CT[0], CT[1], "#3F6E8C") + `<g id="buzzM" opacity="0">${line("M-56 -70 Q-68 -50 -56 -30 M-70 -80 Q-88 -50 -70 -20 M56 -70 Q68 -50 56 -30 M70 -80 Q88 -50 70 -20", "#7A4A22", 5)}</g><g id="doneM" opacity="0"><g id="doneM2">${Array.from({ length: 12 }, (_, i) => { const a = (i * 30 + 15) * Math.PI / 180, x = Math.cos(a), y = Math.sin(a), q = 1 / Math.max(Math.abs(x) / 46, Math.abs(y) / 82), r0 = Math.min(q, 88); return `M${f1(x * r0)} ${f1(y * r0)} L${f1(x * (r0 + 17))} ${f1(y * (r0 + 17))}`; }).map((d) => line(d, "#FFF6DC", 5.5)).join("")}</g></g>`) + svgAt(-400, 0, 800, 900, zLimb("aArm", LK.ajla.shirt, LK.ajla.acc2, S.a, 30) + zLimb("aArm2", LK.ajla.shirt, LK.ajla.acc2, S.a, 30)) },
  ];

  /* ================================================ MONDAY (his kitchen, the evening: a cold blue room) ================================================ */
  W.SET.mon = () => [
    { Z: 1300, html: svgAt(-1600, -1600, 3200, 2600, rect(-1600, -1600, 3200, 2600, "#56698A") + rect(-1600, 470, 3200, 800, "#43536F") +
      `<g transform="translate(-151 -20) scale(.82)">` + rect(0, 0, 230, 196, "#F7F3E8", 10) + rect(0, 0, 230, 50, "#C8343B", 10) + rect(0, 34, 230, 16, "#C8343B") + txt(115, 36, 27, "#FBF8F0", "PONEDJELJAK") + txt(115, 168, 118, INK, "14") + `</g>` +
      rect(130, -130, 300, 330, "#E1E6EC", 10) + rect(144, -116, 272, 302, "#22304E") + circ(350, -50, 20, "#F6E3A8") + Array.from({ length: 9 }, (_, i) => rect(160 + i * 28, 120 + ((i * 17) % 30), 16, 12, "#FFD98A")).join("") + rect(272, -116, 12, 302, "#E1E6EC")) },
    { Z: 1000, html: P2.el("mo", LK.tarik, 0, FY) },
    { Z: 996, html: svgAt(-900, 500, 1800, 900, rect(-900, 572, 1800, 800, "#6E5A4C") + rect(-900, 572, 1800, 12, "#86705F")) },   // his kitchen table
  ];

  /* ================================================ BRKO BARBER (dolazim-27 shop: wall, chair, cape, clock) ================================================ */
  const CHX = -130, KX = 72, LEATHER = "#B4533C", LEATH2 = "#96412E";
  /* r2: the seat is UNDER him (behind the figure, with the back); in front of it his thighs, knees and shins; the armrests beside him.
     The headrest is narrower than a head, so no red shows beside the hair. */
  const chairBack = () => rect(-30, 340, 60, 50, LEATHER, 16) + rect(-20, 350, 40, 40, CHROME2, 6) + rect(-156, 376, 312, 218, LEATHER, 44) + rect(-128, 398, 256, 174, LEATH2, 32) + rect(-146, 566, 292, 50, LEATHER, 22) + rect(-146, 598, 292, 18, LEATH2, 8);
  const chairFront = () => rect(-194, 492, 46, 124, LEATHER, 18) + rect(148, 492, 46, 124, LEATHER, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10);
  const base = () => rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME);
  const cape = (id, col) => { const y = FY - 432 + SIT; return `<g id="${id}"><path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="${col}"/><path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="#2B3036"/></g>`; };
  /* the outline of the cape on him (the same curves as cape()), 4 sides × 13 points: left side, hem, right side, neck edge */
  const capeBody = (X) => { const y = FY - 432 + SIT, Q = (a, b, c, n) => Array.from({ length: n }, (_, i) => { const u = i / n; return [(1 - u) ** 2 * a[0] + 2 * u * (1 - u) * b[0] + u * u * c[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * b[1] + u * u * c[1]]; });
    const L = [...Q([-38, 172], [-96, 186], [-118, 226], 5), ...Q([-118, 226], [-170, 252], [-176, 300], 5), [-176, 300], [-172, 322], [-166, 344]];
    const H = [...Q([-166, 344], [-110, 330], [-78, 350], 3), ...Q([-78, 350], [-38, 334], [0, 352], 3), ...Q([0, 352], [38, 334], [78, 350], 3), ...Q([78, 350], [110, 330], [166, 344], 3), [166, 344]];
    const N = [...Q([40, 176], [0, 198], [-40, 176], 12), [-40, 176]], R2 = L.slice().reverse().map(([x, v]) => [-x, v]);
    return [L, H, R2, N].map((a) => a.map(([x, v]) => [x + X, v + y])); };
  const shins = (col, dk) => [-1, 1].map((m) => `<g transform="scale(${m} 1)">${rect(14, 594, 28, 46, dk, 10)}${ell(31, 644, 20, 10, "#1c1c1c")}${path("M3 566 Q4 556 20 556 H36 Q50 558 53 574 L55 600 Q54 616 34 616 Q14 616 10 602Z", col)}${path("M16 604 Q32 616 50 602", "none", `stroke="rgba(255,255,255,.13)" stroke-width="3.5" stroke-linecap="round"`)}</g>`).join("");
  const WALL = "#EADCBF", CLK = [-250, -108];       // r2: the clock hangs left, over the mirror, clear of every bubble
  const KPH = W.kph = { x: 113, y: 497, z: 680, s: 0.13 };   // r2: Kenan's phone: close to the lens, phone-sized
  const shopWall = () => { let s = rect(-2400, -2400, 5000, 3100, WALL); for (let x = -2400; x < 2600; x += 120) s += rect(x, -2400, 40, 3040, "rgba(255,255,255,.22)");
    s += rect(-520, 22, 372, 400, "#5E3E26", 24) + rect(-500, 42, 332, 360, "#DCE8EC", 16) + path("M-470 72 L-360 72 L-470 262Z", "rgba(255,255,255,.55)");
    s += rect(-110, -262, 400, 80, INK, 20) + txt(90, -205, 46, GOLD, "BRKO BARBER", 'letter-spacing="3"') + clockG("shc", CLK[0], CLK[1], 66);
    s += rect(240, 40, 420, 14, "#7A5234", 4) + [262, 306, 350, 402].map((x, i) => rect(x, -20 - (i % 2) * 14, 32, 60 + (i % 2) * 14, ["#3F6E8C", "#F2EFE6", "#B8584A", "#2B3036"][i], 7)).join("");
    return s; };
  const clipper = () => `<g id="clipG">${rect(-13, -62, 26, 84, "#2B3036", 10)}${rect(-11, -76, 22, 16, CHROME, 3)}${[0, 1, 2, 3].map((i) => rect(-10 + i * 5.4, -82, 3, 8, CHROME2)).join("")}${rect(-4, -40, 8, 20, GOLD, 4)}</g>`;
  const MIRR = (id) => `<g id="${id}">${rect(-7, 34, 14, 52, "#1B1E22", 6)}${rect(-46, -46, 92, 92, "#1B1E22", 18)}${rect(-39, -39, 78, 78, "#DCE8EC", 13)}${path("M-26 -28 L2 -30 L-28 18Z", "rgba(255,255,255,.75)")}</g>`;
  W.SET.shop = () => [
    { Z: 1300, html: svgAt(-2400, -2400, 5000, 3800, shopWall() + planks(640, 1400, 640)) },
    { Z: 1010, html: svgAt(-600, 200, 1200, 600, `<g transform="translate(${CHX} 0)">${base()}<g id="chB">${chairBack()}</g></g>`) },
    { Z: 1000, html: `<div id="sitW" style="position:absolute;left:${CHX}px;top:0;width:0;height:0">` + P2.el("cl", LK.client, 0, FY) + P2.el("taF", LK.tarikF, 0, FY) + `</div>` + svgAt(-600, 100, 1200, 700, `<g transform="translate(${CHX} 0)"><g id="chF">${chairFront()}${shins("#34343E", "#2B2B33")}${zLimb("tL", "#3F6E8C", "#335B75", S.a, 28)}${zLimb("tR", "#3F6E8C", "#335B75", S.a, 28)}${cape("capeC", "#B7D3E6")}${cape("capeT", "#F7F3E8")}</g><g id="chR" opacity="0">${rect(-34, 336, 68, 56, LEATHER, 18)}${rect(-156, 376, 312, 240, LEATH2, 44)}${rect(-120, 410, 240, 150, "#84382A", 28)}</g></g>`) },
    { Z: 992, html: svgAt(100, 400, 400, 400, rect(136, 560, 170, 82, "#7A5234", 8) + rect(128, 550, 186, 16, "#B07A4C", 6) + MIRR("mirB") + `<g>${rect(164, 512, 28, 40, "#9FB9C4", 7)}${rect(164, 512, 28, 9, "#C6D8DF", 4)}</g>`) },
    { Z: 985, html: P2.el("ken", LK.kenan, KX, FY) + svgAt(-700, 0, 1600, 900, `<g id="capeH" opacity="0"><path id="capeHp" d="M0 0" fill="#F7F3E8"/><path id="capeHq" d="M0 0" fill="none" stroke="#DDD6C6" stroke-width="7" stroke-linecap="round"/><path id="capeHb" d="M0 0" fill="none" stroke="#2B3036" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></g>${zArm("kaL", LK.kenan.shirt, S.b, 30)}${zArm("kaR", LK.kenan.shirt, S.b, 30)}${clipper()}${MIRR("mir")}${Array.from({ length: 9 }, (_, i) => `<path id="hr${i}" d="M-7 0 Q0 -5 7 1" stroke="#2E1E14" stroke-width="4" fill="none" stroke-linecap="round" opacity="0"/>`).join("")}`) },
    { Z: KPH.z, near: 60, html: svgAt(-500, 400, 1400, 500, `<g id="cnt">${rect(-500, 547, 1400, 400, "#B07A4C")}${rect(-500, 547, 1400, 2.4, "#C9935F")}${rect(-500, 563, 1400, 1.2, "rgba(80,45,20,.2)")}
      <g transform="translate(16 0)">${ell(2, 566, 17, 3.6, "rgba(50,24,8,.22)")}${rect(-8, 513, 2.2, 40, "#2B3036", 1, 'transform="rotate(-7 -7 552)"')}${rect(1, 509, 5, 40, "#E7C266", 1.5)}${rect(8, 515, 2.2, 40, "#8E979D", 1, 'transform="rotate(8 9 552)"')}${rect(-12.5, 530, 25, 35, "rgba(120,178,205,.82)", 4)}${rect(-12.5, 530, 25, 4, "#DCE8EC", 2)}${rect(-9, 538, 2.4, 22, "rgba(255,255,255,.5)", 1.2)}</g></g>`) },
  ];

  /* ================================================ camera ================================================ */
  const CW = (k, x, y) => ({ x, y, z: 1000 - 1000 / k, r: 0, oy: 0 });
  const SH = {
    two: CC(2.66, 2, HS, 540, 690), two2: CC(2.78, 2, HS, 540, 690),
    table0: CC(9.4, PH0[0], PH0[1], 540, 1000), table: CC(10.1, PH0[0], PH0[1], 540, 1010),
    tar: CC(2.8, 62, HS, 590, 640), tar2: CC(2.9, 62, HS, 590, 640),
    mon: CC(2.7, 0, HS, 190, 780), mon2: CC(2.76, 0, HS, 186, 780),
    sn: CC(2.76, 8, HS, 540, 640), sn2: CC(2.88, 8, HS, 540, 640), sn3: CC(2.98, 4, HS, 540, 650),
    cu: CC(3.4, AX, HS, 430, 740), cu2: CC(3.5, AX, HS, 440, 740),
    up: CC(2.55, 0, 330, 540, 720), up2: CC(2.65, 14, 350, 540, 760),
    shop: CW(2.12, 59, 430), shop1: CW(2.15, 63, 430), phone: CW(2.4, 89, 454), phone2: CW(2.415, 90.5, 454),
    fri: CC(2.4, -40, HY + 20, 540, 800), friK: CC(2.85, -34, HY + 20, 540, 840),
  };
  const glide = (A, B, t, a, b) => mixC(A, B, sm(a, b, t)), go = (A, B, t, a, d) => mixC(A, B, E(a, a + d, t, e3));
  const RIP = W.RIP = 0;   // r4: plain cuts under the ◀◀ / ▶▶ overlay
  function shot(t) {
    if (t < c.close) return { s: "cafe", C: go(glide(SH.two, SH.two2, t, 0, c.down), glide(SH.table0, SH.table, t, c.down + 0.3, c.close), t, c.down, 0.5) };
    const cA = () => go(SH.table, glide(SH.tar, SH.tar2, t, c.close, c.mon), t, c.close, 0.45), cM = () => { const M = glide(SH.mon, SH.mon2, t, c.mon, c.cafe); return Object.assign(M, { x: M.x + 3 * Math.sin(t * 1.3), y: M.y + 2.4 * Math.sin(t * 1.7 + 1) }); };
    const cS = () => glide(SH.sn, SH.sn2, t, c.cafe, c.tapZ);
    if (t < c.mon - RIP) return { s: "cafe", C: cA() };
    if (t < c.mon + RIP) return { s: "mon", C: t < c.mon ? cA() : cM(), views: [["mon", cM(), "none"], ["cafe", cA(), "none"]], noBlur: 1 };
    if (t < c.cafe - RIP) return { s: "mon", C: cM(), noBlur: 1 };
    if (t < c.cafe + RIP) return { s: "cafe", C: cS(), views: [["mon", cM(), "none"], ["cafe", cS(), "none"]], noBlur: 1 };
    if (t < c.cu) return { s: "cafe", C: t < c.tapZ ? cS() : glide(SH.sn2, SH.sn3, t, c.tapZ, c.cu), noBlur: 1 };
    if (t < c.stand) return { s: "cafe", C: W.jolt(go(SH.sn3, glide(SH.cu, SH.cu2, t, c.cu, c.slam), t, c.cu, 0.26), t, c.slam, 2.2, 0.35) };
    if (t < c.stand + 0.4) return { s: "cafe", C: go(SH.cu2, SH.up, t, c.stand - 0.02, 0.32) };
    if (t < c.shop) return { s: "cafe", C: glide(SH.up, SH.up2, t, c.stand + 0.4, c.shop), noBlur: 1 };
    if (t < c.fri) return { s: "shop", C: go(glide(SH.shop, SH.shop1, t, c.shop, c.p2), glide(SH.phone, SH.phone2, t, c.p2, c.fri), t, c.p2 - 0.4, 0.75), noBlur: 1 };
    return { s: "shop", C: t < c.cta ? glide(SH.fri, SH.friK, t, c.fri, c.cta) : drift(SH.friK, t, 1), noBlur: 1 };
  }

  /* ================================================ poses ================================================ */
  /* r3: keyed path: K = [[t, x, y, ease?], …]; the ease belongs to the segment that ENDS at that key */
  const keys = (K, t) => { if (t <= K[0][0]) return K[0].slice(1, 3); for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const q = (K[i][3] || sm2)(clamp((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return [lerp(K[i - 1][1], K[i][1], q), lerp(K[i - 1][2], K[i][2], q)]; } return K[K.length - 1].slice(1, 3); };
  const hop = (t, a, d, h) => (t > a && t < a + d ? h * Math.sin(Math.PI * (t - a) / d) : 0);
  function poseCafe(t) {
    const mid = (c.mon + c.cafe) / 2, br = Math.sin(t * 2.1) * 1.4, first = t < mid, late = t >= c.tapZ;
    /* ---- Ajla: she looks away (window), turns back, looks into her cup, leans in; then angrier and angrier, both hands on the table, coat, gone ---- */
    const coat = t >= c.stand, u = (t - c.stand) * 1.15, up = coat ? E(0, 0.4, u, eo) : 0, gq = E(c.gone, c.gone + 0.48, t, (x) => x * x);
    const in0 = t < c.down ? 6 * E(0.1, 0.5, t) : 6;
    let am = "flat", look = 8, lookY = 0, ah = 4, ax = 0, fx = 5, ln = in0 * 0.6;
    if (t < c.close) { am = t > LS("a2") ? "sad" : "flat"; }
    if (!first) {
      const aw = 1 - E(c.turn, c.turn + 0.17, t, eo), dn = E(c.cr2 - 0.16, c.cr2, t) * (1 - E(c.lean - 0.02, c.lean + 0.12, t, eo)), li = E(c.lean, c.lean + 0.22, t, eo) * (1 - E(c.done + 0.1, c.done + 0.4, t));
      am = aw > 0.5 ? "sad" : dn > 0.5 ? "sad" : t >= c.lean ? "stern" : "flat";
      look = lerp(lerp(8, -8, aw), 1, dn); lookY = -2 * aw + 8 * dn; fx = lerp(lerp(7, -8, aw), 2, dn); ah = lerp(lerp(5, -8, aw), 5, dn) + 5 * li; ax = 3 * li; ln = lerp(4, -2, aw) + 3 * li;
    }
    if (t >= c.done + 0.1) { am = "stunned"; look = 6; lookY = 7; ah = 9; fx = 6; }
    if (t >= c.ang) { am = "angry"; if (t >= c.eyes) { look = 8; lookY = 0; ah = 6; } }
    if (t >= c.show) { const p = t < c.show + 1.0; am = "stern"; look = p ? 6 : 8; lookY = p ? 7 : 0; ah = p ? 9 : 5; }
    const rz = E(c.slam - 0.2, c.slam - 0.06, t, eo), sl0 = E(c.slam - 0.06, c.slam, t, (x) => x * x), hit = t >= c.slam;
    if (t >= c.cu) { const p = t < c.drop; am = p ? "shock" : "angry"; look = p ? 6 : 8; lookY = p ? 7 : -1; ah = p ? 8 : 3; fx = 7; ln = p ? 4 : 1; }
    if (t >= c.slam - 0.12) { am = "yell"; look = 8; lookY = 0; fx = 9; ah = 7 + 3 * Math.exp(-Math.max(0, t - c.slam) * 8); ln = lerp(0, 9, sl0); ax = 5 * sl0; }
    if (coat) { const g0 = t >= c.gone; am = "angry"; look = g0 ? -8 : 8; lookY = 0; ah = g0 ? -5 : 7; ln = lerp(9, 0, up) - 6 * gq; ax = lerp(5, -10, up) - 430 * gq; fx = g0 ? -10 : 7; }
    const abob = br + (gq > 0 ? 6 * Math.abs(Math.sin((t - c.gone) * 11)) : 0) - 5 * hop(t, c.slam - 0.02, 0.22, 1), aln = ln, asit = SIT * (1 - up);
    const ast = { lean: aln, bob: abob, sit: asit, x: ax }, g = (a, d = 0.45) => (t > a && t < a + d ? Math.sin(Math.PI * (t - a) / d) : 0);
    pose("aj", { sit: asit, noLegs: coat ? 0 : 1, x: ax, bob: abob, lean: aln, mood: am, look, lookY, head: ah, faceX: fx, blink: t >= c.cu || late || (!first && t >= c.lean) ? 0 : blinkS(t, 0.5, first ? 0 : c.cafe), noL: 1, noR: 1 });
    /* her forearms lie on the table round her own cup; a small gesture per phrase, on her side (r2: elbows and hands never pass x 0) */
    const ges = coat || t >= c.slam - 0.25 ? 0 : clamp(g(LS("a1") + 0.5) + g(LS("a2") + 0.15, 0.6) + g(LS("a4") + 0.3, 0.6) + g(LS("a6") + 0.15) + g(LS("a7") + 0.2, 0.6));
    const s0 = W.shoulder(AX, FY, 1, ast, 0), s1 = W.shoulder(AX, FY, 1, ast, 1), sl = { sleeve: -0.66 };
    const SE0 = [-168, 548], SH0 = [-140, 596], SE1 = [2, 542], SH1 = [-14, 586];            // r3: where her hands hit the table
    if (!coat) {
      const L4 = (a, b, q) => [lerp(a[0], b[0], q), lerp(a[1], b[1], q)];
      let e0 = [-158, 572 - br * 0.4], h0 = [-112, 618], e1 = [Math.min(s1[0] + 18, -20), 570 - br * 0.4 - 6 * ges], h1 = [-64 + 4 * ges, 597 - 73 * ges];
      if (rz > 0) { e0 = L4(L4(e0, [-176, 544], rz), SE0, sl0); h0 = L4(L4(h0, [-176, 468], rz), SH0, sl0); e1 = L4(L4(e1, [-4, 544], rz), SE1, sl0); h1 = L4(L4(h1, [-2, 468], rz), SH1, sl0); }
      limb("aArm", s0, e0, h0, Object.assign(rz > 0 ? { ang: lerp(-84, 40, sl0) } : {}, sl)); limb("aArm2", s1, e1, h1, Object.assign(rz > 0 ? { flip: 1, ang: lerp(-96, 72, sl0) } : { flip: 1 }, sl));
      setO("coatCh", 1); setO("coatB", 0); setO("coatF", 0); limb("aB0", 0, 0, 0, { off: 1 }); limb("aB1", 0, 0, 0, { off: 1 });
    } else {
      /* up from the table (0–0.4 s); the left hand takes the coat off the chair (0.3), lifts it (0.3–0.5), swings it round behind her and
         over both shoulders (0.5–0.8), the front falls into place (0.72–0.92). One figure the whole time: the red top stays on under it. */
      const NY = s0[1] - 4, NX = AX + ax, low = u < 0.13;
      const K = [[0, SH0[0], SH0[1]], [0.28, -170, 428], [0.36, -170, 424], [0.52, -182, NY - 50], [0.66, -172, NY - 46], [0.8, -144, NY + 4]];
      let h0 = [K[5][1], K[5][2]]; for (let i = 0; i < 5; i++) if (u >= K[i][0] && u < K[i + 1][0]) { const q = sm(K[i][0], K[i + 1][0], u); h0 = [lerp(K[i][1], K[i + 1][1], q), lerp(K[i][2], K[i + 1][2], q)]; }
      const dd = Math.hypot(h0[0] - s0[0], h0[1] - s0[1]), bend = Math.sqrt(Math.max(0, 52 * 52 - dd * dd / 4)), e0 = low ? [lerp(SE0[0], -176, u / 0.13), lerp(SE0[1], 540, u / 0.13)] : [(h0[0] + s0[0]) / 2 - bend * 0.9, (h0[1] + s0[1]) / 2 + bend * 0.35];
      const h1 = [lerp(SH1[0], -32, E(0, 0.4, u)), lerp(SH1[1], NY + 108, E(0.05, 0.45, u))], e1 = [lerp(SE1[0], -30, up), lerp(SE1[1], NY + 58, up)];
      limb("aArm", s0, e0, h0, Object.assign({ off: !low }, sl)); limb("aArm2", s1, e1, h1, Object.assign({ off: !low, flip: 1 }, sl));
      limb("aB0", s0, e0, h0, Object.assign({ off: low || u > 0.86 }, sl)); limb("aB1", s1, e1, h1, Object.assign({ off: low || u > 0.86, flip: 1 }, sl));
      setO("coatCh", u < 0.34 ? 1 : 0);
      /* the coat in her hand → round her back */
      const sw = E(0.5, 0.8, u, sm2), hx = h0[0], hy = h0[1] + 22, rot = u < 0.5 ? 6 * Math.sin((u - 0.34) * 20) : lerp(-58 * Math.sin(Math.PI * clamp((u - 0.5) / 0.3)), 0, clamp((u - 0.74) / 0.06));
      const bx = lerp(hx, NX, sw), by = lerp(hy, NY, sw), sx = lerp(0.5, 1, sw);
      setO("coatB", u >= 0.34 ? 1 : 0); setT("coatB", `translate(${f1(bx)} ${f1(by)}) rotate(${f1(rot * (1 - sw * 0.6))}) scale(${sx.toFixed(3)} ${lerp(0.92, 1, sw).toFixed(3)})`);
      const fq = E(0.7, 0.92, u, eo); setO("coatF", fq > 0 ? 1 : 0); setT("coatF", `translate(${f1(NX)} ${f1(NY)}) rotate(${f1(aln)})`);
      [-1, 1].forEach((m, i) => setT(`coatF${i}`, `translate(${f1(m * 18 * (1 - fq))} ${f1(-10 * (1 - fq))}) rotate(${f1(-m * (16 * (1 - fq) + (gq > 0 ? 2 * Math.sin((t - c.gone) * 18) : 0)))}) scale(1 ${lerp(0.3, 1, fq).toFixed(3)})`));
    }
    /* ---- Tarik: caught between her and the phone; the secret booking; proud; hit ---- */
    let tm = "flat", tl = -7, ty = 0, th = -3, thy = 0, tx = 0, tln = 0, low2 = 0, tfx = -4;
    if (t >= c.buzz && t < c.close) { tl = -5; ty = 7; th = -5; }
    if (first && t >= c.close) { const n = c.looks.filter((x) => t >= x).length, dn = n % 2 === 0; tm = dn ? "fear" : "flat"; tl = dn ? -5 : -8; ty = dn ? 7 : 0; th = dn ? -6 : -3;
      const q = clamp((t - c.nod) / 0.5); thy = 9 * Math.sin(Math.PI * 2 * q) * (q < 1 ? 1 : 0); if (q > 0 && q < 1) { tm = "innocent"; tl = -8; ty = 0; } }
    const HER = () => { tl = -8; ty = -1; th = -3; }, PHN = () => { tl = -5; ty = 8; th = -7; };
    if (!first) {
      /* her, phone, her, phone (tap), her! */
      const G = [[0, 1], [c.cr1 + 0.1, 0], [c.cr1 + 0.42, 1], [c.cr1 + 0.72, 0], [c.snap1 - 0.04, 1], [c.cr2 - 0.02, 0], [c.cr2 + 0.26, 1], [c.cr2 + 0.46, 0], [c.snap2 - 0.06, 1]];
      let her = 1; for (const [a, v] of G) if (t >= a) her = v; if (her) HER(); else PHN();
      const creeping = T0(t, c.cr1, c.snap1) || T0(t, c.cr2, c.snap2) || t >= c.cr3 + 0.35;
      tm = creeping ? (her ? "fear" : "flat") : "innocent";
      const back = E(c.lean + 0.02, c.lean + 0.24, t, eo) * (1 - E(c.cr3 + 0.1, c.cr3 + 0.7, t));
      low2 = 9 * (E(c.cr1, c.tapP, t) * (1 - E(c.snap1, c.snap1 + 0.14, t, eo)) + 0.8 * E(c.cr2, c.snap2, t) * (1 - E(c.snap2, c.snap2 + 0.14, t, eo))) + 13 * E(c.cr3 + 0.3, c.miss, t) * (1 - E(c.done + 0.28, c.done + 0.55, t));
      tln = 3 * back; tx = 5 * back; th += 5 * back;
      if (t >= c.cr3 && !late) { HER(); tm = "innocent"; const q = clamp((t - LS("t2") + 0.12) / 0.8); thy = 7 * Math.sin(Math.PI * 4 * q) * (q < 1 ? 1 : 0); th = -3; }
      if (late) { tl = -8; ty = -1; tm = "fear"; th = -3; }
      if (t >= c.done + 0.34) { tl = -5; ty = 8; tm = "fear"; th = -6; } if (t >= c.eyes) { HER(); tm = "scared"; }
    }
    if (t >= c.show) { const p = t < c.show + 0.45; tm = t >= c.show + 0.75 ? "smile" : "grin"; tl = p ? -5 : -8; ty = p ? 8 : 0; th = -6; }
    if (t >= c.drop + 0.12) { tm = "sad"; th = 2; tl = -8; ty = 0; }
    if (t >= c.slam) { tm = "scared"; tl = -8; ty = -2; th = 5; tx = 5 * E(c.slam, c.slam + 0.12, t, eo); thy = -3; }
    if (coat) { tm = "stunned"; ty = -4; th = lerp(5, -5, up); thy = -3; tx = 5 * (1 - up); }
    if (t >= c.gone + 0.2) { tm = "sad"; ty = 2; thy = 0; }
    if (t >= c.gone + 0.72) { tl = -4; ty = 8; th = -4; thy = 4; }
    const st = { bob: br * 0.8, sit: SIT + low2, x: tx, lean: tln };
    pose("ta", { sit: SIT + low2, x: tx, lean: tln, noLegs: 1, bob: br * 0.8, mood: tm, look: tl, lookY: ty, head: th, headY: thy, faceX: tfx, blink: !first && t < c.eyes ? 0 : blinkS(t, 1.4, 0), noL: 1, noR: 1 });
    /* the spoon rattles with the buzz; buzz marks round the phone; on the slam everything on the table jumps */
    const bz = T0(t, c.buzz, c.buzz + 0.5) ? 1 : 0, j = bz * Math.sin(t * 90), hp = hop(t, c.slam, 0.2, 1) + 0.35 * hop(t, c.slam + 0.2, 0.13, 1), wob = t >= c.slam ? Math.exp(-(t - c.slam) * 7) * Math.sin((t - c.slam) * 42) : 0;
    setT("cupA", `translate(${f1(CA[0] - (first ? 0 : 7))} ${f1(CA[1] - 24 * hp)}) rotate(${f1(-8 * wob)})`);
    setT("spoon", `translate(${f1(2.5 * j - (first ? 0 : 7))} ${f1(-1.5 * Math.abs(j) - 30 * hp)}) rotate(${f1(3 * j + 5 * wob)} -136 674)`);
    setO("buzzM", bz); setT("buzzM", `translate(${PH0[0]} ${PH0[1] + 14}) scale(${(0.62 + 0.04 * Math.sin(t * 50)).toFixed(3)})`);
    /* Zakazano: bright rays round the phone with the chime */
    const dq = clamp((t - c.done) / 0.55), don = t >= c.done && dq < 1; setO("doneM", don ? (dq < 0.55 ? 1 : 1 - (dq - 0.55) / 0.45) : 0); setT("doneM", `translate(${PH1[0]} ${PH1[1]}) rotate(3)`); setT("doneM2", `scale(${lerp(0.82, 1.12, eo(dq)).toFixed(3)})`);
    /* his cup: lowered on frame 0; r3: up in both hands after the first snap-back (innocent), down again for the next try */
    const cq = 1 - E(0, 0.5, t, eo), lift = E(c.snap1 + 0.15, c.snap1 + 0.34, t, eo) * (1 - E(c.cr2 - 0.26, c.cr2 - 0.02, t)), cx = CT[0] - 4 * cq - 10 * lift, cy = CT[1] - 74 * cq - 62 * lift - 20 * hp; setT("cupT", `translate(${f1(cx)} ${f1(cy)}) rotate(${f1(-5 * cq + 7 * wob)})`);
    /* the phone: one finger pulls it a little (shot 3); from shot 5 on it lies at PH1; on line 9 one finger turns it towards her */
    const q1 = first ? E(c.drag, c.mon + 0.1, t, eo) : 1, P1 = [66, 712], sq = E(c.show + 0.14, c.show + 0.56, t, sm2), tp = hop(t, c.tapP - 0.03, 0.12, 1) + hop(t, c.tapZ - 0.03, 0.12, 1), jb = T0(t, c.done, c.done + 0.4) ? Math.sin(t * 80) : 0;
    const px = first ? lerp(PH0[0], P1[0], q1) + (bz ? 0.8 * j : 0) : PH1[0] + 5 * sq + 0.7 * jb, py = first ? lerp(PH0[1], P1[1], q1) : PH1[1] + 20 * sq - 9 * hp + 0.8 * tp, pr = first ? lerp(PROT, 3, q1) : 3 - 23 * sq + 2 * wob, ps = first ? PW : PW1;
    W.tab = { t, on: true, x: px, y: py, s: ps, rot: pr };
    setO("phSh", 1); setT("phSh", `translate(${f1(px)} ${f1(py + 9 * hp * (first ? 0 : 1))}) rotate(${f1(pr)}) scale(${(ps / PW).toFixed(3)})`);
    const r0 = W.shoulder(TX, FY, 1, st, 0), r1 = W.shoulder(TX, FY, 1, st, 1), b2 = br * 0.4;
    /* arms: elbows on the table in front of him; r = the one on her side (it never passes the phone), l = the one at the table's end */
    const R0 = { S: r0, E: [26, 566 - b2], H: [62, 590] }, RF = { E: [30, 584], H: [px - 6, py - 60] };
    const l = { S: r1, E: [172, 570 - b2 - 10 * lift], H: [lerp(152, cx + 38, Math.max(cq, lift)), lerp(612, cy + 2, Math.max(cq, lift))], flip: 1 };
    let r = R0, sp = [0, 0];
    if (first) { const dIn = E(c.drag - 0.25, c.drag, t, eo);
      if (dIn > 0) r = { S: r0, E: [lerp(R0.E[0], RF.E[0], dIn), lerp(R0.E[1], RF.E[1], dIn)], H: [lerp(R0.H[0], RF.H[0], dIn), lerp(R0.H[1], RF.H[1], dIn)], point: dIn > 0.5, ang: lerp(34, 84, dIn) }; }
    else {
      /* the tap hand. tip(x, y) = the hand centre when the fingertip is on (x, y) */
      const tip = (x, y) => [x + 19, y - 22], P = tip(PH1[0] + 1, PH1[1] - 24), Z1 = tip(PH1[0] - 1, PH1[1] + 57), M = tip(PH1[0] + 46, PH1[1] + 50), rs = R0.H, hairH = [44 + tx, 352], S1 = c.snap1, S2 = c.snap2;
      const out = eo, K = [[c.cr1, rs[0], rs[1]], [c.cr1 + 0.34, lerp(rs[0], P[0], 0.42), lerp(rs[1], P[1], 0.42)], [c.cr1 + 0.5, lerp(rs[0], P[0], 0.46), lerp(rs[1], P[1], 0.46)], [c.tapP - 0.1, P[0] + 2, P[1] - 6], [c.tapP, P[0], P[1]], [c.tapP + 0.09, P[0] + 1, P[1] - 5], [S1, P[0] + 2, P[1] - 5], [S1 + 0.17, 78, 606, out],
        [c.cr2, rs[0] + 8, rs[1] + 6], [c.cr2 + 0.3, lerp(rs[0], P[0], 0.5), lerp(rs[1], P[1], 0.5) + 3], [S2, P[0] + 3, P[1] - 3], [S2 + 0.18, hairH[0], hairH[1], out],
        [c.cr3, hairH[0], hairH[1]], [c.cr3 + 0.4, 34, 540], [c.miss - 0.12, M[0], M[1] - 8], [c.miss, M[0], M[1]], [c.miss + 0.1, M[0] - 3, M[1] - 4], [c.tapZ - 0.1, Z1[0] + 1, Z1[1] - 6], [c.tapZ, Z1[0], Z1[1]], [c.tapZ + 0.1, Z1[0] + 1, Z1[1] - 5], [c.done + 0.28, Z1[0] + 1, Z1[1] - 5], [c.done + 0.52, rs[0], rs[1], out]];
      const el = (H) => { /* the elbow: on the table side for low hands, out to the side for the hair */ return H[1] < 480 ? [lerp(22, 2, clamp((480 - H[1]) / 120)) + tx, lerp(540, 440, clamp((480 - H[1]) / 120))] : [lerp(22, 80, clamp((H[1] - 596) / 70)), lerp(540, 572 + 22 * clamp((H[1] - 640) / 70), clamp((H[1] - 480) / 100))]; };
      let H = keys(K, t); const Hp = keys(K, t - 1 / 30); sp = [H[0] - Hp[0], H[1] - Hp[1]];
      if (lift > 0 && t < c.cr2) H = [cx - 36, cy + 2 - 12 * (1 - lift)];
      if (T0(t, S2 + 0.18, c.cr3)) H = [H[0] + 3 * Math.sin((t - S2) * 17), H[1] + 2.5 * Math.sin((t - S2) * 17 + 1)];
      let E1 = el(H), pt = T0(t, c.cr1 + 0.1, S1 + 0.05) || T0(t, c.cr2 + 0.1, S2 + 0.05) || T0(t, c.cr3 + 0.42, c.done + 0.36), ang = pt ? 131 : H[1] < 480 ? lerp(60, -58, clamp((500 - H[1]) / 110)) : undefined;
      /* line 9: one finger on the phone's near corner turns it */
      const on9 = E(c.show - 0.12, c.show + 0.12, t) * (1 - E(c.show + 1.5, c.show + 1.8, t));
      if (on9 > 0) { const a = pr * Math.PI / 180, lx = 24, ly = -28, Q = tip(px + lx * Math.cos(a) - ly * Math.sin(a), py + lx * Math.sin(a) + ly * Math.cos(a)); H = [lerp(rs[0], Q[0], on9), lerp(rs[1], Q[1], on9)]; E1 = el(H); pt = on9 > 0.4; ang = pt ? 131 : undefined; }
      r = { S: r0, E: E1, H, point: pt, ang };
    }
    W.arms = { t, r, l, sp };
  }
  function poseMon(t) { const j = t >= c.joined;
    pose("mo", { sit: SIT, noLegs: 1, noL: 1, bob: Math.sin(t * 2) * 1.5, mood: j ? "smile" : t < LS("t1") + 0.7 ? "disappointed" : "flat", look: 8, lookY: 3, head: 4, blink: blinkS(t, 0.9, c.mon) }); }
  function poseShop(t) {
    const fr = t >= c.fri, br = Math.sin(t * 2.1) * 1.5;
    poseClock("shc", CLK[0], CLK[1], fr ? 15 * 60 + 30 : 17 * 60 + 42);
    setO("cnt", fr ? 0 : 1);
    /* the spin: the back of the chair, then Tarik */
    const a = fr ? Math.PI * (1 - E(c.fri + 0.05, c.spinE, t, eo)) : 0, cs = Math.cos(a), front = cs > 0, sx = fr ? Math.max(0.06, Math.abs(cs)) : 1;
    setT("chF", `scale(${sx.toFixed(3)} 1)`); setT("chB", `scale(${sx.toFixed(3)} 1)`); setT("chR", `scale(${sx.toFixed(3)} 1)`); setO("chF", front ? 1 : 0); setO("chB", front ? 1 : 0); setO("chR", front ? 0 : 1);
    byId("sitW").style.transform = `scale(${sx.toFixed(3)},1)`; byId("sitW").style.visibility = front ? "visible" : "hidden";
    pose("cl", { on: !fr, sit: SIT, noLegs: 1, noL: 1, noR: 1, bob: br * 0.5, mood: "flat", look: t >= c.p2 && t < c.clip ? 8 : 2, lookY: 0, head: -4, blink: blinkS(t, 2, c.shop) });
    const off = t >= c.off ? 1 : 0;
    let m = "smile", lk = 5, hd = 2; if (t >= LS("k2") + 0.1) { m = "stunned"; lk = 8; } if (t >= LS("t4")) { m = "sad"; lk = 8; hd = 4; } if (t >= LS("k3") + 0.9) { m = "disappointed"; lk = 0; hd = 0; }
    pose("taF", { on: fr && front, sit: SIT, noLegs: 1, noL: 1, noR: 1, bob: br * 0.6, mood: m, look: lk, lookY: 0, head: hd, blink: blinkS(t, 1.2, c.fri) });
    { const ts = { bob: br * 0.6, sit: SIT }, hid = !(fr && off); [0, 1].forEach((i) => { const m2 = i ? 1 : -1, sh = W.shoulder(0, FY, 1, ts, i); limb(i ? "tR" : "tL", sh, [m2 * 70, 544], [m2 * 36, 580], { off: hid, sleeve: 0.6, flip: !i ? 0 : 1, ang: 90 + m2 * 18 }); }); }
    setO("capeC", fr ? 0 : 1); setO("capeT", fr && off <= 0 ? 1 : 0);
    /* ---- Kenan: cool, sees everything ---- */
    let km = "flat", kl = -6, ky = 2, kh = -4;
    if (!fr) { if (t >= c.p1 + 0.15 && t < c.p1 + 0.7) { kl = 7; ky = 4; kh = 4; } if (t >= c.lookP && t < c.clip + 0.1) { kl = 7; ky = 4; kh = 5; km = "dead"; } if (t >= c.clip + 0.1) { kl = -6; ky = 2; km = "smirk"; } }
    else { km = "flat"; ky = 0; if (t >= LS("k2") - 0.1) km = "dead"; if (t >= c.off) { km = "flat"; ky = 5; kl = -2; kh = 2; } if (t >= c.cta) { km = "flat"; } }
    const kbob = br;
    pose("ken", { mood: km, look: kl, lookY: ky, head: kh, bob: kbob, noL: 1, noR: 1, blink: blinkS(t, 0.3, fr ? c.fri : c.shop) });
    const st = { bob: kbob }, sL = W.shoulder(KX, FY, 1, st, 0), sR = W.shoulder(KX, FY, 1, st, 1);
    if (!fr) {
      /* r4: two slow strokes up the side with a hold while he looks at the phone; the hand and the trimmer never shake */
      const y = 404 - 30 * E(c.shop, c.p1 + 0.2, t) - 22 * E(c.p1 + 0.6, c.lookP, t), up = E(c.clip, c.clip + 0.3, t), bzz = 0;
      const h = drawArm("kaL", sL, [lerp(CHX + 84, KX - 30, up) + bzz, lerp(y + 18, 452, up)], 0, { reach: 190, sleeve: -0.55 }); setO("clipG", 1); setT("clipG", `translate(${f1(h[0] - 4)} ${f1(h[1])}) rotate(${f1(lerp(-24, 8, up))})`);
      drawArm("kaR", sR, [KX + 64, 566 + br], 1, { need: 118, sleeve: -0.55 }); setO("mir", 0); setO("mirB", 0); setO("capeH", 0);
      for (let i = 0; i < 9; i++) { const v = clamp((t - c.shop - 0.12 - i * 0.07) / 0.6); setO(`hr${i}`, v > 0 && v < 1 ? 0.9 * (1 - v) : 0); /* r4: each clipping falls once */ setT(`hr${i}`, `translate(${f1(CHX + 66 + ((i * 13) % 20) - 12 * v)} ${f1(392 + 130 * v * v)}) rotate(${i * 40 + 200 * v})`); }
    } else {
      setO("clipG", 0); for (let i = 0; i < 9; i++) setO(`hr${i}`, 0);
      /* r2: the mirror: from his left hand across to the right one, into the jar on the side cabinet (c.off − 0.46 … −0.16), then the left
         hand goes to the cape at Tarik's neck and pulls it off in one sweep (0.36 s): the near corner leads, the far hem trails */
      const on = t >= c.off, v = t - c.off, sh = 0.15 * Math.sin(t * 3) + (t >= c.shake ? Math.sin((t - c.shake) * 6.28 * 1.4) * Math.exp(-(t - c.shake) * 3.5) : 0);   // r4: one soft settle, no loop
      const m1 = E(-0.5, -0.32, v), m2 = E(-0.32, -0.16, v), g0 = E(-0.28, -0.04, v), pull = E(0, 0.32, v, sm2);
      const M0 = [CHX + 112, 474], M1 = [KX + 14, 486], NK = [CHX + 46, FY - 432 + SIT + 178], F0 = [KX - 60, 480 - 14 * sh], F1 = [KX + 62, 480 + 9 * sh];
      const arc = Math.sin(Math.PI * pull);
      let hL = v < -0.28 ? [lerp(M0[0], M1[0], m1), lerp(M0[1], M1[1], m1)] : !on ? [lerp(M1[0], NK[0], g0), lerp(M1[1], NK[1], g0)] : [lerp(NK[0], F0[0], pull), lerp(NK[1], F0[1], pull) - 26 * arc];
      const back1 = E(-0.14, 0.2, v), hR = v < -0.5 ? [KX + 64, 566 + br] : v < -0.32 ? [lerp(KX + 64, M1[0] + 14, m1), lerp(566, M1[1] + 4, m1)] : v < -0.14 ? [lerp(M1[0] + 14, 178, m2), lerp(M1[1] + 4, 506, m2)] : [lerp(178, F1[0], back1), lerp(506, F1[1], back1)];
      const dl = drawArm("kaL", sL, hL, 0, { reach: 190, sleeve: -0.55 }), dr = drawArm("kaR", sR, hR, 1, { need: 118, sleeve: -0.55 });
      /* the mirror rides in the hand that holds it, then stands in the jar (its handle hidden by the glass) */
      const inJar = v >= -0.16; setO("mir", inJar ? 0 : 1); setO("mirB", inJar ? 1 : 0); setT("mirB", "translate(178 456)"); const mp = v < -0.32 ? [dl[0] - 4, dl[1] - 62] : inJar ? [178, 456] : [lerp(dl[0] - 4, dr[0], clamp((v + 0.32) / 0.05)), dr[1] - 62 + 12 * m2]; setT("mir", `translate(${f1(v >= -0.32 && !inJar ? dr[0] - lerp(18, 0, m2) : mp[0])} ${f1(mp[1])})`);
      setO("capeH", on ? 1 : 0);
      if (on) {
        /* both outlines as the same 4 sides (left, hem, right, neck edge), each point with its own delay */
        const A = capeBody(CHX), bH = 160, q = 26 * sh, [x0, y0] = [dl[0], dl[1] + 2], [x1, y1] = [dr[0], dr[1] + 2], mid = (x0 + x1) / 2;
        const Bq = [[[x0, y0], [x0 - 20 + q, y0 + bH * 0.5], [x0 - 12 - q, y0 + bH]], [[x0 - 12 - q, y0 + bH], [mid, y0 + bH + 14 + q * 0.5], [x1 + 10 - q, y1 + bH]], [[x1 + 10 - q, y1 + bH], [x1 + 22 + q, y1 + bH * 0.5], [x1, y1]], [[x1, y1], [mid, y0 + 24], [x0, y0]]];
        const qp = (Q, u) => [0, 1].map((i) => (1 - u) * (1 - u) * Q[0][i] + 2 * u * (1 - u) * Q[1][i] + u * u * Q[2][i]);
        const wave = (u) => 5 * Math.sin(u * Math.PI * 4 + sh * 2);
        const pts = []; A.forEach((side, si) => side.forEach((p, i) => { const u = i / (side.length - 1), b = qp(Bq[si], u); if (si === 1) b[1] += wave(u);
          const far = clamp((NK[0] + 10 - p[0]) / 190 + (p[1] - 440) / 420), w = E(0.1 * far, 0.28 + 0.12 * far, v, sm2), lift = Math.sin(Math.PI * w);
          pts.push([lerp(p[0], b[0], w) - 26 * far * lift, lerp(p[1], b[1], w) - (18 + 50 * far) * lift]); }));
        const n = A[0].length, dd = (a) => a.map((p, i) => `${i ? "L" : "M"}${f1(p[0])} ${f1(p[1])}`).join(" "); /* a soft cloth edge: curves through the midpoints, so the hem never looks faceted */
        const md = (p, q) => `${f1((p[0] + q[0]) / 2)} ${f1((p[1] + q[1]) / 2)}`; setA("capeHp", "d", `M${md(pts[pts.length - 1], pts[0])} ` + pts.map((p, i) => `Q${f1(p[0])} ${f1(p[1])} ${md(p, pts[(i + 1) % pts.length])}`).join(" ") + "Z"); setA("capeHb", "d", dd(pts.slice(3 * n)));
        const fq = E(0.3, 0.45, v); setO("capeHq", fq);
        setA("capeHq", "d", `M${f1(x0 + 34)} ${f1(y0 + 50)} Q${f1(x0 + 28 + q)} ${f1(y0 + 96)} ${f1(x0 + 24 - q * 0.6)} ${f1(y0 + 138)} M${f1(x1 - 34)} ${f1(y1 + 50)} Q${f1(x1 - 28 + q)} ${f1(y1 + 96)} ${f1(x1 - 26 - q * 0.6)} ${f1(y1 + 138)}`); }
    }
  }

  /* ================================================ bubbles (dialogue only; line 4 is his inner voice: none) ================================================ */
  const B = (id, who, lines, b, o) => Object.assign({ a: LS(id) - 0.05, b, who, lines, fx: 1 }, o);
  const bubbles = [
    B("a1", "aj", ["Tarik, moramo", "razgovarati."], c.down + 0.1),
    B("a2", "ajT", ["Nije do tebe,", "do mene je."], c.close, { top: 200 }),
    B("a3", "ajT", ["Samo mislim da smo", "se nas dvoje udaljili."], c.rew, { top: 250 }),
    B("a4", "aj", ["Ti nisi tu", "ni kad si tu."], c.cr2 - 0.1),
    B("a5", "aj", ["Slušaš li", "ti mene?"], LS("t2") - 0.1),
    B("t2", "ta", ["Slušam."], c.ang - 0.05),
    B("a6", "aj", ["Šta si sad", "uradio?"], LS("t3") - 0.06),
    B("t3", "ta", ["Petak u 3. Čekam ga", "od ponedjeljka."], c.cu),
    B("a7", "aj", ["Šta, FRIZER?!"], LS("a8") - 0.06),
    B("a8", "ajS", ["PREKIDAMO!"], c.gone + 0.12, { top: 236 }),
    B("k1", "ken", ["Jedan otkazao,", "drugi uskočio."], c.clip - 0.05, { top: 230 }),
    { a: c.clip - 0.05, b: c.fri, who: "ken", lines: ["Ja nisam ni", "mašinicu spustio."], fx: 1, top: 206 },
    B("k2", "ken", ["Raskid?"], LS("t4") - 0.06),
    B("t4", "taF", ["Kako znaš?"], LS("k3") - 0.06),
    B("k3", "ken", ["Petkom su ili", "raskidi ili svadbe."], c.cta),
  ];
  const H = (Zl, x, y) => () => ({ Zl, x, y });
  const heads = { aj: H(1001, AX, HS - 62), ta: H(1000, TX, HS - 70), ajT: H(1001, AX, HS + 20), ajS: (t) => { const q = E(c.stand, c.stand + 0.35, t, eo); return { Zl: 1001, x: AX - 10 * q, y: lerp(HS - 62, HY - 60, q) }; }, ken: H(985, KX, HY - 66), taF: H(1000, CHX, HS - 66) };
  return { sets: [["cafe"], ["mon"], ["shop"]], shot, pose: { cafe: poseCafe, mon: poseMon, shop: poseShop }, bubbles, heads, sharp: [[0, 999]] };
};
