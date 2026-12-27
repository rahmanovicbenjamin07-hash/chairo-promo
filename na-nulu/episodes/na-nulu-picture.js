/* episodes/na-nulu-picture.js: the picture of "Na nulu" (Z.picture), a pure function of t. Engine and drawing helpers from sjedi.
   ONE room, left to right: bench under the tall window (the pavement behind it) | glass door x -365 … -150 with the CLOCK above it (-246, 64) | chair x 0, mirror + sign over it, shelf.
   Second set `out` = the pavement in front of the shop (door left, shop window right, Kenan + a clock behind the glass).
   World: floor FY 640, a person is 440 high (head r 60). Everybody's box stands at layer x 0, y FY: st.x = the world x. Every arm is drawn here (zArm).
   Kenan's clipper is in his screen-right hand the whole film; the screen-left hand is the free one (handshake, neck brush). */
window.Z.picture = function (W) {
  const { c, LS, LE, E, e3, eo, eb, lin, lerp, clamp, sm, inW, f1, blink, rect, circ, ell, path, line, svgAt, setA, setT, setO, byId, INK, CHROME, CHROME2, planks, clockG, poseClock, zArm, drawArm, S, cam, mixC, txt } = W;
  const L = CAST.LOOK, FY = 640, SIT = 60, PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const CX = -40, DX0 = -365, DX1 = -150, CK = [-246, 64, 52], CKO = [345, 104, 50];
  /* round 2: the street from left to right: door 0-215 | shop window | Haris's car at the kerb, its nose at CARX */
  const CARX = 526, CARS = 1.1, CARG = 712, D0 = 108, D1 = 158, H0 = 274, H1 = 491, HGO = 524, HGR = 366;   /* HGO = where he walks to while the camera is on Dino, HGR = where Dino catches him */
  const g = (id, b, ex = "") => `<g id="${id}" ${ex}>${b}</g>`;
  const pulse = (t, a, d) => (t > a && t < a + d ? sin((t - a) / d * PI) : 0);
  const ease = (t, ks, d = 0.22) => { let v = ks[0][1]; for (let i = 1; i < ks.length; i++) { if (t < ks[i][0]) break; const D = ks[i][2] || d; v = lerp(v, ks[i][1], E(ks[i][0], ks[i][0] + D, t, eo)); } return v; };
  const pick = (t, ks) => { let v = ks[0][1]; for (const [a, b] of ks) if (t >= a) v = b; return v; };
  const mv = (t, ks) => { let p = ks[0][1]; for (let i = 1; i < ks.length; i++) { const [a, b, d, f] = ks[i]; if (t < a) break; const e = E(a, a + (d || 0.25), t, f || eo); p = p.map((v, q) => lerp(v, b[q], e)); } return p; };
  /* a point of the head box (160 wide) → the world, for a figure standing at (st.x, FY) in pose st */
  const onHead = (st, [px, py]) => { const rot = (x, y, cx, cy, d) => { const a = d * PI / 180, u = x - cx, v = y - cy; return [cx + u * cos(a) - v * sin(a), cy + u * sin(a) + v * cos(a)]; }, s = st.s || 1;
    let [x, y] = rot(px, py, 80, 170, st.head || 0); x += st.headX || 0; y += st.headY || 0; [x, y] = rot(x, y, 80, 300, st.lean || 0); y += (st.sit || 0) - (st.bob || 0); return [(st.x || 0) + s * (x - 80), FY + (st.y || 0) + s * (y - 432)]; };
  const hrot = (st) => (st.head || 0) + (st.lean || 0);
  const shl = (st, side) => W.shoulder(0, FY, st.s || 1, st, side);
  const sm3 = (x) => x * x * (3 - 2 * x);

  /* ================= props ================= */
  const LEATHER = "#2B2C30", LEATH2 = "#1E1F22", CAPE = "#2E6FA0", FRAME = "#33343A", WOOD = "#8E6A45", WOOD2 = "#6E5134";
  const trimmer = `${rect(-15, -16, 30, 70, "#2B3036", 11)}${rect(-4, 10, 8, 18, "#C8343B", 4)}<path d="M-17 -14 H17 L14 -32 H-14Z" fill="${CHROME}"/><path d="M-12 -32 v-8 M-6 -32 v-8 M0 -32 v-8 M6 -32 v-8 M12 -32 v-8" stroke="${CHROME2}" stroke-width="3.5" stroke-linecap="round"/>`;
  const TIP = -38;   // the blade's edge on the trimmer's own axis
  const flatHand = (id, sk, ln = "none") => g(id, `<g stroke="${ln}" stroke-width="3">` + [[-17.5, -60, -6], [-6, -68, -2], [6, -67, 2], [17.5, -58, 7]].map(([x, y, r]) => `<rect x="${x - 6.2}" y="${y}" width="12.4" height="60" rx="6.2" fill="${sk}" transform="rotate(${r} ${x} 0)"/>`).join("") + `<rect x="-6.5" y="-36" width="13" height="42" rx="6.5" fill="${sk}" transform="translate(20 4) rotate(44)"/><path d="M-24 -14 Q-25 24 0 27 Q25 24 24 -14Z" fill="${sk}"/></g><path d="M-23 -16 H23" stroke="${sk}" stroke-width="9"/><path d="M-11.8 -16 L-12.6 -52 M0 -16 V-58 M11.8 -16 L13 -51" stroke="rgba(0,0,0,.17)" stroke-width="2.2" stroke-linecap="round"/>`, 'opacity="0"');
  /* a small phone seen from behind, in a fist */
  const backPhone = (id, sk, col) => g(id, rect(-19, -58, 38, 78, col, 8) + rect(-14, -53, 14, 18, "rgba(255,255,255,.16)", 5) + circ(-7, -48.5, 3, "rgba(0,0,0,.45)") + circ(-7, -40, 3, "rgba(0,0,0,.45)") + [0, 1, 2, 3].map((i) => rect(-21 + [2, 0, 1, 3][i], -17 + i * 9.4, 27 - [2, 0, 1, 3][i], 10.4, sk, 5.2) + (i < 3 ? rect(-16, -7.8 + i * 9.4, 19, 1.6, "rgba(0,0,0,.18)") : "")).join("") + rect(14, -14, 11, 30, sk, 5.5, 'transform="rotate(-8 19 0)"'), 'opacity="0"');
  const openHand = (id, sk) => g(id, [-34, -12, 10, 32].map((r) => `<rect x="-5.2" y="-35" width="10.4" height="28" rx="5.2" fill="${sk}" transform="rotate(${r})"/>`).join("") + `<rect x="-5.2" y="-29" width="10.4" height="24" rx="5.2" fill="${sk}" transform="rotate(80)"/>` + circ(0, 0, 16, sk), 'opacity="0"');
  const fist = (id, sk) => g(id, rect(-14, -17, 27, 36, sk, 11) + [0, 1, 2, 3].map((i) => rect(-17 + [2, 0, 1, 4][i], -19 + i * 9.6, 30 - [2, 0, 1, 4][i], 10.6, sk, 5.3) + (i < 3 ? rect(-13, -9.6 + i * 9.6, 22, 1.6, "rgba(0,0,0,.18)") : "")).join(""), 'opacity="0"');
  /* the raised INDEX finger (up at 0°): it stands at the EDGE of the hand (the side of the thumb, screen right), the other three are folded onto the palm, the thumb lies across them */
  const pointH = (id, sk) => g(id, `<g transform="rotate(-6)">` + rect(-19, -15, 38, 37, sk, 13) + rect(6.5, -60, 13.6, 62, sk, 6.8, 'transform="rotate(5 13 0)"') + `<path d="M6.4 -14 Q5 -4 6.6 4" stroke="rgba(0,0,0,.26)" stroke-width="2.4" fill="none" stroke-linecap="round"/>` + [0, 1, 2].map((i) => rect(-20.5 + i * 9, -21 + [3, 0.6, 0][i], 9.6, 25, sk, 4.8)).join("") + `<path d="M-11.2 -15 V1 M-2.2 -17 V2" stroke="rgba(0,0,0,.2)" stroke-width="2.2" stroke-linecap="round"/><path d="M-18.5 4.5 Q-7 9 5.5 5.5" stroke="rgba(0,0,0,.16)" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
    + `<g transform="rotate(-14 8 9)">${rect(-12, 2.6, 33, 12.6, sk, 6.3)}<path d="M-10 4 Q-14 8.8 -9.4 14.2 H8" stroke="rgba(0,0,0,.2)" stroke-width="2.2" fill="none" stroke-linecap="round"/></g></g>`, 'opacity="0"');
  /* a hand held out for a handshake, seen from the back of the hand: fingers stacked, pointing right (scale x -1 = left), the thumb up; origin = the wrist */
  const offerH = (id, sk) => g(id, [[-15.5, 30], [-6.5, 34], [2.5, 33], [11.5, 27]].map(([y, w]) => rect(18, y - 1, w, 9.6, sk, 4.8)).join("") + `<path d="M-6 -11 Q10 -19 28 -16 L30 20 Q12 24 -6 11Z" fill="${sk}"/>` + rect(2, -30, 11, 26, sk, 5.5, 'transform="rotate(28 8 -8)"') + `<path d="M28 -7.4 H46 M28 1.6 H48 M28 10.6 H46" stroke="rgba(0,0,0,.17)" stroke-width="2" stroke-linecap="round"/><path d="M12 -13 Q18 -9 25 -11" stroke="rgba(0,0,0,.14)" stroke-width="2.4" fill="none" stroke-linecap="round"/>`, 'opacity="0"');
  /* the two hands in each other: a = the man on the left (we see the back of his hand), b = the man on the right (his fingers come round from below, his thumb over the top) */
  const clasp = (id, a, b) => g(id, `<path d="M34 -13 Q18 -20 4 -15 L2 14 Q18 22 34 12Z" fill="${b}"/>` + rect(-4, -25, 32, 11.5, b, 5.7, 'transform="rotate(14 12 -20)"') + `<path d="M-34 -12 Q-16 -19 4 -16 Q17 -12 17 -1 Q17 13 4 16 Q-16 19 -34 12Z" fill="${a}"/>` + rect(-10, -23, 33, 11, a, 5.5, 'transform="rotate(-10 6 -18)"') + `<path d="M4 -10.5 Q11 -7 12 0" stroke="rgba(0,0,0,.13)" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
    + [[-15, 20], [-6, 23], [3, 22], [12, 18]].map(([x, h]) => rect(x - 4.7, 19 - h, 9.4, h, b, 4.7, 'transform="rotate(-16 0 14)"')).join("") + `<path d="M-14 6 L-10 17 M-5 4 L-1 16 M4 4 L8 15" stroke="rgba(0,0,0,.17)" stroke-width="2" stroke-linecap="round"/>`, 'opacity="0"');
  /* a car key: fob + blade on a ring; origin = the ring in the fingers */
  const keyG = (id) => g(id, circ(0, 0, 7, "none", 'stroke="#8E979D" stroke-width="3"') + rect(-9, 6, 18, 27, "#23262C", 6) + circ(0, 14, 3, "#E7C266") + circ(0, 23, 3, "#8E979D") + rect(-3, 32, 6, 19, CHROME, 2) + `<path d="M3 38 h4 M3 44 h4" stroke="${CHROME}" stroke-width="3"/>`, 'opacity="0"');
  /* the neck brush, bristles down */
  const brushG = (id) => g(id, rect(-6, -46, 12, 44, "#8E6A45", 6) + `<path d="M-14 6 H14 Q17 22 23 33 Q12 42 0 41 Q-12 42 -23 33 Q-17 22 -14 6Z" fill="#F4EEE2"/>` + rect(-16, -12, 32, 20, INK, 6) + rect(-16, -5, 32, 4, "#E7C266") + `<path d="M-8 10 L-10 33 M0 10 V35 M8 10 L10 33" stroke="rgba(0,0,0,.12)" stroke-width="2.4" stroke-linecap="round"/>`, 'opacity="0"');
  /* sitting: thighs towards us, shins, shoes; origin x 0 */
  const lap = (id, col) => g(id, [-1, 1].map((q) => rect(q * 26 - 15, 590, 30, 52, col, 10) + ell(q * 28, 644, 22, 10, "#1c1c1c") + rect(q * 25 - 23, 546, 46, 62, col, 21) + `<path d="M${q * 25 - 13} 560 Q${q * 25} 551 ${q * 25 + 13} 560" stroke="rgba(255,255,255,.16)" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("") + path("M-3 558 h6 v44 h-6Z", "rgba(0,0,0,.22)"));

  /* legs with knees, for running and stomping: posed by legsAt() from st.gait */
  const legsG = (id, col) => g(id, `<ellipse class="gs" rx="46" ry="8" fill="rgba(40,25,10,.18)"/>` + [1, 0].map((i) => `<g class="g${i}"><path class="gp" fill="none" stroke="${col}" stroke-width="${i ? 29 : 31}" stroke-linecap="round" stroke-linejoin="round"/><g class="gf"><path d="M-15 -4 Q-14 -13 0 -13 Q10 -12 24 -3 Q31 3 27 9 H-13 Q-17 3 -15 -4Z" fill="#1c1c1c"/></g></g>`).join(""), 'opacity="0"');

  /* ================= the street (a bright April afternoon) ================= */
  function street() {
    let s = rect(-3200, -1600, 5400, 2400, "#BFE0EC") + rect(-3200, 120, 5400, 500, "#DDEDEE");
    const bl = [[-1420, 300, "#E0B88F", -190], [-1110, 260, "#C98F7B", -60], [-840, 300, "#9FB7B8", -230], [-530, 250, "#D49A80", -40], [-270, 300, "#EBCFA0", -210], [40, 280, "#C98F7B", -90], [330, 320, "#E0B88F", -240]];
    bl.forEach(([x, w, col, y], i) => { s += rect(x, y, w, 900, col) + rect(x - 8, y - 14, w + 16, 20, "#9C6A54", 4); for (let r = 0; r < 6; r++) for (let q = 0; q < Math.floor(w / 78); q++) s += rect(x + 24 + q * 78, y + 40 + r * 104, 40, 60, (i + r + q * 3) % 4 ? "#7FA6B5" : "#F6E8C4", 4) + rect(x + 20 + q * 78, y + 100 + r * 104, 48, 6, "rgba(90,50,30,.25)", 2); });
    return s + rect(-3200, 560, 5400, 1600, "#8B9097") + rect(-3200, 556, 5400, 12, "#D8D6CC");
  }
  const tree = (x) => rect(x - 9, 250, 18, 330, "#7A5A3E", 6) + circ(x, 190, 84, "#7FA868") + circ(x - 52, 236, 54, "#739C5E") + circ(x + 52, 232, 58, "#8DB675");

  /* ================= the shop ================= */
  const WN = { x0: -806, y0: -40, x1: -402, y1: 466, xm: -704 };   // tall: its lower edge is behind the back of the bench, so a man on the pavement is seen from the chest up
  const stripes = (() => { let s = ""; for (let x = -1500; x < 1200; x += 34) s += rect(x, -900, 20, 1510, x % 68 ? "#DFCDAF" : "#D6C09D"); return s; })();
  const wall = `<clipPath id="wc"><path clip-rule="evenodd" d="M-1600 -1200 H1600 V640 H-1600Z M${DX0} 150 H${DX1} V640 H${DX0}Z M${WN.x0} ${WN.y0} H${WN.x1} V${WN.y1} H${WN.x0}Z"/></clipPath><g clip-path="url(#wc)">${rect(-1600, -1200, 3200, 1840, "#ECE5D8")}${stripes}${rect(-1600, 600, 3200, 40, "#CFC6B6")}${rect(-1600, 596, 3200, 6, "#B9AE9B")}</g>`
    + path(`M${WN.x1 - 78} ${WN.y0 + 8} h44 l-190 470 h-44Z M${WN.x1 - 22} ${WN.y0 + 8} h14 v30 l-172 432 h-16Z M${WN.x0 + 66} ${WN.y0 + 8} h26 l-82 206 v-66Z`, "rgba(255,255,255,.2)")
    + `<g fill="none" stroke="${FRAME}"><rect x="${WN.x0}" y="${WN.y0}" width="${WN.x1 - WN.x0}" height="${WN.y1 - WN.y0}" stroke-width="14" rx="4"/><path d="M${WN.xm} ${WN.y0} V${WN.y1}" stroke-width="9"/><path d="M${DX0 - 8} 646 V142 H${DX1 + 8} V646" stroke-width="16" stroke-linejoin="round"/></g>` + rect(WN.x0 - 16, WN.y1 + 2, WN.x1 - WN.x0 + 30, 14, WOOD, 5);
  const mirror = rect(CX - 106, 104, 212, 420, FRAME, 26) + rect(CX - 95, 115, 190, 398, "#C9DDE3", 18) + path(`M${CX - 60} 115 h36 l-71 153 v-78Z M${CX + 14} 115 h24 L${CX - 70} 344 h-25 v-4Z`, "rgba(255,255,255,.4)");
  const sign = rect(CX - 71, -12, 142, 98, INK, 15) + txt(CX, 31, 37, "#E7C266", "BRKO", 'letter-spacing="3"') + txt(CX, 68, 29, "#F2EFE6", "BARBER", 'letter-spacing="2"');
  const shelf = `<g transform="translate(-62 0)">` + rect(250, 190, 250, 14, WOOD, 5) + rect(268, 122, 30, 68, "#2E7A78", 8) + rect(276, 110, 14, 14, INK, 3) + rect(312, 138, 34, 52, "#C8343B", 8) + rect(360, 116, 26, 74, "#E0A93A", 7) + rect(400, 146, 34, 44, "#6B4FA0", 8) + rect(240, 452, 320, 160, "#3A3B40", 8) + rect(230, 440, 340, 18, WOOD, 6) + `</g>`;
  const plant = rect(-900, 560, 62, 80, "#B4623F", 10) + rect(-906, 552, 74, 18, "#9C5233", 7) + [[-60, 150], [-30, 190], [0, 210], [28, 186], [56, 146]].map(([a, h]) => `<path d="M-869 556 Q${-869 + a * 0.5 - 18} ${556 - h * 0.6} ${-869 + a} ${556 - h} Q${-869 + a * 0.6 + 20} ${556 - h * 0.5} -869 556Z" fill="${a % 4 ? "#4F8A5B" : "#5F9C69"}"/>`).join("");
  const bench = rect(-806, 480, 408, 22, WOOD, 7) + rect(-806, 516, 408, 18, WOOD, 7) + [-792, -608, -424].map((x) => rect(x, 480, 12, 90, WOOD2, 3)).join("") + ell(-602, 648, 220, 12, "rgba(60,35,15,.18)") + rect(-790, 580, 16, 66, WOOD2, 4) + rect(-430, 580, 16, 66, WOOD2, 4) + rect(-812, 560, 420, 24, "#A27B52", 7) + rect(-812, 576, 420, 8, WOOD2, 3);
  const FLOOR = { tones: ["#C9A27A", "#BE9670", "#D1AB84", "#B88E66"], ln: "#A47E58", vx: -260 };
  /* the glass door: hinge at DX0, opens inwards (towards us): its corners are projected, a = degrees */
  let leaf = null;
  const doorAt = (a, C) => { const q = a * PI / 180, Wd = DX1 - DX0, P = (u, y) => { const x = DX0 + Wd * u * cos(q), z = Wd * u * sin(q), k = 1000 / (1000 - 0.62 * z); return [C.x + (x - C.x) * k, 330 + (y - 330) * k]; };
    const quad = (u0, u1, y0, y1) => "M" + [[u0, y0], [u1, y0], [u1, y1], [u0, y1]].map(([u, y]) => P(u, y).map(f1).join(" ")).join(" L") + "Z"; leaf = P;
    setA("dF", "d", quad(-0.01, 1.01, 146, 640) + quad(0.1, 0.9, 176, 612)); setA("dG", "d", quad(0.1, 0.9, 176, 612)); setA("dR", "d", quad(0.2, 0.36, 176, 612)); setA("dH", "d", `M${P(0.95, 392).map(f1).join(" ")} L${P(0.95, 468).map(f1).join(" ")}`); return P(0.95, 428); };
  const doorG = `<path id="dF" fill-rule="evenodd" fill="${FRAME}"/><path id="dG" fill="#CFE6EE" opacity=".26"/><path id="dR" fill="#fff" opacity=".22"/><path id="dH" stroke="#D9DCDF" stroke-width="9" stroke-linecap="round" fill="none"/>`;
  const chairB = rect(CX - 28, 614, 56, 40, CHROME, 8) + ell(CX, 668, 130, 22, CHROME2) + ell(CX, 660, 130, 18, CHROME) + `<g id="chT">` + `<g id="chH">` + rect(CX - 50, 320, 100, 62, LEATHER, 24) + rect(CX - 18, 350, 36, 40, CHROME2, 6) + `</g>` + rect(CX - 128, 378, 256, 216, LEATHER, 40) + rect(CX - 104, 398, 208, 174, LEATH2, 30) + rect(CX - 134, 566, 268, 48, LEATHER, 22) + rect(CX - 134, 596, 268, 18, LEATH2, 8) + [-1, 1].map((q) => rect(CX + q * 145 - 21, 494, 42, 104, LEATHER, 18) + rect(CX + q * 145 - 27, 484, 54, 18, CHROME, 9)).join("") + `</g>`;
  const YS = FY - 432 + SIT, capeD = (y) => `M-38 ${y + 172} Q-92 ${y + 186} -112 ${y + 226} Q-140 ${y + 252} -144 ${y + 300} L-138 ${y + 340} Q-100 ${y + 328} -72 ${y + 346} Q-36 ${y + 332} 0 ${y + 348} Q36 ${y + 332} 72 ${y + 346} Q100 ${y + 328} 138 ${y + 340} L144 ${y + 300} Q140 ${y + 252} 112 ${y + 226} Q92 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z`;
  const shins = (col) => [-1, 1].map((q) => { const x0 = q < 0 ? -40 : 10; return rect(x0, 566, 30, 78, col, 12) + ell(x0 + 15 + q * 4, 646, 21, 10, "#1c1c1c"); }).join("");
  const capeG = (id) => g(id, `<path d="${capeD(YS)}" fill="${CAPE}"/><path d="M-70 ${YS + 262} Q-84 ${YS + 290} -78 ${YS + 330} M70 ${YS + 262} Q84 ${YS + 290} 78 ${YS + 330} M0 ${YS + 280} V${YS + 336}" stroke="rgba(0,0,0,.1)" stroke-width="5" fill="none" stroke-linecap="round"/>`
    + g(id + "X", `<path d="M-84 ${YS + 246} Q-46 ${YS + 262} 6 ${YS + 284} M84 ${YS + 246} Q58 ${YS + 258} 30 ${YS + 270}" stroke="rgba(0,0,0,.15)" stroke-width="6" fill="none" stroke-linecap="round"/>`)   // the arms crossed under it: only two folds
    + `<path d="M-40 ${YS + 170} Q0 ${YS + 192} 40 ${YS + 170} L43 ${YS + 187} Q0 ${YS + 209} -43 ${YS + 187}Z" fill="rgba(255,255,255,.4)"/>`);
  /* the cape held open in two hands; origin = between the hands */
  const capeR = (id, w = 74) => g(id, `<path d="M${-w} -4 Q0 22 ${w} -4 Q${w + 14} 70 ${w + 10} 140 Q${w * 0.6} 154 ${w * 0.4} 140 Q${w * 0.2} 156 -4 142 Q${-w * 0.3} 158 ${-w * 0.5} 142 Q${-w * 0.8} 154 ${-w - 12} 140 Q${-w - 14} 66 ${-w} -4Z" fill="${CAPE}"/><path d="M${-w * 0.6} 16 Q${-w * 0.8} 76 ${-w * 0.66} 134 M0 22 V132 M${w * 0.6} 16 Q${w * 0.76} 74 ${w * 0.62} 130" stroke="rgba(0,0,0,.14)" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${-w + 2} 0 Q0 26 ${w - 2} 0" stroke="rgba(255,255,255,.4)" stroke-width="8" fill="none" stroke-linecap="round"/>` + [-w, w].map((x) => circ(x, 0, 15, S.b) + `<path d="M${x - 8} -4 h15 M${x - 8} 3 h15" stroke="rgba(0,0,0,.16)" stroke-width="2" stroke-linecap="round"/>`).join(""), 'opacity="0"');

  /* ================= which picture is on ================= */
  const CALLX = -376, HWX = -588, BEX = -543, BTX = -646;   // round 2: Dino between the window and the door, Haris in the window above the two on the bench
  const inBet = (t) => t < c.call, inCall = (t) => t >= c.call && t < c.ext, inOut = (t) => t >= c.ext && t < c.thrC, inThr = (t) => t >= c.thrC && t < c.k16, seated = (t) => t >= c.d17, zero = (t) => t >= c.end3, inLau = (t) => t >= c.lau && t < c.d17;   /* inLau: round 4, the bench laughs, Dino and Haris by the door */
  const LB = { e: -528, t: -645, d: -411, h: -270 };   // where the four are in the laugh shot
  const kFront = (t) => inBet(t) || t >= c.end3 || (t >= c.k16 && t < c.d17);   // Kenan in front of the chair
  const bench2 = (t) => inBet(t) || inLau(t) || (inCall(t) && !inW(t, c.face, c.plan)), betC = (t) => t >= c.b4;   // betC: the two-shot of the handshake, the two men stand further apart
  W.SET.shop = () => { const Dn = L.dino, H = L.haris; return [
    { Z: 1420, html: svgAt(-3200, -1600, 5400, 2600, street()) },
    { Z: 1160, on: (t) => !inThr(t), html: svgAt(-2400, -200, 3600, 1200, [-1010].map(tree).join("")) },
    /* on the pavement behind the window: Haris on the phone; on the threshold: Dino still outside */
    { Z: 1000, on: inCall, html: P2.el("harW", H, 0, FY) },
    { Z: 1000, on: inCall, html: svgAt(-1200, 0, 1400, 900, zArm("hw0", H.shirt, H.skin) + fist("hwF", H.skin) + openHand("hwO", H.skin) + zArm("hw1", H.shirt, H.skin) + backPhone("hwP", H.skin, "#23262C")) },
    { Z: 1000, on: inThr, html: svgAt(-900, 0, 1400, 900, legsG("dTL", Dn.pants)) },
    { Z: 1000, on: inThr, html: P2.el("dinT", L.dinT, 0, FY) },
    { Z: 1000, html: svgAt(-1600, -1200, 3200, 2860, wall + planks(640, 1500, 640, FLOOR) + rect(DX0, 640, DX1 - DX0, 12, "#6B5138") + mirror + sign + shelf + plant) },
    { Z: 1000, html: svgAt(-500, -200, 600, 600, g("ckG", clockG("ck", ...CK))) },
    { Z: 1000, html: svgAt(-600, 0, 700, 800, doorG) },
    { Z: 1000, on: (t) => !inBet(t), html: svgAt(-900, 400, 800, 300, g("benchG2", bench)) },   /* in the bet Edin stands behind the bench, in the call he sits on it */
    ...["edin", "", "tarik"].flatMap((n) => !n ? [{ Z: 1000, on: inBet, html: svgAt(-900, 400, 800, 300, g("benchG", bench)) }] : [{ Z: 1000, on: bench2, html: P2.el(`p_${n}`, L[n], 0, FY) }, { Z: 1000, on: bench2, html: svgAt(-1200, 0, 1600, 900, lap(`lap_${n}`, L[n].pants) + zArm(`${n}0`, L[n].shirt, L[n].skin) + zArm(`${n}1`, L[n].shirt, L[n].skin) + openHand(`${n}O`, L[n].skin)) }]),
    { Z: 1000, on: (t) => !kFront(t), html: P2.el("ken", L.kenan, 0, FY) },
    { Z: 1000, on: (t) => !kFront(t), html: svgAt(-600, 0, 1400, 900, zArm("k1L", L.kenan.shirt, S.b)) },
    { Z: 1000, on: (t) => !inThr(t), html: svgAt(-400, 200, 800, 600, chairB) },
    { Z: 1000, on: (t) => inBet(t) || inCall(t) || inLau(t) || (seated(t) && !zero(t)), html: svgAt(-900, 0, 1400, 900, legsG("dL", Dn.pants)) },
    { Z: 1000, on: (t) => inBet(t) || inCall(t) || inLau(t) || (seated(t) && !zero(t)), html: P2.el("p_dino", Dn, 0, FY) },
    { Z: 1000, on: zero, html: P2.el("dinZ", L.dinZ, 0, FY) },
    { Z: 1000, on: seated, html: svgAt(-400, 100, 800, 700, `<g transform="translate(${CX} 0)">` + shins(Dn.pants) + capeG("cape") + `</g>`) },
    { Z: 1000, on: (t) => inBet(t) || inCall(t) || inLau(t), html: svgAt(-1200, 0, 1600, 900, zArm("dino0", Dn.shirt, S.a) + openHand("dinoO", S.a) + pointH("dinoI", S.a) + flatHand("dinoF", S.a)) },
    { Z: 1000, on: (t) => inThr(t) || t >= c.end3, html: svgAt(-900, 0, 1400, 900, legsG("hTL", H.pants)) },
    { Z: 1000, on: (t) => inThr(t) || inLau(t) || inW(t, c.end3, c.k22), html: P2.el("har", H, 0, FY) },
    { Z: 1000, on: (t) => inThr(t) || inLau(t) || inW(t, c.end3, c.k22), html: svgAt(-900, 0, 1600, 1100, zArm("har0", H.shirt, H.skin) + zArm("har1", H.shirt, H.skin) + pointH("harI", H.skin) + openHand("harO1", H.skin) + zArm("dT0", Dn.shirt, S.a) + zArm("dT1", Dn.shirt, S.a) + fist("dTF0", S.a) + fist("dTF1", S.a)) },
    { Z: 1000, on: (t) => !kFront(t), html: svgAt(-600, -200, 1400, 1100, g("lock", CAST.LOCK, 'opacity="0"') + g("kT1", trimmer) + zArm("k1R", L.kenan.shirt, S.b) + fist("kF1", S.b)) },
    { Z: 1000, on: inLau, html: svgAt(-1200, 0, 1600, 900, zArm("lbE", L.edin.shirt, L.edin.skin) + pointH("lbI", L.edin.skin)) },   /* Edin's pointing arm, in front of Dino */
    { Z: 1000, on: kFront, html: P2.el("kenF", L.kenan, 0, FY) },
    { Z: 1000, on: (t) => inBet(t) || inCall(t) || inLau(t), html: svgAt(-1200, 0, 1600, 900, zArm("k3L", L.kenan.shirt, S.b) + zArm("dino1", Dn.shirt, S.a) + flatHand("dinoW", S.a) + offerH("dinoH", S.a) + backPhone("dinoP", S.a, "#D8D4CA")) },   // the hand he holds out: in front of Kenan
    { Z: 1000, on: kFront, html: svgAt(-900, 0, 1600, 1000, g("kT2", trimmer) + zArm("k2R", L.kenan.shirt, S.b) + fist("kF2", S.b) + brushG("kB") + zArm("k2L", L.kenan.shirt, S.b) + fist("kFb", S.b) + clasp("clasp", S.a, S.b) + capeR("capeR")) },
    { Z: 1000, html: `<div id="phH" style="position:absolute;left:0;top:0"></div>` },
  ]; };

  /* ================= the pavement in front of the shop. Local x: the door 0 … 215, the shop window 250 … 800 (outside = mirrored) ================= */
  const OW = { x0: 250, y0: 26, x1: 810, y1: 478 };
  /* the shop door from outside: hinge at the right post, it opens inwards (away from us): a = degrees */
  const doorO = `<path id="oF" fill-rule="evenodd" fill="${FRAME}"/><path id="oG" fill="#CFE6EE" opacity=".42"/><path id="oR" fill="#fff" opacity=".3"/><path id="oH" stroke="#D9DCDF" stroke-width="9" stroke-linecap="round" fill="none"/>`;
  const outDoor = (a, C) => { const q = a * PI / 180, P = (u, y) => { const x = 210 - 204 * u * cos(q), k = 1000 / (1000 + 0.7 * 204 * u * sin(q)); return [C.x + (x - C.x) * k, 330 + (y - 330) * k]; }, quad = (u0, u1, y0, y1) => "M" + [[u0, y0], [u1, y0], [u1, y1], [u0, y1]].map(([u, y]) => P(u, y).map(f1).join(" ")).join(" L") + "Z";
    setA("oF", "d", quad(0, 1, 150, 640) + quad(0.1, 0.9, 180, 612)); setA("oG", "d", quad(0.1, 0.9, 180, 612)); setA("oR", "d", quad(0.62, 0.78, 180, 612)); setA("oH", "d", `M${P(0.95, 392).map(f1).join(" ")} L${P(0.95, 468).map(f1).join(" ")}`); };
  W.SET.out = () => {
    let st = ""; for (let x = 6; x < 212; x += 34) st += rect(x, 150, 20, 420, "#DFCDAF"); const FC = "#A9573F", TRIM = "#F2EFE6", Dn = L.dino, H = L.haris;
    const brick = (() => { let q = ""; for (let r = 0; r < 34; r++) for (let x = -420 + (r % 2) * 46; x < 1700; x += 92) q += rect(x, -512 + r * 34, 84, 27, r * 7 % 5 === 0 || (x + r) % 4 === 0 ? "#A0513B" : "#AF5E45", 2); return q; })();
    /* inside, behind the glass: the wall, the clock, the mirror, the chair */
    let is = rect(200, 0, 700, 660, "#E4DCCB"); for (let x = 214; x < 860; x += 34) is += rect(x, 0, 20, 560, x % 68 ? "#D9C9AC" : "#D1BC9A"); is += rect(200, 556, 700, 90, "#BE9670") + rect(560, 120, 170, 330, FRAME, 22) + rect(570, 130, 150, 310, "#C9DDE3", 14) + rect(582, 340, 150, 160, LEATHER, 32) + rect(566, 440, 182, 60, LEATHER, 20);
    const facade = `<clipPath id="fc"><path clip-rule="evenodd" d="M-460 -900 H1740 V640 H-460Z M${OW.x0} ${OW.y0} H${OW.x1} V${OW.y1} H${OW.x0}Z"/></clipPath><g clip-path="url(#fc)">` + rect(-460, -900, 2200, 1540, FC) + brick + rect(-460, 596, 2200, 44, "#5B5E63") + `</g>` + rect(-120, -122, 1000, 96, INK, 8) + txt(400, -56, 60, "#E7C266", "BRKO BARBER", 'letter-spacing="5"') + rect(-120, -30, 1000, 9, "#E7C266")
      + rect(0, 146, 215, 494, "#ECE5D8") + st + rect(0, 560, 215, 80, "#BE9670")
      + `<path d="M${OW.x0 + 150} ${OW.y0} h60 L${OW.x0 + 60} ${OW.y1} h-54Z M${OW.x0 + 236} ${OW.y0} h22 L${OW.x0 + 104} ${OW.y1} h-20Z M${OW.x0 + 470} ${OW.y0} h54 L${OW.x0 + 390} ${OW.y1} h-54Z" fill="rgba(255,255,255,.13)"/><rect x="${OW.x0}" y="${OW.y0}" width="${OW.x1 - OW.x0}" height="${OW.y1 - OW.y0}" fill="#BFE0EC" opacity=".1"/><rect x="${OW.x0}" y="${OW.y0}" width="${OW.x1 - OW.x0}" height="${OW.y1 - OW.y0}" fill="none" stroke="${FRAME}" stroke-width="15" rx="4"/>` + rect(536, OW.y0, 10, OW.y1 - OW.y0, FRAME) + rect(OW.x0 - 12, OW.y1 + 4, OW.x1 - OW.x0 + 24, 16, TRIM, 4)
      + rect(1130, 148, 230, 300, FRAME, 6) + rect(1144, 162, 202, 272, "#F6E8C4", 3) + rect(1144, 162, 202, 60, "#2E7A78") + rect(-330, 170, 170, 260, FRAME, 6) + rect(-317, 183, 144, 234, "#8FB9C6", 3);
    const pave = (() => { let q = rect(-460, 640, 2200, 700, "#B9BCC0") + rect(-460, 640, 2200, 7, "#8F9398"); for (let x = -460; x < 1700; x += 118) q += `<path d="M${x} 647 L${x - 14} 690" stroke="#A3A7AC" stroke-width="4"/>`; return q + rect(-460, 688, 2200, 13, "#D3D5D8") + rect(-460, 701, 2200, 8, "#85898F") + rect(-460, 709, 2200, 700, "#6E737A"); })();   /* the kerb, then the road the car stands on */
    return [
      { Z: 1000, html: svgAt(150, 0, 800, 700, is + g("ckOG", clockG("ckO", ...CKO))) },
      { Z: 1000, html: P2.el("kenX", L.kenan, 0, FY) },
      { Z: 1000, html: svgAt(0, 0, 1200, 900, zArm("kx0", L.kenan.shirt, S.b) + zArm("kx1", L.kenan.shirt, S.b) + capeR("capeW", 56)) },
      /* the two from the bench, up at the glass */
      ...["tarik", "edin"].flatMap((n) => [{ Z: 1000, html: P2.el(`x_${n}`, L[n], 0, FY) }, { Z: 1000, html: svgAt(0, 0, 1200, 900, zArm(`x${n}0`, L[n].shirt, L[n].skin) + zArm(`x${n}1`, L[n].shirt, L[n].skin) + fist(`x${n}F0`, L[n].skin) + fist(`x${n}F1`, L[n].skin)) }]),
      { Z: 1000, html: svgAt(-460, -900, 2200, 2240, facade + pave) },
      { Z: 1000, html: svgAt(-100, 0, 500, 800, doorO) },
      { Z: 1000, html: svgAt(-200, 0, 1600, 900, legsG("dXL", Dn.pants)) },
      { Z: 1000, html: P2.el("dinX", L.dinX, 0, FY) },
      { Z: 1000, html: svgAt(-200, 0, 1600, 900, zArm("dx0", Dn.shirt, S.a) + zArm("dx1", Dn.shirt, S.a) + fist("dxF0", S.a) + fist("dxF1", S.a) + openHand("dxO0", S.a) + openHand("dxO1", S.a)) },
      { Z: 1000, html: svgAt(-200, 0, 1600, 900, legsG("hXL", H.pants)) },
      { Z: 1000, html: P2.el("harX", H, 0, FY) },
      { Z: 1000, html: svgAt(-200, 0, 1600, 900, zArm("hx1", H.shirt, H.skin) + g("hxK", "") + keyG("key") + zArm("hx0", H.shirt, H.skin) + fist("hxF", H.skin) + pointH("dyI", S.a) + zArm("dy0", Dn.shirt, S.a) + zArm("dy1", Dn.shirt, S.a) + fist("dyF0", S.a) + fist("dyF1", S.a)) },
      { Z: 1000, html: `<div style="position:absolute;left:0;top:0;width:0;height:0;transform:translate(${CARX}px,${(CARG - 644 * CARS).toFixed(1)}px) scale(${-CARS},${CARS})">${AUTO.html("", "")}</div>` },
      /* the indicators' light on the pavement, the wall and on Dino */
      { Z: 1000, html: svgAt(-300, 0, 1400, 900, `<defs><radialGradient id="bipG" gradientUnits="userSpaceOnUse" cx="548" cy="530" r="430"><stop offset="0" stop-color="#FF9A2E" stop-opacity=".34"/><stop offset=".5" stop-color="#FF9A2E" stop-opacity=".12"/><stop offset="1" stop-color="#FF9A2E" stop-opacity="0"/></radialGradient><radialGradient id="bipD" gradientUnits="userSpaceOnUse" cx="172" cy="330" r="250"><stop offset="0" stop-color="#FF9A2E" stop-opacity=".46"/><stop offset=".5" stop-color="#FF9A2E" stop-opacity=".3"/><stop offset="1" stop-color="#FF9A2E" stop-opacity="0"/></radialGradient></defs><g id="bipL" opacity="0"><rect x="100" y="-100" width="1000" height="1000" fill="url(#bipG)"/><rect x="-300" y="-100" width="1000" height="900" fill="url(#bipD)"/></g>`) },
    ];
  };

  /* ================= the camera: one list of shots; straight cuts, a slow push inside each ================= */
  const hy = (wy, sy, k) => wy + (960 - sy) / k, SH = (t0, x, y, sy, k, x2, k2, o = {}) => ({ t0, A: cam(x, hy(y, sy, k), k), B: x2 == null ? null : cam(x2, hy(y, o.sy2 || sy, k2), k2), ...o });
  /* Haris on the pavement: he walks up to the door, stops in front of Dino, goes to the car, comes back with Dino on his sleeve */
  const hx = (t) => t < c.goB ? lerp(372, H0, E(c.ext - 0.1, c.stopH, t, (x) => x * (1.6 - 0.6 * x))) : t < c.har ? Math.min(HGO, H0 + 215 * ((u) => (u <= 0 ? 0 : u < 0.24 ? u * u / 0.48 : u - 0.12))(t - c.goB - 0.04)) : t < c.back ? H1 : t < c.grb ? lerp(H1, HGR, E(c.back, c.grb, t, (x) => x * (0.72 + 0.28 * x))) : lerp(HGR, 186, clamp((t - c.grb) / (c.thrC - c.grb)));
  const SHOTS = [
    SH(0, -319, 314, 1100, 2.33, -317, 2.4), SH(c.k3, -205, 314, 1000, 2.8, -207, 2.88), SH(c.b4, -298, 314, 1108, 2.3, -298, 2.32), SH(c.pan5, -298, 314, 1108, 2.32, -270, 2.38, { d: 0.6 }),
    SH(c.call, -447, 314, 1100, 2.08, -447, 2.08), SH(c.face, CALLX - 8, 301, 1040, 4.0, CALLX - 6, 4.2), SH(c.plan, -447, 314, 1100, 2.08, -447, 2.08), SH(c.run, -447, 314, 1100, 2.08, -330, 2.14, { d: 0.54 }),
    SH(c.ext, 287, 314, 1090, 1.86, 287, 1.86, { s: "out" }), SH(c.ptA - 0.1, 287, 314, 1090, 1.86, 293, 1.88, { s: "out", d: 0.7 }), SH(c.cls, 293, 314, 1090, 1.88, 195, 2.32, { s: "out", d: 0.42, sy2: 1070 }), SH(c.har, 367, 314, 1090, 1.8, 367, 1.8, { s: "out" }), SH(c.lun, 367, 314, 1090, 1.8, 422, 2.1, { s: "out", d: 0.6 }), SH(c.lun + 0.6, 422, 314, 1090, 2.1, 262, 2.12, { s: "out" }),
    SH(c.thrC, -250, 314, 1010, 2.3, -250, 2.34), SH(c.k16, -122, 314, 990, 2.35, -119, 2.42), SH(c.lau, -459, 314, 1000, 2.08, -459, 2.13), SH(c.d17, -115, 374, 1060, 2.35, -114, 2.41), SH(c.close, CX + 6, 374, 1180, 4.2, CX + 6, 4.34),
    SH(c.end3, -84, 314, 1055, 2.42, -84, 2.45), SH(c.burst, -122, 330, 1010, 2.9, -122, 2.93), SH(c.k21, -84, 314, 1055, 2.42, -87, 2.47), SH(c.k22, 52, 314, 930, 2.6, 52, 2.66),
  ];
  function shot(t) {
    let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1].t0) i++; const q = SHOTS[i], end = i < SHOTS.length - 1 ? SHOTS[i + 1].t0 : c.filmEnd;
    let C = q.B ? mixC(q.A, q.B, q.d ? E(q.t0, q.t0 + q.d, t, sm3) : clamp((t - q.t0) / (end - q.t0))) : q.A;
    if (t >= c.burst && t < c.k21) C = mixC(C, cam(-281, hy(314, 900, 2.9), 2.9), E(c.rise - 0.02, c.up, t, e3));   // the push to the phone
    if (t >= c.land && t < c.land + 0.3 && t < c.k16) { const u = t - c.land; C = { ...C, y: C.y + 4 * Math.exp(-u * 14) * cos(u * 60) }; }
    return { s: q.s || "shop", C, noBlur: true };
  }

  /* ================= the people ================= */
  const base = (t, ph, o) => Object.assign({ bob: 1.2 * sin(t * 2.2 + ph), head: 1.2 * sin(t * 1.3 + ph * 2), blink: blink(t, ph), look: 0, lookY: 0, turn: 0, mood: "calm", noL: 1, noR: 1, x: 0 }, o);
  const say = (t, ...ids) => ids.reduce((a, id) => a + (t > LS(id) && t < LE(id) ? 0.55 + 0.38 * sin((t - LS(id)) * 24) : 0), 0);
  const nod = (t, ...ids) => ids.reduce((a, id) => a + (t > LS(id) && t < LE(id) ? sin((t - LS(id)) * 13) : 0), 0);
  const lk = (o, v, vy = 0) => { o.look = clamp(v, -10, 10); o.turn = clamp(v / 26, -0.6, 0.6); o.lookY = vy; return o; };
  Object.assign(P2.MOOD, { shockO: ["eyesO", "browU", "mT"], glare: ["eyesO", "lidK", "browF", "mP"], beaten: ["eyesO", "lidK", "browS", "mP"], proudT: ["eyesO", "browU", "mT"], sureT: ["eyesO", "browK", "mT"], hugeG: ["eyesO", "browS", "mG"], dryS: ["eyesO", "lidK", "browN", "mS"], smug: ["eyesH", "browU", "mG"], smugK: ["eyesO", "lidK", "browK", "mK"], sureS: ["eyesO", "browK", "mS"] });
  /* the shut smile (mS), k = 0 as drawn … 1 a big shut grin */
  const grinW = (id, k) => { const w = 16 + 8 * k; byId(id).querySelector(".mS").setAttribute("d", `M${f1(80 - w)} ${f1(138 - 3 * k)} Q80 ${f1(152 + 7 * k)} ${f1(80 + w)} ${f1(138 - 3 * k)}`); };
  /* a whole-body laugh: k = how much of it is left */
  const laugh = (o, t, ph, k, back = 6) => { const u = t * 15.5 + ph; o.bob = (o.bob || 0) + 7 * k * Math.abs(sin(u / 2)); o.lean = (o.lean || 0) + back * k * (0.6 + 0.4 * sin(u / 4.2)); o.head = (o.head || 0) + k * (4 * sin(u / 2 + 0.6)); return o; };
  /* a run cycle: ph = cycles, dir = where to, A = thigh swing, K = knee; the lower foot always stands on the floor (fl = the small flight between two steps) */
  const legAng = (o, i) => { const G = o.gait, p = G.ph + i * 0.5, th = G.lift != null ? 6 + G.A * Math.max(0, sin(2 * PI * p)) - 16 * Math.max(0, -sin(2 * PI * p)) : 9 + G.A * cos(2 * PI * p), kn = G.lift != null ? 8 + G.K * Math.max(0, sin(2 * PI * p)) : 16 + G.K * Math.max(0, sin(2 * PI * (p - 0.45))); return [G.dir * th, G.dir * (th - kn)]; };
  const legLen = (a) => 62 * cos(a[0] * PI / 180) + 64 * cos(a[1] * PI / 180);
  const gait = (o, ph, dir, A, K, lift) => { o.gait = { ph, dir, A, K, lift }; o.noLegs = 1; o.bob = Math.max(legLen(legAng(o, 0)), legLen(legAng(o, 1))) - 128 + (lift != null ? 0 : 7 * Math.abs(sin(2 * PI * ph))); return o; };
  const stomp = (o, ph, dir) => gait(o, ph, dir, 52, 74, 1);
  const BET = { x: -330, s: 1.1, y: 22 };
  function dinAt(t) {
    const o = base(t, 0.6); o.talk = say(t, "l1", "l2", "l4", "l6", "l8", "l10", "l12", "l13", "l15", "l19", "l21"); const nd = 2.2 * nod(t, "l1", "l2", "l4", "l6", "l10", "l12", "l21");
    if (inBet(t)) { Object.assign(o, BET); if (betC(t)) o.x = -345; o.bob *= 0.7; const sh = pulse(t, c.shr - 0.06, 0.72); lk(o, ease(t, [[0, 6], [c.pt - 0.05, 2], [LS("l2") - 0.05, 9], [c.k3, 9]])); o.head += nd + ease(t, [[-1, -3], [c.pt, 4], [LS("l2"), -2], [c.shr, 7], [c.clap, -3]]); o.bob += 9 * sh; o.lean = ease(t, [[-1, 2], [c.fin, 5], [c.k3, 2], [c.shr, -3], [c.grab, 4]]);
      o.mood = pick(t, [[-1, "proudT"], [LE("l1") - 0.02, "joy"], [LS("l2"), "sureT"], [LE("l2"), "joy"], [LS("l4"), "sureT"], [LE("l4"), "joy"], [c.clap, "laugh"]]); if (t < 0.6 || inW(t, c.k3, LE("l3"))) o.blink = 0; const j = shake(t); o.bob += -0.3 * j; return o; }
    if (t < c.face) { Object.assign(o, { x: CALLX, s: 1.1, y: 22 }); const lf = E(c.lgh, c.lgh + 0.14, t, eo) * (1 - E(c.stop9, c.stop9 + 0.08, t));
      lk(o, ease(t, [[0, -8], [c.lis, 0], [c.con, -7], [c.lgh, 0], [c.stop9, 0], [c.stop9 + 0.16, -9, 0.16]])); o.head += nd * (1 - lf) + ease(t, [[0, -2], [c.con, 3], [c.lgh, -3]]); o.lean = ease(t, [[0, 2], [c.con, 0], [c.lgh, 2]]); laugh(o, t, 0, lf, -4);
      o.mood = pick(t, [[0, "proudT"], [LE("l6"), "sureS"], [c.lgh, "roar"], [c.stop9 + 0.03, "joy"]]); if (t > c.stop9) { o.blink = 0; o.wide = 1.18; o.pupS = 0.85; } return o; }
    if (t < c.plan) { Object.assign(o, { x: CALLX, s: 1.1, y: 22, bob: 0, head: 0 }); const k = E(c.slide, c.slide + 0.46, t), sw = pulse(t, c.swal, 0.26); lk(o, ease(t, [[0, -6], [c.slide + 0.1, 0, 0.3], [c.plan - 0.1, 6, 0.1]]), ease(t, [[0, 0], [c.plan - 0.1, -8, 0.1]])); o.mood = pick(t, [[0, "joy"], [c.slide + 0.1, "hopeful"], [c.slide + 0.28, "stunned"], [c.touch + 0.24, "small"]]); o.wide = lerp(1, 1.24, k); o.pupS = lerp(1, 0.7, k); o.headY = 5 * sw; o.blink = inW(t, c.swal + 0.02, c.swal + 0.12) ? 1 : 0; o.head = -2 * k; return o; }
    if (t < c.run) { Object.assign(o, { x: CALLX, s: 1.1, y: 22 }); const up = E(c.up9 - 0.04, c.up9 + 0.14, t, eo), b = E(c.bend, c.bend + 0.3, t, sm3);   /* up to the clock, then down to the bench behind his hand */
      lk(o, lerp(7 * up, -10, b), lerp(-10 * up, 7, b)); o.turn = lerp(0.35 * up, -0.55, b); o.lean = lerp(2 * up, -9, b); o.head = lerp(7 * up, -9, b) + 1.4 * nod(t, "l9b") * b; o.bob = 4 * b * Math.abs(sin((t - c.bend) * 5.2)); o.legR = -4 * b; o.mood = pick(t, [[0, "shockO"], [c.bend + 0.1, "terrified"], [LS("l9b") - 0.04, "begT"], [LE("l9b"), "panic"]]); o.wide = 1.22; o.pupS = 0.8; o.blink = inW(t, c.bend + 0.04, c.bend + 0.14) ? 1 : 0; o.talk = say(t, "l9b"); return o; }
    if (t < c.ext) { const w = E(c.run, c.run + 0.14, t, sm3), q = E(c.run + 0.08, c.ext + 0.02, t, (x) => x * (0.75 + 0.25 * x)); o.x = lerp(CALLX, -258, q); o.s = lerp(1.1, 0.95, E(0.45, 1, q)); o.y = lerp(22, -14, E(0.45, 1, q)); lk(o, lerp(-10, 10, w)); o.blink = 0; o.wide = 1.25; o.pupS = 0.7; o.mood = "panic"; o.lean = lerp(-9, 13, w); o.head = lerp(-9, -4, w); return gait(o, 0.1 + q * 1.02, 1, lerp(3, 34, w), lerp(3, 70, w)); }
    if (t < c.cls) { const a = E(c.ext - 0.06, c.slam, t, eo), lf = E(c.goB + 0.1, c.cls + 0.1, t, sm3); o.x = lerp(128, D0, a); o.y = lerp(-14, 0, a); o.s = lerp(0.95, 1, a); const hit = t > c.slam ? Math.exp(-(t - c.slam) * 12) * cos((t - c.slam) * 40) : 0; o.bob = 3.5 * sin((t - c.ext) * 9) * (1 - 0.6 * lf) - 5 * hit; lk(o, ease(t, [[0, 9], [c.goB + 0.2, 10]])); o.lean = ease(t, [[0, 6], [c.slam - 0.1, 0], [c.ptA, 6], [c.ptE, 1], [LS("l12") - 0.05, 8], [c.goB + 0.1, 3]]); o.head += nd + ease(t, [[0, -3], [c.slam, 2], [LS("l12") - 0.05, -6], [c.goB, -2]]); o.legL = -9 * a; o.legR = 9 * a;
      o.mood = pick(t, [[0, "panic"], [c.slam, "shockO"], [LS("l10") - 0.1, "hugeG"], [LE("l10") - 0.1, "hugeG"], [LS("l12") - 0.05, "begT"], [LE("l12"), "hugeG"], [c.goB + 0.12, "hopeful"]]); o.wide = 1.18; o.pupS = 0.8; o.blink = inW(t, LE("l10") + 0.12, LE("l10") + 0.22) || inW(t, c.goB + 0.14, c.goB + 0.24) ? 1 : 0; return o; }
    if (t < c.lun) { const q = E(c.cls, c.t59, t, sm3), k = E(c.up13 - 0.05, c.up13 + 0.24, t), dn = 1 - E(c.eyes, c.eyes + 0.1, t), sg = E(c.turnB, c.turnB + 0.4, t, sm3); o.x = lerp(D0, D1, q); o.legL = lerp(-9, 0, q) - 10 * sin(q * PI); o.legR = lerp(9, 0, q) + 14 * sin(q * PI); o.bob = 4 * sin(q * PI) - 3 * pulse(t, c.cls, 0.4) + 9 * k * dn * Math.abs(sin((t - c.up13) * 8.5)) + 1 * sin(t * 2.2) - 5 * sg;
      o.lean = ease(t, [[0, 3], [c.cls, 2], [c.up13, -5], [c.eyes, 0], [c.lun - 0.12, 7]]); o.head = 3 - 4 * k * dn + 1.2 * sin(t * 1.3) + 5 * sg; lk(o, t < c.eyes ? ease(t, [[0, 10], [c.up13, 5]]) : ease(t, [[0, 5], [c.eyes, 10, 0.12]]), t < c.eyes ? ease(t, [[0, 0], [c.cls + 0.24, -8], [c.up13, 0]]) : 0);
      o.mood = pick(t, [[0, "shut"], [c.cls + 0.24, "hopeful"], [c.t59 + 0.04, "joy"], [LS("l13") - 0.04, "roar"], [c.eyes, "stunned"], [c.turnB + 0.1, "small"], [c.lun - 0.16, "panic"]]); if (t > c.cls + 0.24) o.blink = 0; if (t > c.eyes) { o.wide = 1.24; o.pupS = 0.7; } return o; }
    if (t < c.grb) { const q = E(c.lun, c.grb, t, (x) => x * (0.7 + 0.3 * x) * 0.86 + 0.14 * sm3(x)); o.x = lerp(D1, HGR + 116, q); const tn = E(c.grb - 0.2, c.grb - 0.02, t, sm3), low = E(c.lun - 0.03, c.lun + 0.13, t, sm3) * (1 - E(c.grb - 0.2, c.grb + 0.04, t, sm3));   /* he dives past behind Haris's back, head low, and comes up on the other side */
      lk(o, lerp(10, -10, tn)); o.lean = lerp(12, 4, tn) + 60 * low; o.head = lerp(-5, -8, tn) - 34 * low; o.y = 20 * low; o.mood = "begT"; o.wide = 1.22; o.pupS = 0.75; o.blink = 0; return gait(o, 0.05 + q * 1.5, 1, 40, 76); }
    if (t < c.thrC) { const p = E(c.grb, c.grb + 0.26, t, eo), u = t - c.grb; o.x = hx(t) + 116; lk(o, -10); o.lean = lerp(4, 20, p) + 1.6 * sin(u * 7.5); o.head = -9 + nd; o.legL = 29 * p; o.legR = 18 * p; o.mood = pick(t, [[0, "begT"], [LE("l15") - 0.02, "panic"]]); o.wide = 1.22; o.pupS = 0.75; o.blink = inW(t, c.grb + 0.8, c.grb + 0.9) ? 1 : 0; o.bob = -6 + 1.2 * sin(u * 15); return o; }
    if (t < c.k16) { const q = E(c.thrC - 0.05, c.land, t, sm3), u = E(c.lookUp, c.lookUp + 0.14, t, eo); o.x = lerp(-216, -226, q); o.s = 0.96; o.y = -14; const sk = E(c.lookUp + 0.34, c.lookUp + 0.56, t, sm3); o.lean = 13 - 4 * u - 3 * sk; o.head = lerp(-6, -13, u) + 11 * sk; o.legL = 20; o.legR = 14; lk(o, lerp(lerp(-10, -6, u), 0, sk), lerp(lerp(0, -8, u), 3, sk)); o.turn = lerp(o.turn, -0.12, u); o.mood = t < c.lookUp ? "panic" : t < c.lookUp + 0.4 ? "terrified" : "small"; o.wide = 1.24; o.pupS = 0.72; o.blink = inW(t, c.lookUp + 0.38, c.lookUp + 0.48) ? 1 : 0; o.bob = -4 * sk; return o; }
    if (inLau(t)) { Object.assign(o, { x: LB.d, s: 1.06, y: 12, bob: 0, head: 1 }); lk(o, 0, 0); o.mood = "fume"; o.blink = 0; return o; }   /* stiff, furious, the quiff still perfect */
    /* in the chair */
    Object.assign(o, { x: CX, sit: SIT, noLegs: 1 });
    if (t < c.end3) { o.bob = 0; o.head = 0; lk(o, 0); o.mood = "fume"; o.blink = inW(t, c.blk, c.blk + 0.12) ? 1 : 0; return o; }
    if (t < c.burst) { lk(o, -9); o.mood = "fume"; o.head += -3; return o; }
    if (t < c.k21) { const k = E(c.burst, c.burst + 0.14, t, eb), r = E(LE("l19") - 0.02, LE("l19") + 0.3, t); lk(o, -10, -1); o.lean = -3 * k; o.head += -6 * k * (1 - 0.4 * r) + 1.5 * nod(t, "l19"); o.headX = 2 * k; o.bob += 5 * k * (1 - r); o.mood = pick(t, [[0, "outrage"], [LE("l19"), "stunned"]]); o.mouth = 1 + 0.45 * k; o.wide = 1.2; o.blink = 0; o.flush = 0.35 * k * (1 - r); return o; }
    if (t < c.k22) { const k = E(c.turn21, c.turn21 + 0.55, t, sm3); lk(o, lerp(-10, 10, k), -2 * k); o.head = lerp(-4, 5, k) + 0.6 * nd; o.mood = pick(t, [[0, "stunned"], [c.turn21 + 0.3, "furious"], [LE("l21") - 0.04, "glare"]]); if (t > c.turn21 + 0.3 && t < LE("l21") - 0.04) o.mouth = 0.9; o.blink = 0; return o; }
    lk(o, ease(t, [[0, 8], [c.cam22 + 0.3, 0, 0.3]]), ease(t, [[0, 0], [c.cam22 + 0.4, 5, 0.3]])); o.head = 5 + 1.2 * sin(t * 1.3); o.headY = 5 * E(c.k22, c.cam22 + 0.5, t); o.mood = t < c.cam22 + 0.4 ? "glare" : "beaten"; return o;
  }
  function kenAt(t) {
    const o = base(t, 2.1); o.talk = say(t, "l3", "l5", "l16", "l22", "cta"); const nd = 1.6 * nod(t, "l3", "l5", "l16", "l22"); o.head += nd;
    if (inBet(t)) { o.x = t < c.k3 ? -122 : -100; lk(o, ease(t, [[-1, -9], [c.k3 - 0.4, -6], [LS("l3") + 0.22, -9], [c.shr + 0.2, -8]]), ease(t, [[-1, 0], [c.k3 - 0.4, 8], [LS("l3") + 0.22, 0]])); o.lean = ease(t, [[-1, 0], [c.grab, -3]]); o.mood = pick(t, [[-1, "calm"], [c.grin5, "warm"]]); if (inW(t, c.k3, LE("l3"))) o.blink = 0; return o; }
    if (inOut(t)) { const v = E(c.turnB + 0.3, c.grb, t, sm3); o.on = t >= c.har && v < 1; o.x = lerp(622, 810, v); o.s = 0.74; o.y = -76; o.bob += 4 * Math.abs(sin(v * PI * 3)); lk(o, v > 0 ? 8 : -7); o.mood = "warm"; return o; }   /* by the chair in the right-hand pane: only there in the wide shot at the car, then he goes to the chair */
    if (t < c.d17) { o.x = CX - 104; lk(o, ease(t, [[0, -9], [LS("l16") + 0.3, -7]])); o.lean = ease(t, [[0, 0], [LS("l16") - 0.02, 7]]); o.head += 3 * pulse(t, LS("l16"), 0.6); o.mood = t < LE("l16") - 0.03 ? "warm" : "sureS"; if (t < LS("l16") + 0.3 || t > LE("l16") - 0.1) o.blink = 0; return o; }
    if (t < c.end3) { o.x = CX - 152; o.y = -8; lk(o, 8, 2); o.mood = "calm"; return o; }
    if (t < c.k22) { o.x = CX + 120; lk(o, ease(t, [[0, -9], [c.k21 + 0.2, -7]]), t > c.k21 ? 3 : 0); o.mood = "calm"; return o; }
    o.s = 1.15; o.x = CX + 172; o.y = 46; lk(o, ease(t, [[0, -7], [c.cam22, 0]]), ease(t, [[0, 5], [c.cam22, 0]])); o.mood = "dryS"; o.lean = -3; o.blink = 0; return o;
  }
  /* the finger on the bare wrist: down exactly on every tap (c.tp), up between them */
  const tapK = (t) => Math.max(...c.tp.map((a) => { const u = (t - a) / 0.13; return Math.abs(u) < 1 ? 0.5 + 0.5 * cos(u * PI) : 0; }));
  function harAt(t) {
    const o = base(t, 5.3); o.talk = say(t, "l9", "l11", "l14", "l18", "l20"); const nd = 2 * nod(t, "l9", "l11", "l14", "l18", "l20"); o.head += nd;
    if (inCall(t)) { const q = E(c.win, c.winE, t, (x) => x * (1.35 - 0.35 * x)); o.s = 0.95; o.y = -56; o.x = lerp(-800, HWX, q); o.on = t >= c.win && !inW(t, c.face, c.plan);
      if (t >= c.plan) { const v = E(c.run - 0.1, c.ext + 0.2, t, (x) => x * x); o.x = lerp(HWX, HWX + 92, v); o.bob = v > 0 ? 4 * Math.abs(sin(v * PI * 2)) : 0.8 * sin(t * 2.2); lk(o, ease(t, [[0, -6], [c.run - 0.15, 9]]), ease(t, [[0, 9], [c.run - 0.15, 0]])); o.head += ease(t, [[0, -4], [c.run - 0.15, 2]]); o.mood = "warm"; return o; }   /* he looks down, puts the phone away, then goes on to the door */
      o.bob = q < 1 ? 5 * Math.abs(sin(q * PI * 3.5)) : 0.8 * sin(t * 2.2); const n = E(c.knk - 0.2, c.knk, t, eo); o.lean = 4 * n; lk(o, ease(t, [[0, 8], [c.knk - 0.14, 9]])); o.head += 4 * n; o.mood = pick(t, [[0, "warm"], [c.knk, "joy"]]); return o; }
    if (inOut(t)) {
      o.x = hx(t);
      if (t < c.goB) { const w = t < c.stopH, k = E(c.slam - 0.02, c.slam + 0.16, t, eo), st = E(c.stopH, c.stopH + 0.5, t); lk(o, ease(t, [[0, -9], [LS("l10") - 0.2, -8], [W.LINES.l10.words[2] + 0.1, 10], [LS("l11") - 0.12, -8], [c.key, -6], [c.lkC, 10, 0.18]]), ease(t, [[0, 0], [c.key, 9, 0.24], [c.lkC, 1, 0.18]])); o.head += ease(t, [[0, 0], [LE("l10") - 0.2, 4], [LS("l11") - 0.12, 0], [c.key, -5, 0.26], [c.lkC, 5, 0.2]]); o.lean = ease(t, [[0, -5], [c.slam, 5, 0.16], [c.slam + 0.4, 0, 0.3], [c.key, -3]]);
        o.mood = pick(t, [[0, "joy"], [c.slam + 0.04, "stunned"], [LE("l10") - 0.1, "warm"], [LE("l11"), "warm"], [LS("l12") + 0.24, "stunned"], [c.key + 0.2, "nervous"]]); if (inW(t, c.slam, c.slam + 0.5)) { o.wide = 1.12; o.blink = 0; } void st; void k; return w ? gait(o, 0.3 + (372 - o.x) / 205, -1, 24 * (1 - 0.6 * E(c.stopH - 0.16, c.stopH, t)), 42 * (1 - 0.7 * E(c.stopH - 0.16, c.stopH, t))) : o; }
      if (t < c.har) { lk(o, 10); o.lean = 5; o.mood = "nervous"; o.head += 1; if (t > c.goB + 0.04 && o.x < HGO) { const e = Math.min(1, (o.x - H0) / 20, (HGO - o.x) / 24 + 0.25); return gait(o, 0.05 + (o.x - H0) / 170, 1, 21 * e, 38 * e); } return o; }
      if (t < c.turnB) { lk(o, 10); o.lean = 2; o.mood = "warm"; o.head += 1; o.blink = 0; return o; }
      if (t < c.grb) { const tn = E(c.turnB, c.turnB + 0.18, t); lk(o, lerp(10, -9, tn)); o.lean = lerp(2, 0, tn) - 5 * E(c.back, c.back + 0.3, t); o.head += -2 * tn; o.mood = "smug"; if (t > c.back) { const e = Math.min(1, (H1 - o.x) / 18); return gait(o, 0.2 + (H1 - o.x) / 190, -1, 25 * e, 43 * e); } return o; }
      lk(o, -9); o.mood = "warm"; o.lean = -6; o.bob = 0; return gait(o, 0.2 + (H1 - o.x) / 190, -1, 26, 44); }
    if (t < c.k16) { const q = E(c.thrC - 0.04, c.land, t, sm3), st = sin(clamp((t - c.thrC) / (c.land - c.thrC)) * PI); o.x = lerp(-342, -338, q); o.s = lerp(0.98, 1.09, q); o.y = lerp(-10, 20, q); lk(o, 4); o.mood = "joy"; o.legL = 0; o.legR = -7 * st; o.bob = 6 * st; if (t > c.land) o.bob = 0; return o; }
    if (inLau(t)) { o.x = LB.h; o.s = 1.0; o.y = 0; lk(o, -8, 2); o.mood = "warm"; o.blink = 0; return o; }   /* he smiles along, he doesn't know why they laugh */
    o.x = CX - 137; const tp = tapK(t); lk(o, ease(t, [[0, 9], [c.burst + 0.1, 8], [c.rise + 0.1, 5], [LS("l20") + 0.5, 0]]), t < c.burst ? 0 : 2); o.mood = pick(t, [[0, "shockO"], [LS("l18") + 0.7, "begT"], [LE("l18"), "nervous"], [c.burst + 0.2, "stunned"], [c.rise, "joy"], [c.k21, "warm"]]); if (t < c.burst) { o.legL = -5 * tp; o.head += -2; } if (inW(t, c.burst, c.k21)) o.blink = inW(t, LS("l20") + 0.8, LS("l20") + 0.9) ? 1 : 0; return o;
  }
  function benAt(n, t) {
    const E1 = n === "edin", o = base(t, E1 ? 1.9 : 3.1); o.talk = 0;
    if (inBet(t)) { o.x = E1 ? (betC(t) ? -462 : -496) : (betC(t) ? -512 : -501); if (E1) { o.s = 0.85; o.y = -90; } else { o.s = 0.92; o.sit = 105; o.noLegs = 1; } const u = E(c.uuu, c.uuu + 0.16, t, eo) * (1 - E(c.b4, c.b4 + 0.4, t)), nq = clamp((t - c.nod4) / 0.75), n4 = t > c.nod4 ? 7 * sin(nq * PI * 4) * (1 - nq) : 0; o.lean = (E1 ? 3 : 4) * u; o.x += 3 * u; o.head += 0.6 * n4 + 2 * u; o.bob += 5 * u; o.headY = Math.max(0, n4) * 0.7; lk(o, ease(t, E1 ? [[-1, 8], [c.pt - 0.6, 2], [c.pt, 9], [c.shkE, -2]] : [[-1, 8], [c.pt + 0.05, 5], [c.fin + 0.5, 9], [c.b4 + 0.3, 2], [c.nod4, 8]]), E1 ? ease(t, [[-1, 0], [c.pt - 0.6, 6], [c.pt, 0], [c.shkE, 7]]) : ease(t, [[-1, 0], [c.pt + 0.05, -8], [c.fin + 0.5, 0], [c.b4 + 0.3, -7], [c.nod4, 0]])); o.mood = pick(t, [[-1, "hopeful"], [c.uuu, "shockO"], [c.b4 + 0.05, "joy"], [c.nod4, "tired"], [c.lg4, "laugh"]]); if (inW(t, c.uuu, c.b4)) { o.talk = 0.9; o.blink = 0; } if (t > c.lg4) laugh(o, t, n === "edin" ? 1 : 2, 0.6 * E(c.lg4, c.lg4 + 0.12, t), 3); return o; }
    o.x = E1 ? BEX : BTX; o.s = 0.95; o.sit = 105; o.noLegs = 1; o.y = 0;
    if (inLau(t)) {   /* they roar: Edin throws himself back and points at Dino, Tarik bends over and slaps his knee */
      const u = t - c.lau, k = 0.55 + 0.45 * E(0, 0.12, u, eo); o.x = E1 ? LB.e : LB.t; o.s = 1.04; o.y = 14; o.blink = 0; o.bob = 0; o.head = 0; o.mood = "roar"; const w = u * 15.5 + (E1 ? 0.3 : 1.7), ha = 5 * Math.abs(sin(u / (E1 ? 0.22 : 0.19) * PI));   /* ha: the shoulders shake on every "ha" */
      if (E1) { lk(o, 9, -4); o.bob = k * (12 * Math.abs(sin(w / 2)) + ha); o.lean = -6 * k + 3.5 * sin(w / 2.6); o.head = -5 * k + 6 * sin(w / 2 + 0.6); }
      else { const b = E(0.08, 0.34, u, sm3); lk(o, 6, 0); o.bob = k * (12 * Math.abs(sin(w / 2)) + ha) - 16 * b; o.lean = -3 - 3 * b + 3 * sin(w / 2.6); o.head = 5 * sin(w / 2 + 0.6) - 7 * b; o.headY = 12 * b; }
      return o; }
    const die = E1 ? c.edie : c.tdie, lf = E(c.lgh, c.lgh + 0.14, t, eo) * (1 - E(die, die + 0.16, t)), ch = E(c.con, c.con + 0.4, t, sm3) * (1 - E(c.lgh, c.lgh + 0.14, t, eo)), nq = clamp((t - c.nod9) / 0.44), n9 = t > c.nod9 ? sin(nq * PI * 4) * (1 - 0.5 * nq) * (nq < 1 ? 1 : 0) : 0;
    /* they look up at Dino; Haris comes in above them: up and back to him; the plan: at Dino, a quick nod; the run: after him */
    lk(o, ease(t, E1 ? [[0, 9], [c.con, 5], [c.lgh, 9], [die, -6], [c.stop9 + 0.2, -5], [c.plan - 0.01, 9]] : [[0, 9], [die, 6], [c.plan - 0.01, 9]]), ease(t, [[0, -6], [c.con, -9], [c.lgh, -6], [die, -10], [c.plan - 0.01, -6]]));
    o.lean = E1 ? 2 : 4; o.mood = pick(t, [[0, "hopeful"], [c.lgh, "roar"], [die, "shockO"], [c.plan, "small"], [c.bend + 0.2, "hopeful"], [c.nod9, "warm"], [c.run, "hopeful"]]); o.talk = t > die && t < c.plan ? 1 : 0; o.lean += (E1 ? 5 : 2) * ch; o.bob += 4 * ch; o.head += (E1 ? 1 : -2) * ch; laugh(o, t, E1 ? 1.4 : 2.7, lf, E1 ? 4 : -5); if (t > die) { o.wide = 1.16; if (t < c.plan) o.blink = 0; o.lean = 2; }
    if (t >= c.plan) { o.lean = 3 + 2 * E(c.bend, c.bend + 0.3, t); o.headY = 7 * Math.max(0, n9); o.head += 4 * n9; if (t > c.run) o.lean += 4 * E(c.run + 0.1, c.run + 0.4, t); } return o;
  }
  /* the two at the glass, seen from the street: they watch, then they cheer without a sound */
  function watAt(n, t) { const E1 = n === "edin", o = base(t, E1 ? 1.9 : 3.1), a = c.t59 + (E1 ? 0 : 0.22); o.talk = 0; o.s = 0.7; o.x = E1 ? 295 : 377; o.on = t >= a - 0.05 && t < c.duck + 0.5;   /* side by side; nobody is there until Haris has walked off */
    const inn = E(a, a + 0.32, t, eo), dk = E(c.duck + (E1 ? 0.03 : 0), c.duck + 0.28, t, (x) => x * x), st = E(c.eyes, c.eyes + 0.14, t, eo); o.y = (E1 ? -20 : -40) + 200 * (1 - inn) + 230 * dk; const j = inn * E(c.cheer, c.cheer + 0.16, t, eo) * (1 - st); lk(o, ease(t, [[0, -8], [c.bip + 0.1, 9]]), 0);
    o.bob += 13 * j * Math.abs(sin((t - c.cheer) * 8.5 + (E1 ? 0 : 0.7))); o.mood = pick(t, [[0, "hopeful"], [c.cheer, "roar"], [c.eyes + 0.05, "shockO"]]); if (t > c.bip) o.blink = 0; o.j = j; return o; }

  /* ================= one frame ================= */
  const off = (...ids) => ids.forEach((id) => drawArm(id, [0, 0], [0, 0], 0, { off: 1 })), hide = (...ids) => ids.forEach((i) => setO(i, 0));
  const put = (id, P, r = 0, sx = 1, sy = Math.abs(sx)) => { setO(id, 1); setT(id, `translate(${f1(P[0])} ${f1(P[1])}) rotate(${f1(r)}) scale(${(+sx).toFixed(3)} ${(+sy).toFixed(3)})`); };
  const ARM = 158, arm = (id, st, side, H, o = {}) => drawArm(id, shl(st, side), H, side, { reach: ARM * (st.s || 1), need: 150 * (st.s || 1), sleeve: -0.72, ...o });
  const lapHand = (st, side) => [st.x + (side ? 40 : -40), FY - 432 + SIT + 296 + (st.y || 0)];
  const thick = (id, k) => { const e = byId(id); if (e.__k === k) return; e.__k = k; e.querySelector(".sk").setAttribute("stroke-width", 23 * k); e.querySelector(".sl").setAttribute("stroke-width", 30 * k); e.querySelector(".hd circle").setAttribute("r", 15 * k); };
  /* an arm whose elbow is given (never flips) */
  const armE = (id, S0, El, H, sl = 0.72) => { const e = byId(id); e.setAttribute("opacity", 1); e.querySelector(".sk").setAttribute("d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(El[0])} ${f1(El[1])} L${f1(H[0])} ${f1(H[1])}`); e.querySelector(".sl").setAttribute("d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(lerp(S0[0], El[0], sl))} ${f1(lerp(S0[1], El[1], sl))}`); e.querySelector(".hd").setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])})`); return H; };
  /* an arm by its two angles (0 = down, 90 = straight out, 180 = up; mirrored for the other side): a raised hand always swings OUT and up, the elbow never changes side */
  const armFK = (id, st, side, a1, a2, f = 1) => { const m = side ? 1 : -1, l = 76 * (st.s || 1) * f, S0 = shl(st, side), r1 = a1 * PI / 180, r2 = a2 * PI / 180, El = [S0[0] + m * l * sin(r1), S0[1] + l * cos(r1)]; return armE(id, S0, El, [El[0] + m * l * sin(r2), El[1] + l * cos(r2)]); };
  const mix2 = (A, B, q) => [lerp(A[0], B[0], q), lerp(A[1], B[1], q)];
  const HANG = [16, -7], raise = (id, st, side, u, to) => armFK(id, st, side, lerp(HANG[0], to[0], u), lerp(HANG[1], to[1], u));

  const fk = (st, side, a1, a2) => { const m = side ? 1 : -1, l = 76 * (st.s || 1), S0 = shl(st, side), r1 = a1 * PI / 180, r2 = a2 * PI / 180, El = [S0[0] + m * l * sin(r1), S0[1] + l * cos(r1)]; return [El, [El[0] + m * l * sin(r2), El[1] + l * cos(r2)]]; };
  const armK = (id, st, side, t, ks, d) => { const a = mv(t, ks.map((q) => [q[0], q[1], q[2] || d || 0.22, q[3]])); return { h: armFK(id, st, side, a[0], a[1]), r: (side ? 1 : -1) * (180 - a[1]) }; };   // r = the way the forearm points (0 = up)
  const pumpAt = (st, i, k = 1) => { const G = st.gait || { ph: 0, dir: 1 }, m = i ? 1 : -1, th = G.dir * (-4 - 46 * k * cos(2 * PI * (G.ph + i * 0.5))), a2 = th + G.dir * (88 * k + 10); return fk(st, i, m * th, m * a2); };
  const pump = (ids, st, k = 1) => ids.forEach((id, i) => { if (!id) return; const [El, H] = pumpAt(st, i, k); armE(id, shl(st, i), El, H); });
  function legsAt(id, st) { const e = byId(id); if (!st.gait || st.on === false) { setO(id, 0); return; } setO(id, 1); const k = st.s || 1, hy0 = FY + (st.y || 0) + k * (296 - 432 - (st.bob || 0));
    [0, 1].forEach((i) => { const a = legAng(st, i), hx = st.x + k * (i ? 14 : -14), kx = hx + k * 62 * sin(a[0] * PI / 180), ky = hy0 + k * 62 * cos(a[0] * PI / 180), fx = kx + k * 58 * sin(a[1] * PI / 180), fy = ky + k * 58 * cos(a[1] * PI / 180), q = e.querySelector(".g" + i); const p = q.querySelector(".gp"); p.setAttribute("d", `M${f1(hx)} ${f1(hy0 + 4)} L${f1(kx)} ${f1(ky)} L${f1(fx)} ${f1(fy)}`); p.setAttribute("stroke-width", f1((i ? 29 : 31) * k)); q.querySelector(".gf").setAttribute("transform", `translate(${f1(fx)} ${f1(fy + 3 * k)}) rotate(${f1(-a[1] * 0.75)}) scale(${f1(k * 100 * st.gait.dir) / 100} ${k.toFixed(3)})`); });
    e.querySelector(".gs").setAttribute("transform", `translate(${f1(st.x)} ${f1(FY + (st.y || 0) + 2)})`); }
  /* the bend of an arm between shoulder and hand with both halves l long; dir = +1 / -1 picks the side (down for a hand held out) */
  const bend = (S0, H, l, dir) => { const dx = H[0] - S0[0], dy = H[1] - S0[1], d = Math.hypot(dx, dy) || 1, h = Math.sqrt(Math.max(0, l * l - d * d / 4)); return [(S0[0] + H[0]) / 2 - dir * dy / d * h, (S0[1] + H[1]) / 2 + dir * dx / d * h]; };
  /* tip(P, r): the blade's edge is on P, the trimmer points in direction r; the hand sits behind the edge */
  const tip = (P, r, sc = 1) => { const a = r * PI / 180, ax = [sin(a), -cos(a)], o = [P[0] + ax[0] * TIP * sc, P[1] + ax[1] * TIP * sc]; return { o, h: [o[0] - ax[0] * 20 * sc, o[1] - ax[1] * 20 * sc], r }; };
  /* the handshake: one hard shake, down, up, down */
  function shake(t) { const u = (t - c.clap) / (c.shkE - c.clap); return u < 0 || u > 1 ? 0 : 19 * sin(u * PI * 3) * (1 - 0.55 * u); }
  /* the two arms of the plan: [right: the hand beside the mouth, left: a hand on Edin's knee] */
  const whisp = (D, b) => { const s1 = shl(D, 1), A = fk(D, 1, 14, -6), M = onHead(D, [139, 176]), h = [lerp(A[1][0], M[0], b) + 46 * sin(b * PI), lerp(A[1][1], M[1], b)]; return [[mix2(A[0], bend(s1, h, 84, 1), b), h], fk(D, 0, lerp(14, 26, b), lerp(-6, 30, b))]; };
  const HS = [-212, 426];   // the wrist of the hand that hangs in the air
  const hideAll = (...ids) => hide(...ids);

  function pose(t, C) {
    W.now = t;
    const J = t >= c.land, nowM = inBet(t) ? 1015 : inCall(t) ? 1018 : inThr(t) ? 1019 : t < c.end3 ? 1020 : 1023; let mins = nowM;
    if (inThr(t) && J) { const u = t - c.land; mins = 1019 + 1 + 0.9 * Math.exp(-u * 16) * cos(u * 48); }   // the one jump we are meant to see
    poseClock("ck", CK[0], CK[1], mins); { const u = t - c.land, k = inThr(t) && J ? 1 + 0.16 * Math.exp(-u * 9) * Math.abs(cos(u * 14)) : 1; setT("ckG", `translate(${CK[0]} ${CK[1]}) scale(${k.toFixed(3)}) translate(${-CK[0]} ${-CK[1]})`); }
    doorAt(inCall(t) && t > c.run ? 84 * E(c.rip - 0.06, c.rip + 0.22, t, eb) : inThr(t) ? lerp(92, 104, E(c.thrC - 0.1, c.thrC + 0.2, t, eo)) : 0, C);
    const D = dinAt(t), K = kenAt(t), H = harAt(t);
    /* ---- the bench ---- */
    if (bench2(t)) for (const n of ["tarik", "edin"]) { const st = benAt(n, t), sit = !!st.noLegs; P2.pose(byId(`p_${n}`), st); grinW(`p_${n}`, inCall(t) && t < c.lgh ? clamp((t - c.con - (n === "edin" ? 0.3 : 0.5)) / 0.7) : 0); setO(`lap_${n}`, sit ? 1 : 0); const bx = inLau(t) ? st.x : !inBet(t) ? (n === "tarik" ? BTX : BEX) : n === "tarik" ? (betC(t) ? -512 : -501) : st.x; setT(`lap_${n}`, `translate(${f1(bx)} 38)`); hide(`${n}O`); ["0", "1"].forEach((i) => thick(n + i, st.s || 1));
      if (inLau(t)) lauArms(n, st); else if (sit) { const X = bx; [0, 1].forEach((i) => { const Q = [X + (i ? 34 : -34), 600], S0 = shl(st, i); armE(`${n}${i}`, S0, bend(S0, Q, 78, i ? -1 : 1), Q); }); }
      else { const la = E(c.lgh, c.lgh + 0.2, t) * (1 - E(c.edie, c.edie + 0.3, t)); armFK(`${n}0`, st, 0, 14, -7); armFK(`${n}1`, st, 1, lerp(16, 34, la), lerp(-7, -84, la)); } }
    /* ---- Dino ---- */
    const DW = inBet(t) || inCall(t) || inLau(t) || (seated(t) && !zero(t)); if (DW) { P2.pose(byId("p_dino"), D); legsAt("dL", D); grinW("p_dino", inW(t, c.call, c.lgh) ? E(LE("l6"), LE("l6") + 0.2, t) : 0); } if (zero(t)) P2.pose(byId("dinZ"), D);
    CAST.lane("dino", seated(t) ? lane(t) : 0); hide("dinoO", "dinoI", "dinoF", "dinoH", "dinoP", "dinoW");
    if (DW) ["dino0", "dino1"].forEach((i) => thick(i, D.s || 1));
    const s0 = shl(D, 0), s1 = shl(D, 1), kd = D.s || 1;
    if (inBet(t)) {
      HS[0] = D.x - D.lean * 0 + (betC(t) ? 108 : 118); const dy = shake(t), on = t >= c.clap, W1 = [HS[0], HS[1] + (on ? dy : 0)];
      armE("dino1", s1, bend(s1, W1, 80, 1), W1); if (!on) put("dinoH", W1, 0, 1.14);
      /* the free hand: up beside the quiff → points at it on "nulu" → "i minut": one finger straight up → down → the shrug */
      const a = armK("dino0", D, 0, t, [[-1, [160, 180]], [c.pt, [164, 190], 0.16], [LS("l2") - 0.02, [156, 178], 0.24], [c.fin, [160, 184], 0.2], [c.fre, [164, 190], 0.24], [c.yr, [158, 180], 0.24], [c.k3, [13, -5], 0.001], [c.shr - 0.06, [18, 66], 0.24], [c.grab, [13, -5], 0.3]]);
      if (t < c.k3) put("dinoI", a.h, ease(t, [[-1, 24], [c.pt, 44, 0.16], [LS("l2") - 0.02, 0, 0.24], [c.fre, 40, 0.24], [c.yr, 0, 0.24]]) + 5 * sin(clamp((t - c.fin) / 0.6) * PI * 2) + 5 * sin(clamp((t - c.yr - 0.2) / 0.6) * PI * 2), 1.14); else if (inW(t, c.shr, c.grab + 0.12)) put("dinoO", a.h, -70, 1.1, 1.1);
    } else if (inCall(t) && t < c.face) {
      /* the phone up between him and the bench, for the two to hear; the other hand: one finger up, "listen", still until the laughter. Then the phone goes down to his side, the hand to his belly */
      const u = clamp((t - c.lgh) / 0.3), q = sm3(u), sw = sin(u * PI), U0 = fk(D, 0, 155, 178), G0 = fk(D, 0, 18, -2), bz = (A, M, B_) => A.map((v, i) => (1 - q) * (1 - q) * v + 2 * q * (1 - q) * M[i] + q * q * B_[i]);   /* down close to his own body, never over Edin's face */
      const b = armE("dino0", s0, bz(U0[0], [s0[0] - 34, s0[1] + 30], G0[0]), bz(U0[1], [s0[0] - 8, s0[1] + 24], G0[1])); put("dinoP", [b[0], b[1] - 4 + 8 * q], lerp(-5, 192, E(0.5, 1, u, sm3)), -1.12, 1.12);
      const a = u > 0 ? armFK("dino1", D, 1, lerp(124, 26, q), lerp(177, -86, q), 1 - 0.5 * sw) : armK("dino1", D, 1, t, [[0, [118, 168]], [c.call + 0.04, [124, 177], 0.2]]).h;
      if (u < 0.5) put("dinoI", a, 2 - 9 * sin(clamp((t - c.lis) / 0.46) * PI * 2), -1.14, 1.14);
    } else if (inW(t, c.plan, c.run)) {   /* the plan: said to the bench behind his hand */
      const b = E(c.bend + 0.02, c.bend + 0.32, t, sm3), [A1, A0] = whisp(D, b); armE("dino1", s1, A1[0], A1[1]); if (b > 0.3) put("dinoW", A1[1], lerp(20, hrot(D) - 7, b), -0.98, 0.98); armE("dino0", s0, A0[0], A0[1]);
    } else if (inCall(t) && t < c.run) {
      /* the hand without the phone */
      const a = armK("dino1", D, 1, t, [[0, [16, -4]], [c.touch, [128, 196], 0.34, sm3]]), q = E(c.touch, c.touch + 0.34, t); if (q > 0.25) put("dinoF", [a.h[0] - 4, a.h[1] - 14], -24, -1.0); armFK("dino0", D, 0, 14, -6);
    } else if (inCall(t)) { const q = E(c.run, c.run + 0.2, t, sm3), [A1, A0] = whisp(D, 1), G0 = pumpAt(D, 0), G1 = pumpAt(D, 1); armE("dino1", s1, mix2(A1[0], G1[0], q), mix2(A1[1], G1[1], q)); armE("dino0", s0, mix2(A0[0], G0[0], q), mix2(A0[1], G0[1], q)); if (q < 0.35) put("dinoW", mix2(A1[1], G1[1], q), hrot(D) - 7, -0.98, 0.98); } 
    else if (inLau(t)) { armFK("dino0", D, 0, 9, 2); armFK("dino1", D, 1, 9, 2); }
    /* the cape and the chair */
    if (seated(t)) setO("capeX", zero(t) ? 1 : 0); setO("chH", seated(t) ? 0 : 1);   /* no dark corners behind the bare head */
    setT("chT", inW(t, c.k16, c.d17) ? `translate(${f1(-14 * (1 - E(c.k16 + 0.02, c.k16 + 0.42, t, eo)))} 0) scale(${lerp(0.72, 1, E(c.k16 + 0.02, c.k16 + 0.42, t, eo)).toFixed(3)} 1)` : "");
    /* ---- Haris behind the window ---- */
    if (inCall(t)) { P2.pose(byId("harW"), H); hide("hwF", "hwO", "hwP"); if (H.on) { ["hw0", "hw1"].forEach((i) => thick(i, 0.95)); const h0 = shl(H, 0), h1 = shl(H, 1), P = onHead(H, [16, 118]), dn = t < c.plan ? E(c.knk - 0.4, c.knk - 0.06, t) : E(c.run - 0.3, c.run, t), P2h = t >= c.plan ? [H.x - 60, 330] : null;
        /* the phone at the ear away from Dino; it goes down when he knocks. The knocking hand is the other one, on the glass between the two */
        if (P2h) { P[0] = P2h[0]; P[1] = P2h[1]; } const Eh = [h0[0] - 34, h0[1] + 58], El = [lerp(Eh[0], h0[0] - 22, dn), lerp(Eh[1], h0[1] + 68, dn)], Ph = [lerp(P[0] - 3, h0[0] - 24, dn), lerp(P[1] + 12, h0[1] + 140, dn)]; armE("hw0", h0, El, Ph); if (dn < 0.9) put("hwP", [Ph[0] - 1, Ph[1] - 4], lerp(7, 60, dn), 0.95);
        const q = E(c.knk - 0.24, c.knk - 0.05, t), kn = t > c.knk - 0.05 && t < LS("l9") ? 10 * Math.abs(sin((t - c.knk + 0.05) / 0.15 * PI)) : 0, wv = E(LS("l9") - 0.02, LS("l9") + 0.1, t), ww = sin((t - LS("l9")) * 15);
        if (t >= c.plan) armFK("hw1", H, 1, 16, -7); else { const Hk = [lerp(h1[0] + 12, HWX + 108 + 6 * wv * ww, q), lerp(h1[1] + 138, 262 - 10 * wv, q)]; armE("hw1", h1, [lerp(h1[0] + 20, h1[0] + 40, q), lerp(h1[1] + 68, h1[1] + 34, q)], Hk); if (q > 0.5) { if (wv < 0.4) put("hwF", [Hk[0], Hk[1] + kn * 0.7], 0, -1.05, 1.05); else put("hwO", Hk, 14 * ww, 1.1); } } } else off("hw0", "hw1"); }
    /* ---- the threshold ---- */
    if (inThr(t)) { P2.pose(byId("dinT"), D); legsAt("dTL", D); P2.pose(byId("har"), H); legsAt("hTL", H); hide("harI", "harO1"); ["har0", "har1"].forEach((i) => thick(i, H.s)); ["dT0", "dT1"].forEach((i) => thick(i, 0.96));
      armFK("har0", H, 0, 20, 2); const [El, Hn] = fk(H, 1, 44, 28); armE("har1", shl(H, 1), El, Hn); sleeve(["dT0", "dT1", "dTF0", "dTF1"], D, El, Hn); }
    if (inLau(t)) { P2.pose(byId("har"), H); setO("hTL", 0); off("dT0", "dT1"); hide("dTF0", "dTF1", "harI", "harO1"); ["har0", "har1"].forEach((i) => thick(i, H.s)); armFK("har0", H, 0, 14, -7); armFK("har1", H, 1, 16, -7); }
    /* ---- Haris by the chair ---- */
    if (t >= c.end3) { P2.pose(byId("har"), H); setO("hTL", 0); ["har0", "har1"].forEach((i) => thick(i, 1)); off("dT0", "dT1"); hide("dTF0", "dTF1", "harI", "harO1"); const h0 = shl(H, 0), h1 = shl(H, 1), dn = E(c.burst + 0.02, c.burst + 0.3, t), tp = t < c.burst ? tapK(t) : 0;
      if (t < c.rise) { const wx = H.x - 6, wy = h0[1] + 58, A0 = [[h0[0] - 20, h0[1] + 66], [H.x + 12, wy]], B0 = fk(H, 0, 14, -7), A1 = [[h1[0] + 22, h1[1] + 62], [H.x + 34, wy - 34 + 12 * tp]], B1 = fk(H, 1, 16, -7), m = (A, B) => [lerp(A[0], B[0], dn), lerp(A[1], B[1], dn)];
        armE("har0", h0, m(A0[0], B0[0]), m(A0[1], B0[1])); const e1 = m(A1[0], B1[0]), hh = m(A1[1], B1[1]); armE("har1", h1, e1, hh); if (dn < 0.4) put("harI", hh, -128, 0.95); void wx; }
      else { armFK("har1", H, 1, 16, -7); if (t >= c.k21) armFK("har0", H, 0, 14, -7); } }
    phoneH(t, H);
    /* ---- Kenan ---- */
    const fr = kFront(t), kk = K.s || 1; P2.pose(byId(fr ? "kenF" : "ken"), Object.assign(K, { on: !(inCall(t) || inThr(t) || inW(t, c.close, c.end3) || inLau(t) || inW(t, c.burst, c.k21)) })); const k0 = shl(K, 0), k1 = shl(K, 1); hide("clasp", "capeR", "kB", "kT1", "kT2", "lock", "kF1", "kF2", "kFb");
    if (fr) ["k2L", "k2R"].forEach((i) => thick(i, kk));
    if (inBet(t)) { const q = tip([K.x + 92, 470], 28); put("kT2", q.o, q.r); put("kF2", q.h, q.r, 1.04); armE("k2R", k1, [k1[0] + 24, k1[1] + 66], q.h);
      const kL = betC(t) ? "k2L" : "k3L"; off(betC(t) ? "k3L" : "k2L"); thick("k3L", 1); const v = E(c.grab, c.clap, t, (x) => x * x), dy = shake(t), B1 = [HS[0] + 78, HS[1] + 4 + dy], R = fk(K, 0, 13, -5), Hn = [lerp(R[1][0], B1[0], v), lerp(R[1][1], B1[1], v)]; armE(kL, k0, [lerp(R[0][0], k0[0] - 16, v), lerp(R[0][1], k0[1] + 69, v)], Hn); if (t >= c.clap) { put("clasp", [HS[0] + 40, HS[1] + 1 + dy], 0, 1.18); } }
    else if (inW(t, c.k16, c.lau)) { const o2 = E(c.capeO - 0.04, c.capeO + 0.22, t, eo), sw = 7 * (1 - o2) + 4 * sin(clamp((t - LS("l16")) / 0.8) * PI), P = [K.x + 82, 452 + 26 * (1 - o2)]; put("capeR", P, sw, 1); const a = sw * PI / 180, hL = [P[0] - 74 * cos(a), P[1] - 74 * sin(a)], hR = [P[0] + 74 * cos(a), P[1] + 74 * sin(a)]; armE("k2L", k0, [k0[0] - 16, k0[1] + 62], hL); armE("k2R", k1, bend(k1, hR, 76, 1), hR); }
    else if (t >= c.end3 && !inW(t, c.burst, c.k21)) { if (t < c.k22) { const q = tip([K.x + 78, 540], 150); put("kT2", q.o, q.r); put("kF2", q.h, q.r, 1.04); armE("k2R", k1, [k1[0] + 20, k1[1] + 60], q.h); armFK("k2L", K, 0, 13, -5); }
      else { const q = tip([K.x + 100, 556], 155, kk); put("kT2", q.o, q.r, kk); put("kF2", q.h, q.r, 1.04 * kk); armE("k2R", k1, [k1[0] + 24, k1[1] + 68], q.h); const u = t - c.k22, on = E(c.k22 - 0.3, c.k22 + 0.2, t), ph = clamp((u - 0.24) / 2.08), sx = ph < 1 ? 15 * sin(ph * PI * 4) : 0, P = [CX + 92 + sx, 444 - 0.35 * sx]; void on; put("kB", [P[0] - 34, P[1] + 18], 62, 1.15); armE("k2L", k0, [k0[0] - 32, k0[1] + 74], P); put("kFb", P, 62, 0.98); } }
    else if (fr) off("k2L", "k2R"); if (!inBet(t)) off("k3L");
    if (!fr) { const cl = inW(t, c.close, c.end3); if (inW(t, c.d17, c.close)) { const u = E(c.d17 - 0.1, c.clk, t, sm3), q = tip([CX - 84, lerp(330, 306, u)], 6); put("kT1", q.o, q.r); put("kF1", q.h, q.r, 1.04); armE("k1R", k1, [k1[0] + 30, k1[1] + 52], q.h); armFK("k1L", K, 0, 13, -5); }
      else if (cl) { const k = lane(t), P = onHead(D, CAST.lanePt(k)), inn = 1 - E(c.close, c.bz0, t, sm3), outn = E(c.bz1, c.bz1 + 0.2, t, (x) => x * x), r = lerp(128, 142, k), q = tip([P[0] - 46 * inn - 90 * outn, P[1] - 58 * inn - 50 * outn], r); put("kT1", q.o, q.r); put("kF1", q.h, q.r, 1.04); const El = [Math.min(CX - 134, q.h[0] - 84), q.h[1] - 4 + 20 * (1 - k)]; armE("k1R", [El[0] - 30, El[1] + 80], El, q.h, 0.6); off("k1L"); 
        /* the hair comes off in one big lock: it rides on the blade, then falls past his cheek, out of the frame; once */
        const lkP = onHead(D, [CAST.lanePt(k)[0], CAST.lanePt(k)[1]]), u = t - c.drop; if (u > 0) { const F = onHead(D, CAST.lanePt(lane(c.drop))); put("lock", [F[0] + 16 + 140 * E(0, 0.42, u, eo), F[1] - 28 - 60 * u + 1250 * u * u], 30 + 230 * u, 0.84); } else if (k > 0.14) { const g1 = clamp((k - 0.14) / 0.7); put("lock", [lkP[0] + 7 + 9 * g1, lkP[1] - 14 - 14 * g1], 14 + 16 * g1, 0.34 + 0.5 * g1); } }
      else off("k1L", "k1R"); }
  }
  /* the laugh shot. Edin: one hand on his belly, the other points at Dino and jabs with the laugh; Tarik: one hand on his knee, the other comes down on the other knee twice (c.slap, +0.42) */
  function lauArms(n, st) { const t = W.now, u = t - c.lau, X = st.x, k = st.s; thick(n + "0", k); thick(n + "1", k); const s0 = shl(st, 0), s1 = shl(st, 1);
    if (n === "edin") { const Bl = [X + 2, 566]; armE("edin0", s0, bend(s0, Bl, 80, 1), Bl); off("edin1"); thick("lbE", k); const q = E(-0.05, 0.16, u, eo), j = Math.max(0, sin(u * 15.5)), H1_ = [LB.d - 18 + 5 * j, 508 + 40 * (1 - q) - 9 * j], El = bend(s1, H1_, 80, 1); armE("lbE", s1, El, H1_); put("lbI", H1_, 14, 1.12); }
    else { const K0 = [X - 34, 604], K1 = [X + 36, 602], sl = Math.max(...[c.slap, c.slap + 0.42].map((a) => { const v = (t - a) / (t < a ? 0.2 : 0.16); return Math.abs(v) < 1 ? 1 - Math.abs(v) : 0; })), up = t > c.slap - 0.3 && t < c.slap + 0.42 ? 1 - sm3(sl) : 0, R = bend(s1, K1, 60, -1), El = [lerp(R[0], s1[0] + 26, up), lerp(R[1], s1[1] + 66, up)], H1_ = [lerp(K1[0], s1[0] + 44, up), lerp(K1[1], s1[1] + 2, up)]; armE("tarik0", s0, bend(s0, K0, 80, 1), K0); armE("tarik1", s1, El, H1_); } }
  const lane = (t) => clamp((t - c.bz0) / (c.bz1 - c.bz0)) * (t >= c.bz0 ? 1 : 0);
  /* two hands on Haris's sleeve: at the elbow and on the forearm */
  function sleeve([a0, a1, f0, f1_], D, El, Hn, m = 1) { const S0 = shl(D, 0), S1 = shl(D, 1), l = 78 * (D.s || 1), P0 = [lerp(El[0], Hn[0], 0.42) + 6, lerp(El[1], Hn[1], 0.42)], P1 = [El[0] + 6, El[1] - 12]; if (m < 1) [P0, P1].forEach((P, i) => { const h = pumpAt(D, i, 1)[1]; P[0] = lerp(h[0], P[0], m); P[1] = lerp(h[1], P[1], m); }); armE(a0, S0, bend(S0, P0, l, 1), P0); armE(a1, S1, bend(S1, P1, l, -1), P1); put(f0, P0, -20, -1.02, 1.02); put(f1_, P1, -14, -1.02, 1.02); }

  const blinkL = (t) => { const b = (a) => { const u = (t - a) / 0.2; return u > 0 && u < 1 ? Math.min(1, u * 5, (1 - u) * 3) : 0; }; return Math.max(b(c.bip), b(c.bip2)); };
  function poseOut(t, C) {
    const D = dinAt(t), H = harAt(t), K = kenAt(t), J = t >= c.t59, uj = t - c.t59; poseClock("ckO", CKO[0], CKO[1], J ? 1019 + 0.9 * Math.exp(-uj * 16) * cos(uj * 48) : 1018); { const k = J ? 1 + 0.18 * Math.exp(-uj * 8) * Math.abs(cos(uj * 13)) : 1; setT("ckOG", `translate(${CKO[0]} ${CKO[1]}) scale(${k.toFixed(3)}) translate(${-CKO[0]} ${-CKO[1]})`); }
    outDoor(lerp(80, 24, E(c.shut, c.shut + 0.3, t, eo)), C); const bl = blinkL(t); AUTO.pose({ x: 0, mir: 1, blink: bl }); setO("bipL", bl);
    P2.pose(byId("dinX"), D); legsAt("dXL", D); P2.pose(byId("harX"), H); legsAt("hXL", H); hide("dxF0", "dxF1", "dxO0", "dxO1", "dyF0", "dyF1", "dyI", "key", "hxF"); off("dy0", "dy1");
    /* behind the glass: Kenan opens the cape when the clock has jumped; the two cheer */
    if (!K.on) { P2.pose(byId("kenX"), K); off("kx0", "kx1"); hide("capeW"); } else { P2.pose(byId("kenX"), K); const k0 = shl(K, 0), k1 = shl(K, 1), op = E(c.capeW, c.capeW + 0.34, t, eo), u = t - c.capeW - 0.3, w = u > 0 ? sin(clamp(u / 1.1) * PI * 3) * (1 - 0.6 * clamp(u / 1.1)) : 0, P = [K.x + 6 * op, 388 - 24 * op + 7 * w], hw = lerp(24, 54, op); put("capeW", P, 2 * w, hw / 56, 0.92 + 0.05 * w); ["kx0", "kx1"].forEach((i) => thick(i, 0.78)); armE("kx0", k0, [k0[0] - lerp(6, 20, op), k0[1] + 42], [P[0] - hw, P[1]]); armE("kx1", k1, [k1[0] + lerp(6, 20, op), k1[1] + 42], [P[0] + hw, P[1]]); }
    for (const n of ["tarik", "edin"]) { const st = watAt(n, t), out = n === "edin" ? 0 : 1; P2.pose(byId(`x_${n}`), st); if (!st.on) { off(`x${n}0`, `x${n}1`); hide(`x${n}F0`, `x${n}F1`); continue; } [0, 1].forEach((i) => { thick(`x${n}${i}`, 0.72); hide(`x${n}F${i}`); }); armFK(`x${n}${1 - out}`, st, 1 - out, 10, -6); armFK(`x${n}${out}`, st, out, 10, -6); }
    /* Dino's arms: both hands on the door frame; one points at the car; down; fists up; he runs; both hands on the sleeve */
    const s = [shl(D, 0), shl(D, 1)], POST = [[4, 322], [214, 322]];
    if (t < c.up13 - 0.05) { const up = E(c.blk0 - 0.06, c.slam, t, (x) => x * x), dn = E(c.cls, c.cls + 0.34, t, sm3), pt = E(c.ptA, c.ptA + 0.24, t, sm3) * (1 - E(c.ptE, c.ptE + 0.26, t, sm3));
      [0, 1].forEach((i) => { const m = i ? 1 : -1, hang = fk(D, i, 14, -7), S0 = s[i], PO = POST[i], eP = bend(S0, PO, 78, m); let H1_ = mix2(hang[1], PO, up * (1 - dn)), El = mix2(hang[0], eP, up * (1 - dn)); const p = i ? pt : 0; if (p > 0) { const Hp = [S0[0] + 132, S0[1] + 74]; H1_ = mix2(H1_, Hp, p); H1_[1] += 30 * sin(p * PI); El = bend(S0, H1_, 78, 1); }
        const id = p > 0.05 ? "dy1" : `dx${i}`; if (i && p > 0.05) off("dx1"); armE(id, S0, El, H1_); if (p > 0.4) put("dyI", H1_, lerp(40, 102, p), 1.16); else if (up * (1 - dn) > 0.7 && p < 0.1) put(`dxO${i}`, H1_, m * 14, 1.12); }); }
    else if (t < c.lun) { const u = E(c.up13 - 0.05, c.up13 + 0.2, t, sm3) * (1 - E(c.turnB, c.turnB + 0.42, t, sm3)), p = 6 * sin((t - c.up13) * 8.5) * (1 - E(c.eyes, c.eyes + 0.1, t)) * u, bez = (A, M, B_) => A.map((v, q) => (1 - u) * (1 - u) * v + 2 * u * (1 - u) * M[q] + u * u * B_[q]);   /* the fists go up along the outside of the body, the elbow stays outside: the forearm never crosses the belly; down the same way */
      [0, 1].forEach((i) => { const m = i ? 1 : -1, hg = fk(D, i, 14, -7), U = fk(D, i, (i ? 126 : 124) + p, (i ? 185 : 186) + p), h = bez(hg[1], [s[i][0] + m * 22, s[i][1] + 4], U[1]); armE(`dx${i}`, s[i], bez(hg[0], [s[i][0] + m * 40, s[i][1] + 74], U[0]), h); if (u > 0.4) put(`dxF${i}`, h, i ? 4 : -4, i ? -1.12 : 1.12, 1.12); }); }
    else if (t < c.grb - 0.16) pump(["dx0", "dx1"], D);
    else off("dx0", "dx1");
    /* Haris: the key stays in the hand on the side of the car the whole time */
    const kh = (h, rot) => { put("key", [h[0], h[1] + 6], rot, 1.12); put("hxF", h, 0, -1, 1); };
    if (t < c.har) { const wk = E(c.goB, c.goB + 0.24, t) * (H.gait ? 1 : 0), a = mv(t, [[0, [16, -4]], [LS("l11") - 0.06, [22, -96], 0.24], [LS("l12") - 0.02, [16, -40], 0.26], [c.key - 0.04, [12, -126], 0.26]]), A = fk(H, 1, a[0], a[1]), p0 = H.gait ? pumpAt(H, 0, 0.35) : fk(H, 0, 16, -7), p1 = H.gait ? pumpAt(H, 1, 0.35) : A; const ew = t < c.goB ? 0 : wk, E1 = mix2(A[0], p1[0], ew), H1_ = mix2(A[1], p1[1], ew), h0 = fk(H, 0, 16, -7), w0 = t < c.goB ? E(c.stopH, c.stopH - 0.12, t) * 0 + (H.gait ? 1 : 0) : wk; armE("hx0", shl(H, 0), mix2(h0[0], p0[0], w0), mix2(h0[1], p0[1], w0)); armE("hx1", shl(H, 1), E1, H1_); kh(H1_, lerp(a[1] < -60 ? -8 : 0, 0, ew)); }
    else if (t < c.grb) { const o1 = E(c.har - 0.06, c.bip - 0.02, t, eo), dn = E(c.turnB + 0.06, c.turnB + 0.36, t, sm3), g0 = !!H.gait && t > c.turnB, wk = g0 ? E(c.back, c.back + 0.2, t) : 0, A = fk(H, 1, lerp(lerp(16, 29, o1), 16, dn), lerp(lerp(-7, 150, o1), -7, dn)), G1 = g0 ? pumpAt(H, 1, 0.35) : A, B0 = fk(H, 0, 16, -7), G0 = g0 ? pumpAt(H, 0, 0.35) : B0, Hh = mix2(A[1], G1[1], wk); armE("hx0", shl(H, 0), mix2(B0[0], G0[0], wk), mix2(B0[1], G0[1], wk)); armE("hx1", shl(H, 1), mix2(A[0], G1[0], wk), Hh); kh(Hh, lerp(0, -98, o1 * (1 - dn))); }
    else { const q = E(c.grb, c.grb + 0.16, t), [e1, h1] = fk(H, 1, 40, 26), G = pumpAt(H, 1, 0.35), G0 = pumpAt(H, 0, 0.4), El = mix2(G[0], e1, q), Hn = mix2(G[1], h1, q); armE("hx0", shl(H, 0), G0[0], G0[1]); armE("hx1", shl(H, 1), El, Hn); kh(Hn, -14); }
    if (t >= c.grb - 0.16) { const G = pumpAt(H, 1, 0.35), q = E(c.grb, c.grb + 0.16, t), [e1, h1] = fk(H, 1, 40, 26); sleeve(["dy0", "dy1", "dyF0", "dyF1"], D, mix2(G[0], e1, q), mix2(G[1], h1, q), E(c.grb - 0.16, c.grb + 0.02, t, sm3)); }
  }

  /* ================= Haris's phone (HandPhone.grip): the lock screen with one card that has been there since three ================= */
  let rig = null; const PS = 0.612;
  function init() {
    ChairoNotif.inject(); rig = HandPhone.grip({ skin: [L.haris.skin, "#E8BE9C"], mirror: false }); const ph = IPhone.create(rig.screenHost, { id: "phar", time: "", battery: 58, glare: false }); rig.el.style.zIndex = 0; byId("phH").appendChild(rig.el);
    ph.content.innerHTML = `<div style="position:absolute;inset:0;background:linear-gradient(165deg,#2C4B63 0%,#54707A 38%,#B98B68 74%,#6B4636 100%)"></div><div style="position:absolute;left:0;right:0;top:92px;text-align:center;color:#fff;font-family:Inter,system-ui,sans-serif"><div style="font-weight:600;font-size:21px;letter-spacing:-.2px;opacity:.92">utorak, 13. april</div><div style="font-weight:700;font-size:98px;line-height:104px;letter-spacing:-3px;margin-top:0">17:03</div></div>` + ChairoNotif.html({ title: "Termin uskoro", body: "Fade · Kenan, danas u 17:00", time: "prije 2 h", top: 318 });
  }
  function phoneH(t, H) {
    const on = t >= c.rise && t < c.k21, v = on ? "visible" : "hidden"; if (rig.el.style.visibility !== v) rig.el.style.visibility = v; if (!on) return;
    /* out of the pocket, up beside his head and towards us: one move, together with the camera */
    const q = E(c.rise, c.up, t, e3), h0 = shl(H, 0), Wr = [lerp(H.x - 58, -270, q), lerp(570, 728, q)], r = lerp(-26, 0, q), a = r * PI / 180, ps = lerp(0.14, PS, q), x = HandPhone.WR[0] * ps, y = HandPhone.WR[1] * ps;
    rig.el.style.transform = `translate(${f1(Wr[0] - (x * cos(a) - y * sin(a)))}px,${f1(Wr[1] - (x * sin(a) + y * cos(a)))}px) rotate(${r.toFixed(2)}deg) scale(${ps.toFixed(4)})`;
    const Hn = [lerp(Wr[0], h0[0] - 46, q), lerp(Wr[1], h0[1] + 120, q)]; armE("har0", h0, bend(h0, Hn, 78, 1), Hn);
  }

  /* ================= bubbles: beside the speaker's head; dialogue only ================= */
  const hd = (fn, up = 96, px = 80) => (t) => { const p = fn(t), q = onHead(p, [px, 106]); return { Zl: 1000, x: q[0], y: q[1] - up * (p.s || 1) }; };
  const dh = hd(dinAt, 146, 74), dz = hd(dinAt, 66);
  const heads = { dino: (t) => (t >= c.end3 ? dz(t) : dh(t)), kenan: hd(kenAt), haris: hd(harAt, 92), phone: () => { const H = fk(dinAt(LS("l7") + 0.3), 0, 155, 178)[1]; return { Zl: 1000, x: H[0] - 6, y: H[1] - 64 }; } };   /* phone: the upper edge of the phone in his hand */
  const B = (id, who, lines, o = {}) => Object.assign({ who, a: LS(id) - 0.03, b: LE(id) + 0.03, lines, fx: 1 }, o);
  const wd = (id, n) => W.LINES[id].words[n];
  const two = (id, who, n, l1, l2, o1, o2, end) => [B(id, who, l1, { b: wd(id, n) - 0.03, ...o1 }), B(id, who, l2, { a: wd(id, n) - 0.03, ...(end ? { b: end } : {}), ...(o2 || o1) })];
  const bubbles = [
    ...two("l1", "dino", 5, ["Ako Haris", "dođe u pet,"], ["brij me", "na nulu!"], { a: -0.3, top: 424, cx: 292 }, { top: 424, cx: 292 }, LS("l2") - 0.03),
    ...two("l2", "dino", 4, ["Ako zakasni", "i minut,"], ["šišaš me džabe", "godinu dana!"], { top: 424, cx: 292 }, { top: 424, cx: 286 }, c.k3),
    B("l3", "kenan", ["Siguran si?"], { a: c.k3, b: c.b4, top: 560 }), B("l4", "dino", ["Na svoju svadbu", "kasnio dva sata!"], { b: LS("l5") - 0.03, top: 424, cx: 268, kk: 0.9 }), B("l5", "kenan", ["Važi."], { b: c.call, top: 690 }),
    B("l6", "dino", ["Harise,", "gdje si?"], { b: LS("l7") - 0.04, top: 424, cx: 500 }), B("l7", "phone", ["Evo me,", "krenuo sam!"], { top: 424, cx: 470, tl: 400 }), B("l8", "dino", ["Znači, još je", "pod tušem!"], { b: LE("l8") + 0.12, top: 424, cx: 500 }), B("l9", "haris", ["Evo me!"], { b: c.face, top: 640, cx: 250 }), B("l9b", "dino", ["Moram ga zadržati", "tri minuta!"], { b: LE("l9b") + 0.2, top: 520, cx: 420 }),
    B("l10", "dino", ["Jesi l'", "zaključao", "auto?"], { b: LS("l11") - 0.03, top: 540, cx: 250 }), B("l11", "haris", ["Jesam."], { b: LE("l11") + 0.28, top: 830, cx: 800 }), B("l12", "dino", ["Siguran?"], { b: LE("l12") + 0.3, top: 640, cx: 220 }),
    B("l13", "dino", ["Godinu dana", "džabe!"], { b: c.har, top: 440, cx: 300 }), B("l14", "haris", ["Jesam!"], { b: LE("l14") + 0.28, top: 700, cx: 760 }), B("l15", "dino", ["Čekaj,", "brate!"], { b: LE("l15") + 0.05, top: 560, cx: 905 }),
    B("l16", "kenan", ["Dođi", "na nulu!"], { b: c.lau, top: 548, cx: 560 }),
    B("l18", "haris", ["Pet i tri!"], { a: LS("l18") - 0.16, b: wd("l18", 3) - 0.05, top: 612, cx: 470 }), B("l18", "haris", ["Kasniš!"], { a: wd("l18", 3) - 0.05, b: c.burst, top: 612, cx: 470 }), B("l19", "dino", ["Otkud ti", "na vrijeme?!"], { b: LE("l19"), top: 700, cx: 800 }),
    B("l20", "haris", ["Javilo mi", "dva sata"], { a: c.up - 0.16, b: wd("l20", 4) - 0.03, top: 470, cx: 880 }), B("l20", "haris", ["ranije,", "meni taman."], { a: wd("l20", 4) - 0.03, b: c.k21, top: 420, cx: 862 }),
    B("l21", "dino", ["Ti si znao!"], { a: c.k21, b: c.k22, top: 860, cx: 560 }), B("l22", "kenan", ["Chairo svakom klijentu", "javi na vrijeme."], { a: c.k22, b: c.cta + 0.1, top: 424, cx: 512 }),
  ];
  return { sets: [["shop", {}], ["out", {}]], shot, pose: { shop: pose, out: poseOut }, bubbles, heads, sharp: [[0, c.filmEnd]], init };
};
