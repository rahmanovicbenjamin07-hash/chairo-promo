/* lib/building.js: THE BUILDING, cut open from the front. A real dollhouse box in perspective: the front edge at Z 1000, the back wall at Z ZB, floor / ceiling / side walls are drawn between them every frame, so a moving camera sees into the rooms from above and below.
   World units = px at k 1. Flat f (0 = 17:00, 1 = 17:30, 2 = 18:00, 3 = 20:00 Kenan's home): the floor's surface is y = f * P, the ceiling y = f * P - IH. x = -HW … HW inside the walls. PETAK stands at x 0, SUBOTA at x SX (only from c.heal0 on, off camera when it appears).
   Physical state = a function of tau (tau = t; during heal0 … heal1 the three falls run BACKWARDS; after it the building is whole). No Math.random. */
window.BUILDING = function (W) {
  const { c, E, e3, eo, lerp, clamp, sm, f1, svgAt, rect, circ, ell, path, txt, setA, setT, setO, byId, clockG, poseClock } = W, sin = Math.sin, cos = Math.cos;
  const P = 1240, IH = 1150, SL = P - IH, HW = 560, OW = 604, ZB = 1300, ZP = 1130, ZL = 950, SX = 1500, ROOF = -IH - SL, GROUND = 3 * P + SL, HX = [-470, 430];
  const FL = (f) => f * P, rnd = (i, k = 0) => { const x = sin(i * 12.9898 + k * 78.233 + 4.1) * 43758.5453; return x - Math.floor(x); };
  const WALL = [["#E58466", "#DB7657", "#B95A3E"], ["#58ABA1", "#4C9E94", "#357D75"], ["#9A86C4", "#8D78B9", "#6B579A"], ["#3F6F8F", "#386583", "#284C64"]], TIME = ["17:00", "17:30", "18:00", "20:00"], TIMECOL = "#FFF4DC", SLABC = "#E9DFCB", SLABD = "#C9BCA2", SLABE = "#A89A80", BRICK = "#B8674B";

  /* ================= time that can run backwards ================= */
  const G = 9920, TF = Math.sqrt(2 * P / G);                       /* one floor of free fall = TF s (0.5) */
  const BRK = [c.fall1, c.fall2, c.crash - TF];                     /* when floor 0, 1, 2 gives way */
  const SEG = [[c.crash + 0.16, BRK[2] - 0.05], [BRK[1] + TF + 0.05, BRK[1] - 0.05], [BRK[0] + TF + 0.05, BRK[0] - 0.05]];
  const whole = (t) => t >= c.heal1;
  function tau(t) { if (t < c.heal0) return t; if (t >= c.heal1) return -1; const L = SEG.map(([a, b]) => a - b), S = L.reduce((a, b) => a + b, 0); let u = S * E(c.heal0, c.heal1, t, (x) => lerp(x, x * x * (3 - 2 * x), 0.6)); for (let i = 0; i < 3; i++) { if (u <= L[i]) return SEG[i][0] - u; u -= L[i]; } return SEG[2][1]; }
  /* how far something that stands on floor f at the start has fallen by tau (it lands on every floor until that one gives way too); land = [squash after a landing] */
  function drop(f, u, d = 0) { let y = f; for (let g = f; g < 3; g++) { const z = u - BRK[g] - d; if (z <= 0) break; y = g + Math.min(1, (z / TF) ** 2); if (z < TF) break; } return y * P; }
  const crackAt = (f, u) => { const [a, b] = [[c.crack1, c.fall1], [c.crack2, c.fall2], [c.crack3, BRK[2]]][f]; return clamp((u - a) / (b - a)); };
  const broken = (f, u) => u >= BRK[f];

  /* ================= drawing ================= */
  const numb = (s, x = -235, y = -1000, fs = 240) => `<text x="${x}" y="${y + fs * 0.36}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${fs}" letter-spacing="-10" text-anchor="middle" fill="${TIMECOL}">${s}</text>`;
  const stripes = (col, y0 = -IH, h = IH) => Array.from({ length: 14 }, (_, i) => rect(-HW + i * 80, y0, 40, h, col)).join("");
  const mirror = (x, y, w = 250, h = 360) => rect(x - w / 2 - 14, y - h / 2 - 14, w + 28, h + 28, "#2B2C30", 26) + rect(x - w / 2, y - h / 2, w, h, "#CFE3EC", 16) + path(`M${x - w * 0.36} ${y + h * 0.3} L${x + w * 0.12} ${y - h * 0.44} h34 L${x - w * 0.36 + 44} ${y + h * 0.36}Z`, "rgba(255,255,255,.55)");
  const shelf = (x, y, w, cols) => rect(x - w / 2, y, w, 18, "#8E6A45", 5) + cols.map((q, i) => { const bx = x - w / 2 + 26 + i * (w - 40) / cols.length, h = 58 + 16 * ((i * 7) % 3); return rect(bx, y - h, 34, h, q, 7) + rect(bx + 9, y - h - 14, 16, 16, "#2B2C30", 4) + rect(bx + 5, y - h * 0.62, 24, 18, "rgba(255,255,255,.75)", 2); }).join("");
  /* the back wall of flat f, local y (0 = the floor). o.t = the time on it */
  function back(f, id, o = {}) {
    const [a, b, d] = WALL[f]; let s = rect(-HW, -IH, 2 * HW, IH, a) + stripes(b);
    if (f < 3) { s += rect(-HW, -250, 2 * HW, 250, d) + rect(-HW, -262, 2 * HW, 20, "rgba(255,255,255,.28)") + Array.from({ length: 9 }, (_, i) => rect(-HW + 22 + i * 124, -222, 84, 190, "rgba(0,0,0,.07)", 8)).join(""); s += f ? mirror(-190, -470, 300, 330) : mirror(20, -470, 270, 330) + rect(-512, -742, 262, 742, "#7E3B28", 8) + rect(-492, -722, 222, 722, "#2A1A16") + `<g id="${id}dr"><rect x="-492" y="-722" width="222" height="722" fill="#D9B27C"/><rect x="-468" y="-690" width="174" height="280" rx="10" fill="#C99C62"/><rect x="-468" y="-370" width="174" height="320" rx="10" fill="#C99C62"/><circle cx="-296" cy="-370" r="13" fill="#5B3B25"/></g>`; s += shelf(360, -330, 260, [["#D23B34", "#F2C14B", "#3D5C94", "#EDE6D6"], ["#EDE6D6", "#D23B34", "#6B4FA0", "#F2C14B"], ["#F2C14B", "#2F7059", "#D23B34", "#EDE6D6"]][f]); }
    else { s += rect(-HW, -46, 2 * HW, 46, "#24435A") + home(id); }
    s += f === 3 ? numb(TIME[3], -198, -905) : numb(o.t || TIME[f], -235, o.y || -1000); if (o.clock) s += `<g id="${id}cw">` + clockG(id + "ck", 172, -1000, 74) + "</g>" + `<g id="${id}cal" transform="translate(174 -1000)" opacity="0"><rect x="-92" y="-104" width="184" height="212" rx="16" fill="rgba(40,20,10,.22)" transform="translate(7 9)"/><rect x="-92" y="-104" width="184" height="212" rx="16" fill="#FBF8F0"/><path d="M-92 -44 V-88 Q-92 -104 -76 -104 H76 Q92 -104 92 -88 V-44Z" fill="#C23B33"/><text id="${id}calA" y="-60" font-family="Plus Jakarta Sans" font-weight="800" font-size="32" text-anchor="middle" fill="#FFFFFF">ČETVRTAK</text><text id="${id}calB" y="76" font-family="Plus Jakarta Sans" font-weight="800" font-size="124" letter-spacing="-4" text-anchor="middle" fill="#141414">14</text></g>`;
    return s;
  }
  /* Kenan's home: a window with the evening in it, curtains, a picture */
  const home = () => rect(150, -640, 330, 380, "#F7F0DC", 10) + rect(168, -622, 294, 344, "#20324A") + circ(400, -560, 26, "#F6E7B2") + [[200, -590], [260, -520], [330, -600], [230, -430], [420, -470]].map(([x, y]) => circ(x, y, 4, "#F6E7B2")).join("") + rect(309, -622, 12, 344, "#F7F0DC") + rect(168, -462, 294, 12, "#F7F0DC") + path("M120 -668 H250 Q236 -470 172 -300 Q150 -240 120 -236Z", "#C8553D") + path("M510 -668 H380 Q394 -470 458 -300 Q480 -240 510 -236Z", "#C8553D") + rect(96, -684, 438, 20, "#5E3E26", 10);
  /* the city behind, the ground */
  const city = () => { let s = ""; for (let i = 0; i < 22; i++) { const w = 420 + 260 * rnd(i, 1), h = 1500 + 2600 * rnd(i, 2), x = -6200 + i * 580; s += rect(x, GROUND - h, w, h + 400, i % 3 ? "#3E5273" : "#47597B"); for (let a = 0; a < 5; a++) for (let b = 0; b < 14; b++) if (rnd(i * 97 + a * 13 + b, 3) > 0.62 && 160 * b + 180 < h) s += rect(x + 50 + a * (w - 100) / 5, GROUND - h + 90 + b * 160, 42, 62, "#F4CD7A", 4, 'opacity=".8"'); } return s; };
  const groundG = () => rect(-9000, GROUND, 18000, 1600, "#4A505C") + rect(-9000, GROUND, 18000, 34, "#8D929B") + rect(-9000, GROUND + 34, 18000, 12, "#6B707A");
  const roofSign = (s) => { const w = s.length * 176; return [-w * 0.42, 0, w * 0.42].map((x) => rect(x - 9, ROOF - 70, 18, 76, "#2B2C30")).join("") + rect(-w / 2 - 40, ROOF - 330, w + 80, 268, "#1D2A3E", 30) + rect(-w / 2 - 26, ROOF - 316, w + 52, 240, "none", 22, 'stroke="#F2C14B" stroke-width="8"') + `<text x="0" y="${ROOF - 120}" font-family="Plus Jakarta Sans" font-weight="800" font-size="210" letter-spacing="4" text-anchor="middle" fill="#FFE9B0">${s}</text>`; };
  const roof = () => rect(-OW - 40, ROOF, 2 * OW + 80, SL * 0.62, SLABD, 8) + rect(-OW - 40, ROOF, 2 * OW + 80, 16, SLABC, 8) + rect(-OW, ROOF + SL * 0.62, 2 * OW, SL * 0.38, BRICK);
  /* the front edge of a slab: floor board on top, concrete, the ceiling under it. x0 … x1 */
  const slabF = (y, x0, x1) => rect(x0, y, x1 - x0, 20, "#C48B54") + rect(x0, y + 20, x1 - x0, SL - 34, SLABC) + rect(x0, y + SL - 14, x1 - x0, 14, SLABD);
  const wallF = (f, q) => rect(q < 0 ? -OW : HW, FL(f) - IH, OW - HW, IH, BRICK) + Array.from({ length: 15 }, (_, i) => rect(q < 0 ? -OW : HW, FL(f) - IH + i * 77, OW - HW, 5, "rgba(255,255,255,.22)")).join("");
  /* the slab in pieces: five wedges between HX[0] and HX[1] with a crooked edge */
  const CUT = [HX[0], -290, -120, 60, 240, HX[1]], jag = (i, k) => [[0, 0], [26 * (rnd(i, 7) - 0.5), 26], [40 * (rnd(i, 8) - 0.5), 58], [-16 * (rnd(i, 9) - 0.3), SL]][k];
  const edge = (i, rev) => { const a = [0, 1, 2, 3].map((k) => { const [dx, y] = jag(i, k); return [CUT[i] + dx, y]; }); return rev ? a.reverse() : a; };
  const poly = (pts, f, ex = "") => `<path d="M${pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L")}Z" fill="${f}" ${ex}/>`;
  const chunk = (id, i) => { const L = edge(i), R = edge(i + 1, true), mx = (CUT[i] + CUT[i + 1]) / 2, sh = (a) => a.map(([x, y]) => [x - mx, y - SL / 2]), body = sh([...L, ...R]); return `<g id="${id}">${poly(body, SLABC)}${poly(sh([L[0], [L[1][0], 20], [R[2][0], 20], R[3]]), "#C48B54")}${poly(sh([L[2], L[3], R[0], R[1]]), "rgba(120,100,70,.28)")}<path d="M${f1(CUT[i] - mx + 34)} -2 l36 14 M${f1(CUT[i + 1] - mx - 70)} 10 l30 -16" stroke="${SLABE}" stroke-width="5" stroke-linecap="round"/></g>`; };
  const stub = (f) => { const L = edge(0), R = edge(5), y = FL(f), m = (a) => a.map(([x, v]) => [x, v + y]); return poly([[-OW, y], ...m(L), [-OW, y + SL]], SLABC) + poly([[-OW, y], [L[0][0], y], [L[1][0], y + 20], [-OW, y + 20]], "#C48B54") + poly([[OW, y], ...m(R), [OW, y + SL]], SLABC) + poly([[OW, y], [R[0][0], y], [R[1][0], y + 20], [OW, y + 20]], "#C48B54") + [[L[2], -1], [R[2], 1]].map(([p, q]) => `<path d="M${f1(p[0])} ${f1(y + p[1] - 14)} q${-q * 34} ${10} ${-q * 58} ${-6} M${f1(p[0])} ${f1(y + p[1] + 12)} q${-q * 26} 14 ${-q * 44} 8" stroke="#6E747C" stroke-width="7" fill="none" stroke-linecap="round"/>`).join(""); };
  /* the crack that runs over the front edge and the floor before it gives way */
  const CR = (() => { const pts = []; for (let i = 0; i <= 22; i++) pts.push([HX[0] + 30 + i * (HX[1] - HX[0] - 60) / 22, 14 + 56 * rnd(i, 21)]); return pts; })();

  /* ================= the box: floor, ceiling, side walls, drawn on the screen every frame ================= */
  const pr = (x, y, Z, C) => { const k = 1000 / (Z - C.z); return [540 + k * (x - C.x), 960 + k * (y - C.y)]; };
  const q4 = (a) => "M" + a.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L") + "Z";
  const FLOORC = ["#C9935C", "#C08A55", "#CB9A66", "#8A5E3E"], FLOORL = ["#A87142", "#9F6B3E", "#AB7B4B", "#6E4830"];
  const boxG = (id, f) => `<clipPath id="${id}cp"><rect id="${id}cr"/></clipPath><g id="${id}" clip-path="url(#${id}cp)"><path id="${id}l" fill="${WALL[f][2]}"/><path id="${id}r" fill="${WALL[f][2]}"/><path id="${id}f" fill="${FLOORC[f]}"/><path id="${id}n" stroke="${FLOORL[f]}" stroke-width="3" fill="none"/><path id="${id}h" fill="#241B16"/><path id="${id}k" stroke="#3A2A1E" fill="none" stroke-linejoin="round" stroke-linecap="round"/></g>`;
  /* the ceilings are drawn after the people (they hide what stands on the floor above when we look up from below) */
  const ceilG = (id, f) => `<g clip-path="url(#${id}cp)"><path id="${id}c" fill="${f === 3 ? "#D8DDE0" : "#F4EBD8"}"/></g>`;
  /* dx = where the flat stands; hole 0 / 1; cr 0 … 1 = the crack in the floor */
  function poseBox(id, f, dx, C, hole, cr, holeUp) {
    const y0 = FL(f) - IH, y1 = FL(f), a = [pr(dx - HW, y0, 1000, C), pr(dx + HW, y0, 1000, C), pr(dx + HW, y1, 1000, C), pr(dx - HW, y1, 1000, C)], b = [pr(dx - HW, y0, ZB, C), pr(dx + HW, y0, ZB, C), pr(dx + HW, y1, ZB, C), pr(dx - HW, y1, ZB, C)], see = a[2][1] > -200 && a[0][1] < 2120 && a[1][0] > -100 && a[0][0] < 1180;
    if (byId(id).__v !== see) { byId(id).__v = see; byId(id).style.display = see ? "" : "none"; byId(id + "c").style.display = see ? "" : "none"; } if (!see) return;
    const R = byId(id + "cr"), up = C.y > y0, dn = C.y < y1; R.setAttribute("x", f1(a[0][0] - 1)); R.setAttribute("y", f1(a[0][1] - 1)); R.setAttribute("width", f1(a[1][0] - a[0][0] + 2)); R.setAttribute("height", f1(a[2][1] - a[1][1] + 2));
    const slot = (y, A, B) => { const x = (v, z) => pr(dx + v, y, z, C); return `${q4([A[0], x(HX[0], 1000), x(HX[0] + 60, 1210), x(HX[0] + 10, ZB), B[0]])} ${q4([A[1], x(HX[1], 1000), x(HX[1] - 50, 1210), x(HX[1] + 12, ZB), B[1]])}`; };
    setA(id + "c", "d", !up ? "M0 0" : holeUp ? slot(y0, [a[0], a[1]], [b[0], b[1]]) : q4([a[0], a[1], b[1], b[0]])); { const y2 = y1 + (hole ? SL : 0), W4 = (x) => q4([pr(dx + x, y0, 1000, C), pr(dx + x, y0, ZB, C), pr(dx + x, y2, ZB, C), pr(dx + x, y2, 1000, C)]); setA(id + "l", "d", W4(-HW)); setA(id + "r", "d", W4(HW)); if (hole) R.setAttribute("height", f1(pr(dx, y2, 1000, C)[1] - a[1][1] + 2)); }
    setA(id + "f", "d", !dn ? "M0 0" : hole ? slot(y1, [a[3], a[2]], [b[3], b[2]]) : q4([a[3], a[2], b[2], b[3]]));
    let n = ""; if (!hole && dn) for (let i = 1; i < 9; i++) { const x = -HW + i * 2 * HW / 9, p = pr(dx + x, y1, 1000, C), q = pr(dx + x, y1, ZB, C); n += `M${f1(p[0])} ${f1(p[1])} L${f1(q[0])} ${f1(q[1])} `; } setA(id + "n", "d", n || "M0 0");
    let k = ""; if (!hole && dn && cr > 0) { for (let i = 0; i < 9; i++) { const x0 = HX[0] + 60 + i * 96, on = clamp(cr * 1.6 - Math.abs(i - 4) * 0.13); if (on <= 0) continue; let p = pr(dx + x0, y1, 1000, C); k += `M${f1(p[0])} ${f1(p[1])} `; for (let j = 1; j <= 5; j++) { const z = 1000 + (ZB - 1000) * j / 5 * on; p = pr(dx + x0 + 70 * (rnd(i * 7 + j, 31) - 0.5), y1, z, C); k += `L${f1(p[0])} ${f1(p[1])} `; } } setA(id + "k", "stroke-width", f1((3 + 3.5 * cr) / (1000 - C.z) * 1000)); } setA(id + "k", "d", k || "M0 0");
  }

  /* ================= the lift: an open hoist in front of the building ================= */
  const LX = 300, liftG = (id) => `<g id="${id}"><path id="${id}r" stroke="#22252D" stroke-width="9"/>${rect(-188, -1010, 376, 34, "#F2B632", 8)}${rect(-26, -1052, 52, 48, "#2B3036", 10)}${circ(0, -1030, 13, "#8E979D")}${[-1, 1].map((q) => rect(q * 176 - 11, -990, 22, 990, "#F2B632", 6) + rect(q * 176 - 11, -990, 8, 990, "rgba(255,255,255,.35)", 4)).join("")}${rect(-176, -330, 352, 16, "#D99A1C", 6)}</g>`;
  const liftF = (id) => `<g id="${id}">${rect(-206, 0, 412, 40, "#F2B632", 9)}${Array.from({ length: 7 }, (_, i) => path(`M${-196 + i * 58} 38 l22 -36 h26 l-22 36Z`, "#2B2C30")).join("")}</g>`;

  /* ================= dust: soft puffs that run out low over the floor, never flat discs over a face ================= */
  const PF = 16, dustDefs = `<defs><radialGradient id="dstG"><stop offset="0" stop-color="#F3EBDB" stop-opacity=".95"/><stop offset=".55" stop-color="#EDE3D0" stop-opacity=".55"/><stop offset="1" stop-color="#EDE3D0" stop-opacity="0"/></radialGradient></defs>`;
  const dustG = (id) => `<g id="${id}">${Array.from({ length: PF }, (_, i) => `<ellipse id="${id}${i}" fill="url(#dstG)"/>`).join("")}</g>`;
  /* x, y = where it lands; u = s since then; a = strength; w = how far it runs */
  function poseDust(id, x, y, u, a = 1, w = 620, d = 1.1) { const on = u > 0 && u < d; if (byId(id).__o !== on) { byId(id).__o = on; byId(id).style.display = on ? "" : "none"; } if (!on) return; const q = 1 - Math.pow(1 - u / d, 3), al = a * Math.min(1, u / 0.05) * Math.pow(1 - u / d, 1.3); for (let i = 0; i < PF; i++) { const s = (i + 0.5) / PF * 2 - 1, r = 120 + 150 * rnd(i, 41); setA(`${id}${i}`, "cx", f1(x + s * (150 + w * q * (0.6 + 0.5 * rnd(i, 42))))); setA(`${id}${i}`, "cy", f1(y - 30 - (90 + 150 * rnd(i, 43)) * q * (1 - 0.5 * Math.abs(s)))); setA(`${id}${i}`, "rx", f1(r * (0.5 + 1.1 * q))); setA(`${id}${i}`, "ry", f1(r * (0.4 + 0.7 * q))); setA(`${id}${i}`, "opacity", (al * (0.55 + 0.45 * rnd(i, 44))).toFixed(3)); } }
  /* a landing big enough to hide everybody for two or three frames (the crash; and the three landings when they run backwards). z = s since the landing, -0.07 … 0.5 */
  const PN = 15, poofG = (id) => `<g id="${id}" style="display:none">${Array.from({ length: PN }, (_, i) => `<ellipse id="${id}${i}" fill="url(#dstG)"/>`).join("")}</g>`;
  function posePoof(id, x, y, z, a = 1, d = 0.46) { const on = z > -0.075 && z < d && a > 0.01, G = byId(id); if (G.__o !== on) { G.__o = on; G.style.display = on ? "" : "none"; } if (!on) return; const al = a * (z < 0 ? clamp((z + 0.075) / 0.05) : Math.pow(1 - clamp((z - 0.05) / (d - 0.05)), 1.25)), q = clamp((z + 0.075) / 0.5), g = 1 - Math.pow(1 - q, 2); for (let i = 0; i < PN; i++) { const cx = [-470, -250, 0, 250, 470][i % 5], row = Math.floor(i / 3) % 3; setA(`${id}${i}`, "cx", f1(x + cx * (0.95 + 0.5 * g) + 60 * (rnd(i, 91) - 0.5))); setA(`${id}${i}`, "cy", f1(y - 120 - row * 270 - 150 * g * rnd(i, 92))); setA(`${id}${i}`, "rx", f1(330 + 190 * g)); setA(`${id}${i}`, "ry", f1(290 + 130 * g)); setA(`${id}${i}`, "opacity", al.toFixed(3)); } }
  /* crumbs that trickle from a cracking ceiling: y = that ceiling */
  const crumbG = (id, n = 14) => `<g id="${id}">${Array.from({ length: n }, (_, i) => `<path id="${id}${i}" d="M-9 -4 L2 -10 L11 -2 L5 9 L-7 7Z" fill="${i % 3 ? "#E9DFCB" : "#C9BCA2"}"/>`).join("")}</g>`;
  function poseCrumbs(id, x, y, u, d, n = 14, fall = IH) { for (let i = 0; i < n; i++) { const z = u - d * (i + rnd(i, 51)) / n, T = Math.sqrt(2 * fall / G) * 1.15, on = z > 0 && z < T; setO(id + i, on ? 1 : 0); if (on) setT(id + i, `translate(${f1(x + 760 * (rnd(i, 52) - 0.5))} ${f1(y + fall * (z / T) ** 2)}) rotate(${f1(400 * z * (rnd(i, 53) - 0.5))}) scale(${f1(0.7 + 1.1 * rnd(i, 54))})`); } }

  return { P, IH, SL, HW, OW, ZB, ZP, ZL, SX, ROOF, GROUND, HX, LX, FL, rnd, G, TF, BRK, tau, whole, drop, crackAt, broken, TIME, WALL, back, city, groundG, roofSign, roof, slabF, wallF, chunk, stub, CR, CUT, boxG, ceilG, poseBox, pr, q4, liftG, liftF, dustDefs, dustG, poseDust, poofG, posePoof, crumbG, poseCrumbs, poseClock };
};
