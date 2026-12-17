/* episodes/matura-picture.js: Part 2 of the episode, the picture (Z.picture), a pure function of t. Sets: shop · garage · matura · room · cafe.
   ONE seat axis for the whole film: client at x 0 (seated, SIT), Kenan at KX behind the seat, feet FY. So the garage, the rented room and Brko Barber line up in the ride.
   Layer order round a seat: Kenan's body → seat back → client → seat front, shins, cape → Kenan's arms + tool. */
window.Z.picture = function (W) {
  const { c, LS, LE, E, e3, eo, eb, lin, lerp, clamp, sm, inW, f1, blink, rect, circ, ell, path, line, txt, svgAt, setA, setT, setO, byId, INK, GOLD, CHROME, CHROME2, planks, zArm, drawArm, shoulder, S, cam, mixC, drift, jolt, whipIn, whipOut } = W;
  const L = CAST.LOOK, FY = 640, SIT = 60, KX = 150, KY = 622, PI = Math.PI, sin = Math.sin;
  const bez = (A, B, q, h) => [lerp(A[0], B[0], q), lerp(A[1], B[1], q) - h * 4 * q * (1 - q)];
  const pulse = (t, a, d) => (t > a && t < a + d ? sin((t - a) / d * PI) : 0);
  /* headC = the centre of a figure's head in world units */
  const headC = (x, y, st, s = 1) => { const a = (st.lean || 0) * PI / 180, dy = 106 - 300; return [x + (st.x || 0) + s * (-dy * sin(a) + (st.headX || 0)), y + (st.y || 0) + s * (300 - 432 + dy * Math.cos(a) - (st.bob || 0) + (st.sit || 0) + (st.headY || 0))]; };

  /* ================= props ================= */
  const LEATHER = "#2B2C30", LEATH2 = "#1E1F22";
  const trimmer = (body = "#2B3036") => `${rect(-15, -16, 30, 70, body, 11)}${rect(-4, 10, 8, 18, "#C8343B", 4)}<path d="M-17 -14 H17 L14 -32 H-14Z" fill="${CHROME}"/><path d="M-12 -32 v-8 M-6 -32 v-8 M0 -32 v-8 M6 -32 v-8 M12 -32 v-8" stroke="${CHROME2}" stroke-width="3.5" stroke-linecap="round"/>`;
  const comb = () => rect(-6, -62, 12, 70, "#2B2C30", 5) + Array.from({ length: 9 }, (_, i) => rect(-20, -58 + i * 6, 16, 3, "#2B2C30", 1)).join("");
  const chairBack = () => rect(-50, 320, 100, 58, LEATHER, 24) + rect(-18, 350, 36, 40, CHROME2, 6) + rect(-128, 378, 256, 216, LEATHER, 44) + rect(-104, 398, 208, 174, LEATH2, 32);
  const chairFront = () => rect(-134, 566, 268, 48, LEATHER, 22) + rect(-134, 596, 268, 18, LEATH2, 8) + rect(-166, 494, 42, 104, LEATHER, 18) + rect(124, 494, 42, 104, LEATHER, 18) + rect(-172, 484, 54, 18, CHROME, 9) + rect(118, 484, 54, 18, CHROME, 9) + rect(-28, 614, 56, 40, CHROME, 8) + ell(0, 668, 130, 22, CHROME2) + ell(0, 660, 130, 18, CHROME);
  const shins = (col, y0 = 566) => [-1, 1].map((q) => { const x0 = q < 0 ? -40 : 10; return rect(x0, y0, 30, 636 - y0 + 8, col, 12) + ell(x0 + 15 + q * 4, 646, 21, 10, "#1c1c1c"); }).join("");
  const capeD = (y, w = 1, h = 1) => { const X = (v) => f1(v * w), Y = (v) => f1(y + 172 + (v - 172) * h); return `M-38 ${Y(172)} Q${X(-92)} ${Y(186)} ${X(-112)} ${Y(226)} Q${X(-146)} ${Y(252)} ${X(-150)} ${Y(300)} L${X(-142)} ${Y(340)} Q${X(-100)} ${Y(328)} ${X(-72)} ${Y(346)} Q${X(-36)} ${Y(332)} 0 ${Y(348)} Q${X(36)} ${Y(332)} ${X(72)} ${Y(346)} Q${X(100)} ${Y(328)} ${X(142)} ${Y(340)} L${X(150)} ${Y(300)} Q${X(146)} ${Y(252)} ${X(112)} ${Y(226)} Q${X(92)} ${Y(186)} 38 ${Y(172)} Q0 ${Y(190)} -38 ${Y(172)}Z`; };
  const YS = FY - 432 + SIT;
  const collar = (y = YS) => `<path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="rgba(255,255,255,.38)"/>`;
  const cape = (col) => `<path d="${capeD(YS)}" fill="${col}"/>${collar()}`;
  const towel = () => `<clipPath id="twc"><path d="${capeD(YS, 0.7, 0.8)}"/></clipPath><path d="${capeD(YS, 0.7, 0.8)}" fill="#F4F1E8"/><g clip-path="url(#twc)">${rect(-140, YS + 268, 280, 10, "#4C7FC9")}${rect(-140, YS + 284, 280, 16, "#4C7FC9")}</g>${collar()}`;
  const tyre = (y) => rect(-92, y, 184, 44, "#2A2C31", 20) + rect(-92, y + 14, 184, 5, "#3C3F46") + rect(-92, y + 26, 184, 5, "#3C3F46") + [-76, -46, -16, 14, 44, 74].map((x) => rect(x, y + 3, 5, 9, "#3C3F46", 2)).join("");
  const tyres = () => tyre(596) + tyre(556) + ell(0, 560, 74, 8, "#17181B");
  const g = (id, b, ex = "") => `<g id="${id}" ${ex}>${b}</g>`;
  const street = (x, y, w, h) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="hidden">${rect(0, 0, w, h, "#BFE1F0")}${[[0, 0.42, "#D9B8A0", 0.2], [0.4, 0.32, "#C7CFC4", 0.28], [0.68, 0.4, "#E2D2B4", 0.16]].map(([a, b, col, d]) => rect(a * w, d * h, b * w, h, col) + [0, 1, 2, 3].map((r) => [0, 1].map((q) => rect(a * w + 14 + q * b * w / 2, d * h + 26 + r * 74, b * w / 2 - 26, 42, "rgba(40,50,70,.26)", 4)).join("")).join("")).join("")}${rect(0, h * 0.84, w, h * 0.16, "#A3A7AB")}${rect(0, h * 0.84, w, 8, "#C6C9CC")}</svg>`;

  /* ================= SHOP ================= */
  const DR = { x0: -450, x1: -268, y0: -40 };
  function shopWall() {
    let s = rect(-2400, -2000, 4800, 2640, "#ECE5D8");
    for (let x = -150; x < 1400; x += 34) s += rect(x, -900, 20, 1510, x % 68 ? "#D9C3A2" : "#CDB492");
    s += rect(-2400, 600, 4800, 40, "#CFC6B6") + rect(-190, -190, 520, 104, INK, 18) + txt(70, -120, 58, "#F2EFE6", "BRKO BARBER", 'letter-spacing="5"');
    s += rect(-112, -20, 224, 520, "#2B2C30", 28) + rect(-100, -8, 200, 496, "#C9DDE3", 20) + path("M-60 -8 L-20 -8 L-100 170 V80Z M20 -8 L48 -8 L-70 260 L-96 260Z", "rgba(255,255,255,.4)");
    s += rect(232, 190, 190, 14, "#8E6A45", 5) + rect(250, 122, 30, 68, "#2E7A78", 8) + rect(258, 110, 14, 14, INK, 3) + rect(292, 138, 34, 52, "#C8343B", 8) + rect(338, 116, 26, 74, "#E0A93A", 7) + rect(376, 146, 34, 44, "#6B4FA0", 8);
    s += rect(240, 452, 200, 160, "#3A3B40", 8) + rect(230, 440, 220, 18, "#8E6A45", 6);
    s += rect(-640, 60, 130, 170, "#F7F3E8", 8) + rect(-628, 72, 106, 146, "#2E7A78", 5) + circ(-575, 140, 34, GOLD);
    s += rect(DR.x0 - 16, DR.y0 - 16, DR.x1 - DR.x0 + 32, 656 - DR.y0 + 0, "#3A3B40", 8) + street(DR.x0, DR.y0, DR.x1 - DR.x0, 640 - DR.y0);
    return s;
  }
  const leaf = () => { const x = DR.x0, w = DR.x1 - DR.x0, y = DR.y0; return `<path fill-rule="evenodd" d="M${x} ${y} h${w} V640 h${-w}Z M${x + 22} ${y + 26} V470 h${w - 44} V${y + 26}Z" fill="#4A4C52"/>${rect(x + 22, y + 26, w - 44, 444 - y, "rgba(214,235,242,.45)")}${rect(x + w - 18, 300, 10, 70, CHROME, 5)}`; };
  const FLOOR = { tones: ["#C9A27A", "#BE9670", "#D1AB84", "#B88E66"], ln: "#A47E58" };
  const clipBox = (x0, y0, x1, y1, inner) => `<div style="position:absolute;left:${x0}px;top:${y0}px;width:${x1 - x0}px;height:${y1 - y0}px;overflow:hidden"><div style="position:absolute;left:${-x0}px;top:${-y0}px;width:0;height:0">${inner}</div></div>`;
  const post = (id, col, col2) => g(id, rect(-13, -900, 26, 2400, col) + rect(-13, -900, 7, 2400, col2));
  const FING = `<rect x="-38" y="-9" width="34" height="13" rx="6.5" fill="${S.b}"/><circle r="17" fill="${S.b}"/><path d="M-8 -14 Q2 -20 10 -12" stroke="rgba(0,0,0,.14)" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  W.SET.shop = () => [
    { Z: 1000, html: svgAt(-2400, -2000, 4800, 2640, g("sWall", shopWall())) },
    { Z: 1000, html: svgAt(-2400, 560, 4800, 900, g("sFloor", planks(600, 1400, 640, FLOOR) + ell(0, 664, 170, 22, "rgba(60,35,15,.16)") )) },
    { Z: 1000, on: (t) => t >= c.shop2 - 0.05, html: svgAt(-300, -100, 300, 400, rect(-236, 28, 104, 112, "#F7F3E8", 6) + rect(-236, 28, 104, 34, "#C8343B", 6) + txt(-184, 53, 21, "#fff", "UTORAK") + txt(-184, 122, 58, INK, "22")) },   // the day Mirza booked: utorak, 22.
    { Z: 1000, on: (t) => t < 4.6 || t >= c.shop2 - 0.05, html: clipBox(DR.x0, DR.y0, DR.x1, 652, P2.el("mOut", L.m28, -340, 634) + svgAt(-600, -100, 600, 800, zArm("moA", L.m28.shirt, S.a, 30))) },
    { Z: 1000, on: (t) => t < 4.6 || t >= c.shop2 - 0.05, html: svgAt(-500, -100, 300, 800, g("leaf", leaf())) },
    { Z: 1000, html: P2.el("ken", L.kenan, KX, KY) },
    { Z: 1000, html: svgAt(-200, 100, 600, 700, chairBack() + g("cfB", chairFront())) },
    { Z: 1000, html: P2.el("m28", L.m28, 0, FY) + P2.el("har", L.haris, 0, FY) },
    { Z: 1000, html: svgAt(-300, 100, 900, 700, g("cfF", chairFront()) + g("sSh", shins("#2B2B33")) + g("sCapeM", cape("#2E7A78")) + g("sCape", cape("#C8553D")) + g("sCape2", cape("#3F6FB0")) + zArm("hP", L.haris.shirt, S.b, 34)) },
    { Z: 1000, html: svgAt(-300, -100, 900, 900, g("sheetG", `<path id="sheet" d="M0 0" fill="#C8553D"/><path id="sheetF" d="M0 0" fill="none" stroke="rgba(0,0,0,.10)" stroke-width="9" stroke-linecap="round"/>`) + g("hairs", Array.from({ length: 12 }, (_, i) => rect(-5, -1.5, 10, 3, i % 2 ? "#3A2212" : "#7A4A24", 1.5, `id="hr${i}"`)).join("")) + g("kTl", trimmer()) + zArm("kL", L.kenan.shirt, S.b, 30) + zArm("kR", L.kenan.shirt, S.b, 30)) },
    { Z: 1000, on: (t) => t >= c.shop2 - 0.05, html: P2.el("nov", L.novi, 0, FY) + svgAt(-700, -100, 1000, 900, zArm("nP", L.novi.shirt, S.a, 34)) },
    { Z: 1000, html: svgAt(-900, -900, 2400, 2400, post("sPost", "#D8CDB8", "#B9AC93")) },
  ];

  /* ================= GARAGE (2016): blue-green block walls, concrete, warm bulb, well lit; the roller door left, the seat right ================= */
  const GD = { x0: -478, x1: -232, y0: 20 };
  function blocks(x0, x1, y0, y1, a, b) { let s = rect(x0, y0, x1 - x0, y1 - y0, a); for (let r = 0, y = y0; y < y1; y += 58, r++) { s += rect(x0, y, x1 - x0, 3, b); for (let x = x0 + (r % 2 ? 62 : 0); x < x1; x += 124) s += rect(x, y, 3, 58, b); } return s; }
  function garageWall() {
    let s = blocks(-1600, 1600, -1034, 648, "#8FBDB2", "#7FAEA3");
    s += rect(-1600, 560, 3200, 88, "#6F9F95");
    s += rect(40, 96, 330, 14, "#A8763F", 4) + rect(62, 40, 44, 56, "#D9563F", 6) + rect(118, 56, 54, 40, "#E0A93A", 6) + rect(188, 30, 30, 66, "#4C7FC9", 6) + rect(236, 52, 70, 44, "#F2EFE6", 6) + txt(271, 82, 22, INK, "ULJE");
    s += circ(330, 250, 66, "#2A2C31") + circ(330, 250, 34, "#8FBDB2") + circ(330, 250, 50, "none", 'stroke="#3C3F46" stroke-width="4"');
    s += rect(-62, 178, 124, 150, "#A8763F", 8) + rect(-52, 188, 104, 130, "#CFE3E6", 4) + path("M-30 188 H0 L-52 270 V230Z", "rgba(255,255,255,.5)");
    s += line("M20 -900 V60", "#3C3F46", 4) + path("M2 56 h36 l-6 18 h-24Z", "#3C3F46") + circ(20, 86, 17, "#FFE9A8");
    return s;
  }
  const doorSlats = (x0, x1, y0, y1) => { let s = rect(x0, y0, x1 - x0, y1 - y0, "#D9DCD6"); for (let y = y0; y < y1; y += 34) s += rect(x0, y, x1 - x0, 5, "#B4BAB3") + rect(x0, y + 5, x1 - x0, 5, "#ECEEE9"); return s + rect(x0, y1 - 16, x1 - x0, 16, "#8C938D"); };
  const suitG = () => `<path d="M0 -14 q10 -12 0 -20 q-10 -2 -10 8" stroke="${CHROME2}" stroke-width="5" fill="none"/><path d="M0 -14 L-58 22 H58Z" fill="none" stroke="#A8763F" stroke-width="8" stroke-linejoin="round"/><path d="M-24 2 L-64 26 L-72 176 H72 L64 26 L24 2 L0 34Z" fill="#2E3B5E"/><path d="M-24 2 L0 96 L24 2 L0 12Z" fill="#FBF8F0"/><path d="M-7 14 H7 L11 74 L0 88 L-11 74Z" fill="#C8343B"/><path d="M-24 2 L-40 40 L0 96 L-12 100 L-46 46Z M24 2 L40 40 L0 96 L12 100 L46 46Z" fill="#26304E"/>${circ(0, 120, 4, "#1B233B")}${circ(0, 146, 4, "#1B233B")}${rect(34, 78, 24, 6, "#FBF8F0", 2)}`;
  const broom = () => rect(-6, -190, 12, 250, "#C08A4A", 5) + rect(-44, 52, 88, 20, "#A8763F", 6) + path("M-42 70 H42 L50 118 H-50Z", "#E7C266") + [-30, -14, 2, 18, 34].map((x) => rect(x, 74, 3, 40, "#C9A24A")).join("");
  const clumpG = () => path("M-24 4 Q-28 -14 -8 -16 Q4 -24 16 -12 Q30 -8 24 8 Q10 18 -6 12 Q-20 16 -24 4Z", "#7A4A24") + line("M-14 -4 Q-4 -10 6 -4 M-4 6 Q6 0 16 4", "rgba(255,255,255,.22)", 3);
  W.SET.garage = () => [
    { Z: 1000, html: svgAt(-1600, -1034, 3200, 1700, g("gWall", garageWall() + rect(GD.x0 - 18, GD.y0 - 18, GD.x1 - GD.x0 + 36, 640 - GD.y0 + 18, "#5E8A81", 6) + street(GD.x0, GD.y0, GD.x1 - GD.x0, 640 - GD.y0))) },
    { Z: 1000, html: svgAt(-1600, 560, 3200, 900, g("gFloor", rect(-1600, 640, 3200, 800, "#B9B2A6") + rect(-1600, 640, 3200, 10, "rgba(70,60,50,.22)") + line("M-1600 760 H1600 M-300 640 L-520 1400 M220 640 L420 1400", "#A69F93", 4) + ell(0, 646, 120, 16, "rgba(50,45,40,.22)"))) },
    { Z: 1000, html: clipBox(GD.x0, GD.y0, GD.x1 + 900, 900, P2.el("mB", L.m18b, 0, FY)) },
    { Z: 1000, html: clipBox(GD.x0, GD.y0, GD.x1, 640, svgAt(GD.x0, -700, GD.x1 - GD.x0, 1400, g("gDoor", doorSlats(GD.x0, GD.x1, -700, 590)))) + svgAt(-700, -100, 700, 800, g("gShut", "") + g("knk", `<path d="M-46 -20 L-66 -34 M-52 2 L-76 2 M-46 24 L-66 38 M46 -20 L66 -34 M52 2 L76 2 M46 24 L66 38" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`)) },
    { Z: 1000, html: svgAt(-400, 60, 400, 400, g("suit", suitG())) },
    { Z: 1000, html: svgAt(-100, 100, 600, 700, g("gTb", trimmer("#3F6FB0")) + zArm("gLb", L.kenan16.shirt, S.b, 28)) },
    { Z: 1000, html: P2.el("k16", L.kenan16, KX, KY) },
    { Z: 1000, html: svgAt(-200, 400, 500, 300, tyres()) },
    { Z: 1000, html: P2.el("mA", L.m18("g0"), 0, FY) },
    { Z: 1000, html: P2.el("mC", L.m18b, 0, FY) },
    { Z: 1000, html: svgAt(-200, 100, 600, 700, g("gSh", shins(L.m18b.pants, 560)) + zArm("mSl", L.m18b.shirt, S.a, 28) + zArm("mSr", L.m18b.shirt, S.a, 28) + g("towel", towel()) + g("clump", clumpG())) },
    { Z: 1000, html: svgAt(-500, -100, 1100, 900, g("gBroom", broom()) + g("gTl", trimmer("#3F6FB0")) + zArm("gL", L.kenan16.shirt, S.b, 28) + zArm("gR", L.kenan16.shirt, S.b, 28) + g("gBz", `<path d="M-34 -26 q-12 10 0 22 q12 10 0 22 M34 -26 q12 10 0 22 q-12 10 0 22" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`) + zArm("mTh", L.m18b.shirt, S.a, 28)) },
  ];

  /* ================= MATURA: 6 classmates in front, Mirza in the middle of the last row ================= */
  const BR = [0, 1, 2, null, 3, 4, 5], FR = [6, 7, 8, 9, 10], MY = 520, FYR = 664;
  W.SET.matura = () => {
    let dr = rect(-1400, -1200, 2800, 2000, "#B8394A"); for (let x = -1400; x < 1400; x += 92) dr += path(`M${x} -1200 H${x + 40} Q${x + 30} -200 ${x + 46} 800 H${x + 6} Q${x - 8} -200 ${x} -1200Z`, "#A52F40") + rect(x + 58, -1200, 10, 2000, "#C74C5B");
    const star = (x, y, r) => path(`M${[...Array(10)].map((_, i) => { const a = -PI / 2 + i * PI / 5, q = i % 2 ? r * 0.45 : r; return `${f1(x + q * Math.cos(a))} ${f1(y + q * sin(a))}`; }).join(" L")}Z`, GOLD);
    dr += [[-240, 40, 17], [-130, -6, 13], [0, 22, 20], [130, -6, 13], [240, 40, 17]].map((q) => star(...q)).join("");
    return [
      { Z: 1100, html: svgAt(-1400, -1200, 2800, 2000, dr) },
      { Z: 1000, html: svgAt(-1400, 400, 2800, 1200, planks(560, 1500, 640, { tones: ["#B98552", "#B07C4A", "#C28F5C", "#A97443"], ln: "#946538" }) + rect(-330, 518, 660, 130, "#7A2F3A", 6) + rect(-330, 518, 660, 12, "#93404C", 6)) },
      { Z: 1000, html: BR.map((k, i) => [k, i]).sort((a, b) => Math.abs(b[1] - 3) - Math.abs(a[1] - 3)).map(([k, i]) => (k === null ? P2.el("mS", L.m18("ms", { suit: 1, cap: 1 }), 0, MY) : P2.el(`c${k}`, L.klas[k], (i - 3) * 92, MY))).join("") + svgAt(-400, 0, 800, 700, zArm("mCap", L.m18("zz", { suit: 1 }).shirt, S.a, 28)) },
      { Z: 1000, html: FR.map((k, i) => P2.el(`c${k}`, L.klas[k], (i - 2) * 96, FYR)).join("") },
    ];
  };

  /* ================= ROOM (the small rented room) ================= */
  W.SET.room = () => [
    { Z: 1000, html: svgAt(-1200, -1000, 2400, 1660, g("rWall", rect(-1200, -1000, 2400, 1660, "#E9B98F") + [...Array(26)].map((_, i) => rect(-1200 + i * 92, -1000, 14, 1660, "#E2AE82")).join("") + rect(-1200, 590, 2400, 60, "#F3E6D2")
      + rect(-214, 60, 150, 220, "#F7F3E8", 8) + rect(-202, 72, 126, 196, "#9FD0E2", 4) + rect(-143, 72, 8, 196, "#F7F3E8") + path("M-232 48 H-170 Q-186 170 -226 300 H-240Z", "#4E7F78") + path("M-46 48 H-108 Q-92 170 -52 300 H-38Z", "#4E7F78") + rect(-246, 40, 214, 14, "#A8763F", 6)
      + rect(214, 96, 104, 130, "#F7F3E8", 6) + rect(214, 96, 104, 36, "#C8343B", 6) + txt(266, 124, 28, "#fff", "2021") + [0, 1, 2].map((r) => [0, 1, 2, 3].map((q) => rect(226 + q * 22, 146 + r * 24, 14, 14, "#CFC6B6", 3)).join("")).join(""))) },
    { Z: 1000, html: svgAt(-1200, 560, 2400, 900, g("rFloor", planks(600, 1400, 640, { tones: ["#A9764A", "#A06E43", "#B48052", "#996740"], ln: "#855734" }) + ell(0, 650, 130, 18, "rgba(60,35,15,.2)"))) },
    { Z: 1000, html: P2.el("k21", L.kenan21, KX, KY) },
    { Z: 1000, html: svgAt(-200, 300, 400, 400, rect(-72, 380, 16, 190, "#F2EFE6", 6) + rect(56, 380, 16, 190, "#F2EFE6", 6) + rect(-72, 388, 144, 34, "#F2EFE6", 10)) },
    { Z: 1000, html: P2.el("m23", L.m23, 0, FY) },
    { Z: 1000, html: svgAt(-200, 100, 600, 700, rect(-82, 566, 164, 22, "#F2EFE6", 8) + rect(-78, 584, 14, 62, "#DDD6C6", 4) + rect(64, 584, 14, 62, "#DDD6C6", 4) + shins(L.m23.pants) + `<path d="${capeD(YS, 0.92, 0.9)}" fill="#3F6FB0"/>${collar()}`) },
    { Z: 1000, html: svgAt(-300, -100, 900, 900, g("rTl", trimmer()) + zArm("rL", L.kenan21.shirt, S.b, 30) + zArm("rR", L.kenan21.shirt, S.b, 30)) },
    { Z: 1000, html: svgAt(-900, -900, 2400, 2400, post("rPost", "#C98F5E", "#A8734A")) },
  ];

  /* ================= CAFE ================= */
  const CX = -130;
  W.SET.cafe = () => [
    { Z: 1080, html: svgAt(-1400, -1200, 2800, 2100, rect(-1400, -1200, 2800, 2100, "#E7D3B1") + rect(-1400, 470, 2800, 430, "#B9805A") + rect(-60, -40, 420, 420, "#5E4630", 12) + street(-46, -26, 392, 392) + rect(146, -26, 10, 392, "#5E4630") + rect(-420, 40, 250, 14, "#8E6A45", 4) + rect(-400, -10, 34, 50, "#FBF8F0", 6) + rect(-356, -2, 34, 42, "#2E7A78", 6) + rect(-312, -22, 30, 62, "#C8343B", 6) + path("M-262 40 h44 l-6 -34 h-32Z", "#B86B3E") + path("M-240 6 Q-268 -40 -286 -36 Q-268 -4 -244 8 Q-244 -50 -232 -60 Q-226 -20 -236 8 Q-208 -30 -196 -24 Q-214 2 -240 6Z", "#5E8F4A")) },
    { Z: 1000, html: rect ? svgAt(-400, 200, 600, 500, rect(CX - 96, 330, 192, 320, "#7A4A32", 26)) : "" },
    { Z: 1000, html: P2.el("mK", L.m28, CX, 560) + svgAt(-500, -100, 900, 800, zArm("mH", L.m28.shirt, S.a, 30)) },
    { Z: 940, html: svgAt(-900, 440, 1800, 600, rect(-900, 486, 1800, 30, "#8E6A45", 6) + rect(-900, 512, 1800, 1400, "#7A5737") + g("kcup", path("M-30 -38 H30 L24 8 Q0 18 -24 8Z", "#FBF8F0") + path("M28 -30 q24 2 18 20 q-6 12 -22 10", "none", 'stroke="#FBF8F0" stroke-width="8"') + ell(0, -38, 30, 6, "#5A3418") + ell(0, 14, 42, 7, "#E6DFD0"), 'transform="translate(168 480)"') + g("steam", [0, 1].map((i) => line(`M${160 + i * 18} 424 q-8 -12 0 -22 q8 -10 0 -22`, "rgba(255,255,255,.75)", 5, `id="stm${i}"`)).join(""))) },
  ];

  /* ================= the camera ================= */
  const track = (t, keys) => { let C0 = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [a, C1, d, f] = keys[i]; if (t < a) break; C0 = mixC(C0, C1, E(a, a + d, t, f || e3)); } return C0; };
  const SEAT = cam(56, 425, 2.42), RD = { hw: 540 / 2.42, RW: 540 };
  const swG = c.rollDn + 0.36;                                       // the roller door covers the frame: shop → garage
  const shopCam = (t) => (t >= c.phUp && t < c.cafe + 0.34 ? pushed(shopCam0(t), W.pushAt(t)) : shopCam0(t));
  const shopCam0 = (t) => {
    if (t < swG) return track(t, [[0, cam(-216, 420, 2.42)], [0.02, cam(-206, 418, 2.52), c.pan, lin], [c.pan, cam(34, 420, 2.46), 0.42], [c.pan + 0.45, cam(40, 417, 2.52), 0.5, lin], [c.stop1, cam(34, 406, 2.66), 0.6], [c.stop1 + 0.6, cam(38, 404, 2.72), 1, lin], [c.hsit - 0.12, cam(10, 410, 3.15), 0.4]]);
    return track(t, [[0, SEAT], [c.swap + 0.06, cam(50, 384, 2.82), 0.46], [c.swap + 0.54, cam(52, 380, 2.96), 1.6, lin], [c.phUp - 0.06, cam(146, 668, 1.86), 0.42], [c.shop2 - 0.4, cam(36, 415, 2.42), 0.01], [c.shop2 - 0.1, cam(-232, 408, 2.3), 0.01], [c.shop2, cam(-224, 406, 2.38), c.turn3 - c.shop2, lin], [c.turn3, cam(-16, 410, 2.0), 0.42], [c.turn3 + 0.42, cam(-14, 406, 2.07), 3, lin]]);
  };
  const garCam = (t) => {
    if (t < c.mat + 0.1) return track(t, [[0, cam(4, 404, 2.46)], [c.rollUp, cam(6, 400, 2.56), c.fumble - 0.1 - c.rollUp, lin], [c.fumble - 0.1, cam(88, 368, 3.1), 0.34], [c.fumble + 0.26, cam(90, 366, 3.2), 0.8, lin], [c.two - 0.02, cam(-40, 384, 2.96), 0.42], [c.two + 0.42, cam(-42, 382, 3.04), 0.8, lin], [c.ask - 0.12, cam(66, 382, 2.98), 0.4], [c.ask + 0.3, cam(70, 380, 3.1), 0.9, lin], [c.close - 0.05, cam(132, 338, 4.1), 0.3], [c.stop2 - 0.08, cam(16, 358, 4.0), 0.22], [c.hide - 0.02, cam(64, 416, 2.62), 0.3], [c.vec - 0.1, cam(22, 400, 3.1), 0.3], [c.suit - 0.04, cam(-10, 420, 2.45), 0.3]]);
    return track(t, [[0, cam(-238, 408, 2.74)], [c.shut + 0.1, cam(-240, 402, 2.86), c.steps[2] - c.shut, lin], [c.steps[2] + 0.1, cam(-230, 378, 3.02), 0.5], [c.steps[2] + 0.6, cam(-230, 376, 3.1), c.lift - c.steps[2] - 0.62, lin], [c.lift - 0.02, cam(-234, 388, 2.84), 0.34], [c.msit - 0.1, cam(50, 425, 2.42), 0.72], [c.lower, cam(62, 410, 2.85), 2.1, (x) => x * x * (3 - 2 * x)], [c.ride - 0.05, SEAT, 0.4]]);
  };
  const matCam = (t) => track(t, [[c.mat - 0.2, cam(0, 388, 1.96)], [c.mat, cam(0, 384, 2.05), 1.2, lin], [c.capOff - 0.18, cam(0, 356, 2.55), 0.32], [c.photo - 0.04, cam(0, 404, 1.78, -2.5), 0.2, eo]]);
  const cafCam = (t) => pushed(track(t, [[0, cam(28, 578, 2.06)], [c.cafe, cam(28, 574, 2.12), 4, lin]]), W.pushM(t));
  /* the push-in on the app's key rows: set, hand and phone scale together (f) about x 540; the phone's centre y goes 992 → cy */
  const F1 = 1.99 / 1.44, PB = 992;
  W.pushAt = (t) => { if (t < c.cafe + 0.34 && t >= c.phUp) { const s = sm(c.pushK, c.pushK + 1.5, t), y = sm(c.pushK + 0.75, c.pushK + 1.65, t); return { f: lerp(1, F1, s), cy: lerp(PB, 1215, y) }; }
    return { f: 1, cy: PB }; };
  W.pushM = (t) => { const q = E(c.pushM, c.pushM + 0.55, t, e3) * (1 - E(c.pull, c.pull + 0.42, t, e3)); return { f: lerp(1, F1, q), cy: lerp(PB, 770, q) }; };
  const pushed = (C0, P) => { const k = 1000 / (1000 - C0.z), k1 = k * P.f; return Object.assign({}, C0, { y: C0.y - (P.cy - 960 + (960 - PB) * P.f) / k1, z: 1000 - 1000 / k1 }); };
  const rideS = (t) => (RD.RW + 2 * RD.hw + 26) * E(c.ride, c.rideEnd - 0.05, t, (x) => lerp(x, x * x * (3 - 2 * x), 0.7));
  const edges = (t) => { const s = rideS(t), x0 = SEAT.x + RD.hw + 13; return [x0 - s, x0 - s + RD.RW]; };
  const R4 = (a, b) => `inset(0px ${f1(1080 - b)}px 0px ${f1(a)}px)`, sx = (x, C0) => clamp(540 + (x - C0.x) * 1000 / (1000 - C0.z), 0, 1080);
  const slide = (t, a) => E(a, a + 0.34, t, e3);
  const shifted = (C0, px) => Object.assign({}, C0, { x: C0.x - px * (1000 - C0.z) / 1000 });
  W.slideAt = (t) => (inW(t, c.cafe, c.cafe + 0.34) ? { to: "cafe", p: slide(t, c.cafe) } : inW(t, c.shop2, c.shop2 + 0.34) ? { to: "shop", p: slide(t, c.shop2) } : null);
  const DROP = 0.3; W.printDrop = (t) => 1900 * E(c.shut, c.shut + DROP, t, (x) => x * x);
  function shot(t) {
    if (t < swG) return { s: "shop", C: drift(shopCam(t), t, 0.5) };
    if (t < c.mat) return { s: "garage", C: whipOut(jolt(drift(garCam(t), t, 0.4), t, c.clump + 0.12, 0.6), t, c.mat, -1, 420) };
    if (t < c.shut) return { s: "matura", C: whipIn(matCam(t), t, c.mat, -1, 420) };
    if (t < c.shut + DROP) { const oy = W.printDrop(t); return { s: "garage", C: garCam(t), views: [["garage", garCam(t), "none"], ["matura", Object.assign({}, matCam(t), { oy }), `polygon(${[[65.6, 364.1], [960.7, 325.0], [1004.6, 1330.1], [109.4, 1369.2]].map(([x, y]) => `${x}px ${f1(y + oy)}px`).join(",")})`]] }; }
    if (t < c.ride) return { s: "garage", C: drift(garCam(t), t, 0.4 * (1 - sm(c.ride - 0.5, c.ride - 0.1, t))) };
    if (t < c.rideEnd - 0.05) { const [a, b] = edges(t), C0 = mixC(garCam(c.ride), SEAT, sm(c.ride, c.ride + 0.3, t)), xa = sx(a, C0), xb = sx(b, C0);
      const v = []; if (xa > 0) v.push(["garage", C0, R4(0, xa)]); if (xb > 0 && xa < 1080) v.push(["room", C0, R4(xa, xb)]); if (xb < 1080) v.push(["shop", C0, R4(xb, 1080)]); return { s: "shop", C: C0, views: v }; }
    const sl = W.slideAt(t);
    if (sl) { const p = sl.p * 1080, A = sl.to === "cafe" ? ["shop", shopCam(t)] : ["cafe", cafCam(t)], B = sl.to === "cafe" ? ["cafe", cafCam(t)] : ["shop", shopCam(t)], e = 1080 - p;
      return { s: sl.to, C: B[1], views: [[A[0], shifted(A[1], -p), R4(0, e)], [B[0], shifted(B[1], e), R4(e, 1080)]] }; }
    if (t >= c.cafe && t < c.shop2) return { s: "cafe", C: drift(cafCam(t), t, 0.2) };
    return { s: "shop", C: drift(shopCam(t), t, t > c.rideEnd + 0.3 ? 0.35 : 0) };
  }

  /* ================= poses ================= */
  const st = {};   // the last pose of each figure: the bubbles read the heads from the pure functions below
  const base = (t, ph, o) => Object.assign({ bob: 1.6 * sin(t * 2.2 + ph), head: 1.6 * sin(t * 1.3 + ph * 2), blink: blink(t, ph), look: 0, lookY: 0, mood: "calm" }, o);
  const off = (id, side = 0) => drawArm(id, [0, 0], [0, 0], side, { off: 1 });
  const tool = (id, H, r, on = 1) => { setO(id, on); if (on) setT(id, `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(r)})`); };
  /* a talking body: small nods on the voice (the mouth never moves) */
  const talkN = (t, id) => (t > LS(id) && t < LE(id) ? sin((t - LS(id)) * 13) : 0);

  function harAt(t) {   // Haris: up from the waiting seat → hop into the chair → caped (after the swap)
    if (t < swG) {
      const q = E(c.hsit - 0.1, c.hsit + 0.26, t, e3), up = 1 - q, s = lerp(1.14, 1, q), tk = talkN(t, "l1");
      const x = lerp(-120, 0, q), y = lerp(672, FY, q) - 46 * sin(q * PI), sit = lerp(24, SIT, q);
      const o = base(t, 0.3, { x, y: y - FY, s, sit, noLegs: t > c.hsit + 0.2 ? 1 : 0, noR: 0, noL: t < c.pan + 1.0 ? 1 : 0, armR: -6 });
      if (t < c.pan) Object.assign(o, { mood: "shock", look: -9, lookY: -1, head: -7 + 3 * tk, lean: -7 - 3 * E(0, 0.25, t, eo), turn: -0.55, bob: 4 * Math.abs(sin(t * 9)), blink: 0 });
      else if (t < c.hsit - 0.1) Object.assign(o, { mood: t < c.stop1 ? "stunned" : "nervous", look: 9, lookY: -3, head: 5 + 3 * E(c.stop1, c.stop1 + 0.2, t, eo), lean: 2, turn: 0.5, armL: 4 });
      else Object.assign(o, { mood: t < LS("l3") + 0.02 ? "stunned" : "shock", look: 8, lookY: -5, head: 7 + 4 * talkN(t, "l3"), lean: 4 * q, turn: 0.5 * up + 0.25, blink: 0 });
      return o;
    }
    const tk = talkN(t, "l15") + talkN(t, "l20");
    const o = base(t, 0.6, { sit: SIT, noLegs: 1, noL: 1, noR: 1, mood: "calm", look: 6, lookY: -3, head: 3 });
    if (t < c.phUp) Object.assign(o, { mood: t < LE("l15") ? "surprised" : "stunned", head: 6 + 3 * tk, turn: 0.35, look: 9, lookY: -5 });
    else if (t < c.shop2) Object.assign(o, { mood: t < c.tapFree ? "stunned" : "surprised", look: 6, lookY: 9, turn: 0.3, head: 5 });
    else Object.assign(o, { mood: "cool", look: 0, lookY: 1, head: 2 + 2 * tk });   // the answer, without turning round
    return o;
  }
  const NX = -196;
  function novAt(t) {   // the new client: exactly Haris's pose from the first shot, then he turns to the chair
    const u = t - c.again, q = E(c.turn3, c.turn3 + 0.3, t, e3), tk = talkN(t, "l19");
    const o = base(t, 0.3, { x: NX, y: 32, s: 1.14, sit: 24, noL: t < c.turn3 + 0.5 ? 1 : 0, armR: -6 });
    if (t < c.turn3) return Object.assign(o, { mood: "shock", look: -9, lookY: -1, head: -7 + 3 * tk, lean: -7 - 3 * E(0, 0.25, u, eo), turn: -0.55, bob: 4 * Math.abs(sin(u * 9)), blink: 0 });
    const r = E(c.stop3 + 0.75, c.stop3 + 0.95, t, eo), k = E(c.back3 - 0.3, c.back3 - 0.1, t, eo);   // "2016." lands; then he looks up at Kenan
    return Object.assign(o, { mood: r > 0.5 ? "nervous" : "stunned", look: 9, lookY: lerp(2, -4, k), bob: o.bob + 7 * pulse(t, c.stop3 + 0.72, 0.28), head: lerp(-7, 5, q) - 8 * r + 5 * k, lean: lerp(-10, 2, q), turn: lerp(-0.55, 0.5, q), armL: 4, blink: t < c.cta ? 0 : o.blink });
  }
  function kenAt(t) {
    const tk = talkN(t, "l2") + talkN(t, "l16"), o = base(t, 2.1, { noL: 1, noR: 1, mood: "calm" });
    if (t < swG) Object.assign(o, t < c.pan ? { look: -4, lookY: 7, head: -3, mood: "calm" } : t < c.stop1 ? { mood: "cool", look: -2, lookY: 7, head: -3 + 2 * tk, bob: 3 * pulse(t, c.snap, 0.3) } : { mood: "cool", look: t < c.stop1 + 0.35 ? 0 : -5, lookY: t < c.stop1 + 0.35 ? 0 : 1, head: 3 + 1.5 * tk });
    else if (t < c.swap - 0.1) Object.assign(o, { mood: "warm", look: -8, lookY: 4, head: -5 });
    else if (t < c.phUp) Object.assign(o, { mood: t < LS("l16") ? "calm" : "cool", look: -7, lookY: 4, head: t < LS("l16") ? -4 : -2 + 4 * sin((t - LS("l16")) * 8) * (t < LS("l16") + 0.8 ? 1 : 0) });
    else if (t < c.shop2 - 0.1) Object.assign(o, { mood: t > c.tapSave ? "smirk" : "warm", look: -4, lookY: 9, head: -5 + 1.5 * tk });
    else if (t < LS("l20") + 0.5) Object.assign(o, { mood: "calm", look: -7, lookY: 4, head: -4 });
    else Object.assign(o, { mood: "smirk", look: -7, lookY: 4, head: -3 });
    return o;
  }
  function sheetD(x0, x1, yt, yb, wv, t) { const n = 5, pts = []; for (let i = 0; i <= n; i++) { const q = i / n; pts.push([lerp(x1, x0, q) + (i % 2 ? 4 : -4) * wv, yb + 12 * sin(q * 9 + t * 16) * wv]); } const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let d = `M${f1(x0)} ${f1(yt)} Q${f1((x0 + x1) / 2)} ${f1(yt + 16)} ${f1(x1)} ${f1(yt)} Q${f1(x1 + 12 * wv * sin(t * 18))} ${f1((yt + yb) / 2)} ${f1(pts[0][0])} ${f1(pts[0][1])}`; for (let i = 1; i < pts.length; i++) { const q = m(pts[i - 1], pts[i]); d += ` Q${f1(q[0])} ${f1(q[1] + 10)} ${f1(pts[i][0])} ${f1(pts[i][1])}`; } return d + ` Q${f1(x0 - 12 * wv * sin(t * 18 + 1))} ${f1((yt + yb) / 2)} ${f1(x0)} ${f1(yt)}Z`; }
  function poseShop(t) {
    const ride = t >= c.ride && t < c.rideEnd + 0.02, dx = ride ? edges(t)[1] - (SEAT.x - RD.hw - 13) : 0;
    setT("sWall", `translate(${f1(dx)} 0)`); setT("sFloor", `translate(${f1(dx)} 0)`); setO("sPost", ride ? 1 : 0); setT("sPost", `translate(${f1(ride ? edges(t)[1] : 0)} 0)`);
    /* Mirza leaving: he is already in the doorway, nods, waves, walks off behind the frame; the leaf swings shut */
    const u = t < c.shop2 - 0.05 ? t : t - c.again;
    const wk = E(0.5, 1.65, u, (x) => x * x), mo = { on: u < 1.95, s: 0.96, x: (u === t ? -26 : -50) - 180 * wk, mood: "joy", look: u < 0.75 ? 6 : -4, turn: u < 0.75 ? 0.2 : -0.5, head: 4 + 7 * pulse(u, 0.02, 0.4), legL: u > 0.5 ? 13 * sin(u * 13) : 0, legR: u > 0.5 ? -13 * sin(u * 13) : 0, bob: u > 0.5 ? 4 * Math.abs(sin(u * 13)) : 1, noR: 1, blink: 0 };
    P2.pose(byId("mOut"), mo); if (u < 1.95) { const s0 = shoulder(-340, 634, 0.96, mo, 1); drawArm("moA", s0, [s0[0] + 26 + 12 * sin(u * 15), s0[1] - 72], 1, { sleeve: 0.7, reach: 120 }); } else off("moA", 1);
    const sh = E(1.45, 1.8, u, e3), lk = lerp(0.2, 1, sh); setT("leaf", `translate(${DR.x0} 0) scale(${lk.toFixed(3)} 1) translate(${-DR.x0} 0)`);
    /* the clients */
    const isM = t >= swG && t < c.swap + 0.14, hs = harAt(t);
    P2.pose(byId("m28"), isM ? base(t, 1.2, { sit: SIT, noLegs: 1, noL: 1, noR: 1, mood: "warm", look: 2, lookY: -1 }) : { on: false });
    P2.pose(byId("har"), isM ? { on: false } : hs);
    const seated = t > c.hsit + 0.2; setO("sSh", seated ? 1 : 0); setO("cfF", seated ? 1 : 0); setO("sCapeM", isM ? 1 : 0); { const d2 = t >= c.shop2 - 0.05; setO("sCape", !isM && t > swG && !d2 ? 1 : 0); setO("sCape2", d2 ? 1 : 0); }
    /* Haris points after him; at the end the new client does the same */
    byId("hP").querySelector(".hd").innerHTML = FING; if (t < c.pan + 1.0) { const s0 = shoulder(0, FY, hs.s, hs, 0), q = E(c.pan + 0.2, c.pan + 0.6, t, e3), jab = 10 * Math.abs(sin(t * 8)) * (t < 1.1 ? 1 : 0); s0[0] += 8; drawArm("hP", s0, [lerp(s0[0] - 100 - jab, s0[0] - 20, q), lerp(s0[1] + 4 - jab * 0.4, s0[1] + 112, q)], 0, { sleeve: -0.7, need: 122 }); } else off("hP");
    { const ns = novAt(t), on = t >= c.shop2 - 0.05; P2.pose(byId("nov"), on ? ns : { on: false }); byId("nP").querySelector(".hd").innerHTML = FING.split(S.b).join(S.a);
      if (on && t < c.turn3 + 0.5) { const s0 = shoulder(0, FY, ns.s, ns, 0), q = E(c.turn3, c.turn3 + 0.4, t, e3), jab = 10 * Math.abs(sin((t - c.again) * 8)) * (t < LE("l19") ? 1 : 0); s0[0] += 8; drawArm("nP", s0, [lerp(s0[0] - 100 - jab, s0[0] - 20, q), lerp(s0[1] + 4 - jab * 0.4, s0[1] + 112, q)], 0, { sleeve: -0.7, need: 122 }); } else off("nP"); }
    /* Kenan */
    const ks = kenAt(t); P2.pose(byId("ken"), ks);
    const A = shoulder(KX, KY, 1, ks, 0), B = shoulder(KX, KY, 1, ks, 1); let HL, HR, up1 = 0, tl = null, sheet = null, col = "#C8553D";
    if (t < c.hsit) {   // the cape in both hands: one snap
      const sn = t < c.snap ? 0 : Math.exp(-(t - c.snap) * 4) * sin((t - c.snap) * 22), lift = 46 * pulse(t, c.snap - 0.16, 0.3);
      HL = [A[0] - 26, A[1] + 62 - lift]; HR = [B[0] + 22, B[1] + 62 - lift];
      sheet = [HL[0], HR[0], HL[1], HL[1] + 150 - 44 * Math.abs(sn), 0.5 + 0.9 * Math.abs(sn)];
    } else if (t < swG) { const q = E(c.hsit, c.hsit + 0.3, t, e3); HL = [A[0] - lerp(26, -14, q), A[1] + 62 + 34 * q]; HR = [B[0] + 22, B[1] + 62 + 34 * q]; sheet = [HL[0], HR[0], HL[1], HL[1] + 130, 0.4]; }
    else if (inW(t, c.swap - 0.22, c.swap + 0.42)) {   // the cape flies up over the client and lands: Haris is in the chair
      const up = E(c.swap - 0.22, c.swap + 0.06, t, eo), dn = E(c.swap + 0.16, c.swap + 0.42, t, (x) => x * x), k = up * (1 - dn), yt = lerp(470, 250, k);
      HL = [lerp(60, 22, k), yt + 6]; HR = [lerp(150, 136, k), yt + 2]; sheet = [lerp(-120, -166, k), 158, yt, 625, 1.2 * k + 0.2]; col = t < c.swap + 0.1 ? "#C8553D" : "#C8553D";
    } else {
      const str = t < c.swap || inW(t, c.swap + 0.42, c.phUp - 0.1) || t >= c.shop2 - 0.4;
      const hx = isM ? 0 : hs.headX || 0;
      if (str) { up1 = 1; HL = [56 + hx + 4 * sin(t * 6), 314 + 14 * sin(t * 4.6)]; tl = [HL, -56 + 6 * sin(t * 4.6), 1]; }
      else { HL = [96, 470]; tl = [HL, 0, 0]; }
      HR = [B[0] + 6, B[1] + 112];
      if (t >= c.phUp - 0.1 && t < c.shop2 - 0.4) { HL = [A[0] - 6, A[1] + 110]; tl = [HL, 0, 0]; }
    }
    drawArm("kL", A, HL, up1, { sleeve: -0.75, reach: 150, need: up1 ? 96 : 118, off: inW(t, c.swap - 0.22, c.swap + 0.42) }); drawArm("kR", B, HR, 1, { sleeve: -0.75, reach: 150 });
    { const h = inW(t, c.swap - 0.22, c.swap + 0.42) ? "0" : "1"; ["sk", "sl"].forEach((q) => byId("kL").querySelector("." + q).setAttribute("opacity", h)); }
    setO("sheetG", sheet ? 1 : 0); if (sheet) { setA("sheet", "d", sheetD(sheet[0], sheet[1], sheet[2], sheet[3], sheet[4], t)); setA("sheet", "fill", col); const xm = (sheet[0] + sheet[1]) / 2, w = (sheet[1] - sheet[0]) / 4; setA("sheetF", "d", `M${f1(xm - w)} ${f1(sheet[2] + 34)} Q${f1(xm - w - 8)} ${f1((sheet[2] + sheet[3]) / 2)} ${f1(xm - w + 4)} ${f1(sheet[3] - 24)} M${f1(xm + w)} ${f1(sheet[2] + 34)} Q${f1(xm + w + 8)} ${f1((sheet[2] + sheet[3]) / 2)} ${f1(xm + w - 4)} ${f1(sheet[3] - 24)}`); }
    tool("kTl", tl ? [tl[0][0] - 14, tl[0][1] - 18] : [0, 0], tl ? tl[1] : 0, tl ? tl[2] : 0);
    const hq = (t - c.snap) / 0.7; setO("hairs", hq > 0 && hq < 1 ? 1 : 0); if (hq > 0 && hq < 1) for (let i = 0; i < 12; i++) { const a = -2.9 + i * 0.24, v = 130 + (i * 37) % 70; setT(`hr${i}`, `translate(${f1(KX + v * Math.cos(a) * hq * 1.3)} ${f1(520 + v * sin(a) * hq + 260 * hq * hq)}) rotate(${f1(i * 40 + 300 * hq)})`); }
  }

  /* ---- garage ---- */
  const t2 = c.shut;   // from here: seven days later
  function mAt(t) {   // Mirza, 18, before: towel, on the tyres
    const tk = talkN(t, "l5") + talkN(t, "l8"), o = base(t, 0.9, { sit: SIT, noLegs: 1, noL: 1, noR: 1, mood: "warm", look: 0 });
    if (t < LS("l5")) Object.assign(o, t > W.T.cues.rollUp && t < c.two ? { mood: t < c.fumble - 0.13 ? "joy" : "warm", look: t < c.fumble + 0.27 ? 0 : 7, lookY: t < c.fumble + 0.27 ? 0 : -5, head: t < c.fumble + 0.27 ? -4 + 5 * sin(t * 7) : 7 } : {});
    else if (t < c.ask) { const u = E(c.two + 0.3, c.two + 0.5, t, e3) * (1 - E(c.ask - 0.3, c.ask - 0.1, t, e3)); Object.assign(o, { mood: "joy", look: lerp(9, -10, u), lookY: lerp(-6, -2, u), turn: lerp(0.4, -0.5, u), head: lerp(8, -6, u) + 3 * tk }); }   // "za maturu": a proud look at the suit
    else if (t < c.close) Object.assign(o, { mood: "surprised", look: 9, lookY: -6, turn: 0.4, head: 8 + 3 * tk });
    else if (t < c.bzEnd) Object.assign(o, { mood: "closed", blink: 1, look: 0, head: -2 + (t > c.bz ? 0.8 * sin(t * 80) : 0), turn: 0 });
    else if (t < c.vec) Object.assign(o, { mood: "warm", look: 8, lookY: -5, turn: 0.3, head: 4 });
    else if (t < c.suit) Object.assign(o, { mood: "joy", look: 0, lookY: 0, head: 5 * sin((t - c.vec) * 9) * Math.exp(-(t - c.vec) * 2), bob: 5 * pulse(t, c.vec, 0.3), blink: 0 });
    else Object.assign(o, { mood: "warm", look: -10 * E(c.suit, c.suit + 0.2, t, eo), lookY: -3, turn: -0.45 * E(c.suit, c.suit + 0.25, t, eo), head: -5 });
    return o;
  }
  function mCAt(t) {   // Mirza after seven days: shoes under the door → the door lifts → he walks to the tyres and sits by himself
    const q = E(c.msit, c.msit + 0.72, t, (x) => x * x * (3 - 2 * x)), s = E(c.msit + 0.55, c.msit + 0.82, t, e3), wlk = q > 0 && q < 1, tk = talkN(t, "l12");
    const o = base(t, 0.9, { x: t < c.lift ? lerp(-500, -355, E(c.steps[0] - 0.14, c.steps[2], t, lin)) : lerp(-355, 0, q), y: 0, sit: SIT * s, noLegs: s > 0.5 ? 1 : 0, mood: t < LS("l12") + 0.75 ? "warm" : "joy", look: 7, lookY: 0, turn: 0.35, head: 4 + 3 * tk, noR: 0, armL: wlk ? 16 * sin(t * 12) : 3, armR: wlk ? -16 * sin(t * 12) : -3, legL: wlk ? 18 * sin(t * 12) : inW(t, c.steps[0] - 0.14, c.steps[2]) ? 16 * sin(t * 14) : 0, legR: wlk ? -18 * sin(t * 12) : inW(t, c.steps[0] - 0.14, c.steps[2]) ? -16 * sin(t * 14) : 0, bob: wlk ? 5 * Math.abs(sin(t * 12)) : 1.5 * sin(t * 2.2) });
    if (t > c.msit + 0.5) Object.assign(o, { noL: 1, noR: 1 });
    if (t > c.msit + 0.82) Object.assign(o, { turn: 0.2, mood: t < c.take ? "warm" : t < c.take + 0.9 ? "smile" : "warm", look: t < c.take ? 8 : 1, lookY: t < c.take ? -5 : 0, head: t < c.take ? 5 : 1, bob: 1.5 * sin(t * 2.2) + 4 * pulse(t, c.msit + 0.82, 0.2) });
    return o;
  }
  function k16At(t) {
    const tk = talkN(t, "l6") + talkN(t, "l7") + talkN(t, "l9"), jit = 1.3 * sin(t * 31), o = base(t, 1.7, { noL: 1, noR: 1, s: 0.97 });
    if (t < t2) {
      if (t < c.two) Object.assign(o, inW(t, c.fumble, c.catch + 0.06) ? { mood: "terrified", look: -5, lookY: -8, wide: 1.1, blink: 0 } : { mood: "nervous", look: t < c.fumble - 0.23 ? 0 : -8, lookY: 5, headX: jit, head: -3 });
      else if (t < c.close) Object.assign(o, { mood: t < c.ask ? "nervous" : "terrified", look: t < c.ask ? -8 : 0, lookY: t < c.ask ? 5 : 0, headX: jit, sweat: E(c.ask + 0.1, c.close + 0.1, t, lin) });
      else if (t < c.bz) Object.assign(o, { mood: "nervous", look: -5 + 10 * E(LS("l6") + 0.3, LS("l6") + 0.5, t, e3), lookY: 1, head: 3 + 3 * tk, sweat: E(c.close + 0.15, c.stop2, t, lin), wide: 1.06, blink: 0 });
      else if (t < c.bzEnd) Object.assign(o, { mood: "nervous", look: -8, lookY: 6, head: -5 });
      else if (t < c.vec) Object.assign(o, { mood: "scared", look: t < LS("l7") + 0.1 ? -8 : -3, lookY: t < LS("l7") + 0.1 ? 2 : 0, head: 2 + 2 * tk, headY: 3, wide: 1.12, blink: 0, sweat: E(c.hide + 0.3, c.vec, t, lin) });
      else if (t < c.suit) Object.assign(o, { mood: "terrified", look: 0, wide: 1.18, blink: 0, headX: 1.6 * sin(t * 40), headY: 2 });
      else Object.assign(o, { mood: "nervous", look: -10 * E(c.suit, c.suit + 0.2, t, eo), lookY: -2, turn: -0.4 * E(c.suit, c.suit + 0.25, t, eo), head: -4 + 2 * tk, blink: 0 });
      return o;
    }
    /* seven days later: at the door with the broom; he backs off to his place as Mirza walks in */
    const q = E(c.msit - 0.16, c.msit + 0.5, t, e3), jump = c.knocks.reduce((a, k) => a + pulse(t, k, 0.16), 0), w = q > 0 && q < 1;
    Object.assign(o, { x: lerp(-266, 0, q), y: lerp(18, 0, q), legL: w ? 15 * sin(t * 13) : 0, legR: w ? -15 * sin(t * 13) : 0 });
    if (t < c.lift) Object.assign(o, { mood: t < c.steps[0] ? "nervous" : t < c.knocks[0] ? "scared" : "terrified", wide: t < c.steps[0] ? 1 : 1.1, look: t < c.steps[0] ? -4 : -9, lookY: t < c.knocks[0] ? 8 : 2, headY: 4 * E(c.steps[0], c.steps[1], t, eo), turn: -0.35, headX: jit * 0.7, bob: 9 * jump, lean: 3 + 3 * E(c.knocks[0], c.knocks[2], t, eo), blink: t < c.knocks[0] ? o.blink : 0 });
    else if (t < c.msit + 0.5) Object.assign(o, { mood: "terrified", look: -9, lookY: 0, turn: -0.3, lean: 5 * (1 - q), blink: 0 });
    else if (t < c.take - 0.2) Object.assign(o, { mood: t < c.lower + 0.5 ? "stunned" : "hopeful", look: -8, lookY: 4, head: -4, headY: 3 * E(c.lower, c.lower + 0.8, t, e3) });
    else Object.assign(o, { mood: "warm", look: -8, lookY: 4, head: -5 });
    return o;
  }
  function poseGarage(t) {
    const ride = t >= c.ride && t < c.rideEnd, dx = ride ? -rideS(t) : 0; setT("gWall", `translate(${f1(dx)} 0)`); setT("gFloor", `translate(${f1(dx)} 0)`);
    const wk2 = t >= t2 - 0.01, lf = wk2 ? E(c.lift, c.lift + 0.42, t, e3) : 0, kj = wk2 ? c.knocks.reduce((a, k) => a + pulse(t, k, 0.1), 0) : 0;
    setT("gDoor", `translate(${f1(dx + 5 * kj)} ${f1(wk2 ? -16 - 560 * lf : 46)})`);
    setO("suit", wk2 ? 0 : 1); setT("suit", `translate(-150 214) rotate(${f1(1.6 * sin(t * 1.4) + 5 * pulse(t, c.suit, 0.5) + 5 * pulse(t, c.two + 0.4, 0.5))}) scale(1.02)`);
    const ki = c.knocks.findIndex((k) => t >= k && t < k + 0.14); setO("knk", wk2 && ki >= 0 ? 1 : 0); setT("knk", "translate(-355 330)");
    /* Mirza behind the shut door, then inside (one figure: mB while behind / in the doorway, mC once he is past it) */
    const ms = mCAt(t), inside = t > c.msit + 0.02;
    P2.pose(byId("mB"), wk2 && !inside ? ms : { on: false }); P2.pose(byId("mC"), wk2 && inside ? ms : { on: false });
    P2.pose(byId("mA"), wk2 ? { on: false } : mAt(t)); if (!wk2) CAST.stripe("g0", t < c.bz ? 0 : E(c.bz + 0.04, c.bzEnd - 0.1, t, (x) => x));
    setO("gSh", !wk2 || t > c.msit + 0.7 ? 1 : 0); /* his arms while he sits without the towel: they swing in from the walk and land on his knees */
    if (wk2 && t > c.msit + 0.5 && t < c.take + 0.32 && !ride) { const hq = E(c.msit + 0.5, c.msit + 0.86, t, e3); [["mSl", 0, -1], ["mSr", 1, 1]].forEach(([id, sd, k]) => { const s0 = shoulder(0, FY, 1, ms, sd); drawArm(id, s0, [lerp(s0[0] + k * 8, k * 30, hq), lerp(s0[1] + 96, 572, hq)], sd, { sleeve: -0.75, need: lerp(100, 128, hq) }); }); } else { off("mSl"); off("mSr"); }
    /* the towel is laid over him: it opens from the neck down */
    { const a = c.take - 0.14, k = wk2 ? E(a, a + 0.36, t, e3) : 1; setO("towel", k > 0 ? 1 : 0); setT("towel", wk2 && k < 1 ? `translate(0 ${f1((YS + 172) * (1 - lerp(0.12, 1, k)) + 8 * (1 - k))}) scale(${lerp(0.82, 1, k).toFixed(3)} ${lerp(0.12, 1, k).toFixed(3)})` : ""); }
    const cq = E(c.clump, c.clump + 0.22, t, (x) => x * x), P = bez([-14, 286], [-26, 548], cq, 0); setO("clump", !wk2 && t >= c.clump ? 1 : 0); setT("clump", `translate(${f1(P[0] - 26 * sin(cq * PI))} ${f1(P[1])}) rotate(${f1(-40 + 60 * cq)}) scale(1.15)`);
    /* Kenan 16: arms, clipper, broom */
    const ks = k16At(t); P2.pose(byId("k16"), ks);
    const A = shoulder(KX, KY, 0.97, ks, 0), B = shoulder(KX, KY, 0.97, ks, 1); let HL, HR, up1 = 0, tl = [0, 0, 0], br = 0, shake = 4 * sin(t * 37);
    if (!wk2) {
      HR = [B[0] + 2, B[1] + 108];
      if (t < c.close) { const u = clamp((t - c.fumble) / (c.catch - c.fumble)), up = 4 * u * (1 - u), air = u > 0 && u < 1; up1 = 1; HL = [88 + shake * (t > c.ask ? 1.9 : 1), 340 + (t > c.ask ? 6 : 3) * sin(t * 43) + (air ? 26 * sin(u * 18) : 0)]; tl = [air ? [88 - 12 * up, 340 - 92 * up] : HL, -22 + (t > c.ask ? 11 : 5) * sin(t * 37) + (air ? -360 * u : 0), 1]; HR = air ? [B[0] - 60, B[1] + 10 - 40 * up] : [B[0] - 26, B[1] + 74]; }
      else if (t < c.bz - 0.04) { HL = [86 + shake, 394 + 3 * sin(t * 43)]; tl = [HL, -14 + 5 * sin(t * 37), 1]; }
      else if (t < c.bzEnd + 0.02) { const ys = YS + Math.min(56, 110 - 122 * E(c.bz + 0.04, c.bzEnd - 0.1, t, lin)); HL = [58, ys - 8 + 0.8 * sin(t * 95)]; tl = [HL, -78, 2]; }
      else { const q = E(c.bzEnd + 0.02, c.hide + 0.34, t, e3); HL = [lerp(62, A[0] + 34, q), lerp(258, A[1] + 92, q)]; tl = [HL, 20, 1]; HR = [B[0] - 22 * q, B[1] + 92]; }
    } else {
      const dn = E(c.lower, c.lower + 0.7, t, e3), tk = E(c.take - 0.16, c.take + 0.12, t, e3), gone = E(c.broom - 0.3, c.broom, t, (x) => x * x);
      const bx = lerp(KX + ks.x - 34, KX - 58, dn), by = lerp(KY + ks.y - 170, 574, dn), ra = lerp(-16, -2, dn) + 92 * gone, pa = ra * PI / 180, pv = [bx + (ride ? dx : 0), by + 112];
      br = gone > 0 ? [pv[0] + 112 * sin(pa), pv[1] - 112 * Math.cos(pa), ra] : [bx, by, ra];   // he lowers it; it tips over on its bristles and stays on the floor
      up1 = t > c.msit ? 1 : 0; HL = [bx - 2, by - 70 - 44 * dn]; HR = [bx + 6, by - 6 - 50 * dn];
      if (tk > 0) { const go = t < c.ride - 0.1 ? 0 : 1, H2 = [56 + 4 * sin(t * 6), 314 + 14 * sin(t * 4.6)]; HL = [lerp(HL[0], H2[0], tk * tk * tk) + 12 * sin(tk * PI), lerp(HL[1], H2[1], eo(tk))]; HR = [lerp(HR[0], B[0] + 4, tk), lerp(HR[1], B[1] + 108, tk)]; up1 = tk > 0.5 ? 1 : 0; tl = [HL, -56 + 6 * sin(t * 4.6), tk > 0.6 ? 1 : 0]; }
    }
    const hid = !wk2 && t > c.hide + 0.16; if (hid) { const j = 3 * sin(t * 37); drawArm("gLb", A, [A[0] + 4 + j, A[1] + 98], 0, { sleeve: -0.75, reach: 150 }); setO("gTb", 1); setT("gTb", `translate(${f1(A[0] - 16 + j)} ${f1(A[1] + 92)}) rotate(-62)`); } else { off("gLb"); setO("gTb", 0); }
    drawArm("gL", A, HL, up1, { sleeve: -0.75, reach: 150, need: up1 ? 92 : 118, off: hid }); drawArm("gR", B, HR, 1, { sleeve: -0.75, reach: 150, off: !wk2 && t > c.hide + 0.2 && t < c.mat ? 0 : 0 });
    if (tl[2] === 2) { tool("gTl", [tl[0][0] - 16, tl[0][1] + 6], tl[1]); } else if (hid) tool("gTl", [0, 0], 0, 0); else tool("gTl", tl[2] ? [tl[0][0] - 12, tl[0][1] - 18] : [0, 0], tl[1], tl[2] ? 1 : 0);
    setO("gBroom", br ? 1 : 0); if (br) setT("gBroom", `translate(${f1(br[0])} ${f1(br[1])}) rotate(${f1(br[2])})`);
    const bz = !wk2 && inW(t, c.bz, c.bzEnd - 0.06); setO("gBz", bz ? 1 : 0); if (bz) setT("gBz", `translate(${f1(-84 + 2 * sin(t * 80))} ${f1(HL[1] - 12)}) scale(.62)`);
    off("mTh");
  }

  /* ---- matura: poses freeze in the photo ---- */
  function poseMatura(tt) {
    const t = Math.min(tt, c.photo + 0.02), lg = E(c.capOff + 0.1, c.capOff + 0.34, t, eo), fl = t >= c.flash;
    const cp = E(c.capOff - 0.1, c.capOff + 0.24, t, e3), ms = base(t, 0.9, { mood: t < c.capOff ? "warm" : "joy", noR: 1, look: 0, lookY: 0, head: 3 * sin(t * 2), armL: 3, blink: 0 });
    P2.pose(byId("mS"), ms); CAST.stripe("ms", 1); CAST.cap("ms", cp * 0.6, 160);
    { const H = headC(0, MY, ms), s0 = shoulder(0, MY, 1, ms, 1), up = E(c.mat + 0.5, c.capOff - 0.14, t, e3); drawArm("mCap", s0, [lerp(s0[0] + 6, H[0] + 62 + 22 * cp, up), lerp(s0[1] + 100, H[1] - 26 - 66 * cp, up)], 1, { sleeve: 0.82, reach: 196, need: 150 }); }
    for (let k = 0; k < 11; k++) { const back = k < 6, x = back ? (BR.indexOf(k) - 3) * 92 : (FR.indexOf(k) - 2) * 96, dir = x > 0 ? -1 : x < 0 ? 1 : 0, near = 0.05 * Math.abs(x) / 92, q = E(c.capOff + 0.06 + near, c.capOff + 0.26 + near, t, eo), hh = fl ? 1 : 0;
      P2.pose(byId(`c${k}`), base(t, k * 0.7, { mood: q < 0.5 ? (k % 3 ? "warm" : "joy") : hh ? "laugh" : k % 2 ? "shock" : "laugh", look: 10 * dir * q, lookY: (back ? -2 : -9) * q, turn: 0.6 * dir * q, head: 9 * dir * q + (q ? 3 * sin(t * 21 + k) * (0.4 + hh) : 1.5 * sin(t * 1.7 + k)), bob: 1.5 * sin(t * 2 + k) + (q ? 3.5 * Math.abs(sin(t * 17 + k)) : 0), blink: q ? 0 : blink(t, k * 0.31), armL: 3, armR: -3, headY: !dir && !back ? -5 * q : 0 })); }
  }
  function poseRoom(t) {
    const [a, b] = edges(t), dx = a + RD.RW / 2 - SEAT.x; setT("rWall", `translate(${f1(dx)} 0)`); setT("rFloor", `translate(${f1(dx)} 0)`); setT("rPost", `translate(${f1(a)} 0)`);
    P2.pose(byId("m23"), base(t, 0.9, { sit: SIT, noLegs: 1, noL: 1, noR: 1, mood: "warm", look: 1 }));
    const ks = base(t, 2.1, { noL: 1, noR: 1, s: 0.985, mood: "warm", look: -8, lookY: 4, head: -5 }); P2.pose(byId("k21"), ks);
    const A = shoulder(KX, KY, 0.985, ks, 0), B = shoulder(KX, KY, 0.985, ks, 1), HL = [56 + 4 * sin(t * 6), 314 + 14 * sin(t * 4.6)];
    drawArm("rL", A, HL, 1, { sleeve: 0.5, reach: 150, need: 96 }); drawArm("rR", B, [B[0] + 5, B[1] + 110], 1, { sleeve: 0.7, reach: 150 }); tool("rTl", [HL[0] - 14, HL[1] - 18], -56 + 6 * sin(t * 4.6));
  }
  function mKAt(t) {
    const h = E(c.hand, c.hand + 0.3, t, e3), o = base(t, 0.9, { noLegs: 1, noR: 1, noL: 1, mood: t < c.forYou ? "warm" : t < c.hand ? "surprised" : "joy", look: 8, lookY: 9, head: 5, turn: 0.2 });
    if (t >= c.forYou && t < c.hand) Object.assign(o, { bob: o.bob + 4 * pulse(t, c.forYou, 0.3), head: 6 + 2 * talkN(t, "l18") });
    if (h > 0) Object.assign(o, { look: lerp(8, 0, h), lookY: lerp(9, 0, h), head: lerp(5, -7, h) + 2 * sin(t * 5), mood: "joy" });
    if (t > c.hand + 0.9) Object.assign(o, { mood: "smirk" });
    return o;
  }
  function poseCafe(t) {
    const o = mKAt(t); P2.pose(byId("mK"), o); const s0 = shoulder(CX, 560, 1, o, 1), H = headC(CX, 560, o), q = E(c.hand, c.hand + 0.3, t, e3);
    drawArm("mH", s0, [lerp(s0[0] + 18, H[0] + 20 + 12 * sin(t * 7) * q, q), lerp(s0[1] + 104, H[1] - 64, q)], 1, { sleeve: 0.72, reach: 200, need: 222 });
    [0, 1].forEach((i) => { const u = ((t * 0.5 + i * 0.5) % 1 + 1) % 1; setT(`stm${i}`, `translate(0 ${f1(-26 * u)})`); setO(`stm${i}`, 0.8 * sin(u * PI)); });
  }

  /* ================= bubbles: in-scene dialogue only ================= */
  const hd = (fn, x, y, s = 1) => (t) => { const p = fn(t), q = headC(x, y, p, p.s || s); return { Zl: 1000, x: q[0], y: q[1] - 66 * (p.s || s) }; };
  const heads = { haris: hd(harAt, 0, FY), kenan: hd(kenAt, KX, KY), novi: hd(novAt, 0, FY), kid: hd(k16At, KX, KY), m18: (t) => { const p = t < t2 ? mAt(t) : mCAt(t), q = headC(0, FY, p); return { Zl: 1000, x: q[0], y: q[1] - (t < t2 ? 92 : 64) }; }, mirza: (t) => { const q = headC(CX, 560, mKAt(t)); return { Zl: 1000, x: q[0] + 92, y: q[1] + 34 }; }, foto: () => ({ Zl: 1000, x: 0, y: 2000 }) };
  const B = (id, who, lines, o = {}) => Object.assign({ who, a: LS(id) - 0.02, b: LE(id) + 0.04, lines, fx: 1 }, o);
  const w5 = c.ask, w12 = c.msit + 0.08;
  const bubbles = [
    B("l1", "haris", ["Brate, onaj", "nije platio!"]), B("l2", "kenan", ["Platio je."], { b: c.stop1 - 0.02, at: c.stop1 - 0.1 }), B("l2", "kenan", ["2016."], { a: c.stop1 - 0.02, at: LE("l2") - 0.1 }),
    B("l3", "haris", ["Kakve 2016.?!"], { follow: 1, at: LE("l3") - 0.1, b: c.rollDn + 0.2 }),
    B("l5", "m18", ["Sredi me", "za maturu."], { b: w5, at: w5 - 0.2 }), B("l5", "m18", ["Radio si", "ovo prije?"], { a: w5, at: w5 + 0.4 }), B("l6", "kid", ["Milion puta."], { at: LE("l6") - 0.2 }),
    B("l7", "kid", ["A kad ti je", "matura?"], { at: LE("l7") - 0.3 }), B("l8", "m18", ["Večeras."], { at: LE("l8") }), B("l9", "kid", ["Imaš li kapu?"], { at: LE("l9") - 0.2, b: c.mat - 0.12 }),
    B("l10", "foto", ["Zadnji red,", "skini kapu!"], { top: 1270, b: c.flash }),
    B("l12", "m18", ["Može opet?"], { b: w12, at: w12 - 0.1 }), B("l12", "m18", ["Gore ne", "može biti."], { a: w12, at: w12 }),
    B("l15", "haris", ["I svaki put to", "objašnjavaš?"], { cx: 372, at: LS("l15") + 0.7 }), B("l16", "kenan", ["Od danas ne."], { b: c.phUp, at: LS("l16") + 0.2 }),
    { who: "mirza", a: c.pull + 0.26, b: LE("l18") + 0.1, lines: ["I zaslužio sam."], top: 200, cx: 752 },
    B("l19", "novi", ["Brate, onaj", "nije platio!"], { b: c.turn3 + 0.1 }), B("l20", "haris", ["Platio je."], { b: c.stop3 - 0.02, at: c.stop3 - 0.1 }), B("l20", "haris", ["2016."], { a: c.stop3 - 0.02, at: LE("l20") - 0.1, b: LE("l20") + 0.3 }),
  ];
  return {
    sets: [["garage", {}], ["room", {}], ["shop", {}], ["cafe", {}], ["matura", {}]], shot, bubbles, heads,
    pose: { shop: poseShop, garage: poseGarage, matura: poseMatura, room: poseRoom, cafe: poseCafe },
    sharp: [[swG, c.two], [c.steps[2], c.steps[2] + 0.7], [c.swap, c.swap + 0.7], [c.pan, c.pan + 0.45], [c.hsit - 0.2, c.hsit + 0.4], [c.two - 0.1, c.mat - 0.2], [c.capOff - 0.2, c.shut + 0.4], [c.msit - 0.2, c.msit + 0.8], [c.phUp - 0.1, c.phUp + 0.5], [c.turn3 - 0.05, c.turn3 + 0.5]],
  };
};
