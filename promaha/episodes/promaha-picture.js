/* episodes/promaha-picture.js: the picture of "Promaha" (Z.picture), a pure function of t. ONE room, left to right:
     fixed glass pane x -600 … -416 | glass door x -400 … -178 (hinge left, opens inwards) | chair x 60, mirror, sign, clock x 200 | bench (Dino 388, Faruk 518).
   World: floor FY 640, a person is 440 high (head r 60). Every box stands at layer x 0, y FY: st.x = the world x. The wind blows from the left to the right: wind(t) 0 … 1.
   Arms are two angles (from hanging down, + = outwards) with a fixed length: A() draws, ik() finds them for a target, mixA() moves between two poses (an elbow can't flip).
   THE CUT: Haris's head is at TILT (38) exactly while it is cut; the cut is drawn level in lib/cast/cast.js. His lean must be 0 whenever the cut is seen. */
window.Z.picture = function (W) {
  const { c, LS, LE, E, e3, eo, eb, lin, lerp, clamp, sm, inW, f1, blink, rect, circ, ell, path, line, svgAt, setA, setT, setO, byId, INK, CHROME, CHROME2, planks, clockG, poseClock, zArm, S, cam, mixC, txt } = W;
  const L = CAST.LOOK, TILT = CAST.TILT, FY = 640, SIT = 60, PI = Math.PI, sin = Math.sin, cos = Math.cos, D2 = PI / 180;
  const CX = 60, KX = 224, DX0 = -400, DX1 = -178, DY0 = 122, PX0 = -600, PX1 = -416, XD = 388, XF = 518, YS = FY - 432 + SIT, CK = [200, 96];
  const g = (id, b, ex = "") => `<g id="${id}" ${ex}>${b}</g>`, sm3 = (x) => x * x * (3 - 2 * x);
  const pulse = (t, a, d) => (t > a && t < a + d ? sin((t - a) / d * PI) : 0);
  const ease = (t, ks, d = 0.2) => { let v = ks[0][1]; for (let i = 1; i < ks.length; i++) { if (t < ks[i][0]) break; const D = ks[i][2] || d; v = lerp(v, ks[i][1], E(ks[i][0], ks[i][0] + D, t, ks[i][3] || eo)); } return v; };
  const pick = (t, ks) => { let v = ks[0][1]; for (const [a, b] of ks) if (t >= a) v = b; return v; };
  const onHead = (st, [px, py]) => { const rot = (x, y, cx, cy, d) => { const a = d * D2, u = x - cx, v = y - cy; return [cx + u * cos(a) - v * sin(a), cy + u * sin(a) + v * cos(a)]; }, s = st.s || 1;
    let [x, y] = rot(px, py, 80, 170, st.head || 0); x += st.headX || 0; y += st.headY || 0; [x, y] = rot(x, y, 80, 300, st.lean || 0); y += (st.sit || 0) - (st.bob || 0); return [(st.x || 0) + s * (st.sx || 1) * (x - 80), FY + (st.y || 0) + s * (y - 432)]; };
  const shl = (st, side) => W.shoulder(0, FY, st.s || 1, st, side);

  /* ================= wind + doors ================= */
  const gp = (t, a, b, k, tail = 0.4) => k * E(a, a + 0.14, t, eo) * (1 - E(b, b + tail, t));
  const wind = (t) => Math.max(gp(t, c.gust1, c.shut1, 0.75), gp(t, c.d2 + 0.06, c.d2 + 0.42, 0.75, 0.2), gp(t, c.shut2 - 0.62, c.shut2, 0.8), gp(t, c.d3 + 0.08, c.shut3, 1, 0.55), gp(t, c.d4 + 0.06, c.slam - 0.06, 0.75, 0.12));
  const door = (t) => { let a = 0; const op = (o, d, s, e, A, f) => { a = Math.max(a, A * E(o, o + d, t, eo) * (1 - E(s, e, t, f || sm3))); };
    op(c.d1, 0.2, c.shut1 - 0.18, c.shut1, 82); op(c.d2, 0.14, c.shut2 - 0.14, c.shut2, 84); op(c.d3, 0.26, c.s8c - 0.16, c.shut3, 88); op(c.d4, 0.16, c.slam - 0.13, c.slam, 82, (x) => x * x);
    if (t > c.slam && t < c.slam + 0.3) a = Math.max(a, 3.5 * Math.abs(sin((t - c.slam) * 24)) * (1 - (t - c.slam) / 0.3)); return a; };
  /* the neck: 0 → 10 → 2 (dryer) → 14 → 22 → 38 → 0 → 38 */
  const tilt = (t) => { if (t < c.krc) { let v = ease(t, [[0, 0], [c.gust1 + 0.1, 10, 0.14], [c.fan + 0.14, 2, 0.5, sm3], [c.crk2, 14, 0.08], [c.crk3, 22, 0.08]]); if (t > c.crk4) { const q = clamp((t - c.crk4) / (c.knock - c.crk4)), st = q + 0.035 * sin(q * PI * 8); v = lerp(22, TILT, clamp(st)); if (t > c.knock && t < c.knock + 0.2) v = TILT + 1.6 * sin((t - c.knock) * 45) * (1 - (t - c.knock) / 0.2); } 
      if (t > c.s9 && t < c.s10) { const u = (t - c.s9 - 0.05) / 0.42; v = TILT - 5 * Math.max(0, sin(clamp(u, 0, 2) * PI)); } return v; }
    if (t < c.push) return TILT * (1 - E(c.krc, c.krc + 0.13, t, eb)); return TILT * E(c.push + 0.02, c.crk5 + 0.06, t, sm3); };

  /* ================= props ================= */
  const LEATHER = "#2B2C30", LEATH2 = "#1E1F22", CAPE = "#2E6FA0", CAPE2 = "#3C82B6", FRAME = "#33343A", WOOD = "#8E6A45", WOOD2 = "#6E5134", BLK = "#17181B";
  const openHand = (id, sk) => g(id, [-30, -10, 10, 30].map((r) => `<rect x="-5.4" y="-36" width="10.8" height="28" rx="5.4" fill="${sk}" transform="rotate(${r})"/>`).join("") + `<rect x="-5.4" y="-29" width="10.8" height="24" rx="5.4" fill="${sk}" transform="rotate(78)"/>` + circ(0, 0, 16, sk), 'opacity="0"');
  const flat = (id, sk) => g(id, [[-16.5, -52, -3], [-5.6, -60, -1], [5.6, -59, 1], [16.5, -50, 4]].map(([x, y, r]) => `<rect x="${x - 6.2}" y="${y}" width="12.4" height="${-y + 4}" rx="6.2" fill="${sk}" transform="rotate(${r} ${x} 0)"/>`).join("") + `<rect x="-6" y="-32" width="12" height="36" rx="6" fill="${sk}" transform="translate(19 6) rotate(46)"/><path d="M-23 -10 Q-24 22 0 25 Q24 22 23 -10Z" fill="${sk}"/><path d="M-11 -12 V-44 M0 -12 V-50 M11 -12 V-43" stroke="rgba(0,0,0,.16)" stroke-width="2.2" stroke-linecap="round"/>`, 'opacity="0"');
  const fist = (id, sk) => g(id, [0, 1, 2, 3].map((i) => rect(-17 + [2, 0, 1, 4][i], -19 + i * 9.6, 30 - [2, 0, 1, 4][i], 10.6, sk, 5.3) + (i < 3 ? rect(-13, -9.6 + i * 9.6, 22, 1.6, "rgba(0,0,0,.18)") : "")).join(""), 'opacity="0"');
  /* pointing: the index finger up (-y), the others curled */
  const pointH = (id, sk) => g(id, `<rect x="-14" y="-48" width="12.6" height="50" rx="6.3" fill="${sk}"/>` + circ(0, 0, 17, sk) + [0, 1, 2].map((i) => rect(-2 + i * 6.6, -17 + i * 2.2, 8.4, 20, sk, 4.2) + `<path d="M${-1.6 + i * 6.6} ${-12 + i * 2.2} V${1 + i}" stroke="rgba(0,0,0,.16)" stroke-width="2" stroke-linecap="round"/>`).join("") + `<rect x="-16" y="-2" width="24" height="10.4" rx="5.2" fill="${sk}" transform="rotate(-14)"/>`, 'opacity="0"');
  const twoF = (id, sk) => g(id, `<rect x="-13" y="-46" width="12.6" height="48" rx="6.3" fill="${sk}"/><rect x="0.4" y="-48" width="12.6" height="50" rx="6.3" fill="${sk}"/><path d="M0 -10 V-38" stroke="rgba(0,0,0,.18)" stroke-width="2" stroke-linecap="round"/>` + circ(0, 2, 17, sk) + `<rect x="-4" y="-2" width="20" height="10" rx="5" fill="${sk}"/><path d="M-1 8 H12 M0 15 H9" stroke="rgba(0,0,0,.16)" stroke-width="2" stroke-linecap="round"/>`, 'opacity="0"');
  const thumbH = (id, sk) => g(id, `<rect x="-7" y="-44" width="14" height="42" rx="7" fill="${sk}"/><path d="M-3.5 -39 Q0 -42 3.5 -39 L3 -31 H-3Z" fill="rgba(255,255,255,.35)"/>` + [0, 1, 2, 3].map((i) => rect(-17 + [1, 0, 1, 3][i], -13 + i * 9, 32 - [1, 0, 1, 3][i], 10, sk, 5) + (i < 3 ? rect(-13, -4.6 + i * 9, 23, 1.6, "rgba(0,0,0,.18)") : "")).join(""), 'opacity="0"');
  const scissors = (id) => g(id, `<g transform="rotate(8)"><path d="M-3 -4 L-5 -62 L3 -4Z" fill="${CHROME}"/></g><g transform="rotate(-8)"><path d="M-3 -4 L5 -62 L4 -4Z" fill="${CHROME2}"/></g>${circ(0, -4, 3.4, "#6d757b")}<g fill="none" stroke="${BLK}" stroke-width="5.4"><ellipse cx="-9" cy="13" rx="8" ry="11" transform="rotate(20 -9 13)"/><ellipse cx="9" cy="13" rx="8" ry="11" transform="rotate(-20 9 13)"/></g>`, 'opacity="0"');
  const dryer = (id) => g(id, `<path d="M-52 -26 L16 -30 Q44 -30 44 -4 Q44 22 16 22 L-52 18Z" fill="#23262C"/><path d="M-52 -26 L-70 -30 V22 L-52 18Z" fill="${CHROME2}"/><path d="M-40 -20 L14 -23" stroke="rgba(255,255,255,.3)" stroke-width="5" stroke-linecap="round"/>${circ(16, -4, 15, "#3A3F47")}${[-6, 0, 6].map((y) => `<path d="M7 ${y - 4} H25" stroke="#191b1f" stroke-width="2.6"/>`).join("")}<path d="M4 18 L34 18 L30 82 Q18 88 8 82Z" fill="#23262C"/><rect x="11" y="34" width="8" height="18" rx="3" fill="#C8343B"/>`, 'opacity="0"');
  const ringBox = (id) => g(id, `<path d="M-30 -2 L-26 -40 Q0 -52 26 -40 L30 -2Z" fill="#2A2348"/><path d="M-22 -4 L-19 -34 Q0 -43 19 -34 L22 -4Z" fill="#F6EFE2"/><rect x="-32" y="-4" width="64" height="34" rx="7" fill="#372E5E"/><rect x="-25" y="-7" width="50" height="13" rx="5" fill="#F6EFE2"/><circle cx="0" cy="-13" r="13.5" fill="none" stroke="#E7B93A" stroke-width="5.4"/><path d="M-9 -31 L-5 -37 H5 L9 -31 L0 -21Z" fill="#BDEBFA" stroke="#5FA9C4" stroke-width="1.6" stroke-linejoin="round"/><path d="M15 -45 V-35 M10 -40 H20 M-18 -30 V-24 M-21 -27 H-15" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`, 'opacity="0"');
  const paper = (i, w, h) => g(`pp${i}`, rect(-w / 2, -h / 2, w, h, "#FCFAF4", 2, 'stroke="#D9D2C2" stroke-width="1.5"') + [0, 1, 2, 3].map((k) => rect(-w / 2 + 5, -h / 2 + 8 + k * 9, w - 10 - (k % 2) * 8, 2.6, "#A9A294")).join(""), 'opacity="0"');
  const tuft = (i, col) => g(`tf${i}`, `<path d="M-13 6 Q-4 -13 13 -6 Q3 -3 -2 8Z M-6 12 Q4 -5 15 3 Q5 4 1 13Z" fill="${col}"/>`, 'opacity="0"');
  const page = g("page", `<path d="M-52 -66 Q0 -58 54 -68 Q48 0 56 62 Q4 54 -50 66 Q-56 2 -52 -66Z" fill="#FBF6EA" stroke="#D3CAB6" stroke-width="2"/>${rect(-38, -50, 50, 44, "#2E7A78", 3)}${circ(-13, -32, 11, "#F2C6A0")}<path d="M-26 -8 Q-13 -26 0 -8Z" fill="#F2C6A0"/>` + [0, 1, 2, 3, 4].map((k) => rect(-38, 4 + k * 10, 78 - (k % 2) * 16, 4, "#B8AF9C", 2)).join("") + rect(20, -50, 22, 5, "#B8AF9C", 2) + rect(20, -38, 18, 5, "#B8AF9C", 2), 'opacity="0"');
  const lap = (id, col) => g(id, [-1, 1].map((q) => rect(q * 26 - 15, 590, 30, 52, col, 10) + ell(q * 28, 644, 22, 10, "#1c1c1c") + rect(q * 25 - 23, 546, 46, 62, col, 21) + `<path d="M${q * 25 - 13} 560 Q${q * 25} 551 ${q * 25 + 13} 560" stroke="rgba(255,255,255,.16)" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("") + path("M-3 558 h6 v44 h-6Z", "rgba(0,0,0,.22)"));

  /* ================= outside: a December evening ================= */
  function street() {
    let s = rect(-3200, -1600, 5400, 2400, "#1B2A4C") + rect(-3200, 60, 5400, 560, "#22355C");
    const bl = [[-1420, 300, "#2A3A5E", -190], [-1110, 260, "#34406A", -60], [-840, 300, "#2C3F66", -230], [-530, 250, "#3A4570", -40], [-270, 300, "#2A3B62", -210], [40, 280, "#34406A", -90]];
    bl.forEach(([x, w, col, y], i) => { s += rect(x, y, w, 900, col) + rect(x - 8, y - 14, w + 16, 20, "#DCE6F2", 6); for (let r = 0; r < 6; r++) for (let q = 0; q < Math.floor(w / 78); q++) { const on = (i * 3 + r * 5 + q * 7) % 5 < 2; s += rect(x + 24 + q * 78, y + 40 + r * 104, 40, 60, on ? "#F7CB72" : "#1E2C4E", 4) + rect(x + 20 + q * 78, y + 99 + r * 104, 48, 7, "#DCE6F2", 3); } });
    return s + rect(-3200, 548, 5400, 1600, "#A9BBD6") + rect(-3200, 542, 5400, 14, "#DCE6F2");
  }
  const lamp = (x) => rect(x - 5, 60, 10, 520, "#141B2E", 4) + rect(x - 5, 60, 60, 8, "#141B2E", 4) + path(`M${x + 30} 66 h40 l10 34 h-60Z`, "#141B2E") + path(`M${x + 22} 100 h56 l-6 14 h-44Z`, "#FFE2A0");
  const flakes = Array.from({ length: 90 }, (_, i) => circ(0, 0, 2.4 + (i * 7 % 5) * 0.75, "#F4F8FD", `id="fl${i}"`)).join("");

  /* ================= the shop ================= */
  const stripes = (() => { let s = ""; for (let x = -1500; x < 1500; x += 34) s += rect(x, -900, 20, 1510, x % 68 ? "#DFCDAF" : "#D6C09D"); return s; })();
  const wall = `<clipPath id="wc"><path clip-rule="evenodd" d="M-1600 -1200 H1700 V640 H-1600Z M${DX0} ${DY0} H${DX1} V640 H${DX0}Z M${PX0} ${DY0} H${PX1} V604 H${PX0}Z"/></clipPath><g clip-path="url(#wc)">${rect(-1600, -1200, 3300, 1840, "#ECE5D8")}${stripes}${rect(-1600, 600, 3300, 40, "#CFC6B6")}${rect(-1600, 596, 3300, 6, "#B9AE9B")}</g>`
    + rect(PX0, DY0, PX1 - PX0, 604 - DY0, "#BFD6EE", 0, 'opacity=".09"') + path(`M${PX0 + 14} ${DY0} h30 l-44 150 v-100Z`, "rgba(255,255,255,.14)")
    + `<g fill="none" stroke="${FRAME}"><rect x="${PX0 - 8}" y="${DY0 - 8}" width="${PX1 - PX0 + 16}" height="${604 - DY0 + 16}" stroke-width="16" rx="3"/><path d="M${DX0 - 8} 646 V${DY0 - 8} H${DX1 + 8} V646" stroke-width="16" stroke-linejoin="round"/></g>` + rect(PX0 - 16, 604, PX1 - PX0 + 24, 38, FRAME, 3);
  const mirror = rect(-94, 190, 288, 300, FRAME, 18) + rect(-83, 201, 266, 278, "#D3E4E8", 10) + path("M-83 201 h34 l-34 74Z M150 479 l33 -72 v72Z", "rgba(255,255,255,.5)");
  const sign = rect(-84, 52, 188, 92, INK, 15) + txt(10, 95, 38, "#E7C266", "BRKO", 'letter-spacing="3"') + txt(10, 131, 29, "#F2EFE6", "BARBER", 'letter-spacing="2"');
  const shelf = rect(-124, 486, 380, 14, WOOD, 5) + rect(-118, 424, 24, 62, "#2E7A78", 7) + rect(-112, 412, 12, 14, INK, 3);
  const bench = rect(320, 482, 270, 20, WOOD, 7) + rect(320, 516, 270, 16, WOOD, 7) + [330, 448, 568].map((x) => rect(x, 482, 12, 88, WOOD2, 3)).join("") + ell(455, 648, 150, 11, "rgba(60,35,15,.18)") + rect(328, 580, 14, 66, WOOD2, 4) + rect(568, 580, 14, 66, WOOD2, 4) + rect(312, 560, 286, 24, "#A27B52", 7) + rect(312, 576, 286, 8, WOOD2, 3);
  const plant = rect(640, 560, 62, 80, "#B4623F", 10) + rect(634, 552, 74, 18, "#9C5233", 7) + [[-50, 140], [-26, 180], [0, 200], [28, 176], [50, 136]].map(([a, h]) => `<path d="M671 556 Q${671 + a * 0.5 - 18} ${556 - h * 0.6} ${671 + a} ${556 - h} Q${671 + a * 0.6 + 20} ${556 - h * 0.5} 671 556Z" fill="${a % 4 ? "#4F8A5B" : "#5F9C69"}"/>`).join("");
  const calendar = rect(398, 128, 116, 24, "#C8343B", 6) + circ(424, 128, 5, INK) + circ(488, 128, 5, INK) + rect(398, 148, 116, 104, "#EFE9DC", 3) + g("calL", rect(398, 148, 116, 104, "#FBF8F0", 3) + [0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((q) => rect(408 + q * 20, 162 + r * 21, 13, 12, r === 1 && q === 1 ? "#E7B93A" : "#CFC7B6", 2)).join("")).join(""));
  const towel = circ(300, 236, 7, "#8E979D") + g("towel", `<path d="M284 238 Q300 230 318 238 L324 336 Q302 344 280 336Z" fill="#F4F1E8"/><path d="M281 318 Q302 326 323 318 L323 326 Q302 334 280 326Z" fill="#C8343B"/><path d="M296 244 L292 330 M308 244 L311 330" stroke="rgba(0,0,0,.09)" stroke-width="4"/>`);
  const FLOOR = { tones: ["#C9A27A", "#BE9670", "#D1AB84", "#B88E66"], ln: "#A47E58", vx: -100 };
  let leaf = null;
  const doorAt = (a, C) => { const q = a * D2, Wd = DX1 - DX0, P = (u, y) => { const x = DX0 + Wd * u * cos(q), z = Wd * u * sin(q), k = 1000 / (1000 - 0.62 * z); return [C.x + (x - C.x) * k, 330 + (y - 330) * k]; };
    const quad = (u0, u1, y0, y1) => "M" + [[u0, y0], [u1, y0], [u1, y1], [u0, y1]].map(([u, y]) => P(u, y).map(f1).join(" ")).join(" L") + "Z"; leaf = P;
    setA("dF", "d", quad(-0.01, 1.01, DY0 - 4, 640) + quad(0.075, 0.925, DY0 + 18, 608)); setA("dG", "d", quad(0.075, 0.925, DY0 + 18, 608)); setA("dR", "d", quad(0.14, 0.26, DY0 + 18, 330)); return P(0.955, 428); };
  /* the handle: a lever on the door's edge; h = pressed down 0 … 1 */
  const handle = (h) => { const p = leaf(0.955, 430), q = leaf(0.80, 430 + 24 * h), b0 = leaf(0.955, 400), b1 = leaf(0.955, 462); setA("dB", "d", `M${b0.map(f1).join(" ")} L${b1.map(f1).join(" ")}`); setA("dH", "d", `M${p.map(f1).join(" ")} L${q.map(f1).join(" ")}`); return q; };
  const doorG = `<path id="dF" fill-rule="evenodd" fill="${FRAME}"/><path id="dG" fill="#BFD6EE" opacity=".1"/><path id="dR" fill="#fff" opacity=".1"/><path id="dB" stroke="#9EA6AC" stroke-width="13" stroke-linecap="round" fill="none"/><path id="dH" stroke="#E4E8EA" stroke-width="10" stroke-linecap="round" fill="none"/>`;
  const chairB = rect(CX - 28, 614, 56, 40, CHROME, 8) + ell(CX, 668, 130, 22, CHROME2) + ell(CX, 660, 130, 18, CHROME) + rect(CX - 128, 392, 256, 204, LEATHER, 40) + rect(CX - 104, 410, 208, 162, LEATH2, 30) + rect(CX - 134, 566, 268, 48, LEATHER, 22) + rect(CX - 134, 596, 268, 18, LEATH2, 8) + [-1, 1].map((q) => rect(CX + q * 145 - 21, 494, 42, 104, LEATHER, 18) + rect(CX + q * 145 - 27, 484, 54, 18, CHROME, 9)).join("");
  const shins = (col) => [-1, 1].map((q) => { const x0 = q < 0 ? -40 : 10; return rect(x0, 566, 30, 78, col, 12) + ell(x0 + 15 + q * 4, 646, 21, 10, "#1c1c1c"); }).join("");

  /* the cape: r = the raised right shoulder, w = the wind, up = how far the front has flown up over his face */
  function capePose(t, r, w, up) { const y = YS, fl = (x, yy) => { const k = Math.max(0, (yy - 186) / 160), q = (x + 144) / 288; return [x + w * k * (26 + 74 * q) + w * k * 9 * sin(t * 21 + yy * 0.04), y + yy - w * k * (10 + 58 * q) + w * k * 7 * sin(t * 25 + x * 0.05) - up * k * 70]; }, P = (x, yy) => fl(x, yy).map(f1).join(" ");
    const d = `M${P(-38, 172)} Q${P(-92, 186)} ${P(-112, 226)} Q${P(-140, 252)} ${P(-144, 300)} L${P(-138, 340)} Q${P(-100, 328)} ${P(-72, 346)} Q${P(-36, 332)} ${P(0, 348)} Q${P(36, 332)} ${P(72, 346)} Q${P(100, 328)} ${P(138, 340)} L${P(144, 300)} Q${P(144, 248 - r * 0.5)} ${P(118, 218 - r)} Q${P(94, 184 - r * 1.05)} ${P(38, 172)} Q${P(0, 190)} ${P(-38, 172)}Z`;
    setA("cpB", "d", d); setA("cpF", "d", `M${P(-70, 236)} Q${P(-84, 280)} ${P(-78, 330)} M${P(70, 236)} Q${P(84, 280)} ${P(78, 330)} M${P(0, 250)} V${f1(fl(0, 336)[1])}`);
    if (up > 0.02) { /* the front of the cape, blown up from the lap over the head */
      const top = y + lerp(300, -52, up), wv = (x, a) => a * sin(t * 23 + x * 0.045), lx = 18 * up * (0.7 + w), T0 = (x, dy) => `${f1(x + lx)} ${f1(top + dy + wv(x, 7))}`, base = y + 250;
      setA("cpU", "d", `M-104 ${base} Q${f1(-126 + lx * 0.4)} ${f1(lerp(base, top, 0.5))} ${T0(-92, 26)} Q${T0(-66, -10)} ${T0(-34, 6)} Q${T0(0, -20)} ${T0(38, 2)} Q${T0(78, -16)} ${T0(112, 22)} Q${T0(152, 14)} ${T0(178, 44)} Q${f1(140 + lx)} ${f1(lerp(base, top, 0.42))} 112 ${base} Q0 ${base + 26} -104 ${base}Z`);
      setA("cpV", "d", `M${T0(-50, 50)} Q${f1(-64 + lx * 0.5)} ${f1(lerp(base, top, 0.45))} -58 ${base - 6} M${T0(66, 46)} Q${f1(74 + lx * 0.6)} ${f1(lerp(base, top, 0.4))} 62 ${base - 6} M${T0(8, 30)} Q${f1(14 + lx)} ${f1(lerp(base, top, 0.7))} ${f1(4 + lx * 0.6)} ${f1(lerp(base, top, 0.62))}`);
      setA("cpN", "d", `M${f1(4 + lx)} ${f1(y + 104)} q22 20 -4 30 M${f1(-32 + lx)} ${f1(y + 84)} q12 -9 24 0 M${f1(28 + lx)} ${f1(y + 84)} q12 -9 24 0`); }
    setO("cpU", up > 0.02 ? 1 : 0); setO("cpV", up > 0.02 ? 1 : 0); setO("cpN", up > 0.86 ? 1 : 0); }
  const capeG = g("cape", g("cpS", shins(L.haris.pants)) + `<path id="cpB" fill="${CAPE}"/><path id="cpF" stroke="rgba(0,0,0,.1)" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-40 ${YS + 170} Q0 ${YS + 192} 40 ${YS + 170} L43 ${YS + 187} Q0 ${YS + 209} -43 ${YS + 187}Z" fill="rgba(255,255,255,.4)"/>`);
  const capeUp = g("capeU", `<path id="cpU" fill="${CAPE2}" opacity="0"/><path id="cpV" stroke="rgba(10,40,70,.22)" stroke-width="7" fill="none" stroke-linecap="round" opacity="0"/><path id="cpN" stroke="rgba(10,40,70,.28)" stroke-width="7" fill="none" stroke-linecap="round" opacity="0"/>`);

  /* clothes that flap: a loose hem on the right side of the torso */
  const flapG = (id, col) => `<path id="${id}" fill="${col}"/>`;
  const flap = (id, st, w, t) => { if (w < 0.03) { setA(id, "d", "M0 0"); return; } const x = st.x + 40 * (st.s || 1), y = FY - 432 + (st.sit || 0) + (st.y || 0), a = 9 * sin(t * 24 + st.x), b = 8 * sin(t * 27 + 1); setA(id, "d", `M${f1(x)} ${f1(y + 226)} Q${f1(x + 46 * w)} ${f1(y + 226 + a)} ${f1(x + 84 * w)} ${f1(y + 238 + b)} Q${f1(x + 66 * w)} ${f1(y + 262)} ${f1(x + 78 * w)} ${f1(y + 284 + a)} Q${f1(x + 36 * w)} ${f1(y + 292 - b)} ${f1(x)} ${f1(y + 304)}Z`); };
  /* Emir's scarf: a wrap round the neck and a long tail straight out in the wind */
  const scarfTail = (id, p, w, t, len = 250) => { const N = 9, up = [], dn = [], w2 = 20; for (let i = 0; i <= N; i++) { const u = i / N, x = p[0] + len * u * lerp(0.12, 1, w), yb = p[1] + lerp(len * u, 10 * u, w) + w * (5 + 15 * u) * sin(u * 6.5 - t * 17); up.push([x, yb - w2]); dn.push([x, yb + w2]); }
    const pl = (a) => a.map((q) => q.map(f1).join(" ")).join(" L"); setA(id, "d", `M${pl(up)} L${pl(dn.reverse())}Z`); const e = up[N], f = [e[0], e[1] + 2 * w2]; setA(id + "f", "d", [0, 1, 2, 3, 4].map((k) => `M${f1(e[0])} ${f1(lerp(e[1] + 3, f[1] - 3, k / 4))} l${f1(20 * w + 2)} ${f1(18 * (1 - w) + 3 * sin(t * 25 + k))}`).join(" ")); const s1 = up[N - 1], s2 = [dn[1][0], dn[1][1]]; setA(id + "s", "d", `M${f1(s1[0])} ${f1(s1[1])} L${f1(s2[0])} ${f1(s2[1])}`); };
  const MUST = "#E0A32E", scarfT = (id) => `<path id="${id}" fill="${MUST}"/><path id="${id}f" stroke="${MUST}" stroke-width="5" stroke-linecap="round" fill="none"/><path id="${id}s" stroke="#B97F16" stroke-width="9" fill="none"/>`;
  const wrapG = (id) => g(id, `<path d="M-50 -14 Q0 14 50 -14 Q58 4 52 24 Q0 50 -52 24 Q-58 4 -50 -14Z" fill="${MUST}"/><path d="M-48 2 Q0 28 50 2" stroke="#B97F16" stroke-width="4" fill="none" stroke-linecap="round"/>`);

  /* ================= who is where, in paint order ================= */
  const inF = (t) => t >= c.s21;   // the last shot: both men stand in front, by the door
  const ch1 = (t) => t >= c.s3 && t < c.s3b, ch2 = (t) => t >= c.s14 && t < c.s14b, chS = (t) => ch1(t) || ch2(t);   // the choirs; in the first one Haris, his chair and the cape are out of the frame, in the second he shouts too
  const bOn = (t) => chS(t) || (t >= c.s7 && t < c.s8) || (t >= c.s15b && t < c.s15p) || (t >= c.sR && t < c.sP) || (t >= EX && t < c.s21);   // the bench and its men only in their own shots
  const EX = c.exh;   // the shop breathes out, after "Zakazano"
  const GX = Math.max(c.gust1 + 0.26, Math.min(LE("l2") - 0.04, c.s3 - 0.42));   // the cape is over his face: closer, with Kenan
  const PG = c.s7 + 0.34;   // the magazine page smacks Faruk in the face
  const fF = (t) => t >= c.s8c && t < c.s9;   // Faruk at the door
  const CT = [0.2, 0.41, 0.62, 0.84].map((q) => lerp(c.cut0, c.cut1, q));   // the four steps from the mop to the level cut
  const arms2 = (id, l) => zArm(id + "0", l.shirt, l.skin) + zArm(id + "1", l.shirt, l.skin);
  W.SET.shop = () => [
    { Z: 1420, html: svgAt(-3200, -1600, 5400, 2600, street()) },
    { Z: 1160, html: svgAt(-2400, -200, 3600, 1200, lamp(-640) + lamp(-150)) },
    { Z: 1000, html: svgAt(-900, 560, 1000, 200, rect(-900, 606, 760, 60, "#C6D4E8")) },
    { Z: 1000, html: svgAt(-900, 0, 1000, 800, flakes + `<path id="ledge" d="M${DX0} ${DY0 - 4} H${DX1} V${DY0 + 16} q-14 18 -26 2 q-14 22 -34 1 q-16 14 -32 0 q-15 24 -38 1 q-17 16 -33 -1 q-13 20 -31 1 q-14 12 -28 -4Z" fill="#E9F0F9"/>` + Array.from({ length: 12 }, (_, i) => `<path id="ds${i}" d="M-15 0 Q-14 -13 -2 -12 Q11 -15 15 -3 Q16 9 3 11 Q-13 12 -15 0Z" fill="#F4F8FD" opacity="0"/>`).join("")) },
    { Z: 1000, html: P2.el("tar", L.tarik, 0, FY) + P2.el("edi", L.edin, 0, FY) + P2.el("emi", L.emir, 0, FY) },
    { Z: 1000, html: `<div id="phT" style="position:absolute;left:0;top:0"></div>` },
    { Z: 1000, html: svgAt(-900, 0, 1200, 900, arms2("to", L.tarik) + thumbH("toT", S.a) + fist("toF", S.a)) },
    { Z: 1000, html: svgAt(-1600, -1200, 3300, 2860, wall + planks(640, 1500, 640, FLOOR) + rect(DX0, 640, DX1 - DX0, 12, "#6B5138") + mirror + sign + shelf + calendar + towel + plant) },
    { Z: 1000, html: svgAt(-200, -200, 700, 600, clockG("ck", CK[0], CK[1], 42)) },
    { Z: 1000, on: bOn, html: svgAt(200, 400, 700, 300, g("benchG", bench)) },
    { Z: 1000, on: bOn, html: svgAt(200, 200, 700, 600, flapG("fF", L.faruk.shirt)) },
    { Z: 1000, on: bOn, html: P2.el("far", L.faruk, 0, FY) },
    { Z: 1000, on: bOn, html: svgAt(200, 200, 700, 600, g("lapF", lap("lF", L.faruk.pants)) + zArm("fb0", L.faruk.shirt, L.faruk.skin) + flapG("fD", L.dino.shirt)) },
    { Z: 1000, on: bOn, html: P2.el("din", L.dino, 0, FY) },
    { Z: 1000, on: bOn, html: svgAt(0, 0, 1100, 900, g("lapD", lap("lD", L.dino.pants))) },
    { Z: 1000, on: (t) => !inF(t), html: svgAt(-600, 100, 1400, 700, flapG("fK", L.kenan.shirt)) },
    { Z: 1000, on: (t) => !inF(t), html: P2.el("ken", L.kenan, 0, FY) },
    { Z: 1000, on: bOn, html: svgAt(0, 0, 1100, 900, arms2("fa", L.faruk) + flat("faO0", S.b) + flat("faO1", S.b) + page + arms2("di", L.dino) + openHand("diO0", S.a) + openHand("diO1", S.a) + pointH("diP", S.a)) },
    { Z: 1000, on: (t) => !inF(t), html: svgAt(-200, 0, 700, 800, arms2("kb", L.kenan)) },   /* Kenan's arms behind Haris's head and the chair; the hands lie in front */
    { Z: 1000, on: (t) => !ch1(t), html: svgAt(-200, 200, 600, 600, chairB) },
    { Z: 1000, on: (t) => !inF(t) && !ch1(t), html: P2.el("har", L.haris, 0, FY) },
    { Z: 1000, on: (t) => !inF(t) && !ch1(t), html: svgAt(-500, 0, 1300, 900, g("hLap", lap("lH", L.haris.pants)) + arms2("hb", L.haris) + capeG + zArm("ha0", CAPE, L.haris.skin) + zArm("ha1", CAPE, L.haris.skin) + flat("haF0", L.haris.skin) + flat("haF1", L.haris.skin) + pointH("haP", L.haris.skin) + ringBox("ring") + fist("haR", L.haris.skin) + capeUp) },
    { Z: 1000, on: (t) => !inF(t), html: svgAt(-600, 0, 1500, 900, dryer("dry") + scissors("sci") + g("cmbK", CAST.comb, 'opacity="0"') + arms2("ke", L.kenan) + fist("keF0", S.b) + fist("keF1", S.b) + openHand("keO1", S.b) + flat("keS", S.b) + pointH("keP", S.b) + thumbH("keT", S.b) + twoF("ke2", S.b)) },
    { Z: 1000, html: svgAt(-900, 0, 1100, 900, g("doorG", doorG)) },
    { Z: 1000, on: fF, html: P2.el("farS", { ...L.faruk }, 0, FY) },
    { Z: 1000, html: svgAt(-900, 0, 1500, 900, arms2("fs", L.faruk) + flat("fsF0", S.b) + flat("fsF1", S.b) + scarfT("sc") + wrapG("scW") + arms2("ti", L.tarik) + fist("tiF", S.a) + arms2("ei", L.edin) + fist("eiF", S.b) + openHand("eiO", S.b) + arms2("mi", L.emir) + [0, 1].map((i) => g(`msn${i}`, `<path d="M-21 3 Q-20 -13 -7 -14 Q2 -23 12 -14 Q23 -12 22 4 Q13 -2 7 3 Q0 -3 -7 3 Q-14 -1 -21 3Z" fill="#F7FAFD"/>`, 'opacity="0"')).join("") + fist("miF", S.a)) },
    { Z: 1000, on: inF, html: P2.el("harJ", L.harisJ, 0, FY) },
    { Z: 1000, on: inF, html: svgAt(-900, 0, 1500, 900, arms2("hj", L.harisJ) + g("hjS", `<path d="M30 46 L40 142 Q58 148 76 140 L68 40Z" fill="#B92E36"/><path d="M42 140 v14 M52 143 v14 M62 143 v14 M72 140 v13" stroke="#B92E36" stroke-width="6" stroke-linecap="round"/><path d="M-66 14 Q0 40 78 22 Q92 44 78 62 Q4 92 -66 60 Q-82 36 -66 14Z" fill="#B92E36"/><path d="M-66 40 Q0 70 80 44" stroke="#8F2028" stroke-width="5" fill="none" stroke-linecap="round"/><g id="hjW"><path d="M-62 -30 Q2 -8 66 -34 Q80 -8 70 28 Q4 56 -62 30 Q-76 0 -62 -30Z" fill="#C8343B"/><path d="M-64 -10 Q2 14 70 -12 M-64 12 Q2 38 71 10" stroke="#9E2730" stroke-width="5" fill="none" stroke-linecap="round"/></g>`) + ringBox("ringJ") + fist("hjF", L.harisJ.skin)) },
    { Z: 1000, on: inF, html: P2.el("kenF", L.kenan, 0, FY) },
    { Z: 1000, on: inF, html: svgAt(-900, 0, 1500, 900, arms2("kf", L.kenan) + flat("kfF", S.b)) },
    { Z: 1000, html: svgAt(-900, 0, 1900, 1100, Array.from({ length: 12 }, (_, i) => paper(i, 34 + (i % 3) * 8, 46 + (i % 4) * 6)).join("") + Array.from({ length: 16 }, (_, i) => tuft(i, i % 3 ? CAST.HC : CAST.WET)).join("") + Array.from({ length: 34 }, (_, i) => `<path id="sn${i}" d="M0 0 h${16 + (i * 7) % 18}" stroke="#fff" stroke-width="${4 + i % 3}" stroke-linecap="round" opacity="0"/>`).join("") + [0, 1, 2].map((i) => `<path id="dr${i}" d="M0 -9 Q7 2 0 7 Q-7 2 0 -9Z" fill="#8FD0EE" stroke="#4E9CC0" stroke-width="1.5" opacity="0"/>`).join("") + g("combF", CAST.comb, 'opacity="0"') + [0, 1, 2].map((i) => `<path id="wa${i}" stroke="#F3B56A" stroke-width="5" fill="none" stroke-linecap="round" opacity="0"/>`).join("")) },
  ];

  /* ================= the camera: one list of shots; straight cuts, a slow push inside each ================= */
  const hy = (wy, sy, k) => wy + (960 - sy) / k, SH = (t0, x, y, sy, k, x2, y2, k2, d) => ({ t0, A: cam(x, hy(y, sy, k), k), B: x2 == null ? null : cam(x2, hy(y2, sy, k2), k2), d });
  const ST = 314, SI = 374, TWO = [128, SI, 1120, 2.44];
  const SHOTS = [
    SH(0, 112, SI, 1120, 2.72, 110, SI, 2.8), SH(c.s2, -96, 350, 1000, 2.06, -92, 350, 2.12), SH(GX, 142, SI, 1090, 2.4, 146, SI, 2.5), SH(c.s3, 338, 344, 1030, 2.2, 338, 344, 2.32), SH(c.s3b, -270, ST, 960, 2.6, -270, ST, 2.68),
    SH(c.s4, 84, 384, 1010, 3.1, 80, 384, 3.3), SH(c.s5, -96, 350, 1000, 2.06, -94, 350, 2.12), SH(c.s5b, -276, ST, 960, 2.9, -276, ST, 3.06), SH(c.s5c, 84, 384, 1010, 3.2, 84, 384, 3.4),
    SH(c.s6, -240, 300, 930, 2.42, -238, 300, 2.54), SH(c.s7, 462, SI, 1040, 2.6, 462, SI, 2.78), SH(c.s8, -262, 290, 930, 2.85, -262, 290, 2.98), SH(c.s8b, 92, 390, 1000, 3.3, 96, 392, 3.6), SH(c.s8c, -216, 330, 960, 2.42, -216, 330, 2.48),
    SH(c.s9, 92, 384, 1040, 2.95, 92, 384, 3.05), SH(c.s10, 134, SI, 1120, 2.44, 136, SI, 2.5), SH(c.s12, 136, SI, 1120, 2.5, 136, SI, 2.72, 0.6),
    SH(c.s13, -276, ST, 960, 2.8, -276, ST, 2.9), SH(c.s14, 262, 348, 1050, 2.32, 262, 350, 2.5, 0.4), SH(c.s14b, -282, 330, 960, 2.3, -282, 330, 2.36),
    SH(c.s15, 104, SI, 1030, 2.55, 100, SI, 2.7), SH(c.s15b, 453, SI, 1010, 2.86, 453, SI, 2.96), SH(c.s15p, 60, 352, 960, 3.8, 60, 352, 3.94), SH(c.s16, 142, SI, 1120, 2.42, 142, SI, 2.48), SH(c.s17, 142, SI, 1120, 2.46, 142, SI, 2.54),
    SH(c.sH, -290, 366, 960, 2.55, -290, 372, 2.7), SH(c.sR, 274, 352, 1070, 2.27, 274, 352, 2.34), SH(c.sP, -412, 330, 960, 2.66, -424, 330, 2.9, 0.5), SH(EX, 274, 352, 1070, 2.34, 274, 354, 2.32), SH(c.s21, -146, ST, 960, 2.55, -146, ST, 2.62),
  ];
  function shot(t) { let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1].t0) i++; const q = SHOTS[i], end = i < SHOTS.length - 1 ? SHOTS[i + 1].t0 : c.filmEnd;
    let C = q.B ? mixC(q.A, q.B, q.d ? sm3(clamp((t - q.t0) / q.d)) : clamp((t - q.t0) / (end - q.t0))) : q.A;
    if (t >= c.slam && t < c.slam + 0.4) { const u = t - c.slam; C = { ...C, y: C.y + 10 * Math.exp(-u * 12) * cos(u * 62), x: C.x + 5 * Math.exp(-u * 12) * sin(u * 71) }; }   // the slam shakes the room once
    if (t >= c.knock && t < c.knock + 0.25) { const u = t - c.knock; C = { ...C, y: C.y + 4 * Math.exp(-u * 14) * cos(u * 60) }; }
    return { s: "shop", C, noBlur: true }; }

  /* ================= the people ================= */
  const say = (t, ...ids) => ids.reduce((a, id) => a + (t > LS(id) && t < LE(id) ? 0.55 + 0.38 * sin((t - LS(id)) * 24) : 0), 0);
  const nod = (t, ...ids) => ids.reduce((a, id) => a + (t > LS(id) && t < LE(id) ? sin((t - LS(id)) * 13) : 0), 0);
  const base = (t, ph, o) => Object.assign({ bob: 1.2 * sin(t * 2.2 + ph), head: 1.2 * sin(t * 1.3 + ph * 2), blink: blink(t, ph), look: 0, lookY: 0, turn: 0, mood: "calm", noL: 1, noR: 1, x: 0 }, o);
  const lk = (o, v, vy = 0) => { o.look = clamp(v, -10, 10); o.turn = clamp(v / 26, -0.6, 0.6); o.lookY = vy; return o; };
  const roar = (o, t, a, b, k) => { if (t > a && t < b) { o.mood = "roar"; o.loud = 1; o.mouthL = k * (1 + 0.06 * sin((t - a) * 34)); o.blink = 0; o.flush = 0.6; o.wide = 1.12; o.pupS = 0.8; } return o; };
  const CH = (t) => (t < c.s4 + 0.2 ? [LS("l3a"), LE("l3a"), 1] : [LS("l14a"), LE("l14a"), 1.2]);

  /* the whole shop breathes out: shoulders up on the first frames, then down, eyes shut */
  const sigh = (o, t, d) => { const u = E(EX + 0.05 + d, EX + 0.3 + d, t, sm3); o.bob = lerp(7, -7, u); o.headY = 5 * u; o.blink = 0; o.wide = 1; o.pupS = 1; o.mood = u > 0.35 ? "bliss" : "stunned"; return o; };

  function harAt(t) {
    const o = { x: CX, sit: SIT, noLegs: 1, noL: 1, noR: 1, bob: 0.8 * sin(t * 2.1), head: tilt(t), lean: 0, blink: blink(t, 0.3), mood: "calm", look: 0, lookY: 0, turn: 0, talk: say(t, "l1", "l4", "l9", "l11", "l15", "l16", "l18") };
    if (t < c.s2) { lk(o, 0, 0); o.mood = "joy"; o.wide = 1.05; o.blink = 0; o.lookY = ease(t, [[0, 2], [0.5, 0]]); return o; }
    if (t < c.s4) { lk(o, -8); o.mood = t < c.gust1 ? "calm" : "nervous"; o.blink = 0; return o; }
    if (t < c.s5) { const f = E(c.fan + 0.12, c.fan + 0.3, t); o.mood = f > 0.5 ? "bliss" : t < LE("l4") ? "ouch" : "nervous"; o.blink = 0; if (f <= 0.5) lk(o, f > 0 ? 8 : 0, 0); o.lean = 0; return o; }
    if (t < c.s5c) { o.mood = t < c.crk2 ? "bliss" : "panic"; o.blink = 0; lk(o, t < c.crk2 ? 0 : -9); o.wide = 1.1; return o; }
    if (t < c.s8b) { o.mood = t < c.crk3 ? "nervous" : "panic"; o.blink = 0; lk(o, t < c.crk3 ? -6 : 0); o.wide = t < c.crk3 ? 1.05 : 1.24; o.pupS = t < c.crk3 ? 1 : 0.74; return o; }
    if (t < c.s9) { o.mood = t < c.knock ? "ouch" : "stunned"; o.blink = 0; o.wide = lerp(1.05, 1.25, E(c.crk4, c.knock, t)); o.pupS = 0.8; lk(o, lerp(-4, 6, E(c.crk4, c.knock, t)), 3); return o; }
    if (t < c.s10) { o.mood = "begT"; o.blink = 0; o.wide = 1.3; o.pupS = 0.66; o.mouth = 1.6; o.lean = 5 * sin((t - c.s9) * 7) * (1 - E(c.s10 - 0.25, c.s10 - 0.05, t)); lk(o, 9, 1); return o; }
    if (t < c.s12) { lk(o, 9, t < LS("l11") ? -2 : 0); o.mood = t < c.cut0 ? "nervous" : "small"; o.blink = 0; o.wide = t < c.cut0 ? 1.14 : 1.05; if (t > c.cut0) { lk(o, 7 * sin((t - c.cut0) * 5), -3); } return o; }
    if (ch2(t)) { const [a, b, k] = CH(t); lk(o, -9, 0); return roar(o, t, a - 0.05, b + 0.1, 0.92 * k); }
    if (t < c.krc) { lk(o, 0, -4); o.mood = t < c.s13 ? "warm" : "warm"; return o; }
    if (t < c.s15p) { const q = clamp((t - LS("l15")) / 0.9); const k = E(c.krc, c.krc + 0.1, t); const J0 = LS("l15") - 0.14; o.mood = t < J0 ? "scared" : t < LS("l15") - 0.03 ? "awe" : t < LE("l15") ? "laugh" : "joy"; if (t < J0) o.talk = 0.8; o.mouth = t < J0 ? 1.1 : 1.35; o.blink = inW(t, J0 - 0.05, J0 + 0.03) ? 1 : 0; o.wide = lerp(1.34, 1.08, E(J0, J0 + 0.16, t)); o.pupS = lerp(0.66, 1, E(J0, J0 + 0.1, t)); const s = sin(q * PI * 2.2) * (q < 1 ? 1 : 0); o.faceX = 11 * s; o.look = 6 * s; o.head = tilt(t) + 3 * s * k; return o; }
    if (t < c.s16) { const u = E(c.s15p + 0.1, c.s15p + 0.3, t); o.mood = "awe"; o.wide = lerp(1.05, 1.16, u); o.lookY = -7 * u; o.look = -4 * u; o.blink = inW(t, c.blk, c.blk + 0.1) ? 1 : 0; return o; }
    if (t < c.s17) { const p = E(c.pt16, c.pt16 + 0.14, t); o.mood = p < 0.5 ? "furious" : "yell"; o.mouth = 1.8; o.wide = 1.26; o.pupS = 0.72; o.blink = 0; o.flush = 0.8; lk(o, lerp(8, 9, p), lerp(0, -5, p)); o.lean = 0; o.bob = 3 * sin((t - c.s16) * 14) * (1 - p); return o; }
    if (t < c.sH) { lk(o, 9, 0); o.mood = pick(t, [[0, "panic"], [c.crk5 + 0.05, "small"], [LS("l19") + 0.1, "stunned"]]); o.blink = inW(t, LE("l19") - 0.12, LE("l19") - 0.02) ? 1 : 0; o.wide = 1.08; return o; }
    if (t < c.s21) { lk(o, -10, 0); o.mood = "stunned"; o.blink = 0; o.wide = 1.12; o.pupS = 0.9; return t >= EX ? sigh(o, t, 0.02) : o; }
    return o; }
  function harJAt(t) { const p = t - c.pat, sq = 3 * pulse(t, c.pat + 0.02, 0.2) + 3 * pulse(t, c.pat + 0.32, 0.2); void p; return { x: -236, y: 0, noL: 1, noR: 1, bob: 1 * sin(t * 2) - sq, head: TILT, lean: 0, blink: blink(t, 0.8), mood: "small", look: 6, lookY: 0, turn: 0.1, wide: 1.06 }; }

  function kenAt(t) {
    const ids = ["l10", "l12", "l17", "l19", "l21", "cta"], o = base(t, 2.1); o.x = KX; o.talk = say(t, ...ids); o.head += 1.8 * nod(t, ...ids); const w = wind(t);
    if (t < c.s2) { o.x = 246; lk(o, -8, 3); o.mood = "warm"; return o; }
    if (t < c.s3) { o.x = 246; if (t >= GX) { o.lean = 5 * w; o.head = 5 * w + 2 * sin(t * 19); } lk(o, -9); o.mood = t < c.gust1 ? "calm" : "wince"; return o; }
    if (t < c.s4) { const [a, b, k] = CH(t); o.x = 246; lk(o, -10); o.lean = -7; o.head = -4 + 2 * sin((t - a) * 30); return roar(o, t, a - 0.05, b, 1.0 * k); }
    if (t < c.s6) { o.x = 338; lk(o, -9); o.mood = "calm"; return o; }
    if (t < c.s10) { o.x = t < c.s8 && t >= c.s7 ? 100 : t < c.s9 ? 300 : 262; o.lean = 4 * w; lk(o, -9); o.mood = "stunned"; return o; }
    if (t < c.cut0) { o.x = 262; const up = E(LS("l10") - 0.02, LS("l10") + 0.12, t) * (1 - E(LS("l10") + 0.36, LS("l10") + 0.5, t)); lk(o, lerp(-9, -4, up), lerp(2, -9, up)); o.head += -5 * up; o.mood = "calm"; o.blink = 0; return o; }
    if (t < c.comb - 0.06) { o.x = lerp(262, 246, E(c.cut0 - 0.04, c.cut0 + 0.14, t)) + 24 * E(CT[1] + 0.04, CT[2], t, sm3); lk(o, -9, 3); o.lean = -4 * E(c.cut0 - 0.04, c.cut0 + 0.14, t); o.bob = 0; o.head = -3 + 2 * sin((t - c.cut0) * 9); o.mood = "calm"; o.blink = 0; return o; }
    if (t < c.s13) { const q = E(c.comb - 0.06, c.comb + 0.22, t); o.x = lerp(270, 296, q); o.lean = lerp(-4, -9, q); o.y = 14 * q; o.head = lerp(-4, -3, q); lk(o, -8, 2); o.mood = "warm"; o.onee = q > 0.7 ? 1 : 0; return o; }
    if (t < c.s15) { const [a, b, k] = CH(t); o.x = 246; lk(o, -10); o.lean = -9; o.head = -5 + 2.4 * sin((t - a) * 34); return roar(o, t, a - 0.05, b, 1.0 * k); }
    if (t < c.s16) { o.x = t < c.s15b ? 244 : t < c.s15p ? 100 : 330; const f = c.combGo + 0.1; lk(o, -9, 0); o.mood = t < c.krc + 0.2 ? "stunned" : t < f + 0.34 ? "warm" : "stunned"; if (t < c.krc + 0.2) { o.blink = 0; o.wide = 1.1; } if (t >= f) { o.bob = 0; o.head = 0; o.blink = 0; o.wide = 1.12; } return o; }
    if (t < c.s17) { o.x = 292; lk(o, -9, 0); o.mood = "stunned"; const p = E(c.pt16 + 0.1, c.pt16 + 0.24, t); lk(o, lerp(-9, -6, p), lerp(1, -8, p)); return o; }
    if (t < c.sH) { o.x = 298; lk(o, ease(t, [[0, -9], [LS("l19") + 0.15, -2]]), 1); o.mood = "dry"; o.head += 5 * pulse(t, LS("l17") + 0.2, 0.3) + 4 * pulse(t, LE("l17") - 0.3, 0.26); if (t > LS("l18") - 0.02) o.mood = "calm"; return o; }
    if (t < c.s21) { o.x = 224; lk(o, -10); o.mood = "dry"; o.blink = 0; o.bob = 0; o.head = 0; if (t >= EX) { sigh(o, t, 0); if (t > LS("l21") - 0.05) o.mood = "calm"; } return o; }
    o.x = -44; o.lean = -2; const z = E(LS("l21") + 0.2, LS("l21") + 0.4, t); lk(o, lerp(-8, 0, z), 0); o.mood = "warm"; o.blink = inW(t % 2.3, 1.1, 1.2) ? 1 : 0; return o; }

  function sitAt(n, t) { const F = n === "f", o = base(t, F ? 1.9 : 3.1), w = wind(t); o.x = F ? XF : XD; o.sit = SIT; o.noLegs = 1; o.talk = F ? 0 : say(t, "l7");
    const sh = (t >= c.s3 && t < c.s4 + 0.1) || (t >= c.s14 && t < c.s15);
    if (sh) { const [a, b, k] = CH(t); o.x = t > c.s13 ? (F ? 448 : 342) : F ? 526 : 386; lk(o, -10); o.lean = F ? -9 : -8; o.head = -3 + 2.4 * sin((t - a) * 31 + (F ? 1 : 2)); o.y = -8 * k; return roar(o, t, a - 0.05, b + 0.1, 1.0 * k); }
    if (t < c.s7) { lk(o, -9); o.mood = "calm"; return o; }
    if (t < c.s8) { lk(o, F ? -6 : -10); const hit = F ? pulse(t, PG - 0.02, 0.26) : 0; o.lean = 13 + 2 * sin(t * 15 + (F ? 1 : 0)) + 7 * hit; o.head = 7 + 2.5 * sin(t * 18 + (F ? 2 : 0)) + 13 * hit; o.mood = F ? (t < PG ? "terrified" : "wince") : "yell"; o.mouth = 1.4; o.blink = 0; o.wide = F ? 1 : 1.1; if (!F) { o.flush = 0.4; o.mood = "furious"; } return o; }
    if (t < c.s15b) { lk(o, -9); o.mood = "nervous"; return o; }
    if (t < c.s16) { /* first Dino, then Faruk: the heads go over the way the cut slopes until it looks level to them, then a small nod with the brows up */ const u = clamp((t - c.s15b) / (c.s15p - c.s15b)), q = E(F ? 0.3 : 0.05, F ? 0.66 : 0.42, u, sm3), z = E(F ? 0.76 : 0.5, F ? 0.84 : 0.6, u), n = pulse(u, F ? 0.76 : 0.54, 0.22); o.x += F ? 16 : 2; lk(o, -9); o.mood = z > 0.5 ? "awe" : "think"; o.head = -30 * q; o.headY = 7 * n; o.wide = 1 + 0.08 * z; o.blink = 0; o.bob = 0; return o; }
    o.x = F ? 450 : 338; lk(o, -10); o.blink = 0; o.bob = 0; o.head = 0; o.mood = F ? "stern" : "stunned"; return t >= EX ? sigh(o, t, F ? 0.05 : 0.02) : o; }

  function tarAt(t) { const o = base(t, 0.6); o.talk = say(t, "l2", "l13", "l20"); o.on = (t >= c.d1 - 0.3 && t < c.s4) || (t >= c.d4 - 0.2 && t < c.s15) || (t >= c.sH - 0.1 && t < c.s21); const nd = 2 * nod(t, "l2", "l13", "l20");
    if (t < c.s4) { const q = E(c.d1 + 0.04, c.d1 + 0.28, t, eo), f = E(c.s3 + 0.1, c.s3 + 0.24, t, eo), z = E(c.shut1 - 0.2, c.shut1, t); o.x = lerp(-300, -268, q) - 14 * f - 34 * z; o.lean = 11 * q * (1 - f) - 5 * f; o.head += nd - 4 * q; lk(o, lerp(9, 6, f)); o.mood = t < c.s3 + 0.08 ? "joy" : "terrified"; if (f > 0) { o.blink = 0; o.wide = 1.2; o.pupS = 0.75; } return o; }
    if (t < c.s15) { const q = E(c.d4 + 0.04, c.d4 + 0.24, t, eo), f = E(c.s14 + 0.06, c.s14 + 0.2, t, eo), z = E(c.slam - 0.14, c.slam, t); o.x = lerp(-300, -266, q) - 10 * f - 34 * z; o.lean = 11 * q * (1 - f) - 9 * z; o.head += nd - 4 * q; lk(o, lerp(9, 7, f)); o.mood = t < c.s14 ? "hopeful" : t < c.slam - 0.1 ? "terrified" : "ouch"; if (f > 0) { o.blink = 0; o.wide = 1.2; o.pupS = 0.75; } return o; }
    if (t < c.sP) { o.x = -296; lk(o, 9); const q0 = Math.max(c.hnd + 0.2, c.sR - 0.32), f = E(q0, q0 + 0.12, t); o.mood = pick(t, [[0, "joy"], [q0 + 0.03, "stunned"], [q0 + 0.16, "terrified"]]); lk(o, 9, 3 * (1 - f)); o.blink = 0; o.wide = 1 + 0.22 * f; o.pupS = 1 - 0.28 * f; o.lean = 5 - 9 * f; o.head += 3 * (1 - f); return o; }
    o.x = lerp(-296, -308, E(c.sP, c.up, t)); lk(o, ease(t, [[0, -8], [LS("l20") + 0.35, 0], [c.tap - 0.1, -8], [c.ok + 0.2, 0]]), ease(t, [[0, 3], [LS("l20") + 0.35, 0]])); o.head += nd; o.mood = pick(t, [[0, "hopeful"], [LS("l20") - 0.05, "joy"]]); o.blink = 0; return o; }
  function ediAt(t) { const o = base(t, 1.9); o.on = t >= c.d2 - 0.2 && t < c.s5c + 0.1; o.talk = say(t, "l5"); const q = E(c.d2, c.d2 + 0.18, t, eo), z = E(c.shut2 - 0.24, c.shut2, t); o.x = lerp(-300, -270, q) - 26 * z; o.lean = 9 * q - 11 * z; o.head += 2 * nod(t, "l5"); lk(o, ease(t, [[0, 9], [c.s5b - 0.02, -3, 0.12], [c.s5b + 0.18, 9, 0.12], [c.s5b + 0.4, 2, 0.12]])); o.mood = t < c.s5b - 0.04 ? "joy" : "laugh"; if (t > c.s5b + 0.4) o.mood = "joy"; o.grin = 1; o.wide = 1.12; o.blink = 0; return o; }
  function emiAt(t) { const o = base(t, 0.9); o.on = t >= c.d3 - 0.2 && t < c.s9; o.s = 1.1; o.sx = 1.2; o.x = -286; o.y = 6; o.blink = inW(t, LE("l6") - 0.1, LE("l6")) ? 1 : 0; o.talk = say(t, "l6", "l8"); o.head += 1.6 * nod(t, "l6", "l8"); lk(o, t < c.s8 ? ease(t, [[0, 0], [LS("l6") + 0.3, 8], [LE("l6") - 0.2, 5]]) : 8, t < c.s8 && t > LS("l6") + 0.3 ? -3 : 0); o.mood = t < c.s8 ? "curious" : "sincere"; o.pupS = 1.14; o.mouth = 0.82; if (t >= c.s8 && o.talk < 0.5) o.talk = 0; o.head += t < c.s8 ? 6 * E(LS("l6") + 0.1, LS("l6") + 0.5, t) : 7 * E(c.s8, c.s8 + 0.4, t); if (t > c.s8c) { lk(o, 9); o.mood = "curious"; } return o; }
  function farSAt(t) { const o = base(t, 1.1), z = E(c.s8c + 0.08, c.shut3, t, sm3), d = E(c.shut3, c.shut3 + 0.2, t); o.on = fF(t); o.x = leaf(0.97, 420)[0] + lerp(172, 128, z); o.lean = -lerp(16, 11, z) * (1 - 0.6 * d); o.head = 8 * (1 - d); lk(o, -9); o.mood = t < c.shut3 ? "wince" : "calm"; o.legL = lerp(12, 18, z) * (1 - 0.5 * d); o.legR = -lerp(16, 10, z) * (1 - 0.5 * d); o.bob = 0; return o; }

  /* ================= arms ================= */
  const off = (...ids) => ids.forEach((id) => setO(id, 0)), hide = off;
  const put = (id, P, r = 0, sx = 1, sy = Math.abs(sx)) => { setO(id, 1); setT(id, `translate(${f1(P[0])} ${f1(P[1])}) rotate(${f1(r)}) scale(${(+sx).toFixed(3)} ${(+sy).toFixed(3)})`); };
  const LEN = 78, HANG = [14, -5];
  const ik = (st, side, H, f = 1, low = 0) => { const m = side ? 1 : -1, S0 = shl(st, side), l = LEN * f * (st.s || 1), u = m * (H[0] - S0[0]), v = H[1] - S0[1], D = Math.min(2 * l * 0.995, Math.hypot(u, v)), ph = Math.atan2(u, v) / D2, h = Math.acos(D / 2 / l) / D2, p = ph < -90 ? ph + 360 : ph, A1 = [p + h, p - h], A2 = [p - h, p + h]; return (low === 2 ? sin(A1[0] * D2) < sin(A2[0] * D2) : low ? cos(A1[0] * D2) > cos(A2[0] * D2) : sin(A1[0] * D2) > sin(A2[0] * D2)) ? A1 : A2; };
  const under = ([a, b]) => [a, b > 90 ? b - 360 : b];   // the forearm comes up past the chest, not round the outside past the face
  const mixA = (a, b, v) => [lerp(a[0], b[0], v), lerp(a[1], b[1], v)];
  const A = (id, st, side, [a1, a2], sl = 0.72, f = 1) => { const m = side ? 1 : -1, l = LEN * f * (st.s || 1), S0 = shl(st, side), El = [S0[0] + m * l * sin(a1 * D2), S0[1] + l * cos(a1 * D2)], H = [El[0] + m * l * sin(a2 * D2), El[1] + l * cos(a2 * D2)], e = byId(id), k = st.s || 1; setO(id, 1);
    if (e.__k !== k) { e.__k = k; e.querySelector(".sk").setAttribute("stroke-width", 23 * k); e.querySelector(".sl").setAttribute("stroke-width", 30 * k); e.querySelector(".hd circle").setAttribute("r", 15 * k); }
    const long = sl > 1; e.querySelector(".sk").setAttribute("d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(El[0])} ${f1(El[1])} L${f1(H[0])} ${f1(H[1])}`); e.querySelector(".sl").setAttribute("d", long ? `M${f1(S0[0])} ${f1(S0[1])} L${f1(El[0])} ${f1(El[1])} L${f1(lerp(El[0], H[0], sl - 1))} ${f1(lerp(El[1], H[1], sl - 1))}` : `M${f1(S0[0])} ${f1(S0[1])} L${f1(lerp(S0[0], El[0], sl))} ${f1(lerp(S0[1], El[1], sl))}`); e.querySelector(".hd").setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])})`); return { H, r: m * (180 - a2) }; };
  const SF = 0.66, lapA = (st, side, f = 1) => ik(st, side, [st.x + (side ? 1 : -1) * (f < 1 ? 31 : 38), YS + (f < 1 ? 304 : 298) + (st.y || 0)], f);   // SF: hands on the own knees, the arms foreshortened towards us = elbows in
  const knees = (id, st, side) => A(id, st, side, lapA(st, side, SF), 1.55, SF);
  /* a hand drawn at the end of an arm: fingers along the forearm */
  const hnd = (id, q, side, k = 1, dr = 0) => put(id, q.H, q.r + dr, (side ? 1 : -1) * k, k);

  /* ================= one frame ================= */
  function pose(t, C) {
    const w = wind(t), H = harAt(t), K = kenAt(t), D = sitAt("d", t), F = sitAt("f", t), T = tarAt(t), Ed = ediAt(t), Em = emiAt(t);
    /* outside */
    for (let i = 0; i < 90; i++) { const v = 46 + (i * 13) % 34, y = 60 + ((i * 71 + v * (t + 9)) % 580), x = -640 + ((i * 137) % 500) + 14 * sin(t * 1.1 + i) + w * 40 * ((y - 60) / 580); setT(`fl${i}`, `translate(${f1(x)} ${f1(y)})`); }
    setO("ledge", t < c.slam ? 1 : 0); for (let i = 0; i < 12; i++) { const u = t - c.slam - (i * 5 % 12) * 0.004; if (u > 0 && u < 0.7) { setO(`ds${i}`, 1); setT(`ds${i}`, `translate(${f1(DX0 + 16 + i * 17.4 + 10 * sin(i * 2.4) * u)} ${f1(DY0 + 14 + (300 + (i * 37) % 160) * u + 900 * u * u)}) rotate(${i * 50 + 160 * u}) scale(${(0.8 + (i % 3) * 0.28).toFixed(2)})`); } else setO(`ds${i}`, 0); }
    P2.pose(byId("tar"), T); P2.pose(byId("edi"), Ed); P2.pose(byId("emi"), Em); CAST.wind("tar", 0); CAST.wind("edi", 9 * w);
    /* the door */
    const a = door(t), HL0 = doorAt(a, C), hp = handle(E(c.hnd, c.hnd + 0.1, t) * (1 - E(c.sP - 0.1, c.sP, t))); void HL0;
    off("ti0", "ti1", "tiF", "ei0", "ei1", "eiF", "eiO", "mi0", "mi1", "miF", "to0", "to1", "toT", "toF");
    if (T.on && t < c.s15) { const g0 = A("ti0", T, 0, ik(T, 0, hp), 1.62); put("tiF", hp, 0, 0.95); void g0; }
    if (Ed.on) { A("ei0", Ed, 0, ik(Ed, 0, hp), 1.62); put("eiF", hp, 0, 0.95); const u = E(LS("l5") + 0.62, LS("l5") + 0.8, t, eo) * (1 - E(c.shut2 - 0.26, c.shut2 - 0.1, t)), q = A("ei1", Ed, 1, mixA(HANG, [40, 150 + 9 * sin(t * 13)], u), 1.62); if (u > 0.4) hnd("eiO", q, 1); }
    if (Em.on) { const z = E(c.s8c, c.s8c + 0.1, t); A("mi0", Em, 0, [22, 8], 1.7); A("mi1", Em, 1, [22, 6], 1.7); void z; [0, 1].forEach((i) => { const q = shl(Em, i); put(`msn${i}`, [q[0] + (i ? 11 : -11), q[1] - 12], i ? 24 : -24, 1.05); }); } else off("msn0", "msn1");
    { const on = Em.on && !(t >= c.s8b && t < c.s8c); ["sc", "scf", "scs", "scW"].forEach((i) => setO(i, on ? 1 : 0)); if (on) { const nk = onHead(Em, [80, 178]), inn = E(c.shut3 - 0.34, c.shut3 - 0.12, t); const wp = onHead({ ...Em, head: Em.head * 0.4 }, [80, 184]); put("scW", wp, 0, 1.3, 1.15); scarfTail("sc", [nk[0] + 30, nk[1] + 14], clamp(w * 1.05) * (1 - inn), t, lerp(236, 130, inn)); if (inn > 0.6) ["sc", "scf", "scs"].forEach((i) => setO(i, 0)); } }
    /* Tarik behind the shut door: the hand on the handle, then the phone */
    if (t >= c.sH - 0.1 && t < c.s21) { const v = E(c.sP - 0.02, c.sP + 0.12, t); if (t < c.sP) { const q = A("to0", T, 0, HANG, 1.62); void q; const h1 = [hp[0] + 6, hp[1]]; A("to1", T, 1, ik(T, 1, h1), 1.62); put("toF", h1, 0, -0.95); } else { const u = E(LE("l20") + 0.05, LE("l20") + 0.2, t, eo), q = A("to1", T, 1, mixA([14, -5], [38, 128], Math.max(u, 0)), 1.62); if (u > 0.4) put("toT", q.H, 6, -1); } void v; }
    phoneT(t, T);
    /* the wall things that move in the wind */
    setT("towel", `rotate(${f1(-w * (42 + 7 * sin(t * 19)))} 300 238)`); setT("calL", `translate(398 148) skewX(${f1(-w * (22 + 8 * sin(t * 23)))}) scale(1 ${(1 - 0.34 * w - 0.08 * w * sin(t * 21)).toFixed(3)}) translate(-398 -148)`);
    poseClock("ck", CK[0], CK[1], 18 * 60 + (t < c.s9 ? 25 + 15 * clamp((t - 0) / c.s9) * 0.4 : t < c.cut0 ? 40 : t < c.s12 ? lerp(40, 55, E(c.cut0, c.cut1 + 0.1, t, sm3)) : t < c.sP ? 55 : 57));
    /* the bench */
    P2.pose(byId("far"), Object.assign(F, { on: !fF(t) })); P2.pose(byId("din"), D); setT("lapF", `translate(${F.x} 0)`); setT("lapD", `translate(${D.x} 0)`); setT("benchG", `translate(${D.x - XD} 0)`); setO("lapF", fF(t) ? 0 : 1); CAST.wind("far", 24 * w * (0.85 + 0.15 * sin(t * 26))); CAST.wind("din", 30 * w * (0.85 + 0.15 * sin(t * 24))); flap("fF", F, F.on ? w : 0, t); flap("fD", D, w, t);
    const ch = (t >= c.s3 && t < c.s4 + 0.1) || (t >= c.s14 && t < c.s15), hold = t >= c.s7 && t < c.s8; off("faO0", "faO1", "fb0", "diO0", "diO1", "diP");
    if (ch) { /* Dino points past Kenan's chest, Faruk makes a trumpet of his hands (his left arm goes behind Dino) */ const j = 4 * sin(t * 33), S0 = shl(D, 0), q = A("di0", D, 0, ik(D, 0, [S0[0] - 98, S0[1] - 22 + j], 1, 1), 1.62); put("diP", q.H, -84 + j, -1); knees("di1", D, 1);
      const m = onHead(F, [80, 146]), a = F.lean + F.head, h0 = [m[0] - 50, m[1] + 27 + j * 0.5], h1 = [m[0] + 51, m[1] + 25 + j * 0.5]; off("fa0"); A("fb0", F, 0, ik(F, 0, h0), 1.62); A("fa1", F, 1, ik(F, 1, h1), 1.62); put("faO0", h0, 10 + a, -0.7); put("faO1", h1, -12 + a, 0.7); }
    else if (hold) { /* Dino: one hand on the bench, one in Faruk's sleeve; Faruk holds the far end */ A("di0", D, 0, ik(D, 0, [D.x - 66, 566]), 1.62); const q = A("di1", D, 1, ik(D, 1, [F.x - 44, 470]), 1.62); void q; A("fa0", F, 0, ik(F, 0, [F.x - 30, 566]), 1.62); A("fa1", F, 1, ik(F, 1, [F.x + 76, 566]), 1.62); }
    else { ["di", "fa"].forEach((n) => { const st = n === "di" ? D : F; if (n === "fa" && fF(t)) { off("fa0", "fa1"); return; } knees(n + "0", st, 0); knees(n + "1", st, 1); }); }
    if (hold && t > PG - 0.26) { /* the magazine page: comes spinning from the left, smacks into his face and sticks */ const p = onHead(F, [80, 112]), u = clamp((t - PG + 0.26) / 0.26), z = clamp((t - PG) / 0.16), sq = t < PG ? 1 : 1 + 0.3 * (1 - z) * cos(z * 7); put("page", [lerp(p[0] - 330, p[0], u), lerp(p[1] - 96, p[1], u * u) - 30 * sin(u * PI)], lerp(-330, F.head + F.lean, u) + (t < PG ? 0 : 3 * sin(t * 21)), t < PG ? lerp(0.55, 0.95, u) : sq, t < PG ? lerp(0.55, 0.95, u) * (0.45 + 0.55 * Math.abs(cos(u * 8))) : 2 - sq); } else hide("page");
    /* Faruk at the door */
    off("fs0", "fs1", "fsF0", "fsF1"); if (fF(t)) { const Q = farSAt(t); P2.pose(byId("farS"), Q); CAST.wind("farS", 22 * w); const p0 = leaf(0.965, 372), p1 = leaf(0.965, 452), q0 = A("fs0", Q, 0, ik(Q, 0, p0), 1.62), q1 = A("fs1", Q, 1, ik(Q, 1, [p1[0] + 4, p1[1]], 1, 1), 1.62); hnd("fsF0", { H: q0.H, r: -40 }, 0, 0.72); hnd("fsF1", { H: q1.H, r: -46 }, 0, 0.72); }
    /* Haris + the cape */
    P2.pose(byId("har"), H); if (H.mood === "ouch" && t < c.s5) oneEye("har", 1); else oneEye("har", 0);
    const st = CT.filter((x) => t >= x).length; CAST.neck("har", H.head); CAST.cut("har", st, -0.42 * H.head, w * (0.85 + 0.15 * sin(t * 23)));
    { const sl = clamp((t - c.combGo) / (c.combOff - c.combGo)), on = t >= c.comb + 0.12 && t < c.combGo + 0.44, y = 0, jig = t > c.krc && t < c.krc + 0.2 ? -7 * sin((t - c.krc) / 0.2 * PI) : 0; const x = -150 * Math.pow(clamp((t - c.combGo) / 0.44), 1.8);
      CAST.combAt("har", on, x, y + jig); void sl;
      if (t >= c.combGo + 0.44 && t < c.combGo + 1.0) { const u = t - c.combGo - 0.44, P = combEnd; put("combF", [P[0] - 330 * u, P[1] + 260 * u + 1500 * u * u], -TILT - 330 * u); } else hide("combF"); }
    const up = Math.max(E(c.gust1, c.gust1 + 0.14, t, eo) * (1 - E(c.drop4 + 0.02, c.drop4 + 0.3, t, sm3)), 0), cof = E(c.off19, c.off19 + 0.26, t, (x) => x * x), hasC = cof < 1 && t < c.sH;
    setO("cape", hasC ? 1 : 0); setT("cape", `translate(${f1(CX + 250 * cof)} ${f1(120 * cof)}) scale(${(1 - 0.5 * cof).toFixed(3)} ${(1 - 0.3 * cof).toFixed(3)})`); setT("capeU", `translate(${CX} 0)`); if (hasC) capePose(t, 30 * clamp(H.head / TILT), w * (t < c.gust1 + 0.02 ? 0 : 1) * 0.8, up);
    setO("cpS", 1); setO("hLap", cof > 0 || t >= c.sH || up > 0.05 ? 1 : 0); setT("hLap", `translate(${CX} 0)`); if (cof > 0 || t >= c.sH) { A("hb0", H, 0, lapA(H, 0)); A("hb1", H, 1, lapA(H, 1)); } else off("hb0", "hb1");
    off("ha0", "ha1", "haF0", "haF1", "haP", "ring", "haR");
    if (t < c.s2) { const q = A("ha0", H, 0, ik(H, 0, [CX - 52, 512 + 2 * sin(t * 3)]), 1.3); put("ring", [q.H[0] + 6, q.H[1] - 26], -5, 1.02); put("haR", [q.H[0] + 4, q.H[1] + 2], 90, 0.9); }
    else if (t >= c.s4 && t < c.s5) { const u = E(c.drop4 + 0.12, c.drop4 + 0.3, t, eo) * (1 - E(c.fan + 0.02, c.fan + 0.2, t)); if (u > 0.42) { const q = A("ha0", H, 0, mixA([20, -20], under(ik(H, 0, [CX - 34, YS + 190])), u), 1.2); put("haF0", [q.H[0] + 2, q.H[1] - 4], 38, -0.62 * clamp((u - 0.4) / 0.3)); } }
    else if (t >= c.s16 && t < c.s17) { const u = E(c.s16, c.s16 + 0.12, t, eo), p = E(c.pt16, c.pt16 + 0.14, t, eo), j = 3 * sin(t * 30) * (1 - p), P0 = onHead(H, [10, 124]), P1 = onHead(H, [152, 104]);
      const q0 = A("ha0", H, 0, mixA([30, 20], ik(H, 0, [P0[0] - 6 + j, P0[1]]), u), 1.16); put("haF0", [P0[0] - 6 + j, P0[1]], 14, -0.72);
      const q1 = A("ha1", H, 1, mixA(mixA([30, 20], ik(H, 1, [P1[0] + 8 + j, P1[1]]), u), [146, 166], p), 1.16); if (p < 0.4) put("haF1", [q1.H[0], q1.H[1]], -14, 0.72); else hnd("haP", q1, 1); void q0; }
    /* drops from the wet hair */
    [0, 1, 2].forEach((i) => { const u = (t - 0.14 - i * 0.42) / 0.55; if (u > 0 && u < 1 && t < c.s2) { put(`dr${i}`, [CX + [-72, 66, -58][i], YS + 160 + 190 * u * u], 0, 1.3); } else hide(`dr${i}`); });
    /* Kenan */
    const fr = inF(t); off("kb0", "kb1", "ke0", "ke1", "keF0", "keF1", "keO1", "keS", "keP", "keT", "ke2", "dry", "sci", "cmbK");
    if (!fr) { P2.pose(byId("ken"), K); oneEye("ken", K.onee); CAST.wind("ken", 20 * w * (0.85 + 0.15 * sin(t * 25))); flap("fK", K, w * (t < c.s4 ? 1 : 0.8), t);
      const sci = (P, r) => { put("sci", P, r, 0.92); }, cb = (P, r) => { put("cmbK", P, r, 0.8); };
      const rest1 = () => { const q = A("ke1", K, 1, HANG); return q; };
      if (t < c.s2 || (t < c.s3 && t < c.gust1)) { const P = [CX + 57 + 3 * sin(t * 6), YS + 17 + 3 * sin(t * 9)], q = A("ke0", K, 0, ik(K, 0, P, 1, 2), 0.66); sci([q.H[0] - 9, q.H[1] + 1], -98 + 7 * sin(t * 18)); put("keF0", q.H, 30, -0.92); const r = A("ke1", K, 1, [26, 128]); cb([r.H[0] - 8, r.H[1] - 12], -62); put("keF1", r.H, 0, 0.9); }
      else if (t < c.s3) { const u = E(c.gust1, c.gust1 + 0.14, t, eo), q = A("ke0", K, 0, ik(K, 0, [lerp(CX + 57, K.x - 74, u) + 56 * sin(u * PI), lerp(YS + 17, 556, u)], 1, u < 0.5 ? 2 : 0)); sci([q.H[0] - 6 * u, q.H[1] + 6 * u], lerp(-98, 200, u)); put("keF0", q.H, 20, -0.9); const P = onHead(K, [122, 78]), r = A("ke1", K, 1, mixA([26, 128], ik(K, 1, [P[0] + 24, P[1] - 4]), u)); put("keS", [r.H[0] - 4, r.H[1]], -78, -0.7); }
      else if (ch && ch1(t)) { const j = 4 * sin(t * 35), q = A("ke0", K, 0, [24, 164 + j]); put("keP", q.H, -84 + j, -1); A("ke1", K, 1, HANG); }
      else if (ch) { A("kb0", K, 0, HANG); A("kb1", K, 1, HANG); }
      else if (t >= c.s4 && t < c.s6) { const u = E(c.fan, c.fanUp, t, eo), vis = t >= c.fan && t < c.s5c + 0.6, z = [lerp(310, 226, u), 452 + 3 * sin(t * 6)]; if (vis) { const q = A("ke0", K, 0, ik(K, 0, z)); put("dry", [q.H[0] - 20, q.H[1] - 48], 6 + 2 * sin(t * 6), 0.92); put("keF0", q.H, 4, -0.92); } rest1(); }
      else if (t < c.s10) { A("ke0", K, 0, HANG); rest1(); }
      else if (t < c.cut0) { const u = E(LS("l10") + 0.34, LS("l10") + 0.56, t, eo), q = A("ke0", K, 0, mixA([26, 60], [10, 164], u)); sci([q.H[0] - 2, q.H[1] - 8], lerp(-60, -12, u)); put("keF0", q.H, 10, -0.9); const r = A("ke1", K, 1, [18, 20]); cb([r.H[0], r.H[1] + 4], 74); }
      else if (t < c.comb + 0.12) { /* cutting: his arm works from BEHIND the head, only the hand and the blades are in front, always over hair, never over the face. Top, left side, right side, then one level snip along the fringe */
        const hc = onHead(H, [80, 106]), W0 = [[c.cut0 - 0.02, 104, -30, -40], [CT[0] - 0.12, 40, -104, -92], [CT[0] + 0.02, 4, -104, -92], [CT[1] - 0.03, -14, -92, -128], [CT[1] + 0.03, -10, -88, -134], [CT[2] - 0.03, 72, -78, -176], [CT[2] + 0.03, 72, -68, -176], [CT[3] - 0.05, 80, -31, -90], [CT[3] + 0.04, 68, -31, -90], [c.cut1 - 0.01, 100, 16, 4]];
        let k = 0; while (k < W0.length - 2 && t >= W0[k + 1][0]) k++; const a = W0[k], b = W0[k + 1], v = E(a[0], b[0], t, sm3), P = [1, 2, 3].map((i) => lerp(a[i], b[i], v)), sn = CT.reduce((m, x) => Math.max(m, pulse(t, x - 0.08, 0.14)), 0);
        const up = E(c.cut1 - 0.01, c.comb + 0.1, t, sm3), fetch = t >= c.cut1 - 0.01, tgt = fetch ? [hc[0] + lerp(100, 78, up), hc[1] + lerp(16, -96, E(c.cut1 - 0.01, c.comb + 0.03, t, eo))] : [hc[0] + P[0], hc[1] + P[1]], q = A("kb0", K, 0, ik(K, 0, tgt));
        const q1 = A("kb1", K, 1, mixA([18, 20], ik(K, 1, [186, 470], 1, 1), E(c.cut0 - 0.04, c.cut0 + 0.16, t))); if (t < c.cut0 + 0.1) { cb([q1.H[0], q1.H[1] + 4], 74); put("keF1", q1.H, 0, 0.9); }
        if (!fetch) { sci([q.H[0] - 9, q.H[1] + 1], P[2] + 13 * sn); put("keF0", q.H, 26, -0.92); } else if (up > 0.12) { /* the comb stands up in his hand and lies down level */ const g0 = 84 * (1 - up) * D2; put("cmbK", [q.H[0] - 78 * cos(g0) - 11 * sin(g0), q.H[1] + 11 * cos(g0) - 78 * sin(g0)], g0 / D2, 1); put("keF0", q.H, 8, -0.92); } }
      else if (t < c.s13) { const u = E(c.comb + 0.16, c.comb + 0.36, t), hc = onHead(H, [80, 106]), q = A("kb0", K, 0, mixA(ik(K, 0, [hc[0] + 78, hc[1] - 96]), ik(K, 0, [185, 326]), u)); if (u > 0.5) put("keT", [q.H[0], q.H[1]], -4, -0.94); else put("keF0", q.H, 8, -0.92); const r = A("ke1", K, 1, mixA([-60, -20], HANG, E(c.comb + 0.12, c.comb + 0.34, t))); sci([r.H[0], r.H[1] + 8], 170); }
      else if (t < c.s17) { A("ke0", K, 0, HANG); rest1(); }
      else if (t < c.sH) { const v = E(c.s17, c.push + 0.02, t, eo), rel = E(LE("l17") + 0.05, LE("l17") + 0.3, t), P = onHead(H, [122, 66]), z = [P[0] + 44, P[1] - 22], Kq = mixA(mixA(ik(K, 0, [z[0] + 34, z[1] - 62]), ik(K, 0, z), v), HANG, rel >= 1 ? 1 : 0), q = A("ke0", K, 0, rel > 0 && rel < 1 ? ik(K, 0, [lerp(z[0], K.x - 66, rel) + 26 * sin(rel * PI), lerp(z[1], 566, rel)]) : Kq); if (rel < 0.6) put("ke2", q.H, lerp(-60, -118, v), -0.95); else if (cof <= 0 && t > LS("l19")) { const nk = E(LS("l19"), c.off19, t), q2 = A("ke0", K, 0, mixA(HANG, ik(K, 0, [CX + 104, YS + 214]), nk)); put("keF0", q2.H, 0, -0.95); } else if (cof > 0) { const q2 = A("ke0", K, 0, mixA(ik(K, 0, [CX + 104, YS + 214]), [40, 20], cof)); put("keF0", q2.H, 0, -0.95); } rest1(); }
      else { A("ke0", K, 0, HANG); rest1(); }
    } else { const J = harJAt(t); P2.pose(byId("harJ"), J); CAST.cut("harJ", 4); CAST.neck("harJ", TILT); CAST.combAt("harJ", 0); P2.pose(byId("kenF"), K); const nk = [J.x + 8, FY - 432 + 176 - J.bob], sq = pulse(t, c.pat, 0.24) + pulse(t, c.pat + 0.3, 0.24); put("hjS", nk, 0, 1); setT("hjW", `translate(6 ${f1(-1 + 3 * sq)}) rotate(30) scale(1 ${(1 - 0.06 * sq).toFixed(3)})`); const q0 = A("hj0", J, 0, ik(J, 0, [J.x - 20, 488]), 1.62); put("ringJ", [q0.H[0] + 6, q0.H[1] - 26], -5, 1.02); put("hjF", [q0.H[0] + 4, q0.H[1] + 2], 90, 0.9); A("hj1", J, 1, HANG, 1.62);
      const pt = pulse(t, c.pat, 0.24) + pulse(t, c.pat + 0.3, 0.24), done = E(c.pat + 0.66, c.pat + 0.95, t), z = [J.x + 104 + 12 * (1 - pt), nk[1] + 34], fs = lerp(0.72, 1, done), q = A("kf0", K, 0, mixA(ik(K, 0, z, fs, 1), HANG, done), lerp(0.5, 0.72, done), fs); if (done < 0.97) put("kfF", [q.H[0] - 4 * (1 - done), q.H[1]], lerp(-84, -178, done), -0.74); else hide("kfF"); A("kf1", K, 1, HANG); }
    /* warm air */
    [0, 1, 2].forEach((i) => { const on = t > c.fanUp && t < c.s5, u = ((t * 1.8 + i / 3) % 1), x = 128 - 60 * u, y = 396 + i * 15; if (on) { setO(`wa${i}`, 0.75 * sin(u * PI)); setA(`wa${i}`, "d", `M${f1(x)} ${y} q-9 -7 -18 0 t-18 0`); } else setO(`wa${i}`, 0); });
    fly(t, w, H);
  }
  const combEnd = (() => { const a = -TILT * D2, P = [-150, -88], hc = [CX, YS + 106]; return [hc[0] + P[0] * cos(a) - P[1] * sin(a), hc[1] + P[0] * sin(a) + P[1] * cos(a)]; })();
  /* one eye pinched shut (screen right for Kenan, left for Haris) */
  const oneEye = (id, on) => { const b = byId(id), O = b.querySelector(".eyesO"), Cc = b.querySelector(".eyesC"); if (!O.__c) { O.__c = [...O.querySelectorAll("circle")].filter((e) => e.parentNode === O); O.__p = [O.querySelector(".pupL"), O.querySelector(".pupR")]; O.__k = [...Cc.children]; } const s = id === "ken" ? 1 : 0; O.__c[s].style.display = on ? "none" : ""; O.__p[s].style.display = on ? "none" : ""; if (on) { Cc.setAttribute("opacity", 1); Cc.__o = 1; } O.__k[1 - s].style.display = on ? "none" : ""; };

  /* things in the air: pure functions of t; each flies through once */
  const EV = [[() => c.gust1 + 0.02, 0, 6, 1], [() => c.d2 + 0.12, 0, 4, 0.8], [() => c.shut2 - 0.5, 4, 8, 0.9], [() => c.d3 + 0.2, 0, 6, 1], [() => c.s7 - 0.05, 6, 12, 1], [() => c.s8b - 0.2, 0, 5, 1], [() => c.d4 + 0.12, 5, 9, 0.9]];
  function fly(t, w, H) {
    const P = {}; for (const [f, a, b, k] of EV) { const t0 = f(); for (let i = a; i < b; i++) { const u = t - t0 - (i - a) * 0.07; if (u > 0 && u < 1.5) P[i] = [u, k, i, t0]; } }
    for (let i = 0; i < 12; i++) { const q = P[i]; if (!q) { hide(`pp${i}`); continue; } const [u, k] = q, x0 = q[3] === c.s7 - 0.05 ? 220 : -140, x = x0 + (330 + (i * 53) % 190) * k * u * 1.5, y = (i % 2 ? 176 + (i * 17) % 44 : 486 + (i * 23) % 70) + 22 * sin(u * 3.2 + i) + (i % 2 ? -10 : 44) * u; put(`pp${i}`, [x, y], 40 * i + 420 * u * (i % 2 ? 1 : -1), 0.55 + 0.45 * Math.abs(cos(u * 8 + i)), 1); }
    const U = [[c.gust1 + 0.04, 0, 9], [c.d4 + 0.14, 9, 14]]; for (let i = 0; i < 16; i++) { let on = 0; for (const [t0, a, b] of U) { const u = t - t0 - (i - a) * 0.03; if (i >= a && i < b && u > 0 && u < 0.9 && !chS(t)) { put(`tf${i}`, [CX - 90 + (i * 41) % 170 + 560 * u, (t0 === c.d4 + 0.14 ? 480 - (i * 37) % 150 - 160 * u : 566 - (i * 37) % 70 - 70 * u) + 30 * sin(u * 9 + i)], 500 * u + i * 40, 1.1); on = 1; } }
      const s4 = i >> 2, m = i & 3, t0 = CT[s4] - 0.01 + m * 0.02, u = t - t0; if (u > 0 && u < 0.6 && t < c.s13) { /* the locks of each step fall to the left or to the right of the face, never across it */ const hc = onHead(H, [80, 106]), sd = [m % 2 ? 1 : -1, -1, 1, m % 2 ? 1 : -1][s4], x0 = [sd * (52 + 16 * m / 3), -76 + 5 * m, 78 + 6 * m, sd * (66 + 6 * m)][s4], y0 = [-84, -44 + 24 * m, -40 + 26 * m, -36][s4]; put(`tf${i}`, [hc[0] + x0 + sd * (60 + 14 * m) * u, hc[1] + y0 - 40 * u + 900 * u * u], 60 * i + sd * 320 * u, 1.55 - 0.12 * m); on = 1; } if (!on) hide(`tf${i}`); }
    for (let i = 0; i < 34; i++) { const s = gp(t, c.d3 + 0.1, c.shut3 - 0.05, 1, 0.12), v = 620 + (i * 61) % 320, x = -300 + ((i * 97 + v * t) % 620), y = 190 + (i * 83) % 430 + 12 * sin(t * 6 + i); if (s > 0.02 && (t < c.s7 || (t >= c.s8 && t < c.s8b) || t >= c.s8c)) { setO(`sn${i}`, 0.9 * s * clamp((x + 300) / 60)); setT(`sn${i}`, `translate(${f1(x)} ${f1(y)}) rotate(4)`); } else setO(`sn${i}`, 0); }
  }

  /* ================= Tarik's phone (HandPhone.grip + the real booking step), behind the glass ================= */
  let rig = null; const PS = 0.42;
  function init() { const st = document.createElement("style"); st.textContent = AppS.css; document.head.appendChild(st); rig = HandPhone.grip({ skin: [S.a, "#DDA67B"] }); const ph = IPhone.create(rig.screenHost, { id: "ptar", time: "18:57", battery: 64, glare: false }); ph.content.innerHTML = AppS.html("ap"); rig.el.style.zIndex = 0; byId("phT").appendChild(rig.el); }
  function phoneT(t, T) { const on = t >= c.ph && t < c.s21, v = on ? "visible" : "hidden"; if (rig.el.style.visibility !== v) rig.el.style.visibility = v; if (t >= c.sP && t < c.s21 && !on) A("to0", T, 0, HANG, 1.62); if (!on) return;
    const q = E(c.ph, c.up, t, e3), X = T.x, Wr = [lerp(X - 66, X - 152, q), lerp(560, 552, q)], r = lerp(-26, 0, q), ps = lerp(0.2, PS, q), a = r * D2, x = HandPhone.WR[0] * ps, y = HandPhone.WR[1] * ps;
    rig.el.style.transform = `translate(${f1(Wr[0] - (x * cos(a) - y * sin(a)))}px,${f1(Wr[1] - (x * sin(a) + y * cos(a)))}px) rotate(${r.toFixed(2)}deg) scale(${ps.toFixed(4)})`;
    A("to0", T, 0, ik(T, 0, Wr), 1.62); AppS.pose("ap", t, { sw: c.sweep, tap: c.tap, ok: c.ok }); }

  /* ================= bubbles: beside the speaker's head; dialogue only ================= */
  const hd = (fn, u = 96) => (t) => { const p = fn(t), q = onHead(p, [80, 106]); return { Zl: 1000, x: q[0], y: q[1] - u * (p.s || 1) }; };
  const heads = { tarik: hd(tarAt, 104), edin: hd(ediAt, 108), emir: hd(emiAt, 92), dino: hd((t) => sitAt("d", t)), kenan: hd(kenAt), haris: hd(harAt, 100), harC: (t) => { const q = onHead(harAt(t), [80, 106]); return { Zl: 1000, x: q[0], y: q[1] - 128 }; }, svi: (t) => { const p = hd((u) => sitAt("d", u))(t); return { Zl: 1000, x: p.x, y: p.y - 34 }; } };
  const B = (id, who, lines, o = {}) => Object.assign({ who, a: LS(id) - 0.03, b: LE(id) + 0.03, lines, fx: 1 }, o), wd = (id, n) => W.LINES[id].words[n];
  const bubbles = [
    B("l1", "haris", ["Večeras je", "prosim, u sedam!"], { a: -0.3, at: 0.3, b: c.s2 }), B("l2", "tarik", ["Ima l' gužve?"], { a: c.s2 + 0.04, b: GX, at: LS("l2") + 0.4 }), B("l3a", "svi", ["VRATAAA!"], { a: c.s3, b: c.s3b, k: 1.5, at: c.s3 + 0.3 }),
    B("l4", "haris", ["Au. Vrat."], { a: c.s4 + 0.16, at: LS("l4") + 0.5, b: LE("l4") + 0.1 }), B("l5", "edin", ["Radite?"], { a: c.s5 + 0.06, b: c.s5b, at: LS("l5") + 0.3 }), B("l5", "edin", ["E super,", "doći ću sutra!"], { a: c.s5b, b: c.s5c, at: c.s5b + 0.5 }),
    B("l6", "emir", ["Kod vas", "nešto puše."], { b: c.s7, at: LS("l6") + 0.5 }), B("l7", "dino", ["Jesi l' ti rođen", "u tramvaju?!"], { a: c.s7, b: c.s8, at: LS("l7") + 0.6 }), B("l8", "emir", ["Jesam."], { a: c.s8, b: wd("l8", 1) - 0.03, at: c.s8 + 0.2 }), B("l8", "emir", ["U trojci."], { a: wd("l8", 1) - 0.03, b: c.s8b, at: c.s8 + 0.2 }),
    B("l9", "haris", ["Kenane,", "ukočio sam se!"], { a: c.s9, b: c.s10, at: c.s9 + 0.2 }), B("l10", "kenan", ["Ne mrdaj."], { a: c.s10, b: LS("l11") - 0.02 }), B("l11", "haris", ["Ne mogu!"], { b: c.cut0 + 0.06 }), B("l12", "kenan", ["Pod libelu."], { a: LS("l12"), b: c.s13, at: LS("l12") + 0.5 }),
    B("l13", "tarik", ["A sad?"], { a: c.s13 + 0.06, b: c.s14 }), B("l14a", "svi", ["VRATAAA!"], { a: c.s14, b: c.s14b, k: 1.75, at: c.s14 + 0.4 }), B("l15", "haris", ["Prošlo je!"], { b: c.combGo + 0.16 }),
    B("l16", "haris", ["Kenane!", "Nakrivo je!"], { a: c.s16, b: c.pt16 }), B("l16", "haris", ["Pet do", "sedam je!"], { a: c.pt16, b: c.s17 }), B("l17", "kenan", ["Eto. Tako drži."], { b: LS("l18") - 0.02, at: LS("l17") + 0.7 }), B("l18", "haris", ["Dokle?"], { b: LS("l19") - 0.02 }), B("l19", "kenan", ["Dok ne kaže da."], { b: c.sH }),
    B("l20", "tarik", ["Ima u", "pola osam!"], { a: Math.max(LS("l20") - 0.02, c.sP), b: Math.min(LE("l20") + 0.15, EX), at: LS("l20") + 0.4 }), B("l21", "kenan", ["Nek ti klijenti", "zakazuju u aplikaciji,"], { a: c.s21, b: wd("l21", 6) - 0.03, at: c.s21 + 0.8 }), B("l21", "kenan", ["a ne na vratima."], { a: wd("l21", 6) - 0.03, b: LE("l21"), at: c.s21 + 0.8 }),
  ];
  return { sets: [["shop", {}]], shot, pose: { shop: pose }, bubbles, heads, sharp: [[0, c.filmEnd]], init };
};
