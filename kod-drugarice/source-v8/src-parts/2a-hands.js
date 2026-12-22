  /* ================= v5: MIRO'S HANDS (from bivsa) =================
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
  const KARM = () => {
    const K = [], at = (t, d, Lh, Rh, o = {}) => K.push(Object.assign({ t, d, h: [Lh, Rh] }, o)), H = (p, h, o) => Object.assign({ p, h }, o);
    const sn = (w, a, ph = 0) => (t) => a * Math.sin(t * w + ph);
    /* he is cutting: the comb lifts, the scissors snip */
    at(0, 0, H((t) => [-92 + 4 * Math.sin(t * 2.2), 166 + 7 * Math.sin(t * 4.4)], "grip", { a: 124, e: [-138, 112] }), H((t) => [166, 200 + 7 * Math.sin(t * 4.4 + 0.8)], "grip", { a: -112 }));
    /* "Zasto, kakav je?": both tools away from the head, a small shrug */
    at(c.q + 0.06, 0.26, H((t) => [-132, 124 + 3 * Math.sin(t * 5)], "grip", { a: -24, e: [-92, 190] }), H((t) => [150, 168 + 3 * Math.sin(t * 5 + 1)], "grip", { a: 12, e: [142, 236] }));
    /* he goes on cutting while he listens */
    at(c.desc + 0.06, 0.28, H((t) => [-92 + 4 * Math.sin(t * 2.2), 166 + 7 * Math.sin(t * 4.4)], "grip", { a: 124, e: [-138, 112] }), H((t) => [166, 200 + 7 * Math.sin(t * 4.4 + 0.8)], "grip", { a: -112 }));
    /* he has seen the newspaper: a hand at the mouth, the other one points down at him */
    at(c.know - 0.02, 0.2, H((t) => [-118 + 6 * Math.sin((t - c.know) * 15), 168], "point", { a: -110, e: [-43, 141] }), H([102, 80], "flat", { a: -22 }), { cut: 1 });
    /* "Mozda je bolje da sutimo": palms down, quietly */
    at(c.hush, 0.22, H((t) => [-112, 150 + 10 * Math.sin((t - c.hush) * 10)], "flat", { a: -46, e: [-80, 206] }), H((t) => [174, 152 + 10 * Math.sin((t - c.hush) * 10)], "flat", { a: 42, e: [146, 212] }));
    /* he goes on: NO, NO, the palms cross */
    const W = (t) => Math.sin((t - c.best) * 14);
    at(c.best + 0.3, 0.16, H((t) => [2 + 15 * W(t), 130], "open", { a: (t) => 32 + 13 * W(t), e: [-72, 172] }), H((t) => [114 - 15 * W(t), 130], "open", { a: (t) => -32 - 13 * W(t), e: [188, 172] }));
    /* "kod drugarice": hands on his own cheeks */
    at(c.peek + 0.1, 0.2, H((t) => [-18, 68 + sn(24, 1.2)(t)], "flat", { a: 13, e: [-44, 160] }), H((t) => [134, 68 + sn(24, 1.2, 2)(t)], "flat", { a: -13, e: [160, 160] }));
    /* "A kako se zove cura?": he cannot look; one eye comes out for the name */
    at(c.name + 0.3, 0.18, H((t) => [29, 50 + sn(8, 1.5)(t)], "flat", { a: 12, e: [-20, 146] }), H((t) => [88, 50 + sn(8, 1.5)(t)], "flat", { a: -12, e: [136, 146] }));
    at(c.bat, 0.22, H([29, 51], "flat", { a: 12, e: [-20, 146] }), H((t) => [108, 92 + sn(7, 1.5)(t)], "flat", { a: -12, e: [142, 176] }));
    /* the colour is back: he is cutting again */
    at(c.fix, 0.2, H((t) => [-92 + 4 * Math.sin(t * 2.2), 166 + 7 * Math.sin(t * 4.4)], "grip", { a: 124, e: [-138, 112] }), H((t) => [166, 200 + 7 * Math.sin(t * 4.4 + 0.8)], "grip", { a: -112 }), { cut: 1 });
    return K;
  };
  let KTRK = null;
  const val = (v, t) => (typeof v === "function" ? v(t) : v);
  function kenHand(side, t, A, off) {
    KTRK = KTRK || KARM(); let i = KTRK.length - 1; while (i > 0 && t < KTRK[i].t) i--;
    const k = KTRK[i], q = k.h[side], P = (h) => { const p = val(h.p, t); return [p[0] + off[0], p[1] + off[1]]; };
    const elb = (h, W) => (h.e ? [h.e[0] + off[0], h.e[1] + off[1]] : elbowOf(A, W, side));
    const ang = (h, W) => { if (h.a !== undefined) return val(h.a, t); const e = elb(h, W); return Math.atan2(W[1] - e[1], W[0] - e[0]) * 180 / Math.PI + 90 + (h.r || 0); };
    if (!i || k.cut || !k.d) { const W = P(q); return { W, a: ang(q, W), h: q.h, e: elb(q, W) }; }
    const o = KTRK[i - 1].h[side], p = E(k.t, k.t + k.d, t, (x) => backO(x, 0.9)), W0 = P(o), W1 = P(q), W = L2(W0, W1, p), a0 = ang(o, W0); let da = ang(q, W1) - a0; da = ((da + 540) % 360 + 360) % 360 - 180;
    return { W, a: a0 + da * p, h: p < 0.45 ? o.h : q.h, e: L2(elb(o, W0), elb(q, W1), clamp(p)) };
  }
  function drawKenArm(id, hid, A, side, t, off) {
    const R = kenHand(side, t, A, off), e = R.e, g = byId(id);
    /* v8 (owner: the wrists looked strange): a hand never bends more than 32 degrees from its forearm */
    { const fa = Math.atan2(R.W[0] - e[0], e[1] - R.W[1]) * 180 / Math.PI, d = (((R.a - fa + 180) % 360) + 360) % 360 - 180; if (Math.abs(d) > 32) R.a = fa + 32 * Math.sign(d); }
    g.querySelector(".hd").setAttribute("opacity", 0);
    g.querySelector(".sk").setAttribute("d", `M${f1(A[0])} ${f1(A[1])} L${f1(e[0])} ${f1(e[1])} L${f1(R.W[0])} ${f1(R.W[1])}`);
    g.querySelector(".sl").setAttribute("d", `M${f1(A[0])} ${f1(A[1])} L${f1(lerp(A[0], e[0], 0.66))} ${f1(lerp(A[1], e[1], 0.66))}`);
    setHand(hid, R.h, R.W, R.a, side); return R;
  }
