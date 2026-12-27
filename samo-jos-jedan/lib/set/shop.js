/* lib/set/shop.js: BRKO BARBER on New Year's Eve. W2.SETX.shop = the pieces (markup) + their pose functions; the picture file puts them on layers.
   World: Z 1000 plane, floor FY 640. Left → right: door (−450 … −292) · bench (−255 … 205), calendar + window above it · counter, mirror (225 …) for the chair.
   The window and the door are real holes in the wall; the street + the fireworks lie behind (Z 1300 / 1290). The room light never changes. */
(function () {
  const { f1, byId, setA, setT, setO, lerp, clamp, rect, circ, ell, path, line, txt, planks, INK, CHROME, CHROME2 } = W2, FY = 640;
  const g = (id, b, ex = "") => `<g id="${id}" ${ex}>${b}</g>`;
  const WIN = { x0: -74, x1: 138, y0: -50, y1: 186 }, DOOR = { x0: -450, x1: -292, y0: 118 }, CAL = { x: -281, y: 32, w: 200, h: 152 };
  const FLOOR = { tones: ["#C9A27A", "#BE9670", "#D1AB84", "#B88E66"], ln: "#A47E58" };

  /* ---------- the street (Z 1300) ---------- */
  const SKY = "#26365C";
  function street() {
    let s = rect(-2600, -1300, 5200, 2400, SKY) + rect(-2600, -60, 5200, 700, "#2F4270");
    for (let i = 0; i < 46; i++) { const x = ((i * 977) % 3000) - 1500, y = -520 + ((i * 389) % 420); s += circ(x, y, i % 3 ? 1.8 : 2.8, "#DCE6F5", 'opacity=".75"'); }
    const bl = [[-1300, 260, -60, "#1D2A4A"], [-1050, 220, 10, "#22315494"], [-840, 250, -110, "#1D2A4A"], [-600, 210, -10, "#223154"], [-400, 240, -80, "#1D2A4A"], [-168, 150, -34, "#223154"], [-22, 128, 18, "#1B2745"], [104, 170, -62, "#223154"], [270, 220, 0, "#1D2A4A"], [480, 260, -90, "#223154"], [730, 240, -20, "#1D2A4A"], [960, 300, -70, "#223154"]];
    bl.forEach(([x, w, y, col], i) => { s += rect(x, y, w, 800, col.slice(0, 7)) + rect(x - 5, y - 9, w + 10, 13, "#EEF3FA", 6);
      for (let r = 0; r < 7; r++) for (let q = 0; q < Math.floor((w - 16) / 34); q++) { const lit = (i * 5 + r * 3 + q * 7) % 7 < 3; s += rect(x + 14 + q * 34, y + 20 + r * 44, 17, 24, lit ? "#FFD686" : "#3A4B74", 2); } });
    s += rect(-2600, 470, 5200, 700, "#DDE6F2") + rect(-2600, 470, 5200, 12, "#F6F9FD");
    for (const x of [-480, -84, 560]) s += rect(x - 4, -40, 8, 520, "#0F1528", 3) + path(`M${x} -36 q2 -26 34 -26`, "none", 'stroke="#0F1528" stroke-width="7" stroke-linecap="round"') + path(`M${x + 24} -64 h36 l7 15 h-50Z`, "#0F1528") + ell(x + 42, -48, 21, 6, "#FFE9A8");
    return s;
  }
  /* ---------- fireworks (Z 1290): a burst opens softly and fades; never a flash ---------- */
  const FW = [[-34, -150, 74, "#FFD271"], [128, -196, 82, "#FF8E9B"], [52, -96, 62, "#8FD6FF"], [150, -60, 58, "#B8F0A8"], [-70, -230, 60, "#FF8E9B"], [60, -240, 90, "#FFD271"]];
  const NR = 14, burst = (i) => g(`fw${i}`, `<path id="fwL${i}" fill="none" stroke="${FW[i][3]}" stroke-width="4.6" stroke-linecap="round"/>` + `<path id="fwD${i}" fill="none" stroke="#FFF6DC" stroke-width="7" stroke-linecap="round"/>`, 'opacity="0"');
  /* u 0 … 1: the life of one burst */
  function poseBurst(i, u, big = 1) {
    if (u <= 0 || u >= 1) return setO(`fw${i}`, 0); const [x, y, r0] = FW[i], o = 1 - Math.pow(1 - clamp(u / 0.55), 3), r = r0 * big, a = u < 0.12 ? u / 0.12 : 1 - Math.pow(clamp((u - 0.4) / 0.6), 1.4), fall = 16 * u * u; let L = "", D = "";
    for (let k = 0; k < NR; k++) { const q = k / NR * 2 * Math.PI + i, R = r * o * (k % 2 ? 1 : 0.74), r1 = R * clamp(0.18 + u * 0.95, 0, 0.9), c = Math.cos(q), s = Math.sin(q); L += `M${f1(x + c * r1)} ${f1(y + s * r1 + fall)} L${f1(x + c * R)} ${f1(y + s * R + fall * 1.6)}`; D += `M${f1(x + c * (R + 7))} ${f1(y + s * (R + 7) + fall * 2)} h.01`; }
    setA(`fwL${i}`, "d", L); setA(`fwD${i}`, "d", D); setO(`fw${i}`, a * 0.95);
  }
  const fire = (list) => FW.forEach((_, i) => { const q = list.find((v) => v[0] === i); poseBurst(i, q ? q[1] : 0, q && q[2] ? q[2] : 1); });

  /* ---------- the wall ---------- */
  const stripes = () => { let s = ""; for (let x = -1200; x < 1500; x += 34) s += rect(x, -900, 20, 1510, ((x % 68) + 68) % 68 ? "#E3D3B6" : "#DAC7A6"); return s; };
  function wall() {
    const h = (x0, y0, x1, y1) => `M${x0} ${y0} H${x1} V${y1} H${x0}Z`;
    return `<defs><clipPath id="wlC"><path clip-rule="evenodd" d="M-1500 -2000 H1700 V640 H-1500Z ${h(WIN.x0, WIN.y0, WIN.x1, WIN.y1)} ${h(DOOR.x0, DOOR.y0, DOOR.x1, FY)}"/></clipPath></defs><g clip-path="url(#wlC)">${rect(-1500, -2000, 3200, 2640, "#EFE8DB")}${stripes()}${rect(-1500, 600, 3200, 40, "#CFC6B6")}</g>`;
  }
  const windowG = () => { const { x0, x1, y0, y1 } = WIN, m = (x0 + x1) / 2;
    return path(`M${x0 + 12} ${y0} h26 L${x0} ${y0 + 92} V${y0 + 34}Z M${m + 20} ${y0} h16 L${m + 5} ${y0 + 60} V${y0 + 30}Z`, "rgba(255,255,255,.10)")
      + path(`M${x0} ${y1} V${y1 - 13} Q${x0 + 22} ${y1 - 24} ${x0 + 52} ${y1 - 15} Q${x0 + 82} ${y1 - 25} ${m} ${y1 - 13} Q${m + 34} ${y1 - 24} ${m + 62} ${y1 - 14} Q${x1 - 18} ${y1 - 22} ${x1} ${y1 - 14} V${y1}Z`, "#F6F9FD")
      + rect(m - 5, y0, 10, y1 - y0, "#8E6A45") + `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="4" fill="none" stroke="#8E6A45" stroke-width="14"/><rect x="${x0 - 7}" y="${y0 - 7}" width="${x1 - x0 + 14}" height="${y1 - y0 + 14}" rx="7" fill="none" stroke="#7A5838" stroke-width="3"/>` + rect(x0 - 20, y1 + 5, x1 - x0 + 40, 13, "#A27C52", 4) + rect(x0 - 16, y1 + 18, x1 - x0 + 32, 5, "rgba(0,0,0,.12)", 2); };
  /* the lights: a wire in swags, steady bulbs (never blinking) */
  const lights = () => { const C = ["#E4574F", "#F2C14E", "#5DB075", "#5B9BE0"]; let s = "", b = "", n = 0; const Y0 = -98, dip = 34, w = 124;
    for (let x = -760; x < 1000; x += w) { s += `M${x} ${Y0} Q${x + w / 2} ${Y0 + 2 * dip} ${x + w} ${Y0} `; for (const u of [0.02, 0.27, 0.5, 0.73]) { const y = Y0 + 4 * dip * u * (1 - u), c = C[n++ % 4], bx = x + u * w; b += rect(bx - 3.6, y, 7.2, 8, "#2E4A38", 2) + ell(bx, y + 16, 6.6, 9.4, c) + ell(bx - 2, y + 13, 1.8, 3.2, "rgba(255,255,255,.65)"); } }
    return line(s, "#2E4A38", 3.4) + b; };
  /* ---------- the wall calendar: the year rolls like a counter ---------- */
  const DW = 45.5, DH = 78, DX0 = CAL.x + (CAL.w - 4 * DW) / 2, DY = CAL.y + 58;
  const calendar = () => { const { x, y, w, h } = CAL; const digits = [0, 1, 2, 3].map((i) => `<g id="yd${i}">${Array.from({ length: 11 }, (_, n) => txt(f1(DX0 + DW * (i + 0.5)), DY + 62 + n * DH, 79, INK, n % 10)).join("")}</g>`).join("");
    return rect(x + 5, y + 7, w, h, "rgba(60,35,15,.18)", 9) + rect(x, y, w, h, "#FBF7EC", 9) + path(`M${x} ${y + 46} V${y + 9} Q${x} ${y} ${x + 9} ${y} H${x + w - 9} Q${x + w} ${y} ${x + w} ${y + 9} V${y + 46}Z`, "#C8343B") + txt(x + w / 2, y + 32, 22.5, "#fff", "31. DECEMBAR", 'letter-spacing=".4"')
      + `<clipPath id="ydC"><rect x="${x}" y="${DY - 8}" width="${w}" height="${DH + 4}"/></clipPath><g clip-path="url(#ydC)">${digits}</g>` + rect(x + 8, y + h - 9, w - 16, 3, "#E3DAC6", 1.5) + [0.16, 0.38, 0.62, 0.84].map((u) => rect(x + w * u - 3.5, y - 9, 7, 18, "#3A3B40", 3.5)).join(""); };
  /* v = the year as a number; between two whole years the last digit rolls, the others only when it passes 9 */
  function year(v) { for (let i = 0; i < 4; i++) { const p = 3 - i, m = Math.pow(10, p), b = Math.floor(v / m) % 10, low = v % m, fr = p === 0 ? v % 1 : Math.max(0, low - (m - 1)); setT(`yd${i}`, `translate(0 ${f1(-DH * (b + fr))})`); } }

  /* ---------- the bench ---------- */
  const bench = () => { const x0 = -255, w = 460, W1 = "#9A7148", W2_ = "#86603B", D = "#6B4C2E"; return ell(x0 + w / 2, 645, 250, 13, "rgba(60,35,15,.16)") + rect(x0 + 14, 470, 14, 170, D, 4) + rect(x0 + w - 28, 470, 14, 170, D, 4) + rect(x0, 462, w, 30, W1, 7) + rect(x0, 502, w, 30, W1, 7) + rect(x0 + 6, 465, w - 12, 5, "rgba(255,255,255,.18)", 2.5) + rect(x0 + 6, 505, w - 12, 5, "rgba(255,255,255,.18)", 2.5) + rect(x0 - 6, 562, w + 12, 27, W1, 7) + rect(x0, 565, w, 5, "rgba(255,255,255,.2)", 2.5) + rect(x0 - 6, 580, w + 12, 9, W2_, 4) + rect(x0 + 10, 589, 18, 55, D, 4) + rect(x0 + w - 28, 589, 18, 55, D, 4); };
  /* a small tree in a pot: (x, y) = the foot of the pot */
  const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${rect(-20, -26, 40, 26, "#B5613F", 5)}${rect(-24, -32, 48, 11, "#C8714B", 5)}${rect(-5, -46, 10, 18, "#6B4C2E")}<path d="M0 -150 L36 -96 H-36Z" fill="#3F8A5A"/><path d="M0 -122 L47 -66 H-47Z" fill="#378052"/><path d="M0 -92 L58 -34 H-58Z" fill="#2F754A"/><path d="M-22 -102 Q4 -88 30 -102 M-32 -72 Q2 -54 40 -72 M-42 -42 Q2 -24 50 -42" stroke="#F2C14E" stroke-width="4" fill="none" stroke-linecap="round"/>${[[-12, -112, "#E4574F"], [16, -90, "#5B9BE0"], [-22, -84, "#F2EFE6"], [2, -72, "#E4574F"], [-34, -50, "#5B9BE0"], [32, -54, "#E4574F"], [6, -44, "#F2EFE6"], [-12, -58, "#F2C14E"]].map(([a, b, c]) => circ(a, b, 5.6, c)).join("")}<path d="M0 -170 L5 -157 L18 -157 L8 -149 L12 -136 L0 -144 L-12 -136 L-8 -149 L-18 -157 L-5 -157Z" fill="#F2C14E"/></g>`;
  const mandarin = (x, y, r = 11) => circ(x, y, r, "#F08A2C") + ell(x - r * 0.3, y - r * 0.35, r * 0.3, r * 0.2, "rgba(255,255,255,.4)") + path(`M${x} ${y - r + 1} q5 -7 11 -4 q-4 7 -11 4Z`, "#4E8A4A");
  const table = (x, y) => ell(x, y + 5, 84, 11, "rgba(60,35,15,.18)") + rect(x - 62, y - 50, 11, 54, "#6B4C2E", 4) + rect(x + 51, y - 50, 11, 54, "#6B4C2E", 4) + rect(x - 76, y - 60, 152, 15, "#9A7148", 6) + rect(x - 72, y - 58, 144, 4, "rgba(255,255,255,.2)", 2) + tree(x - 34, y - 60, 0.72) + mandarin(x + 16, y - 86, 10) + mandarin(x + 36, y - 90, 10) + mandarin(x + 54, y - 85, 10) + mandarin(x + 27, y - 98, 10) + mandarin(x + 46, y - 100, 10) + path(`M${x} ${y - 86} H${x + 72} Q${x + 68} ${y - 60} ${x + 48} ${y - 60} H${x + 24} Q${x + 4} ${y - 60} ${x} ${y - 86}Z`, "#5B87B8") + path(`M${x + 5} ${y - 80} H${x + 67}`, "none", 'stroke="rgba(255,255,255,.4)" stroke-width="4" stroke-linecap="round"');
  /* the wedding photo, taken on this very bench: the same two figures in miniature */
  const PH = { x: -262, y: 200, w: 122, h: 96 };
  const photo = () => { const L = CAST.LOOK, { x, y, w, h } = PH; const fig = (id, l, fx) => `<svg x="${fx}" y="${y + 15}" width="62" height="170.5" viewBox="0 0 160 440" overflow="visible">${P2.svg(id, l)}</svg>`;
    return g("photoG", rect(x + 4, y + 6, w, h, "rgba(60,35,15,.2)", 6) + rect(x, y, w, h, "#7A5838", 6) + rect(x + 6, y + 6, w - 12, h - 12, "#F7F2E6", 2) + `<clipPath id="phC"><rect x="${x + 11}" y="${y + 11}" width="${w - 22}" height="${h - 22}"/></clipPath><g clip-path="url(#phC)">${rect(x + 11, y + 11, w - 22, h - 22, "#E9DCC2") + rect(x + 11, y + 70, w - 22, 8, "#9A7148")}${fig("miA", L.miniA, x + 5)}${fig("mi3", L.mini30, x + 53)}${rect(x + 11, y + 11, w - 22, h - 22, "#C99A5B", 0, 'id="phOld" opacity="0"')}</g>` + path(`M${x + 14} ${y + 14} h22 l-22 34Z`, "rgba(255,255,255,.35)") + circ(x + w / 2, y - 5, 3.4, "#3A3B40")); };
  /* ---------- the door: the leaf turns on its left edge ---------- */
  const door = () => { const { x0, x1, y0 } = DOOR, w = x1 - x0; return g("leaf", rect(x0, y0, w, FY - y0, "#2F6F62", 4) + rect(x0 + 18, y0 + 20, w - 36, 300, "#33456F", 5) + path(`M${x0 + 30} ${y0 + 24} h34 L${x0 + 22} ${y0 + 170} V${y0 + 60}Z`, "rgba(255,255,255,.14)") + rect(x0 + 18, y0 + 346, w - 36, 150, "#28604F", 5) + rect(x1 - 17, y0 + 300, 8, 52, "#E7C266", 4) + circ(x0 + w / 2, y0 + 120, 34, "#3F8A5A") + circ(x0 + w / 2, y0 + 120, 19, "#33456F") + [0, 60, 120, 180, 240, 300].map((a) => circ(x0 + w / 2 + 27 * Math.cos(a / 57.3), y0 + 120 + 27 * Math.sin(a / 57.3), 4.6, a % 120 ? "#F2C14E" : "#E4574F")).join("") + path(`M${x0 + w / 2 - 12} ${y0 + 150} l12 -6 l12 6 l-4 12 l-8 -8 l-8 8Z`, "#C8343B")); };
  const doorFrame = () => { const { x0, x1, y0 } = DOOR; return `<path d="M${x0 - 8} ${FY} V${y0 - 8} H${x1 + 8} V${FY}" fill="none" stroke="#7A5838" stroke-width="16" stroke-linejoin="round"/>` + rect(x0 - 26, y0 - 30, x1 - x0 + 52, 16, "#8E6A45", 5) + path(`M${x1 - 22} ${y0 - 2} q-12 2 -13 20 h26 q-1 -18 -13 -20Z`, "#E7C266", 'id="bell"') + circ(x1 - 22, y0 + 20, 4, "#B9862A"); };
  const poseDoor = (q) => { const { x0 } = DOOR; setT("leaf", `translate(${x0} ${FY}) skewY(${f1(-7 * q)}) scale(${f1(100 * (1 - 0.76 * q)) / 100} 1) translate(${-x0} ${-FY})`); };
  /* ---------- the barber's side ---------- */
  const side = () => rect(330, -150, 420, 60, INK, 12) + txt(540, -106, 44, "#F2EFE6", "BRKO BARBER", 'letter-spacing="3"')
    + rect(330, -48, 206, 470, "#2B2C30", 26) + rect(341, -37, 184, 448, "#C9DDE3", 18) + path("M372 -37 L406 -37 L341 122 V44Z M440 -37 L464 -37 L356 226 L341 226 L341 206Z", "rgba(255,255,255,.4)")
    + rect(196, 190, 112, 12, "#8E6A45", 5) + rect(206, 126, 26, 64, "#2E7A78", 7) + rect(213, 115, 12, 13, INK, 3) + rect(240, 142, 24, 48, "#C8343B", 7) + rect(272, 120, 19, 70, "#E0A93A", 6)
    + rect(560, 196, 180, 12, "#8E6A45", 5) + rect(574, 130, 28, 66, "#6B4FA0", 8) + rect(610, 146, 30, 50, "#3F7FB8", 8) + rect(650, 124, 22, 72, "#C8343B", 6) + rect(682, 142, 32, 54, "#E0A93A", 8)
    + rect(306, 470, 470, 172, "#3A3B40", 8) + rect(296, 456, 490, 18, "#8E6A45", 6) + rect(322, 492, 210, 60, "#46474D", 6) + rect(322, 562, 210, 64, "#46474D", 6) + rect(414, 518, 26, 6, CHROME2, 3) + rect(414, 590, 26, 6, CHROME2, 3) + rect(560, 420, 30, 36, "#F2EFE6", 5) + [566, 574, 582].map((x, i) => rect(x, 398 + i * 4, 4, 40, ["#5B9BE0", "#C8343B", "#2B2C30"][i], 2)).join("");
  const floor = () => rect(-3000, FY, 6000, 1400, FLOOR.tones[0]) + planks(FY, 1700, FY, FLOOR);
  /* ---------- the barber chair (front): cx = its middle, in its own layer ---------- */
  const LEATHER = "#2B2C30", LEATH2 = "#1E1F22";
  const chairBack = (cx) => ell(cx, 664, 150, 20, "rgba(60,35,15,.18)") + rect(cx - 28, 610, 56, 46, CHROME, 8) + ell(cx, 668, 112, 20, CHROME2) + ell(cx, 660, 112, 17, CHROME) + rect(cx - 40, 318, 80, 60, LEATHER, 22) + rect(cx - 18, 350, 36, 40, CHROME2, 6) + rect(cx - 80, 376, 160, 218, LEATHER, 34) + rect(cx - 62, 394, 124, 176, LEATH2, 24);
  const chairFront = (cx) => [-1, 1].map((q) => rect(cx + q * 99 - 17, 496, 34, 100, LEATHER, 15) + rect(cx + q * 99 - 22, 486, 44, 17, CHROME, 8)).join("") + rect(cx - 96, 566, 192, 48, LEATHER, 22) + rect(cx - 96, 596, 192, 18, LEATH2, 8);
  W2.SETX.shop = { FY, WIN, DOOR, CAL, PH, street, FW, burst, fire, wall, windowG, lights, calendar, year, bench, tree, mandarin, table, photo, door, doorFrame, poseDoor, side, floor, chairBack, chairFront };
})();
