  /* ================= the barbers' HANDS (from kod-drugarice) =================
     Real drawn hands (wrist = 0,0; fingers towards -y; the thumb on +x, mirrored for his other hand) + one continuous gesture track.
     Coordinates are Kenan's own (the shop at rest); his step (st.x, st.y) is added. a = the hand's absolute angle, r = relative to the forearm. */
  const HO = "#B27B4C";
  const hStroke = (d, col, w) => `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hShape = (L, over = "") => L.map(([d, w]) => hStroke(d, HO, w + 4.5)).join("") + L.map(([d, w]) => hStroke(d, S.b, w)).join("") + (over ? hStroke(over, HO, 2.6) : "") + hStroke("M0 10 V-6", S.b, 26);
  const PALM = ["M0 -16 V-27", 36];
  const HPOSE = {
    open: hShape([PALM, ["M-13 -30 L-25 -62", 11.5], ["M-5 -36 L-9 -76", 12.5], ["M6 -36 L9 -78", 12.5], ["M14 -30 L26 -68", 12.5], ["M12 -10 Q28 -14 40 -32", 13]]),
    flat: hShape([PALM, ["M12 -10 Q25 -20 25 -40", 12], ["M-13 -30 V-60", 11.5], ["M-4.5 -36 V-73", 12], ["M4.5 -36 V-75", 12], ["M13 -30 V-66", 12]], "M-9 -40 V-60 M0 -40 V-68 M9 -40 V-63"),
    grip: hShape([["M0 -12 V-26", 34], ["M-13 -8 H11", 11], ["M-15 -18 H13", 11.5], ["M-15 -28 H13", 11.5], ["M-13 -38 H12", 11]], "M-16 -13 H10 M-17 -23 H12 M-16 -33 H11"),
    point: hShape([PALM, ["M13 -30 L15 -82", 13], ["M3 -34 V-42", 12.5], ["M-7 -33 V-40", 12], ["M-15 -28 V-33", 10.5], ["M18 -8 Q14 -22 -6 -23", 12]], "M-2 -36 V-44 M-11 -34 V-40"),
    thumb: hShape([["M-5 -14 H9", 36], ["M-9 -26 L-13 -62", 14]], "M6 -23 H24 M6 -14 H25 M6 -5 H23"),
  };
  const kHand = (id) => `<g id="${id}">${Object.entries(HPOSE).map(([k, h]) => `<g class="h-${k}" opacity="0">${h}</g>`).join("")}</g>`;
  const setHand = (id, pose, W, a, side) => { const g = byId(id); for (const e of g.children) { const v = e.getAttribute("class") === `h-${pose}` ? 1 : 0; if (e.getAttribute("opacity") !== String(v)) e.setAttribute("opacity", v); }
    setA(id, "transform", `translate(${f1(W[0])} ${f1(W[1])}) rotate(${f1(a)}) scale(${side ? -1.06 : 1.06} 1.06)`); };
  /* two equal halves; the elbow falls down + outwards, never up */
  const ARM_LEN = 264;
  function elbowOf(A, W, side) { const dx = W[0] - A[0], dy = W[1] - A[1], len = Math.hypot(dx, dy) || 1, s = side ? 1 : -1, b = len < ARM_LEN ? Math.sqrt((ARM_LEN / 2) ** 2 - (len / 2) ** 2) : 5;
    let nx = dy / len, ny = -dx / len; if (nx * s * 0.6 + ny < 0) { nx = -nx; ny = -ny; } const ex = (A[0] + W[0]) / 2 + nx * b; return [side ? Math.max(ex, A[0] + 4) : Math.min(ex, A[0] - 4), (A[1] + W[1]) / 2 + ny * b]; }   // never across his own chest
  const H = (p, h, o) => Object.assign({ p, h }, o), sn = (w, a, ph = 0) => (t) => a * Math.sin(t * w + ph);
  const CUT_L = (a = 1) => H((t) => [-92 + 4 * Math.sin(t * 2.2), 166 + 7 * a * Math.sin(t * 4.4)], "grip", { a: 124, e: [-138, 112] }), CUT_R = (a = 1) => H((t) => [166, 200 + 7 * a * Math.sin(t * 4.4 + 0.8)], "grip", { a: -112 });
  /* each track: [time, blend, left hand, right hand, options]; cut = no blend (a camera cut) */
  const BAGY = (t) => 2.5 * Math.sin(t * 3.1);
  const REST_L = (a = 1) => H((t) => [-34, 292 + 2 * a * Math.sin(t * 2)], "grip", { a: -158, e: [-52, 212] }), REST_R = (a = 1) => H((t) => [148, 292 + 2 * a * Math.sin(t * 2 + 1)], "grip", { a: 158, e: [166, 212] });
  const BAG_L = () => H((t) => [4, 132 + BAGY(t)], "grip", { a: 30, e: [-50, 220] }), BAG_R = () => H((t) => [116, 132 + BAGY(t)], "grip", { a: -30, e: [170, 220] });
  const PAP_L = () => H((t) => [-58, 190 + 2 * Math.sin(t * 2.2)], "grip", { a: 4, e: [-64, 262] }), PAP_R = () => H((t) => [178, 190 + 2 * Math.sin(t * 2.2)], "grip", { a: -4, e: [184, 262] });
  const TRK = {
    /* the barber */
    fr: () => [
      [0, 0, BAG_L(), BAG_R()],
      [c.court + 0.08, 0.16, H((t) => [-18, 68 + sn(24, 1.2)(t)], "flat", { a: 13, e: [-44, 160] }), H((t) => [134, 68 + sn(24, 1.2, 2)(t)], "flat", { a: -13, e: [160, 160] })],
      [c.town, 0, CUT_L(), CUT_R(), { cut: 1 }],
      /* v2: the "hands off my client" press beat is cut (it lived between c.press and c.ring) */
      [c.ring, 0, REST_L(), REST_R(), { cut: 1 }],
      [c.pick, 0, REST_L(), H((t) => [176, 216 + 3 * Math.sin(t * 4)], "open", { a: 14, e: [170, 270] }), { cut: 1 }],
      [c.no, 0.1, REST_L(), H((t) => [196, 122 + 2 * Math.sin(t * 9)], "flat", { a: 12, e: [178, 206] })],
      [c.ring2, 0, REST_L(), REST_R(), { cut: 1 }],
      [c.offer - 0.02, 0, REST_L(), H((t) => [176, 216 + 3 * Math.sin(t * 4)], "open", { a: 14, e: [170, 270] }), { cut: 1 }],
      [c.eyes, 0.16, REST_L(), H((t) => [200, 130 + 3 * Math.sin(t * 12)], "open", { a: 18, e: [176, 210] })],
      [c.sweep, 0, BAG_L(), BAG_R(), { cut: 1 }],
      [c.who, 0, CUT_L(), CUT_R(), { cut: 1 }],
      [c.back, 0, REST_L(), H((t) => [186, 180 + 4 * Math.sin(t * 10)], "open", { a: 16, e: [172, 250] }), { cut: 1 }],
      [c.law, 0, REST_L(), REST_R(), { cut: 1 }],
      [c.letter + 0.04, 0.16, PAP_L(), PAP_R()],
      [c.money, 0.2, H((t) => [-46, 220 + 2 * Math.sin(t * 3)], "grip", { a: 6, e: [-64, 290] }), H((t) => [166, 210 + 2 * Math.sin(t * 3)], "grip", { a: -6, e: [184, 280] })],
      [c.night, 0, H((t) => [-34, 292 + 2 * Math.sin(t * 2)], "grip", { a: -150, e: [-48, 216] }), H((t) => [140, 292 + 2 * Math.sin(t * 2 + 1)], "grip", { a: 150, e: [158, 216] }), { cut: 1 }],
      [c.phIn + 0.2, 0, REST_L(), REST_R(), { cut: 1 }],
    ],
    /* the collector: he shows them one by one, then takes his */
    co: () => [
      [0, 0, H((t) => [-8, 236 + 2 * Math.sin(t * 2)], "grip", { a: 60, e: [-58, 256] }), H((t) => [128, 236 + 2 * Math.sin(t * 2)], "grip", { a: -60, e: [178, 256] })],
      [c.f1 - 0.06, 0.16, H((t) => [-112, 76 + 2 * Math.sin(t * 5)], "flat", { a: -20, e: [-84, 168] }), H([128, 250], "grip", { a: -60, e: [178, 266] })],
      [c.f2 - 0.06, 0.16, H((t) => [-72, 110 + 2 * Math.sin(t * 5)], "open", { a: 4, e: [-76, 196] }), H((t) => [192, 110 + 2 * Math.sin(t * 5)], "open", { a: -4, e: [196, 196] })],
      [c.f3 - 0.06, 0.16, H([-8, 250], "grip", { a: 60, e: [-58, 266] }), H((t) => [232, 76 + 2 * Math.sin(t * 5)], "flat", { a: 20, e: [204, 168] })],
      [c.mine - 0.04, 0.2, H((t) => [-24, 216 + 2 * Math.sin(t * 3)], "grip", { a: 10, e: [-50, 284] }), H((t) => [144, 216 + 2 * Math.sin(t * 3)], "grip", { a: -10, e: [170, 284] })],
      [c.nope, 0, H((t) => [-24, 196 + 2 * Math.sin(t * 3)], "grip", { a: 10, e: [-50, 264] }), H((t) => [144, 196 + 2 * Math.sin(t * 3)], "grip", { a: -10, e: [170, 264] }), { cut: 1 }],
      [c.nope + 0.14, 0.14, H((t) => [122, 214 + 1.2 * Math.sin(t * 26)], "grip", { a: 78, e: [-30, 262] }), H((t) => [-2, 254 + 1.2 * Math.sin(t * 26)], "grip", { a: -78, e: [152, 292] })],
      [c.end1, 0, H((t) => [-156, 214 + 2 * Math.sin(t * 3)], "grip", { a: -14, e: [-104, 284] }), H([150, 292], "grip", { a: 158, e: [166, 212] }), { cut: 1 }],
      [c.pay, 0.2, H((t) => [-156, 214 + 2 * Math.sin(t * 3)], "grip", { a: -14, e: [-104, 284] }), H((t) => [196, 196 + 2 * Math.sin(t * 4)], "grip", { a: 12, e: [180, 272] })],
      [c.keep, 0.16, H((t) => [90, 250 + 2 * Math.sin(t * 3)], "grip", { a: 80, e: [-50, 286] }), H((t) => [226, 206 + 2 * Math.sin(t * 4)], "grip", { a: 18, e: [194, 280] })],
    ],
  };
  const TRKC = {};
  const val = (v, t) => (typeof v === "function" ? v(t) : v);
  function kenHand(trk, side, t, A, off) {
    const K = TRKC[trk] || (TRKC[trk] = TRK[trk]().map(([t0, d, a, b, o]) => Object.assign({ t: t0, d, h: [a, b] }, o)));
    let i = K.length - 1; while (i > 0 && t < K[i].t) i--;
    const k = K[i], q = k.h[side], P = (h) => { const p = val(h.p, t); return [p[0] + off[0], p[1] + off[1]]; };
    const elb = (h, W) => (h.e ? [h.e[0] + off[0], h.e[1] + off[1]] : elbowOf(A, W, side));
    const ang = (h, W) => { if (h.a !== undefined) return val(h.a, t); const e = elb(h, W); return Math.atan2(W[1] - e[1], W[0] - e[0]) * 180 / Math.PI + 90 + (h.r || 0); };
    if (!i || k.cut || !k.d) { const W = P(q); return { W, a: ang(q, W), h: q.h, e: elb(q, W) }; }
    const o = K[i - 1].h[side], p = E(k.t, k.t + k.d, t, (x) => backO(x, 0.9)), W0 = P(o), W1 = P(q), W = L2(W0, W1, p), a0 = ang(o, W0); let da = ang(q, W1) - a0; da = ((da + 540) % 360 + 360) % 360 - 180;
    return { W, a: a0 + da * p, h: p < 0.45 ? o.h : q.h, e: L2(elb(o, W0), elb(q, W1), clamp(p)) };
  }
  function drawKenArm(id, hid, trk, A, side, t, off, long) {
    const R = kenHand(trk, side, t, A, off), e = R.e, g = byId(id);
    /* a hand never bends more than 32 degrees from its forearm */
    { const fa = Math.atan2(R.W[0] - e[0], e[1] - R.W[1]) * 180 / Math.PI, d = (((R.a - fa + 180) % 360) + 360) % 360 - 180; if (Math.abs(d) > 32) R.a = fa + 32 * Math.sign(d); }
    g.querySelector(".hd").setAttribute("opacity", 0);
    g.querySelector(".sk").setAttribute("d", `M${f1(A[0])} ${f1(A[1])} L${f1(e[0])} ${f1(e[1])} L${f1(R.W[0])} ${f1(R.W[1])}`);
    g.querySelector(".sl").setAttribute("d", long ? `M${f1(A[0])} ${f1(A[1])} L${f1(e[0])} ${f1(e[1])} L${f1(lerp(e[0], R.W[0], 0.72))} ${f1(lerp(e[1], R.W[1], 0.72))}` : `M${f1(A[0])} ${f1(A[1])} L${f1(lerp(A[0], e[0], 0.66))} ${f1(lerp(A[1], e[1], 0.66))}`);
    setHand(hid, R.h, R.W, R.a, side); return R;
  }
