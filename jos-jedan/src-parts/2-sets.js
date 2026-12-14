  /* ================= ONE long set: the desk, the shop, home; the camera slides through the walls ================= */
  const OX = { desk: -1400, shop: 0, home: 1400 };
  const DY = 640, SIT = 70, TOP = DY - 432, HX = 318;
  const ZX = -58, ZY = 410, ZS = 1.35;                         // the barber behind his chair
  const KS = 0.8, KY = 640;                                    // Hana in the barber's chair, on the board
  const HB = { x: -112, y: 490, s: 0.84 };                      // Hana behind her dad, on a stool
  const DH = { x: 430, y: 716, s: 0.84 };                      // Hana at the door
  const PHN = { x: 246, y: 424 };                              // his phone on the trolley
  const near = (ox, d = 1150) => () => Math.abs(camNow.x - ox) < d;
  const both = (f, g2) => (t) => f(t) && g2(t);
  const at = (ox, body) => `<g transform="translate(${ox} 0)">${body}</g>`;
  const room = (ox, x0, y0, w, h, body) => svgAt(ox + x0, y0, w, h, at(ox, body));
  const clip1 = (ox, y0, h, body, w0 = -700, w1 = 700) => `<svg class="lsvg" style="overflow:hidden;left:${ox + w0}px;top:${y0}px" width="${w1 - w0}" height="${h}" viewBox="${w0} ${y0} ${w1 - w0} ${h}" xmlns="http://www.w3.org/2000/svg" overflow="hidden">${body}</svg>`;

