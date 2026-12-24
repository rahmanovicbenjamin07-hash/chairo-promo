/* episodes/auto-picture.js: the picture of "Auto u salonu" v2 (Z.picture), a pure function of t. ONE set: the shop + the street behind its left wall.
   World: the chair at x 0, Kenan at KX behind it (after the hit at KX2), floor FY. The street wall is seen in section (WX0 … WX1); left of it is the street. The car comes in along the floor, nose to the right, and stays.
   Emir: until the hit = the seated rig + cape. From the hit = ONE purpose-drawn figure (EK: the neck, the body's axis, the cape's width, knees, feet), interpolated key to key, so nothing is ever swapped:
   seated → crouch to jump → over the armrest → in the air → on the floor → behind the chair → standing. The chair is a small turntable: chairAt(θ), 0 = facing us, 90 = facing the car.
   Order: street → back wall → floor → Kenan → chair (after he hid: Emir first) → Emir → Kenan's arms → the car → rubble, the trimmer on the floor → dust. */
/* THE PAUZA: the shop has its own clock (fz): it stands still from c.frz to c.unf and then runs on where it stopped, so nothing can jump. Everything in `film` below
   lives on the shop's clock (its cues and line times too); only Kenan's crash-out (RT = the real time) and the camera on him do not. */
