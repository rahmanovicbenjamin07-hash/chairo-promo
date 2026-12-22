  /* ---------------------------------------------------------------- THE SHOP (the only set) ---------------------------------------------------------------- */
  const DY = 640, SIT = 70, TOP = DY - 432;
  const HX = -346, HZl = 1200, WZ = 1300;                  // v2: the father on the couch by the wall, in the background
  const MS = 0.79, MA = [0, 250], CS = 1.12;               // v2: Miro drawn smaller (about MA), the client + his chair a bit bigger (about 0, 640)
  const gM = (h) => `<g transform="translate(${MA[0]} ${MA[1]}) scale(${MS}) translate(${-MA[0]} ${-MA[1]})">${h}</g>`, gC = (h) => `<g transform="translate(0 640) scale(${CS}) translate(0 -640)">${h}</g>`;
  const dM = (h) => `<div style="position:absolute;left:0;top:0;width:0;height:0;transform-origin:${MA[0]}px ${MA[1]}px;transform:scale(${MS})">${h}</div>`, dC = (h) => `<div style="position:absolute;left:0;top:0;width:0;height:0;transform-origin:0 640px;transform:scale(${CS})">${h}</div>`;
  const ZX = 58, ZY = 410, ZS = 1.35;                      // Miro behind the barber chair (the chair + the cape hide where his legs end)
  const CK = { x: -384, y: -40 };
  const WC = { wall: "#CFE0EA", st: "rgba(255,255,255,.28)", wain: "#33557A", wainL: "#3F658D", trim: "#E7C266" };
  const ctTop = () => 2100;

  /* only what the story uses: the name of the shop and the time */
  function shopWall() {
    let s = rect(-4200, -3000, 8400, 4400, WC.wall);
    for (let x = -4200; x < 4200; x += 130) s += rect(x, -3000, 50, 3300, WC.st);
    s += rect(-4200, 180, 8400, 1400, WC.wain) + rect(-4200, 164, 8400, 24, WC.trim);
    for (let x = -4180; x < 4200; x += 300) s += rect(x + 24, 226, 252, 420, WC.wainL, 10);
    s += rect(-150, -540, 400, 124, INK, 20) + txt(53, -451, 80, GOLD, "MIRO", 'letter-spacing="6"');
    return s + rect(CK.x - 138, CK.y - 70, 276, 140, INK, 26) + rect(CK.x - 120, CK.y - 52, 240, 104, "#26140F", 14) + `<text id="dclk" x="${CK.x}" y="${CK.y + 27}" font-family="Plus Jakarta Sans" font-weight="800" font-size="76" fill="#F0573F" text-anchor="middle" letter-spacing="1">17:04</text>`;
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
  function cape() {
    const y = TOP + SIT;
    let s = `<path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="#F7F3E8"/>`;
    s += line(`M-72 ${y + 214} Q-88 ${y + 280} -80 ${y + 340} M72 ${y + 214} Q88 ${y + 280} 80 ${y + 340} M-25 ${y + 206} Q-33 ${y + 280} -27 ${y + 334} M25 ${y + 206} Q33 ${y + 280} 27 ${y + 334}`, "#E0D8C6", 5);
    return s + `<path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="#3E7CA6"/>`;
  }
  /* the couch under the clock */
  const CGR = "#4E8F78", CGR2 = "#3F7864", CGR3 = "#5EA089";
  const couchB = () => ell(HX + 14, 690, 300, 18, "rgba(0,0,0,.18)") + rect(HX - 232, 660, 22, 34, WOODD, 6) + rect(HX + 238, 660, 22, 34, WOODD, 6) + rect(HX - 226, 388, 480, 260, CGR2, 46) + rect(HX - 206, 408, 216, 190, CGR3, 30) + rect(HX + 18, 408, 216, 190, CGR3, 30);
  const couchF = () => rect(HX - 214, 566, 226, 46, CGR3, 20) + rect(HX + 16, 566, 226, 46, CGR3, 20) + rect(HX - 220, 606, 468, 62, CGR, 16) + rect(HX - 260, 474, 64, 196, CGR, 28) + rect(HX + 224, 474, 64, 196, CGR, 28);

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
    return s + line(`M0 ${-PH + 8} V${PH + 8}`, "rgba(0,0,0,.18)", 4) + `<g id="crease" opacity="0">${line(`M${-PW} -60 L-60 -34 L-84 6 L-34 24 L-70 66 L-40 108 M${PW} -54 L64 -30 L88 10 L38 30 L74 70 L44 112 M-34 24 L0 4 L38 30`, "rgba(0,0,0,.2)", 4)}</g>`;
  }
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
      { Z: HZl, html: svgAt(-800, 200, 1000, 700, `${couchF()}<g id="dLap">${lap(LOOK.dad.pants, HX, 572, 692, 38)}${zArm("aL", LOOK.dad.shirt, S.b, 30)}${zArm("aR", LOOK.dad.shirt, S.b, 30)}</g><g id="pap">${paperG()}<g id="page" opacity="0">${pageG()}</g></g><g id="dFin">${fing("fL", 0)}${fing("fR", 1)}</g>${tagT("tgD", "18:00")}`) },
      /* the foreground: Miro, the client */
      { Z: 1000, html: svgAt(-400, -300, 800, 1000, gM(rect(ZX - 64, 330, 128, 330, "#2B3036", 10))) },
      { Z: 1000, html: dM(P2.el("miro", LOOK.miro, ZX, ZY)) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, gC(chairBack())) },
      { Z: 1000, html: dC(P2.el("guy", LOOK.guy, 0, DY)) },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, gC(chairFront() + lap(LOOK.guy.pants, 0, 548, 640))) },
      { Z: 1000, html: svgAt(-600, -800, 1500, 1500, gC(`<g id="cape">${cape()}</g>`)) },
      { Z: 1000, html: svgAt(-400, -300, 800, 900, gM(zArm("kR", LOOK.miro.shirt) + combG("comb") + kHand("hR") + scissG("sciss") + zArm("kL", LOOK.miro.shirt) + kHand("hL") + hairs)) },
      { Z: 980, html: svgAt(-700, -400, 1200, 900, tagT("tgG", "17:00")) },
    ]);
  }
