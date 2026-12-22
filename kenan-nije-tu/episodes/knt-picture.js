/* episodes/knt-picture.js: the picture, a pure function of t. Sets: street (shop + houses across), studio, cross, goal. The hair: lib/kosa.js on screen-space canvases between the layers. */
window.Z.picture = function (W) {
  const { c, LS, LE, E, e3, eo, lin, lerp, clamp, inW, f1, blink, rect, circ, ell, path, line, txt, svgAt, setA, setT, setO, byId, INK, GOLD, CHROME, CHROME2, zArm, drawArm, shoulder, S, cam, mixC } = W;
  const L = CAST.LOOK, FY = 640, PI = Math.PI, sin = Math.sin, abs = Math.abs, T = W.T.lines, wd = (id, n) => T[id].words[n];
  const g = (id, b, ex = "") => `<g id="${id}" ${ex}>${b}</g>`, bell = (x, s) => Math.exp(-(x * x) / (s * s)), pulse = (t, a, d) => (t > a && t < a + d ? sin((t - a) / d * PI) : 0);
  const talk = (t, ...ids) => ids.reduce((s, id) => s + (t > LS(id) && t < LE(id) ? sin((t - LS(id)) * 13) : 0), 0);
  const headC = (x, y, st) => { const a = (st.lean || 0) * PI / 180, dy = 106 - 300; return [x + (st.x || 0) - dy * sin(a) + (st.headX || 0), y + (st.y || 0) + 300 - 432 + dy * Math.cos(a) - (st.bob || 0) + (st.headY || 0)]; };
  const cv = (id, on) => ({ Z: 1000, scr: 1, on, html: `<canvas id="${id}" width="1080" height="1920" style="position:absolute;left:0;top:0"></canvas>` });
  const ctx = (id) => { const e = byId(id), q = e.getContext("2d"); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, 1080, 1920); return q; };
  const P = (C, Z, x, y) => { const k = 1000 / (Z - C.z); return [540 + k * (x - C.x), 960 + k * (y - C.y), k]; };

  /* ================= props ================= */
  /* cars: side view, the wheels stand on y 0, x 0 = the middle */
  const wheel = (x, r) => circ(x, -r, r, "#1B1D20") + circ(x, -r, r * 0.62, "#C3C8CC") + circ(x, -r, r * 0.22, "#6E767C");
  const golf = (col) => `${ell(0, 0, 190, 9, "rgba(20,30,40,.22)")}<path d="M-178 -34 L-176 -84 Q-172 -96 -158 -98 L-128 -156 Q-122 -166 -108 -166 L46 -166 Q58 -166 66 -157 L104 -100 L164 -92 Q178 -89 179 -74 L180 -34 Q180 -28 172 -28 L-170 -28 Q-178 -28 -178 -34Z" fill="${col}"/><path d="M-146 -102 L-120 -150 Q-117 -155 -110 -155 L-74 -155 L-74 -102Z M-62 -102 V-155 H40 Q48 -155 53 -149 L84 -102Z" fill="#26323E"/><path d="M-20 -155 L-44 -102 M30 -155 L6 -102" stroke="rgba(255,255,255,.22)" stroke-width="9"/><path d="M-68 -166 V-32 M22 -100 V-34" stroke="rgba(0,0,0,.2)" stroke-width="3"/><rect x="-184" y="-52" width="368" height="15" rx="7" fill="#23272C"/><rect x="0" y="-92" width="18" height="5" rx="2.5" fill="#23272C"/>${circ(170, -72, 11, "#FFF3C9")}${rect(-180, -82, 9, 20, "#C8343B", 3)}${rect(-178, -110, 0, 0, col)}${wheel(-108, 31)}${wheel(112, 31)}`;
  const audi = (col) => `${ell(0, 0, 214, 9, "rgba(20,30,40,.22)")}<path d="M-206 -40 Q-206 -84 -170 -92 L-120 -100 Q-82 -146 -44 -150 L52 -150 Q84 -148 116 -100 L180 -92 Q204 -84 206 -56 L206 -36 Q206 -28 196 -28 L-196 -28 Q-206 -28 -206 -40Z" fill="${col}"/><path d="M-104 -102 Q-72 -138 -42 -140 L-8 -140 L-8 -102Z M4 -102 V-140 H48 Q72 -138 98 -102Z" fill="#1F2933"/><path d="M-204 -62 H204" stroke="rgba(0,0,0,.16)" stroke-width="4"/><path d="M-2 -146 V-34" stroke="rgba(0,0,0,.18)" stroke-width="3"/>${path("M-206 -70 L-176 -82 L-168 -72 L-204 -60Z", "#EAF6FF")}${rect(196, -80, 9, 16, "#C8343B", 3)}<g fill="none" stroke="#EDF1F4" stroke-width="2.6">${[0, 1, 2, 3].map((i) => `<circle cx="${-196 + i * 8}" cy="-48" r="6"/>`).join("")}</g>${wheel(-128, 33)}${wheel(130, 33)}`;
  const cup = `<path d="M-13 -20 H13 L10 18 H-10Z" fill="#F4F1E8"/><path d="M-12 -8 H12 L10.6 8 H-10.6Z" fill="#8E6A45"/><rect x="-15" y="-26" width="30" height="8" rx="3" fill="#2B2C30"/>`;
  const trimmer = `${rect(-15, -16, 30, 70, "#2B3036", 11)}${rect(-4, 10, 8, 18, "#C8343B", 4)}<path d="M-17 -14 H17 L14 -32 H-14Z" fill="${CHROME}"/><path d="M-12 -32 v-8 M-6 -32 v-8 M0 -32 v-8 M6 -32 v-8 M12 -32 v-8" stroke="${CHROME2}" stroke-width="3.5" stroke-linecap="round"/>`;
  const scis = `<g><path d="M-3 12 L-6 -46 Q-1 -52 3 -44 L5 8Z" fill="${CHROME}" stroke="#7C868C" stroke-width="1.6" transform="rotate(12)"/><path d="M3 12 L6 -46 Q1 -52 -3 -44 L-5 8Z" fill="${CHROME}" stroke="#7C868C" stroke-width="1.6" transform="rotate(-12)"/><circle cx="12" cy="24" r="9" fill="none" stroke="#C8343B" stroke-width="6"/><circle cx="-12" cy="24" r="9" fill="none" stroke="#C8343B" stroke-width="6"/></g>`;
  const phoneS = rect(-15, -44, 30, 58, "#141414", 6) + rect(-12, -41, 24, 52, "#3a3a3e", 4);
  /* a hand shooting up: palm to us, fingers spread; the wrist at 0 0 */
  const handUp = (sl, sk) => `<path d="M0 210 V8" stroke="${sl}" stroke-width="34" stroke-linecap="butt"/><rect x="-19" y="6" width="38" height="12" rx="5" fill="rgba(0,0,0,.18)"/><path d="M0 6 V-14" stroke="${sk}" stroke-width="22"/><path d="M-9 -30 L-15 -58 M-3 -34 L-4 -66 M6 -33 L9 -63 M13 -28 L21 -52 M-12 -18 L-27 -34" stroke="${sk}" stroke-width="9.5" stroke-linecap="round"/><path d="M-15 -14 Q-17 -38 0 -39 Q18 -38 16 -14 Q12 -2 0 -2 Q-12 -2 -15 -14Z" fill="${sk}"/><path d="M-7 -18 Q0 -24 9 -20" stroke="rgba(0,0,0,.14)" stroke-width="3" fill="none" stroke-linecap="round"/>`;

  /* ================= the street ================= */
  const WX = [150, 372, 620, 842], WY = [34, 188], WWD = 104;   // the four windows that burst open
  const win = (x, y, w, h) => rect(x - w / 2 - 7, y - 7, w + 14, h + 14, "#F6F1E6", 3) + rect(x - w / 2, y, w, h, "#5F7F92", 2) + path(`M${x - w / 2 + 8} ${y + h - 10} L${x + 6} ${y + 6} H${x + 26} L${x - w / 2 + 28} ${y + h - 10}Z`, "rgba(255,255,255,.2)") + rect(x - 2, y, 4, h, "#F6F1E6") + rect(x - w / 2 - 12, y + h + 5, w + 24, 10, "#FFFFFF", 4);
  const house = (x, w, col, top, roof) => { let s = rect(x, top, w, FY - top, col) + rect(x, top, 14, FY - top, "rgba(0,0,0,.06)") + rect(x - 10, top - 26, w + 20, 30, roof, 4) + rect(x - 14, top - 40, w + 28, 22, "#FFFFFF", 11) + rect(x, 232, w, 10, "rgba(0,0,0,.10)"); return s; };
  function houses() {
    let s = house(-640, 430, "#C9B79E", -120, "#8A6E57") + house(-210, 250, "#A9BCC2", -60, "#6E7F88") + house(40, 450, "#E3B98C", -180, "#9B6B4B") + house(490, 460, "#9DB8A2", -130, "#6B8371") + house(950, 420, "#D9A79A", -190, "#94594F") + house(1370, 400, "#C9CDB4", -90, "#7F8468");
    for (const x of [-560, -430, -300, -140, -20, 1040, 1160, 1280, 1460, 1600]) s += win(x, 34, 84, 150);
    for (const x of [150, 262, 372, 620, 731, 842]) s += win(x, -134, 84, 110);
    s += win(262, 48, 60, 120) + win(731, 48, 60, 120);
    /* the other barber, across the street */
    s += rect(560, 300, 330, 340, "#F2ECDD") + rect(560, 288, 330, 52, "#2E5F8A", 5) + txt(725, 326, 34, "#FFFFFF", "FRIZER") + rect(584, 360, 170, 200, "#5C7685", 4) + path("M596 540 L680 372 H712 L628 540Z", "rgba(255,255,255,.16)") + rect(784, 360, 84, 280, "#7A5737", 4) + rect(796, 374, 60, 150, "#6B8796", 3) + rect(906, 330, 22, 120, "#FFFFFF", 9) + [0, 1, 2, 3].map((i) => path(`M906 ${352 + i * 27} l22 -14 v11 l-22 14Z`, i % 2 ? "#2E5F8A" : "#C8343B")).join("") + rect(560, 632, 330, 8, "rgba(0,0,0,.12)");
    s += rect(90, 330, 130, 190, "#7D5B40", 4) + rect(102, 342, 106, 160, "#6B8796", 3) + rect(270, 370, 170, 130, "#6B8796", 4) + rect(260, 500, 190, 12, "#fff", 4) + rect(-160, 360, 150, 170, "#6B8796", 4) + rect(-560, 370, 180, 150, "#6B8796", 4) + rect(1010, 360, 150, 170, "#6B8796", 4) + rect(1220, 350, 100, 290, "#7D5B40", 4);
    WX.forEach((x, i) => { s += rect(x - WWD / 2 - 8, WY[0] - 8, WWD + 16, WY[1] - WY[0] + 16, "#F6F1E6", 3) + rect(x - WWD / 2, WY[0], WWD, WY[1] - WY[0], "#2A2A30") + rect(x - WWD / 2 - 14, WY[1] + 5, WWD + 28, 11, "#FFFFFF", 4) + [-1, 1].map((q) => g(`wn${i}${q < 0 ? "a" : "b"}`, rect(q < 0 ? 0 : -WWD / 2, WY[0], WWD / 2, WY[1] - WY[0], "#F6F1E6", 2) + rect((q < 0 ? 0 : -WWD / 2) + 6, WY[0] + 6, WWD / 2 - 12, WY[1] - WY[0] - 12, "#6F93A6", 2))).join(""); });
    return s;
  }
  const DX = 0, DW = 134, DT = 168;   // the shop door
  function facade() {
    const X0 = -1100, X1 = 196, w = "#2F5D5A", w2 = "#27504D"; let s = "";
    s += rect(X0, -900, DX - DW / 2 - 14 - X0, FY + 900, w) + rect(DX + DW / 2 + 14, -900, X1 - DX - DW / 2 - 14, FY + 900, w) + rect(DX - DW / 2 - 15, -900, DW + 30, DT - 12 + 900, w);
    for (let x = X0; x < X1 - 20; x += 46) s += rect(x, -900, 3, DT - 14 + 900 - 90, "rgba(0,0,0,.08)");
    s += rect(X1 - 16, -900, 16, FY + 900, "#214542") + rect(X0, 596, DX - DW / 2 - 14 - X0, 44, w2) + rect(DX + DW / 2 + 14, 596, X1 - DX - DW / 2 - 14, 44, w2);
    s += rect(X0, 52, X1 - X0, 78, "#17201F") + rect(X0, 40, X1 - X0 + 10, 15, "#FFFFFF", 7) + txt(-10, 106, 44, "#F2EFE6", "BRKO BARBER");
    s += rect(-420, 190, 320, 330, "#F2EFE6", 5) + rect(-408, 202, 296, 306, "#4F6D78", 3) + path("M-390 490 L-230 215 H-180 L-340 490Z", "rgba(255,255,255,.16)") + rect(-430, 520, 340, 14, "#FFFFFF", 6);
    s += rect(DX - DW / 2 - 14, DT - 14, DW + 28, 14, "#F2EFE6") + rect(DX - DW / 2 - 14, DT - 14, 14, FY - DT + 14, "#F2EFE6") + rect(DX + DW / 2, DT - 14, 14, FY - DT + 14, "#F2EFE6");
    return s;
  }
  const inside = rect(DX - DW / 2, DT, DW, FY - DT, "#E9D9BB") + rect(DX - DW / 2, 420, DW, FY - 420, "#C9A27A") + rect(DX - 58, 200, 60, 100, "#BFD5DC", 5) + rect(DX + 14, 230, 46, 10, "#8E6A45", 3) + rect(DX + 20, 200, 12, 30, "#2E7A78", 3) + rect(DX + 38, 206, 12, 24, "#C8343B", 3) + rect(DX - DW / 2, DT, DW, 34, "rgba(255,255,255,.25)");
  const NOTE = [60, 298];
  const door = rect(-DW, 0, DW, FY - DT, "#6E4B33") + rect(-DW + 12, 14, DW - 24, FY - DT - 120, "#3C5560") + path(`M${-DW + 20} 330 L-60 20 H-30 L${-DW + 50} 330Z`, "rgba(255,255,255,.13)") + rect(-DW + 12, FY - DT - 92, DW - 24, 74, "#5E3E26", 4) + rect(-DW + 8, 244, 9, 54, CHROME, 4) + circ(-DW + 12, 316, 5, "#2B2C30");
  const note = `<g transform="rotate(-2.5)">${rect(-66, -56, 132, 116, "rgba(0,0,0,.18)", 2, 'transform="translate(3 4)"')}${rect(-66, -56, 132, 116, "#FFF8D8", 2)}${rect(-22, -66, 44, 18, "rgba(230,220,180,.85)", 1)}<g fill="#1F3E8A" font-family="Plus Jakarta Sans" font-weight="800" font-style="italic" text-anchor="middle" letter-spacing="-.4"><text x="0" y="-22" font-size="22">Vidimo se u</text><text x="0" y="5" font-size="20.5">ponedjeljak.</text><text x="16" y="42" font-size="24">Kenan</text></g><path d="M-14 50 Q18 44 48 49" stroke="#1F3E8A" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
  const snowG = (y, col, edge) => rect(-3000, y, 7000, 2600, col) + rect(-3000, y, 7000, 9, edge);
  const HANDS = [[1330, 120, 0.9, "#7B5AA6", S.a], [1330, 330, 1.0, "#2E7A78", S.b], [1330, 560, 0.95, "#E0A93A", S.a], [1330, 760, 1, "#3F6FB0", S.c], [1330, 960, 0.9, "#B8395A", S.b], [1040, -238, 1, "#3F6FB0", S.a], [1040, -196, 0.92, "#8A4426", S.b], [1040, 200, 0.95, "#2FA36B", S.a], [1040, 262, 1, "#5A6472", S.c], [1040, 350, 1, "#B0483A", S.a], [940, -196, 1, "#C8343B", S.b], [940, 180, 1, "#3F74C4", S.b], [940, 215, 0.9, "#E9E4D8", S.a]];
  for (let i = 0; i < 12; i++) HANDS.push([i % 3 ? 1330 : 940, i % 3 ? -500 + i * 130 : [-250, -215, 250, 330][i / 3], 0.8 + 0.15 * KOSA.h(i), ["#2E7A78", "#D9A53A", "#8C2F45", "#6E8B5B", "#5A6472"][i % 5], [S.a, S.b, S.c][i % 3]]);
  const handsAt = (Zq) => ({ Z: Zq, on: (t) => t > c.hands - 0.1 && t < c.emir, html: svgAt(-600, -400, 2000, 1200, HANDS.map((h, i) => (h[0] === Zq ? g(`hu${i}`, handUp(h[3], h[4])) : "")).join("")) });
  W.SET.street = () => [
    { Z: 5000, html: svgAt(-6000, -4000, 12000, 8000, rect(-9000, -9000, 18000, 18000, "#CFE3EC") + ell(-900, -700, 700, 130, "rgba(255,255,255,.6)") + ell(1500, -1300, 900, 150, "rgba(255,255,255,.6)")) },
    { Z: 1700, html: svgAt(-700, -260, 2500, 920, houses()) },
    { Z: 1690, html: svgAt(-3000, 640, 7000, 2600, snowG(640, "#E3EAEE", "#C7D2D9")) },
    cv("cW", (t) => t > c.win[0] && t < c.cross),
    cv("f3"),
    { Z: 1500, html: svgAt(-3000, 640, 7000, 2600, snowG(640, "#98A1A8", "#D3DCE1") + Array.from({ length: 22 }, (_, i) => rect(-1500 + i * 170, 690, 90, 9, "rgba(255,255,255,.75)", 4)).join("")) },
    { Z: 1300, html: svgAt(300, 400, 560, 280, g("park", golf("#D8CFC0") + rect(-122, -178, 184, 16, "#FFFFFF", 8), `transform="translate(640 648)"`)) },
    handsAt(1330), cv("f2"),
    { Z: 1180, on: (t) => t < c.tv1 + 0.1, html: P2.el("zena", L.zena, 372, FY) + svgAt(200, 300, 400, 400, zArm("zL", "#7B5AA6", S.a, 26) + zArm("zR", "#7B5AA6", S.a, 26) + g("zB", rect(-22, 4, 44, 52, "#E0A93A", 4) + line("M-10 6 Q0 -14 10 6", "#A87C2A", 4)) + g("zB2", rect(-20, 4, 40, 46, "#2E7A78", 4) + line("M-9 6 Q0 -12 9 6", "#1E5553", 4))) },
    { Z: 1100, html: svgAt(-3000, 640, 7000, 2600, snowG(640, "#EDF2F5", "#C2CED6")) },
    { Z: 1040, html: svgAt(-200, 100, 400, 560, inside) },
    { Z: 1040, html: P2.el("ken", L.kenan, DX, FY) },
    { Z: 1040, html: svgAt(-1100, -900, 1400, 1700, facade() + g("door", door)) },
    { Z: 1040, html: svgAt(-300, 100, 600, 600, g("bagK", `<path d="M-46 0 Q-52 -48 -30 -52 H30 Q52 -48 46 0Z" fill="#27408A"/><path d="M-22 -50 Q0 -92 22 -50" stroke="#1B2D63" stroke-width="7" fill="none"/>${rect(-44, -26, 88, 7, "#F2EFE6")}`) + zArm("kL", L.kenan.shirt, L.kenan.skin, 30) + g("trim", trimmer) + zArm("kR", L.kenan.shirt, L.kenan.skin, 30) + Array.from({ length: 8 }, (_, i) => g(`kc${i}`, path("M-34 10 Q-16 -18 14 -12 Q28 -9 36 2 Q18 -3 4 0 Q22 4 28 12 Q8 6 -8 7 Q-22 8 -34 10Z", ["#57301B", "#6E4026", "#A06A41"][i % 3]) + line("M-18 0 Q-3 -9 14 -7", "rgba(255,255,255,.25)", 2.5), `opacity="0"`)).join("")) },
    handsAt(1040), cv("f1"),
    { Z: 1000, html: svgAt(-200, 100, 600, 500, g("noteG", note, `transform="translate(${NOTE[0]} ${NOTE[1]})"`)) },
    { Z: 1000, html: P2.el("din", L.dino, 0, FY) },
    { Z: 1000, html: P2.el("har", L.haris, 0, FY) },
    { Z: 1000, html: P2.el("emi", L.emir, 0, FY) },
    { Z: 1000, html: svgAt(-600, -100, 2000, 900, zArm("dL", L.dino.shirt, S.a, 30) + g("cupD", cup) + zArm("dR", L.dino.shirt, S.a, 30) + zArm("hL", L.haris.shirt, S.b, 30) + zArm("hR", L.haris.shirt, S.b, 30) + zArm("eL", L.emir.shirt, S.a, 30) + g("cupE", cup) + g("phE", phoneS) + zArm("eR", L.emir.shirt, S.a, 30) + g("spl", `<path d="M-60 0 Q-40 -14 0 -10 Q44 -14 62 2 Q30 12 -4 10 Q-44 12 -60 0Z" fill="#7A5230"/><path d="M-20 -6 l16 -16 l12 14Z M18 -2 l20 -10 l4 12Z M-44 0 l10 -12 l12 10Z" fill="#F4F1E8"/>`)) },
    handsAt(940), cv("f0"), cv("lens", (t) => t > c.lens && t < c.cross),
  ];

  /* ================= the studio ================= */
  const PN = { x: 34, y: 96, w: 196, h: 236 };
  W.SET.studio = () => [
    { Z: 1000, html: svgAt(-900, -900, 1800, 2000, rect(-900, -900, 1800, 2000, "#1E3350") + [0, 1, 2, 3, 4, 5, 6].map((i) => rect(-900, -120 + i * 92, 1800, 3, "rgba(255,255,255,.07)")).join("") + [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((i) => rect(i * 92, -900, 3, 2000, "rgba(255,255,255,.07)")).join("") + circ(-70, 190, 190, "rgba(120,170,220,.16)") + circ(-70, 190, 130, "rgba(120,170,220,.16)") + rect(PN.x - 9, PN.y - 9, PN.w + 18, PN.h + 18, "#0F1B2C", 12) + rect(PN.x, PN.y, PN.w, PN.h, "#27486F", 6)) },
    { Z: 1000, on: (t) => t < c.tv5, html: `<div style="position:absolute;left:${PN.x}px;top:${PN.y}px;width:${PN.w}px;height:${PN.h}px;overflow:hidden;border-radius:6px;background:#D9E6E2"><svg width="200" height="240" style="position:absolute">${rect(0, 0, 200, 240, "#CFDCD6")}${rect(12, 14, 60, 80, "#F4F7F5", 4)}${rect(150, 30, 34, 60, "#B9C9C2", 4)}</svg><div style="position:absolute;left:20px;top:10px">${P2.el("ska", L.skare, 80, 440)}</div><svg id="skS" width="300" height="300" style="position:absolute;left:0;top:0;overflow:visible">${g("skF", path("M-20 3 Q-23 -12 -7 -13 Q3 -20 13 -10 Q25 -7 20 7 Q8 15 -5 10 Q-17 13 -20 3Z", "#3A2212"))}${g("skSc", scis)}${zArm("skR", L.skare.shirt, S.b, 30)}</svg></div>` },
    { Z: 1000, html: P2.el("tvp", L.tv, -72, 650) },
    { Z: 1000, html: svgAt(-300, 200, 700, 600, g("tvAr", zArm("tL", L.tv.shirt, S.a, 30) + zArm("tR", L.tv.shirt, S.a, 30))) },
    cv("fs", (t) => t >= c.tv5),
    { Z: 1000, html: svgAt(-900, 440, 1800, 900, rect(-900, 478, 1800, 26, "#E9EEF3", 6) + rect(-900, 500, 1800, 700, "#2C4870") + rect(-900, 500, 1800, 10, "rgba(0,0,0,.18)") + rect(-154, 526, 196, 84, "#C8343B", 10) + txt(-56, 588, 58, "#FFFFFF", `<tspan id="dan">DAN 1</tspan>`) ) },
    { Z: 1000, html: svgAt(-300, 300, 700, 400, g("mic", line("M0 60 Q-4 20 0 -20", "#2B2C30", 8) + rect(-13, -62, 26, 46, "#3B3F45", 13) + rect(-13, -36, 26, 8, "#C8343B")) + g("pap", rect(-44, -10, 88, 13, "#FFFFFF", 2) + rect(-40, -15, 84, 7, "#EEF1F4", 2) + rect(-46, -4, 88, 8, "#F8FAFB", 2)) + zArm("tH", L.tv.shirt, S.a, 32)) },
    cv("fsF", (t) => t >= c.tv5),
  ];

  /* ================= the crossroads ================= */
  W.SET.cross = () => [
    { Z: 5000, html: svgAt(-6000, -4000, 12000, 8000, rect(-9000, -9000, 18000, 18000, "#CFE3EC")) },
    { Z: 1800, html: svgAt(-1300, -400, 2900, 1100, house(-1200, 420, "#C9CDB4", -120, "#7F8468") + house(-780, 460, "#D9A79A", -200, "#94594F") + house(-320, 260, "#A9BCC2", -40, "#6E7F88") + house(-60, 440, "#E6C78F", -160, "#9B7A4B") + house(380, 420, "#9DB8A2", -90, "#6B8371") + house(800, 460, "#C9B79E", -170, "#8A6E57") + [-1100, -960, -680, -540, -400, -250, -120, 30, 170, 300, 460, 610, 740, 880, 1040, 1180].map((x) => win(x, 30, 80, 140) + win(x, 300, 80, 130)).join("")) },
    cv("x3"),
    { Z: 1300, html: svgAt(-1700, 300, 3400, 400, g("golfG", golf("#C8343B") + `<path d="M-190 -34 h-14" stroke="#555" stroke-width="7"/>`) + g("smoke", [0, 1, 2, 3].map((i) => circ(0, 0, 20, "rgba(90,95,100,.38)", `id="sm${i}"`)).join(""))) },
    { Z: 1170, html: svgAt(-1700, 300, 3400, 400, g("audiG", audi("#B9C2CA"))) },
    cv("x2"),
    { Z: 1000, html: P2.el("cop", L.cop, 0, FY) },
    { Z: 1000, html: svgAt(-300, 0, 600, 700, `<path d="M36 208 Q0 196 -36 208 L-46 330 H46Z" fill="none"/>` + g("vest", `<path d="M-44 214 L-22 210 L-12 306 H-46Z M44 214 L22 210 L12 306 H46Z" fill="#D8F03A"/><path d="M-45 262 L-16 262 M45 262 L16 262" stroke="#EEF3F6" stroke-width="11"/>`, `transform="translate(0 ${FY - 432})"`) + zArm("pL", L.cop.shirt, S.a, 32) + zArm("pR", L.cop.shirt, S.a, 32) + g("dlan", `<path d="M-11 -8 L-16 -34 M-4 -10 L-5 -42 M5 -10 L7 -40 M12 -7 L19 -30 M-12 2 L-26 -12" stroke="${S.a}" stroke-width="9" stroke-linecap="round"/>${circ(0, 0, 17, S.a)}`)) },
    cv("x1"), cv("lens2", (t) => t < c.cross + 0.6),
  ];

  /* ================= the goalmouth ================= */
  const ball = (r) => `${circ(0, 0, r, "#FBFBF8")}${path(`M0 ${-r * 0.38} L${r * 0.36} ${-r * 0.12} L${r * 0.22} ${r * 0.31} H${-r * 0.22} L${-r * 0.36} ${-r * 0.12}Z`, INK)}${[0, 72, 144, 216, 288].map((a) => `<path d="M${-r * 0.2} ${-r * 0.97} L0 ${-r * 0.68} L${r * 0.2} ${-r * 0.97} Q0 ${-r * 1.04} ${-r * 0.2} ${-r * 0.97}Z M0 ${-r * 0.7} V${-r * 0.36}" fill="${INK}" stroke="${INK}" stroke-width="${r * 0.05}" transform="rotate(${a})"/>`).join("")}<circle r="${r - 1}" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="2"/>`;
  W.SET.goal = () => {
    let crowd = rect(-1400, -900, 2800, 1400, "#54708A"); for (let r = 0; r < 15; r++) for (let i = -22; i < 23; i++) { const h = KOSA.h(r * 50 + i + 900), x = i * 58 + (r % 2) * 29, y = -200 + r * 46; crowd += rect(x - 21, y + 16, 42, 40, ["#B0483A", "#E9E4D8", "#3F6FB0", "#C9A24A", "#2E7A78"][Math.floor(h * 5)], 12) + circ(x, y, 17, [S.a, S.b, S.c][Math.floor(h * 17) % 3]) + `<path d="M${x - 18} ${y + 10} Q${x - 22} ${y - 20} ${x} ${y - 21} Q${x + 22} ${y - 20} ${x + 18} ${y + 10} Q${x + 12} ${y - 6} ${x} ${y - 5} Q${x - 12} ${y - 6} ${x - 18} ${y + 10}Z" fill="${["#2A1D15", "#5B3A22", "#8A5A30"][Math.floor(h * 29) % 3]}"/>`; }
    let net = ""; for (let i = -17; i <= 17; i++) net += `M${i * 26} 60 V640 `; for (let i = 0; i <= 22; i++) net += `M-442 ${60 + i * 26} H442 `;
    return [
      { Z: 1700, html: svgAt(-1400, -900, 2800, 1500, g("crw", crowd) + rect(-1400, 470, 2800, 170, "#1E3557")) },
      { Z: 1500, html: svgAt(-3000, 600, 6000, 2600, rect(-3000, 600, 6000, 2600, "#5E9B57") + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => rect(-1600 + i * 420, 600, 210, 2600, "rgba(255,255,255,.07)")).join("")) },
      { Z: 1150, html: svgAt(-500, 0, 1000, 700, `<path d="${net}" stroke="rgba(255,255,255,.5)" stroke-width="2.5" fill="none"/>` + rect(-450, 44, 900, 20, "#FFFFFF", 6) + rect(-452, 44, 20, 600, "#FFFFFF", 6) + rect(432, 44, 20, 600, "#FFFFFF", 6)) },
      cv("g2"),
      { Z: 1000, html: P2.el("gol", L.gol, 0, FY) },
      { Z: 1000, html: svgAt(-500, 0, 1000, 700, zArm("gL", L.gol.shirt, "#F2EFE6", 32) + zArm("gR", L.gol.shirt, "#F2EFE6", 32) + ["a", "b"].map((q) => g(`gv${q}`, `<path d="M-10 -8 L-15 -30 M-3 -10 L-4 -36 M6 -10 L8 -34 M12 -6 L19 -24 M-12 2 L-24 -8" stroke="#E7A93A" stroke-width="12" stroke-linecap="round"/>${circ(0, 0, 19, "#E7A93A")}`)).join("")) },
      cv("g1"),
      { Z: 1000, html: svgAt(-600, -400, 1400, 1300, g("bll", ball(30))) },
    ];
  };

  /* ================= the camera ================= */
  const track = (t, keys) => { let C0 = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [a, C1, d, f] = keys[i]; if (t < a) break; C0 = mixC(C0, C1, E(a, a + d, t, f || e3)); } return C0; };
  const HX2 = 268, DIX2 = 92, BUMP = cam(336, 112, 2.75), DOORC = cam(20, 262, 2.42), EMC = cam(300, 312, 2.3);
  const EX = 420;
  function streetCam(t) {
    if (t < c.tv1) return track(t, [[0, cam(66, 338, 2.3)], [0.05, cam(60, 334, 2.42), LE("l1"), lin], [c.lean, cam(56, 330, 2.52), 0.5], [LS("l3") - 0.1, cam(48, 326, 2.6), 0.5], [LE("l3") - 0.05, cam(66, 330, 2.6), 0.6], [c.slip + 0.05, cam(76, 402, 2.3), 0.45]]);
    if (t < c.cross) return track(t, [[0, cam(190, 332, 2.5)], [c.back, cam(192, 330, 2.6), 1.4, lin], [LS("l7") - 0.12, cam(216, 326, 2.74), 0.45], [c.fall - 0.05, cam(HX2, 322, 4.1), 0.7], [c.puff - 0.1, cam(HX2 + 4, 330, 4.0), 0.5], [c.pull, cam(344, 306, 1.9), 1.45, e3], [c.win[3] + 0.4, cam(340, 304, 2.0), 1.2, lin]]);
    if (t < c.door) return track(t, [[0, BUMP], [c.bump, cam(336, 112, 2.9), 2.2, lin]]);
    if (t < c.emir) return track(t, [[0, cam(8, 268, 2.36)], [c.door, cam(8, 268, 2.5), 2.0, lin], [LS("l16") - 0.08, cam(2, 292, 2.78), 0.4], [c.hands - 0.04, cam(28, 212, 1.72), 0.34], [c.up, cam(6, 296, 3.1), 0.5]]);
    if (t < c.away) { const q = clamp((t - c.ph) / 0.4); return track(t, [[0, cam(400, 300, 2.0)], [c.emir, EMC, 1.2], [LS("l18") - 0.02, cam(306, 300, 2.42), 1.2], [c.drain, cam(316, 332, 2.3), 0.5], [c.t1 - 0.12, cam(352, 340, 2.42), 0.6], [c.ret - 0.02, EMC, 0.6], [LS("l21") - 0.1, cam(376, 296, 2.3), 0.5], [c.sip2 - 0.1, cam(368, 326, 2.6), 0.45]]); }
    return track(t, [[c.away, cam(368, 326, 2.6)], [c.away, cam(330, 316, 2.3), 0.5], [c.close - 0.02, cam(8, 292, 2.5), 0.6], [c.close + 0.8, cam(8, 288, 2.62), 4, lin]]);
  }
  function shot(t) {
    if (inW(t, c.tv1, c.back)) return { s: "studio", C: track(t, [[0, cam(26, 336, 2.5)], [c.tv1, cam(26, 332, 2.62), 1.9, lin], [c.scis - 0.15, cam(50, 312, 2.68), 0.6]]) };
    if (inW(t, c.cross, c.goal)) return { s: "cross", C: track(t, [[0, cam(0, 366, 2.3)], [c.cross, cam(0, 372, 2.5), 0.9], [wd("l10", 2) - 0.05, cam(16, 380, 2.4), 0.5], [c.audi, cam(24, 380, 2.4), 0.6]]) };
    if (inW(t, c.goal, c.tv5)) return { s: "goal", C: track(t, [[0, cam(0, 330, 1.9)], [c.goal, cam(0, 330, 2.2), 0.5, lin], [c.catch, cam(0, 326, 2.75), 0.3, eo], [LS("l12") - 0.1, cam(-14, 322, 2.85), 0.45]]) };
    if (inW(t, c.tv5, c.bump)) return { s: "studio", C: track(t, [[0, cam(-30, 340, 2.4)], [c.tv5, cam(-30, 344, 2.62), 2.6, lin]]) };
    return { s: "street", C: streetCam(t) };
  }

  /* ================= how high the hair is ================= */
  const DRY = 760, CHIN = 368, FULL = 196;
  /* the surface at depth Z: base level (one parameter) + its own slow swell + the partings (Emir's path, the shop door) */
  function level(t, d) {   // d 0 = nearest … 1 = farthest
    if (t < c.cross) return lerp(DRY, CHIN, E(c.rise + d * 0.28, c.riseE + d * 0.05, t, (x) => x * x * (3 - 2 * x)));
    const dr = E(c.drain + (1 - d) * 0.1, c.drainE - d * 0.08, t, (x) => x * x * (3 - 2 * x)) * (1 - E(c.ret + d * 0.1, c.retE + d * 0.04, t, (x) => 1 - Math.pow(1 - x, 2.4)));
    return lerp(FULL, DRY, dr);
  }
  const emX = (t) => (t < c.away ? lerp(800, EX, E(c.emir, c.walk[2] + 0.3, t, (x) => 1 - Math.pow(1 - x, 1.8))) : EX + 560 * E(c.away, c.away + 1.5, t, (x) => Math.pow(x, 1.4)));
  const doorOpen = (t) => (t < c.door ? 0 : t < c.emir ? 1 : t < c.close - 0.1 ? 0 : 1);
  function surf(t, Zq, sd) {
    const d = clamp((Zq - 930) / 700), b = level(t, d), dep = (b < 420 ? 1 : 0.4), dq = doorOpen(t), pe = inW(t, c.emir - 0.02, c.cta + 9) && t > c.emir ? 1 - E(c.away + 0.35, c.close + 0.35, t, e3) : 0, ex = emX(t), grow = t < c.cross ? 1 - E(c.riseE - 0.5, c.riseE, t, lin) : 0;
    const sw = 7 * sin(t * 1.1 + sd * 2);
    return (x) => b + dep * ((11 + 12 * grow) * sin(x * 0.0125 + sd * 2.1 + t * 0.35) + 6 * sin(x * 0.031 + sd * 1.3 - t * 0.5) + sw * 0.4 + 30 * grow * sin(x * 0.007 + sd * 4)) + (b < 500 && t > c.cross && Zq < 990 ? 26 : 0) + (b < 500 ? dq * (Zq < 1100 ? 470 : 40) * Math.min(1, 1.7 * bell(x - DX, Zq < 990 ? 88 : 80)) + pe * (Zq < 1100 ? 420 : 250) * Math.min(1, 1.6 * bell(x - ex - (Zq > 1100 ? 10 : 0), Zq < 990 ? 94 : 84)) : 0);
  }
  /* a person who has gone under: a round hill of his own hair, combed from the crown, with only the nose out */
  function bump(q, C, Zq, o) {
    const [sx, sy, k] = P(C, Zq, o.x, o.y), u = k * (o.s || 1), PL = KOSA.PAL[o.pal]; q.save(); q.translate(sx, sy); q.scale(u, u); q.rotate((o.tilt || 0) * PI / 180);
    q.fillStyle = PL.b; q.beginPath(); q.moveTo(-92, 90); q.bezierCurveTo(-84, 60, -78, 40, -72, 2); q.bezierCurveTo(-66, -70, 66, -70, 72, 2); q.bezierCurveTo(78, 40, 84, 60, 92, 90); q.closePath(); q.fill();
    const N = 17, ord = [...Array(N).keys()].sort((a, b) => abs(b - 8) - abs(a - 8)), f0 = o.face || 0;
    for (const i of ord) { const f = (i - 8) / 8, j = i + (o.seed || 0) * 40, e = f + f0 * 0.35 * (1 - f * f), p = KOSA.bez([e * 14 + f0 * 10, -50], [e * 74, -56 + 10 * abs(f)], [e * 80, 0], [e * 88 + 8 * (KOSA.h(j) - 0.5), 66 + 22 * KOSA.h(j + 3) + 18 * abs(f)]); KOSA.lockC(q, p, KOSA.tip(9.5), PL, i, { W: 18, n: 14, flip: f > 0, shine: [[0.26 + 0.04 * KOSA.h(j), 0.5]] }); }
    if (!o.noNose) { const nx = 26 * f0; q.fillStyle = o.skin; q.beginPath(); q.ellipse(nx, 22, 12, 14, 0, 0, 7); q.fill(); q.fillStyle = "rgba(255,255,255,.35)"; q.beginPath(); q.ellipse(nx - 3, 17, 3.5, 4, 0, 0, 7); q.fill(); q.strokeStyle = "rgba(0,0,0,.16)"; q.lineWidth = 2; q.beginPath(); q.arc(nx, 23, 12, 0.5, 2.6); q.stroke(); }
    q.restore();
  }
  const FL = (id, C, Zq, t, o) => { const q = id === "f2" ? byId(id).getContext("2d") : ctx(id), lv = level(t, clamp((Zq - 930) / 700)); if (lv > DRY - 6) return q; q.setTransform(1, 0, 0, 1, 0, 0); KOSA.flood(q, C, Object.assign({ Z: Zq, surf: surf(t, Zq, o.seed), t, flow: 0 }, o)); return q; };

  /* ================= who does what ================= */
  const base = (t, ph, o) => Object.assign({ bob: 1.2 * sin(t * 1.9 + ph), head: 1.1 * sin(t * 1.1 + ph * 2), blink: blink(t, ph), look: 0, lookY: 0, mood: "calm" }, o);
  const harX = (t) => (t < c.tv1 ? -86 : HX2), dinX = (t) => (t < c.tv1 ? lerp(270, 202, E(c.lean, c.lean + 0.36, t, e3)) : DIX2);
  function harAt(t) {
    const o = base(t, 0.4, { noL: 1, noR: 1, x: harX(t) });
    if (t < c.lean) { const r = pulse(t, 0, 0.7); return Object.assign(o, { mood: "yell2", wide: 1.12, x: harX(t) + 4 * sin(t * 40) * (1 - E(0.4, 0.6, t)), bob: 5 * abs(sin(t * 9)) * (1 - E(0.5, 1.2, t)), head: 5 * sin(t * 8), look: 0, blink: 0 }); }
    if (t < c.turn3) return Object.assign(o, { mood: "worry", look: 8, lookY: 2, head: 5, turn: 0.35 });
    if (t < c.slip - 0.1) return Object.assign(o, { mood: "annoyed", look: 9, lookY: 0, turn: 0.45 * E(c.turn3, c.turn3 + 0.2, t, e3) + 0.1, head: 4 + 2.5 * talk(t, "l3"), blink: 0 });
    if (t < c.tv1) return Object.assign(o, { mood: t > c.smash ? "yell2" : "worry", look: t > c.smash ? 0 : 8, turn: 0.2, wide: 1.12, bob: 9 * pulse(t, c.smash, 0.25), blink: 0 });
    if (t < c.fall) return Object.assign(o, { mood: "calm", look: t < LS("l7") - 0.15 ? -7 : 0, turn: t < LS("l7") - 0.15 ? -0.35 * E(c.back, c.back + 0.3, t) : -0.35 * (1 - E(LS("l7") - 0.15, LS("l7") + 0.1, t)), head: 2 * talk(t, "l7") + (t > LS("l7") ? 0 : -3) });
    return Object.assign(o, { mood: t > c.puff - 0.05 && t < c.puff + 0.24 ? "surprised" : "annoyed", look: 0, lookY: t < c.puff ? -6 * E(c.fall + 0.3, c.fallE, t) : -2, head: 1.6 * talk(t, "l9"), bob: 0, headY: -3 * pulse(t, c.puff, 0.3), blink: 0 });
  }
  function dinAt(t) {
    const o = base(t, 1.7, { noL: 1, noR: 1, x: dinX(t) });
    if (t < c.lean) return Object.assign(o, { mood: "surprised", look: -9, turn: -0.4, head: -3 });
    if (t < c.turn3) return Object.assign(o, { mood: "calm", look: -8, lookY: 3, turn: -0.4, lean: -5 * E(c.lean, c.lean + 0.36, t), head: -5 + 2 * talk(t, "l2") });
    if (t < LS("l4") - 0.1) return Object.assign(o, { mood: "calm", look: -9, lookY: t > LE("l3") ? 4 : -1, turn: -0.4, lean: -5, blink: 0 });
    if (t < c.tv1) return Object.assign(o, { mood: t > c.smash ? "yell2" : "stunned", look: 0, lean: -5 + 5 * E(LS("l4") - 0.1, LS("l4") + 0.1, t), wide: 1.1, blink: 0, bob: 0 });
    return Object.assign(o, { mood: "calm", look: t < LS("l7") - 0.1 ? 8 : t < LS("l7") + 0.9 ? 2 : 6, lookY: t > LS("l7") && t < LS("l7") + 0.9 ? -8 : 0, turn: 0.35, head: t > LS("l7") + 0.85 ? 7 * Math.max(0, sin((t - LS("l7") - 0.85) * 12)) * (1 - E(LE("l7") + 0.1, LE("l7") + 0.4, t)) : 6 * pulse(t, wd("l6", 3) - 0.1, 0.5) + 2 * talk(t, "l6") });
  }
  const fresh = (t) => (t < c.drain ? 1 : t < c.ret ? 1 - E(c.drain, c.drainE, t, e3) : E(c.ret, c.retE - 0.05, t, e3));   // 1 = Emir's fresh cut
  function emAt(t) {
    const walk = t < c.walk[2] + 0.3 || t > c.away, wq = (t - (t > c.away ? c.away : c.emir)) * 7.5, o = base(t, 0.9, { noL: 1, noR: 1, x: emX(t), mood: "cool", look: -6, turn: -0.2 });
    if (walk && t < c.away) return Object.assign(o, { bob: 5 * abs(sin(wq)), legL: 14 * sin(wq), legR: -14 * sin(wq), lean: -2, mood: "warm" });
    if (t > c.away) return Object.assign(o, { bob: 5 * abs(sin(wq)), legL: 14 * sin(wq), legR: -14 * sin(wq), lean: 2, turn: 0.35, look: 6, mood: "smirk" });
    if (inW(t, c.drain, c.ret)) return Object.assign(o, { mood: t < c.t2 ? "calm" : "stunned", look: -7, lookY: 8, turn: -0.3, head: -5 + 1.6 * talk(t, "l19", "l20") });
    if (inW(t, c.sip1 - 0.1, c.sip1 + 0.4) || inW(t, c.sip2 - 0.06, c.sip2 + 0.5)) return Object.assign(o, { mood: "closed", head: -7, turn: 0, blink: 0 });
    return Object.assign(o, { mood: "cool", look: -7, lookY: -5, head: -3 + 2 * talk(t, "l22") });
  }
  function kenAt(t) {
    const o = base(t, 2.2, { noL: 1, noR: 1, mood: "calm", on: t >= c.door && !(t > c.emir + 0.9 && t < c.away + 0.3) });
    if (t < LS("l16") - 0.1) { const q = E(c.open, c.open + 0.45, t, e3); return Object.assign(o, { x: lerp(46, 0, q), mood: t > c.boot - 0.15 ? "flat2" : "calm", look: t < c.boot - 0.1 ? 0 : lerp(0, t < c.boot + 0.4 ? -8 : 7, E(c.boot - 0.1, c.boot + 0.05, t)), lookY: -3, head: t > c.boot - 0.1 ? -3 : 0, bob: 0, blink: inW(t, c.boot + 0.32, c.boot + 0.42) ? 1 : 0 }); }
    if (t < c.hands) return Object.assign(o, { mood: "cool", look: 0, lookY: -2, head: 2 * talk(t, "l16"), lean: 3 * pulse(t, c.bag - 0.2, 0.5) });
    if (t < c.emir) return Object.assign(o, { mood: t > c.clipA - 0.1 ? "cool" : "surprised", look: t > c.up ? 6 : 0, lookY: t > c.up ? -2 : 0, head: t > c.clipA ? 4 : 0, blink: 0 });
    return Object.assign(o, { mood: "cool", look: 7 * sin((t - c.close) * 1.6), lookY: 3, head: 4 * sin((t - c.close) * 1.6) });
  }
  function harHair(t) {
    if (t < c.tv1) return { pal: "haris", seed: 1, fr: 100, sl: 128, v: 11, sw: 0 };
    const q1 = E(c.fall, c.fallE, t, e3), up = E(c.puff, c.puff + 0.16, t, eo), dn = E(c.drop, c.dropE, t, (x) => x * x), bl = up * (1 - dn), long = E(c.drop + 0.1, c.rise + 1.0, t, (x) => x * x);
    return { pal: "haris", seed: 1, fr: f1(lerp(104, 138, q1) + 12 * dn), sl: f1(lerp(150, 168, q1) + 230 * long), v: f1(14 + 3 * q1 + 4 * long), blow: +(bl * (1 - 0.08 * abs(sin((t - c.puff) * 22)) * (t < c.drop ? 1 : 0))).toFixed(3), sw: f1(2.5 * sin(t * 1.4) * q1) };
  }

  /* ================= frames ================= */
  const tool = (id, H, r, on = 1) => { setO(id, on ? 1 : 0); if (on) setT(id, `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(r)})`); };
  const off = (...ids) => ids.forEach((id) => drawArm(id, [0, 0], [0, 0], 0, { off: 1 }));
  function poseStreet(t, C) {
    const post = t > c.cross;
    /* the far houses */
    WX.forEach((x, i) => { const u = post ? 1 : t < c.win[i] ? 0 : 1 + 0.16 * Math.exp(-(t - c.win[i]) * 9) * sin((t - c.win[i]) * 40) - Math.pow(1 - clamp((t - c.win[i]) / 0.09), 2), s = Math.max(0.08, 1 - 0.86 * (inW(t, c.drain + 0.3, c.ret + 0.25) ? 0 : u)); setT(`wn${i}a`, `translate(${x - WWD / 2} 0) scale(${s.toFixed(3)} 1)`); setT(`wn${i}b`, `translate(${x + WWD / 2} 0) scale(${s.toFixed(3)} 1)`); });
    if (inW(t, c.win[0], c.cross)) { const q = ctx("cW"), k = 1000 / (1695 - C.z); q.translate(540 - k * C.x, 960 - k * C.y); q.scale(k, k); WX.forEach((x, i) => { const L1 = (FY - WY[1] + 40) * E(c.win[i] + 0.03, c.win[i] + 0.6, t, (u) => 1 - Math.pow(1 - u, 1.7)); if (t > c.win[i]) { q.save(); q.beginPath(); q.rect(x - WWD / 2, WY[0], WWD, WY[1] - WY[0] + 8); q.clip(); KOSA.fall(q, { x, y: WY[0] + 46 - 20 * E(c.win[i], c.win[i] + 0.3, t), w: WWD * 1.1, len: 240 }, { seed: i + 9, n: 7, t }); q.restore(); KOSA.fall(q, { x, y: WY[1] - 16, w: WWD * 0.98, len: L1 }, { seed: i, n: 13, t, spread: 0.16, sh: 0.1, lens: 1 }); } }); }
    FL("f3", C, 1600, t, { S: 27, seed: 1, dir: -1, shade: 0.2 }); { const q2 = ctx("f2"); if (t > LS("l21") && t < c.cta + 9) for (const [x, sd, pal, r0] of [[250, 7, "plava", 0.16], [372, 6, "crna", 0.05], [520, 8, "dino", 0.24], [650, 9, "tv", 0.1]]) { const r = E(LS("l21") + 0.05 + r0, LS("l21") + 0.4 + r0, t, W.eb), sg = x < 420 ? 0.7 : -0.7; bump(q2, C, 1290, { x, y: FULL - 46 + 130 * (1 - r), pal, seed: sd, skin: S.a, face: lerp(-sg, sg, E(c.rust + r0, c.rust + r0 + 0.3, t)) }); } }
    FL("f2", C, 1290, t, { S: 31, seed: 2, dir: 1, shade: 0.09 });
    const q1 = ctx("f1");
    const q0 = ctx("f0"), up = t > c.cross;
    /* the two bumps: Haris left, Dino right */
    if (up && (t < c.door || (t >= c.emir && t < c.drainE - 0.1) || t > c.ret + 0.2)) {
      const s0 = surf(t, 1025, 3), sc3 = t >= c.emir, rise = sc3 && t > c.ret ? 190 * (1 - E(c.retE - 0.12, c.retE + 0.22, t, eo)) : sc3 && t > c.drain ? 190 * E(c.drain, c.drain + 0.16, t, eo) : 0;
      const cl = E(c.close, c.close + 0.6, t, e3), hx = sc3 ? 208 + 130 * cl : 262, dx = sc3 ? 74 + 120 * cl : 412, y = (x) => (sc3 && t > c.drain ? s0(x) : Math.min(FULL + 14, s0(x))) - 50 + rise + 2 * sin(t * 1.7 + x);
      const look = !sc3 ? [0.55 * E(LS("l14") + 0.4, LS("l14") + 0.7, t) * (1 - E(LS("l15") - 0.12, LS("l15") + 0.06, t)), -0.75] : [lerp(-0.3, 0.8, E(c.turnB, c.turnB + 0.3, t)), t > LS("l21") ? lerp(0, 0.8, E(c.rust, c.rust + 0.3, t)) : 0.1];
      const Q = q1; for (const [x, f, pal, sd, sk, id] of [[dx, look[1], "dino", 2, S.a, "l14"], [hx, look[0], "haris", 1, S.b, sc3 ? (t > c.drain ? "l21" : "l18") : "l15"]]) bump(Q, C, 1000, { x, y: y(x) - 4 * abs(talk(t, id)), pal, seed: sd, skin: sk, face: f, tilt: 2.4 * talk(t, id), s: 1 });
      if (t > LS("l21")) for (const [x, sd, pal, r0] of [[598, 4, "tv", 0.0]]) { const r = E(LS("l21") + 0.1 + r0, LS("l21") + 0.45 + r0, t, W.eb); bump(Q, C, 1000, { x, y: FULL - 40 + 120 * (1 - r), pal, seed: sd, skin: S.a, face: lerp(0.5, -0.8, E(c.rust + r0 + 0.1, c.rust + r0 + 0.4, t)) }); }
    }
    if (inW(t, c.door, c.emir) || t > c.close) for (const [x, sd, pal, f, sk] of t > c.close ? [[-190, 4, "crna", 0.8, S.a]] : [[-190, 1, "haris", 0.8, S.b], [194, 2, "dino", -0.8, S.a]]) bump(q1, C, 1000, { x, y: surf(t, 1025, 3)(x) - 44 + 2 * sin(t * 1.7 + x), pal, seed: sd, skin: sk, face: f });
    if (level(t, 0.13) < DRY - 6) KOSA.flood(q1, C, { Z: 1025, surf: surf(t, 1025, 3), t, S: 34, seed: 3, dir: -1 });
    if (level(t, 0) < DRY - 6) KOSA.flood(q0, C, { Z: 935, surf: surf(t, 935, 5), t, S: 37, seed: 5, dir: 1 });
    /* the lens strand */
    if (inW(t, c.lens, c.cross)) KOSA.fall(ctx("lens"), { x: 540, y: -420, w: 1500, len: 2900 * E(c.lens, c.cross - 0.02, t, (x) => x * x) }, { n: 34, seed: 3, spread: 0.1, lens: 1, wave: 0.03 });
    /* people at the door */
    const A = t < c.cross, hs = harAt(t), ds = dinAt(t), zs = base(t, 2.9, { noL: 1, noR: 1, mood: t < LS("l1") + 0.5 ? "calm" : t > c.smash ? "yell2" : "surprised", look: -8, turn: -0.35, x: lerp(60, 0, E(0, 0.8, t, eo)), legL: 10 * sin(t * 9) * (1 - E(0.5, 0.8, t)), legR: -10 * sin(t * 9) * (1 - E(0.5, 0.8, t)) });
    P2.pose(byId("har"), A ? hs : { on: false }); P2.pose(byId("din"), A ? ds : { on: false });
    if (t < c.tv1) { P2.pose(byId("zena"), zs); const a = shoulder(372, FY, 1, zs, 0), b = shoulder(372, FY, 1, zs, 1), sw = 5 * sin(t * 5) * (1 - E(0.6, 1.6, t)); drawArm("zL", a, [a[0] - 14, a[1] + 104], 0, { sleeve: 0.7 }); drawArm("zR", b, [b[0] + 14, b[1] + 104], 1, { sleeve: 0.7 }); tool("zB", [a[0] - 14, a[1] + 108], sw); tool("zB2", [b[0] + 14, b[1] + 108], -sw); }
    if (A) {
      CAST.hair("har", harHair(t)); CAST.hair("din", t < c.tv1 ? { pal: "dino", seed: 2, fr: 88, sl: 116, v: 7 } : { pal: "dino", seed: 2, fr: 102, sl: 146, v: 12 });
      const a = shoulder(0, FY, 1, hs, 0), b = shoulder(0, FY, 1, hs, 1), hc = headC(0, FY, hs), hang = (p, s) => [p[0] + s * 12, p[1] + 104];
      /* Haris: the rattle, then both hands in his hair */
      if (t < c.tv1) { const u = E(0.5, 0.78, t, e3), rt = 6 * sin(t * 55) * (1 - u), d1 = E(c.slip + 0.1, c.smash + 0.1, t), dn = E(c.turn3 - 0.5, c.turn3 - 0.1, t) * (1 - d1), HL = [hc[0] - 50, hc[1] - 34], HR = [lerp(50 + rt, hc[0] + 50, u), lerp(444, hc[1] - 34, u)];
        const hA = hang(a, -1), hB = hang(b, 1), ho = { sleeve: 0.62, need: 108 + 20 * (1 - dn), reach: 200 }; drawArm("hL", a, [lerp(HL[0], hA[0], dn), lerp(HL[1], hA[1], dn) + 3 * sin(t * 7) * (1 - dn)], 0, ho); drawArm("hR", b, [lerp(HR[0], hB[0], dn), lerp(HR[1], hB[1], dn) - 3 * sin(t * 7) * (1 - dn)], 1, ho); }
      else { drawArm("hL", a, hang(a, -1), 0, { sleeve: 0.62, need: 108 }); drawArm("hR", b, hang(b, 1), 1, { sleeve: 0.62, need: 108 }); }
      /* Dino: the coffee */
      const p = shoulder(0, FY, 1, ds, 0), r = shoulder(0, FY, 1, ds, 1), hc2 = [r[0] - 26, r[1] + 48], sl = E(c.slip, c.slip + 0.12, t);
      const pt = E(LS("l2") - 0.1, LS("l2") + 0.12, t) * (1 - E(LE("l2"), LE("l2") + 0.3, t)); drawArm("dL", p, t < c.tv1 ? [lerp(p[0] - 8, NOTE[0] + 48, pt), lerp(p[1] + 104, NOTE[1] + 40, pt)] : hang(p, -1), 0, { sleeve: 0.62, need: 108 + 14 * pt });
      if (t < c.tv1) { drawArm("dR", r, [hc2[0] + 4 * sl, hc2[1] + 3 * sl], 1, { sleeve: 0.62, need: 118 }); const f = clamp((t - c.slip) / (c.smash - c.slip)); tool("cupD", [hc2[0] + 4 + 8 * f, hc2[1] - 6 + (FY + 14 - hc2[1]) * f * f], 70 * f, t < c.smash); setO("spl", t >= c.smash ? 1 : 0); if (t >= c.smash) { const q = E(c.smash, c.smash + 0.12, t, eo); setT("spl", `translate(${f1(hc2[0] + 12)} ${FY + 18}) scale(${(0.3 + 0.75 * q).toFixed(3)})`); } }
      else { const n = pulse(t, wd("l6", 2) - 0.15, 1.1), q = Math.min(1, n * 1.6); drawArm("dR", r, [lerp(r[0] + 8, r[0] + 74, q), lerp(r[1] + 104, r[1] + 6, q)], 1, { sleeve: 0.62, need: 108, down: 1 }); setO("cupD", 0); setO("spl", 0); }
    } else { off("hL", "hR", "dL", "dR"); setO("cupD", 0); setO("spl", 0); }
    setO("noteG", t > c.door ? 0 : 1);
    /* the door + Kenan */
    const op = inW(t, c.drain, c.ret) ? 0 : E(c.open, c.open + 0.4, t, e3); setT("door", `translate(${DX - DW / 2} ${DT}) scale(${(-1 + 0.93 * op).toFixed(3)} 1)`);
    const ks = kenAt(t), kOn = ks.on; P2.pose(byId("ken"), kOn ? ks : { on: false });
    if (kOn && op > 0.72) { const a = shoulder(DX, FY, 1, ks, 0), b = shoulder(DX, FY, 1, ks, 1), bg = E(c.bag - 0.24, c.bag, t, (x) => x * x), HL = [a[0] - 2, a[1] + 88 + 54 * bg * (1 - E(c.bag + 0.05, c.bag + 0.3, t))]; drawArm("kL", a, HL, 0, { sleeve: 0.62 }); tool("bagK", t < c.bag ? [HL[0] - 4, HL[1] + 84] : [a[0] - 6, FY + 4], 0, t < c.up + 0.2);
      let HR = [b[0] + 4, b[1] + 92], rr = 10; const u = E(c.up, c.up + 0.36, t, e3); if (t < c.emir) { HR = [lerp(HR[0], b[0] + 8, u), lerp(HR[1], b[1] - 48, u)]; rr = 12; } else { const w = sin((t - c.close) * 1.6); HR = [44 + 16 * w, 366 + 26 * sin((t - c.close) * 3.1)]; rr = 30 + 14 * w; }
      HR = drawArm("kR", b, HR, 1, { sleeve: 0.62, need: 126 }); tool("trim", [HR[0] + 14 * sin(rr * PI / 180), HR[1] - 16], rr, t > c.up - 0.02); }
    else { off("kL", "kR"); setO("bagK", 0); setO("trim", 0); }
    for (let i = 0; i < 8; i++) { const u0 = (t - c.clipB) * 1.5 - i * 0.24, u = u0 > 0 ? u0 % 1.92 : -1, on = u > 0 && u < 1; setO(`kc${i}`, on ? 1 : 0); if (on) setT(`kc${i}`, `translate(${f1(78 - (60 + 26 * KOSA.h(i)) * u)} ${f1(350 - 70 * u + 420 * u * u)}) rotate(${f1((i % 2 ? 200 : -170) * u)})`); }
    /* the hands: "Ja!" */
    if (inW(t, c.hands - 0.1, c.emir)) HANDS.forEach((h, i) => { const dl = (i * 0.137) % 0.26, u = W.eb(clamp((t - c.hands - dl) / 0.2)), s0 = surf(t, h[0] < 1000 ? 935 : h[0] < 1200 ? 1025 : 1290, 5)(h[1]), dn = E(c.clipA + 0.05 + dl, c.clipA + 0.45 + dl, t); setT(`hu${i}`, `translate(${h[1]} ${f1(s0 + 74 - 118 * u + 150 * dn)}) rotate(${f1((i % 2 ? 6 : -6) + 7 * sin(t * 9 + i * 2) * (1 - dn))}) scale(${h[2]})`); });
    /* Emir */
    const eOn = t >= c.emir && t < c.cta + 2, es = emAt(t); P2.pose(byId("emi"), eOn ? es : { on: false });
    if (eOn) { const fq = fresh(t), a = shoulder(0, FY, 1, es, 0), b = shoulder(0, FY, 1, es, 1), hc = headC(0, FY, es);
      CAST.hair("emi", { pal: "emir", seed: 3, fr: f1(lerp(104, 74, fq)), sl: f1(lerp(148, 80, fq)), v: f1(lerp(13, 2, fq)) });
      const inP = inW(t, c.drain, c.ret), sw1 = E(c.drain, c.drain + 0.24, t) * (1 - E(c.ret, c.ret + 0.3, t)), sp = Math.max(pulse(t, c.sip1 - 0.12, 0.6), pulse(t, c.sip2 - 0.12, 0.75)), sq = Math.min(1, sp * 1.7), low = pulse(t, c.drain, 0.4) + pulse(t, c.ret, 0.4), rest = [a[0] + 24, a[1] + 52 + 60 * low];
      const H = drawArm("eL", a, [lerp(rest[0], hc[0] - 20, sq), lerp(rest[1], hc[1] + 54, sq)], 0, { sleeve: 0.62, need: 122 }); const ph = t > c.drain + 0.2 && t < c.ret + 0.2; tool("cupE", [H[0], H[1] - 8], -18 * sq, !ph); tool("phE", [H[0], H[1] - 6], 6, ph && t < c.ph - 0.02 || (t > c.ret && t < c.ret + 0.2)); drawArm("eR", b, [b[0] + 8 + (t > c.away || t < c.walk[2] ? 14 * sin(t * 7.5) : 0), b[1] + 104], 1, { sleeve: 0.62, need: 108 }); }
    else { off("eL", "eR"); setO("cupE", 0); setO("phE", 0); }
  }
  function poseStudio(t, C) {
    const five = t >= c.tv5, st = base(t, 0.3, { noLegs: 1, noL: 1, noR: 1, mood: "stern", look: 0, lookY: 0, head: 1.4 * talk(t, "l5"), bob: 0.6 * sin(t * 2) }); st.mood = "flat"; if (t < c.scis && t > c.scis - 0.4) st.look = 6; { const e = byId("dan"), s = five ? "DAN 5" : "DAN 1"; if (e.textContent !== s) e.textContent = s; }
    P2.pose(byId("tvp"), five ? { on: false } : st); const a = shoulder(-72, 650, 1, st, 0), b = shoulder(-72, 650, 1, st, 1);
    if (!five) { CAST.hair("tvp", { pal: "tv", seed: 5, fr: 86, sl: 214, v: 9 }); drawArm("tL", a, [-104, 468], 0, { sleeve: 0.7, need: 150, down: 1 }); drawArm("tR", b, [-38, 468], 1, { sleeve: 0.7, need: 150, down: 1 });
      const sn = E(c.snip - 0.04, c.snip, t), dn = E(c.scis, c.scisE, t, e3), s = { mood: t < c.scis - 0.1 ? "stunned" : "worry", look: t < c.scis ? 0 : 6 * (1 - dn) - 4, lookY: t < c.scis ? 6 : 3, noL: 1, noR: 1, head: 3 * dn, wide: 1.08, blink: 0 }; P2.pose(byId("ska"), s);
      const H = drawArm("skR", [150, 214], [lerp(150, 158, dn), lerp(84, 226, dn)], 1, { sleeve: 0.5, need: 150 }); tool("skSc", [H[0] - 14, H[1] - 26], lerp(-62, -20, dn)); const f = clamp((t - c.snip) / 0.7); setO("skF", f > 0 && f < 1 ? 1 : 0); if (f > 0 && f < 1) setT("skF", `translate(${f1(104 - 30 * f)} ${f1(96 + 170 * f * f)}) rotate(${f1(-120 * f)})`); setO("mic", 1); setT("mic", "translate(20 452)"); setT("pap", "translate(-72 474)"); off("tH"); }
    else { off("tL", "tR"); const br = 3 * sin(t * 2.2) + 3 * talk(t, "l13"), mound = (h, w, y) => (x) => y - h * Math.pow(Math.max(0, Math.cos(clamp((x + 72) / w, -1, 1) * PI / 2)), 0.62) + 4 * sin(x * 0.05) - br * bell(x + 72, 120);
      const q = ctx("fs"); KOSA.flood(q, C, { Z: 1000, surf: mound(350, 250, 500), t, S: 33, pal: "tv", seed: 7, dir: 1 }); /* the crown's parting: the same heap, combed the other way on the left */
      q.save(); { const k = 1000 / (1000 - C.z), cx = 540 + k * (-72 - C.x); q.beginPath(); q.rect(0, 0, cx, 1920); q.clip(); KOSA.flood(q, C, { Z: 1000, surf: mound(350, 250, 500), t, S: 33, pal: "tv", seed: 8, dir: -1 }); } q.restore();
      const f = ctx("fsF"), k = 1000 / (1000 - C.z); f.translate(540 - k * C.x, 960 - k * C.y); f.scale(k, k); KOSA.fall(f, { x: -252, y: 390, w: 128, len: 290 }, { root: 100, pal: "tv", seed: 2, n: 15, lens: 1, t, spread: 0.1, sh: 0.12 }); KOSA.fall(f, { x: 128, y: 390, w: 132, len: 250 }, { root: 100, pal: "tv", seed: 4, n: 15, lens: 1, t, spread: 0.1, sh: 0.12 });
      setT("mic", `translate(-6 ${f1(420 + br * 0.4)}) rotate(16)`); const u = E(c.hand, c.hand + 0.26, t, eo) * (1 - E(c.hand + 1.1, c.hand + 1.4, t)), tp = u > 0.9 ? abs(sin((t - c.hand) * 9)) : 0, H = [lerp(-150, -96, u), lerp(400, 464, u) - 7 * tp]; if (u > 0.01) drawArm("tH", [lerp(-150, -166, u), lerp(396, 420, u)], H, 0, { sleeve: 0.45, need: 60, down: 1 }); else off("tH"); setT("pap", `translate(${f1(-70 + (u > 0.9 ? 3 * sin((t - c.hand) * 18) : 0))} 474) rotate(${f1(-7 * (1 - E(c.hand + 0.3, c.hand + 0.8, t)))})`); }
  }
  function poseCross(t, C) {
    const sf = (y, sd, a = 8) => (x) => y + a * sin(x * 0.013 + sd * 2 + t * 0.5) + 5 * sin(x * 0.03 + sd);
    KOSA.flood(ctx("x3"), C, { Z: 1500, surf: sf(545, 1), t, S: 26, seed: 11, dir: -1, shade: 0.18 }); KOSA.flood(ctx("x2"), C, { Z: 1090, surf: sf(582, 2, 5), t, S: 30, seed: 12, dir: 1 }); KOSA.flood(ctx("x1"), C, { Z: 930, surf: sf(560, 3), t, S: 36, seed: 13, dir: -1 });
    const gx = -330 + 40 * E(c.cross, c.golf, t, lin) + 1650 * E(c.golf, c.golf + 1.35, t, (x) => Math.pow(x, 1.7)), vib = t < c.golf + 1.7 ? 1.6 * sin(t * 90) : 0; setT("golfG", `translate(${f1(gx)} ${f1(648 + vib)})`); for (let i = 0; i < 4; i++) { const u = ((t - c.cross) * 1.7 + i / 4) % 1; setT(`sm${i}`, `translate(${f1(gx - 200 - 60 * u)} ${f1(610 - 70 * u)}) scale(${(0.5 + 1.3 * u).toFixed(2)})`); setO(`sm${i}`, 1 - u); }
    const u = clamp((t - c.audi) / (c.brake + 0.42 - c.audi)), ax = 900 - 640 * (1 - Math.pow(1 - u, 2.1)), dip = 5 * pulse(t, c.brake + 0.05, 0.5); setT("audiG", `translate(${f1(ax)} 648) rotate(${f1(-dip * 0.45)})`);
    const st = base(t, 0.5, { noL: 1, noR: 1, mood: "flat", head: inW(t, wd("l10", 0) - 0.4, wd("l10", 2)) ? -9 : t > c.audi ? 9 : -4, turn: t > c.audi ? 0.35 : -0.35, bob: 0.8 * sin(t * 2), blink: 0 }); P2.pose(byId("cop"), st); CAST.hair("cop", { pal: "plava", seed: 6, fr: 134, sl: 158, v: 6, dense: 21 });
    const a = shoulder(0, FY, 1, st, 0), b = shoulder(0, FY, 1, st, 1), hc = headC(0, FY, st), go = E(c.golf - 0.2, c.golf, t) * (1 - E(c.audi + 0.1, c.audi + 0.3, t)), wv = sin((t - c.golf) * 11), stp = E(c.brake - 0.28, c.brake - 0.06, t, eo);
    drawArm("pL", a, [lerp(hc[0] - 68, a[0] - 34 + 26 * wv, go), lerp(hc[1] + 8, a[1] - 20, go)], 0, { sleeve: 0.66, need: 132 });
    const HR = drawArm("pR", b, [lerp(b[0] + 30, b[0] + 64, stp), lerp(b[1] - 74, b[1] - 52, stp)], 1, { sleeve: 0.66, need: 126 }); setT("dlan", `translate(${f1(HR[0])} ${f1(HR[1] - 4)}) rotate(${f1(lerp(4, 14, stp))}) scale(${(1 + 0.22 * pulse(t, c.brake - 0.2, 0.4)).toFixed(3)})`);
    if (t < c.cross + 0.6) { const u = E(c.cross - 0.02, c.cross + 0.46, t, (x) => x * x * (3 - 2 * x)), q = ctx("lens2"); if (u < 1) for (const d of [-1, 1]) KOSA.fall(q, { x: 540 + d * (300 + 760 * u), y: -700, w: 830, len: 3700 }, { n: 20, seed: 3 + d, spread: 0.05 * d, lens: 1, wave: 0.03 }); }
  }
  let lop = 0;
  function poseGoal(t, C) {
    if (!lop) { byId("gol").querySelector(".lopta").innerHTML = ball(30); lop = 1; }
    const sf = (y, sd) => (x) => y + 7 * sin(x * 0.014 + sd * 2 + t * 0.4) + 4 * sin(x * 0.033 + sd); KOSA.flood(ctx("g2"), C, { Z: 1080, surf: sf(600, 1), t, S: 28, seed: 21, dir: -1, shade: 0.06 }); KOSA.flood(ctx("g1"), C, { Z: 930, surf: sf(588, 3), t, S: 33, seed: 22, dir: 1 });
    const hit = t >= c.catch, away = E(LS("l12") - 0.14, LS("l12") + 0.12, t), im = Math.exp(-(t - c.catch) * 7) * sin((t - c.catch) * 26) * (hit ? 1 : 0), st = base(t, 0.6, { noL: 1, noR: 1, mood: hit ? "mT" : "flat", bob: 5 * pulse(t, c.kick, 0.3), head: -7 * im + 3 * talk(t, "l12") - 5 * away, headY: 5 * im, turn: -0.95 * away, lean: hit ? -4 * im : 0, x: hit ? 0 : 22 * sin((t - c.goal) * 6), blink: 0 }); st.mood = t > LS("l12") ? "stunned" : hit ? "surprised" : "flat"; P2.pose(byId("gol"), st);
    CAST.hair("gol", { pal: "crna", seed: 8, fr: 136, sl: 172, v: 14, dense: 15, sw: f1(10 * im - 14 * away) });
    const B = byId("gol"), l = B.querySelector(".lopta"), f2 = B.querySelector(".kF2"); l.setAttribute("opacity", hit ? 1 : 0); l.setAttribute("transform", `translate(${f1(84 - 26 * away)} ${f1(86 + 5 * im)}) rotate(24)`); const key = hit ? `${away.toFixed(2)}` : "x"; if (f2.__k !== key) { f2.__k = key; f2.innerHTML = hit ? [[50, 0], [68, 1], [104, 2], [118, 3]].map(([x, i]) => KOSA.lockS(KOSA.bez([80 + (x - 84) * 0.5 - 14 * away, 34], [x - 18 * away, 40], [x - 26 * away, 92], [x + (x < 84 ? 10 : -8) - 28 * away, 128 + i * 3]), 9, KOSA.PAL.crna, i)).join("") : ""; }
    const a = shoulder(0, FY, 1, st, 0), b = shoulder(0, FY, 1, st, 1), j = 7 * im, up = 5 * sin(t * 5); const HL = drawArm("gL", a, [a[0] - 92, a[1] - 34 + j + up], 0, { sleeve: 0.72, need: 100 }), HR = drawArm("gR", b, [b[0] + 92, b[1] - 34 - j - up], 1, { sleeve: 0.72, need: 100 }); setT("gva", `translate(${f1(HL[0])} ${f1(HL[1])}) rotate(-52)`); setT("gvb", `translate(${f1(HR[0])} ${f1(HR[1])}) rotate(52)`);
    const u = clamp((t - c.kick) / (c.catch - c.kick)), hc = headC(0, FY, st); setO("bll", t > c.kick && !hit ? 1 : 0); if (!hit) setT("bll", `translate(${f1(lerp(210, hc[0] + 4, u))} ${f1(lerp(700, hc[1] - 20, Math.pow(u, 0.7)))}) scale(${lerp(4.6, 1, Math.pow(u, 0.6)).toFixed(3)}) rotate(${f1(u * 420)})`);
    setT("crw", `translate(0 ${f1(hit ? -14 * abs(sin((t - c.catch) * 9)) * (1 - E(c.catch + 0.5, c.catch + 1.6, t)) : 0)})`);
  }

  /* ================= bubbles ================= */
  const hd = (fn, up = 74) => (t) => { const q = headC(0, FY, fn(t)); return { Zl: 1000, x: q[0], y: q[1] - up }; };
  const fix = (x, y) => () => ({ Zl: 1000, x, y });
  const heads = { haris: hd(harAt, 80), dino: hd(dinAt, 76), tv: fix(-72, 236), cop: fix(0, 228), gol: fix(0, 222), bH: fix(262, FULL - 118), bD: fix(412, FULL - 118), bH2: fix(208, FULL - 118), kenan: (t) => { const q = headC(0, FY, kenAt(t)); return { Zl: 1040, x: q[0], y: q[1] - 100 }; }, emir: hd(emAt, 74), svi: fix(0, 60), tv5: fix(-72, 150) };
  const B = (id, who, lines, o = {}) => Object.assign({ who, a: LS(id) - 0.02, b: LE(id) + 0.08, lines, at: LS(id) + 0.35, fx: 1 }, o);
  const bubbles = [
    B("l1", "haris", ["Ljudi!"], { a: -0.3, at: 0.3, b: wd("l1", 1) - 0.03 }), B("l1", "haris", ["Kenan nije tu!"], { a: wd("l1", 1) - 0.02, at: 0.8 }),
    B("l2", "dino", ["Piše: vidimo se", "u ponedjeljak."], { at: LS("l2") + 0.7 }), B("l3", "haris", ["Danas je ponedjeljak."]), B("l4", "dino", ["Sljedeći."], { b: c.smash + 0.1 }),
    B("l5", "tv", ["Grad je ostao", "bez frizera."], { b: wd("l5", 5) - 0.04 }), B("l5", "tv", ["Molimo građane da", "se ne šišaju sami."], { a: wd("l5", 5) - 0.02, at: wd("l5", 5) + 0.7 }),
    B("l6", "dino", ["Ima još jedan,", "preko puta."], { at: LS("l6") + 0.6 }), B("l7", "haris", ["Kenan će skontati", "čim sjednem."], { at: LS("l7") + 0.5 }), B("l9", "haris", ["Samo do ponedjeljka."], { b: LE("l9") + 0.02, at: LS("l9") + 0.4, top: 380 }),
    B("l10", "cop", ["Golf dvica… prođi."], { b: wd("l10", 3) - 0.04, at: LS("l10") + 0.8 }), B("l10", "cop", ["Audi… stani."], { a: wd("l10", 3) - 0.02, at: wd("l10", 3) + 0.5 }),
    B("l12", "gol", ["Šta sam odbranio?"], { at: LS("l12") + 0.5 }),
    B("l13", "tv5", ["Peti dan."], { b: wd("l13", 2) - 0.04 }), B("l13", "tv5", ["Ja vas ne vidim."], { a: wd("l13", 2) - 0.02, b: wd("l13", 6) - 0.04 }), B("l13", "tv5", ["Vidite li vi mene?"], { a: wd("l13", 6) - 0.02 }),
    B("l14", "bD", ["Harise, jesi to ti?"]), B("l15", "bH", ["Ne znam."]), B("l16", "kenan", ["Ko je prvi?"]), B("l17", "svi", ["Ja!"], { a: LS("l17") + 0.16, b: LE("l17") + 0.2, at: LS("l17") + 0.5, cx: 540 }),
    B("l18", "bH2", ["Čekaj."], { b: wd("l18", 1) - 0.03, at: LS("l18") + 0.9 }), B("l18", "bH2", ["Kako si ti ošišan?!"], { a: wd("l18", 1) - 0.02, at: LS("l18") + 0.9 }),
    B("l19", "emir", ["Vidio sam u Chairu"], { b: c.t1 - 0.06, at: c.ph + 0.2, top: 560 }), B("l21", "bH2", ["I nikom nisi rekao?!"], { at: LS("l21") + 0.6 }), B("l22", "emir", ["Niko nije pitao."], { at: LS("l22") + 0.5, b: LE("l22") + 0.02 }),
  ];
  return { sets: [["street", {}], ["studio", {}], ["cross", {}], ["goal", {}]], shot, bubbles, heads, pose: { street: poseStreet, studio: poseStudio, cross: poseCross, goal: poseGoal }, sharp: [[0, 999]] };
};
