/* episodes/ana-shop.js: WORLD F: we stand where the mirror hangs and look into the shop. Haris 540 in the chair (scale 2.35, he can be turned with the chair: a, degrees; 180 = the face to us, 0 = the back of his head to us), Kenan and Lana behind him (scale 2), the bench at the back wall: Mirza, Dino, Lana. SHOP(W, M) → { pose(t), st(t), cam(t) } */
window.SHOP = function (W, M) {
  const { c, LS, LE, LINES, E, eo, lerp, clamp, inW, f1, rect, ell, path, setT, setO, byId, poseClock, SET, cam } = W, { box, fig, show, sv, lay, hp, bp, Q, sm3, mv, KEN, HAR, LANA, LANAF, DINO, MIRZA, body, stand, seat, talk, pulse, limb, atChair, GREEN } = M, sin = Math.sin, cos = Math.cos, PI = Math.PI, D2R = PI / 180, w = (i, n) => LINES[i].words[n];
  const HX = 540, HY = 1066, HS = 2.35, KS = 2, BS = 1.05, BY = 690;
  const arms = (id, L, h0, h1) => fig(id, L, h0, h1, null, { back: 1 }).html.replace(/<div[\s\S]*$/, "");
  const lap = (L) => rect(-44, 244, 88, 54, L.pants, 24) + [-24, 24].map((x) => rect(x - 19, 262, 38, 130, L.pants, 18) + ell(x + Math.sign(x) * 3, 398, 27, 14, L.boot || "#1c1c1c")).join("") + path("M0 270 V330", "none", 'stroke="rgba(0,0,0,.22)" stroke-width="4" stroke-linecap="round"');
  const bench = (x0, x1, y) => rect(x0, y, x1 - x0, 36, "#2B2C30", 14) + rect(x0 + 8, y + 28, x1 - x0 - 16, 16, "#1E1F22", 6) + [x0 + 36, x1 - 50].map((x) => rect(x, y + 42, 14, 104, "#8E979D", 4)).join("");
  SET.shop = () => [
    lay(Q.wrap(Q.roomBack("r", { clock: 1, lamps: false }), [540, 342, 1.03])), lay(sv(bench(140, 960, 920))),
    lay(box("fD0", DINO)), lay(box("fM0", MIRZA)), lay(box("fL0", LANA)), lay(sv(`<g id="fDl">${lap(DINO)}</g><g id="fMl">${lap(MIRZA)}</g><g id="fLl">${lap(LANA)}</g>`)),
    lay(arms("fDa", DINO, ["rest", "flat", "fistC"], ["rest", "flat", "fistC"])), lay(arms("fMa", MIRZA, ["rest", "flat"], ["rest", "flat"])), lay(arms("fLa", LANA, ["rest", "phone"], ["rest", "phone"])),
    lay(box("fK", KEN)), lay(arms("fKa", KEN, ["fistC", "flat", "clip", "rest", "pencil"], ["fistC", "flat", "clip", "rest"]), (t) => !front(t)),
    lay(box("fL", LANAF)), lay(arms("fLx", LANA, ["rest", "flat", "fistC"], ["rest", "flat", "fistC"]), (t) => t < c.hug),
    lay(sv(`<g id="fC0">${atChair(HX, HY, HS, `<g id="fSh0">${M.shins()}</g>` + M.base0() + `<g id="fBk0">${M.backP()}</g>` + M.seatP())}</g>`)),
    lay(box("fH", HAR)), lay(box("fB", M.mkBald("fB"))),
    lay(sv(atChair(HX, HY, HS, `<g id="fSh1">${M.shins()}</g><g id="fAr0">${rect(-21, 494, 42, 104, "#2B2C30", 18) + rect(-27, 484, 54, 18, W.CHROME, 9)}</g><g id="fAr1">${rect(-21, 494, 42, 104, "#2B2C30", 18) + rect(-27, 484, 54, 18, W.CHROME, 9)}</g><g id="fBk1">${M.backR()}</g>`))),
    lay(sv(`<defs><mask id="fHm" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><rect width="1080" height="1920" fill="#fff"/><circle id="fHc" r="1" fill="#000"/></mask></defs><g id="fHg" opacity="0" mask="url(#fHm)">${[0, 1].map((q) => `<g id="fHg${q}"><path class="s" fill="none" stroke="${LANA.shirt}" stroke-width="58" stroke-linecap="round"/><path class="s2" fill="none" stroke="rgba(0,0,0,.13)" stroke-width="5" stroke-linecap="round"/><g class="h"><path d="M-6 -29 V29" stroke="${LANA.acc2}" stroke-width="17" stroke-linecap="round"/><g fill="${LANA.skin}"><rect x="2" y="-26" width="44" height="52" rx="22"/>${[-19, -6.5, 6, 18].map((y, i) => `<rect x="24" y="${y - 7}" width="${[46, 54, 53, 44][i]}" height="14" rx="7"/>`).join("")}</g><path d="M44 -13 H66 M44 0 H70 M44 12 H66" stroke="rgba(0,0,0,.16)" stroke-width="3" stroke-linecap="round"/></g></g>`).join("")}</g>`)),
    lay(arms("fKb", KEN, ["fistC", "flat", "clip", "rest"], ["fistC", "flat", "clip", "rest", "pencil"]), (t) => front(t)),
    { Z: 1000, scr: 1, html: `<canvas id="sX" width="1080" height="1920" style="position:absolute;left:0;top:0"></canvas>` },   /* the last of the confetti comes down here too */
  ];
  const front = (t) => t < c.b1;   /* Kenan's hands are in front of Haris */
  const W2 = (t) => inW(t, c.b1, c.b2), F2 = (t) => t >= c.b2;   /* W2 = the whispering, F2 = after the letter */

  /* ================= THE PEOPLE ================= */
  function haris(t) {
    const o = body(t, 0.7, { X: HX, Y: HY, s: HS, mood: "joy", look: -7, lookY: -6, turn: -0.3, head: -4, pale: 0 }, [
      [LE("l1") - 0.1, 0.16, { mood: "glad", head: 3 }], [LS("l2") + 0.3, 0.2, { look: 9, lookY: -4, turn: 0.35, head: 3, mood: "small" }], [LS("l3") + 0.1, 0.14, { mood: "glad", head: -2 }], [w("l3", 1), 0.16, { mood: "joy", look: 0, lookY: -2, turn: 0, head: 2 }],
      /* the whispering: he listens, asks, and then the blood leaves his face */
      [c.f1 - 0.1, 0.01, { mood: "calm", look: -9, lookY: 0, turn: -0.25, head: 0 }], [LS("l5") - 0.06, 0.12, { mood: "small", head: -3 }], [c.white - 0.12, 0.1, { mood: "shockO", look: 0, lookY: 0, turn: 0, wide: 1.14, head: 0 }, eo], [c.white, 0.36, { pale: 0.85, Y: HY - 8 }, sm3], [LS("l7") - 0.08, 0.12, { mood: "small", look: -9, turn: -0.28, lookY: 1, head: -4, Y: HY, wide: 1 }], [w("l7", 2), 0.14, { head: 3 }, sm3], [c.forgot, 0.12, { mood: "terr", head: -4 }], [LE("l7"), 0.14, { mood: "small", head: 0 }],
      [LS("l9") - 0.02, 0.1, { mood: "terr", look: 10, lookY: -3, turn: 0, wide: 1.12 }, eo], [c.freeze, 0.12, { mood: "grin", look: 9, lookY: -2, wide: 1 }], [LS("l10") - 0.03, 0.1, { mood: "joy", look: 9, lookY: -5, head: 4 }, eo], [LE("l10"), 0.12, { mood: "grin", head: 1 }],
      [c.f2 - 0.1, 0.01, { mood: "grinU", look: 5, lookY: -6, turn: 0, head: 2, pale: 0.25 }], [c.mene - 0.02, 0.1, { head: -3, mood: "shut", look: 0, lookY: 0 }, eo], [LS("l15") - 0.12, 0.12, { mood: "grinU", look: 0, lookY: -6, head: 2 }], [LE("l15"), 0.12, { mood: "grin", look: 5, lookY: -6 }], [c.kiss - 0.1, 0.3, { pale: 0 }], [c.kiss, 0.12, { mood: "bliss", head: -8 }, eo], [c.kiss + 0.3, 0.3, { head: -5 }, sm3]]);
    talk(o, t, "l1", "l5", "l7", "l10h", "l15"); if (inW(t, c.f1, c.hug)) o.blink = 0; o.a = 180; return seat(o);
  }
  function kenan(t) {
    const P0 = { X: 224, Y: 848, s: KS, mood: "glad", look: 7, lookY: 7, turn: 0.35, head: 4 };
    const o = body(t, 1.3, P0, [[c.ask - 0.12, 0.16, { look: 10, lookY: -3, turn: 0.45, head: -3, mood: "smug" }], [LE("l2"), 0.2, { mood: "glad" }], [w("l3", 1), 0.16, { look: 7, lookY: 7, turn: 0.35, head: 4, mood: "smug" }],
      /* down at his ear, one hand flat on the back of the head */
      [c.f1 - 0.1, 0.01, { X: 178, Y: 950, lean: 11, head: 2, look: 9, lookY: 3, turn: 0.4, mood: "terr" }], [LS("l6") - 0.06, 0.12, { mood: "really", head: -5 }], [LE("l6") + 0.1, 0.16, { mood: "stare", head: 0 }], [w("l7", 2), 0.16, { mood: "dry", head: 4 }], [c.forgot + 0.06, 0.14, { mood: "terr", head: -3 }], [LS("l8") - 0.06, 0.14, { mood: "smug", head: 3, lookY: 1 }], [c.pen + 0.5, 0.2, { head: -2 }, sm3],
      [LS("l9") - 0.02, 0.1, { mood: "terr", look: 10, lookY: -3, turn: 0, head: 0, wide: 1.12 }, eo], [c.freeze, 0.12, { mood: "grin", wide: 1, look: 9, lookY: -2 }], [LS("l10") - 0.03, 0.1, { mood: "joy", head: -4 }, eo], [LE("l10"), 0.12, { mood: "grin", head: 0 }],
      [c.f2 - 0.1, 0.01, { X: 216, Y: 852, s: 1.9, lean: 0, head: -3, look: 10, lookY: 1, turn: 0.35, mood: "smug" }], [c.mene, 0.14, { mood: "glad", head: 0 }], [LS("l15") + 0.1, 0.14, { mood: "held", look: 8, lookY: 6 }], [c.hug + 0.1, 0.2, { mood: "glad" }], [c.aww, 0.2, { mood: "bliss", head: -9 }, sm3]]);
    if (W2(t)) o.blink = 0; return stand(talk(o, t, "l2", "l4", "l6", "l8", "l10"));
  }
  /* Lana on the bench (until she gets up), then behind him */
  const seatL = { X: 836, Y: BY, s: BS };
  function lana0(t) { const o = body(t, 2.1, { ...seatL, mood: "warm", look: -6, lookY: 1, turn: -0.2, head: -3 }, [[LS("l2") + 0.05, 0.16, { mood: "glad", look: -9, head: 2 }], [LS("l3") - 0.04, 0.12, { mood: "joy", look: -7, lookY: 0, head: -7 }, eo], [w("l3", 1) - 0.06, 0.16, { mood: "joy", head: 5 }], [LE("l3") - 0.06, 0.2, { look: -3, lookY: 9, head: 4, mood: "glad" }],
      [c.f1 - 0.1, 0.01, { mood: "warm", look: -3, lookY: 9, head: 5, turn: 0 }], [c.sus, 0.14, { look: -9, lookY: 1, turn: -0.25, head: -4 }, eo], [c.sus + 0.3, 0.14, { mood: "really", head: -7 }], [LS("l8") + 0.5, 0.2, { head: 4 }, sm3], [LS("l9") - 0.06, 0.12, { head: -6 }, eo], [LE("l9") + 0.04, 0.16, { mood: "stare", head: 0 }]]); o.headY = -8 * pulse(t, LS("l3"), 0.3); if (W2(t)) o.blink = 0; return seat(talk(o, t, "l3", "l9")); }
  function lana(t) {
    const o = body(t, 2.1, { X: 832, Y: BY - 4, s: 1.08, mood: "really", look: -9, lookY: 2, turn: -0.25, head: -3 }, [[c.up, 0.34, { Y: 640, s: 1.14, X: 822, lean: -4 }, sm3],
      [c.f2 - 0.1, 0.01, { X: 628, Y: 786, s: 2, lean: 0, head: 3, look: -4, lookY: 9, turn: -0.1, mood: "touched" }], [c.f2 + 0.06, 0.2, { head: -3 }, sm3], [c.mene - 0.03, 0.1, { mood: "touchedO", head: 5, Y: 774 }, eo], [LE("l14") + 0.02, 0.2, { mood: "touched", Y: 786 }], [c.hug - 0.02, 0.34, { X: 648, Y: 906, head: -17, lean: -6, mood: "weepS" }, sm3], [c.kiss, 0.1, { mood: "kiss" }, eo], [c.kiss + 0.34, 0.16, { mood: "bliss", head: -14 }, sm3]]);
    o.by = 0; if (inW(t, c.up, c.hug)) o.blink = 0; return stand(talk(o, t, "l14"));
  }
  /* the bench: they have read it long ago. After the letter they sit left and right of her */
  function dino(t) { const o = body(t, 3.3, { X: 588, Y: BY, s: BS, mood: "calm", look: -3, lookY: 4 }, [[LS("l2"), 0.2, { look: 9, lookY: 0, turn: 0.3 }], [LS("l3") + 0.04, 0.14, { mood: "glad" }], [c.f1 - 0.1, 0.01, { X: 674, mood: "terr", look: -5, lookY: 9, turn: 0 }], [c.sus + 0.16, 0.14, { look: 10, lookY: 0, turn: 0.3, mood: "held" }], [LS("l8"), 0.16, { look: -4, lookY: 8, turn: 0 }], [LS("l9") + 0.08, 0.12, { look: 10, lookY: 0, turn: 0.3, mood: "terr" }], [c.up + 0.08, 0.14, { mood: "held" }],
      [c.f2 - 0.1, 0.01, { X: 408, look: 9, lookY: 3, turn: 0.3, mood: "glad" }], [c.mene + 0.1, 0.16, { mood: "glad" }], [c.hug + 0.12, 0.2, { mood: "happyC", head: 7 }, sm3]]); if (inW(t, c.f1, c.hug)) o.blink = 0; return seat(talk(o, t, "l16")); }
  function mirza(t) { const o = body(t, 4.4, { X: 455, Y: BY, s: BS, mood: "calm", look: 6, lookY: 4 }, [[LS("l2") + 0.05, 0.2, { look: 10, lookY: 0, turn: 0.3 }], [LS("l3") + 0.1, 0.14, { mood: "glad" }], [c.f1 - 0.1, 0.01, { X: 540, mood: "shockO", look: 0, lookY: 9, turn: 0 }], [c.sus + 0.2, 0.14, { look: 10, lookY: 0, turn: 0.3, mood: "held" }], [LS("l8") + 0.08, 0.16, { look: 4, lookY: 8, turn: 0 }], [LS("l9") + 0.12, 0.12, { look: 10, lookY: 0, turn: 0.3, mood: "held" }],
      [c.f2 - 0.1, 0.01, { X: 872, look: -9, lookY: 3, turn: -0.3, mood: "glad" }], [c.mene + 0.14, 0.16, { mood: "glad" }], [c.hug + 0.16, 0.2, { mood: "happyC", head: -9 }, sm3]]); if (inW(t, c.f1, c.hug)) o.blink = 0; return seat(talk(o, t, "l16")); }
  const st = (t) => ({ H: haris(t), K: kenan(t), L0: lana0(t), L: lana(t), D: dino(t), M: mirza(t) });

  /* ================= the camera ================= */
  const CAM = [[0, [548, 1000, 0.93]], [LS("l3") - 0.12, [600, 968, 1.02], 0.5], [c.f1 - 0.1, [428, 1010, 1.3], 0.01], [c.f1, [432, 1006, 1.34], c.sus - c.f1 - 0.2], [c.sus - 0.14, [528, 962, 1.03], 0.6], [c.f2 - 0.1, [524, 944, 1.09], 0.01], [c.f2, [524, 944, 1.13], 1.4], [c.hug - 0.05, [520, 985, 1.06], 0.5]];
  const camP = (t) => { const p = mv(t, CAM), k = t > c.aww ? 0.02 * E(c.aww, c.aww + 0.9, t) : 0; return cam(p[0], p[1], p[2] + k); };

  const arm = (id, L, s, side, H, o = {}) => { if (!H) return limb(id + "a" + side, s, side, [0, 0], { off: 1 }); const q = bp(s, side ? 128 : 32, 206), d = Math.hypot(H[0] - q[0], H[1] - q[1]) / (118 * s.s); return limb(id + "a" + side, s, side, H, { L, len: clamp(Math.max(o.min || 1, d), 0.5, 1.5), ...o }); };
  const mixP = (A, B, q) => [lerp(A[0], B[0], q), lerp(A[1], B[1], q)];
  /* the turning parts of the chair; f = where his face points: 0 = to us */
  function chair(t, a) {
    const f = (a + 180) * D2R, z = cos(f), x = sin(f), bk = `translate(${f1(-x * 46)} 0) scale(${Math.max(0.36, Math.abs(z)).toFixed(3)} 1)`;
    setT("fBk0", bk); setT("fBk1", bk); setO("fBk0", z > 0 ? 1 : 0); setO("fBk1", z > 0 ? 0 : 1); const sh = `translate(${f1(x * 74)} ${f1(z < 0 ? -12 : 0)}) scale(${(0.55 + 0.45 * Math.abs(z)).toFixed(3)} 1)`; setT("fSh0", sh); setT("fSh1", sh); setO("fSh0", z > 0 ? 0 : 1); setO("fSh1", z > 0 ? 1 : 0);
    [-1, 1].forEach((q, i) => setT("fAr" + i, `translate(${f1(q * 145 * z + 14 * x)} ${f1(-q * x * 12)}) scale(${(0.8 + 0.2 * Math.abs(z)).toFixed(3)} 1)`));
  }
  function pose(t) {
    const s = st(t), late = t >= c.b1, up = t >= c.up; poseClock("rck", 0, 100, 17 * 60 + (late ? 12 : 10)); chair(t, 180);
    show("fH", { ...s.H, on: !late }); if (late) M.showBald("fB", s.H, 180, { pale: s.H.pale, el: 0 }); else show("fB", { ...s.H, on: false });
    show("fK", s.K); const pen = byId("fK").querySelector(".pen"), has = t < c.pen + 0.3 || t >= c.b2; if (pen.__h !== has) { pen.__h = has; pen.style.display = has ? "" : "none"; }
    show("fL0", { ...s.L0, on: !up }); setO("fLl", up ? 0 : 1); setT("fLl", `translate(${seatL.X} ${seatL.Y}) scale(${seatL.s})`); show("fL", { ...s.L, on: up }); { const e = byId("fL").querySelector(".tears"), v = t > c.mene + 0.12; if (e.__o2 !== v) { e.__o2 = v; e.style.display = v ? "" : "none"; } }
    show("fD0", s.D); show("fM0", s.M); for (const [id, q] of [["fDl", s.D], ["fMl", s.M]]) { setO(id, 1); setT(id, `translate(${f1(q.X)} ${f1(q.Y)}) scale(${q.s})`); }
    for (const q of [0, 1]) for (const [id, p, L] of [["fD", s.D, DINO], ["fM", s.M, MIRZA]]) arm(id + "a", L, p, q, bp(p, q ? 106 : 54, W2(t) ? 334 : 296), { h: "rest", abs: q ? 200 : 160 });
    { const pf = inW(t, LE("l9") - 0.05, c.b2 + 0.1); M.puffOn("fD0", pf); M.puffOn("fM0", pf); }
    /* Lana on the bench: her phone in the one hand, the thumb of the other scrolls */
    if (!up) { const ph = bp(s.L0, 96, 248), lk = Math.max(E(LE("l3") - 0.06, LE("l3") + 0.2, t, sm3), W2(t) ? 1 - E(c.sus, c.sus + 0.3, t, sm3) : 0); arm("fLa", LANA, s.L0, 1, ph, { h: "phone", abs: -10 }); arm("fLa", LANA, s.L0, 0, mixP(bp(s.L0, 52, 292), [ph[0] - 14, ph[1] + 10 + 5 * sin(t * 6)], lk), { h: "rest", abs: 24 }); } else { arm("fLa", LANA, s.L0, 0, null); arm("fLa", LANA, s.L0, 1, null); }
    /* Lana on her feet: fists at her sides; after the letter her hands are on her chest; then round his neck */
    if (up && t < c.hug) { const rd = F2(t) ? 1 : 0; arm("fLx", LANA, s.L, 0, rd ? bp(s.L, 66, 236) : bp(s.L, 20, 306), { h: rd ? "flat" : "fistC", r: rd ? 10 : 0 }); arm("fLx", LANA, s.L, 1, rd ? bp(s.L, 92, 232) : bp(s.L, 140, 306), { h: rd ? "flat" : "fistC", r: rd ? -10 : 0 }); } else if (!up) { arm("fLx", LANA, s.L, 0, null); arm("fLx", LANA, s.L, 1, null); }
    { const q = E(c.hug + 0.04, c.hug + 0.34, t, sm3), sq = 5 * pulse(t, c.kiss + 0.1, 0.3); setO("fHg", t > c.hug + 0.04 ? 1 : 0); { const h0 = hp(s.H, 80, 106), hc = byId("fHc"); hc.setAttribute("cx", f1(h0[0])); hc.setAttribute("cy", f1(h0[1])); hc.setAttribute("r", f1(60 * HS + 1)); } if (t > c.hug) [[-1, 158, 232, 26], [1, 156, 262, -20]].forEach(([m, y0, y1, e], i) => { const A = m < 0 ? [HX - 84, HY + 118] : bp(s.L, 104, 214), B = [lerp(A[0], HX + m * 34, q), lerp(A[1], HY + y1 - sq, q)], g = byId("fHg" + i), d = `M${f1(A[0])} ${f1(A[1])} Q${f1(HX + m * 104)} ${f1(lerp(A[1], HY + y1 + 4, q))} ${f1(B[0])} ${f1(B[1])}`; g.querySelector(".s").setAttribute("d", d); g.querySelector(".s2").setAttribute("d", "M0 0"); g.querySelector(".h").setAttribute("transform", `translate(${f1(B[0])} ${f1(B[1])}) scale(${m > 0 ? -1 : 1} 1) rotate(${f1(-e * 0.5)}) scale(1.02)`); void e; }); }
    /* ================= Kenan's hands ================= */
    const A = front(t) ? "fKb" : "fKa", B = front(t) ? "fKa" : "fKb"; for (const q of [0, 1]) arm(B, KEN, s.K, q, null); const L0 = bp(s.K, 22, 322), R0 = bp(s.K, 138, 322);
    if (t < c.b1) { const rs = E(c.bz - 0.3, c.bz + 0.2, t, sm3); arm(A, KEN, s.K, 1, mixP([HX - 196, HY - 30], [HX - 190, HY - 60], rs), { h: "clip", abs: 24 }); arm(A, KEN, s.K, 0, L0, { h: "fistC" }); }
    else if (t < c.b2) { /* his left hand lies flat on the back of the head; his right one takes the pencil from behind his ear and holds it up */
      arm(A, KEN, s.K, 1, [HX - 40, HY - 20], { h: "flat", abs: 80, el: [0, 1] }); const ear = hp(s.K, 2, 92), p1 = E(c.pen, c.pen + 0.28, t, sm3), p2 = E(c.pen + 0.34, c.pen + 0.62, t, sm3); arm(A, KEN, s.K, 0, mixP(mixP(L0, [ear[0] - 8, ear[1] + 34], p1), [152, 1236], p2), { h: has ? "fistC" : "pencil", abs: has ? (p1 > 0.4 ? 0 : 180) : lerp(-30, 6, p2), el: [-1, 0.6] }); }
    else { const wp = E(c.aww - 0.1, c.aww + 0.16, t, sm3), F0 = hp(s.K, 48 + 50 * E(c.aww + 0.16, c.aww + 0.6, t, sm3), 66); arm(A, KEN, s.K, 0, mixP(L0, F0, wp), { h: wp > 0.4 ? "flat" : "fistC", r: wp > 0.4 ? 30 : 0, el: [-1, 0.2] }); arm(A, KEN, s.K, 1, R0, { h: "fistC" }); }
  }
  const init = () => M.initBald("fB");
  return { pose, st, init, cam: camP, HX, HY, HS };
};
