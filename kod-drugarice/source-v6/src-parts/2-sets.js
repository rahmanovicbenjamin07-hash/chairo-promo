  /* ---------------------------------------------------------------- THE SHOP (the only set) ---------------------------------------------------------------- */
  const DY = 640, SIT = 70, TOP = DY - 432;
  const HX = -346, HZl = 1200, WZ = 1300;                  // v2: the father on the couch by the wall, in the background
  /* v3 (owner): the barber shorter + lower, the client bigger (a grown man), the chair a little smaller, so the client fills it */
  /* v6 (owner: nothing was in real proportion): one scale for everything, 3.8 units = 1 cm, a man = 178 cm, heads 20 % smaller than the figure's own.
     MS = the barber, GS = the client, FS = the father + his couch (about the floor, at HX) */
  const MS = 0.83, MA = [82, 471], CS = 1.04, GS = 1.25, FS = 1.25, FY = 692;
  const gAt = (S0, X, Y) => (h) => `<g transform="translate(${X} ${Y}) scale(${S0}) translate(${-X} ${-Y})">${h}</g>`, dAt = (S0, X, Y) => (h) => `<div style="position:absolute;left:0;top:0;width:0;height:0;transform-origin:${X}px ${Y}px;transform:scale(${S0})">${h}</div>`;
  const gM = gAt(MS, MA[0], MA[1]), dM = dAt(MS, MA[0], MA[1]), gC = gAt(CS, 0, 640), gG = gAt(GS, 0, 640), dG = dAt(GS, 0, 640), gF = gAt(FS, HX, FY), dF = dAt(FS, HX, FY);
  const ZX = 58, ZY = 410, ZS = 1.35;                      // Miro behind the barber chair (the chair + the cape hide where his legs end)
  /* v3: on the wall everything hangs on one axis: the name, a striped pole on each side, the round clock under it */
  const WX = -125, SGY = -342, CK = { x: WX, y: -194, r: 64 }, PLX = 246, PLY = -318, PLH = 150, PLP = 72;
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
  /* v4: a real barber chair: a ribbed back with a headrest, slim padded arms on metal brackets (open under them), a thick seat, a column, a foot plate. All matte */
  const LEATHER = "#B5423C", LEATH2 = "#9C3631", LEATH3 = "#C2524B", LLN = "#74261F", MET = "#AEB5BA", MET2 = "#868F95", MLN = "#5D666C", LED = `stroke="${LLN}" stroke-width="4"`, MED = `stroke="${MLN}" stroke-width="3.5"`;
  function chairBack() {
    let s = rect(-22, 340, 14, 50, MET2, 4, MED) + rect(8, 340, 14, 50, MET2, 4, MED) + rect(-42, 308, 84, 52, LEATHER, 20, LED);
    s += path("M-118 398 Q-116 368 -84 366 H84 Q116 368 118 398 L132 560 Q132 596 100 596 H-100 Q-132 596 -132 560Z", LEATHER, LED);
    s += path("M-96 406 Q-95 388 -76 387 H76 Q95 388 96 406 L106 572 H-106Z", LEATH2, `stroke="${LLN}" stroke-width="3"`);
    for (const q of [-2, -1, 0, 1]) s += path(`M${q * 46 + 4} 391 H${q * 46 + 42} L${(q * 46 + 42) * 1.1} 572 H${(q * 46 + 4) * 1.1}Z`, LEATHER);
    return s + line("M-46 391 L-51 572 M0 391 V572 M46 391 L51 572", LLN, 3.5);
  }
  function chairFront() {
    /* the column + the round base + the foot plate on its two arms */
    let s = ell(0, 728, 140, 20, "rgba(0,0,0,.16)") + ell(0, 722, 126, 18, MET2, MED) + ell(0, 715, 126, 17, MET, MED) + ell(0, 712, 46, 8, MET2) + rect(-24, 616, 48, 96, MET, 6, MED) + line("M-24 640 H24 M-24 650 H24", MLN, 3);
    s += line("M-62 612 L-56 676 M62 612 L56 676", MLN, 15) + line("M-62 612 L-56 676 M62 612 L56 676", MET, 8);
    s += rect(-82, 670, 164, 20, MET2, 8, MED) + line("M-64 680 H64", MLN, 3);
    /* the arms */
    for (const q of [-1, 1]) s += line(`M${q * 160} 510 Q${q * 164} 566 ${q * 122} 590`, MLN, 17) + line(`M${q * 160} 510 Q${q * 164} 566 ${q * 122} 590`, MET, 10) + rect(q * 158 - 27, 484, 54, 28, LEATHER, 13, LED) + line(`M${q * 158 - 15} 500 H${q * 158 + 15}`, LEATH2, 4);
    /* the seat */
    s += rect(-126, 602, 252, 18, MET2, 7, MED) + rect(-138, 556, 276, 50, LEATHER, 20, LED) + line("M-124 590 H124", LLN, 3) + line("M-46 560 V588 M46 560 V588", LLN, 3);
    return s;
  }
  const lap = (pc, x, y0, y1, w = 34) => [-1, 1].map((sx) => { const cx = x + sx * 23; return rect(cx - w / 2, y0, w, y1 - y0, pc, 13) + ell(cx, y0 + 9, w / 2 + 3, 15, pc) + ell(cx + sx * 4, y1, 22, 10, "#1c1c1c"); }).join("");
  /* v3: a fitted cape in the client's own scale: shoulders, elbows on the rests, the hem above the knees */
  function cape() {
    const y = TOP + SIT - 10;
    let s = "";
    s += `<path d="M-36 ${y + 172} Q-78 ${y + 177} -88 ${y + 206} Q-100 ${y + 244} -100 ${y + 282} L-94 ${y + 312} Q-74 ${y + 306} -54 ${y + 320} Q-28 ${y + 310} 0 ${y + 322} Q28 ${y + 310} 54 ${y + 320} Q74 ${y + 306} 94 ${y + 312} L100 ${y + 282} Q100 ${y + 244} 88 ${y + 206} Q78 ${y + 177} 36 ${y + 172} Q0 ${y + 190} -36 ${y + 172}Z" fill="#F7F3E8"/>`;
    s += path(`M88 ${y + 206} Q100 ${y + 244} 100 ${y + 282} L94 ${y + 312} Q84 ${y + 308} 74 ${y + 311} Q84 ${y + 250} 70 ${y + 188} Q82 ${y + 194} 88 ${y + 206}Z`, "#E9E2D2");
    s += line(`M-62 ${y + 206} Q-72 ${y + 250} -64 ${y + 304} M-23 ${y + 214} Q-29 ${y + 262} -25 ${y + 306} M23 ${y + 214} Q29 ${y + 262} 25 ${y + 306} M52 ${y + 226} Q62 ${y + 262} 56 ${y + 306} M-94 ${y + 252} Q-84 ${y + 262} -70 ${y + 262} M-44 ${y + 270} Q-46 ${y + 288} -44 ${y + 308} M4 ${y + 276} Q5 ${y + 292} 3 ${y + 310}`, "#D6CDB8", 3.5);
    return s + `<path d="M-38 ${y + 168} Q0 ${y + 190} 38 ${y + 168} L41 ${y + 184} Q0 ${y + 206} -41 ${y + 184}Z" fill="#3E7CA6"/>`;
  }
  /* the couch under the clock */
  const CGR = "#4C7A69", CGR2 = "#446E5F", CGR3 = "#557F6F", CGR4 = "#5C8776", CLN = "#34584B", CED = `stroke="${CLN}" stroke-width="3.5"`, STI = 'stroke-dasharray="7 7"';
  /* v4 (owner: too shiny): plain cloth. No light lines, no buttons; close greens, seams and stitches only */
  const couchB = () => {
    let s = ell(HX + 14, 692, 310, 18, "rgba(0,0,0,.18)") + rect(HX - 238, 664, 24, 32, WOODD, 6) + rect(HX + 242, 664, 24, 32, WOODD, 6);
    s += rect(HX - 226, 384, 480, 270, CGR2, 40, CED);
    for (const x of [HX - 204, HX + 18]) s += rect(x, 406, 214, 156, CGR3, 24, CED) + rect(x + 11, 417, 192, 150, "none", 16, `stroke="${CLN}" stroke-width="2" opacity=".55" ${STI}`) + line(`M${x + 107} 424 Q${x + 104} 490 ${x + 107} 552`, "rgba(52,88,75,.5)", 3);
    s += rect(HX - 206, 544, 440, 18, CLN, 5);
    return s + path(`M${HX - 200} 555 H${HX + 228} L${HX + 240} 594 H${HX - 212}Z`, CGR4, CED) + line(`M${HX + 14} 557 V592`, CLN, 3.5);
  };
  const couchF = () => {
    let s = "";
    for (const x of [HX - 214, HX + 14]) s += rect(x, 586, 228, 40, CGR3, 12, CED) + line(`M${x + 14} 616 H${x + 214}`, "rgba(52,88,75,.55)", 2, STI);
    s += rect(HX - 220, 624, 468, 46, CGR, 8, CED) + line(`M${HX - 104} 630 V664 M${HX + 132} 630 V664`, "rgba(52,88,75,.6)", 3);
    const arm = (x) => rect(x, 478, 66, 194, CGR, 24, CED) + rect(x + 10, 488, 46, 174, "none", 16, `stroke="${CLN}" stroke-width="2" opacity=".55" ${STI}`);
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
      { Z: HZl, html: svgAt(-900, 100, 1200, 800, gF(couchB())) },
      { Z: HZl, html: dF(P2.el("dad", LOOK.dad, HX, DY)), on: DAD_ON },
      { Z: HZl, html: svgAt(-900, 100, 1200, 800, `${gF(`${couchF()}<g id="dLap">${lap(LOOK.dad.pants, HX, 572, 692, 38)}${zArm("aL", LOOK.dad.shirt, S.b, 30)}${zArm("aR", LOOK.dad.shirt, S.b, 30)}</g><g id="pap">${paperG()}<g id="page" opacity="0">${pageG()}</g></g>${scrapG()}${halfG("ripL", -1)}${halfG("ripR", 1)}<g id="dFin">${fing("fL", 0)}${fing("fR", 1)}</g>`)}${tagT("tgD", "18:00")}`) },
      /* the foreground: Miro, the client */
      { Z: 1000, html: svgAt(-400, -300, 800, 1000, gM(rect(ZX - 64, 330, 128, 296, "#2B3036", 10))) },
      { Z: 1000, html: dM(P2.el("miro", LOOK.miro, ZX, ZY)) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, gC(chairBack())) },
      { Z: 1000, html: dG(P2.el("guy", LOOK.guy, 0, DY)) },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, gC(chairFront()) + gG(lap(LOOK.guy.pants, 0, 548, 660, 39))) },
      { Z: 1000, html: svgAt(-600, -800, 1500, 1500, gG(`<g id="cape">${cape()}</g>`)) },
      { Z: 1000, html: svgAt(-400, -300, 800, 900, gM(zArm("kR", LOOK.miro.shirt) + combG("comb") + kHand("hR") + scissG("sciss") + zArm("kL", LOOK.miro.shirt) + kHand("hL") + hairs)) },
      { Z: 980, html: svgAt(-700, -400, 1200, 900, tagT("tgG", "17:00")) },
    ]);
  }
