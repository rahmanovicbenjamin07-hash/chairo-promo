/* episodes/kod-zubara-picture.js: the picture of "Kod zubara" (Z.picture), a pure function of t. All times are cues (episodes/kod-zubara-cues.js).
   ONE SET "ord", left to right: glass door to the waiting room (x DX0 … DX1) | tooth poster | CHAIR (x 0) | tray on its arm (x 172) | shelf with the plaster jaw | window.
   World: floor FY 640. People are placed by their HEAD: headTo(state, [x, y, lean, tilt]). Zubar left of the chair, sestra right of it, čovjek in the door, later behind zubar.
   KENAN hangs on ONE number: u = climbU(t): 0 = he half lies in the chair (hip y SEAT) … 1 = he squats on the headrest (hip y TOPY). kenAt(t) gives hip, lean, bend, both feet, both hands from u; he faces us all the time.
   Paint order: wall, floor | door | čovjek | hose | chair | lamp | zubar, sestra | Kenan: body, legs, lap of the apron, arms | tray | arms of zubar and sestra with what they hold | big phones
   PHONES: the four hand rigs (HandPhone.grip) stand here with a dark screen: PHONE.<who>(t) says where the wrist is; episodes/kod-zubara-phones.js can take over (see the end of this file). */
window.Z.picture = function (W) {
  const { c, LS, LE, E, e3, eo, lin, lerp, clamp, sm, inW, f1, blink, rect, circ, ell, path, line, svgAt, setA, setT, setO, byId, INK, CHROME, CHROME2, zArm, S, cam, mixC, txt } = W;
  const FY = 640, PI = Math.PI, sin = Math.sin, cos = Math.cos, D2R = PI / 180, L = CAST.LOOK, GL = CAST.GLOVE, KS = L.kenan.skin;
  const { g, pulse, ease, pick, mv, sm3, flatHand, backPhone, openHand, fist, pointH, base, say, lk, put } = KIT(W, FY);
  const wd = (id, n) => W.LINES[id].words[n], j = (a) => f1(a[0]) + " " + f1(a[1]), mix = (A, B, q) => [lerp(A[0], B[0], q), lerp(A[1], B[1], q)];
  /* ov = eases in with a soft overshoot · osc = a decaying swing from a on · bell = 0 → 1 → 0 */
  const ov = (x) => { const s = 1.15, u = x - 1; return 1 + (s + 1) * u * u * u + s * u * u; }, sq = (x) => x * x, osc = (t, a, m, fr, d) => (t > a ? m * Math.exp(-(t - a) * d) * sin((t - a) * fr) : 0), bell = (t, a, b) => (t > a && t < b ? sin((t - a) / (b - a) * PI) : 0);
  const easeL = (t, ks, d = 0.067) => ease(t, ks.map((q) => [q[2] != null && q[2] <= 0.02 ? q[0] : q[0] + d, q[1], q[2]]));
  const DX0 = -412, DX1 = -262, SEAT = 554, TOPY = 250, KSC = 1.15, ZSC = 1.15, SSC = 1.08, CSC = 1.2, LEG = 92, TR = [176, 446];

  /* ================= the practice ================= */
  const T1 = "#35A997", T2 = "#27877A", T3 = "#4CC0AD", T4 = "#1F6F65", WALL = "#DCEAF2", TILE = "#BFE0D8", OAK = "#C79A66", OAK2 = "#A67C4C";
  const tiles = (() => { let s = rect(-1100, 306, 2200, 300, "#EEF7F4"); for (let r = 0; r < 5; r++) for (let q = -18; q < 18; q++) s += rect(q * 60 + 2, 309 + r * 58, 56, 54, (q * 5 + r * 3 + 90) % 7 === 0 ? "#AED6CD" : (q * 3 + r * 5 + 90) % 5 === 0 ? "#C9E6DF" : TILE, 4); return s + rect(-1100, 294, 2200, 15, OAK, 3) + rect(-1100, 305, 2200, 4, OAK2); })();
  const floor = (() => { let s = rect(-1100, 598, 2200, 700, "#EADFCB") + rect(-1100, 584, 2200, 18, "#F7F3EA") + rect(-1100, 600, 2200, 5, "rgba(90,70,40,.18)"); for (let i = -16; i <= 16; i++) s += line(`M${i * 78} 602 L${i * 230} 1290`, "#D6C8AE", 3); [636, 688, 762, 870, 1020].forEach((y) => { s += line(`M-1100 ${y} H1100`, "#D6C8AE", 3); }); return s; })();
  /* the big smiling tooth */
  const tooth = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -34 C-16 -50 -50 -44 -50 -10 C-50 14 -40 22 -36 44 C-32 62 -18 62 -15 42 C-13 28 -8 20 0 20 C8 20 13 28 15 42 C18 62 32 62 36 44 C40 22 50 14 50 -10 C50 -44 16 -50 0 -34Z" fill="#FFFFFF"/><path d="M50 -10 C50 -44 30 -46 20 -43 C38 -34 36 -4 26 16 C22 30 28 44 30 54 Q35 50 36 44 C40 22 50 14 50 -10Z" fill="#D9E8F0"/><circle cx="-17" cy="-10" r="5.4" fill="#1E2A36"/><circle cx="15" cy="-10" r="5.4" fill="#1E2A36"/><circle cx="-15.4" cy="-12" r="1.8" fill="#fff"/><circle cx="16.6" cy="-12" r="1.8" fill="#fff"/><path d="M-15 2 Q-1 17 13 2" stroke="#1E2A36" stroke-width="4.6" fill="none" stroke-linecap="round"/><ellipse cx="-28" cy="0" rx="6.5" ry="4.2" fill="#F59C93" opacity=".8"/><ellipse cx="26" cy="0" rx="6.5" ry="4.2" fill="#F59C93" opacity=".8"/></g>`;
  const star = (x, y, r) => `<path d="M${x} ${y - r} Q${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y} Q${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r} Q${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y} Q${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r}Z" fill="#FFF3C4"/>`;
  const poster = rect(-200, 60, 114, 154, OAK, 6) + rect(-193, 67, 100, 140, "#3F9FD0", 3) + rect(-193, 168, 100, 39, "#2F86B5", 0) + tooth(-143, 134, 0.9) + star(-180, 84, 9) + star(-107, 90, 12) + star(-105, 182, 8);
  /* the plaster jaw: pink gums, white teeth, a little open */
  const jaw = (x, y, k) => { const row = (up) => { let s = ""; for (let i = -3; i <= 3; i++) { const w = Math.abs(i) > 1 ? 13 : 12, X = i * 12.4, dy = Math.abs(i) * Math.abs(i) * 0.9; s += rect(X - w / 2 + 0.6, up ? -13 - dy : 3 + dy, w - 1.2, 14, "#FFFDF6", 4); } return s; }; return `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-52 -8 Q-52 -42 0 -42 Q52 -42 52 -8 Q44 -22 0 -12 Q-44 -22 -52 -8Z" fill="#EE8C8C"/><path d="M-52 10 Q-52 44 0 44 Q52 44 52 10 Q44 24 0 14 Q-44 24 -52 10Z" fill="#E57C7E"/>${row(1)}${row(0)}<path d="M-34 -32 Q-14 -38 6 -37" stroke="rgba(255,255,255,.5)" stroke-width="4" fill="none" stroke-linecap="round"/></g>`; };
  const shelf = rect(118, 264, 210, 13, OAK, 4) + rect(136, 277, 9, 20, OAK2) + rect(298, 277, 9, 20, OAK2) + rect(134, 254, 84, 10, "#8FB7C9", 3) + jaw(176, 214, 0.9) + rect(240, 232, 36, 32, "#F2EFE6", 5) + `<path d="M258 234 Q236 214 240 188 Q258 204 258 232 Q262 196 284 186 Q284 214 260 234Z" fill="#4E9A62"/>`;
  const win = rect(330, 0, 210, 250, "#F7F3EA", 6) + rect(342, 12, 186, 226, "#BEE3F5", 3) + `<path d="M342 170 Q390 140 430 168 T528 158 V238 H342Z" fill="#A5D3A6"/>` + rect(430, 12, 9, 226, "#F7F3EA") + path("M356 238 L410 12 h30 L386 238Z", "rgba(255,255,255,.35)") + rect(322, 250, 226, 13, "#EDE6D6", 4);
  const cab = rect(236, 452, 320, 150, "#F6F3EB", 8) + rect(228, 440, 336, 18, OAK, 5) + rect(248, 470, 92, 118, "#E9E4D8", 6) + rect(352, 470, 92, 118, "#E9E4D8", 6) + rect(326, 520, 8, 24, CHROME2, 4) + rect(358, 520, 8, 24, CHROME2, 4);
  /* the waiting room through the door */
  const wait = rect(DX0 - 90, -60, DX1 - DX0 + 180, 700, "#F6DDB0") + rect(DX0 - 90, 566, DX1 - DX0 + 180, 90, "#CDB48E") + rect(DX0 + 82, 70, 60, 78, "#FFFDF6", 3) + rect(DX0 + 88, 76, 48, 66, "#F0A35E", 2) + `<path d="M${DX0 + 88} 124 l18 -22 14 14 10 -10 6 8 v28 h-48Z" fill="#D9703F"/>` + rect(DX0 + 70, 430, 96, 16, "#D9703F", 7) + rect(DX0 + 76, 350, 90, 78, "#E5824F", 10) + rect(DX0 + 80, 446, 9, 122, "#6F757B");
  const wall = `<clipPath id="wc"><path clip-rule="evenodd" d="M-1100 -900 H1100 V600 H-1100Z M${DX0} -40 H${DX1} V600 H${DX0}Z"/></clipPath><g clip-path="url(#wc)">${rect(-1100, -900, 2200, 1500, WALL)}${tiles}${rect(-1100, 584, 2200, 18, "#F7F3EA")}</g>`;
  const frame = `<path d="M${DX0 - 9} 606 V-49 H${DX1 + 9} V606" fill="none" stroke="#FBF9F3" stroke-width="20"/><path d="M${DX0 - 20} 606 V-60 H${DX1 + 20} V606" fill="none" stroke="rgba(60,80,90,.16)" stroke-width="3"/>`;
  /* while he stands IN the doorway, the wall and the left jamb are in front of him: the same drawing again, only a strip of it */
  const jambL = `<clipPath id="wj"><rect x="${DX0 - 160}" y="-62" width="161" height="668"/></clipPath><g clip-path="url(#wj)">${wall.replace('id="wc"', 'id="wc2"').replace("url(#wc)", "url(#wc2)")}${frame}</g>`;
  /* the leaf opens towards us, hinge on the left; glass above, wood below */
  const doorG = (d) => `<path id="${d}F" fill-rule="evenodd" fill="#F3EFE4"/><path id="${d}P" fill="#E2DCCB"/><path id="${d}G" fill="#CFE9F0" opacity=".82"/><path id="${d}R" fill="rgba(255,255,255,.5)"/><path id="${d}H" stroke="${CHROME2}" stroke-width="9" stroke-linecap="round" fill="none"/>`;
  const doorAt = (a, C) => { const q = a * D2R, Wd = DX1 - DX0, P = (u, y) => { const x = DX0 + Wd * u * cos(q), z = Wd * u * sin(q), k = 1000 / (1000 - 0.62 * z); return [C.x + (x - C.x) * k, 330 + (y - 330) * k]; }, quad = (u0, u1, y0, y1) => "M" + [[u0, y0], [u1, y0], [u1, y1], [u0, y1]].map(([u, y]) => j(P(u, y))).join(" L") + "Z";
    for (const d of ["d", "e"]) { setA(d + "F", "d", quad(0, 1, -40, 604) + quad(0.14, 0.86, 0, 300)); setA(d + "G", "d", quad(0.14, 0.86, 0, 300)); setA(d + "P", "d", quad(0.14, 0.86, 344, 566)); setA(d + "R", "d", `M${j(P(0.3, 300))} L${j(P(0.62, 0))} L${j(P(0.76, 0))} L${j(P(0.44, 300))}Z`); setA(d + "H", "d", `M${j(P(0.93, 322))} L${j(P(0.93, 372))}`); } };

  /* ================= the chair: front view, tilted back towards the wall, its leg part comes at us ================= */
  const chairG = ell(0, 640, 176, 24, "rgba(70,60,40,.16)") + rect(-46, 596, 92, 40, CHROME2, 10)
    + rect(-40, 344, 15, 34, CHROME, 3) + rect(25, 344, 15, 34, CHROME, 3)
    + `<path d="M-106 548 C-126 490 -134 440 -126 402 Q-118 356 -70 350 H70 Q118 356 126 402 C134 440 126 490 106 548Z" fill="${T2}"/><path d="M-94 546 C-112 490 -118 444 -111 408 Q-105 368 -64 363 H64 Q105 368 111 408 C118 444 112 490 94 546Z" fill="${T1}"/><path d="M-66 546 C-78 490 -80 440 -74 400 M66 546 C78 490 80 440 74 400" stroke="${T2}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/><path d="M-98 420 Q-98 384 -66 376" stroke="rgba(255,255,255,.35)" stroke-width="7" fill="none" stroke-linecap="round"/>`
    + g("hrG", rect(-96, 262, 192, 106, T2, 42) + rect(-90, 262, 180, 96, T1, 38) + `<path d="M-74 298 Q-70 276 -46 274" stroke="rgba(255,255,255,.4)" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-50 259 Q0 254 50 259 L56 366 Q0 374 -56 366Z" fill="#EAF5F9"/><path d="M-50 259 Q0 254 50 259 L51 272 Q0 267 -51 272Z" fill="#CFE5EE"/><path d="M-20 270 L-24 366 M18 270 L23 366" stroke="#D5E7EE" stroke-width="3"/>`)
    + [-1, 1].map((q) => rect(q * 140 - 9, 520, 18, 60, CHROME2, 6) + rect(q * 140 - 25, 500, 50, 30, T4, 14) + rect(q * 140 - 25, 498, 50, 23, T1, 11.5)).join("")
    + `<path d="M-114 528 Q-114 506 -90 506 H90 Q114 506 114 528 L118 590 H-118Z" fill="${T2}"/>`;
  const legPart = ell(0, 842, 150, 20, "rgba(70,60,40,.2)") + `<path d="M-102 556 Q-100 540 -80 540 H80 Q100 540 102 556 L118 786 Q118 828 78 830 H-78 Q-118 828 -118 786Z" fill="${T2}"/><path d="M-92 556 Q-90 546 -76 546 H76 Q90 546 92 556 L106 778 Q106 812 72 814 H-72 Q-106 812 -106 778Z" fill="${T3}"/><path d="M-60 552 L-70 808 M60 552 L70 808" stroke="${T1}" stroke-width="4" stroke-linecap="round"/><path d="M-103 730 L103 730 L106 778 Q106 812 72 814 H-72 Q-106 812 -106 778Z" fill="rgba(255,255,255,.34)"/>`;

  /* ================= the lamp: ceiling rail → arm → arm → head. The head goes where lampAt says, the elbow is worked out ================= */
  const LA = [250, -300], LL = [215, 215], LW = PI / 0.46;
  const lampHead = g("lmH", `<path d="M-22 -58 H22 L28 -34 H-28Z" fill="${CHROME2}"/>` + rect(80, -8, 28, 15, "#3A4A52", 7) + rect(-108, -8, 28, 15, "#3A4A52", 7) + ell(0, 0, 90, 45, "#F4F7F8") + `<path d="M-90 0 A90 45 0 0 0 90 0 Q86 29 0 45 Q-86 29 -90 0Z" fill="#C9D6DC"/>` + ell(0, 9, 75, 31, "#8FA6B1") + ell(0, 11, 69, 27, "#FFE9A6") + ell(0, 13, 53, 19, "#FFF6D6") + [-39, 0, 39].map((x) => ell(x, 12 + (x ? 0 : 3), 13.5, 9, "#FFFFFF")).join("") + `<path d="M-64 -22 Q-36 -36 0 -37" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round"/>`);
  const lampG = `<path id="lmC" fill="url(#lmG)"/><path id="lm1b" stroke="${CHROME2}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path id="lm1" stroke="#EFF3F4" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle id="lmJ" r="16" fill="#3A4A52"/><circle id="lmN" r="13" fill="#3A4A52"/>` + lampHead;
  const lampDefs = `<defs><linearGradient id="lmG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1B8" stop-opacity=".46"/><stop offset="1" stop-color="#FFF1B8" stop-opacity="0"/></linearGradient></defs>`;
  function lampAt(t) { const q = E(c.lamp - 0.16, c.lamp + 0.14, t, ov) * (1 - E(c.slide + 0.1, c.seat + 0.5, t, sm3)), sw = t > c.lamp && t < c.k13 ? 29 * E(c.lamp, c.lamp + 0.16, t) * Math.exp(-(t - c.lamp) * 1.05) * cos((t - c.quiet - 0.14) * LW - Math.atan(1.05 / LW)) * (1 - E(c.quiet + 0.8, c.quiet + 1.6, t)) : 0, s2 = osc(t, c.seat + 0.3, 5, 6, 1.6);
    /* pushed: the neck N is where he holds on, the head hangs from it to the right */
    const r = -34 * q - sw + s2, a = r * D2R, N = [lerp(26, 146, q) + s2, lerp(82, 26, q)]; return { C: [N[0] - 58 * sin(a), N[1] + 58 * cos(a)], r, q }; }
  const lampPts = (t) => { const l = lampAt(t), a = l.r * D2R, N = [l.C[0] + 58 * sin(a), l.C[1] - 58 * cos(a)], dx = N[0] - LA[0], dy = N[1] - LA[1], d = Math.min(Math.hypot(dx, dy), 428), h = Math.sqrt(Math.max(0, LL[0] ** 2 - d * d / 4)), J = [(LA[0] + N[0]) / 2 - dy / d * h * -1, (LA[1] + N[1]) / 2 + dx / d * h * -1]; return { ...l, N, J }; };
  const lampHold = (t) => { const p = lampPts(t); return mix(p.N, p.J, 0.1); };
  function poseLamp(t) { const p = lampPts(t), a = p.r * D2R; ["lm1", "lm1b"].forEach((k) => setA(k, "d", `M${j(LA)} L${j(p.J)} L${j(p.N)}`)); setA("lmJ", "cx", f1(p.J[0])); setA("lmJ", "cy", f1(p.J[1])); setA("lmN", "cx", f1(p.N[0])); setA("lmN", "cy", f1(p.N[1])); setT("lmH", `translate(${j(p.C)}) rotate(${f1(p.r)})`);
    const e = (x, y) => [p.C[0] + x * cos(a) - y * sin(a), p.C[1] + x * sin(a) + y * cos(a)]; setA("lmC", "d", `M${j(e(-74, 20))} L${j(e(74, 20))} L${j(e(150, 330))} L${j(e(-150, 330))}Z`); }

  /* ================= the tray: round, on its arm; mirror, tweezers, brush, spatula in a stand, a cup; under it the drill hangs in its holder ================= */
  const tool = { mir: `<path d="M0 18 V-34" stroke="#C2CBD1" stroke-width="5.4" stroke-linecap="round"/><circle cx="4" cy="-44" r="11.5" fill="#8E9BA3"/><circle cx="4" cy="-44" r="8.6" fill="#D9F0F8"/>`, twe: `<path d="M-3.4 18 L-1 -44 L4 18" stroke="#AEB9C0" stroke-width="4.6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`, bru: `<path d="M0 18 V-32" stroke="#E5604F" stroke-width="6.6" stroke-linecap="round"/><path d="M-6 -34 h12 v-15 h-12Z" fill="#FFFDF6"/><path d="M-3 -47 v11 M1 -47 v11" stroke="#C9D6DC" stroke-width="1.8"/>`, spa: `<path d="M0 18 V-30" stroke="#3C78B4" stroke-width="6" stroke-linecap="round"/><path d="M-6 -32 Q-7 -54 0 -56 Q7 -54 6 -32Z" fill="#C2CBD1"/>` };
  const trayG = `<g id="trA"><path d="M${TR[0] + 10} ${TR[1] + 14} V600" stroke="${CHROME2}" stroke-width="15" stroke-linecap="round"/><path d="M${TR[0] + 6} ${TR[1] + 14} V600" stroke="#EFF3F4" stroke-width="7" stroke-linecap="round"/>`
    + g("trG", g("drS", `<g transform="translate(-34 34) rotate(8)">${rect(-10, -14, 20, 16, "#3A4A52", 5)}</g>`) + ell(0, 9, 74, 17, "#8E9BA3") + ell(0, 3, 74, 17, "#DCE4E8") + ell(0, 1, 64, 13, "#C3CFD5") + [["mir", -42, -8, -10], ["twe", -24, -11, 3], ["bru", -8, -8, -5], ["spa", 9, -9, 9]].map(([n, x, y, r], i) => `<g transform="translate(${x} ${y}) rotate(${r})"><g id="tl${i}">${tool[n]}</g></g>`).join("") + g("tlN", tool.bru, 'opacity="0"') + `<path d="M-54 -14 H20 L15 8 Q-17 14 -49 8Z" fill="#4F93C6"/><path d="M-54 -14 H20" stroke="#7FBCE6" stroke-width="5" stroke-linecap="round"/>` + `<g id="cup"><path d="M32 -26 H60 L56 6 Q46 10 36 6Z" fill="#FFFFFF"/>${ell(46, -26, 14, 4.4, "#BFE3F1")}<path d="M52 -20 L50 4" stroke="#D5E3E9" stroke-width="5"/></g>`) + "</g>";
  const trX = (t) => (inW(t, c.k4, c.k6) || inW(t, c.tip, c.climb) || t >= c.kcta ? 84 : 0);
  function poseTray(t) { setT("trA", `translate(${trX(t)} 0)`); const a = c.tray, s = osc(t, a, 1, 31, 5.5); setT("trG", `translate(${TR[0]} ${f1(TR[1] - 13 * Math.abs(osc(t, a, 1, 17, 6)))}) rotate(${f1(8 * s)})`); [0, 1, 2, 3].forEach((i) => { const v = t - a - i * 0.012; setT("tl" + i, v > 0 ? `translate(${f1(osc(t, a, 4, 23 + i * 5, 5))} ${f1(-(30 + 11 * (i % 3)) * Math.abs(osc(t, a, 1, 13 + i * 1.7, 5.4)))}) rotate(${f1(osc(t, a, 24 - 9 * (i % 2) * 2, 19 + i * 3, 4.6))})` : ""); }); setT("cup", `translate(0 ${f1(-16 * Math.abs(osc(t, a, 1, 14, 6)))}) rotate(${f1(osc(t, a, 15, 20, 5))} 46 6)`);
    /* line 1: the nurse's instrument: in her hand, then in the stand; a tiny jolt when it lands */
    const on1 = t >= c.arm1 && t < c.in2; setO("tlN", on1 ? 1 : 0); if (on1) { const P = nurse1(t).tool, k = osc(t, c.put1, 1, 34, 11); setT("tlN", `translate(${f1(P[0] - TR[0])} ${f1(P[1] - TR[1])}) rotate(${f1(P[2])})`); setT("trG", `translate(${TR[0]} ${f1(TR[1] + 2.6 * Math.abs(k))}) rotate(${f1(0.9 * k)})`); } }
  /* line 1, the nurse's arm from the right: it comes in over the tray, puts the instrument into the stand (c.put1), goes. H = her hand, tool = the instrument */
  const nurse1 = (t) => { const S1 = [143, 438, -3], a = E(c.arm1, c.put1 - 0.16, t, sm3), d = E(c.put1 - 0.14, c.put1, t, sq), o = E(c.put1 + 0.08, c.put1 + 0.42, t, sm3), T = [lerp(262, S1[0] + 3, a), lerp(372, S1[1] - 38, a) + 38 * d, lerp(16, S1[2], a)]; return { tool: t < c.put1 ? T : S1, H: [T[0] + 1 + 96 * o, T[1] - 22 - 46 * o] }; };
  /* the handpiece: origin = where the fist holds it, tip up. Body, bent neck, a small head with a round bur: never a needle */
  const TIPD = [22, -88], drillBody = `<path d="M-7.5 34 L-9 -30 Q-8 -40 -4.5 -46 L4.5 -46 Q8 -40 9 -30 L7.5 34 Q0 38 -7.5 34Z" fill="#DCE5EA"/><path d="M3 -44 Q8 -38 9 -30 L7.5 34 Q5 36 2 36.4Z" fill="#A9B7C0"/><path d="M-9 -22 H9 M-9 -15 H9 M-9 -8 H9" stroke="#8E9BA3" stroke-width="2.6"/><path d="M0 -44 L10 -70" stroke="#C6D1D7" stroke-width="10.5" stroke-linecap="round"/><circle cx="11.5" cy="-73" r="9.5" fill="#AEBBC3"/><circle cx="10" cy="-75" r="4" fill="#E9F0F3"/><path d="M15 -78 L20 -86" stroke="#E7C266" stroke-width="5" stroke-linecap="round"/>`;
  const drillG = (id, hand) => g(id, `<path d="M0 34 Q2 52 0 66" stroke="#4A5A63" stroke-width="10" stroke-linecap="round" fill="none"/>` + drillBody + `<g id="${id}B"><circle cx="${TIPD[0]}" cy="${TIPD[1]}" r="6" fill="#B9862A"/><circle cx="${TIPD[0] - 1.6}" cy="${TIPD[1] - 1.8}" r="2.4" fill="#FFF3C4"/></g><g id="${id}R" opacity="0"><ellipse cx="${TIPD[0]}" cy="${TIPD[1]}" rx="9.5" ry="9.5" fill="#C9A24A" opacity=".45"/><circle cx="${TIPD[0]}" cy="${TIPD[1]}" r="6.6" fill="#B9862A" opacity=".9"/><path d="M${TIPD[0] - 6} ${TIPD[1] + 1} Q${TIPD[0]} ${TIPD[1] - 6} ${TIPD[0] + 6} ${TIPD[1] - 2}" stroke="#FFF3C4" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M9 -99 A17 17 0 0 1 35 -100 M36 -77 A17 17 0 0 1 24 -70" stroke="#4F7486" stroke-width="3.8" fill="none" stroke-linecap="round"/><path d="M4 -108 A27 27 0 0 1 43 -106" stroke="#4F7486" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".6"/></g>` + (hand || ""), 'opacity="0"');

  /* ================= hands of our own (the others come from lib/kit2d.js) ================= */
  const LN = CAST.GLN, cuff = (x, y, r, w = 34) => `<g transform="translate(${x} ${y}) rotate(${r})">${rect(-w / 2, -5, w, 13, GL, 5)}<path d="M${-w / 2 + 2} 1 H${w / 2 - 2}" stroke="${LN}" stroke-width="2.4" stroke-linecap="round"/></g>`;
  /* ONE hand with the little mirror, two fingertips beside it. Origin = the corner of the mouth; the hand comes from the left (-x), mirror and fingertips point to +x */
  const mirH = (id) => g(id, `<path d="M12 -4 L-66 -2" stroke="#8E9BA3" stroke-width="7" stroke-linecap="round"/><path d="M12 -5 L-66 -3" stroke="#D7DFE4" stroke-width="3" stroke-linecap="round"/>` + ell(20, -4, 14, 12, "#8E9BA3") + ell(20, -4, 10.6, 8.8, "#DDF3FB") + `<path d="M14 -5 L21 -10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`
    + `<rect x="-104" y="-15" width="52" height="46" rx="20" fill="${GL}"/>` + line("M-66 20 Q-40 28 -26 22", GL, 14) + line("M-64 10 Q-30 14 4 9", GL, 14.5) + line("M-70 -6 Q-52 -17 -34 -9", GL, 15) + line("M-72 14 Q-58 2 -38 1", GL, 13.5) + `<path d="M-60 17.6 Q-34 21.6 -6 17 M-58 4.6 Q-40 7.4 -18 4.4 M-62 -1 Q-50 -7 -38 -4 M-54 29 Q-42 31 -34 28" stroke="${LN}" stroke-width="2.2" fill="none" stroke-linecap="round"/>` + `<path d="M-2 5.6 Q3 5.4 5 8" stroke="rgba(255,255,255,.6)" stroke-width="2.6" fill="none" stroke-linecap="round"/>` + cuff(-106, 9, 90, 40), 'opacity="0"');
  /* a fist with the thumb up */
  const thumbH = (id, sk) => g(id, rect(-15, -15, 31, 37, sk, 12) + [0, 1, 2, 3].map((i) => rect(-19 + [2, 0, 1, 4][i], -14 + i * 9.4, 31 - [2, 0, 1, 4][i], 10.4, sk, 5.2) + (i < 3 ? rect(-14, -4.8 + i * 9.4, 22, 1.6, "rgba(0,0,0,.18)") : "")).join("") + `<path d="M5 -4 Q3 -26 4 -41" stroke="${sk}" stroke-width="14" stroke-linecap="round" fill="none"/><path d="M-3.4 -15 Q-4.4 -28 -3.4 -40" stroke="rgba(0,0,0,.16)" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M-2 -13 Q3 -11 9 -13" stroke="rgba(0,0,0,.18)" stroke-width="2.2" fill="none" stroke-linecap="round"/>`, 'opacity="0"');
  /* lying flat, seen from its back: on the belly, on a cheek, on a knee */
  const restHand = (id, sk) => g(id, `<path d="M-23 -12 Q-25 26 -4 30 Q20 30 24 -12Z" fill="${sk}"/>` + [[-17, -56, -1], [-5.8, -65, 0], [5.8, -64, 1], [17, -54, 2]].map(([x, y, r]) => `<rect x="${x - 6.6}" y="${y}" width="13.2" height="${-y + 2}" rx="6.6" fill="${sk}" transform="rotate(${r} ${x} 0)"/>`).join("") + `<path d="M-11.4 -10 L-11.8 -48 M0 -10 V-56 M11.4 -10 L12.2 -46" stroke="rgba(0,0,0,.17)" stroke-width="2.4" stroke-linecap="round"/><rect x="-6" y="-30" width="12" height="36" rx="6" fill="${sk}" transform="translate(-21 8) rotate(-22)"/><path d="M-17 12 Q-18 -2 -25 -14" stroke="rgba(0,0,0,.15)" stroke-width="2.4" fill="none" stroke-linecap="round"/>`, 'opacity="0"');
  /* the open hand of line 1: lib/kit2d.js flatHand, but the lines end at the knuckles (between spread fingers they hang in the air) */
  const palmH = (id, sk) => flatHand(id, sk).replace("M-11.8 -16 L-12.6 -52 M0 -16 V-58 M11.8 -16 L13 -51", "M-11.6 -8 L-12 -20 M0 -10 V-23 M11.6 -8 L12 -20");
  /* a hand that holds on to an edge: origin = the edge; the back of the hand on the left of it, four fingers round it, over the front, pointing right */
  const gripH = (id, sk) => g(id, rect(-24, -16, 30, 37, sk, 12) + [0, 1, 2, 3].map((i) => rect(-9, -19.5 + i * 10.1, 31 - [4, 0, 1, 6][i], 11, sk, 5.5) + (i < 3 ? rect(-5, -9.6 + i * 10.1, 22, 1.7, "rgba(0,0,0,.2)") : "")).join("") + `<path d="M0 -18 V20" stroke="rgba(0,0,0,.13)" stroke-width="2.2" stroke-linecap="round"/>`, 'opacity="0"');
  const twoTools = `<g transform="rotate(-9)">${tool.mir.replace(/V-34/, "V-52").replace(/cy="-44"/g, 'cy="-62"')}</g><g transform="translate(5 0) rotate(13)">${tool.bru.replace(/V-32/, "V-46").replace(/-34 h12/, "-48 h12").replace(/-47 v11/g, "-61 v11")}</g>`;

  /* ================= legs of his own: hip → knee → ankle, a shoe that turns from its front (f 0) to its sole (f 1) ================= */
  const PANT = L.kenan.pants, SOLE = "M-15 30 Q-17 35 0 35 Q17 35 15 30 C14 12 20 2 21.5 -12 C22.5 -30 11 -35 0 -35 C-11 -35 -22.5 -30 -21.5 -12 C-20 2 -14 12 -15 30Z";
  const legG = (id) => g(id, `<path class="lp" fill="none" stroke="${PANT}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/><path class="lh" fill="none" stroke="rgba(255,255,255,.13)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g class="sh"><g class="su"><path d="M-22 0 Q-27 -20 -15 -40 Q0 -47 15 -40 Q27 -20 22 0Z" fill="#D64B3A"/><path d="M15 -40 Q27 -20 22 0 H10 Q18 -20 9 -43Z" fill="rgba(80,10,10,.18)"/><path d="M-9 -38 H9 M-10 -30 H10" stroke="#FFFDF6" stroke-width="3.6" stroke-linecap="round"/><path d="M-23 0 Q-22 -23 0 -23 Q22 -23 23 0Z" fill="#FBF8F0"/></g><g class="ss"><path d="${SOLE}" fill="#D64B3A" transform="scale(1.1 1.07)"/><path d="${SOLE}" fill="#F3EEE2"/><g class="st"><path d="M-14 -20 H14 M-15 -11 H15 M-13 -2 H13 M-11 7 H11" stroke="#C9BFA9" stroke-width="4.2" stroke-linecap="round"/><path d="M-9 19 H9 M-8 27 H8" stroke="#C9BFA9" stroke-width="4.2" stroke-linecap="round"/></g></g></g>`);
  const KNEE = [128, -44]; const parts = {}; const pt = (id, cls) => (parts[id + cls] || (parts[id + cls] = byId(id).querySelector("." + cls)));
  const kneeOf = (h, f, i, LEG) => { const dx = f[0] - h[0], dy = f[1] - h[1], d = Math.min(Math.hypot(dx, dy) || 1, LEG * 1.99), q = Math.sqrt(Math.max(0, LEG * LEG - d * d / 4)), m = i ? 1 : -1; return [(h[0] + f[0]) / 2 + m * dy / d * q, (h[1] + f[1]) / 2 - m * dx / d * q]; };
  function poseLeg(id, h, f, i, len, sq = 0, KN) { const K = sq > 0 ? mix(kneeOf(h, f, i, len), KN, sq) : kneeOf(h, f, i, len), d = `M${j(h)} L${j(K)} L${j(f)}`; pt(id, "lp").setAttribute("d", d); pt(id, "lh").setAttribute("d", `M${j(mix(h, K, 0.25))} L${j(K)} L${j(mix(K, f, 0.7))}`); const v = clamp(f[2]); pt(id, "sh").setAttribute("transform", `translate(${j(f)}) rotate(${f1(f[3] || 0)}) scale(1.06)`);
    const hs = lerp(10, 72, v), yb = lerp(17, 20, v); pt(id, "ss").setAttribute("transform", `translate(0 ${f1(yb - hs / 2)}) scale(1 ${(hs / 70).toFixed(3)})`); pt(id, "su").setAttribute("transform", `translate(0 ${f1(yb - 5)}) scale(1 ${lerp(0.8, 1.2, v).toFixed(3)})`); pt(id, "st").setAttribute("opacity", clamp((v - 0.4) / 0.3).toFixed(2)); return K; }

  /* ================= posing ================= */
  const headTo = (o, [hx, hy, ln, tl]) => { const s = o.s || 1, a = ln * D2R, h = tl * D2R; o.lean = ln; o.head = tl - ln; o.x = hx - s * (130 * sin(a) + 64 * sin(h)); o.y = hy + s * (130 * cos(a) + 64 * cos(h)) - FY + s * 132; o.bob = 0; return o; };
  /* st.pitch < 1 = he bends forward, towards us: the body gets shorter from the hem up, the head keeps its shape (as in hrabar) */
  const onHead = (st, [px, py]) => { const rot = (x, y, cx, cy, d) => { const a = d * D2R, u = x - cx, v = y - cy; return [cx + u * cos(a) - v * sin(a), cy + u * sin(a) + v * cos(a)]; }, s = st.s || 1; let [x, y] = rot(px, py, 80, 170, st.head || 0); x += st.headX || 0; y += (st.headY || 0) + 126 * (1 - (st.pitch || 1)); [x, y] = rot(x, y, 80, 300, st.lean || 0); return [(st.x || 0) + s * (x - 80), FY + (st.y || 0) + s * (y - 432)]; };
  const shl = (st, side) => { const P = W.shoulder(0, FY, st.s || 1, st, side), d = 94 * (1 - (st.pitch || 1)) * (st.s || 1), a = (st.lean || 0) * D2R; return [P[0] - d * sin(a), P[1] + d * cos(a)]; };
  const onBody = (st, [px, py]) => { const s = st.s || 1, a = (st.lean || 0) * D2R, u = px - 80, v = (py - 300) * (st.pitch || 1); return [st.x + s * (u * cos(a) - v * sin(a)), FY + st.y + s * (300 + u * sin(a) + v * cos(a) - 432)]; };
  const bow = (id, st) => { const q = st.pitch || 1; if (Math.abs(q - 1) < 0.001) return; const b = byId(id), U = b.querySelector(".upper"), h = b.querySelector(".head"); U.setAttribute("transform", `${U.getAttribute("transform")} translate(0 300) scale(1 ${q.toFixed(4)}) translate(0 -300)`); h.setAttribute("transform", `translate(0 300) scale(1 ${(1 / q).toFixed(4)}) translate(0 ${f1(126 * (1 - q) - 300)}) ${h.getAttribute("transform")}`); U.__t = h.__t = null; };
  const faceE = (o, x, y = 0, tn) => { lk(o, x, y); if (tn != null) o.turn = tn; return o; };
  /* the look from keys: the eyes first, the head 2 frames later */
  const faceK = (o, t, kx, ky) => { faceE(o, ease(t, kx, 0.12), ky ? ease(t, ky, 0.12) : 0); o.turn = clamp(easeL(t, kx) / 26, -0.6, 0.6); return o; };
  /* calm = 0 in the quiet after the climb: nobody even breathes, only the lamp moves · hop = the whole body leaves the floor for a moment */
  const calm = (t) => (t < c.k11 ? 1 - E(c.stop + 0.1, c.quiet, t) : 1), br = (t, ph) => 0.8 * sin(t * 2.1 + ph) * calm(t), hop = (t, a) => bell(t, a, a + 0.2);
  const wide = (id, a, b, h) => { const e = byId(id); if (e.__w === a) return; e.__w = a; e.querySelector(".sk").setAttribute("stroke-width", a); e.querySelector(".sl").setAttribute("stroke-width", b); e.querySelector(".hd circle").setAttribute("r", h); };
  /* limb: shoulder S0 → hand H, both halves l long, the elbow outward and down, or at o.El; sl = sleeve (1 = to the elbow, 2 = to the wrist). Returns the hand point really drawn */
  function limb(id, S0, H, side, o = {}) {
    const l = o.l || 76, m = side ? 1 : -1; let dx = H[0] - S0[0], dy = H[1] - S0[1], d = Math.hypot(dx, dy) || 1; if (d > l * 1.97) { const q = l * 1.97 / d; H = [S0[0] + dx * q, S0[1] + dy * q]; dx *= q; dy *= q; d = l * 1.97; }
    const h = Math.sqrt(Math.max(0, l * l - d * d / 4)), P = (e) => [(S0[0] + H[0]) / 2 - e * dy / d * h, (S0[1] + H[1]) / 2 + e * dx / d * h], sc = (q) => m * q[0] + 0.5 * q[1], El = o.El || (o.e ? P(o.e) : sc(P(1)) > sc(P(-1)) ? P(1) : P(-1)), sl = o.sl ?? 1.74, e = byId(id);
    e.setAttribute("opacity", 1); e.querySelector(".sk").setAttribute("d", `M${j(S0)} L${j(El)} L${j(H)}`); e.querySelector(".sl").setAttribute("d", sl <= 1 ? `M${j(S0)} L${j(mix(S0, El, sl))}` : `M${j(S0)} L${j(El)} L${j(mix(El, H, sl - 1))}`); e.querySelector(".hd").setAttribute("transform", `translate(${j(H)})`); return H;
  }
  const hide = (...ids) => ids.forEach((id) => setO(id, 0));
  const hang = (S0, side, s, out = 18, dn = 142) => [S0[0] + (side ? 1 : -1) * out * s, S0[1] + dn * s];
  const armP = (id, st, side, H, o = {}) => { const s = st.s || 1; wide(id, 24 * s, 32 * s, 15 * s); return limb(id, shl(st, side), H || hang(shl(st, side), side, s), side, { l: 76 * s, ...o }); };

  /* ================= KENAN: everything from u ================= */
  const push = (x) => 1 - Math.pow(1 - x, 2.3), LAND = c.top + 0.13;
  const CU = [[c.climb + 0.09, 0], [c.lamp + 0.02, 0.35, push], [c.lamp + 0.08, 0.335, sm3], [c.tray + 0.08, 0.69, push], [c.tray + 0.14, 0.675, sm3], [c.top, 1.075, push], [LAND, 1, sq]];
  const crouch = (t) => E(c.climb - 0.01, c.climb + 0.08, t, sm3) * (1 - E(c.climb + 0.09, c.climb + 0.2, t));
  const climbU = (t) => { if (t >= c.slide) return 1 - E(c.slide, c.seat, t, (x) => x * x * (1.7 - 0.7 * x)); let v = 0; for (let i = 1; i < CU.length; i++) if (t >= CU[i - 1][0]) v = lerp(CU[i - 1][1], CU[i][1], E(CU[i - 1][0], CU[i][0], t, CU[i][2])); return v; };
  const sliding = (t) => t >= c.slide;
  /* the feet on the way up: [u, x, y, f (0 = planted, front of the shoe … 1 = the sole to us), turn]: a foot stands on the chair while the hip goes up past it, then kicks out and stands higher */
  const FEET = [
    [[0, -46, 722, 1, -9], [0.1, -62, 652, 0.4, -6], [0.27, -62, 648, 0.25, -6], [0.42, -138, 470, 1, -52], [0.54, -72, 470, 0.3, -8], [0.74, -72, 466, 0.22, -8], [0.87, -108, 372, 1, -34], [1, -84, 262, 0.12, -8]],
    [[0, 46, 722, 1, 9], [0.12, 108, 648, 1, 34], [0.24, 66, 560, 0.3, 6], [0.42, 66, 556, 0.22, 6], [0.57, 146, 372, 1, 56], [0.69, 78, 376, 0.3, 6], [0.88, 78, 372, 0.22, 6], [1, 84, 262, 0.12, 8]]];
  const footUp = (i, u) => { const K = FEET[i]; let k = 0; while (k < K.length - 2 && u > K[k + 1][0]) k++; const A = K[k], B = K[k + 1], q = sm3(clamp((u - A[0]) / (B[0] - A[0]))); return [1, 2, 3, 4].map((n) => lerp(A[n], B[n], q)); };
  /* down again: both legs simply go forward, soles to us */
  const footDn = (i, u) => { const m = i ? 1 : -1, q = 1 - u, a = sm3(clamp(q / 0.45)); return [m * (lerp(84, 46, sm3(q)) - 8 * sin(q * PI)), lerp(262, 722, q) - 20 * sin(q * PI), a, m * (8 + 4 * sin(q * PI))]; };
  /* his head in the chair: [dx, dy, lean, tilt] */
  const KH = [[-1, [0, 0, 0, 0]], [c.evo2, [-3, 2, -1, -3], 0.01], [c.evo2, [-7, 7, -4, -7], 0.36, sm3], [c.in2, [-2, 0, 0, -3], 0.01], [c.open, [0, 3, 0, 0], 0.16], [c.toolIn - 0.06, [2, 4, 0, 4], 0.14], [c.k3 + 0.3, [0, 2, 0, -3], 0.24], [c.k4, [0, 2, 0, 0], 0.01], [c.k5, [4, 4, 1, 4], 0.2], [c.k6, [0, 0, 0, 0], 0.01], [c.k7, [-3, 2, 0, -4], 0.01], [c.k9, [-6, 2, 0, 0], 0.01], [c.drill + 0.14, [-2, -1, 0, 8], 0.2], [c.tip, [4, 4, 1, 2], 0.01], [c.near, [9, 6, 2, 5], 0.16], [c.near + 0.18, [16, 9, 3, 8], 0.34, sm3], [c.k18, [0, 2, 0, 1], 0.01], [c.k18 + 0.16, [0, 6, 0, 5], 0.4, sm3], [c.mir, [0, 8, 0, 8], 0.4, sm3], [c.kcta, [0, 8, 0, -4], 0.01]];
  const WG = c.k4 + 0.14, wag = (t) => sin(clamp((t - WG) / (LE("l4") + 0.06 - WG)) * PI * 4), noX = (t) => (inW(t, c.k6, c.k7) ? sin(clamp((t - c.k6) / (2 * (c.no2 - c.k6))) * PI * 4) * (1 - 0.3 * E(c.no2 + 0.3, c.no2 + 0.5, t)) : 0);
  /* he breathes in when he sits again, and out before "Fad…" */
  const breath = (t) => (t < c.seat ? 0 : E(c.seat, c.k18 + 0.16, t, sm3) - E(c.k18 + 0.2, wd("l18", 0) + 0.45, t, sm3) + 0.42 * sin((t - c.mir) * 2.4) * E(c.mir, c.mir + 0.3, t));
  const shake1 = (t) => { const x = (t - c.nig1 - 0.06) / 0.66; return x > 0 && x < 1 ? sin(x * PI * 3) * (1 - 0.4 * x) : 0; };
  function kenAt(t) {
    const o = base(t, 1.3, {}), u = climbU(t), p = mv(t, KH), k = 1 - u; o.s = KSC; o.u = u; o.noLegs = 1; o.bob = 0;
    const wob = inW(t, c.climb, c.top + 0.2) ? sin(u * PI * 5) * sin(clamp(u) * PI) : 0;
    o.hip = [p[0] * 0.3 * k + 9 * wob, lerp(SEAT, TOPY, u) + osc(t, LAND, 11, 20, 9) + 15 * crouch(t) + osc(t, c.seat, 9, 17, 7)];
    o.lean = p[2] * k + 8 * wob; o.head = (p[3] - p[2]) * k - 13 * wob + 1.1 * sin(t * 1.3) * (t < c.k4 ? 1 : 0); o.pitch = lerp(1, 0.78, sm3(u)) + 0.022 * breath(t) * k; o.headX = p[0] * k; o.headY = p[1] * k + 15 * sm3(u) + 0.5 * br(t, 0);
    /* "Evo, gledaj.": he comes a little towards us, as if telling a secret */
    if (inW(t, c.evo2, c.in2)) { const q = E(c.evo2 - 0.06, c.evo2 + 0.36, t, sm3); o.s = KSC * (1 + 0.05 * q); o.pitch -= 0.05 * q; }
    if (inW(t, c.k4, c.k5)) o.head -= 5 * wag(t);
    if (inW(t, c.k6, c.k7)) { o.wide = 1.16; o.by = -4; const v = noX(t); o.head += 9 * v; o.headX += 5 * v; o.shk = v; }
    o.x = o.hip[0]; o.y = o.hip[1] - FY + o.s * 132;
    o.hips = [-1, 1].map((m) => [o.hip[0] + m * 24, o.hip[1] + 15]); o.feet = [0, 1].map((i) => (sliding(t) ? footDn(i, u) : footUp(i, u)));
    /* the face */
    const f = { a: 0, pull: 0, numb: t >= c.k11 ? 1 : 0, open: 0, joy: 0, shut: 0, by: 0 }; o.face = f; o.wide = 1;
    if (t < c.k11) {
      f.a = ease(t, [[-1, 0], [c.open, 0.92, 0.2], [c.k6, 0.3, 0.01], [c.k7, 0.8, 0.01], [c.k9, 0.82, 0.01], [c.climb, 0.8, 0.01], [c.stop + 0.04, 0.2, 0.26]]); f.pull = E(c.toolIn - 0.08, c.toolIn + 0.04, t) * (t < c.k6 ? 1 : 0);
      [["l4", 0.12, 0.92], ["l10", 0.28, 0.78]].forEach(([id, d, m]) => { if (t > LS(id) && t < LE(id)) f.a = clamp(m - d + d * 2 * Math.abs(sin((t - LS(id)) * 11)), 0, 1.06); });
      if (inW(t, c.k6, c.k7)) { const a = LS("l6"); f.a = ease(t, [[-1, 0.3], [a, 0.08, 0.06], [a + 0.1, 0.95, 0.1], [a + 0.42, 0.06, 0.07], [a + 0.54, 1, 0.08], [a + 0.74, 0.3, 0.16]]); }   /* "Ne-ma!" */
      const open = f.a > 0.02; o.talk = t <= LS("l1") ? 0.62 : say(t, "l1");
      o.mood = pick(t, [[-1, "dryS"], [c.evo2, "dryK"], [c.in2, "calm"], [wd("l2", 3), "hold"], [c.open, "aU"], [c.k3, "aU"], [c.k3 + 0.2, "aS"], [c.k4, "aU"], [c.k5, "aS"], [c.k6, "aS"], [c.k7, "aU"], [c.k9, "aS"], [c.tip, "aU"]]); if (!open && o.mood[0] === "a") o.mood = "calm";
      if (inW(t, wd("l2", 2), c.k4)) o.blink = inW(t, c.k3 + 0.5, c.k3 + 0.58) ? 1 : 0; if (inW(t, wd("l2", 3), c.k6)) o.wide = 1.06;
      if (t >= c.k9) o.wide = 1.12 + 0.14 * E(c.drill + 0.12, c.drill + 0.24, t); if (t >= c.tip) { o.wide = 1.24 + 0.1 * E(c.near, c.climb, t) * (t < c.climb ? 1 : 0); o.by = -5; } if (t >= c.k4) o.blink = 0; if (inW(t, c.near, c.climb)) { o.pupS = 0.86; o.cross = 2.4 * E(c.near, c.near + 0.12, t); }
    } else {
      const s = say(t, "l11", "l13", "l18"); f.open = s > 0 ? clamp(0.25 + 0.75 * s) : 0; f.joy = ease(t, [[-1, 0.15], [c.k13, 0.4, 0.01], [c.k14, 0.55], [c.k16, 0, 0.01], [c.seat, 0.7], [c.k18, 1, 0.2]]); f.by = ease(t, [[-1, -5], [c.k13, -7], [c.k16, -3, 0.01], [c.k18, -2]]); f.shut = t >= c.mir ? 1 : 0; o.mood = f.shut ? "none" : "numbO"; o.blink = 0; if (inW(t, c.k11, c.k14)) o.wide = 1.08;
    }
    /* he talks to US in l1; from then on eyes, hands, body */
    faceK(o, t, [[-1, 0], [c.put1 + 0.03, 7, 0.1], [c.evo2, 0, 0.01], [c.evo2 + 0.26, -6, 0.12], [c.in2, -5.5, 0.01], [wd("l2", 3), -7, 0.12], [c.toolIn, -7], [c.k3 + 0.5, 0, 0.14], [c.k4, 0, 0.01], [c.wag + 0.34, -8, 0.12], [c.k5, -8, 0.01], [c.k6, -3, 0.01], [c.k7, 9, 0.1], [c.k9, -7, 0.01], [c.drill + 0.12, -10, 0.1], [c.tip, -7.5, 0.01], [c.near, -6.6, 0.1], [c.climb, -4, 0.1], [c.stop + 0.12, -6, 0.2], [c.k11, 0, 0.01], [c.k12, -6, 0.01], [c.k13, 0, 0.01], [c.k14, 6, 0.01], [c.k16, 9, 0.01], [c.k17, -9, 0.12], [c.quiet2 + 0.04, 9, 0.12], [c.slide - 0.04, 0, 0.1]], [[-1, 0], [c.put1 + 0.03, 2, 0.1], [c.evo2, 0, 0.01], [c.gled + 0.12, 3, 0.14], [c.in2, -4, 0.01], [wd("l2", 3), 7, 0.12], [c.open, 4], [c.k3 + 0.5, 0], [c.wag + 0.34, -4], [c.k6, 0], [c.k7, -4], [c.k9, 0], [c.drill + 0.12, -4], [c.tip, 3], [c.near, 4.4], [c.climb, 0], [c.stop + 0.12, 6], [c.k11, 0], [c.k12, 8], [c.k13, 0], [c.k14, 7], [c.slide - 0.04, 0]]);
    /* line 1: brows up on "frizer" and as long as the hands are open, a small shake of the head; no blink while the eyes tell something */
    if (t < c.in2) { const v = shake1(t); o.by = -2.5 * pulse(t, wd("l1", 2) - 0.04, 0.4) - 5 * (E(c.nig1, c.nig1 + 0.14, t, sm3) - E(c.put1 - 0.12, c.put1 + 0.06, t, sm3)); o.turn += 0.26 * v; o.headX += 2.4 * v; o.head += 1.4 * v; if (t > c.put1 - 0.1) o.blink = 0; if (t < c.evo2) o.turn = clamp(o.turn, -0.26, 0.26); }
    if (inW(t, c.k7, c.climb)) o.turn = clamp(o.turn, -0.24, 0.24); if (f.a > 0.5) o.turn = clamp(o.turn, -0.2, 0.2); if (f.numb) o.turn = clamp(o.turn, -0.12, 0.12);
    return o;
  }

  /* ================= the others ================= */
  const looksUp = (t) => t >= c.climb + 0.1 && t < c.k14;
  const ZP = [[-1, [-300, 262, 4, 2]], [c.in2 - 0.24, [-300, 262, 4, 2], 0.01], [c.in2 - 0.1, [-124, 230, 13, 8], 0.42, ov], [wd("l2", 4) - 0.05, [-120, 238, 14, 13], 0.24, sm3], [wd("l2", 4) + 0.3, [-122, 232, 13, 8], 0.3, sm3], [c.tool, [-114, 236, 15, 10], 0.3], [c.k3, [-124, 226, 14, 6], 0.01], [c.hair - 0.16, [-128, 232, 9, -11], 0.3, sm3], [c.k4, [-136, 226, 12, 6], 0.01], [c.wag + 0.5, [-130, 234, 14, 13], 0.34, sm3], [c.k5, [-104, 250, 18, 24], 0.24, ov], [c.k6, [-146, 236, 8, -4], 0.2, ov], [c.k7, [-142, 244, 8, 2], 0.01], [c.door, [-40, 262, 4, 0], 0.01], [c.k9, [-134, 258, 3, 1], 0.01], [c.k9 + 0.1, [-136, 274, 4, 10], 0.55, sm3], [c.tip, [-384, 262, 8, 4], 0.01], [c.climb, [-152, 338, 4, 5], 0.01], [c.lamp + 0.02, [-186, 384, -9, -7], 0.22, ov], [c.stop + 0.02, [-132, 372, 2, -4], 0.38], [c.k11, [-142, 330, 2, -4], 0.01], [c.k12, [-150, 350, 2, -5], 0.01], [c.k12 + 0.16, [-142, 350, 5, 5], 0.28, sm3], [c.pocket - 0.06, [-148, 350, 2, -4], 0.26, sm3], [c.k13, [-140, 332, 2, -4], 0.01], [c.k14, [-138, 314, 2, -4], 0.01], [c.sami, [-138, 344, 6, -4], 0.01], [c.k15, [-412, 290, 0, 0], 0.01], [c.ok, [-412, 280, 0, -4], 0.2, ov], [c.k16, [-140, 344, 5, 3], 0.01], [c.quiet2 + 0.02, [-140, 348, 5, 10], 0.3, sm3], [c.slide - 0.2, [-172, 350, 2, 9], 0.34, sm3], [c.k18, [-176, 290, 3, 8], 0.01]];
  function zubAt(t) {
    const o = base(t, 2.7, {}); o.s = ZSC; const p = mv(t, ZP); const jp = hop(t, c.lamp + 0.02); headTo(o, [p[0], p[1] + br(t, 2) - 20 * jp, p[2], p[3]]); o.legL = 13 * jp; o.legR = -13 * jp; o.talk = say(t, "l2", "l3", "l5", "l9", "l12", "l15");
    o.mood = pick(t, [[-1, "warm"], [c.zini, "shockO"], [c.toolIn, "warm"], [c.k3, "curious"], [c.k4, "curious"], [c.wag + 0.56, "think"], [c.k5, "think"], [c.k6, "stunned"], [c.k7, "small"], [c.k9, "sadB"], [c.climb + 0.08, "shockO"], [c.stop, "stunned"], [c.k14, "hold"], [c.sami, "glad"], [c.k15, "calm"], [c.roll, "hold"], [c.ten, "joy"], [c.k16, "warm"]]);
    faceK(o, t, [[-1, 9], [c.zini, 7], [c.k3, 8, 0.01], [c.k6, 8, 0.01], [c.k9, 5, 0.01], [c.climb, 8, 0.01], [c.k15, 9, 0.01], [c.k16, 5, 0.01]], [[-1, 4], [c.toolIn, 6], [c.k3, 1, 0.01], [c.k5, 7, 0.01], [c.k9, 2, 0.01], [c.climb + 0.1, -7], [c.k15, 1, 0.01], [c.k16, 8, 0.01]]);
    if (inW(t, c.k5, c.k6)) o.turn = -0.35; if (inW(t, c.climb, c.k12)) { o.wide = t < c.stop ? 1.16 : 1.06; o.by = -4; } if (inW(t, c.climb, c.k14) || t > LS("l2") - 0.2 && t < c.toolIn || inW(t, c.k9, c.drill)) o.blink = 0; if (t >= c.climb && t < c.stop) o.mouth = 1.4; if (inW(t, c.k9, c.climb)) { o.by = -2 - 4 * E(c.k9 + 0.1, c.k9 + 0.5, t); } return o;
  }
  const SP = [[-1, [174, 250, -4, 4]], [c.k3, [196, 250, -4, 4], 0.01], [c.k4, [262, 262, 0, 4], 0.01], [c.k6, [186, 262, -2, 2], 0.01], [c.k7, [178, 258, -6, 2], 0.01], [c.k7, [126, 226, -17, -9], 0.3, ov], [c.door, [166, 262, -4, 0], 0.01], [c.tip, [280, 262, 0, 0], 0.01], [c.climb, [180, 268, -4, -2], 0.01], [c.lamp + 0.06, [202, 288, 7, 6], 0.22, ov], [c.stop + 0.05, [172, 312, -2, 4], 0.36], [c.k12, [170, 312, -3, 3], 0.01], [c.k14, [162, 302, -3, 3], 0.01], [c.sami, [172, 322, -4, 0], 0.01], [c.k16, [174, 318, -5, -2], 0.01], [c.quiet2 + 0.06, [174, 324, -5, -10], 0.3, sm3], [c.k18, [182, 292, -3, -8], 0.01], [c.kcta, [150, 262, -10, -4], 0.01], [c.kcta, [112, 238, -13, -5], 0.34, ov]];
  function sesAt(t) {
    const o = base(t, 4.1, {}); o.s = SSC; const p = mv(t, SP); const jp = hop(t, c.lamp + 0.07); headTo(o, [p[0], p[1] + br(t, 4) - 17 * jp, p[2], p[3]]); o.legL = 12 * jp; o.legR = -12 * jp; o.talk = say(t, "l7", "l14", "l16", "cta");
    o.mood = pick(t, [[-1, "warm"], [c.k7, "joy"], [c.door, "curious"], [c.climb + 0.04, "shockO"], [c.stop, "stunned"], [c.k12, "think"], [c.k14, "joy"], [c.sami, "glad"], [c.k16, "joy"], [c.k17, "warm"], [c.kcta, "warm"]]);
    faceK(o, t, [[-1, -1], [c.k3, -4, 0.01], [c.k7, -9, 0.01], [c.climb, -8, 0.01], [c.k14, -8, 0.01], [c.sami, -9, 0.01], [c.k16, -5, 0.01], [c.kcta, 0, 0.01]], [[-1, 9], [c.k7, 5, 0.01], [c.climb + 0.1, -7], [c.k14, -5, 0.01], [c.sami, 0, 0.01], [c.k16, 8, 0.01], [c.kcta, 0, 0.01]]);
    if (inW(t, c.climb, c.k12)) { o.blink = 0; o.wide = t < c.stop ? 1.16 : 1.05; } return o;
  }
  const CP = [[-1, [-352, 300, 0, 0]], [c.door, [-372, 292, 2, 0], 0.01], [c.door + 0.17, [-327, 288, 10, 4], 0.3, ov], [c.enter, [-262, 262, 6, 2], 0.42, sm3], [c.k9, [-470, 262, 2, 0], 0.01], [c.climb, [-272, 214, 2, 0], 0.01], [c.lamp + 0.1, [-292, 210, -8, -6], 0.24, ov], [c.stop + 0.06, [-268, 213, 2, -3], 0.36], [c.k12, [-298, 213, 2, -3], 0.01], [c.k13, [-244, 222, 2, -3], 0.01], [c.sami, [-260, 220, 0, -3], 0.01], [c.k15, [-800, 262, 0, 0], 0.01], [c.k16, [-262, 218, 0, 1], 0.01], [c.quiet2 + 0.1, [-263, 222, 0, 8], 0.3, sm3]];
  const doorFront = (t) => inW(t, c.door - 0.04, c.enter + 0.2);
  const covOn = (t) => inW(t, c.door - 0.04, c.kcta);
  function covAt(t) {
    const o = base(t, 5.6, {}); o.s = CSC; const p = mv(t, CP); const jp = hop(t, c.lamp + 0.13); headTo(o, [p[0], p[1] + br(t, 5) - 15 * jp, p[2], p[3]]); o.legL = 11 * jp; o.legR = -11 * jp; o.talk = say(t, "l8", "l17");
    o.mood = pick(t, [[-1, "curious"], [c.k9, "hold"], [c.climb + 0.08, "shockO"], [c.stop, "stunned"], [c.k14, "hold"], [c.k17, "joy"], [c.quiet2, "warm"]]);
    faceK(o, t, [[-1, 9], [c.k16, 4, 0.01]], [[-1, 3], [c.climb + 0.1, -5], [c.k16, 8, 0.01]]); if (inW(t, c.climb, c.k12)) { o.blink = 0; o.wide = t < c.stop ? 1.14 : 1.05; if (t < c.stop) o.mouth = 1.4; }
    if (t > c.enter && t < c.k9) { const ph = (t - c.enter - 0.06) * PI / 0.27 + PI / 2; o.legL = 16 * sin(ph); o.legR = -o.legL; } return o;
  }

  /* ================= the drill in his hand: where, how it is turned, does it run ================= */
  const runs = (t) => inW(t, c.drill, c.stop + 0.3);
  function drillAt(t) {
    if (t < c.k9 || t >= c.k15) return null; const Z0 = zubAt(t), s0 = shl(Z0, 0);
    if (t < c.tip) return { P: [s0[0] - 70, s0[1] - 40 + 2 * sin(t * 3)], r: -4 };
    if (t < c.climb) { /* the TIP is led: at the height of his mouth, left of the face, pointing at the mouth; it stops about 120 px before his cheek, never over his shoulder */
      const q = 0.8 * E(c.tip - 0.02, c.near + 0.02, t, sm3) + 0.2 * E(c.near + 0.02, c.climb - 0.1, t, sm3), T = mix([-204, 406], [-84, 390], q), r = lerp(52, 57, q), k = lerp(1.2, 1.46, q), a = r * D2R; return { P: [T[0] - k * (TIPD[0] * cos(a) - TIPD[1] * sin(a)), T[1] - k * (TIPD[0] * sin(a) + TIPD[1] * cos(a))], r, near: 1, s: k }; }
    const q = E(c.lamp - 0.02, c.lamp + 0.18, t, ov), dn = E(c.stop, c.quiet + 0.2, t, sm3), A = [-240, 476], Bk = [s0[0] - 40, s0[1] - 12], D = [s0[0] - 20, s0[1] + 84]; return { P: mix(mix(A, Bk, q), D, dn), r: lerp(lerp(58, -14, q), -4, dn) };
  }

  /* ================= paint ================= */
  const Zt = 1000, lay = (on, html) => ({ Z: Zt, on, html }), sv = (b) => svgAt(-1100, -900, 2200, 2300, b), box = (id) => `<div id="${id}" style="position:absolute;left:0;top:0"></div>`;
  const WSL = "#E2ECE9", hands = (id, sk, ...more) => restHand(id + "R", sk) + fist(id + "F", sk) + openHand(id + "O", sk) + pointH(id + "P", sk) + more.join("");
  W.SET.ord = () => [
    lay(null, sv(wait)), lay(null, sv(wall + floor + poster + shelf + win + cab + frame)), lay((t) => !doorFront(t), sv(doorG("d"))),
    lay(covOn, P2.el("cov", L.covjek, 0, FY)), lay(covOn, sv(zArm("c0", L.covjek.shirt, L.covjek.skin) + zArm("c1", L.covjek.shirt, L.covjek.skin) + hands("c0", L.covjek.skin) + hands("c1", L.covjek.skin, backPhone("c1B", L.covjek.skin, "#C8574A"), gripH("c1G", L.covjek.skin)))),
    lay(doorFront, sv(jambL + doorG("e"))),
    lay(null, sv(`<path id="hose" stroke="#4A5A63" stroke-width="9" fill="none" stroke-linecap="round"/>` + chairG)), lay(null, sv(legPart)), lay(null, sv(lampDefs + lampG)),
    lay((t) => t >= c.in2, P2.el("zub", L.zubar, 0, FY)), lay((t) => t >= c.in2, P2.el("ses", L.sestra, 0, FY)),
    lay(null, P2.el("ken", CAST.kenan("ken"), 0, FY)), lay(null, sv(legG("kl0") + legG("kl1") + `<path id="lapA" fill="${CAST.AP}"/><path id="lapB" fill="none" stroke="${CAST.AP2}" stroke-width="4" stroke-linecap="round"/>`)),
    lay(null, sv(trayG)),
    lay((t) => t >= c.arm1 && t < c.evo2 || t >= c.in2, sv(zArm("s0", "#E2685B", L.sestra.skin) + zArm("s1", "#E2685B", L.sestra.skin) + g("s0Q", twoTools, 'opacity="0"') + hands("s0", L.sestra.skin) + hands("s1", L.sestra.skin, backPhone("s1B", L.sestra.skin, "#F2C6D0")))),
    lay(null, sv(zArm("k0", L.kenan.shirt, KS) + zArm("k1", L.kenan.shirt, KS) + ["k0", "k1"].map((i) => hands(i, KS, flatHand(i + "H", KS), palmH(i + "U", KS), thumbH(i + "T", KS))).join(""))),
    lay((t) => t >= c.gled - 0.04, sv(zArm("z0", WSL, L.zubar.skin) + zArm("z1", WSL, L.zubar.skin) + mirH("mir") + drillG("dri", rect(-15, -17, 30, 38, GL, 12) + [0, 1, 2, 3].map((i) => rect(-18 + [2, 0, 1, 4][i], -19 + i * 9.8, 35 - [2, 0, 1, 4][i], 10.8, GL, 5.4) + (i < 3 ? rect(-13, -9.4 + i * 9.8, 25, 1.7, LN) : "")).join("") + line("M12 -12 Q14 -26 9 -36", GL, 12.5) + cuff(1, 24, 0, 34)) + g("z0K", `<path id="z0K1" fill="${CAST.Zc.m}"/><path id="z0K2" stroke="${CAST.Zc.l}" stroke-width="5" fill="none" stroke-linecap="round"/>`, 'opacity="0"') + hands("z0", GL) + hands("z1", GL, backPhone("z1B", GL, "#3E6E9E")))),
    lay((t) => t >= c.phone - 0.4, box("phK") + box("phZ") + box("phS") + box("phC")),
  ];

  /* ================= the camera: straight cuts, slow pushes. SH(t0, x, world y at screen y sy, k, { x2, y2, sy2, k2, d }) ================= */
  const SH = (t0, x, y, sy, k, o = {}) => ({ t0, A: cam(x, y + (960 - sy) / k, k), B: cam(o.x2 ?? x, (o.y2 ?? y) + (960 - (o.sy2 ?? sy)) / (o.k2 || k), o.k2 || k), d: o.d });
  const HK = 330, UK = 85;   /* his head in the chair / on top */
  const SHOTS = [
    SH(0, 4, HK, 818, 2.72, { x2: 26, k2: 2.8 }), SH(c.evo2, -30, HK, 880, 3.7, { k2: 3.8 }), SH(c.in2, -20, HK, 1150, 2.42, { k2: 2.52 }), SH(c.k3, -90, HK, 1200, 2.8, { k2: 2.86 }), SH(c.k4, 14, HK, 1010, 3.2, { k2: 3.26 }), SH(c.k5, -44, HK, 1160, 3.3, { k2: 3.4 }), SH(c.k6, 0, HK, 990, 2.62), SH(c.k7, 52, HK, 1160, 2.9, { k2: 2.96 }),
    SH(c.door, -356, 296, 1060, 2.76, { k2: 2.82 }), SH(c.k9, -160, 264, 1010, 3.16, { k2: 3.28 }), SH(c.tip, -52, HK, 940, 2.86, { k2: 2.98 }), SH(c.climb, -60, HK, 1050, 1.86), SH(c.k11, -4, UK, 900, 3.1, { k2: 3.18 }), SH(c.k12, -72, 300, 1090, 1.95, { k2: 1.98 }),
    SH(c.k13, -70, UK, 966, 3, { k2: 3.05 }), SH(c.k14, 118, 302, 1080, 3.0, { k2: 3.06 }), SH(c.sami, -44, 304, 1060, 1.9, { k2: 1.93 }), SH(c.k15, -301, 290, 900, 2.8), SH(c.k16, -46, HK, 1050, 1.88), SH(c.k18, 0, HK, 1010, 2.8, { k2: 2.95 }), SH(c.kcta, 54, HK, 1060, 2.8, { k2: 2.9 }),
  ];
  const shotI = (t) => { let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1].t0) i++; return i; };
  function shot(t) { const i = shotI(t), q = SHOTS[i], end = i < SHOTS.length - 1 ? SHOTS[i + 1].t0 : c.filmEnd; return { s: "ord", C: mixC(q.A, q.B, q.d ? E(q.t0, q.t0 + q.d, t, sm3) : clamp((t - q.t0) / (end - q.t0))), noBlur: true }; }

  /* ================= the big phones: where each wrist is (the arm is drawn right up to it) ================= */
  const PS = 0.55, rigs = {};
  const PHONE = {
    /* at = the wrist, world units; the phone stands up and out from it: its centre = at + s · (∓112, -512) */
    kenan: (t) => { return inW(t, c.k13, c.k15) ? { at: [-126, 200], r: -3, s: 0.36, side: 0 } : null; },
    zubar: (t) => (inW(t, c.k15, c.k16) ? { at: [-285, 604], r: 0, s: PS, side: 1 } : null),
    sestra: () => null,
    covjek: () => null,
  };
  const RIG = { kenan: ["phK", [KS, "#CB9469"], 0], zubar: ["phZ", [GL, "#5FA3D4"], 1], sestra: ["phS", [L.sestra.skin, "#DDB08C"], 0], covjek: ["phC", [L.covjek.skin, "#D3A078"], 0] };
  function init() { for (const n in RIG) { const [h, skin, mirror] = RIG[n], r = HandPhone.grip({ skin, mirror }); r.screenHost.innerHTML = `<div style="position:absolute;inset:0;border-radius:58px;background:#1B1D22;box-shadow:inset 0 0 0 9px #0C0D10, inset 0 0 0 12px #3A3D45"></div>`; r.mirror = mirror; byId(h).appendChild(r.el); rigs[n] = r; } if (window.Z.phones && PX.init) PX.init(); }
  /* puts a rig so that its wrist is at at; returns the wrist */
  function phoneAt(n, p) { const r = rigs[n]; if (!p) { r.el.style.visibility = "hidden"; return null; } const a = p.r * D2R, x = HandPhone.WR[0] * p.s * (r.mirror ? -1 : 1), y = HandPhone.WR[1] * p.s; r.el.style.visibility = "visible"; r.el.style.transform = `translate(${f1(p.at[0] - (x * cos(a) - y * sin(a)))}px,${f1(p.at[1] - (x * sin(a) + y * cos(a)))}px) rotate(${p.r.toFixed(2)}deg) scale(${p.s.toFixed(4)})`; return p.at; }

  /* ================= one frame ================= */
  const off = (id) => hide(id, id + "R", id + "F", id + "O", id + "P");
  function poseKen(t) {
    const K = kenAt(t), u = K.u; P2.pose(byId("ken"), K); bow("ken", K); CAST.face("ken", { ...K.face, fx: (K.faceX || 0) + 20 * (K.turn || 0), fy: K.faceY || 0 });
    /* on top he squats like a frog: the knees point out to both sides, past the body, the thighs foreshortened (KNEE = seen from his hip) */
    const down = sliding(t), fr = down ? 1 : sm(0.8, 0.98, u), kn = [0, 1].map((i) => { const m = i ? 1 : -1, F = [K.hip[0] + m * KNEE[0], K.hip[1] + KNEE[1]]; return poseLeg("kl" + i, K.hips[i], K.feet[i], i, lerp(79, LEG, sm(0, 0.12, u)), fr, down ? mix([(K.hips[i][0] + K.feet[i][0]) / 2 + m * 13, (K.hips[i][1] + K.feet[i][1]) / 2 - 8], F, sm3(u)) : F); });
    /* the lap of the apron lies over both thighs */
    { const hq = sm(0.25, 0.8, u), w = [0, 1].map((i) => onBody(K, [80 + (i ? 1 : -1) * lerp(48, 46, hq), lerp(289, 298, hq)])), e = [0, 1].map((i) => { const m = i ? 1 : -1, h = K.hips[i], v = [kn[i][0] - h[0], kn[i][1] - h[1]], d = Math.hypot(...v) || 1, n = [m * Math.abs(v[1] / d), -m * v[0] / d * Math.sign(v[1] || 1)], P = mix(h, kn[i], 0.62); return mix([P[0] + n[0] * 21, P[1] + n[1] * 21], [K.hip[0] + m * 37 + 5 * sin(u * 30) * (1 - u), K.hip[1] + 88 + 3 * m], hq); }), low = Math.max(e[0][1], e[1][1], K.hip[1] + 14) + lerp(16, 9, hq), mx = (e[0][0] + e[1][0]) / 2, top = onBody(K, [80, 287 + hq]), s0 = mix(mix(w[0], e[0], 0.55), [K.hip[0] - 82, K.hip[1] + 2], hq), s1 = mix(mix(w[1], e[1], 0.55), [K.hip[0] + 82, K.hip[1] + 2], hq), bul = 0;
      setA("lapA", "d", `M${j(w[0])} Q${j(top)} ${j(w[1])} Q${f1(s1[0] + bul)} ${f1(s1[1])} ${j(e[1])} Q${f1(lerp(e[1][0], mx, 0.45))} ${f1(low + 6 * hq)} ${f1(mx)} ${f1(low - 3 * hq)} Q${f1(lerp(e[0][0], mx, 0.45))} ${f1(low - 9 * hq)} ${j(e[0])} Q${f1(s0[0] - bul)} ${f1(s0[1])} ${j(w[0])}Z`);
      setA("lapB", "d", hq > 0.5 ? `M${f1(mx - 17)} ${f1(low - 12)} Q${f1(mx - 21)} ${f1(low - 40)} ${f1(mx - 13)} ${f1(low - 58)} M${f1(mx + 19)} ${f1(low - 8)} Q${f1(mx + 23)} ${f1(low - 34)} ${f1(mx + 15)} ${f1(low - 50)}` : `M${j(mix(e[0], [K.hip[0], low], 0.12))} Q${f1(mx)} ${f1(low - 2)} ${j(mix(e[1], [K.hip[0], low], 0.12))}`); }
    /* the arms */
    ["k0", "k1"].forEach((i) => { off(i); hide(i + "H", i + "U", i + "T"); }); const SLV = { sl: 0.86 }, belly = (i) => onBody(K, i ? [94, 322] : [68, 316]);
    const rest = (i) => { const P = armP("k" + i, K, i, belly(i), { ...SLV, El: [shl(K, i)[0] + (i ? 40 : -40), shl(K, i)[1] + 86] }); put("k" + i + "R", P, i ? -80 : 80, i ? -0.78 : 0.78, 0.78); };
    if (t < c.climb) {
      /* line 1: the thumb goes out once and lands on the comb ("frizer"); both hands open ("nigdje nemaš"), then back on the belly */
      if (t < c.evo2) {
        const q = E(c.nig1, c.nig1 + 0.2, t, ov), dn = E(c.put1 - 0.26, c.put1 - 0.02, t, sm3), J = mv(t, [[-1, [152, 270, -84]], [wd("l1", 0) - 0.04, [170, 258, -70], 0.2, sm3], [wd("l1", 2) - 0.03, [141, 267, -88], 0.12, ov]]), th = q < 0.3;
        [0, 1].forEach((i) => { const m = i ? 1 : -1, S1 = shl(K, i), A = i ? onBody(K, J) : belly(0), O = [m * 107, 498], P = mix(mix(A, O, q), belly(i), dn), op = q * (1 - dn);
          const H = armP("k" + i, K, i, P, { ...SLV, El: [S1[0] + m * lerp(i ? 46 : 40, 42, q), S1[1] + 88 - 2 * (1 - i)] });
          if (op > 0.3) put("k" + i + "U", [H[0], H[1] - 4], m * lerp(0, 68, op), m * -1.04, 1.04); else if (i && th) put("k1T", H, J[2], -1.12, 1.12); else put("k" + i + "R", H, i ? -80 : 80, m * -0.78, 0.78); }); return; }
      if (inW(t, c.k4 - 0.01, c.k6)) { rest(0); const q = E(c.k4 - 0.01, c.k4 + 0.16, t, ov), dn = E(c.k5 + 0.08, c.k5 + 0.4, t, sm3), a = 7 + 23 * wag(t), Q = [139, 440], P = mix(Q, belly(1), Math.max(1 - q, dn)), S1 = shl(K, 1); const H = armP("k1", K, 1, [P[0] + 0.42 * a, P[1]], { ...SLV, El: [S1[0] + 50, S1[1] + 72] }); if (dn < 0.9) put("k1P", [H[0], H[1] - 10], a - 60 * dn, -1.5, 1.5); else put("k1R", H, -80, -0.78, 0.78); return; }
      /* NO: both flat hands cross in front of his chest and fly apart, on c.k6 and on c.no2 */
      if (inW(t, c.k6, c.k7)) { const X = ease(t, [[-1, 34], [c.k6, -25, 0.12], [c.k6 + 0.17, 74, 0.2], [c.no2 - 0.02, -25, 0.14], [c.no2 + 0.17, 78, 0.24]]), dn = E(LE("l6") + 0.02, c.k7, t, sm3); [0, 1].forEach((i) => { const m = i ? 1 : -1, S0 = shl(K, i), P = mix([m * X + 2, 502 + (i ? 9 : -5) - 0.14 * X], belly(i), 0.55 * dn), H = armP("k" + i, K, i, P, { ...SLV, El: [S0[0] + m * 46, S0[1] + 80] }); put("k" + i + "H", [H[0], H[1] - 8], m * lerp(-30, 26, clamp((X + 25) / 100)), m * -1.16, 1.16); }); return; }
      rest(0); rest(1); return;
    }
    if (t < c.k18) {
      /* up: the right hand goes for the lamp's arm and stays there; the left one pushes at the chair's back, flies up, holds on to the headrest */
      const G = lampHold(t), S0 = shl(K, 0), S1 = shl(K, 1), dw = sliding(t), q = dw ? E(0.35, 0.93, u, sm3) : E(c.climb + 0.1, c.lamp, t, sm3), H1 = armP("k1", K, 1, mix(dw ? onBody(K, [122, 292]) : belly(1), G, q).map((v, n) => v + (n ? 0 : (dw ? 12 : 46) * sin(q * PI))), dw ? { ...SLV, El: mix([S1[0] + 36, S1[1] + 84], [S1[0] + 58, S1[1] - 52], sm3(q)) } : { ...SLV, El: mix([S1[0] + 40, S1[1] + 86], [S1[0] + 60, S1[1] - 44], sm3(clamp((q - 0.1) / 0.8))) }); put("k1F", H1, 40, 1.12);
      const ph = K.face.numb && PHONE.kenan(t);
      if (ph) { armP("k0", K, 0, ph.at, { ...SLV, El: [S0[0] - 62, S0[1] + 62] }); return; }
      const KL = [[0, belly(0)[0], belly(0)[1]], [0.12, -106, 488], [0.36, -104, 446], [0.52, -138, 250], [0.68, -98, 312], [0.92, -98, 300], [1, -124, 208]];
      if (sliding(t)) { const B0 = onBody(K, [40, 296]), H0 = armP("k0", K, 0, mix(B0, kn[0], sm(0.3, 1, u)), { ...SLV, El: [S0[0] - lerp(34, 40, u), S0[1] + lerp(84, 60, u)] }); put("k0F", H0, 24, -1.1, 1.1); return; }
      let k = 0; while (k < KL.length - 2 && u > KL[k + 1][0]) k++; const z = sm3(clamp((u - KL[k][0]) / (KL[k + 1][0] - KL[k][0]))), P = [lerp(KL[k][1], KL[k + 1][1], z), lerp(KL[k][2], KL[k + 1][2], z)];
      const pq = E(c.pocket, c.pocket + 0.16, t, sm3) * (1 - E(c.k16 - 0.01, c.k16, t)), PK = onBody(K, [70, 262]), op = inW(t, c.k11, c.k12) ? E(wd("l11", 1) - 0.14, wd("l11", 1) + 0.1, t, ov) : 0, H0 = armP("k0", K, 0, op ? mix(P, [-126, 140], op) : mix(P, PK, pq), { ...SLV, El: [S0[0] - lerp(40, 58, Math.max(pq, op)), S0[1] + lerp(52, 62, u) - 6 * op] }); if (op > 0.3) { put("k0O", H0, -34, 1.24); return; } if (u > 0.4 && u < 0.62) put("k0O", H0, -20, 1.1); else put("k0F", H0, lerp(-12, 24, sm(0.9, 1, u)), -1.1, 1.1); return;
    }
    /* the hands land on the belly: c.k18 + 0.06 and + 0.20 */
    [0, 1].forEach((i) => { const q = E(c.k18 - 0.12 + 0.14 * i, c.k18 + 0.06 + 0.14 * i, t, sq), S0 = shl(K, i), m = i ? 1 : -1, P = armP("k" + i, K, i, mix(onBody(K, i ? [128, 286] : [34, 288]), belly(i), q), { ...SLV, El: [S0[0] + m * 40, S0[1] + 86] }); put("k" + i + "R", P, m * lerp(-38, -80, q), m * -0.78, 0.78); });
  }
  function poseZub(t) {
    if (t < c.gled - 0.04) return; const o = zubAt(t); P2.pose(byId("zub"), o); off("z0"); off("z1"); hide("z0K", "mir", "dri", "z1B"); const SL = { sl: 0.82 }, s0 = shl(o, 0), s1 = shl(o, 1), K = kenAt(t);
    /* the hand with the mirror */
    if (t < c.door) { const f = K.face, M = onHead(K, [72 - 15 * f.pull - 8 * f.a, 154 - 3 * f.pull]), q = E(c.tool, c.toolIn, t, sm3), out = E(c.k6 - 0.02, c.k6 + 0.26, t, eo), A = mix([-206, 486], [-84, 420], E(c.gled, c.in2 + 0.42, t, (x) => x * (2 - x)))   /* one path over the cut at c.in2 */, P = mix(mix(A, M, q), [o.x + 62, 408], out), r = -38 + 10 * (1 - q) - 26 * out; put("mir", P, r, 1); const a = r * D2R, Wq = [P[0] - 104 * cos(a) - 9 * sin(a), P[1] - 104 * sin(a) + 9 * cos(a)]; if (t < c.in2) { wide("z1", 24 * ZSC, 32 * ZSC, 15 * ZSC); limb("z1", [Wq[0] - 130, Wq[1] - 30], Wq, 1, { l: 76 * ZSC, ...SL, El: [Wq[0] - 70, Wq[1] + 44] }); } else armP("z1", o, 1, Wq, { ...SL, El: [Math.min(s1[0] - 22, Wq[0] - 44), Math.max(s1[1] + 74, Wq[1] + 34)] }); setO("z1", 1); }
    else if (t < c.climb || t >= c.stop) { if (inW(t, c.k15, c.k16)) armP("z1", o, 1, PHONE.zubar(t).at, { l: 108, sl: 0.8 }); else if (t >= c.scan && t < c.k15 || t >= c.k16) { const up = t < c.k15, P = up ? [s1[0] + 40, s1[1] - 40 * E(c.scan, c.scan + 0.14, t, ov) + 20] : [o.x + 44, 524], H = armP("z1", o, 1, P, SL); put("z1B", [H[0], H[1] - 14], up ? 8 : -6, 1.5); } else { const H = armP("z1", o, 1, hang(s1, 1, ZSC, 10, 140), SL); put("z1F", H, 180, 1.14); } }
    else { const u = E(c.lamp - 0.02, c.lamp + 0.16, t, ov), H = armP("z1", o, 1, [s1[0] + 22, s1[1] + lerp(80, -38, u)], { ...SL, El: [s1[0] + 40, s1[1] + 56] }); put("z1O", H, 12, 1.24); }
    /* the other hand: at his own hair, later with the drill */
    const D = drillAt(t);
    if (D) { put("dri", D.P, D.r, D.s || 1.16); { const f = Math.round(t * 30) % 2 ? 1 : -1; setT("driR", `translate(${0.9 * f} ${-0.7 * f}) translate(${TIPD[0]} ${TIPD[1]}) scale(${f > 0 ? 1 : 1.07}) translate(${-TIPD[0]} ${-TIPD[1]})`); } setO("driR", runs(t) ? 1 : 0); setO("driB", runs(t) ? 0 : 1); const a = D.r * D2R, Wq = [D.P[0] - 30 * sin(a), D.P[1] + 30 * cos(a)]; armP("z0", o, 0, Wq, { ...SL, El: D.near ? [Wq[0] - 70, Wq[1] + 46] : [s0[0] - 46, s0[1] + 66] }); }
    else if (inW(t, c.hair - 0.2, c.k5)) { /* he takes a lock of his own hair and lifts it: that's how long it is */
      const q = E(c.hair - 0.2, c.hair + 0.06, t, sm3), up = E(c.hair + 0.08, c.hair + 0.42, t, sm3), S = [s0[0], s0[1] - 16 * q], G = mix(onHead(o, [14, 60]), onHead(o, [-8, 34]), up), P = mix(hang(s0, 0, ZSC), G, q).map((v, n) => v - (n ? 0 : 38 * sin(q * PI))), H = limb("z0", S, P, 0, { l: 92 * ZSC / 1.06, ...SL, El: mix([s0[0] - 18, s0[1] + 74], [S[0] - 62, S[1] - 44], q) });
      if (q > 0.9) { const A = onHead(o, [48, 26]), B = onHead(o, [24, 72]), Tp = [H[0] - 17, H[1] + 44], m1 = [(A[0] + H[0]) / 2, Math.min(A[1], H[1]) - 13], m2 = [(B[0] + H[0]) / 2 + 4, (B[1] + H[1]) / 2 - 4]; setO("z0K", 1); setA("z0K1", "d", `M${j(A)} Q${j(m1)} ${f1(H[0] - 2)} ${f1(H[1] - 14)} Q${f1(H[0] - 25)} ${f1(H[1] - 4)} ${j(Tp)} Q${f1(H[0] - 3)} ${f1(H[1] + 22)} ${f1(H[0] + 4)} ${f1(H[1] + 9)} Q${j(m2)} ${j(B)}Z`); const C0 = mix(A, B, 0.4), C1 = mix(A, B, 0.72); setA("z0K2", "d", `M${j(C0)} Q${f1(m1[0])} ${f1(m1[1] + 14)} ${f1(H[0])} ${f1(H[1] - 6)} M${j(C1)} Q${f1(m2[0])} ${f1(m2[1] - 7)} ${f1(H[0] + 6)} ${f1(H[1] + 2)}`); }
      put("z0F", H, 62, -1.14, 1.14); }
    else { const H = armP("z0", o, 0, hang(s0, 0, ZSC), SL); put("z0F", H, 180, -1.14, 1.14); }
  }
  const inWn = (t, a, b) => (t >= a && t < b ? 1 : 0);
  function poseSes(t) {
    if (t >= c.arm1 && t < c.in2) { const H = nurse1(t).H, El = [H[0] + 38, H[1] - 54]; off("s0"); off("s1"); hide("s0Q", "s1B"); wide("s0", 24 * SSC, 32 * SSC, 15 * SSC); limb("s0", [El[0] + 56, El[1] - 62], H, 0, { l: 76 * SSC, El, sl: 0.92 }); put("s0F", H, -8, 1.06); return; }
    if (t < c.in2) return; const o = sesAt(t); P2.pose(byId("ses"), o); off("s0"); off("s1"); hide("s0Q", "s1B"); const SL = { sl: 0.82 }, s0 = shl(o, 0), s1 = shl(o, 1);
    const tools = (P, r) => { const H = armP("s0", o, 0, P, { ...SL, El: [s0[0] - 26, s0[1] + 70] }); put("s0Q", [H[0], H[1] - 6], r, 1.1); put("s0F", H, r, 1.06); };
    if (t < c.k7) { { const b = bell(t, c.in2 + 0.35, c.in2 + 1.25), b2 = bell(t, c.zini, c.toolIn + 0.1); tools([TR[0] - 36 + trX(t) - 6 * b, TR[1] - 26 - 26 * b - 14 * b2], -8 - 10 * b); } const H = armP("s1", o, 1, hang(s1, 1, SSC), SL); put("s1F", H, 180, 1.06); return; }
    if (t < c.climb) { tools([s0[0] + 2, s0[1] + 34 - 12 * pulse(t, wd("l7", 3) - 0.06, 0.4)], -4 + 8 * pulse(t, wd("l7", 3) - 0.06, 0.4)); armP("s1", o, 1, [TR[0] + 44, TR[1] - 4], { ...SL, El: [s1[0] + 40, s1[1] + 60] }); put("s1R", [TR[0] + 44, TR[1] - 6], -24, 0.8); return; }
    if (t < c.stop) { [0, 1].forEach((i) => { const m = i ? 1 : -1, s = i ? s1 : s0, u = E(c.lamp + 0.02, c.lamp + 0.2, t, ov), H = armP("s" + i, o, i, [s[0] + m * 22, s[1] + lerp(80, -34, u)], { ...SL, El: [s[0] + m * 40, s[1] + 56] }); put("s" + i + "O", H, m * 12, m * 1.2, 1.2); }); return; }
    if (inW(t, c.k14, c.scan)) { const q = E(c.k14 + 0.1, c.k14 + 0.34, t, ov), H = armP("s1", o, 1, [s1[0] + 36, s1[1] + lerp(70, -26, q)], { ...SL, El: [s1[0] + 58, s1[1] + 74] }); put("s1P", [H[0], H[1] - 8], 4, -1.24, 1.24); armP("s0", o, 0, hang(s0, 0, SSC), SL); put("s0F", hang(s0, 0, SSC), 180, -1.06, 1.06); return; }
    if (inW(t, c.scan, c.kcta)) { const upq = t < c.k15, P = upq ? [s0[0] - 30, s0[1] - 30] : [o.x - 36, 488], H = armP("s0", o, 0, P, SL); put("s1B", [H[0], H[1] - 14], upq ? -8 : 6, -1.42, 1.42); armP("s1", o, 1, hang(s1, 1, SSC), SL); put("s1F", hang(s1, 1, SSC), 180, 1.06); return; }
    if (t >= c.kcta) { const H = armP("s0", o, 0, hang(s0, 0, SSC, 4), SL); put("s0F", H, 180, -1.06, 1.06); const q = E(c.kcta + 0.1, c.kcta + 0.34, t, sm3), dn = E(wd("cta", 4) - 0.1, wd("cta", 4) + 0.12, t, ov), H1 = armP("s1", o, 1, mix(hang(s1, 1, SSC), [s1[0] + 12, s1[1] + 58 + 44 * dn], q), { ...SL, El: [s1[0] + lerp(20, 54, q), s1[1] + lerp(72, 60, q)] }); if (q < 0.4) put("s1F", H1, 180, 1.06); else if (t < wd("cta", 4) - 0.1) put("s1O", H1, 14, 1.2); else put("s1P", [H1[0], H1[1] + 8], 180, 1.3); return; }
    [0, 1].forEach((i) => { const H = armP("s" + i, o, i, null, SL); put("s" + i + "F", H, 180, i ? 1.06 : -1.06, 1.06); });
  }
  function poseCov(t) {
    if (!covOn(t)) return; const o = covAt(t); P2.pose(byId("cov"), o); off("c0"); off("c1"); hide("c1B", "c1G"); const s0 = shl(o, 0), s1 = shl(o, 1), SL = { sl: 1.8 };
    if (t < c.k16) { const P = onHead(o, t < c.k9 ? [32, 172] : [17, 170]), H = armP("c0", o, 0, [P[0] - 6, P[1] + 18], { ...SL, El: [s0[0] - (t < c.k9 ? 16 : 40), s0[1] + 78] }); put("c0R", [H[0] + 3, H[1] - 4], -4, 0.86); } else { const H = armP("c0", o, 0, null, SL); put("c0F", H, 180, -1.14, 1.14); }
    /* in the door his other hand holds on to the frame, low, from the first moment to c.enter; then it lets go and hangs */
    if (t < c.enter + 0.16) { const q = E(c.enter, c.enter + 0.16, t, sm3), ED = [DX1 - 2, 474], H = armP("c1", o, 1, mix([ED[0] - 16, ED[1] + 6], hang(s1, 1, CSC), q), { ...SL, El: [s1[0] + 14, s1[1] + 90] }); if (q < 0.1) put("c1G", ED, 0, 1.14); else put("c1F", H, lerp(70, 180, q), 1.14); }
    else if (t >= c.k16) { const H = armP("c1", o, 1, [-270, 412], { ...SL, El: [s1[0] + 14, s1[1] + 74] }); put("c1B", [H[0], H[1] - 14], -4, 1.5); }
    else if (inW(t, c.scan2, c.k15)) { const H = armP("c1", o, 1, [-176, lerp(420, 208, E(c.scan2 - 0.02, c.scan2 + 0.1, t, ov))], { ...SL, El: [s1[0] + 14, s1[1] + 74] }); put("c1B", [H[0], H[1] - 14], 6, 1.5); }
    else { const H = armP("c1", o, 1, null, SL); put("c1F", H, 180, 1.14); }
  }
  function pose(t, C) {
    doorAt(t < c.door ? 0 : 118 * E(c.door - 0.01, c.door + 0.32, t, ov) * (1 - E(c.enter + 0.08, c.k9 + 0.04, t, sq)), C); poseLamp(t); poseTray(t);
    { const D = drillAt(t); setA("hose", "d", D ? `M${f1(D.P[0] - 74 * sin(D.r * D2R) )} ${f1(D.P[1] + 74 * cos(D.r * D2R))} C${f1(D.P[0] - 40)} 620 -190 700 -60 640 S120 600 ${TR[0] + 8} 560` : `M${TR[0] - 34} ${TR[1] + 40} C120 620 150 640 ${TR[0] + 4} 580`); setO("drS", 1); }
    setT("hrG", `translate(0 ${f1(osc(t, LAND, 7, 22, 8) + osc(t, c.climb + 0.1, 3, 26, 6))})`);
    if (covOn(t)) poseCov(t); poseZub(t); poseSes(t); poseKen(t); for (const n in PHONE) phoneAt(n, PHONE[n](t)); if (PX.pose) PX.pose(t, C);
  }

  /* ================= bubbles: beside the speaker's head ================= */
  const hd = (fn, ax = 80, ay = 106, up = 92) => (t) => { const p = fn(t), q = onHead(p, [ax, ay]); return { Zl: 1000, x: q[0], y: q[1] - up * (p.s || 1) }; };
  const heads = { zubar: hd(zubAt), zubarT: hd(zubAt, 74, 106, 108), zubarR: hd(zubAt, 150, 106, 30), sestra: hd(sesAt), sestraL: hd(sesAt, 20, 106, 40), covjek: hd(covAt), covjekT: hd(covAt, 80, 106, 75), covjekR: hd(covAt, 140, 106, 30), kenan: hd(kenAt), kenanT: hd(kenAt, 80, 106, 89), kenanR: hd(kenAt, 136, 106, 20), kenanL: hd(kenAt, 16, 106, 20) };
  const B = (who, id, lines, cx, top, o = {}) => ({ who, lines, a: LS(id) - 0.02, b: LE(id) + 0.2, cx, top, ...o });
  const bubbles = [
    B("zubar", "l2", ["Sad će ti to", "utrnuti. Zini."], 330, 424, { b: c.k3 }), B("zubarR", "l3", ["…E, ima l' mjesta", "u petak?"], 740, 440, { b: c.k4 - 0.02 }), B("kenanR", "l4", ["A-a."], 880, 640, { b: c.k5 }), B("zubarR", "l5", ["Šta kažeš?"], 800, 440, { b: c.k6 }), B("kenanR", "l6", ["Nema!"], 838, 440, { kk: 1.2, b: c.k7 }),
    B("sestraL", "l7", ["Može i", "moj muž?"], 330, 470, { b: c.door - 0.02 }), B("covjekT", "l8", ["I ja, kad si", "već tu!"], 640, 508, { b: c.k9 - 0.02, tl: 110 }), B("zubar", "l9", ["Znači, nema?"], 640, 430, { b: c.tip - 0.02 }), B("kenanL", "l10", ["IMA!", "IMA!"], 346, 440, { kk: 1.08, tl: 110 }),
    B("kenanL", "l11", ["Fami", "fakažite!"], 230, 430, { b: c.k12 }), B("zubarT", "l12", ["Šta kaže?"], 336, 648, { kk: 0.8, tl: 175 }), B("kenanR", "l13", ["FAIRO!"], 830, 470, { kk: 1.2, b: c.k14 }), B("sestra", "l14", ["Aaa, Chairo!"], 704, 470, { b: c.sami - 0.02, tl: 130 }), B("sestra", "l14", ["Sami", "zakažemo!"], 918, 700, { kk: 0.75, a: c.sami, b: LE("l14") + 0.1 }),
    B("zubar", "l15", ["Petak pun…"], 180, 500, { kk: 0.75, b: wd("l15", 2) - 0.04 }), B("zubar", "l15", ["Subota u", "deset, može!"], 180, 500, { kk: 0.75, a: wd("l15", 2) - 0.02, b: c.k16 }), B("sestra", "l16", ["Muž u", "ponedjeljak!"], 900, 604, { kk: 0.75, b: c.k17 }), B("covjekT", "l17", ["Ja u", "utorak!"], 176, 420, { kk: 0.75, b: c.quiet2 + 0.04 }), B("kenanT", "l18", ["Napokon…"], 560, 570, { b: c.mir - 0.02 }), B("kenanT", "l18", ["Napokon… mir."], 560, 570, { a: c.mir - 0.02, b: c.kcta }),
  ];
  /* a second file can take the phones over: window.Z.phones = (IN) => ({ init(), pose(t, C), PHONE: { kenan, zubar, sestra, covjek }, shots: [SH(…)] }) */
  const PX = window.Z.phones ? window.Z.phones({ W, c, L, FY, SH, PHONE, rigs, phoneAt, RIG, zubAt, sesAt, covAt, kenAt, onHead, shl, armP, put, hide, E, ov, sm3, pulse, ease, mv, pick }) : {};
  if (PX.PHONE) Object.assign(PHONE, PX.PHONE); if (PX.shots) PX.shots.forEach((q) => { const i = SHOTS.findIndex((r) => r.t0 === q.t0); if (i >= 0) SHOTS[i] = q; else SHOTS.push(q); }); SHOTS.sort((a, b) => a.t0 - b.t0);
  return { sets: [["ord", {}]], shot, pose: { ord: pose }, bubbles, heads, sharp: [[0, c.filmEnd]], init };
};
