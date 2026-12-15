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
    return `<g id="${id}"><path id="${id}s" fill="none" stroke="#7D5229" stroke-width="5" stroke-linecap="round"/><g id="${id}f">${path(`M${-TW / 2} ${-TH / 2 + 16} Q${-TW / 2} ${-TH / 2} ${-TW / 2 + 16} ${-TH / 2} H${TW / 2 - 16} Q${TW / 2} ${-TH / 2} ${TW / 2} ${-TH / 2 + 16} V${TH / 2 - 16} Q${TW / 2} ${TH / 2} ${TW / 2 - 16} ${TH / 2} H${-TW / 2 + 16} Q${-TW / 2} ${TH / 2} ${-TW / 2} ${TH / 2 - 16}Z`, GOLD, `stroke="${INK}" stroke-width="5"`)}${circ(0, -TH / 2 + 15, 7, INK)}<text id="${id}t" x="0" y="31" font-family="Plus Jakarta Sans" font-weight="800" font-size="62" fill="${INK}" text-anchor="middle" letter-spacing="-2"></text><text id="${id}u" x="0" y="-14" font-family="Plus Jakarta Sans" font-weight="700" font-size="22" fill="${INK}" text-anchor="middle"></text><g id="${id}k" opacity="0"><path d="M0 -30 Q4 -4 30 0 Q4 4 0 30 Q-4 4 -30 0 Q-4 -4 0 -30Z" fill="#FFFFFF"/><path d="M38 22 Q40 34 52 36 Q40 38 38 50 Q36 38 24 36 Q36 34 38 22Z" fill="#FFFFFF"/></g></g></g>`;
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

  const recol = (h, m) => Object.entries(m).reduce((s, [a, b]) => s.split(a).join(b), h);
