  /* ================= the kitchen (three times: A the questioning, E the cap, I the next day) ================= */
  const MZ = { x: 98, y: 372 }, SA = { x: -118, y: 318 }, LAMP = { bx: -8, by: 232, hx: -2, hy: 92 };
  function kitWall(day) {
    const w = day ? K.yel : K.teal, d = day ? "#EDB526" : K.tealD;
    let s = rect(-900, -900, 1800, 2000, w) + dots(-460, -20, 920, 470, d, 1) + dots(-460, -640, 920, 150, d, 0);
    // the window (left): the blinds are shut in A and E, open in I
    s += ir(-236, -330, 190, 236, K.paper, 4) + ir(-220, -314, 158, 204, day ? K.sky : "#F2E3B8", 2);
    if (day) s += ip("M-220 -110 V-160 L-180 -190 L-140 -160 V-110Z", K.red) + ip("M-140 -110 V-176 L-100 -206 L-62 -176 V-110Z", K.or) + ic(-92, -276, 17, "#FFF3B0") + Array.from({ length: 2 }, (_, i) => ir(-224, -318 + i * 15, 166, 12, K.paper, 2)).join("");
    else s += Array.from({ length: 13 }, (_, i) => ir(-224, -318 + i * 16, 166, 13, K.paper, 2)).join("");
    return s;
  }
  const kitClock = (p) => clockG(`${p}ck`, 150, -318, 50);
  /* the beam of the lamp: a flat yellow wedge over the wall, behind him */
  const beamG = (p) => `<g id="${p}beam"><path d="M${LAMP.hx + 22} ${LAMP.hy - 34} L330 -250 V330 L${LAMP.hx + 34} ${LAMP.hy + 26}Z" fill="#FFF0A0"/><path d="M${LAMP.hx + 22} ${LAMP.hy - 34} L330 -250 M${LAMP.hx + 34} ${LAMP.hy + 26} L330 330" stroke="${INK}" stroke-width="5" fill="none"/></g>`;
  const lampG = (p) => `<g id="${p}lamp">${il(`M${LAMP.bx} ${LAMP.by} L${LAMP.bx - 34} ${LAMP.by - 66} L${LAMP.hx - 6} ${LAMP.hy + 4}`, 15)}${line(`M${LAMP.bx} ${LAMP.by} L${LAMP.bx - 34} ${LAMP.by - 66} L${LAMP.hx - 6} ${LAMP.hy + 4}`, "#C9CED3", 6)}${ic(LAMP.bx - 34, LAMP.by - 66, 7, K.yel)}${ie(LAMP.bx, LAMP.by + 2, 36, 12, K.red)}<g transform="translate(${LAMP.hx} ${LAMP.hy}) rotate(-12)">${ip("M-24 -13 Q-26 0 -24 13 L26 36 V-36Z", K.red)}<ellipse class="bulb" cx="26" cy="0" rx="9" ry="34" fill="#FFF6C8" stroke="${INK}" stroke-width="5"/></g></g>`;
  function kitTable(day) {
    let s = ir(-420, 236, 840, 320, day ? "#F4F1EA" : "#F4F1EA", 0) + Array.from({ length: 9 }, (_, i) => rect(-417 + i * 94, 272, 46, 290, K.red)).join("") + ir(-420, 222, 840, 48, "#FFFFFF", 4);
    // his lunch: a plate, a cold schnitzel, peas (I: her coffee)
    if (!day) s += `<g transform="translate(0 -7)">` + ie(112, 252, 78, 19, "#FFFFFF") + ie(112, 249, 52, 11, K.sky) + ip("M74 244 Q84 222 112 226 Q138 222 146 240 Q150 250 112 251 Q76 252 74 244Z", "#C9833E") + [[154, 247], [162, 252], [150, 253]].map(([x, y]) => circ(x, y, 4.5, K.grn)).join("") + `</g>`;
    else s += `<g transform="translate(-40 -8)">` + ie(-112, 256, 40, 10, "#FFFFFF") + ir(-134, 212, 44, 42, K.teal, 8) + path("M-90 222 q18 0 14 12 q-2 10 -14 10", "none", `stroke="${INK}" stroke-width="6"`) + ell(-112, 215, 18, 4, "#5E3E26") + `</g>`;
    return s;
  }
  const chairK = () => ir(MZ.x - 74, 118, 148, 220, K.or, 18) + ir(MZ.x - 50, 142, 100, 60, "#D9742A", 10);
  const flyG = () => `<g id="fly"><ellipse cx="-7" cy="-8" rx="8" ry="4.5" fill="#DDEFF5" stroke="${INK}" stroke-width="1.6" transform="rotate(28 -7 -8)"/><ellipse cx="7" cy="-8" rx="8" ry="4.5" fill="#DDEFF5" stroke="${INK}" stroke-width="1.6" transform="rotate(-28 7 -8)"/>${ell(0, 0, 10, 7.5, INK)}${circ(9, -1, 5, INK)}</g>`;
  /* the cap on its own (in his hand) */
  const capBody = () => `<path d="M-64 46 Q-76 -46 0 -54 Q76 -46 64 46Z" fill="${K.yel}" stroke="${INK}" stroke-width="5"/><path d="M-38 4 V40 M-16 -10 V40 M10 -12 V40 M34 0 V40" stroke="#C9971A" stroke-width="5" fill="none"/><rect x="-72" y="34" width="144" height="26" rx="12" fill="#FFE08A" stroke="${INK}" stroke-width="5"/><circle cx="0" cy="-58" r="16" fill="#FFFFFF" stroke="${INK}" stroke-width="5"/>`;

  function kitchen(p, o = {}) {
    const lay = [
      { Z: 1400, html: svgAt(-900, -900, 1800, 2000, kitWall(o.day)) },
      { Z: 1060, html: svgAt(60, -420, 200, 200, kitClock(p)) },
    ];
    if (o.day) lay.push({ Z: 1260, html: svgAt(90, -240, 300, 800, ir(140, -200, 190, 700, K.paper, 4) + `<g>${ir(158, -182, 160, 700, K.teal, 4)}${ir(178, -150, 120, 170, "#4FB8B0", 6)}${ic(176, 110, 9, GOLD)}</g>`) });
    lay.push({ Z: 1120, html: svgAt(-60, -320, 420, 700, beamG(p)) });
    lay.push({ Z: 1030, html: svgAt(-100, 80, 400, 400, chairK()) });
    if (p === "A") lay.push({ Z: 1000, html: P2.el("Amz", LOOK.mz, MZ.x, MZ.y) });
    if (p === "E") lay.push({ Z: 1000, html: P2.el("Emz", LOOK.mz, MZ.x, MZ.y) + P2.el("EmzS", LOOK.mzS, MZ.x, MZ.y) });
    if (p === "I") lay.push({ Z: 1000, html: P2.el("Imz", LOOK.mzC, MZ.x, MZ.y) });
    lay.push({ Z: 1000, html: P2.el(`${p}sa`, LOOK.sa, SA.x, SA.y) });
    if (p === "E") lay.push({ Z: 1000, html: svgAt(-300, -400, 700, 900, `<g id="Ecap" opacity="0">${capBody()}</g>` + iArm("EmL", K.blue) + iArm("EmR", K.blue)) });
    else lay.push({ Z: 1000, html: svgAt(-300, -400, 700, 900, iArm(`${p}mL`, K.blue) + iArm(`${p}mR`, K.blue)) });
    lay.push({ Z: 985, html: svgAt(-200, 0, 400, 400, lampG(p)) });
    lay.push({ Z: 960, html: svgAt(-420, 180, 840, 420, kitTable(o.day) + "") });
    lay.push({ Z: 950, html: svgAt(-420, -300, 900, 900, iArm(`${p}sL`, K.red) + iArm(`${p}sR`, K.red)) });
    return lay;
  }

  /* ================= B: the waiting room ================= */
  const QX = [-318, -222, -126, -30, 66, 162], QL = ["q1", "q2", "q3", "q4", "q5", "q6"], QS = [0.62, 0.6, 0.64, 0.6, 0.62, 0.61], MB = 272, BY = 214;
  const shopFloor = (c1, c2) => rect(-900, 120, 1800, 900, c1) + Array.from({ length: 17 }, (_, i) => line(`M${-100 + (i - 8) * 60} 120 L${-100 + (i - 8) * 260} 900`, c2, 4)).join("") + line("M-900 120 H900", INK, 6);
  function roomB() {
    let s = rect(-900, -900, 1800, 1500, K.pink) + dots(-460, -120, 920, 230, "#E58A84", 1) + dots(-460, -560, 920, 140, "#E58A84", 0);
    s += ir(60, -330, 120, 160, K.paper, 4) + ip("M78 -190 V-240 Q120 -330 162 -240 V-190Z", K.blue) + ir(200, -300, 90, 120, K.paper, 4) + ic(245, -240, 28, K.red);
    return s;
  }
  const capTag = (i) => `<g id="num${i}" opacity="0">${ic(0, 0, 25, K.yel)}${txt(0, 12, 34, INK, i + 1)}</g>`;

  /* ================= C: the father with three sons ================= */
  const CD = { x: 36, y: 340, s: 0.96 }, CS = [{ x: 136, y: 352, s: 0.66 }, { x: 200, y: 362, s: 0.52 }, { x: 252, y: 370, s: 0.4 }], CM = { x: -166, y: 372, s: 1.0 };
  function roomC() {
    let s = rect(-900, -900, 1800, 1500, K.sky) + dots(-400, -60, 820, 200, "#5FB0CC", 1) + dots(-400, -560, 820, 140, "#5FB0CC", 0);
    s += ir(-40, -300, 260, 560, K.paper, 4) + ir(-18, -278, 216, 540, "#FFF3B0", 2) + ip("M-18 262 V60 L60 -20 L130 60 V262Z", K.or);
    s += `<g>${ir(-62, -278, 44, 552, K.red, 3)}</g>` + il("M90 -340 V-316", 5) + `<g id="bellC">${ip("M66 -286 q4 -34 24 -34 q20 0 24 34z", K.yel)}${ic(90, -284, 5, INK)}</g>`;
    return s;
  }

  /* ================= D: the barber goes to lunch ================= */
  const DB = { x: 130, y: 380, s: 1.0 }, DM = { x: -168, y: 404, s: 1.02 };
  function frontD() {
    let s = rect(-900, -900, 1800, 1300, K.or) + dots(-400, 60, 820, 240, "#D9742A", 1) + dots(-400, -560, 820, 150, "#D9742A", 0);
    for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) if ((i * 3 + j * 5) % 7 === 0) s += ir(-330 + i * 130 + (j % 2) * 40, -380 + j * 78, 60, 24, "#F6A45E", 3);
    s += ir(-132, -262, 250, 560, K.paper, 4) + ir(-112, -242, 210, 540, K.tealD, 3) + ir(-92, -222, 170, 330, "#FFF3B0", 3) + ir(-92, 130, 170, 140, K.teal, 3) + ic(76, 118, 10, K.yel);
    s += clockG("Dck", 210, -300, 50);
    return s + rect(-900, 298, 1800, 900, "#D9C7C2") + line("M-900 298 H900", INK, 6) + dots(-400, 320, 820, 160, "#BFA9A4", 0);
  }
  const signD = () => `<g id="Dsg">${il("M-60 -214 L-10 -262 L40 -214", 4)}${ir(-124, -214, 228, 112, "#FFFFFF", 8)}${txt(-10, -170, 38, K.red, "DOLAZIM")}${txt(-10, -124, 38, K.red, "ODMAH")}</g>`;
  const bagG = () => `<g id="Dbag">${ip("M-38 0 H38 L43 78 H-43Z", "#D8B07A")}${il("M-15 0 q0 -24 15 -24 q15 0 15 24", 5)}${txt(0, 48, 21, INK, "BUREK")}</g>`;

  /* ================= F: closed ================= */
  const FM = { x: 40, y: 378, s: 0.99 };
  function frontF() {
    let s = rect(-900, -900, 1800, 1300, K.vio) + dots(-460, 20, 920, 280, "#5F4F97", 1) + dots(-460, -560, 920, 150, "#5F4F97", 0);
    s += ir(-230, -326, 460, 636, K.paper, 4) + ir(-210, -306, 420, 616, "#4A3D7A", 2);
    return s;
  }
  const shutterF = () => `<clipPath id="shF"><rect x="-210" y="-306" width="420" height="608"/></clipPath><g clip-path="url(#shF)"><g id="Fsh">${Array.from({ length: 20 }, (_, i) => ir(-214, -306 + i * 31, 428, 31, i % 2 ? "#AEB6BC" : "#C9CED3")).join("")}${ir(-172, -292, 344, 84, K.red, 10)}${txt(0, -234, 46, "#FFFFFF", "ZATVORENO")}</g></g>`;
  const paveF = () => rect(-900, 302, 1800, 900, "#8E7FC4") + line("M-900 302 H900", INK, 6) + dots(-460, 326, 920, 160, "#7566AE", 0);
  const snowF = () => Array.from({ length: 26 }, (_, i) => `<circle id="sn${i}" cx="0" cy="0" r="${4 + (i % 3) * 2}" fill="#FFFFFF"/>`).join("");

  /* ================= H: ten o'clock, his turn ================= */
  const DY = 440, SIT = 70, TOP = DY - 432, HX = 74, HY = 252, HS = 1.16;
  function roomH() {
    let s = rect(-900, -900, 1800, 1300, K.pink) + dots(-460, -40, 920, 240, "#E58A84", 1) + dots(-460, -560, 920, 140, "#E58A84", 0);
    s += ir(-330, -330, 250, 130, INK, 14) + txt(-205, -274, 44, K.yel, "KOD") + txt(-205, -224, 44, K.yel, "KEMALA") + clockG("Hck", 262, -408, 54);
    // the empty bench
    s += ir(-352, 92, 170, 22, WOOD, 6) + ir(-340, 114, 14, 66, WOODD) + ir(-212, 114, 14, 66, WOODD);
    return s + shopFloor("#E9C08A", "#CFA066");
  }
  const lapH = () => [-1, 1].map((sx) => { const x0 = sx < 0 ? -36 : 6; return ir(x0, 352, 30, 84, "#2B2B33", 12) + ie(x0 + 15 + sx * 4, 440, 21, 10, "#1c1c1c"); }).join("");
  const shiftH = (s) => `<g transform="translate(0 -200)">${s}</g>`;
  /* the film-1 chair + cape, with an ink line around them (the group filter) */
  const scissG = (id) => `<g id="${id}"><g id="${id}A">${ip("M-4 6 L-3 -58 Q2 -64 5 -56 L6 6Z", "#C9CED3", 'style="stroke-width:3"')}${circ(-9, 24, 12, "none", `stroke="${INK}" stroke-width="11"`)}${circ(-9, 24, 12, "none", `stroke="${K.red}" stroke-width="6"`)}</g><g id="${id}B">${ip("M4 6 L3 -58 Q-2 -64 -5 -56 L-6 6Z", "#AEB6BC", 'style="stroke-width:3"')}${circ(9, 24, 12, "none", `stroke="${INK}" stroke-width="11"`)}${circ(9, 24, 12, "none", `stroke="${K.red}" stroke-width="6"`)}</g></g>`;

  function buildPanels() {
    panel("A", kitchen("A"));
    panel("E", kitchen("E"));
    panel("I", kitchen("I", { day: 1 }));
    panel("B", [
      { Z: 1300, html: svgAt(-900, -900, 1800, 1200, roomB()) }, { Z: 1080, html: svgAt(-900, 100, 1800, 900, shopFloor("#E9C08A", "#CFA066")) },
      { Z: 1000, html: QX.map((x, i) => P2.el(`bq${i}`, LOOK[QL[i]], x, BY)).join("") + P2.el("Bmz", LOOK.mz, MB, BY + 6) },
      { Z: 990, html: svgAt(-400, -300, 800, 600, QX.map((_, i) => capTag(i)).join("")) },
    ]);
    panel("C", [
      { Z: 1300, html: svgAt(-900, -900, 1800, 1200, roomC()) }, { Z: 1080, html: svgAt(-900, 100, 1800, 900, `<g transform="translate(0 120)">${shopFloor("#E9C08A", "#CFA066")}</g>`) },
      { Z: 1000, html: P2.el("Cd", LOOK.dad, CD.x, CD.y) + CS.map((q, i) => P2.el(`Cs${i}`, LOOK.son, q.x, q.y)).join("") },
      { Z: 960, html: P2.el("Cm", LOOK.mz, CM.x, CM.y) },
    ]);
    panel("D", [
      { Z: 1200, html: svgAt(-900, -900, 1800, 2100, frontD()) }, { Z: 1190, html: svgAt(-200, -300, 400, 300, signD()) },
      { Z: 1010, html: P2.el("Db", LOOK.keC, DB.x, DB.y) + svgAt(-300, -300, 900, 900, iArm("DbL", K.or, S.b) + bagG() + iArm("DbR", K.or, S.b)) },
      { Z: 970, html: P2.el("Dm", LOOK.mz, DM.x, DM.y) + svgAt(-400, -300, 800, 900, iArm("DmL", K.blue) + iArm("DmR", K.blue)) },
    ]);
    panel("F", [
      { Z: 1200, html: svgAt(-900, -900, 1800, 1300, frontF()) }, { Z: 1195, html: svgAt(-260, -300, 520, 640, shutterF()) }, { Z: 1190, html: svgAt(-900, 290, 1800, 1000, paveF()) },
      { Z: 1000, html: P2.el("Fm", LOOK.mz, FM.x, FM.y) + svgAt(-300, -300, 700, 900, iArm("FmL", K.blue) + iArm("FmR", K.blue)) },
      { Z: 950, html: svgAt(-400, -460, 800, 920, snowF()) },
    ]);
    panel("H", [
      { Z: 1250, html: svgAt(-900, -900, 1800, 2000, roomH()) },
      { Z: 1000, html: P2.el("Hk", LOOK.ke, HX, HY) },
      { Z: 1000, html: svgAt(-400, -100, 800, 600, `<g filter="url(#inkg)">${shiftH(chairBack())}</g>`) },
      { Z: 1000, html: P2.el("HmS", LOOK.mzS, 0, DY) + P2.el("HmC", LOOK.mzC, 0, DY) },
      { Z: 1000, html: svgAt(-400, -100, 800, 700, `<g filter="url(#inkg)">${shiftH(chairFront())}</g>` + lapH() + `<g id="Hcp" filter="url(#inkg)">${cape()}</g>`) },
      { Z: 990, html: svgAt(-500, -500, 1000, 1000, iArm("HkR", "#F4F1EA", S.b, 30) + iArm("HkL", "#F4F1EA", S.b, 30) + scissG("Hsc") + `<g id="Hfs">${[0, 1, 2].map((i) => rect(-16, -14 + i * 11, 28, 10, S.b, 5, `stroke="${INK}" stroke-width="3"`)).join("")}</g>` + Array.from({ length: 16 }, (_, i) => `<path id="hh${i}" d="M-13 0 q13 -12 26 0" stroke="${DK}" stroke-width="8" fill="none" stroke-linecap="round" opacity="0"/>`).join("")) },
    ]);
    /* what jumps out of the frames: the sound words */
    over.innerHTML = svgAt(-400, -600, 1600, 3900, `<g id="wK1">${burst(0, 0, 74, "KLIK!", 46)}</g><g id="wK2">${burst(0, 0, 74, "KLIK!", 46)}</g><g id="wS">${burst(0, 0, 128, "ŠIC!", 84)}</g><g id="wB">${burst(0, 0, 96, "BOING!", 54, "#FFFFFF")}</g>`);
  }
