/* episodes/sjedi-picture.js: the picture of "Sjedi" (Z.picture), a pure function of t. ONE room, left to right:
     bench under the window (Dino x -736 · Tarik -602 · Edin -468) | glass door x -365 … -150 + the street | chair x 60 with mirror + clock above, sign, shelf.
   World: floor FY 640, a person is 440 high (head r 60). Kenan stands at KX 232 (behind the chair, cutting) or in front of it by the door (K2). Everybody's box stands at layer x 0, y FY: st.x = the world x.
   Every arm is drawn here (zArm); a hand on a head is placed in that head's own coordinates (onHead), so it tilts with it. */
window.Z.picture = function (W) {
  const { c, LS, LE, E, e3, eo, eb, lin, lerp, clamp, sm, inW, f1, blink, rect, circ, ell, path, line, svgAt, setA, setT, setO, byId, INK, CHROME, CHROME2, planks, clockG, poseClock, zArm, drawArm, S, cam, mixC, txt } = W;
  const L = CAST.LOOK, FY = 640, SIT = 60, PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const CX = 60, KX = 232, K2 = -72, DX0 = -365, DX1 = -150, TX = -235, SEAT0 = { dino: -752, tarik: -600, edin: -462 }, SEAT17 = { dino: -714, tarik: -590, edin: -466 };   // after the hard cut to 17:00 they sit a little closer
  const seat = (n, t) => (t < c.five ? SEAT0 : SEAT17)[n];
  const g = (id, b, ex = "") => `<g id="${id}" ${ex}>${b}</g>`;
  const pulse = (t, a, d) => (t > a && t < a + d ? sin((t - a) / d * PI) : 0);
  const ease = (t, ks, d = 0.22) => { let v = ks[0][1]; for (let i = 1; i < ks.length; i++) { if (t < ks[i][0]) break; const D = ks[i][2] || d; v = lerp(v, ks[i][1], E(ks[i][0], ks[i][0] + D, t, eo)); } return v; };
  const pick = (t, ks) => { let v = ks[0][1]; for (const [a, b] of ks) if (t >= a) v = b; return v; };
  const mv = (t, ks) => { let p = ks[0][1]; for (let i = 1; i < ks.length; i++) { const [a, b, d, f] = ks[i]; if (t < a) break; const e = E(a, a + (d || 0.25), t, f || eo); p = [lerp(p[0], b[0], e), lerp(p[1], b[1], e)]; } return p; };
  /* a point of the head box (160 wide) → the world, for a figure standing at (st.x, FY) in pose st; also its rotation in degrees */
  const onHead = (st, [px, py]) => { const rot = (x, y, cx, cy, d) => { const a = d * PI / 180, u = x - cx, v = y - cy; return [cx + u * cos(a) - v * sin(a), cy + u * sin(a) + v * cos(a)]; }, s = st.s || 1;
    let [x, y] = rot(px, py, 80, 170, st.head || 0); x += st.headX || 0; y += st.headY || 0; [x, y] = rot(x, y, 80, 300, st.lean || 0); y += (st.sit || 0) - (st.bob || 0); return [(st.x || 0) + s * (x - 80), FY + (st.y || 0) + s * (y - 432)]; };
  const hrot = (st) => (st.head || 0) + (st.lean || 0);
  const shl = (st, side) => W.shoulder(0, FY, st.s || 1, st, side);

  /* ================= props ================= */
  const LEATHER = "#2B2C30", LEATH2 = "#1E1F22", CAPE = "#2E6FA0", FRAME = "#33343A", WOOD = "#8E6A45", WOOD2 = "#6E5134";
  const trimmer = `${rect(-15, -16, 30, 70, "#2B3036", 11)}${rect(-4, 10, 8, 18, "#C8343B", 4)}<path d="M-17 -14 H17 L14 -32 H-14Z" fill="${CHROME}"/><path d="M-12 -32 v-8 M-6 -32 v-8 M0 -32 v-8 M6 -32 v-8 M12 -32 v-8" stroke="${CHROME2}" stroke-width="3.5" stroke-linecap="round"/>`;
  const TIP = -38;   // the blade's edge on the trimmer's own axis
  /* a flat hand laid on a head: palm + four fingers + thumb; origin = the middle of the palm, fingers up */
  const flatHand = (id, sk, ln = "none") => g(id, `<g stroke="${ln}" stroke-width="3">` + [[-17.5, -60, -6], [-6, -68, -2], [6, -67, 2], [17.5, -58, 7]].map(([x, y, r]) => `<rect x="${x - 6.2}" y="${y}" width="12.4" height="60" rx="6.2" fill="${sk}" transform="rotate(${r} ${x} 0)"/>`).join("") + `<rect x="-6.5" y="-36" width="13" height="42" rx="6.5" fill="${sk}" transform="translate(20 4) rotate(44)"/><path d="M-24 -14 Q-25 24 0 27 Q25 24 24 -14Z" fill="${sk}"/></g><path d="M-23 -16 H23" stroke="${sk}" stroke-width="9"/><path d="M-11.8 -16 L-12.6 -52 M0 -16 V-58 M11.8 -16 L13 -51" stroke="rgba(0,0,0,.17)" stroke-width="2.2" stroke-linecap="round"/>`, 'opacity="0"');
  /* a resting hand that carries the head: fingers together along the strip, the thumb tucked against the palm */
  const restHand = (id, sk) => g(id, `<path d="M-23 -12 Q-25 26 -4 30 Q20 30 24 -12Z" fill="${sk}"/>` + [[-17, -62, -1], [-5.8, -72, 0], [5.8, -71, 1], [17, -60, 2]].map(([x, y, r]) => `<rect x="${x - 6.6}" y="${y}" width="13.2" height="${-y + 2}" rx="6.6" fill="${sk}" transform="rotate(${r} ${x} 0)"/>`).join("") + `<path d="M-11.4 -10 L-11.8 -54 M0 -10 V-62 M11.4 -10 L12.2 -52" stroke="rgba(0,0,0,.15)" stroke-width="2.2" stroke-linecap="round"/><path d="M-19 18 Q-27 2 -21 -14" stroke="rgba(0,0,0,.13)" stroke-width="2.4" fill="none" stroke-linecap="round"/>`, 'opacity="0"');
  /* a small phone seen from behind, in a fist */
  const backPhone = (id, sk, col) => g(id, rect(-19, -58, 38, 78, col, 8) + rect(-14, -53, 14, 18, "rgba(255,255,255,.16)", 5) + circ(-7, -48.5, 3, "rgba(0,0,0,.45)") + circ(-7, -40, 3, "rgba(0,0,0,.45)") + [0, 1, 2, 3].map((i) => rect(-21 + [2, 0, 1, 3][i], -17 + i * 9.4, 27 - [2, 0, 1, 3][i], 10.4, sk, 5.2) + (i < 3 ? rect(-16, -7.8 + i * 9.4, 19, 1.6, "rgba(0,0,0,.18)") : "")).join("") + rect(14, -14, 11, 30, sk, 5.5, 'transform="rotate(-8 19 0)"'), 'opacity="0"');
  const openHand = (id, sk) => g(id, [-34, -12, 10, 32].map((r) => `<rect x="-5.2" y="-35" width="10.4" height="28" rx="5.2" fill="${sk}" transform="rotate(${r})"/>`).join("") + `<rect x="-5.2" y="-29" width="10.4" height="24" rx="5.2" fill="${sk}" transform="rotate(80)"/>` + circ(0, 0, 16, sk), 'opacity="0"');
  const fist = (id, sk) => g(id, [0, 1, 2, 3].map((i) => rect(-17 + [2, 0, 1, 4][i], -19 + i * 9.6, 30 - [2, 0, 1, 4][i], 10.6, sk, 5.3) + (i < 3 ? rect(-13, -9.6 + i * 9.6, 22, 1.6, "rgba(0,0,0,.18)") : "")).join(""), 'opacity="0"');
  /* sitting: thighs towards us, shins, shoes; origin x 0 */
  const lap = (id, col) => g(id, [-1, 1].map((q) => rect(q * 26 - 15, 590, 30, 52, col, 10) + ell(q * 28, 644, 22, 10, "#1c1c1c") + rect(q * 25 - 23, 546, 46, 62, col, 21) + `<path d="M${q * 25 - 13} 560 Q${q * 25} 551 ${q * 25 + 13} 560" stroke="rgba(255,255,255,.16)" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("") + path("M-3 558 h6 v44 h-6Z", "rgba(0,0,0,.22)"));

  /* legs with knees, for running and stomping: posed by legsAt() from st.gait */
  const legsG = (id, col) => g(id, `<ellipse class="gs" rx="46" ry="8" fill="rgba(40,25,10,.18)"/>` + [1, 0].map((i) => `<g class="g${i}"><path class="gp" fill="none" stroke="${col}" stroke-width="${i ? 29 : 31}" stroke-linecap="round" stroke-linejoin="round"/><g class="gf"><path d="M-15 -4 Q-14 -13 0 -13 Q10 -12 24 -3 Q31 3 27 9 H-13 Q-17 3 -15 -4Z" fill="#1c1c1c"/></g></g>`).join(""), 'opacity="0"');

  /* ================= the street (a bright April afternoon) ================= */
  function street() {
    let s = rect(-3200, -1600, 5400, 2400, "#BFE0EC") + rect(-3200, 120, 5400, 500, "#DDEDEE");
    const bl = [[-1420, 300, "#E0B88F", -190], [-1110, 260, "#C98F7B", -60], [-840, 300, "#E8D3A6", -230], [-530, 250, "#D49A80", -40], [-270, 300, "#EBCFA0", -210], [40, 280, "#C98F7B", -90], [330, 320, "#E0B88F", -240]];
    bl.forEach(([x, w, col, y], i) => { s += rect(x, y, w, 900, col) + rect(x - 8, y - 14, w + 16, 20, "#9C6A54", 4); for (let r = 0; r < 6; r++) for (let q = 0; q < Math.floor(w / 78); q++) s += rect(x + 24 + q * 78, y + 40 + r * 104, 40, 60, (i + r + q * 3) % 4 ? "#7FA6B5" : "#F6E8C4", 4) + rect(x + 20 + q * 78, y + 100 + r * 104, 48, 6, "rgba(90,50,30,.25)", 2); });
    return s + rect(-3200, 560, 5400, 1600, "#8B9097") + rect(-3200, 556, 5400, 12, "#D8D6CC");
  }
  const tree = (x) => rect(x - 9, 250, 18, 330, "#7A5A3E", 6) + circ(x, 190, 84, "#7FA868") + circ(x - 52, 236, 54, "#739C5E") + circ(x + 52, 232, 58, "#8DB675");

  /* ================= the shop ================= */
  const WN = { x0: -800, y0: -30, x1: -430, y1: 214 };
  const stripes = (() => { let s = ""; for (let x = -1500; x < 1200; x += 34) s += rect(x, -900, 20, 1510, x % 68 ? "#DFCDAF" : "#D6C09D"); return s; })();
  const wall = `<clipPath id="wc"><path clip-rule="evenodd" d="M-1600 -1200 H1600 V640 H-1600Z M${DX0} 150 H${DX1} V640 H${DX0}Z M${WN.x0} ${WN.y0} H${WN.x1} V${WN.y1} H${WN.x0}Z"/></clipPath><g clip-path="url(#wc)">${rect(-1600, -1200, 3200, 1840, "#ECE5D8")}${stripes}${rect(-1600, 600, 3200, 40, "#CFC6B6")}${rect(-1600, 596, 3200, 6, "#B9AE9B")}</g>`
    + `<g fill="none" stroke="${FRAME}"><rect x="${WN.x0}" y="${WN.y0}" width="${WN.x1 - WN.x0}" height="${WN.y1 - WN.y0}" stroke-width="14" rx="4"/><path d="M${(WN.x0 + WN.x1) / 2} ${WN.y0} V${WN.y1}" stroke-width="9"/><path d="M${DX0 - 8} 646 V142 H${DX1 + 8} V646" stroke-width="16" stroke-linejoin="round"/></g>` + rect(WN.x0 - 20, WN.y1 + 4, WN.x1 - WN.x0 + 40, 14, WOOD, 5)
    + path(`M${WN.x0 + 24} ${WN.y0 + 8} h48 l-60 150 v-110Z M${WN.x1 - 160} ${WN.y0 + 8} h40 l-90 228 h-40Z`, "rgba(255,255,255,.3)");
  const mirror = rect(-46, 104, 212, 420, FRAME, 26) + rect(-35, 115, 190, 398, "#C9DDE3", 18) + path("M0 115 L36 115 L-35 268 V190Z M74 115 L98 115 L-10 344 L-35 344 V340Z", "rgba(255,255,255,.4)");
  const sign = rect(126, -12, 142, 98, INK, 15) + txt(197, 31, 37, "#E7C266", "BRKO", 'letter-spacing="3"') + txt(197, 68, 29, "#F2EFE6", "BARBER", 'letter-spacing="2"');
  const shelf = rect(300, 190, 210, 14, WOOD, 5) + rect(318, 122, 30, 68, "#2E7A78", 8) + rect(326, 110, 14, 14, INK, 3) + rect(360, 138, 34, 52, "#C8343B", 8) + rect(406, 116, 26, 74, "#E0A93A", 7) + rect(444, 146, 34, 44, "#6B4FA0", 8) + rect(290, 452, 260, 160, "#3A3B40", 8) + rect(280, 440, 280, 18, WOOD, 6);
  const plant = rect(-880, 560, 62, 80, "#B4623F", 10) + rect(-886, 552, 74, 18, "#9C5233", 7) + [[-60, 150], [-30, 190], [0, 210], [28, 186], [56, 146]].map(([a, h]) => `<path d="M-849 556 Q${-849 + a * 0.5 - 18} ${556 - h * 0.6} ${-849 + a} ${556 - h} Q${-849 + a * 0.6 + 20} ${556 - h * 0.5} -849 556Z" fill="${a % 4 ? "#4F8A5B" : "#5F9C69"}"/>`).join("");
  const bench = rect(-806, 480, 408, 22, WOOD, 7) + rect(-806, 516, 408, 18, WOOD, 7) + [-792, -608, -424].map((x) => rect(x, 480, 12, 90, WOOD2, 3)).join("") + ell(-602, 648, 220, 12, "rgba(60,35,15,.18)") + rect(-790, 580, 16, 66, WOOD2, 4) + rect(-430, 580, 16, 66, WOOD2, 4) + rect(-812, 560, 420, 24, "#A27B52", 7) + rect(-812, 576, 420, 8, WOOD2, 3);
  const FLOOR = { tones: ["#C9A27A", "#BE9670", "#D1AB84", "#B88E66"], ln: "#A47E58", vx: -260 };
  /* the glass door: hinge at DX0, opens inwards (towards us): its corners are projected, a = degrees */
  let leaf = null;
  const doorAt = (a, C) => { const q = a * PI / 180, Wd = DX1 - DX0, P = (u, y) => { const x = DX0 + Wd * u * cos(q), z = Wd * u * sin(q), k = 1000 / (1000 - 0.62 * z); return [C.x + (x - C.x) * k, 330 + (y - 330) * k]; };
    const quad = (u0, u1, y0, y1) => "M" + [[u0, y0], [u1, y0], [u1, y1], [u0, y1]].map(([u, y]) => P(u, y).map(f1).join(" ")).join(" L") + "Z"; leaf = P;
    setA("dF", "d", quad(-0.01, 1.01, 146, 640) + quad(0.1, 0.9, 176, 612)); setA("dG", "d", quad(0.1, 0.9, 176, 612)); setA("dR", "d", quad(0.2, 0.36, 176, 612)); setA("dH", "d", `M${P(0.95, 392).map(f1).join(" ")} L${P(0.95, 468).map(f1).join(" ")}`); return P(0.95, 428); };
  const doorG = `<path id="dF" fill-rule="evenodd" fill="${FRAME}"/><path id="dG" fill="#CFE6EE" opacity=".26"/><path id="dR" fill="#fff" opacity=".22"/><path id="dH" stroke="#D9DCDF" stroke-width="9" stroke-linecap="round" fill="none"/>`;
  const chairB = rect(CX - 28, 614, 56, 40, CHROME, 8) + ell(CX, 668, 130, 22, CHROME2) + ell(CX, 660, 130, 18, CHROME) + rect(CX - 50, 320, 100, 62, LEATHER, 24) + rect(CX - 18, 350, 36, 40, CHROME2, 6) + rect(CX - 128, 378, 256, 216, LEATHER, 40) + rect(CX - 104, 398, 208, 174, LEATH2, 30) + rect(CX - 134, 566, 268, 48, LEATHER, 22) + rect(CX - 134, 596, 268, 18, LEATH2, 8) + [-1, 1].map((q) => rect(CX + q * 145 - 21, 494, 42, 104, LEATHER, 18) + rect(CX + q * 145 - 27, 484, 54, 18, CHROME, 9)).join("");
  const YS = FY - 432 + SIT, capeD = (y) => `M-38 ${y + 172} Q-92 ${y + 186} -112 ${y + 226} Q-140 ${y + 252} -144 ${y + 300} L-138 ${y + 340} Q-100 ${y + 328} -72 ${y + 346} Q-36 ${y + 332} 0 ${y + 348} Q36 ${y + 332} 72 ${y + 346} Q100 ${y + 328} 138 ${y + 340} L144 ${y + 300} Q140 ${y + 252} 112 ${y + 226} Q92 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z`;
  const shins = (col) => [-1, 1].map((q) => { const x0 = q < 0 ? -40 : 10; return rect(x0, 566, 30, 78, col, 12) + ell(x0 + 15 + q * 4, 646, 21, 10, "#1c1c1c"); }).join("");
  const capeG = (id) => g(id, `<path d="${capeD(YS)}" fill="${CAPE}"/><path d="M-70 ${YS + 236} Q-84 ${YS + 280} -78 ${YS + 330} M70 ${YS + 236} Q84 ${YS + 280} 78 ${YS + 330} M0 ${YS + 250} V${YS + 336}" stroke="rgba(0,0,0,.1)" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-40 ${YS + 170} Q0 ${YS + 192} 40 ${YS + 170} L43 ${YS + 187} Q0 ${YS + 209} -43 ${YS + 187}Z" fill="rgba(255,255,255,.4)"/>`);
  /* a tuft of cut hair: the strip in one piece */
  const lockG = (id, col) => g(id, `<path d="M-3 36 C-32 24 -34 -10 -20 -36 C-20 -12 -10 6 2 20Z" fill="${col}"/><path d="M8 38 C24 22 34 0 24 -32 C22 -12 12 4 -2 20Z" fill="${col}"/><path d="M2 42 C-18 22 -14 -16 4 -48 C2 -20 18 8 8 38Z" fill="${col}"/><path d="M-1 26 C-9 6 -6 -12 0 -26 M-13 18 C-23 4 -23 -8 -20 -18" stroke="rgba(255,255,255,.2)" stroke-width="3" fill="none" stroke-linecap="round"/>`, 'opacity="0"');

  /* ================= who is where ================= */
  const inP = (t) => t < c.five;                                   // 16:48 / 17:00
  const kFront = (t) => (t >= c.step && t < c.bench2) || (t >= c.k14 && t < c.b17) || t >= c.k20;   // Kenan in front of the chair, by the door
  const bOn = (t) => !((t >= c.back1 && t < c.bench2) || (t >= c.sh13 && t < c.go) || t >= c.k20);   // the bench men are drawn only in the shots that show the bench (else an elbow cuts into the edge of a close shot)
  const hOut = (t) => t >= c.sh13 && t < c.close15;                 // Haris is drawn outside, behind the door
  const tOut = (t) => t >= c.thr && t < c.thr2, tFront = (t) => t >= c.bench2 && t < c.sit;   // Tarik beyond the threshold / stomping past the bench, in front of Edin
  const tSeat = (t) => t >= c.sit - 0.02, eStand = (t) => t >= c.l10c && t < c.b17;
  W.SET.shop = () => [
    { Z: 1420, html: svgAt(-3200, -1600, 5400, 2600, street()) },
    { Z: 1160, html: svgAt(-2400, -200, 3600, 1200, [-1010, -640, -60].map(tree).join("")) },
    { Z: 1000, html: svgAt(-1600, 560, 3200, 1100, rect(DX0 - 40, 612, DX1 - DX0 + 80, 40, "#B9B5AA")) },
    /* Tarik over the threshold (out and back in): behind the wall and the door */
    { Z: 1000, on: tOut, html: svgAt(-900, 0, 1400, 900, legsG("tLO", L.tarik.pants)) },
    { Z: 1000, on: tOut, html: P2.el("tarO", L.tarikO, 0, FY) },
    { Z: 1000, on: tOut, html: svgAt(-900, 0, 1400, 900, restHand("toF", S.a) + zArm("to0", L.tarik.shirt, S.a) + zArm("to1", L.tarik.shirt, S.a)) },
    /* Haris on his way out ("Da dođem kasnije?"): over the threshold, behind the glass door */
    { Z: 1000, on: hOut, html: P2.el("harO", L.haris, 0, FY) },
    { Z: 1000, on: hOut, html: svgAt(-1200, 0, 2000, 900, zArm("hro0", L.haris.shirt, L.haris.skin) + zArm("hro1", L.haris.shirt, L.haris.skin)) },
    { Z: 1000, html: svgAt(-1600, -1200, 3200, 2860, wall + planks(640, 1500, 640, FLOOR) + rect(DX0, 640, DX1 - DX0, 12, "#6B5138") + mirror + sign + shelf + plant) },
    { Z: 1000, html: svgAt(-200, -200, 600, 600, clockG("ck", CX, 38, 45)) },
    { Z: 1000, html: svgAt(-600, 0, 700, 800, doorG + fist("harG", L.haris.skin)) },
    { Z: 1000, html: svgAt(-900, 400, 800, 300, g("benchG", bench)) },
    ...["dino", "edin"].map((n) => ({ Z: 1000, on: bOn, html: P2.el(`p_${n}`, L[n], 0, FY) })),
    { Z: 1000, on: bOn, html: svgAt(-1200, 200, 1400, 600, lap("lapD", L.dino.pants) + lap("lapE", L.edin.pants)) },
    { Z: 1000, on: (t) => !kFront(t), html: P2.el("ken", L.kenan, 0, FY) },
    { Z: 1000, html: svgAt(-200, 200, 600, 600, chairB) },
    { Z: 1000, on: inP, html: P2.el("mir", L.mirza, 0, FY) },
    { Z: 1000, on: (t) => !inP(t), html: P2.el("mirF", L.mirzaF, 0, FY) },
    { Z: 1000, html: svgAt(-300, 100, 900, 700, g("chS", shins(L.mirza.pants)) + capeG("cape")) },
    { Z: 1000, html: svgAt(-1200, 0, 2000, 800, zArm("mA0", L.mirza.shirt, S.a) + zArm("mA1", L.mirza.shirt, S.a) + openHand("mH", S.a)) },
    { Z: 1000, on: bOn, html: svgAt(-1200, 0, 2000, 800, ["dino"].map((n) => zArm(`${n}0`, L[n].shirt, L[n].skin) + restHand(`${n}F`, L[n].skin) + zArm(`${n}1`, L[n].shirt, L[n].skin) + openHand(`${n}O0`, L[n].skin) + openHand(`${n}O1`, L[n].skin) + backPhone(`${n}P`, L[n].skin, n === "edin" ? "#23262C" : "#D8D4CA")).join("")) },
    { Z: 1000, on: (t) => !tOut(t) && !tFront(t), html: svgAt(-1200, 0, 2000, 900, legsG("tL", L.tarik.pants)) },
    { Z: 1000, on: (t) => !tOut(t) && !tFront(t), html: P2.el("p_tarik", L.tarik, 0, FY) },
    { Z: 1000, html: svgAt(-1200, 200, 1400, 600, lap("lapT", L.tarik.pants)) },
    { Z: 1000, on: bOn, html: svgAt(-1200, 0, 2000, 800, ["edin"].map((n) => zArm(`${n}0`, L[n].shirt, L[n].skin) + restHand(`${n}F`, L[n].skin) + zArm(`${n}1`, L[n].shirt, L[n].skin) + openHand(`${n}O0`, L[n].skin) + openHand(`${n}O1`, L[n].skin) + backPhone(`${n}P`, L[n].skin, n === "edin" ? "#23262C" : "#D8D4CA")).join("")) },
    { Z: 1000, on: tFront, html: svgAt(-1200, 0, 2000, 900, legsG("tLB", L.tarik.pants)) },
    { Z: 1000, on: tFront, html: P2.el("tarB", L.tarikB, 0, FY) },
    { Z: 1000, on: (t) => !hOut(t), html: P2.el("har", L.haris, 0, FY) },
    { Z: 1000, on: (t) => t >= c.at && t < c.b17, html: svgAt(-300, 100, 900, 700, lap("lapH", L.haris.pants)) },
    { Z: 1000, on: (t) => t >= c.b17, html: svgAt(-300, 100, 900, 700, `<g transform="translate(${CX} 0)">${shins(L.haris.pants)}${capeG("cape2")}</g>`) },
    { Z: 1000, on: (t) => !kFront(t), html: svgAt(-600, 0, 1400, 900, g("kT1", trimmer) + zArm("k1L", L.kenan.shirt, S.b) + zArm("k1R", L.kenan.shirt, S.b) + g("capeK", `<path d="M-24 -8 Q0 -22 26 -6 Q38 40 30 96 Q34 128 24 150 Q8 140 -4 152 Q-18 138 -30 146 Q-36 100 -30 60 Q-34 20 -24 -8Z" fill="${CAPE}"/><path d="M-12 6 Q-18 70 -14 134 M10 4 Q18 60 12 132" stroke="rgba(0,0,0,.14)" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-26 -6 Q0 -20 27 -4" stroke="rgba(255,255,255,.4)" stroke-width="7" fill="none" stroke-linecap="round"/>`, 'opacity="0"')) },
    { Z: 1000, on: kFront, html: P2.el("kenF", L.kenan, 0, FY) },
    { Z: 1000, html: svgAt(-1200, 0, 2000, 1000, zArm("tarik0", L.tarik.shirt, S.a) + openHand("tarikO0", S.a) + fist("tarikG", S.a) + lockG("lock", L.tarik.hairC) + ["haris0", "haris1"].map((i) => zArm(i, L.haris.shirt, L.haris.skin)).join("") + openHand("harisO0", L.haris.skin) + openHand("harisO1", L.haris.skin)) },
    { Z: 1000, html: `<div id="phT" style="position:absolute;left:0;top:0"></div>` },
    { Z: 1000, html: svgAt(-1200, 0, 2000, 1000, restHand("tarikF", S.a) + zArm("tarik1", L.tarik.shirt, S.a) + openHand("tarikO1", S.a)) },
    { Z: 1000, on: kFront, html: svgAt(-1200, 0, 2000, 1000, g("kT2", trimmer) + zArm("k2L", L.kenan.shirt, S.b) + zArm("k2R", L.kenan.shirt, S.b) + openHand("k2O", S.b)
      + g("capeR", `<path d="M-52 -4 Q0 16 52 -4 Q62 70 60 138 Q46 150 30 138 Q14 154 -2 140 Q-20 156 -34 140 Q-50 152 -64 138 Q-64 66 -52 -4Z" fill="${CAPE}"/><path d="M-32 14 Q-40 76 -34 132 M0 16 V130 M32 14 Q38 74 31 128" stroke="rgba(0,0,0,.14)" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-50 0 Q0 20 50 0" stroke="rgba(255,255,255,.4)" stroke-width="8" fill="none" stroke-linecap="round"/>` + [-52, 52].map((x) => circ(x, 0, 15, S.b) + `<path d="M${x - 8} -4 h15 M${x - 8} 3 h15" stroke="rgba(0,0,0,.16)" stroke-width="2" stroke-linecap="round"/>`).join(""), 'opacity="0"')) },
  ];

  /* ================= the street in front of the shop (its own set). Local x: the door 0 … 215, the shop window to its right (outside = mirrored); he runs right, she stands at GX ================= */
  const GX = 672, STX = 484;
  W.SET.out = () => {
    let st = ""; for (let x = 6; x < 212; x += 34) st += rect(x, 150, 20, 420, "#DFCDAF"); const FC = "#A9573F", TRIM = "#F2EFE6";
    const brick = (() => { let q = ""; for (let r = 0; r < 26; r++) for (let x = -420 + (r % 2) * 46; x < 1500; x += 92) q += rect(x, -240 + r * 34, 84, 27, r * 7 % 5 === 0 || (x + r) % 4 === 0 ? "#A0513B" : "#AF5E45", 2); return q; })();
    const facade = rect(-460, -900, 2000, 1540, FC) + brick + rect(-460, 596, 2000, 44, "#5B5E63") + rect(-120, 22, 960, 84, INK, 8) + txt(360, 82, 56, "#E7C266", "BRKO BARBER", 'letter-spacing="4"') + rect(-120, 104, 960, 9, "#E7C266")
      + rect(0, 146, 215, 494, "#ECE5D8") + st + rect(0, 560, 215, 80, "#BE9670") + rect(118, 236, 92, 170, FRAME, 14) + rect(125, 243, 78, 156, "#C9DDE3", 10) + `<path d="M-8 646 V138 H223 V646" stroke="${FRAME}" stroke-width="18" fill="none" stroke-linejoin="round"/>` + `<path d="M214 150 L190 128 V676 L214 640Z" fill="${FRAME}"/><path d="M209 176 L195 164 V636 L209 612Z" fill="#CFE6EE" opacity=".8"/>`
      + rect(292, 148, 500, 330, FRAME, 6) + rect(306, 162, 472, 302, "#8FB9C6", 3) + rect(306, 410, 472, 54, "#6F98A6") + rect(538, 162, 10, 302, FRAME) + `<path d="M330 162 H408 L330 330 H306 V214Z M440 162 H470 L330 464 H306 V452Z M600 162 H690 L560 464 H548 V282Z" fill="rgba(255,255,255,.28)"/>` + rect(284, 474, 516, 16, TRIM, 4)
      + rect(884, -60, 14, 700, "#7D4030") + rect(960, 148, 230, 300, FRAME, 6) + rect(974, 162, 202, 272, "#F6E8C4", 3) + rect(974, 162, 202, 60, "#2E7A78") + rect(-330, 170, 170, 260, FRAME, 6) + rect(-317, 183, 144, 234, "#8FB9C6", 3);
    const pave = (() => { let q = rect(-460, 640, 2200, 700, "#B9BCC0") + rect(-460, 640, 2200, 7, "#8F9398"); for (let x = -460; x < 1700; x += 118) q += `<path d="M${x} 647 L${x - 60} 900" stroke="#A3A7AC" stroke-width="4"/>`; return q + rect(-460, 724, 2200, 5, "#A3A7AC"); })();
    const pot = `<path d="M812 566 H872 L864 642 H820Z" fill="#6E5131"/>` + [[-34, 74], [-16, 104], [2, 118], [20, 100], [36, 70]].map(([a, h]) => `<path d="M842 570 Q${842 + a * 0.5 - 14} ${570 - h * 0.6} ${842 + a} ${570 - h} Q${842 + a * 0.6 + 16} ${570 - h * 0.5} 842 570Z" fill="${a % 4 ? "#4F8A5B" : "#5F9C69"}"/>`).join("");
    return [
      { Z: 1000, html: svgAt(-460, -900, 2200, 2240, facade + pave + pot) },
      { Z: 1000, html: svgAt(-200, 0, 1400, 900, legsG("gL", L.girl.pants)) },
      { Z: 1000, html: P2.el("girl", L.girl, 0, FY) },
      { Z: 1000, html: svgAt(-200, 0, 1400, 900, zArm("gA1", L.girl.shirt, S.a, 28)) },
      { Z: 1000, html: svgAt(-200, 0, 1400, 900, legsG("tLX", L.tarik.pants)) },
      { Z: 1000, html: P2.el("tarX", L.tarikX, 0, FY) },
      { Z: 1000, html: svgAt(-200, 0, 1400, 900, restHand("txF", S.a) + zArm("tx0", L.tarik.shirt, S.a) + zArm("tx1", L.tarik.shirt, S.a) + zArm("gA0", L.girl.shirt, S.a, 28) + g("gP", rect(-6, -46, 12, 40, "#EDBB92", 6) + circ(0, 0, 14.5, S.a) + [-9, 0, 9].map((x) => rect(x - 4.6, -15, 9.2, 15, S.a, 4.6)).join(""), 'opacity="0"')) },
    ];
  };

  /* ================= the camera: one list of shots; straight cuts, a slow push inside each ================= */
  const hy = (wy, sy, k) => wy + (960 - sy) / k, SH = (t0, x, y, sy, k, x2, y2, k2, d) => ({ t0, A: cam(x, hy(y, sy, k), k), B: x2 == null ? null : cam(x2, hy(y2, sy, k2), k2), d });
  const STAND = 314, SITH = 374;
  const xRun = (t) => lerp(140, STX, E(c.ext - 0.03, c.stopX, t, (x) => 1 - Math.pow(1 - x, 1.7)));   // how far he has run on the pavement
  const SHOTS = [
    SH(0, 0, 321, 1030, 1.98, 2, 321, 2.03), SH(c.bench1, -580, 386, 1090, 2.18, -578, 386, 2.24), SH(c.back1, -196, STAND, 880, 2.6, -196, STAND, 2.68),
    SH(c.step, -172, STAND, 930, 3.08, -174, STAND, 3.24), Object.assign(SH(c.bz, -226, STAND, 970, 3.35, -250, STAND, 3.8, c.hal - c.bz), { B: cam(-250, hy(STAND, 1085, 3.8), 3.8) }), SH(c.run, -206, STAND, 900, 2.7, -214, STAND, 2.8),
    Object.assign(SH(c.ext, 400, 330, 930, 2.6), { s: "out" }), SH(c.ret, -104, STAND, 930, 2.8, -100, STAND, 2.92), SH(c.bench2, -580, SITH, 1070, 2.2),
    SH(c.five, 92, STAND, 1090, 2.3, 88, STAND, 2.36), SH(c.l10c, -546, STAND, 1010, 2.36, -546, STAND, 2.42), SH(c.har, -478, 345, 1130, 1.8, -480, 345, 1.86), SH(c.sh13, -238, STAND, 880, 2.86, -238, STAND, 2.94),
    SH(c.k14, -114, STAND, 930, 2.76, -116, STAND, 2.88), SH(c.close15, -222, STAND, 940, 2.9, -222, STAND, 2.96), SH(c.pz, -222, STAND, 940, 3.7), SH(c.pzE, -8, STAND, 900, 2.62, -4, STAND, 2.68), SH(c.go, 40, STAND, 985, 2.25, 40, STAND, 2.28),
    SH(c.b17, -590, SITH, 1000, 2.6, -590, SITH, 2.68), SH(c.h18, 130, 356, 980, 2.72, 128, 356, 2.8), SH(c.look19, -590, SITH, 1000, 2.6), SH(c.k20, -22, 306, 930, 2.5, -22, 306, 2.58),
  ];
  const sm3 = (x) => x * x * (3 - 2 * x);
  function shot(t) {
    let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1].t0) i++; const q = SHOTS[i], end = i < SHOTS.length - 1 ? SHOTS[i + 1].t0 : c.filmEnd;
    let C = q.B ? mixC(q.A, q.B, clamp((t - q.t0) / (q.d || end - q.t0))) : q.A;
    if (t >= c.step && t < c.rel3 + 0.5) C = mixC(cam(-134, hy(STAND, 930, 2.86), 2.86), C, E(c.rel3, c.rel3 + 0.5, t, sm3));   // starts on the open door, goes with him as he steps back
    if (t >= c.k14 && t < c.in14 + 0.2) C = mixC(cam(-146, hy(STAND, 930, 2.72), 2.72), C, E(c.back14, c.in14 + 0.2, t, sm3));   // "Čekaj.": the door in his hand is in the picture
    if (t >= c.bench2 && t < c.five) C = mixC(C, cam(-606, hy(SITH, 1000, 2.46 + 0.06 * clamp((t - c.down1) / 1.6)), 2.46 + 0.06 * clamp((t - c.down1) / 1.6)), E(c.down + 0.16, c.down1 + 0.95, t, (x) => x * x * (3 - 2 * x)));   // the hands drop, then in on the three strips
    if (t >= c.look19 && t < c.k20) C = mixC(C, cam(-688, hy(SITH, 960, 3.2), 3.2), E(c.rise19 - 0.04, c.up19 + 0.06, t, e3));   // the push to the phone
    if (q.s === "out") { const x = xRun(t), k = 2.6 + 0.12 * E(c.glaugh - 0.1, c.ret, t); C = cam(Math.min(x + 124, STX + 110) - 8 * E(c.stopX - 0.06, c.stopX + 0.14, t) + 10 * E(c.turnX, c.ret, t), hy(326, 960, k), k); }   // goes with him as he runs, then rests on the two of them
    if (t >= c.slam && t < c.slam + 0.4) { const u = t - c.slam; C = { ...C, y: C.y + 7 * Math.exp(-u * 13) * cos(u * 62) }; }   // the slam shakes the room once
    if (t >= c.sit && t < c.sit + 0.35) { const u = t - c.sit; C = { ...C, y: C.y - 5 * Math.exp(-u * 13) * cos(u * 55) }; }
    return { s: q.s || "shop", C, noBlur: true };
  }

  /* ================= the people ================= */
  const base = (t, ph, o) => Object.assign({ bob: 1.2 * sin(t * 2.2 + ph), head: 1.2 * sin(t * 1.3 + ph * 2), blink: blink(t, ph), look: 0, lookY: 0, turn: 0, mood: "calm", noL: 1, noR: 1, x: 0 }, o);
  const say = (t, ...ids) => ids.reduce((a, id) => a + (t > LS(id) && t < LE(id) ? 0.55 + 0.38 * sin((t - LS(id)) * 24) : 0), 0);
  const nod = (t, ...ids) => ids.reduce((a, id) => a + (t > LS(id) && t < LE(id) ? sin((t - LS(id)) * 13) : 0), 0);
  const lk = (o, v, vy = 0) => { o.look = clamp(v, -10, 10); o.turn = clamp(v / 26, -0.6, 0.6); o.lookY = vy; return o; };

  /* a run cycle: ph = cycles, dir = where to, A = thigh swing, K = knee; the lower foot always stands on the floor (fl = the small flight between two steps) */
  const legAng = (o, i) => { const G = o.gait, p = G.ph + i * 0.5, th = G.lift != null ? 6 + G.A * Math.max(0, sin(2 * PI * p)) - 16 * Math.max(0, -sin(2 * PI * p)) : 9 + G.A * cos(2 * PI * p), kn = G.lift != null ? 8 + G.K * Math.max(0, sin(2 * PI * p)) : 16 + G.K * Math.max(0, sin(2 * PI * (p - 0.45))); return [G.dir * th, G.dir * (th - kn)]; };
  const legLen = (a) => 62 * cos(a[0] * PI / 180) + 64 * cos(a[1] * PI / 180);
  const gait = (o, ph, dir, A, K, lift) => { o.gait = { ph, dir, A, K, lift }; o.noLegs = 1; o.bob = Math.max(legLen(legAng(o, 0)), legLen(legAng(o, 1))) - 128 + (lift != null ? 0 : 7 * Math.abs(sin(2 * PI * ph))); return o; };
  const stomp = (o, ph, dir) => gait(o, ph, dir, 52, 74, 1);
  function tarAt(t) {
    const o = base(t, 0.6); o.talk = say(t, "l1", "l3", "l5", "l12c", "l19"); const nd = 2 * nod(t, "l1", "l3", "l5", "l19");
    if (t < c.bench1) { lk(o, 8); const q = E(-0.15, 0.45, t, eo); o.s = 1.5; o.y = 170; o.x = lerp(-132, -116, q); o.lean = lerp(5, 2, q); o.legL = lerp(12, 2, q); o.legR = lerp(-10, -2, q); o.mood = t < LE("l1") ? "joy" : "warm"; o.head += 3 + nd; o.blink = t < 0.6 ? 0 : o.blink; return o; }
    if (t < c.step) { const q = E(c.dop3 - 0.04, c.step, t, sm3); lk(o, ease(t, [[0, -9], [LS("l3") + 0.46, 6], [c.hnd3 - 0.1, -9]])); o.x = lerp(-120, -110, q); o.lean = 3 * q; o.head += nd - 2; o.mood = pick(t, [[0, "nervous"], [LS("l3") + 0.7, "calm"]]); return o; }   /* "drugog": he pulls the door */
    if (t < c.bz) { lk(o, ease(t, [[0, -9], [LS("l4") + 0.1, 8], [LS("l6") + 0.32, -9]])); { const q = E(c.rel3 + 0.04, c.rel3 + 0.5, t, sm3), st = 11 * pulse(t, c.rel3 + 0.04, 0.46); o.x = lerp(-110, TX, q); o.legL = -st; o.legR = st; } o.lean = ease(t, [[0, 3], [LS("l4") + 0.18, 1], [LS("l6") + 0.4, -2]]); o.head += nd + ease(t, [[0, -2], [LS("l4") + 0.18, 2], [LS("l6") + 0.32, -7]]); o.mood = pick(t, [[0, "stunned"], [c.rel3 + 0.16, "warm"], [LS("l5") - 0.04, "joy"], [LE("l5") + 0.2, "warm"]]); if (t > LS("l4") + 0.2) o.blink = 0; return o; }
    if (t < c.run) { lk(o, -9); o.x = TX; o.bob = 0; o.head = -9; o.lean = -2; o.blink = 0; const q = (t - c.bz0) / (c.bz1 - c.bz0), j = E(c.hal + 0.02, c.hal + 0.2, t, eb), h = E(c.hal, c.hal + 0.1, t);
      if (q > 0.62) { o.mood = "stunned"; o.wide = lerp(1, 1.2, E(0.6, 0.72, q)); o.pupS = lerp(1, 0.72, E(0.6, 0.72, q)); lk(o, lerp(-9, -2, E(0.66, 0.84, q)), -3 * E(0.66, 0.84, q)); } else o.mood = "warm";
      if (h > 0) { lk(o, lerp(-2, 10, h), -3); o.turn = 0.3 * h; o.mood = "outrage"; o.wide = lerp(1.2, 1.42, h); o.pupS = 0.62; o.mouth = lerp(1, 1.75, h); o.talk = 0.8 + 0.2 * sin((t - c.hal) * 20); o.x = TX - 24 * j; o.lean = -2 - 11 * j; o.head = lerp(-9, 3, j); o.flush = 0.5 * h; }
      return o; }
    if (t < c.ext) { const q = E(c.dop + 0.05, c.ext + 0.04, t, (x) => x * (0.55 + 0.45 * x)); o.x = lerp(-122, -268, q); o.s = lerp(1, 0.9, E(0.5, 1, q)); o.y = -20 * E(0.5, 1, q); lk(o, -9); o.blink = 0; o.wide = 1.3; o.pupS = 0.66; o.mood = "panic"; o.flush = 0.4; o.lean = -lerp(5, 17, E(0, 0.3, q)); o.head = 5; return gait(o, 0.1 + q * 1.15, -1, 40, 78); }
    if (t < c.ret) { const X = xRun(t); o.wide = 1.3; o.pupS = 0.68; o.blink = 0; o.x = X;
      if (t < c.stopX - 0.07) { lk(o, 9); o.mood = "panic"; o.flush = 0.4; o.lean = 17; o.head = -6; return gait(o, (X - 140) / 250, 1, 42, 80); }
      if (t < c.turnX) { const k = E(c.stopX - 0.07, c.stopX + 0.06, t, eo), l = E(c.stopX + 0.06, c.stopX + 0.3, t); lk(o, 10, 0); o.turn = 0.34; o.bob = 0; o.lean = lerp(17, -9, k) + 8 * l; o.head = lerp(-6, 5, k) - 4 * l; o.legL = lerp(15, 3, l); o.legR = lerp(-27, -3, l); o.mood = pick(t, [[0, "stunned"], [c.glaugh + 0.14, "small"], [c.cover + 0.16, "rage"]]); o.flush = E(c.glaugh, c.cover + 0.2, t); o.wide = 1.3 - 0.18 * E(c.cover, c.cover + 0.2, t); return o; }
      const v = E(c.turnX, c.ret + 0.1, t, (x) => x * (0.35 + 0.65 * x)); lk(o, lerp(10, -10, E(c.turnX, c.turnX + 0.1, t))); o.x = STX - 372 * v; o.mood = "rage"; o.flush = 1; o.wide = 1.1; o.lean = -16 * E(c.turnX, c.turnX + 0.12, t); o.head = 4; return gait(o, 0.6 + v * 1.4, -1, 42, 78); }
    if (t < c.bench2) { o.flush = 1; o.blink = 0; o.wide = 1.12; o.pupS = 0.78; o.mood = "rage";
      if (t < c.slam) { const q = E(c.ret - 0.04, c.slam, t, (x) => x * (1.25 - 0.25 * x)), z = E(0, 0.55, q); o.x = lerp(-278, -176, q); o.s = lerp(0.9, 1, z); o.y = -20 * (1 - z); lk(o, 10); o.lean = 13 * (1 - E(0.7, 1, q)) + 3; return gait(o, 0.2 + q * 1.1, 1, 32, 60); }
      if (t < c.turn7) { const k = E(c.slam, c.slam + 0.16, t, eo); o.x = -176; lk(o, 10); o.lean = 3 + 5 * k; o.head = 3 + 2 * k; o.legL = 6; o.legR = -5; o.bob = 2.5 * sin((t - c.slam) * 11); return o; }
      const v = E(c.turn7, c.bench2 + 0.1, t, (x) => x * (0.6 + 0.4 * x)); lk(o, lerp(10, -9, E(c.turn7, c.turn7 + 0.1, t))); o.x = lerp(-176, -378, v); o.lean = -9; o.head = 5; return stomp(o, v * 1.5, -1); }
    /* on the bench */
    const X0 = seat("tarik", t);
    if (t < c.sit) { const tn = c.sit - 0.17, v = E(c.bench2 - 0.04, tn, t, lin), d = E(tn, c.sit, t, (x) => x * x); o.flush = 1; o.blink = 0; o.wide = 1.1; o.pupS = 0.8; o.mood = "rage"; o.x = lerp(lerp(-396, X0 + 34, v), X0, d); lk(o, lerp(-9, 0, E(tn - 0.04, tn + 0.1, t))); o.lean = lerp(-9, 0, E(tn, c.sit, t)); o.head = 4;
      if (t < tn) return stomp(o, 0.25 + v * 1.5, -1); o.sit = (SIT - 4) * d; o.legL = 9 * d; o.legR = -9 * d; o.bob = 14 * sin(clamp((t - tn) / 0.09) * PI); return o; }   /* three stomps past Edin → he lets himself fall */
    const k7 = t - c.sit, dr = 11 * Math.exp(-k7 * 9) * sin(k7 * 26 + 0.3); Object.assign(o, { x: X0, y: 0, sit: SIT + (t < c.five ? dr : 0), noLegs: 1 });
    if (t < c.five) { const an = 1 - E(c.calm, c.calm + 0.3, t); lk(o, ease(t, [[0, 0], [c.down1 - 0.08, -10, 0.12], [c.down1 + 0.3, 10, 0.14], [c.down1 + 0.75, 0, 0.14]])); o.mood = pick(t, [[0, "rage"], [c.sit + 0.2, "fume"], [c.calm, "stunned"], [c.down1 + 0.78, "small"]]); o.flush = an; o.blink = 0; o.wide = lerp(1.16, 1.02, an); o.pupS = 0.84; o.head += 4 * an; o.bob = 3 * an * sin(k7 * 9); return o; }
    if (t < c.b17) { lk(o, ease(t, [[0, 9], [c.l10c + 0.2, 10]])); o.mood = pick(t, [[0, "tired"], [c.har + 0.12, "stunned"], [c.wave, "beg"]]); if (t > c.wave) { const u = E(c.wave, c.wave + 0.18, t, eo); o.lean = 6 * u; o.head += 4 * u; o.blink = 0; } return o; }
    if (t < c.look19) { lk(o, ease(t, [[0, 9], [LS("l17") + 0.12, -9], [LE("l17") - 0.1, 9]])); o.mood = t < LS("l17") + 0.12 ? "stunned" : "nervous"; return o; }
    lk(o, ease(t, [[0, 9], [c.look19 + 0.03, -9, 0.12], [c.phones, -2], [c.rise19, -8], [LS("l19") + 0.5, 0]]), ease(t, [[0, 0], [c.phones, 7], [c.rise19 + 0.2, 1]])); o.mood = pick(t, [[0, "stunned"], [c.phones, "hopeful"], [LS("l19") - 0.05, "joy"]]); o.head += nd + ease(t, [[0, 0], [c.phones, -4], [c.rise19 + 0.1, 3]]); if (t > c.rise19) o.blink = inW(t, c.ok + 0.5, c.ok + 0.6) ? 1 : 0; return o;
  }
  function benchAt(n, t) {
    const E1 = n === "edin", o = base(t, E1 ? 1.9 : 3.1), X = seat(n, t); o.x = X; o.sit = SIT; o.noLegs = 1; o.talk = E1 ? say(t, "l8", "l10", "l12b") : say(t, "l12", "l17");
    const nd = 2 * nod(t, ...(E1 ? ["l8", "l10"] : ["l17"]));
    if (t < c.five) {   /* a heavy head carried by one hand, the whole body hangs into it → both hands drop together */
      const dn = E(c.down, c.down1, t), up = 1 - dn; o.bob *= 0.4; o.head = up * (E1 ? 15 : 16) + dn * o.head + (E1 ? nd * dn : 0); o.lean = up * (E1 ? 6 : 6); o.headY = 9 * up; o.bob -= 3 * up; { const b = t - c.sit; if (b > 0 && b < 0.5) { o.y = -30 * Math.max(0, sin(b / 0.24 * PI)) * (b < 0.24 ? 1 : 0) - 7 * Math.max(0, sin((b - 0.24) / 0.14 * PI)) * (b > 0.24 && b < 0.38 ? 1 : 0); o.head += (E1 ? -5 : 5) * pulse(t, c.sit + 0.02, 0.3); } }
      lk(o, ease(t, E1 ? [[0, 5], [c.back1, 0], [c.bench2, 9], [c.bench2 + 0.24, -8], [c.down1 + 0.5, -10]] : [[0, 6], [c.sit + 0.12, 8], [c.down1 + 0.5, 10]]), t < c.back1 ? 3 : 0); o.turn = Math.min(o.turn, 0.02 + 0.3 * dn); o.mood = t > c.sit && t < c.sit + 0.3 ? "stunned" : E1 && t > LS("l8") - 0.05 ? "dry" : "tired";
      o.blink = inW(t, c.bench1 + (E1 ? 0.4 : 0.62), c.bench1 + (E1 ? 0.58 : 0.8)) || inW(t, c.down1 + (E1 ? 0.7 : 0.95), c.down1 + (E1 ? 0.8 : 1.05)) ? 1 : 0; return o; }
    if (E1 && t >= c.l10c && t < c.b17) { const up = E(c.l10c, c.l10c + 0.3, t, eb);
      if (t < c.go) { o.noLegs = 0; o.sit = lerp(46, 0, up); o.x = lerp(X - 4, X + 14, up); o.y = t < c.har ? -34 * pulse(t, c.l10c + 0.06, 0.34) : 0; o.legL = 4; o.legR = -4; lk(o, 9); o.head += nd; o.mood = pick(t, [[0, "laugh"], [c.har + 0.05, "stunned"], [c.wave, "beg"]]); if (t > c.wave) { o.lean = 5 * E(c.wave, c.wave + 0.18, t, eo); o.blink = 0; } return o; }
      /* by the chair, the hand out, alone; Haris crosses in front of him and sits; his face falls; he turns to go back. The strip stays in front of the wall, never of the dark door frame */
      const q = E(c.go - 0.1, c.go + 0.3, t, eo), bk = clamp((t - c.backE) / (c.b17 - c.backE)); o.noLegs = 0; o.sit = 0; o.x = lerp(-122, -112, q) - 14 * bk * bk; o.lean = lerp(2, 5, q) - 4 * E(c.fall, c.fall + 0.3, t) - 2 * bk; o.legL = 2 + 9 * sin(bk * PI); o.legR = -2 - 9 * sin(bk * PI); o.blink = inW(t, c.fall + 0.3, c.fall + 0.4) ? 1 : 0;
      lk(o, ease(t, [[0, 9], [c.backE, -10, 0.16]]), ease(t, [[0, 0], [c.fall + 0.34, 5], [c.backE, 3]])); o.head += 6 * E(c.fall + 0.3, c.fall + 0.6, t) * (1 - bk); o.mood = pick(t, [[0, "joy"], [c.fall, "stunned"], [c.fall + 0.36, "tired"]]); return o; }
    if (t < c.b17) { lk(o, 9); o.mood = pick(t, [[0, "tired"], [c.har + 0.18, "stunned"], [c.wave - 0.04, "beg"]]); if (t > c.wave - 0.04) { const u = E(c.wave - 0.04, c.wave + 0.16, t, eo); o.lean = 7 * u; o.blink = 0; } return o; }
    if (E1 && t < c.b17 + 0.5) { const u = clamp((t - c.b17) / 0.26), k = t - c.b17 - 0.26, y = k < 0 ? -70 * (1 - u * u) : 7 * Math.exp(-k * 9) * sin(k * 26 + 0.3); o.y = k < 0 ? y : 0; o.sit = SIT + (k < 0 ? 0 : y); lk(o, -6); o.mood = "tired"; o.blink = 0; return o; }   // back where he came from
    lk(o, ease(t, [[0, E1 ? -6 : 8], [LS("l17") + 0.4, E1 ? -9 : 9], [c.look19 + 0.02, E1 ? -9 : 9, 0.12], [c.phones, 0]]), t > c.phones ? 7 : 0); o.head += nd + (t > c.phones ? (E1 ? -3 : 3) : 0); o.mood = pick(t, [[0, E1 ? "dry" : "stunned"], [c.phones, "hopeful"]]); if (!E1) o.lean = 3 * pulse(t, LS("l17"), 0.8); return o;
  }
  function kenAt(t) {
    const o = base(t, 2.1); o.talk = say(t, "l2", "l4", "l6", "l7", "l14", "l16", "l20", "cta"); const nd = 1.8 * nod(t, "l2", "l4", "l6", "l7", "l14", "l16", "l20");
    o.head += nd;
    if (t < c.step) { o.x = 206; o.y = -10; lk(o, ease(t, [[0, -8], [LS("l1") + 0.3, -9]]), t < 0.35 ? 3 : 0); o.mood = t < LS("l2") ? "calm" : "warm"; return o; }
    if (t < c.bz) { o.x = lerp(lerp(74, 36, E(c.step - 0.06, c.step + 0.26, t, eo)), K2, E(c.rel3 + 0.06, c.rel3 + 0.6, t, sm3)); { const st = pulse(t, c.step - 0.06, 0.3) - pulse(t, c.rel3 + 0.06, 0.54); o.legL = 11 * st; o.legR = -10 * st; } lk(o, -8); o.mood = "warm"; o.lean = ease(t, [[0, 0], [LS("l6"), -4]]); return o; }
    if (t < c.run) { const q = shot(t).C; o.x = q.x + 540 * (1000 - q.z) / 1000 + 96; o.lean = -6; lk(o, -9, 2); o.bob = 0; o.mood = "calm"; return o; }
    if (t < c.bench2) { o.x = t < c.ret ? 200 : 10; lk(o, -9, t > c.slam ? 1 : 0); o.mood = "warm"; o.blink = inW(t, LE("l7") - 0.36, LE("l7") - 0.26) ? 1 : 0; o.head += -2 + 4 * pulse(t, LS("l7") + 0.02, 0.4); return o; }
    if (t < c.k14) { o.x = KX; o.y = -10; lk(o, ease(t, [[0, -7], [c.l10c, -9]]), 2); o.mood = "warm"; return o; }
    if (t < c.close15) { o.x = lerp(76, 4, E(c.k14 + 0.12, c.k14 + 0.46, t, eo)); o.legL = 9 * pulse(t, c.k14 + 0.1, 0.36); o.legR = -9 * pulse(t, c.k14 + 0.1, 0.36); o.lean = -4; lk(o, -8, 1); o.mood = "warm"; return o; }
    if (t < c.pzE) { o.x = 74; o.lean = -6; lk(o, -9); o.bob = 0; o.mood = "calm"; return o; }
    if (t < c.go) { o.x = -92; lk(o, ease(t, [[0, -8], [LS("l16") + 0.28, 6], [LS("l16") + 0.52, -8]])); o.mood = "warm"; o.lean = 8 * pulse(t, LS("l16") - 0.05, 0.62); o.head += 5 * pulse(t, LS("l16"), 0.55); return o; }
    if (t < c.b17) { o.x = lerp(170, 217, E(c.go - 0.06, c.go + 0.3, t, eo)); o.y = -4; lk(o, ease(t, [[0, -7], [c.at, -8]]), 1); o.mood = "warm"; return o; }   /* round the chair, the cape ready */
    if (t < c.k20) { o.x = 222; o.y = -10; lk(o, -7, 2); o.mood = "warm"; return o; }
    o.s = 1.3; o.x = -100; o.y = 92; lk(o, ease(t, [[0, -4], [LS("l20") + 0.5, 0]]), ease(t, [[0, 6], [LS("l20") + 0.5, 0]])); o.mood = t < LS("l20") + 0.5 ? "calm" : "dry"; o.blink = 0; return o;
  }
  function mirAt(t) {
    const o = base(t, 4.2);
    if (t < c.five) { o.x = CX; o.sit = SIT; o.noLegs = 1; lk(o, ease(t, [[0, -8], [c.step, -7]])); o.mood = pick(t, [[0, "calm"], [LS("l6") + 0.25, "shut"]]); if (t >= c.step && t < c.bz) { o.lean = 9; o.headX = 14; } if (t >= c.ret && t < c.bench2) { o.lean = 13; o.headX = 30; } return o; }   // out of the gap under Kenan's chin
    const up = E(c.rise, c.rise + 0.34, t, eo), q = E(c.rise + 0.24, c.rise + 1.5, t, lin), st = clamp(q * 1.2) * sin(q * PI * 4.4) * (q < 1 ? 1 : 0); o.talk = say(t, "l9"); o.x = lerp(CX, -262, q); o.sit = SIT * (1 - up); o.noLegs = t < c.rise ? 1 : 0; o.legL = 15 * st; o.legR = -15 * st; o.bob = 4 * Math.abs(st); lk(o, ease(t, [[0, 8], [c.rise + 1.1, -6]])); o.mood = "joy"; o.on = t < c.l10c; return o;
  }
  function harAt(t) {
    const o = base(t, 5.3); o.talk = say(t, "l11", "l13", "l15", "l18"); const nd = 2 * nod(t, "l11", "l13", "l18"); o.on = t >= c.har; o.head += nd;
    if (t < c.sh13) { o.x = lerp(-234, -252, E(c.har, c.har + 0.4, t, eo)); lk(o, ease(t, [[0, 6], [c.wave + 0.12, -9]])); o.legL = -8 * (1 - E(c.har, c.har + 0.4, t, eo)); o.legR = 8 * (1 - E(c.har, c.har + 0.4, t, eo)); o.mood = pick(t, [[0, "joy"], [c.wave + 0.15, "stunned"]]); return o; }
    if (hOut(t)) { const b = E(c.out13, c.out13 + 0.46, t, sm3), r = E(c.back14, c.in14, t, sm3), u = b * (1 - r), st = 10 * (pulse(t, c.out13, 0.46) - pulse(t, c.back14, 0.36)); o.s = lerp(1, 0.89, u); o.y = -22 * u; o.x = lerp(lerp(-252, -225, b), TX, r); o.legL = st; o.legR = -st; o.lean = u;
      if (t < c.k14) { o.head += 3 * b; lk(o, ease(t, [[0, 6], [LE("l13") - 0.2, 3]])); o.mood = pick(t, [[0, "nervous"], [LE("l13") - 0.08, "warm"]]); return o; } }
    if (t < c.close15) { lk(o, ease(t, [[0, 3], [LS("l14") + 0.1, 8], [c.near + 0.1, 9]])); o.head += -2; o.mood = pick(t, [[0, "stunned"], [c.back14 + 0.04, "hold"], [c.near, "stunned"]]); if (t > c.near) { o.wide = 1.2; o.pupS = 0.75; o.blink = 0; } return o; }
    if (t < c.pzE) { const p = t >= c.pz; o.x = TX; o.bob = 0; o.head = -4; o.lean = -2; o.blink = p && t >= c.blk && t < c.blkE ? 1 : 0; o.wide = 1.32; o.pupS = 0.62; lk(o, ease(t, [[0, 9], [c.pz, 4, 0.05], [c.pz + 0.16, 10, 0.2]]), p ? -1 : 0); o.turn = 0.1; o.mood = p ? "small" : "terrified"; return o; }
    if (t < c.b17) { const q = E(c.hin, c.at, t, (x) => x * (1.2 - 0.2 * x)), st = 1.5 * sin(q * PI * 3) * (q < 1 ? 1 : 0), dn = E(c.at, c.sitH, t, eo); o.x = lerp(-276, CX, q); o.on = t < c.pzE || t >= c.hin; o.sit = SIT * dn; o.noLegs = dn > 0.02 ? 1 : 0; o.legL = 14 * st; o.legR = -14 * st; o.bob = 4 * Math.abs(st); lk(o, q < 1 ? 8 : -4); o.mood = "warm"; o.blink = 0; if (q === 1) o.legL = o.legR = 0; return o; }
    o.x = CX; o.sit = SIT; o.noLegs = 1; lk(o, t < c.look19 ? -8 : ease(t, [[0, 0], [LS("l20") + 0.9, -9], [LS("l20") + 1.5, 0]])); o.mood = t < c.look19 ? "warm" : "cheer"; return o;
  }
  function girlAt(t) { const o = base(t, 1.1), lf = E(c.glaugh, c.glaugh + 0.12, t, eo), k = t - c.glaugh, w = E(c.ext - 0.1, c.stopX - 0.06, t, eo); o.x = lerp(GX + 70, GX, w); o.s = 0.97; o.blink = 0; lk(o, -9, ease(t, [[0, 0], [c.geyes, -7, 0.1]])); o.turn = -0.4; o.mood = pick(t, [[0, "warm"], [c.stopX - 0.12, "stunned"], [c.geyes + 0.07, "surprised"], [c.glaugh, "roar"]]); o.wide = t > c.geyes ? 1.2 : 1;
    if (w < 1) return gait(o, 0.3 + 0.35 * w, -1, 16 * (1 - w) + 2, 22 * (1 - w));
    const h = lf * Math.abs(sin(k * 15)); o.legL = -3; o.legR = 5; o.bob = 6 * h; o.lean = lf * (4 + 9 * sin(k * 5.2 - 0.5)); o.head = lf * (7 * sin(k * 5.2 - 0.9) - 2 + 3 * h); return o; }

  /* ================= one frame ================= */
  const off = (...ids) => ids.forEach((id) => drawArm(id, [0, 0], [0, 0], 0, { off: 1 })), hide = (...ids) => ids.forEach((i) => setO(i, 0));
  const put = (id, P, r = 0, sx = 1, sy = Math.abs(sx)) => { setO(id, 1); setT(id, `translate(${f1(P[0])} ${f1(P[1])}) rotate(${f1(r)}) scale(${(+sx).toFixed(3)} ${(+sy).toFixed(3)})`); };
  const ARM = 158, arm = (id, st, side, H, o = {}) => drawArm(id, shl(st, side), H, side, { reach: ARM * (st.s || 1), need: 150 * (st.s || 1), sleeve: -0.72, ...o });
  const lapHand = (st, side) => [st.x + (side ? 40 : -40), FY - 432 + SIT + 296 + (st.y || 0)];
  const thick = (id, k) => { const e = byId(id); if (e.__k === k) return; e.__k = k; e.querySelector(".sk").setAttribute("stroke-width", 23 * k); e.querySelector(".sl").setAttribute("stroke-width", 30 * k); e.querySelector(".hd circle").setAttribute("r", 15 * k); };
  /* an arm whose elbow is given (never flips) */
  const armE = (id, S0, El, H, sl = 0.72) => { const e = byId(id); e.setAttribute("opacity", 1); e.querySelector(".sk").setAttribute("d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(El[0])} ${f1(El[1])} L${f1(H[0])} ${f1(H[1])}`); e.querySelector(".sl").setAttribute("d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(lerp(S0[0], El[0], sl))} ${f1(lerp(S0[1], El[1], sl))}`); e.querySelector(".hd").setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])})`); return H; };
  /* an arm by its two angles (0 = down, 90 = straight out, 180 = up; mirrored for the other side): a raised hand always swings OUT and up, the elbow never changes side */
  const armFK = (id, st, side, a1, a2) => { const m = side ? 1 : -1, l = 76 * (st.s || 1), S0 = shl(st, side), r1 = a1 * PI / 180, r2 = a2 * PI / 180, El = [S0[0] + m * l * sin(r1), S0[1] + l * cos(r1)]; return armE(id, S0, El, [El[0] + m * l * sin(r2), El[1] + l * cos(r2)]); };
  const HANG = [16, -7], raise = (id, st, side, u, to) => armFK(id, st, side, lerp(HANG[0], to[0], u), lerp(HANG[1], to[1], u));
  const elbow = (S0, H, need) => { const dx = H[0] - S0[0], dy = H[1] - S0[1], l = Math.hypot(dx, dy) || 1, bend = l < need ? Math.sqrt((need / 2) ** 2 - (l / 2) ** 2) : 6; let nx = dy / l, ny = -dx / l; if (nx < 0) { nx = -nx; ny = -ny; } return [(S0[0] + H[0]) / 2 + nx * bend, (S0[1] + H[1]) / 2 + ny * bend]; };
  /* the hand on the strip. at = the palm on the head (head box), r = against the head's own tilt; q 1 = on the head, 0 = on the lap; El = the elbow while it carries the head */
  const PROP = { at: [139, 103], r: -25, k: 1.26 }, HIDE = { at: [122, 62], r: -8, k: 1.2 };
  function cover(n, st, q, handId, how = HIDE, El0 = null) {
    const P = onHead(st, how.at), a = hrot(st) + how.r, ra = a * PI / 180, ax = [sin(ra), -cos(ra)], wr = [P[0] - ax[0] * 26 * how.k, P[1] - ax[1] * 26 * how.k], Q = lapHand(st, 1), m = [st.x + (n === "dino" ? 96 : 122), FY - 432 + 60 + 226 + (st.y || 0)], S0 = shl(st, 1), v = clamp(q);   // on the way down the hand swings out to the side, clear of the face
    const H = v > 0.999 ? wr : [(1 - v) * (1 - v) * Q[0] + 2 * v * (1 - v) * m[0] + v * v * wr[0], (1 - v) * (1 - v) * Q[1] + 2 * v * (1 - v) * m[1] + v * v * wr[1]];
    const e1 = elbow(S0, H, 156), e = El0 ? [lerp(e1[0], El0[0], v), lerp(e1[1], El0[1], v)] : e1; armE(`${n}1`, S0, e, H);
    if (v > 0.12) { const k = E(0.12, 0.55, v), kk = lerp(0.6, how.k, k), r = lerp(80, a, k), rr = r * PI / 180; put(handId, [H[0] + sin(rr) * 26 * kk, H[1] - cos(rr) * 26 * kk], r, kk); } else hide(handId);
  }
  /* running arms: opposite to the legs, elbows bent */
  const pumpAt = (st, i, k = 1) => { const G = st.gait || { ph: 0, dir: 1 }, m = i ? 1 : -1, th = G.dir * (-4 - 46 * k * cos(2 * PI * (G.ph + i * 0.5))), a2 = th + G.dir * (88 * k + 10); return fk(st, i, m * th, m * a2); };
  const pump = (ids, st, k = 1) => ids.forEach((id, i) => { if (!id) return; const [El, H] = pumpAt(st, i, k); armE(id, shl(st, i), El, H); });
  const fkArm = (id, st, side, a1, a2) => { const [El, H] = fk(st, side, a1, a2); armE(id, shl(st, side), El, H); };
  function legsAt(id, st) { const e = byId(id); if (!st.gait || st.on === false) { setO(id, 0); return; } setO(id, 1); const k = st.s || 1, hy0 = FY + (st.y || 0) + k * (296 - 432 - (st.bob || 0));
    [0, 1].forEach((i) => { const a = legAng(st, i), hx = st.x + k * (i ? 14 : -14), kx = hx + k * 62 * sin(a[0] * PI / 180), ky = hy0 + k * 62 * cos(a[0] * PI / 180), fx = kx + k * 58 * sin(a[1] * PI / 180), fy = ky + k * 58 * cos(a[1] * PI / 180), q = e.querySelector(".g" + i); const p = q.querySelector(".gp"); p.setAttribute("d", `M${f1(hx)} ${f1(hy0 + 4)} L${f1(kx)} ${f1(ky)} L${f1(fx)} ${f1(fy)}`); p.setAttribute("stroke-width", f1((i ? 29 : 31) * k)); q.querySelector(".gf").setAttribute("transform", `translate(${f1(fx)} ${f1(fy + 3 * k)}) rotate(${f1(-a[1] * 0.75)}) scale(${f1(k * 100 * st.gait.dir) / 100} ${k.toFixed(3)})`); });
    e.querySelector(".gs").setAttribute("transform", `translate(${f1(st.x)} ${f1(FY + (st.y || 0) + 2)})`); }
  const hidePose = (st) => { const a = hrot(st) + HIDE.r, ra = a * PI / 180, P = onHead(st, HIDE.at), H = [P[0] - sin(ra) * 26 * HIDE.k, P[1] + cos(ra) * 26 * HIDE.k]; return { a, H, El: elbow(shl(st, 1), H, 156) }; };
  /* the covering hand goes straight up / down past his own shoulder (never out over the neighbour's face): un 0 = on the strip, 1 = down */
  const slide1 = (st, un, armId, hId, to) => { const w0 = hidePose(st), w1 = fk(st, 1, ...to), El = [lerp(w0.El[0], w1[0][0], un), lerp(w0.El[1], w1[0][1], un)], H = [lerp(w0.H[0], w1[1][0], un) + 10 * sin(un * PI), lerp(w0.H[1], w1[1][1], un)]; armE(armId, shl(st, 1), El, H); if (un < 0.5) { const kk = lerp(HIDE.k, 0.6, un * 2), rr = w0.a * PI / 180; put(hId, [H[0] + sin(rr) * 26 * kk, H[1] - cos(rr) * 26 * kk], w0.a, kk); } else hide(hId); };
  function hide1(st, q, armId = "tarik1", hId = "tarikF") {
    const a = hrot(st) + HIDE.r, ra = a * PI / 180, P = onHead(st, HIDE.at), wr = [P[0] - sin(ra) * 26 * HIDE.k, P[1] + cos(ra) * 26 * HIDE.k], S0 = shl(st, 1), Q = st.noLegs ? lapHand(st, 1) : [S0[0] + 12, S0[1] + 116], v = clamp(q);
    const pol = (H, El) => { const an = (d) => { const x = Math.atan2(d[0], d[1]) * 180 / PI; return x < -90 ? x + 360 : x; }, u = [El[0] - S0[0], El[1] - S0[1]], w = [H[0] - El[0], H[1] - El[1]]; return [an(u), Math.hypot(...u), an(w), Math.hypot(...w)]; };
    const A = pol(Q, elbow(S0, Q, st.noLegs ? 156 : 126)), B1 = pol(wr, elbow(S0, wr, 156)), k = A.map((x, i) => lerp(x, B1[i], v)), r1 = k[0] * PI / 180, r2 = k[2] * PI / 180, El = [S0[0] + k[1] * sin(r1), S0[1] + k[1] * cos(r1)], H = [El[0] + k[3] * sin(r2), El[1] + k[3] * cos(r2)];
    armE(armId, S0, El, H); if (v > 0.12) { const g1 = E(0.12, 0.6, v), kk = lerp(0.6, HIDE.k, g1), r = lerp(180 - k[2], a, E(0.5, 1, v)), rr = r * PI / 180; put(hId, [H[0] + sin(rr) * 26 * kk, H[1] - cos(rr) * 26 * kk], r, kk); } else hide(hId);
  }
  /* one arm from pose A to pose B by its angles (both = [elbow, hand]), so it swings and never folds through itself */
  const fk = (st, side, a1, a2) => { const m = side ? 1 : -1, l = 76 * (st.s || 1), S0 = shl(st, side), r1 = a1 * PI / 180, r2 = a2 * PI / 180, El = [S0[0] + m * l * sin(r1), S0[1] + l * cos(r1)]; return [El, [El[0] + m * l * sin(r2), El[1] + l * cos(r2)]]; };
  const elbL = (S0, H, need) => { const e = elbow([-S0[0], S0[1]], [-H[0], H[1]], need); return [-e[0], e[1]]; };   // the elbow out to screen left
  function swing(id, S0, side, A, B, v) { const m = side ? 1 : -1, an = (d) => { const x = Math.atan2(m * d[0], d[1]) * 180 / PI; return x < -90 ? x + 360 : x; }, pol = ([El, H]) => { const u = [El[0] - S0[0], El[1] - S0[1]], w = [H[0] - El[0], H[1] - El[1]]; return [an(u), Math.hypot(...u), an(w), Math.hypot(...w)]; }, a = pol(A), b = pol(B), k = a.map((x, i) => lerp(x, b[i], v)), r1 = k[0] * PI / 180, r2 = k[2] * PI / 180, El = [S0[0] + m * k[1] * sin(r1), S0[1] + k[1] * cos(r1)], H = [El[0] + m * k[3] * sin(r2), El[1] + k[3] * cos(r2)]; armE(id, S0, El, H); return { h: H, a2: k[2] }; }
  function pose(t, C) {
    /* clock, door */
    poseClock("ck", CX, 38, inP(t) ? 1008 : 1020);
    const op = t < c.bench1 ? 78 : t < c.dop3 ? 0 : t < c.rel3 ? 36 * E(c.dop3, c.step + 0.02, t, sm3) : t < c.shut3 ? 36 * (1 - E(c.rel3, c.shut3, t, sm3)) : t < c.dop ? 0 : t < c.dop1 + 0.3 ? 82 * E(c.dop, c.dop1, t, eb) : t < c.slam - 0.16 ? 82 : t < c.slam ? 82 * (1 - E(c.slam - 0.16, c.slam, t, (x) => x * x)) : t < c.slam + 0.5 ? 5 * Math.exp(-(t - c.slam) * 11) * Math.abs(sin((t - c.slam) * 34))
      : hOut(t) ? 78 - 14 * E(c.out13, c.k14, t, sm3) * (1 - E(c.back14, c.in14 + 0.12, t, sm3)) : t < c.five ? 0 : t < c.l10c ? 76 * E(c.five + 0.72, c.five + 0.95, t) : t < c.har ? 0 : t < c.pzE ? 78 : t < c.go + 0.1 ? 0 : 0;
    const DH = doorAt(op, C), HL = leaf(0.95, 462);   // HL = the lower end of the handle, where a hand hangs on it
    /* the strips */
    const bk = clamp((t - c.bz0) / (c.bz1 - c.bz0)); CAST.strip("tarik", t < c.bz0 ? 0 : bk); { const hid = t >= c.bench1 && t < c.down + 0.04; ["tarikO", "tarikX", "tarikB"].forEach((i) => CAST.strip(i, 1)); CAST.strip("edin", hid ? 0 : 1); CAST.strip("dino", hid ? 0 : 1); }   /* under the hand until line 8 */
    /* bench */
    const D = benchAt("dino", t), Ed = benchAt("edin", t), T = tarAt(t), K = kenAt(t), M = mirAt(t), H = harAt(t);
    P2.pose(byId("p_dino"), D); P2.pose(byId("p_edin"), Ed); setT("lapD", `translate(${D.x} ${f1(D.y || 0)})`); setT("lapE", `translate(${seat("edin", t)} ${f1(t < c.five ? Ed.y || 0 : 0)})`); { const b = t - c.sit; setT("benchG", `translate(0 ${f1(b > 0 && b < 0.6 ? 8 * Math.exp(-b * 9) * sin(b * 30) : 0)})`); } setO("lapE", eStand(t) ? 0 : 1); if (t >= c.b17 && t < c.b17 + 0.5) setT("lapE", `translate(${seat("edin", t)} ${f1(Ed.y || 0)})`);
    hide("dinoO0", "dinoO1", "edinO0", "edinO1", "dinoP", "edinP", "tarikO0", "tarikO1", "tarikG", "harisO0", "harisO1", "k2O", "mH");
    const dn = 1 - E(c.down, c.down1, t, e3), wv = t > c.wave && t < LE("l13") - 0.1 ? 1 : 0, w = sin((t - c.wave) * 19), dread = t >= c.k14 && t < c.pzE;
    const hang = (st, side, s = 1) => { const q = shl(st, side); return [q[0] + (side ? 12 : -12) * s, q[1] + 116 * s]; }, HA = { need: 126 };
    const shoo = (n, st, side, dx, dy, ph) => { const m = side ? 1 : -1; const s = shl(st, side), u = E(c.wave, c.wave + 0.16, t, eo), z = [s[0] + m * dx + 13 * sin((t - c.wave) * 19 + ph), s[1] + lerp(80, dy, u) + 5 * cos((t - c.wave) * 19 + ph)], h = arm(`${n}${side}`, st, side, z, { need: 132 }); put(`${n}O${side}`, [h[0], h[1] - 6], m * 22 + 26 * sin((t - c.wave) * 19 + ph + 0.7), -1.45 * m, 1.45); };
    const small = (n, st, side, q) => { const X = st.x + (side ? 30 : -30), z = [lerp(st.x + (side ? 52 : -52), X, q), lerp(574, 500, q)], h = arm(`${n}${side}`, st, side, z, { need: 150 }); put(`${n}P`, [h[0], h[1] - 4], (side ? -6 : 6) + lerp(side ? 70 : -70, 0, q), side ? 1 : -1, 1); };
    for (const [n, st, ph] of [["dino", D, 0], ["edin", Ed, 1.3]]) {
      const ed = n === "edin", up = ed && eStand(t);
      if (wv) { if (up) { const s0 = shl(st, 0); void s0; raise(`${n}0`, st, 0, 0, HANG); const u = E(c.wave, c.wave + 0.2, t, eo), sw = 20 * sin((t - c.wave) * 17 + ph), h = raise(`${n}1`, st, 1, u, [24, 150 + sw]); if (u > 0.25) put(`${n}O1`, h, 180 - lerp(HANG[1], 150 + sw, u), -1.45, 1.45); } else { shoo(n, st, 0, -58, 40, ph); arm(`${n}1`, st, 1, lapHand(st, 1)); } hide(`${n}F`); }
      else if (up && t < c.har + 0.4) { const u = 1 - E(c.har + 0.06, c.har + 0.34, t); raise(`${n}0`, st, 0, 0, HANG); { const sw = 10 * sin((t - c.l10c) * 13), h = raise(`${n}1`, st, 1, u, [146, 172 + sw]); if (u > 0.3) put(`${n}O1`, h, 180 - lerp(HANG[1], 172 + sw, u), -1.35, 1.35); } hide(`${n}F`); }
      else if (up && t < c.go) { raise(`${n}0`, st, 0, 0, HANG); raise(`${n}1`, st, 1, 0, HANG); hide(`${n}F`); }
      else if (up) { const s1 = shl(st, 1), u = 1 - E(c.backE - 0.2, c.backE + 0.06, t), lm = E(c.fall, c.fall + 0.34, t), z = [s1[0] + lerp(66, 30, lm), s1[1] + lerp(26, 66, lm)], q = swing(`${n}1`, s1, 1, fk(st, 1, ...HANG), [[s1[0] + lerp(14, 6, lm), s1[1] + 73], z], u); raise(`${n}0`, st, 0, 0, HANG); if (u > 0.3) put(`${n}O1`, q.h, lerp(76, 142, lm), -1.25, 1.25); hide(`${n}F`); }
      else if (t >= c.phones && t < c.k20) { const q = E(c.phones + (ed ? 0.08 : 0), c.phones + (ed ? 0.4 : 0.32), t, eo); hide(`${n}F`); if (ed) { arm("edin0", st, 0, lapHand(st, 0)); small(n, st, 1, q); } else { arm("dino1", st, 1, lapHand(st, 1)); small(n, st, 0, q); } }
      else { arm(`${n}0`, st, 0, lapHand(st, 0)); if (t < c.five) cover(n, st, dn, `${n}F`, PROP, [st.x + 88, 536 + (st.y || 0)]); else { arm(`${n}1`, st, 1, lapHand(st, 1)); hide(`${n}F`); } }
    }
    /* Tarik */
    P2.pose(byId(tOut(t) ? "tarO" : tFront(t) ? "tarB" : "p_tarik"), T); legsAt(tOut(t) ? "tLO" : tFront(t) ? "tLB" : "tL", T); setO("lapT", tSeat(t) ? 1 : 0); setT("lapT", `translate(${seat("tarik", t)} ${f1(T.y || 0)})`); hide("tarikF");
    const ts0 = shl(T, 0), ts1 = shl(T, 1); ["tarik0", "tarik1"].forEach((i) => thick(i, T.s || 1));
    if (t < c.bench1) { const k = T.s, z0 = [ts0[0] - lerp(26, 13, E(-0.1, 0.4, t, eo)) * k, ts0[1] + 108 * k], z1 = [ts1[0] + 40 * k, ts1[1] + lerp(66, 40, E(0, 0.3, t, eo)) * k]; arm("tarik0", T, 0, z0, { need: 126 * k }); arm("tarik1", T, 1, z1, { need: 132 * k }); put("tarikO1", z1, 58, -k * 1.1, k * 1.1); }
    else if (t < c.step) { const a = E(LS("l3") + 0.12, LS("l3") + 0.36, t), sw = 15 * sin((t - LS("l3")) * 12) * (1 - E(c.hnd3 - 0.05, c.hnd3 + 0.05, t)), v = E(c.hnd3, c.dop3, t, sm3), z = HL, q = swing("tarik0", ts0, 0, fk(T, 0, lerp(HANG[0], 58, a), lerp(HANG[1], 158 + sw, a)), [elbL(ts0, z, 146), z], v); arm("tarik1", T, 1, hang(T, 1), HA); if (v > 0.86) put("tarikG", q.h, 0, 0.95); else if (a > 0.3) put("tarikO0", q.h, -(180 - q.a2), 1.1, 1.1); }   /* "Ma dugo je to" off towards the bench → the same hand on the handle */
    else if (t < c.rel3 + 0.3) { const v = E(c.rel3, c.rel3 + 0.24, t, sm3), z = HL; swing("tarik0", ts0, 0, [elbL(ts0, z, 146), z], fk(T, 0, ...HANG), v); arm("tarik1", T, 1, hang(T, 1), HA); if (v < 0.15) put("tarikG", z, 0, 0.95); }
    else if (t < c.run) { const j = E(c.hal + 0.04, c.slap, t); if (j > 0) { const S0 = ts0; swing("tarik0", S0, 0, fk(T, 0, ...HANG), fk(T, 0, 52, 112), j); } else arm("tarik0", T, 0, hang(T, 0), HA); if (j > 0) hide1(T, j); else arm("tarik1", T, 1, hang(T, 1), HA); }   /* the free arm flies out, the other hand slaps onto the strip */
    else if (t < c.ext) { if (tOut(t)) { off("tarik0", "tarik1"); hide("toF"); pump(["to0", "to1"], T); } else { const v = E(c.dop + 0.07, c.dop + 0.17, t), S0 = ts0, dz = Math.hypot(HL[0] - S0[0], HL[1] - S0[1]), kz = Math.min(1, 150 / dz), z = [S0[0] + (HL[0] - S0[0]) * kz, S0[1] + (HL[1] - S0[1]) * kz]; if (v < 1) { swing("tarik0", S0, 0, [elbL(S0, z, 146), z], pumpAt(T, 0), v); if (v < 0.3) put("tarikG", z, 0, 0.95); pump([null, "tarik1"], T); } else pump(["tarik0", "tarik1"], T); } }
    else if (t < c.ret) { /* on the street: poseOut */ }
    else if (t < c.bench2) { const un = E(c.slam + 0.06, c.slam + 0.24, t), a0 = tOut(t) ? "to0" : "tarik0", a1 = tOut(t) ? "to1" : "tarik1", hF = tOut(t) ? "toF" : "tarikF"; if (tOut(t)) off("tarik0", "tarik1"); else hide("toF");
      if (t < c.slam + 0.05) { const z = HL, near = Math.hypot(z[0] - ts0[0], z[1] - ts0[1]) < 162 && t > c.slam - 0.15; if (near) armE(a0, ts0, elbL(ts0, z, 150), z); else fkArm(a0, T, 0, 34, 62); } else if (t < c.turn7) swing("tarik0", ts0, 0, [elbL(ts0, HL, 150), HL], fk(T, 0, 24, -26), E(c.slam + 0.05, c.slam + 0.2, t)); else pump(["tarik0", null], T, 0.6);
      if (t < c.turn7) { if (un <= 0) hide1(T, 1, a1, hF); else slide1(T, un, "tarik1", "tarikF", [24, -26]); } else pump([null, "tarik1"], T, 0.6); }   /* his hand flings the door shut; then both fists down */
    else if (t < c.five) { const tn = c.sit - 0.17; if (t < tn) pump(["tarik0", "tarik1"], T, 0.6); else { const cr = E(tn, c.sit + 0.1, t) * (1 - E(c.calm + 0.04, c.calm + 0.42, t)), y0 = ts0[1], dy = T.y || 0; [0, 1].forEach((i) => { const m = i ? 1 : -1, S0 = i ? ts1 : ts0, Q = lapHand(T, i), El0 = i ? elbow(S0, Q, 156) : elbL(S0, Q, 156), b2 = (T.sit || 0) - (T.bob || 0) - SIT, El1 = [T.x + m * 74, 500 + b2 + (i ? 0 : 4)], H1 = [T.x - m * 34, (i ? 470 : 486) + b2]; armE(`tarik${i}`, S0, [lerp(El0[0], El1[0], cr), lerp(El0[1], El1[1], cr)], [lerp(Q[0], H1[0], cr), lerp(Q[1], H1[1], cr)]); }); void y0; void dy; } }   /* arms crossed, fuming → they drop with his face */
    else if (wv) { arm("tarik0", T, 0, lapHand(T, 0)); shoo("tarik", T, 1, -34, 38, 2.4); }
    else if (t < c.phones) { arm("tarik0", T, 0, lapHand(T, 0)); hide1(T, 0); }
    phoneT(t, T); 
    /* the lock of hair: off the blade, down in front of him, out of the frame; once */
    { const u = t - (c.bz1 - 0.06); if (u > 0 && t < c.run) { const P = onHead(T, [116, 10]); put("lock", [P[0] + 26 + 90 * u, P[1] - 6 + 900 * u * u], 20 + 260 * u, 1); } else if (bk > 0.12 && bk < 0.94 && t < c.run) { const P = onHead(T, CAST.stripPt(bk)), u2 = clamp((bk - 0.12) / 0.5); put("lock", [P[0] + 14 + 8 * u2, P[1] - 14], 26 + 14 * u2, 0.5 + 0.5 * u2); } else hide("lock"); }
    /* Mirza + the chair + the cape */
    if (inP(t)) P2.pose(byId("mir"), M); else P2.pose(byId("mirF"), M);
    const hs = t >= c.b17; setO("chS", inP(t) || t < c.rise ? 1 : 0); setT("chS", `translate(${CX} 0)`);
    { const off2 = E(c.cape, c.cape + 0.27, t, eo); if (inP(t)) { put("cape", [CX, 0]); } else if (off2 < 1) put("cape", [CX + 238 * off2, 262 * off2], 0, 1 - 0.76 * off2, 1 - 0.46 * off2); else hide("cape"); }
    if (!inP(t) && M.on !== false && t >= c.rise) { const s0 = shl(M, 0), s1 = shl(M, 1), a = E(c.rise + 0.2, c.rise + 0.45, t, eo), z = [s1[0] + lerp(14, 56, a), s1[1] + lerp(110, -84 + 10 * sin(t * 13), a)]; arm("mA0", M, 0, [s0[0] - 16, s0[1] + 108]); arm("mA1", M, 1, z); put("mH", z, 14 + 14 * sin(t * 13), -1, 1); } else off("mA0", "mA1");
    /* Haris */
    P2.pose(byId("har"), H); hide("harG");
    if (hOut(t)) { P2.pose(byId("harO"), H); ["hro0", "hro1"].forEach((i) => thick(i, H.s || 1)); const S0 = shl(H, 0), z = leaf(1.0, 446), v = E(c.sh13 - 0.04, c.out13, t, sm3) * (1 - E(c.back14 - 0.04, c.back14 + 0.18, t, sm3)), q = swing("hro0", S0, 0, fk(H, 0, ...HANG), [elbL(S0, z, 150 * H.s), z], v); armFK("hro1", H, 1, lerp(HANG[0], 7, clamp((1 - H.s) / 0.11)), HANG[1]); if (v > 0.9) put("harG", [z[0] + 2, z[1]], 0, 0.95 * H.s); off("haris0", "haris1"); }
    setO("lapH", H.noLegs && !hs ? 1 : 0); setT("lapH", `translate(${CX} 0)`);
    if (hOut(t)) { /* drawn outside */ } else if (H.on && !hs && t >= c.go) { const sw = H.noLegs ? 0 : (H.legL || 0) * 1.6; if (H.noLegs) { arm("haris0", H, 0, lapHand(H, 0)); arm("haris1", H, 1, lapHand(H, 1)); } else { const h0 = hang(H, 0), h1 = hang(H, 1); arm("haris0", H, 0, [h0[0] + sw, h0[1]], HA); arm("haris1", H, 1, [h1[0] - sw, h1[1]], HA); } }
    else if (H.on && !hs) { const p0 = shl(H, 0), p1 = shl(H, 1), up = E(LS("l15") - 0.02, LS("l15") + 0.14, t, eo) * (1 - E(c.pzE + 0.05, c.pzE + 0.35, t));
      if (t >= c.close15) for (const sd of [0, 1]) { const h = raise(`haris${sd}`, H, sd, up, sd ? [44, 164] : [50, 172]); if (up > 0.25) put(`harisO${sd}`, h, (sd ? 1 : -1) * 8, sd ? -1 : 1, 1); }
      else { const u = 1 - E(c.wave + 0.04, c.wave + 0.28, t), h = raise("haris1", H, 1, u, [56, 166]); raise("haris0", H, 0, 0, HANG); if (u > 0.3) put("harisO1", h, 180 - lerp(HANG[1], 166, u), -1, 1); } } else off("haris0", "haris1");
    /* Kenan + the trimmer, always in his right hand (screen left) */
    const fr = kFront(t), n = fr ? "k2" : "k1", ks = K.s || 1; P2.pose(byId(fr ? "kenF" : "ken"), K); const k0 = shl(K, 0), k1 = shl(K, 1);
    const hold = (P, r, sc = 1) => { const a = r * PI / 180, h = [P[0] - (TIP - 14) * sin(a) * sc * -1 * -1, P[1] + (TIP - 14) * -cos(a) * sc]; return h; };
    /* tip(P, r): the blade's edge is on P, the trimmer points in direction r; the hand sits 46 behind the edge */
    const tip = (P, r, sc = 1) => { const a = r * PI / 180, ax = [sin(a), -cos(a)], o = [P[0] + ax[0] * TIP * sc, P[1] + ax[1] * TIP * sc], h = [o[0] - ax[0] * 20 * sc, o[1] - ax[1] * 20 * sc]; return { o, h, r }; }; void hold;
    let q;
    if (t < c.step || (t >= c.bench2 && t < c.five)) { const cutting = t < LS("l2") - 0.05 || t >= c.bench2;  const P = onHead(M, [128 + 5 * sin(t * 5), 74 + 16 * sin(t * 4.1)]); q = cutting ? tip([P[0] + 2, P[1]], -62) : tip(mv(t, [[0, P], [LS("l2") - 0.05, [K.x - 104, 380], 0.22]]), ease(t, [[0, -62], [LS("l2") - 0.05, -78]])); }
    else if (t < c.bz) { const u = E(LS("l6") + 0.02, LS("l6") + 0.2, t) * (1 - E(LE("l6") - 0.16, LE("l6"), t)), a = (t - LS("l6")) * 12; q = tip(mv(t, [[0, [K.x - 88, 436]], [LS("l6"), [K.x - 92, 384], 0.24]]).map((v, i) => v + 9 * u * (i ? sin(a) : cos(a))), ease(t, [[0, -14], [LS("l6"), -30, 0.24]]) + 12 * u * sin(a)); }
    else if (t < c.run) { const Tb = t < c.hal ? T : tarAt(c.hal - 0.001), P = t < c.bz0 ? mv(t, [[0, [TX + 92, 380]], [c.bz, onHead(T, CAST.stripPt(0)), c.bz0 - c.bz]]) : onHead(Tb, CAST.stripPt(bk)), u = E(c.bz1 - 0.02, c.bz1 + 0.16, t); q = tip([P[0] + 74 * u, P[1] - 4 * u], lerp(-58, -44, bk) - 10 * u); }
    else if (t < c.bench2) q = tip([K.x - 74, 532], -128);   /* held low, by his side */
    else if (t < c.k14) q = tip([K.x - 92, 470], -30);
    else if (t < c.close15) q = tip(mv(t, [[0, [K.x - 112, 404]], [LS("l14") + 0.02, [K.x - 112, 392], 0.4], [c.near + 0.35, onHead(H, [176, 78]), LS("l15") - c.near - 0.35]]), -70);
    else if (t < c.pzE) { const P = onHead(H, [161, 62]), P0 = onHead(H, [176, 62]); q = tip(mv(t, [[0, P0], [LS("l15"), P, 0.42]]), -72); }
    else if (t < c.go) q = tip([K.x - 78, 480], -24);
    else if (t < c.b17) q = tip([K.x - 84, 476], -26);
    else if (t < c.k20) { const P = onHead(H, [140 + 3 * sin(t * 5), 84 + 10 * sin(t * 4.1)]); q = tip([P[0] + 2, P[1]], -62); }
    else q = tip(mv(t, [[0, [K.x - 96, 352]], [LS("l20") + 0.62, [K.x - 104, 398], 0.4]]), ease(t, [[0, -4], [LS("l20") + 0.62, -16, 0.4]]), ks);
    const cutP = !fr, own = fr && !(t >= c.bz && t < c.run) && !(t >= c.k14 && t < c.pzE); if (own) { armE("k2L", k0, t >= c.run && t < c.bench2 ? [k0[0] - 20, k0[1] + 62] : [k0[0] - 22 * ks, k0[1] + 66 * ks], q.h); } else if (fr && t >= c.k14 && t < c.close15) { const u = E(c.near, c.near + 0.4, t), er = elbow([-k0[0], k0[1]], [-q.h[0], q.h[1]], 140); armE("k2L", k0, [lerp(k0[0] - 22, -er[0], u), lerp(k0[1] + 66, er[1], u)], q.h); } else if (cutP && (t < c.step || (t >= c.bench2 && t < c.five) || t >= c.b17)) armE("k1L", k0, [k0[0] - 12, k0[1] + 60], q.h); else drawArm(`${n}L`, k0, q.h, 0, { reach: ARM * ks, sleeve: -0.72, need: (cutP ? 104 : 140) * ks, down: cutP || fr && !(t >= c.bz && t < c.run) && !(t >= c.k14 && t < c.pzE) ? 1 : 0, ...((t >= c.bz && t < c.run) || (t >= c.close15 && t < c.pzE) ? (t < c.run ? { reach: 224, need: 158 } : { reach: 260, need: 196 }) : {}) }); put(fr ? "kT2" : "kT1", q.o, q.r, ks);
    if (fr && t >= c.pzE && t < c.go) { const u = E(c.pzE + 0.06, c.pzE + 0.32, t, eo), z = [k1[0] + lerp(16, 86, u), k1[1] + lerp(110, 46, u)]; arm("k2R", K, 1, z); if (u > 0.2) put("k2O", z, 84, -1.2, 1.2); }
    else if (0) { const u = E(LS(t < c.bz ? "l6" : "l14") + 0.05, LS(t < c.bz ? "l6" : "l14") + 0.25, t, eo), a = t * 11, z = [k1[0] + lerp(16, 46, u) + 7 * u * cos(a), k1[1] + lerp(110, -40, u) + 5 * u * sin(a)]; arm("k2R", K, 1, z); if (u > 0.4) put("k2O", z, -10, -1, 1); }
    else { const cp = t >= c.cape + 0.27 && t < c.l10c, z = cp ? [k1[0] + 22, k1[1] + 84] : [k1[0] + 16 * ks, k1[1] + 110 * ks]; arm(`${n}R`, K, 1, z, { need: 124 * ks }); if (!fr) { if (cp) put("capeK", [z[0] + 2, z[1] + 8]); else hide("capeK"); } }
    if (t >= c.go && t < c.b17) { const y = 417 + 3 * sin(t * 5), hL = [K.x - 86, y], hR = [K.x + 18, y]; armE("k2L", k0, [K.x - 66, y + 34], hL); armE("k2R", k1, [K.x + 66, y + 34], hR); put("capeR", [K.x - 34, y]); hide("kT2", "capeK"); } else hide("capeR");
    /* the arms' thickness follows his size (he stands nearer to us in the last shot) */
    if (fr) ["k2L", "k2R"].forEach((id) => thick(id, ks));
  }
  function poseOut(t) { const T = tarAt(t), G = girlAt(t); P2.pose(byId("tarX"), T); legsAt("tLX", T); CAST.strip("tarikX", 1); P2.pose(byId("girl"), G); legsAt("gL", G);
    const cv = E(c.cover, c.cover + 0.17, t); if (t < c.stopX - 0.07) { pump(["tx0", "tx1"], T); hide("txF"); } else if (t < c.turnX) { const fl = 1 - E(c.stopX + 0.05, c.stopX + 0.32, t), S0 = shl(T, 0); void S0; fkArm("tx0", T, 0, lerp(HANG[0] + 4, 62, fl), lerp(-14, 96, fl)); if (cv > 0) slide1(T, 1 - cv, "tx1", "txF", HANG); else { fkArm("tx1", T, 1, lerp(HANG[0], 26, fl), lerp(HANG[1], 14, fl)); hide("txF"); } } else { pump(["tx0", null], T); hide1(T, 1, "tx1", "txF"); }
    const u = E(c.glaugh + 0.02, c.glaugh + 0.2, t, eo), s0 = shl(G, 0), k = t - c.glaugh; fkArm("gA1", G, 1, lerp(14, 30, u), lerp(-6, -70, u)); { const d = E(c.cover - 0.02, c.cover + 0.22, t), a2 = lerp(-4, 166 + 5 * sin(k * 9), u), pA = fk(G, 0, lerp(14, 44, u), a2), pB = fk(G, 0, 32, -74), El = [lerp(pA[0][0], pB[0][0], d), lerp(pA[0][1], pB[0][1], d)], H = [lerp(pA[1][0], pB[1][0], d), lerp(pA[1][1], pB[1][1], d)]; armE("gA0", s0, El, H); if (u > 0.4 && d < 0.4) put("gP", H, -(180 - a2), 1); else hide("gP"); } }   /* she points at his head, the other hand on her belly */

  /* ================= Tarik's phone (HandPhone.grip + the real booking step) ================= */
  let rig = null; const PS = 0.42;
  function init() {
    const st = document.createElement("style"); st.textContent = AppS.css; document.head.appendChild(st);
    rig = HandPhone.grip({ skin: [S.a, "#DDA67B"] }); const ph = IPhone.create(rig.screenHost, { id: "ptar", time: "17:01", battery: 64, glare: false }); ph.content.innerHTML = AppS.html("ap"); rig.el.style.zIndex = 0; byId("phT").appendChild(rig.el);
  }
  function phoneT(t, T) {
    const on = t >= c.phones && t < c.k20, v = on ? "visible" : "hidden"; if (rig.el.style.visibility !== v) rig.el.style.visibility = v; if (!on) return;
    hide("tarikF"); arm("tarik1", T, 1, lapHand(T, 1));
    /* out of the pocket at its natural size, then up beside his head and towards us: one move, together with the camera */
    const q0 = E(c.phones, c.phones + 0.2, t, eo), q = E(c.rise19, c.up19, t, e3), X = T.x, Wr = [lerp(lerp(X - 60, X - 30, q0), X - 102, q), lerp(lerp(612, 566, q0), 560, q)], r = lerp(lerp(-58, -10, q0), 0, q), a = r * PI / 180, ps = lerp(lerp(0.1, 0.17, q0), PS, q), x = HandPhone.WR[0] * ps, y = HandPhone.WR[1] * ps;
    rig.el.style.transform = `translate(${f1(Wr[0] - (x * cos(a) - y * sin(a)))}px,${f1(Wr[1] - (x * sin(a) + y * cos(a)))}px) rotate(${r.toFixed(2)}deg) scale(${ps.toFixed(4)})`;
    drawArm("tarik0", shl(T, 0), Wr, 0, { need: 150, sleeve: -0.72 }); AppS.pose("ap", t, { sw: c.sweep, tap: c.tap, ok: c.ok });
  }

  /* ================= bubbles: beside the speaker's head; dialogue only ================= */
  const hd = (fn, up = 96) => (t) => { const p = fn(t), q = onHead(p, [80, 106]); return { Zl: 1000, x: q[0], y: q[1] - up * (p.s || 1) }; };
  const heads = { tarik: hd(tarAt), edin: hd((t) => benchAt("edin", t), 104), dino: hd((t) => benchAt("dino", t)), kenan: hd(kenAt), mirza: hd(mirAt), haris: hd(harAt), svi: (t) => { const a = heads.tarik(t), b = heads.edin(t), d = heads.dino(t); return { Zl: 1000, x: (a.x + b.x + d.x) / 3, y: Math.min(a.y, b.y, d.y) }; } };
  const B = (id, who, lines, o = {}) => Object.assign({ who, a: LS(id) - 0.03, b: LE(id) + 0.03, lines, fx: 1 }, o);
  const wd = (id, n) => W.LINES[id].words[n];
  const bubbles = [
    B("l1", "tarik", ["Ima li mjesta?"], { a: -0.3, at: 0.4, b: LS("l2") - 0.03 }), B("l2", "kenan", ["Ima."], { b: c.bench1 }), B("l2", "kenan", ["Poslije njih", "dvojice."], { a: c.bench1, b: c.back1, top: 440, at: c.bench1 }),
    B("l3", "tarik", ["Ma dugo", "je to."], { b: wd("l3", 4) - 0.03 }), B("l3", "tarik", ["Idem kod", "drugog."], { a: wd("l3", 4) - 0.03, b: c.step }), B("l4", "kenan", ["Čekaj."], { b: wd("l4", 1) - 0.03 }), B("l4", "kenan", ["Šta šišaš", "inače?"], { a: wd("l4", 1) - 0.03, b: LS("l5") - 0.03 }),
    B("l5", "tarik", ["Fade."], { b: LS("l6") - 0.03 }), B("l6", "kenan", ["Okreni se", "malo."], { b: c.bz }), B("l6b", "tarik", ["HALO?!"], { a: c.hal, b: c.run, k: 1.62, top: 540 }), B("l7", "kenan", ["Eto. Sjedi."], { b: c.bench2 }), B("l8", "edin", ["I ti krenuo", "kod drugog?"], { b: LE("l8") + 0.2, top: 478 }),
    B("l9", "mirza", ["Hvala,", "majstore!"], { b: c.l10c, at: LS("l9") + 0.4 }), B("l10", "edin", ["Ja sam", "na redu!"], { b: c.har, at: LS("l10") + 0.5 }), B("l11", "haris", ["Dobar dan!"], { a: c.har, b: LS("l12") - 0.03 }), B("l12", "svi", ["Bježi!"], { b: LS("l13") - 0.03, at: LS("l12") + 0.3 }),
    B("l13", "haris", ["Da dođem", "kasnije?"], { b: c.k14, at: LS("l13") + 0.5 }), B("l14", "kenan", ["Čekaj."], { b: wd("l14", 1) - 0.03, at: LS("l14") + 0.6 }), B("l14", "kenan", ["Okreni se", "malo."], { a: wd("l14", 1) - 0.03, b: c.close15 }), B("l15", "haris", ["Zakazao sam!"], { b: c.pz, at: LS("l15") + 0.3 }),
    B("l16", "kenan", ["Izvoli."], { b: c.go }), B("l17", "dino", ["Kako on", "preko reda?"], { a: c.b17, b: c.h18 }), B("l18", "haris", ["Zakazao sam", "u Chairu."], { b: c.look19 }), B("l19", "tarik", ["Ima mjesta", "u šest!"], { b: LE("l19") + 0.1, at: c.up19 + 0.2, cx: 846 }),
    B("l20", "kenan", ["Ima i lakši način"], { a: c.k20, b: wd("l20", 4) - 0.03, at: LS("l20") + 0.5 }), B("l20", "kenan", ["da zadržiš", "klijenta."], { a: wd("l20", 4) - 0.03, b: LE("l20"), at: LS("l20") + 0.6 }),
  ];
  return { sets: [["shop", {}], ["out", {}]], shot, pose: { shop: pose, out: poseOut }, bubbles, heads, sharp: [[0, c.filmEnd]], init };
};
