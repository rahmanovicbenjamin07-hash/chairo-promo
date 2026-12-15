  /* ---------------------------------------------------------------- THE SHOP (the only set) ---------------------------------------------------------------- */
  const DY = 640, SIT = 70, TOP = DY - 432;
  const HX = -346, HZl = 1200, WZ = 1300;                  // v2: the father on the couch by the wall, in the background
  /* v3 (owner): the barber shorter + lower, the client bigger (a grown man), the chair a little smaller, so the client fills it */
  const MS = 0.74, MA = [54, 385], CS = 1.04, GS = 1.2;
  const gAt = (S0, X, Y) => (h) => `<g transform="translate(${X} ${Y}) scale(${S0}) translate(${-X} ${-Y})">${h}</g>`, dAt = (S0, X, Y) => (h) => `<div style="position:absolute;left:0;top:0;width:0;height:0;transform-origin:${X}px ${Y}px;transform:scale(${S0})">${h}</div>`;
  const gM = gAt(MS, MA[0], MA[1]), dM = dAt(MS, MA[0], MA[1]), gC = gAt(CS, 0, 640), gG = gAt(GS, 0, 640), dG = dAt(GS, 0, 640);
  const ZX = 58, ZY = 410, ZS = 1.35;                      // Miro behind the barber chair (the chair + the cape hide where his legs end)
  /* v3: on the wall everything hangs on one axis: the name, a striped pole on each side, the round clock under it */
  const WX = -125, SGY = -342, CK = { x: WX, y: -178, r: 76 }, PLX = 246, PLY = -318, PLH = 150, PLP = 72;
  const WC = { wall: "#CFE0EA", st: "rgba(255,255,255,.28)", wain: "#33557A", wainL: "#3F658D", trim: "#E7C266" };
  const ctTop = () => 2100;

  /* only what the story uses: the name of the shop and the time */
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, WC.wall);
    for (let x = -4200; x < 4200; x += 130) s += rect(x, -3000, 50, 3300, WC.st);
    s += rect(-4200, 180, 8400, 1400, WC.wain) + rect(-4200, 164, 8400, 24, WC.trim);
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 226, 252, 420, WC.wainL, 10);
    s += rect(WX - 190, SGY - 60, 380, 120, INK, 20) + txt(WX + 3, SGY + 29, 80, GOLD, "MIRO", 'letter-spacing="6"');
    return s + pole("plA", WX - PLX) + pole("plB", WX + PLX) + clockG("ck", CK.x, CK.y, CK.r);
  }
  /* a barber pole: the stripes climb all the time (they stop only in the freeze) */
  function pole(id, x) {
    const w = 44, y0 = PLY - PLH / 2, y1 = PLY + PLH / 2; let b = "";
    for (let i = -2; i < 5; i++) { const y = y0 + i * PLP, st = (dy, col) => path(`M${x - w} ${y + dy + 34} L${x + w} ${y + dy - 34} V${y + dy - 16} L${x - w} ${y + dy + 52}Z`, col); b += st(0, "#C8343B") + st(36, "#2F6DA3"); }
    const cap = (y, s) => rect(x - 30, y - 8, 60, 16, CHROME, 6) + path(`M${x - 21} ${y - 8 * s} Q${x - 19} ${y - 30 * s} ${x} ${y - 30 * s} Q${x + 19} ${y - 30 * s} ${x + 21} ${y - 8 * s}Z`, CHROME2) + circ(x, y - 33 * s, 7, CHROME);
    return rect(x - 8, y0 - 10, 16, PLH + 20, CHROME2) + `<clipPath id="${id}c">${rect(x - w / 2, y0, w, PLH, "#000")}</clipPath><g clip-path="url(#${id}c)">${rect(x - w / 2, y0, w, PLH, "#FBF8F0")}<g id="${id}">${b}</g>${rect(x + w / 2 - 12, y0, 12, PLH, "rgba(0,0,0,.12)")}${rect(x - w / 2 + 6, y0, 6, PLH, "rgba(255,255,255,.4)")}</g>` + cap(y0, 1) + cap(y1, -1);
  }
  const LEATHER = "#C8453F", LEATH2 = "#A93632";
  function chairBack() {
    let s = rect(-56, 330, 112, 60, LEATHER, 24) + rect(-20, 350, 40, 40, CHROME2, 6);
    return s + rect(-156, 376, 312, 218, LEATHER, 44) + rect(-128, 398, 256, 174, LEATH2, 32);
  }
  function chairFront() {
    let s = rect(-160, 564, 320, 50, LEATHER, 22) + rect(-160, 596, 320, 18, LEATH2, 8);
    s += rect(-194, 492, 46, 106, LEATHER, 18) + rect(148, 492, 46, 106, LEATHER, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10);
    return s + rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME);
  }
  const lap = (pc, x, y0, y1, w = 34) => [-1, 1].map((sx) => { const cx = x + sx * 23; return rect(cx - w / 2, y0, w, y1 - y0, pc, 13) + ell(cx, y0 + 9, w / 2 + 3, 15, pc) + ell(cx + sx * 4, y1, 22, 10, "#1c1c1c"); }).join("");
  /* v3: a fitted cape in the client's own scale: shoulders, elbows on the rests, the hem above the knees */
  function cape() {
    const y = TOP + SIT - 10;
    let s = "";
    /* his forearms on the rests: a grown man sitting back, not a tent */
    for (const q of [-1, 1]) { s += line(`M${q * 80} ${y + 240} L${q * 138} ${y + 236}`, S.a, 25) + line(`M${q * 94} ${y + 250} L${q * 134} ${y + 247}`, "rgba(0,0,0,.08)", 5);
      for (let i = 0; i < 4; i++) s += rect(q * 148 - 14 + 0, y + 222 + i * 8.2, 28, 8.6, S.a, 4.3, 'stroke="#D9A57C" stroke-width="1.4"'); }
    s += `<path d="M-36 ${y + 172} Q-78 ${y + 177} -88 ${y + 206} Q-100 ${y + 244} -100 ${y + 282} L-94 ${y + 312} Q-74 ${y + 306} -54 ${y + 320} Q-28 ${y + 310} 0 ${y + 322} Q28 ${y + 310} 54 ${y + 320} Q74 ${y + 306} 94 ${y + 312} L100 ${y + 282} Q100 ${y + 244} 88 ${y + 206} Q78 ${y + 177} 36 ${y + 172} Q0 ${y + 190} -36 ${y + 172}Z" fill="#F7F3E8"/>`;
    s += line(`M-64 ${y + 208} Q-74 ${y + 250} -66 ${y + 306} M64 ${y + 208} Q74 ${y + 250} 66 ${y + 306} M-23 ${y + 214} Q-29 ${y + 262} -25 ${y + 308} M23 ${y + 214} Q29 ${y + 262} 25 ${y + 308}`, "#DDD4C0", 4.5);
    return s + `<path d="M-38 ${y + 168} Q0 ${y + 190} 38 ${y + 168} L41 ${y + 184} Q0 ${y + 206} -41 ${y + 184}Z" fill="#3E7CA6"/>`;
  }
  /* the couch under the clock */
  const CGR = "#4E8F78", CGR2 = "#3F7864", CGR3 = "#5EA089", CGR4 = "#74B39D", CLN = "#2F5F4E", CED = `stroke="${CLN}" stroke-width="4"`;
  /* v3 (owner): not plain any more: two buttoned back cushions, a dark gap, the seat seen from above (lighter), piping, a front with seams */
  const couchB = () => {
    let s = ell(HX + 14, 692, 310, 18, "rgba(0,0,0,.18)") + rect(HX - 238, 664, 24, 32, WOODD, 6) + rect(HX + 242, 664, 24, 32, WOODD, 6);
    s += rect(HX - 226, 384, 480, 270, CGR2, 46, CED) + line(`M${HX - 186} 398 H${HX + 214}`, CGR3, 5);
    for (const x of [HX - 204, HX + 18]) { s += rect(x, 412, 214, 150, CGR3, 28, CED);
      for (const q of [54, 107, 160]) s += line(`M${x + q} 416 Q${x + q + (q - 107) * 0.06} 486 ${x + q} 552`, "rgba(47,95,78,.55)", 3.5);
      for (const q of [54, 107, 160]) for (const v of [452, 506]) s += circ(x + q, v, 6, CLN) + circ(x + q - 1.5, v - 1.5, 3, CGR4); }
    s += rect(HX - 206, 540, 440, 22, CLN, 6);
    return s + path(`M${HX - 200} 554 H${HX + 228} L${HX + 240} 594 H${HX - 212}Z`, CGR4, CED) + line(`M${HX + 14} 556 V592`, CLN, 4);
  };
  const couchF = () => {
    let s = "";
    for (const x of [HX - 214, HX + 14]) s += rect(x, 586, 228, 40, CGR3, 14, CED) + line(`M${x + 14} 596 H${x + 214}`, CGR4, 4);
    s += rect(HX - 220, 624, 468, 46, CGR, 10, CED);
    for (const q of [-118, -14 + 28, 146]) s += line(`M${HX + q} 632 V662`, "rgba(47,95,78,.6)", 3.5);
    const arm = (x) => rect(x, 478, 66, 194, CGR, 26, CED) + rect(x + 12, 494, 42, 162, CGR3, 18, `stroke="rgba(47,95,78,.6)" stroke-width="3.5"`) + circ(x + 33, 518, 6, CLN) + circ(x + 31.5, 516.5, 3, CGR4);
    return s + arm(HX - 262) + arm(HX + 224);
  };

  /* ---- the newspaper, open: (0,0) = the middle of the fold; what we see is its outside: the back page (left) + the front page (right) ---- */
  const PW = 112, PH = 124, PAPER = "#F3EEDF", PAPER2 = "#E6DFCB", PRINT = "#4A4A4A";
  const rows = (x, y, w, n, st = 11, col = "#B9B2A0") => Array.from({ length: n }, (_, i) => rect(x, y + i * st, i === n - 1 ? w * 0.6 : w, 5, col, 2)).join("");
  function paperG() {
    let s = path(`M0 ${-PH + 8} L${-PW} ${-PH} V${PH} L0 ${PH + 8}Z`, PAPER2) + path(`M0 ${-PH + 8} L${PW} ${-PH} V${PH} L0 ${PH + 8}Z`, PAPER);
    /* the back page: a football picture + columns */
    s += rect(-100, -104, 88, 66, "#6FA86B", 3) + line("M-56 -104 V-38 M-100 -88 H-86 V-54 H-100 M-12 -88 H-26 V-54 H-12", "#FBF8F0", 3) + circ(-56, -71, 13, "none", 'stroke="#FBF8F0" stroke-width="3"') + rows(-100, -26, 40, 11) + rows(-52, -26, 40, 11);
    /* the front page */
    s += `<text x="57" y="-84" font-family="Plus Jakarta Sans" font-weight="800" font-size="23" fill="${INK}" text-anchor="middle" letter-spacing="0.5">NOVINE</text>` + rect(12, -76, 90, 4, "#C8343B");
    s += txt(57, -46, 24, INK, "SVE SE") + txt(57, -22, 24, INK, "SAZNA!") + rect(12, -8, 90, 56, "#8FB3C9", 3) + circ(57, 14, 12, "#E4AE84") + path("M34 48 Q36 28 57 28 Q78 28 80 48Z", "#8C2F39") + rows(12, 58, 42, 5) + rows(60, 58, 42, 5);
    return s + line(`M0 ${-PH + 8} V${PH + 8}`, "rgba(0,0,0,.18)", 4);
  }
  /* v3 (owner): he RIPS it: the same paper twice, each cut along one jagged line near the fold, with the white torn edge */
  const JAG = [[7, -118], [-6, -100], [8, -84], [-3, -66], [10, -48], [-8, -30], [5, -12], [-5, 8], [9, 26], [-7, 44], [6, 62], [-4, 80], [8, 98], [-6, 116], [2, 136]];
  const halfG = (id, sd) => { const J = JAG.map(([x, y]) => `${x} ${y}`), o = sd * (PW + 30), E1 = JAG.map(([x, y], i) => `${x - sd * (i % 2 ? 1 : 4)} ${y}`), E2 = JAG.map(([x, y], i) => `${x + sd * (i % 2 ? 11 : 7)} ${y + 2}`).reverse();
    return `<g id="${id}" opacity="0"><clipPath id="${id}c"><path d="M${o} -150 L${J.join(" L")} L${o} 160Z"/></clipPath><g clip-path="url(#${id}c)">${paperG()}${path(`M${E1.join(" L")} L${E2.join(" L")}Z`, "#FFFEFA")}</g></g>`; };
  const SCR = [[-17, -26, 1], [18, -34, 1.2], [27, -44, 0.9], [-29, -20, 1], [22, -18, 0.8], [-22, -14, 1.1]];
  const scrapG = () => SCR.map((q, i) => `<g id="scr${i}" opacity="0">${path(["M-9 -6 L6 -9 L10 4 L-3 9Z", "M-8 -8 L9 -3 L3 8 L-9 5Z", "M-6 -9 L8 -5 L5 7 L-8 6Z"][i % 3], i % 2 ? "#FFFEFA" : PAPER2)}</g>`).join("");
  const pageG = () => path(`M0 ${-PH + 8} L${PW} ${-PH} V${PH} L0 ${PH + 8}Z`, "#FBF8F0") + rows(14, -96, 84, 18) + line(`M${PW} ${-PH} V${PH}`, "rgba(0,0,0,.12)", 3);
  const fing = (id, side) => `<g id="${id}">${[0, 1, 2, 3].map((i) => rect(side ? -22 : -4, -22 + i * 11, 26, 10, S.b, 5) + line(`M${side ? -18 : 0} ${-11 + i * 11} h18`, "rgba(0,0,0,.10)", 1.5)).join("")}</g>`;
  const scissG = (id) => `<g id="${id}"><g class="b1"><path d="M-5 0 L-3 -74 Q2 -80 5 -72 L6 0Z" fill="${CHROME}"/><circle cx="-13" cy="22" r="12" fill="none" stroke="#2B3036" stroke-width="7"/></g><g class="b2"><path d="M-6 0 L-5 -72 Q-2 -80 3 -74 L5 0Z" fill="${CHROME2}"/><circle cx="13" cy="22" r="12" fill="none" stroke="#2B3036" stroke-width="7"/></g></g>`;
  /* a time of his own (only after the freeze) */
  const tagT = (id, time) => `<g id="${id}" opacity="0">${rect(-96, -46, 192, 86, "#FBF8F0", 43, `stroke="${INK}" stroke-width="6"`)}${txt(0, 18, 60, INK, time, 'letter-spacing="-1"')}</g>`;
  let hairs = ""; for (let i = 0; i < 10; i++) hairs += `<path id="fh${i}" d="M-9 0 q9 -9 18 0" stroke="${GHAIR}" stroke-width="7" fill="none" stroke-linecap="round" opacity="0"/>`;

  const DAD_ON = (t) => t < c.slide + 0.26;
  function shopSet() {
    makeSet("shop", [
      { Z: WZ, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: HZl, html: svgAt(-5000, 500, 10000, 1300, planks(500, 1800, 640)) },
      /* the background: the couch, the father */
      { Z: HZl, html: svgAt(-800, 200, 1000, 700, couchB()) },
      { Z: HZl, html: P2.el("dad", LOOK.dad, HX, DY), on: DAD_ON },
      { Z: HZl, html: svgAt(-800, 200, 1000, 700, `${couchF()}<g id="dLap">${lap(LOOK.dad.pants, HX, 572, 692, 38)}${zArm("aL", LOOK.dad.shirt, S.b, 30)}${zArm("aR", LOOK.dad.shirt, S.b, 30)}</g><g id="pap">${paperG()}<g id="page" opacity="0">${pageG()}</g></g>${scrapG()}${halfG("ripL", -1)}${halfG("ripR", 1)}<g id="dFin">${fing("fL", 0)}${fing("fR", 1)}</g>${tagT("tgD", "18:00")}`) },
      /* the foreground: Miro, the client */
      { Z: 1000, html: svgAt(-400, -300, 800, 1000, gM(rect(ZX - 64, 330, 128, 330, "#2B3036", 10))) },
      { Z: 1000, html: dM(P2.el("miro", LOOK.miro, ZX, ZY)) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, gC(chairBack())) },
      { Z: 1000, html: dG(P2.el("guy", LOOK.guy, 0, DY)) },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, gC(chairFront()) + gG(lap(LOOK.guy.pants, 0, 548, 645))) },
      { Z: 1000, html: svgAt(-600, -800, 1500, 1500, gG(`<g id="cape">${cape()}</g>`)) },
      { Z: 1000, html: svgAt(-400, -300, 800, 900, gM(zArm("kR", LOOK.miro.shirt) + combG("comb") + kHand("hR") + scissG("sciss") + zArm("kL", LOOK.miro.shirt) + kHand("hL") + hairs)) },
      { Z: 980, html: svgAt(-700, -400, 1200, 900, tagT("tgG", "17:00")) },
    ]);
  }
