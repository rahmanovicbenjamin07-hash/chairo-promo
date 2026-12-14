  /* ================= the people ================= */
  const GIN = "#B4552A", GIND = "#8C3F1C", GREY = "#B7B2AA", GREYD = "#8D8880";
  const LOOK = {
    adi0: { shirt: "#F4F1E8", sleeve: "#DDD8CA", hair: "shagB", hairC: GIN, skin: S.a, pants: "#2F3A56", browC: GIND, browW: 6, belt: false },
    adi: { shirt: "#F4F1E8", sleeve: "#DDD8CA", hair: "fade", hairC: GIN, skin: S.a, pants: "#2F3A56", browC: GIND, browW: 6, belt: false },
    dir: { shirt: "#2E4468", sleeve: "#263956", top: "office", acc2: "#8E3B46", hair: "halfcurl", hairC: GREY, stache: GREYD, glasses: 1, skin: S.b, pants: "#2E4468", browC: GREYD, browW: 8, belt: false },
    selma: { shirt: "#E8735A", sleeve: "#D4624A", top: "tee", hair: "mbun", hairC: "#3A2A22", lashes: 1, lipC: "#B4453F", earrings: "#E7C266", apron: "#2F3A46", skin: S.b, pants: "#33405C", browC: "#3A2A22", browW: 4, belt: false },
    sek: { shirt: "#3F8F7B", sleeve: "#357A69", top: "cardigan", hair: "bun", hairC: "#5A3A28", glasses: 1, lashes: 1, lipC: "#B4453F", skin: S.a, pants: "#33405C", browC: "#5A3A28", browW: 4, belt: false },
    pac: { shirt: "#E7B04A", top: "tee", hair: "short", hairC: "#4A3222", skin: S.a, pants: "#5B6B7A", belt: false },
    zub: { shirt: "#FFFFFF", sleeve: "#E6E9EA", top: "tee", hair: "dome", hairC: "#6B5B50", glasses: 1, skin: S.b, pants: "#FFFFFF", browC: "#6B5B50", belt: false },
    knj1: { shirt: "#8C6BB0", top: "sweater", acc2: "#F2EFE6", hair: "dome", hairC: "#6B5B50", skin: S.a, pants: "#33405C", browC: "#6B5B50", belt: false },
    knj2: { shirt: "#D9A441", sleeve: "#C39035", top: "tee", hair: "lady", hairC: "#3A2A22", lashes: 1, lipC: "#B4453F", skin: S.b, pants: "#33405C", browC: "#3A2A22", browW: 4, belt: false },
  };
  const HF = 680, F = (n) => -n * HF, CX = 40, CHY = -684, SITY = -44, SX = 222, RX0 = -440, RX1 = 430, LX = 543, TOP = 208, SIT = 70;
  const F3 = F(3), SKX = -292, PLX = -92, DRX = 296;
  const armP = (id, L, w = 27) => zArm(id, L.sleeve || L.shirt, L.skin, w);
  const fingers = (id, sk, k = 1) => `<g id="${id}"><g transform="scale(${k})">${[-15, -4, 7, 18].map((y) => rect(-12, y - 5, 20, 10, sk, 5)).join("")}</g></g>`;
  const scissG = (id) => `<g id="${id}"><g id="${id}A">${path("M-4 6 L-3 -58 Q2 -64 5 -56 L6 6Z", "#C9CED3")}${circ(-9, 24, 12, "none", 'stroke="#2F3A46" stroke-width="7"')}</g><g id="${id}B">${path("M4 6 L3 -58 Q-2 -64 -5 -56 L-6 6Z", "#AEB6BC")}${circ(9, 24, 12, "none", 'stroke="#2F3A46" stroke-width="7"')}</g>${circ(0, 2, 4, "#7C858B")}</g>`;
  const combG = (id) => `<g id="${id}">${rect(-40, -9, 80, 9, "#E7C266", 3)}${Array.from({ length: 10 }, (_, i) => rect(-38 + i * 8, -2, 4, 16, "#E7C266", 1.5)).join("")}</g>`;
  const CREAMW = "#FBF3E3", BRICK = "#C4533B", BRICKD = "#A9432E";

  /* one room's back wall, from the slab below to the slab above */
  function room(n, wall, dado, deco) { const y = F(n); return rect(RX0 - 30, y - HF + 40, RX1 - RX0 + 60, HF + 6, wall) + rect(RX0 - 30, y - 150, RX1 - RX0 + 60, 196, dado) + rect(RX0 - 30, y - 160, RX1 - RX0 + 60, 14, "#FBF3E3") + `<g transform="translate(0 ${y})">${deco}</g>`; }
  const bottles = (x, y, cols) => cols.map((f, i) => rect(x + i * 30, y - [40, 54, 34, 48, 44][i % 5], 21, [40, 54, 34, 48, 44][i % 5], f, 5) + rect(x + 5 + i * 30, y - [40, 54, 34, 48, 44][i % 5] - 9, 11, 10, "#2F3A46", 2)).join("");
  function backWalls() {
    const shop = rect(-76, -470, 232, 290, GOLD, 24) + rect(-62, -456, 204, 262, "#EAF6F6", 14) + path("M-40 -240 L70 -448 H112 L-10 -210Z", "rgba(255,255,255,.65)") + rect(-330, -330, 150, 12, WOOD, 4) + bottles(-320, -330, ["#E5674B", "#F2EFE6", "#2F8F8A", "#E7C266"]) + clockG("hc", 340, -470, 50) + rect(-330, -540, 84, 110, "#F4F1E8", 8) + line("M-314 -510 H-262 M-314 -486 H-262 M-314 -462 H-280", "#D9A441", 7);
    const zub = rect(-330, -460, 150, 190, "#FFFFFF", 12) + path("M-290 -420 Q-255 -440 -220 -420 Q-205 -380 -228 -320 Q-238 -300 -246 -340 Q-255 -366 -264 -340 Q-272 -300 -282 -320 Q-305 -380 -290 -420Z", "#BFE0E6") + rect(230, -440, 150, 14, "#7FA9B8", 4) + bottles(240, -440, ["#FFFFFF", "#7FC4E0", "#FFFFFF", "#E5674B"]) + rect(150, -520, 14, 190, "#AEB6BC", 6) + path("M100 -350 Q157 -400 214 -350Z", "#F2EFE6");
    const knj = [0, 1, 2].map((r) => rect(-400, -300 - r * 90, 340, 10, WOODD, 3) + Array.from({ length: 13 }, (_, i) => rect(-394 + i * 26, -368 - r * 90 + (i * 7 + r * 5) % 12, 21, 68 - (i * 7 + r * 5) % 12, ["#C4533B", "#2F8F8A", "#E7C266", "#4B5F8F"][(i + r) % 4], 2)).join("")).join("") + clockG("kc", 250, -420, 56) + rect(150, -330, 60, 76, "#F4F1E8", 4) + rect(310, -340, 70, 86, "#F4F1E8", 4) + line("M160 -310 H200 M160 -292 H200 M322 -318 H368 M322 -298 H368", "#A79CBD", 5);
    const upr = rect(-390, -500, 210, 200, "#FBF3E3", 8) + rect(-378, -488, 186, 176, "#A9DDE6", 4) + line("M-285 -488 V-312 M-378 -400 H-192", "#FBF3E3", 10) + rect(-60, -500, 150, 110, GOLD, 8) + rect(-50, -490, 130, 90, "#FFFFFF", 4) + path("M-36 -416 L-10 -450 L14 -432 L58 -478", "none", 'stroke="#2F8F8A" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"');
    return room(0, "#BFDDEB", "#7FACC6", shop) + room(1, "#F6D3D2", "#E0A0A2", zub) + room(2, "#D5C9E8", "#A998C9", knj) + room(3, "#D6E5B5", "#9CBB73", upr) + rect(440, -HF * 4 + 40, 206, HF * 4 + 60, "#5B6678") + [0, 1, 2, 3].map((n) => rect(452, F(n) - 560, 180, 10, "#4D5768") + rect(452, F(n) - 300, 180, 10, "#4D5768")).join("");
  }
  const slab = (n, label) => rect(-476, F(n), 1142, 90, CREAMW) + rect(-476, F(n), 1142, 12, "#E9D9BD") + rect(-476, F(n) + 78, 1142, 12, "#E3D3B5") + (label ? rect(-5 - label.length * 17 - 34, F(n) + 17, label.length * 34 + 68, 56, "#2F3A46", 12) + txt(-5, F(n) + 60, 42, "#FBF3E3", label, 'letter-spacing="4"') : "");
  function shell() {
    let s = rect(-3000, 0, 6000, 1400, "#D8CFC0") + rect(-3000, 0, 6000, 14, "#C4B9A6") + rect(-3000, 210, 6000, 1200, "#6F7680") + rect(-3000, 196, 6000, 20, "#F4F1E8") + [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => rect(i * 260 + 60, 350, 130, 18, "#F4F1E8", 4)).join("") + [-7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((i) => line(`M${i * 190} 14 L${i * 200} 194`, "#C9BFAE", 4)).join("");
    s += rect(-456, 0, 1102, 90, CREAMW) + rect(-456, 0, 1102, 12, "#E9D9BD");
    s += slab(1, "SALON") + slab(2, "ZUBAR") + slab(3, "KNJIGOVODSTVO") + slab(4, "FIRMA");
    /* outer walls: brick; the street door is open; the lift side has a doorway on every floor */
    const brick = (x, y, w, h) => { let q = rect(x, y, w, h, BRICK); for (let j = 0; j * 34 < h; j++) q += line(`M${x} ${y + j * 34} H${x + w}`, BRICKD, 4) + line(`M${x + (j % 2 ? w * 0.3 : w * 0.7)} ${y + j * 34} v34`, BRICKD, 4); return q; };
    s += brick(-480, F(4) + 90, 40, HF * 3 - 90) + brick(-480, F(1) + 90, 40, 110) + brick(646, F(4) + 90, 40, HF * 4 - 90);
    for (let n = 0; n < 4; n++) s += rect(426, F(n) - HF + 90, 22, 130, CREAMW) + rect(420, F(n) - 466, 34, 16, "#8E979D", 4);
    /* the roof */
    s += rect(-500, F(4) - 46, 1206, 46, BRICKD, 8) + rect(-380, F(4) - 170, 90, 130, BRICK) + rect(-392, F(4) - 184, 114, 22, BRICKD, 4) + rect(440, F(4) - 190, 210, 148, "#8E979D", 6) + rect(462, F(4) - 168, 166, 14, "#7C858B", 4) + line(`M120 ${F(4) - 46} V${F(4) - 210} M80 ${F(4) - 190} H160 M92 ${F(4) - 160} H148`, "#5B6678", 8);
    return s;
  }
  const cabBack = () => `<g id="cabB">${line("M543 -2900 V-540", "#3E4756", 8)}${rect(452, -548, 182, 548, "#E9C46A", 10)}${rect(466, -530, 154, 440, "#F5DE9F", 6)}${rect(466, -84, 154, 70, "#D9B052", 4)}${rect(512, -544, 62, 12, "#FFFDF4", 5)}</g>`;
  const cabFront = () => `<g id="cabF">${rect(446, -10, 194, 24, "#8E979D", 5)}${rect(446, -560, 194, 22, "#8E979D", 5)}</g>`;
  const doorG = (id) => `<g id="${id}">${rect(0, -462, 176, 462, "#8A5A3B", 4)}${rect(18, -300, 140, 130, "#7A4D31", 6)}${rect(18, -150, 140, 120, "#7A4D31", 6)}${circ(22, -232, 9, GOLD)}</g>`;
  function plantG() { const lf = (a, l, w, f) => `<g transform="rotate(${a})">${path(`M0 0 Q${-w} ${-l * 0.55} 0 ${-l} Q${w} ${-l * 0.55} 0 0Z`, f)}${line(`M0 -8 V${-l + 14}`, "rgba(0,0,0,.14)", 4)}</g>`;
    return `<g transform="translate(${PLX} ${F3})">${path("M-52 -110 H52 L40 0 H-40Z", "#E5674B")}${rect(-58, -122, 116, 24, "#D2573C", 6)}<g id="plB" transform="translate(0 -116)">${lf(-52, 190, 34, "#4E8F58")}${lf(-24, 260, 40, "#5BA167")}${lf(8, 280, 40, "#4E8F58")}${lf(30, 210, 34, "#6BB176")}</g></g>`; }
  /* the leaf he shakes hands with: drawn over his hand, like fingers */
  const plantHand = () => `<g transform="translate(${PLX} ${F3})"><g id="plH" transform="translate(0 -126)">${line("M0 0 Q34 -50 58 -84", "#3F7A49", 11)}<g transform="translate(52 -78) rotate(74)">${path("M0 12 Q-34 -16 0 -66 Q34 -16 0 12Z", "#6BB176")}${line("M0 4 V-48", "rgba(0,0,0,.16)", 4)}</g></g></g>`;
  const stack = (x, y, n) => Array.from({ length: n }, (_, i) => rect(x + ((i * 7) % 9) - 4, y - (i + 1) * 11, 92, 10, i % 3 ? "#FFFFFF" : "#E4DCCB", 2)).join("");
  function houseSet() {
    const deskBack = "";
    makeSet("house", [
      { Z: 1700, html: svgAt(-4000, -5200, 8000, 7200, rect(-4000, -5200, 8000, 7200, "#A6DAEC") + [[-900, -2900, 1], [700, -2500, 1.3], [-1100, -1500, 1.2], [1000, -1300, 1], [-700, -3700, 1.1]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})">${ell(0, 0, 130, 46, "#FFFFFF")}${circ(-50, -30, 52, "#FFFFFF")}${circ(34, -44, 64, "#FFFFFF")}</g>`).join("") + [[-1500, 620, "#E2B98F"], [-1080, 820, "#D9A07F"], [760, 760, "#E2B98F"], [1180, 560, "#C9B79C"]].map(([x, h, f]) => rect(x, 200 - h, 400, h + 400, f) + Array.from({ length: 12 }, (_, i) => rect(x + 50 + (i % 3) * 110, 250 - h + Math.floor(i / 3) * 130, 70, 80, "#F7EBD2", 4)).join("")).join("")) },
      { Z: 1040, html: svgAt(-800, -3400, 1800, 3800, backWalls()) },
      { Z: 1000, html: svgAt(-3200, -3400, 6400, 5000, shell() + `<g transform="translate(206 ${F3})">${rect(-12, -474, 200, 474, "#FBF3E3", 4)}${rect(0, -462, 176, 462, "#3A2A22")}${rect(-4, -546, 184, 54, "#2F3A46", 10)}${txt(88, -508, 30, "#FBF3E3", "DIREKTOR")}</g>` + `<g transform="translate(206 ${F3})">${doorG("dlB")}</g>` + cabBack() + [-640, 860].map((x) => rect(x - 14, -190, 28, 200, WOODD, 6) + circ(x, -270, 96, "#5BA167") + circ(x - 60, -220, 62, "#4E8F58") + circ(x + 58, -226, 66, "#6BB176")).join("")) },
      /* 1st floor: the dentist */
      { Z: 1000, html: svgAt(-600, -1500, 1200, 900, `<g transform="translate(-60 ${F(1) + CHY})">${chairBack("#7FB4C9", "#6AA2B8")}</g>`) + P2.el("pac", LOOK.pac, -60, F(1) + SITY) + svgAt(-600, -1500, 1200, 900, `<g transform="translate(-60 ${F(1) + CHY})">${chairFront("#7FB4C9", "#6AA2B8")}${cape()}</g>`) + P2.el("zub", LOOK.zub, 140, F(1)) + svgAt(-600, -1500, 1200, 900, `<g id="zMask">${path("M-38 -8 Q0 -22 38 -8 L34 30 Q0 48 -34 30Z", "#BFE0E6")}</g><g id="drl">${rect(-60, -9, 64, 18, "#AEB6BC", 8)}${rect(-86, -4, 30, 8, "#7C858B", 3)}</g>` + armP("zbL", LOOK.zub) + armP("zbR", LOOK.zub)) },
      /* 2nd floor: the accountants */
      { Z: 1000, html: P2.el("kn1", LOOK.knj1, -230, F(2)) + svgAt(-600, -2100, 1200, 900, rect(-390, F(2) - 168, 330, 20, WOODD, 5) + rect(-376, F(2) - 150, 302, 150, WOOD, 4) + stack(-372, F(2) - 168, 9) + stack(-160, F(2) - 168, 13)) + P2.el("kn2", LOOK.knj2, 150, F(2)) + svgAt(-600, -2100, 1200, 900, `<g id="pap">${stack(-46, 0, 15)}</g>` + armP("k2L", LOOK.knj2) + armP("k2R", LOOK.knj2)) },
      /* the shop */
      { Z: 1000, html: P2.el("sel", LOOK.selma, SX, 0) + svgAt(-600, -800, 1200, 900, `<g transform="translate(${CX} ${CHY})">${chairBack()}</g>`) + P2.el("drSit", LOOK.dir, CX, SITY) + P2.el("adSit", LOOK.adi0, CX, SITY) + P2.el("adSitN", LOOK.adi, CX, SITY) + svgAt(-600, -800, 1200, 900, `<g id="chS" transform="translate(${CX} ${CHY})">${chairFront()}<g id="capeS">${cape()}</g></g><g id="hairF">${Array.from({ length: 12 }, (_, i) => `<path id="hf${i}" d="M0 0 q10 -12 22 -4" stroke="${GIN}" stroke-width="8" fill="none" stroke-linecap="round"/>`).join("")}</g>` + scissG("sci") + combG("cmb") + armP("slL", LOOK.selma) + armP("slR", LOOK.selma)) },
      /* the 3rd floor */
      { Z: 1000, html: P2.el("sek", LOOK.sek, SKX, F3) + svgAt(-600, F3 - 600, 1200, 700, rect(SKX - 116, F3 - 176, 232, 20, WOODD, 5) + rect(SKX - 104, F3 - 158, 208, 158, "#B07A4C", 4) + rect(SKX - 84, F3 - 130, 168, 96, "#9C6A40", 6) + rect(SKX + 34, F3 - 236, 76, 56, "#2F3A46", 6) + rect(SKX + 64, F3 - 184, 16, 10, "#2F3A46") + `<g id="nail">${rect(-5, -42, 10, 46, "#E5A0A8", 4)}</g>` + plantG() + armP("skL", LOOK.sek) + armP("skR", LOOK.sek)) },
      /* the two who walk */
      { Z: 1000, html: P2.el("drK", Object.assign({}, LOOK.dir, { hair: "curly" }), 0, 0, 1) + P2.el("drB", LOOK.dir, 0, 0) + svgAt(-800, -3000, 1800, 3300, `<g id="phD">${rect(-19, -40, 38, 72, "#16181B", 8)}${rect(-15, -35, 30, 60, "#5B7FA8", 5)}</g>` + armP("drL", LOOK.dir) + armP("drR", LOOK.dir)) },
      { Z: 1000, html: P2.el("ad0", LOOK.adi0, 0, 0) + P2.el("adN", LOOK.adi, 0, 0) + svgAt(-800, -3000, 1800, 3300, `<g id="tieG">${path("M-9 -232 H9 L6 -216 H-6Z", "#D2402F")}${path("M-6 -216 H6 L14 -150 L0 -136 L-14 -150Z", "#D2402F")}</g>` + plantHand() + armP("adL", LOOK.adi) + armP("adR", LOOK.adi)) },
      { Z: 1000, html: svgAt(-800, -3400, 1800, 3800, cabFront() + `<g transform="translate(206 ${F3})">${doorG("dlF")}</g>`) },
    ]);
    void deskBack;
  }
