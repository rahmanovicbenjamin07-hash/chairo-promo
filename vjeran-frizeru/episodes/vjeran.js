/* episodes/vjeran.js: "Vjeran samo frizeru" (owner-approved script, NARACIJA.md).
   Part 1 (node + browser): lines, cues, music stops, sfx.  Part 2 (browser): Z.picture: one set, one camera track, every pose a pure function of t.
   World: feet on y 640 at Z 1000. Chair + Emir x 0, Kenan x 205 (right of the chair), Ona x −205 (left), door behind her (Z 1300), the bench left of the door. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "ona", gap: 0.1, say: "Ti nisi vjeran nikome!" },
    { id: "l2", who: "ona", gap: 0.1, say: "Ni meni, ni Ameli, ni Sari!" },
    { id: "l3", who: "tarik", gap: -0.18, db: -3, pan: -0.25, say: "Ima i Sara?!" },
    { id: "l4", who: "emir", gap: 0.04, say: "Ljubavi, usred šišanja sam!" },
    { id: "l5", who: "kenan", gap: 0.32, say: "Meni jeste." },
    { id: "l6", who: "ona", gap: 0.16, say: "Molim?!" },
    { id: "l7", who: "kenan", gap: 0.28, say: "Pet termina. Nijednom nije otišao kod drugog." },
    { id: "l8", who: "ona", gap: 0.1, say: "A otkud ti znaš?" },
    { id: "l9", who: "kenan", gap: 0.08, say: "Vidi se po kosi." },
    { id: "l10", who: "ona", gap: 0.5, say: "Pet puta kod njega, a meni ni na rođendan!" },
    { id: "l11", who: "ona", gap: 0.95, say: "I šta sad imaš od tog?!" },
    { id: "l12", who: "kenan", gap: 0.08, say: "Šesto šišanje besplatno." },
    { id: "l13", who: "ona", gap: 0.12, say: "A ko to broji?" },
    { id: "l14", who: "kenan", gap: 0.12, say: "Chairo. Ja samo šišam.", speak: "Čeiro. Ja samo šišam." },
    { id: "l15", who: "emir", gap: 0.16, say: "Sa Sarom sam otkazao!" },
    { id: "l16", who: "kenan", gap: 0.06, say: "Otkazani se ne broje." },
    { id: "l17", who: "ona", gap: 0.52, say: "Fuj, gadiš mi se." },
    { id: "l18", who: "dino", gap: 0.3, pan: -0.15, say: "Svaka čast!" },
    { id: "l19", who: "emir", gap: 1.25, say: "Je l' i dalje besplatno?", speak: "Je l i dalje besplatno?" },
    { id: "l20", who: "kenan", gap: 0.1, say: "Jeste. Nju si izgubio, pečate nisi." },
    { id: "cta", who: "kenan", gap: 0.5, say: "Pošalji ovo nekome ko je vjeran samo frizeru." },
  ],
  music: Object.assign({}, window.Z.music, { edit: { stops: [["stopA", "backA"], ["stopB", "backB"]], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } }),
  cues: (L) => {
    const c = {}, s = (i) => L.s(`l${i}`), e = (i) => L.e(`l${i}`), w = (i, x) => L.w(`l${i}`, x);
    c.slam = 0; c.die = w(1, "nikome") + 0.12;
    c.names = ["meni", "Ameli", "Sari"].map((x) => w(2, x) - 0.02); c.walk = c.die + 0.02; c.walkE = c.walk + 1.0;   // v4: on the real words
    c.down = s(3) + 0.02; c.cape = s(4) + 0.02; c.pointH = w(4, "šišanja") - 0.1;
    c.stopA = e(4) + 0.02; c.backA = s(6) - 0.02; c.snap = s(6);
    c.grab = s(7) + 0.1; c.ots1 = w(7, "Nijednom") - 0.22; c.str1 = c.ots1 + 0.38;
    c.take = s(8) - 0.12; c.comb = s(9) + 0.12; c.nod = e(9) - 0.12; c.face = s(10) + 0.32;
    c.uuu = e(10) - 0.16;   // ooh-fade.wav = ooh.mp3 from 0.62 s (no buildup), long fade out; the peak is right after "rođendan"
    c.arms = s(11) - 0.2; c.ots2 = s(12) - 0.12; c.str2 = w(12, "šišanje") - 0.1; c.dinoIn = e(12) - 0.45;
    c.flip = s(13) - 0.12; c.ots3 = s(14) - 0.16; c.ja = w(14, "Ja") - 0.04; c.nju = w(20, "Nju") - 0.04; c.cut2 = c.ja - 0.05;   // v6: no phone in line 14; he says "Chairo.", then cuts on "Ja samo šišam."
    c.sit = s(15) - 0.05; c.eto = e(16) - 0.35; c.off = e(16) + 0.08; c.stopB = e(16) + 0.08; c.backB = L.e("l17") + 0.28;
    c.hold = s(17) - 0.3; c.back = c.ots3;   // back = the cut to line 14: the phone is in Emir's hand again
    c.up = c.backB + 0.02; c.door2 = s(19) - 0.62; c.gone = c.door2 + 0.45;
    c.on2 = w(20, "Jeste") + 0.3; c.push = L.w("l20", "pečate") - 0.36;
    c.cta = L.s("cta") + 0.1; c.filmEnd = L.e("cta") + 0.6; c.brand = c.filmEnd; c.endCard = c.cta;
    c.phones = [c.down, c.down + 0.1, c.down + 0.22]; c.strokes = [c.cut2, c.cut2 + 0.5];
    c.steps = [c.walk + 0.12, c.walk + 0.42, c.walk + 0.74, c.up + 0.15, c.up + 0.5, c.up + 0.85];
    return c;
  },
  /* [cue, file, offset, volume, peak, maxDur] */
  sfx: [
    ["slam", "assets/sfx/dl/slam.mp3", 0, 0.6, 0, 1.2], ["slam", "clipper-on.wav", 0, 0.2, 0, 1.1], ["die", "clipper-die.wav", 0, 0.3, 0, 0.8],
    ["cape", "assets/sfx/dl/cloth.mp3", 0, 1.8, 0, 0.9], ["grab", "flip-a.mp3", 0, 0.5, 0, 0.5], ["str1", "whoosh-short.mp3", 0, 0.16, 0], ["take", "flip-a.mp3", 0, 0.4, 0, 0.5],
    ["comb", "scrape.wav", 0, 0.3, 0, 0.4], ["uuu", "assets/sfx/ooh-fade.wav", 0, 0.3, 0], ["str2", "whoosh-short.mp3", 0, 0.16, 0],
    ["sit", "thud.wav", 0.05, 0.3, 0], ["off", "clipper-die.wav", 0, 0.24, 0, 0.4], ["up", "assets/sfx/dl/applause.mp3", 0, 0.24, 0, 3.0],
    ["door2", "door-bell.mp3", 0, 0.42, 0, 1.3], ["on2", "clipper-on.wav", 0, 0.22, 0, 1.5],
  ],
  ambience: [["shop-ambience.mp3", "stopA", "backA", 0.05], ["shop-ambience.mp3", "stopB", "backB", 0.05]],
  sfxLists: [["phones", "key-press.mp3", 0.6, 0.0], ["strokes", "clipper-on.wav", 0.16, 0.0], ["steps", "thud.wav", 0.14, 0.0]],
});

