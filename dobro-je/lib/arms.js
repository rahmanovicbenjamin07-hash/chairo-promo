/* lib/arms.js: arms with a real hand (outline between sleeve and body, elbow given, hand kinds). Units = the drawing's own.
   ARM.svg(id, shirt, skin, w)          the empty arm
   ARM.pose(id, A, B, H, o)             shoulder, elbow, wrist; o.hand = fist | point | pinch | open | grip · o.rot = the hand's extra angle · o.p = sleeve: 0…1 on the upper arm, 1…2 onto the forearm · o.flip = thumb on the other side · o.off
   o.nk = [the shirt's shoulder line next to the neck, a point inside the torso under the armpit], o.side = -1 viewer-left | 1 viewer-right → the sleeve is one shape with the shoulder (no round cap) */
(function () {
  const n = (v) => Math.round(v * 10) / 10, OUT = "rgba(20,16,24,.30)";
  const hands = (sk, w) => { const k = w / 34, sh = "rgba(110,55,25,.34)", R = (x, y, a, b, r) => `<rect x="${x}" y="${y}" width="${a}" height="${b}" rx="${r}" fill="${sk}" stroke="${sh}" stroke-width="1.6"/>`;
    const palm = `<circle cx="9" cy="0" r="15.500" fill="${sk}"/>`;
    return `<g transform="scale(${n(k * 100) / 100})">
      <g class="h-fist">${palm}${[0, 1, 2, 3].map((i) => R(12, -14 + i * 7, 13, 7.4, 3.6)).join("")}<path d="M4 -13 Q14 -19 20 -10" stroke="${sk}" stroke-width="9" fill="none" stroke-linecap="round"/></g>
      <g class="h-point">${R(8, -14, 42, 10.500, 5.2)}${palm}<rect x="6" y="-13" width="22" height="8" fill="${sk}"/>${[0, 1, 2].map((i) => R(13, -4 + i * 6.4, 14, 6.800, 3.4)).join("")}<path d="M2 -2 Q12 4 21 -1" stroke="${sk}" stroke-width="8.500" fill="none" stroke-linecap="round"/><path d="M4 3 Q13 8 22 3" stroke="${sh}" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>
      <g class="h-pinch">${palm}${[0, 1].map((i) => R(10, 2 + i * 6.500, 15, 7, 3.5)).join("")}<path d="M12 -9 Q28 -20 42 -10" stroke="${sh}" stroke-width="11.600" fill="none" stroke-linecap="round"/><path d="M12 -9 Q28 -20 42 -10" stroke="${sk}" stroke-width="9.600" fill="none" stroke-linecap="round"/><path d="M10 2 Q24 6 35 0" stroke="${sh}" stroke-width="11.600" fill="none" stroke-linecap="round"/><path d="M10 2 Q24 6 35 0" stroke="${sk}" stroke-width="9.600" fill="none" stroke-linecap="round"/></g>
      <g class="h-open">${palm}${[0, 1, 2, 3].map((i) => R(12, -15 + i * 7.4, [26, 31, 30, 23][i], 7.800, 3.9)).join("")}<rect x="4" y="-13" width="16" height="26" fill="${sk}"/><path d="M4 -11 Q10 -22 22 -22" stroke="${sk}" stroke-width="9" fill="none" stroke-linecap="round"/></g>
      <g class="h-grip"><circle cx="6" cy="0" r="16" fill="${sk}"/>${[0, 1, 2, 3].map((i) => R(4, -18 + i * 9, 30, 9.400, 4.7)).join("")}<rect x="0" y="-14" width="12" height="28" fill="${sk}"/></g></g>`; };
  const svg = (id, sl, sk, w = 34) => `<g id="${id}" data-w="${w}" data-sl="${sl}" opacity="0"><path class="ok" fill="none" stroke="${OUT}" stroke-width="${w - 3}" stroke-linecap="round" stroke-linejoin="round"/><path class="sk" fill="none" stroke="${sk}" stroke-width="${w - 7}" stroke-linecap="round" stroke-linejoin="round"/><g class="hd">${hands(sk, w)}</g><path class="os" fill="none" stroke="${OUT}" stroke-width="${w + 5}" stroke-linecap="butt" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${sl}" stroke-width="${w + 1.5}" stroke-linecap="butt" stroke-linejoin="round"/><circle class="cp" r="${(w + 1.5) / 2}" fill="${sl}"/><path class="hm" fill="none" stroke="rgba(20,16,40,.16)" stroke-width="${n(w * 0.05)}" stroke-linecap="round"/></g>`;
  function pose(id, A, B, H, o = {}) {
    const g = document.getElementById(id), set = (e, k, v) => { if (e.getAttribute(k) !== v) e.setAttribute(k, v); }; set(g, "opacity", o.off ? "0" : "1"); if (o.off) return;
    const q = g.__q || (g.__q = { ok: g.querySelector(".ok"), sk: g.querySelector(".sk"), os: g.querySelector(".os"), sl: g.querySelector(".sl"), cp: g.querySelector(".cp"), hm: g.querySelector(".hm"), w: +g.dataset.w, col: g.dataset.sl, hd: g.querySelector(".hd"), H: ["fist", "point", "pinch", "open", "grip"].map((k) => [k, g.querySelector(".h-" + k)]) });
    const P = (v) => `${n(v[0])} ${n(v[1])}`, L = (a, b, p) => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p], p = o.p ?? 0.72, d = `M${P(o.nk ? L(A, B, p * 0.6) : A)} L${P(B)} L${P(H)}`;
    const s = (e) => (p <= 1 ? `M${P(A)} L${P(L(A, B, p + e))}` : `M${P(A)} L${P(B)} L${P(L(B, H, p - 1 + e))}`);
    set(q.ok, "d", d); set(q.sk, "d", d); const N = o.nk; set(q.cp, "display", N ? "none" : "inline"); set(q.hm, "display", N ? "inline" : "none"); set(q.sl, "fill", N ? q.col : "none"); set(q.sl, "stroke", N ? "none" : q.col); set(q.os, "stroke-width", String(N ? n(q.w * 0.075) : q.w + 5));
    if (N) { const r = (q.w + 3) / 2, l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, u = [(B[0] - A[0]) / l, (B[1] - A[1]) / l], e = o.side || 1, m = [u[1] * e, -u[0] * e], at = (X, a, b) => [X[0] + m[0] * r * a + u[0] * r * b, X[1] + m[1] * r * a + u[1] * r * b], K = L(A, B, p), Ao = at(A, 1, 0.35), Ko = at(K, 1.06, 0), Ki = at(K, -1.06, 0), Ai = at(A, -1, 0.5), dd = Math.hypot(Ao[0] - N[0][0], Ao[1] - N[0][1]);
      set(q.sl, "d", `M${P(N[0])} C${P([N[0][0] + e * dd * 0.42, N[0][1] + dd * 0.1])} ${P(at(A, 1, -0.75))} ${P(Ao)} L${P(Ko)} L${P(Ki)} L${P(Ai)} L${P(N[1])}Z`); set(q.os, "d", `M${P(Ao)} L${P(Ko)} L${P(Ki)} L${P(L(Ki, Ai, 0.6))}`); set(q.hm, "d", `M${P(at(K, 0.98, -0.24))} L${P(at(K, -0.98, -0.24))}`); }
    else { set(q.os, "d", s(0.03)); set(q.sl, "d", s(0)); set(q.cp, "cx", String(n(A[0]))); set(q.cp, "cy", String(n(A[1]))); }
    const a = Math.atan2(H[1] - B[1], H[0] - B[0]) * 180 / Math.PI + (o.rot || 0); set(q.hd, "transform", `translate(${P(H)}) rotate(${n(a)}) scale(${o.hs || 1} ${(o.flip ? -1 : 1) * (o.hs || 1)})`);
    for (const [k, e] of q.H) set(e, "display", k === (o.hand || "fist") ? "inline" : "none");
  }
  window.ARM = { svg, pose, hands };
})();