//@@REUSE@@

  const phoneBack = (id) => `<g id="${id}">${rect(-34, -62, 68, 124, INK, 12)}${circ(-18, -44, 6, "#515151")}${circ(-18, -28, 6, "#515151")}</g>`;
  const fistR = (id, sk) => `<g id="${id}">${[0, 1, 2].map((i) => rect(-16, -16 + i * 12, 32, 11, sk, 5)).join("")}</g>`;
  const fistsG = (id, sk) => `<g id="${id}">${[-1, 1].map((s) => [0, 1, 2].map((i) => rect(s < 0 ? -44 : 22, -14 + i * 12, 22, 10, sk, 5)).join("")).join("")}</g>`;
  const bow = (x, y, r, col, k = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><path d="M0 0 Q-30 -26 -36 -4 Q-34 22 0 4 Q34 22 36 -4 Q30 -26 0 0Z" fill="${col}"/><circle r="8" cy="1" fill="rgba(0,0,0,.22)"/></g>`;
  const flakes = (id, n) => Array.from({ length: n }, (_, i) => `<circle id="${id}${i}" r="${5 + (i * 7) % 6}" fill="#FFFFFF"/>`).join("");
  /* a window with the street behind it: night with lit windows and snow, or morning */
  function pane(x, y, w, h, id) {
    const bld = (wall, lit, sky, roof) => { let s = rect(x, y, w, h, sky); [[0, 0.42, 0.34], [0.34, 0.26, 0.3], [0.62, 0.5, 0.38]].forEach(([fx, fy, fw], i) => { const bx = x + fx * w, by = y + fy * h; s += rect(bx, by, fw * w, h - fy * h, wall[i]) + rect(bx - 3, by - 8, fw * w + 6, 12, roof); for (let r = 0; r < 4; r++) for (let q = 0; q < 2; q++) if (by + 24 + r * 40 < y + h - 20) s += rect(bx + 14 + q * 34, by + 22 + r * 40, 20, 24, lit[(i * 3 + r * 2 + q) % lit.length], 3); }); return s; };
    return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}"><g id="${id}n">${bld(["#33425E", "#2B3852", "#3A4A68"], ["#F2CE7A", "#4A5A78", "#F2CE7A", "#4A5A78", "#4A5A78"], "#1F2A44", "#5F7392")}${circ(x + w * 0.8, y + h * 0.16, 20, "#F4EBD0")}</g><g id="${id}d">${bld(["#D8B08A", "#C98F6B", "#E1C39A"], ["#A9CFE0", "#BFE0EE"], "#BFE0EE", "#FBFDFE")}<g id="${id}s">${circ(x + w * 0.5, y + h * 0.3, 30, "#F6D36B")}</g></g>${flakes(id + "f", 10)}</svg>`;
  }
  const winFrame = (x, y, w, h, col) => line(`M${x} ${y} H${x + w} V${y + h} H${x}Z`, col, 18) + rect(x + w / 3 - 5, y, 10, h, col) + rect(x + w * 2 / 3 - 5, y, 10, h, col) + rect(x - 18, y + h, w + 36, 18, col, 6);

  /* ---------------------------------------------------------------- the shop ---------------------------------------------------------------- */
  const WC = { wall: "#EBD6AE", st: "rgba(255,255,255,.32)", wain: "#4E7A63", wainL: "#5B8A71", trim: "#FBF3E0" };
  const shopBase = () => { let s = rect(-700, -3000, 1400, 4400, WC.wall); for (let x = -700; x < 700; x += 140) s += rect(x, -3000, 56, 3300, WC.st);
    s += rect(-700, 190, 1400, 1400, WC.wain) + rect(-700, 172, 1400, 24, WC.trim); for (let x = -690; x < 700; x += 280) s += rect(x + 18, 236, 244, 420, WC.wainL, 10); return s; };
  function deskWall() {
    let s = shopBase() + rect(-230, -520, 460, 130, INK, 20) + txt(0, -427, 88, GOLD, "ADI", 'letter-spacing="14"');
    s += rect(-560, -60, 250, 18, WOOD, 6) + rect(-536, -150, 46, 90, "#B5563C", 10) + rect(-476, -130, 54, 70, GOLD, 10) + rect(-404, -160, 40, 100, "#3C6E9C", 10) + rect(-560, -240, 250, 18, WOOD, 6) + rect(-530, -310, 60, 70, "#3F7F78", 10) + rect(-450, -330, 40, 90, RED, 10);
    return s + rect(330, -330, 60, 470, "#FBF6EA", 24) + `<svg x="336" y="-290" width="48" height="390" viewBox="0 0 48 390">${rect(0, 0, 48, 390, "#FBF6EA")}${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => path(`M0 ${i * 60 - 20} L48 ${i * 60 - 60} V${i * 60 - 34} L0 ${i * 60 + 6}Z`, i % 2 ? RED : "#3C5A8C")).join("")}</svg>` + rect(322, -350, 76, 30, CHROME, 10) + rect(322, 108, 76, 30, CHROME, 10);
  }
  const DOOR = { x: 310, y: -230, w: 240, h: 800 };
  function shopWall() {
    const D = DOOR; let s = shopBase() + pane(-520, -340, 270, 300, "sw") + winFrame(-520, -340, 270, 300, "#FBF6EA");
    s += pane(D.x, D.y, D.w, D.h, "dw");
    s += `<g transform="rotate(3 170 -20)">${rect(120, -70, 104, 92, "#FBF8F0", 4)}${circ(150, -38, 13, S.b)}${circ(190, -26, 10, S.b)}${path("M134 10 q16 -42 32 0z", GREENS)}${path("M178 10 q12 -32 24 0z", YEL)}</g>`;                    // her drawing: the two of them
    return s + clockG("sc", 172, -230, 62);
  }
  function doorFrame() { const D = DOOR; return line(`M${D.x} ${D.y + D.h} V${D.y} H${D.x + D.w} V${D.y + D.h}`, WOOD, 26) + rect(D.x, D.y + D.h - 190, D.w, 190, WOOD) + rect(D.x + 22, D.y + D.h - 166, D.w - 44, 130, WOODD, 8) + rect(D.x + 26, 170, 12, 90, GOLD, 6) + path(`M${D.x + 40} ${D.y + 20} L${D.x + 150} ${D.y + 20} L${D.x + 70} ${D.y + 560} H${D.x + 20} V${D.y + 120}Z`, "rgba(255,255,255,.12)"); }
  const trolley = () => ell(PHN.x, 706, 92, 14, "rgba(0,0,0,.18)") + rect(PHN.x - 78, 480, 12, 210, CHROME2, 5) + rect(PHN.x + 66, 480, 12, 210, CHROME2, 5) + rect(PHN.x - 90, 476, 180, 20, CHROME, 8) + rect(PHN.x - 84, 590, 168, 16, CHROME, 8) + circ(PHN.x - 72, 696, 12, INK) + circ(PHN.x + 72, 696, 12, INK) + rect(PHN.x - 70, 420, 34, 56, "#9CCBD6", 8) + rect(PHN.x - 64, 392, 8, 40, RED, 4) + rect(PHN.x - 50, 386, 8, 46, GOLD, 4) + rect(PHN.x - 60, 548, 70, 42, "#F4EEE2", 8) + rect(PHN.x + 20, 556, 46, 34, "#B5563C", 8);
  const trPhone = () => `<g id="trP"><g transform="rotate(4)">${rect(-32, -62, 64, 122, INK, 12)}${rect(-27, -56, 54, 110, "#24363A", 8)}<g id="trC">${circ(0, -22, 19, YEL)}${circ(0, -26, 9, S.b)}${path("M-14 -6 q14 -18 28 0z", YEL)}${circ(0, 34, 10, "#3FA66B")}</g><g id="trK" opacity="0">${circ(0, -22, 19, "#6E8CAF")}${circ(0, -26, 9, S.a)}${path("M-14 -6 q14 -18 28 0z", "#33415C")}${circ(0, 34, 10, "#3FA66B")}</g></g></g><g id="trW" opacity="0" stroke="${INK}" stroke-width="6" stroke-linecap="round" fill="none"><path d="M-48 -54 q-12 16 0 34 M-62 -64 q-18 26 0 54 M52 -54 q12 16 0 34 M66 -64 q18 26 0 54"/></g>`;
  const CTK = `translate(0 ${KY - 224 * KS + 14}) scale(${KS}) translate(0 -450)`;
  const board = () => rect(-178, 500, 356, 26, "#C9935F", 8) + rect(-178, 518, 356, 8, "#A87142", 4);
  const kidLegs = (x, y, pc, sh) => [-1, 1].map((s) => rect(x + s * 20 - 14, y, 28, 74, pc, 12) + ell(x + s * 22, y + 78, 20, 11, sh)).join("");

  /* ---------------------------------------------------------------- home ---------------------------------------------------------------- */
  const SOFA = "#5F7FA6", SOFAD = "#4C6A8F", HK = { x: 40, y: 656, s: 0.8 }, MH = { x: -214, y: 716, s: 1.08 }, FH = { x: 300, y: 792, s: 1.16 };
  const HW = { x: 170, y: -330, w: 300, h: 270 };
  function homeWall() {
    let s = rect(-700, -3000, 2200, 4400, "#E9BFA0"); for (let x = -700; x < 1500; x += 120) s += rect(x, -3000, 12, 3440, "rgba(255,255,255,.28)");
    s += rect(-700, 440, 2200, 70, "#FBF3E4") + pane(HW.x, HW.y, HW.w, HW.h, "hw") + winFrame(HW.x, HW.y, HW.w, HW.h, "#FBF6EA") + path(`M${HW.x - 70} ${HW.y - 44} H${HW.x + HW.w + 70} L${HW.x + HW.w + 46} 60 Q${HW.x + HW.w + 12} -80 ${HW.x + HW.w - 8} ${HW.y - 10} H${HW.x + 8} Q${HW.x - 12} -80 ${HW.x - 46} 60Z`, "#7FA08A");
    s += rect(-300, -320, 260, 200, WOODD, 8) + rect(-284, -304, 228, 168, "#FBF3E4", 3) + circ(-222, -232, 27, S.b) + path("M-258 -136 q36 -68 72 0z", GREENS) + path("M-249 -238 q27 -34 54 0 q-27 -12 -54 0z", DK) + circ(-118, -226, 26, S.a) + path("M-152 -136 q34 -62 68 0z", ROSE) + path("M-145 -224 q0 -34 27 -34 q27 0 27 34 q-27 -22 -54 0z", HH) + circ(-170, -188, 18, S.b) + path("M-194 -136 q24 -42 48 0z", YEL);
    s += rect(-620, -150, 20, 610, WOODD, 8) + path("M-690 -150 L-664 -300 H-556 L-530 -150Z", "#F2CE7A") + ell(-610, 466, 70, 14, WOODD);                                   // the lamp
    return s + clockG("hc", 80, -180, 56);
  }
  const sofaB = () => rect(-170, 330, 560, 260, SOFA, 54) + line("M110 352 V560", SOFAD, 6) + rect(-196, 408, 70, 250, SOFAD, 30) + rect(346, 408, 70, 250, SOFAD, 30);
  const sofaF = () => rect(-140, 556, 500, 70, SOFA, 26) + rect(-140, 604, 500, 60, SOFAD, 12) + line("M110 560 V612", SOFAD, 5) + rect(-116, 660, 22, 34, WOODD, 5) + rect(314, 660, 22, 34, WOODD, 5);
  const pillow = () => `<g transform="rotate(-12 -80 470)">${rect(-136, 410, 112, 112, YEL, 28)}${line("M-112 434 L-48 498 M-48 434 L-112 498", "rgba(255,255,255,.35)", 7)}</g>`;
  const teddy = (id) => `<g id="${id}">${circ(-20, -42, 13, "#B97A2B")}${circ(20, -42, 13, "#B97A2B")}${circ(0, -24, 28, "#C98B3E")}${ell(0, 24, 26, 30, "#C98B3E")}${ell(0, -14, 13, 10, "#EBCB97")}${circ(-9, -28, 4, INK)}${circ(9, -28, 4, INK)}${circ(0, -18, 4, INK)}${ell(-26, 14, 10, 16, "#B97A2B")}${ell(26, 14, 10, 16, "#B97A2B")}</g>`;
  const blanket = () => path("M-62 500 Q40 466 142 500 Q172 560 160 652 Q100 672 40 656 Q-30 674 -84 652 Q-94 560 -62 500Z", "#B5563C") + line("M-72 552 Q40 526 152 552 M-82 604 Q40 584 160 604", "#E9B98A", 9) + path("M-62 500 Q40 466 142 500 L146 518 Q40 486 -66 518Z", "#8F4029");
  const ticket = (id) => `<g id="${id}">${rect(-40, -74, 80, 146, INK, 14)}${rect(-34, -66, 68, 130, "#F2EFE6", 9)}<circle cx="0" cy="-38" r="17" fill="#000"/><g transform="translate(0 -38) scale(.042) translate(-512 -512)" fill="none" stroke="#fff" stroke-width="64" stroke-linecap="round" stroke-linejoin="round">${document.getElementById("logo-src").innerHTML}</g>${txt(0, 14, 25, INK, "17:30")}${rect(-22, 28, 44, 8, "#B9B2A6", 4)}${rect(-16, 42, 32, 8, "#D8D0BE", 4)}</g>`;

  /* ---------------------------------------------------------------- the street, in front of the shop window ---------------------------------------------------------------- */
  const HOLE = { x0: -338, y0: -330, x1: 350, y1: 640 };
  function facade() {
    const H = HOLE, w = "#8C4F3E", d = "#7A4234"; let s = rect(-2600, -2600, 2600 + H.x0, 4200, w) + rect(H.x1, -2600, 2600, 4200, w) + rect(H.x0 - 1, -2600, H.x1 - H.x0 + 2, 2600 + H.y0, w) + rect(H.x0 - 1, H.y1, H.x1 - H.x0 + 2, 960, w);
    for (let r = 0; r < 60; r++) { const y = -1500 + r * 44; for (let q = 0; q < 34; q++) { const x = -1700 + q * 104 + (r % 2 ? 52 : 0); if ((q * 7 + r * 5) % 9 < 2 && (x + 96 < H.x0 - 30 || x > H.x1 + 30 || y + 36 < H.y0 - 30 || y > H.y1 + 60)) s += rect(x, y, 92, 34, d, 4); } }
    s += line(`M${H.x0} ${H.y0} H${H.x1} V${H.y1} H${H.x0}Z`, "#2F4F45", 34) + rect(H.x0 - 46, H.y1 + 4, H.x1 - H.x0 + 92, 34, "#F7FAFB", 16);
    s += rect(-280, -560, 572, 150, INK, 24) + txt(6, -454, 104, GOLD, "ADI", 'letter-spacing="20"') + path("M-284 -556 Q-200 -590 -90 -572 Q20 -594 130 -572 Q230 -590 296 -556 Q200 -546 6 -552 Q-190 -546 -284 -556Z", "#F7FAFB");
    s += path(`M${H.x0 - 60} -392 H${H.x1 + 60} L${H.x1 + 96} -292 H${H.x0 - 96}Z`, "#FBF3E0"); for (let i = 0; i < 6; i++) { const a = H.x0 - 60 + i * 134.6, b = H.x0 - 96 + i * 146.6; s += path(`M${a} -392 h67 L${b + 73} -292 H${b}Z`, RED); }
    s += path(`M${H.x0 - 64} -390 Q-200 -420 0 -400 Q200 -422 ${H.x1 + 64} -390Z`, "#F7FAFB");
    s += rect(-2600, 800, 5200, 1600, "#E4ECF1") + path("M-2600 800 Q-1200 770 -300 798 Q300 776 900 800 Q1800 774 2600 800 V840 H-2600Z", "#F7FAFB") + path("M-560 800 q60 -70 150 -50 q60 -50 130 4 q60 10 60 46z", "#F7FAFB") + path("M380 800 q70 -84 170 -50 q80 -20 100 50z", "#F7FAFB");
    return s;
  }

  /* a wall between two rooms, seen from the side: slabs at depths, the front one is the cut edge */
  function wallSlabs(x, colL, colR) { const L = []; for (let Z0 = 1490; Z0 >= 850; Z0 -= 40) { const fr = Z0 < 890; L.push({ Z: Z0, html: svgAt(x - 40, -3000, 80, 6400, fr ? rect(x - 34, -3000, 68, 6400, "#F7F0E0") + rect(x - 34, -3000, 10, 6400, "rgba(0,0,0,.08)") : rect(x - 34, -3000, 34, 6400, colL) + rect(x, -3000, 34, 6400, colR)), on: both(near(x, 900), (t) => t < c.pull) }); } return L; }

  const W0 = 0.17;                                              // the cape covers the whole picture this long after a wipe starts
  const A1 = (t) => t >= c.wipe1 + W0, A2 = (t) => t >= c.wipe2 + W0, A3 = (t) => t >= c.wipe3 + W0, AT = (t) => t >= c.door - 0.1 && !A2(t);
  const client = (t) => (t < c.b1 + 0.2 ? 0 : t < c.b2 + 0.2 ? 1 : t < c.b3 + 0.3 ? 2 : A1(t) ? -1 : 3);
  const UP = (t) => t >= c.morn + 0.46;                         // the next morning
  const PJ = (t) => t >= c.s1 + 0.3 && !UP(t), AW = (t) => t < c.s1 + 0.3 || UP(t), SLEEP = (t) => t >= c.s3 + 0.3 && !UP(t);
  const ctTop = (t) => lerp(2150, 1600, E(c.phOut - 0.3, c.shelf + 0.1, t)) + 560 * E(c.shelfOut - 0.1, c.shelfOut + 0.16, t, ei);
  const floor = (ox, tones, w0 = -700, w1 = 700) => ({ Z: 1120, html: clip1(ox, 500, 1300, planks(500, 1800, 640, { tones }), w0, w1), on: near(ox) });
  function worldSet() {
    const D = OX.desk, C = OX.shop, M = OX.home, LD = near(D), LC = near(C), LM = near(M);
    const L = [
      { Z: 1500, html: clip1(D, -3000, 4400, deskWall()), on: LD }, { Z: 1500, html: clip1(C, -3000, 4400, shopWall()), on: LC }, { Z: 1500, html: clip1(M, -3000, 4400, homeWall(), -700, 1500), on: LM },
      floor(D), floor(C), floor(M, ["#C48B54", "#B97F48", "#CF9862", "#AE7640"], -700, 1500),
      /* the shop */
      { Z: 1470, html: P2.el("mamaD", Object.assign({}, LOOK.mama, { top: "coat", shirt: "#6B4A63", scarf: "#E9DFC8" }), C + 436, 468), on: both(LC, AT) },
      { Z: 1440, html: room(C, 0, -400, 700, 1200, doorFrame()), on: LC },
      { Z: 1001, html: P2.el("adi", LOOK.adi, C + ZX, ZY), on: both(LC, (t) => !A3(t)) },
      { Z: 1001, html: P2.el("hanaB", LOOK.hana, C + HB.x, HB.y), on: both(LC, A3) },
      { Z: 1000, html: room(C, -400, 100, 800, 600, chairBack()), on: LC },
      ...["k1", "k2", "k3", "k4"].map((k, i) => ({ Z: 1000, html: P2.el(`c_${k}`, LOOK[k], C, DY), on: both(LC, (t) => client(t) === i) })),
      { Z: 1000, html: P2.el("adiC", LOOK.adiC, C, DY) + room(C, -200, 100, 400, 500, `<g id="bows">${bow(124, 54, 34, GOLD, 1.05) + bow(78, 32, -4, "#D9748C", 1.2)}</g>` + zArm("hbL", YEL, S.b, 28) + `<g id="cbB">${combG("cbBi")}</g>` + zArm("hbR", YEL, S.b, 28) + fistR("hbRh", S.b)), on: both(LC, A3) },
      { Z: 1000, html: room(C, -400, 100, 800, 700, chairFront()), on: LC },
      { Z: 1000, html: room(C, -400, 100, 800, 700, lap("#3C4A52", 0, 548, 640)), on: both(LC, (t) => client(t) >= 0 || A3(t)) },
      { Z: 1000, html: room(C, -400, 100, 800, 800, board() + kidLegs(0, 520, LOOK.hana.pants, "#C8443B")) + P2.el("hanaC", LOOK.hana, C, KY), on: both(LC, (t) => A2(t) && !A3(t)) },
      { Z: 1000, html: room(C, -600, 0, 1200, 900, `<g id="capeC">${cape()}</g>`), on: both(LC, (t) => client(t) >= 0 || A3(t)) },
      { Z: 1000, html: room(C, -600, 0, 1200, 900, `<g id="capeH"><g transform="${CTK}">${cape()}</g></g>`), on: both(LC, (t) => A2(t) && !A3(t)) },
      { Z: 1000, html: room(C, -400, -300, 800, 900, zArm("acR", LOOK.adi.shirt, S.b) + clipG("clip") + fistR("clH", S.b) + combG("comb") + zArm("acL", LOOK.adi.shirt, S.b) + fistR("coH", S.b)), on: both(LC, (t) => !A3(t)) },
      { Z: 990, html: room(C, 100, 100, 400, 700, trolley() + `<g transform="translate(${PHN.x + 34} ${PHN.y})">${trPhone()}</g>`), on: LC },
      { Z: 980, html: svgAt(C + 200, 600, 500, 200, ell(C + DH.x, 716, 70, 11, "rgba(0,0,0,.2)")) + P2.el("hanaD", LOOK.hanaW, C + DH.x, DH.y) + room(C, 100, 0, 600, 900, ticket("tick") + zArm("hdR", RED, "#E7C266", 28)), on: both(LC, AT) },
      /* the desk */
      { Z: 1000, html: P2.el("adiD", LOOK.adi, D, ZY + 60) + room(D, -400, -300, 800, 1100, zArm("sdL", LOOK.adi.shirt, S.b) + zArm("sdR", LOOK.adi.shirt, S.b)), on: LD },
      /* home */
      { Z: 1040, html: room(M, -700, 100, 1400, 800, sofaB() + pillow()), on: LM },
      { Z: 1030, html: room(M, -700, 100, 1400, 800, sofaF()), on: LM },
      { Z: 1020, html: P2.el("hanaH", LOOK.hana, M + HK.x, HK.y) + room(M, -300, 400, 700, 400, kidLegs(HK.x, 556, LOOK.hana.pants, "#F4F1EA")), on: both(LM, AW) },
      { Z: 1020, html: P2.el("hanaHP", LOOK.hanaP, M + HK.x, HK.y) + room(M, -300, 400, 700, 400, kidLegs(HK.x, 556, LIL, "#F4F1EA")), on: both(LM, PJ) },
      { Z: 1018, html: room(M, -300, 200, 800, 700, `<g id="ted1">${teddy("ted")}</g><g id="blk" opacity="0">${blanket()}</g><g id="phH">${phoneBack("phHb")}${fistsG("phHf", S.b)}</g>` + zArm("hhL", YEL, S.b, 26) + zArm("hhR", YEL, S.b, 26)), on: LM },
      { Z: 970, html: P2.el("mamaH", LOOK.mama, M + MH.x, MH.y) + room(M, -700, -100, 900, 1000, `<g id="mug">${rect(-24, -32, 48, 60, "#2E6E69", 9)}${path("M20 -18 q30 0 30 20 t-30 20", "none", 'stroke="#2E6E69" stroke-width="8"')}</g>` + zArm("mhL", ROSE, S.a, 32) + zArm("mhR", ROSE, S.a, 32)), on: both(LM, (t) => t >= c.b3 - 0.1) },
      { Z: 950, html: P2.el("adiH", LOOK.adiW, M + FH.x, FH.y), on: both(LM, (t) => t >= c.b3 - 0.1 && !UP(t)) },
      /* the street */
      { Z: 860, html: svgAt(-2700, -2700, 5400, 5200, facade()), on: (t) => t >= c.pull },
      { Z: 760, html: svgAt(-1200, -1200, 2400, 3000, flakes("fo", 46)), on: (t) => t >= c.pull },
      { scr: 1, html: svgAt(D * 0.9 - 900, -300, 2900, 1300, `<g transform="translate(${D * 0.9} 0)">${counter()}</g>`), on: (t) => ctTop(t) < 2100 && Math.abs(camNow.x - D) < 1200 },
      ...wallSlabs(700, "#D9C49A", "#D9AC8C"),
    ];
    L.forEach((l, i) => { l.i = i; }); L.sort((a, b) => (a.scr ? 1 : 0) - (b.scr ? 1 : 0) || (b.Z || 0) - (a.Z || 0) || a.i - b.i);
    makeSet("w", L);
    /* the barber's cape that whips across the picture: a screen overlay */
    const w = document.createElement("div"); w.id = "wipe"; w.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;display:none;overflow:hidden;z-index:40";
    w.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;overflow:visible"><g id="wipeG"><path d="M-980 -60 Q-860 240 -1010 520 Q-1120 820 -930 1100 Q-820 1420 -1000 1990 H960 Q860 1600 990 1260 Q1090 940 930 660 Q850 340 1000 -60Z" fill="#F7F3E8"/><path d="M-560 -60 Q-460 500 -600 980 Q-660 1500 -520 1990 M-140 -60 Q-40 520 -170 1020 Q-240 1500 -110 1990 M300 -60 Q400 480 260 1000 Q190 1500 330 1990 M680 -60 Q760 500 650 1000 Q590 1500 690 1990" stroke="#E0D8C6" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M1000 -60 Q850 340 930 660 Q1090 940 990 1260 Q860 1600 960 1990" stroke="#2E5E7E" stroke-width="46" fill="none"/></g></svg>`;
    document.getElementById("glwrap").appendChild(w);
  }
