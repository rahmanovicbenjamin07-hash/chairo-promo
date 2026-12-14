  /* ================= the people ================= */
  const BLK = "#1F1A1D", BLO = "#C68A36", BLOD = "#9A6420";
  const LOOK = {
    emir: { shirt: "#FFFFFF", sleeve: "#E3DDD0", top: "don", hair: "don", hairC: BLK, stache: BLK, skin: S.b, pants: "#2A2430", browC: BLK, browW: 8, belt: false },
    dino: { shirt: "#2F8F8A", top: "puffer", hair: "clean", hairC: BLO, skin: S.a, pants: "#33405C", browC: BLOD, browW: 6, belt: false },
    dinoG1: { shirt: "#2F8F8A", top: "puffer", hair: "short", hairC: BLO, skin: S.a, pants: "#33405C", browC: BLOD, browW: 6, belt: false },
    dinoG2: { shirt: "#2F8F8A", top: "puffer", hair: "curly", hairC: BLO, skin: S.a, pants: "#33405C", browC: BLOD, browW: 6, belt: false },
    dino0: { shirt: "#D9694A", top: "tee", hair: "wild", hairC: BLO, beard: "wild", beardC: BLO, skin: S.a, pants: "#33405C", browC: BLOD, browW: 6, belt: false },
    dino1: { shirt: "#5B8C5A", top: "sweater", acc2: "#F2EFE6", hair: "bowl", hairC: BLO, skin: S.a, pants: "#33405C", browC: BLOD, browW: 6, belt: false },
    dinoW: { shirt: "#2B3348", top: "suit", acc2: "#FFFFFF", hair: "clean", hairC: BLO, skin: S.a, pants: "#2B3348", browC: BLOD, browW: 6, belt: false },
    emirW: { shirt: "#7A2E45", top: "suit", acc2: "#FFFFFF", hair: "don", hairC: BLK, stache: BLK, skin: S.b, pants: "#2A2430", browC: BLK, browW: 8, belt: false },
    bar: { shirt: "#F2B84B", top: "tee", hair: "buzz", hairC: "#3A2A22", beard: 1, beardC: "#3A2A22", glasses: 1, skin: S.a, pants: "#33405C", apron: "#2F3A46", browC: "#3A2A22", browW: 6, belt: false },
    oldc: { shirt: "#6B86B8", top: "tee", hair: "dome", hairC: "#C9C4BC", skin: S.a, pants: "#33405C", browC: "#A9A3A0", browW: 6, belt: false },
  };
  const GY = 620, XH = -130, XE = 130;
  const armP = (id, L, w = 27) => zArm(id, L.sleeve || L.shirt, L.skin, w);
  const fingers = (id, sk, k = 1) => `<g id="${id}"><g transform="scale(${k})">${[-15, -4, 7, 18].map((y) => rect(-12, y - 5, 20, 10, sk, 5)).join("")}</g></g>`;
  const portrait = (id, look, x, y, w) => `<svg x="${x}" y="${y}" width="${w}" height="${f1(w * 235 / 180)}" viewBox="-10 -2 180 235">${P2.svg(id, look)}</svg>`;
  const scissG = (id) => `<g id="${id}"><g id="${id}A">${path("M-4 6 L-3 -58 Q2 -64 5 -56 L6 6Z", "#C9CED3")}${circ(-9, 24, 12, "none", 'stroke="#D8453C" stroke-width="7"')}</g><g id="${id}B">${path("M4 6 L3 -58 Q-2 -64 -5 -56 L-6 6Z", "#AEB6BC")}${circ(9, 24, 12, "none", 'stroke="#D8453C" stroke-width="7"')}</g>${circ(0, 2, 4, "#7C858B")}</g>`;
  const combG = (id) => `<g id="${id}">${rect(-40, -9, 80, 9, "#E7C266", 3)}${Array.from({ length: 10 }, (_, i) => rect(-38 + i * 8, -2, 4, 16, "#E7C266", 1.5)).join("")}</g>`;

  /* ---------------------------------------------------------------- EMIR'S SHOP: wine-red and gold, like a soap villa ---------------------------------------------------------------- */
  const WINE = "#A23A4E", WINE2 = "#AE475B", WINED = "#6F2636", GILT = "#E0AE4A";
  function wineWall(x0, w, yb = 420) {
    let s = rect(x0, -2400, w, 3400, WINE);
    for (let r = 0; r < 26; r++) for (let i = 0; i < Math.ceil(w / 90); i++) { const x = x0 + i * 90 + (r % 2 ? 45 : 0), y = -900 + r * 56; if (y < yb - 30) s += path(`M${x} ${y - 18} Q${x + 13} ${y} ${x} ${y + 18} Q${x - 13} ${y} ${x} ${y - 18}Z`, WINE2); }
    return s + rect(x0, yb, w, 1700, WINED) + rect(x0, yb - 12, w, 16, GILT) + Array.from({ length: Math.ceil(w / 150) }, (_, i) => rect(x0 + i * 150 + 20, yb + 34, 110, 130, "#83303F", 6)).join("");
  }
  /* the photos: eight years together */
  const PW = 138, PH = 176, PY = 190, PXS = [-196, 0, 196];
  function photo(i, bg, inner) { const x = PXS[i] - PW / 2, y = PY - PH / 2; return rect(x - 13, y - 13, PW + 26, PH + 26, GILT, 12) + rect(x - 5, y - 5, PW + 10, PH + 10, "#B98628", 6) + `<svg x="${x}" y="${y}" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}">${rect(0, 0, PW, PH, bg)}${inner}</svg>`; }
  const photos = () => photo(0, "#BFDCE0", portrait("f1a", LOOK.emir, 54, 54, 96) + portrait("f1b", LOOK.dino0, -10, 46, 100)) + photo(1, "#CFE3B4", portrait("f2a", LOOK.emir, 52, 46, 98) + portrait("f2b", LOOK.dino1, -8, 60, 92)) + photo(2, "#F6DCE2", portrait("f3a", LOOK.emirW, 50, 46, 98) + portrait("f3b", LOOK.dinoW, -8, 58, 94) + [[20, 20], [60, 34], [104, 18], [84, 44], [34, 46]].map(([x, y], k) => circ(x, y, 4, ["#E5674B", "#FFFFFF", "#E7C266"][k % 3])).join(""));
  const ppl = (t) => t < c.pics || t >= c.cel;
  function oldSet() {
    makeSet("old", [
      { Z: 1300, html: svgAt(-2600, -2400, 5200, 3600, wineWall(-2600, 5200) + photos() + rect(-420, 330, 110, 12, GILT, 4) + rect(300, 330, 140, 12, GILT, 4) + [[-404, "#E5674B", 40], [-374, "#F2EFE6", 52], [-344, "#2F8F8A", 36], [318, "#F2EFE6", 44], [350, "#E7C266", 56], [384, "#E5674B", 38], [414, "#2F8F8A", 48]].map(([x, f, h]) => rect(x - 11, 330 - h, 22, h, f, 5) + rect(x - 5, 330 - h - 9, 10, 10, "#2A2430", 2)).join("")) },
      { Z: 1200, html: svgAt(-3000, 560, 6000, 1500, planks(600, 1900, 660, { tones: ["#C98B54", "#BF7F49", "#D3985F", "#B87843"] })) },
      { Z: 1150, html: svgAt(-400, 100, 800, 700, `<g transform="translate(0 196) scale(.68)">${chairBack()}${chairFront()}</g>`), on: ppl },
      { Z: 1000, html: P2.el("dn", LOOK.dino, XH, GY), on: ppl },
      { Z: 1000, html: P2.el("em", LOOK.emir, XE, GY), on: ppl },
      { Z: 994, html: svgAt(-600, -100, 1200, 900, armP("dnL", LOOK.dino) + armP("dnR", LOOK.dino) + scissG("sce") + armP("emL", LOOK.emir, 30) + armP("emR", LOOK.emir, 30) + `<g id="sceF">${fingers("scef", S.b)}</g>`), on: ppl },
    ]);
  }

  /* ---------------------------------------------------------------- AT THE WINDOW: he looks out, the other one stands behind him ---------------------------------------------------------------- */
  const WXE = 62, WXD = -150;
  function winSet() {
    makeSet("win", [
      { Z: 1500, html: svgAt(-2600, -2400, 5200, 3600, wineWall(-2600, 5200, 470)) + svgAt(-400, 0, 800, 400, `<g transform="translate(40 -20) scale(1.05)">${photo(1, "#CFE3B4", portrait("f4a", LOOK.emir, 52, 46, 98) + portrait("f4b", LOOK.dino1, -8, 60, 92))}</g>`) },
      { Z: 1300, html: svgAt(-3000, 560, 6000, 1500, planks(610, 1900, 660, { tones: ["#C98B54", "#BF7F49", "#D3985F", "#B87843"] })) },
      { Z: 1180, html: P2.el("dn2", LOOK.dino, WXD, GY) + svgAt(-600, 0, 1000, 800, armP("d2L", LOOK.dino) + armP("d2R", LOOK.dino)) },
      { Z: 860, html: P2.el("em2", LOOK.emir, WXE, GY) + svgAt(-400, 0, 1000, 900, armP("e2L", LOOK.emir, 30) + armP("e2R", LOOK.emir, 30)) },
      { Z: 720, html: svgAt(-500, -400, 1000, 1400, `<path id="cuL" fill="#F3E3C3"/><path id="cuL2" fill="none" stroke="#DCC79C" stroke-width="5" stroke-linecap="round"/><path id="cuR" fill="#F3E3C3"/><path id="cuR2" fill="none" stroke="#DCC79C" stroke-width="5" stroke-linecap="round"/>`) },
    ]);
  }

  /* ---------------------------------------------------------------- THE PHONE NOBODY HEARS ---------------------------------------------------------------- */
  const CX3 = 128;
  function callSet() {
    makeSet("p14", [
      { Z: 1400, html: svgAt(-2600, -2400, 5200, 3600, wineWall(-2600, 5200)) },
      { Z: 1120, html: P2.el("em3", LOOK.emir, 66 + CX3, 452 + 40) + svgAt(-400 + CX3, 100, 800, 700, `<g transform="translate(${CX3} 0)">${chairBack()}</g>`) + P2.el("oc", LOOK.oldc, CX3, 640) + svgAt(-400, 100, 900, 700, `<g id="cape3" transform="translate(${CX3} 0)">${chairFront()}${cape()}</g>`) + svgAt(-500, -100, 1000, 900, `<g transform="translate(${CX3} 0)">` + armP("e3L", LOOK.emir, 31) + `<g id="clp">${rect(-13, -64, 26, 74, "#2A2430", 9)}${rect(-11, -78, 22, 15, "#C9CED3", 3)}${rect(-4, -40, 8, 22, GILT, 3)}</g>` + `<g id="clpF">${fingers("clpf", S.b)}</g>` + armP("e3R", LOOK.emir, 31) + "</g>") },
      { Z: 800, html: svgAt(-900, 100, 1800, 1200, rect(-900, 446, 1800, 900, "#8A5A3B") + rect(-900, 446, 1800, 18, "#A8734C") + [0, 1, 2].map((i) => rect(-246 + i * 5, 404 - i * 34, 130 - i * 10, 38, ["#F2EFE6", "#E5A0A8", "#F2EFE6"][i], 14)).join("") + rect(150, 350, 40, 98, "#2F8F8A", 8) + rect(160, 336, 20, 16, "#2A2430", 4) + rect(204, 374, 34, 74, "#E7C266", 8) + `<g id="p14G">${rect(-74, -304, 148, 304, "#16181B", 26)}${rect(-65, -295, 130, 286, "#2B4A6B", 19)}${rect(-20, -287, 40, 11, "#0b0b0b", 5)}${circ(0, -214, 30, "#E5474B")}<path transform="translate(0 -214) rotate(135) scale(.9)" d="M-18 -6 Q-18 -14 -10 -14 L-6 -14 Q-3 -14 -3 -10 L-3 -4 Q0 -2 3 -4 L3 -10 Q3 -14 6 -14 L10 -14 Q18 -14 18 -6 Q14 6 0 8 Q-14 6 -18 -6Z" fill="#FFFFFF"/><text id="p14N" x="0" y="-106" font-family="Plus Jakarta Sans" font-weight="800" font-size="84" fill="#FFFFFF" text-anchor="middle">14</text>${txt(0, -72, 18.5, "#FFFFFF", "propuštenih")}${txt(0, -50, 18.5, "#FFFFFF", "poziva")}</g>`) },
    ]);
  }

  /* ---------------------------------------------------------------- OUTSIDE, WITH A BOX ---------------------------------------------------------------- */
  const rainG = (id, n, w, h, sw) => `<g id="${id}">${Array.from({ length: n }, (_, i) => { const x = (i * 137.5) % w - w / 2, y = (i * 211.3) % h; return line(`M${f1(x)} ${f1(y)} l-9 46`, "#E4F0F4", sw); }).join("")}</g>`;
  function outSet() {
    makeSet("out", [
      { Z: 1600, html: svgAt(-3000, -2600, 6000, 4000, `<rect id="skyA" x="-3000" y="-2600" width="6000" height="4000" fill="#8FA6B2"/><rect id="skyB" x="-3000" y="-2600" width="6000" height="4000" fill="#A9DDE6"/>`) },
      { Z: 1200, html: svgAt(-2600, -2400, 5200, 3600, rect(-2600, -420, 5200, 1500, "#F0C27B") + Array.from({ length: 30 }, (_, i) => rect(-900 + (i * 173) % 1800, -380 + (i * 97) % 900, 46, 14, "#E3B066", 3)).join("") + rect(-2600, -440, 5200, 30, "#C98B54") + rect(-190, -120, 380, 92, WINED, 12) + txt(0, -56, 54, "#F2EFE6", "KOD EMIRA") + rect(-110, 20, 220, 620, GILT, 8) + rect(-94, 36, 188, 604, WINE, 4) + rect(-70, 66, 140, 220, "#C9E2E6", 6) + `<g id="crR">${rect(-70, 66, 140, 220, "#F3E3C3", 6)}${line("M-44 70 Q-50 180 -42 282 M-14 70 Q-20 180 -12 282 M18 70 Q12 180 20 282 M48 70 Q42 180 50 282", "#DCC79C", 5)}</g>` + circ(72, 380, 11, GILT) + [-330, 330].map((x) => rect(x - 90, 30, 180, 300, "#FBF3DF", 8) + rect(x - 76, 44, 152, 272, "#B9D6DC", 4) + line(`M${x} 44 V316`, "#FBF3DF", 10)).join("")) },
      { Z: 1150, html: svgAt(-3000, 600, 6000, 1500, rect(-3000, 622, 6000, 1500, "#B8B0A2") + [0, 1, 2, 3].map((i) => line(`M-3000 ${680 + i * i * 34 + i * 40} H3000`, "#A49C8E", 5)).join("") + [-420, -280, -140, 0, 140, 280, 420].map((x) => line(`M${x} 622 L${x * 2.4} 1200`, "#A49C8E", 5)).join("")) },
      { Z: 1080, html: svgAt(-900, -700, 1800, 2400, rainG("rnB", 150, 1500, 1500, 4)) },
      { Z: 1000, html: P2.el("ds0", LOOK.dino, 0, GY), on: (t) => t < c.grow1 },
      { Z: 1000, html: P2.el("ds1", LOOK.dinoG1, 0, GY), on: (t) => t >= c.grow1 && t < c.grow2 },
      { Z: 1000, html: P2.el("ds2", LOOK.dinoG2, 0, GY), on: (t) => t >= c.grow2 },
      { Z: 990, html: svgAt(-400, 0, 800, 800, `<g id="box">${`<g transform="translate(-44 -46) rotate(-12)">${rect(-26, -70, 52, 66, GILT, 5)}${rect(-19, -63, 38, 52, "#CFE3B4")}${portrait("bxp", LOOK.emir, -17, -60, 34)}</g>`}${rect(2, -84, 34, 46, "#F2EFE6", 7)}${line("M36 -74 Q50 -66 36 -54", "#F2EFE6", 7)}${path("M-96 -50 L96 -50 L88 54 H-88Z", "#C99A63")}${path("M-96 -50 L96 -50 L94 -32 H-94Z", "#B5834C")}${rect(-30, -6, 60, 30, "#F2EFE6", 4)}${line("M-18 6 H18 M-18 14 H8", "#B5834C", 3)}</g>` + armP("dsL", LOOK.dino) + armP("dsR", LOOK.dino) + `<g id="dsF1">${fingers("dsf1", S.a)}</g><g id="dsF2">${fingers("dsf2", S.a)}</g>`) },
      { Z: 900, html: svgAt(-900, -700, 1800, 2400, rainG("rnF", 70, 1200, 1400, 6)) },
      { Z: 890, html: svgAt(-1200, -1200, 2400, 3000, `<g id="nght" opacity="0">${rect(-1200, -1200, 2400, 3000, "#18234A")}</g>`) },
    ]);
  }

  /* ---------------------------------------------------------------- TARIK'S SHOP: mint and yellow, and a chair that turns ---------------------------------------------------------------- */
  const DY = 640, SIT = 70, TOP = DY - 432, TX = 88, TY = 452, TS = 1.12, NX = -214;
  function mintWall() {
    let s = rect(-3600, -3000, 7200, 4400, "#BFE3D2"); for (let x = -3600; x < 3600; x += 120) s += rect(x, -3000, 44, 3240, "#CBEADB");
    s += rect(-3600, 236, 7200, 1400, "#F2B84B") + rect(-3600, 222, 7200, 22, "#FBF3DF");
    s += rect(-120, -240, 260, 300, "#FBF3DF", 130) + rect(-104, -224, 228, 268, "#DDF0F2", 114) + path("M-70 -60 L40 -206 H84 L-70 0Z", "rgba(255,255,255,.7)");
    s += clockG("nc", -355, -480, 56) + rect(-420, -140, 130, 14, "#8A5A3B", 4) + [[-400, "#E5674B", 46], [-366, "#FBF3DF", 58], [-330, "#2F8F8A", 40]].map(([x, f, h]) => rect(x - 12, -140 - h, 24, h, f, 5)).join("");
    return s + rect(330, 120, 60, 80, "#E5674B", 10) + path("M360 124 Q300 40 330 -10 Q360 30 360 100 Q366 10 410 0 Q420 60 364 124Z", "#5B9A5E");
  }
  function newSet() {
    makeSet("new", [
      { Z: 1500, html: svgAt(-3600, -3000, 7200, 4400, mintWall()) },
      { Z: 1120, html: svgAt(-5000, 520, 10000, 1300, planks(520, 1800, 640)) },
      { Z: 1004, html: P2.el("tarB", LOOK.bar, TX, TY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 600, `<g id="chB">${chairBack()}</g>`) },
      { Z: 1000, html: P2.el("emS", LOOK.emir, 0, DY) },
      { Z: 1000, html: svgAt(-400, 100, 800, 700, `<g id="chF">${chairFront()}${[-1, 1].map((sx) => { const x0 = sx < 0 ? -36 : 6; return rect(x0, 552, 30, 84, "#2A2430", 12) + ell(x0 + 15 + sx * 4, 638, 21, 10, "#1c1c1c"); }).join("")}<g id="cape">${cape()}</g></g>`) },
      /* the same chair from behind, before it turns */
      { Z: 999, html: P2.el("emK", LOOK.emir, 0, DY, 1), on: (t) => t < c.spin + 0.2 },
      { Z: 998, html: svgAt(-400, 100, 800, 700, `<g id="chK">${rect(-194, 492, 46, 106, LEATHER, 18) + rect(148, 492, 46, 106, LEATHER, 18) + rect(-156, 392, 312, 214, LEATHER, 44) + rect(-40, 420, 80, 150, LEATH2, 20) + rect(-30, 604, 60, 50, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME)}</g>`), on: (t) => t < c.spin + 0.2 },
      { Z: 990, html: svgAt(-600, -300, 1200, 1100, combG("cmb") + armP("taR", LOOK.bar, 31) + scissG("sci") + armP("taL", LOOK.bar, 31)) },
      { Z: 960, html: P2.el("dk", LOOK.dinoG2, NX, DY) + svgAt(-600, 0, 900, 900, armP("dkL", LOOK.dinoG2) + armP("dkR", LOOK.dinoG2) + `<g id="emHand">${zArm("emH", "#E3DDD0", S.b, 36)}</g>`) },
    ]);
  }
