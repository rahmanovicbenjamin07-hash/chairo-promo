/* episodes/tier-picture.js: Part 2 of episodes/tier.js (browser only): Z.picture.
   One room, Brko Barber. The big mirror behind the chair is the tier list (S A B C D F tape strips, "KLIJENTI" in marker). Kenan stands between
   the tier list and the chair: his viewer-right hand keeps the clipper all film, his free (viewer-left) hand takes the polaroids off the shelf
   under the mirror, slaps them on the rows, and later picks up the phone that lies on that shelf.
   Each tier: the camera pushes INTO the slapped polaroid (engine2d sh.zoom + sh.pip: the clip set is drawn inside the photo's rect, which grows
   to the full frame), the clip plays, then the same move back out. World: feet at y 640 on the Z 1000 plane; shoulders y 414; heads y ~314. */
window.Z.picture = function (W0) {
  /* owner round 3: a new opening (h1, h2) before v2's frame 0. The whole v2 picture below runs UNCHANGED on its own clock τ = t − SHIFT
     (W = W0 with every cue, line time and the length moved back by SHIFT); the opening (t < SHIFT) is drawn by opening() at the end. */
  /* every cue / line time is a whole ms (build r3), so rounding back to the ms gives v2's own numbers bit for bit; τ is rounded to 1e-9 so a
     cue that sits exactly on a frame (e.g. the "D." bubble at 3.80) flips on the same frame as in v2 */
  /* owner round 4: line 7's new take is exactly R4 = 0.2 s (6 frames) shorter, so on the film clock everything after it is 0.2 s earlier.
     The picture keeps v4's clock after it: every cue / line time after line 7's end goes back to its v4 value (+R4), and from the hard cut
     back to the tier list (cue etoOut, the SEAM) the picture runs R4 ahead, so every frame after the seam is v4's frame 6 later (idle sway,
     breathing and camera drift included); before the seam (line 7's bench shot) the clock is the film's. */
  const R4 = 0.2, E7 = W0.LE("l7"), SEAM = W0.c.etoOut, r4 = (v) => (v >= SEAM - 1e-6 ? v + R4 : v);   // r9: from the seam on (was: after line 7's end); line 7b's bench stretch (E7 → SEAM) runs on the film clock
  const SHIFT = W0.c.shift, ms = (v) => Math.round(v * 1000) / 1000, back = (v) => (typeof v === "number" ? ms(r4(v) - SHIFT) : Array.isArray(v) ? v.map(back) : v);
  const TAU = (t) => Math.round((t - SHIFT + (t >= SEAM - 1e-9 ? R4 : 0)) * 1e9) / 1e9;
  const TA = (u) => { const t = u + SHIFT; return t >= SEAM + R4 - 1e-9 ? t - R4 : Math.min(t, SEAM); };   // picture clock → film clock (bubbles)
  const W = Object.assign({}, W0, { c: Object.fromEntries(Object.entries(W0.c).map(([k, v]) => [k, back(v)])), LS: (id) => ms(r4(W0.LS(id)) - SHIFT), LE: (id) => ms(r4(W0.LE(id)) - SHIFT), DUR: ms(r4(W0.DUR) - SHIFT) });
  const { c, LS, LE, E, clamp, lerp, f1, setA, setT, setO, cam, mixC, zArm, drawArm, shoulder, svgAt, rect, circ, ell, path, line, txt, planks, clockG, poseClock, INK, GOLD, CHROME, CHROME2, byId, proj } = W;
  const S = P2.SKIN, LOOK = CAST.LOOK, FY = 640, SIT = 70, s = (i) => LS(`l${i}`), e = (i) => LE(`l${i}`);
  const at = (t, arr) => { let v = arr[0][1]; for (const [a, q] of arr) if (t >= a) v = q; return v; };
  const soft = (x) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x));
  const tw = (t, arr, d = 0.22, f = soft) => { let v = arr[0][1]; for (let i = 1; i < arr.length; i++) { const [a, q, dd] = arr[i]; v = lerp(v, q, E(a, a + (dd || d), t, f)); } return v; };
  const tw2 = (t, arr, d = 0.3) => [tw(t, arr.map(([a, p, dd]) => [a, p[0], dd]), d), tw(t, arr.map(([a, p, dd]) => [a, p[1], dd]), d)];
  const pose = (id, st) => { const el = byId(id); if (el) P2.pose(el, st); };
  const G = (id, body, ex = "") => `<g id="${id}" ${ex}>${body}</g>`;
  const noArms = (id) => { const b = byId(id); if (!b) return; ["armL", "armR", "armsDown"].forEach((a) => { const q = b.querySelector("." + a); if (q) q.setAttribute("opacity", 0); }); };
  const br = (t, p, a = 1.6) => a * Math.sin(t * 2.1 + p), sway = (t, p, a = 1.2) => a * Math.sin(t * 1.3 + p);
  const talk = (t, id, a = 2.2) => (t >= LS(id) && t < LE(id) ? a * Math.sin((t - LS(id)) * 15) : 0);
  const bk = (t, arr) => (arr.some((a) => t >= a && t < a + 0.1) ? 1 : 0);
  const mix2 = (A, B, q) => [lerp(A[0], B[0], q), lerp(A[1], B[1], q)];
  /* r6: drawArm's own elbow (no o.el): bent to the person's outer side, scaled so it passes through a straight arm where it would change side */
  const autoEl = (S0, H, side, need = 118) => { const dx = H[0] - S0[0], dy = H[1] - S0[1], len = Math.hypot(dx, dy) || 1, sg = side ? 1 : -1, bend = len < need ? Math.sqrt(Math.max(0, (need / 2) ** 2 - (len / 2) ** 2)) : 6, nx = dy / len, ny = -dx / len, q = clamp((nx * sg * 0.86 + ny * 0.5) / 0.35, -1, 1) * bend; return [(S0[0] + H[0]) / 2 + nx * q, (S0[1] + H[1]) / 2 + ny * q]; };
  /* an elbow below the shoulder→hand line, always on the person's own outer side (side 0 = viewer-left arm) */
  const elbow = (A, H, n, side) => { const dx = H[0] - A[0], dy = H[1] - A[1], l = Math.hypot(dx, dy) || 1, b = l < n ? Math.sqrt(n * n - l * l) / 2 : 4; let nx = -dy / l, ny = dx / l; if (ny < 0) { nx = -nx; ny = -ny; } const ex = (A[0] + H[0]) / 2 + nx * b, ey = (A[1] + H[1]) / 2 + ny * b; return [side ? Math.max(ex, A[0] + 12) : Math.min(ex, A[0] - 12), ey]; };
  /* a point on layer Za, seen through camera C, expressed on layer Zb (same screen spot) */
  const kOf = (Zl, C) => 1000 / (Zl - C.z);
  const onZ = (Za, x, y, Zb, C) => { const ka = kOf(Za, C), kb = kOf(Zb, C); return [C.x + (x - C.x) * ka / kb, C.y + (y - C.y) * ka / kb]; };

  /* ================= props ================= */
  const LEATHER = "#B4533C", LEATH2 = "#96412E", WALL = "#EADCBF";
  const chairBack = (x) => `<g transform="translate(${x} 0)">${rect(-156, 376, 312, 218, LEATHER, 44) + rect(-128, 398, 256, 174, LEATH2, 32)}</g>`;
  const chairFront = (x) => `<g transform="translate(${x} 0)">${rect(-160, 564, 320, 50, LEATHER, 22) + rect(-160, 596, 320, 18, LEATH2, 8) + rect(-194, 492, 46, 106, LEATHER, 18) + rect(148, 492, 46, 106, LEATHER, 18) + rect(-200, 482, 58, 20, CHROME, 10) + rect(142, 482, 58, 20, CHROME, 10) + rect(-30, 614, 60, 40, CHROME, 8) + ell(0, 666, 150, 24, CHROME2) + ell(0, 658, 150, 20, CHROME)}</g>`;
  const capeP = (x, col) => { const y = FY - 432 + SIT; return `<g transform="translate(${x} 0)"><path d="M-38 ${y + 172} Q-96 ${y + 186} -118 ${y + 226} Q-170 ${y + 252} -176 ${y + 300} L-166 ${y + 344} Q-110 ${y + 330} -78 ${y + 350} Q-38 ${y + 334} 0 ${y + 352} Q38 ${y + 334} 78 ${y + 350} Q110 ${y + 330} 166 ${y + 344} L176 ${y + 300} Q170 ${y + 252} 118 ${y + 226} Q96 ${y + 186} 38 ${y + 172} Q0 ${y + 190} -38 ${y + 172}Z" fill="${col}"/><path d="M-40 ${y + 170} Q0 ${y + 192} 40 ${y + 170} L43 ${y + 187} Q0 ${y + 209} -43 ${y + 187}Z" fill="#2B3036"/></g>`; };
  const shins = (x, col, y0 = 552) => [-1, 1].map((sx) => { const x0 = x + (sx < 0 ? -36 : 6); return rect(x0, y0, 30, 84, col, 12) + ell(x0 + 15 + sx * 4, y0 + 86, 21, 10, "#1c1c1c"); }).join("");
  const clipperG = rect(-13, -20, 26, 84, "#23262B", 10) + rect(-13, 10, 26, 8, GOLD) + rect(-15, -34, 30, 18, CHROME, 4) + [-11, -5, 1, 7].map((x) => rect(x, -42, 4, 10, CHROME2)).join("");
  const phoneBack = rect(-23, -44, 46, 88, "#23262B", 11) + rect(-18, -39, 18, 22, "#15171A", 6) + circ(-9, -33, 4, "#4A5058") + circ(-9, -23, 4, "#4A5058");
  const slats = (x0, x1, y0 = -2400, y1 = 640) => { let q = rect(x0, y0, x1 - x0, y1 - y0, WALL); for (let x = Math.ceil(x0 / 120) * 120; x < x1; x += 120) q += rect(x, y0, 40, y1 - y0, "rgba(255,255,255,.22)"); return q; };
  const street = (x0, w) => rect(x0, -1600, w, 2400, "#22304A") + rect(x0, 300, w, 500, "#3A4258") + Array.from({ length: Math.ceil(w / 420) }, (_, i) => rect(x0 + 40 + i * 420, -600 + (i % 2) * 120, 360, 1000, i % 2 ? "#31405E" : "#2B3854") + Array.from({ length: 6 }, (_, j) => rect(x0 + 80 + i * 420 + (j % 3) * 100, -400 + (i % 2) * 120 + Math.floor(j / 3) * 130, 60, 80, (i + j) % 3 ? "#F2C877" : "#31405E", 5)).join("")).join("");
  /* a chat card (generic messenger, no brand), floating over a phone lying on the counter */
  const dmCard = (id, x, y, letter, col, name, text, time) => G(id, `<g transform="translate(${x} ${y})">${rect(-190, -52, 380, 104, "#FFFFFF", 30, 'stroke="rgba(0,0,0,.12)" stroke-width="2"')}${circ(-142, 0, 30, col)}${txt(-142, 11, 30, "#fff", letter)}<text x="-98" y="-12" font-family="Inter" font-weight="700" font-size="22" fill="#141414">${name}</text>${time ? `<text x="170" y="-12" font-family="Inter" font-weight="500" font-size="19" fill="#8A8A8E" text-anchor="end">${time}</text>` : ""}<text x="-98" y="24" font-family="Inter" font-weight="600" font-size="22" fill="#141414" letter-spacing="-0.4">${text}</text></g>`, 'opacity="0"');
  const flatPhone = (x, y) => rect(x - 52, y - 9, 104, 14, "#1B1D21", 6) + rect(x - 46, y - 8, 92, 4, "#3A4350", 2);
  const star = (x, y, r, col) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; d += `${i ? "L" : "M"}${f1(x + q * Math.cos(a))} ${f1(y + q * Math.sin(a))} `; } return path(d + "Z", col); };

  /* ================= the shop: wall + mirror tier list (Z 1150) ================= */
  const KX = -110, HX = 100, WZ = 1150, BZ = 1100, BX = [-640, -520];
  const ROWS = ["S", "A", "B", "C", "D", "F"], RCOL = ["#E8534A", "#F39A3B", "#F4D04A", "#B8DC4A", "#5CC46A", "#4A90D9"], RY0 = 92, RH = 78, rowC = (i) => RY0 + RH * i + RH / 2, slotX = (j) => -262 + 62 * j;
  const MIR = { x0: -372, x1: 304, y0: 40, y1: 566 }, SHELF = 572;
  function shopWall() {
    let q = slats(-2400, 2600);
    q += rect(-150, -110, 400, 84, INK, 18) + txt(50, -52, 42, GOLD, "BRKO BARBER", 'letter-spacing="3"');
    /* the mirror (darker glass so the white marker reads) */
    q += rect(MIR.x0 - 16, MIR.y0 - 16, MIR.x1 - MIR.x0 + 32, MIR.y1 - MIR.y0 + 32, "#CFC6B4", 24) + rect(MIR.x0, MIR.y0, MIR.x1 - MIR.x0, MIR.y1 - MIR.y0, "#93AAB6", 14) + path(`M${MIR.x1 - 210} ${MIR.y0} L${MIR.x1 - 120} ${MIR.y0} L${MIR.x1 - 330} ${MIR.y1} L${MIR.x1 - 420} ${MIR.y1}Z`, "rgba(255,255,255,.16)") + path(`M${MIR.x1 - 90} ${MIR.y0} L${MIR.x1 - 60} ${MIR.y0} L${MIR.x1 - 270} ${MIR.y1} L${MIR.x1 - 300} ${MIR.y1}Z`, "rgba(255,255,255,.12)");
    q += `<text x="${MIR.x0 + 26}" y="80" font-family="Plus Jakarta Sans" font-weight="800" font-size="38" fill="#FFFFFF" letter-spacing="4" transform="rotate(-1.5 ${MIR.x0 + 26} 80)">KLIJENTI</text>`;
    ROWS.forEach((L, i) => { const y0 = RY0 + RH * i; q += `<g transform="rotate(${[-1.2, 0.8, -0.6, 1, -0.9, 0.7][i]} ${MIR.x0 + 30} ${y0 + RH / 2})">${rect(MIR.x0 + 2, y0 + 4, 62, RH - 8, RCOL[i], 3)}${path(`M${MIR.x0 + 2} ${y0 + 4} l4 6 -4 6 4 6 -4 6 4 6 -4 6 4 6 -4 6 4 6 -4 6 4 6 -4 5Z`, "rgba(0,0,0,.08)")}</g>` + txt(MIR.x0 + 34, y0 + RH / 2 + 17, 46, "#141414", L);
      if (i) q += line(`M${MIR.x0 + 70} ${y0} L${MIR.x1 - 14} ${y0 + (i % 2 ? 2 : -2)}`, "rgba(255,255,255,.75)", 3); });
    /* the shelf under the mirror; the price list beside it */
    q += rect(MIR.x0 - 24, SHELF - 4, MIR.x1 - MIR.x0 + 48, 22, "#5E3E26", 6) + rect(MIR.x0 - 12, SHELF + 18, MIR.x1 - MIR.x0 + 24, 10, "#4A3020", 3);
    q += [[150, "#2E6F8E", 56], [184, "#E7C266", 42], [214, "#C8343B", 50], [250, "#3FA37A", 60]].map(([x, col, h]) => rect(x, SHELF - 4 - h, 24, h, col, 6) + rect(x + 7, SHELF - 16 - h, 10, 14, INK, 3)).join("");
    q += rect(360, 120, 250, 200, INK, 16) + txt(485, 172, 29, GOLD, "CJENOVNIK") + [["Šišanje", "15 KM"], ["Brada", "10 KM"]].map(([a, b], i) => `<text x="382" y="${232 + i * 52}" font-family="Plus Jakarta Sans" font-weight="700" font-size="24" fill="#FBF8F0">${a}</text><text x="590" y="${232 + i * 52}" font-family="Plus Jakarta Sans" font-weight="800" font-size="24" fill="${GOLD}" text-anchor="end">${b}</text>`).join("");
    /* over the bench: two framed cuts */
    for (const [x, col] of [[-700, "#B7D3E6"], [-560, "#F2D6A2"]]) q += rect(x - 46, 40, 92, 116, "#5E3E26", 6) + rect(x - 38, 48, 76, 100, col, 4) + circ(x, 98, 22, "#E4AE84") + path(`M${x - 23} 100 Q${x - 26} 68 ${x} 68 Q${x + 26} 68 ${x + 23} 100 Q${x} 82 ${x - 23} 100Z`, "#2A1D15") + path(`M${x - 30} 148 Q${x - 28} 122 ${x} 122 Q${x + 28} 122 ${x + 30} 148Z`, "#2E5E7E");
    return q;
  }
  /* the polaroids: frame 55 × 74, photo 45 × 60 (aspect .75), photo centre 2 above the frame centre */
  const PH = { w: 45, h: 60, dy: -2 };
  const polG = (k, look, bg) => G(`pol${k}`, rect(-27.5, -37, 55, 74, "#FBF8F0", 2, 'stroke="rgba(0,0,0,.12)" stroke-width="1"') + rect(-22.5, -32, 45, 60, bg) + `<svg x="-22.5" y="-32" width="45" height="60" viewBox="-6 22 172 229" preserveAspectRatio="xMidYMid slice" overflow="hidden">${P2.svg(`pf${k}`, LOOK[look])}</svg>` + G(`tp${k}`, rect(-13, -43, 26, 12, "rgba(240,228,190,.88)", 2, 'transform="rotate(-4)"')), 'opacity="0"');
  const POL = [
    { k: "F", look: "noshow", bg: "#C9D8E0", row: 5, slot: 0, slap: c.slapF },
    { k: "D", look: "faruk", bg: "#E8D6B8", row: 4, slot: 0, slap: c.slapD },
    { k: "C", look: "edin", bg: "#D9E2C8", row: 3, slot: 0, slap: c.slapC },
    { k: "A", look: "adnan", bg: "#E9CFC4", row: 1, slot: 0, slap: c.slapA },
    { k: "S", look: "mirza", bg: "#D6DCEA", row: 0, slot: 0, slap: c.slapS },
    { k: "H", look: "haris", bg: "#E5DCC6", row: 2, slot: 0, slap: c.stick, from: [-176, SHELF - 3] },   // owner round 6: "Sad si možda B." → the empty B row (was A, slot 1)
  ];
  const STACK = [-236, SHELF - 3], PHONE0 = [-196, SHELF - 6];
  const shelfItems = G("stack", [0, 1, 2, 3, 4].map((i) => rect(STACK[0] - 28 + (i % 2) * 2, STACK[1] - 3 - i * 3.2, 55, 3, i % 2 ? "#FBF8F0" : "#EDE8DA", 1)).join("")) + G("harF", rect(-28, -3, 55, 3.4, "#FBF8F0", 1), `transform="translate(${-176} ${SHELF - 3})"`) + G("shPh", rect(-24, -5, 48, 7, "#1B1D21", 3) + rect(-20, -4.5, 40, 2, "#3A4350", 1), `transform="translate(${PHONE0[0]} ${PHONE0[1] + 4})"`);   // r7: r6's trimmer on the shelf (trm) is gone: it never leaves his hand

  const lap = (id, x, col) => G(id, rect(x - 50, 556, 100, 34, col, 15) + [-1, 1].map((q) => rect(x + q * 26 - 15, 568, 30, 62, col, 11) + ell(x + q * 28, 634, 20, 9, "#1c1c1c")).join(""));
  const benchSeat = rect(-760, 572, 340, 26, "#9A6B43", 8) + rect(-760, 590, 340, 12, "#7A5234", 4) + [-740, -600, -452].map((x) => rect(x, 600, 16, 42, "#5E3E26", 3)).join("");
  const bArm = (id, shirt, skin, sl) => `<g id="${id}" data-sl="${sl}" opacity="0"><path class="u" fill="none" stroke="${sl < 1 ? skin : shirt}" stroke-width="${sl < 1 ? 24 : 30}" stroke-linecap="round"/><path class="f" fill="${skin}"/><path class="s" fill="${shirt}"/><path class="k" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="3.5" stroke-linecap="round"/><path class="t" fill="none" stroke="${shirt}" stroke-width="31" stroke-linecap="round"/></g>`;
  const taper = (A, a, B, b) => { const dx = B[0] - A[0], dy = B[1] - A[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, P = (C, r, q) => `${f1(C[0] + nx * r * q)} ${f1(C[1] + ny * r * q)}`; return `M${P(A, a, 1)} L${P(B, b, 1)} A${f1(b)} ${f1(b)} 0 0 0 ${P(B, b, -1)} L${P(A, a, -1)} A${f1(a)} ${f1(a)} 0 0 0 ${P(A, a, 1)}Z`; };
  const poseB = (id, A, El, Wr, r) => { W.ARMS[id] = { S: A, E: El, H: Wr, side: -1 }; const g = byId(id), q = (k, v) => g.querySelector(k).setAttribute("d", v), m = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
    g.setAttribute("opacity", 1); q(".u", `M${f1(A[0])} ${f1(A[1])} L${f1(El[0])} ${f1(El[1])}`); q(".f", taper(El, 12, Wr, r)); q(".s", ""); q(".k", ""); const C = m(A, El, +g.dataset.sl); q(".t", `M${f1(A[0])} ${f1(A[1])} L${f1(C[0])} ${f1(C[1])}`); };
  const handTH = (id, sk) => G(id, rect(-15, -14, 30, 30, sk, 12) + rect(-6, -40, 13, 30, sk, 6) + line("M-12 -2 H10 M-12 6 H10", "rgba(0,0,0,.15)", 2.5), 'opacity="0"');   // a thumbs-up fist
  const palm = (id, sk) => G(id, rect(-16, -20, 32, 34, sk, 12) + [[-11, -18, -44], [-4, -6, -51], [4, 7, -50], [11, 18, -42]].map(([a, b, y]) => line(`M${a} -12 L${b} ${y}`, sk, 9)).join("") + line("M9 0 L27 -15", sk, 10), 'opacity="0"');

  W.SET.shop = () => {
    const L = [], add = (z, html) => L.push({ Z: z, html });
    add(WZ, svgAt(-2400, -2400, 5000, 3800, shopWall() + planks(640, 1400, 640)));
    add(WZ - 1, svgAt(-600, -200, 1200, 900, POL.map((p) => polG(p.k, p.look, p.bg)).join("") + shelfItems));
    add(BZ + 4, svgAt(-900, 300, 600, 400, benchSeat));
    add(BZ, P2.el("tarik", LOOK.tarik, BX[0], FY) + P2.el("dino", LOOK.dino, BX[1], FY) + svgAt(-900, 0, 700, 800, lap("lapT", BX[0], LOOK.tarik.pants) + lap("lapD", BX[1], LOOK.dino.pants) + G("dPh", phoneBack) + zArm("tA", LOOK.tarik.shirt, S.c, 28) + zArm("tB", LOOK.tarik.shirt, S.c, 28) + zArm("dA", LOOK.dino.shirt, S.b, 28) + zArm("dB", LOOK.dino.shirt, S.b, 28) + palm("tPa", S.c) + palm("tPb", S.c) + palm("dPa", S.b)));
    add(1010, svgAt(-200, 300, 600, 400, chairBack(HX)));
    add(1000, P2.el("haris", LOOK.haris, HX, FY) + svgAt(-200, 0, 600, 900, zArm("hA", LOOK.haris.shirt, S.b, 30) + shins(HX, LOOK.haris.pants) + chairFront(HX) + capeP(HX, "#2E3440")));
    add(985, P2.el("ken", LOOK.kenan, KX, FY) + svgAt(-500, 0, 900, 900, bArm("kB", LOOK.kenan.shirt, S.b, 0.72) + G("tapeK", rect(-14, -5, 28, 10, "rgba(240,228,190,.95)", 2), 'opacity="0"')) + `<div id="kenP"></div>` + svgAt(-500, 0, 900, 900, zArm("kL", LOOK.kenan.shirt, S.b, 30) + G("kTool", clipperG) + zArm("kR", LOOK.kenan.shirt, S.b, 30)));
    return L;
  };

  /* ================= the five clips (each its own set, drawn inside the photo) ================= */
  const door = (x0, x1, y0 = 120) => line(`M${x0 - 14} 640 V${y0 - 14} H${x1 + 14} V640`, "#5E3E26", 28);
  const doorHole = (x0, x1, y0 = 120) => `<path fill-rule="evenodd" fill="${WALL}" d="M-2400 -2400 H2600 V640 H-2400Z M${x0} ${y0} H${x1} V640 H${x0}Z"/>`;
  const leafG = (id, x0, x1, y0 = 120) => G(id, rect(x0, y0, x1 - x0, 640 - y0, "#5E3E26", 6) + rect(x0 + 22, y0 + 24, x1 - x0 - 44, 280, "#7F9DB8", 6) + rect(x1 - 40, y0 + 290, 14, 50, GOLD, 6));
  const DX = [-340, -130], KF = -200, CKF = 240;   // r7: the F clip's wall clock moved right (was x 40) so line 1's second bubble (on Kenan, top left) never covers it
  W.SET.clipF = () => [
    { Z: WZ, html: svgAt(-2400, -2400, 5000, 3800, slats(-2400, 2600) + clockG("ckF", CKF, 60, 58) + planks(640, 1400, 640)) },
    { Z: 1010, html: svgAt(-300, 300, 700, 400, chairBack(0)) },
    { Z: 1004, html: svgAt(100, 300, 500, 400, rect(140, 470, 150, 170, "#3A3F45", 10) + rect(132, 462, 166, 16, "#2B2F35", 6) + flatPhone(215, 456) + G("glowF", rect(166, 446, 98, 6, "#BFE3FF", 3), 'opacity="0"')) + svgAt(-200, 0, 800, 700, dmCard("dmF", 30, 330, "S", "#3E7CC0", "Senad", "Brate jesi slobodan danas?", "")) },
    { Z: 1000, html: svgAt(-300, 300, 700, 400, chairFront(0)) },
    { Z: 985, html: P2.el("kF", LOOK.kenan, KF, FY) + svgAt(-500, 0, 800, 900, path("M0 0", "#2E3440", 'id="capeF"') + zArm("kFa", LOOK.kenan.shirt, S.b, 30) + zArm("kFb", LOOK.kenan.shirt, S.b, 30)) },
  ];
  W.SET.clipD = () => [
    { Z: 1400, html: svgAt(-1500, -1600, 3600, 2400, street(-1500, 3600)) },
    { Z: WZ, html: svgAt(-2400, -2400, 5000, 3800, doorHole(...DX) + slats(-2400, DX[0]) + slats(DX[1], 2600, -2400, 120) .replace(/^/, "") + slats(DX[1], 2600) + door(...DX) + clockG("ckD", 430, 30, 50) + planks(640, 1400, 640)) },
    { Z: 1148, html: P2.el("fD", LOOK.faruk, -268, FY) + svgAt(-600, 0, 800, 800, zArm("fDa", LOOK.faruk.shirt, S.a, 28)) },
    { Z: 1146, html: svgAt(-600, 0, 800, 800, leafG("lfD", ...DX)) },
    { Z: 1010, html: svgAt(-100, 300, 700, 400, chairBack(240)) },
    { Z: 1000, html: svgAt(-100, 300, 700, 400, chairFront(240)) },
    { Z: 1147, html: P2.el("sD", LOOK.sin, -190, FY), on: (t) => t >= c.door - 0.15 },
  ];
  W.SET.clipC = () => [
    { Z: WZ, html: svgAt(-2400, -2400, 5000, 3800, slats(-2400, 2600) + rect(-170, 30, 340, 320, "#CFC6B4", 22) + rect(-154, 46, 308, 288, "#93AAB6", 14) + planks(640, 1400, 640)) },
    { Z: 1010, html: svgAt(-300, 300, 700, 400, chairBack(0)) },
    { Z: 1000, html: P2.el("eC", LOOK.edin, 0, FY) + svgAt(-400, 0, 800, 900, shins(0, LOOK.edin.pants) + chairFront(0) + capeP(0, "#C8343B") + zArm("eCa", LOOK.edin.shirt, S.a, 30)
        + G("phC", rect(-46, -92, 92, 184, "#1B1D21", 16) + rect(-40, -84, 80, 168, "#E9E4D8", 11) + `<svg x="-40" y="-70" width="80" height="140" viewBox="8 28 144 252" preserveAspectRatio="xMidYMid slice">${P2.svg("fadeP", LOOK.fadeRef)}</svg>` + rect(-14, -88, 28, 6, "#0B0C0E", 3) + rect(-52, 46, 13, 30, S.a, 6.5) + [54, 66, 78].map((y) => rect(40, y, 11, 11, S.a, 5)).join(""), `transform="translate(-118 296)"`)) },
    { Z: 985, html: P2.el("kC", LOOK.kenan, 190, FY) },
  ];
  W.SET.clipA = () => [
    { Z: 1400, html: svgAt(-1500, -1600, 3600, 2400, street(-1500, 3600)) },
    { Z: WZ, html: svgAt(-2400, -2400, 5000, 3800, doorHole(...DX) + slats(-2400, DX[0]) + slats(DX[1], 2600) + door(...DX) + clockG("ckA", -235, 20, 52) + rect(520, 60, 300, 300, "#CFC6B4", 22) + rect(536, 76, 268, 268, "#93AAB6", 14) + planks(640, 1400, 640)) },
    { Z: 1148, html: P2.el("aA", LOOK.adnan, -235, FY) + svgAt(-700, 0, 1000, 900, zArm("aAa", LOOK.adnan.shirt, S.c, 28) + handTH("aTh", S.c)) },
    { Z: 1146, html: svgAt(-600, 0, 800, 800, leafG("lfA", ...DX)) },
    { Z: 1004, html: svgAt(400, 200, 600, 500, rect(620, 470, 170, 170, "#3A3F45", 10) + rect(612, 462, 186, 16, "#2B2F35", 6) + flatPhone(705, 456) + G("glowA", rect(656, 446, 98, 6, "#BFE3FF", 3), 'opacity="0"') + dmCard("dmA", 705, 330, "A", "#B0485A", "Adnan", "Kasnim 5 min izvini", "16:58")) },
  ];
  const OUT = 1350;
  W.SET.clipS = () => [
    { Z: 1400, html: svgAt(OUT - 200, -1600, 2400, 2400, street(OUT - 200, 2400)) },
    { Z: WZ, html: svgAt(-2400, -2400, 3750 + 0, 3800, slats(-2400, OUT) + rect(-170, 30, 340, 320, "#CFC6B4", 22) + rect(-154, 46, 308, 288, "#93AAB6", 14) + clockG("ckS", -330, 30, 52) + rect(OUT - 30, -2400, 30, 3040, "#5E3E26") + planks(640, 1400, 640).replace(/<svg[^>]*>|<\/svg>/g, "")) + svgAt(OUT, 560, 1500, 400, rect(OUT, 600, 1500, 300, "#9A9488") + rect(OUT, 596, 1500, 10, "#B8B2A6")) },
    { Z: 1010, html: svgAt(-300, 300, 700, 400, chairBack(0)) },
    { Z: 1005, html: svgAt(700, 300, 600, 400, rect(960, 470, 220, 170, "#5E3E26", 10) + rect(950, 462, 240, 18, "#4A3020", 6) + G("cash", rect(-30, -14, 60, 28, "#6FAE7E", 4) + rect(-24, -9, 48, 18, "none", 3, 'stroke="#4F8A5E" stroke-width="2"') + circ(0, 0, 6, "#4F8A5E"), 'opacity="0"')) },
    { Z: 1000, html: P2.el("mS1", LOOK.mirza, 0, FY) + svgAt(-400, 0, 800, 900, shins(0, LOOK.mirza.pants) + chairFront(0) + capeP(0, "#7C5EA6")) + P2.el("mS2", LOOK.mirza, 870, FY) + svgAt(600, 0, 600, 900, zArm("mS2a", LOOK.mirza.shirt, S.a, 30)) + P2.el("mS3", LOOK.mirza, 1800, FY) + svgAt(1500, 0, 600, 900, G("mPh3", phoneBack) + zArm("mS3a", LOOK.mirza.shirt, S.a, 30) + G("stS", rect(-160, -44, 320, 88, "#FFFFFF", 26, 'stroke="rgba(0,0,0,.12)" stroke-width="2"') + [0, 1, 2, 3, 4].map((i) => G(`st${i}`, star(-112 + i * 56, 0, 24, "#F5B921"), 'opacity="0"')).join(""), `transform="translate(1800 188)" opacity="0"`)) },
    { Z: 985, html: P2.el("kS", LOOK.kenan, 205, FY) + svgAt(-200, 0, 700, 900, G("kSt", clipperG) + zArm("kSa", LOOK.kenan.shirt, S.b, 30)) },
  ];

  /* ================= cameras ================= */
  const CUT = 0, TS = cam(-90, 320, 2.0), TWO = cam(30, 330, 2.35), BENCH = { x: -585, y: 400, z: BZ - 1000 / 2.45, r: 0 }, APP = cam(-194, 256, 2.6), WIDE = cam(-20, 330, 1.95);
  const SH = [
    [-1, TS, CUT, cam(-88, 318, 2.04)],
    [c.cutD, BENCH, CUT, Object.assign({}, BENCH, { x: -578, z: BZ - 1000 / 2.55 })],                  // 5-6 the bench argues
    [s(7) - 0.08, TWO, CUT, cam(26, 326, 2.5)],                                                                 // 7 Kenan, still cutting
    [c.eto, BENCH, CUT, Object.assign({}, BENCH, { z: BZ - 1000 / 2.55 })],                                     // 7b r4: Dino "eto!", Tarik slumps
    [c.etoOut, TS, CUT, cam(-88, 318, 2.04)],                                                                 // 8 → 14 the tier list
    [c.outS + 0.62, TWO, 0.5, cam(28, 328, 2.45)],                                                              // 15-16 "S šuti."
    [c.grab + 0.1, APP, 0.6, cam(-194, 256, 2.62)],                                                             // 17 the phone
    [s(18) - 0.06, BENCH, CUT, Object.assign({}, BENCH, { z: BZ - 1000 / 2.55 })],                              // 18 the bench
    [s(18) + 1.0, APP, CUT, cam(-194, 256, 2.62)],                                                              // 19 Kartica vjernosti
    [c.putDown + 0.05, TS, 0.4, cam(-88, 318, 2.03)],                                                           // 20 + 21 (r8: one 0.4 s move APP → TS; v8 went APP → TWO (0.6 s) → TS (0.45 s) under "Jesam li S?", which the pinned bubble could not ride)
    [c.cta + 0.3, WIDE, 0.8, cam(-20, 330, 1.92)],                                                              // outro, behind the glass
  ];
  /* r8 (owner: "screens … moving a few pixels"): every shot HOLDS its framing A (no slow creep A → B over the shot, no idle drift); the camera
     only moves in the listed eased moves (d) and the hard cuts. SH's B column is v2–v8's creep target, kept for reference only. */
  const shotAt = (i) => SH[i][1];
  function mainC(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++; let C = shotAt(i); const [a, , d] = SH[i]; if (d && t < a + d) C = mixC(shotAt(i - 1), C, soft((t - a) / d)); C = Object.assign({}, C, { r: 0 }); return C; }
  /* the clips: [polaroid, set, in, out, camera(t)] */
  /* r8: the clips hold still too (v8 crept 1.9 → 2.0 / 2.0 → 2.14 / 2.35 → 2.45 over the clip); only C's push onto Edin's phone, A's and S's pans move */
  const CF0 = cam(-36, 360, 1.9), CD0 = cam(-40, 384, 2.0), CC0 = cam(70, 350, 2.35);
  const camF = () => CF0;
  const camD = () => CD0;
  const camC = (t) => mixC(CC0, cam(-47, 325, 4.1), soft((t - c.closeC + 0.1) / 1.0));   // r2: push in on Edin + the phone in his hand (~1 s), not into the phone
  const camA = (t) => mixC(cam(705, 410, 2.5), cam(-150, 380, 2.15), soft((t - c.doorA + 0.36) / 0.36));
  const camS = (t) => { const p2 = soft((t - c.payS + 0.32) / 0.34), p3 = soft((t - c.outsideS + 0.24) / 0.34); return mixC(mixC(cam(60, 360, 2.3), cam(950, 380, 2.4), p2), cam(1800, 350, 2.45), p3); };
  /* owner round 9b: the D clip has no pull-back: it stays full frame until c.cutD and the film hard-cuts from it to the bench (hard = 1) */
  const CL = [[POL[0], "clipF", c.inF, c.outF, camF], [POL[1], "clipD", c.inD, c.cutD, camD, 1], [POL[2], "clipC", c.inC, c.outC, camC], [POL[3], "clipA", c.inA, c.outA, camA], [POL[4], "clipS", c.inS, c.outS, camS]];
  const MV = 0.6;
  function shot(t) {
    const C = mainC(t), out = { s: "shop", C };
    for (const [p, set, a, b, cf, hard] of CL) {
      if (t < a || t > b + MV || (hard && t >= b)) continue;
      const u = hard ? soft((t - a) / MV) : Math.min(soft((t - a) / MV), 1 - soft((t - b) / MV)); if (u <= 0) break;
      const P = [slotX(p.slot), rowC(p.row) + PH.dy], p0 = proj(WZ, P[0], P[1], C), h0 = PH.h * kOf(WZ, C), M = 1920 / h0, m = Math.pow(M, u), q = [lerp(p0[0], 540, u), lerp(p0[1], 960, u)];
      out.zoom = { m, tx: q[0] - 540 - m * (p0[0] - 540), ty: q[1] - 960 - m * (p0[1] - 960) };
      out.pip = { s: set, C: cf(t), box: { cx: q[0], cy: q[1], sc: m / M, a: PH.w / PH.h, op: clamp((u - 0.1) / 0.3) } };
      out.hideMain = u > 0.999; break;
    }
    return out;
  }
  const pipScr = (t, Zl, x, y) => { const sh = shot(t); if (!sh.pip) return [540, 960]; const b = sh.pip.box, p = proj(Zl, x, y, sh.pip.C); return [b.cx + b.sc * (p[0] - 540), b.cy + b.sc * (p[1] - 960)]; };

  /* ================= Kenan's phone (the proven grip rig, real app screens) ================= */
  let rK, rkParts, phC; const SC = 0.372, WR = HandPhone.WR;
  function mountPhones() {
    const st = document.createElement("style"); st.textContent = ChairoApp.css + `.ch,.ch *{font-family:"Inter",sans-serif}`; document.head.appendChild(st);
    const R = HandPhone.grip({ skin: [S.b, "#CF9468"] }), ph = IPhone.create(R.screenHost, { id: "pk", time: "17:20", battery: 64, glare: false }); ph.content.innerHTML = AppT.html("pa"); R.el.style.zIndex = 0; byId("kenP").appendChild(R.el); rK = R.el; rkParts = [R.el.children[0], R.el.children[2]]; phC = ph.content;
    sweep("#paRwC", c.row + 0.14, 0.5, 354, 0.3); sweep("#paNs", c.str, 0.55, 190, 0.32, 70);
  }
  const sweeps = [];
  function sweep(sel, t0, d, w, wo = 0.55, bw = 90) { const el = document.querySelector(sel), sp = document.createElement("span"); if (getComputedStyle(el).position === "static") el.style.position = "relative"; el.style.overflow = "hidden"; el.style.isolation = "isolate"; sp.style.zIndex = "-1"; sp.className = "sweep2"; sp.style.width = bw + "px"; sp.style.setProperty("--wo", wo); el.appendChild(sp); sweeps.push([sp, t0, d, w, bw]); }
  const wristOf = (P) => { const a = P[3] * Math.PI / 180, wx = WR[0] * P[2], wy = WR[1] * P[2]; return [P[0] + wx * Math.cos(a) - wy * Math.sin(a), P[1] + wx * Math.sin(a) + wy * Math.cos(a)]; };
  const sty = (el, k, v) => { if (el["__" + k] !== v) { el.style[k] = v; el["__" + k] = v; } };
  function poseApp(t) {
    const $ = (id) => byId(id);
    const scr = lerp(AppT.OFF0, 0, soft((t - c.scroll - 0.12) / 0.5)); sty($("paCn"), "transform", `translateY(${scr.toFixed(1)}px)`);
    const sh = E(c.tapAdd, c.tapAdd + 0.24, t, W.eo) * (1 - E(c.tapSave, c.tapSave + 0.22, t, W.e3)); sty($("paDm"), "opacity", (0.6 * sh).toFixed(2)); sty($("paSh"), "transform", `translateY(${(690 * (1 - sh)).toFixed(1)}px)`); sty($("paSh"), "visibility", sh > 0.001 ? "inherit" : "hidden");
    const USER = "@mirza.kovac", n = Math.round(USER.length * E(c.type, c.tapPct - 0.18, t, W.lin)), ty = $("paTy"), str = USER.slice(0, n); if (ty.textContent !== str) ty.textContent = str; sty($("paPh"), "visibility", n ? "hidden" : "inherit");
    const pc = t >= c.tapPct + 0.03; sty($("paT0"), "visibility", pc ? "hidden" : "inherit"); sty($("paT1"), "visibility", pc ? "inherit" : "hidden"); sty($("paSt"), "visibility", pc ? "inherit" : "hidden"); sty($("paLo"), "transform", `translateY(${pc ? 87 : 0}px)`);
    const sv = t >= c.row; sty($("paEm"), "visibility", sv ? "hidden" : "inherit"); sty($("paRw"), "visibility", sv ? "inherit" : "hidden"); sty($("paAd"), "transform", `translateY(${sv ? 22 : 0}px)`);
    sty($("paSv"), "transform", `scale(${(1 - 0.04 * (t > c.tapSave - 0.06 && t < c.tapSave + 0.1 ? Math.sin((t - c.tapSave + 0.06) / 0.16 * Math.PI) : 0)).toFixed(3)})`);
    const tip = E(c.tapInfo + 0.02, c.tapInfo + 0.22, t, W.lin); sty($("paTp0"), "opacity", tip.toFixed(2)); sty($("paTb"), "opacity", tip.toFixed(2)); sty($("paTb"), "transform", `translateY(${(6 * (1 - tip)).toFixed(1)}px)`);
    const TAPS = [[c.tapAdd, AppT.at.add], [c.tapPct, AppT.at.pct], [c.tapSave, AppT.at.save], [c.tapInfo, AppT.at.info]], q = TAPS.find(([a]) => t > a - 0.12 && t < a + 0.16), tp = $("paTap");
    sty(tp, "opacity", q ? (E(q[0] - 0.12, q[0] - 0.04, t, W.lin) * (1 - E(q[0] + 0.06, q[0] + 0.16, t, W.lin))).toFixed(2) : "0"); if (q) sty(tp, "transform", `translate(${q[1][0]}px,${q[1][1]}px) scale(${(1.25 - 0.35 * E(q[0] - 0.12, q[0], t, W.eo)).toFixed(3)})`);
    for (const [sp, t0, d, w, bw] of sweeps) { const k = E(t0, t0 + d, t, W.lin); sty(sp, "opacity", k > 0 && k < 1 ? Math.sin(k * Math.PI).toFixed(2) : "0"); sty(sp, "transform", `translateX(${lerp(-bw, w, k).toFixed(1)}px) skewX(-18deg)`); }
  }

  /* ================= Kenan's free hand: polaroids off the shelf onto the rows, the phone, Haris's polaroid ================= */
  const REST = [KX - 62, 512], REST_E = [KX - 66, 466], MOUTH = [KX - 30, 352];
  /* r7: Kenan stays at his spot (KX) the whole film: r6's walk to the mirror (kxAt/legAt) and the trimmer pick-up are gone */
  /* r4: the F polaroid held up beside his head (SHOW, 1.8×). r5: from there ONE move down-left onto the F row (no mouth, no bite):
     putP → PUT1 (τ 0.32, where v5's hand reached the row), a small outward bow, scale 1.8 → 1, the elbow blended between its two end
     positions (elbow() flips side where the hand crosses the shoulder line). Used by opening() (τ < 0) and shop() (τ 0–0.32). */
  const SHOW = [KX - 122, 376], BIG = 1.8, PUT1 = c.slapF - 0.02;   // r7: the slap is on "ef" (τ < 0); r5–r6 had PUT1 = τ 0.32
  const held2 = () => [SHOW[0], SHOW[1]];   // r8: the photo held face to us stands dead still (v8's hand breathed / swayed it)
  function fPut(t, C, A0) {
    /* r8: a snappy ease-in (it accelerates into the slap, ~0.28 s); the settle is in freeHand / the photo's bump */
    const pF = POL.find((p) => p.k === "F"), d = onZ(WZ, slotX(pF.slot), rowC(pF.row), 985, C), U = held2(c.putP), x = clamp((t - c.putP) / (PUT1 - c.putP)), b = x * x * (1.6 - 0.6 * x);
    const H = mix2(U, d, b); H[0] -= 22 * Math.sin(Math.PI * b);
    return { H, sc: lerp(BIG, 1, b), el: A0 ? mix2(elbow(A0, U, 150, 0), elbow(A0, d, 150, 0), b) : null };
  }
  /* round 3b: the tape is held IN his mouth. mouthOf = Kenan's mouth line (figure-local 80,144 inside facemv) through the same head / upper
     transforms people2d.pose applies; tapeAt draws the strip from the free hand (it holds the far end) to just past the mouth centre, at most
     34 long, so once the hand pulls away (v2's torn tape, τ 0–0.14) the strip stays on the hand instead of stretching */
  const rotP = (x, y, a, cx, cy) => { const r = a * Math.PI / 180, dx = x - cx, dy = y - cy; return [cx + dx * Math.cos(r) - dy * Math.sin(r), cy + dx * Math.sin(r) + dy * Math.cos(r)]; };
  const mouthOf = (st) => { let p = rotP(80 + (st.faceX || 0), 144, st.head || 0, 80, 170); p = [p[0] + (st.headX || 0), p[1] + (st.headY || 0)]; p = rotP(p[0], p[1], st.lean || 0, 80, 300); return [KX - 80 + p[0], FY - 432 + p[1] - (st.bob || 0) + (st.sit || 0)]; };
  function tapeAt(on, st, H) {
    setO("tapeK", on ? 1 : 0); if (!on) return;
    const M = mouthOf(st), dx = M[0] - H[0], dy = M[1] - H[1], d = Math.hypot(dx, dy) || 1, len = Math.min(d + 5, 34), r = byId("tapeK").firstElementChild;
    setT("tapeK", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(Math.atan2(dy, dx) * 180 / Math.PI)})`);
    r.setAttribute("x", -4); r.setAttribute("y", -4.5); r.setAttribute("height", 9); r.setAttribute("width", f1(len + 4));
  }
  /* r7: the clipper hand (viewer-right), shared by opening() and shop(). The clipper never leaves it. Opening: running at Haris's head (CUTP) until
     he switches it off (clipDie), then lowered to his side (lowK → LOW, v2's own "lowered for the phone" pose, blades down); inside the F clip
     (shop hidden) back up to Haris's head (raise0 → raise1); from raise1 on, v6/v7's hand exactly (dn = 0). Returns the lean (the running cut). */
  function clipArm(t, A1, C) {
    const pre = 1 - E(c.clipDie - 0.12, c.clipDie + 0.1, t, soft), run = (t >= c.on1 && t < c.die1) || (t >= c.lift && t < c.shut), r = run ? 1 : pre;
    const jit = r ? r * 1.6 * Math.sin(t * 46) : 0, stroke = r ? r * 22 * Math.abs(Math.sin(t * 3.1)) : 0;
    const HEADP = [HX - 86, 332], CUTP = [HEADP[0] + jit, HEADP[1] - stroke * 0.6], LOW = [KX + 64, 506], TOPH = [HX - 46, 318];
    const low = E(c.reach - 0.25, c.reach + 0.15, t, soft) * (1 - E(c.down - 0.1, c.down + 0.3, t, soft)), hd = E(c.hold - 0.3, c.hold + 0.05, t, soft);
    const dn = E(c.lowK, c.lowK + 0.45, t, soft) * (1 - E(c.raise0, c.raise1, t, soft)), R0 = dn > 0 ? mix2(CUTP, LOW, dn) : CUTP, rot0 = dn > 0 ? lerp(66, 170, dn) : 66;
    const R = mix2(mix2(R0, LOW, low), TOPH, hd);
    setO("kTool", 1);
    const RD = drawArm("kR", A1, R, 1, { el: elbow(A1, R, 150, 1), sleeve: -0.75 });
    setT("kTool", `translate(${f1(RD[0] + 4)} ${f1(RD[1] + 6)}) rotate(${f1(lerp(lerp(rot0, 170, low), 150, hd))})`);
    return run ? 3 : 3 * pre;
  }
  function freeHand(t, C) {
    const L = (Zl, p) => onZ(Zl, p[0], p[1], 985, C), slotL = (p) => L(WZ, [slotX(p.slot), rowC(p.row)]);
    let H = REST, hold = null, lift = 1;
    for (const p of POL) {
      const T = p.slap, src = L(WZ, p.from || STACK), dst = slotL(p);
      if (p.k === "F") { if (t < T + 0.9) { const r = soft((t - T - 0.1) / 0.45); H = t < PUT1 ? fPut(t, C).H : mix2(dst, REST, r); if (t >= PUT1) H[1] += 6 * Math.sin(Math.PI * clamp((t - PUT1) / 0.14)); if (t < T) hold = p; } continue; }   // r8: a small press on impact (the settle)   // r5: was MOUTH → dst over τ 0–0.32
      const t0 = T - (p.k === "H" ? 0.62 : 0.6), t1 = T - 0.34, t2 = T + 0.1, t3 = T + 0.5;
      if (t < t0 || t > t3) continue;
      const a = soft((t - t0) / (t1 - t0)), b = soft((t - t1) / (t2 - 0.1 - t1)), r = soft((t - t2) / (t3 - t2));
      H = mix2(mix2(mix2(REST, src, a), dst, b), REST, r); H[1] -= 30 * Math.sin(Math.PI * b);   // an arc up off the shelf
      if (t >= t1 && t < T) { hold = p; lift = soft((t - t1) / 0.16); }
    }
    return { H, hold, lift };
  }

  /* ================= acting (main set) ================= */
  function shop(t, C) {
    const fh = freeHand(t, C);
    /* --- the polaroids --- */
    for (const p of POL) {
      const g = byId(`pol${p.k}`); let on = 1, x, y, sy = 1, r = 0, sc = 1;
      if (t >= p.slap) { x = slotX(p.slot); y = rowC(p.row); r = [-3, 2, -2, 3, -2.5, 2.5][p.row] * (p.k === "H" ? -1 : 1); const bump = E(p.slap, p.slap + 0.12, t); sc = 1 + 0.06 * Math.sin(Math.PI * bump); }
      else if (fh.hold === p) { if (p.k === "F" && t < PUT1) sc = fPut(t, C).sc; const q = onZ(985, fh.H[0] + 6, fh.H[1] - 30 * sc, WZ, C); x = q[0]; y = q[1]; sy = lerp(0.06, 1, fh.lift); r = -8; }
      else on = 0;
      setO(`pol${p.k}`, on); if (on) setT(`pol${p.k}`, `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${sc.toFixed(3)} ${(sc * sy).toFixed(3)})`);
      setO(`tp${p.k}`, t >= p.slap - 0.02 || p.k === "F" ? 1 : 0);   // r5: the F photo carries its tape strip from the shelf on
    }
    setO("harF", (fh.hold && fh.hold.k === "H") || t >= c.stick ? 0 : 1);
    { const n = POL.filter((p) => p.k !== "H" && p.k !== "F" && t >= p.slap - 0.34).length; setT("stack", `translate(0 ${f1(n * 3.2)})`); }

    /* --- Kenan --- */
    const run = (t >= c.on1 && t < c.die1) || (t >= c.lift && t < c.shut), app = t >= c.reach - 0.25 && t < c.down + 0.3, hold = t >= c.hold;
    const kMood = at(t, [[0, "dry"], [s(2), "weigh"], [s(3), "dry"], [s(7), "dead"], [s(8), "dry"], [s(10), "weigh"], [s(11), "dry"], [s(13), "cool"], [s(14), "dry"], [s(16), "cool"], [s(17), "dry"], [s(19), "dry"], [s(20), "weigh"], [s(21), "cool"]]);
    const lookTier = (t < 0.9) || POL.some((p) => t > p.slap - 0.7 && t < p.slap + 0.25) || (t >= c.reach - 0.1 && t < c.grab + 0.2) || (t >= c.putDown && t < c.down);
    const kLook = tw(t, [[0, -8], [0.9, 7], [c.slapD - 0.7, -8], [c.slapD + 0.25, 7], [c.slapC - 0.7, -8], [c.slapC + 0.25, 7], [c.slapA - 0.7, -8], [c.slapA + 0.25, 7], [c.slapS - 0.7, -8], [c.slapS + 0.25, 7], [c.reach - 0.1, -8], [c.up, -6], [c.down, 7], [c.take - 0.2, 7]], 0.16);
    const kLY = lookTier ? -2 : app ? 3 : run || t >= c.take ? 5 : 2;
    const kst = { head: tw(t, [[0, -4], [0.9, 3], [s(7), 4], [s(13), 5], [c.reach, -4], [c.up, -3], [c.down, 3], [c.stick + 0.2, 4]]) + sway(t, 2) + ["h2", "l1", "l3", "l7", "l8", "l11", "l13", "l14", "l16", "l17", "l19", "l21", "cta"].reduce((v, i) => v + talk(t, i, 1.4), 0), look: kLook, lookY: kLY, faceX: kLook * 0.8, mood: kMood, bob: br(t, 1.4), lean: run ? 3 : 0,
      blink: bk(t, [s(2) + 0.3, s(6) + 0.2, s(10) + 0.4, s(13) + 0.5, s(15), s(18) + 0.3, s(20) + 0.4, c.cta + 0.6, c.cta + 2.2]) };
    if (t < c.clipDie + 0.1) kst.lean = 3 * (1 - E(c.clipDie - 0.12, c.clipDie + 0.1, t, soft));   // r7: the opening's running clipper (= clipArm's lean)
    pose("ken", kst); noArms("ken"); tapeAt(false, kst, fh.H);   // r5: no tape in the teeth (v2's torn strip at τ < 0.14 is gone)
    const A0 = shoulder(KX, FY, 1, kst, 0), A1 = shoulder(KX, FY, 1, kst, 1);
    /* the clipper hand (viewer-right): at Haris's head (running = strokes), lowered by the hip for the phone, on top of his head at line 20 (r7: clipArm) */
    clipArm(t, A1, C);
    /* the free hand (viewer-left) */
    const pu = E(c.grab, c.up, t, soft) * (1 - E(c.putDown, c.down, t, soft)), grabbed = t >= c.grab && t < c.down;
    const lieW = onZ(WZ, PHONE0[0], PHONE0[1], 985, C), LIE = [lieW[0], lieW[1] - 4, 0.2 * kOf(WZ, C) / kOf(985, C), 0], UP = [KX - 158, 300, SC, -2];
    const P = LIE.map((v, i) => lerp(v, UP[i], pu));   // r8: no breath / sway on the phone: the screen is rock steady while it is read
    const tilt = 78 * (1 - pu), on = t >= c.grab; setO("shPh", on ? 0 : 1);
    sty(rK, "visibility", on ? "visible" : "hidden"); sty(rK, "transform", `translate(${f1(P[0])}px,${f1(P[1])}px) rotate(${P[3].toFixed(2)}deg) perspective(900px) rotateX(${tilt.toFixed(2)}deg) scale(${P[2].toFixed(4)})`);
    rkParts.forEach((q) => sty(q, "visibility", grabbed ? "visible" : "hidden")); sty(phC, "opacity", E(c.grab - 0.05, c.grab + 0.15, t, W.lin).toFixed(2));   // the screen wakes as he picks it up
    let H = fh.H;
    const toPh = E(c.reach, c.grab, t, soft) * (1 - E(c.down, c.down + 0.4, t, soft)), Wp = wristOf(P);
    if (t >= c.reach && t < c.down + 0.4 && !grabbed) H = mix2(REST, [Wp[0] + 10, Wp[1] - 8], toPh);
    if (t >= c.take - 0.7) H = fh.H;
    if (grabbed) { setO("kL", 0); poseB("kB", A0, elbow(A0, Wp, 140, 0), Wp, lerp(13, 19.5, pu)); }
    else { setO("kB", 0); drawArm("kL", A0, H, 0, { el: t < PUT1 ? fPut(t, C, A0).el : elbow(A0, H, 150, 0), reach: 240, sleeve: -0.75 }); }
    if (t >= c.reach - 0.3 && t < c.down + 0.5) poseApp(t);

    /* --- Haris --- */
    const hMood = at(t, [[0, "smile"], [s(1) + 0.5, "weigh"], [s(2), "squint"], [e(2) + 0.2, "smile"], [s(5), "grin"], [s(10), "small"], [e(10) + 0.3, "weigh"], [s(12), "happy"], [s(13) + 0.3, "small"], [s(14), "weigh"], [s(15), "hopeful"], [c.shut + 0.1, "small"], [s(17) + 0.6, "weigh"], [s(19) + 1.5, "smile"], [s(20), "hopeful"], [s(21) + 0.3, "stunned"], [c.stick + 0.25, "dead"]]);
    const toTier = (t >= s(2) - 0.2 && t < e(2) + 0.2) || (t >= c.stick - 0.1 && t < c.stick + 0.35);
    const hLook = toTier ? -8 : t >= s(20) && t < c.hold + 0.2 ? -7 : t >= c.stick + 0.35 ? 0 : tw(t, [[0, -5], [s(3), -4], [s(10), 2], [s(12), 0], [s(14), -5], [s(17), -6], [s(20), -6]]);
    const hHead = tw(t, [[0, 3], [s(2) - 0.1, 8, 0.2], [e(2) + 0.2, 3], [s(10), -6], [e(10) + 0.2, 2], [s(12), 5], [c.handDn, 1], [c.shut, 0, 0.12], [s(17), 2], [s(20), -13, 0.2], [c.hold, 0, 0.3], [c.stick + 0.3, 0]]) + (t < c.shut || t > c.hold + 0.4 ? sway(t, 1, 1) : 0) + talk(t, "l2", 1.5) + talk(t, "l10", 1.2) + talk(t, "l12", 1.6) + talk(t, "l15", 1.6) + talk(t, "l20", 1.6);
    const hst = { sit: SIT, noLegs: true, head: hHead, look: hLook, lookY: t >= s(10) && t < e(10) + 0.2 ? 6 : 0, faceX: hLook * 0.7, mood: hMood, bob: t >= c.shut && t < s(17) ? 0 : br(t, 0, 1.2), lean: tw(t, [[0, 0], [s(2) - 0.1, 5, 0.2], [e(2) + 0.2, 0], [s(12), -2], [c.shut, 0, 0.12]]), blink: bk(t, [s(3) + 0.3, s(7) + 0.5, s(11) + 0.4, s(14) + 1.2, s(18) + 0.4, c.cta + 1.1]) };
    pose("haris", hst); noArms("haris");
    /* line 12: points at himself; line 13: the hand goes down slowly, under the cape */
    const pt = E(c.point - 0.1, c.point + 0.15, t, soft) * (1 - E(c.handDn, c.handDn + 0.7, t, soft)), HA = shoulder(HX, FY, 1, hst, 0);
    drawArm("hA", HA, mix2([HX - 40, 560], [HX - 8, 446], pt), 0, { off: pt < 0.02, el: mix2([HX - 92, 520], [HX - 74, 480], pt), sleeve: 0.5 });

    /* --- the bench --- */
    const TX = BX[0], DXb = BX[1];
    const ETOEND = c.etoOut - R4 - 0.003;   // r9: the eto / slump / smirk hold until the cut back to the tier list (v9: c.eto + 0.95, the same frame; now after line 7b)
    const half = E(c.stand - 0.05, c.stand + 0.2, t, soft) * (1 - E(c.pull, c.pull + 0.22, t, soft)), eto = E(c.eto - 0.05, c.eto + 0.15, t, soft) * (1 - E(ETOEND - 0.2, ETOEND, t, soft)), slump = E(c.eto - 0.02, c.eto + 0.3, t, soft) * (1 - E(ETOEND - 0.2, ETOEND, t, soft)), off = E(s(18) - 0.1, s(18) + 0.1, t, soft) * (1 - E(e(18) + 0.3, e(18) + 0.6, t, soft));
    const laugh = t >= c.laugh && t < c.cta, lq = 1 - E(c.cta - 0.15, c.cta, t, soft),   // owner round 10: no laughing in the outro: the bench laugh eases out over 0.15 s and ends at cta (the glass)
      uu = t >= c.uuu - 0.05 && t < c.uuu + 1.1;
    const tMood = at(t, [[0, "smile"], [s(5) - 0.1, "yell"], [c.pull + 0.1, "stern"], [s(7), "smile"], [c.eto + 0.05, "dead"], [c.etoOut, "smile"], [c.uuu - 0.05, "stunnedO"], [c.uuu + 1.1, "smile"], [c.shut, "stunned"], [s(17) + 0.5, "smile"], [s(18) - 0.1, "stern"], [e(18) + 0.4, "weigh"], [c.laugh, "happy"], [c.cta, "weigh"]]);   // r10: no laugh face in the outro (back to his pre-laugh face)
    const tst = { x: 14 * half, sit: lerp(62, 26, half) + 12 * slump, noLegs: true, head: sway(t, 0, 2) + talk(t, "l5", 3) + talk(t, "l18", 3) - 5 * off - 8 * slump, look: 8, faceX: 5, mood: tMood, lean: lerp(2, -6, half) - 3 * off + 7 * slump + (uu ? -4 : 0) + (laugh ? 4 * lq * Math.sin(t * 9) : 0), bob: br(t, 0) + (laugh ? 5 * lq * Math.abs(Math.sin(t * 10)) : 0), blink: bk(t, [s(6) + 0.3, s(17) + 1.2]) };
    pose("tarik", tst); noArms("tarik");
    const dMood = at(t, [[0, "dry"], [s(6), "dead"], [s(7), "dry"], [c.eto + 0.05, "smirk"], [c.etoOut, "dry"], [c.uuu - 0.05, "stunnedO"], [c.uuu + 1.1, "dry"], [c.shut, "stunned"], [s(17) + 0.5, "dry"], [c.laugh, "happy"], [c.cta, "dry"]]);   // r10
    const dst = { sit: 62, noLegs: true, head: sway(t, 2, 2) + talk(t, "l6", 3) + talk(t, "l7b", 3) + 4, look: eto > 0.5 ? 8 : laugh || uu || (t >= c.shut && t < s(17) + 0.5) ? 6 : -3, lookY: eto > 0.5 ? 0 : laugh || uu ? 0 : 5, faceX: 3, mood: dMood, lean: (uu ? -4 : 0) + (laugh ? 4 * lq * Math.sin(t * 9 + 1) : 0), bob: br(t, 1) + (laugh ? 5 * lq * Math.abs(Math.sin(t * 10 + 1)) : 0), blink: bk(t, [s(5) + 0.4, s(19) + 0.6]) };
    pose("dino", dst); noArms("dino");
    { const A = shoulder(TX, FY, 1, tst, 0), B = shoulder(TX, FY, 1, tst, 1), sy = tst.sit - 62;
      let hL = [TX - 26, 548 + sy * 0.5], hR = [TX + 26, 548 + sy * 0.5];
      hR = mix2(hR, [TX + 46, 318], half); hL = mix2(hL, [TX - 72, 468], off); hR = mix2(hR, [TX + 72, 468], off);   // r4: no "eto!" hands for Tarik any more (he lost the argument)
      const up = off, eL = mix2([TX - 48, 506 + sy * 0.4], [TX - 92, 470], up), eR = mix2(mix2([TX + 48, 506 + sy * 0.4], [TX + 92, 470], up), [TX + 84, 392], half);
      drawArm("tA", A, hL, 0, { el: eL, sleeve: 0.8 }); drawArm("tB", B, hR, 1, { el: eR, sleeve: 0.8 });
      const op = off; setO("tPa", op > 0.5 ? 1 : 0); setO("tPb", op > 0.5 ? 1 : 0); setT("tPa", `translate(${f1(hL[0])} ${f1(hL[1])}) rotate(-14)`); setT("tPb", `translate(${f1(hR[0])} ${f1(hR[1])}) scale(-1 1) rotate(-14)`); }
    { const A = shoulder(DXb, FY, 1, dst, 0), B = shoulder(DXb, FY, 1, dst, 1), tug = E(c.pull - 0.25, c.pull - 0.05, t, soft) * (1 - E(c.pull + 0.35, c.pull + 0.65, t, soft));
      const tA = shoulder(TX, FY, 1, tst, 1), hL = mix2(mix2([DXb - 26, 548], [tA[0] + 40, tA[1] + 40], tug), [DXb - 34, 498], eto), hR = mix2([DXb + 12, 528], [DXb + 40, 492], eto);   // r4: "eto!" = the free hand opens out, the phone hand lifts a little
      drawArm("dA", A, hL, 0, { el: elbow(A, hL, 140, 0), sleeve: 0.8 }); setO("dPa", eto > 0.5 ? 1 : 0); setT("dPa", `translate(${f1(hL[0])} ${f1(hL[1])}) rotate(-14)`); drawArm("dB", B, hR, 1, { el: elbow(B, hR, 128, 1), sleeve: 0.8 }); setT("dPh", `translate(${f1(hR[0] - 4)} ${f1(hR[1] - 22)}) rotate(-6) scale(.9)`); }
  }

  /* ================= the clips ================= */
  function clipF(t) {
    poseClock("ckF", CKF, 60, 11 * 60 + 40 * E(c.spin, c.spin + 0.9, t, (x) => x));
    const dm = E(c.dm, c.dm + 0.2, t, W.eb), look = tw(t, [[0, -8], [c.dm + 0.05, 8, 0.14]], 0.14);
    const st = { head: sway(t, 1, 2) + (t > c.dm ? 3 : -2), look, lookY: t > c.dm ? 3 : 0, faceX: look * 0.8, mood: t < c.dm ? "dead" : "weigh", bob: br(t, 0), blink: bk(t, [c.inF + 0.9]) };
    pose("kF", st); noArms("kF");
    const A = shoulder(KF, FY, 1, st, 0), B = shoulder(KF, FY, 1, st, 1), hL = [KF - 102, 420 + br(t, 0.5, 2)], hR = [KF + 102, 420 + br(t, 1.5, 2)];
    drawArm("kFa", A, hL, 0, { el: elbow(A, hL, 150, 0), sleeve: -0.75 }); drawArm("kFb", B, hR, 1, { el: elbow(B, hR, 150, 1), sleeve: -0.75 });
    const w1 = 6 * Math.sin(t * 2.2);
    setA("capeF", "d", `M${f1(hL[0])} ${f1(hL[1])} Q${KF} ${f1(440 + w1)} ${f1(hR[0])} ${f1(hR[1])} L${f1(hR[0] + 18)} 600 Q${KF + 70} ${f1(586 - w1)} ${KF} 604 Q${KF - 70} ${f1(590 + w1)} ${f1(hL[0] - 18)} 600Z`);
    setO("dmF", dm > 0 ? 1 : 0); setT("dmF", `translate(30 330) scale(${(0.6 + 0.4 * dm).toFixed(3)}) translate(-30 -330)`);
    setO("glowF", t > c.dm && t < c.dm + 0.6 ? 1 : 0);
  }
  function clipD(t) {
    const open = E(c.door - 0.3, c.door, t, soft); setT("lfD", `translate(${DX[0]} 0) scale(${(1 - 0.82 * open).toFixed(3)} 1) translate(${-DX[0]} 0)`);
    poseClock("ckD", 430, 30, 17 * 60 + 12);
    const fst = { head: 4 + sway(t, 1, 2) + talk(t, "l4", 2), look: 6, faceX: 4, mood: t < s(4) ? "smile" : "easy", bob: br(t, 0), blink: bk(t, [c.door + 0.5]) };
    pose("fD", fst); noArms("fD");
    /* the boy: lets go on "mali", walks to the second chair, climbs into it */
    const w = E(c.climb, c.climb + 0.7, t, soft), up = E(c.climb + 0.6, c.climb + 0.95, t, soft), lay = W.SETS.clipD.L[6];
    lay.Z = lerp(1147, 1005, w);
    const bx = lerp(-180, 240, w), stp = Math.sin((t - c.climb) * 14) * (w > 0 && w < 1 ? 1 : 0);
    pose("sD", { x: bx + 190, s: 0.6, y: -28 * up, sit: 0, head: 6 * Math.sin(t * 3) - 4, look: w > 0.1 ? 8 : -6, faceX: 4, mood: "grin", bob: br(t, 2) + 4 * Math.abs(stp), legL: 16 * stp, legR: -16 * stp, armL: w < 0.05 ? -40 : -10 + 30 * up, armR: 10 + 30 * up, blink: 0 });
    const A = shoulder(-268, FY, 1, fst, 1), hand = w < 0.05 ? [-200, 500] : mix2([-200, 500], [-250, 520], E(c.climb, c.climb + 0.3, t, soft));
    drawArm("fDa", A, hand, 1, { el: elbow(A, hand, 140, 1), sleeve: 0.8 });
  }
  function clipC(t) {
    const st = { sit: SIT, noLegs: true, head: -3 + sway(t, 1, 1.5) + talk(t, "l9", 1.8), look: -3, faceX: -2, mood: "proud", bob: br(t, 0, 1), blink: bk(t, [c.inC + 0.8]) };
    pose("eC", st); noArms("eC");
    const A = shoulder(0, FY, 1, st, 0), hnd = [-116, 376]; drawArm("eCa", A, hnd, 0, { el: elbow(A, hnd, 150, 0), sleeve: 0.85 });
    const kl = tw(t, [[0, -8], [L9w("Ovako") - 0.15, -9, 0.15]], 0.14), ky = t < L9w("Ovako") - 0.15 ? -2 : 1;
    pose("kC", { head: sway(t, 2, 1.5) - 3, look: kl, lookY: ky, faceX: kl * 0.8, mood: t < L9w("Ovako") ? "weigh" : "dead", bob: br(t, 1), blink: 0 });
  }
  const L9w = () => c.closeC;
  function clipA(t) {
    poseClock("ckA", -235, 20, 17 * 60 + 5);
    const dm = E(c.dmA, c.dmA + 0.2, t, W.eb); setO("dmA", dm > 0 ? 1 : 0); setT("dmA", `translate(705 330) scale(${(0.6 + 0.4 * dm).toFixed(3)}) translate(-705 -330)`); setO("glowA", t > c.dmA && t < c.dmA + 0.6 ? 1 : 0);
    const open = E(c.doorA - 0.04, c.doorA + 0.1, t, soft); setT("lfA", `translate(${DX[0]} 0) scale(${(1 - 0.85 * open).toFixed(3)} 1) translate(${-DX[0]} 0)`);
    const run = E(c.doorA, c.doorA + 0.5, t, soft), lay = W.SETS.clipA.L[2]; lay.Z = lerp(1148, 1000, run);
    const stp = run > 0 && run < 1 ? Math.sin((t - c.doorA) * 16) : 0, pant = t > c.doorA + 0.5 ? Math.abs(Math.sin((t - c.doorA) * 9)) : 0, th = E(c.thumb - 0.15, c.thumb + 0.1, t, soft);
    const st = { x: 160 * run, head: 5 + 3 * pant + sway(t, 1, 2), look: 3, faceX: 2, mood: th > 0.5 ? "grin" : "tired", lean: 6 * (1 - run) + 2 * pant, bob: br(t, 0) + 6 * Math.abs(stp) + 5 * pant, legL: 22 * stp, legR: -22 * stp, armL: 14 * stp, blink: 0 };
    pose("aA", st); { const b = byId("aA"), q = b && b.querySelector(".armR"); if (q) q.setAttribute("opacity", 0); }
    const B = shoulder(-235, FY, 1, st, 1), hnd = mix2([-235 + 160 * run + 56, 520], [-235 + 160 * run + 74, 420], th);
    drawArm("aAa", B, hnd, 1, { el: elbow(B, hnd, 140, 1), sleeve: 0.8 }); setO("aTh", th > 0.5 ? 1 : 0); setT("aTh", `translate(${f1(hnd[0])} ${f1(hnd[1] - 6)})`);
  }
  function clipS(t) {
    poseClock("ckS", -330, 30, 16 * 60 + 59);
    const sd = E(c.inS - 0.15, c.inS + 0.35, t, soft), p2 = t >= c.payS - 0.15, p3 = t >= c.outsideS - 0.07;
    pose("mS1", p2 ? { on: false } : { sit: lerp(20, SIT, sd), noLegs: true, head: sway(t, 1, 1) - 2, look: 0, mood: "dry", bob: br(t, 0, 1), blink: bk(t, [c.inS + 0.9]) });
    const run = t < c.payS - 0.15, jit = run ? 1.6 * Math.sin(t * 46) : 0, stroke = run ? 22 * Math.abs(Math.sin(t * 3.1)) : 0;
    const kst = { head: -4 + sway(t, 2, 1.5), look: -8, lookY: 5, faceX: -6, mood: "dry", bob: br(t, 1), blink: 0 }; pose("kS", kst); { const b = byId("kS"), q = b && b.querySelector(".armL"); if (q) q.setAttribute("opacity", 0); }
    const KA = shoulder(205, FY, 1, kst, 0), CP = [94 + jit, 352 - stroke * 0.6]; const KD = drawArm("kSa", KA, CP, 0, { el: elbow(KA, CP, 150, 0), sleeve: -0.75 }); setT("kSt", `translate(${f1(KD[0] - 4)} ${f1(KD[1] + 6)}) rotate(-66)`);
    const nod = Math.max(0, Math.sin(Math.PI * clamp((t - c.payS - 0.25) / 0.4)));
    const m2 = { head: 6 * nod - 2, headY: 4 * nod, look: 6, lookY: 2, faceX: 4, mood: "dry", bob: br(t, 0), blink: 0 }; pose("mS2", p2 && !p3 ? m2 : { on: false }); { const b = byId("mS2"), q = b && b.querySelector(".armR"); if (q) q.setAttribute("opacity", 0); }
    const give = E(c.payS - 0.12, c.payS + 0.1, t, soft), B2 = shoulder(870, FY, 1, m2, 1), h2 = mix2([930, 520], [1010, 464], give);
    drawArm("mS2a", B2, h2, 1, { off: !p2 || p3, el: elbow(B2, h2, 140, 1), sleeve: 0.85 }); setO("cash", p2 && t >= c.payS - 0.1 ? 1 : 0); setT("cash", `translate(${f1(Math.max(h2[0], 1000))} 458)`);
    const m3 = { head: -4 + sway(t, 1, 1.5), look: -2, lookY: 6, faceX: -2, mood: t > c.stars + 0.3 ? "smile" : "dry", bob: br(t, 0), blink: 0 }; pose("mS3", p3 ? m3 : { on: false }); { const b = byId("mS3"), q = b && b.querySelector(".armL"); if (q) q.setAttribute("opacity", 0); }
    const A3 = shoulder(1800, FY, 1, m3, 0), h3 = [1772, 452]; drawArm("mS3a", A3, h3, 0, { off: !p3, el: elbow(A3, h3, 130, 0), sleeve: 0.85 }); setO("mPh3", p3 ? 1 : 0); setT("mPh3", `translate(${f1(h3[0] + 4)} ${f1(h3[1] - 34)}) rotate(-10)`);
    setO("stS", p3 && t >= c.stars - 0.05 ? 1 : 0); [0, 1, 2, 3, 4].forEach((i) => { const k = E(c.stars + i * 0.09, c.stars + i * 0.09 + 0.14, t, W.eb); setO(`st${i}`, k > 0 ? 1 : 0); setT(`st${i}`, `translate(${-112 + i * 56} 0) scale(${(0.4 + 0.6 * k).toFixed(3)}) translate(${112 - i * 56} 0)`); });
  }

  /* r8: no bubble is up during a push into / pull out of a photo (it would have to fly with the zoom): every one pops out at the push's start (in*)
     or the pull-out's start (out*) and the next pops in once the move has ended (out* + MV); v8 overlapped them by 0.1–0.35 s */
  /* r2: Haris's bubbles (l2, l10, l12, l15, l20), Edin's (l9) and l17 "Zato S…" lowered so the tail reaches the speaker's head (top stays ≥ 420) */
  /* ================= bubbles (dialogue only; Kenan's ranking over a clip is narration: no bubble inside the photo) ================= */
  const B = (id, who, cx, top, a, b, ...lines) => ({ a: a ?? LS(id) - 0.03, b: b ?? LE(id) + 0.06, who, cx, top, lines });
  const bubbles = [
    B("l2", "haris", 760, 640, Math.max(s(2) - 0.03, c.outF + MV), null, "Ovo je lično."),
    B("l3", "kenan", 640, 430, null, c.inD, "D."),
    B("l4", "faruk", 600, 430, null, c.outD, "Može i mali,", "kad smo već tu?"),
    B("l5", "tarik", 520, 440, c.cutD, s(6) - 0.02, "D je gore od F!"),   // owner round 10: on the cut to the bench (was outD + MV + 0.02 = 12.41)
    B("l6", "dino", 600, 440, null, null, "Nema šanse."),
    B("l7", "kenan", 560, 440, null, c.eto - 0.02, "D bar plati", "dvojicu."),   // owner round 4
    B("l7b", "dino", 600, 440, null, c.etoOut, "Jesam reko."),   // owner round 9: as "Nema šanse."; out at the cut back to the tier list
    B("l8", "kenan", 640, 430, c.etoOut, c.inC, "C."),
    Object.assign(B("l9", "edin", 360, 640, s(9) - 0.03, c.closeC, "Malo."), { follow: 1 }), Object.assign(B("l9", "edin", 720, 640, c.closeC + 0.02, c.outC, "Ovako."), { follow: 1 }),   // r2: over Edin's head, riding with it
    B("l10", "haris", 740, 570, Math.max(s(10), c.outC + MV), null, "Ja sam ti", "pokazao jednom..."),
    B("l11", "kenan", 640, 430, null, c.inA, "A."),
    B("l12", "haris", 760, 640, Math.max(s(12) - 0.03, c.outA + MV), null, "To sam ja!"),
    B("l13", "kenan", 640, 430, null, null, "Ti ne javiš."),
    B("l14", "kenan", 640, 430, null, c.inS, "S."),
    B("l15", "haris", 760, 640, Math.max(s(15) - 0.03, c.outS + MV), s(16), "Pa to sam..."),
    Object.assign(B("l16", "kenan", 520, 470, null, null, "S šuti."), { slot: 1 }),   // r8: top 430 → 470: it rides the 0.5 s push to TWO up by ~40 px (ends ≥ 420)
    /* r8: the push onto the phone (grab + 0.1, 0.6 s) would carry this bubble off the right edge: it pops out at the push and back in after it */
    B("l17", "kenanA", 560, 500, null, c.grab + 0.1, "Zato S ima svoju cijenu."),
    B("l17", "kenanA", 560, 500, c.grab + 0.7, LS("l17") + (LE("l17") - LS("l17")) * 0.4, "Zato S ima svoju cijenu."),
    B("l17", "kenanA", 560, 430, LS("l17") + (LE("l17") - LS("l17")) * 0.4, s(18) - 0.06, "Posebni klijenti,", "Mirza, minus dvadeset."),   // r8: out at the hard cut to the bench (v8 hung on 1 frame past it)
    B("l18", "tarik", 520, 440, s(18) - 0.03, s(18) + 1.0, "A mi ostali?"),
    B("l19", "kenanA", 560, 430, s(18) + 1.0, c.tapInfo - 0.1, "Svako šesto šišanje", "besplatno."),
    B("l19", "kenanA", 560, 430, c.tapInfo - 0.1, null, "Ko ne dođe,", "ne broji se."),
    B("l20", "haris", 740, 580, c.putDown + 0.45, null, "A ja?", "Jesam li S?"),   // r8: pops in once the move to TS has ended (0.32 s after the voice starts) and stands still
    B("l21", "kenan", 600, 430, null, c.cta, "Sad si možda B."),   // owner round 6
  ];
  const hp = (x, y, Zl) => () => ({ x, y, Zl });
  const V2 = {
    sets: [["shop", {}, "shop"], ["clipF", { pip: 1 }], ["clipD", { pip: 1 }], ["clipC", { pip: 1 }], ["clipA", { pip: 1 }], ["clipS", { pip: 1 }]],
    shot, pose: { shop, clipF, clipD, clipC, clipA, clipS }, bubbles, sharp: [[0, 99]], init: mountPhones,
    heads: { kenan: hp(KX, 236, 985), kenanF: (t) => ({ scr: pipScr(t, 985, KF, 226) }),   // r7: kenanF = Kenan inside the F clip (line 1's second bubble)
      kenanA: hp(KX, 236, 985), haris: hp(HX - 16, 306, 1000), tarik: hp(BX[0], 290, BZ), dino: hp(BX[1], 290, BZ),
      faruk: (t) => ({ scr: pipScr(t, 1148, -268, 220) }), edin: (t) => ({ scr: pipScr(t, 1000, -16, 290) }) },
  };

  /* ================= owner round 7: the opening (τ < SPLIT) (replaces round 6's) =================
     Frame 0: full light, Haris in the chair (half cut) mid-turn to the mirror; the tier list is empty (S–F, "KLIJENTI"); Kenan at his spot (KX),
     the clipper running at Haris's head. h1 Haris: "Kakva su ovo slova, brate?"  As he ends Kenan switches the clipper off (clipDie) and lowers it
     to his side, still in his hand (clipArm). h2 Kenan: "Eh, pazi sad ovo. Tier lista klijenata."  On "pazi" his free hand takes the top polaroid
     off the stack (reachP, liftP) and lifts it up beside his head, face to us, 1.8× (upP, r4); held there, then from putP the one move onto the
     F row (fPut, r5), the slap on "ef" in line 1. From SPLIT (= putP) on, shop() draws him (its F branch is the same fPut). */
  const F0 = -SHIFT, SPLIT = c.putP;                         // film frame 0 on the τ clock; the hand-over to shop()
  const OPEN = cam(-50, 322, 2.0), TS0 = cam(-90, 320, 2.0);   // a little more of Haris at frame 0, easing into v2's tier two-shot by SPLIT
  /* r8: the opening holds v2's tier two-shot from frame 0 (v8 crept OPEN → TS0 over 3.8 s with an idle drift); OPEN kept for reference */
  const openShot = () => ({ s: "shop", C: Object.assign({}, TS0) });
  function opening(t, C) {
    shop(t, C);                                              // v2's set at τ < 0 (bench, shelf, empty rows), then the opening's own acting on top
    /* --- Kenan --- */
    const kLook = tw(t, [[-99, 7], [c.clipDie - 0.05, -7], [c.reachP - 0.1, -8]], 0.2);
    const kst = { head: tw(t, [[-99, 3], [c.clipDie - 0.05, -3], [c.reachP, -4]]) + sway(t, 2) + talk(t, "h2", 1.4), look: kLook,
      lookY: tw(t, [[-99, 5], [c.clipDie - 0.05, 6], [c.lowK + 0.35, -2]], 0.2), faceX: kLook * 0.8, mood: "dry", bob: br(t, 1.4), lean: 3 * (1 - E(c.clipDie - 0.12, c.clipDie + 0.1, t, soft)), blink: bk(t, [LS("h1") + 0.3]) };
    pose("ken", kst); noArms("ken");
    const A0b = shoulder(KX, FY, 1, kst, 0), A1 = shoulder(KX, FY, 1, kst, 1);
    clipArm(t, A1, C);                                       // the clipper hand: running → off → lowered to his side, in his hand
    /* the free hand: rest → the stack → (r4) UP beside his head, the photo face to us at 1.8× → (r5) onto the F row (fPut) */
    const src = onZ(WZ, STACK[0], STACK[1], 985, C);
    let H = REST, sc = 1;
    if (t >= c.reachP) H = mix2(REST, src, soft((t - c.reachP) / (c.liftP - c.reachP)));
    if (t >= c.liftP) { const b = soft((t - c.liftP) / (c.upP - c.liftP)); H = mix2(src, SHOW, b); H[0] -= 18 * Math.sin(Math.PI * b); sc = lerp(1, BIG, b); }
    if (t >= c.upP) { H = held2(t); sc = BIG; }
    let fel = null;
    if (t >= c.putP) ({ H, sc, el: fel } = fPut(t, C, A0b));
    setO("kB", 0); drawArm("kL", A0b, H, 0, { el: fel || elbow(A0b, H, 150, 0), reach: 240, sleeve: -0.75 });
    /* the F polaroid: in the hand from liftP (it opens up off the stack like v2's pick-ups); the hand holds its bottom edge, so at 1.8× the
       photo sits higher above the fist (−30 × scale) and nothing of his arm or hand covers the drawn face; r5: its tape strip is on from the shelf */
    const held = t >= c.liftP; setO("polF", held ? 1 : 0); setO("tpF", 1);
    if (held) { const q = onZ(985, H[0] + 6, H[1] - 30 * sc, WZ, C), sy = lerp(0.06, 1, soft((t - c.liftP) / 0.16)); setT("polF", `translate(${f1(q[0])} ${f1(q[1])}) rotate(-8) scale(${sc.toFixed(3)} ${(sc * sy).toFixed(3)})`); }
    tapeAt(false, kst, H);
    /* --- Haris: mid-turn to the mirror at frame 0, squinting at the letters through h1; he watches Kenan and the photo; v2's pose by SPLIT --- */
    const back2 = c.upP + 0.2;
    const hLook = tw(t, [[-99, 6], [F0 - 0.2, -8, 0.5], [back2, -5, 0.3]]);
    const hst = { sit: SIT, noLegs: true, head: tw(t, [[-99, -3], [F0 - 0.2, 6, 0.55], [back2, 3, 0.3]]) + sway(t, 1, 1) + talk(t, "h1", 1.5), look: hLook, lookY: 0, faceX: hLook * 0.7,
      mood: at(t, [[-99, "squint"], [LE("h1") + 0.1, "weigh"], [SPLIT, "smile"]]), bob: br(t, 0, 1.2), lean: tw(t, [[-99, 0], [F0 - 0.2, 3, 0.55], [back2, 0, 0.3]]), blink: bk(t, [LE("h1") + 0.15]) };
    pose("haris", hst); noArms("haris");
  }
  const sh = (b) => (b.a < 0 ? Object.assign({}, b, { a: 0 }) : b);   // bubbles run on τ (engine EP.tb); V2's bubbles start at τ ≥ 0
  /* r7: line 1 is two bubbles in sequence: the first beside Kenan in the shop until the push into the F photo, the second on Kenan inside the clip */
  const openBubs = [
    B("h1", "haris", 760, 580, null, null, "Kakva su ovo", "slova, brate?"),
    B("h2", "kenan", 680, 430, null, LS("l1") - 0.03, "Eh, pazi sad ovo.", "Tier lista klijenata."),
    B("l1", "kenan", 640, 430, null, c.inF, "U F ti ide ko ne dođe,"),
    B("l1", "kenanF", 470, 420, c.inF + MV, c.outF, "ne javi, a sutra pita", "jesi slobodan."),
  ];
  /* the clip sets' layer switches (clipD's boy) run on τ too */
  for (const n of ["clipF", "clipD", "clipC", "clipA", "clipS"]) { const f = W.SET[n]; W.SET[n] = (o, w) => f(o, w).map((l) => (l.on ? Object.assign({}, l, { on: (t) => l.on(TAU(t)) }) : l)); }
  const tau = (fn) => (t, C) => fn(TAU(t), C);
  return {
    sets: V2.sets, sharp: V2.sharp, init: V2.init, tb: TAU, ta: TA,
    shot: (t) => (TAU(t) >= SPLIT ? V2.shot(TAU(t)) : openShot(TAU(t))),
    pose: { shop: (t, C) => (TAU(t) >= SPLIT ? shop(TAU(t), C) : opening(TAU(t), C)), clipF: tau(clipF), clipD: tau(clipD), clipC: tau(clipC), clipA: tau(clipA), clipS: tau(clipS) },
    bubbles: openBubs.concat(V2.bubbles.map(sh)),
    heads: Object.fromEntries(Object.entries(V2.heads).map(([k, f]) => [k, (t) => f(TAU(t))])),
  };
};
