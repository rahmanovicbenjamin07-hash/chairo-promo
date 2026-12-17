/* episodes/anketa.js: "Anketa" (owner-approved script, NARACIJA.md).
   Part 1 (node + browser): lines, cues, music stop, sfx.  Part 2 (browser): Z.picture: two sets, one camera track, every pose a pure function of t.
   World: feet on y 640 at Z 1000. Street: each client on his own stretch of one street. Shop: chair + Faruk x 0, Kenan x 205, the bench x -520 (Z 1230).
   The reporter is always off the RIGHT edge: her arm + microphone are one screen-space layer (#mic) over both sets. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "rep", gap: 0.08, say: "Kako zakazuješ šišanje?" },
    { id: "l2", who: "mirza", gap: 0.06, duck: -5, fadeUnder: { word: "odgovori", off: 0.3, db: 7, len: 0.1 }, say: "Samo mu pišem. Odmah odgovori." },
    { id: "l3", who: "rep", gap: 0.32, say: "Odmah odgovoriš?" },
    { id: "l4", who: "kenan", gap: 0.1, say: "Ovo je od jutros. Odgovaram do ponoći." },
    { id: "l5", who: "rep", gap: 0.2, say: "Kako zakazuješ?" },
    { id: "l6", who: "dino", gap: 0.06, say: "Nazovem ga. Uvijek se javi." },
    { id: "l7", who: "rep", gap: 0.3, say: "Uvijek se javiš?" },
    { id: "l8", who: "kenan", gap: 0.08, squeeze: { thr: -48, tail: 0.08 }, fadeUnder: { word: "javim", off: 0.28, db: 7, len: 0.1 }, say: "Evo ga opet. Zove dok se ne javim." },
    { id: "l9", who: "rep", gap: 0.2, say: "Kako zakazuješ?" },
    { id: "l10", who: "tarik", gap: 0.06, say: "Samo svratim. Uvijek ima mjesta." },
    { id: "l11", who: "rep", gap: 0.16, say: "Ima li mjesta?" },
    { id: "l12a", who: "b1", gap: 0.26, db: 0, pan: -0.15, say: "Samo sam svratio." },
    { id: "l12b", who: "b2", gap: -0.1, db: 0, pan: 0.1, say: "I ja." },
    { id: "l12c", who: "b3", gap: -0.06, db: 0, pan: 0.2, say: "I ja, brate!", speak: "I ja brate!" },
    { id: "l13", who: "kenan", gap: 0.22, squeeze: { maxPause: 0.2, keep: 0.18 }, say: "Ima. Stojećih." },
    { id: "l14", who: "rep", gap: 0.2, say: "Kako zakazuješ?" },
    { id: "l15", who: "edin", gap: 0.08, say: "Na Chairu. Petak, pet sati.", speak: "Na Čeiru. Petak, pet sati." },
    { id: "l16", who: "rep", gap: 0.28, say: "A šta kaže frizer?" },
    { id: "l17", who: "edin", gap: 0.12, say: "Ništa. Zakazano je." },
    { id: "l18", who: "rep", gap: 0.3, say: "Edin, petak u pet?" },
    { id: "l19", who: "kenan", gap: 0.12, say: "Koji je to?" },
    { id: "l20", who: "kenan", gap: 0.28, say: "A, on se sam upisao." },
    { id: "l21", who: "kenan", gap: 0.5, say: "Nismo se još čuli." },
    { id: "l22", who: "rep", gap: 0.25, say: "Frizeru, je l' istu muku mučiš?", speak: "Frizeru, jel istu muku mučiš?" },
    { id: "cta", who: "rep", gap: 0.2, duck: -4, say: "Napiši FRIZER u komentar i šaljemo ti Chairo besplatno!", speak: "Napiši frizer u komentar i šaljemo ti Čeiro besplatno!" },
  ],
  music: Object.assign({}, window.Z.music, { edit: { stops: [["stopA", "backA"]], endFade: "mend", endFadeLen: 1.9, endGain: 0.3 } }),
  cues: (L) => {
    const c = {}, s = (i) => L.s(`l${i}`), e = (i) => L.e(`l${i}`), w = (i, x) => L.w(`l${i}`, x);
    c.open = 0;
    /* scene cuts: sh = into the shop, st = onto the street. The event that lands on Kenan starts ON the cut, the question right after it */
    c.sh1 = s(3) - 0.16; c.st2 = s(5) - 0.12; c.sh2 = s(7) - 0.22; c.st3 = s(9) - 0.12; c.sh3 = s(11) - 0.1; c.st4 = s(14) - 0.12; c.sh4 = s(18) - 0.24;
    c.keys = [0.14, 0.5, 0.86, 1.22].concat([w(2, "Samo") + 0.05, w(2, "mu") + 0.12]); c.send = w(2, "pišem") + 0.22;   // Mirza types, then sends
    c.buz1 = c.sh1; c.die1 = c.sh1 + 0.34; c.ph1 = s(4) - 0.2; c.b41 = e(4) - 1.02; c.b42 = e(4) - 0.4;
    c.dials = [c.st2 + 0.02, s(6) - 0.02, w(6, "Uvijek") - 0.3];
    c.ring1 = c.sh2; c.die2 = c.sh2 + 0.3; c.rstop = w(8, "Zove") - 0.5; c.ring2 = w(8, "Zove") - 0.04; c.ring2e = c.st3;
    c.wing = c.st3 + 0.04; c.shrug = w(10, "Uvijek") - 0.05;
    c.point = s(11) + 0.2; c.pan = e(11) - 0.12; c.back = s(13) - 0.3; c.on3 = w(13, "Stojećih") + 0.5;
    c.phE = s(15) - 0.42; c.app = w(15, "Petak") - 0.03; c.tapZ = e(15) - 0.12;   // the phone comes up on Chairo's launch screen; the time step opens on "Petak"
    c.done = c.tapZ + 0.03; c.pocket = w(17, "Zakazano") - 0.05;
    c.chime = c.sh4 + 0.02; c.die4 = s(19) - 0.08; c.ph4 = s(20) - 0.38; c.str = w(20, "on");
    c.stopA = e(20) + 0.02; c.dn4 = e(20) + 0.02; c.on5 = c.dn4 + 0.42; c.fall = c.on5 + 0.95; c.off5 = e(21) - 0.1;
    /* v5: line 22 belongs to the outro. The glass comes in 0.1 s after her first word; the mic, Mirza's message, Dino's call and the lowered clipper all start only once it is up */
    c.backA = s(22) - 0.06; c.cta = s(22) + 0.1; c.ask = L.s("cta") + 0.02; c.free = L.w("cta", "šaljemo") - 0.1; c.low = c.cta + 0.32;
    c.swing = c.cta + 0.4; c.swingE = c.swing + 0.95; c.msg5 = c.cta + 0.7; c.bz5 = [c.msg5, c.msg5 + 0.9]; c.ring5 = c.ask - 0.1; c.ringE = L.e("cta") + 0.15;
    c.filmEnd = L.e("cta") + 0.8; c.mend = c.filmEnd - 2.13; c.brand = c.filmEnd; c.endCard = c.cta;
    return c;
  },
  /* [cue, file, offset, volume, peak, maxDur] */
  fxFloorDb: -31,
  sfx: [
    ["send", "whoosh-short.mp3", 0.12, 0.26, 0.09], ["buz1", "buzz-0.42.wav", 0, 0.75, 0], ["sh1", "clipper-on.wav", 0, 0.14, 0, 0.36], ["die1", "clipper-die.wav", 0, 0.2, 0, 0.5],
    ["b41", "buzz-0.25.wav", 0, 0.4, 0], ["b42", "buzz-0.25.wav", 0, 0.4, 0],
    ["ring1", "ring.wav", 0, 0.34, 0, "rstop"], ["die2", "clipper-die.wav", 0, 0.16, 0, 0.5], ["ring2", "ring.wav", 0, 0.2, 0, "ring2e"],
    ["wing", "flap-light.wav", 0, 0.3, 0, 1.0], ["shrug", "assets/sfx/dl/cloth.mp3", 0, 1.6, 0, 0.6],
    ["point", "flip-a.mp3", 0, 0.4, 0, 0.5], ["pan", "whoosh-short.mp3", 0, 0.16, 0], ["on3", "clipper-on.wav", 0, 0.1, 0, 0.9],
    ["phE", "assets/sfx/dl/cloth.mp3", 0, 1.4, 0, 0.5], ["tapZ", "click-soft.mp3", 0, 0.5, 0.05], ["done", "haptic.wav", 0.06, 0.3, 0], ["pocket", "assets/sfx/dl/cloth.mp3", 0, 1.6, 0, 0.6], ["dn4", "assets/sfx/dl/cloth.mp3", 0, 1.2, 0, 0.5],
    ["sh4", "clipper-on.wav", 0, 0.08, 0, "die4"], ["die4", "clipper-die.wav", 0, 0.14, 0, 0.4], ["chime", "chime-tight.wav", 0, 0.7, 0.02], ["ph4", "assets/sfx/dl/cloth.mp3", 0, 1.2, 0, 0.5],
    ["on5", "clipper-on.wav", 0, 0.2, 0, 1.0], ["ring5", "ring.wav", 0, 0.09, 0, "ringE"], ["swing", "whoosh-short.mp3", 0.15, 0.1, 0.09],
  ],
  ambience: [["street-amb.wav", "open", "sh1", 0.1], ["street-amb.wav", "st2", "sh2", 0.1], ["street-amb.wav", "st3", "sh3", 0.1], ["street-amb.wav", "st4", "sh4", 0.1], ["shop-ambience.mp3", "stopA", "backA", 0.9]],
  sfxLists: [["keys", "key-press.mp3", 0.35, 0.075], ["dials", "dial-425.wav", 0.55, 0.0], ["bz5", "buzz-0.42.wav", 0.2, 0.0]],
});

