/* episodes/dj-picture.js (Z.picture): who does what when, a pure function of t. The shop and its mirrors: lib/tunnel.js. The engine's own camera is held at 1:1;
   every scene lays itself out in screen px. */
P2.MOOD.eased = ["eyesO", "browN", "mS"];
window.Z.picture = function (W) {
  const { c, LS, LE, E, e3, eo, lin, lerp, clamp, inW, f1, blink, setA, setT, setO, byId, shoulder, drawArm, cam, S } = W;
  const T = window.TUNL(W), PI = Math.PI, sin = Math.sin, { EX, EY, FY, SIT, KX, KY } = T;
  const pulse = (t, a, d) => (t > a && t < a + d ? sin((t - a) / d * PI) : 0), talkN = (t, id) => (t > LS(id) && t < LE(id) ? sin((t - LS(id)) * 13) : 0);
  W.towelG = T.towel; const B2 = window.BATH(W);
  W.SET.tun = () => [{ Z: 1000, html: `<div id="tun">${T.html}</div>` }]; W.SET.bath = () => [{ Z: 1000, html: B2.html }];
  const late = (t) => t >= c.shop2 - 1e-6;
  /* ---------------- the camera: { u, x, y, k } ---------------- */
  const V = (u, x, y, k) => ({ u, x, y, k }), mix = (A, B, q) => V(lerp(A.u, B.u, q), lerp(A.x, B.x, q), lerp(A.y, B.y, q), A.k * Math.pow(B.k / A.k, q));
  const S0 = V(0, 0, 296, 2.42), EAR = V(2, 44, 425, 9);
  const track = (t, keys) => { let A = keys[0]; for (let i = 1; i < keys.length; i++) { const [a, B, d, f] = keys[i]; if (t < a) break; A = mix(A, B, E(a, a + d, t, f || e3)); } return A; };
  const MID = V(0, -34, 322, 2.72), TWL = V(0, -110, 409, 15.2), SH2 = V(0, -34, 300, 2.62), PHV = V(0, 17, 321, 2.75), CUT = V(0, -112, 392, 4.7);
  /* the flight: a camera that is told how big the third is and where he stands on the screen. He hardly moves and just grows; everything else follows from the mirrors */
  const HE = [EX, 395], P0 = T.at(S0, 3, ...HE), P1 = [780, 1170];
  const him = (z, x, y) => { const k = 2 * z; return V(2, T.F[0] - (x + z * (T.F[0] - HE[0]) - 540) / k, T.F[1] - (y + z * (T.F[1] - HE[1]) - 960) / k, k); };
  const TWO = him(TUN.z1, ...P1), fly = (t, n) => { const q = TUN.q(c, t, n); return him(TUN.z0 * Math.pow(2, TUN.oct * q), lerp(P0[0], P1[0], q), lerp(P0[1], P1[1], q)); };
  function view(t) {
    if (t < c.fly) return S0;
    if (late(t)) {
      if (t < c.fly2) return track(t, [TWL, [c.shop2, SH2, 0.46, eo], [c.ph - 0.05, PHV, 0.4], [c.cutI, CUT, 0.42], [c.cutE, S0, 0.5]]);
      return t < c.stop2 ? fly(t, 1) : him(TUN.z1 * Math.pow(0.72, E(c.yes + 0.1, c.yes + 2.3, t, e3)), ...P1);   // "Dobro je." = a small slow pull-back under the outro blur
    }
    if (t < c.stop) return fly(t, 0);
    if (t < c.rev) return t >= c.earI && t < c.earE ? EAR : TWO;   // one still framing; the ear by cut; out by cut
    return track(t, [S0, [LS("l10") - 0.1, MID, 0.4], [LS("l11") - 0.05, S0, 0.36]]);
  }
  /* ---------------- figures ---------------- */
  const base = (t, ph, o) => Object.assign({ bob: 1.0 * sin(t * 1.9 + ph), head: 0, blink: blink(t, ph), look: 0, lookY: 0, mood: "calm" }, o);
  const passT = [c.nod, TUN.pass(c, 1), TUN.pass(c, 2)];
  const nod = (t, a) => { const u = pulse(t, a, 0.34); return { headY: 6 * u, faceY: 7 * u, head: 2 * u }; };
  function edAt(t, m) {   // the real one, the two polite ones, the copies behind the third (they don't nod)
    const o = base(t, 0.6, { sit: SIT, noLegs: 1, noL: 1, noR: 1, mood: "warm", look: 3, lookY: 0 }); const a = passT[m]; if (late(t)) return edLate(t, m, o);
    if (t < c.stop) return Object.assign(o, a ? nod(t, a) : {}, { blink: 0, bob: 0 });
    if (t < c.down) { if (m < 1) return Object.assign(o, t < LS("l9") + 0.2 ? { look: 3 } : t < LS("l10") - 0.06 ? { mood: "stunnedS", look: 7, lookY: -4, blink: 0 } : { mood: "teeth", look: t < LE("l10") ? 6 : 0, lookY: 0, blink: inW(t, LE("l10") + 0.24, LE("l10") + 0.34) ? 1 : 0, headY: 3 * pulse(t, LS("l10"), 0.3), head: 1.5 * talkN(t, "l10") }); const bh = m > T.ODD, a1 = c.look + (bh ? 0.3 + (m - 4) * 0.06 : (m - 1) * 0.2), q = E(a1, a1 + 0.34, t, e3), sd = bh ? -1 : 1, far = m === 2 ? E(c.back7, c.back7 + 0.2, t, e3) * (1 - E(LE("l7") + 0.02, LE("l7") + 0.2, t, e3)) : 0;
      return Object.assign(o, { blink: 0, mood: m === 2 ? (t < LS("l5") - 0.05 ? "stunned" : inW(t, LS("l5") - 0.05, LS("l6")) ? "shh" : t < LS("l7") ? "nervous" : t < c.lean ? "uneasy" : "scared") : "stunned", turn: lerp(0.5 * q * sd, -0.5, far), look: lerp(9 * q * sd, -9, far), lookY: 2 * q * sd, head: 5 * q * sd - 8 * far + 2 * (m === 2 ? talkN(t, "l5") + talkN(t, "l7") : 0) }); }
    return o;
  }
  /* the shoulders: all hold their breath while he checks, and let it go together */
  const drop = (t) => -5 * E(c.chk, c.chk + 0.3, t, e3) * (1 - E(c.sigh + 0.04, c.sigh + 0.3, t, e3)) + 11 * E(c.sigh + 0.04, c.sigh + 0.42, t, e3) * (1 - E(c.sigh + 0.9, c.sigh + 1.5, t, e3));
  function edLate(t, m, o) {
    if (m === 0) {
      const cut = t >= c.cutI, sink = E(LS("l24") + 0.1, LS("l24") + 0.6, t, e3) * (1 - E(c.cutI, c.cutI + 0.3, t, e3));
      if (t < c.nod2 - 0.3) return Object.assign(o, { blink: t < LS("l21") ? 0 : o.blink, mood: t < LS("l20") - 0.12 ? "uneasy" : t < LS("l22") ? "stunnedS" : t < LS("l23") - 0.1 ? "stunned" : t < LS("l24") ? "nervous" : cut ? "warm" : "uneasy", look: t < LS("l21") ? 0 : inW(t, c.ph + 0.2, LS("l23") - 0.1) ? 10 : 0, lookY: inW(t, c.ph + 0.2, LS("l23") - 0.1) ? 7 : 0, headY: 16 * sink, head: 1.6 * (talkN(t, "l21") + talkN(t, "l23")), sit: SIT + 9 * sink });
      const u = nod(t, c.nod2), aft = t > c.rev2; return Object.assign(o, aft ? { mood: t > c.rev2 + c.rev2D + 0.1 ? "warm" : "uneasy", sit: SIT + dropR(t), headY: 0.7 * dropR(t), look: 3 } : { ...u, mood: t < LS("l27") + 0.35 ? "warm" : "stunnedS", look: t < LS("l27") + 0.35 ? 3 : 9, lookY: 0 });
    }
    const bh = m > T.ODD, sd = bh ? -1 : 1, p = bh ? c.stop2 + (m - 4) * 0.06 : c.count[m - 1], q = E(p - 0.05, p + 0.2, t, e3) * (1 - E(c.sigh - 0.1, c.sigh + 0.2, t, e3)), d = drop(t);
    return Object.assign(o, { blink: t < c.stop2 ? 0 : inW(t, c.chk, c.sigh) ? 0 : o.blink, bob: 0, turn: 0.5 * q * sd, look: bh ? 3 - 12 * q : 3 + 6 * q, lookY: 2 * q * sd, head: 4 * q * sd, mood: t < p - 0.05 ? "warm" : t < c.chk ? (m === 2 && t > LS("l29") ? "nervous" : "half") : t < c.sigh ? "stunned" : "eased", sit: SIT + d, headY: 0.6 * d });
  }
  const dropR = (t) => -4 * (1 - E(c.rev2 + c.rev2D, c.rev2 + c.rev2D + 0.24, t, e3)) + 10 * E(c.rev2 + c.rev2D, c.rev2 + c.rev2D + 0.32, t, e3);
  function sevLate(t, o) {
    const y = pulse(t, c.yes + 0.04, 0.5);
    return Object.assign(o, { sit: SIT, mood: t < LS("l29") + 0.3 ? "flat2" : t < c.chk ? "brow1" : t < c.yes - 0.02 ? "calm" : "eased", look: 0, headY: 9 * y, faceY: 6 * y, blink: inW(t, c.yes + 0.12, c.yes + 0.26) ? 1 : 0 });
  }
  function sevAt(t) {
    const o = base(t, 1.4, { sit: SIT, noLegs: 1, noL: 1, noR: 1, mood: "flat2", look: 0, bob: 0 });
    if (t < c.stop) return Object.assign(o, { blink: 0 }); if (late(t)) return sevLate(t, o);
    const ln = E(c.lean, c.inh, t, e3), hq = E(c.hush, c.hush + 0.08, t, eo);
    return Object.assign(o, { mood: hq > 0.5 ? "stunned" : t >= c.inh - 0.06 ? "inhale" : t >= c.lean ? "cross" : inW(t, LS("l5"), c.ear) ? "flat2" : "calm", look: inW(t, LS("l5") + 0.1, c.ear) || (t > LS("l7") && t < c.lean) || hq > 0.5 ? -9 : 0, headY: 7 * ln - 6 * E(c.inh, c.inh + 0.2, t, eo) * (1 - hq), hs: 1 + 0.13 * ln, head: 3 * pulse(t, c.stop, 0.3) + 1.5 * (talkN(t, "l8") + talkN(t, "l6")) });
  }
  const kenX = (t) => (late(t) ? 26 * (1 - E(c.cutI, c.cutI + 0.36, t, e3)) : 0);   // a step to the right while his hand is at the ear and the phone is up
  function kenAt(t, m) {
    const o = base(t, 2.1, { noL: 1, noR: 1, mood: "warm", look: -5, lookY: 4, bob: 0 }); if (t < 1.1 || (t > c.fly - 0.1 && t < LS("l9") + 0.3)) o.blink = 0;
    if (late(t)) { o.blink = t < c.shop2 + 0.6 || (t > c.fly2 && t < c.rev2 + 0.5) ? 0 : o.blink;
      if (m) return Object.assign(o, { mood: t > c.sigh ? "warm" : "calm", look: t < c.fly2 ? -5 : 3, lookY: 7, sit: 0 });
      return Object.assign(o, { mood: t < LS("l22") ? "calm" : t < LS("l24") - 0.1 ? "brow1" : t < c.cutI ? "calm" : t < c.cutE ? "calm" : t < LS("l27") - 0.1 ? "warm" : t < c.rev2 ? "brow1" : "cool", look: t < c.cutE ? -8 : t < LS("l27") - 0.1 ? -5 : t < c.rev2 ? 8 : -5, lookY: t < c.cutE ? 7 : 6, head: inW(t, LS("l27") - 0.1, c.rev2) ? 6 : -2 + 1.4 * (talkN(t, "l20") + talkN(t, "l22") + talkN(t, "l24") + talkN(t, "l25")), x: kenX(t) }); }
    if (t < LE("l1")) return Object.assign(o, { head: 1.5 * talkN(t, "l1") });
    if (m && t > c.stop) return Object.assign(o, { mood: "calm" });
    if (m === 0 && t > c.rev) return Object.assign(o, { mood: t < LS("l11") - 0.05 ? "brow1" : "half", head: t < LS("l11") - 0.05 ? -4 : 2 * talkN(t, "l11"), look: t < LS("l11") - 0.05 ? -5 : -8, lookY: t < LS("l11") - 0.05 ? 4 : 6 });
    return o;
  }
  /* ---------------- the head on its axis ---------------- */
  const HC = {};
  function turnHead(id, ang, o = {}) {
    const box = byId(id); let h = HC[id]; if (!h) { const f = box.querySelector(".facemv"), wr = document.createElementNS("http://www.w3.org/2000/svg", "g"); f.parentNode.insertBefore(wr, f); wr.appendChild(f); box.insertAdjacentHTML("afterbegin", `<defs><clipPath id="hc-${id}"><circle cx="80" cy="106" r="60"/></clipPath></defs>`);
      const hair = box.querySelector(".edHair"); h = HC[id] = { wr, f, hair, e: box.querySelector(".ears"), key: "" }; hair.insertAdjacentHTML("afterend", `<g class="earF"></g>`); h.ef = box.querySelector(".earF"); }
    const key = [ang.toFixed(1), (o.fold || 0).toFixed(2), (o.grow || 0).toFixed(2), (o.step ?? 1).toFixed(2), (o.trim ?? 999).toFixed(1)].join("|"); if (h.key === key) { if (h.tr) { h.f.__t = null; h.f.setAttribute("transform", h.tr); } return; } h.key = key;
    const a = ang * PI / 180, sa = sin(a), ca = Math.cos(a), on = Math.abs(ang) > 0.05;
    if (on) h.wr.setAttribute("clip-path", `url(#hc-${id})`); else h.wr.removeAttribute("clip-path");
    h.tr = on ? `translate(${f1(80 + 62 * sa)} 0) scale(${Math.max(0.02, ca).toFixed(3)} 1) translate(-80 0)` : ""; if (on) { h.f.__t = null; h.f.setAttribute("transform", h.tr); } h.f.style.visibility = on && ca < 0.06 ? "hidden" : "";
    h.hair.innerHTML = CAST.hairEd(ang, o); h.e.style.visibility = on ? "hidden" : "";
    /* the near ear, on the side of the head we see now; folded = bent towards the face on its hinge: we see its back and the pale skin behind it */
    if (on) { const q = (ang > 0 ? -90 : 90) * PI / 180 + a, dir = ang > 0 ? -1 : 1, x = 80 + 59 * sin(q), z = Math.cos(q), fo = (o.fold || 0) * clamp(z * 1.6), zq = E(0.1, 0.62, z, (v) => v * v * (3 - 2 * v)), hx = x + lerp(-5, 9, zq) * dir, w = lerp(-13, 27, zq) * dir, tip = hx - w * (1 - 0.1 * fo), edge = "rgba(120,60,30,.42)";
      h.ef.innerHTML = z > -0.35 ? (fo > 0.05 ? `<ellipse cx="${f1(hx + 3 * dir)}" cy="113" rx="7" ry="17" fill="#FBE0CB" opacity="${fo.toFixed(2)}"/>` : "") + `<path d="M${f1(hx)} 97 Q${f1(hx - 4 * dir)} ${f1(91 + 5 * fo)} ${f1(lerp(hx, tip, 0.55))} ${f1(91 + 6 * fo)} Q${f1(tip)} ${f1(93 + 5 * fo)} ${f1(tip)} 111 Q${f1(tip + 2 * dir)} 129 ${f1(lerp(hx, tip, 0.45))} 133 Q${f1(hx - 2 * dir)} 133 ${f1(hx)} 126Z" fill="${fo > 0.4 ? "#EBB893" : S.a}" stroke="${edge}" stroke-width="2" stroke-linejoin="round"/>` + (fo < 0.4 ? zq < 0.3 ? "" : `<path d="M${f1(hx - 7 * dir)} 101 Q${f1(tip + 5 * dir)} 98 ${f1(tip + 6 * dir)} 112 Q${f1(tip + 8 * dir)} 122 ${f1(hx - 9 * dir)} 122" stroke="${edge}" stroke-width="2.6" fill="none" stroke-linecap="round"/>` : `<path d="M${f1(hx)} 97 V126" stroke="${edge}" stroke-width="3.4" stroke-linecap="round"/><path d="M${f1(lerp(hx, tip, 0.35))} 103 Q${f1(lerp(hx, tip, 0.5))} 112 ${f1(lerp(hx, tip, 0.35))} 123" stroke="rgba(120,60,30,.2)" stroke-width="3" fill="none" stroke-linecap="round"/>`) : ""; } else h.ef.innerHTML = "";
  }
  const l3 = (P, Q, q) => P.map((v, i) => [lerp(v[0], Q[i][0], q), lerp(v[1], Q[i][1], q)]);
  /* folded: viewer-left forearm under, its hand tucked under the other arm; viewer-right forearm on top, its hand on the other arm. UP = the fingertip at the ear */
  const FOLD = { L: [[-52, 484], [-82, 552], [44, 536]], R: [[52, 484], [86, 556], [-62, 530]] }, UP = [[-52, 484], [-128, 474], [-86, 400]];
  /* ---------------- one frame ---------------- */
  const el = (S0, H, up, lo, s) => { const d = Math.hypot(H[0] - S0[0], H[1] - S0[1]) || 1, D = Math.min(d, up + lo - 1), a = (up * up - lo * lo + D * D) / (2 * D), h = Math.sqrt(Math.max(0, up * up - a * a)), ux = (H[0] - S0[0]) / d, uy = (H[1] - S0[1]) / d; return [[S0[0] + ux * a - s * uy * h, S0[1] + uy * a + s * ux * h], [S0[0] + ux * D, S0[1] + uy * D]]; };
  const keyed = (t, K) => { let A = K[0][0]; for (let i = 1; i < K.length; i++) { const [a, B, d, f] = K[i]; if (t < a) break; const q = E(a, a + d, t, f || e3); A = A.map((x, n) => lerp(x, B[n], q)); } return A; }, deg = (B, h) => Math.atan2(h[1] - B[1], h[0] - B[0]) * 180 / PI;
  let lateWas = null, edTurn = null;
  /* the real mirror: 11 → 12 (down, at us, over, on down) · rises again for "Je l' dobro?" · lowered at the end */
  function mirPose(t, C) {
    const mv = (t >= c.down && t < c.home && !late(t)) || (late(t) && t >= c.low); if (mv) { T.front0(C, true); setO("twS", 0); setO("clpF", 0); ARM.pose("kfL", null, null, null, { off: 1 }); } const reach = (o) => { if (mv) { const k = C.k, s = o.s || 1, cf = Math.cos(PI * (o.f || 0)), G = T.G, SR = [70, 332], h = [G.x + G.w / 2 + (o.dx || 0) / k + 37 * s, G.y + G.h / 2 + (o.dy || 0) / k - (G.h / 2 - 4) * s * cf], d = Math.hypot(h[0] - SR[0], h[1] - SR[1]), q = Math.min(1, 168 / d), H = [SR[0] + (h[0] - SR[0]) * q, SR[1] + (h[1] - SR[1]) * q], b = Math.sqrt(Math.max(0, 7056 - (d * q / 2) ** 2)) * 0.55, B = [(SR[0] + H[0]) / 2 + b * 0.9, (SR[1] + H[1]) / 2 + b * 0.44]; ARM.pose("kfR", SR, B, H, { hand: "grip", hs: 0.01, off: d > 230, nk: [[KX + 25, 309], [KX + 32, 334]], side: 1 }); } T.mirrorAt(C, o); };
    if (t < c.down) return T.mirrorAt(C, null);
    const q = T.M(C, 0), cx = q.ax + q.s * (T.G.x + T.G.w / 2), cy = q.ay + q.s * (T.G.y + T.G.h / 2);
    if (t < c.lay + 0.1 && !late(t)) { const a = E(c.down, c.home, t, (x) => x * x * (3 - 2 * x)), f = E(c.down + 0.14, c.home - 0.03, t, e3), z = E(c.down + 0.1, c.home, t, e3), o = E(c.home, c.lay, t, (x) => x * x * (2 - x)); return reach({ dx: (540 - cx) * a, dy: (960 - cy) * a + 230 * pulse(t, c.down, c.home - c.down) + 2250 * o, s: lerp(1, 2.85, z), f }); }
    if (t < c.up || (!late(t))) return T.mirrorAt(C, { off: 1 });
    if (t < c.up + 0.4) return T.mirrorAt(C, { dy: 1500 * (1 - E(c.up, c.up + 0.4, t, eo)) });
    if (t > c.low) return reach({ dy: 1500 * E(c.low, c.low + 0.6, t, e3) });
    return T.mirrorAt(C, null);
  }
  function shop2(t, C) {   // Kenan's arms, clipper, towel, over Edin in the real shop
    const on = late(t) && t < c.up + 0.42; T.front0(C, on); setO("kl0", late(t) && t < c.up + 0.42 ? 0 : 1); if (!on) { return; }
    const st = E(c.cutI, c.cutI + 0.36, t, e3), kx = lerp(26, -62, st) * (1 - E(c.cutE, c.cutE + 0.36, t, e3));
    const sL = [KX - 50 + kx, 332], sR = [KX + 50 + kx, 332], a = c.shop2, tw = E(a + 0.16, a + 0.62, t, (x) => x * x), TX = lerp(-110, -20, tw), TY = 408 + 420 * tw; setO("twS", tw < 1 ? 1 : 0); setT("twS", `translate(${f1(TX)} ${f1(TY)}) scale(${lerp(1.36, 1.2, tw).toFixed(3)} 1.36)`);
    /* the clipper's way along the line behind the ear */
    const cq = E(c.cutA, c.cutE - 0.12, t, lin), bx = lerp(-52, -146, cq), CL = [bx, 460];
    const HL = keyed(t, [[[-172, 352]], [a + 0.12, [-140, 470], 0.3], [a + 0.36, [-14, 398], 0.32], [c.ph - 0.12, [28, 470], 0.26], [c.cutI + 0.04, [-196, 396], 0.36], [c.cutE, [-190, 520], 0.3]]), HR = t >= c.cutA - 0.02 && t < c.cutE - 0.02 ? [CL[0] + 13, CL[1] + 4] : keyed(t, [[[-48, 352]], [a + 0.16, [44, 520], 0.3], [a + 0.4, [74, 474], 0.3], [c.ph - 0.1, [96, 500], 0.24], [c.cutI + 0.06, [-14, 520], 0.24], [c.cutA - 0.16, [CL[0] + 13, 464], 0.16], [c.cutE - 0.02, [40, 560], 0.36]]);
    const cu = t > c.cutI + 0.06, lq = E(c.cutI + 0.16, c.cutI + 0.4, t, e3) * (1 - E(c.cutE - 0.06, c.cutE + 0.14, t, e3)), [BL, hL] = cu ? [[lerp(-420, -262, lq), lerp(470, 424, lq)], [lerp(-360, -196, lq), lerp(450, 396, lq)]] : (([b, h], q) => [[lerp(b[0], sL[0] + 26, q), lerp(b[1], sL[1] + 82, q)], h])(el(sL, HL, 80, 84, 1), E(a + 0.14, a + 0.46, t, e3)), [BR, hR] = cu && t < c.cutE + 0.1 ? [[34, 470], HR] : el(sR, HR, 80, 84, -1), ear = t > a + 0.36;
    ARM.pose("kfL", cu ? [BL[0] - 90, BL[1] - 30] : sL, BL, hL, { off: (t > c.ph + 0.36 && !cu) || (cu && lq <= 0), hand: t < a + 0.3 ? "grip" : t < c.ph ? "pinch" : cu ? "point" : "fist", rot: (t < a + 0.3 ? 90 : t < c.ph ? 180 : cu ? -14 : deg(BL, hL)) - deg(BL, hL), flip: ear && !cu, hs: 0.92, nk: cu ? null : [[KX - 25 + kx, 309], [KX - 32 + kx, 334]], side: -1 });
    ARM.pose("kfR", sR, BR, hR, { hand: "grip", rot: (cu || t > a + 0.4 ? 180 : 90) - deg(BR, hR), flip: 1, nk: [[KX + 25 + kx, 309], [KX + 32 + kx, 334]], side: 1 }); setO("clpF", t > a + 0.3 ? 1 : 0); setT("clpF", `translate(${f1(hR[0] - 13)} ${f1(hR[1] - 4)}) rotate(${cu ? 0 : -28}) scale(1.05)`);
    const q = E(c.cutI, c.cutI + 0.36, t, e3) * (1 - E(c.cutE, c.cutE + 0.4, t, e3)), az = Math.asin(clamp((bx + 110) / 62, -1, 1)) * 180 / PI + 120, tr = t < c.cutA ? 999 : t < c.cutE - 0.14 ? az : 95;
    edTurn = [-120 * q, { grow: 1 - E(c.cutE, c.cutE + 0.2, t, e3), step: t < c.cutE - 0.14 ? 1 : 0, trim: tr, fold: E(c.cutI + 0.3, c.cutI + 0.42, t, e3) * (1 - E(c.cutE, c.cutE + 0.1, t, e3)) }];
    for (let i = 0; i < 9; i++) { const u = (t - lerp(c.cutA + 0.08, c.cutE - 0.25, i / 8)) / 0.5; setO(`hb${i}`, u > 0 && u < 1 ? 1 : 0); if (u > 0 && u < 1) setT(`hb${i}`, `translate(${f1(lerp(-62, -140, i / 8) + (i % 3 - 1) * 9 * u)} ${f1(412 + 170 * u * u)}) rotate(${f1(i * 50 + 200 * u)})`); }
  }
  /* Kenan's phone: up from the lower right, big to read, then next to Edin's face, then away */
  let PH = null; const PK = { off: [980, 2900, 1.78], in: [719, 1640, 1.78] };
  function kPhone(t) {
    const on = t >= c.ph && t < c.phD + 0.32; byId("hK").style.visibility = on ? "visible" : "hidden"; if (!on) return;
    const v = keyed(t, [[PK.off], [c.ph, PK.in, 0.4, eo], [c.phD, PK.off, 0.32, (x) => x * x]]); PH.el.style.transform = `translate(${f1(v[0] + 2 * sin(t * 1.7))}px,${f1(v[1] + 3 * sin(t * 2.3))}px) rotate(${f1(4 * (1 - E(c.ph, c.ph + 0.4, t, eo)))}deg) scale(${v[2].toFixed(4)})`;
  }
  function init() {
    B2.init(); byId("wipe").style.visibility = "visible"; byId("wipe").appendChild(byId("mirBk")); PH = HandPhone.create({ skin: ["#E4AE84", "#CB9268"], sleeve: ["#DDA67B", "#DDA67B"], mirror: 1 }); PH.el.style.visibility = "inherit"; byId("hK").appendChild(PH.el); const ph = IPhone.create(PH.screenHost, { id: "pk", time: "17:02", battery: 71, glare: false }); ph.content.innerHTML = AppP.inbox("i");
    const s = document.createElement("style"); s.textContent = ChairoApp.css; document.head.appendChild(s);
    byId("lwF").insertAdjacentHTML("beforeend", Array.from({ length: 9 }, (_, i) => `<path id="hb${i}" opacity="0" d="M-4 0 Q0 -3 4 1" stroke="#A34C25" stroke-width="2.2" fill="none" stroke-linecap="round"/>`).join(""));
  }
  function poseTun(t) {
    const C = view(t), on = T.layout(C), L8 = late(t); shop2(t, C); mirPose(t, C); kPhone(t);
    if (lateWas !== L8) { lateWas = L8; for (let m = 0; m <= T.N; m++) { setO(`cA${m}`, L8 ? 0 : 1); setO(`cB${m}`, L8 ? 1 : 0); if (m) turnHead(`ed${m}`, 0, { step: L8 ? 0 : 1 }); } setO("snowW", L8 ? 1 : 0); setO("skyW", L8 ? 1 : 0); }
    if (L8) for (let i = 0; i < 24; i++) { const y = ((i * 71 + t * (52 + (i % 5) * 9)) % 350) - 10; setT(`sn${i}`, `translate(${f1((i * 83) % 200 + 9 * sin(t * 1.3 + i))} ${f1(y)})`); }
    { const q = E(c.hush - 0.14, c.hush, t, eo), h = q > 0 && t < c.rev; T.over(C, 2, h); if (h) ARM.pose("a2R", [EX + 60, 512], [lerp(-34, -14, q), lerp(560, 528, q)], [lerp(-20, 34, q), lerp(556, 468, q)], { hand: "open", rot: 10, p: 0.9 }); }
    { const n = L8 ? 1 : 0, v = (n ? t < c.stop2 && t > c.fly2 : t < c.stop && t > c.fly) ? TUN.speed(c, t, n) : 0; T.edge(v, ...T.at(C, 3, ...HE)); }
    for (const m of on) {
      P2.pose(byId(`ke${m}`), kenAt(t, m)); if (m || !L8) drawArm(`kl${m}`, shoulder(KX, KY, 1, {}, 0), [KX - 62, 470], 0, { sleeve: -0.75, need: 150 });
      const s = m === T.ODD ? sevAt(t) : edAt(t, m), b = byId(`ed${m}`); P2.pose(b, s);
      if (!m) { if (L8 && t < c.up + 0.42 && edTurn) turnHead("ed0", ...edTurn); else turnHead("ed0", 0, { step: L8 ? 0 : 1 }); }
      if (m !== T.ODD) { const d = (s.sit || SIT) - SIT; setT(`cA${m}`, `translate(0 ${f1(d)})`); setT(`cB${m}`, `translate(0 ${f1(d)})`); }
      { const d = (s.sit || SIT) - SIT; setT(`hr${m}`, `translate(0 ${f1(d > 0.01 ? d + Math.max(0, s.headY || 0) : 0)})`); }   /* the headrest gives with him: it must not show over his hair */
      if (s.hs) { const h = P2.parts(b).head; h.__t = null; h.setAttribute("transform", `translate(${f1(s.headX || 0)} ${f1(s.headY || 0)}) rotate(${f1(s.head || 0)} 80 170) translate(80 160) scale(${s.hs.toFixed(3)}) translate(-80 -160)`); }
      if (m === T.ODD && !L8) { const q = E(c.ear, c.ear + 0.36, t, e3) * (1 - E(LE("l6") + 0.05, LE("l6") + 0.36, t, e3)), f = E(c.ear + 0.3, c.ear + 0.44, t, e3) * (1 - E(LE("l6") + 0.02, LE("l6") + 0.14, t, e3)), up = E(c.ear - 0.02, c.ear + 0.38, t, e3) * (1 - E(LE("l6") + 0.06, LE("l6") + 0.4, t, e3)); turnHead("ed3", -120 * q, { fold: f });
        ARM.pose("a3L", ...l3(FOLD.L, UP, up), { hand: up > 0.15 ? "point" : "fist", rot: 26 * up }); ARM.pose("a3R", ...FOLD.R, { hand: "open", rot: 34, flip: 1 }); }
      if (m === T.ODD && L8) { const w = (a) => E(a, a + 0.17, t, e3) * (1 - E(a + 0.4, a + 0.58, t, e3)), q1 = w(c.chk), q2 = w(c.chk2), fo = (a) => E(a + 0.14, a + 0.22, t, e3) * (1 - E(a + 0.36, a + 0.44, t, e3)); turnHead("ed3", -120 * q1 + 120 * q2, { step: 0, fold: fo(c.chk) + fo(c.chk2) });
        const mr = (P) => P.map(([x, y]) => [-x, y]); ARM.pose("a3L", ...l3(FOLD.L, UP, q1), { hand: q1 > 0.15 ? "point" : "fist", rot: 26 * q1 }); ARM.pose("a3R", ...l3(FOLD.R, mr(UP), q2), { hand: q2 > 0.15 ? "point" : "open", rot: 34 * (1 - q2) - 26 * q2, flip: 1 }); }
      if (m && m !== T.ODD) { const p = c.count[m - 1], q = L8 && m < 3 ? E(p - 0.1, p + 0.12, t, eo) * (1 - E(c.sigh, c.sigh + 0.24, t, e3)) : 0; ARM.pose(`ap${m}`, [lerp(24, 26, q), 566], [lerp(24, 28, q), 562], [lerp(26, 58, q), lerp(560, 494, q)], { hand: "point", rot: 0 - deg([28, 562], [58, 494]) * q, off: q < 0.02, p: 0.01, hs: 1.15 }); }
      const a = passT[m] ?? 99, bo = !L8 && m < 3 && t >= a - 0.08 && t < (m ? c.stop : 99) && t < a + (m ? 0.78 : 0.95) ? 1 : 0; setO(`bu${m}`, bo); if (bo) { const p = clamp((t - a + 0.08) / 0.12 + 0.2), sc = 1 + 2.4 * Math.pow(p - 1, 3) + 1.4 * Math.pow(p - 1, 2); setT(`bu${m}`, `translate(0 297) scale(${Math.max(0.01, sc).toFixed(3)}) translate(0 -297)`); }
    }
  }
  /* ---------------- bubbles (screen px) ---------------- */
  const hd = (m, x, y) => (t) => { const q = T.at(view(t), m, x, y); return { Zl: 1000, x: q[0], y: q[1] }; };
  const heads = { ...B2.heads, ken2: () => ({ Zl: 1000, x: 450, y: 400 }), count: () => ({ Zl: 1000, x: 750, y: 460 }),   /* fixed on the screen: it must not move while it is read */
     kenan: (t) => hd(0, KX + kenX(t), KY - 432 + 12)(t), edin: hd(0, EX, 318), drugi: (t) => { const q = T.at(view(t), 2, EX + 10, 316); return { Zl: 1000, x: q[0], y: q[1] }; }, treci: hd(3, EX, 312) };
  const B = (id, who, lines, o = {}) => Object.assign({ who, a: LS(id) - 0.02, b: LE(id) + 0.06, lines, at: LS(id) + 0.35, fx: 1 }, o);
  const bubbles = [B("l1", "kenan", ["Je l' dobro?"], { a: -0.3 }), B("l4", "treci", ["Nije."], { b: LS("l5") - 0.03 }), B("l5", "drugi", ["Šuti."]), B("l6", "treci", ["Krivo je", "iza uha."], { at: LS("l6") + 0.5 }), B("l7", "drugi", ["Neću da ga", "uvrijedim."], { a: LS("l7") + 0.05, at: LS("l7") + 0.5 }), B("l8", "treci", ["Pa ja ću."], { at: LS("l8") + 0.4 }), B("l9", "kenan", ["Sigurno?"]), B("l10", "edin", ["Sigurno.", "Top je."], { at: LS("l10") + 0.5 }), B("l11", "kenan", ["Ako ti kažeš."], { b: c.down + 0.4 }),
    B("l12", "edB", ["Šta ćeš ti", "ovdje?"], { at: LS("l12") + 0.1 }), B("l13", "seB", ["Živim ovdje."], { at: LS("l13") + 0.6 }), B("l14", "edB", ["Kako je bilo…"], { a: 1e6, b: 1e6 }), B("l15", "seB", ["Daj ovamo."], { a: LS("l15") + 0.06, at: LS("l15") + 0.45 }), B("l16", "edB", ["Da cijeli", "grad čita?"], { at: LS("l16") + 0.5 }), B("l17", "seB", ["Privatno je."], { b: LS("l17") + 0.3, at: LS("l17") }), B("l19", "edB", ["Sad mu više ne", "smijem na oči."], { at: LS("l19") + 0.6, b: LE("l19") + 0.02 }),
    B("l20", "kenan", ["Prvo uho."], { at: LS("l20") + 0.4 }), B("l21", "edin", ["Kakvo uho?"]), B("l22", "kenan", ["Dobio sam poruku.", "Potpisan treći."], { at: LS("l22") + 0.6 }), B("l23", "edin", ["Ne poznajem", "čovjeka."], { at: LS("l23") + 0.5 }), B("l24", "kenan", ["Šteta.", "Jedini pošten."], { at: LS("l24") + 0.5 }), B("l25", "kenan", ["Je l' dobro?"]), B("l26", "edin", ["Dobro je."]), B("l27", "kenan", ["Ne pitam tebe."], { b: LE("l27") - 0.02 }), ...["Jedan", "Dva"].map((n, i) => ({ who: "count", a: c.count[i] - (i ? 0.02 : 0.05), b: i ? LS("l29") - 0.03 : c.count[1] - 0.02, lines: [n], top: 214, cx: 905 })), B("l29", "ken2", ["Je l' sad", "dobro?"], { top: 200, cx: 235 }), B("l30", "treci", ["…Dobro je."], { b: c.sigh })];
  const ID = cam(540, 960, 1);
  return { sets: [["tun", {}], ["bath", {}]], shot: (t) => ({ s: t >= c.home && t < c.shop2 ? "bath" : "tun", C: ID }), init, bubbles, heads, pose: { tun: poseTun, bath: (t) => { B2.pose(t); mirPose(t, S0); T.front0(S0, false); byId("hK").style.visibility = "hidden"; } }, sharp: [[0, 999]], view };
};