let RT = 0;
window.Z.picture = function (W0) {
  const { c: C, LS, LE, E, lerp, mixC, cam, drift } = W0, A = C.frz, P = C.unf - C.frz, fz = (T) => (T <= A ? T : T < C.unf ? A : T - P), back = (t) => (t <= A ? t : t + P), soft = (x) => 0.5 - 0.5 * Math.cos(Math.PI * x);
  const W = Object.create(W0); W.c = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, Array.isArray(v) ? v.map(fz) : fz(v)])); W.LS = (i) => fz(LS(i)); W.LE = (i) => fz(LE(i));
  /* 0 … 1: how far he is out of the frozen moment (hands up in 0.35 s, as in ubaci-malog) */
  W.out = () => E(C.kcr, C.kcr + 0.35, RT, soft) * (1 - E(C.unf, C.unf + 0.3, RT, soft)); W.say = () => (RT > LS("l2b") && RT < LE("l2b") ? 0.62 + 0.38 * Math.sin((RT - LS("l2b")) * 24) : 0); W.rt = () => RT;
  const F = film(W), shop = W0.SET.shop; W0.SET.shop = () => shop().map((l) => (l.on ? Object.assign(l, { on: ((f) => (T) => f(fz(T)))(l.on) }) : l));
  const at = (f) => (T) => { RT = T; return f(fz(T)); }, m = lerp(LS("l2b"), LE("l2b"), 0.5), kc = cam(324, 322, 2.62), kc2 = cam(324, 318, 2.8);
  const sh = at(F.shot), shot = (T) => { const q = sh(T); if (T > C.frz + 0.08 && T < C.unf) q.C = mixC(q.C, mixC(kc, kc2, E(C.frz + 0.9, C.unf, T, (x) => x)), E(C.frz + 0.28, C.frz + 0.98, T, soft)); return q; };   // the held picture first, then one eased push onto him
  const bubbles = F.bubbles.map((b) => Object.assign(b, { a: back(b.a), b: back(b.b) }, b.at != null ? { at: back(b.at) } : {}));
  bubbles.push({ who: "kenan", a: LS("l2b") - 0.03, b: m, lines: ["Je l' ovaj lik", "upravo"], fx: 1 }, { who: "kenan", a: m, b: LE("l2b") + 0.05, lines: ["ušao autom", "u salon?!"], fx: 1 });
  return Object.assign(F, { shot, pose: { shop: at(F.pose.shop) }, bubbles, heads: Object.fromEntries(Object.entries(F.heads).map(([k, f]) => [k, at(f)])), sharp: [[0, C.cta]] });
};
function film(W) {
  const { c, LS, LE, E, e3, eo, eb, lin, lerp, clamp, sm, inW, f1, blink, rect, circ, ell, path, line, txt, svgAt, setA, setT, setO, byId, INK, GOLD, CHROME, CHROME2, planks, clockG, poseClock, zArm, drawArm, shoulder, S, cam, mixC, drift } = W;
  const L = CAST.LOOK, FY = 640, SIT = 60, KX = 150, KY = 622, PI = Math.PI, sin = Math.sin, cos = Math.cos, WX0 = -548, WX1 = -478, NOSE = -176, H = c.hit;
  const pulse = (t, a, d) => (t > a && t < a + d ? sin((t - a) / d * PI) : 0);
  const rnd = (i, k = 0) => { const v = sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
  const headC = (x, y, st, s = 1) => { const a = (st.lean || 0) * PI / 180, dy = -194; return [x + (st.x || 0) + s * (-dy * sin(a) + (st.headX || 0)), y + (st.y || 0) + s * (-132 + dy * cos(a) - (st.bob || 0) + (st.sit || 0) + (st.headY || 0))]; };
  const g = (id, b, ex = "") => `<g id="${id}" ${ex}>${b}</g>`;

  /* ================= props (chair, cape, trimmer: platio-na-maturi) ================= */
  const LEATHER = "#2B2C30", LEATH2 = "#1E1F22", BRICK = ["#B9553B", "#A84A33", "#C4654A", "#9C4530"], CAPE = "#2E7A78";
  const trimmer = `${rect(-15, -16, 30, 70, "#2B3036", 11)}${rect(-4, 10, 8, 18, "#C8343B", 4)}<path d="M-17 -14 H17 L14 -32 H-14Z" fill="${CHROME}"/><path d="M-12 -32 v-8 M-6 -32 v-8 M0 -32 v-8 M6 -32 v-8 M12 -32 v-8" stroke="${CHROME2}" stroke-width="3.5" stroke-linecap="round"/>`;
  const shins = (col) => [-1, 1].map((q) => { const x0 = q < 0 ? -40 : 10; return rect(x0, 566, 30, 78, col, 12) + ell(x0 + 15 + q * 4, 646, 21, 10, "#1c1c1c"); }).join("");
  const YS = FY - 432 + SIT, capeD = (y) => `M-38 ${y + 172} Q-92 ${y + 186} -112 ${y + 226} Q-146 ${y + 252} -150 ${y + 300} L-142 ${y + 340} Q-100 ${y + 328} -72 ${y + 346} Q-36 ${y + 332} 0 ${y + 348} Q36 ${y + 332} 72 ${y + 346} Q100 ${y + 328} 142 ${y + 340} L150 ${y + 300} Q146 ${y + 252} 112 ${y + 226} Q92 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z`;
  const collar = `<path d="M-40 ${YS + 170} Q0 ${YS + 192} 40 ${YS + 170} L43 ${YS + 187} Q0 ${YS + 209} -43 ${YS + 187}Z" fill="rgba(255,255,255,.38)"/>`;

  /* ================= the street at dusk ================= */
  const SKY = "#7FA3C7";
  function street() {
    let s = rect(-4200, -1600, 6400, 2400, SKY) + rect(-4200, -300, 6400, 800, "#A9BDCF");
    const bl = [[-3900, 380, "#6C7894", -260], [-3500, 460, "#8C6F72", -120], [-3020, 340, "#5F7387", -330], [-2660, 420, "#93806F", -80], [-2220, 400, "#6C7894", -280], [-1800, 480, "#8C6F72", -150], [-1300, 360, "#5F7387", -320], [-920, 420, "#93806F", -120], [-480, 520, "#6C7894", -260], [60, 420, "#8C6F72", -100]];
    bl.forEach(([x, w, col, y], i) => { s += rect(x, y, w, 900, col) + rect(x - 10, y - 16, w + 20, 22, "rgba(20,20,40,.35)", 4);
      for (let r = 0; r < 5; r++) for (let q = 0; q < Math.floor(w / 96); q++) { const lit = (i * 3 + r * 5 + q * 7) % 5 < 2; s += rect(x + 30 + q * 96, y + 46 + r * 118, 48, 66, lit ? "#FFD98A" : "#44506B", 5); } });
    return s + rect(-4200, 560, 6400, 300, "#5B6069") + rect(-4200, 560, 6400, 12, "#A9ADB2");
  }
  const tree = (x) => rect(x - 9, 200, 18, 372, "#5E4630", 6) + circ(x, 150, 92, "#4F6E56") + circ(x - 60, 205, 60, "#466350") + circ(x + 58, 200, 66, "#587A60");
  const lamp = (x) => rect(x - 7, -120, 14, 692, "#3A3D45", 5) + path(`M${x} -116 q4 -40 60 -40`, "none", 'stroke="#3A3D45" stroke-width="12" stroke-linecap="round"') + ell(x + 74, -150, 34, 13, "#FFE9A8");

  /* ================= the shop ================= */
  const WN = { x0: -444, x1: -286, y0: 60, y1: 330 };   // the shop window
  const wood = () => { let s = ""; for (let x = -150; x < 1400; x += 34) s += rect(x, -900, 20, 1510, x % 68 ? "#D9C3A2" : "#CDB492"); return s; };
  const HOLE = `M${WX1} 128 L-448 116 L-430 146 L-402 134 L-388 170 L-352 162 L-340 206 L-300 214 L-306 262 L-272 288 L-290 336 L-262 372 L-284 420 L-258 462 L-282 506 L-264 552 L-296 584 L-286 640 L${WX1} 640Z`;
  function wall(broken) {
    let s = `<path fill-rule="evenodd" d="M${WX1} -2000 H2400 V640 H${WX1}Z ${broken ? HOLE : `M${WN.x0} ${WN.y0} H${WN.x1} V${WN.y1} H${WN.x0}Z`}" fill="#ECE5D8"/>` + wood() + rect(broken ? -262 : WX1, 600, 2700, 40, "#CFC6B6");
    if (!broken) s += `<g fill="none" stroke="#3A3B40" stroke-width="14"><rect x="${WN.x0}" y="${WN.y0}" width="${WN.x1 - WN.x0}" height="${WN.y1 - WN.y0}" rx="5"/></g>` + path(`M${WN.x0 + 20} ${WN.y0 + 8} h34 l-50 120 v-90Z`, "rgba(255,255,255,.25)");
    else {   // the broken edge: bricks where the plaster went, cracks
      const pts = HOLE.match(/-?\d+ -?\d+/g).slice(1, 17).map((p) => p.split(" ").map(Number));
      s += line("M" + pts.map((p) => p.join(" ")).join(" L"), "#B9553B", 26) + line("M" + pts.map((p) => p.join(" ")).join(" L"), "#8E4230", 7, 'stroke-dasharray="26 9"');
      s += line("M-388 150 L-376 96 L-396 60 L-380 10 M-300 214 L-258 176 L-262 140 L-232 110 M-262 372 L-216 356 L-204 388 L-176 380 M-258 462 L-222 486 L-228 520", "#8A8072", 4);
    }
    s += rect(-190, -190, 520, 104, INK, 18) + txt(70, -120, 58, "#F2EFE6", "BRKO BARBER", 'letter-spacing="5"');
    return s + rect(232, 190, 190, 14, "#8E6A45", 5) + rect(250, 122, 30, 68, "#2E7A78", 8) + rect(258, 110, 14, 14, INK, 3) + rect(292, 138, 34, 52, "#C8343B", 8) + rect(338, 116, 26, 74, "#E0A93A", 7) + rect(376, 146, 34, 44, "#6B4FA0", 8) + rect(280, 452, 200, 160, "#3A3B40", 8) + rect(270, 440, 220, 18, "#8E6A45", 6);
  }
  const mirrorG = rect(-108, -10, 216, 500, "#2B2C30", 28) + rect(-96, 2, 192, 476, "#C9DDE3", 20) + path("M-56 2 L-18 2 L-96 176 V90Z M22 2 L48 2 L-66 258 L-92 258Z", "rgba(255,255,255,.4)") + g("mCr", line("M-40 120 L10 160 L70 130 M10 160 L-10 230 L40 300 M-10 230 L-80 260 M10 160 L60 220 L92 210 M-40 120 L-92 96 M-40 120 L-20 60 L10 4", "#6F868F", 4) + circ(-2, 160, 9, "#8FA6AE"), 'opacity="0"');
  /* the wall in section: bricks */
  function column(y0, y1) { let s = rect(WX0, y0, WX1 - WX0, y1 - y0, "#8E4230"); for (let y = y0, r = 0; y < y1 - 4; y += 26, r++) for (const [x, w] of r % 2 ? [[WX0 + 3, 28], [WX0 + 34, 33]] : [[WX0 + 3, 40], [WX0 + 46, 21]]) s += rect(x, y + 3, w, Math.min(21, y1 - y - 5), BRICK[(r * 3 + x) & 3], 2); return s; }
  const stub = [[-540, 616], [-512, 616], [-530, 592], [-500, 596]].map(([x, y], i) => rect(x, y, 34, 22, BRICK[i], 3)).join("");
  const bench = rect(-438, 556, 190, 22, "#8E6A45", 6) + rect(-426, 578, 14, 66, "#6E5134", 4) + rect(-276, 578, 14, 66, "#6E5134", 4) + rect(-438, 486, 190, 20, "#8E6A45", 6) + rect(-430, 500, 12, 60, "#6E5134", 4) + rect(-268, 500, 12, 60, "#6E5134", 4);
  const FLOOR = { tones: ["#C9A27A", "#BE9670", "#D1AB84", "#B88E66"], ln: "#A47E58" };
  const outside = rect(-5000, 640, 5000 + WX1, 900, "#5B6069") + rect(-5000, 640, 5000 + WX1, 14, "#8D9198") + Array.from({ length: 24 }, (_, i) => rect(-5000 + i * 190, 800, 110, 14, "#D9D6CC", 3)).join("");

  /* ---- the rubble: every piece flies once and stays ---- */
  const BR = Array.from({ length: 30 }, (_, i) => { const x0 = lerp(-520, -400, rnd(i, 1)), y0 = lerp(170, 590, rnd(i, 2)), front = i % 3 !== 0, x1 = front ? lerp(-560, -165, rnd(i, 3)) : lerp(-300, -215, rnd(i, 3)), y1 = front ? lerp(676, 742, rnd(i, 4)) : 640, T = 0.38 + 0.3 * rnd(i, 5), w = lerp(30, 46, rnd(i, 6)); return { x0, y0, x1, y1, T, w, h: w * 0.55, r1: (rnd(i, 7) - 0.5) * 50, sp: 260 + 400 * rnd(i, 8), col: BRICK[i & 3], front }; });
  BR.forEach((b) => { for (let k = 0; k < 9; k++) { const u = c.frz - H, v = clamp(u / b.T), i = BR.indexOf(b), x = lerp(b.x0, b.x1, v), y = lerp(b.y0, b.y1, v * v) - (60 + 150 * rnd(i, 9)) * 2 * v * (1 - v); if (x > -500 && x < -335 && y > 265 && y < 425) b.y0 += 40; else break; } });   // in the PAUZA no brick hangs in front of Tarik's face
  const PL = [{ x1: -330, y1: 690, w: 150, h: 20, r: -14 }, { x1: -205, y1: 716, w: 110, h: 18, r: 9 }, { x1: -470, y1: 730, w: 130, h: 18, r: 5 }, { x1: -240, y1: 742, w: 14, h: 62, r: 78 }];   // the bench, in pieces
  const brickG = (id, w, h, col) => g(id, rect(-w / 2, -h / 2, w, h, col, 3) + rect(-w / 2, -h / 2, w, h * 0.3, "rgba(255,255,255,.16)", 3) + path(`M${f1(w * 0.2)} ${f1(-h / 2)} h${f1(w * 0.3)} v${f1(h * 0.5)}Z`, "#D9CDBB"));
  const DU = Array.from({ length: 44 }, (_, i) => ({ x: i % 3 ? lerp(-600, -150, rnd(i, 11)) : lerp(-190, 260, rnd(i, 11)), y: i % 3 ? lerp(430, 700, rnd(i, 12)) : lerp(640, 730, rnd(i, 12)), r: lerp(46, 104, rnd(i, 13)), e: lerp(0.55, 0.85, rnd(i, 18)), d: 0.1 * rnd(i, 14), v: lerp(20, 90, rnd(i, 15)), life: lerp(0.5, 1.75, rnd(i, 16)), o: lerp(0.55, 0.95, rnd(i, 17)) }));
  const LP = [[-120, 1.1], [-80, 1.4], [-34, 1], [22, 1.2], [70, 1.5], [112, 1.2], [140, 0.9]];   // the puff where Emir lands
  /* ================= the chair on its turntable (drawn twice: in front of Emir / behind him) ================= */
  const chairG = (p) => { const back = (q) => g(`${p}b${q}`, `<rect id="${p}h${q}" y="320" height="62" rx="24" fill="${LEATHER}"/><rect id="${p}n${q}" y="350" height="40" rx="6" fill="${CHROME2}"/><rect id="${p}k${q}" y="378" height="216" rx="40" fill="${LEATHER}"/><rect id="${p}i${q}" y="398" height="174" rx="30" fill="${LEATH2}"/>`);
    const arm = (q) => [0, 1].map((i) => g(`${p}a${q}${i}`, `<rect id="${p}u${q}${i}" y="494" height="104" rx="18" fill="${LEATHER}"/><rect id="${p}c${q}${i}" y="484" height="18" rx="9" fill="${CHROME}"/>`)).join("");
    return rect(-28, 614, 56, 40, CHROME, 8) + ell(0, 668, 130, 22, CHROME2) + ell(0, 660, 130, 18, CHROME) + back(0) + arm(0) + `<rect id="${p}s" y="566" height="48" rx="22" fill="${LEATHER}"/><rect id="${p}t" y="596" height="18" rx="8" fill="${LEATH2}"/>` + arm(1) + back(1); };
  const bar = (id, cx, w) => { setA(id, "x", f1(cx - w / 2)); setA(id, "width", f1(Math.max(4, w))); };
  function chairAt(p, deg) {
    const a = deg * PI / 180, C = cos(a), Q = sin(a), ac = Math.abs(C), as = Math.abs(Q), bx = 88 * Q, front = C < -0.02;
    [0, 1].forEach((q) => { setO(`${p}b${q}`, (q ? front : !front) ? 1 : 0); bar(`${p}h${q}`, bx, 100 * ac + 40 * as); bar(`${p}n${q}`, bx, 36 * ac + 20 * as); bar(`${p}k${q}`, bx, 256 * ac + 58 * as); bar(`${p}i${q}`, bx - 6 * Q, front ? 0 : 208 * ac); setO(`${p}i${q}`, front || ac < 0.12 ? 0 : 1); });
    bar(`${p}s`, 0, 268 * ac + 196 * as); bar(`${p}t`, 0, 268 * ac + 196 * as);
    [0, 1].forEach((i) => { const sd = i ? 1 : -1, x = sd * 145 * C, near = sd * Q > 0.001 || as < 0.03; [0, 1].forEach((q) => { setO(`${p}a${q}${i}`, (q ? near : !near) ? 1 : 0); bar(`${p}u${q}${i}`, x, 42 * ac + 116 * as); bar(`${p}c${q}${i}`, x, 54 * ac + 128 * as); }); });
  }
  const chairDeg = (t) => { const u = t - H - 0.1; if (u <= 0) return 0; const v = clamp(u / 1.75); return 450 * (1 - Math.pow(1 - v, 2.4)) + (u > 1.2 ? 5 * Math.exp(-(u - 1.2) * 1.6) * sin((u - 1.2) * 7) : 0); };   // still turning, empty, until he holds on to it

  /* ================= Emir after the hit: keys [t, neck x, y, axis°, length, width, knee L, foot L, knee R, foot R, head°] ================= */
  const EK = [
    [H, 0, 438, 90, 172, 1, -25, 566, -29, 640, 25, 566, 29, 640, -4],
    [c.jump + 0.05, 4, 462, 94, 150, 1.06, -20, 566, -16, 640, 40, 560, 44, 640, 8],          // he sinks into the seat first
    [c.jump + 0.15, 62, 392, 128, 190, 0.8, -30, 540, -66, 610, 24, 520, 20, 604, 26],         // up and over the armrest
    [c.jump + 0.25, 146, 448, 172, 196, 0.68, -72, 452, -150, 470, -60, 490, -138, 520, 62],   // flat in the air
    [c.land, 214, 590, 192, 186, 0.6, 10, 520, -46, 452, 14, 566, -62, 540, 84],               // belly on the boards, feet still up
    [c.land + 0.12, 222, 604, 183, 176, 0.62, 24, 618, -52, 600, 22, 630, -66, 634, 78],
    [c.land + 0.24, 214, 592, 172, 156, 0.66, 40, 624, -26, 640, 44, 632, -10, 646, 58],
    [c.hide, 178, 552, 118, 104, 0.78, 116, 606, 84, 646, 176, 612, 150, 648, 14],             // scrambles round behind the seat
    [c.hide + 0.24, 152, 584, 92, 76, 0.8, 112, 616, 108, 648, 196, 616, 200, 648, -10],       // as small as he can be
    [c.peek, 152, 586, 92, 74, 0.8, 112, 616, 108, 648, 196, 616, 200, 648, -10],
    [c.peek + 0.24, 152, 556, 90, 98, 0.78, 112, 612, 108, 648, 194, 612, 200, 648, 6],        // eyes over the seat
    [c.rise, 152, 556, 90, 98, 0.78, 112, 612, 108, 648, 194, 612, 200, 648, 2],
    [c.rise + 0.12, 154, 572, 90, 84, 0.82, 112, 614, 110, 648, 196, 614, 200, 648, 4],
    [c.rise + 0.42, 154, 376, 90, 190, 0.86, 128, 590, 126, 646, 182, 590, 186, 646, -3],      // up
  ];
  function emK(t) { let i = 0; while (i < EK.length - 2 && t >= EK[i + 1][0]) i++; const a = EK[i], b = EK[i + 1], air = i >= 2 && i <= 3, v = clamp((t - a[0]) / (b[0] - a[0])), q = air ? v : i === 1 ? v * v : v * v * (3 - 2 * v); return a.map((x, k) => lerp(x, b[k], q)); }
  const emAt = (t) => { const [, nx, ny, ang, len, w, k0x, k0y, f0x, f0y, k1x, k1y, f1x, f1y, hr] = emK(t), a = ang * PI / 180, sh = t < c.rise && t > c.peek ? 1.4 * sin(t * 47) * (t < c.bagOff ? 1 : 0.35) : 0;
    return { nx: nx + sh, ny, a, len, w, K: [[k0x, k0y, f0x, f0y], [k1x, k1y, f1x, f1y]], hr }; };
  /* the cape: capeD's own points along the body's axis (u) and across it (v) */
  const CP = [[0, -38], [0.083, -92], [0.32, -112], [0.476, -146], [0.76, -150], [1, -142], [0.93, -100], [1.036, -72], [0.95, -36], [1.048, 0], [0.95, 36], [1.036, 72], [0.93, 100], [1, 142], [0.76, 150], [0.476, 146], [0.32, 112], [0.083, 92], [0, 38], [0.107, 0], [0, -38]];
  const onBody = (m, u, v) => { const dx = cos(m.a), dy = sin(m.a), L0 = m.len, q = v * m.w; return [m.nx + dx * u * L0 + dy * q, m.ny + 2 + dy * u * L0 - dx * q]; };
  function capePath(m) { const p = CP.map(([u, v]) => { const q = onBody(m, u, v); if (q[1] > 652) q[1] = 652; return `${f1(q[0])} ${f1(q[1])}`; }); return `M${p[0]} Q${p[1]} ${p[2]} Q${p[3]} ${p[4]} L${p[5]} Q${p[6]} ${p[7]} Q${p[8]} ${p[9]} Q${p[10]} ${p[11]} Q${p[12]} ${p[13]} L${p[14]} Q${p[15]} ${p[16]} Q${p[17]} ${p[18]} Q${p[19]} ${p[20]}Z`; }
  const legG = [0, 1].map((i) => `<path id="eL${i}" fill="none" stroke="${L.emir.pants}" stroke-width="31" stroke-linecap="round" stroke-linejoin="round"/><g id="eS${i}"><ellipse cx="6" cy="4" rx="22" ry="11" fill="#1c1c1c"/></g>`).join("");
  const spots = [[0.62, -96, 9], [0.45, -60, 7], [0.85, -112, 10], [0.5, 70, 8], [0.8, 104, 9], [0.7, 20, 7], [0.9, 52, 6]];
  const emBody = g("eBk", zArm("eA0", L.emir.shirt, S.a, 32) + legG) + `<path id="eCp" fill="${CAPE}"/><path id="eCs" fill="none" stroke="rgba(0,0,0,.16)" stroke-width="5" stroke-linecap="round"/>` + spots.map(([, , r], i) => circ(0, 0, r, "#E9E3D8", `id="eQ${i}" opacity="0"`)).join("") + `<path id="eNk" fill="none" stroke="${S.a}" stroke-width="25"/><path id="eCo" fill="none" stroke="#7FA9A6" stroke-width="17" stroke-linecap="round"/>`;
  /* a hand with its fingers open (Kenan lets go; Emir holds on to the seat) */
  const openHand = (id, sk) => g(id, [-62, -28, 4, 36].map((r) => `<rect x="-4.8" y="-29" width="9.6" height="22" rx="4.8" fill="${sk}" transform="rotate(${r})"/>`).join("") + `<rect x="-4.8" y="-25" width="9.6" height="20" rx="4.8" fill="${sk}" transform="rotate(88)"/>` + circ(0, 0, 14, sk), 'opacity="0"');
  const grip = (id) => g(id, [0, 1, 2, 3].map((i) => rect(-19 + [2, 0, 1, 5][i], -20 + i * 10, 30 - [2, 0, 1, 5][i], 11, S.a, 5.5) + rect(-13, -10 + i * 10, 16, 1.6, i < 3 ? "rgba(0,0,0,.16)" : "none")).join(""), 'opacity="0"');

  const rub = (t) => t >= H, hidB = (t) => t >= c.land + 0.3;   // from here Emir is behind the chair (at that moment he lies clear of it)
    W.SET.shop = () => [
    { Z: 1250, html: svgAt(-4200, -1600, 6400, 2500, street()) },
    { Z: 1060, html: svgAt(-4200, -400, 6400, 1200, [-3300, -2350, -1450, -820].map(tree).join("") + [-2800, -1900, -1080].map(lamp).join("")) },
    { Z: 1000, html: svgAt(-5000, 560, 7400, 1100, outside + `<clipPath id="flC"><rect x="${WX1 - 4}" y="560" width="4000" height="1000"/></clipPath><g clip-path="url(#flC)">${planks(640, 1500, 640, FLOOR)}</g>` + ell(0, 664, 170, 22, "rgba(60,35,15,.16)")) },
    { Z: 1000, on: (t) => !rub(t), html: svgAt(-2400, -2000, 4800, 2700, wall(0) + column(-2000, 640) + bench) },
    { Z: 1000, on: rub, html: svgAt(-2400, -2000, 4800, 2700, wall(1) + column(-2000, 118) + path(`M${WX0} 116 h70 v24 l-14 -8 l-12 26 l-18 -12 l-10 22 l-16 -20Z`, "#8E4230") + stub) },
    { Z: 1000, html: svgAt(-600, -200, 1200, 1000, g("mirr", mirrorG) + clockG("ck", -172, 56, 52)) },
    { Z: 1000, html: P2.el("ken", L.kenan, KX, KY) },
    { Z: 1000, on: (t) => !hidB(t), html: svgAt(-200, 100, 600, 700, chairG("cA")) },
    { Z: 1000, on: rub, html: svgAt(-400, 100, 1000, 700, emBody) },
    { Z: 1000, html: P2.el("emi", L.emir, 0, FY) },
    { Z: 1000, on: rub, html: svgAt(-400, 100, 1000, 700, zArm("eA1", L.emir.shirt, S.a, 32)) },
    { Z: 1000, on: hidB, html: svgAt(-200, 100, 600, 700, chairG("cB") + grip("eG0")) },
    { Z: 1000, on: (t) => !rub(t), html: svgAt(-300, 100, 900, 700, shins(L.emir.pants) + `<path d="${capeD(YS)}" fill="${CAPE}"/>${collar}`) },
    { Z: 1000, html: svgAt(-300, -100, 900, 900, g("kTl", trimmer) + zArm("kL", L.kenan.shirt, S.b, 30) + zArm("kR", L.kenan.shirt, S.b, 30) + openHand("kH0", S.b) + openHand("kH1", S.b) + g("kPt", rect(-5.5, -40, 11, 34, S.b, 5.5) + [8, 17].map((q) => rect(-3 + q * 0.6, -16 + q * 0.5, 13, 9, S.b, 4.5)).join("") + circ(0, 0, 15, S.b) + path("M-8 6 Q0 11 9 6", "none", 'stroke="rgba(0,0,0,.14)" stroke-width="2.5"'), 'opacity="0"') + g("hairs", Array.from({ length: 5 }, (_, i) => rect(-7, -2, 14, 4, i % 2 ? "#5A3418" : "#7A4A24", 2, `id="hr${i}"`)).join(""))) },
    { Z: 1000, on: (t) => t >= H && t < H + 1.95, html: svgAt(-900, -200, 1600, 1100, `<defs>${["#DDD5CA", "#C9BEB0"].map((q, i) => `<radialGradient id="dG${i}"><stop offset="0" stop-color="${q}" stop-opacity=".95"/><stop offset=".45" stop-color="${q}" stop-opacity=".72"/><stop offset="1" stop-color="${q}" stop-opacity="0"/></radialGradient>`).join("")}</defs>` + g("dsb", DU.map((d, i) => ell(0, 0, d.r, d.r * d.e, `url(#dG${i % 2})`, `id="du${i}" opacity="0"`)).filter((_, i) => i % 5 >= 2).join(""))) },
    { Z: 1000, on: (t) => t >= H - 0.2, html: AUTO.html(P2.el("tar", L.tarik, -246, 682), "") },
    { Z: 1000, on: rub, html: svgAt(-900, -200, 1600, 1100, PL.map((p, i) => g(`pl${i}`, rect(-p.w / 2, -p.h / 2, p.w, p.h, "#8E6A45", 5) + rect(-p.w / 2, -p.h / 2, p.w, 5, "#A98256", 3))).join("") + BR.map((b, i) => brickG(`br${i}`, b.w, b.h, b.col)).join("") + ell(0, 0, 46, 7, "rgba(60,35,15,.24)", 'id="tSh" opacity="0"') + g("tFl", trimmer, 'opacity="0"') + g("tBz", line("M-26 -30 q-9 -12 0 -24 M-42 -24 q-14 -18 0 -36 M26 -30 q9 -12 0 -24 M42 -24 q14 -18 0 -36", "#6B5A48", 4.5), 'opacity="0"')) },
    { Z: 1000, on: (t) => t >= H && t < H + 1.95, html: svgAt(-900, -200, 1600, 1100, g("dst", DU.map((d, i) => ell(0, 0, d.r, d.r * d.e, `url(#dG${i % 2})`, `id="du${i}" opacity="0"`)).filter((_, i) => i % 5 < 2).join("") + LP.map((_, i) => ell(0, 0, 40, 26, `url(#dG${i % 2})`, `id="lp${i}" opacity="0"`)).join(""))) },
    { Z: 1000, on: (t) => t < H, html: svgAt(-1200, -400, 1800, 1300, g("glw", path(`M-478 440 L-150 300 V720 L-478 540Z`, "rgba(255,236,170,.45)") + rect(WN.x0, WN.y0, WN.x1 - WN.x0, WN.y1 - WN.y0, "rgba(255,240,190,.9)"), 'opacity="0"')) },
  ];

  /* ================= the car: in, and there it stays ================= */
  const noseX = (t) => (t < H ? -560 + 1100 * (t - H) : lerp(-372, NOSE, 1 - Math.pow(1 - clamp((t - H) / 0.34), 2.2)));
  const lean = (t) => E(c.lean, c.lean + 0.28, t, eo);

  /* ================= the camera ================= */
  const track = (t, keys) => { let C0 = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [a, C1, d, f] = keys[i]; if (t < a) break; C0 = mixC(C0, C1, E(a, a + d, t, f || e3)); } return C0; };
  const s = (id, d = 0.08) => LS(id) - d;
  const K = [[0, cam(58, 376, 2.28)], [0.02, cam(60, 372, 2.38), 2.2, lin], [s("l2"), cam(70, 318, 2.4), 0.3], [c.glow + 0.1, cam(-80, 238, 1.66), 0.32],
    [H + 0.01, cam(-24, 366, 1.17), 0.24, eo], [c.frz, cam(138, 385, 1.72), 0.002],                                   // the dive and the falling trimmer in one frame, chair in the middle
    [c.lie - 0.1, cam(226, 548, 2.36), 0.5],                                     // the trimmer on the boards, his eyes behind the seat
    [s("l4", 0.1), cam(318, 338, 2.75), 0.3], [LS("l4"), cam(318, 330, 2.95), 1.2, lin],
    [c.win - 0.02, cam(-398, 372, 2.3), 0.42], [s("l6"), cam(262, 352, 2.3), 0.32], [s("l7"), cam(-400, 372, 2.4), 0.32], [s("l8"), cam(280, 326, 2.85), 0.32],
    [c.dead + 0.02, cam(-404, 358, 2.95), 0.002], [c.dead + 0.03, cam(-404, 356, 3.12), c.deadE - c.dead, lin],
    [c.ret + 0.02, cam(168, 352, 2.3), 0.36], [s("l11", 0.1), cam(-376, 356, 3.0), 0.36],
    [s("l12"), cam(232, 356, 2.2), 0.28], [c.sag - 0.02, cam(-150, 566, 3.0), 0.3], [s("l13", 0.42), cam(312, 332, 2.5), 0.5], [LS("l13") + 0.1, cam(314, 328, 2.62), LE("l13") - LS("l13"), lin]];
  function shot(t) {
    let C = track(t, K);
    C = drift(C, t, 0.3 * (1 - E(c.dead - 0.2, c.dead, t)) + 0.3 * E(c.deadE, c.deadE + 0.3, t));
    const kick = (t0, a, d) => { const u = t - t0; if (u >= 0 && u < d) { const j = Math.pow(1 - u / d, 2.2); C = Object.assign({}, C, { x: C.x + 0.5 * a * j * cos(u * 62), y: C.y + a * j * sin(u * 71), r: C.r + 0.07 * a * j * sin(u * 55) }); } };
    kick(H, 24, 0.75); kick(c.land, 9, 0.3); kick(c.floor, 4, 0.2); kick(c.bumpF, 7, 0.28); kick(c.out + 0.06, 6, 0.3);
    return { s: "shop", C };
  }

  /* ================= the people ================= */
  const base = (t, ph, o) => Object.assign({ bob: 1.6 * sin(t * 2.2 + ph), head: 1.6 * sin(t * 1.3 + ph * 2), blink: blink(t, ph), look: 0, lookY: 0, mood: "calm" }, o);
  const talkN = (t, ...ids) => ids.reduce((a, id) => a + (t > LS(id) && t < LE(id) ? sin((t - LS(id)) * 13) : 0), 0);
  const shout = (t, ...ids) => ids.reduce((a, id) => a + (t > LS(id) && t < LE(id) ? 0.62 + 0.38 * sin((t - LS(id)) * 24) : 0), 0);   // the mouth while somebody yells
  const off = (id, side = 0) => drawArm(id, [0, 0], [0, 0], side, { off: 1 });
  const tool = (id, P, r, on = 1, sc = 1) => { setO(id, on ? 1 : 0); if (on) setT(id, `translate(${f1(P[0])} ${f1(P[1])}) rotate(${f1(r)}) scale(${(+sc).toFixed(3)})`); };
  const ease = (t, ks, d = 0.22) => { let v = ks[0][1]; for (let i = 1; i < ks.length; i++) { if (t < ks[i][0]) break; v = lerp(v, ks[i][1], E(ks[i][0], ks[i][0] + d, t, eo)); } return v; };
  const pick = (t, ks) => { let v = ks[0][1]; for (const [a, b] of ks) if (t >= a) v = b; return v; };

  function emiAt(t) {
    const tk = talkN(t, "l1", "l3", "l10", "l12b");
    if (t < H) { const lk = ease(t, [[0, 9], [LS("l2"), 6], [c.glow, -9]]); return base(t, 0.6, { sit: SIT, noLegs: 1, noL: 1, noR: 1, look: lk, lookY: -2, turn: lk / 26, head: lk * 0.45 + 2.5 * tk, mood: t < c.glow + 0.1 ? "warm" : "shock", blink: t > c.glow ? 0 : blink(t, 0.6) }); }
    const m = emAt(t), lk = ease(t, [[H, 8], [c.hide, -9], [s("l4"), 8], [s("l5"), -10], [s("l6"), 7], [s("l7"), -10], [s("l8"), 7], [LS("l9"), -10], [c.rise, 8], [LS("l10") + 0.55, -9], [s("l12"), -10], [c.bumpF + 0.5, -7]]);
    const sc = t < c.rise ? 1 : 0;
    const o = { x: m.nx, y: m.ny - (FY - 262), noLegs: 1, noL: 1, noR: 1, look: lk, lookY: t < c.peek ? 2 : 0, turn: lk / 24, head: m.hr + 2.5 * tk, blink: (sc && t < LS("l4")) || t > s("l12") - 0.2 ? 0 : blink(t, 0.6), wide: lerp(1.28, 1.08, E(c.bagOff, c.bagOff + 0.6, t)) , pupS: lerp(0.62, 0.9, E(c.bagOff, c.bagOff + 0.6, t)) };
    o.mood = pick(t, [[H, "shock"], [c.land, "closed"], [c.land + 0.2, "terrified"], [s("l3"), "shock"], [LE("l3"), "terrified"], [c.rise, "furious"], [LE("l10"), "angry"], [s("l12"), "furious"], [LE("l12b"), "angry"], [c.bumpF, "stunned"]]);
    o.talk = shout(t, "l3", "l10", "l12b"); return o;
  }
  const KX2 = 324, kenX = (t) => lerp(0, KX2 - KX, E(H + 0.1, H + 0.46, t, eo)) - 34 * E(s("l6"), s("l6") + 0.25, t, eo) + 34 * E(c.ph, c.ph + 0.4, t) ;
  function kenAt(t) {
    const tk = talkN(t, "l2", "l4", "l6", "l8", "l12");
    if (t < H) { const lk = ease(t, [[0, -7], [c.glow, -9]]); return base(t, 2.1, { noL: 1, noR: 1, look: lk, lookY: 4, turn: lk / 30, head: lk * 0.35 + 2 * tk, mood: pick(t, [[0, "warm"], [s("l2"), "cool"], [c.glow + 0.12, "calm"], [c.glow + 0.36, "stunned"]]), blink: t > c.glow ? 0 : blink(t, 2.1) }); }
    const u = t - H, rec = Math.exp(-u * 2.2) * (1 - Math.exp(-u * 22));
    const o = { x: kenX(t), y: 6, noL: 1, noR: 1, look: ease(t, [[H, -9], [LS("l10") + 0.1, -8], [LS("l11"), -10], [s("l13", 0.3), 0]]), turn: ease(t, [[H, -0.34], [s("l13", 0.3), 0]]), bob: 1.2 * sin(t * 2.2) - 10 * rec, blink: 0 };
    o.lean = 15 * rec + ease(t, [[H, 2], [s("l4"), 1], [s("l6"), -8], [LE("l6"), -4], [s("l8"), -8], [c.dead, -7], [LS("l9"), -3], [s("l12"), -10], [c.bumpF, -3]]);
    o.head = -2 + 2.5 * tk + 8 * rec + ease(t, [[H, 0], [s("l4"), 5], [s("l6"), -3]]); o.lookY = ease(t, [[H, 0], [c.floor, 0], [s("l4"), 0]]);
    o.legL = 10 * rec - 3; o.legR = -13 * rec + 3;
    o.mood = pick(t, [[H, "shock"], [LE("l3"), "terrified"], [s("l4"), "shock"], [LE("l4") + 0.15, "terrified"], [s("l5") + 0.5, "shock"], [s("l6"), "furious"], [LE("l6"), "angry"], [s("l8"), "furious"], [LE("l8"), "angry"], [LS("l10"), "stunned"], [LS("l11"), "angry"], [s("l12"), "furious"], [LE("l12"), "angry"], [c.bumpF, "stunned"], [s("l13", 0.2), "dry"]]);
    o.wide = lerp(1.3, 1.06, E(s("l6"), s("l6") + 0.2, t)); o.pupS = lerp(0.58, 0.95, E(s("l6"), s("l6") + 0.2, t)); if (t > c.bumpF) { o.wide = 1.2; o.pupS = 0.7; } if (t > s("l13", 0.3)) { o.wide = 1.08; o.pupS = 0.92; if (t > LE("l13")) o.blink = blink(t, 2.1); }
    o.talk = shout(t, "l6", "l8", "l12") + 0.6 * shout(t, "l4") + 0.7 * shout(t, "l13");
    const z = W.out(); if (z > 0) { const w = sin(W.rt() * 4.2); Object.assign(o, { look: lerp(o.look, 0, z), lookY: lerp(o.lookY, 0, z), turn: lerp(o.turn, 0, z), lean: lerp(o.lean, -1, z), head: lerp(o.head, 2.4 * w, z), bob: lerp(o.bob, 0, z), legL: lerp(o.legL, -3, z), legR: lerp(o.legR, 3, z), wide: lerp(o.wide, 1.2, z), pupS: lerp(o.pupS, 0.72, z) }); if (z > 0.35) { o.mood = "furious"; o.talk = W.say(); } }
    return o;
  }
  function tarAt(t) {
    const tk = talkN(t, "l5", "l7", "l9", "l11"), q = lean(t);
    const lk = ease(t, [[0, 9], [s("l9"), 4], [c.ph + 0.2, 2], [c.ret, 8], [LS("l11") + 0.3, 9]]);
    const o = base(t, 1.4, { s: lerp(0.94, 1.06, q), x: 22 * q, y: lerp(-16, 10, q), noL: 1, noR: 1, noLegs: 1, look: lk, turn: lk / 26, head: lk * 0.4 + 2.5 * tk, lean: 3 * q });
    o.mood = pick(t, [[0, "scared"], [H, "shock"], [c.lean, "terrified"], [LS("l5") + 0.1, "shock"], [LE("l5"), "terrified"], [s("l7"), "shock"], [LE("l7"), "terrified"], [LE("l8"), "stunned"], [LE("l9"), "stunned"], [c.ret, "nervous"], [s("l11"), "nervous"], [LS("l11") + 0.5, "hopeful"], [s("l12"), "terrified"]]);
    o.wide = t < c.bagOff ? 1.32 : 1.12; o.pupS = t < c.bagOff ? 0.6 : 0.82; if (t < LE("l7") || (t > c.dead && t < c.ph + 0.5) || t > LS("l11")) o.blink = 0; if (t > c.dead && t < LE("l9")) { o.wide = 1.38; o.pupS = 0.6; o.blink = t >= c.blk && t < c.blkE ? 1 : 0; } if (t > c.ph && t < c.ret) o.lookY = 8;
    o.talk = 0.6 * shout(t, "l11"); return o;
  }

  /* the trimmer: in his hand → out of the open hand → two bounces → on its side, buzzing, creeping towards the car */
  const TX = 330, TY = 706;
  const tRun = (t) => c.tOff.every((a, i) => t < a || t >= c.tOn[i]), tLost = (t) => c.tOff.reduce((v, a, i) => v + clamp(t, a, c.tOn[i]) - a, 0);   // the stutter: is it buzzing / how long it has stood still
  function trimAt(t) {
    const p0 = [KX2 - 106, 382], fl = [TX + 66, TY], sc = (y) => lerp(1, 1.25, clamp((y - 392) / (TY - 392)));
    if (t < c.floor) { const v = clamp((t - c.drop) / (c.floor - c.drop)), y = lerp(p0[1], fl[1], v * v) - 190 * v * (1 - v); return [lerp(p0[0], fl[0], 1 - (1 - v) * (1 - v)), y, lerp(-24, 236, v), sc(y)]; }
    if (t < c.b2) { const v = (t - c.floor) / (c.b2 - c.floor); return [lerp(fl[0], TX + 4, v), TY - 74 * 4 * v * (1 - v), lerp(236, 420, v), 1.25]; }
    if (t < c.b3) { const v = (t - c.b2) / (c.b3 - c.b2); return [lerp(TX + 4, TX - 6, v), TY - 22 * 4 * v * (1 - v), lerp(420, 454, v), 1.25]; }
    const w = t - c.b3 - tLost(t), z = tRun(t) ? 0.6 + 0.4 * sin(t * 2.3) : 0; return [TX - 6 - 4.2 * w + 1.5 * sin(t * 71) * z, TY - Math.abs(1.6 * sin(t * 63)) * z, 454 - 1.1 * w + 2.4 * sin(t * 77) * z, 1.25];   // lies there, alive
  }

  function pose(t) {
    const x = noseX(t), u = t - H, q = lean(t), br = t >= H;
    setO("glw", t < H ? 0.9 * E(c.glow, H, t, (v) => v * v) : 0);
    const rock = u > 0 ? 2.6 * Math.exp(-u * 5) * sin(u * 24) : 0;
    const sg = E(c.sag, c.sag + 0.12, t, eb), fv = clamp((t - c.bump) / (c.bumpF - c.bump)), bw = t > c.bumpF ? Math.exp(-(t - c.bumpF) * 7) * Math.abs(sin((t - c.bumpF) * 17)) : 0;
    AUTO.pose({ x, y: -Math.abs(rock) * 2, rot: rock, lamp: t < c.stop || sin(t * 9 + 0.6 * sin(t * 3.1)) > -0.45, blink: t > c.stop && (t * 1.45) % 1 < 0.5,
      bag: u < 0.02 ? 0 : E(c.frz + 0.03, c.frz + 0.11, t, eo) * (1 - E(c.bagOff, c.bagOff + 0.62, t, (v) => v)), glass: E(c.win, c.win + 0.5, t, lin), glassR: 0, mir: 1, inFront: q > 0.02, inRear: 0, kase: null,
      bump: br ? [112 * fv, 108 * fv * fv - 40 * fv * (1 - fv) - 24 * bw, (u < 0.1 ? 0 : 5) + 17 * sg + 158 * fv + 9 * bw] : [0, 0, 0] });
    P2.pose(byId("tar"), tarAt(t));
    { const m = br ? 7.5 + 5 * Math.exp(-u * 3) * sin(u * 13) : 0; setT("mirr", `rotate(${f1(m)} 0 -10)`); setO("mCr", br ? 1 : 0); }
    poseClock("ck", -172, 56, 1062);
    if (br && u < 3) BR.forEach((b, i) => { const v = clamp(u / b.T), hp = 60 + 150 * rnd(i, 9), px = lerp(b.x0, b.x1, v), py = lerp(b.y0, b.y1, v * v) - hp * 4 * v * (1 - v) * 0.5; setT(`br${i}`, `translate(${f1(px)} ${f1(py)}) rotate(${f1(b.r1 - b.sp * (1 - v))})`); });
    else if (br) BR.forEach((b, i) => setT(`br${i}`, `translate(${f1(b.x1)} ${f1(b.y1)}) rotate(${f1(b.r1)})`));
    if (br) PL.forEach((p, i) => { const v = clamp(u / (0.42 + 0.06 * i)); setT(`pl${i}`, `translate(${f1(lerp(-345 + i * 12, p.x1, v))} ${f1(lerp(560 - i * 18, p.y1, v * v) - 230 * v * (1 - v))}) rotate(${f1(p.r + 150 * (1 - v) * (i % 2 ? 1 : -1))})`); });
    if (br && u < 1.95) DU.forEach((d, i) => { const v = clamp((u - d.d * 0.7) / 0.24), a = (v > 0 ? 1 : 0) * (1 - sm(0.2, d.life, u)); setA(`du${i}`, "opacity", a.toFixed(3)); if (a > 0) setT(`du${i}`, `translate(${f1(lerp(-500, d.x, eo(v)) + d.v * u * 0.5)} ${f1(lerp(520, d.y, eo(v)) - 0.45 * d.v * u)}) scale(${(0.3 + 0.85 * eo(v) + 0.3 * u).toFixed(3)})`); });
    if (br && u < 1.95) LP.forEach(([dx, r], i) => { const v = clamp((t - c.land) / 0.75), a = t > c.land ? 1 - v : 0; setA(`lp${i}`, "opacity", (0.9 * a).toFixed(3)); if (a > 0) setT(`lp${i}`, `translate(${f1(170 + dx * (0.45 + 0.75 * eo(v)))} ${f1(648 - 14 * v)}) scale(${(r * (0.5 + 0.8 * eo(v))).toFixed(3)})`); });
    const dq = br ? E(H + 0.15, H + 0.45, t, lin) : 0; CAST.dust("eD", 0.6 * dq); CAST.dust("kD", 0.75 * dq); CAST.bulk(0.86);

    /* Emir */
    const es = emiAt(t); P2.pose(byId("emi"), es); emHide(br);
    if (br) {
      const m = emAt(t), D = capePath(m); setA("eCp", "d", D);
      { const a = onBody(m, 0.42, -40), b = onBody(m, 0.86, -58), a2 = onBody(m, 0.42, 44), b2 = onBody(m, 0.86, 60); setA("eCs", "d", `M${f1(a[0])} ${f1(a[1])} L${f1(b[0])} ${f1(b[1])} M${f1(a2[0])} ${f1(a2[1])} L${f1(b2[0])} ${f1(b2[1])}`); }
      spots.forEach(([uu, vv], i) => { const p = onBody(m, uu, vv); setA(`eQ${i}`, "cx", f1(p[0])); setA(`eQ${i}`, "cy", f1(Math.min(646, p[1]))); setO(`eQ${i}`, 0.85 * dq); });
      m.K.forEach(([kx, ky, fx, fy], i) => { const h = onBody(m, 0.72, i ? 34 : -34); setA(`eL${i}`, "d", `M${f1(h[0])} ${f1(h[1])} L${f1(kx)} ${f1(ky)} L${f1(fx)} ${f1(fy)}`); const r = Math.atan2(fy - ky, fx - kx) * 180 / PI - 90; setT(`eS${i}`, `translate(${f1(fx)} ${f1(fy)}) rotate(${f1(r)}) scale(${i ? 1 : -1} 1)`); });
      { const n1 = onBody(m, 0.06, 0), up = m.hr * PI / 180, hx = m.nx + 26 * sin(up), hy = m.ny - 26 * cos(up); setA("eNk", "d", `M${f1(n1[0])} ${f1(n1[1])} L${f1(hx)} ${f1(hy)}`); const p1 = onBody(m, 0.03, -36), p2 = onBody(m, 0.13, 0), p3 = onBody(m, 0.03, 36); setA("eCo", "d", `M${f1(p1[0])} ${f1(p1[1])} Q${f1(p2[0])} ${f1(p2[1])} ${f1(p3[0])} ${f1(p3[1])}`); }
      /* the arms: thrown out ahead in the dive; one hand on his own half of a haircut when he is up */
      const rch = E(c.jump + 0.08, c.jump + 0.2, t, eo) * (1 - E(c.land + 0.16, c.land + 0.4, t)), S0 = onBody(m, 0.16, -46), S1 = onBody(m, 0.16, 46), hh = (m.hr + 8) * PI / 180, far = (d, w) => [m.nx + d * sin(hh) + w * cos(hh), m.ny - d * cos(hh) + w * sin(hh)];
      if (rch > 0.03) { const a0 = far(118, -74), a1 = far(112, 78), fl = (p) => [p[0], Math.min(636, p[1])]; drawArm("eA0", S0, fl([lerp(S0[0], a0[0], rch), lerp(S0[1], a0[1], rch)]), 0, { sleeve: 0.75, need: 40 }); drawArm("eA1", S1, fl([lerp(S1[0], a1[0], rch), lerp(S1[1], a1[1], rch)]), 1, { sleeve: 0.75, need: 40 }); }
      else { const up = E(LS("l10") + 0.32, LS("l10") + 0.58, t, eo) * (1 - E(LE("l10") + 0.3, LE("l10") + 0.55, t)), pt = E(s("l12"), s("l12") + 0.16, t, eo) * (1 - E(c.sag, c.sag + 0.3, t));
        off("eA1", 1);
        if (up > 0.02) drawArm("eA0", [m.nx - 66, m.ny + 52], [m.nx - lerp(80, 104, up), m.ny + lerp(120, -92, up)], 0, { sleeve: 0.6, need: 110 });   // hand to the shaved side, away from Kenan
        else if (pt > 0.02) drawArm("eA0", [m.nx - 66, m.ny + 52], [m.nx - lerp(76, 176, pt), m.ny + lerp(110, 22, pt)], 0, { sleeve: 0.7, need: 60 }); else off("eA0"); }
      const gq = E(c.peek + 0.08, c.peek + 0.26, t, eo) * (1 - E(c.rise + 0.2, c.rise + 0.36, t)); setO("eG0", hidB(t) ? gq : 0); setT("eG0", `translate(${f1(113 + (t < c.bagOff ? sin(t * 47) : 0))} ${f1(lerp(580, 556, gq))}) rotate(-6)`);
    }
    /* the chair */
    const dg = chairDeg(t); if (hidB(t)) chairAt("cB", dg); else chairAt("cA", dg);

    /* Kenan: cutting → thrown back, both hands open → on his head → yelling, pointing */
    const ks = kenAt(t); P2.pose(byId("ken"), ks);
    const A = shoulder(KX, KY, 1, ks, 0), B = shoulder(KX, KY, 1, ks, 1), kx = KX + ks.x; let HL, HR;
    if (!br) { const st = t > c.glow ? 0.1 : 1; HL = [56 + 4 * st * sin(t * 6), 316 + 13 * st * sin(t * 4.6)]; HR = [B[0] + 6, B[1] + 112]; }
    else {
      const mv = (ks2) => { let p = ks2[0][1]; for (let i = 1; i < ks2.length; i++) { const [a, b, d] = ks2[i]; if (t < a) break; const e = E(a, a + d, t, eo); p = [lerp(p[0], b[0], e), lerp(p[1], b[1], e)]; } return p; };
      const hd2 = headC(KX, KY, ks), rel = (dx, dy) => [kx + dx, dy], hl = [hd2[0] - 62, hd2[1] - 34], hr = [hd2[0] + 62, hd2[1] - 34], ph4 = s("l4", 0.24);
      HL = mv([[H, [56, 316]], [H + 0.03, rel(-88, 388), 0.26], [c.open, rel(-118, 338), 0.12], [c.floor + 0.2, rel(-112, 372), 0.5], [ph4, hl, 0.32], [s("l6"), rel(-140, 372), 0.16], [LE("l6"), rel(-122, 420), 0.4], [s("l8"), rel(-150, 418), 0.16], [c.deadE, rel(-66, 496), 0.4], [s("l12"), rel(-152, 446), 0.14], [c.bumpF + 0.06, hl, 0.3], [s("l13", 0.3), rel(-66, 496), 0.35]]);
      HR = mv([[H, [B[0] + 6, B[1] + 112]], [H + 0.03, rel(112, 400), 0.26], [c.open, rel(120, 334), 0.12], [c.floor + 0.2, rel(114, 372), 0.5], [ph4, hr, 0.32], [s("l6"), rel(116, 352), 0.16], [LE("l6"), rel(84, 470), 0.4], [s("l8"), rel(80, 482), 0.2], [c.deadE, rel(70, 496), 0.4], [s("l12"), rel(104, 420), 0.16], [c.bumpF + 0.06, hr, 0.3], [s("l13", 0.2), rel(126, 404), 0.4]]);
    }
    { const z = br ? W.out() : 0, w = 5 * sin(W.rt() * 9), y0 = 306; if (z > 0) { HL = [lerp(HL[0], kx - 122, z), lerp(HL[1], y0 + w, z)]; HR = [lerp(HR[0], kx + 122, z), lerp(HR[1], y0 - w, z)]; } }
    HL = drawArm("kL", A, HL, br ? 0 : 1, { sleeve: -0.75, reach: 156, need: br ? 128 : 96 }); HR = drawArm("kR", B, HR, 1, { sleeve: -0.75, reach: 156, need: 118 });
    const oq = br ? E(c.open - 0.02, c.open + 0.08, t, eo) * (1 - E(s("l8"), s("l8") + 0.12, t)) + E(c.bumpF, c.bumpF + 0.2, t) : 0, pq = E(s("l8") + 0.02, s("l8") + 0.12, t) * (1 - E(c.deadE, c.deadE + 0.2, t)) + E(s("l12"), s("l12") + 0.1, t) * (1 - E(c.bumpF - 0.05, c.bumpF + 0.05, t)); setO("kPt", pq > 0.05 ? 1 : 0); setT("kPt", `translate(${f1(HL[0])} ${f1(HL[1])}) rotate(${f1(Math.atan2(HL[1] - A[1], HL[0] - A[0]) * 180 / PI + 96)}) scale(${(0.6 + 0.4 * pq).toFixed(2)})`); [[HL, A], [HR, B]].forEach(([h, p], i) => { setO(`kH${i}`, oq > 0.02 ? 1 : 0); setT(`kH${i}`, `translate(${f1(h[0])} ${f1(h[1])}) rotate(${f1(Math.atan2(h[1] - p[1], h[0] - p[0]) * 180 / PI + 90 + (i ? -14 : 14))}) scale(${(i ? -1 : 1) * Math.min(1, 0.55 + 0.45 * oq)} ${Math.min(1, 0.55 + 0.45 * oq).toFixed(2)})`); });
    if (t < c.drop) { tool("kTl", [HL[0] - 14 * (br ? 0.4 : 1), HL[1] - 18], br ? lerp(-56, -24, E(H, H + 0.25, t)) : -56 + (t > c.glow ? 0 : 6 * sin(t * 4.6))); tool("tFl", [0, 0], 0, 0); setO("tSh", 0); setO("tBz", 0); }
    else { const p = trimAt(t), h = clamp(1 - (TY - p[1]) / 300); tool("kTl", [0, 0], 0, 0); tool("tFl", [p[0], p[1]], p[2], 1, p[3]); setO("tSh", h); setA("tSh", "cx", f1(p[0] - 6)); setA("tSh", "cy", f1(TY + 24));
      const bz = t > c.lie && tRun(t) ? 0.35 + 0.65 * E(c.dead, c.dead + 0.1, t) * (1 - E(c.deadE, c.deadE + 0.2, t)) : 0; setO("tBz", bz * (sin(t * 40) > -0.2 ? 1 : 0.4)); setT("tBz", `translate(${f1(p[0] - 8)} ${f1(p[1] - 4)})`); }
    for (let i = 0; i < 5; i++) { const v = ((t / 0.8 + i / 5) % 1), show = t < c.glow + 0.3; setA(`hr${i}`, "opacity", show && v < 0.85 ? 1 : 0); if (show) setT(`hr${i}`, `translate(${f1(40 + 40 * rnd(i, 21) + 26 * v * (rnd(i, 22) - 0.3))} ${f1(300 + 240 * v * v)}) rotate(${f1(i * 50 + 200 * v)})`); }
  }
  /* from the hit on only the head of Emir's old figure is used; the body is the drawn one above */
  let emH = null; const emHide = (h) => { if (emH === h) return; emH = h; const up = byId("emi").querySelector(".upper"); [...up.children].forEach((e) => { if (!e.classList.contains("head")) e.style.display = h ? "none" : ""; }); };

  /* ================= bubbles: in-scene dialogue only ================= */
  const hd = (fn, X, Y, up = 66) => (t) => { const p = fn(t), q = headC(X, Y, p, p.s || 1); return { Zl: 1000, x: q[0], y: q[1] - up * (p.s || 1) }; };
  const emH2 = (t) => { if (t < H) return hd(emiAt, 0, FY, 92)(t); const m = emAt(t), r = m.hr * PI / 180; return { Zl: 1000, x: m.nx + 64 * sin(r) + 10, y: m.ny - 64 * cos(r) - 92 }; }, kenH = hd(kenAt, KX, KY, 92);
  const heads = { emir: emH2, kenan: kenH, tarik: (t) => { const q = hd(tarAt, -246, 682)(t); return Object.assign(q, { x: q.x + noseX(t) }); }, both: (t) => { const a = emH2(t), b = kenH(t); return { Zl: 1000, x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) }; } };
  const Bb = (id, who, lines, o = {}) => Object.assign({ who, a: LS(id) - 0.03, b: LE(id) + 0.05, lines, fx: 1 }, o);
  const cut2 = (id, who, A2, B2, t2, o = {}) => [Bb(id, who, A2, { b: t2 }), Bb(id, who, B2, { a: t2, ...o })];
  const mid = (id, k) => lerp(LS(id), LE(id), k);
  const bubbles = [
    Bb("l1", "emir", ["Brate, izvini", "što sam kasnio."]), ...cut2("l2", "kenan", ["Ma ništa."], ["Niko ne kasni", "kao Tarik."], mid("l2", 0.35), { b: LE("l2") }),
    ...cut2("l3", "emir", ["Šta je ovo?!"], ["Šta je ovo?!"], mid("l3", 0.5)), Bb("l4", "kenan", ["Moj salon…"], { b: LE("l4") - 0.22 }),
    ...cut2("l5", "tarik", ["Kenane!"], ["Jesam li zakasnio?!"], mid("l5", 0.38)), ...cut2("l6", "kenan", ["Tariče?!"], ["Jesi li ti", "normalan?!"], mid("l6", 0.38)),
    ...cut2("l7", "tarik", ["Rekao si, još", "jednom zakasnim,"], ["i gotovo je!"], mid("l7", 0.68)), Bb("l8", "kenan", ["Termin ti", "je sutra!"], { b: LE("l8") }), Bb("l9", "tarik", ["Sutra?"], { b: LE("l9") + 0.02 }),
    ...cut2("l10", "emir", ["A ja?!"], ["Na pola glave", "sam!"], mid("l10", 0.36), { at: LE("l10") }), Bb("l11", "tarik", ["Pa… kad sam", "već tu…"], { b: LE("l11") + 0.03 }), Bb("l12", "both", ["Napolje!"], { b: LE("l12") + 0.1 }),
    ...cut2("l13", "kenan", ["Da ti se", "ovo ne desi,"], ["nek klijenti vide", "termin u aplikaciji."], mid("l13", 0.42), { b: LE("l13") }),
  ];
  return { sets: [["shop", {}]], shot, pose: { shop: pose }, bubbles, heads, sharp: [[0, c.cta]] };
};
