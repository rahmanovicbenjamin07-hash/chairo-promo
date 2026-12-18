/* lib/engine2d.js: the series engine (kod-njenih style), split out of jesi-budan/lib/budan2d.js so every episode reuses it.
   A drawn 2.5D multiplane world: flat matte layers at depths Z, ONE camera, people2d figures, centred speech bubbles instead of
   moving mouths, whips with a motion blur, no slideshow cuts.      screen = (540, 960) + k · (p − (cx, cy)),   k = 1000 / (Z − cz)
   Pieces:
     lib/set/*.js   register set builders:   W2.SET.<name> = (opts) => [{ Z, html }, …]   (+ optional helpers on W2.SETX.<name>)
     lib/cast/*.js  the series cast (looks + the bad-guy figure)
     episodes/<ep>.js   Z.picture(W2) → { sets: [[name, opts], …], shot(t) → { s, C }, pose: { <set>: (t) => … }, bubbles, heads, sharp }
   Seek-safe: renderAt(t) is a pure function of t (no Math.random / Date.now). */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, DUR = T.total, LINES = T.lines;
  const byId = (id) => document.getElementById(id);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const sm = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
  const e3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const eo = (x) => 1 - Math.pow(1 - x, 3);
  const eb = (x) => { const s = 1.70158 * 1.3; return 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };   // a small overshoot
  const lin = (x) => x;
  const E = (a, b, t, f = e3) => f(clamp((t - a) / (b - a)));
  const inW = (t, a, b) => t >= a && t < b;
  const f1 = (v) => Math.round(v * 10) / 10;
  const LS = (id) => LINES[id].start, LE = (id) => LINES[id].end;
  const blink = (t, ph) => (((t + ph * 1.37) % 3.1) < 0.1 ? 1 : 0);

  /* ================= drawing helpers ================= */
  const svgAt = (x0, y0, w, h, body, cls = "", id = "") => `<svg ${id ? `id="${id}"` : ""} class="lsvg ${cls}" style="left:${x0}px;top:${y0}px" width="${w}" height="${h}" viewBox="${x0} ${y0} ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const rect = (x, y, w, h, f, rx = 0, ex = "") => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${f}" ${ex}/>`;
  const circ = (x, y, r, f, ex = "") => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" ${ex}/>`;
  const ell = (x, y, rx, ry, f, ex = "") => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${rx}" ry="${ry}" fill="${f}" ${ex}/>`;
  const path = (d, f, ex = "") => `<path d="${d}" fill="${f}" ${ex}/>`;
  const line = (d, col, w, ex = "") => `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
  const txt = (x, y, s, f, str, ex = "") => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${s}" fill="${f}" text-anchor="middle" ${ex}>${str}</text>`;
  const setA = (id, k, v) => { const e = byId(id); if (e && e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
  const setT = (id, v) => setA(id, "transform", v);
  const setO = (id, v) => setA(id, "opacity", typeof v === "number" ? +v.toFixed(3) : v);
  const INK = "#141414", GOLD = "#E7C266", CHROME = "#C9CED3", CHROME2 = "#8E979D", WOODD = "#5E3E26";
  /* the warm plank floor (one plank row per depth layer: the floor moves with the layer) */
  function planks(y0, y1, GYf, o = {}) {
    const vx = o.vx || 0, vy = o.vy ?? -420, w = o.w || 120, tones = o.tones || ["#CF9862", "#C48B54", "#D7A36E", "#BD8450"], ln = o.ln || "#A87142";
    const X = (xb, y) => vx + (xb - vx) * (y - vy) / (GYf - vy);
    let s = rect(-5000, y0, 10000, y1 - y0, tones[0]);
    for (let i = -34; i < 34; i++) { const xa = i * w, xb = (i + 1) * w; s += `<path d="M${f1(X(xa, y0))} ${y0} L${f1(X(xb, y0))} ${y0} L${f1(X(xb, y1))} ${y1} L${f1(X(xa, y1))} ${y1}Z" fill="${tones[((i * 7) % 4 + 4) % 4]}"/><path d="M${f1(X(xa, y0))} ${y0} L${f1(X(xa, y1))} ${y1}" stroke="${ln}" stroke-width="3"/>`;
      let y = y0 + 20 + ((i * 53) % 60 + 60) % 60; for (let q = 0; y < y1; q++) { s += `<path d="M${f1(X(xa, y))} ${f1(y)} L${f1(X(xb, y))} ${f1(y)}" stroke="${ln}" stroke-width="3"/>`; y += 70 + (y - y0) * 0.5 + ((i * 31 + q * 17) % 40 + 40) % 40; } }
    return s + rect(-5000, y0, 10000, 16, "rgba(80,45,20,.28)");
  }
  /* the analog clock (never a digital one) */
  const clockG = (id, x, y, r, rim = INK) => { const k = r / 100; let s = circ(x, y, r * 1.14, rim) + circ(x, y, r, "#FBF8F0");
    for (let i = 0; i < 12; i++) s += `<rect x="${f1(x - 4.5 * k)}" y="${f1(y - 92 * k)}" width="${f1(9 * k)}" height="${f1((i % 3 ? 14 : 24) * k)}" rx="${f1(3 * k)}" fill="${INK}" transform="rotate(${i * 30} ${x} ${y})"/>`;
    return s + `<g id="${id}h"><rect x="${f1(x - 7 * k)}" y="${f1(y - 54 * k)}" width="${f1(14 * k)}" height="${f1(64 * k)}" rx="${f1(7 * k)}" fill="${INK}"/></g><g id="${id}m"><rect x="${f1(x - 5 * k)}" y="${f1(y - 80 * k)}" width="${f1(10 * k)}" height="${f1(92 * k)}" rx="${f1(5 * k)}" fill="${INK}"/></g>` + circ(x, y, 9 * k, "#C8343B"); };
  const poseClock = (id, x, y, mins) => { setA(`${id}h`, "transform", `rotate(${f1(mins / 2)} ${x} ${y})`); setA(`${id}m`, "transform", `rotate(${f1(mins * 6)} ${x} ${y})`); };

  /* ================= arms (kod-njenih): skin under a sleeve, a round hand; two segments with the elbow bent out ================= */
  const S = P2.SKIN, ARMS = {};   // ARMS: the joints drawn this frame (tools/arm-check.cjs reads them)
  const zArm = (id, sl, sk = S.b, w = 30) => `<g id="${id}" opacity="0"><path class="sk" fill="none" stroke="${sk}" stroke-width="${w - 7}" stroke-linecap="round" stroke-linejoin="round"/><path class="sl" fill="none" stroke="${sl}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><g class="hd">${circ(0, 0, w / 2, sk)}</g></g>`;
  function drawArm(id, S0, H, side, o = {}) {
    const g = byId(id); if (!g) return H; g.setAttribute("opacity", o.off ? 0 : 1); delete ARMS[id]; if (o.off) return H;
    /* vrati-reket r9: o.reach = the arm's real length: a hand target further away is pulled in to it (an arm never stretches);
       returns the hand point actually drawn, so a held prop follows the hand */
    if (o.reach) { const d0 = Math.hypot(H[0] - S0[0], H[1] - S0[1]); if (d0 > o.reach) H = [S0[0] + (H[0] - S0[0]) * o.reach / d0, S0[1] + (H[1] - S0[1]) * o.reach / d0]; }
    const dx = H[0] - S0[0], dy = H[1] - S0[1], len = Math.hypot(dx, dy) || 1, need = o.need || 118;
    const s = side ? 1 : -1, p = o.sleeve ?? -0.6;
    /* anketa v4 (owner: "elbows are constantly tucked in"): the elbow always bends to the person's OWN outer side and a little down. No sign flips:
       the bend is scaled by how far the limb's normal points that way, so where it would change side it passes through a straight arm, never a jump.
       o.el = an explicit elbow [x, y] from the pose (eased by the pose, so it moves with the hand) */
    const bend = len < need ? Math.sqrt(Math.max(0, (need / 2) ** 2 - (len / 2) ** 2)) : 6, nx = dy / len, ny = -dx / len, q = clamp((nx * s * 0.86 + ny * 0.5) / 0.35, -1, 1) * bend;
    const ex = o.el ? o.el[0] : (S0[0] + H[0]) / 2 + nx * q, ey = o.el ? o.el[1] : (S0[1] + H[1]) / 2 + ny * q;
    ARMS[id] = { S: [S0[0], S0[1]], E: [ex, ey], H: [H[0], H[1]], side: s };
    g.querySelector(".sk").setAttribute("d", `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(H[0])} ${f1(H[1])}`);
    g.querySelector(".sl").setAttribute("d", p < 0 ? `M${f1(S0[0])} ${f1(S0[1])} L${f1(lerp(S0[0], ex, -p))} ${f1(lerp(S0[1], ey, -p))}` : `M${f1(S0[0])} ${f1(S0[1])} L${f1(ex)} ${f1(ey)} L${f1(lerp(ex, H[0], p))} ${f1(lerp(ey, H[1], p))}`);
    g.querySelector(".hd").setAttribute("transform", `translate(${f1(H[0])} ${f1(H[1])})${o.hrot ? ` rotate(${f1(o.hrot)})` : ""}`);
    return H;
  }
  /* a people2d figure's shoulder in layer coordinates (feet at X, Y; scale s; its pose st) */
  const shoulder = (X, Y, s, st, side) => { const dx = (side ? 130 : 30) - 80 + (side ? -2 : 2), dy = 206 - 300, a = (st.lean || 0) * Math.PI / 180;
    return [X + (st.x || 0) + s * (dx * Math.cos(a) - dy * Math.sin(a)), Y + (st.y || 0) + s * (300 + dx * Math.sin(a) + dy * Math.cos(a) - 432 - (st.bob || 0) + (st.sit || 0))]; };

  /* ================= sets ================= */
  const SET = {}, SETX = {}, SETS = {};
  const host = () => byId("w2d");
  function makeSet(name, layers, pip) {
    const el = document.createElement("div"); el.className = "set"; el.id = `set-${name}`; el.style.display = "none";
    const L = layers.map((ly) => { const d = document.createElement("div"); d.className = "layer"; d.innerHTML = ly.html; el.appendChild(d); return { el: d, Z: ly.Z, on: ly.on }; });
    (pip ? byId("pip") : host()).appendChild(el);
    return (SETS[name] = { name, el, L, vis: false, pip: !!pip });
  }

  /* ================= the camera ================= */
  const cam = (x, y, k, r = 0, Zr = 1000) => ({ x, y, z: Zr - 1000 / k, r });
  const mixC = (A, B, q) => ({ x: lerp(A.x, B.x, q), y: lerp(A.y, B.y, q), z: lerp(A.z, B.z, q), r: lerp(A.r, B.r, q) });
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 8 * a * Math.sin(t * 0.9), y: C0.y + 5 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const jolt = (C0, t, t0, a = 1, d = 0.3) => { if (t < t0 || t > t0 + d) return C0; const j = 1 - (t - t0) / d; return Object.assign({}, C0, { y: C0.y + 7 * a * j * Math.sin((t - t0) * 60), r: C0.r + 0.4 * a * j * Math.sin((t - t0) * 50) }); };
  /* a face (world wx, wy on the Z 1000 plane) at screen height sy */
  const face = (wx, wy, k, sy = 470) => cam(wx, wy + (960 - sy) / k, k);
  const WH = 0.16;
  const whipIn = (C0, t, t0, dir = 1, amp = 480) => { const i = 1 - clamp((t - t0) / WH); return Object.assign({}, C0, { x: C0.x - dir * amp * i * i * i }); };
  const whipOut = (C0, t, t1, dir = 1, amp = 480) => { const o = clamp((t - (t1 - WH)) / WH); return Object.assign({}, C0, { x: C0.x + dir * amp * o * o * o }); };
  /* W(A, B, t0, d, ease)(t): the move from shot A to shot B starting at t0 */
  const mover = (t) => (A, B, t0, d = 0.24, f = e3) => mixC(A, B, E(t0, t0 + d, t, f));

  /* ================= the SPEECH BUBBLES (kod-njenih): centred at x 540, the tail turns to the speaker; dialogue only ================= */
  let BUBS = [], HEAD = {}, EP = null;
  /* vrati-reket r12 (owner: "5.000" looked spaced out): Plus Jakarta Sans gives "." / "," wide sidebearings, so a separator between digits
     ("5.000") is set tight: the digit before it + the separator sit in a tspan with letter-spacing −0.1 em (closes both gaps). textContent is unchanged. */
  const bubEsc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  /* dolazim-27 v2: and no gap before a closing . ? ! (the last letter before it at −0.1 em) */
  const bubSet = (e, ln) => { e.innerHTML = bubEsc(ln).replace(/(\d)([.,])(?=\d)/g, `<tspan letter-spacing="${-0.1 * BF}">$1$2</tspan>`).replace(/([^\s\d>])([.?!])(?=\s|$)/g, `<tspan letter-spacing="${-0.1 * BF}">$1</tspan>$2`); };
  const BF = 60, BLH = 70, BPX = 40, BPY = 22, TMIN = 206, GAP = 46, H_OF = (n) => n * BLH + 2 * BPY - 6;
  const proj = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = k * (wx - C0.x), dy = k * (wy - C0.y), r = C0.r * Math.PI / 180; return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + (C0.oy || 0) + dx * Math.sin(r) + dy * Math.cos(r)]; };
  /* vjeran-frizeru: bubbles sit BESIDE the speaker: each line has its own centre x (cx) and top (top) in screen px, up to 3 lines, two at once */
  const hp = (h, C) => h.scr || proj(h.Zl, h.x, h.y, C);   /* anketa: h.scr = a speaker who is never in the frame (screen px) */
  function bubbleBuild() {
    byId("bub").innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg">` + [0, 1, 2].map((j) => `<g id="bubG${j}" opacity="0"><path id="bubP${j}" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>` + [0, 1, 2].map((i) => `<text id="bubT${j}${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g>`).join("") + `</svg>`;
    const e = byId("bubT00");
    for (const B of BUBS) { B.w = Math.max(...B.lines.map((ln) => { bubSet(e, ln); return e.getComputedTextLength(); })); const H = H_OF(B.lines.length);
      /* top null = auto: 44 px over the top of the speaker's hair, the highest it gets while the line is up */
      /* tier-lista r3: EP.tb / EP.ta = the bubbles' own clock (B.a, B.b) ↔ the film clock (an episode that runs an older cut shifted later) */
      const ta = EP.ta || ((u) => u);
      if (B.top == null) { let m = 1e9; for (let u = Math.min(B.a + 0.35, (B.a + B.b) / 2); u < B.b; u += 0.1) { const t = ta(u), h = HEAD[B.who](t); m = Math.min(m, hp(h, EP.shot(t).C)[1]); } B.top = Math.max(420, m - 70 - H); }
      B.Tp = B.top; B.Bm = B.top + H; B.slot = B.slot || 0; { const tm = ta(Math.max(B.a, B.b - 0.1)), h = HEAD[B.who](tm); B.hx = hp(h, EP.shot(tm).C)[0]; } }
    e.textContent = "";
  }
  const backOut = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  function bubPath(L, Tp, R, Bm, tx, ty) {
    const r = 32, hw = 24, P = (x, y) => `${f1(x)} ${f1(y)}`, bx = clamp(tx, L + r + hw + 6, R - r - hw - 6), up = ty < Tp;
    return `M${P(L + r, Tp)} ${up ? `H${f1(bx - hw)} L${P(tx, ty)} L${P(bx + hw, Tp)} ` : ""}H${f1(R - r)} Q${P(R, Tp)} ${P(R, Tp + r)} V${f1(Bm - r)} Q${P(R, Bm)} ${P(R - r, Bm)} ${up ? "" : `H${f1(bx + hw)} L${P(tx, ty)} L${P(bx - hw, Bm)} `}H${f1(L + r)} Q${P(L, Bm)} ${P(L, Bm - r)} V${f1(Tp + r)} Q${P(L, Tp)} ${P(L + r, Tp)}Z`;
  }
  const bubLast = ["", "", ""];
  function bubbleAt(t, C0) { [0, 1, 2].forEach((j) => bubbleOne(j, t, C0)); }
  /* tier-lista r8 (owner: "the text in tooltip is moving as we read"): a bubble is DEAD STILL from pop-in to pop-out. Its whole shape (body, text,
     tail tip) is laid out ONCE, from the speaker's head as seen at its pop-in (B.A0, film time B.t0); afterwards only the camera can carry it:
     off = where that same head point is now − where it was at pop-in (0 while the camera holds, so it never follows bob / breath / sway).
     A deliberate camera move while it is up (a short eased push / pull) carries the bubble as one rigid piece; zooms into the photos are
     avoided by the episode (its bubbles pop out before them and in after them). */
  function bubbleOne(j, t, C0) {
    const G = byId(`bubG${j}`); if (!G) return; const tb = EP.tb ? EP.tb(t) : t, B = BUBS.find((q) => q.slot === j && tb >= q.a && tb < q.b);
    if (!B) { if (bubLast[j] !== "off") { G.setAttribute("opacity", 0); bubLast[j] = "off"; } if (W2.bubNow) delete W2.bubNow[j]; return; }
    if (!B.geo) {
      const t0 = Math.max(0, (EP.ta || ((u) => u))(B.a)), h0 = HEAD[B.who](t0), [hx, hy] = hp(h0, EP.shot(t0).C);
      const W = B.w + 2 * BPX, fx = B.follow ? hx - B.hx : 0, H = B.Bm - B.Tp, Tp = B.follow ? Math.max(420, hy - 70 - H) : B.Tp, Bm = Tp + H;
      const L = clamp(B.cx + fx - W / 2, B.min || 108, (B.max || 972) - W), R = L + W, mid = (L + R) / 2, X = clamp(hx, 60, 1020), up = hy < Tp, ey = up ? Tp : Bm;
      const bx = clamp(X, L + 62, R - 62), dx = X - bx, dy = up ? Math.min(-46, hy - Tp) : Math.max(46, hy - Bm), len = Math.hypot(dx, dy), m = Math.min(1, 190 / len) * Math.max(0, 1 - 12 / len);
      B.geo = { d: bubPath(L, Tp, R, Bm, bx + dx * m, ey + dy * m), mid, Tp, L, R, Bm, tx: bx + dx * m, ty: ey + dy * m, t0, h0: [hx, hy] };
    }
    const g = B.geo, [hx, hy] = hp(HEAD[B.who](t), C0), ox = Math.round((hx - g.h0[0]) * 100) / 100, oy = Math.round((hy - g.h0[1]) * 100) / 100;
    const sc = backOut(clamp((tb - B.a) / 0.12 + 0.2)), key = g.d + sc.toFixed(3) + ox + "," + oy + B.lines.join("|");
    if (key === bubLast[j]) return; bubLast[j] = key;
    byId(`bubP${j}`).setAttribute("d", g.d);
    [0, 1, 2].forEach((i) => { const e = byId(`bubT${j}${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) bubSet(e, ln); e.setAttribute("x", f1(g.mid)); e.setAttribute("y", f1(g.Tp + BPY + BF * 0.88 + i * BLH)); });
    G.setAttribute("transform", `translate(${ox} ${oy}) translate(${f1(g.tx)} ${f1(g.ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-g.tx)} ${f1(-g.ty)})`); G.setAttribute("opacity", 1);
    W2.bubNow = W2.bubNow || {}; W2.bubNow[j] = { a: B.a, lines: B.lines.join("|"), ox, oy, sc, body: [g.L + ox, g.Tp + oy, g.R + ox, g.Bm + oy] };   // QA (r8): the body box on screen
  }

  /* ================= build + one frame ================= */
  let lastBlur = "", lastCam = null, SHARP = [];
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    EP = Z.picture(W2);
    for (const [name, opts, as] of EP.sets) makeSet(as || name, SET[name](opts || {}, W2), opts && opts.pip);
    BUBS = EP.bubbles || []; HEAD = EP.heads || {}; SHARP = EP.sharp || [];
    if (EP.init) EP.init();
  }
  function renderAt(tIn) { for (const k in ARMS) delete ARMS[k];
    const t = clamp(tIn, 0, DUR - 1 / 60), sh = EP.shot(t), C0 = sh.C;
    /* dolazim-27: the SPLIT screen: sh.top = { s, C } is drawn in the top half (its camera centred at y 480), sh.s / sh.C in the
       bottom half (centred at y 1440); a set is clipped to its half. Without sh.top: one set, full frame (as before). */
    const views = sh.top ? [[sh.top.s, Object.assign({}, sh.top.C, { oy: -480 }), "inset(0px 0px 960px 0px)"], [sh.s, Object.assign({}, C0, { oy: 480 }), "inset(960px 0px 0px 0px)"]] : [[sh.s, C0, "none"]];
    if (sh.top) { sh.C = views[1][1]; }
    /* tier-lista: sh.pip = { s, C, box: { cx, cy, sc, a, op } }: a second set drawn INSIDE a photo on screen (centre cx, cy; scale sc; photo aspect a;
       at sc 1 it fills the frame). sh.zoom = { m, tx, ty }: a flat 2D zoom of the main world (#glwrap) into that photo. sh.hideMain: the photo covers it all. */
    if (sh.pip) views.push([sh.pip.s, sh.pip.C, "pip"]);
    { const g = byId("glwrap"), z = sh.zoom, tr = z ? `translate(${z.tx.toFixed(2)}px,${z.ty.toFixed(2)}px) scale(${z.m.toFixed(5)})` : "none"; if (g.__tr !== tr) { g.style.transform = tr; g.__tr = tr; }
      const hv = sh.hideMain ? "hidden" : "visible"; if (g.__hv !== hv) { g.style.visibility = hv; g.__hv = hv; } }
    for (const n in SETS) { const v = views.some((w) => w[0] === n), q = SETS[n]; if (q.vis !== v) { q.el.style.display = v ? "block" : "none"; q.vis = v; } }
    for (const [sn, CV, clip] of views) {
      const set = SETS[sn]; let rt = `rotate(${CV.r.toFixed(3)}deg)`, cl = clip;
      if (clip === "pip") { const b = sh.pip.box, hw = 960 * b.a; rt = `translate(${(b.cx - 540).toFixed(2)}px,${(b.cy - 960).toFixed(2)}px) scale(${b.sc.toFixed(5)}) ` + rt; cl = `polygon(${(540 - hw).toFixed(1)}px 0px, ${(540 + hw).toFixed(1)}px 0px, ${(540 + hw).toFixed(1)}px 1920px, ${(540 - hw).toFixed(1)}px 1920px)`; const op = b.op.toFixed(3); if (set.__op !== op) { set.el.style.opacity = op; set.__op = op; } }
      if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; }
      if (set.__clip !== cl) { set.el.style.clipPath = cl; set.__clip = cl; }
      const oy = CV.oy || 0;
      for (const L of set.L) {
        const vis = (L.Z - CV.z >= 45) && (!L.on || L.on(t));
        if (vis !== L.v) { L.el.style.display = vis ? "block" : "none"; L.v = vis; }
        if (!vis) continue;
        const k = 1000 / (L.Z - CV.z), tr = `translate(${(540 - k * CV.x).toFixed(2)}px,${(960 + oy - k * CV.y).toFixed(2)}px) scale(${k.toFixed(5)})`;
        if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
      }
      W2.curC = CV;
      if (EP.pose[sn]) EP.pose[sn](t, CV);
    }
    W2.curC = views[sh.top ? 1 : 0][1];
    { const d = byId("splitL"); if (d) { const v = sh.top ? "block" : "none"; if (d.style.display !== v) d.style.display = v; } }
    (window.__frameHooks || []).forEach((f) => f(t));
    bubbleAt(t, C0);
    /* the motion blur on fast camera moves (whips), never on the punch-ins listed in EP.sharp */
    const p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.sh : EP.shot(Math.max(0, t - 1 / 30));
    const ok = p.s === sh.s && !sh.top && !p.top && !sh.zoom && !p.zoom && !SHARP.some(([a, b]) => t >= a && t < b), k = 1000 / Math.max(300, 1000 - C0.z);
    const vx = Math.abs(C0.x - p.C.x) * k, vy = Math.abs(C0.y - p.C.y) * k;
    let bx = ok && vx > 30 ? Math.min(26, (vx - 30) * 0.2) : 0, by = ok && vy > 30 ? Math.min(20, (vy - 30) * 0.17) : 0;
    /* anketa: hard cuts, no blur on them */
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { byId("mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; host().style.transform = bx + by > 0.4 ? `scale(${(1 + 0.0022 * (bx + by)).toFixed(4)})` : "none"; lastBlur = bl; }
    lastCam = { t: tIn, sh };
  }
  function finish() {
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }

  const W2 = window.W2 = {
    Z, T, c, DUR, LINES, byId, lerp, clamp, sm, e3, eo, eb, lin, E, inW, f1, LS, LE, blink,
    svgAt, rect, circ, ell, path, line, txt, setA, setT, setO, INK, GOLD, CHROME, CHROME2, WOODD, planks, clockG, poseClock,
    S, zArm, drawArm, ARMS, shoulder, SET, SETX, SETS, cam, mixC, drift, jolt, face, whipIn, whipOut, WH, mover, proj,
    build, renderAt, finish, curC: null,
  };
  window.World2D = { build, renderAt, finish };
})();
