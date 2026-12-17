/* episodes/svadba.js: "Ista svadba" (script of record: NARACIJA.md).
   Part 1 (node + browser): lines, cues, music stops, sfx.  Part 2 (browser): Z.picture: one set, one camera track, every pose a pure function of t.
   World: feet on y 640 at Z 1000. Kenan's chair x 0 (Kenan x 190), the door behind it on the left (wall Z 1300), the bench left of the door,
   three more stations to the right: AMAR x 590, ADNAN x 970, FARUK x 1350. Four times: tue → sat → (rewind) tue2 → ban (bench) → sat2. */
Object.assign(window.Z, {
  vo: [
    { id: "n1", who: "nar", gap: 0.08, say: "Zamisli da imaš tri frizera i sva trojica traže slobodno istu subotu." },
    { id: "a2", who: "amar", gap: 0.04, pan: -0.25, say: "Svadba." }, { id: "d2", who: "adnan", gap: -0.16, pan: -0.1, say: "Svadba." }, { id: "f2", who: "faruk", gap: -0.16, pan: 0.25, say: "Svadba, brate!", speak: "Svadba brate!" },
    { id: "k3", who: "kenan", gap: 0.06, say: "Čija svadba?" }, { id: "h4", who: "haris", gap: 0.34, say: "Moja." },
    { id: "k5", who: "kenan", gap: 0.3, say: "A mene kad si mislio zvati?" }, { id: "h6", who: "haris", gap: 0.08, say: "Pa… neko mora raditi.", speak: "Pa, neko mora raditi." },
    { id: "n7", who: "nar", gap: 0.1, say: "I svaki kaže da je tražio prvi." },
    { id: "a8", who: "amar", gap: 0.04, pan: -0.25, say: "Rekao sam ti na stepenicama!" }, { id: "d9", who: "adnan", gap: -0.22, pan: -0.1, say: "Ja sam ti pisao!" }, { id: "f10", who: "faruk", gap: -0.2, pan: 0.25, db: 1, say: "Ja još u oktobru!" },
    { id: "n11", who: "nar", gap: 0.06, say: "A ti to nisi nigdje zapisao." }, { id: "k12", who: "kenan", gap: 0.08, say: "Dogovorite se." },
    { id: "n13", who: "nar", gap: 0.14, say: "Dođe subota. Dogovorili su se." },
    { id: "t14", who: "tarik", gap: 0.3, pan: -0.1, say: "Ja sam kod Amara u deset." }, { id: "i15", who: "dino", gap: -0.1, say: "Ja kod Adnana.", speak: "Ja, kod Adnana." }, { id: "m16", who: "mirza", gap: -0.1, pan: 0.15, say: "Ja kod Faruka.", speak: "Ja, kod Faruka." },
    { id: "k17", who: "kenan", gap: 0.06, say: "Svi u deset?" }, { id: "t17", who: "tarik", gap: 0.1, db: -1, pan: -0.2, say: "Svi." }, { id: "i17", who: "dino", gap: -0.34, db: -2, say: "Svi." }, { id: "m17", who: "mirza", gap: -0.3, db: -2, pan: 0.2, say: "Svi." },
    { id: "n18", who: "nar", tempo: 1.14, gap: 0.66, say: "Sa Chairom slobodan dan traže u aplikaciji.", speak: "Sa Čeirom slobodan dan traže u aplikaciji." },
    { id: "n19", who: "nar", tempo: 1.14, gap: 0.5, say: "Ti vidiš sva tri zahtjeva. Ko je tražio prvi, prvi je na listi.", speak: "Ti vidiš sva tri zahtjeva. Ko je tražio prvi prvi je na listi." },
    { id: "f20", who: "faruk", gap: 0.06, pan: 0.25, db: 1, say: "Jesam rekao?!" }, { id: "k21", who: "kenan", gap: 0.1, squeeze: { maxPause: 0.12, keep: 0.15 }, say: "Faruk može. Adnan može. Amare, ti radiš." },
    { id: "a22", who: "amar", gap: 0.08, pan: -0.2, say: "Što baš ja?!" }, { id: "k22", who: "kenan", gap: 0.08, say: "Zadnji si tražio." },
    { id: "n23", who: "nar", gap: 0.22, say: "A kod njih dvojice tu subotu niko ne može zakazati." }, { id: "n24", who: "nar", gap: 0.3, say: "Subota, deset sati." },
    { id: "t25", who: "tarik", gap: 0.26, pan: -0.1, say: "Ja sam kod Amara u deset." }, { id: "a25", who: "amar", gap: 0.08, pan: 0.2, say: "Sjedi, brate.", speak: "Sjedi brate." },
    { id: "k26", who: "kenan", gap: 0.2, say: "A mene niko nije zvao." }, { id: "a27", who: "amar", gap: 0.36, pan: 0.2, say: "Neko mora raditi." },
    { id: "cta", who: "nar", tempo: 1.14, gap: 0.3, say: "Hoćeš ovo u svoj salon? Napiši FRIZER u komentar i dobiješ besplatno.", speak: "Hoćeš ovo u svoj salon? Napiši frizer u komentar i dobiješ besplatno." },
  ],
  music: Object.assign({}, window.Z.music, { edit: { stops: [["stopA", "backA"], ["rew", "rewE"], ["stopB", "backB"]], bass: [["sat", "rew"]], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } }),
  cues: (L) => {
    const c = {}, s = (i) => L.s(i), e = (i) => L.e(i), w = (i, x) => L.w(i, x);
    c.amIn = w("n1", "tri") - 0.02; c.adIn = w("n1", "frizera") + 0.22; c.faIn = w("n1", "trojica") - 0.02; c.slow = s("a2");
    c.off = s("k3") - 0.1; c.down = e("k3") - 0.12; c.stopA = e("k3") + 0.03; c.finger = s("h4") - 0.12; c.backA = s("k5") - 0.05;
    c.leanK = s("k5"); c.help = e("h6") - 0.5; c.busy = e("h6") - 0.22; c.push = s("n7") - 0.05;
    c.point = s("a8"); c.thumb = s("d9") + 0.02; c.arms = s("f10"); c.lA = w("n11", "nisi") - 0.06; c.lD = w("n11", "nigdje") - 0.02; c.lF = w("n11", "zapisao") - 0.02; c.empty = c.lF + 0.26; c.on2 = e("k12") - 0.2;
    c.sat = s("n13") - 0.12; c.flip = w("n13", "subota") - 0.12; c.pan = w("n13", "Dogovorili") - 0.22; c.panE = c.pan + 1.1;
    c.bell = s("t14") - 0.12; c.dIn = s("i15") - 0.12; c.mIn = s("m16") - 0.12; c.k17 = s("k17") - 0.08; c.svi = s("t17") - 0.06;
    c.rew = Math.max(e("t17"), e("i17"), e("m17")) + 0.1; c.rewE = c.rew + 0.56;
    c.fUp = c.rewE + 0.02; c.tIcon = c.rewE + 0.38; c.tGo = c.tIcon + 0.5; c.sOff = c.tGo + 0.26; c.tNx = c.tGo + 0.74; c.t16 = c.tNx + 0.42; c.tSend = c.t16 + 0.42;
    c.sentE = c.tSend + 0.5; c.send2 = c.sentE + 0.1; c.send3 = c.send2 + 0.24;
    c.kUp = c.sentE + 0.62; c.tRc = c.kUp + 0.78; c.str = Math.max(e("n19") - 0.86, c.tRc + 0.3);
    c.pop = s("f20") - 0.12; c.kBack = s("k21") - 0.06; c.y0 = w("k21", "može") + 0.02; c.y1 = w("k21", "Adnan") + 0.4; c.amr = w("k21", "ti") - 0.57; /* the aligner puts "Amare" on "ti"; measured in vo.wav */ c.no = c.amr + 0.1; c.down2 = c.no + 0.27; c.low = c.down2 + 0.24;
    c.what = s("a22"); c.pat = s("k22") + 0.12; c.pat2 = c.pat + 0.3;
    c.ban = s("n23") - 0.12; c.wh1 = c.ban + 0.4; c.wh2 = c.wh1 + 0.55; c.wh3 = c.wh2 + 0.62; c.wh4 = c.wh3 + 0.42;   // v10 (owner): only Faruk, no Saturday to pick; no switch to Amar, no booking
    c.sat2 = s("n24") - 0.1; c.pan2 = c.sat2 + 0.34; c.pan2E = c.pan2 + 1.0; c.bell2 = s("t25") - 0.12; c.cape = s("a25") - 0.1;
    c.buzz = e("a25") + 0.04; c.photo = s("k26") - 0.1; c.stopB = e("k26") + 0.06; c.turn = e("a27") - 0.1; c.backB = e("a27") + 0.12;
    c.cta = s("cta") + 0.1; c.filmEnd = e("cta") + 0.6; c.brand = c.filmEnd; c.endCard = c.cta;
    c.taps = [c.tIcon, c.tGo, c.tNx, c.t16, c.tRc]; c.steps = [c.amIn, c.push + 0.08, c.push + 0.26, c.push + 0.44]; c.heads = [c.dIn + 0.05, c.mIn + 0.05];
    c.pats = [c.pat, c.pat2]; c.wheels = [c.wh1, c.wh2, c.wh3, c.wh4]; c.sends = [c.tSend, c.send2, c.send3]; c.oks = [c.y0, c.y1]; c.taps.push(c.no);
    return c;
  },
  /* [cue, file, offset, volume, peak, maxDur] */
  sfx: [
    ["slow0", "clipper-on.wav", 0, 0.2, 0, 1.3], ["off", "clipper-die.wav", 0, 0.3, 0, 0.5], ["finger", "assets/sfx/dl/cloth.mp3", 0, 1.1, 0, 0.5], ["leanK", "assets/sfx/dl/step.wav", -0.06, 0.4, 0, 0.5],
    ["point", "whoosh-short.mp3", -0.11, 0.14, 0], ["arms", "thud.wav", 0, 0.22, 0], ["on2", "clipper-on.wav", 0, 0.24, 0, 0.6],
    ["flip", "flip-a.mp3", -0.1, 1.0, 0, 0.6], ["bell", "door-bell.mp3", 0, 0.36, 0, 1.3], ["k17", "clipper-die.wav", 0, 0.2, 0, 0.4], ["rew", "assets/sfx/dl/rewind-b.mp3", 0, 0.5, 0, 0.62],
    ["kUp", "whoosh-short.mp3", -0.11, 0.12, 0], ["pop", "pop.mp3", -0.11, 0.2, 0], ["down2", "whoosh-short.mp3", -0.11, 0.1, 0], ["no", "thud.wav", 0, 0.22, 0], ["adIn", "assets/sfx/dl/cloth.mp3", 0, 1.0, 0, 0.5], ["faIn", "thud.wav", 0, 0.24, 0], ["lA", "assets/sfx/dl/step.wav", -0.06, 0.4, 0, 0.5], ["lD", "assets/sfx/dl/cloth.mp3", 0, 0.9, 0, 0.45], ["lF", "thud.wav", 0, 0.2, 0], ["empty", "whoosh-short.mp3", -0.11, 0.1, 0],
    ["bell2", "door-bell.mp3", 0, 0.36, 0, 1.3], ["cape", "assets/sfx/flap-short.wav", 0, 0.4, 0, 0.7],
    ["buzz", "assets/sfx/buzz-0.42.wav", 0, 0.3, 0], ["photo", "flip-a.mp3", -0.1, 0.5, 0, 0.5], ["backB", "clipper-on.wav", 0, 0.28, 0, 1.3], ["sat2", "flip-a.mp3", -0.1, 0.8, 0, 0.6],
  ],
  ambience: [["shop-ambience.mp3", "stopA", "backA", 0.05], ["shop-ambience.mp3", "stopB", "backB", 0.05]],
  sfxLists: [["steps", "assets/sfx/dl/step.wav", 0.4, -0.06], ["taps", "click-soft.mp3", 0.6, -0.05], ["sends", "assets/sfx/dl/msg-send.wav", 0.45, -0.05], ["heads", "assets/sfx/dl/step.wav", 0.4, -0.06], ["oks", "chime-tight.wav", 1.0, -0.02], ["pats", "thud.wav", 0.2, 0], ["wheels", "tick.wav", 0.5, 0]],
});
{ const f = window.Z.cues; window.Z.cues = (L) => Object.assign(f(L), { slow0: 0 }); }

