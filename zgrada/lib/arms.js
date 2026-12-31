/* rough/arms.js: the arms and hands of vidio-je (copied unchanged from its picture file) */
window.ARMS = function (W, FY) {
  const { c, LS, LE, E, eo, lerp, clamp, f1, rect, circ, svgAt, setT, setO, byId, S } = W, PI = Math.PI, sin = Math.sin, cos = Math.cos, D2R = PI / 180;
  const { g, trimmer, flatHand, backPhone, openHand, fist, pointH, say, onHead } = KIT(W, FY);
  const at = (x, feet, s, o = {}) => Object.assign({ x, y: feet - FY, s, noL: 1, noR: 1, mood: "calm" }, o), hd = (x, y, s, o) => at(x, y + 326 * s, s, o);
  const mvp = (A, B, q) => [lerp(A[0], B[0], q), lerp(A[1], B[1], q)];
  const restHand = (id, sk) => g(id, `<path d="M-23 -12 Q-25 26 -4 30 Q20 30 24 -12Z" fill="${sk}"/>` + [[-17, -56, -1], [-5.8, -65, 0], [5.8, -64, 1], [17, -54, 2]].map(([x, y, r]) => `<rect x="${x - 6.6}" y="${y}" width="13.2" height="${-y + 2}" rx="6.6" fill="${sk}" transform="rotate(${r} ${x} 0)"/>`).join("") + `<path d="M-11.4 -10 L-11.8 -48 M0 -10 V-56 M11.4 -10 L12.2 -46" stroke="rgba(0,0,0,.17)" stroke-width="2.4" stroke-linecap="round"/><rect x="-6" y="-30" width="12" height="36" rx="6" fill="${sk}" transform="translate(-21 8) rotate(-22)"/>`, 'opacity="0"');
  /* four fingers up, the thumb across the palm */
  const FOUR = [[-17, 46, -13], [-6, 56, -4], [6, 55, 5], [17, 46, 14]], FOURT = FOUR.map(([x, l, r]) => (k) => `rotate(${r} ${x} 4) translate(0 ${f1(-2 * (1 - k))}) scale(1 ${k.toFixed(3)})`);
  const fourH = (id, sk) => g(id, FOUR.map(([x, l, r], i) => `<rect id="${id}f${i}" x="${x - 6}" y="${-8 - l}" width="12" height="${l + 14}" rx="6" fill="${sk}" transform="rotate(${r} ${x} 4)"/>`).join("") + `<path d="M-23 -10 Q-26 16 -12 28 Q0 33 12 28 Q26 16 23 -10 Q0 -19 -23 -10Z" fill="${sk}"/><path d="M21 14 Q14 -1 -7 3" stroke="rgba(0,0,0,.2)" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M21 15 Q14 1 -7 5" stroke="${sk}" stroke-width="12" fill="none" stroke-linecap="round"/>`, 'opacity="0"');
  /* an open palm towards us (brojim-glave), five spread fingers */
  const waveHand = (id, sk) => g(id, `<g fill="${sk}">` + [[-15.5, 42, -23], [-5.6, 52, -8], [5.6, 55, 6], [15.5, 48, 20]].map(([x, l, r]) => `<rect x="${x - 6.5}" y="${-6 - l}" width="13" height="${l + 14}" rx="6.5" transform="rotate(${r} ${x} 4)"/>`).join("") + `<rect x="-6.8" y="-38" width="13.6" height="46" rx="6.8" transform="translate(16 13) rotate(56)"/><path d="M-22 -8 Q-26 14 -13 27 Q0 32 13 27 Q26 14 22 -8 Q0 -18 -22 -8Z"/></g><path d="M-13 9 Q0 1 15 5 M-9 20 Q-3 10 9 9" stroke="rgba(120,50,20,.22)" stroke-width="2.4" fill="none" stroke-linecap="round"/>`, 'opacity="0"');
  const HANDS = { wave: [waveHand, 0.74], rest: [restHand, 0.62], flat: [flatHand, 0.62], open: [openHand, 1.02], fist: [fist, 0.92], point: [pointH, 0.84], four: [fourH, 0.86], phone: [(id, sk) => backPhone(id, sk, "#22252D"), 0.95] };
  const armG = (id, L, hands = []) => `<g id="${id}" opacity="0"><path class="sk" fill="none" stroke="${L.skin || S.a}" stroke-linecap="round" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${L.shirt}" stroke-linecap="round" stroke-linejoin="round"/><path class="fd" fill="none" stroke="rgba(0,0,0,.16)" stroke-linecap="round"/><path class="cf" fill="none" stroke="${L.jc ? L.jc.d : L.acc2 || "rgba(0,0,0,.2)"}" stroke-linecap="round"/>${hands.map((h) => HANDS[h][0](`${id}_${h}`, L.skin || S.a)).join("")}</g>`;
  const shl = (st, side, L) => { const k = L && L.kid ? P2.KID : [1, 1], dx = (side ? 48 : -48) * k[0], dy = 178 + (206 - 178) * k[1] - 300, a = (st.lean || 0) * D2R, s = st.s, m = st.flip ? -1 : 1; return [st.x + m * s * (dx * cos(a) - dy * sin(a)), FY + st.y + s * (300 + dx * sin(a) + dy * cos(a) - 432 - (st.bob || 0) + (st.sit || 0))]; };
  /* side 0 = on the viewer's left. H = where the hand is. o: h = hand, r = turned against the forearm, abs = turned absolutely, m = mirrored hand, len = 1 … 1.2, hs = hand size, el = where the elbow points, off */
  const q1 = (e, k) => e["_" + k] || (e["_" + k] = e.querySelector("." + k));
  function limb(id, st, side, H, o = {}) {
    const G = byId(id); if (!G) return H; if (o.off || st.on === false) { setO(id, 0); return H; } setO(id, 1);
    const L = o.L || {}, s = st.s, kd = L.kid ? 0.8 : 1, len = (o.len || (o.pk ? 0.72 : 1)) * kd * s, a = 58 * len, b = 62 * len, S0 = shl(st, side, L), short = L.top === "tee", dir = st.flip ? !side : side;
    let dx = H[0] - S0[0], dy = H[1] - S0[1], d = Math.hypot(dx, dy) || 1; const R = a + b - 0.5; if (d > R) { H = [S0[0] + dx * R / d, S0[1] + dy * R / d]; dx = H[0] - S0[0]; dy = H[1] - S0[1]; d = R; } if (d < 14 * s) d = 14 * s;
    const u = (a * a - b * b + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a * a - u * u)); let nx = -dy / d, ny = dx / d; const out = dir ? 1 : -1; if (o.el ? nx * o.el[0] + ny * o.el[1] < 0 : nx * out + ny * 0.35 < 0) { nx = -nx; ny = -ny; } if (o.e === -1) { nx = -nx; ny = -ny; }
    const X = [S0[0] + dx / d * u + nx * h, S0[1] + dy / d * u + ny * h], fx = H[0] - X[0], fy = H[1] - X[1], fl = Math.hypot(fx, fy) || 1, C = [H[0] - fx / fl * (o.cu ?? 17) * s * kd, H[1] - fy / fl * (o.cu ?? 17) * s * kd], P = (p) => `${f1(p[0])} ${f1(p[1])}`, w = s * (L.kid ? 0.84 : 1) * (o.w || 1);
    const M = short ? [lerp(S0[0], X[0], 0.72), lerp(S0[1], X[1], 0.72)] : null;
    const set = (k, dd, ww) => { const e = q1(G, k); W.byId; if (e.__d !== dd) { e.setAttribute("d", dd); e.__d = dd; } if (e.__w !== ww) { e.setAttribute("stroke-width", f1(ww)); e.__w = ww; } };
    if (o.pk) { set("sk", "M0 0", 0); set("sl", `M${P(S0)} L${P(X)} L${P(H)}`, 31 * w); set("fd", h > 12 * s ? `M${P([X[0] - nx * 13 * w, X[1] - ny * 13 * w])} L${P([X[0] - nx * 3 * w, X[1] - ny * 3 * w])}` : "M0 0", 3.4 * w); const ux = H[0] - X[0], uy = H[1] - X[1], ul = Math.hypot(ux, uy) || 1, K = [H[0] + ux / ul * 13 * w, H[1] + uy / ul * 13 * w], m = 17 * w; set("cf", `M${P([K[0] - uy / ul * m, K[1] + ux / ul * m])} L${P([K[0] + uy / ul * m, K[1] - ux / ul * m])}`, 6 * w); G.querySelectorAll(":scope > g").forEach((e) => setO(e.id, 0)); return H; }
    set("sk", short ? `M${P(S0)} L${P(X)} L${P(H)}` : `M${P(C)} L${P(H)}`, 23 * w); set("sl", short ? `M${P(S0)} L${P(M)}` : `M${P(S0)} L${P(X)} L${P(C)}`, 31 * w);
    const px = -fy / fl * 12 * w, py = fx / fl * 12 * w; set("cf", short || o.nocf ? "M0 0" : `M${P([C[0] + px, C[1] + py])} L${P([C[0] - px, C[1] - py])}`, short || o.nocf ? 0 : 7 * w);
    set("fd", h > 12 * s && !short ? `M${P([X[0] - nx * 13 * w, X[1] - ny * 13 * w])} L${P([X[0] - nx * 3 * w, X[1] - ny * 3 * w])}` : "M0 0", h > 12 * s && !short ? 3.4 * w : 0);
    const an = Math.atan2(fx, -fy) / D2R, r = o.abs != null ? o.abs : an + (o.r || 0);
    G.querySelectorAll(":scope > g").forEach((e) => { const n = e.id.slice(id.length + 1); setO(e.id, n === o.h ? 1 : 0); if (n === o.h) { const k = HANDS[n][1] * s * (L.kid ? 0.82 : 1) * (o.hs || 1); setT(e.id, `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(r)}) scale(${(o.m ? -k : k).toFixed(3)} ${k.toFixed(3)})`); } });
    return H;
  }
  const hp = (st, x, y) => { const p = onHead({ ...st, x: 0 }, [st.flip ? 160 - x : x, y]); return [st.x + p[0], p[1]]; };
  const bp = (st, x, y) => { const a = (st.lean || 0) * D2R, u = x - 80, v = y - 300, m = st.flip ? -1 : 1; return [st.x + m * st.s * (u * cos(a) - v * sin(a)), FY + st.y + st.s * (300 + u * sin(a) + v * cos(a) - 432 - (st.bob || 0) + (st.sit || 0))]; };
  const lay = (html, on) => ({ Z: 1000, html, on }), sv = (b) => svgAt(-1200, -900, 3600, 3600, b), box = (id, look) => P2.el(id, look, 0, FY);
  /* one person = figure + arms on top; hands = [hands of arm 0, of arm 1]; o.car = he sits in the dark car: takes --fd (how much light is left on the people) */
  const HL = {}, fig = (id, L, h0, h1, on, o = {}) => { HL[id] = L; const b = (o.under || "") + (o.back ? sv(armG(id + "a0", L, h0) + armG(id + "a1", L, h1)) : "") + box(id, L) + (o.back ? "" : sv(armG(id + "a0", L, h0) + armG(id + "a1", L, h1))); return lay(o.car ? `<div style="position:absolute;left:0;top:0;filter:var(--fd)">${b}</div>` : b, on); };
  const show = (id, st) => P2.pose(byId(id), st), A = (id, st, side, H, o = {}) => limb(id + "a" + side, st, side, H, { ...o, L: HL[id] });
  const talkM = (st, t, ...ids) => { const v = say(t, ...ids); if (v) st.talk = v; return st; };
  return { shl, at, hd, limb, fig, show, A, hp, bp, lay, sv, box, HANDS, trimmer, g };
};