window.Z.picture = function (W) {
  const { c, LS, LE, E, eo, eb, e3, clamp, lerp, f1, setA, setT, setO, cam, mixC, zArm, drawArm, shoulder, svgAt, rect, circ, ell, path, line, txt, planks, INK, GOLD, CHROME, CHROME2, byId } = W;
  const S = P2.SKIN, LOOK = window.CAST.LOOK, Z = W.Z, FY = 640, SIT = 70, KX = 205, s = (i) => LS(`l${i}`), e = (i) => LE(`l${i}`);
  const at = (t, arr) => { let v = arr[0][1]; for (const [a, q] of arr) if (t >= a) v = q; return v; };            // a step track (moods)
  const soft = (x) => 0.5 - 0.5 * Math.cos(Math.PI * x);   // the ease of every arm move: no sudden fast middle
  const tw = (t, arr, d = 0.22, f) => { let v = arr[0][1]; for (let i = 1; i < arr.length; i++) { const [a, q, dd] = arr[i]; v = lerp(v, q, E(a, a + (dd || d), t, f)); } return v; };   // an eased track
  const pose = (id, st) => { const el = byId(id); if (el) P2.pose(el, st); };
  const G = (id, body) => `<g id="${id}">${body}</g>`;
  const noArms = (id) => ["armL", "armR"].forEach((a) => { const q = byId(id).querySelector("." + a); if (q) q.setAttribute("opacity", 0); });

  /* ================= props ================= */
  const LEATHER = "#B4533C", LEATH2 = "#96412E";
  const chairBack = rect(-156, 376, 312, 218, LEATHER, 44) + rect(-128, 398, 256, 174, LEATH2, 32);
  const chairFront = rect(-160, 564, 320, 50, LEATHER, 22) + rect(-160, 596, 320, 18, LEATH2, 8) + rect(-194, 492, 46, 106, LEATHER, 18) + rect(148, 492, 46, 106, LEATHER, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10) + rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME);
  const cape = (() => { const y = FY - 432 + SIT; return `<path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="#B7D3E6"/><path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="#2B3036"/>`; })();
  const shins = (x, col, y0 = 552) => [-1, 1].map((sx) => { const x0 = x + (sx < 0 ? -36 : 6); return rect(x0, y0, 30, 84, col, 12) + ell(x0 + 15 + sx * 4, y0 + 86, 21, 10, "#1c1c1c"); }).join("");
  const clipperG = rect(-13, -20, 26, 84, "#23262B", 10) + rect(-13, 10, 26, 8, GOLD) + rect(-15, -34, 30, 18, CHROME, 4) + [-11, -5, 1, 7].map((x) => rect(x, -42, 4, 10, CHROME2)).join("");
  const combG = rect(-92, -6, 100, 10, "#23262B", 4) + Array.from({ length: 13 }, (_, i) => rect(-90 + i * 7.6, 2, 3.4, 16, "#23262B", 1)).join("");
  const phoneBack = rect(-23, -44, 46, 88, "#23262B", 11) + rect(-18, -39, 18, 22, "#15171A", 6) + circ(-9, -33, 4, "#4A5058") + circ(-9, -23, 4, "#4A5058");

  /* the arm that holds the phone: shoulder → elbow → wrist, drawn BEHIND the body, thicker towards the wrist because the hand comes at us.
     sl = the sleeve's share: < 1 a T-shirt (of the upper arm), 2 = a long sleeve with a cuff at the wrist */
  const bArm = (id, shirt, skin, sl) => `<g id="${id}" data-sl="${sl}" opacity="0"><path class="u" fill="none" stroke="${sl < 1 ? skin : shirt}" stroke-width="${sl < 1 ? 24 : 30}" stroke-linecap="round"/><path class="f" fill="${skin}"/><path class="s" fill="${shirt}"/><path class="k" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="3.5" stroke-linecap="round"/><path class="t" fill="none" stroke="${shirt}" stroke-width="31" stroke-linecap="round"/></g>`;
  const taper = (A, a, B, b) => { const dx = B[0] - A[0], dy = B[1] - A[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, P = (C, r, q) => `${f1(C[0] + nx * r * q)} ${f1(C[1] + ny * r * q)}`; return `M${P(A, a, 1)} L${P(B, b, 1)} A${f1(b)} ${f1(b)} 0 0 0 ${P(B, b, -1)} L${P(A, a, -1)} A${f1(a)} ${f1(a)} 0 0 0 ${P(A, a, 1)}Z`; };
  const poseB = (id, A, El, Wr, r) => { W.ARMS[id] = { S: A, E: El, H: Wr, side: id === "kB" ? 1 : -1 }; const g = byId(id), long = +g.dataset.sl > 1, q = (k, v) => g.querySelector(k).setAttribute("d", v), m = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
    q(".u", `M${f1(A[0])} ${f1(A[1])} L${f1(El[0])} ${f1(El[1])}`); q(".f", taper(El, 12, Wr, r));
    if (long) { const C = m(El, Wr, 0.62), rc = lerp(15, r + 4, 0.62), dx = Wr[0] - El[0], dy = Wr[1] - El[1], d = Math.hypot(dx, dy) || 1; q(".s", taper(El, 15, C, rc)); q(".k", ""); q(".t", `M${f1(A[0])} ${f1(A[1])} L${f1(El[0])} ${f1(El[1])}`); void dx; void dy; void d; }
    else { q(".s", ""); q(".k", ""); const C = m(A, El, +g.dataset.sl); q(".t", `M${f1(A[0])} ${f1(A[1])} L${f1(C[0])} ${f1(C[1])}`); } };

  /* ================= the shop ================= */
  const WZ = 1300, BZ = 1230, BC = -880, WX = BC + 520, KW = -215, WALL = "#EADCBF", CNT = 358;
  function wall() {
    let q = rect(-2400, -2400, 5000, 3800, WALL);
    for (let x = -2400; x < 2600; x += 120) q += rect(x, -2400, 40, 3040, "rgba(255,255,255,.22)");
    q += rect(-92, -254, 464, 92, INK, 20) + txt(140, -192, 46, GOLD, "BRKO BARBER", 'letter-spacing="3"');
    q += rect(-60, 40, 400, 330, "#CFC6B4", 26) + rect(-42, 58, 364, 294, "#DCE8EC", 18) + path("M0 84 L90 84 L0 250Z", "rgba(255,255,255,.55)");
    q += rect(-90, 400, 460, 24, "#5E3E26", 8) + [[-60, "#2E6F8E", 60], [-28, "#E7C266", 44], [4, "#C8343B", 54], [270, "#3FA37A", 62], [304, "#F7F3E8", 46], [334, "#7C5EA6", 56]].map(([x, col, h]) => rect(x, 400 - h, 24, h, col, 6) + rect(x + 7, 400 - h - 12, 10, 14, INK, 3)).join("");
    q += rect(760, 60, 250, 210, INK, 16) + txt(885, 112, 29, GOLD, "CJENOVNIK") + [["Šišanje", "15 KM"], ["Brada", "10 KM"]].map(([a, b], i) => `<text x="782" y="${170 + i * 52}" font-family="Plus Jakarta Sans" font-weight="700" font-size="24" fill="#FBF8F0">${a}</text><text x="990" y="${170 + i * 52}" font-family="Plus Jakarta Sans" font-weight="800" font-size="24" fill="${GOLD}" text-anchor="end">${b}</text>`).join("");
    /* over the bench: the shop window (the street outside), two framed cuts left of it */
    q += `<g transform="translate(${WX} 0)">` + rect(-800, -190, 470, 330, "#5E3E26", 10) + rect(-782, -172, 434, 294, "#CFE3EE") + rect(-782, -20, 180, 142, "#D9B08A") + rect(-602, -70, 140, 192, "#B9C4B0") + rect(-462, 0, 114, 122, "#D8C49A") + [[-760, 10], [-700, 10], [-580, -40], [-520, -40], [-440, 30], [-400, 30]].map(([x, y]) => rect(x, y, 34, 46, "#8FA9BC", 3)).join("") + rect(-572, -172, 14, 294, "#5E3E26") + path("M-782 -172 H-660 L-782 20Z", "rgba(255,255,255,.35)");
    for (const [x, col] of [[-1010, "#B7D3E6"], [-890, "#F2D6A2"]]) q += rect(x - 46, 0, 92, 116, "#5E3E26", 6) + rect(x - 38, 8, 76, 100, col, 4) + circ(x, 58, 22, "#E4AE84") + path(`M${x - 23} 60 Q${x - 26} 28 ${x} 28 Q${x + 26} 28 ${x + 23} 60 Q${x} 42 ${x - 23} 60Z`, "#2A1D15") + path(`M${x - 30} 108 Q${x - 28} 82 ${x} 82 Q${x + 28} 82 ${x + 30} 108Z`, "#2E5E7E");
    return q + "</g>";
  }
  const bench = rect(BC - 230, 572, 468, 26, "#9A6B43", 8) + rect(BC - 230, 590, 468, 12, "#7A5234", 4) + [-214, -4, 206].map((x) => rect(BC + x, 600, 16, 42, "#5E3E26", 3)).join("");
  const SITX = [-148, 0, 157], SX = [KW - 263, KW - 134], SZ = 1100, BK = ["b1", "b2", "b3"], SK = ["b4", "b5"];
  const lap = (i) => { const x = BC + SITX[i], col = LOOK[BK[i]].pants; return G(`lap${i}`, rect(x - 48, 556, 96, 34, col, 15) + [-1, 1].map((q) => rect(x + q * 24 - 15, 568, 30, 62, col, 11) + ell(x + q * 26, 634, 20, 9, "#1c1c1c")).join("")); };
  W.SET.shop = () => {
    const L = [], add = (z, html, on) => L.push({ Z: z, html, on });
    add(WZ, svgAt(-2400, -2400, 5000, 3800, wall() + planks(640, 1400, 640)));
    add(BZ + 4, svgAt(-1400, 0, 1400, 700, bench));
    add(BZ, BK.map((k, i) => P2.el(k, LOOK[k], BC + SITX[i], FY)).join("") + svgAt(-1400, 0, 1400, 700, BK.map((k, i) => lap(i) + zArm(`bL${i}`, LOOK[k].shirt, LOOK[k].skin, 28) + zArm(`bR${i}`, LOOK[k].shirt, LOOK[k].skin, 28)).join("")), (t) => t > c.sh3 - 0.1 && t < c.st4 + 0.1);
    add(SZ, SK.map((k, i) => P2.el(k, LOOK[k], SX[i], FY)).join("") + svgAt(-800, 0, 800, 700, zArm("sH", LOOK.b4.shirt, LOOK.b4.skin, 30)), (t) => t > c.sh3 - 0.1 && t < c.st4 + 0.1);   // the two standing men: at the end of the bench, next to where Kenan says his line
    /* the counter on Kenan's other side; in scene 2 (and at the end) his phone stands on it in a little stand */
    add(1030, svgAt(300, 200, 700, 800, rect(263, 474, 595, 190, "#8A5E3A", 8) + rect(251, 456, 619, 24, "#5E3E26", 8) + [[285, 0], [461, 0], [637, 0]].map(([x]) => rect(x, 500, 160, 140, "#7A5234", 6) + rect(x + 68, 516, 24, 8, GOLD, 4)).join("")) + `<div id="standP"></div>` + svgAt(300, 200, 400, 400, G("standF", rect(CNT - 46, 444, 92, 14, "#3A3F45", 6) + rect(CNT - 30, 436, 60, 12, "#4A5058", 5))));
    add(1010, svgAt(-300, 200, 600, 600, chairBack));
    add(1000, P2.el("faruk", LOOK.faruk, 0, FY) + svgAt(-400, 0, 800, 900, shins(0, "#2E3A5C") + chairFront + G("capeW", cape) + [0, 1, 2].map((i) => `<path id="tuft${i}" d="M-15 2 Q-12 -9 2 -8 Q14 -6 15 3 Q4 -1 -3 6 Q-10 8 -15 2Z" fill="#3A2716" opacity="0"/>`).join("")));
    add(985, P2.el("ken", LOOK.kenan, KX, FY) + svgAt(-400, 0, 1200, 900, G("kTool", clipperG) + G("kComb", combG) + bArm("kB", LOOK.kenan.shirt, S.b, 0.72)) + `<div id="kenP"></div>` + svgAt(-400, 0, 1200, 900, zArm("kL", LOOK.kenan.shirt, S.b, 30)));
    return L;
  };

  /* ================= the street: one row of flat fronts, each client on his own stretch ================= */
  const PX = { mirza: 0, dino: 1000, tarik: 2000, edin: 3000 }, FZ = 1350;
  const win = (x, y, w, h, fr = "#F4EEE2") => rect(x - 8, y - 8, w + 16, h + 16, fr, 5) + rect(x, y, w, h, "#7C97AB", 2) + path(`M${x} ${y} H${x + w * 0.6} L${x} ${y + h * 0.7}Z`, "rgba(255,255,255,.2)") + rect(x + w / 2 - 3, y, 6, h, fr) + rect(x - 14, y + h + 8, w + 28, 12, "rgba(0,0,0,.14)", 3);
  const awning = (x, y, w, a, b) => { const n = Math.round(w / 52), u = w / n; let q = ""; for (let i = 0; i < n; i++) q += path(`M${f1(x + i * u)} ${y} H${f1(x + (i + 1) * u)} V${y + 64} Q${f1(x + (i + 0.5) * u)} ${y + 92} ${f1(x + i * u)} ${y + 64}Z`, i % 2 ? a : b); return q + rect(x - 8, y - 12, w + 16, 16, "#3A3F45", 5); };
  const front = (x, col, trim, aw, kind) => { let q = rect(x, -900, 800, 1540, col) + rect(x, -56, 800, 22, trim) + rect(x, -900, 18, 1540, "rgba(0,0,0,.08)");
    for (const wx of [90, 330, 570]) q += win(x + wx, -340, 130, 210) + win(x + wx, -700, 130, 210);
    if (kind === "shop") q += rect(x + 60, 120, 430, 380, "#3A3F45", 8) + rect(x + 76, 136, 398, 340, "#9DB6C4", 4) + path(`M${x + 76} 136 H${x + 300} L${x + 76} 400Z`, "rgba(255,255,255,.25)") + [[110, 120, "#E7C266"], [210, 160, "#B0485A"], [310, 110, "#5E8C8A"], [390, 140, "#F2EFE6"]].map(([a, h, f]) => rect(x + a, 476 - h, 64, h, f, 8)).join("") + rect(x + 560, 130, 180, 510, "#5E3E26", 6) + rect(x + 582, 156, 136, 300, "#9DB6C4", 4) + circ(x + 716, 500, 8, GOLD) + awning(x + 40, 60, 720, ...aw);
    else q += win(x + 70, 150, 200, 260) + rect(x + 330, 90, 190, 550, trim, 8) + rect(x + 350, 120, 150, 520, "#4A5A66", 4) + rect(x + 350, 120, 150, 120, "#9DB6C4", 4) + rect(x + 421, 120, 8, 520, "rgba(0,0,0,.25)") + circ(x + 440, 420, 7, GOLD) + win(x + 570, 150, 150, 260) + rect(x, 560, 800, 80, "rgba(0,0,0,.1)");
    return q; };
  const tree = (x) => rect(x - 13, 250, 26, 395, "#7A5C44", 8) + `<g fill="#B9853C">${[[0, 150, 96], [-78, 200, 66], [80, 206, 64], [-40, 80, 70], [48, 86, 68]].map(([a, y, r]) => circ(x + a, y, r, "#B9853C")).join("")}</g>` + [[-30, 120, 34], [44, 180, 30], [-66, 206, 24]].map(([a, y, r]) => circ(x + a, y, r, "rgba(255,255,255,.12)")).join("") + ell(x, 648, 46, 10, "rgba(0,0,0,.16)");
  const lamp = (x) => rect(x - 7, -60, 14, 705, "#3A3F45", 5) + rect(x - 14, 600, 28, 46, "#3A3F45", 6) + path(`M${x - 34} -60 H${x + 34} L${x + 22} -130 H${x - 22}Z`, "#F6E3A8") + rect(x - 26, -142, 52, 16, "#3A3F45", 6) + rect(x - 38, -64, 76, 10, "#3A3F45", 4);
  const pigeon = (id) => `<g id="${id}">${ell(0, 0, 17, 10, "#8E97A6")}${circ(15, -9, 7, "#6E7888")}${path("M21 -9 L29 -7 L21 -5Z", "#E7C266")}${circ(17, -11, 1.8, INK)}<path class="wg" d="M-8 -3 Q-4 -30 14 -28 Q10 -8 6 0Z" fill="#B9C1CC"/>${path("M-14 -2 L-34 -5 L-33 5 L-13 5Z", "#6E7888")}</g>`;
  const ground = () => { let q = rect(-900, 640, 5000, 1000, "#B9B2A6") + rect(-900, 640, 5000, 10, "rgba(0,0,0,.16)"); const vy = -420, Xq = (xb, y, vx) => vx + (xb - vx) * (y - vy) / (640 - vy);
    for (let i = -8; i < 40; i++) { const xb = i * 105, vx = Math.round(xb / 1000) * 1000; q += line(`M${f1(Xq(xb, 650, vx))} 650 L${f1(Xq(xb, 1400, vx))} 1400`, "#A39B8E", 3); } for (const y of [690, 752, 836, 950, 1100]) q += line(`M-900 ${y} H4100`, "#A39B8E", 3); return q; };
  W.SET.street = () => [
    { Z: FZ, html: svgAt(-900, -900, 5000, 2500, front(-900, "#C9B79B", "#A88F6C", 0, "house") + front(-400, "#8FB0A9", "#5E8580", ["#F2EFE6", "#2E6F8E"], "shop") + front(600, "#D8A878", "#A8744A", 0, "house") + front(1400, "#C7A7A0", "#94665E", 0, "house") + front(1600, "#A9B79C", "#74866A", ["#F2EFE6", "#4E8F6E"], "shop") + front(2400, "#D9C48E", "#AD935A", 0, "house") + front(2600, "#93A9C4", "#5E7694", ["#F2EFE6", "#B0485A"], "shop") + front(3400, "#CDB49A", "#9C7E5E", 0, "house") + ground()) },
    { Z: 1170, html: svgAt(-600, -300, 4600, 1000, tree(330) + lamp(-190) + tree(1290) + lamp(1840) + tree(2310) + lamp(3250) + tree(2700)) },
    { Z: 1060, html: svgAt(1700, 0, 700, 700, pigeon("pg0") + pigeon("pg1")) },
    { Z: 1002, html: svgAt(2600, 0, 800, 900, bArm("eP", LOOK.edin.shirt, S.a, 2)) + `<div id="ediP"></div>` + P2.el("dino", LOOK.dino, PX.dino, FY) + P2.el("mirza", LOOK.mirza, PX.mirza, FY) + P2.el("tarik", LOOK.tarik, PX.tarik, FY) + P2.el("edin", LOOK.edin, PX.edin, FY) },
    { Z: 1000, html: svgAt(-400, 0, 800, 900, zArm("mA", LOOK.mirza.shirt, S.a, 30) + zArm("mB", LOOK.mirza.shirt, S.a, 30) + G("mPh", `<g transform="scale(1.12)">${phoneBack}</g>` + circ(-24, 30, 13, S.a) + line("M-27 22 L-12 12", S.a, 9) + line("M-28 34 L-12 26", S.a, 9)) + G("mTh", circ(0, 0, 13, S.a) + line("M2 -6 L-11 -15", S.a, 9) + line("M2 4 L-12 -1", S.a, 9))) + svgAt(1600, 0, 800, 900, zArm("tA", LOOK.tarik.shirt, S.c, 30) + zArm("tB", LOOK.tarik.shirt, S.c, 30) + G("tPk", path(`M${PX.tarik - 46} 478 Q${PX.tarik} 468 ${PX.tarik + 46} 478 L${PX.tarik + 58} 514 H${PX.tarik - 58}Z`, "#358E69") + line(`M${PX.tarik - 46} 478 L${PX.tarik - 57} 512 M${PX.tarik + 46} 478 L${PX.tarik + 57} 512`, "#2F8462", 4))) + svgAt(2600, 0, 800, 900, zArm("eB", LOOK.edin.shirt, S.a, 30)) },
  ];

  /* ================= the camera: [time, C, move duration (0 = hard cut), slow push to C2 until the next shot] ================= */
  const HY = 314;                                                                              // a standing head's centre (world y)
  const F = (X, k, sx, sy) => cam(X - (sx - 540) / k, HY - (sy - 960) / k, k), FK = (X, k, sx, sy) => cam(X - (sx - 540) / k, HY - (sy - 960) / k, k, 0, 985), CUT = 0;   // FK: Kenan's own depth
  const onBench = (x, y, k) => ({ x, y, z: BZ - 1000 / k, r: 0 });
  /* interview framing: from mid-thigh up; a slow push while they talk */
  const ST = (X, sx, sy, k) => [F(X, k, sx, sy), F(X, k + 0.3, sx, sy + 12)];
  const M_ = ST(0, 470, 745, 4.35), D_ = ST(PX.dino, 470, 880, 3.9), T_ = ST(PX.tarik, 470, 775, 4.3), E_ = ST(PX.edin, 625, 745, 4.3);
  const PHK = 3.2, PHX = 778, PHY = 900, KPK = 2.4, KPX = 308, KPY = 955, TWO = (k = 2.85) => cam(108, HY + (960 - 860) / k, k), CTR = (k, sy = 880) => cam(176, HY + (960 - sy) / k, k);   // the phone framing: his head right, the phone left of it
  const SH = [
    [-1, "street", M_[0], CUT, M_[1]],                                                         // 1-2 Mirza
    [c.sh1, "shop", TWO(2.85), CUT, TWO(2.92)],                                                  // 3 the cut: Kenan mid-fade, the buzz
    [c.ph1 - 0.05, "shop", FK(KX, KPK, KPX, KPY), 0.6, FK(KX, KPK + 0.02, KPX, KPY)],         // 4 Poruke
    [c.st2, "street", D_[0], CUT, D_[1]],                                                      // 5-6 Dino
    [c.sh2, "shop", CTR(2.38, 922), CUT, CTR(2.44, 922)],                                                // 7 the ring: Faruk, Kenan, the phone on the counter
    [s(8) - 0.12, "shop", FK(KX, 3.2, 318, 860), 0.5, FK(KX, 3.3, 310, 860)],                 // 8 the phone on the counter
    [c.st3, "street", T_[0], CUT, T_[1]],                                                      // 9-10 Tarik
    [c.sh3, "shop", TWO(2.85), CUT, TWO(2.9)],                                                 // 11 the comb
    [c.pan, "shop", onBench(BC - 6, 381, 2.1), 0.6, onBench(BC + 16, 381, 2.14)],             // 12 the bench, drifting on to the right …
    [c.back, "shop", FK(KW, 2.9, 815, 860), 0.5, FK(KW, 2.96, 820, 860)],                      // 13 … to the two standing men and Kenan: Ima. Stojećih.
    [c.st4, "street", E_[0], CUT, E_[0]],                                                      // 14 Edin, the phone already in his hand
    [c.phE, "street", F(PX.edin, PHK, PHX, PHY), 0.6, F(PX.edin, PHK + 0.03, PHX, PHY)],       // 15-16 the phone beside his head
    [c.pocket + 0.02, "street", F(PX.edin, 4.2, 620, 760), 0.6, F(PX.edin, 4.4, 620, 765)],    // 17 the phone is gone
    [c.sh4, "shop", TWO(2.85), CUT, TWO(2.92)],                                                  // 18-19 the chime, the shrug
    [c.ph4 - 0.05, "shop", FK(KX, KPK, KPX, KPY), 0.6, FK(KX, KPK + 0.02, KPX, KPY)],         // 20 Raspored
    [c.dn4, "shop", TWO(2.85), 0.55, TWO(2.92)],                                                 // 21 Faruk is done
    [c.swing, "shop", CTR(2.3, 800), 0.75, CTR(2.27, 800)],                                    // outro, behind the glass
  ];
  const shotAt = (i, t) => { const [a, , A, , B] = SH[i], b = i + 1 < SH.length ? SH[i + 1][0] : W.DUR; return mixC(A, B, clamp((t - Math.max(0, a)) / Math.max(0.1, b - Math.max(0, a)))); };
  function shot(t) {
    let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++;
    let C = shotAt(i, t); const [a, set, , d] = SH[i]; if (d && t < a + d) C = mixC(shotAt(i - 1, t), C, e3(clamp((t - a) / d)));
    return { s: set, C: W.drift(C, t, 0.3) };
  }

  /* ================= the phones: the proven hand rig + real-size screens, living in the world ================= */
  let rK, rE, rS; const SC = 0.372, WR = HandPhone.WR;
  function mountPhones() {
    const st = document.createElement("style"); st.textContent = AppS.css; document.head.appendChild(st);
    const mk = (pid, host, o, html, time) => { const R = HandPhone.grip(o), ph = IPhone.create(R.screenHost, { id: pid, time, battery: 64, glare: false }); ph.content.innerHTML = html; R.el.style.zIndex = 0; byId(host).appendChild(R.el); return R.el; };
    rK = mk("pk", "kenP", { skin: [S.b, "#CF9468"], mirror: true }, `<div id="pkM" style="position:absolute;inset:0">${AppS.poruke("pkm")}</div><div id="pkA" style="position:absolute;inset:0">${AppS.kenan("pka")}</div>`, "17:12");
    rE = mk("pe", "ediP", { skin: [S.a, "#E0AE86"] }, AppS.edin("ped"), "17:12");
    rS = document.createElement("div"); rS.style.cssText = "position:absolute;left:0;top:0;width:0;height:0"; const h = document.createElement("div"); h.style.cssText = "position:absolute;left:-195px;top:-422px;width:390px;height:844px"; rS.appendChild(h); byId("standP").appendChild(rS);
    IPhone.create(h, { id: "ps", time: "17:12", battery: 64, glare: false }).content.innerHTML = AppS.call("psc");
    buildMic(); const j = byId("msg"); j.style.transformOrigin = "0 0";
  }
  const wrist = (x, y, sc, deg) => { const a = deg * Math.PI / 180, wx = WR[0] * sc, wy = WR[1] * sc; return [x + wx * Math.cos(a) - wy * Math.sin(a), y + wx * Math.sin(a) + wy * Math.cos(a)]; };
  /* one phone, one continuous path: pocket (hidden behind the hip) ↔ low in the hand ↔ up beside the head. P = [x, y, scale, tilt, elbow x, elbow y], relative to the body */
  const PKT = [-14, 455, 0.125, 6, -82, 474], LOW = [-100, 430, 0.138, -5, -86, 470], UP = [-151, 302, SC, -2, -76, 524], mixP = (A, B, q) => A.map((v, i) => lerp(v, B[i], q));
  function holdPhone(el, arm, X, st, P, u, reach, t) {   // reach 0…1: the empty hand between its resting place and the pocket
    const on = u > 0.001, w0 = wrist(X + P[0], P[1], P[2], P[3]), rest = [X - 62, 516], w = on ? w0 : [lerp(rest[0], w0[0], reach), lerp(rest[1], w0[1], reach)], A = shoulder(X, FY, 1, st, 0);
    rig(el, on, X + P[0], P[1], P[2], P[3]); const dd = on ? 0 : 1 - reach, mE = [(A[0] + rest[0]) / 2 - 10, (A[1] + rest[1]) / 2 + 2];
    poseB(arm, A, [lerp(X + P[4], mE[0], dd), lerp(P[5], mE[1], dd)], w, lerp(14, 19.5, clamp((P[2] - 0.125) / (SC - 0.125)))); }
  /* v4: Kenan's free (viewer-right) hand takes the phone from its stand on the counter beside him, holds it up next to his head, and puts it back.
     re 0…1 = the empty hand: beside the hip → at the stand; pu 0…1 = the phone: stand → up */
  const KUP = [168, 240, 0.487, 1, 86, 530], KST = [CNT + 60 - KX, 328, 0.27, 0, 116, 470];
  const wristR = (P) => { const a = P[3] * Math.PI / 180, wx = -WR[0] * P[2], wy = WR[1] * P[2]; return [KX + P[0] + wx * Math.cos(a) - wy * Math.sin(a), P[1] + wx * Math.sin(a) + wy * Math.cos(a)]; };
  function kenPhone(st, hang, elH, re, pu, t) {
    const P = mixP(KST, KUP, pu); P[1] += br(t, 1, 0.8) * pu; P[3] += sway(t, 1, 0.4) * pu; const on = pu > 0.001, w = wristR(P), H = on ? w : [lerp(hang[0], w[0], re), lerp(hang[1], w[1], re)];
    rig(rK, on, KX + P[0], P[1], P[2], P[3]);
    poseB("kB", shoulder(KX, FY, 1, st, 1), on ? [KX + P[4], P[5]] : [lerp(elH[0], KX + P[4], re), lerp(elH[1], P[5], re)], H, lerp(14, 19.5 * P[2] / SC, on ? 1 : re * 0.4)); return H; }
  const rig = (el, on, x, y, sc, r) => { const v = on ? "visible" : "hidden"; if (el.style.visibility !== v) el.style.visibility = v; if (on) el.style.transform = `translate(${f1(x)}px,${f1(y)}px) rotate(${r.toFixed(2)}deg) scale(${sc.toFixed(4)})`; };
  const show = (id, on) => { const q = byId(id), v = on ? "visible" : "hidden"; if (q.style.visibility !== v) q.style.visibility = v; };

  /* ================= acting ================= */
  const br = (t, p, a = 1.6) => a * Math.sin(t * 2.1 + p), sway = (t, p, a = 1.2) => a * Math.sin(t * 1.3 + p);
  const talk = (t, id, a = 2.2) => (t >= LS(id) && t < LE(id) ? a * Math.sin((t - LS(id)) * 15) : 0);
  const bk = (t, arr) => (arr.some((a) => t >= a && t < a + 0.1) ? 1 : 0);

  function street(t) {
    const on = { mirza: t < c.sh1, dino: t >= c.st2 && t < c.sh2, tarik: t >= c.st3 && t < c.sh3, edin: t >= c.st4 && t < c.sh4 };
    /* --- Mirza: both hands on the phone, thumbs going; sends, then looks up, very sure of himself --- */
    if (on.mirza) {
      const ans = E(c.send + 0.06, c.send + 0.3, t), st = { x: 0, head: lerp(5, -4, ans) + sway(t, 1) + talk(t, "l2"), look: lerp(tw(t, [[0, 6], [0.75, -2], [s(2) + 0.4, 6]], 0.14), 7, ans), lookY: tw(t, [[0, -2], [0.5, 5], [s(2), -2], [s(2) + 0.45, 5], [c.send + 0.06, -2]], 0.14), faceX: 5, lean: lerp(2, -2, ans), bob: br(t, 1) + 5 * ans * Math.abs(Math.sin((t - c.send) * 5)) * (t < c.send + 0.7 ? 1 : 0), mood: at(t, [[0, "smile"], [s(2), "easy"], [c.send + 0.1, "proud"], [LS("l2") + 1.3, "grin"]]), blink: bk(t, [0.62, 2.75]) };
      pose("mirza", st); noArms("mirza");
      /* v4: both hands stay on the phone for the whole shot. Typing thumb; a small press = send; then head and phone come up together, one slow ease */
      const A0 = shoulder(0, FY, 1, st, 0), A1 = shoulder(0, FY, 1, st, 1), tap = Math.sin(t * 24) * (1 - E(c.send - 0.16, c.send - 0.1, t)), press = Math.sin(Math.PI * clamp((t - c.send + 0.1) / 0.24)), lift = E(c.send + 0.22, c.send + 0.92, t);
      const H = [lerp(-26, -40, lift), lerp(434, 426, lift) + 1.5 * press], rot = lerp(-4, -8, lift), a = (rot + 4) * Math.PI / 180, on = (x, y) => [H[0] + 2 + x * Math.cos(a) - y * Math.sin(a), H[1] - 26 + x * Math.sin(a) + y * Math.cos(a)];   // a point on the phone
      const HL = on(-24, 32), HR = on(25, 31 + 2 * tap - 3 * press);
      drawArm("mA", A0, HL, 0, { el: [lerp(-72, -74, lift), lerp(480, 470, lift)], sleeve: 0.78 }); drawArm("mB", A1, HR, 1, { el: [lerp(72, 74, lift), lerp(480, 470, lift)], sleeve: 0.78 });
      setT("mPh", `translate(${f1(H[0] + 2)} ${f1(H[1] - 26)}) rotate(${f1(rot)})`); setT("mTh", `translate(${f1(HR[0])} ${f1(HR[1])}) rotate(${f1(rot + 4 - 10 * press)})`); setO("mTh", 1);
    }
    ["mPh", "mA", "mB"].forEach((i) => setO(i, on.mirza ? 1 : 0)); if (!on.mirza) setO("mTh", 0); if (!on.mirza) pose("mirza", { on: false });
    /* --- Dino: the phone at his ear, pacing on the spot, waits for the tone --- */
    pose("dino", on.dino ? { ear: 1, x: 5 * Math.sin((t - c.st2) * 2.2), head: tw(t, [[0, 7], [s(6), -3], [c.dials[2], 5]]) + sway(t, 2) + talk(t, "l6"), look: tw(t, [[0, -5], [s(5) + 0.35, 7]], 0.14), lookY: -1, faceX: 4, lean: 2 * Math.sin((t - c.st2) * 2.2), bob: br(t, 2) + 4 * Math.abs(Math.sin((t - c.st2) * 5.2)), armR: tw(t, [[0, -4], [s(6), -26], [c.dials[2], -8], [c.dials[2] + 0.5, -30]], 0.3), mood: at(t, [[0, "blank"], [s(6), "easy"], [c.dials[2], "proud"]]), blink: bk(t, [s(5) + 0.3, s(6) + 0.75]) } : { on: false });
    /* --- Tarik: hands in the hoodie pocket, a shrug from the shoulders --- */
    if (on.tarik) {
      const sh = tw(t, [[0, 0], [c.shrug, 1, 0.26], [c.shrug + 0.62, 0.2, 0.4]]), st = { x: 0, head: tw(t, [[0, -5], [s(10), 3], [c.shrug, 11, 0.26], [c.shrug + 0.62, 4, 0.4]]) + sway(t, 1) + talk(t, "l10", 1.6), headY: 7 * sh, look: tw(t, [[0, -7], [s(9) + 0.3, 7]], 0.14), faceX: 4, lean: tw(t, [[0, -3], [s(10), 5, 0.3], [c.shrug - 0.1, -1, 0.3]], 0.5) + sway(t, 0), bob: br(t, 0) + 9 * sh, mood: at(t, [[0, "smile"], [s(10), "easy"], [c.shrug, "proud"]]), blink: bk(t, [s(9) + 0.25, s(10) + 0.7]) };
      pose("tarik", st); noArms("tarik"); const X = PX.tarik, A0 = shoulder(X, FY, 1, st, 0), A1 = shoulder(X, FY, 1, st, 1), up = 10 * sh;
      drawArm("tA", A0, [X - 36, 498 - up], 0, { need: 138, sleeve: 0.9 }); drawArm("tB", A1, [X + 36, 498 - up], 1, { need: 138, sleeve: 0.9 }); setT("tPk", `translate(${f1(st.lean * -1.5)} ${f1(-st.bob)}) rotate(${f1(st.lean)} ${X} 508)`);
    }
    ["tA", "tB", "tPk"].forEach((i) => setO(i, on.tarik ? 1 : 0)); if (!on.tarik) pose("tarik", { on: false });
    [0, 1].forEach((i) => { const u = clamp((t - c.wing - i * 0.07) / 1.3), g = byId(`pg${i}`), x0 = PX.tarik - 150 + i * 62; setT(`pg${i}`, `translate(${f1(x0 - 330 * u * u)} ${f1(632 - 620 * Math.pow(u, 1.15))}) scale(${i ? -1.25 : -1.4} 1.35)`); g.querySelector(".wg").setAttribute("transform", `rotate(${f1(u > 0 ? -50 * Math.abs(Math.sin(t * 26 + i)) : 12)} 0 -2) scale(1 ${f1(u > 0 ? 1.3 * Math.cos(t * 26 + i) : 0.5)})`); setO(`pg${i}`, on.tarik && u < 1 ? 1 : 0); });
    /* --- Edin: the phone comes up beside his head, the wheel stops on 17:00, one tap; then into the pocket --- */
    if (on.edin) {
      const X = PX.edin, up = E(c.phE, c.phE + 0.55, t), dn = E(c.pocket, c.pocket + 0.5, t), bk2 = E(c.pocket + 0.5, c.pocket + 0.68, t), st = { x: 0, head: tw(t, [[0, 3], [s(15), -4], [c.done + 0.1, 3], [s(17), -3], [s(17) + 0.3, 4], [c.pocket + 0.5, -2]]) + sway(t, 1, 1) + talk(t, "l15", 1.5) + talk(t, "l17", 1.5), look: tw(t, [[0, 7], [c.phE + 0.1, -7], [s(15) + 0.25, 7], [c.app + 0.1, -7], [c.done + 0.45, 7]], 0.14), lookY: tw(t, [[0, 0], [c.phE, 3], [s(15) + 0.25, 0], [c.app + 0.1, 2], [c.done + 0.45, 0]]), faceX: tw(t, [[0, 4], [c.phE, -4], [s(15) + 0.25, 3], [c.app + 0.1, -4], [c.done + 0.45, 4]]), lean: sway(t, 2, 0.8), bob: br(t, 1) + 5 * Math.sin(Math.PI * clamp((t - s(17) - 0.05) / 0.5)), mood: at(t, [[0, "smile"], [s(15), "proud"], [c.app, "dry"], [c.done + 0.15, "smile"], [s(16) + 0.35, "weigh"], [s(17), "easy"], [s(17) + 0.75, "cool"]]), blink: bk(t, [s(14) + 0.5, s(16) + 0.2, s(17) + 0.6]) };
      pose("edin", st); noArms("edin");
      const P = t < c.pocket ? mixP(LOW, UP, up) : mixP(UP, PKT, dn); P[1] += br(t, 1, 0.8); P[3] += sway(t, 1, 0.4) * up;
      holdPhone(rE, "eP", X, st, P, dn < 0.999 ? 1 : 0, 1 - bk2, t); drawArm("eB", shoulder(X, FY, 1, st, 1), [X + 60, 518 + br(t, 0, 1)], 1, { need: 108, sleeve: 0.8 });
      AppS.poseEdin("ped", t, { on: c.phE + 0.08, app: c.app, roll0: c.app + 0.12, roll1: c.tapZ - 0.34, tap: c.tapZ });
    } else { pose("edin", { on: false }); rig(rE, false); }
    ["eP", "eB"].forEach((i) => setO(i, on.edin ? 1 : 0));
  }

  function shop(t) {
    const sc1 = t >= c.sh1 && t < c.st2, sc2 = t >= c.sh2 && t < c.st3, sc3 = t >= c.sh3 && t < c.st4, sc4 = t >= c.sh4;
    /* --- Kenan's clipper: cutting windows; the tool moves from his cutting hand to the other one when the phone comes out (hands meet at the waist) --- */
    const cutting = t < c.die1 || (sc2 && t < c.die2) || (sc4 && t < c.die4) || (t >= c.on5 && t < c.fall);
    const stroke5 = t >= c.on5 ? E(c.on5, c.fall, t, (x) => x * x * (3 - 2 * x)) : 0;
    const wk = sc1 ? tw(t, [[0, 1], [c.die1, 0, 0.42]], 0.42, soft) : sc2 ? tw(t, [[0, 1], [c.die2, 0, 0.42]], 0.42, soft) : sc3 ? 0 : tw(t, [[0, 1], [c.die4, 0, 0.42], [c.on5 - 0.4, 1, 0.4], [c.low, 0, 0.6]], 0.42, soft);
    /* v4: no prop changes hands. The clipper stays in the cutting (viewer-left) hand and simply lowers; re: the free hand goes to the stand on the counter; pu: the phone comes up beside his head */
    const re = sc1 ? E(c.ph1 - 0.36, c.ph1, t, soft) : sc4 ? E(c.ph4 - 0.36, c.ph4, t, soft) * (1 - E(c.dn4 + 0.5, c.dn4 + 0.86, t, soft)) : 0, pu = sc1 ? E(c.ph1, c.ph1 + 0.55, t, soft) : sc4 ? E(c.ph4, c.ph4 + 0.55, t, soft) * (1 - E(c.dn4, c.dn4 + 0.5, t, soft)) : 0;
    const dx3 = sc3 && t > c.pan + 0.62 ? KW - KX : 0, kx = KX + dx3, stand = dx3 ? E(c.on3 - 0.66, c.on3 - 0.2, t, soft) : 0;   // line 13: Kenan has stepped over to the standing men (while the camera is on the bench)
    const pt = sc3 ? tw(t, [[0, 0], [c.point - 0.14, 1, 0.5], [c.pan + 0.62, 0, 0.01]], 0.4, soft) : 0, hand8 = sc2 ? tw(t, [[0, 0], [s(8) - 0.04, 1, 0.34], [c.rstop + 0.05, 0, 0.34], [c.ring2 + 0.1, 1, 0.34]], 0.3, soft) : 0;

    /* --- Faruk: half cut until line 21 --- */
    const trim = stroke5, fMood = at(t, [[0, "blank"], [c.die1, "worry"], [c.ph1, "blank"], [c.sh2, "blank"], [c.die2, "worry"], [s(8), "weigh"], [c.ring2, "worry"], [c.sh3, "blank"], [c.back, "worry"], [c.sh4, "smile"], [s(19) + 0.1, "blank"], [c.ph4 + 0.2, "easy"], [c.stopA, "blank"], [c.fall - 0.1, "easy"], [c.fall + 0.25, "grin"]]);
    const fl = sc1 ? tw(t, [[0, 2], [c.die1 + 0.05, 8]], 0.14) : sc2 ? tw(t, [[0, 2], [c.die2 + 0.05, 8]], 0.14) : sc3 ? tw(t, [[0, 2], [c.point, -7]], 0.14) : tw(t, [[0, 2], [s(19) + 0.1, 8], [c.on5, 2], [c.fall + 0.1, 0], [c.swing + 0.2, 6]], 0.14);
    const fy = tw(t, [[0, 0], [c.die1 + 0.05, -5], [c.ph1, -2], [c.sh2, 0, 0.01], [c.die2 + 0.05, -5], [c.sh3, 0, 0.01], [c.sh4, 0, 0.01], [s(19) + 0.1, -4], [c.on5, 0]], 0.14), shr = sc4 ? Math.sin(Math.PI * clamp((t - s(19) - 0.28) / 0.62)) : 0;
    const fhead = fl * 0.6 + sway(t, 1, 1) - 4 * Math.sin(Math.PI * stroke5) + 9 * shr, fbob = br(t, 0, 1.2) + 11 * shr + (t > c.fall + 0.2 ? 4 * Math.abs(Math.sin((t - c.fall) * 5)) * Math.max(0, 1 - (t - c.fall - 0.2) / 0.7) : 0);
    pose("faruk", { sit: SIT, noLegs: true, head: fhead, headY: 6 * shr, look: fl, lookY: fy, faceX: fl * 0.6, mood: fMood, trim, bob: fbob, blink: bk(t, [s(3) + 0.5, s(4) + 1.2, s(7) + 0.75, s(8) + 1.1, s(13) + 0.6, s(19) + 0.3, c.cta + 0.8, c.cta + 3.3, c.cta + 5.2]) }); noArms("faruk");
    setT("capeW", `translate(0 ${f1(br(t, 0, 1) - 11 * shr)})`);
    /* the blade on the scalp at progress q (layer coordinates), and the clipper's direction there: the handle always points down to Kenan's side, clear of both faces */
    const gp = byId("faruk").querySelector(".growR"), gL = gp.__L || (gp.__L = gp.getTotalLength()), HR = (x, y) => { const a = fhead * Math.PI / 180, dx = x - 80, dy = y - 170; return [dx * Math.cos(a) - dy * Math.sin(a), 170 + dx * Math.sin(a) + dy * Math.cos(a) + 6 * shr + FY - 432 + SIT - fbob]; };
    const blade = (q) => { const a = gp.getPointAtLength(gL * q), P = HR(a.x, a.y); const r = q < 0.5 ? lerp(-64, -56, q * 2) : lerp(-56, -80, q * 2 - 1), dx = Math.sin(r * Math.PI / 180), dy = -Math.cos(r * Math.PI / 180); return { x: P[0], y: P[1], r, dx, dy }; };
    [0, 1, 2].forEach((i) => { const q0 = [0.22, 0.5, 0.78][i], a = lerp(c.on5, c.fall, [0.31, 0.5, 0.69][i]), u = t - a, yE = [500, 534, 512][i]; setO(`tuft${i}`, u > 0 && sc4 ? 1 : 0); if (u > 0 && sc4) { const p0 = blade(q0), y = p0.y + 40 * u + 900 * u * u; setT(`tuft${i}`, `translate(${f1(Math.max(p0.x + 24, 66 + 10 * i) + 22 * Math.min(u, 0.5))} ${f1(Math.min(y, yE))}) rotate(${f1(Math.min(u, 0.5) * (260 - 90 * i))})`); } });

    /* --- Kenan --- */
    const kMood = at(t, [[0, "dry"], [s(4), "dead"], [c.b42, "weigh"], [c.sh2, "dry"], [s(8), "dead"], [c.rstop, "weigh"], [c.ring2 + 0.15, "dead"], [c.sh3, "dry"], [c.point, "weigh"], [c.back, "dry"], [c.on3 - 0.5, "dead"], [c.sh4, "dry"], [c.die4, "blank"], [s(20), "weigh"], [c.str, "cool"], [c.stopA + 0.1, "dry"], [s(21) + 0.45, "cool"], [c.swing + 0.2, "weigh"], [c.swingE, "cool"]]);
    const kl = sc1 ? tw(t, [[0, -8], [c.die1 - 0.04, 7], [c.ph1 + 0.1, 3], [c.b41, 9], [c.b42 + 0.2, 0]], 0.14) : sc2 ? tw(t, [[0, -8], [c.die2, 8], [s(8) + 0.5, 4], [c.rstop + 0.1, 6], [c.ring2 + 0.05, 9], [c.ring2 + 0.7, 2]], 0.14) : sc3 ? tw(t, [[0, 6], [c.point, -8], [c.pan + 0.62, 6, 0.01], [c.on3 - 0.55, -8], [c.on3 - 0.1, 6]], 0.14) : tw(t, [[0, -8], [s(18) + 0.6, 6], [c.die4, -8], [c.ph4 - 0.2, 8], [s(20) + 0.9, 1], [c.on5 - 0.2, -8], [s(21) + 0.4, 6], [c.swing + 0.3, 2]], 0.14);
    const kly = cutting ? 4 : sc4 && t >= c.die4 && t < c.ph4 ? 4 : pu > 0.6 && kl > 5 ? 2 : 0;
    const kst = { x: dx3, head: tw(t, [[0, -5], [c.die1, 2], [c.ph1 + 0.3, 3], [c.b42, -4], [c.sh2, -5, 0.01], [c.die2, 3], [c.ring2, 6], [c.sh3, 2, 0.01], [c.point, -4], [c.pan + 0.62, 3, 0.01], [c.on3 - 0.55, -5], [c.on3 - 0.1, 2], [c.sh4, -5, 0.01], [c.die4, -6], [s(20), -3], [c.on5 - 0.2, -5], [s(21) + 0.4, 3], [c.swing + 0.3, -3]]) + sway(t, 2) + ["l4", "l8", "l13", "l19", "l20", "l21"].reduce((v, i) => v + talk(t, i, 1.5), 0), look: kl, lookY: kly, faceX: kl * 0.8, mood: kMood, blink: bk(t, [s(3) + 0.75, s(4) + 1.0, s(7) + 0.7, s(8) + 0.62, s(11) + 0.4, s(13) + 0.35, s(18) + 0.8, s(19) + 0.35, s(21) + 0.62, c.cta + 0.9, c.cta + 2.9, c.cta + 4.8]), bob: br(t, 1.4), lean: wk > 0.5 ? -4 * wk : tw(t, [[0, 0], [s(8), 3], [c.rstop, 0], [c.ring2, 3]]) };
    pose("ken", kst); noArms("ken");
    const K0 = shoulder(KX, FY, 1, kst, 0), jit = cutting ? 1.5 * Math.sin(t * 46) : 0, dieT = sc1 ? c.die1 : sc2 ? c.die2 : c.die4, stk = (cutting || t < dieT + 0.3) && t < c.on5 && !sc3 ? 24 * Math.abs(Math.sin(Math.min(t, dieT) * 3.1)) : 0;
    const fin = t >= c.on5 - 0.45, BL = fin ? blade(stroke5) : null, cutP = fin ? [BL.x - BL.dx * 46 + jit, BL.y - BL.dy * 46] : [104 + jit, 392 - stk], mx = (A, B, q) => [lerp(A[0], B[0], q), lerp(A[1], B[1], q)];
    /* the elbow of a raised arm: under the shoulder-hand line (n = the arm's length); a relaxed arm hangs beside the body, a little bent outwards. Every pose names its elbow and eases to it */
    const under = (A, H, n) => { const dx = H[0] - A[0], dy = H[1] - A[1], l = Math.hypot(dx, dy) || 1, b = l < n ? Math.sqrt(n * n - l * l) / 2 : 6; return [Math.min(A[0] - 16, (A[0] + H[0]) / 2 + dy / l * b), (A[1] + H[1]) / 2 - dx / l * b]; };   // never inside the shoulder
    const on13 = dx3 ? E(c.on3 - 0.3, c.on3, t, soft) : 0, hangL = [kx - 62, 512], elL = [kx - 63, 464], hangR = [kx + 62, 512 + br(t, 1, 1)], elR = [kx + 63, 464];
    /* viewer-left hand: cuts / holds the comb in scene 3. viewer-right hand: rests, points at the ringing phone, holds the clipper in scene 3, shows the phone */
    const ptP = [78, 268], rdP = [kx - 82, 424],   // rdP: scene 3 opens with the comb held upright at his side, so it goes up clear of Faruk's face
      stP = [kx - 92, 404];
    let L = mx(hangL, cutP, wk), EL = mx(elL, under(K0, cutP, 128), wk); if (sc3) { L = mx(rdP, ptP, pt); EL = mx(under(K0, rdP, 122), under(K0, ptP, 176), pt); } if (dx3) { L = mx(hangL, stP, stand); EL = mx(elL, under(K0, stP, 122), stand); }
    L[0] -= 26 * Math.sin(Math.PI * stand) + (t > c.low ? -44 : 16) * Math.sin(Math.PI * wk);   // the hand swings out around the elbow, it does not fold through the shoulder
    const R = mx(mx(hangR, [kx + 86, 436], hand8), [kx + 66, 494], on13), ER = mx(mx(elR, [kx + 70, 474], hand8), [kx + 70, 456], on13);
    const LD = drawArm("kL", K0, L, 0, { el: EL, reach: 285, sleeve: -0.75 });
    let RD = R; setO("kB", 1); if (dx3) { rig(rK, false); poseB("kB", shoulder(KX, FY, 1, kst, 1), ER, R, 14); } else RD = kenPhone(kst, R, ER, re, pu, t);
    show("pkM", pu > 0.001 && sc1); show("pkA", pu > 0.001 && sc4);
    const comb = sc3, TH = sc3 ? RD : LD, tr = sc3 ? lerp(170, 152, on13) : lerp(-168, fin ? BL.r : -62, t > c.low ? soft(clamp(wk / 0.5)) : wk), jr = dx3 && t > c.on3 ? 1.4 * Math.sin(t * 46) : 0;
    setO("kTool", 1); setT("kTool", sc3 ? `translate(${f1(TH[0] + 2 + jr)} ${f1(TH[1] + 20)}) rotate(${f1(tr)})` : `translate(${f1(TH[0])} ${f1(TH[1] + 24 * (1 - wk))}) rotate(${f1(tr)})`);
    setO("kComb", comb ? 1 : 0); setT("kComb", `translate(${f1(LD[0] - 4)} ${f1(LD[1] - 2)}) rotate(${f1(dx3 ? lerp(-76, 12, stand) : lerp(80, 4, soft(clamp((pt - 0.4) / 0.6))))})`);
    if (sc1) AppS.posePoruke("pkm", t, c); if (sc4) AppS.poseKenan("pka", t, { str: c.str });

    /* --- the phone in its stand (rings in scene 2 and again at the end) --- */
    const sOn = sc2 || ((sc1 || sc4) && pu <= 0.001), ring = (t >= c.ring1 && t < c.rstop) || (t >= c.ring2 && t < c.ring2e) || t >= c.ring5, pulse = ring && Math.sin(t * 9) > -0.3 ? 1 : 0;
    rS.style.visibility = sOn ? "visible" : "hidden"; setO("standF", sc3 ? 0 : 1); const sx = sc1 ? 60 : sc4 ? 60 * (1 - E(c.swing, c.swing + 0.75, t)) : 0; setT("standF", `translate(${f1(sx)} 0)`); rS.style.transform = `translate(${f1(CNT + sx + 2.2 * pulse * Math.sin(t * 60))}px,${f1(328)}px) rotate(${f1(1.3 * pulse * Math.sin(t * 52))}deg) scale(.27)`; if (sOn) AppS.poseCall("psc", ring);

    /* --- the bench --- */
    if (sc3) BK.forEach((k, i) => { const id = ["l12a", "l12b", "l12c"][i], X = BC + SITX[i], tk = E(LS(id) - 0.04, LS(id) + 0.12, t) * (1 - E(LE(id), LE(id) + 0.2, t)), st = { x: 0, sit: 62, noLegs: true, head: [3, 0, -3][i] + sway(t, i * 2, 2) + talk(t, id, 3), look: t < LS(id) ? [8, 8, 2][i] : 7, faceX: 4, mood: at(t, [[0, "blank"], [LS(id), ["easy", "dry", "grin"][i]], [LE(id) + 0.1, ["smile", "weigh", "smile"][i]]]), lean: [4, 0, -4][i] + 2 * Math.sin(t * 4 + i), bob: br(t, i) + 7 * tk, blink: bk(t, [s(11) + 0.75 + i * 0.5]) }; pose(k, st); noArms(k);
      drawArm(`bL${i}`, shoulder(X, FY, 1, st, 0), [X - 14, 548], 0, { need: 112, sleeve: 0.8 }); { const A = shoulder(X, FY, 1, st, 1), k3 = i === 2 ? E(LS(id) - 0.1, LS(id) + 0.24, t, soft) * (1 - E(LE(id), LE(id) + 0.3, t, soft)) : 0; drawArm(`bR${i}`, A, [X + lerp(14, 66, k3), lerp(548, 440, k3)], 1, { need: 112, sleeve: 0.8, el: i === 2 ? [lerp(X + 66, X + 78, k3), lerp(528, 504, k3)] : null }); } });
    if (sc3) { const up = E(c.on3 - 0.62, c.on3 - 0.1, t, soft), nod = Math.sin(Math.PI * 2 * clamp((t - c.on3 + 0.4) / 0.7)), wv = up * Math.sin((t - c.on3) * 14) * 5;
      SK.forEach((k, i) => { const st = { head: sway(t, i * 3, 3), look: i ? -5 : 7, faceX: i ? -3 : 4, mood: i ? "dry" : "blank", bob: br(t, i + 1) + (i ? 3 * Math.abs(Math.sin(t * 6)) : 0), lean: i ? -2 : 2, blink: bk(t, [s(11) + 1.0 + i * 0.6]), armL: 0, armR: i ? -6 : 0, noL: !i }; if (i) { st.head += 9 * Math.max(0, nod); st.headY = 5 * Math.max(0, nod); if (t > c.on3 - 0.4) { st.mood = "easy"; st.look = 7; } } else if (t > c.on3 - 0.46) { st.mood = "smile"; st.look = 7; } pose(k, st);
        if (!i) { const X = SX[0], A = shoulder(X, FY, 1, st, 0); drawArm("sH", A, [lerp(X - 60, X - 66, up) - 24 * Math.sin(Math.PI * up) + 0.7 * wv, lerp(514, 286, up)], 0, { el: [lerp(X - 61, X - 88, up), lerp(465, 372, up)], sleeve: 0.8 }); } }); }
  }

  /* ================= the reporter: one arm + microphone, screen space, always from the right ================= */
  const SLV = "#C8343B", SLV2 = "#A8282F", SKR = S.a;
  function buildMic() {
    const dots = Array.from({ length: 46 }, (_, i) => { const a = i * 2.39996, r = 0.94 * Math.sqrt((i + 0.5) / 46); return circ(100 * r * Math.cos(a), 100 * r * Math.sin(a), 5.2 - 2 * r, "rgba(255,255,255,.1)"); }).join("");
    byId("mic").innerHTML = `<g id="micA"><path id="micS" stroke="${SLV}" fill="none" stroke-linecap="round"/><path id="micT" stroke="${SLV2}" fill="none" stroke-linecap="round" opacity=".55"/><path id="micC" stroke="#F2EFE6" fill="none" stroke-linecap="butt"/><path id="micW" stroke="${SKR}" fill="none" stroke-linecap="butt"/></g>
      <g id="micH"><rect x="-13" y="-100" width="26" height="138" rx="9" fill="#2B2F36"/><rect x="-18" y="-112" width="36" height="22" rx="8" fill="#4A5058"/></g>
      <g id="micF"><circle r="100" fill="#22252B"/><circle r="100" fill="url(#foamG)"/>${dots}<ellipse cx="-34" cy="-40" rx="30" ry="20" fill="rgba(255,255,255,.1)" transform="rotate(-40 -34 -40)"/></g>
      <g id="micG"><rect x="-44" y="-40" width="82" height="84" rx="34" fill="${SKR}"/>${[-27, -8, 11, 30].map((y, i) => `<rect x="${-52 + (i === 3 ? 6 : 0)}" y="${y - 10}" width="${62 - (i === 3 ? 10 : 0)}" height="20" rx="10" fill="${SKR}"/><path d="M-40 ${y + 10} H4" stroke="rgba(120,60,30,.28)" stroke-width="3" stroke-linecap="round"/>`).join("")}<path d="M22 -30 Q10 -58 -12 -60" stroke="${SKR}" stroke-width="23" fill="none" stroke-linecap="round"/><path d="M-14 -50 Q2 -49 12 -36" stroke="rgba(120,60,30,.25)" stroke-width="3" fill="none" stroke-linecap="round"/></g>
      <defs><radialGradient id="foamG" cx=".36" cy=".32" r=".8"><stop offset="0" stop-color="#5A616C"/><stop offset=".55" stop-color="#343941"/><stop offset="1" stop-color="#1B1E23"/></radialGradient></defs>`;
  }
  /* foam centre + size per scene; a = how far she holds it out (1 = under the speaker's chin, 0 = pulled back while she asks) */
  function mic(t) {
    const rep = ["l1", "l3", "l5", "l7", "l9", "l11", "l14", "l16", "l18"], ask = rep.reduce((v, i) => Math.max(v, E(LS(i) - 0.12, LS(i) + 0.08, t) * (1 - E(LE(i) - 0.08, LE(i) + 0.16, t))), 0);
    const S0 = shot(t), p = W.proj(1000, S0.s === "shop" ? (t >= c.pan + 0.62 && t < c.st4 ? KW : KX) : PX[t < c.sh1 ? "mirza" : t < c.sh2 ? "dino" : t < c.sh3 ? "tarik" : "edin"], 392, S0.C);
    const m = Math.pow(1000 / (1000 - S0.C.z) / 2.95, 0.85);
    let F = [Math.min(p[0] + 110 * m, 930), Math.max(1010, p[1] + 62 * m)];      // under the speaker's chin, through every camera move
    const off = t >= c.pan && t < c.back + 0.5 ? (t < c.back ? E(c.pan, c.pan + 0.3, t) : 1 - E(c.back + 0.1, c.back + 0.5, t)) : 0;
    F = [F[0] + 62 * ask + 5 * Math.sin(t * 2.3) + 520 * off, F[1] + 34 * ask + 5 * Math.sin(t * 1.9 + 1) + 260 * off];
    const low = t < c.st2 ? E(c.ph1 - 0.25, c.ph1 + 0.4, t) : t >= c.sh4 ? E(c.ph4 - 0.25, c.ph4 + 0.4, t) * (1 - E(c.dn4 + 0.1, c.dn4 + 0.65, t)) : 0; F = [lerp(F[0], 880, low), lerp(F[1], 1500, low)];   // v4: under the phone, clear of the screen and his hand
    const q = E(c.swing, c.swingE, t, e3), R = lerp(64 * m, 256, q), G0 = [F[0] + 118 * m, F[1] + 158 * m];
    F = [lerp(F[0], 540, q), lerp(F[1], 1200, q)]; const H = [lerp(G0[0], 690, q), lerp(G0[1], 1640, q)], g = lerp(m, 2.35, q), B = [lerp(H[0] + 825, 1300, q), lerp(H[1] + 1200, 3400, q)];
    const dx = B[0] - H[0], dy = B[1] - H[1], d = Math.hypot(dx, dy), P = (k) => `${f1(H[0] + dx / d * k * g)} ${f1(H[1] + dy / d * k * g)}`;
    const arm = (id, a, b, w) => { setA(id, "d", `M${P(a)} L${b == null ? `${f1(B[0])} ${f1(B[1])}` : P(b)}`); setA(id, "stroke-width", f1(w * g)); };
    arm("micW", 8, 74, 62); arm("micC", 62, 80, 112); arm("micS", 132, null, 112); setA("micT", "d", `M${f1(H[0] + dx / d * 150 * g - dy / d * -34 * g)} ${f1(H[1] + dy / d * 150 * g + dx / d * -34 * g)} L${f1(B[0] + dy / d * 34 * g)} ${f1(B[1] - dx / d * 34 * g)}`); setA("micT", "stroke-width", f1(26 * g));
    const rot = Math.atan2(F[0] - H[0], H[1] - F[1]) * 180 / Math.PI, len = Math.hypot(F[0] - H[0], F[1] - H[1]), dn = (len - R * 0.82) / 100;
    setT("micH", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(rot)}) scale(${f1(g * 10) / 10} ${Math.max(0.6, dn).toFixed(3)})`); setT("micG", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(rot)}) scale(${g.toFixed(3)})`); setT("micF", `translate(${f1(F[0])} ${f1(F[1])}) scale(${(R / 100).toFixed(3)})`);
  }
  /* the strap + Mirza's message (screen space) */
  const STR = [["Mirza", "šiša se kod Kenana", 0.12, c.send + 0.1, 62], ["Kenan", "frizer", c.sh1 + 0.05, c.ph1 - 0.4, 722], ["Dino", "šiša se kod Kenana", c.st2 + 0.08, s(6) + 1.0, 62], ["Tarik", "šiša se kod Kenana", c.st3 + 0.08, s(10) + 1.0, 62], ["Edin", "šiša se kod Kenana", c.st4 + 0.03, c.phE + 0.12, 400]];
  function overlay(t) {
    mic(t);
    const q = STR.find((x) => t >= x[2] && t < x[3]), el = byId("strap"); if (!q) { if (el.style.opacity !== "0") el.style.opacity = 0; } else { if (el.children[0].textContent !== q[0]) { el.children[0].textContent = q[0]; el.children[1].textContent = q[1]; el.style.left = `${q[4]}px`; } const u = Math.min(E(q[2], q[2] + 0.12, t), 1 - E(q[3] - 0.16, q[3], t)); el.style.opacity = u.toFixed(3); }
    const m = byId("msg"); let o = 0, x = 0, y = 0, k = 1;
    if (t >= c.send && t < c.sh1) { const u = t - c.send, p = eb(clamp(u / 0.16)), fl = E(c.send + 0.5, c.send + 0.95, t, (v) => v * v * v); o = clamp(u / 0.06) * (1 - E(c.send + 0.85, c.send + 0.95, t)); k = 0.35 + 0.65 * p; x = 96 + 900 * fl; y = lerp(1190, 1150, p) - 620 * fl; }
    else if (t >= c.sh1 && t < c.ph1 + 0.3) { const u = t - c.sh1, p = eb(clamp(u / 0.18)); o = 1 - E(c.ph1 + 0.05, c.ph1 + 0.3, t); k = lerp(0.5, 1, p); x = 92 + 6 * Math.sin(t * 70) * Math.max(0, 1 - u / 0.42); y = 470 + 40 * (1 - p); }
    else if (t >= c.sh4 && t < c.die4 + 0.1) { const u = t - c.chime, p = eb(clamp(u / 0.22)); o = clamp(u / 0.08) * (1 - E(c.die4 - 0.08, c.die4 + 0.1, t)); k = lerp(0.8, 1, p); x = 44; y = 396 - 46 * (1 - p); }   // the booking lands: one card, no buzz
    else if (t >= c.msg5 && t < c.filmEnd + 0.1) { const u = t - c.msg5, p = eb(clamp(u / 0.18)); o = clamp(u / 0.05) * 1; k = lerp(0.5, 1, p); x = 60 + 6 * Math.sin(t * 70) * (Math.max(0, 1 - u / 0.42) + (t > c.bz5[1] ? Math.max(0, 1 - (t - c.bz5[1]) / 0.42) : 0)); y = 480 + 40 * (1 - p); }
    const nt = t >= c.sh4 && t < c.msg5; if (m.__nt !== nt) { m.__nt = nt; m.className = nt ? "push" : ""; m.innerHTML = nt ? `<img src="assets/img/chairo-app-icon.png" alt=""><div><b>Novi termin</b><span>Edin: Šišanje, pet 18.12. u 17:00</span></div>` : `<i>M</i><div><b>Mirza</b><span>Imaš mjesta danas?</span></div>`; }
    m.style.opacity = o.toFixed(3); if (o) m.style.transform = `translate(${f1(x)}px,${f1(y)}px) scale(${k.toFixed(3)})`;
  }
  (window.__frameHooks = window.__frameHooks || []).push(overlay);

  /* ================= bubbles ================= */
  const B = (id, who, cx, top, ...lines) => ({ a: LS(id) - 0.03, b: LE(id) + 0.06, who, cx, top, lines });
  const O = Object.assign, REP = (id, b, ...l) => O(B(id, "rep", 700, 262, ...l), { b });
  const bubbles = [
    O(REP("l1", s(2) - 0.03, "Kako zakazuješ", "šišanje?"), { a: -1 }), O(B("l2", "mirza", 400, null, "Samo mu pišem."), { b: W.LINES.l2 && c.send + 0.22 }), O(B("l2", "mirza", 420, null, "Odmah odgovori."), { a: c.send + 0.24, b: c.sh1 }),
    REP("l3", s(4) - 0.03, "Odmah odgovoriš?"), O(B("l4", "kenan", 266, null, "Ovo je", "od jutros."), { b: c.b41 - 0.18, min: 48, follow: 1 }), O(B("l4", "kenan", 258, null, "Odgovaram", "do ponoći."), { a: c.b41 - 0.16, b: c.st2, min: 48, max: 480 }),
    REP("l5", s(6) - 0.03, "Kako zakazuješ?"), O(B("l6", "dino", 400, null, "Nazovem ga."), { b: c.dials[2] + 0.22 }), O(B("l6", "dino", 400, null, "Uvijek se javi."), { a: c.dials[2] + 0.24, b: c.sh2 }),
    REP("l7", s(8) - 0.03, "Uvijek se javiš?"), O(B("l8", "kenan", 400, null, "Evo ga opet."), { b: c.ring2 - 0.05, follow: 1 }), O(B("l8", "kenan", 400, null, "Zove dok", "se ne javim."), { a: c.ring2, b: c.st3 }),
    REP("l9", s(10) - 0.03, "Kako zakazuješ?"), O(B("l10", "tarik", 400, null, "Samo svratim."), { b: c.shrug - 0.02 }), O(B("l10", "tarik", 420, null, "Uvijek ima mjesta."), { a: c.shrug, b: c.sh3 }),
    REP("l11", c.pan + 0.12, "Ima li mjesta?"), O(B("l12a", "b1", 350, 420, "Samo sam svratio."), { b: c.back, slot: 0 }), O(B("l12b", "b2", 480, 575, "I ja."), { b: c.back, slot: 1 }), O(B("l12c", "b3", 800, 575, "I ja, brate!"), { b: c.back, slot: 2 }),
    O(B("l13", "kenan", 760, null, "Ima."), { b: c.on3 - 0.54, follow: 1 }), O(B("l13", "kenan", 750, null, "Stojećih."), { a: c.on3 - 0.5, b: c.st4 }),
    REP("l14", s(15) - 0.03, "Kako zakazuješ?"), O(B("l15", "edin", 800, null, "Na Chairu."), { b: c.app - 0.02, max: 1050, min: 560 }), O(B("l15", "edin", 800, null, "Petak,", "pet sati."), { a: c.app, max: 1042, min: 560 }),
    O(REP("l16", s(17) - 0.03, "A šta kaže", "frizer?"), { cx: 800, max: 1042, min: 560 }), O(B("l17", "edin", 800, null, "Ništa."), { b: c.pocket + 0.02, max: 1042, min: 560 }), O(B("l17", "edin", 765, null, "Zakazano je."), { a: c.pocket + 0.04, b: c.sh4 }),
    REP("l18", s(19) - 0.03, "Edin, petak u pet?"), O(B("l19", "kenan", 760, null, "Koji je to?"), { b: s(20) - 0.2, follow: 1 }), O(B("l20", "kenan", 266, null, "A, on se", "sam upisao."), { b: c.stopA + 0.3, min: 48, follow: 1 }),
    O(B("l21", "kenan", 700, null, "Nismo se još čuli."), { follow: 1, b: c.cta }),
  ];
  const hp = (x, dy = 0, Zl = 1000) => () => ({ x, y: 226 + dy, Zl }), REPH = () => ({ scr: [1078, 478] });
  return {
    sets: [["street"], ["shop"]], shot, pose: { shop, street }, bubbles, sharp: [[0, 99]], init: mountPhones,
    heads: { rep: REPH, mirza: hp(0, 22), dino: hp(PX.dino, -20), tarik: hp(PX.tarik, 8), edin: hp(PX.edin, 24), kenan: (t) => ({ x: t >= c.pan + 0.62 && t < c.st4 ? KW : KX, y: 226, Zl: 985 }), b1: hp(BC - 148, 66, BZ), b2: hp(BC, 80, BZ), b3: hp(BC + 157, 60, BZ) },
  };
};