window.Z.picture = function (W) {
  const { c, LS, LE, E, sm, eo, eb, e3, clamp, lerp, f1, setA, setT, setO, cam, mixC, zArm, drawArm, shoulder, svgAt, rect, circ, ell, path, line, txt, planks, clockG, poseClock, INK, GOLD, CHROME, CHROME2, byId } = W;
  const S = P2.SKIN, LOOK = window.CAST.LOOK, Z = W.Z, FY = 640, SIT = 70, s = LS, e = LE, App = window.SvadbaApp;
  const at = (t, arr) => { let v = arr[0][1]; for (const [a, q] of arr) if (t >= a) v = q; return v; };
  const tw = (t, arr, d = 0.24) => { let v = arr[0][1]; for (let i = 1; i < arr.length; i++) { const [a, q, dd] = arr[i]; v = lerp(v, q, E(a, a + (dd || d), t)); } return v; };
  const pose = (id, st) => { const el = byId(id); if (el) P2.pose(el, st); }, G = (id, b) => `<g id="${id}">${b}</g>`;
  const inn = (t, a, b) => t >= a && t < b, tue = (t) => t < c.sat, sat = (t) => inn(t, c.sat, c.rew), tue2 = (t) => inn(t, c.rew, c.ban), ban = (t) => inn(t, c.ban, c.sat2), sat2 = (t) => t >= c.sat2, week = (t) => tue(t) || tue2(t);
  /* ================= the shop ================= */
  const KX = 190, STN = [[590, "AMAR"], [970, "ADNAN"], [1350, "FARUK"]], WZ = 1300, BZ = 1230, D = { x0: -400, x1: -130, y0: 110, y1: 640 }, WALL = "#EADCBF", BEN = -620, UP = 110, CLK = [-332, -30 - UP, 66], CAL = [-146, -118 - UP];
  const LEATHER = "#B4533C", LEATH2 = "#96412E";
  const chairBack = (x) => `<g transform="translate(${x} 0)">${rect(-156, 376, 312, 218, LEATHER, 44) + rect(-128, 398, 256, 174, LEATH2, 32)}</g>`;
  const chairFront = (x) => `<g transform="translate(${x} 0)">${rect(-160, 564, 320, 50, LEATHER, 22) + rect(-160, 596, 320, 18, LEATH2, 8) + rect(-194, 492, 46, 106, LEATHER, 18) + rect(148, 492, 46, 106, LEATHER, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10) + rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME)}</g>`;
  const capeG = (id, col) => { const y = FY - 432 + SIT; return `<g id="${id}"><path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="${col}"/><path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="#2B3036"/></g>`; };
  const shins = (col) => [-1, 1].map((sx) => { const x0 = sx < 0 ? -36 : 6; return rect(x0, 552, 30, 84, col, 12) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); }).join("");
  const clipperG = rect(-13, -20, 26, 84, "#23262B", 10) + rect(-13, 10, 26, 8, GOLD) + rect(-15, -34, 30, 18, CHROME, 4) + [-11, -5, 1, 7].map((x) => rect(x, -42, 4, 10, CHROME2)).join("");
  const phoneBack = (w) => rect(-w / 2, -44, w, 88, "#23262B", 11) + rect(-w / 2 + 5, -39, 18, 22, "#15171A", 6) + circ(-w / 2 + 14, -33, 4, "#4A5058") + circ(-w / 2 + 14, -23, 4, "#4A5058");
  const fist = (sk) => [-9, 0, 9].map((y) => line(`M-13 ${y} H10`, sk, 9)).join("");   // fingers wrapped over a held prop
  const finger = (sk) => line("M0 0 L0 -44", sk, 12) + rect(-14, -15, 28, 28, sk, 12) + line("M-8 -2 L10 2", "rgba(0,0,0,.16)", 2.5);
  const openP = (sk) => rect(-16, -18, 32, 32, sk, 12) + [[-11, -18, -42], [-4, -6, -49], [4, 7, -48], [11, 18, -40]].map(([a, b, y]) => line(`M${a} -10 L${b} ${y}`, sk, 9)).join("") + line("M9 2 L27 -13", sk, 10);
  const pointP = (sk) => line("M-4 -5 L-38 -8", sk, 11) + rect(-15, -14, 30, 29, sk, 12) + line("M5 -9 L-6 -23", sk, 10) + line("M-6 2 H-13 M-5 8 H-12", "rgba(0,0,0,.18)", 2.5);
  const mirror = (x) => rect(x - 130, 40, 260, 330, "#CFC6B4", 26) + rect(x - 112, 58, 224, 294, "#DCE8EC", 18) + path(`M${x - 70} 84 L${x + 10} 84 L${x - 70} 240Z`, "rgba(255,255,255,.55)") + rect(x - 160, 400, 320, 24, "#5E3E26", 8)
    + [[-130, "#2E6F8E", 60], [-98, "#E7C266", 44], [80, "#3FA37A", 62], [114, "#F7F3E8", 46]].map(([dx, col, h]) => rect(x + dx, 400 - h, 24, h, col, 6) + rect(x + dx + 7, 400 - h - 12, 10, 14, INK, 3)).join("");
  const calP = (id, day, n, red) => `<g id="${id}">${rect(-95, 40, 190, 196, "#FBF8F0", 6)}${txt(0, 92, 38, red ? "#C8343B" : INK, day, 'letter-spacing="-0.5"')}${txt(0, 212, 128, red ? "#C8343B" : INK, n, 'letter-spacing="-6"')}</g>`;
  function wall() {
    let q = `<path fill-rule="evenodd" fill="${WALL}" d="M-2400 -2400 H3200 V1400 H-2400Z M${D.x0} ${D.y0} H${D.x1} V${D.y1} H${D.x0}Z"/>`;
    for (let x = -2400; x < 3200; x += 120) if (!(x + 40 > D.x0 - 10 && x < D.x1 + 10)) q += rect(x, -2400, 40, 3040, "rgba(255,255,255,.22)");
    q += line(`M${D.x0 - 14} 640 V${D.y0 - 14} H${D.x1 + 14} V640`, "#5E3E26", 28) + rect(35, -384, 430, 92, INK, 20) + txt(250, -322, 44, GOLD, "BRKO BARBER", 'letter-spacing="3"');
    q += mirror(250) + clockG("shc", ...CLK) + STN.map(([x, n]) => mirror(x) + rect(x - 105, -62, 210, 74, INK, 14) + txt(x, -10, 46, GOLD, n, 'letter-spacing="2"')).join("");
    q += `<g transform="translate(${CAL[0]} ${CAL[1]})">${rect(-101, 6, 202, 238, "#B9A67F", 8) + rect(-95, 0, 190, 46, "#C8343B", 8) + circ(-50, 8, 7, "#5E3E26") + circ(50, 8, 7, "#5E3E26") + calP("calS", "SUBOTA", "16", true) + calP("calT", "UTORAK", "15", false)}</g>`;
    for (const [x, col] of [[-760, "#B7D3E6"], [-600, "#F2D6A2"]]) q += rect(x - 46, 20, 92, 116, "#5E3E26", 6) + rect(x - 38, 28, 76, 100, col, 4) + circ(x, 78, 22, "#E4AE84") + path(`M${x - 23} 80 Q${x - 26} 48 ${x} 48 Q${x + 26} 48 ${x + 23} 80 Q${x} 62 ${x - 23} 80Z`, "#2A1D15") + path(`M${x - 30} 128 Q${x - 28} 102 ${x} 102 Q${x + 28} 102 ${x + 30} 128Z`, "#2E5E7E");
    return q;
  }
  const street = rect(-1500, -1600, 4600, 2400, "#CFE3EE") + rect(-1500, 330, 4600, 500, "#B9BDC2") + rect(-900, -600, 420, 930, "#D9C4A3") + rect(-460, -480, 520, 810, "#C9A98A") + Array.from({ length: 18 }, (_, i) => rect(-860 + (i % 6) * 150, -120 + Math.floor(i / 6) * 120, 66, 80, "#8FB3C6", 5)).join("");
  const leaf = G("leaf", rect(D.x0, D.y0, 270, 530, "#5E3E26", 6) + rect(D.x0 + 26, D.y0 + 26, 218, 290, "#BFD8E6", 6) + rect(D.x0 + 26, D.y0 + 340, 218, 150, "#4E3420", 6) + rect(D.x1 - 44, D.y0 + 310, 14, 50, GOLD, 6));
  const bench = rect(-900, 572, 480, 26, "#9A6B43", 8) + rect(-900, 590, 480, 12, "#7A5234", 4) + [-880, -660, -444].map((x) => rect(x, 600, 16, 42, "#5E3E26", 3)).join("");
  const folded = (x, col) => `<g transform="translate(${x} 0)">${rect(-92, 538, 184, 30, col, 12) + rect(-84, 520, 168, 26, col, 12) + line("M-76 534 H76", "rgba(0,0,0,.1)", 4)}</g>`;
  const arms2 = (id, look, sk) => zArm(id + "L", LOOK[look].shirt, sk, 30) + zArm(id + "R", LOOK[look].shirt, sk, 30);
  const fig = (id, look, sk, props = "", over = "") => P2.el(id, LOOK[look], 0, FY) + svgAt(-700, -200, 2600, 1100, props + arms2(id, look, sk) + over);
  const HAIRC = [[-14, 0.1], [22, 0.45], [-40, 0.8], [8, 1.2], [36, 1.6], [-22, 2.0], [14, 2.5], [-6, 2.9]], WHO = { amar: S.c, adnan: S.a, faruk: S.b };
  /* the one photo: the groom, Faruk and Adnan hanging off him */
  const inP = (id, look, x, y, sc, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})"><g transform="translate(-80 -60)">${P2.svg(id, LOOK[look])}</g></g>`;
  const photoG = rect(-86, -150, 172, 300, "#15171A", 24) + `<clipPath id="phc"><rect x="-78" y="-142" width="156" height="284" rx="17"/></clipPath><g clip-path="url(#phc)">` + rect(-78, -142, 156, 284, "#5B2E45") + rect(-78, 60, 156, 90, "#3D1E30") + [[-60, -110], [-20, -124], [24, -116], [60, -104], [-44, -84], [48, -78]].map(([x, y]) => circ(x, y, 6, "#FFE3A0")).join("")
    + inP("phF", "faruk", -44, -62, 0.74, 10) + inP("phA", "adnan", 46, -62, 0.74, -10) + inP("phG", "groom", 0, -36, 0.9) + line("M-72 42 Q-40 66 -18 92", LOOK.faruk.shirt, 20) + circ(-14, 95, 11, S.b) + line("M72 42 Q44 70 22 100", LOOK.adnan.shirt, 20) + circ(18, 103, 11, S.a) + `</g>`;

  W.SET.shop = () => {
    const L = [], add = (z, html, on) => L.push({ Z: z, html, on });
    add(1800, svgAt(-1500, -1600, 4600, 2600, street));
    add(WZ, svgAt(-2400, -2400, 5600, 3800, wall() + planks(640, 1400, 640)));
    add(WZ - 2, svgAt(D.x0, D.y0, 270, 530, leaf));
    add(1285, fig("dinD", "dino", S.b), (t) => inn(t, c.dIn, c.rew)); add(1272, fig("tarD", "tarik", S.c), (t) => sat(t) || (sat2(t) && t < c.cape)); add(1262, fig("mirD", "mirza", S.a), (t) => inn(t, c.mIn, c.rew));
    add(BZ, svgAt(-1200, 0, 900, 660, bench) + fig("tarB", "tarik", S.c) + svgAt(-1200, 0, 900, 700, rect(BEN - 50, 556, 100, 34, LOOK.tarik.pants, 15) + [-1, 1].map((q) => rect(BEN + q * 26 - 15, 568, 30, 62, LOOK.tarik.pants, 11) + ell(BEN + q * 28, 634, 20, 9, "#1c1c1c")).join("")), ban);
    /* the other three stations */
    add(1010, svgAt(400, 200, 1200, 600, STN.map(([x]) => chairBack(x)).join("")));
    add(1004, P2.el("tarS", LOOK.tarik, 590, FY), (t) => t >= c.buzz - 0.02);
    add(1000, svgAt(400, 100, 1200, 800, G("tarSh", `<g transform="translate(590 0)">${shins(LOOK.tarik.pants)}</g>`) + STN.map(([x]) => chairFront(x)).join("") + G("fold", folded(590, "#7FB7A8")) + folded(970, "#D98E73") + folded(1350, "#8E9CCB") + G("tarC", `<g transform="translate(590 0)">${capeG("capeT", "#7FB7A8")}</g>`)));
    add(996, fig("amS", "amarB", S.c, "", G("amCape", path("M-74 0 Q0 16 74 0 L92 150 Q46 138 0 154 Q-46 138 -92 150Z", "#7FB7A8")) + G("amTool", clipperG + fist(S.c))), sat2);
    /* Tuesday's two on the left, behind + in front */
    add(1030, fig("adnan", "adnanB", S.a, "", G("adPh", phoneBack(50) + fist(S.a))), week);
    add(1020, fig("faruk", "farukB", S.b, "", G("faP1", openP(S.b)) + G("faP2", openP(S.b)) + G("faPh", phoneBack(50) + fist(S.b))), week);
    add(1010, svgAt(-300, 200, 600, 600, chairBack(0)));
    add(1001, P2.el("haris", LOOK.haris, 0, FY), week); add(1001, P2.el("vedo", LOOK.edin, 0, FY), sat2);
    add(1000, svgAt(-400, 0, 800, 900, G("shH", shins("#3B4870")) + chairFront(0) + zArm("haF", "#A3C4DA", S.a, 28) + G("haFi", finger(S.a)) + G("cpH", capeG("capeH", "#B7D3E6")) + G("cpV", capeG("capeV", "#E3B7A0")) + HAIRC.map((_, i) => `<path id="hr${i}" d="M-9 0 Q0 -8 9 1 Q1 3 -9 0Z" fill="#4A2F1A" opacity="0"/>`).join("")));
    add(985, fig("ken", "kenanA", S.b, "", G("kTool", clipperG + fist(S.b)) + G("kPh", phoneBack(50) + fist(S.b)) + G("kPalm", openP(S.b)) + G("kFoto", photoG) + G("kFotoF", [22, 52, 82, 112].map((y) => line(`M-100 ${y} H-85`, S.b, 23)).join("") + line("M100 92 L90 34", S.b, 27))));
    add(970, fig("amar", "amarB", S.c, "", zArm("adF", LOOK.adnan.shirt, S.a, 30) + G("amPt", pointP(S.c)) + G("amPh", phoneBack(50) + fist(S.c))), week);
    return L;
  };

  /* ================= the camera: [time, C, move duration (0 = cut), slow push to C2 until the next shot] ================= */
  /* F(x, k, hy, sy): the world height hy sits at screen y sy (hy = a hair top: kenan / amar 222, adnan / faruk ~128, so the frame is cut at the knees) */
  const CUT = 0, F = (x, k, hy, sy) => cam(x, hy + (960 - sy) / k, k), onZ = (x, y, k, z) => ({ x, y, z: z - 1000 / k, r: 0 }), door = (x, k, hy, sy) => onZ(x, hy + (960 - sy) / k, k, 1275), wl = (x, y, k) => onZ(x, y, k, WZ);
  const CAL1 = wl(-210, 50 - UP, 2.35), CH0 = cam(1350, 345, 2.5), satCam = (a, b, z, K, K2) => [[a, CAL1, CUT, wl(-210, 46 - UP, 2.42)], [b, CH0, CUT, CH0], [b + 0.12, K, z, K2]];
  const D1 = door(-258, 3.6, 246, 610), D3 = door(-252, 3.1, 160, 540), TWO = F(35, 2.8, 222, 620);
  const SH = [
    [-1, F(92, 3.3, 222, 440), CUT, F(88, 3.2, 222, 440)],                        // 1 Kenan mid-fade on Haris
    [c.amIn - 0.1, F(20, 2.62, 122, 620), 0.55, F(20, 2.68, 122, 616)],           // … the three lean in around the chair
    [s("k3") - 0.12, F(124, 3.05, 128, 470), 0.5, F(118, 3.15, 128, 466)],        // 3 Kenan
    [c.down, F(8, 2.8, 120, 430), 0.4, F(6, 2.95, 120, 415)],                    // 4 Haris, dead stop, four faces over him
    [c.leanK - 0.1, F(108, 3.05, 128, 500), 0.5, F(100, 3.15, 128, 496)],         // 5
    [s("h6") - 0.1, F(8, 2.75, 120, 430), 0.5, F(6, 2.85, 120, 425)],             // 6 Haris → the others
    [c.push, F(18, 2.65, 120, 440), 0.5, F(18, 2.8, 120, 425)],                   // 7 they push in
    [s("a8") - 0.05, F(-96, 2.95, 120, 480), 0.4, F(-96, 2.98, 120, 480)], [s("d9") - 0.06, F(-26, 2.95, 120, 490), 0.4, F(-26, 3.0, 120, 490)],         // 8, 9
    [s("f10") - 0.08, F(80, 3.0, 128, 500), 0.4, F(84, 3.08, 128, 500)],          // 10
    [s("n11") + 0.04, F(24, 2.62, 120, 440), 0.45, F(28, 2.7, 120, 434)], [c.empty - 0.1, F(64, 2.9, 120, 440), 0.35, F(66, 2.94, 120, 440)],        // 11 one by one
    [s("k12") - 0.12, F(98, 3.05, 128, 490), 0.45, F(94, 3.12, 128, 490)],        // 12
    ...satCam(c.sat, c.pan, 1.0, F(116, 3.0, 222, 430), F(120, 3.1, 222, 430)),  // 13
    [c.bell - 0.02, D1, CUT, D1], [c.dIn - 0.04, D3, 0.4, door(-252, 3.16, 160, 536)],   // 14–16 the doorway
    [c.k17, F(294, 3.15, 222, 570), CUT, F(296, 3.22, 222, 570)],                  // 17 Kenan + the empty chairs
    [c.svi - 0.04, door(-252, 3.16, 160, 536), CUT, door(-250, 3.28, 160, 530)],
    [c.rew + 0.02, F(160, 2.7, 176, 420), CUT, F(170, 2.7, 176, 420)], [c.rewE - 0.02, F(316, 2.6, 176, 96), 0.34, F(316, 2.62, 176, 92)],   // 18 Faruk + his phone
    [c.sentE, F(-150, 3.0, 176, 520), CUT, F(-150, 3.12, 176, 516)],             // Adnan + Amar send theirs
    [c.kUp, F(KX, 2.7, 222, 80), 0.5, F(KX, 2.7, 222, 80)],                       // 19 Kenan + his phone
    [c.pop, F(266, 2.95, 176, 570), CUT, F(267, 3.02, 176, 568)],                 // 20 Faruk over his shoulder
    [c.kBack, F(KX + 66, 2.7, 222, 100), CUT, F(KX + 66, 2.75, 222, 100)],        // 21 Odobri, Odobri, Odbij
    [c.low - 0.02, TWO, CUT, F(33, 2.88, 222, 616)],                              // "… ti radiš."
    [c.what - 0.05, F(-160, 3.0, 176, 580), 0.45, F(-160, 3.08, 176, 578)],      // 22
    [s("k22") - 0.1, F(16, 2.62, 222, 620), 0.4, F(16, 2.66, 222, 618)],
    [c.ban, onZ(BEN + 78, 494, 3.3, BZ), CUT, onZ(BEN + 76, 490, 3.4, BZ)],       // 23
    ...satCam(c.sat2, c.pan2, 0.95, F(290, 2.75, 222, 560), F(290, 2.82, 222, 558)),   // 24
    [c.bell2 - 0.02, D1, CUT, door(-258, 3.7, 246, 608)],                         // 25 the same doorway, nobody behind him
    [c.cape - 0.1, F(476, 3.1, 222, 590), CUT, F(478, 3.2, 222, 588)],
    [c.buzz + 0.02, F(238, 3.3, 222, 560), CUT, F(238, 3.32, 222, 560)], [c.photo, F(238, 4.4, 222, 490), 0.5, F(240, 4.6, 222, 486)],   // 26 the photo: the camera goes to it
    [c.stopB, F(470, 3.2, 222, 580), 0.55, F(470, 3.3, 222, 578)],                // 27 Amar
    [c.turn, F(300, 2.9, 222, 580), 0.5, F(300, 2.95, 222, 578)],
  ];
  const shotAt = (i, t) => { const [a, A, , B] = SH[i], b = i + 1 < SH.length ? SH[i + 1][0] : W.DUR; return mixC(A, B, clamp((t - Math.max(0, a)) / Math.max(0.1, b - Math.max(0, a)))); };
  /* platio-na-maturi: the whole picture (set + hand + phone) is pushed in around (540, py) until the phone is ~820 px wide */
  const pushAt = (t) => (inn(t, c.fUp, c.sentE) ? [lerp(1, 2.1 / 1.44, E(c.tGo + 0.02, c.tGo + 0.5, t)), 1290] : inn(t, c.kUp, c.pop) ? [lerp(1, 2.1 / 1.46, E(c.kUp + 0.22, c.kUp + 0.72, t)), 1440] : [1, 0]);
  function shot(t) {
    let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++;
    let C = shotAt(i, t); const [a, , d] = SH[i]; if (d && t < a + d) C = mixC(shotAt(i - 1, Math.min(t, a)), C, e3(clamp((t - a) / d)));
    C = W.drift(C, t, 0.3); const [pq, py] = pushAt(t); if (pq > 1) { const k = 1000 / (1000 - C.z), wy = C.y + (py - 960) / k; C = Object.assign({}, C, { y: wy - (py - 960) / (k * pq), z: 1000 - 1000 / (k * pq) }); }
    return { s: "shop", C };
  }

  /* ================= the phones: the proven hand rig + the real screens ================= */
  const R = {};
  function mountPhones() {
    const st = document.createElement("style"); st.textContent = App.css; document.head.appendChild(st);
    const host = document.createElement("div"); host.style.cssText = "position:absolute;inset:0;pointer-events:none"; byId("stage").appendChild(host);
    const mk = (k, html, o, time) => { const r = HandPhone.create(o), ph = IPhone.create(r.screenHost, { id: k, time, battery: 71 }); (ph.content || r.screenHost).innerHTML = html(k); host.appendChild(r.el); R[k] = r.el; };
    const dk = { [S.a]: "#E0AE86", [S.b]: "#CF9468", [S.c]: "#B47A54" }, skin = (a) => [a, dk[a]];
    mk("pf", App.request, { skin: skin(S.b), sleeve: [LOOK.faruk.shirt, LOOK.faruk.acc2], mirror: true }, "14:10");
    mk("pk", App.owner, { skin: skin(S.b), sleeve: skin(S.b), mirror: true }, "14:12"); mk("pt", App.client, { skin: skin(S.c), sleeve: [LOOK.tarik.shirt, LOOK.tarik.acc2], mirror: true }, "15:05");
  }
  const rig = (el, up, x, y, sc, r) => { const v = up > 0.001 ? "block" : "none"; if (el.style.display !== v) el.style.display = v; el.style.visibility = "visible"; if (up > 0.001) el.style.transform = `translate(${f1(x)}px,${f1(lerp(2500, y, up))}px) rotate(${r.toFixed(2)}deg) scale(${sc.toFixed(4)})`; };
  const sweep = (t, a, d) => (t >= a && t < a + d ? (t - a) / d : null);
  /* a tap: the dot shows 0.1 s before, the press holds 0.08 s, the screen answers at once */
  const taps = (t, arr) => { let pr = null, dot = null; for (const [a, k, xy] of arr) if (t >= a - 0.2 && t < a + 0.1) { if (t >= a - 0.05 && t < a + 0.08) pr = k; dot = [xy[0], xy[1], clamp((t - a + 0.2) / 0.08) * (t < a + 0.05 ? 1 : 0)]; } return { pr, dot }; };
  function phones(t) {
    const A = App.at, bob = 4 * Math.sin(t * 1.9);
    const [pq, py] = pushAt(t), big = (el, up, x, y, sc, r) => rig(el, up, 540 + (x - 540) * pq, py + (y - py) * pq, sc * pq, r * (pq > 1 ? 0.5 : 1));
    { const on = inn(t, c.rewE, c.sentE) ? E(c.fUp, c.fUp + 0.36, t, eo) : 0; big(R.pf, on, 540, 1080 + bob, 1.44, -1.2);
      if (on) App.poseRequest("pf", Object.assign(taps(t, [[c.tIcon, "icon", A.icon], [c.tGo, "go", A.go], [c.tNx, "nx", A.nx], [c.t16, "d16", A.d16], [c.tSend, "sn", A.send]]), { home: t < c.tIcon + 0.04, splash: 1 - E(c.tIcon + 0.3, c.tIcon + 0.42, t), form: E(c.tGo + 0.03, c.tGo + 0.25, t), month: E(c.tNx + 0.02, c.tNx + 0.12, t), pick: t >= c.t16, sent: E(c.tSend + 0.08, c.tSend + 0.3, t) })); }
    { const one = inn(t, c.kUp, c.pop), two = inn(t, c.kBack, c.low - 0.02); if (two) rig(R.pk, 1 - E(c.down2, c.down2 + 0.24, t, (x) => x * x), 560, 1196 + bob, 1.6, 1); else big(R.pk, one ? E(c.kUp, c.kUp + 0.36, t, eo) : 0, 540, 1124 + bob, 1.46, 1); const on = one || two;
      const o = (a) => clamp((t - a - 0.07) / 0.32);
      if (on) App.poseOwner("pk", Object.assign(taps(t, [[c.tRc, "rc", A.rc], [c.y0, "y0", A.yes], [c.y1, "y1", A.yes], [c.no, "n2", A.no]]), { open: E(c.tRc + 0.03, c.tRc + 0.25, t), out: [o(c.y0), o(c.y1), o(c.no)], empty: E(c.no + 0.3, c.no + 0.4, t), count: t >= c.no + 0.06 ? 0 : t >= c.y1 + 0.06 ? 1 : t >= c.y0 + 0.06 ? 2 : 3 })); }
    { const on = ban(t) ? 1 : 0, X = 742, Y = 1160 + bob * 0.6; rig(R.pt, on, X, Y, 1.43, 2);
      if (on) App.poseClient("pt", { day: tw(t, [[0, 0], [c.wh1, 1, 0.2], [c.wh2, 2, 0.24], [c.wh3, 1, 0.2], [c.wh4, 2, 0.22]]), amar: 0, ok: 0 }); }
  }

  /* ================= acting ================= */
  const noArms = (id) => { const b = byId(id); b.querySelectorAll(".armL,.armR,.armsDown").forEach((q) => q.setAttribute("opacity", 0)); };
  function people(t) {
    const br = (p, a = 1.5) => a * Math.sin(t * 2.1 + p), sway = (p, a = 1.1) => a * Math.sin(t * 1.3 + p);
    const talk = (ids, a = 2.2) => ids.reduce((v, id) => v + (inn(t, s(id), e(id)) ? a * Math.sin((t - s(id)) * 13) : 0), 0);
    const bl = (a) => (a.some((x) => inn(t, x, x + 0.1)) ? 1 : 0);
    /* one standing figure with drawn arms: hands HL / HR in world units */
    const man = (id, X, st, HL, HR, o = {}) => { pose(id, Object.assign({ x: X, s: 1 }, st, { faceX: (st.look || 0) * 0.8 })); if (st.on === false) { setO(id + "L", 0); setO(id + "R", 0); return [HL, HR]; } noArms(id); const k = st.s || 1, sh = { lean: st.lean || 0, bob: st.bob || 0, sit: st.sit || 0, y: st.y || 0 };
      return [drawArm(id + "L", shoulder(X, FY, k, sh, 0), HL, 0, Object.assign({ need: 130, down: Math.abs(HL[0] - X) < 45 || Math.abs(HL[0] - X) > 85, reach: 200 }, o.L || {}, { sleeve: o.sl ?? 0.75 })), drawArm(id + "R", shoulder(X, FY, k, sh, 1), HR, 1, Object.assign({ need: 130, down: Math.abs(HR[0] - X) < 45 || Math.abs(HR[0] - X) > 85, reach: 200 }, o.R || {}, { sleeve: o.sl ?? 0.75 }))]; };
    const prop = (id, on, H, dx = 0, dy = 0, r = 0, k = 1) => { setO(id, on ? 1 : 0); if (on) setT(id, `translate(${f1(H[0] + dx)} ${f1(H[1] + dy)}) rotate(${f1(r)}) scale(${k})`); };
    const mix = (A, B, q) => [lerp(A[0], B[0], q), lerp(A[1], B[1], q)];

    /* --- Haris --- */
    const hM = at(t, [[0, "smile"], [c.off, "stunned"], [c.stopA, "small"], [s("k5"), "nervous"], [s("h6"), "hopeful"], [c.busy + 0.2, "nervous"], [s("n11"), "weigh"], [c.on2 - 0.02, "stunnedO"], [c.rew, "smile"], [c.pop, "stunned"], [c.low, "weigh"], [c.what, "hopeful"]]);
    const hL = tw(t, [[0, 0], [s("a2"), -7], [s("f2"), 7], [c.off, 7], [c.stopA, 0], [s("k5"), 8], [s("h6") + 0.3, -8], [c.push, -7], [s("f10"), 8], [s("n11"), 6], [c.rew, 0], [c.low, 7], [c.what, -8], [s("k22"), 7]], 0.16);
    const jmp = tue(t) ? tw(t, [[0, 0], [c.on2, 1, 0.07], [c.on2 + 0.16, 0, 0.3]]) : 0, hH = -5 * jmp + tw(t, [[0, -3], [c.off, 2], [s("k5"), -5], [s("h6") + 0.3, -7], [c.push, 0], [c.rew, 2]]) + sway(1) + talk(["h4", "h6"]);
    if (week(t)) pose("haris", { sit: SIT, noLegs: true, head: hH, look: hL, faceX: hL * 0.7, lookY: t < c.off ? 0 : -1, mood: hM, blink: bl([1.1, s("k5") + 0.6, s("a8") + 0.4, s("n11") + 0.9, c.low + 0.5]), bob: br(0, 1) + 9 * jmp });
    setO("shH", week(t) || sat2(t) ? 1 : 0); setO("cpH", week(t) ? 1 : 0); setO("cpV", sat2(t) ? 1 : 0);
    const fin = tue(t) ? tw(t, [[0, 0], [c.finger, 1, 0.18], [s("k5") + 0.25, 0, 0.3]]) : 0, FH = [92, lerp(560, 408, fin)];
    drawArm("haF", [84, 540], FH, 1, { off: fin < 0.04, need: 118, sleeve: 0.3 }); prop("haFi", fin > 0.04, FH, 0, 0, 4);
    HAIRC.forEach(([x, a], i) => { const u = (t - a) / 0.75, on = u > 0 && u < 1 && t < c.off; setO("hr" + i, on ? 1 - Math.max(0, u - 0.8) * 5 : 0); if (on) setT("hr" + i, `translate(${f1(44 + x * 0.5 + x * u)} ${f1(300 + 220 * u * u)}) rotate(${f1(160 * u + x * 3)})`); });
    if (sat2(t)) pose("vedo", { sit: SIT, noLegs: true, head: 3 + sway(1), look: t > c.photo ? 7 : 0, faceX: t > c.photo ? 5 : 0, mood: t > c.photo ? "weigh" : "smile", blink: bl([c.sat2 + 1.2, s("k26") + 0.6]), bob: br(0, 1) });

    /* --- Kenan --- */
    const T17 = inn(t, c.sat, c.rew), kM = at(t, [[0, "dry"], [s("a2"), "weigh"], [s("k3"), "dry"], [c.stopA, "stunned"], [s("k5"), "weigh"], [s("h6"), "dry"], [c.busy, "weigh"], [s("a8"), "stunned"], [s("f10"), "stunned"], [s("n11"), "small"], [s("k12"), "dry"], [c.sat, "weigh"], [s("k17"), "stunned"], [c.rew, "dry"], [c.kUp, "weigh"], [c.str, "smile"], [c.pop + 0.1, "dry"], [c.low, "dry"], [s("k22"), "cool"], [c.sat2, "dry"], [c.buzz, "weigh"], [s("k26"), "small"], [c.turn, "stunned"], [c.cta + 0.4, "weigh"]]);
    const kL = tw(t, [[0, -7], [s("a2"), -9], [s("d2") + 0.1, -6], [s("f2") + 0.1, 9], [s("k3"), -8], [c.leanK, -8], [c.help, -9], [s("a8") - 0.1, -9], [s("f10"), 9], [c.lA, -9], [c.lD, -6], [c.lF, -3], [c.empty, 6], [s("k12"), -6], [c.on2, -7], [c.sat, 8, 0.05], [c.k17, 9], [s("k17") + 0.25, -8], [c.rew, -6, 0.05], [c.kUp, 0], [c.pop + 0.15, 9], [c.kBack, 2, 0.02], [c.down2, -9], [c.what, -9], [c.sat2, -7, 0.05], [c.buzz, 6], [s("k26"), 1], [c.turn, 9, 0.5], [c.cta + 1.4, 1]], 0.14);
    const kD = tw(t, [[0, 5], [s("a2"), 0], [c.stopA, 5], [s("k5"), 4], [s("a8") - 0.1, 0], [c.lA, 0], [c.lD, -4], [c.lF, -4], [c.empty, 7], [s("k12"), 0], [c.on2, 5], [c.sat, 0], [c.kUp, 5], [c.pop, 0, 0.02], [c.kBack, 6, 0.02], [c.down2, 0], [c.sat2, 5], [c.buzz, 2], [s("k26"), 0]], 0.14);
    const kl = tw(t, [[0, -5], [c.leanK, -11, 0.35], [c.push, -4, 0.35], [c.on2, -6], [c.sat, 0, 0.02], [c.low, -4], [c.what, 0], [c.sat2, -4], [c.buzz, 0]]), kSt = { lean: kl, bob: br(1.4), head: tw(t, [[0, -5], [s("a2"), 0], [c.leanK, 4], [c.push, 0], [s("a8") - 0.1, -4], [s("f10"), 5], [c.lA, -4], [c.lD, -2], [c.lF, 1], [c.empty, 6], [s("k12"), -2], [c.on2, -6], [c.sat, 0], [c.k17, 5], [s("k17") + 0.3, -4], [c.rew, 0], [c.pop + 0.15, 5], [c.kBack, 0], [c.low, -5], [c.what, -3], [c.sat2, -6], [c.buzz, 2], [c.turn, 8, 0.5]]) + sway(2) + talk(["k3", "k5", "k12", "k17", "k21", "k22", "k26"], 1.4), look: kL, lookY: kD, mood: kM, blink: bl([0.75, s("k5") + 0.9, s("n11") + 0.6, c.kUp + 1.2, s("k22") + 0.5, c.photo + 0.8]) };
    const cutQ = tw(t, [[0, 1], [c.off, 0, 0.3], [c.on2 - 0.12, 1, 0.25], [c.sat, 0, 0.02], [c.sat2, 1, 0.02], [c.buzz - 0.1, 0, 0.3]]), str = 26 * Math.abs(Math.sin((t < c.slow ? t : c.slow + (t - c.slow) * 0.4) * 2.6)) * cutQ, up17 = tw(t, [[0, 0], [c.panE - 0.5, 1, 0.3], [c.rew, 0, 0.02]]);
    /* the small phone is only in his hand in the one shot where the big one is not up (Faruk over his shoulder: cut in, cut out) */
    const bigUp = tue2(t) && (inn(t, c.kUp - 0.02, c.pop) || inn(t, c.kBack, c.low - 0.02)), kph = inn(t, c.pop, c.kBack) ? 1 : 0, foto = tw(t, [[0, 0], [c.photo - 0.05, 1, 0.4], [c.stopB, 0, 0.5]]), shrug = tue(t) ? tw(t, [[0, 0], [c.empty, 1, 0.24], [s("k12") + 0.2, 0, 0.3]]) : 0;
    let HL1 = mix([KX - 66, 500], [66, 352 - str], cutQ); HL1 = mix(HL1, [KX - 92, 384], up17 * (1 - cutQ)); HL1 = mix(HL1, [KX - 34, 452], kph);
    let HR1 = [KX + 66, 516 + br(1, 1)]; HR1 = mix(HR1, [KX + 22, 438], shrug); HR1 = mix(HR1, [KX + 106, 392], foto); if (bigUp) { HL1 = [KX - 58, 536]; HR1 = [KX + 58, 538]; }
    const KHd = man("ken", KX, kSt, HL1, HR1, { sl: -0.75, L: { reach: 260 } });
    prop("kPalm", shrug > 0.3, KHd[1], 0, -2, -10); prop("kTool", !kph && !bigUp && !inn(t, c.kUp, c.sat2), KHd[0], -6, -12, lerp(-14, -64, cutQ)); prop("kPh", kph >= 0.5, KHd[0], 4, -20, 8);
    const fon = t >= c.buzz; setO("kFoto", fon ? 1 : 0); setO("kFotoF", fon ? 1 : 0); if (fon) { const tr = `translate(${f1(KHd[1][0] + 2)} ${f1(KHd[1][1] - 30)}) rotate(${f1(lerp(12, 4, foto))}) scale(0.43)`; setT("kFoto", tr); setT("kFotoF", tr); }

    /* --- Amar, Adnan, Faruk on Tuesday --- */
    if (week(t)) {
      const T1 = tue(t), lA = T1 ? tw(t, [[0, 0], [c.lA, 1, 0.26], [s("k12") + 0.1, 0.2, 0.4]]) : 0, lD = T1 ? tw(t, [[0, 0], [c.lD, 1, 0.26], [s("k12") + 0.15, 0.2, 0.4]]) : 0, lF = T1 ? tw(t, [[0, 0], [c.lF, 1, 0.26], [s("k12") + 0.2, 0.2, 0.4]]) : 0, inA = E(c.amIn, c.amIn + 0.4, t, eb), inD = E(c.adIn, c.adIn + 0.4, t, eb), inF = E(c.faIn, c.faIn + 0.4, t, eb), pq = tw(t, [[0, 0], [c.push + 0.05, 1, 0.3], [s("n11") + 0.1, 0.4], [c.rew, 0, 0.02]]), dn = tue(t) ? tw(t, [[0, 0], [c.down, 1, 0.2], [s("k5"), 0]]) : 0, by = 0;   // v8 (owner): no hand pull at 0:09
     
      const pu = tue2(t) ? tw(t, [[0, 0], [c.rewE, 1, 0.3], [c.kUp, 0, 0.4]]) : 0;
      /* Amar */
      { const X = T1 ? lerp(-520, -148 + 8 * pq, inA) : -108, pt = tue(t) ? tw(t, [[0, 0], [c.point, 1, 0.2], [c.thumb, 0, 0.25]]) : 0, wh = tue2(t) ? tw(t, [[0, 0], [c.what, 1, 0.2], [s("k22"), 0.15, 0.4]]) : 0;
        const lk = tw(t, [[0, 9], [c.down, 8], [c.busy, -8], [c.push, 9], [c.point, -6], [c.point + 0.5, 9], [c.rew, 2, 0.02], [c.kUp, 9], [c.no, 9]], 0.14), st = { lean: (T1 ? lerp(4, 7, pq) : 5) * (1 - pt * 0.5) + 3 * dn + 9 * lA, bob: br(0.4), head: 2 + 7 * dn - 5 * by + sway(0.7) + talk(["a2", "a8", "a22"]), look: lk, lookY: lerp(lerp(0, 5, dn), -4, by) + 5 * pu, mood: at(t, [[0, "hopeful"], [c.down, "stunned"], [c.busy, "weigh"], [c.push, "dry"], [s("a8"), "furious"], [s("n11"), "weigh"], [c.rew, "dry"], [c.pop, "weigh"], [c.low, "stunned"], [c.what, "stunnedO"], [s("k22"), "stunned"], [c.pat, "small"]]), blink: bl([c.push + 0.3, c.kUp + 0.7, c.pat + 0.35]) };
        let l = [X - 66, 512], r = [X + 70, 508]; l = mix(l, [X - 98, 344], pt); l = mix(l, [X - 96, 420], wh); r = mix(r, [X + 92, 424], wh); r = mix(r, [X + 34, 430], pu); r = mix(r, [X + 26, 428], by);
        const H = man("amar", X, st, l, r, { L: { down: pt < 0.5 } }); prop("amPt", pt > 0.5, H[0], 0, 0, 6); prop("amPh", pu > 0.4, H[1], 2, -20, 8); }
      /* Adnan: a bit taller, behind Amar */
      { const X = T1 ? lerp(-420, -52, inD) - 24 * lD : -216 - 72 * E(c.down2, c.low, t), ph = T1 ? tw(t, [[0, 0], [c.thumb, 1, 0.2], [c.lA, 0, 0.3]]) : pu * 0.8, pat = tue2(t) ? tw(t, [[0, 0], [c.pat - 0.14, 1, 0.16]]) : 0, pk = pat * 14 * Math.max(0, Math.sin(clamp((t - c.pat) / 0.6) * Math.PI * 2));
        const st = { s: 1.18 + 0.1 * lD, y: T1 ? -34 + 12 * lD : 0, lean: T1 ? 2 + 2 * pq + 5 * lD : 9, bob: br(1.9), head: 1 + 6 * dn + 6 * (by > 0.4 ? 1 : 0) + sway(2.2) + talk(["d2", "d9"]), look: tw(t, [[0, 9], [c.down, 5], [c.busy, -8], [c.push, 9], [s("n11"), 9], [c.rew, 4, 0.02], [c.kUp, 9], [c.pat, 7]], 0.14), lookY: lerp(0, 5, Math.max(dn, by, pu)), mood: at(t, [[0, "grin"], [s("k3"), "hopeful"], [c.down, "stunned"], [c.busy, "weigh"], [c.push, "grin"], [s("d9"), "furious"], [s("n11"), "weigh"], [c.rew, "smile"], [c.y1, "grin"], [c.what, "weigh"], [c.pat, "smile"]]), blink: bl([c.amIn + 1.1, s("n11") + 0.3, c.low + 0.3]) };
        let r = [X + 84, 480], l = [X - 70, 510]; l = mix(l, T1 ? [X - 66, 226] : [X - 22, 386], ph); 
        const H = man("adnan", X, st, l, r, { sl: -0.75, R: { need: 150, off: pat > 0.05 } }); { const A1 = shoulder(X, FY, st.s, { lean: st.lean, bob: st.bob }, 1); drawArm("adF", A1, mix([X + 84, 500], [-154, 408 - pk], pat), 1, { off: pat <= 0.05, need: 96, down: true, sleeve: -0.75 }); } prop("adPh", ph > 0.3 && pat < 0.2, H[0], 4, -22, -8); }
      /* Faruk: behind Kenan's right shoulder */
      { const pp = tue2(t) ? tw(t, [[0, 0], [c.pop, 1, 0.22], [c.kBack, 0, 0.3]]) : 0, gone = tue2(t) ? tw(t, [[0, 0], [c.kBack, 1, 0.02], [c.low, 0, 0.4]]) : 0, aw = tue(t) ? tw(t, [[0, 0], [c.arms, 1, 0.2], [s("n11") + 0.1, 0, 0.3]]) : pp;
        const X = T1 ? lerp(560, 92, inF) + 20 * lF : 326 + 14 * pp + 320 * gone, st = { s: (T1 ? 1.16 : 1.12) + 0.1 * lF, y: -10 * aw - (T1 ? 34 - 12 * lF : 0), lean: T1 ? -1 - 2 * pq - 5 * lF : -6 - 3 * aw, bob: br(2.7) + 5 * Math.abs(Math.sin((t - c.arms) * 9)) * (aw > 0.9 && pp < 0.1 ? 1 : 0), head: -2 - 6 * dn + 6 * by + sway(1.2) + talk(["f2", "f10", "f20"], 2.8), look: tw(t, [[0, 8], [c.down, -6], [c.busy, 7], [c.push, 8], [c.rew, -1, 0.02], [c.sentE, -9]], 0.14), lookY: lerp(lerp(0, 5, Math.max(dn, pu)), -6, by), mood: at(t, [[0, "grin"], [s("k3"), "hopeful"], [c.down, "stunned"], [c.busy, "weigh"], [c.push, "furious"], [s("n11"), "dry"], [c.rew, "smile"], [c.pop, "grin"], [c.low, "smile"]]), blink: bl([c.faIn + 0.7, c.busy + 0.4, c.tGo, c.low + 0.4]) };
        let l = [X - 72, 506], r = [X + 72, 510]; l = mix(l, [X - 104, 344], aw * (tue(t) ? 0 : 0)); r = mix(r, T1 ? [X + 74, 140] : [X + 108, 316], aw); if (!T1) l = mix(l, [X - 92, 452], aw);
        const H = man("faruk", X, st, l, r, { R: { down: aw < 0.5 }, L: {} }); prop("faP2", aw > 0.4, H[1], 0, -4, 12); prop("faP1", false, H[0]); prop("faPh", false, H[0]); }
    }
    /* --- the doorway --- */
    const dk2 = sat2(t), wave = (X, id, st, HL, HR) => man(id, X, st, HL, HR, {});
    if (sat(t) || (dk2 && t < c.cape)) { const b = dk2 ? c.bell2 : c.bell, q = E(b - 0.04, b + 0.3, t, eo), X = -265 - 22 * (dk2 ? 0 : E(c.dIn, c.dIn + 0.4, t)), low = tw(t, [[0, 0], [c.mIn, 0, 0.2]]);
      wave(X, "tarD", { on: t > b - 0.1, s: lerp(0.94, 1, q), bob: br(0.3) + low, head: talk(["t14", "t17", "t25"]) + sway(0.4) + 2, look: 5, mood: dk2 ? "smile" : at(t, [[0, "smile"], [c.dIn + 0.2, "weigh"], [c.mIn + 0.2, "stunned"], [c.svi, "hopeful"]]), blink: bl([b + 1.0]) }, [X - 60, 508], [X + 62, 506]);
      if (!dk2) { const u = E(c.dIn, c.dIn + 0.3, t, eb), v = E(c.mIn, c.mIn + 0.3, t, eo), XD = lerp(-250, -166, u), XM = lerp(-330, -352, v);
        man("dinD", XD, { on: t >= c.dIn, s: 1.16, y: 130 * (1 - u), lean: lerp(4, -3, u), bob: br(1.1), head: -3 + talk(["i15", "i17"]), look: 4, mood: at(t, [[0, "hopeful"], [c.mIn + 0.2, "stunned"], [c.svi, "hopeful"]]) }, [XD - 50, 510 + 130 * (1 - u)], [XD + 66, 508 + 130 * (1 - u)]);
        man("mirD", XM, { on: t >= c.mIn, s: 0.95, y: lerp(400, 72, v), lean: lerp(16, 8, v), bob: br(2.1), head: 4 + talk(["m16", "m17"]), look: 7, mood: "hopeful" }, [XM - 56, 590 + 328 * (1 - v)], [XM + 58, 586 + 328 * (1 - v)]); } }
    const dq = week(t) || ban(t) ? 1 : dk2 ? tw(t, [[0, 1], [c.bell2 - 0.16, 0.14, 0.2], [c.cape, 1, 0.4]]) : tw(t, [[0, 1], [c.bell - 0.16, 0.14, 0.2]]); setT("leaf", `translate(${D.x0} 0) scale(${dq.toFixed(3)} 1) translate(${-D.x0} 0)`);
    /* --- Tarik on the bench --- */
    if (ban(t)) man("tarB", BEN, { sit: 62, noLegs: true, bob: br(0.5, 1), head: 5 + sway(0.6), look: 7, lookY: 6, mood: at(t, [[0, "hopeful"], [c.wh2, "weigh"], [c.wh4, "stunned"]]), blink: bl([c.wh1 + 0.3]) }, [BEN - 44, 560], [BEN + 40, 560], { R: { off: true } });   // v7: one arm holds the phone out (the rig), the other rests on his knee

    /* --- Amar's station on the second Saturday --- */
    const seated = t >= c.buzz - 0.02; setO("tarSh", seated ? 1 : 0); setO("tarC", seated ? 1 : 0); setO("fold", sat2(t) ? 0 : 1);
    if (seated) pose("tarS", { sit: SIT, noLegs: true, head: -3 + sway(2), look: t > c.photo ? -5 : 0, faceX: -2, mood: t >= c.backB ? "grin" : "smile", blink: bl([c.photo + 0.5]), bob: br(0.8, 1) });
    if (sat2(t)) { const X = 400, cq = seated ? 1 : 0, op = E(c.cape, c.cape + 0.22, t, eb), str2 = 22 * Math.abs(Math.sin((t - c.buzz) * 2.4));
      let l = [X - 66, 505], r = [X + 64, 470]; if (!seated) { l = mix([X - 26, 452], [X + 70, 392], 0); r = mix([X + 40, 452], [X + 76, 400], op); l = mix(l, [X - 58, 396], op); } else r = [514, 344 - 0.7 * str2];
      const lk = seated ? tw(t, [[0, 8], [c.photo + 0.3, 8]]) : -6, st = { lean: seated ? 5 : 0, bob: br(1.2), head: (seated ? 6 : 0) + sway(0.8) + talk(["a25", "a27"], 1.6), look: lk, lookY: seated ? 6 : 0, mood: seated ? at(t, [[0, "dry"], [s("a27"), "dry"]]) : at(t, [[0, "dry"], [c.cape, "smile"]]), blink: bl([c.sat2 + 1.6, c.photo + 1.0]) };
      const H = man("amS", X, st, l, r, { R: { reach: 220, need: 140, down: !op || seated }, L: { down: !seated } }); setO("amCape", seated ? 0 : 1); if (!seated) { const mx = (H[0][0] + H[1][0]) / 2, my = (H[0][1] + H[1][1]) / 2; setT("amCape", `translate(${f1(mx)} ${f1(my - 4)}) scale(${f1(lerp(0.5, 0.95, op))} ${lerp(0.5, 1.12 + 0.05 * Math.sin(t * 16) * (1 - op), op).toFixed(2)})`); }
      prop("amTool", cq, H[1], 8, -6, 58); }

    /* --- the wall: calendar + clock --- */
    const fl = sat(t) ? E(c.flip, c.flip + 0.28, t, (x) => x * x) : sat2(t) ? 1 : 0; setT("calT", `translate(0 ${f1(40 + 0 * fl)}) scale(1 ${(1 - fl).toFixed(3)}) translate(0 -40)`); setO("calT", fl < 0.99 ? 1 : 0);
    poseClock("shc", CLK[0], CLK[1], sat(t) || sat2(t) ? 600 : 850);
    phones(t);
  }

  /* tails: to the hair top by default; o.hd = another point of the speaker (the cheek, the chin) */
  const hd = (x, Zl, y = 226) => () => ({ x, y, Zl }), B = (id, who, cx, slot, top, lines, o = {}) => Object.assign({ a: s(id) - 0.03, b: e(id) + 0.08, who, cx, top, lines, slot }, o);
  const CHIN = hd(2, 1001, 462), ADN = { b: s("k3") - 0.06 };
  const bubbles = [
    B("a2", "amar", 240, 0, 640, ["Svadba."], ADN), B("d2", "adnan", 610, 1, 420, ["Svadba."], ADN), B("f2", "faruk", 740, 2, 270, ["Svadba, brate!"], ADN),
    B("k3", "kenan", 770, 0, 296, ["Čija svadba?"]), B("h4", "haris", 600, 0, 1420, ["Moja."], { b: c.backA - 0.02, hd: CHIN, rel: [70, 46] }), B("k5", "kenan", 740, 0, 290, ["A mene kad si", "mislio zvati?"]), B("h6", "haris", 600, 0, 1390, ["Pa… neko", "mora raditi."], { b: c.busy + 0.2, hd: CHIN, rel: [40, 46] }),
    B("a8", "amar", 380, 0, 1390, ["Rekao sam ti", "na stepenicama!"], { a: s("a8") + 0.16, b: s("d9") - 0.04, hd: hd(-138, 970, 382), rel: [0, 62] }), B("d9", "adnan", 860, 1, 290, ["Ja sam", "ti pisao!"], { b: s("f10") - 0.02 }), B("f10", "faruk", 760, 2, 290, ["Ja još u", "oktobru!"], { b: s("n11") + 0.02 }),
    B("k12", "kenan", 740, 0, 310, ["Dogovorite se."], { b: c.sat - 0.02 }),
    B("t14", "tarD", 540, 0, 376, ["Ja sam kod", "Amara u deset."], { b: s("i15") - 0.04 }), B("i15", "dinD", 720, 1, 356, ["Ja kod Adnana."], { b: c.k17, hd: hd(-160, 1285, 190), rel: [-40, -142] }), B("m16", "mirD", 770, 2, 1210, ["Ja kod Faruka."], { b: c.k17 }),
    B("k17", "kenan", 660, 0, 760, ["Svi u deset?"], { b: c.svi - 0.05, hd: hd(KX + 50, 985, 318) }), B("t17", "tarD", 240, 0, 590, ["Svi."], { b: c.rew }), B("i17", "dinD", 820, 1, 500, ["Svi."], { b: c.rew }), B("m17", "mirD", 650, 2, 1210, ["Svi."], { b: c.rew }),
    B("f20", "faruk", 600, 0, 390, ["Jesam rekao?!"], { b: c.kBack }), B("k21", "kenF", 800, 0, 330, ["Faruk može."], { b: L2("k21", "Adnan") - 0.04 }), B("k21", "kenF", 800, 0, 330, ["Adnan može."], { a: L2("k21", "Adnan"), b: c.amr - 0.06 }), B("k21", "kenan", 720, 0, 430, ["Amare, ti radiš."], { a: c.low, b: c.what - 0.04 }),
    B("a22", "amar", 800, 0, 550, ["Što baš ja?!"], { a: s("a22") + 0.12, b: s("k22") - 0.08, rel: [70, -150] }), B("k22", "kenan", 800, 0, 430, ["Zadnji si", "tražio."], { a: s("k22") + 0.06, b: Math.min(e("k22") + 0.3, c.ban) }),
    B("t25", "tarD", 540, 0, 376, ["Ja sam kod", "Amara u deset."], { b: c.cape - 0.12 }), B("a25", "amS", 330, 0, 430, ["Sjedi, brate."], { b: c.buzz }), B("k26", "kenan", 360, 0, 270, ["A mene niko", "nije zvao."], { b: c.stopB }), B("a27", "amS", 420, 0, 430, ["Neko mora raditi."], { b: c.cta - 0.1 }),
  ];
  function L2(id, w) { const L = W.T.lines[id], i = L.text.indexOf(w); return L.times[i]; }
  return { sets: [["shop", {}, "shop"]], shot, pose: { shop: people }, bubbles, sharp: [[0, 99]], init: mountPhones,
    heads: { kenF: hd(KX + 50, 985, 326), kenan: (t) => ({ x: KX + (t < c.sat ? (t > c.leanK && t < c.push ? -38 : -18) : inn(t, c.low - 0.1, c.ban) ? -12 : 4), y: 222, Zl: 985 }), haris: hd(0, 1001, 290), amar: (t) => ({ x: tue(t) ? -136 : -92, y: 226, Zl: 970 }), adnan: (t) => ({ x: tue(t) ? -34 : -200, y: tue(t) ? 122 : 134, Zl: 1030 }), faruk: (t) => ({ x: tue(t) ? 108 : 312, y: tue(t) ? 126 : 176, Zl: 1020 }), tarD: (t) => ({ x: sat(t) && t > c.dIn ? -284 : -258, y: 246, Zl: 1272 }), dinD: hd(-160, 1285, 160), mirD: hd(-270, 1262, 402), amS: hd(404, 996) } };
};