window.Z.picture = function (W) {
  const { c, LS, LE, E, sm, eo, eb, e3, clamp, lerp, f1, blink, setA, setT, setO, cam, mixC, zArm, drawArm, shoulder, svgAt, rect, circ, ell, path, line, txt, planks, clockG, poseClock, INK, GOLD, CHROME, CHROME2, byId } = W;
  const S = P2.SKIN, LOOK = window.CAST.LOOK, Z = W.Z, FY = 640, SIT = 70, KX = 205, OX = -205, s = (i) => LS(`l${i}`), e = (i) => LE(`l${i}`);
  const at = (t, arr) => { let v = arr[0][1]; for (const [a, q] of arr) if (t >= a) v = q; return v; };            // a step track (moods)
  const tw = (t, arr, d = 0.22) => { let v = arr[0][1]; for (let i = 1; i < arr.length; i++) { const [a, q, dd] = arr[i]; v = lerp(v, q, E(a, a + (dd || d), t)); } return v; };   // an eased track
  const pose = (id, st) => { const el = byId(id); if (el) P2.pose(el, st); };
  const G = (id, body) => `<g id="${id}">${body}</g>`;
  const LEATHER = "#B4533C", LEATH2 = "#96412E";
  const chairBack = (x) => `<g transform="translate(${x} 0)">${rect(-156, 376, 312, 218, LEATHER, 44) + rect(-128, 398, 256, 174, LEATH2, 32)}</g>`;
  const chairFront = (x) => `<g transform="translate(${x} 0)">${rect(-160, 564, 320, 50, LEATHER, 22) + rect(-160, 596, 320, 18, LEATH2, 8) + rect(-194, 492, 46, 106, LEATHER, 18) + rect(148, 492, 46, 106, LEATHER, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10) + rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME)}</g>`;
  const capeG = (id, x, col) => { const y = FY - 432 + SIT; return `<g id="${id}" transform="translate(${x} 0)"><path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="${col}"/><path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="#2B3036"/></g>`; };
  const shins = (x, col, y0 = 552) => [-1, 1].map((sx) => { const x0 = x + (sx < 0 ? -36 : 6); return rect(x0, y0, 30, 84, col, 12) + ell(x0 + 15 + sx * 4, y0 + 86, 21, 10, "#1c1c1c"); }).join("");

  /* ================= props ================= */
  const clipperG = rect(-13, -20, 26, 84, "#23262B", 10) + rect(-13, 10, 26, 8, GOLD) + rect(-15, -34, 30, 18, CHROME, 4) + [-11, -5, 1, 7].map((x) => rect(x, -42, 4, 10, CHROME2)).join("");
  const combG = rect(-50, -6, 100, 10, "#23262B", 4) + Array.from({ length: 13 }, (_, i) => rect(-48 + i * 7.6, 2, 3.4, 16, "#23262B", 1)).join("");
  const phoneBack = (w) => rect(-w / 2, -44, w, 88, "#23262B", Math.min(11, w / 2)) + (w > 30 ? rect(-w / 2 + 5, -39, 18, 22, "#15171A", 6) + circ(-w / 2 + 14, -33, 4, "#4A5058") + circ(-w / 2 + 14, -23, 4, "#4A5058") : rect(-w / 2 + 2, -40, 3, 80, "#5A6068", 1.5));
  /* Emir's bare hands: h1 = a side-on pointing hand (index on top, thumb up, curled fingers), h2 = an open "wait" palm */
  const pointH = line("M6 -7 L37 -9", S.a, 11) + rect(-15, -14, 30, 29, S.a, 12) + line("M-5 -9 L8 -22", S.a, 10) + line("M6 1 H14 M5 8 H13", "rgba(0,0,0,.18)", 2.5);
  const palmH = rect(-16, -20, 32, 34, S.a, 12) + [[-11, -18, -44], [-4, -6, -51], [4, 7, -50], [11, 18, -42]].map(([a, b, y]) => line(`M${a} -12 L${b} ${y}`, S.a, 9)).join("") + line("M9 0 L27 -15", S.a, 10) + line("M-10 2 Q0 -5 9 3", "rgba(0,0,0,.14)", 2.5);
  const fingers = [[-14, -34], [-2, -40], [10, -36]];
  const WZ = 1300, D = { x0: -400, x1: -130, y0: 110, y1: 640 }, WALL = "#EADCBF", BX = [-800, -640, -480], BZ = 1230, CLK = [455, -20, 66];
  function wall() {
    let q = `<path fill-rule="evenodd" fill="${WALL}" d="M-2400 -2400 H2600 V1400 H-2400Z M${D.x0} ${D.y0} H${D.x1} V${D.y1} H${D.x0}Z"/>`;
    for (let x = -2400; x < 2600; x += 120) if (!(x + 40 > D.x0 - 10 && x < D.x1 + 10)) q += rect(x, -2400, 40, 3040, "rgba(255,255,255,.22)");
    q += line(`M${D.x0 - 14} 640 V${D.y0 - 14} H${D.x1 + 14} V640`, "#5E3E26", 28) + rect(-92, -200, 464, 92, INK, 20) + txt(140, -138, 46, GOLD, "BRKO BARBER", 'letter-spacing="3"');
    /* behind the chair and Kenan: the station mirror + shelf + bottles, the clock, the price list */
    q += rect(-60, 40, 400, 330, "#CFC6B4", 26) + rect(-42, 58, 364, 294, "#DCE8EC", 18) + path("M0 84 L90 84 L0 250Z", "rgba(255,255,255,.55)");
    q += rect(-90, 400, 460, 24, "#5E3E26", 8) + [[-60, "#2E6F8E", 60], [-28, "#E7C266", 44], [4, "#C8343B", 54], [270, "#3FA37A", 62], [304, "#F7F3E8", 46], [334, "#7C5EA6", 56]].map(([x, col, h]) => rect(x, 400 - h, 24, h, col, 6) + rect(x + 7, 400 - h - 12, 10, 14, INK, 3)).join("");
    q += clockG("shc", ...CLK) + rect(580, 0, 300, 250, INK, 16) + txt(730, 60, 34, GOLD, "CJENOVNIK") + [["Šišanje", "15 KM"], ["Brada", "10 KM"]].map(([a, b], i) => `<text x="610" y="${130 + i * 62}" font-family="Plus Jakarta Sans" font-weight="700" font-size="28" fill="#FBF8F0">${a}</text><text x="850" y="${130 + i * 62}" font-family="Plus Jakarta Sans" font-weight="800" font-size="28" fill="${GOLD}" text-anchor="end">${b}</text>`).join("");
    /* over the bench: two framed cuts */
    for (const [x, col] of [[-690, "#B7D3E6"], [-560, "#F2D6A2"]]) q += rect(x - 46, 20, 92, 116, "#5E3E26", 6) + rect(x - 38, 28, 76, 100, col, 4) + circ(x, 78, 22, "#E4AE84") + path(`M${x - 23} 80 Q${x - 26} 48 ${x} 48 Q${x + 26} 48 ${x + 23} 80 Q${x} 62 ${x - 23} 80Z`, "#2A1D15") + path(`M${x - 30} 128 Q${x - 28} 102 ${x} 102 Q${x + 28} 102 ${x + 30} 128Z`, "#2E5E7E");
    return q;
  }
  const street = rect(-1500, -1600, 3600, 2400, "#22304A") + rect(-1500, 300, 3600, 500, "#3A4258") + rect(-700, -600, 380, 880, "#31405E") + rect(-280, -500, 420, 780, "#2B3854") + Array.from({ length: 18 }, (_, i) => rect(-660 + (i % 6) * 125, -120 + Math.floor(i / 6) * 120, 62, 76, i % 4 === 1 ? "#31405E" : "#F2C877", 5)).join("");
  const leaf = G("leaf", rect(D.x0, D.y0, 270, 530, "#5E3E26", 6) + rect(D.x0 + 26, D.y0 + 26, 218, 290, "#7F9DB8", 6) + rect(D.x0 + 26, D.y0 + 340, 218, 150, "#4E3420", 6) + rect(D.x1 - 44, D.y0 + 310, 14, 50, GOLD, 6));
  const benchSeat = rect(-900, 572, 520, 26, "#9A6B43", 8) + rect(-900, 590, 520, 12, "#7A5234", 4) + [-880, -648, -412].map((x) => rect(x, 600, 16, 42, "#5E3E26", 3)).join("");
  const lap = (id, x, col) => G(id, rect(x - 50, 556, 100, 34, col, 15) + [-1, 1].map((q) => rect(x + q * 26 - 15, 568, 30, 62, col, 11) + ell(x + q * 28, 634, 20, 9, "#1c1c1c")).join(""));
  /* the lifted strand: part of the long side, rooted on the scalp at the section line */
  const strand = `<path id="strP" fill="#3A2716" d=""/><path id="strH" stroke="rgba(255,255,255,.18)" stroke-width="4" fill="none" stroke-linecap="round" d=""/>`;

  W.SET.shop = () => {
    const L = [], add = (z, html, on, key) => L.push({ Z: z, html, on, key });
    add(1800, svgAt(-1500, -1600, 3600, 2600, street));
    add(WZ, svgAt(-2400, -2400, 5000, 3800, wall() + planks(640, 1400, 640)));
    add(WZ - 2, svgAt(D.x0, D.y0, 270, 530, leaf));
    add(BZ + 20, svgAt(-1200, 0, 900, 660, benchSeat) + `<div style="position:absolute;left:-1010px;top:150px;width:120px;height:150px;border-radius:60px;border:9px solid #5E3E26;background:#DCE8EC;overflow:hidden">${P2.el("dinoM", LOOK.dino, 60, 336)}</div>`);
    add(BZ, ["dino", "tarik", "edin"].map((k, i) => P2.el(k, LOOK[k], BX[i], FY)).join("") + svgAt(-1200, 0, 1000, 700, ["dino", "tarik", "edin"].map((k, i) => lap(`lap${i}`, BX[i], LOOK[k].pants) + `<g id="bph${i}"><g transform="scale(.82)">${phoneBack(46)}</g></g>` + zArm(`bL${i}`, LOOK[k].shirt, LOOK[k].skin, 28) + zArm(`bR${i}`, LOOK[k].shirt, LOOK[k].skin, 28)).join("")));
    add(1250, P2.el("onaK", Object.assign({}, LOOK.ona, { hair: "lady" }), 0, FY, true), (t) => t >= c.up, "walk");
    add(1010, svgAt(-300, 200, 600, 600, chairBack(0)));
    add(1000, P2.el("emir", LOOK.emir, 0, FY) + svgAt(-400, 0, 800, 900, G("str", strand) + shins(0, "#2E3A5C") + chairFront(0) + G("capeW", capeG("cape", 0, "#B7D3E6")) + `<g id="ePh">${phoneBack(46)}</g>` + zArm("eR", "#A3C4DA", S.a, 30) + `<g id="ePt">${pointH}</g><g id="ePm">${palmH}</g>` + zArm("eL", "#A3C4DA", S.a, 30)) + `<div id="lapPh"></div>` + svgAt(-400, 0, 800, 900, zArm("eL2", "#A3C4DA", S.a, 30)));
    add(985, P2.el("ken", LOOK.kenanA, KX, FY) + svgAt(-400, 0, 1000, 900, `<g id="kTool">${clipperG}</g><g id="kComb">${combG}</g><g id="kPh">${phoneBack(46)}</g>` + zArm("kL", LOOK.kenan.shirt, S.b, 30) + zArm("kR", LOOK.kenan.shirt, S.b, 30)));
    add(980, P2.el("ona", LOOK.ona, OX, FY) + svgAt(-700, 0, 1000, 900, zArm("oL", LOOK.ona.shirt, S.a, 28) + `<g id="oPt">${line("M0 0 L24 -3", S.a, 10)}</g><g id="oPh">${phoneBack(46)}</g><g id="oPs">${phoneBack(46)}</g>` + zArm("oR", LOOK.ona.shirt, S.a, 28) + `<g id="oF">${line("M-6 2 L-21 -7", S.a, 10)}${fingers.map(([x, y], i) => `<g id="oF${i}">${line(`M${x * 0.5} -6 L${x} ${y}`, S.a, 10)}</g>`).join("")}</g>`), (t) => t < c.up);
    add(960, P2.el("dinoF", LOOK.dino, 0, FY) + svgAt(-900, 0, 1500, 900, `<g id="dPh">${phoneBack(48)}</g>` + zArm("dR", LOOK.dino.shirt, S.b, 28)), (t) => t >= c.flip && t < c.ots3);
    add(800, P2.el("onaS", Object.assign({}, LOOK.ona, { hair: "lady" }), 0, FY, true), (t) => (t >= c.ots1 && t < c.take) || (t >= c.ots2 && t < c.flip), "shoulder");
    return L;
  };

  /* ================= the camera: [time, C, move duration (0 = cut), slow push to C2 until the next shot] ================= */
  const KZ = 1.17, P = (x, y, k) => cam(x, y, k * KZ), CUT = 0;
  const onBench = (x, y, k) => ({ x, y, z: BZ - 1000 / k, r: 0 });   // k measured on the bench plane
  const SH = [
    [-1, P(-84, 418, 2.58), CUT, P(-98, 412, 2.7)],                               // 1 Emir big, Ona in the door, pointing
    [c.walk - 0.1, P(-178, 418, 1.98), 0.6, P(-114, 410, 2.4)],                        // 2 she walks in, around the chair
    [s(3) - 0.1, onBench(-636, 470, 2.65), CUT, onBench(-642, 466, 2.8)],         // 3 the bench
    [s(4) - 0.04, P(-34, 424, 2.75), CUT, P(-22, 418, 3.0)],                      // 4 Emir
    [c.stopA, P(150, 410, 2.5), 0.3, P(192, 378, 3.2)],                           // 5 Kenan, dead stop
    [c.snap - 0.04, P(-175, 390, 2.9), CUT, P(-190, 380, 3.15)],                  // 6 Ona
    [e(6) + 0.04, P(92, 436, 2.35), 0.3, P(88, 430, 2.45)],                       // 7a Kenan takes the phone
    [c.ots1, cam(60, 520, 2.0), CUT, cam(56, 515, 2.1)],                          // 7b over her shoulder
    [c.take, P(-165, 402, 2.7), CUT, P(-178, 390, 2.95)],                         // 8 Ona squints
    [s(9) - 0.16, P(95, 418, 2.45), 0.24, P(72, 404, 2.75)],                       // 9 the strand
    [c.nod, onBench(-712, 440, 2.4), CUT, onBench(-842, 424, 2.9)],             // 9b the bench nods, Dino in the mirror
    [s(10) + 0.16, P(-112, 412, 2.35), CUT, P(-98, 402, 2.6)],                    // 10 the phone in Emir's face
    [c.arms, P(-180, 398, 2.8), 0.35, P(-195, 388, 3.05)],                        // 11 arms crossed
    [c.ots2, cam(60, 520, 2.0), CUT, cam(56, 515, 2.12)],                         // 12 the card close
    [c.flip, P(-225, 425, 2.45), CUT, P(-220, 418, 2.6)],                         // 13 who counts
    [c.ots3, P(112, 426, 2.35), CUT, P(102, 418, 2.5)],                           // 14 Chairo. Ja samo šišam. (one calm shot, no phone close-up)
    [c.sit - 0.3, P(18, 420, 2.7), 0.6, P(16, 412, 2.95)],                       // 15 Emir
    [s(16) - 0.14, P(115, 405, 2.4), 0.6, P(110, 402, 2.5)],                      // 16 Kenan, not looking up
    [c.eto - 0.1, P(-112, 402, 2.4), 0.5, P(-118, 398, 2.5)],                    // 16b Emir's "eto!", Ona turns
    [c.hold, P(-204, 386, 3.0), 0.3, P(-206, 376, 3.3)],                        // 17 Ona, big; no phone
    [c.backB, onBench(-634, 430, 2.85), CUT, onBench(-610, 420, 3.0)],            // 18 the applause …
    [c.up + 1.0, onBench(-392, 426, 2.95), 0.6, onBench(-385, 422, 3.08)],        // 18b … and after her, out of the door
    [s(19) - 0.1, P(42, 425, 2.45), CUT, P(36, 420, 2.6)],                        // 19 Emir to Kenan in the mirror
    [s(20) - 0.04, P(122, 392, 2.6), 0.3, P(126, 386, 2.75)],                     // 20 Kenan
    [c.push, cam(-16.5, 549, 13.5), 0.36, cam(-16.5, 549, 13.7)],                     // 20b the card in his hand: steady
    [c.cta, cam(60, 400, 2.3), 0.6, cam(60, 400, 2.2)],                           // outro: back to the two of them
  ];
  const shotAt = (i, t) => { const [a, A, , B] = SH[i], b = i + 1 < SH.length ? SH[i + 1][0] : W.DUR; return mixC(A, B, clamp((t - Math.max(0, a)) / Math.max(0.1, b - Math.max(0, a)))); };
  const DZ = 1085, DX = -215;                                                                   // Ona in the open door on frame 0
  /* the entrance (v7): one figure, one path: out of the door, left around the chair's side, then in next to Emir. dx from OX, Z = depth */
  const walkIn = (t) => { const u = clamp((t - c.walk) / (c.walkE - c.walk)), q = u * u * (3 - 2 * u); return { q, u, dx: (DX - OX) * (1 - q) - 92 * Math.sin(Math.PI * q), Z: q < 0.5 ? lerp(DZ, 1003, q * 2) : lerp(1003, 980, q * 2 - 1) }; };
  const lay = (key) => W.SETS.shop.L.find((l) => l.el.contains(byId(key)));
  function shot(t) {
    let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++;
    let C = shotAt(i, t); const [a, , d] = SH[i]; if (d && t < a + d) C = mixC(shotAt(i - 1, t), C, e3(clamp((t - a) / d)));
    C = W.drift(C, t, 0.35 * Math.min(1, 3 * (1000 - C.z) / 1000)); if (t < 0.35) C = W.jolt(C, t, 0, 1.2, 0.35);
    /* Ona walks in depth: in from the door, out through it */
    const q = lay("onaK"), o = lay("oPh"); q.Z = lerp(1010, 1390, E(c.up, c.door2 + 0.4, t, W.lin)); o.Z = walkIn(t).Z;
    /* paint order = layer order, except Ona: behind the chair until she is clear of its side (mid-walk), in front of it after that */
    if (!o.ord) { const L = W.SETS.shop.L; L.forEach((l, i) => { l.ord = 10 * i + 10; l.el.style.zIndex = l.ord; }); o.back = q.ord; }
    const zi = walkIn(t).q < 0.5 ? o.back : o.ord; if (+o.el.style.zIndex !== zi) o.el.style.zIndex = zi;
    return { s: "shop", C };
  }

  /* ================= the phones (the proven hand rig + the real screen) ================= */
  let rK, rO, rL;
  function mountPhones() {
    const st = document.createElement("style"); st.textContent = HomeApp.css; document.head.appendChild(st);
    const mk = (pid, o) => { const R = HandPhone.create(o), ph = IPhone.create(R.screenHost, { id: pid, time: "18:42", battery: 64 }); (ph.content || R.screenHost).innerHTML = HomeApp.html(pid); R.el.style.zIndex = 1; return R.el; };
    const host = document.createElement("div"); host.id = "otsH"; host.style.cssText = "position:absolute;inset:0;pointer-events:none"; byId("stage").appendChild(host);
    const kS = [S.b, "#CF9468"], oS = [S.a, "#E0AE86"];
    rK = mk("pk", { skin: kS, sleeve: kS, mirror: true }); host.appendChild(rK);
    rO = mk("po", { skin: oS, sleeve: [LOOK.ona.shirt, "#A8282F"] }); host.appendChild(rO);
    /* Emir's hand on the phone: the same proven rig, its long sleeve off (his own drawn arm ends at the rig's wrist) */
    const noSleeve = (el) => { el.querySelector('path[stroke-width="22"]').remove(); return el; };
    rL = noSleeve(mk("pl", { skin: oS, sleeve: ["none", "none"], mirror: true })); byId("lapPh").appendChild(rL);
  }
  /* the rig's wrist (handphone.js W, a bit up the forearm) in layer units */
  const wrist = (x, y, sc, deg, mirror) => { const a = deg * Math.PI / 180, wx = (mirror ? 1 : -1) * 152 * sc, wy = 564 * sc; return [x + wx * Math.cos(a) - wy * Math.sin(a), y + wx * Math.sin(a) + wy * Math.cos(a)]; };
  const need4 = (H) => (H[1] < 440 && H[0] < -95 ? 152 : 96);
  const rig = (el, on, x, y, sc, r) => { const v = on ? "visible" : "hidden"; if (el.style.visibility !== v) el.style.visibility = v; if (on) el.style.transform = `translate(${f1(x)}px,${f1(y)}px) rotate(${r.toFixed(2)}deg) scale(${sc.toFixed(4)})`; };
  const sweep = (t, a, d) => (t >= a && t < a + d ? (t - a) / d : null);

  /* ================= acting ================= */
  function people(t) {
    const br = (p, a = 1.6) => a * Math.sin(t * 2.1 + p), sway = (p, a = 1.2) => a * Math.sin(t * 1.3 + p);
    const talk = (id, a = 2.2) => (t >= LS(id) && t < LE(id) ? a * Math.sin((t - LS(id)) * 15) : 0);
    const ona = ["l1", "l2", "l6", "l8", "l10", "l11", "l13", "l17"].reduce((v, i) => v + talk(i), 0);

    /* blinks are placed by hand, away from every reaction and payoff (v2) */
    const BK = { emir: [s(7) + 1.45, s(8) + 0.5, s(10) + 1.0, s(12) + 0.55, s(14) + 0.35, s(19) + 1.1, c.cta + 0.9], ken: [s(7) + 2.1, s(12) + 0.95, s(19) + 0.45, c.cta + 0.5, c.cta + 2.1], ona: [c.eto + 0.12], tarik: [], edin: [], dino: [], dinoF: [] };
    const bk = (who) => (BK[who].some((a) => t >= a && t < a + 0.1) ? 1 : 0);
    /* --- Emir --- */
    const slide = tw(t, [[0, 0], [c.names[0], 9], [c.names[1], 18], [c.names[2], 28], [c.cape, 18], [c.stopA, 8], [c.sit, -8, 0.18], [s(16) + 0.4, 2], [c.hold, 12], [s(19) - 0.3, 2]]);
    const eMood = at(t, [[0, "scared"], [c.names[1], "nervous"], [s(3), "scared"], [c.stopA, "small"], [s(6), "nervous"], [s(7), "hopeful"], [s(9), "scared"], [s(10), "nervous"], [c.arms, "small"], [s(12), "hopeful"], [s(13), "small"], [c.sit, "hopeful"], [s(16), "scheme"], [c.eto, "hopeful"], [c.off, "small"], [c.hold, "scared"], [c.backB, "small"], [c.on2, "hopeful"], [w20, "small"]]);
    const eLook = tw(t, [[0, -8], [c.stopA, 8], [s(6), -7], [s(7), 7], [c.take, -7], [s(9), 6], [s(10), -8], [s(12), 7], [s(13), -6], [s(14), 7], [c.sit, -8], [s(16), 8], [c.eto, -8], [c.hold, -8], [c.backB, -6], [s(19) - 0.1, 6], [c.on2 + 0.6, 1]], 0.14);
    const eHead = tw(t, [[0, 5], [c.names[0], 8], [c.cape, -6], [c.stopA, 6], [s(6), -4], [s(9), 1], [s(10), 9], [c.arms, 3], [c.sit, -5], [s(16), 5], [c.eto, -4], [c.hold, 7], [s(19) - 0.2, 4], [c.push, 0]]) + sway(1) + talk("l4") + talk("l15") + talk("l19", 1.4);
    pose("emir", { sit: SIT + slide, noLegs: true, head: eHead, look: eLook, lookY: tw(t, [[0, -2], [c.stopA, -3], [s(6), 0], [s(19), 0]]), faceX: eLook * 0.7, mood: eMood, blink: bk("emir"), bob: br(0, 1.2), wide: at(t, [[0, 1.12], [s(4), 1], [c.hold, 1.1], [c.backB, 1]]) });
    const up = tw(t, [[0, 0], [c.cape, 1], [s(6), 0]]);
    setT("capeW", `translate(0 ${f1(slide * 0.75 - 16 * up + br(0, 1))})`);
    const cy = slide * 0.75;
    /* his hands: the phone rests in his right hand on the cape until Kenan takes it; the other points / pulls / pleads */
    const has = t < c.grab + 0.12;
    const hL = [tw(t, [[0, 60], [c.grab + 0.3, 74], [c.eto, 132, 0.2], [c.hold, 70]]), tw(t, [[0, 522], [c.eto, 452, 0.2], [c.hold, 540]]) + cy * 0.4];
    const hR = [tw(t, [[0, -60], [c.cape, -40], [c.pointH, -112, 0.2], [s(5) + 0.2, -70], [c.sit, -106, 0.18], [s(16) + 0.2, -60], [c.eto, -132, 0.2], [c.hold, -60]]), tw(t, [[0, 560], [c.cape, 466], [c.pointH, 372, 0.2], [s(5) + 0.2, 560], [c.sit, 378, 0.18], [s(16) - 0.02, 560, 0.18], [c.eto, 452, 0.2], [c.hold, 560]]) + cy * 0.4];
    const ptE = t >= c.pointH && t < s(5) + 0.3, showL = t < c.grab + 0.35 || (t >= c.eto && t < c.hold + 0.25), showR = (t >= c.cape && t < s(5) + 0.4) || (t >= c.sit - 0.02 && t < s(16) + 0.16) || (t >= c.eto && t < c.hold + 0.25);
    /* Ona gives the phone back off-frame under line 14: from c.back on he holds it in his lap */
    const lv = t >= c.back, LP = [-14, 545 + br(0, 0.6), 0.125, -11], LW = wrist(...LP, true);
    const reach = need4(hR);
    drawArm("eR", [-84, 498 + cy], hR, 0, { off: !showR, need: reach, sleeve: 0.45 }); drawArm("eL", [84, 498 + cy], hL, 1, { off: lv || !showL, need: 96, sleeve: 0.45 }); drawArm("eL2", [84, 498 + cy], LW, 1, { off: !lv, need: 165, sleeve: 0.78, down: true });
    setO("ePh", has ? 1 : 0); setT("ePh", `translate(${f1(hL[0] + 2)} ${f1(hL[1] - 30)}) rotate(10)`);
    const wt = t >= c.sit + 0.1 && t < s(16) + 0.1; setO("ePt", ptE && t >= c.pointH + 0.13 ? 1 : 0); setT("ePt", `translate(${f1(hR[0])} ${f1(hR[1] - 4)}) rotate(-20)`);
    setO("ePm", wt ? 1 : 0); setT("ePm", `translate(${f1(hR[0])} ${f1(hR[1] - 6)}) rotate(${f1(-10 + 6 * Math.sin(t * 9))})`);
    /* the strand on the comb (head group transform copied: it stays rooted on the scalp) */
    const lift = tw(t, [[0, 0], [c.comb, 1, 0.3], [c.nod + 0.2, 0]]), on = lift > 0.02; setO("str", on ? 1 : 0);
    const hx = -24, hy = 640 - 432 + 34 + SIT + slide, tipX = lerp(-40, -34, lift), tipY = hy + lerp(20, -62, lift);
    if (on) { setA("strP", "d", `M${hx - 20} ${f1(hy + 16)} Q${f1(hx - 26)} ${f1(lerp(hy, tipY, 0.55))} ${f1(tipX - 7)} ${f1(tipY)} L${f1(tipX + 13)} ${f1(tipY - 2)} Q${f1(hx + 22)} ${f1(lerp(hy, tipY, 0.5))} ${hx + 22} ${f1(hy + 16)}Z`); setA("strH", "d", `M${hx - 4} ${f1(hy + 4)} Q${f1(hx - 4)} ${f1(lerp(hy, tipY, 0.5))} ${f1(tipX + 3)} ${f1(tipY + 8)}`); }
    rig(rL, lv, ...LP);

    /* --- Kenan --- */
    const cutting = t < c.die || (t >= c.cut2 && t < c.off) || (t >= c.on2);
    const kMood = at(t, [[0, "dry"], [s(6), "weigh"], [s(7), "dry"], [c.take, "weigh"], [s(9), "dry"], [s(11), "weigh"], [s(12), "dry"], [c.off, "weigh"], [c.hold, "dry"], [s(19), "weigh"], [s(20), "dry"], [c.on2, "cool"]]);
    const kLook = tw(t, [[0, -8], [c.die, -5], [c.stopA, -8], [s(9), -8], [s(10), -5], [s(12), -8], [s(13), -6], [s(14), -8], [c.off, -8], [s(19), -7], [c.on2, -6]], 0.14), down = (t >= c.cut2 && t < c.off) || t < c.die || (t >= s(9) && t < c.nod);
    pose("ken", { head: tw(t, [[0, -5], [c.die, 0], [c.stopA, -3], [s(7), -5], [s(9), -7], [s(10), 0], [s(12), -3], [s(14), -8], [c.off, -2], [s(19), -5], [s(20), -2]]) + sway(2) + ["l5", "l7", "l9", "l12", "l14", "l16", "l20"].reduce((v, i) => v + talk(i, 1.5), 0), look: kLook, lookY: down ? 5 : 0, faceX: kLook * 0.8, mood: kMood, blink: bk("ken"), bob: br(1.4), lean: tw(t, [[0, -4], [c.die, 0], [s(7), -5], [c.take, 0], [s(9), -4], [s(10), 0], [s(14), -4], [c.off, 0], [c.on2, -3]]), armL: 0, armR: 0 });
    ["armL", "armR"].forEach((a) => { const q = byId("ken").querySelector("." + a); if (q) q.setAttribute("opacity", 0); });
    const j = cutting ? 2 * Math.sin(t * 46) : 0, stroke = cutting ? 26 * Math.abs(Math.sin((t - c.cut2) * 3.1)) : 0;
    const K0 = [KX - 46, 412], K1 = [KX + 46, 412], rest = [KX - 62, 505], cutP = [66 + j, 352 + slide - stroke];
    const wk = tw(t, [[0, 1], [c.die, 0, 0.25], [c.cut2 - 0.15, 1, 0.3], [c.off, 0, 0.25], [c.on2 - 0.2, 1]]), gr = tw(t, [[0, 0], [s(7) - 0.22, 1, 0.3], [c.ots1 + 0.1, 0]]), cb = tw(t, [[0, 0], [s(9) - 0.3, 1, 0.34], [c.nod + 0.2, 0]]);
    /* right hand (viewer left): clipper / the comb / takes the phone */
    let KH = [lerp(rest[0], cutP[0], wk), lerp(rest[1], cutP[1], wk)]; KH = [lerp(KH[0], hL[0] + 20, gr), lerp(KH[1], hL[1] - 34, gr)]; { const up = clamp(cb * 2), ov = clamp(cb * 2 - 1); KH = [lerp(KH[0], tipX + 46, ov), lerp(KH[1], tipY + 6, up) - 70 * Math.sin(Math.PI * cb)]; }
    if (t > c.grab + 0.12 && t < c.ots1 + 0.1) { const q = E(c.grab + 0.12, c.ots1, t); KH = [lerp(KH[0], 106, q), lerp(KH[1], 408, q)]; }
    const kOut = t >= c.ots1 && t < c.take; if (kOut) KH = [122, 572];
    const KD = drawArm("kL", K0, KH, 0, { need: 128, down: true, reach: 275, sleeve: -0.75 });
    const tool = gr < 0.5 && cb < 0.4 && !kOut; setO("kTool", tool ? 1 : 0); setT("kTool", `translate(${f1(KD[0] - 6)} ${f1(KD[1] - 10)}) rotate(${f1(lerp(-18, -62, wk))})`);
    setO("kComb", cb >= 0.4 ? 1 : 0); setT("kComb", `translate(${f1(KD[0] - 44)} ${f1(KD[1] - 2)}) rotate(-4)`);
    setO("kPh", t >= c.grab + 0.12 && t < c.ots1 ? 1 : 0); setT("kPh", `translate(${f1(KD[0] - 4)} ${f1(KD[1] - 18)}) rotate(-10)`);
    drawArm("kR", K1, [KX + 62 + br(1, 1), 520], 1, { need: 124, sleeve: -0.75 });

    /* --- Ona in front --- */
    const oMood = at(t, [[0, "furious"], [c.snap - 0.35, "stunned"], [s(6), "stunnedO"], [e(6), "stunned"], [s(8), "squint"], [s(10), "furious"], [c.flip, "weigh"], [c.sit, "furious"], [s(16) + 0.4, "stunned"], [c.eto, "icy"]]);
    const oLook = tw(t, [[0, 8], [s(9), 8], [c.flip + 0.1, -6], [s(13) + 0.35, 8], [c.sit, 7]], 0.14), oFar = tw(t, [[0, 0], [c.stopA + 0.1, 0.4], [s(6) - 0.05, 1, 0.12], [s(10), 0], [c.flip, 1], [c.sit, 0], [c.eto, 1, 0.5], [c.hold, 0.2]]);
    const lean = tw(t, [[0, 3], [s(6), -3], [s(8), 2], [s(10), 6], [c.arms, 4], [s(13), 4], [c.sit, 0], [c.hold, -4]]) + sway(0.5);
    const oHead = tw(t, [[0, 5], [c.names[0], 6], [s(3), 3], [s(6) - 0.05, -7, 0.12], [s(8), 6], [s(10), 7], [c.arms, 6], [c.flip, -5], [s(13) + 0.35, 8], [c.sit, 3], [c.eto, -3, 0.5], [c.hold, -3]]) + ona;
    const wi = walkIn(t), wdx = wi.dx, wOn = Math.sin(Math.PI * wi.u), wst = Math.sin((t - c.walk) * 10.5) * Math.min(1, 1.6 * wOn), oSt = { x: wdx, lean, bob: br(2.6) * (1 - wOn) + 5 * Math.abs(wst) };
    pose("ona", Object.assign({ head: oHead, look: oLook, lookY: lerp(2.5, -1, oFar), faceX: oLook * 0.8, mood: oMood, blink: bk("ona"), legL: 13 * wst, legR: -13 * wst }, oSt));
    const ob = byId("ona"); ["armL", "armR"].forEach((a) => { const q = ob.querySelector("." + a); if (q) q.setAttribute("opacity", 0); });
    const O0 = shoulder(OX, FY, 1, oSt, 0), O1 = shoulder(OX, FY, 1, oSt, 1), cross = tw(t, [[0, 0], [c.arms, 1, 0.3], [c.flip, 0]]);
    const ph = t >= c.take && t < c.back, thr = tw(t, [[0, 0], [s(10) + 0.18, 1, 0.16], [c.arms, 0]]), fl = tw(t, [[0, 0], [c.flip, 1, 0.2], [c.ots3, 0]]);
    let R = [tw(t, [[0, OX + 108], [c.walk, OX + 66, 0.3], [c.names[0] - 0.02, OX + 96, 0.26], [s(3), OX + 70], [s(5), OX + 62], [c.take, OX + 62], [c.sit, OX + 66], [c.eto, OX + 72]]), tw(t, [[0, 316], [c.walk, 500, 0.3], [c.names[0] - 0.02, 350, 0.26], [s(3), 480], [s(5), 520], [c.take, 440], [c.sit, 480], [c.eto, 500]])];
    R = [lerp(R[0], -96 + 3 * Math.sin(t * 22) * (thr > 0.9 ? 1 : 0), thr), lerp(R[1], 412, thr)]; R = [lerp(R[0], OX + 54, fl), lerp(R[1], 430, fl)]; R = [lerp(R[0], OX - 18, cross), lerp(R[1], 486, cross)];
    /* end of line 13: she hands the phone back down to Emir's lap; the cut to line 14 finds it in his hand */
    const gv = tw(t, [[0, 0], [c.ots3 - 0.52, 1, 0.42], [c.back, 0, 0.01]]); R = [lerp(R[0], -52, gv), lerp(R[1], 520, gv)];
    /* line 17: a flick of the hand, "get away from me" */
    const fk = tw(t, [[0, 0], [s(17) - 0.05, 1, 0.22], [LE("l17") + 0.02, 0, 0.25]]), fw = 9 * Math.sin((t - c.hold) * 15) * fk; R = [lerp(R[0], OX + 104 + fw, fk), lerp(R[1], 392 - fw, fk)];
    let LH = [OX - 58, 520 + br(0, 1)]; LH = [lerp(LH[0], OX + 22, cross), lerp(LH[1], 470, cross)];
    { const pt = 1 - E(c.walk, c.walk + 0.15, t); R = [R[0] + wdx, R[1] + 4 * Math.sin(t * 20) * pt]; LH = [LH[0] + wdx - 6 * wst, LH[1]]; }
    drawArm("oL", O0, LH, 0, { need: 130, sleeve: 0.72 });
    const RD = drawArm("oR", O1, R, 1, { need: 130, sleeve: 0.72, down: true, reach: 170 });
    setO("oPh", ph && thr < 0.5 && cross < 0.5 ? 1 : 0); setT("oPh", `translate(${f1(RD[0] + 2)} ${f1(RD[1] - 22)}) rotate(${f1(6 + 4 * Math.sin(t * 3) + fl * 16 * Math.sin((t - c.flip) * 7))})`);
    setO("oPs", ph && (thr >= 0.5 || cross >= 0.5) ? 1 : 0); setT("oPs", cross >= 0.5 ? `translate(${f1(RD[0] - 6)} ${f1(RD[1] - 26)}) rotate(-16)` : `translate(${f1(RD[0] + 4)} ${f1(RD[1] - 24)}) rotate(8)`);
    /* one finger per name */
    const cnt = t < c.names[0] ? 0 : t < c.names[1] ? 1 : t < c.names[2] ? 2 : 3, shF = t >= c.names[0] + 0.02 && t < s(3) + 0.1; setO("oPt", t < c.walk + 0.1 ? 1 : 0); setT("oPt", `translate(${f1(RD[0])} ${f1(RD[1])})`); setO("oF", shF ? 1 : 0); setT("oF", `translate(${f1(RD[0])} ${f1(RD[1])}) rotate(8)`);
    [0, 1, 2].forEach((i) => setO(`oF${i}`, i < cnt ? 1 : 0));

    /* --- Ona in depth: the door (front view), the walk-out (back view) --- */
    const inn = t < 8, out = E(c.up, c.door2 + 0.4, t, W.lin), st = Math.sin(t * 11);
    const wx = lerp(OX - 60, -275, out);
    pose("onaK", { on: !inn && t < s(19) - 0.1, x: wx, head: 3 * st, bob: 5 * Math.abs(st), legL: 12 * st, legR: -12 * st, armL: 10 * st, armR: -10 * st });
    /* over her shoulder (close, left edge) */
    pose("onaS", { x: t < c.take ? -118 : -122, head: sway(0.4, 2) + 2, bob: br(2.6), lean: 2 });

    /* --- the door --- */
    const dq = inn ? tw(t, [[0, 0.16], [c.walkE, 1, 0.9]]) : tw(t, [[0, 1], [c.door2 - 0.25, 0.18, 0.25], [c.gone + 0.1, 1, 0.4]]);
    setT("leaf", `translate(${D.x0} 0) scale(${dq.toFixed(3)} 1) translate(${-D.x0} 0)`);

    /* --- the bench --- */
    const stand = [0, 1, 2].map((i) => E(c.up - 0.2 + i * 0.07, c.up + 0.12 + i * 0.07, t, eb)), dinoUp = t >= c.flip && t < c.eto;
    ["dino", "tarik", "edin"].forEach((k, i) => {
      const SX = [62, 30, 0][i] * stand[i], BXi = BX[i] + SX;
      const u = stand[i], sit = lerp(62, 0, u), y0 = FY, dn = E(c.phones[i], c.phones[i] + 0.16, t), away = k === "dino" && dinoUp, nodT = t >= c.nod ? t - c.nod : -1, nod = nodT >= 0 && nodT < 1.1 ? 7 * Math.sin(nodT * 11 - i * 0.7) : 0;
      const mood = at(t, [[0, "stunned"], [s(3) - 0.2, k === "tarik" ? "stunnedO" : "stunned"], [s(4), "hopeful"], [c.stopA, "stunned"], [c.nod, "weigh"], [s(10), "stunnedO"], [c.arms, "hopeful"], [c.up, k === "edin" ? "smile" : "grin"], [s(19), "smile"]]);
      const check = k === "dino" ? tw(t, [[0, 0], [c.nod + 0.35, 1, 0.2], [s(10) + 0.5, 0]]) : 0, elb = k === "dino" ? tw(t, [[0, 0], [s(3), 0]]) : 0;
      const lk = check > 0.5 ? -9 : k === "dino" && elb > 0.1 ? 7 : 8;
      const stt = { x: SX, lookY: check > 0.5 ? -4 : 0, on: !away && !(k === "edin" && t >= c.flip && t < c.ots3), sit, noLegs: u < 0.5, head: sway(i * 2, 2) + (check ? -6 * check : 3) + (k === "tarik" ? talk("l3", 3) : 0) + (k === "dino" ? talk("l18", 3) : 0), headY: nod, look: lk, faceX: lk * 0.8, mood, blink: bk(k), lean: lerp(2, 0, u) + (k === "dino" ? 5 * elb - 4 * check : 0), bob: br(i) + (u > 0.9 ? 4 * Math.abs(Math.sin(t * 10 + i)) : 0), armL: 0 };
      pose(k, stt); { const q = byId(k).querySelector(".armsDown"); if (q) q.setAttribute("opacity", 0); }
      if (!stt.on && !away) { [`bL${i}`, `bR${i}`].forEach((q) => setO(q, 0)); setO(`bph${i}`, 0); setO(`lap${i}`, 0); return; }
      setO(`lap${i}`, u < 0.5 && !away ? 1 : 0);
      const A0 = shoulder(BX[i], y0, 1, stt, 0), A1 = shoulder(BX[i], y0, 1, stt, 1), clap = u > 0.6, cl = 11 + 13 * Math.abs(Math.sin(t * 13 + i * 1.1));
      let HL = [BXi - 22, lerp(492, 552, dn)], HR = [BXi + 22, lerp(492, 552, dn)];
      if (clap) { HL = [BXi - cl, 452 + sit]; HR = [BXi + cl, 452 + sit]; }
      if (k === "dino") { HL = [lerp(HL[0], BX[0] - 60, check), lerp(HL[1], 330 + 5 * Math.sin(t * 14), check)]; HR = [lerp(HR[0], BX[0] + 92, elb), lerp(HR[1], 500, elb)]; }
      drawArm(`bL${i}`, A0, HL, 0, { need: lerp(126, 165, check), sleeve: 0.75, off: away, down: check < 0.45 }); drawArm(`bR${i}`, A1, HR, 1, { need: 126, sleeve: 0.75, off: away, down: true });
      setO(`bph${i}`, clap || away ? 0 : 1); setT(`bph${i}`, `translate(${BX[i]} ${f1(lerp(470, 560, dn))}) rotate(${f1(lerp(0, 84, dn))}) scale(1 ${f1(lerp(1, 0.8, dn))})`);
      if (k === "dino") pose("dinoM", Object.assign({}, stt, { x: -12, flip: true, sit: 62, on: !away && u < 0.1, look: check > 0.5 ? -8 : 6, faceX: check > 0.5 ? -6 : 4, lookY: check > 0.5 ? 3 : 0 }));
    });

    /* --- Dino leans in with his own phone (line 12 → 13) --- */
    const dx = lerp(-460, -334, E(c.flip + 0.1, c.flip + 0.5, t)), dyy = -8, ots = false;
    pose("dinoF", { x: dx, y: dyy, head: -7 + sway(3, 2), look: ots ? -8 : 5, lookY: ots ? 2 : 6, faceX: ots ? -6 : 3, mood: ots ? "hopeful" : "stunned", blink: bk("dinoF"), lean: ots ? -8 : 5, bob: br(0.2) });
    { const q = byId("dinoF").querySelector(".armsDown"); if (q) q.setAttribute("opacity", 0); }
    const dS = shoulder(dx, FY + dyy, 1, { lean: ots ? -8 : 5 }, 1), dH = [dx + (ots ? 24 : 20), 480 + dyy]; drawArm("dR", dS, dH, 1, { need: 128, sleeve: 0.75, down: true }); setT("dPh", `translate(${f1(dH[0] - 6)} ${f1(dH[1] - 28)}) rotate(6)`);

    /* --- the held phones --- */
    const o1 = t >= c.ots1 && t < c.take, o2 = t >= c.ots2 && t < c.flip;
    const bob2 = 5 * Math.sin(t * 1.9);
    { const q = eo(clamp((t - c.ots1) / 0.3)), z = E(c.ots1 + 0.1, c.ots1 + 0.5, t); rig(rK, o1, 590, lerp(1640, 1400, q) + bob2 + 90 * z, lerp(1.25, 1.6, z), lerp(-7, -2, q)); }
    if (o1) HomeApp.pose("pk", { sw: (() => { const v = sweep(t, c.str1, 0.75); return v == null ? null : [0, v]; })() });
    { const u = eo(clamp((t - c.ots2) / 0.26)); rig(rO, o2, 570, 1500 + (1 - u) * 160 + bob2, 1.65, 2 + 2 * (1 - u)); }
    if (o2) HomeApp.pose("po", { sw: (() => { const v = sweep(t, c.str2, 0.85); return v == null ? null : [1, v]; })() });
    poseClock("shc", CLK[0], CLK[1], Z.clock + t / 60);
  }
  const w20 = W.T.lines.l20.words ? c.push : c.push;

  const hp = (x, dy = 0, Zl = 1000) => () => ({ x, y: 226 + dy, Zl });
  const B = (id, who, cx, top, ...lines) => ({ a: LS(id) - 0.03, b: LE(id) + 0.06, who, cx, top, lines });
  const bubbles = [
    Object.assign(B("l1", "onaDoor", 330, null, "Ti nisi vjeran", "NIKOME!"), { a: -1 }),
    Object.assign(B("l2", "ona", 330, null, "Ni meni, ni Ameli,", "ni Sari!"), { b: s(3) - 0.1 }),
    Object.assign(B("l3", "tarik", 560, null, "Ima i Sara?!"), { b: s(4) - 0.04 }),
    B("l4", "emir", 560, null, "Ljubavi, usred", "šišanja sam!"),
    B("l5", "kenan", 420, null, "Meni jeste."), B("l6", "ona", 620, null, "Molim?!"),
    Object.assign(B("l7", "kenan", 610, null, "Pet termina."), { b: c.ots1 }), Object.assign(B("l7", "kenanF", 370, 200, "Nijednom nije", "otišao kod drugog."), { a: c.ots1 + 0.04, b: c.take }),
    B("l8", "ona", 620, null, "A otkud ti znaš?"), Object.assign(B("l9", "kenan", 640, null, "Vidi se po kosi."), { a: LS("l9") + 0.06, b: c.nod, follow: 1 }),
    Object.assign(B("l10", "ona", 470, null, "Pet puta kod njega,", "a meni ni na rođendan!"), { a: s(10) + 0.16 }),
    Object.assign(B("l11", "ona", 620, null, "I šta sad imaš od tog?!"), { b: c.ots2 }), B("l12", "kenanF", 450, 200, "Šesto šišanje", "besplatno."),
    Object.assign(B("l13", "ona", 620, null, "A ko to broji?"), { b: c.ots3 }), Object.assign(B("l14", "kenan", 470, null, "Chairo."), { b: c.ja - 0.03 }), Object.assign(B("l14", "kenan", 470, null, "Ja samo šišam."), { a: c.ja, follow: 1 }),
    B("l15", "emir", 620, null, "Sa Sarom sam", "otkazao!"), Object.assign(B("l16", "kenan", 560, null, "Otkazani se", "ne broje."), { b: c.eto - 0.02, follow: 1 }),
    Object.assign(B("l17", "ona", 560, null, "Fuj, gadiš mi se."), { follow: 1 }), Object.assign(B("l18", "dino", 330, null, "Svaka čast!"), { a: c.backB, b: c.up + 1.02, follow: 1 }),
    B("l19", "emir", 480, null, "Je l' i dalje", "besplatno?"), Object.assign(B("l20", "kenan", 610, null, "Jeste."), { b: c.nju - 0.02, follow: 1 }), Object.assign(B("l20", "kenan", 540, null, "Nju si izgubio,", "pečate nisi."), { a: c.nju, b: c.push + 0.1 }),
  ];
  return {
    sets: [["shop", {}, "shop"]], shot, pose: { shop: people }, bubbles, sharp: [[0, 99]], init: mountPhones,
    heads: { ona: (t) => ({ x: OX + walkIn(t).dx, y: 240, Zl: walkIn(t).Z }), onaDoor: (t) => ({ x: OX + walkIn(t).dx, y: 240, Zl: walkIn(t).Z }), emir: hp(-16, 54), kenan: hp(KX), kenanF: () => ({ x: KX - 74, y: 318, Zl: 985 }), tarik: hp(BX[1], 62, BZ), dino: (t) => ({ x: BX[0] + 62 * E(c.up - 0.2, c.up + 0.12, t, eb), y: 226 + 62 * (1 - E(c.up - 0.2, c.up + 0.12, t, eb)), Zl: BZ }) },
  };
};
