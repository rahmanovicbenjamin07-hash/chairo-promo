  /* ================= one long set: the mirror (from the back seat) | the taxi (from the front) | a street | the barbershop | a street | the airport ================= */
  const OX = { mir: -1500, taxi: 0, shop: 2200, air: 4400 };
  const DY = 640, SIT = 70, TOP = DY - 432, HX = 318;
  const ZX = -58, ZY = 410, ZS = 1.3;                          // the barber behind his chair
  const near = (ox, d = 1150) => () => Math.abs(camNow.x - ox) < d;
  const both = (f, g2) => (t) => f(t) && g2(t);
  const at = (ox, body) => `<g transform="translate(${ox} 0)">${body}</g>`;
  const room = (ox, x0, y0, w, h, body) => svgAt(ox + x0, y0, w, h, at(ox, body));
  const clip1 = (ox, y0, h, body, w0 = -700, w1 = 700) => `<svg class="lsvg" style="overflow:hidden;left:${ox + w0}px;top:${y0}px" width="${w1 - w0}" height="${h}" viewBox="${w0} ${y0} ${w1 - w0} ${h}" xmlns="http://www.w3.org/2000/svg" overflow="hidden">${body}</svg>`;

//@@REUSE@@

  const fistR = (id, sk) => `<g id="${id}">${[0, 1, 2].map((i) => rect(-16, -16 + i * 12, 32, 11, sk, 5)).join("")}</g>`;
  const W0 = 0.17, WP = c.cut - 0.1, INC = (t) => t >= WP + W0;
  const CUTD = (t) => t >= c.after + W0, BACK = (t) => t >= c.home + 0.2, HATOFF = (t) => t >= c.hatOff + 0.1;

  /* ---------------- the road: houses, lamps and lane marks that run away to (or come from) one point ---------------- */
  const SKY = "#4A5C8C", WALLS = ["#B9795A", "#8C6B8E", "#C49A63", "#5F7F95", "#A8605A"], NB = 8, NL = 6, ND = 7, VY = 250;
  function roadG(id) {
    let s = rect(-1500, -1600, 3000, 1600 + VY + 2, SKY) + rect(-1500, VY - 150, 3000, 152, "#D98E6A") + rect(-1500, VY - 60, 3000, 62, "#EDB27C") + circ(-150, VY - 330, 34, "#F4EBD0");
    s += `<g id="${id}P">${rect(-9000, VY, 18000, 1500, "#6C7078")}` + path(`M-30 ${VY} L-1900 ${VY + 1500} H1900 L30 ${VY}Z`, "#555A63");
    for (let j = ND - 1; j >= 0; j--) s += `<g id="${id}d${j}">${rect(-14, 300, 28, 130, "#E9E2D0", 4)}</g>`;
    for (let j = NB - 1; j >= 0; j--) for (const q of [-1, 1]) { let b = ""; for (let r = 0; r < 5; r++) for (let k = 0; k < 4; k++) b += rect(q < 0 ? -860 - k * 170 : 780 + k * 170, -800 + r * 190, 84, 108, (j * 3 + r * 2 + k + (q > 0 ? 1 : 0)) % 5 < 3 ? "#F2CE7A" : "rgba(0,0,0,.22)", 8);
      s += `<g id="${id}b${q < 0 ? "l" : "r"}${j}"><rect class="wl" x="${q < 0 ? -1700 : 700}" y="-900" width="1000" height="1300" fill="${WALLS[j % 5]}"/>${rect(q < 0 ? -1700 : 690, -930, 1010, 44, "#F2EFE6")}${b}${rect(q < 0 ? -1700 : 620, 380, 1080, 40, "#A9ADB3")}</g>`; }
    for (let j = NL - 1; j >= 0; j--) s += `<g id="${id}l${j}">${[-1, 1].map((q) => rect(q * 600 - 9, -420, 18, 820, "#2B3036") + rect(q > 0 ? 480 : -609, -430, 130, 16, "#2B3036", 8) + ell(q * 490, -406, 46, 16, "#F6D98B")).join("")}</g>`;
    return s + "</g>";
  }
  function poseRoad(id, t, v, dir, pan) {
    const put1 = (e, z) => setA(e, "transform", `translate(0 ${VY}) scale(${(1 / z).toFixed(4)})`), w = t * v, fl = Math.floor(w), u = dir > 0 ? w - fl : 1 - (w - fl);
    setA(`${id}P`, "transform", `translate(${f1(pan)} 0)`);
    for (let j = 0; j < NB; j++) { const z = 1 + (j + u) * 0.8, n = ((dir > 0 ? j - fl : j + fl + 1) % 5 + 5) % 5; put1(`${id}bl${j}`, z); put1(`${id}br${j}`, z);
      [["l", n], ["r", (n + 2) % 5]].forEach(([q, m]) => { const e = byId(`${id}b${q}${j}`).firstChild, col = WALLS[m]; if (e.getAttribute("fill") !== col) e.setAttribute("fill", col); }); }
    const w2 = t * v * 1.0, u2 = dir > 0 ? w2 - Math.floor(w2) : 1 - (w2 - Math.floor(w2)); for (let j = 0; j < NL; j++) put1(`${id}l${j}`, 0.86 + (j + u2) * 0.8);
    const w3 = t * v * 2, u3 = dir > 0 ? w3 - Math.floor(w3) : 1 - (w3 - Math.floor(w3)); for (let j = 0; j < ND; j++) put1(`${id}d${j}`, 0.6 + (j + u3) * 0.5);
  }

  /* ---------------- the taxi, from the front ---------------- */
  const CAR = "#E5B23F", CARD = "#CC9830", TX = 148, TY = 628, TS = 1.12, PX0 = -52, PYY = 566, PSC = 0.98;
  const carBack = () => path("M-312 10 H312 L356 540 H-356Z M-200 92 Q-200 72 -180 72 H180 Q200 72 200 92 L214 300 H-214Z", "#4A4E5A", 'fill-rule="evenodd"') + line("M-200 92 Q-200 72 -180 72 H180 Q200 72 200 92 L214 300 H-214Z", "#343842", 12);
  const rearSeat = () => rect(-300, 296, 600, 260, "#7A5A48", 40) + rect(-230, 246, 110, 70, "#7A5A48", 22) + rect(120, 246, 110, 70, "#7A5A48", 22) + line("M0 310 V540", "#654839", 6);
  const frontSeat = (x) => rect(x - 74, 378, 148, 200, "#8C6A54", 34) + rect(x - 48, 308, 96, 56, "#8C6A54", 22) + rect(x - 26, 356, 14, 30, CHROME2) + rect(x + 12, 356, 14, 30, CHROME2);
  function carFront() {
    let s = path("M-330 500 L-286 92 Q-276 38 -200 34 H200 Q276 38 286 92 L330 500Z M-284 480 L-250 102 Q-246 78 -216 76 H216 Q246 78 250 102 L284 480Z", CAR, 'fill-rule="evenodd"');
    s += line("M-284 480 L-250 102 Q-246 78 -216 76 H216 Q246 78 250 102 L284 480", "#2B3036", 9);
    s += path("M-270 440 Q0 408 270 440 L288 500 H-288Z", "#30343D");                                                     // the dashboard
    s += rect(-408, 396, 76, 58, CAR, 20) + rect(332, 396, 76, 58, CAR, 20) + rect(-344, 426, 24, 14, INK) + rect(320, 426, 24, 14, INK);
    s += path("M-346 486 Q0 446 346 486 L380 670 H-380Z", CAR) + path("M-346 486 Q0 446 346 486 L349 502 Q0 462 -349 502Z", CARD) + line("M-190 500 L-214 664 M190 500 L214 664", CARD, 7);
    s += line("M-250 476 L-60 452 M30 452 L230 474", INK, 9);                                                               // wipers
    s += rect(-392, 664, 784, 120, CAR, 34) + rect(-190, 686, 380, 76, INK, 16) + [-120, -60, 0, 60, 120].map((x) => rect(x - 4, 692, 8, 64, "#3d4146")).join("") + [-1, 1].map((q) => circ(q * 300, 724, 50, CHROME) + circ(q * 300, 724, 40, "#FBF3D8") + circ(q * 300, 724, 20, "#F6E3A6")).join("");
    s += rect(-404, 776, 808, 62, "#3A3F49", 24) + rect(-110, 784, 220, 46, "#FBFBF8", 6) + txt(0, 818, 32, INK, "TAXI 05");
    s += rect(-372, 826, 110, 84, "#22262A", 18) + rect(262, 826, 110, 84, "#22262A", 18);
    /* TAXI on the bonnet, with the checkers */
    s += txt(0, 606, 92, INK, "TAXI", 'letter-spacing="10"'); for (let i = 0; i < 17; i++) for (let r = 0; r < 2; r++) if ((i + r) % 2 === 0) s += rect(-204 + i * 24, 622 + r * 17, 24, 17, INK);
    return s;
  }
  const taxiSign = () => rect(-104, -34, 208, 72, INK, 16) + rect(-96, -27, 192, 56, "#F7E9B8", 12) + txt(0, 17, 48, INK, "TAXI", 'letter-spacing="5"');
  const wheelG = () => `<g id="whl"><ellipse cx="${TX}" cy="470" rx="80" ry="62" fill="none" stroke="#1E2126" stroke-width="17"/><path d="M${TX - 74} 470 H${TX + 74}" stroke="#1E2126" stroke-width="13"/></g>`;
  const meterG = () => rect(-44, 396, 96, 44, "#15171B", 8) + `<text id="mtr" x="4" y="427" font-family="Plus Jakarta Sans" font-weight="800" font-size="27" fill="#E8503C" text-anchor="middle">3,20</text>`;

  /* ---------------- the mirror, seen from the back seat ---------------- */
  const MR = { x: 12, y: 205, w: 380, h: 236 };
  const mirFrame = () => path("M-1200 -1400 H1200 V1600 H-1200Z M-420 40 Q-420 10 -390 10 H390 Q420 10 420 40 L470 470 H-470Z", "#E3D6BD", 'fill-rule="evenodd"') + path("M-1200 452 Q0 400 1200 452 V1700 H-1200Z", "#30343D") + rect(-60, 500, 240, 120, "#1F2228", 18) + rect(-40, 518, 200, 60, "#15171B", 8) + `<text id="mtr2" x="60" y="562" font-family="Plus Jakarta Sans" font-weight="800" font-size="40" fill="#E8503C" text-anchor="middle">3,20</text>` + ell(-210, 560, 150, 120, "none", 'stroke="#1E2126" stroke-width="26"') + line("M-350 560 H-70", "#1E2126", 18);
  const mirrorG = () => rect(MR.x - 11, -4, 22, 110, "#22262A", 8) + `<g id="mirR">${rect(-MR.w / 2 - 14, -MR.h / 2 - 14, MR.w + 28, MR.h + 28, "#22262A", 56)}<svg x="${-MR.w / 2}" y="${-MR.h / 2}" width="${MR.w}" height="${MR.h}" viewBox="${-MR.w / 2} ${-MR.h / 2} ${MR.w} ${MR.h}"><rect x="${-MR.w / 2}" y="${-MR.h / 2}" width="${MR.w}" height="${MR.h}" rx="44" fill="#C9D6DC"/>${rect(-MR.w / 2, 40, MR.w, 90, "#7A5A48")}<g id="mirA" transform="translate(0 6) scale(1.75) translate(-80 -106)"><g id="takM">${P2.svg("takM", LOOK.taksi)}</g></g><g id="mirB" opacity="0" transform="translate(0 12) scale(1.02) translate(-80 -92)"><g id="harM">${P2.svg("harM", LOOK.harW)}</g></g></svg><rect x="${-MR.w / 2}" y="${-MR.h / 2}" width="${MR.w}" height="${MR.h}" rx="44" fill="none" stroke="#22262A" stroke-width="10"/></g>`;

  /* ---------------- the shop ---------------- */
  const WC = { wall: "#F1DCC4", st: "rgba(255,255,255,.36)", wain: "#4B6685", wainL: "#587596", trim: "#FBF3E0" };
  const DOOR = { x: 400, y: -230, w: 250, h: 800 };
  function shopWall() {
    let s = rect(-700, -3000, 1400, 4400, WC.wall); for (let x = -700; x < 700; x += 140) s += rect(x, -3000, 56, 3300, WC.st);
    s += rect(-700, 190, 1400, 1400, WC.wain) + rect(-700, 172, 1400, 24, WC.trim); for (let x = -690; x < 700; x += 280) s += rect(x + 18, 236, 244, 420, WC.wainL, 10);
    s += rect(-250, -612, 400, 120, INK, 20) + txt(-50, -526, 82, GOLD, "KEMO", 'letter-spacing="10"') + rect(-480, -340, 250, 330, "#FBF3E0", 12) + rect(-464, -324, 218, 298, "#CFE3E6") + path("M-464 -120 L-340 -324 H-290 L-464 -60Z", "rgba(255,255,255,.5)");
    s += rect(-500, 20, 290, 18, WOOD, 6) + rect(-470, -46, 34, 66, "#B5563C", 8) + rect(-420, -30, 44, 50, GOLD, 8) + rect(-360, -56, 32, 76, "#4E7A63", 8) + rect(-300, -24, 50, 44, "#8C6B8E", 8);
    /* the door: the taxi waits outside */
    const D = DOOR; s += `<svg x="${D.x}" y="${D.y}" width="${D.w}" height="${D.h}" viewBox="${D.x} ${D.y} ${D.w} ${D.h}">${rect(D.x, D.y, D.w, D.h, SKY) + rect(D.x, 60, D.w, 160, "#D98E6A") + rect(D.x - 20, -60, 120, 300, "#8C6B8E") + rect(D.x + 130, -10, 140, 260, "#B9795A") + [0, 1, 2].map((r) => rect(D.x + 14, -30 + r * 74, 30, 42, "#F2CE7A", 3) + rect(D.x + 158, 20 + r * 70, 30, 40, r === 1 ? "#8C5A44" : "#F2CE7A", 3)).join("") + rect(D.x, 220, D.w, 400, "#6C7078")}<g transform="translate(${D.x + 128} 60) scale(.42)">${rect(-280, 120, 560, 340, "#4A4E5A", 40) + carFront() + `<g id="sgn">${taxiSign()}</g>`}</g></svg>` + line(`M${D.x} ${D.y + D.h} V${D.y} H${D.x + D.w} V${D.y + D.h}`, WOOD, 26) + rect(D.x, 452, D.w, 120, WOOD) + rect(D.x + 18, 180, 12, 90, GOLD, 6);
    return s + clockG("sc", 262, -250, 62);
  }

  /* ---------------- the airport ---------------- */
  const GR = { x: -352, y: 600, s: 0.8 }, HA = { x: -150, y: 716, s: 1.16 }, MN = { x: 168, y: 716, s: 1.08 }, AD = { x: 60, y: -190, w: 420, h: 690 };
  function airWall() {
    let s = `<path fill-rule="evenodd" d="M-700 -3000 H900 V1400 H-700Z M${AD.x} ${AD.y} H${AD.x + AD.w} V${AD.y + AD.h} H${AD.x}Z" fill="#D5E0E4"/>`; for (let x = -700; x < 900; x += 200) if (x + 8 < AD.x || x > AD.x + AD.w) s += rect(x, -3000, 8, 3500, "#C2D0D6");
    s += rect(-700, -300, 1600, 12, "#C2D0D6");
    s += rect(-30, -470, 600, 118, "#F0C24B", 12) + txt(330, -386, 76, INK, "DOLASCI") + `<g transform="translate(46 -411) rotate(38) scale(1.05)"><path d="M0 -44 Q9 -40 9 -22 V-8 L44 14 V24 L9 12 V30 L20 40 V47 L0 41 L-20 47 V40 L-9 30 V12 L-44 24 V14 L-9 -8 V-22 Q-9 -40 0 -44Z" fill="${INK}"/></g>`;
    s += rect(-470, -330, 420, 250, "#1C2026", 14) + txt(-372, -276, 30, "#8FA3AE", "LET") + txt(-246, -276, 30, "#8FA3AE", "SAT") + txt(-124, -276, 30, "#8FA3AE", "") + [["BEČ", "18:30", "SLETIO", "#7FD08A"], ["RIM", "18:55", "KASNI", "#F0C24B"], ["OSLO", "19:20", "KASNI", "#F0C24B"]].map(([a, b, d, k], i) => txt(-400, -222 + i * 58, 36, "#F2EFE6", a) + txt(-268, -222 + i * 58, 36, "#F2EFE6", b) + txt(-134, -222 + i * 58, 34, k, d)).join("");
    return s + line(`M${AD.x} ${AD.y + AD.h} V${AD.y} H${AD.x + AD.w} V${AD.y + AD.h}`, "#7C8A93", 20);
  }
  const airHall = () => rect(AD.x - 200, AD.y - 200, AD.w + 400, AD.h + 400, "#EEF3F4") + rect(AD.x - 200, 360, AD.w + 400, 400, "#CBB89A") + [0, 1, 2, 3].map((i) => rect(AD.x - 30 + i * 130, -60, 90, 200, "#BBD4DE", 6)).join("") + rect(AD.x - 200, 340, AD.w + 400, 24, "#C2D0D6");
  const airDoor = (id, x) => `<g id="${id}">${rect(x, AD.y + 8, AD.w / 2, AD.h - 8, "rgba(170,205,218,.55)")}${line(`M${x + 8} ${AD.y + 14} H${x + AD.w / 2 - 8} V${AD.y + AD.h - 6} H${x + 8}Z`, "#8FA0AA", 14)}${path(`M${x + 40} 420 L${x + 120} -120 H${x + 160} L${x + 80} 420Z`, "rgba(255,255,255,.4)")}</g>`;
  const suitcase = () => ell(0, 4, 74, 11, "rgba(0,0,0,.18)") + line("M-28 -190 V-250 H28 V-190", CHROME2, 8) + rect(-60, -196, 120, 186, "#B5563C", 18) + [-30, 0, 30].map((x) => rect(x - 4, -182, 8, 158, "#96412E", 4)).join("") + circ(-40, -4, 11, INK) + circ(40, -4, 11, INK) + rect(-18, -206, 36, 14, INK, 5);
  const bouquet = (id) => `<g id="${id}">${path("M-30 -8 L0 92 L30 -8Z", "#F2EFE6") + path("M-30 -8 L0 92 L6 70 L-14 -8Z", "#DDD5C2") + [[-26, -22, "#B5443A"], [0, -38, "#E7C266"], [26, -22, "#B5443A"], [-12, -8, "#E7C266"], [14, -8, "#B5443A"]].map(([x, y, k]) => circ(x, y, 18, k) + circ(x, y, 7, "rgba(0,0,0,.18)")).join("") + path("M-44 -6 q-10 -26 6 -34 q10 16 -6 34z M44 -6 q10 -26 -6 -34 q-10 16 6 34z", "#4E7A63")}</g>`;
  const hatB = (id) => `<g id="${id}"><path d="M-58 -2 Q-60 -60 0 -62 Q60 -60 58 -2Z" fill="#E2A93B"/><path d="M-42 -36 V-6 M-22 -50 V-6 M0 -54 V-6 M22 -50 V-6 M42 -36 V-6" stroke="rgba(0,0,0,.12)" stroke-width="4"/>${rect(-62, -14, 124, 22, "#EBBE66", 11)}${circ(0, -68, 14, "#F2EFE6")}</g>`;

  /* ---------------- the street between the places (the camera rushes past it) ---------------- */
  function street(x0, w) { let s = rect(x0, -3000, w, 3500, SKY) + rect(x0, 240, w, 300, "#D98E6A") + rect(x0, 500, w, 1600, "#6C7078") + rect(x0, 500, w, 60, "#A9ADB3"); const n = Math.round(w / 210);
    for (let i = 0; i < n; i++) { const x = x0 + i * (w / n), h = 620 + ((i * 37) % 5) * 70; s += rect(x, 500 - h, w / n - 12, h, WALLS[i % 5]) + rect(x - 4, 490 - h, w / n - 4, 18, "#F2EFE6"); for (let r = 0; r < 7; r++) for (let k = 0; k < 3; k++) if (500 - h + 40 + r * 96 < 440) s += rect(x + 22 + k * 56, 500 - h + 40 + r * 96, 34, 52, (i + r * 2 + k) % 3 ? "#F2CE7A" : "rgba(0,0,0,.2)", 4); } return s; }

  const floor = (ox, tones, w0 = -700, w1 = 700) => ({ Z: 1120, html: clip1(ox, 500, 1300, planks(500, 1800, 640, { tones }), w0, w1), on: near(ox) });
  function worldSet() {
    const M = OX.mir, X = OX.taxi, C = OX.shop, A = OX.air, LM = near(M, 800), LX = near(X, 900), LC = near(C), LA = near(A);
    const L = [
      { Z: 1700, html: svgAt(700, -3000, 900, 5200, street(700, 900)), on: near(1100, 1000) }, { Z: 1500, html: svgAt(2890, -3000, 820, 5200, street(2890, 820)), on: near(3300, 1000) },
      /* the mirror */
      { Z: 1600, html: clip1(M, -1600, 3400, roadG("rm"), -1000, 1000), on: LM }, { Z: 1200, html: room(M, -1200, -1400, 2400, 3100, mirFrame()), on: LM },
      { Z: 1000, html: room(M, -600, -200, 1200, 1000, `<g transform="translate(${MR.x} ${MR.y})">${mirrorG()}</g>` + zArm("tmA", TAXB, S.a, 56) + `<g id="tmF">${fistR("tmFi", S.a)}</g>`), on: LM },
      /* the taxi */
      { Z: 1600, html: clip1(X, -1600, 3400, roadG("rt"), -1150, 1150), on: LX },
      { Z: 1120, html: room(X, -400, -100, 800, 800, carBack()), on: LX }, { Z: 1095, html: room(X, -400, 0, 800, 700, rearSeat()), on: LX },
      { Z: 1050, html: P2.el("harT", LOOK.harW, X + PX0, PYY), on: both(LX, (t) => !BACK(t)) },
      { Z: 1052, html: P2.el("harT2", LOOK.harC, X - 112, PYY), on: both(LX, BACK) }, { Z: 1050, html: P2.el("minT", LOOK.minaB, X + 18, PYY + 10), on: both(LX, BACK) },
      { Z: 1030, html: room(X, -400, 0, 800, 700, frontSeat(-168)), on: LX },
      { Z: 1026, html: room(X, -400, 0, 800, 700, zArm("htL", CAMEL, S.b, 34) + `<g id="hph">${rect(-25, -78, 50, 98, "#1B1D22", 10) + rect(-19, -71, 20, 24, "#2E323A", 6) + circ(-12, -64, 4, "#59606B") + circ(-12, -54, 4, "#59606B")}</g>` + zArm("htR", CAMEL, S.b, 34)), on: both(LX, (t) => !BACK(t)) },
      { Z: 1020, html: room(X, -400, 0, 800, 700, frontSeat(TX)), on: LX }, { Z: 1010, html: P2.el("takT", LOOK.taksi, X + TX, TY), on: LX },
      { Z: 1000, html: room(X, -400, -100, 800, 800, rect(-58, 66, 116, 44, "#22262A", 18) + rect(-7, 60, 14, 20, "#22262A") + wheelG() + zArm("ttL", TAXB, S.a, 34) + zArm("ttR", TAXB, S.a, 34)), on: LX },
      { Z: 985, html: room(X, -500, -200, 1000, 1200, carFront() + taxiSign() + meterG()), on: LX }, { Z: 1060, html: svgAt(X - 500, 800, 1000, 200, ell(X, 906, 400, 26, "rgba(0,0,0,.3)")), on: LX },
      /* the shop */
      { Z: 1500, html: clip1(C, -3000, 4400, shopWall()), on: LC }, floor(C),
      { Z: 1001, html: P2.el("kemo", LOOK.kemo, C + ZX, ZY), on: LC },
      { Z: 1000, html: room(C, -400, 100, 800, 600, chairBack()), on: LC },
      { Z: 1000, html: P2.el("harS", LOOK.harW, C, DY), on: both(LC, (t) => INC(t) && !CUTD(t)) }, { Z: 1000, html: P2.el("harSC", LOOK.harC, C, DY), on: both(LC, CUTD) },
      { Z: 1000, html: room(C, -400, 100, 800, 700, chairFront()), on: LC }, { Z: 1000, html: room(C, -400, 100, 800, 700, lap("#33415C", 0, 548, 640)), on: both(LC, INC) },
      { Z: 1000, html: room(C, -400, 100, 800, 700, zArm("hsL", CAMEL, S.b, 36) + zArm("hsR", CAMEL, S.b, 36)), on: both(LC, CUTD) },
      { Z: 1000, html: room(C, -600, 0, 1200, 900, `<g id="capeC">${cape()}</g>`), on: both(LC, (t) => INC(t) && !CUTD(t)) },
      { Z: 1000, html: room(C, -400, -300, 800, 900, zArm("keR", LOOK.kemo.shirt, S.d) + buzzLines("bzC") + clipG("clip") + fistR("clH", S.d) + combG("comb") + zArm("keL", LOOK.kemo.shirt, S.d) + fistR("coH", S.d) + `<g id="hair">${Array.from({ length: 14 }, (_, i) => `<path id="hbC${i}" opacity="0" d="M-9 0 q9 -14 18 0" stroke="${BR}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join("")}</g>`), on: LC },
      { Z: 990, html: room(C, 100, 300, 500, 500, wchairB()), on: LC }, { Z: 989, html: P2.el("takS", LOOK.taksi, C + HX, DY), on: both(LC, INC) },
      { Z: 988, html: room(C, 100, 300, 500, 500, wchairF()), on: LC }, { Z: 988, html: room(C, 100, 300, 500, 500, lap(LOOK.taksi.pants, HX, 566, 706, 36) + zArm("tsL", TAXB, S.a, 34) + zArm("tsR", TAXB, S.a, 34)), on: both(LC, INC) },
      /* the airport */
      { Z: 1700, html: clip1(A, -1000, 2400, airHall(), -700, 1000), on: LA }, { Z: 1500, html: clip1(A, -3000, 4400, airWall(), -700, 900), on: LA }, { Z: 1510, html: room(A, AD.x - 250, AD.y, AD.w + 500, AD.h, airDoor("adL", AD.x) + airDoor("adR", AD.x + AD.w / 2)), on: LA },
      floor(A, ["#C9B48F", "#BEA781", "#D3C09D", "#C4AE88"], -700, 900),
      { Z: 1118, html: P2.el("ded", LOOK.ded, A + GR.x, GR.y) + room(A, -560, 200, 420, 400, zArm("ddL", LOOK.ded.shirt, S.b, 29) + zArm("ddR", LOOK.ded.shirt, S.b, 29)), on: LA },
      { Z: 1000, html: P2.el("harA", LOOK.harC, A + HA.x, HA.y) + room(A, -400, 100, 700, 700, bouquet("bq") + zArm("haL", CAMEL, S.b, 40) + zArm("haR", CAMEL, S.b, 40)), on: LA },
      { Z: 1000, zf: (t) => lerp(1560, 1000, E(c.doors + 0.15, c.her + 0.45, t, eo)), html: room(A, 100, 300, 500, 500, `<g id="suit">${suitcase()}</g>`) + P2.el("minaH", LOOK.minaH, A + MN.x, MN.y) + P2.el("minaB", LOOK.minaB, A + MN.x, MN.y) + room(A, -100, 0, 700, 800, hatB("mhat") + zArm("mnL", MINT, S.a, 38) + zArm("mnR", MINT, S.a, 38)), on: both(LA, (t) => t > c.doors) },
    ];
    L.forEach((l, i) => { l.i = i; }); L.sort((a, b) => (b.Z || 0) - (a.Z || 0) || a.i - b.i);
    makeSet("w", L);
    const w = document.createElement("div"); w.id = "wipe"; w.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;display:none;overflow:hidden;z-index:40";
    w.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;overflow:visible"><g id="wipeG"><path d="M-980 -60 Q-860 240 -1010 520 Q-1120 820 -930 1100 Q-820 1420 -1000 1990 H960 Q860 1600 990 1260 Q1090 940 930 660 Q850 340 1000 -60Z" fill="#F7F3E8"/><path d="M-560 -60 Q-460 500 -600 980 Q-660 1500 -520 1990 M-140 -60 Q-40 520 -170 1020 Q-240 1500 -110 1990 M300 -60 Q400 480 260 1000 Q190 1500 330 1990 M680 -60 Q760 500 650 1000 Q590 1500 690 1990" stroke="#E0D8C6" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M1000 -60 Q850 340 930 660 Q1090 940 990 1260 Q860 1600 960 1990" stroke="#2E5E7E" stroke-width="46" fill="none"/></g></svg>`;
    document.getElementById("glwrap").appendChild(w);
  }
