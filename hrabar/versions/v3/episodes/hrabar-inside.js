/* episodes/hrabar-inside.js: the picture from c.ins (back in the shop, 8:00) to c.next (cut to next Monday). Z.inside(K) gets the helpers of hrabar-picture.js and
   returns { SET, shot(t), pose, bubbles, heads }. All ids here end in 2 / L / D or start with "l_" / "fo", so that nothing collides with the sets of the first half.
   low: the door, Kenan, the two small men. The boss hangs on the OUTER handle, so until he lets go he is painted behind the door leaf and the wall (sefD); from c.drop on he is sefL, in front.
   fon: tiny Haris holds his phone out to us; phone and hands are drawn in screen pixels (a scr layer), the page is lib/offer.js. */
window.Z.inside = function (K) {
  const { W, c, L, FY, CX, CK, DX0, DX1, HND, TINY, S, SK, FLOOR, g, sm3, pulse, ease, pick, mix2, onHead, shl, k3, trimmer, openHand, fist, restH, hangH, keyG, street, wall, mirror, sign, shelf, bench,
    doorAt, doorGp, chairBp, footrest, small, from, base, say, lk, off, hide, put, thick, armE, fk, armFK, bend, tip, hd, mouthR, B, wd } = K;
  const { LS, LE, E, e3, eo, eb, lerp, clamp, f1, rect, circ, ell, path, line, svgAt, setA, setT, setO, byId, planks, clockG, poseClock, zArm, mixC, CHROME, CHROME2 } = W;
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, k = TINY;
  /* where they stand: Kenan right of the door, the boss ends up under the handle, Haris at Kenan's other leg. The chair stands further right in this view */
  const KX = -82, BX = KX - 77, HX = KX + 77, CHX = 196;
  const DOOR = from(-167, 122, 2.66), TWO = from(KX, 214, 3.6), UP = from(-104, -17, 2.72), WSP = from(-36, 243, 3.5);
  const GREEN = "#3E8E62", GREEND = "#2C6C49", GREENL = "#A9D3BC";

  /* ================= the boss's car behind the glass: its dark side, nothing more ================= */
  const car = () => { let s = rect(-900, 150, 1500, 480, "#15171B", 60) + rect(-900, 420, 1500, 8, "#2B2F36") + rect(-900, 560, 1500, 70, "#0E1013", 12);
    s += `<path d="M-640 196 Q-630 178 -606 178 H-306 V372 H-640Z" fill="#6E8B99"/><path d="M-286 178 H70 V372 H-286Z" fill="#6E8B99"/><path d="M-560 178 h70 l-90 194 h-60 v-24Z M-210 178 h84 l-100 194 h-60 v-50Z" fill="rgba(255,255,255,.2)"/>` + rect(-640, 372, 720, 7, CHROME2, 3) + rect(-250, 404, 74, 15, CHROME, 7) + `<path d="M-296 380 V556" stroke="#2B2F36" stroke-width="5"/>`;
    return s + circ(-430, 640, 104, "#0B0C0E") + circ(-430, 640, 92, "#1B1C1F") + circ(-430, 640, 58, CHROME2) + circ(-430, 640, 46, "#5E666C") + [0, 1, 2, 3, 4].map((i) => rect(-436, 588, 12, 52, CHROME2, 4, `transform="rotate(${i * 72} -430 640)"`)).join("") + circ(-430, 640, 13, "#33383D"); };

  /* ================= the green cape: folded over his forearm, then shaken out of one hand ================= */
  const capeG = `<path id="gcC" fill="${GREEN}"/><path id="gcF" stroke="${GREEND}" fill="none" stroke-width="4" stroke-linecap="round" opacity=".75"/><path id="gcB" stroke="${GREENL}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  /* H = the point it hangs from, q 0 folded … 1 open, a = how far the hem swings (units) */
  function poseGreen(H, q, a) {
    const w0 = lerp(27, 15, q), w1 = lerp(29, 50, q), l = lerp(62, 178, q), P = (x, y) => [H[0] + x + a * Math.pow(Math.max(0, y) / l, 1.5), H[1] + y].map(f1).join(" ");
    setA("gcC", "d", `M${P(-w0, -4)} Q${P(0, -12)} ${P(w0, -4)} Q${P(lerp(w0, w1, 0.4), l * 0.4)} ${P(w1, l * 0.96)} Q${P(w1 * 0.72, l * 1.05)} ${P(w1 * 0.42, l * 0.98)} Q${P(w1 * 0.08, l * 1.06)} ${P(-w1 * 0.26, l * 0.99)} Q${P(-w1 * 0.62, l * 1.06)} ${P(-w1, l * 0.95)} Q${P(-lerp(w0, w1, 0.4), l * 0.4)} ${P(-w0, -4)}Z`);
    setA("gcF", "d", [-0.5, 0.05, 0.55].map((m) => `M${P(m * w0, l * 0.12)} Q${P(m * w1 * 0.7, l * 0.5)} ${P(m * w1, l * 0.9)}`).join(" "));
    setA("gcB", "d", `M${P(-w0 + 3, -3)} Q${P(0, -10)} ${P(w0 - 3, -3)}`);
  }

  /* a flat upright hand, fingers together, beside the mouth: 0,0 = the middle of the palm */
  const palmUp = (sk) => [[-10.8, -36], [-3.7, -41], [3.4, -40], [10.4, -33]].map(([x, y]) => rect(x - 4.1, y, 8.2, 40, sk, 4.1)).join("") + rect(-15, -12, 29.6, 30, sk, 10) + `<path d="M12 8 Q22 0 19 -13" stroke="${sk}" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M-7.2 -31 V-10 M-0.2 -34 V-9 M7 -31 V-10" stroke="rgba(120,60,30,.3)" stroke-width="1.5" stroke-linecap="round" fill="none"/>`;

  const SET = {
    low: () => { const HL = CAST.haris("harL"), Bo = CAST.sef("sefL"), BD = CAST.sef("sefD"); return [
      { Z: 1420, html: svgAt(-3200, -1600, 5400, 2600, street()) },
      { Z: 1130, html: svgAt(-900, 100, 1500, 700, car()) },
      /* the boss while he hangs on the outer handle: behind the wall and the leaf */
      { Z: 1000, on: (t) => hangs(t) && t >= c.bell2, html: svgAt(-500, 0, 700, 800, `<path id="dHo" stroke="#B9BEC3" stroke-width="9" stroke-linecap="round" fill="none"/>`) },
      { Z: 1000, on: (t) => hangs(t) && t >= c.bell2, html: P2.el("sefD", BD, 0, FY) },
      { Z: 1000, on: (t) => hangs(t) && t >= c.bell2, html: svgAt(-700, 0, 1400, 900, small("sd", BD, keyG("sdK") + fist("sdF1", BD.skin))) },
      { Z: 1000, html: svgAt(-1600, -1200, 3200, 2860, wall.replace(/id="wc"/, 'id="wc2"').replace(/url\(#wc\)/g, "url(#wc2)") + planks(640, 1500, 640, FLOOR) + rect(DX0, 640, DX1 - DX0, 12, "#6B5138") + path("M-343 653 H-171 L-96 1010 H-330Z", "rgba(255,246,214,.3)") + path("M-326 653 H-300 L-262 1010 H-300Z", "rgba(255,246,214,.25)") + mirror + sign + shelf) },
      { Z: 1000, html: svgAt(-500, -200, 600, 600, g("ckG2", clockG("ck2", ...CK))) },
      { Z: 1000, html: svgAt(-900, 400, 800, 300, bench) },
      { Z: 1000, html: svgAt(-600, 0, 700, 800, doorGp("l_")) },
      { Z: 1000, html: svgAt(-400, 200, 1000, 600, `<g transform="translate(${CHX} 0)">` + chairBp("l_") + footrest.replace('id="chR"', 'id="l_chR"') + `</g>`) },
      { Z: 1000, html: P2.el("kenL", L.kenan, 0, FY) },
      { Z: 1000, html: svgAt(-600, -200, 1400, 1100, `<path id="k2T" fill="${L.kenan.shirt}"/>` + g("gcG", capeG) + zArm("k2L", L.kenan.shirt, S.b) + fist("k2H", S.b) + g("kT2", trimmer) + zArm("k2R", L.kenan.shirt, S.b) + fist("kF2", S.b)) },
      { Z: 1000, on: (t) => !hangs(t), html: P2.el("sefL", Bo, 0, FY) },
      { Z: 1000, on: (t) => !hangs(t), html: svgAt(-700, 0, 1400, 900, small("sl", Bo, keyG("slK") + fist("slF1", Bo.skin))) },
      { Z: 1000, html: P2.el("harL", HL, 0, FY) },
      { Z: 1000, html: svgAt(-700, 0, 1400, 900, `<path id="hlW" stroke="rgba(255,255,255,.2)" stroke-width="2.6" fill="none" stroke-linecap="round"/>` + small("hl", HL, fist("hlF1", HL.skin) + g("hlP", palmUp(HL.skin)))) },
    ]; },
    fon: () => { const HF = CAST.haris("harF"), d = document.createElement("div"), ph = IPhone.create(d, { id: "foI", time: "8:01", battery: 64 }); ph.content.innerHTML = Offer.html("foO"); return [
      { Z: 1000, html: `<div style="filter:blur(3px)">` + svgAt(-1600, -1200, 3200, 2860, wall.replace(/id="wc"/, 'id="wc3"').replace(/url\(#wc\)/g, "url(#wc3)") + planks(640, 1500, 640, FLOOR) + mirror + `<g transform="translate(${CHX} 0)">` + chairBp("fo_") + `</g>`) + P2.el("kenF", L.kenan, KX - 8, FY) + `</div>` },
      { Z: 1000, html: P2.el("harF", HF, 0, FY) },
      { Z: 1000, scr: true, html: `<div id="foG" style="position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:540px 1000px">` + svgAt(0, 0, 1080, 1920, g("foB0", handB) + g("foB1", handB)) + `<div style="position:absolute;left:540px;top:${PY}px;width:0;height:0;transform:scale(${PS})">${d.innerHTML}</div>` + svgAt(0, 0, 1080, 1920, g("foF0", handF) + g("foF1", handF) + g("foT", pointB)) + `</div>` },
    ]; },
  };

  /* ================= the phone and the small hands round it, screen pixels ================= */
  const PS = 1.6, PY = 400 + 433 * PS, PE = 206 * PS;   /* the scale of the 390 pt canvas, its centre (top edge y 400), half its outer width */
  const TIPX = 782, TIPY = 1684;   /* the fingertip on the button */
  const SKD = "rgba(120,60,30,.28)", fingers = [[-54, 62], [-18, 70], [18, 68], [52, 56]];
  /* a hand on the right edge, origin = the edge; x- = over the phone. B is painted behind the phone, F in front */
  const handB = `<path d="M10 14 Q-60 30 -190 -40" stroke="${SK}" stroke-width="62" fill="none" stroke-linecap="round"/>` + path("M-20 -78 H14 Q46 -74 48 -36 V40 Q46 82 10 86 H-6 Q-30 84 -34 50 V-50 Q-34 -76 -20 -78Z", SK), palm = path("M-22 -66 Q-20 -76 -6 -78 H14 Q46 -74 48 -36 V40 Q46 82 10 86 H-6 Q-24 84 -24 66Z", SK);
  const handF = fingers.map((_, i) => `<path class="o${i}" stroke="${SKD}" stroke-width="38" stroke-linecap="round" fill="none"/><path class="f${i}" stroke="${SK}" stroke-width="33" stroke-linecap="round" fill="none"/>`).join("");
  /* q 0 = round the edge … 1 = drawn back to it */
  const poseHand = (id, q) => fingers.forEach(([y, l], i) => { const e = byId(id), x1 = 17 - lerp(l, 0, q), d = `M14 ${y + 3} Q${f1(lerp(14, x1, 0.5))} ${y} ${f1(x1)} ${y}`; [".o", ".f"].forEach((n) => e.querySelector(n + i).setAttribute("d", d)); });
  /* the pointing hand from its back: 0,0 = the fingertip, the finger points up (-y), the forearm goes down; 105 px thick, as his arm is to his hand (23 : 36) */
  const SKL = "rgba(120,60,30,.34)", pointB = `<path d="M-40 250 V1100" stroke="${SK}" stroke-width="105" fill="none"/>`
    + [[-37, 128], [-71, 136], [-102, 150]].map(([x, y]) => rect(x - 17, y, 35, 80, SK, 17)).join("") + `<path d="M23 196 Q52 176 44 142 Q40 122 24 126 V170Z" fill="${SK}"/>`
    + path("M-119 172 Q-119 156 -100 156 H18 Q27 158 27 176 V214 Q26 262 12 296 H-92 Q-116 262 -119 214Z", SK) + `<path d="M0 22 V190" stroke="${SK}" stroke-width="44" stroke-linecap="round" fill="none"/>`
    + `<path d="M-21 152 V186 M-54 148 V182 M-87 154 V184 M23 140 Q26 168 20 192" stroke="${SKL}" stroke-width="4.5" stroke-linecap="round" fill="none"/><path d="M-9 13 Q0 5 9 13 V24 Q0 30 -9 24Z" fill="rgba(255,255,255,.5)"/>`;

  const hangs = (t) => t < c.drop;
  /* ================= the camera ================= */
  function shot(t) {
    if (t >= c.app) return { s: "fon", C: from(HX, 412, 4.6), noBlur: true };
    let C = mixC(DOOR, TWO, E(c.two + 0.1, c.two + 0.48, t)); C = mixC(C, UP, E(c.up11 - 0.1, c.up11 + 0.32, t)); C = mixC(C, WSP, E(c.low12, c.low12 + 0.36, t));
    return { s: "low", C, noBlur: true };
  }

  /* ================= the door: rattles, swings in with the boss on it, falls shut behind him ================= */
  const doorA = (t) => { if (t < c.bell2) return t > c.hnd ? 1.6 * Math.abs(sin((t - c.hnd) * 38)) * (1 - 0.5 * (t - c.hnd) / 0.18) : 0; const u = (t - c.bell2) / (c.open2 - c.bell2); return (64 * eb2(u) + (t > c.open2 ? 2.2 * sin((t - c.open2) * 12) * Math.exp(-2.5 * (t - c.open2)) : 0)) * (1 - E(c.shut0, c.shut, t, (x) => x * x * (3 - 2 * x))); };
  const eb2 = (x) => { x = clamp(x); return 1 + 1.7 * Math.pow(x - 1, 3) + 0.7 * Math.pow(x - 1, 2); };
  const doorPt = (a, C, u, y, n = 0) => { const q = a * PI / 180, Wd = DX1 - DX0, x = DX0 + Wd * u * cos(q) + n * sin(q), z = Wd * u * sin(q) - n * cos(q), kk = 1000 / (1000 - 0.62 * z); return [C.x + (x - C.x) * kk, 330 + (y - 330) * kk]; };

  /* ================= the people ================= */
  /* small steps with a planted foot: n swings, right foot first; returns the hip's x and both leg angles (deg) */
  const STEP = 66; function walk(t, t0, t1, x0, x1, n) { const f = clamp((t - t0) / (t1 - t0)), hx = lerp(x0, x1, f < 1 ? sm3(f) * 0.35 + f * 0.65 : 1), P = [x0, x0], N = n - 1, i = Math.min(n - 1, Math.floor(f * n)), u = f * n - i; let air = 0;
    for (let j = 0; j < n; j++) { const sd = j % 2 ? 0 : 1, to = j >= n - 2 ? x1 : lerp(x0, x1, (j + 1) / N); if (j < i || f >= 1) P[sd] = to; else if (j === i && f > 0) { P[sd] = lerp(P[sd], to, sm3(clamp(u))); air = sin(clamp(u) * PI); } }
    const ang = (p) => -Math.asin(clamp((p - hx) / STEP, -0.9, 0.9)) * 180 / PI; return { x: hx, legL: ang(P[0]), legR: ang(P[1]), bob: 3.5 * air, on: f > 0 && f < 1 }; }
  const OX = 44, HANGY = -112;   /* the boss's middle to the right of the handle, his feet this far off the floor */
  function sefAt(t, C) {
    const o = base(t, 1.7); o.s = TINY; o.talk = say(t, "l9"); o.wide = 1.12; const a = doorA(Math.min(t, c.drop)), h = doorPt(a, C || DOOR, 0.95, 350, 12);
    if (hangs(t)) { const u = E(c.bell2, c.open2, t, (x) => x), sw = sin((t - c.bell2) * 14) * (t > c.bell2 ? 1 : 0); o.x = h[0] + OX; o.y = HANGY; o.lean = -10; o.head = 12; o.legL = -20 * (1 - u) + (3 + 9 * (1 + sw)) * u; o.legR = -26 * (1 - u) - (3 + 9 * (1 - sw)) * u; o.mood = "panic"; lk(o, 6, 2); o.blink = 0; return o; }
    const x0 = doorPt(doorA(c.drop), DOOR, 0.95, 350, 12)[0] + OX, fl = clamp((t - c.drop) / (c.land2 - c.drop)), w = walk(t, c.br0, c.br3, x0, BX, 3), q = pulse(t, c.land2, 0.2);
    o.x = w.x; o.y = HANGY * (1 - fl * fl); o.legL = w.legL + (fl < 1 ? 8 : 0); o.legR = w.legR - (fl < 1 ? 8 : 0); o.bob = w.bob; o.sy = 1 - 0.09 * q; o.sx = 1 + 0.05 * q;
    o.lean = lerp(-10, 0, fl) + (w.on ? 7 : 0) + ease(t, [[0, 0], [c.br3, 3], [LS("l10"), -2, 0.3]]); o.head = ease(t, [[0, 12], [c.drop, 4, 0.16], [c.br3, -5], [LS("l10") + 0.03, 3, 0.2], [c.up11 + 0.2, -4, 0.3], [c.low12 + 0.3, 2, 0.3]]);
    lk(o, ease(t, [[0, 6], [LS("l10") + 0.03, 10, 0.14], [c.up11 + 0.2, 7, 0.2], [c.low12 + 0.35, -3, 0.2], [wd("l12", 3) + 0.12, 10, 0.16]]), ease(t, [[0, 2], [c.drop, -3], [c.br3 - 0.1, -9], [LS("l10") + 0.03, 0, 0.14], [c.up11 + 0.2, -8, 0.2], [c.low12 + 0.35, 1, 0.2]]));
    o.mood = pick(t, [[0, "panic"], [c.land2, "begT"], [LE("l9"), "beg"], [LS("l10") + 0.05, "caught"], [c.cape2 + 0.2, "small"]]); if (t > LE("l9") - 0.1 && t < c.up11 + 0.3) o.blink = 0; return o;
  }
  function harAt(t) {
    const o = base(t, 5.3); o.s = TINY; o.har = 1; o.talk = say(t, "l10", "l12"); o.x = HX;
    o.lean = ease(t, [[0, -9], [c.bell2, -12, 0.12], [c.land2 + 0.2, -5, 0.3], [LS("l10") - 0.05, -2, 0.14], [c.low12 + 0.1, -5, 0.25]]); o.headY = ease(t, [[0, 8], [c.bell2, 14, 0.12], [c.land2 + 0.2, 0, 0.3]]) + 7 * pulse(t, c.hnd, 0.24); o.head = ease(t, [[0, -3], [c.land2 + 0.2, -4, 0.3], [c.up11 + 0.2, 5, 0.3], [c.low12 + 0.1, -3, 0.25]]);
    lk(o, ease(t, [[0, -10], [c.up11 + 0.2, -5, 0.2], [c.pull + 0.1, -10, 0.14], [wd("l12", 2), -5, 0.16]]), ease(t, [[0, -4], [c.land2, 2], [c.up11 + 0.2, -9, 0.2], [c.pull + 0.1, 0, 0.14], [wd("l12", 2), -9, 0.16]]));
    o.mood = pick(t, [[0, "scared"], [c.bell2 + 0.05, "terrified"], [c.land2 + 0.1, "stunned"], [LS("l10") - 0.04, "shockO"], [LE("l10"), "stunned"], [c.low12, "hopeful"]]); o.wide = t < c.low12 ? 1.14 : 1.04; if (t < c.up11 + 0.2 || t >= c.pull) o.blink = 0; return o;
  }
  function kenAt(t) { const o = base(t, 2.1); o.talk = say(t, "l11"); o.x = KX; const bd = E(c.pull + 0.05, c.pull + 0.4, t);
    lk(o, ease(t, [[0, -9], [c.br1, -7], [LS("l10") + 0.1, 5], [LS("l11"), 6], [c.cape2 - 0.05, -8], [c.pull + 0.05, 8]]), ease(t, [[0, 0], [c.bell2 + 0.1, 5], [c.land2, 9]])); o.head = ease(t, [[0, -2], [c.land2, -3], [LS("l11"), 3], [c.cape2 - 0.05, -4]]) + 8 * bd; o.lean = 3 * bd; o.headY = 10 * bd; o.mood = "dry"; return o; }

  /* arms by angles: a1 = upper arm, a2 = forearm, 0 = hanging, 90 = straight out to his side, 180 = up. rot() = the hand follows the forearm */
  const angTo = (st, sd, H, dir, l = 76) => { const m = sd ? 1 : -1, S0 = shl(st, sd), e = bend(S0, H, l * (st.s || 1), dir), A = (P, Q) => { const v = Math.atan2(m * (Q[0] - P[0]), Q[1] - P[1]) * 180 / PI; return v < -90 ? v + 360 : v; }; return [A(S0, e), A(e, H)]; };
  const swing = (id, st, sd, A, hand) => { const [e, h] = fk(st, sd, A[0], A[1]), m = sd ? 1 : -1; armE(id, shl(st, sd), e, h); if (hand) put(hand, h, -m * A[1], -m * (st.s || 1), st.s || 1); return h; };
  const mixA = (A, Q, q) => [lerp(A[0], Q[0], q), lerp(A[1], Q[1], q)];

  const HIDE = ["O0", "O1", "H0", "H1", "F0", "F1"];
  function poseSefHang(t, C) {
    const a = doorA(t), o = sefAt(t, C), P0 = doorPt(a, C, 0.95, HND[0], 12), P1 = doorPt(a, C, 0.95, HND[1], 12); setA("dHo", "d", `M${P0.map(f1).join(" ")} L${P1.map(f1).join(" ")}`);
    P2.pose(byId("sefD"), o); CAST.face("sefD", o.turn); ["sd0", "sd1"].forEach((i) => thick(i, k)); hide(...HIDE.map((h) => "sd" + h), "sdK");
    const h0 = doorPt(a, C, 0.95, 342, 12), h1 = doorPt(a, C, 0.95, 383, 12), s0 = shl(o, 0), s1 = shl(o, 1); armE("sd0", s0, bend(s0, h0, 38, 1), h0); armE("sd1", s1, bend(s1, h1, 38, -1), h1); put("sdF0", h0, 0, -k, k); put("sdK", [h1[0], h1[1] + 3], 8, 0.62); put("sdF1", h1, 0, -k, k);
  }
  function poseSef(t, C) {
    const o = sefAt(t, C); P2.pose(byId("sefL"), o); CAST.face("sefL", o.turn); ["sl0", "sl1"].forEach((i) => thick(i, k)); hide(...HIDE.map((h) => "sl" + h), "slK");
    const w = clamp((t - c.br0) / (c.br3 - c.br0)), run = w > 0 && w < 1 ? sin(w * 3 * PI) : 0;
    /* screen-left: from the handle down, swings in the run, then slowly over his ruined hair */
    const up = [150, 176], A0 = mixA(mixA(up, [34, 24], E(c.drop, c.land2 + 0.1, t)), [22 + 26 * run, 20 + 30 * run], E(c.br0, c.br0 + 0.1, t)), hz = angTo(o, 0, onHead(o, [15, 60]), -1), dn = E(c.cape2 + 0.1, c.cape2 + 0.5, t);
    const uq = [E(LS("l10") + 0.24, LS("l10") + 0.66, t), E(LS("l10") + 0.1, LS("l10") + 0.5, t)].map((v) => v * (1 - dn));   /* the forearm folds first, then the elbow lifts: the hand stays near him */
    swing("sl0", o, 0, [lerp(A0[0], hz[0], uq[0]), lerp(A0[1], hz[1], uq[1])], "slH0");
    /* screen-right: the keys. Up at Kenan while he talks, down when he sees Haris */
    const q1 = E(wd("l9", 1) - 0.12, wd("l9", 1) + 0.1, t) * (1 - E(LS("l10") + 0.05, LS("l10") + 0.4, t)), sh = q1 > 0.9 ? 6 * sin((t - wd("l9", 1)) * 20) * (1 - E(wd("l9", 2) + 0.1, wd("l9", 2) + 0.3, t)) : 0, A1 = mixA(mixA(up, [26, 18], E(c.drop, c.land2 + 0.1, t)), [16, 6], E(c.br0, c.br0 + 0.1, t)), h1 = swing("sl1", o, 1, mixA(A1, [38, 146 + sh], q1), null);
    put("slK", [h1[0], h1[1] + 3], 4 + sh, 0.62); put("slF1", h1, 0, -k, k);
  }
  function poseLow(t, C) {
    W.now = t; poseClock("ck2", CK[0], CK[1], 480); doorAt(doorA(t), C, "l_"); if (hangs(t)) poseSefHang(t, C); else poseSef(t, C);
    const H = harAt(t), N = kenAt(t); P2.pose(byId("kenL"), N); P2.pose(byId("harL"), H); CAST.hair("harL", { cut1: 1, cut2: 1, up: 1, wind: 1 }); CAST.face("harL", H.turn); CAST.body("harL", k); ["hl0", "hl1"].forEach((i) => thick(i, k)); hide(...HIDE.map((h) => "hl" + h));
    /* Kenan: the clipper in front of him; over the other forearm the green cape for his eight o'clock, then he shakes it out */
    const k0 = shl(N, 0), k1 = shl(N, 1), q = tip([KX + 8, 398], -8), op = E(c.cape2 - 0.08, c.cape2 + 0.24, t), R0 = [KX - 6, 486], R1 = [KX - 136, 396], hk = [lerp(R0[0], R1[0], op), lerp(R0[1], R1[1], op) - 16 * sin(op * PI)], u = t - c.cape2;
    put("kT2", q.o, q.r); put("kF2", q.h, q.r, 1.04); armE("k2R", k1, [k1[0] + 14, k1[1] + 64], q.h);
    armE("k2L", k0, bend(k0, hk, 66, -1), hk); put("k2H", hk, lerp(80, 10, op), -1, 1); poseGreen([hk[0] - 24 * (1 - op), hk[1] + 4], op, u > 0 ? 34 * sin(u * 11) * Math.exp(-3.4 * u) : 0);
    /* Haris: both hands in the trouser leg, then one; at the end he pulls the T-shirt and talks behind that hand */
    const tug = E(c.low12 + 0.02, c.pull, t), sh = E(c.pull + 0.26, c.pull + 0.46, t), tp = pulse(t, c.pull, 0.12) + pulse(t, c.pull + 0.13, 0.13), leg = [KX + 28, 541], hem = [KX + 45 + 5 * tp, 511 + 7 * tp], mou = onHead(H, [4, 168]), h0 = mix2(mix2(leg, hem, tug), mou, sh), s0 = shl(H, 0);
    { const eA = [lerp(s0[0], h0[0], 0.42) + 2, lerp(s0[1], h0[1], 0.5) + 15], eB = [s0[0] - 19, s0[1] + 31]; armE("hl0", s0, mix2(eA, eB, sh), [h0[0], h0[1] + 6 * sh]); } if (sh < 0.5) put("hlF0", h0, 74, -k * 1.1, k * 1.1); else put("hlP", h0, 6, k, k); setO("hlP", sh < 0.5 ? 0 : 1);
    setA("k2T", "d", tug > 0.5 && sh < 0.5 ? `M${KX + 22} 513 L${KX + 47} 484 L${f1(hem[0] + 2)} ${f1(hem[1] - 6)} L${f1(hem[0])} ${f1(hem[1] + 4)}Z` : "");
    setA("hlW", "d", tug < 0.3 ? `M${KX + 24} 536 Q${KX + 14} 529 ${KX + 7} 518 M${KX + 22} 543 Q${KX + 14} 545 ${KX + 7} 543 M${KX + 24} 549 Q${KX + 15} 557 ${KX + 9} 570` : "");
    const rel = E(c.land2 + 0.35, c.land2 + 0.7, t), H1 = [KX + 32, 562], hug = angTo(H, 1, H1, 1), A = mixA([15, 6], [34, 62], E(LS("l10") - 0.05, LS("l10") + 0.1, t) * (1 - E(c.up11 + 0.1, c.up11 + 0.5, t)));
    if (rel < 1) { const s1 = shl(H, 1), h = mix2(H1, fk(H, 1, A[0], A[1])[1], rel); void hug; armE("hl1", s1, bend(s1, h, 38, -1), h); put("hlF1", h, 60 * (1 - rel), -k * 1.1, k * 1.1); } else swing("hl1", H, 1, A, "hlH1");
  }

  /* ================= the phone ================= */
  function harF(t) { const o = base(t, 5.3); o.s = TINY; o.x = HX; const up = E(c.ok + 0.12, c.ok + 0.3, t, eo); o.headY = lerp(0, -8, up); lk(o, 0, lerp(8, 0, up)); o.talk = say(t, "l12"); o.head = 4 * up; o.mood = t > c.ok + 0.12 ? "warm" : "stunned"; if (t > c.ok) o.blink = 0; return o; }
  function poseFon(t) {
    W.now = t; const H = harF(t); P2.pose(byId("harF"), H); CAST.hair("harF", { cut1: 1, cut2: 1, up: 1, wind: 1 }); CAST.face("harF", 0); CAST.body("harF", k); P2.pose(byId("kenF"), base(t, 2.1, { mood: "dry", noL: 0, noR: 0 })); Offer.pose("foO", t, { ok: c.ok });
    const q = E(c.app, c.app + 0.34, t, eo), gt = `translateY(${f1(70 * (1 - q) + 7 * pulse(t, c.tap - 0.02, 0.2))}px) scale(${(0.9 + 0.1 * q).toFixed(4)})`, G = byId("foG"); if (G.__t !== gt) { G.style.transform = gt; G.__t = gt; }
    /* the right hand lets go: the fingers come back to the edge, the hand slips behind the phone */
    const lg = E(c.tap - 0.66, c.tap - 0.52, t), sl = E(c.tap - 0.55, c.tap - 0.42, t); poseHand("foF0", 0); poseHand("foF1", lg); setO("foF1", lg < 1 ? 1 : 0); setO("foB1", sl < 1 ? 1 : 0);
    ["foB", "foF"].forEach((n) => { setT(n + "0", `translate(${540 - PE} 960) scale(-1 1)`); setT(n + "1", `translate(${f1(540 + PE - 90 * sl)} 960)`); });
    /* then it comes in from the lower right: the fingertip on the right end of "Prihvati", the word stays free; after the tap it goes down out of the page */
    const inn = 1 - E(c.tap - 0.43, c.tap - 0.09, t, eo), out = E(c.ok + 0.2, c.ok + 0.46, t, (x) => x * x), up = 20 * (1 - E(c.tap - 0.07, c.tap, t)) + 9 * E(c.ok + 0.04, c.ok + 0.16, t), D = 470 * inn + up;
    setO("foT", t > c.tap - 0.43 && out < 1 ? 1 : 0); setT("foT", `translate(${f1(TIPX + 0.766 * D + 190 * out)} ${f1(TIPY + 0.643 * D + 470 * out)}) rotate(-50)`);
  }

  const heads = { harL: hd(harAt, 104, 96), sefL: hd((t) => sefAt(t, DOOR), 104, 66), kenL: hd(kenAt) };
  const bubbles = [
    B("l9", "sefL", ["Kenane, brzo,"], { b: wd("l9", 2) - 0.03, top: 384, cx: 300 }), B("l9", "sefL", ["šišaj!"], { a: wd("l9", 2) - 0.03, b: LE("l9"), top: 586, cx: 368, tl: 130 }),
    B("l10", "harL", ["Šefe?!"], { b: LE("l10"), top: 500, cx: 880 }), B("l11", "kenL", ["On ti je svaki", "ponedjeljak u osam."], { a: LS("l11") + 0.06, b: c.low12, top: 420, cx: 560 }),
    B("l12", "harL", ["Meni daj"], { b: wd("l12", 2) - 0.03, top: 444, cx: 820 }), B("l12", "harL", ["u pola osam."], { a: wd("l12", 2) - 0.03, b: c.app, top: 444, cx: 818 }),
  ];
  return { SET, shot, pose: { low: poseLow, fon: poseFon }, bubbles, heads };
};
