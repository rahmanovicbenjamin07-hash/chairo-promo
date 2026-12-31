/* episodes/sata-day.js: a month later, the same room at 15:00. Haris in front of us (his hair has grown), she with her coffee; the phone he holds out to us; behind it the father in the open door, umbrella in the hand. DAY(W, M) → puts W.poseDay */
window.DAY = function (W, M) {
  const { c, LS, LE, E, eo, lerp, inW, f1, setT, setO, byId } = W, { show, A, bp, body, stand, seat, say, mix, spr, sm3, put, off } = M, HP = [196, 1124, 2.26], GP = [482, 1112, 1.84], FP = M.DFP || [858, 1010, 1.74];
  let R = null, card, dark; const PH = { x: 710, y: 1432, sc: 1.58 };
  const sin2 = (t, a) => (t > a - 0.05 && t < a + 0.55 ? Math.sin((t - a + 0.05) / 0.6 * Math.PI * 4) : 0);
  const cs = (e, k, v) => { if (e && e.style[k] !== v) e.style[k] = v; };
  W.poseDay = function (t, day) {
    const G = body(t, 2.6, { X: GP[0], Y: GP[1], s: GP[2], look: -8, lookY: 0, turn: -0.3, head: 2, mood: "warm" }, [[c.pdn - 0.1, 0.01, { look: 9, lookY: -2, turn: 0.36, mood: "joyC" }], [LE("f7") - 0.05, 0.16, { look: -9, turn: -0.36, mood: "joyC" }]]); G.on = day; seat(G); show("dE", G); A("dE", G, 0, [GP[0] - 80, 1410], { h: "rest", abs: 110, m: 1, len: 1.12 }); A("dE", G, 1, [GP[0] + 80, 1410], { h: "rest", abs: 250, len: 1.12 });
    const F = body(t, 1.2, { X: FP[0], Y: FP[1], s: FP[2], look: -9, lookY: 2, turn: -0.36, head: 0, mood: "dry" }, [[c.kre - 0.06, 0.14, { mood: "dryK", head: 5 }]]); F.on = day && t > c.ping; say(F, t, "f7"); stand(F); show("dG", F);
    /* he points at the clock with the umbrella; two pokes */ const kr = Math.max(0, sin2(t, c.kre)), ux = 746 - 5 * kr, uy = 1262 - 26 * kr; if (F.on) put("dUm", ux, uy, 163, 1.06); A("dG", F, 0, [ux - 6, uy - 24], { h: "fist", abs: -16, el: [-0.4, 1] }); A("dG", F, 1, bp(F, 148, 294), { h: "rest", abs: 172 });
    /* HARIS: dY with the fresh cut, dZ with the hair of a month */
    const mid = (c.days + c.daysE) / 2, grown = t >= mid, up = E(c.pup, c.pup + 0.28, t, eo) - E(c.pdn, c.pdn + 0.26, t, sm3);
    const H = body(t, 0.9, { X: HP[0], Y: HP[1], s: HP[2], look: 0, lookY: 0, turn: 0, head: -2, mood: "glad" }, [[mid - 0.02, 0.06, { headY: 6 }], [mid + 0.06, 0.16, { headY: 0, lookY: -9 }, eo], [c.daysE - 0.1, 0.2, { lookY: 0 }], [c.pup, 0.18, { head: 4, mood: "cool" }], [LS("h8") - 0.04, 0.16, { head: -5, mood: "cool" }], [c.pdn + 0.02, 0.18, { look: 0, head: 0, mood: "glad" }], [c.kre + 0.02, 0.14, { look: 9, lookY: 0, turn: 0.4, mood: "shockO", headY: -7 }, eo]]);
    say(H, t, "h8"); if (t > c.daysE) H.blink = H.blink && t < c.pup ? H.blink : 0; stand(H); const Y = { ...H, on: day && !grown }, Z = { ...H, on: day && grown }; show("dY", Y); show("dZ", Z);
    for (const [id, S] of [["dY", Y], ["dZ", Z]]) { A(id, S, 0, bp(H, 12, 294), { h: "rest", abs: 188 }); A(id, S, 1, bp(H, 148, 294), { h: "rest", abs: 172, off: up > 0.02 || S.on === false }); }
    /* the arm that holds the phone out to us, thicker towards us; the phone in the proven hand */
    const on = day && up > 0.02; setO("dAr", on ? 1 : 0); if (R) cs(R.el, "visibility", on ? "visible" : "hidden");
    if (on) { const sc = lerp(0.5, PH.sc, up), x = lerp(330, PH.x, up), y = lerp(1780, PH.y, up) + 5 * Math.sin(t * 2.2), r = lerp(-26, 2, up) + 1.6 * spr(t, c.ping, 1, 60, 5), a = r * M.D2R, wx = x + sc * (HandPhone.WR[0] * Math.cos(a) - HandPhone.WR[1] * Math.sin(a)), wy = y + sc * (HandPhone.WR[0] * Math.sin(a) + HandPhone.WR[1] * Math.cos(a));
      if (R) R.el.style.transform = `translate(${f1(x)}px,${f1(y)}px) rotate(${r.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
      const S0 = bp(H, 128, 212), dx = wx - S0[0], dy = wy - S0[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, w0 = 36, w1 = 74 * sc, P = (p, k, w) => `${f1(p[0] + nx * w * k)} ${f1(p[1] + ny * w * k)}`, B = [S0[0] + dx * 0.96, S0[1] + dy * 0.96];
      W.setA("dArP", "d", `M${P(S0, 1, w0)} L${P(B, 1, w1)} L${P(B, -1, w1)} L${P(S0, -1, w0)} A${w0} ${w0} 0 0 1 ${P(S0, 1, w0)}Z`); W.setA("dArQ", "d", `M${P(S0, 1, w0 * 0.72)} L${P(B, 1, w1 * 0.72)}`); }
    if (R) { const lit = E(c.ping - 0.02, c.ping + 0.08, t), k = E(c.ping, c.ping + 0.22, t, eo); cs(dark, "opacity", (0.86 * (1 - lit)).toFixed(3)); cs(card, "opacity", E(c.ping, c.ping + 0.1, t).toFixed(3)); cs(card, "transform", `translateY(${f1(-70 * (1 - k))}px)`); }
  };
  function init() {
    ChairoNotif.inject(); R = HandPhone.grip({ skin: [M.HSK, "#D9A27C"] }); R.el.style.zIndex = 0; byId("hK").appendChild(R.el);
    const ph = IPhone.create(R.screenHost, { id: "phD", time: "", battery: 81, glare: false });
    ph.content.innerHTML = `<div style="position:absolute;inset:0;background:linear-gradient(170deg,#3a5a78,#1c2c44 60%,#101a2a)"><div style="position:absolute;left:0;right:0;top:92px;text-align:center;color:#fff;font:600 19px Inter">Petak, 29. januar</div><div style="position:absolute;left:0;right:0;top:112px;text-align:center;color:#fff;font:700 96px/1 Inter;letter-spacing:-2px">15:00</div>${ChairoNotif.html({ id: "nD", title: "Termin uskoro", body: "Fade · Kenan, danas u 17:00", top: 236 })}</div><div id="nDk" style="position:absolute;inset:0;background:#05070b"></div>`;
    card = byId("nD"); dark = byId("nDk");
  }
  return { init };
};
