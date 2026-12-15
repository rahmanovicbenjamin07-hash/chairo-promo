  /* ---------------------------------------------------------------- shared: the chair, the scales (kod-drugarice, approved) ---------------------------------------------------------------- */
  const DY = 640, SIT = 70, TOP = DY - 432, WZ = 1300, HZl = 1200;
  /* one scale for everything: 3.8 units = 1 cm. MS = the barber, GS = the client, CS = the chair */
  const MS = 0.83, MA = [82, 471], CS = 1.04, GS = 1.25;
  const gAt = (S0, X, Y) => (h) => `<g transform="translate(${X} ${Y}) scale(${S0}) translate(${-X} ${-Y})">${h}</g>`, dAt = (S0, X, Y) => (h) => `<div style="position:absolute;left:0;top:0;width:0;height:0;transform-origin:${X}px ${Y}px;transform:scale(${S0})">${h}</div>`;
  const gM = gAt(MS, MA[0], MA[1]), dM = dAt(MS, MA[0], MA[1]), gC = gAt(CS, 0, 640), gG = gAt(GS, 0, 640), dG = dAt(GS, 0, 640);
  const ZX = 58, ZY = 410, ZS = 1.35;                      // the barber behind the chair
  const WX = 40, SGY = -330, PLX = 246, PLY = -306, PLH = 150, PLP = 72, CK = { x: -282, y: -196, r: 84 };
  const WC = { wall: "#CFE0EA", st: "rgba(255,255,255,.28)", wain: "#33557A", wainL: "#3F658D", trim: "#E7C266" };
  const CX0 = 0, FY = 692, gF = gAt(GS, 0, FY), dF = dAt(GS, 0, FY);
  const ctTop = () => 2100;

  /* ---- THE PRICE TAG: the same one in London, on the empty chair and on Mirza. (0,0) = its middle ---- */
  const TGP = [0, 484], TW = 262, TH = 118;
  function tagG(id) {
    return `<g id="${id}"><path id="${id}s" fill="none" stroke="#7D5229" stroke-width="5" stroke-linecap="round"/><g id="${id}f">${path(`M${-TW / 2} ${-TH / 2 + 16} Q${-TW / 2} ${-TH / 2} ${-TW / 2 + 16} ${-TH / 2} H${TW / 2 - 16} Q${TW / 2} ${-TH / 2} ${TW / 2} ${-TH / 2 + 16} V${TH / 2 - 16} Q${TW / 2} ${TH / 2} ${TW / 2 - 16} ${TH / 2} H${-TW / 2 + 16} Q${-TW / 2} ${TH / 2} ${-TW / 2} ${TH / 2 - 16}Z`, GOLD, `stroke="${INK}" stroke-width="5"`)}${circ(0, -TH / 2 + 15, 7, INK)}<text id="${id}t" x="0" y="31" font-family="Plus Jakarta Sans" font-weight="800" font-size="62" fill="${INK}" text-anchor="middle" letter-spacing="-2"></text><text id="${id}u" x="0" y="-14" font-family="Plus Jakarta Sans" font-weight="700" font-size="22" fill="${INK}" text-anchor="middle"></text></g></g>`;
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
    let s = ell(CX0 + 14, 692, 310, 18, "rgba(0,0,0,.18)") + rect(CX0 - 238, 664, 24, 32, WOODD, 6) + rect(CX0 + 242, 664, 24, 32, WOODD, 6);
    s += rect(CX0 - 226, 384, 480, 270, CGR2, 40, CED);
    for (const x of [CX0 - 204, CX0 + 18]) s += rect(x, 406, 214, 156, CGR3, 24, CED) + rect(x + 11, 417, 192, 150, "none", 16, `stroke="${CLN}" stroke-width="2" opacity=".55" ${STI}`) + line(`M${x + 107} 424 Q${x + 104} 490 ${x + 107} 552`, "rgba(52,88,75,.5)", 3);
    s += rect(CX0 - 206, 544, 440, 18, CLN, 5);
    return s + path(`M${CX0 - 200} 555 H${CX0 + 228} L${CX0 + 240} 594 H${CX0 - 212}Z`, CGR4, CED) + line(`M${CX0 + 14} 557 V592`, CLN, 3.5);
  };
  const couchF = () => {
    let s = "";
    for (const x of [CX0 - 214, CX0 + 14]) s += rect(x, 586, 228, 40, CGR3, 12, CED) + line(`M${x + 14} 616 H${x + 214}`, "rgba(52,88,75,.55)", 2, STI);
    s += rect(CX0 - 220, 624, 468, 46, CGR, 8, CED) + line(`M${CX0 - 104} 630 V664 M${CX0 + 132} 630 V664`, "rgba(52,88,75,.6)", 3);
    const arm = (x) => rect(x, 478, 66, 194, CGR, 24, CED) + rect(x + 10, 488, 46, 174, "none", 16, `stroke="${CLN}" stroke-width="2" opacity=".55" ${STI}`);
    return s + arm(CX0 - 262) + arm(CX0 + 224);
  };

  const scissG = (id) => `<g id="${id}"><g class="b1"><path d="M-5 0 L-3 -74 Q2 -80 5 -72 L6 0Z" fill="${CHROME}"/><circle cx="-13" cy="22" r="12" fill="none" stroke="#2B3036" stroke-width="7"/></g><g class="b2"><path d="M-6 0 L-5 -72 Q-2 -80 3 -74 L5 0Z" fill="${CHROME2}"/><circle cx="13" cy="22" r="12" fill="none" stroke="#2B3036" stroke-width="7"/></g></g>`;
  /* ---- the cape in Kenan's hands (he waits with it): between the two fists, the hem waves ---- */
  const clothG = (id) => `<g id="${id}"><path class="c1" fill="#F7F3E8" stroke="#D6CDB8" stroke-width="3" stroke-linejoin="round"/><path class="c2" fill="none" stroke="#D6CDB8" stroke-width="3.5" stroke-linecap="round"/><path class="c3" fill="none" stroke="#3E7CA6" stroke-width="11" stroke-linecap="round"/></g>`;

  /* little golden locks fall while he cuts */
  let locksG = ""; for (let i = 0; i < 8; i++) locksG += `<path id="lk${i}" d="M-11 0 q11 -11 22 0" stroke="#C99A4B" stroke-width="8" fill="none" stroke-linecap="round" opacity="0"/>`;

  /* ================= LONDON ================= */
  const LC = { wall: "#2F5248", pan: "#396156", trim: "#D9B25A", wain: "#243F38" };
  const recol = (h, m) => Object.entries(m).reduce((s, [a, b]) => s.split(a).join(b), h);
  const LCH = (h) => recol(h, { "#B5423C": "#34415E", "#9C3631": "#2B3650", "#C2524B": "#3F4E70", "#74261F": "#1C2438", "#AEB5BA": "#D9B25A", "#868F95": "#B9924A", "#5D666C": "#7A5F2C" });
  function bigBen() {
    /* (0,0) = the ground line of the window picture */
    let s = rect(-190, -96, 400, 110, "#C9A56B") + [[-176, 26], [-120, 26], [58, 26], [114, 26], [170, 26]].map(([x, w]) => rect(x, -128, w, 40, "#C9A56B") + path(`M${x - 3} -126 L${x + w / 2} -160 L${x + w + 3} -126Z`, "#6E6A58") + [0, 1].map((i) => rect(x + 4 + i * 11, -80, 7, 46, "#8E6F3F", 3)).join("")).join("");
    s += rect(-52, -330, 84, 340, "#D9B478") + [-40, -22, -4, 14].map((x) => rect(x, -226, 7, 200, "#B48E52", 3)).join("") + rect(-58, -338, 96, 14, "#B48E52") + rect(-58, -248, 96, 12, "#B48E52");
    s += circ(-10, -290, 32, "#6E6A58") + circ(-10, -290, 27, "#FBF8F0") + line("M-10 -290 V-310 M-10 -290 L4 -282", INK, 4.5);
    return s + rect(-46, -372, 72, 36, "#D9B478") + path("M-58 -370 L-10 -452 L38 -370Z", "#6E6A58") + rect(-13, -474, 6, 28, "#D9B25A", 3);
  }
  const busG = () => rect(-86, -92, 172, 84, "#C8343B", 12) + [-74, -44, -14, 16, 46].map((x) => rect(x, -84, 25, 24, "#BFD3DC", 4)).join("") + rect(-86, -54, 172, 7, "#F2EFE6") + [-74, -44, -14, 16].map((x) => rect(x, -42, 25, 20, "#BFD3DC", 4)).join("") + rect(50, -42, 24, 34, "#8E2229", 4) + circ(-48, -6, 13, INK) + circ(48, -6, 13, INK) + circ(-48, -6, 5, CHROME2) + circ(48, -6, 5, CHROME2);
  const WIN = { x: -330, y: -110, w: 330, h: 520 };
  function londonWall() {
    const { x, y, w, h } = WIN, L = x - w / 2, Tp = y - h / 2;
    let s = rect(-4200, -3000, 8400, 4400, LC.wall);
    /* tall panels with a thin gilded moulding */
    for (const px of [-1300, -860, 24, 464, 904]) s += rect(px, -700, 380, 800, LC.pan, 8) + rect(px + 16, -684, 348, 768, "none", 6, `stroke="${LC.trim}" stroke-width="5"`);
    s += rect(-4200, 180, 8400, 1400, LC.wain) + rect(-4200, 160, 8400, 22, LC.trim);
    s += rect(L - 26, Tp - 26, w + 52, h + 52, "#F2EFE6", 10) + `<svg x="${L}" y="${Tp}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` + rect(0, 0, w, h, "#B9CBD4")
      + `<g id="lcl">${ell(60, 70, 62, 20, "#E6EDF0")}${ell(96, 56, 44, 20, "#E6EDF0")}${ell(300, 120, 66, 20, "#E6EDF0")}${ell(266, 106, 40, 18, "#E6EDF0")}</g>`
      + `<g transform="translate(174 466)">${bigBen()}</g>` + rect(0, 462, w, 80, "#7C8790") + rect(0, 456, w, 10, "#5F6A72") + `<g id="bus">${busG()}</g></svg>`;
    s += rect(x - 5, Tp, 10, h, "#F2EFE6") + rect(L, y + 40, w, 10, "#F2EFE6") + rect(L - 44, Tp + h + 20, w + 88, 22, "#F2EFE6", 5);
    return s;
  }
  /* the record, framed */
  const RECP = [186, -190];
  const recG = () => `<g id="rec" opacity="0">${rect(-168, -122, 336, 244, LC.trim, 8)}${rect(-152, -106, 304, 212, "#FBF8F0", 4)}${path("M-26 -88 H26 V-66 Q26 -40 0 -36 Q-26 -40 -26 -66Z", LC.trim)}${line("M-26 -80 H-40 Q-40 -56 -22 -54 M26 -80 H40 Q40 -56 22 -54", LC.trim, 6)}${rect(-5, -38, 10, 14, LC.trim)}${rect(-20, -26, 40, 9, LC.trim, 3)}${txt(0, 26, 36, INK, "SVJETSKI", 'letter-spacing="1"')}${txt(0, 62, 36, INK, "REKORD", 'letter-spacing="1"')}${`<text x="0" y="92" font-family="Plus Jakarta Sans" font-weight="700" font-size="21" fill="${INK}" text-anchor="middle">London, 29.10.2007.</text>`}</g>`;

  /* ================= KENAN'S SHOP ================= */
  const DR = { x: -560, w: 330, t: -262 };
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, WC.wall);
    for (let x = -4200; x < 4200; x += 130) s += rect(x, -3000, 50, 3300, WC.st);
    s += rect(-4200, 180, 8400, 1400, WC.wain) + rect(-4200, 164, 8400, 24, WC.trim);
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 226, 252, 420, WC.wainL, 10);
    /* the door he should come through: the street behind the glass */
    const L = DR.x - DR.w / 2;
    s += rect(L - 22, DR.t - 22, DR.w + 44, 900, "#F2EFE6", 8) + `<svg x="${L}" y="${DR.t}" width="${DR.w}" height="860" viewBox="0 0 ${DR.w} 860">` + rect(0, 0, DR.w, 860, "#A9C6D6") + rect(0, 250, 150, 500, "#D9A07A") + path("M-14 254 L75 170 L164 254Z", "#A85A4C") + rect(150, 310, 200, 440, "#E6CE9A") + path("M140 314 L250 236 L350 314Z", "#8C6A4A") + [[30, 310], [90, 310], [186, 372], [250, 372], [30, 420], [90, 420], [186, 480], [250, 480]].map(([a, b]) => rect(a, b, 36, 50, "#5E7C8C", 4)).join("") + rect(0, 640, DR.w, 300, "#8E979D") + "</svg>";
    s += `<g id="door">${rect(0, 0, DR.w, 860, "rgba(255,255,255,.16)")}${rect(0, 0, DR.w, 860, "none", 0, 'stroke="#2E6E69" stroke-width="34"')}${rect(0, 560, DR.w, 300, "#2E6E69")}${rect(DR.w - 62, 420, 14, 110, GOLD, 7)}</g>`;
    s += rect(WX - 190, SGY - 60, 380, 120, INK, 20) + txt(WX + 3, SGY + 29, 80, GOLD, "KENAN", 'letter-spacing="4"');
    return s + pole("plA", WX - PLX) + pole("plB", WX + PLX) + clockG("ck", CK.x, CK.y, CK.r);
  }
  /* the tear-off calendar: one page a day */
  const MRY = 566;
  const CALP = [262, 60];
  const pageG0 = (id) => `<g id="${id}">${rect(-94, -96, 188, 208, "#FBF8F0", 8, 'stroke="#D6CDB8" stroke-width="2.5"')}${rect(-94, -96, 188, 52, "#C8343B", 8)}${txt(0, -58, 34, "#FBF8F0", "DAN", 'letter-spacing="3"')}<text class="n" x="0" y="56" font-family="Plus Jakarta Sans" font-weight="800" font-size="96" fill="${INK}" text-anchor="middle" letter-spacing="-4">1</text></g>`;
  const NPG = 9;
  const calG = () => `<g id="cal" opacity="0">${rect(-104, -110, 208, 234, WOODD, 10)}${pageG0("cpB")}${[-40, 40].map((x) => rect(x - 6, -122, 12, 34, CHROME2, 5)).join("")}</g>` + Array.from({ length: NPG }, (_, i) => pageG0(`cp${i}`)).join("");

  /* a man's own legs (the figure's short ones stay hidden): hip → knee → shoe */
  const legG = (id, col) => [0, 1].map((i) => `<path id="${id}${i}" fill="none" stroke="${col}" stroke-width="56" stroke-linecap="round" stroke-linejoin="round"/><g id="${id}s${i}">${path("M-20 -12 H14 Q44 -8 46 14 H-22Z", "#F2EFE6")}${rect(-23, 10, 70, 10, INK, 5)}</g>`).join("");

  /* ================= MIRZA'S HOME ================= */
  const HW = { x: 286, y: -190, w: 300, h: 340 };
  function homeWall() {
    let s = rect(-3200, -2600, 6400, 5200, "#EBCB9C"); for (let x = -3200; x < 3200; x += 150) s += rect(x, -2600, 64, 5200, "rgba(255,255,255,.2)");
    s += rect(-3200, 420, 6400, 30, "#FBF3DF");
    const L = HW.x - HW.w / 2, Tp = HW.y - HW.h / 2, sky = (id, a, b, ex) => `<g id="${id}">${rect(0, 0, HW.w, HW.h, a)}${ex}${rect(0, 210, 130, 160, b)}${rect(130, 170, 90, 200, b)}${rect(220, 236, 100, 140, b)}</g>`;
    const wins = (col) => [[24, 236], [74, 236], [24, 286], [74, 286], [150, 196], [184, 196], [150, 246], [184, 246], [150, 296], [240, 262], [240, 306]].map(([a, b]) => rect(a, b, 22, 28, col, 3)).join("");
    s += rect(L - 22, Tp - 22, HW.w + 44, HW.h + 44, "#FBF3DF", 10) + `<svg x="${L}" y="${Tp}" width="${HW.w}" height="${HW.h}" viewBox="0 0 ${HW.w} ${HW.h}">` + sky("wDay", "#A9CBDD", "#C98F72", circ(226, 76, 34, "#F3D27A") + wins("#7E5A4A")) + `</svg><svg x="${L}" y="${Tp}" width="${HW.w}" height="${HW.h}" viewBox="0 0 ${HW.w} ${HW.h}">` + sky("wNig", "#2B3760", "#1B2340", circ(226, 76, 30, "#F2EFE6") + wins("#E7C266")) + "</svg>";
    s += rect(HW.x - 5, Tp, 10, HW.h, "#FBF3DF") + rect(L, HW.y - 5, HW.w, 10, "#FBF3DF") + rect(L - 36, Tp + HW.h + 18, HW.w + 72, 20, "#FBF3DF", 5);
    return s;
  }
  const padG = () => `<g id="pad">${path("M-44 -18 Q-40 -26 -26 -25 H26 Q40 -26 44 -18 L54 22 Q52 38 38 34 L22 14 H-22 L-38 34 Q-52 38 -54 22Z", "#2B3036", 'stroke="#141414" stroke-width="3"')}${circ(-24, -6, 7, "#515A62")}${circ(24, -6, 7, "#515A62")}${circ(-8, -14, 3, "#C8343B")}${circ(8, -14, 3, "#3E7CA6")}</g>`;
  const LAPM = () => lap(LOOK.mirza.pants, 0, 572, 692, 38);
  const fingM = (id, side) => `<g id="${id}">${[0, 1, 2, 3].map((i) => rect(side ? -18 : -4, -20 + i * 10, 22, 9, S.a, 4.5)).join("")}</g>`;
  /* ill at home: the thermometer, the blanket */
  const thermG = () => `<g id="therm">${rect(0, -5, 62, 10, "#FBF8F0", 5, 'stroke="#8E979D" stroke-width="2.5"')}${rect(8, -2, 40, 4, "#C8343B", 2)}${circ(60, 0, 8, "#C8343B")}</g>`;
  const blankG = () => path("M-150 566 Q-90 528 0 536 Q90 528 150 566 L176 700 Q90 716 0 708 Q-90 716 -176 700Z", "#C9634B") + line("M-120 560 L-140 700 M-60 544 L-70 706 M0 538 V708 M60 544 L70 706 M120 560 L140 700", "#E9A98E", 9) + line("M-160 606 Q0 580 160 606 M-168 656 Q0 634 168 656", "#E9A98E", 9);

  const SEAT = (t) => t >= c.cut;                          // Mirza sits in the chair at last
  const RUNS = (t) => inW(t, c.run2, c.cut);
  const SICK = (t) => inW(t, c.sick, c.phKout + 0.1);
  function buildSets() {
    makeSet("london", [
      { Z: WZ, html: svgAt(-4200, -3000, 8400, 4400, londonWall()) },
      { Z: WZ, html: svgAt(-400, -600, 1200, 800, `<g transform="translate(${RECP[0] + 110} ${RECP[1]})">${recG()}</g>`) },
      { Z: HZl, html: svgAt(-5000, 500, 10000, 1300, planks(500, 1800, 640, { tones: ["#7A5136", "#6E4830", "#85593C", "#69442C"] })) },
      { Z: 1000, html: svgAt(-400, -300, 800, 1000, gM(rect(ZX - 64, 330, 128, 296, LOOK.john.pants, 10))) },
      { Z: 1000, html: dM(P2.el("john", LOOK.john, ZX, ZY)) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, gC(LCH(chairBack()))) },
      { Z: 1000, html: dG(P2.el("lord", LOOK.lord, 0, DY)) },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, gC(LCH(chairFront())) + gG(lap(LOOK.lord.pants, 0, 548, 660, 39))) },
      { Z: 1000, html: svgAt(-600, -800, 1500, 1500, gG(`<g id="capeL">${recol(cape(), { "#F7F3E8": "#EDE7D6", "#3E7CA6": "#7A3B52" })}</g>`)) },
      { Z: 1000, html: svgAt(-400, -300, 800, 900, gM(zArm("jR", LOOK.john.shirt, S.b, 34) + combG("combJ") + kHand("jhR") + `<g id="scJw">${scissG("scissJ")}</g>` + zArm("jL", LOOK.john.shirt, S.b, 34) + kHand("jhL") + locksG)) },
      { Z: 1000, html: svgAt(-600, 0, 1200, 900, tagG("tgL")) },
    ]);
    makeSet("shop", [
      { Z: WZ, html: svgAt(-4200, -3000, 8400, 4400, shopWall()) },
      { Z: HZl, html: svgAt(-5000, 500, 10000, 1300, planks(500, 1800, 640)) },
      { Z: 1000, html: svgAt(-400, -300, 800, 1000, gM(rect(ZX - 64, 330, 128, 296, "#2B3036", 10))) },
      { Z: 1000, html: dM(P2.el("kenan", LOOK.kenan, ZX, ZY)) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, gC(chairBack())) },
      { Z: 1000, html: dG(P2.el("mirC", LOOK.mirza, 0, DY) + P2.el("mirN", LOOK.mirzaN, 0, DY)), on: SEAT },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, gC(chairFront())) },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, gG(lap(LOOK.mirza.pants, 0, 548, 660, 39))), on: SEAT },
      { Z: 1000, html: svgAt(-600, -800, 1500, 1500, gG(`<g id="cape">${cape()}</g>`)), on: SEAT },
      { Z: 1000, html: svgAt(-600, 0, 1200, 900, tagG("tgS")) },
      { Z: 1000, html: svgAt(-400, -300, 800, 900, gM(clothG("cloth") + zArm("kR", LOOK.kenan.shirt) + combG("comb") + kHand("hR") + scissG("sciss") + zArm("kL", LOOK.kenan.shirt) + kHand("hL"))) },
      { Z: 990, html: svgAt(-200, -400, 1000, 1400, calG()), on: (t) => inW(t, c.cal - 0.02, c.h2) },
      { Z: 985, html: svgAt(-1400, 0, 1800, 900, `<g id="mLegs">${legG("ml", LOOK.mirza.pants)}</g>`), on: RUNS },
      { Z: 985, html: P2.el("mirR", LOOK.mirza, 0, MRY), on: RUNS },
      { Z: 985, html: svgAt(-1400, 0, 1800, 900, zArm("rL", LOOK.mirza.shirt, S.a, 34) + zArm("rR", LOOK.mirza.shirt, S.a, 34)), on: RUNS },
    ]);
    makeSet("home", [
      { Z: 1400, html: svgAt(-3200, -2600, 6400, 5200, homeWall()) },
      { Z: HZl, html: svgAt(-5000, 500, 10000, 1300, planks(560, 1800, 640, { tones: ["#B98A5E", "#AE7F54", "#C29468", "#A67850"] })) },
      { Z: 1000, html: svgAt(-600, 0, 1200, 900, gF(COUCH(couchB()))) },
      { Z: 1000, html: dF(P2.el("mirH", LOOK.mirza, 0, DY)), on: (t) => !SICK(t) },
      { Z: 1000, html: dF(P2.el("mirS", Object.assign({}, LOOK.mirza, { scarf: "#C8343B" }), 0, DY)), on: SICK },
      { Z: 1000, html: svgAt(-600, 0, 1200, 900, gF(COUCH(couchF()) + LAPM())) },
      { Z: 1000, html: svgAt(-600, 0, 1200, 900, gF(blankG() + thermG())), on: SICK },
      { Z: 1000, html: svgAt(-600, 0, 1200, 900, gF(`<g id="hPh">${rect(-25, -46, 50, 92, INK, 9)}${circ(-13, -33, 4.5, "#515151")}</g>` + `<g id="hPad">${padG()}</g>` + zArm("mL", LOOK.mirza.shirt, S.a, 30) + zArm("mR", LOOK.mirza.shirt, S.a, 30) + fingM("mfL", 0) + fingM("mfR", 1) + kHand("mhR"))) },
    ]);
  }
  /* his couch is blue */
  const COUCH = (h) => recol(h, { "#4C7A69": "#3F6488", "#446E5F": "#385A7B", "#557F6F": "#466D93", "#5C8776": "#4D759C", "#34584B": "#274361", "52,88,75": "39,67,97" });
