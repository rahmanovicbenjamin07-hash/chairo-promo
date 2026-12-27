/* episodes/hrabar-picture.js: the picture of "Hrabar" (Z.picture), a pure function of t. Set and drawing helpers from na-nulu.
   THE FILM = ONE NUMBER: sizeAt(t) = Haris's size s (TINY … 1 … BIG). Body, legs, shoes, arms, the hand round the phone and the cape are all functions of s; room, chair, phone and clipper never scale.
   shop: glass door x -365 … -150 (clock above it) | chair CX, mirror + sign | shelf.   out: the pavement (door 0 … 215, shop window right of it).
   World: floor FY 640, Kenan (s 1) is 440 high. Everybody's box stands at layer x 0, y FY: st.x = the world x. In the chair his hip stays on SEAT, on his feet the soles stay on FY.
   Kenan's clipper is in his screen-right hand the whole film. */
window.Z.picture = function (W) {
  const { c, LS, LE, E, e3, eo, eb, lerp, clamp, sm, inW, f1, blink, rect, circ, ell, path, line, svgAt, setA, setT, setO, byId, INK, CHROME, CHROME2, planks, clockG, poseClock, zArm, drawArm, S, cam, mixC, txt } = W;
  const L = CAST.LOOK, FY = 640, PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const TINY = 0.5, BIG = 1.6, SEAT = 568, CX = -40, DX0 = -365, DX1 = -150, CK = [-206, 64, 50], HND = [312, 386];   /* HND = the door handle, inside and outside the same */
  const g = (id, b, ex = "") => `<g id="${id}" ${ex}>${b}</g>`, sm3 = (x) => x * x * (3 - 2 * x), pulse = (t, a, d) => (t > a && t < a + d ? sin((t - a) / d * PI) : 0);
  const ease = (t, ks, d = 0.22) => { let v = ks[0][1]; for (let i = 1; i < ks.length; i++) { if (t < ks[i][0]) break; const D = ks[i][2] || d; v = lerp(v, ks[i][1], E(ks[i][0], ks[i][0] + D, t, eo)); } return v; };
  const pick = (t, ks) => { let v = ks[0][1]; for (const [a, b] of ks) if (t >= a) v = b; return v; };
  const mix2 = (A, B, q) => [lerp(A[0], B[0], q), lerp(A[1], B[1], q)];
  /* a point of the head box (160 wide) → the world */
  const onHead = (st, [px, py]) => { const rot = (x, y, cx, cy, d) => { const a = d * PI / 180, u = x - cx, v = y - cy; return [cx + u * cos(a) - v * sin(a), cy + u * sin(a) + v * cos(a)]; }, s = st.s || 1;
    let [x, y] = rot(px, py, 80, 170, st.head || 0); x += st.headX || 0; y += (st.headY || 0) + 126 * (1 - (st.pitch || 1)); [x, y] = rot(x, y, 80, 300, st.lean || 0); y += (st.sit || 0) - (st.bob || 0); return [(st.x || 0) + s * (x - 80), FY + (st.y || 0) + s * (y - 432)]; };
  const shl = (st, side) => { const P = W.shoulder(0, FY, st.s || 1, st, side), d = 94 * (1 - (st.pitch || 1)) * (st.s || 1), a = (st.lean || 0) * PI / 180; if (st.har) { const e = (side ? 1 : -1) * (CAST.shoulderX(st.s) - 48) * st.s; dn = CAST.shoulderY(st.s) * st.s; P[0] += e * cos(a) - dn * sin(a); P[1] += e * sin(a) + dn * cos(a); } return d ? [P[0] - d * sin(a), P[1] + d * cos(a)] : P; };
  /* st.pitch < 1 = he bends forward, towards us: the shirt gets shorter from the hem up, the head comes down with the shoulders and keeps its shape. Call it after P2.pose */
  const bow = (id, st) => { const q = st.pitch || 1, b = byId(id); b.querySelector(".jwC").setAttribute("cy", f1(106 - (st.faceY || 0))); if (Math.abs(q - 1) < 0.001) return; const U = b.querySelector(".upper"), h = b.querySelector(".head"); U.setAttribute("transform", `${U.getAttribute("transform")} translate(0 300) scale(1 ${q.toFixed(4)}) translate(0 -300)`); h.setAttribute("transform", `translate(0 300) scale(1 ${(1 / q).toFixed(4)}) translate(0 ${f1(126 * (1 - q) - 300)}) ${h.getAttribute("transform")}`); U.__t = h.__t = null; };

  /* ================= THE SIZE ================= */
  /*SIZE*/ const grow = (x) => 1.045 * sm3(clamp(x / 0.8)) - 0.045 * sm3(clamp((x - 0.72) / 0.28));   /* one smooth move, a small overshoot */
  /* four growths, one for every bit of the haircut: side → .72, fringe → 1, other side → 1.2, quiff → 1.6. They are added up, so one flows into the next */
  const STEPS = [[c.g1, c.g1 + 0.62, 0.22], [c.g1b, c.g1e, 0.28], [c.g2, c.g2 + 0.52, 0.2], [c.g2b, c.g2e, 0.4]];
  const sizeAt = (t) => { if (t >= c.next) return BIG; if (t >= c.s0) return lerp(BIG, TINY, grow((t - c.s0) / (c.s0e - c.s0))); return STEPS.reduce((a, [t0, t1, d]) => a + d * grow((t - t0) / (t1 - t0)), TINY); }; /*END*/
  /* his legs have their own clock: the shoes land on the footrest at feet1 and, one after the other, on the floor at sho1, sho2 */
  const legS = (t, i) => { if (t >= c.next || t >= c.six) return BIG; const q = (t0, t1, f = sm3) => f(clamp((t - t0) / (t1 - t0))), b0 = c.g2b + 0.03 + 0.1 * i; return TINY + 0.22 * q(c.g1 + 0.04, c.g1 + 0.56) + 0.28 * q(c.g1b, c.feet1, (x) => x * x * (1.8 - 0.8 * x)) + 0.2 * q(c.g2 + 0.06, c.g2 + 0.5) + 0.4 * q(b0, i ? c.sho2 : c.sho1, (x) => x * x * (1.7 - 0.7 * x)); };
  /* three key drawings (tiny, normal, giant) and everything between: k3(s, a, b, c) for numbers and for lists of numbers */
  const k3 = (s, a, b, d) => (Array.isArray(a) ? a.map((v, i) => k3(s, v, b[i], d[i])) : s <= 1 ? lerp(a, b, (s - TINY) / (1 - TINY)) : lerp(b, d, (s - 1) / (BIG - 1)));
  const press = (t) => (t < c.king || t > c.gust ? 0 : 0.16 * pulse(t, c.lamp - 0.06, 0.3) + 0.8 * E(c.duck - 0.1, c.duck + 0.16, t, sm3) * (1 - E(c.out + 0.14, c.out + 0.42, t, eb)));   /* the quiff bends under the lamp and under the door frame */
  const hairAt = (t) => (t >= c.next ? { cut1: 1, cut2: 1, up: 1 } : { cut1: E(c.bz1a, c.bz1b, t, sm3), mid: E(c.bz1c, c.bz1d, t, (x) => 0.6 * x + 0.4 * sm3(x)), cut2: E(c.bz2a, c.bz2b, t, sm3), up: t < c.comb ? 0 : E(c.comb, c.quiff, t, eb) * (1 - press(t)), wind: E(c.gust, c.wreck, t, eo), fl: t > c.gust && t < c.wreck + 0.5 ? 16 * sin((t - c.gust) * 21) * (1 - clamp((t - c.wreck) / 0.5)) : t > TUG[0] && t < c.ins ? 11 * TUG.reduce((a, k) => a + (t > k ? sin((t - k) * 24) * Math.exp(-7 * (t - k)) : 0), 0) : 0 });

  /* ================= props and hands ================= */
  const LEATHER = "#2B2C30", LEATH2 = "#1E1F22", CAPE = "#2E6FA0", CAPED = "#1F5078", FRAME = "#33343A", WOOD = "#8E6A45", WOOD2 = "#6E5134", SK = CAST.SK;
  const trimmer = `${rect(-15, -16, 30, 70, "#2B3036", 11)}${rect(-4, 10, 8, 18, "#C8343B", 4)}<path d="M-17 -14 H17 L14 -32 H-14Z" fill="${CHROME}"/><path d="M-12 -32 v-8 M-6 -32 v-8 M0 -32 v-8 M6 -32 v-8 M12 -32 v-8" stroke="${CHROME2}" stroke-width="3.5" stroke-linecap="round"/>`, TIP = -38;
  const openHand = (id, sk) => g(id, [-34, -12, 10, 32].map((r) => `<rect x="-5.2" y="-35" width="10.4" height="28" rx="5.2" fill="${sk}" transform="rotate(${r})"/>`).join("") + `<rect x="-5.2" y="-29" width="10.4" height="24" rx="5.2" fill="${sk}" transform="rotate(80)"/>` + circ(0, 0, 16, sk), 'opacity="0"');
  const fist = (id, sk) => g(id, rect(-14, -17, 27, 36, sk, 11) + [0, 1, 2, 3].map((i) => rect(-17 + [2, 0, 1, 4][i], -19 + i * 9.6, 30 - [2, 0, 1, 4][i], 10.6, sk, 5.3) + (i < 3 ? rect(-13, -9.6 + i * 9.6, 22, 1.6, "rgba(0,0,0,.18)") : "")).join(""), 'opacity="0"');
  /* a hand lying on something, fingers down */
  const restH = (id, sk) => g(id, [[-12, 22, 9], [-4.2, 27, 3], [4.2, 27, -3], [12, 22, -9]].map(([x, h, r]) => rect(x - 4.9, 2, 9.8, h, sk, 4.9, `transform="rotate(${r} ${x} 0)"`)).join("") + `<path d="M-8.2 12 L-8.8 24 M0 13 V27 M8.2 12 L8.8 24" stroke="rgba(0,0,0,.17)" stroke-width="1.8" stroke-linecap="round"/>` + rect(-17, -13, 34, 25, sk, 11) + rect(12, -8, 10, 23, sk, 5, 'transform="rotate(-32 17 -4)"'), 'opacity="0"');
  /* a relaxed hanging hand; the thumb is on the right, mirror it with sx -1 */
  const hangH = (id, sk) => g(id, [[-9.4, 25, 5], [-3, 30, 2], [3.6, 29, -2], [10, 24, -5]].map(([x, h, r]) => rect(x - 4.4, 4, 8.8, h - 4, sk, 4.4, `transform="rotate(${r} ${x} 0)"`)).join("") + `<path d="M-6.4 14 L-7.4 25 M.3 14 V28 M6.8 14 L7.8 25" stroke="rgba(0,0,0,.17)" stroke-width="1.6" stroke-linecap="round"/>` + rect(-14, -11, 28.4, 27, sk, 11) + rect(9.5, -5, 9, 23, sk, 4.5, 'transform="rotate(-20 14 -2)"') + `<path d="M12 4 Q15 10 13.6 15" stroke="rgba(0,0,0,.14)" stroke-width="1.6" fill="none" stroke-linecap="round"/>`, 'opacity="0"');
  /* a pointing hand: the index out along -y, the others folded; mirror it with sx -1 */
  const pointH = (id, sk) => g(id, rect(-14, -40, 11.4, 36, sk, 5.7) + rect(-15, -14, 29, 31, sk, 11) + [0, 1, 2].map((i) => rect(-3.6 + i * 6.6, -15 + i * 1.6, 9.4, 18, sk, 4.7) + `<path d="M${-3.4 + i * 6.6} ${-9 + i * 1.6} v9" stroke="rgba(0,0,0,.17)" stroke-width="1.6" stroke-linecap="round"/>`).join("") + rect(-16, -2, 24, 10.4, sk, 5.2, 'transform="rotate(-14 -4 3)"') + `<path d="M-11 9.6 Q-1 9 7 6" stroke="rgba(0,0,0,.16)" stroke-width="1.6" fill="none" stroke-linecap="round"/>`, 'opacity="0"');
  /* the comb: the hand is at 0, the teeth point down, the comb lies to the right */
  const combG = (id) => g(id, rect(-14, -8, 92, 9, "#1B1C20", 4) + `<path d="${Array.from({ length: 11 }, (_, i) => `M${17 + i * 5.6} 0 v13`).join(" ")}" stroke="#1B1C20" stroke-width="2.6" stroke-linecap="round"/><path d="M-8 -5.4 H70" stroke="rgba(255,255,255,.25)" stroke-width="1.8" stroke-linecap="round"/>`, 'opacity="0"');
  /* one cut lock of his hair */
  const lockC = (id, k = 1) => g(id, `<g transform="scale(${k})"><path d="M-18 -9 Q2 -15 13 -3 Q19 5 15 17 Q10 7 4 4 Q9 12 5 21 Q0 9 -5 4 Q-4 12 -9 18 Q-11 4 -18 -9Z" fill="${CAST.CU.m}"/><path d="M-12 -8 Q4 -9 11 5 M-13 -6 Q-3 -3 1 9" stroke="${CAST.CU.d}" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>`, 'opacity="0"');
  const keyG = (id) => g(id, circ(0, 0, 7, "none", 'stroke="#8E979D" stroke-width="3"') + rect(-9, 6, 18, 27, "#23262C", 6) + circ(0, 14, 3, "#E7C266") + circ(0, 23, 3, "#8E979D") + rect(-3, 32, 6, 19, CHROME, 2) + `<path d="M3 38 h4 M3 44 h4" stroke="${CHROME}" stroke-width="3"/>`, 'opacity="0"');
  /* THE PHONE: 34 x 68 units, always. origin = its centre. A plain dark call screen */
  const phoneG = (id) => g(id, rect(-17, -34, 34, 68, "#F2EFE6", 6.5) + rect(-14.6, -31, 29.2, 62, "#14171C", 4.5) + g(id + "S", txt(0, -9, 15, "#fff", "Šef", 'letter-spacing="-.2"') + txt(0, 0.5, 5.8, "rgba(255,255,255,.62)", "zvučnik")) + `<path d="M-14.6 6 V-26.5 Q-14.6 -31 -10 -31 H-1Z" fill="rgba(255,255,255,.07)"/>` + g(id + "B", rect(-17, -34, 34, 68, "#F2EFE6", 6.5) + rect(-15, -32, 30, 64, "#E3DECF", 5) + rect(-13, -30, 15, 16, "#C9C3B2", 4.5) + circ(-9, -26, 2.7, "#23262C") + circ(-2, -26, 2.7, "#23262C") + circ(-9, -18.6, 2.7, "#23262C") + circ(-2, -18.6, 1.5, "#F7F3E6"), 'opacity="0"'));   /* the back: seen when he turns the screen to his chest */
  /* THE HAND ON THE PHONE (his screen-right hand, palm to us): five fingers as strokes, one pose per size, everything between is a blend.
     tiny: four fingertips over the phone's edge | normal: the phone lies in the palm, thumb left, fingers round the right edge | giant: thumb and index pinch its lower end, the rest is folded */
  const FG = [   /* thumb, index, middle, ring, little: [A, B, C] in hand units */
    [[2, -8, 1, -18, -7, -25], [-13, 9, -24, -4, -14, -18], [-13, 6, -19, -16, -5, -30]],
    [[4, -13, -4, -15, -9, -14], [17, -24, 23, -26, 12, -26], [13, -8, 22, -24, 7, -32]],
    [[5, -4, -4, -6, -11, -5], [18, -14, 24, -15, 12, -15], [15, -9, 14, -15, -1, -11]],
    [[5, 5, -4, 3, -11, 4], [18, -4, 23, -5, 12, -4], [16, 1, 14, -5, -3, -1]],
    [[3, 13, -4, 12, -8, 12], [15, 6, 20, 6, 11, 6], [14, 11, 12, 5, -1, 8]],
  ];
  const OFF = [[-19, -13], [0, -34], [-3, -72]];   // the phone's centre seen from the hand, world units
  const holdG = (id, sk) => g(id + "B", `<rect class="pm" fill="${sk}"/>`, 'opacity="0"'), holdF = (id, sk) => g(id + "F", FG.map((_, i) => `<path class="o${i}" fill="none" stroke="rgba(60,25,10,.26)" stroke-width="12.6" stroke-linecap="round" stroke-linejoin="round"/><path class="f${i}" fill="none" stroke="${sk}" stroke-width="10.4" stroke-linecap="round" stroke-linejoin="round"/>`).join(""), 'opacity="0"');
  const hold = (id, H, s, m = 1) => { [id + "B", id + "F"].forEach((q) => { setO(q, 1); setT(q, `translate(${f1(H[0])} ${f1(H[1])}) scale(${(m * s).toFixed(3)} ${s.toFixed(3)})`); }); const P = byId(id + "B").querySelector(".pm"), [x, y, w, h, r] = k3(s, [-7, -17, 17, 34, 8], [-17, -26, 34, 42, 13], [-18, -20, 36, 40, 14]); [["x", x], ["y", y], ["width", w], ["height", h], ["rx", r]].forEach(([k, v]) => P.setAttribute(k, f1(v)));
    FG.forEach((q, i) => { const p = k3(s, q[0], q[1], q[2]).map(f1), d = `M${p[0]} ${p[1]} Q${p[2]} ${p[3]} ${p[4]} ${p[5]}`; byId(id + "F").querySelector(".f" + i).setAttribute("d", d); byId(id + "F").querySelector(".o" + i).setAttribute("d", d); }); };

  /* ================= the street in the door (a clear cold January morning, bare trees) ================= */
  function street() {
    let s = rect(-3200, -1600, 5400, 2400, "#C6E2EE") + rect(-3200, 60, 5400, 560, "#E4EEEE");
    const bl = [[-1420, 300, "#E0B88F", -190], [-1110, 260, "#C98F7B", -60], [-840, 300, "#9FB7B8", -230], [-530, 250, "#D49A80", -40], [-270, 300, "#EBCFA0", -210], [40, 280, "#C98F7B", -90], [330, 320, "#E0B88F", -240]];
    bl.forEach(([x, w, col, y], i) => { s += rect(x, y, w, 900, col) + rect(x - 8, y - 14, w + 16, 20, "#9C6A54", 4); for (let r = 0; r < 6; r++) for (let q = 0; q < Math.floor(w / 78); q++) s += rect(x + 24 + q * 78, y + 40 + r * 104, 40, 60, (i + r + q * 3) % 4 ? "#7FA6B5" : "#F6E8C4", 4) + rect(x + 20 + q * 78, y + 100 + r * 104, 48, 6, "rgba(90,50,30,.25)", 2); });
    return s + rect(-3200, 560, 5400, 1600, "#9A9FA5") + rect(-3200, 556, 5400, 12, "#D8D6CC");
  }

  /* ================= the shop ================= */
  const WN = { x0: -806, y0: -40, x1: -402, y1: 466, xm: -704 };
  const stripes = (() => { let s = ""; for (let x = -1500; x < 1200; x += 34) s += rect(x, -900, 20, 1510, x % 68 ? "#DFCDAF" : "#D6C09D"); return s; })();
  const wall = `<clipPath id="wc"><path clip-rule="evenodd" d="M-1600 -1200 H1600 V640 H-1600Z M${DX0} 150 H${DX1} V640 H${DX0}Z M${WN.x0} ${WN.y0} H${WN.x1} V${WN.y1} H${WN.x0}Z"/></clipPath><g clip-path="url(#wc)">${rect(-1600, -1200, 3200, 1840, "#ECE5D8")}${stripes}${rect(-1600, 600, 3200, 40, "#CFC6B6")}${rect(-1600, 596, 3200, 6, "#B9AE9B")}</g>`
    + path(`M${WN.x1 - 78} ${WN.y0 + 8} h44 l-190 470 h-44Z M${WN.x1 - 22} ${WN.y0 + 8} h14 v30 l-172 432 h-16Z M${WN.x0 + 66} ${WN.y0 + 8} h26 l-82 206 v-66Z`, "rgba(255,255,255,.2)")
    + `<g fill="none" stroke="${FRAME}"><rect x="${WN.x0}" y="${WN.y0}" width="${WN.x1 - WN.x0}" height="${WN.y1 - WN.y0}" stroke-width="14" rx="4"/><path d="M${WN.xm} ${WN.y0} V${WN.y1}" stroke-width="9"/><path d="M${DX0 - 8} 646 V142 H${DX1 + 8} V646" stroke-width="16" stroke-linejoin="round"/></g>` + rect(WN.x0 - 16, WN.y1 + 2, WN.x1 - WN.x0 + 30, 14, WOOD, 5);
  const mirror = rect(CX - 106, 104, 212, 420, FRAME, 26) + rect(CX - 95, 115, 190, 398, "#C9DDE3", 18) + path(`M${CX - 60} 115 h36 l-71 153 v-78Z M${CX + 14} 115 h24 L${CX - 70} 344 h-25 v-4Z`, "rgba(255,255,255,.4)");
  const sign = rect(CX - 71, -12, 142, 98, INK, 15) + txt(CX, 31, 37, "#E7C266", "BRKO", 'letter-spacing="3"') + txt(CX, 68, 29, "#F2EFE6", "BARBER", 'letter-spacing="2"');
  const shelf = `<g transform="translate(-62 0)">` + rect(250, 190, 250, 14, WOOD, 5) + rect(268, 122, 30, 68, "#2E7A78", 8) + rect(276, 110, 14, 14, INK, 3) + rect(312, 138, 34, 52, "#C8343B", 8) + rect(360, 116, 26, 74, "#E0A93A", 7) + rect(400, 146, 34, 44, "#6B4FA0", 8) + rect(240, 452, 320, 160, "#3A3B40", 8) + rect(230, 440, 340, 18, WOOD, 6) + `</g>`;
  const bench = rect(-806, 480, 408, 22, WOOD, 7) + rect(-806, 516, 408, 18, WOOD, 7) + [-792, -608, -424].map((x) => rect(x, 480, 12, 90, WOOD2, 3)).join("") + ell(-602, 648, 220, 12, "rgba(60,35,15,.18)") + rect(-790, 580, 16, 66, WOOD2, 4) + rect(-430, 580, 16, 66, WOOD2, 4) + rect(-812, 560, 420, 24, "#A27B52", 7) + rect(-812, 576, 420, 8, WOOD2, 3);
  const FLOOR = { tones: ["#C9A27A", "#BE9670", "#D1AB84", "#B88E66"], ln: "#A47E58", vx: -260 };
  /* the glass door: hinge at DX0, opens inwards (towards us); a = degrees */
  const doorAt = (a, C, pf = "") => { const q = a * PI / 180, Wd = DX1 - DX0, P = (u, y) => { const x = DX0 + Wd * u * cos(q), z = Wd * u * sin(q), k = 1000 / (1000 - 0.62 * z); return [C.x + (x - C.x) * k, 330 + (y - 330) * k]; };
    const quad = (u0, u1, y0, y1) => "M" + [[u0, y0], [u1, y0], [u1, y1], [u0, y1]].map(([u, y]) => P(u, y).map(f1).join(" ")).join(" L") + "Z";
    setA(pf + "dF", "d", quad(-0.01, 1.01, 146, 640) + quad(0.1, 0.9, 176, 612)); setA(pf + "dG", "d", quad(0.1, 0.9, 176, 612)); setA(pf + "dR", "d", quad(0.2, 0.36, 176, 612)); setA(pf + "dH", "d", `M${P(0.95, HND[0]).map(f1).join(" ")} L${P(0.95, HND[1]).map(f1).join(" ")}`); return P(0.95, 345); };
  const doorGp = (pf = "") => `<path id="${pf}dF" fill-rule="evenodd" fill="${FRAME}"/><path id="${pf}dG" fill="#CFE6EE" opacity=".26"/><path id="${pf}dR" fill="#fff" opacity=".22"/><path id="${pf}dH" stroke="#D9DCDF" stroke-width="9" stroke-linecap="round" fill="none"/>`; const doorG = doorGp();
  /* the chair: na-nulu's, plus a real footrest (where the shoes are says how big he is). chT sinks, chA0 / chA1 = the armrests, pressed outwards by the giant */
  const chairBp = (pf = "") => rect(CX - 28, 614, 56, 40, CHROME2, 8) + ell(CX, 676, 128, 21, CHROME2) + ell(CX, 668, 128, 18, CHROME) + g(pf + "chT", rect(CX - 50, 328, 100, 60, LEATHER, 24) + rect(CX - 38, 337, 76, 38, "#35363B", 17) + rect(CX - 18, 366, 36, 24, CHROME2, 6) + rect(CX - 128, 378, 256, 216, LEATHER, 40) + rect(CX - 104, 398, 208, 174, LEATH2, 30) + [0, 1].map((i) => { const q = i ? 1 : -1; return g(pf + "chA" + i, rect(CX + q * 145 - 21, 494, 42, 104, LEATHER, 18) + rect(CX + q * 145 - 27, 484, 54, 18, CHROME, 9)); }).join("") + rect(CX - 134, 566, 268, 48, LEATHER, 22) + rect(CX - 134, 596, 268, 18, LEATH2, 8)); const chairB = chairBp();
  const footrest = g("chR", [-1, 1].map((q) => path(`M${CX + q * 34 - 5} 610 h10 l${q * 6} 36 h-10Z`, CHROME2)).join("") + rect(CX - 66, 643, 132, 13, CHROME, 6.5) + rect(CX - 66, 651, 132, 6, CHROME2, 3));

  /* ---------- the man in the chair ---------- */
  /* legs: hip on the seat, knee, ankle, shoe. tiny: straight out over the edge, the soles to us | normal: down to the footrest | giant: knees over the armrests, shoes on the floor */
  const legK = (s) => k3(s, [9, 570, 14, 586, 16, 604, 17, 627, 1], [22, 570, 27, 576, 27, 628, 28, 645, 0], [46, 558, 92, 488, 100, 668, 110, 697, 0]);
  const legsSit = (id, col) => g(id, `<path class="gl" fill="${col}"/>` + [0, 1].map((i) => `<g class="g${i}"><path class="gp" fill="none" stroke="${col}" stroke-linecap="round" stroke-linejoin="round"/><path class="gk" fill="none" stroke="rgba(255,255,255,.17)" stroke-linecap="round"/><g class="gf"><path class="u" fill="#EFE9DC"/><path class="b" fill="#A9A294"/><path class="r" fill="none" stroke="#7F796D" stroke-width="2.6" stroke-linecap="round"/></g></g>`).join(""));
  function poseLegsSit(id, sz, x0, on = 1) { setO(id, on ? 1 : 0); if (!on) return; const S2 = Array.isArray(sz) ? sz : [sz, sz], e = byId(id); { const s = (S2[0] + S2[1]) / 2, k = legK(s), hw = k[0] + k3(s, 3, 6, 28); e.querySelector(".gl").setAttribute("d", `M${f1(x0 - hw)} ${f1(k[1] - 14 * s)} Q${x0} ${f1(k[1] + 4 * s)} ${f1(x0 + hw)} ${f1(k[1] - 14 * s)} L${f1(x0 + hw)} ${f1(k[1] + 13 * s)} H${f1(x0 - hw)}Z`); }
    [0, 1].forEach((i) => { const s = S2[i], k = legK(s), p = clamp(k[8]), m = i ? 1 : -1, q = e.querySelector(".g" + i), P = (n) => [x0 + m * k[n], k[n + 1]], [h, kn, an, sh] = [P(0), P(2), P(4), P(6)], gp = q.querySelector(".gp"), up = clamp((s - 1) / 0.6);
      gp.setAttribute("d", `M${h.map(f1).join(" ")} L${kn.map(f1).join(" ")} L${an.map(f1).join(" ")}`); gp.setAttribute("stroke-width", f1(31 * s)); const gk = q.querySelector(".gk"), r = 13 * s; gk.setAttribute("d", `M${f1(kn[0] - r * 0.8)} ${f1(kn[1] - r * 0.42)} Q${f1(kn[0])} ${f1(kn[1] - r * 1.15)} ${f1(kn[0] + r * 0.8)} ${f1(kn[1] - r * 0.42)}`); gk.setAttribute("stroke-width", f1(3.4 * s)); gk.setAttribute("opacity", up.toFixed(2));
      /* the shoe from the front: w x h, the sole = the whole front (p 1) or a band at the bottom (p 0) */
      const w = lerp(43, 28, p) / 2, H = lerp(23, 47, p), b = lerp(6.5, H - 5, p), f = q.querySelector(".gf"); f.setAttribute("transform", `translate(${f1(sh[0])} ${f1(sh[1])}) rotate(${f1(m * lerp(0, 9, p))}) scale(${s.toFixed(3)})`);
      f.querySelector(".u").setAttribute("d", `M${f1(-w)} -5 Q${f1(-w)} ${f1(-H)} ${f1(-w * 0.2)} ${f1(-H)} H${f1(w * 0.2)} Q${f1(w)} ${f1(-H)} ${f1(w)} -5 Q${f1(w)} 0 ${f1(w - 5)} 0 H${f1(-w + 5)} Q${f1(-w)} 0 ${f1(-w)} -5Z`);
      const u = w - 2.4 * p, r2 = lerp(3, 11, p); f.querySelector(".b").setAttribute("d", `M${f1(-u)} ${f1(-Math.min(b, 5))} V${f1(-b + r2 * p)} Q${f1(-u)} ${f1(-b)} ${f1(-u + r2)} ${f1(-b)} H${f1(u - r2)} Q${f1(u)} ${f1(-b)} ${f1(u)} ${f1(-b + r2 * p)} V-5 Q${f1(u)} 0 ${f1(u - 5)} 0 H${f1(-u + 5)} Q${f1(-u)} 0 ${f1(-u)} -5Z`);
      const tr = f.querySelector(".r"); tr.setAttribute("opacity", (p * 0.8).toFixed(2)); tr.setAttribute("d", [0.24, 0.4, 0.56, 0.74].map((v) => `M${f1(-u * 0.55)} ${f1(-H * v)} H${f1(u * 0.55)}`).join(" ")); }); }
  /* standing legs of two parts (a man who walks, jumps, bends): the same measures as people2d's, the feet stay where they are put. hips / feet = [[x, y], [x, y]], feet y = the ground under the shoe */
  const LEG = 57.6, legsStand = (id, H) => g(id, [0, 1].map((i) => `<g class="g${i}"><path class="gp" fill="none" stroke="${H.pants}" stroke-width="27" stroke-linecap="butt" stroke-linejoin="round"/><path class="gc" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="2"/><g class="gf"><ellipse cx="0" cy="-6.5" rx="22.5" ry="9" fill="${H.sole}"/><ellipse cx="0" cy="-10.5" rx="22" ry="9.5" fill="${H.boot}"/></g></g>`).join(""));
  function poseLegsStand(id, s, hips, feet, kd = [-1, 1]) { const e = byId(id); [0, 1].forEach((i) => { const m = i ? 1 : -1, q = e.querySelector(".g" + i), h = hips[i], f = feet[i], an = [f[0] - m * 3.4 * s, f[1] - 13 * s], kb = bend(h, an, LEG * s, kd[i] < 0 ? 1 : -1), kn = mix2([(h[0] + an[0]) / 2, (h[1] + an[1]) / 2], kb, Math.abs(kd[i])), P = [h, kn, an], gp = q.querySelector(".gp"), gc = q.querySelector(".gc"), d = `M${P.map((v) => v.map(f1).join(" ")).join(" L")}`;
    gp.setAttribute("d", d); gp.setAttribute("stroke-width", f1(27 * s)); gc.setAttribute("d", d); gc.setAttribute("stroke-width", f1(2 * s)); gc.setAttribute("transform", `translate(${f1(m * 5 * s)} 0)`); q.querySelector(".gf").setAttribute("transform", `translate(${f1(f[0])} ${f1(f[1] + 2 * s)}) rotate(${f1(f[2] || 0)}) scale(${s.toFixed(3)})`); }); }
  /* how far the hips must come down so that both feet can stand where they stand */
  const hipDrop = (s, X, hy, feet) => Math.max(0, ...feet.map((f, i) => { const m = i ? 1 : -1, dx = f[0] - m * 3.4 * s - (X + m * 17 * s), L = 2 * LEG * s * 0.995; return f[1] - 13 * s - Math.sqrt(Math.max(0, L * L - dx * dx)) - hy; }));
  /* a foot that goes from place to place: ks = [[contact time, x], …], d = how long it is in the air */
  const foot = (t, x0, ks, d, lift, y = FY) => { let x = x0, up = 0; for (const [tc, x1] of ks) { const q = clamp((t - (tc - d)) / d); if (q <= 0) break; if (q < 1) up = lift * sin(PI * Math.pow(q, 0.8)); x = lerp(x, x1, sm3(q)); } return [x, y - up, 0]; };
  /* a smooth way through points [t, v] (monotone cubic) */
  const flow = (t, k) => { const n = k.length; if (t <= k[0][0]) return k[0][1]; if (t >= k[n - 1][0]) return k[n - 1][1]; let i = 0; while (t > k[i + 1][0]) i++; const sl = (j) => (k[j + 1][1] - k[j][1]) / (k[j + 1][0] - k[j][0]), tg = (j) => { if (j === 0 || j === n - 1) return 0; const a = sl(j - 1), b = sl(j); return a * b <= 0 ? 0 : 2 * a * b / (a + b); }; const h = k[i + 1][0] - k[i][0], u = (t - k[i][0]) / h, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * k[i][1] + (u3 - 2 * u2 + u) * h * tg(i) + (3 * u2 - 2 * u3) * k[i + 1][1] + (u3 - u2) * h * tg(i + 1); };
  /* THE CAPE: one piece of cloth, the same size all film. Right half from the collar to the middle of the hem; tiny = a tent over the seat, normal = a cape, giant = a bib */
  const CP = { t: [25, 503, 46, 512, 62, 534, 88, 562, 122, 576, 141, 586, 137, 630, 118, 622, 102, 624, 80, 630, 62, 616, 36, 602, 0, 608],
    n: [38, 440, 92, 454, 112, 494, 140, 520, 144, 568, 146, 590, 138, 608, 118, 604, 100, 598, 84, 600, 72, 614, 36, 600, 0, 616],
    g: [38, 366, 50, 374, 56, 394, 64, 412, 66, 438, 67, 454, 60, 466, 52, 460, 44, 464, 36, 468, 31, 476, 16, 474, 0, 490] };
  const capeP = (s) => k3(s, CP.t, CP.n, CP.g);
  const capeD = (p, x, dk = 0.5) => { const R = (i) => `${f1(x + p[i])} ${f1(p[i + 1])}`, M = (i) => `${f1(x - p[i])} ${f1(p[i + 1])}`, dip = p[1] + p[0] * dk;
    return `M${M(0)} Q${M(2)} ${M(4)} Q${M(6)} ${M(8)} Q${M(10)} ${M(12)} Q${M(14)} ${M(16)} Q${M(18)} ${M(20)} Q${M(22)} ${M(24)} Q${R(22)} ${R(20)} Q${R(18)} ${R(16)} Q${R(14)} ${R(12)} Q${R(10)} ${R(8)} Q${R(6)} ${R(4)} Q${R(2)} ${R(0)} Q${f1(x)} ${f1(dip)} ${M(0)}Z`; };
  const capeG = (id) => g(id, `<path class="cc" fill="${CAPE}"/><path class="cf" stroke="rgba(0,0,0,.12)" fill="none" stroke-linecap="round"/><path class="cb" fill="#8DB1CC"/>`);
  function poseCape(id, s, x) { const e = byId(id), p = capeP(s); e.querySelector(".cc").setAttribute("d", capeD(p, x)); const [w, y] = p, d = w * 0.5, h = 15;
    e.querySelector(".cb").setAttribute("d", `M${f1(x - w - 1)} ${f1(y - 3)} Q${f1(x)} ${f1(y + d * 1.2)} ${f1(x + w + 1)} ${f1(y - 3)} L${f1(x + w + 3)} ${f1(y + h * 0.86)} Q${f1(x)} ${f1(y + d * 1.2 + h * 1.5)} ${f1(x - w - 3)} ${f1(y + h * 0.86)}Z`);
    const F = k3(s, [82, 570, 98, 588, 98, 612, 46, 574, 54, 598], [78, 530, 88, 556, 84, 594, 40, 560, 40, 596], [44, 416, 50, 434, 46, 456, 14, 440, 14, 460]); const cf = e.querySelector(".cf"); cf.setAttribute("stroke-width", f1(k3(s, 4.5, 5, 3.6))); cf.setAttribute("d", [-1, 1].map((m) => `M${f1(x + m * F[0])} ${f1(F[1])} Q${f1(x + m * F[2])} ${f1(F[3])} ${f1(x + m * F[4])} ${f1(F[5])}`).join(" ")); }

  /* ================= which picture is on ================= */
  const inOut = (t) => t >= c.out && t < c.ins, inLow = (t) => t >= c.ins && t < c.next, seated = (t) => t < c.king || t >= c.next, inKing = (t) => t >= c.king && t < c.out;
  const small = (id, H, extra = "") => g(id + "L", "") + zArm(id + "0", H.shirt, H.skin) + zArm(id + "1", H.shirt, H.skin) + openHand(id + "O0", H.skin) + openHand(id + "O1", H.skin) + hangH(id + "H0", H.skin) + hangH(id + "H1", H.skin) + fist(id + "F0", H.skin) + extra;
  const UNDER = c.duck + 0.17;   /* from here on his head is under the door frame */
  const LAMP = [-112, -84];   /* the middle of its rim; above the picture in camera A */
  W.SET.shop = () => { const H = CAST.haris("har"), HK = CAST.haris("harK"); return [
    { Z: 1420, html: svgAt(-3200, -1600, 5400, 2600, street()) },
    { Z: 1000, html: svgAt(-1600, -1200, 3200, 2860, wall + planks(640, 1500, 640, FLOOR) + rect(DX0, 640, DX1 - DX0, 12, "#6B5138") + mirror + sign + shelf) },
    { Z: 1000, html: svgAt(-500, -200, 600, 600, g("ckG", clockG("ck", ...CK))) },
    { Z: 1000, html: svgAt(-600, 0, 700, 800, doorG) },
    { Z: 1000, html: svgAt(-900, 400, 800, 300, bench) },
    /* Kenan behind the chair */
    { Z: 1000, html: P2.el("ken", L.kenan, 0, FY) },
    { Z: 1000, html: svgAt(-600, 0, 1400, 900, zArm("k1L", L.kenan.shirt, S.b) + hangH("kH1", S.b) + combG("kCbb") + fist("kFLb", S.b) + g("kT1b", trimmer) + zArm("k1Rb", L.kenan.shirt, S.b) + fist("kF1b", S.b)) },
    { Z: 1000, html: svgAt(-400, 200, 800, 600, chairB + footrest) },
    /* stroke 2: Kenan stands behind him, his arm goes round behind Haris's head */
    { Z: 1000, on: seated, html: svgAt(-600, 0, 1400, 900, g("kT1m", trimmer) + zArm("k1Rm", L.kenan.shirt, S.b) + fist("kF1m", S.b)) },
    /* the man in the chair: upper arms, body, legs, cape, forearms with the phone */
    { Z: 1000, on: seated, html: svgAt(-500, 0, 1000, 900, zArm("u0", H.shirt, H.skin) + zArm("u1", H.shirt, H.skin)) },
    { Z: 1000, on: seated, html: P2.el("har", H, 0, FY) },
    { Z: 1000, on: seated, html: svgAt(-500, 0, 1000, 900, legsSit("lgs", H.pants) + zArm("f0u", H.shirt, H.skin) + restH("hKn", H.skin) + capeG("cape") + `<path id="slit0" fill="${CAPED}"/><path id="slit1" fill="${CAPED}"/>` + zArm("f0", H.shirt, H.skin) + zArm("f1", H.shirt, H.skin) + holdG("hR", H.skin) + holdG("hL", H.skin) + phoneG("ph") + holdF("hR", H.skin) + holdF("hL", H.skin) + fist("hFs", H.skin) + restH("hHt", H.skin) + pointH("hPt", H.skin)) },
    { Z: 1000, on: seated, html: svgAt(-600, -200, 1400, 1100, g("kT1", trimmer) + zArm("k1R", L.kenan.shirt, S.b) + fist("kF1", S.b) + combG("kCb") + fist("kFL", S.b)) },
    { Z: 1000, on: (t) => t < c.out, html: svgAt(-500, 200, 1000, 700, lockC("lk1", 0.9) + lockC("lk1b", 1.3) + lockC("lk1c", 0.75) + lockC("lk1d", 0.95) + lockC("lk2", 1.15) + lockC("lk3", 0.8)) },
    /* like a king: the lamp, the same man on his feet */
    { Z: 1000, on: inKing, html: svgAt(-500, -900, 800, 1000, g("lamp", rect(LAMP[0] - 2, -900, 4, 900 + LAMP[1] - 40, "#3A3B40") + path(`M${LAMP[0] - 10} ${LAMP[1] - 46} h20 l30 34 q3 6 -4 6 h-72 q-7 0 -4 -6Z`, "#2E7A78") + `<path d="M${LAMP[0] - 34} ${LAMP[1] - 6} h68 q-6 13 -34 13 t-34 -13Z" fill="#FFF3CF"/>` + `<path d="M${LAMP[0] - 8} ${LAMP[1] - 40} l-20 26" stroke="rgba(255,255,255,.3)" stroke-width="5" stroke-linecap="round"/>`)) },
    { Z: 1000, on: inKing, html: svgAt(-600, 0, 1400, 900, `<ellipse id="shK" rx="66" ry="8" fill="rgba(60,35,15,.22)"/>` + zArm("kkB", HK.shirt, HK.skin) + hangH("kkHB", HK.skin) + legsStand("lgK", HK)) },
    { Z: 1000, on: inKing, html: P2.el("harK", HK, 0, FY) },
    { Z: 1000, on: inKing, html: svgAt(-600, -200, 1400, 1100, small("kk", HK, fist("kkF1", HK.skin)) + g("clo", `<path class="cc" fill="${CAPE}"/><path class="cb" fill="none" stroke="#8DB1CC" stroke-width="13" stroke-linecap="round"/><path class="cf" stroke="rgba(0,0,0,.14)" stroke-width="4" fill="none" stroke-linecap="round"/>`)) },
    /* he is in the doorway: the wall above the door is in front of him */
    { Z: 1000, on: (t) => t >= UNDER && t < c.out, html: svgAt(-600, -100, 800, 400, `<clipPath id="ovc"><path d="M${DX0 - 6} -62 H100 V134 H${DX0 - 6}Z"/></clipPath><g clip-path="url(#ovc)">${rect(-1600, -1200, 3200, 1840, "#ECE5D8")}${stripes}${mirror}${sign}${clockG("ckO", ...CK)}</g><path d="M${DX0 - 6} 142 H${DX1 + 16}" stroke="${FRAME}" stroke-width="16"/>`) },
  ]; };

  /* ================= the pavement. Local x: the door 0 … 215, the shop window from 250 (outside = mirrored: the handle is on the left) ================= */
  const CLEAR = c.out + 0.1, JAMBO = [225, 326];   /* he is through the door · the door frame at the height of his shoulder */
  const OW = { x0: 250, y0: 26, x1: 810, y1: 478 };
  const doorO = `<path id="oF" fill-rule="evenodd" fill="${FRAME}"/><path id="oG" fill="#CFE6EE" opacity=".42"/><path id="oR" fill="#fff" opacity=".3"/><g id="oS">${rect(120, 194, 68, 45, INK, 6) + txt(154, 213, 11.5, "#E7C266", "PON–SUB") + txt(154, 229, 11.5, "#F2EFE6", "7:30–19")}</g><path id="oH" stroke="#D9DCDF" stroke-width="9" stroke-linecap="round" fill="none"/>`;
  const outDoor = (a, C) => { const q = a * PI / 180, P = (u, y) => { const x = 214 - 213 * u * cos(q), k = 1000 / (1000 + 0.7 * 213 * u * sin(q)); return [C.x + (x - C.x) * k, 330 + (y - 330) * k]; }, quad = (u0, u1, y0, y1) => "M" + [[u0, y0], [u1, y0], [u1, y1], [u0, y1]].map(([u, y]) => P(u, y).map(f1).join(" ")).join(" L") + "Z";
    setA("oF", "d", quad(0, 1, 150, 640) + quad(0.1, 0.9, 180, 612)); setA("oG", "d", quad(0.1, 0.9, 180, 612)); setA("oR", "d", quad(0.42, 0.56, 180, 612)); setO("oS", a < 2 ? 1 : 0); setA("oH", "d", `M${P(0.95, HND[0]).map(f1).join(" ")} L${P(0.95, HND[1]).map(f1).join(" ")}`); };
  /* dry leaves: [start after c.leaf, y at the left edge, speed, size, colour, fall]. The first ones say "wind" before his hair does */
  const LEAVES = [[0, 330, 1050, 1.5, "#B9772E", 60], [0.05, 90, 1200, 1.2, "#9C5A26", 130], [0.1, 520, 1150, 1.6, "#C98B34", 20], [0.17, 230, 1350, 1.3, "#A8652B", 90], [0.24, -40, 1400, 1.4, "#C98B34", 160], [0.3, 430, 1300, 1.2, "#8E5224", 70], [0.38, 160, 1400, 1.6, "#B9772E", 120], [0.47, 560, 1250, 1.3, "#A8652B", 10], [0.58, 300, 1300, 1.4, "#C98B34", 60], [0.7, 40, 1300, 1.2, "#9C5A26", 140]];
  W.SET.out = () => {
    let st = ""; for (let x = 6; x < 190; x += 34) st += rect(x, 150, 20, 420, "#DFCDAF"); const FC = "#A9573F", TRIM = "#F2EFE6", H = CAST.haris("harX");
    const brick = (() => { let q = ""; for (let r = 0; r < 34; r++) for (let x = -420 + (r % 2) * 46; x < 1700; x += 92) q += rect(x, -512 + r * 34, 84, 27, r * 7 % 5 === 0 || (x + r) % 4 === 0 ? "#A0513B" : "#AF5E45", 2); return q; })();
    let is = rect(200, 0, 700, 660, "#E4DCCB"); for (let x = 214; x < 860; x += 34) is += rect(x, 0, 20, 560, x % 68 ? "#D9C9AC" : "#D1BC9A"); is += rect(200, 556, 700, 90, "#BE9670") + rect(560, 120, 170, 330, FRAME, 22) + rect(570, 130, 150, 310, "#C9DDE3", 14) + rect(582, 340, 150, 160, LEATHER, 32) + rect(566, 440, 182, 60, LEATHER, 20);
    const facade = `<clipPath id="fc"><path clip-rule="evenodd" d="M-460 -900 H1740 V640 H-460Z M${OW.x0} ${OW.y0} H${OW.x1} V${OW.y1} H${OW.x0}Z"/></clipPath><g clip-path="url(#fc)">` + rect(-460, -900, 2200, 1540, FC) + brick + rect(-460, 596, 2200, 44, "#5B5E63") + `</g>` + rect(-134, -122, 440, 92, INK, 8) + txt(88, -60, 48, "#E7C266", "BRKO BARBER", 'letter-spacing="4"') + rect(-134, -34, 440, 8, "#E7C266")
      + rect(0, 146, 215, 494, "#ECE5D8") + st + rect(0, 560, 215, 80, "#BE9670") + `<path d="M-3 642 V145 H218 V642" stroke="#26272C" stroke-width="13" fill="none"/>`
      + `<path d="M${OW.x0 + 150} ${OW.y0} h60 L${OW.x0 + 60} ${OW.y1} h-54Z M${OW.x0 + 236} ${OW.y0} h22 L${OW.x0 + 104} ${OW.y1} h-20Z" fill="rgba(255,255,255,.13)"/><rect x="${OW.x0}" y="${OW.y0}" width="${OW.x1 - OW.x0}" height="${OW.y1 - OW.y0}" fill="#BFE0EC" opacity=".1"/><rect x="${OW.x0}" y="${OW.y0}" width="${OW.x1 - OW.x0}" height="${OW.y1 - OW.y0}" fill="none" stroke="${FRAME}" stroke-width="15" rx="4"/>` + rect(536, OW.y0, 10, OW.y1 - OW.y0, FRAME) + rect(OW.x0 - 12, OW.y1 + 4, OW.x1 - OW.x0 + 24, 16, TRIM, 4);
    const pave = (() => { let q = rect(-460, 640, 2200, 700, "#C3C6C9") + rect(-460, 640, 2200, 7, "#969A9F"); for (let x = -460; x < 1700; x += 118) q += `<path d="M${x} 647 L${x - 14} 690" stroke="#ABAFB3" stroke-width="4"/>`; return q + rect(-460, 688, 2200, 13, "#DADCDE") + rect(-460, 701, 2200, 8, "#85898F") + rect(-460, 709, 2200, 700, "#757A81") + rect(-460, 709, 2200, 10, "rgba(30,32,40,.2)")
      + rect(-96, 712, 74, 22, "#4B4F55", 4) + [0, 1, 2, 3, 4, 5].map((i) => rect(-89 + i * 11.4, 716, 5, 14, "#2B2D32", 2)).join("") + rect(-460, 822, 2200, 9, "rgba(255,255,255,.0)") + [-330, -70, 190, 450, 710].map((x) => rect(x, 800, 150, 11, "rgba(242,239,230,.55)", 3)).join(""); })();
    return [
      { Z: 1000, html: svgAt(150, 0, 800, 700, is) }, { Z: 1000, html: svgAt(-460, -900, 2200, 2240, facade + pave) }, { Z: 1000, html: svgAt(-100, 0, 500, 800, doorO) },
      { Z: 1000, html: svgAt(-460, 0, 1400, 900, `<ellipse id="shX" rx="96" ry="9" fill="rgba(30,30,45,.13)"/>`) },
      { Z: 1000, html: svgAt(-400, 0, 1600, 900, zArm("hxB0", H.shirt, H.skin) + hangH("hxHB", H.skin) + legsStand("lgX", H)) }, { Z: 1000, html: P2.el("harX", H, 0, FY) }, { Z: 1000, html: svgAt(-400, -200, 1600, 1100, small("hx", H, fist("hxF1", H.skin))) },
      /* the first moment he is still in the doorway: the wall above the door is in front of him */
      { Z: 1000, on: (t) => t < CLEAR, html: svgAt(-100, -100, 400, 300, `<clipPath id="ovo"><path d="M-60 -24 H241 V151 H224 V139 H-9 V151 H-60Z"/></clipPath><g clip-path="url(#ovo)">${rect(-460, -900, 2200, 1540, FC)}${brick}</g><path d="M-9.5 145 H224.5" stroke="#26272C" stroke-width="13"/>`) },
      { Z: 1000, on: (t) => t > c.car - 0.05, html: svgAt(-400, 0, 2600, 900, SUV.svg("suv")) },
      { Z: 1000, on: (t) => t > c.leaf - 0.1 && t < c.s0e, html: svgAt(-700, -400, 1600, 1300, LEAVES.map((q, i) => g("lf" + i, `<path d="M-19 0 Q-8 -13 8 -9 Q16 -6 21 0 Q14 9 4 10 Q-10 11 -19 0Z" fill="${q[4]}"/><path d="M-26 1 Q0 -3 17 0" stroke="rgba(70,35,10,.5)" stroke-width="2.2" fill="none" stroke-linecap="round"/>`)).join("")) },
    ];
  };

  /* ================= the camera =================
     A = THE camera of frame 0, "Neću." and next Monday: never touch one without the others.   hyT = world y at the top of the frame */
  const from = (x, top, k) => cam(x, top + 960 / k, k), KA = 2.4, A = from(CX - 8, -62, KA), OUT = from(66, -170, 2.02);
  /* CUT = a little closer for the whisper, the rule and the first cut (one move there, one back while he still grows, so that he never looks smaller again; he is in it from the hair to the shoes) · SIX = the giant · KING = door, chair and lamp · OUTC = with the car · K8 = the shout · K15 = Kenan to us */
  const CUT = from(-62, -4, 2.62), SIX = from(48, -42, 2.18), SIX2 = from(45, -26, 2.27), KING = from(-115, -205, 1.9), KING2 = from(-176, -205, 1.9), OUTC = from(168, 2, 2.35), K8 = from(116, 176, 2.86), K8B = from(106, 204, 3.12), K15 = from(-150, 9, 3.2);
  function shot(t) { if (inLow(t)) return IN.shot(t);
    if (inOut(t)) return { s: "out", C: mixC(mixC(OUT, OUTC, E(c.s0e - 0.1, c.jump + 0.1, t, sm3)), mixC(K8, K8B, E(LS("l8") + 0.1, c.ins + 0.1, t, sm3)), E(LS("l8") - 0.24, LS("l8") + 0.14, t, sm3)), noBlur: true };
    let C = A; if (t >= c.next) C = mixC(A, K15, E(c.k15 - 0.2, c.k15 + 0.3, t, sm3)); else if (t >= c.king) C = mixC(KING, KING2, E(c.st1, c.duck + 0.4, t, sm3)); else if (t >= c.six - 0.13) C = mixC(mixC(A, SIX, E(c.six - 0.13, c.six + 0.24, t, sm3)), SIX2, E(c.six + 0.2, c.quiet, t, sm3));   /* eased, not cut: the two pictures are too close to each other for a cut */
    else C = mixC(A, CUT, E(c.cover, c.cover + 0.5, t, sm3) * (1 - E(c.g1b + 0.42, c.g1e + 0.3, t, sm3)));   /* NO cut from frame 0 to c.six; the second cut happens in the still frame A */
    return { s: "shop", C, noBlur: true }; }

  /* ================= the people ================= */
  const base = (t, ph, o) => Object.assign({ bob: 0, head: 0, blink: blink(t, ph), look: 0, lookY: 0, turn: 0, mood: "calm", noL: 1, noR: 1, x: 0, s: 1 }, o);
  const say = (t, ...ids) => ids.reduce((a, id) => a + (t > LS(id) && t < LE(id) ? 0.55 + 0.38 * sin((t - LS(id)) * 24) : 0), 0);
  const lk = (o, v, vy = 0) => { const d = Math.hypot(v, vy), f = d > 6.4 ? 6.4 / d : 1; o.look = v * f; o.lookY = vy * f; o.turn = clamp(v / 26, -0.6, 0.6); return o; };   /* the pupil never leaves the white */
  function harAt(t) {
    const o = base(t, 5.3); o.s = sizeAt(t); o.har = 1; o.talk = say(t, "l2", "l3", "l4", "l5", "l6", "l8", "l10", "l12", "l14");
    if (seated(t)) { o.x = CX; o.noLegs = 1; o.bob = 0.8 * sin(t * 2.2); if (t >= c.next) { if (t < c.next + 0.8 || t > c.cta) o.blink = 0; lk(o, ease(t, [[0, 7], [LS("l14") - 0.05, 3]]), 2); o.mood = pick(t, [[0, "dryS"], [LE("l14"), "cool"]]); o.head = -2; }
      else { const tn = 1 - clamp((o.s - TINY) / (1 - TINY)), bg = clamp((o.s - 1) / (BIG - 1)), sh = 1 - E(0.9, 1.3, t), nd = pulse(t, c.nod, 0.4) + pulse(t, c.nod + 0.45, 0.4), wh = E(c.cover, c.cover + 0.3, t, sm3) * (1 - E(c.clk1 - 0.05, c.bz1a - 0.2, t, sm3)), sc = pulse(t, LS("m5") + 0.04, 0.5);
        const mu = W.LINES.l3.words;   /* he whispers, one look down at the phone on "mu", back to Kenan on "neću" */
        lk(o, ease(t, [[0, 2], [c.cover, -9], [mu[2] - 0.1, 0, 0.14], [mu[5] - 0.14, -9, 0.14], [c.clk1, -7], [c.bz1a, -4], [c.bz1c + 0.1, 0], [c.ans - 0.12, 7], [c.look - 0.04, -9, 0.16], [c.bz2a + 0.1, -2], [c.comb, 0], [LS("l5") - 0.2, 4.6], [LS("l6"), 3.6], [c.brow, 6], [c.hang, 0]]), ease(t, [[0, 6], [c.cover, -6], [mu[2] - 0.1, 7, 0.14], [mu[5] - 0.14, -6, 0.14], [c.clk1, -7], [c.bz1a, -5], [c.bz1c + 0.1, -3], [c.g1b + 0.14, 8], [c.ans - 0.12, 3], [c.look - 0.04, -3, 0.16], [c.bz2a + 0.1, -4], [c.comb, -6], [c.g2b + 0.34, 0], [LS("l5") - 0.2, 2.6], [LS("l6"), 2.4], [c.brow, 4], [c.hang, 0]]));
        o.headY = 5 * tn * (1 - 0.6 * wh) + 6 * sh + 7 * nd + 6 * pulse(t, W.LINES.l1.words[2], 0.34) + 8 * sc - 4 * bg + 4 * pulse(t, c.g1b + 0.14, 0.5); o.lean = -9 * wh + 3 * sc + ease(t, [[0, 0], [c.look, -3], [c.bz2a, 0]]); o.head = ease(t, [[0, 3], [c.cover, -9], [c.bz1a - 0.1, 0], [c.ans - 0.1, 4], [c.look, -6], [c.bz2a, 0], [LS("l5") - 0.16, -4], [LS("l6"), -3]]);
        o.mood = pick(t, [[-1, "small"], [LS("l2"), "nervous"], [LE("l3"), "small"], [W.LINES.k3.words[4], "half"], [c.g1 + 0.12, "hopeful"], [c.g1b + 0.3, "warm"], [c.ans, "hopeful"], [LS("m5") + 0.06, "caught"], [c.look, "half"], [c.g2 + 0.12, "hopeful"], [c.comb, "half"], [c.g2b + 0.4, "cool"], [c.brow, "half"], [c.swal + 0.02, "stunned"], [c.swal + 0.2, "half"]]);
        if (inW(t, LS("l3") - 0.05, LE("l3") + 0.05)) o.mouth = 0.72;   /* he whispers */
        if (inW(t, c.g1, c.g1b + 0.14) || inW(t, LS("m5"), c.look + 0.2)) o.wide = 1.1; if (t < 0.5 || inW(t, c.cover, LS("l3") + 0.5) || inW(t, c.clk1, c.ans) || inW(t, LS("m5"), LE("l5")) || inW(t, c.point - 0.1, c.king)) o.blink = 0;
        if (t >= c.six) { const u = LINES6; o.headY += 6 * (pulse(t, u(1), 0.3) + pulse(t, u(2), 0.34) + pulse(t, u(3), 0.3) + pulse(t, u(8), 0.3)) + 6 * pulse(t, c.swal, 0.24); o.head += 3 * pulse(t, u(2), 0.6) + 4 * E(c.point - 0.1, c.point + 0.2, t); } }
      o.y = SEAT - FY + 132 * o.s; return o; }
    o.noLegs = 1; return inOut(t) ? outAt(t, o) : kingAt(t, o);
  }
  /* on his feet: X = the middle of his hips, feet = where the shoes stand, crouch = extra bend of the knees (world units). Fills in o */
  function stand(o, X, feet, crouch = 0) { const s = o.s; o.x = X; o.y = 0; o.feet = feet; const hy = FY - 132 * s, d = hipDrop(s, X, hy, feet) + crouch; o.sit = d / s; o.bob = 0; o.hips = [[X - 17 * s, hy + d], [X + 17 * s, hy + d]]; return o; }
  /* inside: three planted steps to the door, he bends under the frame */
  const thud = (t, ...ks) => ks.reduce((a, k) => a + (t > k ? 13 * sin(PI * clamp((t - k) / 0.26)) * (1 - 0.3 * clamp((t - k) / 0.26)) : 0), 0);
  function kingAt(t, o) {
    const f0 = foot(t, -14, [[c.st1, -112], [c.st3, -272]], 0.36, 30), f1 = foot(t, 52, [[c.st2, -150]], 0.38, 30), dk = E(c.duck - 0.12, c.duck + 0.24, t, sm3);
    const X = flow(t, [[c.king + 0.24, 20], [c.st1, -28], [c.st2, -70], [c.st3, -210], [c.out + 0.1, -226]]);
    o.mood = pick(t, [[0, "sureS"], [c.st1 - 0.1, "proud"], [c.duck, "cool"]]); lk(o, ease(t, [[0, 4], [c.king + 0.3, -8]]), dk > 0.3 ? 3 : 0); if (t < c.king + 0.4 || o.mood === "proud") o.blink = 0;
    const sw = flow(t, [[c.king + 0.24, 0], [c.st1, -3], [c.st2, 2.5], [c.st3, -2], [c.out, 0]]); o.lean = sw - 3 * dk; o.head = -0.6 * sw - 5 * dk; o.headY = 32 * dk; o.faceY = 7 * dk; o.pitch = 1 - 0.2 * dk;
    o.dk = dk; return stand(o, X, [f0, f1], thud(t, c.st1, c.st2, c.st3) * (1 - 0.6 * dk) + 20 * dk);
  }
  const FRZ = W.LINES.l8.words[1], TUG = [0.1, 0.44, 0.76].map((d) => FRZ + d), tugAt = (t) => TUG.reduce((a, k) => a + pulse(t, k, 0.24), 0);
  /* outside: up from under the frame, glory, the gust, down like a lift, the handle, the glass */
  function outAt(t, o) {
    const s = o.s, k = (s - TINY) / (BIG - TINY), dk = 1 - E(c.out + 0.04, c.out + 0.34, t, sm3), hk = 1 - E(c.out + 0.13, c.out + 0.42, t, sm3), ch = pulse(t, c.out + 0.3, 0.46), wd = E(c.gust, c.gust + 0.12, t) * (1 - E(c.s0e - 0.3, c.s0e, t)), dn = t >= c.s0;
    const bg0 = foot(t, 74, [[c.out + 0.22, 20]], 0.24, 16), bg1 = foot(t, 128, [[c.out + 0.44, 84]], 0.24, 16);
    const J = clamp((t - c.jump) / (c.land1 - c.jump)), jy = 46 * 4 * J * (1 - J), cr = 15 * sin(PI * clamp((t - c.jump + 0.13) / 0.16)) * (t < c.jump + 0.03 ? 1 : 0) + 12 * pulse(t, c.land1, 0.18) + 7 * pulse(t, FRZ - 0.05, 0.2);
    const t0 = foot(t, 42.5, [[c.turn + 0.24, 49]], 0.12, 7), t1 = foot(t, 61.5, [[c.turn + 0.14, 69]], 0.12, 7), r1 = foot(t, t1[0], [[c.back1 + 0.12, 74], [c.back1 + 0.32, 85]], 0.11, 9), r0 = foot(t, t0[0], [[c.back1 + 0.22, 65]], 0.12, 9);
    const T0 = t > c.back1 ? r0 : t0, T1 = t > c.back1 ? r1 : t1, q = dn ? 1 - k : 0, F = [mix2(bg0, T0, q).concat(0), mix2(bg1, T1, q).concat(0)]; if (jy > 0) F.forEach((f) => { f[1] -= jy; });
    const X = t < c.s0 ? flow(t, [[c.out, 121], [c.out + 0.1, 114], [c.out + 0.46, 52]]) : t < c.back1 ? flow(t, [[c.turn, 52], [c.turn + 0.24, 59]]) : flow(t, [[c.back1, 59], [c.back1 + 0.32, 75]]);
    const gl = t < c.gust + 0.05, L8 = LS("l8");
    o.mood = pick(t, [[0, "cool"], [c.out + 0.3, "proud"], [c.gust + 0.05, "shut"], [c.gust + 0.32, "shockO"], [c.s0e - 0.1, "nervous"], [c.jump - 0.05, "terrified"], [c.land1, "nervous"], [c.land1 + 0.08, "shockO"], [LE("l8"), "terrified"]]);
    if (!gl || o.mood === "proud") o.blink = 0; if (t > c.s0e) o.wide = 1.12; lk(o, ease(t, [[0, -4], [c.out + 0.3, 0], [c.turn, -5], [c.land1 + 0.04, 6], [L8 - 0.16, 0]]), ease(t, [[0, 4], [c.out + 0.3, 0], [c.turn, -6], [c.land1 + 0.04, -4], [L8 - 0.16, 0]]));
    o.head = (gl ? -4 - 2 * hk : 0) + 9 * wd + ease(t, [[0, 0], [c.turn, 8], [c.land1 + 0.04, 9], [L8 - 0.16, 0]]); o.headY = 32 * hk - 3 * ch; o.faceY = 7 * hk; o.pitch = 1 - 0.2 * dk + 0.06 * ch; o.lean = -3 * dk + 4 * wd + ease(t, [[0, 0], [c.turn, -4], [c.land1 + 0.04, -4], [L8 - 0.16, 0]]);
    /* "KENANE," thrown at the shop, "FRIZURA!" with his eyes up at what is left of his hair; one mouth opening per word, one tug at the hair per syllable (TUG) */
    if (t > L8) { const y1 = sin(PI * clamp((t - L8) / (FRZ - L8 + 0.02))), y2 = E(FRZ - 0.03, FRZ + 0.14, t, sm3) * (1 - E(LE("l8") - 0.26, LE("l8"), t, sm3)), y = Math.max(Math.sqrt(y1), y2), q = t < FRZ ? 0 : y2; o.mouth = 1 + 0.75 * y; o.talk = t < LE("l8") ? 0.3 + 0.6 * y : 0; o.wide = 1.12 + 0.1 * y;
      o.head = t < FRZ ? -5 * y1 : 5 * sin((t - FRZ) * 5.4) * y2; o.headY = -4 * y - 5 * tugAt(t); o.lean = 3 * sin((t - FRZ) * 5.4) * q; lk(o, 0, -6.2 * q); o.blink = 0; }
    o.dk = dk; stand(o, X, F, 20 * dk + (jy > 0 ? 0 : cr)); if (jy > 0) { o.y -= jy; o.sit = 0; const hy = FY - 132 * s - jy; o.hips = [[X - 17 * s, hy], [X + 17 * s, hy]]; } return o;
  }
  const KX = CX - 168, KX2 = CX - 78, KXK = -125;   /* where Kenan stands: always · for stroke 2 (behind him) · when the king leaves */
  function kenAt(t, H) {
    const o = base(t, 2.1), s = H.s; o.talk = say(t, "k3", "l11", "l15", "cta"); o.x = KX; o.mood = inW(t, c.cover, c.bz1a) ? "dry" : "calm";
    if (inKing(t)) { const q = onHead(H, [80, 106]); o.x = KXK; lk(o, clamp((q[0] - o.x) * 0.06, -8, 8), clamp((q[1] - 314) * 0.05, -7, 4)); o.head = clamp((q[0] - o.x) * 0.05, -7, 7) + 5 * H.dk; o.lean = 7 * H.dk; return o; }   /* he leans out to look after him */
    /* he looks where the head is now, nothing else */
    lk(o, 9, k3(s, 8, 1, -7)); o.head = k3(s, 6, 1, -5); o.lean = k3(s, 3, 1, 0); if (t < c.g1e) { const li = E(c.cover + 0.1, c.cover + 0.45, t, sm3) * (1 - E(LS("k3") - 0.1, LS("k3") + 0.2, t, sm3)), rc = E(c.bz1b - 0.1, c.bz1c + 0.08, t, sm3) * (1 - E(c.bz1d - 0.05, c.bz1d + 0.3, t, sm3)); o.lean += 5 * li + 7 * rc; o.head += 4 * li; if (inW(t, LS("k3"), c.bz1a)) o.blink = 0; } if (inW(t, c.look, c.g2e)) o.blink = 0;
    if (t >= c.next) { const u = E(c.k15 - 0.1, c.k15 + 0.12, t), h = pulse(t, LS("l15") + 1.45, 0.75); lk(o, lerp(9, 0, u) + 8 * h, lerp(-7, 0, u) - 6 * h); o.head = lerp(-5, 0, u) + 4 * h; if (t > c.k15) { o.mood = "dryS"; if (t < c.k15 + 0.7 || t > c.cta - 0.2) o.blink = 0; } return o; }
    /* one step behind him and one step back */
    const a = E(c.bz2a - 0.54, c.bz2a - 0.02, t, sm3), b = E(c.bz2b - 0.08, c.quiff + 0.06, t, sm3), back = E(c.bz2b - 0.08, c.comb + 0.08, t, sm3) * (1 - E(c.quiff, c.quiff + 0.34, t, sm3)), go = (x0, x1, q) => { const f = [lerp(x0, x1, x1 > x0 ? sm(0.4, 1, q) : sm(0, 0.6, q)), lerp(x0, x1, x1 > x0 ? sm(0, 0.6, q) : sm(0.4, 1, q))], X = lerp(x0, x1, q); o.x = X; [o.legL, o.legR] = f.map((v) => -Math.asin(clamp((v - X) / 125, -0.9, 0.9)) * 180 / PI); };
    if (b > 0) go(KX2, KX, b); else if (a > 0) go(KX, KX2, a); const w = a * (1 - b); o.lean += 5 * w * (1 - back) - 9 * back; o.bob = 8 * w; o.head += 5 * w * (1 - back) + 7 * back; return o;
  }

  /* ================= arms ================= */
  const off = (...ids) => ids.forEach((id) => drawArm(id, [0, 0], [0, 0], 0, { off: 1 })), hide = (...ids) => ids.forEach((i) => setO(i, 0));
  const put = (id, P, r = 0, sx = 1, sy = Math.abs(sx)) => { setO(id, 1); setT(id, `translate(${f1(P[0])} ${f1(P[1])}) rotate(${f1(r)}) scale(${(+sx).toFixed(3)} ${(+sy).toFixed(3)})`); };
  const thick = (id, k, r = 15) => { const e = byId(id), b = clamp((k - 1) / (BIG - 1)); if (e.__k === k) return; e.__k = k; e.querySelector(".sk").setAttribute("stroke-width", f1(23 * k * (1 + 0.14 * b))); e.querySelector(".sl").setAttribute("stroke-width", f1(30 * k * (1 + 0.3 * b))); e.querySelector(".hd circle").setAttribute("r", r * k); };   /* the giant has stronger arms */
  /* an arm whose elbow is given (never flips); sl = how far the sleeve goes down the upper arm */
  const armE = (id, S0, El, H, sl = 0.72) => { const e = byId(id); e.setAttribute("opacity", 1); e.querySelector(".sk").setAttribute("d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(El[0])} ${f1(El[1])} L${f1(H[0])} ${f1(H[1])}`); e.querySelector(".sl").setAttribute("d", sl ? `M${f1(S0[0])} ${f1(S0[1])} L${f1(lerp(S0[0], El[0], sl))} ${f1(lerp(S0[1], El[1], sl))}` : ""); e.querySelector(".hd").setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])})`); return H; };
  const fk = (st, side, a1, a2) => { const m = side ? 1 : -1, l = 76 * (st.s || 1), S0 = shl(st, side), r1 = a1 * PI / 180, r2 = a2 * PI / 180, El = [S0[0] + m * l * sin(r1), S0[1] + l * cos(r1)]; return [El, [El[0] + m * l * sin(r2), El[1] + l * cos(r2)]]; };
  const armFK = (id, st, side, a1, a2) => { const [El, H] = fk(st, side, a1, a2); return armE(id, shl(st, side), El, H); };
  /* the bend of an arm between shoulder and hand, both halves l long; dir = +1 / -1 picks the side */
  const bend = (S0, H, l, dir) => { const dx = H[0] - S0[0], dy = H[1] - S0[1], d = Math.hypot(dx, dy) || 1, h = Math.sqrt(Math.max(0, l * l - d * d / 4)); return [(S0[0] + H[0]) / 2 - dir * dy / d * h, (S0[1] + H[1]) / 2 + dir * dx / d * h]; };
  /* tip(P, r): the blade's edge is on P, the trimmer points in direction r; the hand sits behind the edge */
  const tip = (P, r) => { const a = r * PI / 180, ax = [sin(a), -cos(a)], o = [P[0] + ax[0] * TIP, P[1] + ax[1] * TIP]; return { o, h: [o[0] - ax[0] * 20, o[1] - ax[1] * 20], r }; };

  /* the man in the chair: everything below the head from s. up 0 … 1 = the phone from the lap to beside his face */
  function poseSeat(t, H) {
    const s = H.s, x = CX, S0 = shl(H, 0), S1 = shl(H, 1), cov = 1 - sm(1.06, 1.3, s), mon = t >= c.next;   /* cov = the elbow is still under the cape */
    poseLegsSit("lgs", [legS(t, 0), legS(t, 1)], x); poseCape("cape", s, x); ["u0", "u1", "f0", "f0u", "f1"].forEach((i) => thick(i, s, i[0] === "u" ? 0 : 15)); hide("hFs", "hKn", "hLB", "hLF", "hHt", "hPt");
    /* where the phone is: tiny = in front of his chest | the screen turned to his chest, the hand on it (fl 1), and so he grows | from c.ans up beside his face */
    const big = clamp((s - 1) / (BIG - 1)), up = mon ? 1 : E(c.ans - 0.26, c.ans + 0.12, t, sm3), fl = mon ? 0 : E(c.cover - 0.02, c.cover + 0.24, t, sm3) * (1 - E(c.ans - 0.24, c.ans + 0.04, t, sm3)), Sh = [x + 80 * s * sin((H.lean || 0) * PI / 180), 0];
    const Pt = [Sh[0], lerp(549, 545, fl)], Pl = [x + 14, 552], Pu = [x + k3(s, 60, 107, 149), k3(s, 520, 426, 366)], P = mix2(mix2(Pt, Pl, clamp((s - TINY) / (1 - TINY))), Pu, up), rot = lerp(-7 * fl, 5, up);
    { const q = E(c.look + 0.04, c.bz2a - 0.04, t, sm3) * (1 - E(c.g2b + 0.16, c.g2e - 0.24, t, sm3)); if (t < c.six) { P[0] += 8 * q; P[1] += 62 * q; } }   /* he forgets the phone while the other side is cut */
    if (t >= c.six && t < c.king) { const q = E(c.point - 0.2, c.point + 0.16, t, sm3); P[0] += 13 * q; P[1] += 28 * q; }
    const of = k3(s, ...OFF), Hn = [P[0] - of[0], P[1] - of[1]]; setT("ph", `translate(${f1(P[0])} ${f1(P[1])}) rotate(${f1(rot)}) scale(${Math.max(0.05, Math.abs(cos(PI * fl))).toFixed(3)} 1)`); setO("phS", t < c.hang || mon ? 1 : 0); setO("phB", fl > 0.5 ? 1 : 0);
    hold("hR", Hn, s); const e1 = k3(s, [x + 45, 570], [x + 84, 541], [x + 152, 497]);
    armE("u1", S1, e1, e1); armE("f1", e1, e1, [Hn[0] + 2 * s, Hn[1] + 6 * s], 0);
    /* the other arm: on the phone (tiny) → flat over it, the boss must not hear → under the cape (normal) → on the armrest (giant) */
    const on0 = !mon && t < c.g1b + 0.26, e0k = k3(s, [x - 45, 570], [x - 84, 541], [x - 84, 541]);
    if (on0) { const cv = E(c.cover - 0.06, c.cover + 0.22, t, sm3), aw = E(c.g1b - 0.02, c.g1b + 0.24, t, sm3), hh = [2 * P[0] - Hn[0], Hn[1]], F = [P[0] - 6 * s, P[1] + 9], G = mix2(mix2(hh, F, cv), e0k, aw); armE("u0", S0, e0k, e0k); if (aw < 0.8) armE("f0", e0k, e0k, G, 0); else off("f0"); thick("f0", s * (1 - 0.45 * aw)); if (cv < 0.5) hold("hL", hh, s, -1); else if (aw < 0.8) put("hHt", G, lerp(-112, -84, cv), -s * 1.12 * (1 - 0.45 * aw), s * 1.12 * (1 - 0.45 * aw)); off("f0u"); }
    else { const q = sm3(big), Hk = [x - lerp(80, 154, q), lerp(560, 487, q)], e0 = [x - lerp(80, 160, q), lerp(535, 468, q)];   /* the hand lies over the end of the armrest; the arm is UNDER the cape and comes out as the cape gets too short */ off("f0"); if (t >= c.hart - 0.16 && t < c.king) poseFree(t, S0, x); else if (big > 0.02) { const w = [Hk[0], Hk[1] + 7 * s * big], m = mix2(e0, w, 0.8 * big); armE("u0", S0, e0, e0, lerp(0.72, 1, big)); armE("f0u", m, m, w, 0); put("hKn", Hk, 0, s, s); } else off("u0", "f0u"); }
    /* the slits the forearms come out of */
    [["slit0", on0 ? e0k : null, -1], ["slit1", e1, 1]].forEach(([id, e, m]) => { setO(id, e ? cov * (id === "slit0" ? 1 - E(c.g1b + 0.08, c.g1b + 0.22, t) : 1) : 0); if (e) setA(id, "d", `M${f1(e[0] - 15 * s)} ${f1(e[1] + 7 * s)} Q${f1(e[0])} ${f1(e[1] + 24 * s)} ${f1(e[0] + 15 * s)} ${f1(e[1] + 7 * s)} Q${f1(e[0] + 14 * s)} ${f1(e[1] - 15 * s)} ${f1(e[0])} ${f1(e[1] - 15 * s)} Q${f1(e[0] - 14 * s)} ${f1(e[1] - 15 * s)} ${f1(e[0] - 15 * s)} ${f1(e[1] + 7 * s)}Z`); void m; });
    /* the chair feels him: it sinks a little, the giant pushes the armrests apart */
    setT("chT", `translate(0 ${f1(k3(s, 0, 2, 8) + (mon ? 0 : 3 * pulse(t, c.sho1, 0.13) + 4 * pulse(t, c.sho2, 0.16)))})`); [0, 1].forEach((i) => { const m = i ? 1 : -1; setT("chA" + i, `translate(${f1(m * 2 * big)} 0) rotate(${f1(m * 3 * big)} ${CX + m * 145} 600)`); });
  }
  /* angles of an arm (0 = down, 90 = away from the body, 180 = up) from a hand and an elbow, and back: poses are blended as angles, so the arm keeps its length */
  const angO = (S0, P, m) => { const a = Math.atan2(m * (P[0] - S0[0]), P[1] - S0[1]) * 180 / PI; return a < -75 ? a + 360 : a; }, angs = (S0, El, H, side) => [angO(S0, El, side ? 1 : -1), angO(El, H, side ? 1 : -1)];
  const reachA = (st, side, H, dir) => { const S0 = shl(st, side), l = 76 * (st.s || 1), d = Math.hypot(H[0] - S0[0], H[1] - S0[1]), f = Math.min(1, 1.99 * l / d), P = [S0[0] + (H[0] - S0[0]) * f, S0[1] + (H[1] - S0[1]) * f]; return angs(S0, bend(S0, P, l, dir), P, side); };
  /* the way the forearm points: r = for a hand drawn with the fingers up, rd = for one drawn hanging */
  const fa = (El, H) => { const r = Math.atan2(H[0] - El[0], El[1] - H[1]) * 180 / PI; return { r, rd: r > 0 ? r - 180 : r + 180 }; };
  /* l6: from the armrest to his heart, then the finger at the boss in the phone; hand and forearm stay below his chin */
  function poseFree(t, S0, x) {
    off("u0", "f0u", "f0"); const h = E(c.hart - 0.16, c.hart + 0.14, t, sm3), p = E(c.point - 0.14, c.point + 0.2, t, sm3), jab = 11 * pulse(t, LINES6(8) - 0.05, 0.22), l = 122;
    const R = [[x - 147, 470], [x - 152, 487]], Ht = [[x - 86, 531], [x + 2, 438]], Hp = [x + 62 + jab * 0.86, 449 - jab * 0.5], Pt = [bend(S0, Hp, l, 1), Hp], El = mix2(mix2(R[0], Ht[0], h), Pt[0], p), H = mix2(mix2(R[1], Ht[1], h), Pt[1], p);
    if (p > 0) armE("f0", S0, El, H, 1); else { armE("f0u", S0, El, El, 1); armE("f0", El, El, H, 1); }   /* the upper arm stays under the cape until he reaches across */
    if (p < 0.4) put("hHt", H, lerp(lerp(0, -118, h), -150, p), 1.6, 1.6); else put("hPt", H, lerp(22, 56, clamp((p - 0.4) / 0.6)), 1.6, 1.6);
  }
  const LINES6 = (n) => W.LINES.l6.words[n];
  /* Kenan's clipper arm: the clipper goes where the head is */
  function poseKen(t, K, H) {
    P2.pose(byId("ken"), K); const s = H.s, k0 = shl(K, 0), k1 = shl(K, 1), hr = hairAt(t);
    /* his free hand: down; before the quiff stands up it comes with the comb */
    { const [e, h] = fk(K, 0, 13, -3), up = E(c.bz2b - 0.3, c.bz2b - 0.1, t, sm3), on = E(c.bz2b - 0.1, c.comb, t, sm3), fl = E(c.comb, c.quiff, t, sm3), dn = E(c.quiff + 0.02, c.quiff + 0.26, t, sm3); hide("kH1", "kCb", "kFL", "kCbb", "kFLb");
      if (up > 0 && dn < 1 && t < c.next) {   /* it comes up behind the chair back (z b), then lies on the hairline in front of him */
        const w = [CX - 88, 354], P = onHead(H, [lerp(4, -6, fl), lerp(70, 60, fl)]), hh = mix2(mix2(mix2(h, w, up), P, on), h, dn).map((v, i) => v + [18, 52][i] * sin(PI * dn)), r = lerp(lerp(lerp(-84, 4, on), -66, fl), -84, dn), z = on > 0 && dn < 0.3 ? "" : "b"; armE("k1L", k0, mix2(bend(k0, mix2(w, P, on), 77, 1), e, Math.max(1 - up, dn)), hh); put("kCb" + z, hh, r); put("kFL" + z, hh, r + 90, 1); }
      else { armE("k1L", k0, e, h); put("kH1", h, 3, 1); } }
    /* the clipper: 1a = up his near side from the ear, the blade on the edge of what is left of the hair; 1b = over his head and along the forehead back towards Kenan, the cut hair stays free to see;
       2 = the far side, from behind; otherwise in front of his chest. At clk1 he lifts it and it clicks */
    const early = t < c.g1e, on1 = E(c.bz1a - 0.2, c.bz1a, t, sm3), onM = E(c.bz1b - 0.03, c.bz1c + 0.02, t, sm3), aw1 = E(c.bz1d - 0.01, c.bz1d + 0.33, t, (x) => sm3(Math.pow(x, 0.75))), on2 = t >= c.next ? 0 : E(c.bz2a - 0.26, c.bz2a, t, sm3) * (1 - E(c.bz2b, c.bz2b + 0.26, t, sm3)), lift = E(c.in1, c.in1 + 0.26, t, eb), low = !early ? 1 : Math.max(E(c.cover + 0.08, c.cover + 0.44, t, sm3) * (1 - E(c.in1, c.in1 + 0.2, t, sm3)), aw1);
    const edge = (y0, y1, q) => clamp(lerp(y0, y1, q) - 8, 30, 132), rest = onHead(H, [0, 62]), UPP = [CX - 66, 356 - 4 * pulse(t, c.clk1 + 0.02, 0.14)], fx = clamp(CAST.frontX(hr.mid || 0), 52, 158);
    let Q = mix2([rest[0] - 8, rest[1]], UPP, lift), r0 = lerp(122, 24, lift); Q = mix2(Q, onHead(H, [12, edge(176, -24, hr.cut1)]), on1); r0 = lerp(r0, 74, on1); { const F = onHead(H, [fx + 2, lerp(76, 86, (fx - 52) / 106)]), A1 = mix2(Q, F, onM); A1[1] -= 26 * sin(PI * onM); Q = A1; r0 = lerp(r0, 152, onM); }
    let q = tip(Q, r0); const d = Math.hypot(q.h[0] - k1[0], q.h[1] - k1[1]);
    if (d > 154) { const f = 154 / d, nx = k1[0] + (q.h[0] - k1[0]) * f, ny = k1[1] + (q.h[1] - k1[1]) * f; q.o = [q.o[0] + nx - q.h[0], q.o[1] + ny - q.h[1]]; q.h = [nx, ny]; }   /* never longer than his arm */
    let el = bend(k1, q.h, 77, 1), r = q.r; if (low > 0) { const w = tip([K.x - 42, 402], -60); q.o = mix2(q.o, w.o, low); q.h = mix2(q.h, w.h, low); r = lerp(r, -60, early && aw1 > 0 ? E(c.bz1d + 0.1, c.bz1d + 0.36, t, sm3) : low); el = mix2(el, [k1[0] + 5, k1[1] + 62], low); if (aw1 > 0 && early) { const u = sin(PI * aw1); q.h[1] += 30 * u; const x = r * PI / 180; q.o = [q.h[0] + 20 * sin(x), q.h[1] - 20 * cos(x)]; } else if (early) { const u = sin(PI * low); [q.o, q.h, el].forEach((v) => { v[0] += 20 * u; v[1] += 8 * u; }); } }   /* down past his own chin, not across his face */
    if (on2 > 0) { const P = onHead(H, [147, edge(170, 40, hr.cut2)]), w = tip(P, lerp(-86, -66, hr.cut2)); q.o = mix2(q.o, w.o, on2); q.h = mix2(q.h, w.h, on2); r = lerp(r, w.r, on2); el = mix2(el, bend(k1, w.h, 77, -1), on2); }
    /* over his head and on the far side the arm lies BEHIND his head (layer m), hand and clipper in front of it: his face stays free */
    const over = early && t > c.bz1b - 0.08 && aw1 < 0.6, z = on2 > 0.93 || over ? "" : on2 > 0 ? "m" : low >= 1 ? "b" : "", za = on2 > 0 || over ? "m" : z;
    ["", "b", "m"].forEach((y) => { if (y !== za) off("k1R" + y); if (y !== z) hide("kT1" + y, "kF1" + y); }); put("kT1" + z, q.o, r); put("kF1" + z, q.h, r, 1.04); armE("k1R" + za, k1, el, q.h);
  }
  /* the cut hair: a lock comes off, falls once and stays on the floor */
  function lock(id, t, t0, x0, y0, x1, y1, r0, r1) { const u = t - t0, on = u >= 0 && t < c.out; setO(id, on ? 1 : 0); if (!on) return; const T1 = Math.sqrt(2 * (y1 - y0) / 1900), q = clamp(u / T1); setT(id, `translate(${f1(lerp(x0, x1, Math.sin(q * PI / 2)))} ${f1(lerp(y0, y1, q * q))}) rotate(${f1(lerp(r0, r1, q))})`); }
  const BIBP = [38, 0, 50, 8, 56, 28, 64, 46, 66, 72, 67, 88, 60, 100, 52, 94, 44, 98, 36, 102, 31, 110, 16, 108, 0, 124], DRAPE = [30, 0, 44, 3, 50, 20, 52, 48, 54, 78, 55, 92, 50, 104, 44, 98, 38, 102, 30, 106, 24, 112, 12, 108, 0, 112];
  function pose(t, C) {
    W.now = t; poseClock("ck", CK[0], CK[1], t >= c.next ? 475 : t >= c.ins ? 480 : 460); poseClock("ckO", CK[0], CK[1], 460); const kg = inKing(t), hp = doorAt(kg ? 97 * E(c.bell1 - 0.1, c.bell1 + 0.32, t, sm3) : 0, C);
    const H = harAt(t), K = kenAt(t, H);
    lock("lk1", t, c.fall1, -84, 452, -196, 690, 20, -70); lock("lk1b", t, c.fall1b, 6, 414, 112, 706, -10, 95); lock("lk1c", t, c.fall1b + 0.07, -16, 404, 66, 694, 30, -60); lock("lk1d", t, c.fall1b + 0.17, -98, 392, -124, 704, 10, -80); lock("lk2", t, c.fall2, 26, 384, 158, 674, -20, 80); lock("lk3", t, c.fall2 + 0.14, 24, 346, 138, 702, 10, -60);
    if (seated(t)) { P2.pose(byId("har"), H); CAST.hair("har", hairAt(t)); CAST.face("har", H.turn); CAST.body("har", H.s); grin("har", inW(t, LS("l6"), LE("l6")) && H.talk > 0.02, H.talk); poseSeat(t, H); poseKen(t, K, H); return; }
    poseKen(t, K, H); if (kg) poseKing(t, H, hp);
  }
  /* l6: he enjoys it: the talking mouth is an open grin (teeth, one corner higher), never the round O */
  function grin(id, on, talk) { const b = byId(id), G = b.querySelector(".mG"), O = b.querySelector(".mT"); if (on) { setA2(O, 0); setA2(G, 1); } G.setAttribute("transform", on ? `translate(82 135) rotate(-7) scale(${(1.02 - 0.12 * talk).toFixed(3)} ${(0.35 + 0.95 * talk).toFixed(3)}) translate(-80 -134)` : ""); }
  const setA2 = (e, v) => { e.setAttribute("opacity", v); e.__o = v; };
  function poseKing(t, o, hp) {
    const s = o.s; P2.pose(byId("harK"), o); bow("harK", o); CAST.hair("harK", hairAt(t)); CAST.face("harK", o.turn); CAST.body("harK", s); poseLegsStand("lgK", s, o.hips, o.feet, [-1 + 0.3 * o.dk, -1 + 1.4 * o.dk]); setT("shK", `translate(${f1(o.x)} 645) scale(${s.toFixed(3)} 1)`);
    ["kk0", "kk1", "kkB"].forEach((i) => thick(i, s)); hide("kkO0", "kkO1", "kkH0", "kkH1", "kkF0", "kkF1", "kkHB");
    { const a = t < c.lamp - 0.04 ? 0 : t < c.lamp + 0.16 ? -10 * sm3((t - c.lamp + 0.04) / 0.2) : -10 * cos((t - c.lamp - 0.16) * 6.8) * Math.exp(-0.9 * (t - c.lamp - 0.16)); setT("lamp", `rotate(${a.toFixed(2)} ${LAMP[0]} -430)`); }
    /* the cape: he takes it off like a napkin and drops it on the armrest */
    const u = E(c.kcape - 0.04, c.kcape + 0.2, t, sm3), rel = c.kcape + 0.22, fall = sm3(clamp((t - rel) / 0.1)), S1 = shl(o, 1), N = [o.x, FY + s * (174 - 432)], Hc = [N[0] + 58, N[1] + 26], Hd = [112, 428], Hn = mix2(Hc, Hd, u), An = t < rel ? [Hn[0] + lerp(-58, -4, u), Hn[1] + lerp(-26, 4, u)] : [lerp(108, 106, fall), lerp(432, 481, fall)];
    { const p = BIBP.map((v, i) => lerp(v, DRAPE[i], u) + (i % 2 ? An[1] : 0)), e = byId("clo"); e.querySelector(".cc").setAttribute("d", capeD(p, An[0], lerp(0.5, 0.05, u))); const w = p[0] - 2, y = p[1] + 4; e.querySelector(".cb").setAttribute("d", `M${f1(An[0] - w)} ${f1(y)} Q${f1(An[0])} ${f1(y + w * lerp(1.15, 0.12, u))} ${f1(An[0] + w)} ${f1(y)}`); e.querySelector(".cf").setAttribute("d", [-1, 1].map((m) => `M${f1(An[0] + m * 34)} ${f1(An[1] + 40)} Q${f1(An[0] + m * 38)} ${f1(An[1] + 62)} ${f1(An[0] + m * 34)} ${f1(An[1] + 84)}`).join(" ")); }
    /* the arms swing against the legs; the left one goes to the handle in one move (elbow out), opens the door and stays on its frame; the right one goes behind his back */
    const sw = flow(t, [[c.king + 0.3, 0], [c.st1, 1], [c.st2, -1], [c.st3, 0.7], [c.out, 0]]), bk = E(rel, rel + 0.3, t, sm3), hz = E(c.st2 - 0.22, c.bell1 - 0.12, t, sm3), jm = E(c.bell1 + 0.08, c.bell1 + 0.32, t, sm3), bh = E(c.duck - 0.06, c.duck + 0.26, t, sm3);
    const mixA = (P, Q, q) => P.map((v, i) => lerp(v, Q[i], q)), A0 = mixA(mixA([16 + 13 * sw, 2 + 16 * sw], reachA(o, 0, [hp[0], hp[1] + 26], 1), hz), reachA(o, 0, JAMB, -1), jm), A1 = mixA(mixA(reachA(o, 1, Hn, -1), [17 - 12 * sw, 2 - 10 * sw], bk), [27, -97], bh); A1[0] += 24 * sin(PI * bh);
    { const [El, h] = fk(o, 0, ...A0), z = fa(El, h); armE("kk0", shl(o, 0), El, h, 1); if (hz > 0.6) put("kkF0", h, 0, -1.05 * s, 1.05 * s); else put("kkH0", h, z.rd, s, s); }
    { const [El, h] = fk(o, 1, ...A1), z = fa(El, h), S1 = shl(o, 1); if (bh > 0) { off("kk1"); armE("kkB", S1, El, h, 1); put("kkHB", h, z.rd, -s, s); } else { off("kkB"); armE("kk1", S1, El, h, 1); } if (bk < 0.5) put("kkF1", h, 0, 1.05 * s, 1.05 * s); else if (bh <= 0) put("kkH1", h, z.rd, -s, s); }
  }
  const JAMB = [DX0 - 12, 324];   /* the door frame at the height of his shoulder */
  const CARX = 146;
  function poseOut(t, C) {
    outDoor(82 * (1 - E(c.out + 0.2, c.out + 0.62, t, sm3)), C); const H = harAt(t), s = H.s; P2.pose(byId("harX"), H); bow("harX", H); CAST.hair("harX", hairAt(t)); CAST.face("harX", H.turn); CAST.body("harX", s); poseLegsStand("lgX", s, H.hips, H.feet, [-0.35, 0.35]); ["hx0", "hx1", "hxB0"].forEach((i) => thick(i, s)); hide("hxO0", "hxO1", "hxH0", "hxH1", "hxF0", "hxF1", "hxHB"); off("hxB0");
    /* arms, one pose after the other: one on the door frame, one behind his back → hanging → both hands in his hair → up to the handle → flat on the glass behind him */
    const gb = E(c.grab - 0.14, c.grab + 0.12, t, sm3), rc = E(c.turn, c.turn + 0.26, t, sm3), gs = E(c.back1 + 0.02, c.back1 + 0.26, t, sm3), rl = E(c.land1, c.land1 + 0.14, t, sm3), sw = 6 * sin(PI * clamp((t - c.out) / 0.5));
    [0, 1].forEach((i) => { const m = i ? 1 : -1, dir = i ? -1 : 1, up = reachA(H, i, onHead(H, [i ? 150 : 10, 52]), dir), rch = i ? [30, 58] : [154, 166], gl = [82, 172], fz = E(FRZ - 0.08, FRZ + 0.12, t, sm3), tg = tugAt(t), hr = reachA(H, i, onHead(H, [i ? 142 + 12 * tg : 18 - 12 * tg, 58 - 10 * tg]), dir); let P = [19 + sw, -2 + sw]; const bo = 1 - E(c.out + (i ? 0.12 : 0.06), c.out + (i ? 0.4 : 0.34), t, sm3); if (bo > 0) { const Q = i ? reachA(H, 1, JAMBO, 1) : [27, -97]; P = P.map((v, j) => lerp(v, Q[j], bo)); if (!i) P[0] += 24 * sin(PI * bo); } P = P.map((v, j) => lerp(v, up[j], gb)); P = P.map((v, j) => lerp(v, rch[j], rc)); if (!i) P = P.map((v, j) => lerp(v, [118, 150][j], rl)); P = P.map((v, j) => lerp(lerp(v, gl[j], gs), hr[j], fz));
      const [El, h] = fk(H, i, P[0], P[1]), z = fa(El, h); if (!i && bo > 0) { off("hx0"); armE("hxB0", shl(H, 0), El, h, 1); put("hxHB", h, z.rd, s, s); return; } armE("hx" + i, shl(H, i), El, h, lerp(0.72, 1, bo)); if (i && bo > 0.93) put("hxF1", h, 0, 1.05 * s, 1.05 * s); else if (gb > 0.4) put("hxO" + i, h, z.r, m * s, s); else put("hxH" + i, h, z.rd, -m * s, s); });
    { const a = t < c.jump ? 0 : clamp((t - c.jump) / (c.land1 - c.jump)), j = 4 * a * (1 - a); setT("shX", `translate(${f1(H.x + 52 * s)} ${f1(643 + 2.5 * s)}) scale(${(s * (1 - 0.3 * j)).toFixed(3)})`); }   /* the low morning sun from the left */
    { const D = c.carS - c.car, u = clamp((t - c.car) / D), x = CARX + 660 * (1 - u) * (1 - u), v = t - c.carS; SUV.pose("suv", { x, y: 735, roll: x - CARX, dive: v < 0 ? 0.9 * sm(c.car, c.car + 0.3, t) : 0.9 * Math.exp(-7 * v) * cos(15 * v) }); }
    LEAVES.forEach((q, i) => { const u = t - c.leaf - q[0]; setO("lf" + i, u > 0 && u < 0.9 ? 1 : 0); if (u > 0 && u < 0.9) setT("lf" + i, `translate(${f1(-250 + q[2] * u)} ${f1(q[1] + q[5] * u + 24 * sin(u * 11 + i * 2))}) rotate(${f1((i % 2 ? -1 : 1) * 620 * u + i * 47)}) scale(${q[3]} ${(q[3] * (0.55 + 0.45 * cos(u * 13 + i))).toFixed(3)})`); });
  }

  /* ================= bubbles: beside the speaker's head; the boss's bubble has its tail on the phone and the tag ŠEF ================= */
  const hd = (fn, up = 96, px = 80) => (t) => { const p = fn(t), q = onHead(p, [px, 106]); return { Zl: 1000, x: q[0], y: q[1] - up * (p.s || 1) }; };
  const phoneAt = (t) => { const m = /translate\(([-\d.]+) ([-\d.]+)\)/.exec(byId("ph").getAttribute("transform") || ""); return m ? { Zl: 1000, x: +m[1] + 18, y: +m[2] - 22 } : { Zl: 1000, x: CX, y: 500 }; };
  const mouthR = (fn) => (t) => { const q = onHead(fn(t), [146, 128]); return { Zl: 1000, x: q[0], y: q[1] }; };
  const heads = { sefP: phoneAt, haris: mouthR(harAt), kenR: mouthR((t) => kenAt(t, harAt(t))), kenan: hd((t) => kenAt(t, harAt(t))), harTop: hd(harAt, 118), kenChin: (t) => { const q = onHead(kenAt(t, harAt(t)), [84, 172]); return { Zl: 1000, x: q[0], y: q[1] }; } };
  const B = (id, who, lines, o = {}) => Object.assign({ who, a: LS(id) - 0.03, b: LE(id) + 0.05, lines }, o), wd = (id, n) => W.LINES[id].words[n];
  const bubbles = [
    B("l1", "sefP", ["U subotu", "radiš!"], { a: -0.3, top: 1000, cx: 862, tag: "ŠEF", tl: 240 }), B("l2", "haris", ["Može, šefe."], { b: c.cover, top: 1010, cx: 850 }),
    B("l3", "haris", ["Ne smijem mu", "reći da neću."], { top: 992, cx: 838, kk: 0.88, tl: 90 }),   /* whispered: the smallest bubble, but readable on a phone */
    B("l3", "kenR", ["Čekaj da te", "ošišam,"], { a: LS("k3") - 0.03, b: wd("k3", 4) - 0.03, top: 480, cx: 656, kk: 1.15, tl: 150 }), B("l3", "kenR", ["bićeš", "hrabriji."], { a: wd("k3", 4) - 0.03, b: c.g1 + 0.12, top: 470, cx: 656, kk: 1.36, tl: 150 }),   /* the rule: the biggest */
    B("l4", "haris", ["Ma… ne mogu,", "šefe."], { top: 660, cx: 806, kk: 0.92, tl: 90 }), B("m5", "sefP", ["Molim?!"], { b: c.look + 0.12, top: 800, cx: 900, tag: "ŠEF", tl: 170 }), B("l5", "haris", ["Neću!"], { b: c.six, top: 706, cx: 944, kk: 0.96, tl: 120 }),
    B("l6", "haris", ["I hoću", "povišicu!"], { b: wd("l6", 3) - 0.03, top: 452, cx: 806, tl: 120 }), B("l6", "haris", ["Dođi da ti", "kažem", "u lice!"], { a: wd("l6", 3) - 0.03, top: 424, cx: 810, tl: 120 }), B("l7", "sefP", ["Dolazim."], { top: 560, cx: 830, tag: "ŠEF", tl: 130 }),
    B("l8", "harTop", ["KENANE,"], { top: 424, cx: 600, kk: 1.3, tl: 90, b: wd("l8", 1) - 0.03 }), B("l8", "harTop", ["FRIZURA!"], { a: wd("l8", 1) - 0.03, top: 424, cx: 600, kk: 1.45, tl: 90, b: c.ins }),
    B("l13", "sefP", ["U subotu", "radiš!"], { b: LS("l14") - 0.03, top: 690, cx: 926, kk: 0.78, tag: "ŠEF", tl: 130 }), B("l14", "haris", ["Neću."], { b: Math.min(LE("l14") + 0.4, c.k15 - 0.14), top: 720, cx: 940, kk: 0.86, tl: 120 }),
    B("l15", "kenan", ["Daj klijentu", "stalni termin"], { b: wd("l15", 4) - 0.03, top: 408, cx: 286, kk: 0.92 }), B("l15", "kenan", ["i hrabar je", "svake sedmice."], { a: wd("l15", 4) - 0.03, b: c.cta, top: 408, cx: 286, kk: 0.92 }),
  ];
  Object.assign(window.Z, { sizeAt, TINY, BIG });
  /* THE SCENES FROM c.ins TO c.next live in episodes/hrabar-inside.js (own sets, own ids). They get these helpers. */
  const IN = window.Z.inside({ W, c, L, FY, CX, CK, DX0, DX1, HND, TINY, BIG, S, SK, FLOOR, g, sm3, pulse, ease, pick, mix2, onHead, shl, k3, sizeAt, hairAt, grow, trimmer, openHand, fist, restH, hangH, keyG, phoneG, holdG, holdF, hold, FG, street, wall, mirror, sign, shelf, bench,
    doorAt, doorGp, chairBp, footrest, small, from, A, base, say, lk, off, hide, put, thick, armE, fk, armFK, bend, tip, hd, mouthR, B, wd, legsSit, poseLegsSit, CAPE, CAPED });
  Object.assign(W.SET, IN.SET); Object.assign(heads, IN.heads);
  return { sets: [["shop", {}], ["out", {}], ...Object.keys(IN.SET).map((n) => [n, {}])], shot, pose: Object.assign({ shop: pose, out: poseOut }, IN.pose), bubbles: [...bubbles, ...IN.bubbles], heads, sharp: [[0, c.filmEnd]] };
};
