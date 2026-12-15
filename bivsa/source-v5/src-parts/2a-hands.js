  /* ================= v5: KENAN'S HANDS =================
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
    at(0, 0, H((t) => [-52 + 4 * Math.sin(t * 2.2), 222 + 7 * Math.sin(t * 4.4)], "grip", { a: 134, e: [-50, 160] }), H((t) => [150, 236 + 7 * Math.sin(t * 4.4 + 0.8)], "grip", { a: -118 }));
    /* "A za koga?": both tools away from the head, a small shrug */
    at(c.two + 0.02, 0.26, H((t) => [-112, 196 + 3 * Math.sin(t * 5)], "grip", { a: -24 }), H((t) => [112, 214 + 3 * Math.sin(t * 5 + 1)], "grip", { a: 14, e: [176, 196] }));
    /* Damir? he looks down at the man in the chair, the tools stop in the air */
    at(c.shrug + 0.3, 0.3, H((t) => [-96, 226 + sn(21, 1.3)(t)], "grip", { a: 146, e: [-96, 146] }), H((t) => [146, 222 + sn(23, 1.3)(t)], "grip", { a: -140 }));
    /* "Samo me sredi": both palms up, stop */
    at(c.dig - 0.02, 0.24, H((t) => [-70, 122 + sn(19, 2)(t)], "open", { a: -14 }), H((t) => [160, 122 + sn(19, 2, 1)(t)], "open", { a: 12 }), { cut: 1 });
    /* NO, NO: the palms cross in front of him */
    const W = (t) => Math.sin((t - c.no) * 15);
    at(c.no, 0.14, H((t) => [10 + 46 * W(t), 132 + 6 * Math.abs(W(t))], "open", { a: (t) => -6 + 16 * W(t), e: [-46, 212] }), H((t) => [106 - 46 * W(t), 138 + 6 * Math.abs(W(t))], "open", { a: (t) => 6 - 16 * W(t), e: [162, 212] }));
    /* IT IS HIM: a hand at the mouth, the finger down at the groom */
    at(c.him, 0.18, H([-58, 74], "flat", { a: 24 }), H((t) => [118, 182 + 13 * Math.sin((t - c.him) * 17)], "point", { a: -146 }));
    /* the groom speaks: both hands on his own cheeks */
    at(c.gFace + 0.02, 0.2, H((t) => [-34, 70 + sn(24, 1.2)(t)], "flat", { a: 13 }), H((t) => [150, 70 + sn(24, 1.2, 2)(t)], "flat", { a: -13 }));
    /* "kasnio": he cannot look */
    at(c.palm - 0.1, 0.16, H((t) => [24, 46 + sn(8, 1.5)(t)], "flat", { a: 8, e: [-58, 152] }), H((t) => [94, 46 + sn(8, 1.5)(t)], "flat", { a: -8, e: [174, 152] }));
    /* "A danas uranio?": one eye comes out */
    at(c.clock - 0.1, 0.22, H([24, 47], "flat", { a: 8, e: [-58, 152] }), H((t) => [118, 96 + sn(7, 1.5)(t)], "flat", { a: -12, e: [182, 176] }));
    /* last night, closing time: the towel over the forehead, then the push = thumb up */
    at(c.shelf - 0.02, 0, H([6, 276], "grip", { r: 0 }), H((t) => [118 + 30 * Math.sin(t * 9), -84 + 7 * Math.cos(t * 9)], "grip", { a: -62 }), { cut: 1 });
    at(c.push + 0.1, 0.24, H((t) => [-92, 52 - 5 * Math.abs(Math.sin((t - c.push) * 9))], "thumb", { a: -4 }), H([186, 40], "grip", { a: 10 }));
    /* the cape: a firm grip on both shoulders, a small lift, OFF, ta-da */
    at(c.shelfOut - 0.02, 0, H([-92, 352], "grip", { a: 176 }), H([100, 352], "grip", { a: -176 }), { cut: 1 });
    at(c.off - 0.16, 0.14, H([-92, 336], "grip", { a: 172 }), H([100, 336], "grip", { a: -172 }));
    at(c.off, 0.2, H([-30, 176], "grip", { a: 60 }), H([206, 8], "grip", { a: 34 }));
    at(c.off + 0.34, 0.28, H((t) => [-112, 232 + sn(6, 2)(t)], "open", { a: -62 }), H((t) => [188, 214 + sn(6, 2, 1)(t)], "open", { a: 56 }));
    /* the close-up on Adnan: his hands go down, out of that frame */
    at(c.look - 0.04, 0.14, H([-18, 300], "flat", { a: 176, e: [-34, 206] }), H([134, 300], "flat", { a: -176, e: [150, 206] }));
    /* "Majstore, sredi ga": thumb up, two nods with it */
    at(c.stand + 0.06, 0.26, H([-16, 232], "flat", { r: 0 }), H([132, 232], "flat", { r: 0 }));
    at(c.toBarber + 0.3, 0.24, H((t) => [20, 172 - 8 * Math.abs(Math.sin((t - c.toBarber) * 6))], "thumb", { a: -6 }), H([116, 226], "grip", { a: -92, e: [196, 176] }));
    /* the chair: the finger up ("u šest"), the open palm ("kako ćemo?"), thumb up */
    at(c.chair - 0.02, 0, H((t) => [-150, 214 + sn(2.6, 5)(t)], "grip", { a: -8 }), H([176, 178], "open", { a: 30 }), { cut: 1 });
    at(c.six, 0.18, H((t) => [-150, 214 + sn(2.6, 5)(t)], "grip", { a: -8 }), H((t) => [172, 128 + 5 * Math.sin((t - c.six) * 13) * Math.exp(-(t - c.six) * 3)], "point", { a: 4 }));
    at(c.how, 0.22, H((t) => [-158, 196 + sn(2.6, 5)(t)], "grip", { a: -22 }), H((t) => [196, 196 + sn(6, 3)(t)], "open", { a: 46 }));
    at(LS("h7") + 0.36, 0.2, H((t) => [-150, 214 + sn(2.6, 5)(t)], "grip", { a: -8 }), H([170, 168], "thumb", { a: 4 }));
    /* the cut: one hand holds the head, the clipper runs up the side */
    at(c.buzz - 0.2, 0.24, H((t) => [-166 + 4 * Math.sin(t * 15), 326 - 30 * Math.sin((t - c.buzz) * 13)], "grip", { a: 78 }), H((t) => [162, 336 + 2 * Math.sin(t * 15)], "flat", { a: -74 }));
    at(c.res, 0.2, H((t) => [-132, 306 + 3 * Math.sin(t * 16)], "open", { a: (t) => -30 + 7 * Math.sin(t * 16) }), H((t) => [146, 306 + 3 * Math.sin(t * 16 + 1)], "open", { a: (t) => 30 - 7 * Math.sin(t * 16) }));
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
    g.querySelector(".hd").setAttribute("opacity", 0);
    g.querySelector(".sk").setAttribute("d", `M${f1(A[0])} ${f1(A[1])} L${f1(e[0])} ${f1(e[1])} L${f1(R.W[0])} ${f1(R.W[1])}`);
    g.querySelector(".sl").setAttribute("d", `M${f1(A[0])} ${f1(A[1])} L${f1(lerp(A[0], e[0], 0.66))} ${f1(lerp(A[1], e[1], 0.66))}`);
    setHand(hid, R.h, R.W, R.a, side); return R;
  }
