/* episodes/jedan-picture.js: the picture of "Samo još jedan" (Z.picture), a pure function of t. ONE set, "shop" (pieces: lib/set/shop.js), limbs: lib/rig.js, people: lib/cast/cast.js.
   World: Z 1000 = the wall, the bench and its people (floor FY 640, camera BENCH: k 1.8). Kenan, the chair and its client stand nearer, on Z KZ.
   Paint order: street → fireworks → wall, window, calendar, lights, photo, door → floor → bench → n3 → left neighbour → right neighbour → Tarik (one layer per year) → Amra / her tulle / the son →
   table → Kenan → chair back → client → chair front, cape → Kenan's arm + trimmer → the grandson on foot → Kenan while he walks in front of the chair (FRONT) → the coat (screen space). */
window.Z.picture = function (W) {
  const { c, LS, LE, E, e3, eo, eb, lin, lerp, clamp, f1, blink, rect, circ, ell, path, line, svgAt, setA, setT, setO, byId, CHROME, CHROME2, shoulder, S, cam, mixC } = W;
  const L = CAST.LOOK, ST = W.SETX.shop, FY = ST.FY, SIT = 62, PI = Math.PI, sin = Math.sin, cos = Math.cos, soft = (x) => 0.5 - 0.5 * cos(PI * x);
  const TX = -54, NX1 = -198, NX2 = 78, AX = -206, KX = 153, CX = 302, KX2 = 452, KZ = 940;   // Tarik, the two neighbours, the bride; Kenan, the chair, Kenan's place on the other side of the chair
  const WALKX = 87;                                                                            // where Tarik stops in front of the chair: his raised arm stays clear of the chair back and the headrest
  const sT = 1.12, sN = 0.93, LN = window.Z.T.lines;
  /* the moments the sound has and the picture must hit (relative to the cues; the same as in jedan.js, xcues) */
  const M = { spring: c.hair + 0.2, taps: LS("l5") + 0.86, tapN: 5, tapD: 0.26, plop: LN.l7.words[1] + 0.12, tSteps: [0.1, 0.62, 1.14, 1.66].map((d) => c.walk + d), doorOpen: c.door + 0.3,
    kid: [0.18, 0.5, 0.82, 1.14, 1.42].map((d) => c.door + d), aOut: Array.from({ length: 7 }, (_, i) => c.go + 0.1 + 0.3 * i), tOut: [0.02, 0.32, 0.64, 0.96, 1.26, 1.56, 1.86].map((d) => c.go + d), capOut: LS("l19") + 0.1,
    kidF: [0.02, 0.18, 0.34, 0.5, 0.66, 0.82, 0.98, 1.14, 1.28, 1.42].map((d) => c.door + d) };   // kidF: his quick steps; every sounding step (kid) is one of them
  const g = (id, b, ex = "") => `<g id="${id}" ${ex}>${b}</g>`, svg = (b) => svgAt(-1200, -400, 2400, 1600, b), mid = (id, k = 0.5) => lerp(LS(id), LE(id), k);
  const step = (t, ks, d = 0.22, f = eo) => { let v = ks[0][1]; for (let i = 1; i < ks.length; i++) { if (t < ks[i][0]) break; const b = ks[i][1], q = E(ks[i][0], ks[i][0] + (ks[i][2] || d), t, f); v = Array.isArray(b) ? b.map((x, n) => lerp(v[n], x, q)) : lerp(v, b, q); } return v; };
  const pick = (t, ks) => { let v = ks[0][1]; for (const [a, b] of ks) if (t >= a) v = b; return v; };
  const bump = (t, a, b, i = 0.2, o = 0.25) => E(a, a + i, t, soft) * (1 - E(b - o, b, t, soft));      // 0 → 1 → 0

  /* ================= THE YEARS: the one state everything hangs on ================= */
  const COAT = [c.coat1, c.coat2, c.coat3], CHR = 0.25;                      // the coat covers the chair CHR s before it covers the bench
  const yr = (t) => COAT.filter((a) => t >= a).length;                       // 0 … 3: the bench, Tarik, the wall
  const yrC = (t) => COAT.filter((a) => t >= a - CHR).length;                // the client in the chair
  /* the last time it only reaches for 2079: the last digit gets halfway, her hand comes, it falls back */
  const yearAt = (t) => 2026 + 12 * E(c.yr1, c.yrE1, t, soft) + 15 * E(c.yr2, c.yrE2, t, soft) + 25 * E(c.yr3, c.yrE3, t, soft) + 0.52 * E(c.yr4, c.hand, t, soft) - 0.52 * E(c.hand + 0.05, c.yrE4, t, (x) => x * x);
  /* the cap: d 0 up … 1 over his eyes; the fourth time it stops where her hand stops it */
  const capD = (t) => step(t, [[0, 0], [c.capD1, 1, 0.3], [c.capU1, 0, 0.24], [c.capD2, 1, 0.28], [c.capU2, 0, 0.24], [c.capD3, 1, 0.28], [c.capU3, 0, 0.26], [c.capD4, 0.62, c.hand - c.capD4]], 0.28, soft);
  const capBack = c.back + 0.68;                                             // the hand has brought it back onto his head
  const worn = (t) => (yr(t) === 0 ? t >= c.capD1 : t < c.capOff || (t >= capBack && t < M.capOut));
  const hairK = (t) => (t < M.spring ? lerp(0.9, 1.17, E(0, M.spring, t, eo)) : 1 + 0.17 * Math.exp(-(t - M.spring) * 4.6) * cos((t - M.spring) * 15));   // the bush springs out of the cap

  /* ================= the mouth: opens and closes with the speaker's own syllables ================= */
  const say = (t, ...ids) => { for (const id of ids) { const l = LN[id]; if (!l || t < l.start || t >= l.end) continue; const w = l.words, tx = l.text.split(/\s+/); let i = 0; while (i + 1 < w.length && t >= w[i + 1]) i++; if (t < w[0]) return 0.1;
      const n = Math.max(1, (tx[i] || "a").match(/[aeiou]/gi)?.length || 1), a = w[i], b = Math.min(w[i + 1] ?? l.end, a + n * 0.25); if (t >= b) return 0.08; const u = (t - a) / (b - a) * n; return 0.08 + (0.66 + 0.26 * sin(i * 2.3 + Math.floor(u) * 1.7)) * Math.pow(sin(PI * (u % 1)), 0.8); } return 0; };
  const nod = (t, ...ids) => ids.reduce((a, id) => a + (t > LS(id) && t < LE(id) ? 1.7 * sin((t - LS(id)) * 9) * Math.min(1, (t - LS(id)) * 6, (LE(id) - t) * 6) : 0), 0);

  /* ================= people: one builder, one pose function ================= */
  /* fig(): body (people2d) + legs + arms from the rig. o.legs: the rig's legs; without them people2d's own standing legs */
  const fig = (id, look, o = {}) => P2.el(id, look, 0, FY) + svg((o.legs === false ? "" : RIG.legs(`${id}L`, look.pants, o.shoe, { slipper: o.slipper })) + (o.mid || "") + [0, 1].map((k) => RIG.arm(`${id}A${k}`, look.shirt, look.skin, { w: o.w, cuff: o.cuff, nails: o.nails })).join(""));
  /* a point of the head (people2d box units) in layer units */
  const headPt = (X, s, st, lx, ly, Y = FY) => { const rot = (x, y, a, cx, cy) => { const q = a * PI / 180, dx = x - cx, dy = y - cy; return [cx + dx * cos(q) - dy * sin(q), cy + dx * sin(q) + dy * cos(q)]; };
    let [x, y] = rot(lx, ly, st.head || 0, 80, 170); x += st.headX || 0; y += st.headY || 0; [x, y] = rot(x, y, st.lean || 0, 80, 300); return [X + (st.x || 0) + s * (x - 80), Y + (st.y || 0) + s * (y - (st.bob || 0) + (st.sit || 0) - 432)]; };
  const hp = (P, lx, ly) => headPt(P.X, P.s, Object.assign({}, P.full, { x: 0, y: 0 }), lx, ly, P.Y ?? FY);   // a point of the head of a figure already posed by put()
  /* P: { X, Y, s, q (1 seated … 0 standing), st (people2d state), legs, hL, hR (wrist targets; default: on the knees / hanging), swing (−1 … 1, walking arms), aL, aR (RIG.poseArm options) } */
  function put(id, P) {
    const { X, s = 1, q = 0, Y = FY } = P, st = Object.assign({ x: X, y: Y - FY, s, sit: SIT * q, noL: 1, noR: 1, noLegs: !!byId(`${id}Lb0`) }, P.st); st.x = X + (P.st && P.st.x ? P.st.x : 0); P2.pose(byId(id), st); P.full = st;
    if (byId(`${id}Lb0`)) RIG.poseLegs(`${id}L`, X, Y, s, q, Object.assign({ up: (st.bob || 0) * (1 - q) }, P.legs));
    const at0 = (sd) => shoulder(0, Y, s, Object.assign({}, st, { y: 0 }), sd), kn = E(0.1, 0.9, q, soft), sw = P.swing || 0;
    const def = (sd) => { const k = sd ? 1 : -1, S0 = at0(sd), v = k * sw; return [lerp(S0[0] + k * 7 * s + 20 * v * s, X + k * 37 * s, kn), lerp(S0[1] + (88 - 5 * Math.abs(v)) * s, Y - 74 * s, kn)]; };
    P.S = [at0(0), at0(1)]; P.H = [0, 1].map((sd) => { const o = (sd ? P.aR : P.aL) || {}; return RIG.poseArm(`${id}A${sd}`, P.S[sd], (sd ? P.hR : P.hL) || def(sd), Object.assign({ len: (o.L || 112) * s, max: 176 * s, pole: [sd ? 0.75 : -0.75, 0.66], sleeve: 0.8, flip: !sd, hs: s }, o)); });
    return P;
  }
  const live = (t, ph, o) => Object.assign({ bob: 0.9 * sin(t * 1.7 + ph), blink: blink(t, ph), look: 0, lookY: 0, mood: "calm" }, o);
  /* feet that stay where they were put down: X(t) = the body's path, lands = the moments a foot lands (alternating, f0 first). → { foot, sw (−1 … 1 for the arms), up (0 … 1 for the bob) } */
  const gait = (t, X, lands, f0 = 0, lift = 15, sw = 0.27) => { const n = lands.length, x = X(t), at = [0, 1].map(() => [X(lands[0] - sw), 0]); let up = 0;
    lands.forEach((T, k) => { const f = (k + f0) % 2, to = X(k === n - 1 ? T + 0.3 : T + 0.5 * (lands[k + 1] - T)), u = clamp((t - T + sw) / sw), a = at[f][0]; at[f] = [lerp(a, to, soft(u)), u > 0 && u < 1 ? sin(PI * u) : 0]; if (u > 0 && u < 1) up = Math.max(up, sin(PI * u)); });
    { const T = lands[n - 1], f = (n + f0) % 2, u = clamp((t - T - 0.02) / 0.2), to = X(T + 0.3), a = at[f][0]; if (u > 0 && Math.abs(a - to) > 2) at[f] = [lerp(a, to, soft(u)), u < 1 ? 0.5 * sin(PI * u) : 0]; }
    const foot = at.map(([a, y]) => [a - x, -lift * y]); return { foot, sw: clamp((foot[1][0] - foot[0][0]) / 60, -1, 1), up }; };

  /* ================= Tarik ================= */
  const AGE = ["t18", "t30", "t45", "t70"], PHASE = 0.7;
  /* where he is after the bench: x along the floor, z = how near (1000 bench … KZ at the chair), q = seated */
  const out = (x) => Math.pow(x, 2.8);                                                         // they only turn to go while she is still talking; the walk comes after her last syllable
  const aside = (t) => 13 * E(M.kid[2] - 0.12, M.kid[3] - 0.1, t, soft) + 62 * E(c.ret - 0.6, c.ret - 0.14, t, soft);   // half a step back while the grandson walks past him; later he makes room for Kenan
  const tarPath = (t) => { const w = E(c.walk - 0.05, c.atChair, t, (x) => lerp(x, soft(x), 0.75)), b = E(c.back, c.seated - 0.08, t, soft), up = E(c.rise, c.walk + 0.06, t, soft), dn = E(c.back + 0.2, c.seated, t, (x) => x * x), u2 = E(c.up2, c.up2 + 0.42, t, soft), go = E(c.go, c.gone, t, out);
    return { x: lerp(lerp(TX, WALKX, w) - aside(t), TX, b) - 2 * u2 - 420 * go, z: lerp(lerp(1000, KZ, w), 1000, b), q: clamp(1 - up + dn - u2) }; };
  /* a figure at depth z drawn in the Z 1000 layer (so its paint order never changes) */
  const near = (x, z, s, C) => { const r = (1000 - C.z) / (z - C.z); return { X: C.x + (x - C.x) * r, Y: C.y + (FY - C.y) * r, s: s * r, r }; };

  /* the cap in his hand: one state = where its anchor point is, how it is turned and squashed, where the wrist sits on it, how the arm bends. mixS: from one hold to the next along a small arc */
  const mixS = (A, B, q, arc = 0) => { const o = {}; for (const k in A) o[k] = Array.isArray(A[k]) ? A[k].map((v, i) => lerp(v, B[k][i], q)) : lerp(A[k], B[k], q); o.p = [o.p[0] + (arc[0] || 0) * sin(PI * q), o.p[1] + (arc[1] || 0) * sin(PI * q)]; return o; };
  const track = (t, first, ks) => { let v = first; for (const [a, b, B, arc, f] of ks) { if (t <= a) break; v = mixS(v, B, E(a, b, t, f || soft), arc || [0, 0]); } return v; };
  const RIM = (d) => [147, lerp(78, 112, d)];                                                   // the grip on the cap's rim (viewer right)

  function tarik(t, C) {
    const i = yr(t), id = AGE[i], d = capD(t), on = worn(t); let P = { X: TX, s: sT, q: 1, r: 1, st: live(t, PHASE), aL: {}, aR: {} };
    let walk = null;
    if (i === 3) { const p = tarPath(t); Object.assign(P, near(p.x, p.z, sT * lerp(1, 0.9, clamp((1000 - p.z) / 80)), C), { q: p.q });
      const gx = (u) => tarPath(u).x; walk = t < c.kf ? gait(t, gx, M.tSteps, 1, 17) : t < c.back - 0.1 ? gait(t, gx, [M.kid[3] - 0.06, M.kid[3] + 0.14, c.ret - 0.36, c.ret - 0.12], 0, 8, 0.2) : t < c.go - 0.3 ? gait(t, gx, [c.back + 0.2, c.back + 0.38, c.seated - 0.02], 0, 12, 0.18) : gait(t, gx, M.tOut, 0, 14, 0.27);
      P.legs = { foot: walk.foot.map(([x, y]) => [x * P.r * 0.6 * (1 - P.q * (t > c.back ? 0.7 : 0)), y * P.r]) }; P.swing = walk.sw * (1 - P.q); }
    const st = P.st, X = P.X, s = P.s, Y = P.Y ?? FY;
    const lookK = (ks) => { const v = step(t, ks); st.look = v; st.turn = v / 30; };
    const HS = () => Object.assign({ sit: SIT * P.q }, st, { x: 0, y: 0 }), W1 = (dd) => { const h = HS(), [ax, ay] = RIM(dd); return { p: headPt(X, s, h, ax, ay, Y), r: (st.head || 0) + (st.lean || 0), a: [ax, ay], k: [s, s], o: [4 * s, 9 * s], d: dd, flop: 0, pole: [1, 0.35], L: 166 }; };
    let hold = null;   // the cap in his hand
    if (i === 0) {
      lookK([[0, 8], [c.bench + 0.35, -7, 0.3], [c.bench + 0.62, 0, 0.3]]); st.head = 0.3 * st.look + nod(t, "l1", "l3"); st.talk = say(t, "l1", "l3");
      st.mood = pick(t, [[0, "joy"], [LE("l1"), "hopeful"], [LS("l3"), "grin"], [LE("l3"), "warm"], [c.bench + 0.35, "stunned"], [c.capD1 - 0.1, "warm"]]); if (t < 0.9) st.blink = 0;
      const wave = bump(t, LS("l3") - 0.05, LE("l3") - 0.35, 0.22, 0.32), legs = bump(t, LS("l3") + 0.42, c.capD1 + 0.1, 0.42, 0.4), kb = bump(t, 1.15, LS("l3") + 0.3, 0.2, 0.2), kd = -8 * kb * Math.abs(sin((t - 1.15) * 11));
      P.legs = { foot: [[-9 * legs, 40 * legs], [15 * legs, 32 * legs]], spread: 1 + 0.1 * legs, toe: 0.7 * legs, frot: [-6 * legs, 8 * legs], knee: [kd, 0] }; st.lean = -3 * legs; st.headY = 5 * legs;
      P.hL = [X - 37 * s, FY - 74 * s + kd]; if (wave > 0.01) { const fl = 9 * sin((t - LS("l3")) * 9) * wave; P.hL = [lerp(X - 37 * s, X - 88 * s + fl, wave), lerp(FY - 74 * s, FY - 146 * s, wave)]; P.aL = { hand: wave > 0.3 ? "open" : "rest", pole: [-0.2, 1], L: 128, hrot: (-10 + 1.4 * fl) * wave }; }
      const RAISED = { p: [X + 74 * s, FY - 322 * s], r: 13, a: [80, 84], k: [0.98 * s, s], o: [-2 * s, 0], d: 0.12, flop: -0.3, pole: [1, 0.25], L: 184 }, KNEE = { p: [X + 66 * s, FY - 76 * s], r: 9, a: [80, 94], k: [0.86 * s, 0.58 * s], o: [-4 * s, -18 * s], d: 0.5, flop: -0.95, pole: [1, 0.8], L: 128 };
      if (!on) hold = track(t, RAISED, [[0.5, 1.12, KNEE, [30, 0]], [c.capD1 - 0.42, c.capD1, W1(0), [74, -112]]]);
    } else if (i === 1) {
      lookK([[0, -8], [LS("l7"), 8], [M.plop - 0.05, -8, 0.16], [c.capD2, 0]]); st.head = 0.35 * st.look + nod(t, "l6"); st.talk = say(t, "l6"); st.mood = pick(t, [[0, "surprised"], [LS("l6"), "warm"], [LS("l7"), "hopeful"], [LE("l7"), "warm"]]);
      { const q = bump(t, LS("l6") - 0.1, LS("l7") + 0.1, 0.25, 0.3); if (q > 0) { P.hR = [lerp(X + 37 * s, X + 20 * s, q), lerp(FY - 74 * s, FY - 150 * s, q)]; P.aR = { hand: "rest", pole: [0.75, 0.66], L: 130, hrot: -16 * q }; } }   // hand on his heart: next one is me
    } else if (i === 2) {
      lookK([[0, 0], [c.capU2 + 0.1, -8], [LS("l9") - 0.05, 0]]); st.lookY = step(t, [[0, 0], [LS("l9") - 0.05, 4]]); st.head = 0.35 * st.look + nod(t, "l9"); st.talk = say(t, "l9"); st.mood = pick(t, [[0, "warm"], [LS("l9") - 0.05, "dry"]]);
      P.hL = [X - 15 * s, FY - 92 * s]; P.hR = [X + 15 * s, FY - 89 * s]; P.aL = { L: 128, pole: [-0.9, 0.45], hrot: 22 }; P.aR = { L: 128, pole: [0.9, 0.45], hrot: -22 };                                  // hands folded in his lap: he lives here
    } else {
      lookK([[0, 0], [c.lookL, -9, 0.2], [c.lookR, 9, 0.2], [c.back, 9], [c.seated - 0.1, 0], [c.hand + 0.3, -9, 0.22]]); st.lookY = 0;
      if (t >= c.kf && t < LS("l16") - 0.05) { const v = clamp((boyAt(t).x - tarPath(t).x) / 13, -9, 9); st.look = v; st.turn = v / 30; }                 // he follows him with his eyes
      st.head = 0.3 * st.look + nod(t, "l11", "l13", "l16"); st.talk = say(t, "l11", "l12", "l13", "l16");
      st.mood = pick(t, [[0, "calm"], [c.lookL, "stunned"], [c.lookR + 0.2, "surprised"], [c.rise, "joy"], [c.kf, "stunned"], [LS("l16") - 0.05, "doubt"], [c.ph + 0.35, "stunned"], [c.ret + 0.2, "calm"], [c.hand + 0.3, "surprised"], [LS("l19") + 0.35, "love"]]);
      if (t > c.capU3 && t < c.rise + 0.4) st.blink = 0; if (t > c.capU3 + 0.2 && t < c.rise) { st.wide = 1.14; st.pupS = 0.85; }
      if (t > c.capD4 && t < M.capOut) st.blink = 0;
      if (t > c.walk - 0.2 && t < c.kf) { st.bob += 7 * walk.up * (1 - P.q); st.lean = 2.5 * bump(t, c.walk - 0.1, c.atChair, 0.3, 0.4); } if (t > c.up2) { st.bob += 4 * walk.up * E(c.go - 0.1, c.go, t); st.lean = -2.5 * bump(t, LN.l19.words[2] - 0.1, c.go + 0.5, 0.3, 0.4); st.head -= 3 * bump(t, LN.l19.words[2] - 0.1, c.go + 0.5, 0.3, 0.4); }   // he leans over to her
      { const q = bump(t, c.rise + 0.16, c.walk + 0.42, 0.18, 0.2); if (q > 0) { const S0 = shoulder(0, Y, s, HS(), 0); P.hL = [lerp(lerp(X - 37 * s, S0[0] - 7 * s, 1 - P.q), X - 8 * s + 5 * sin(t * 22) * s, q), lerp(lerp(Y - 74 * s, S0[1] + 88 * s, 1 - P.q), Y - (228 - SIT * P.q) * s, q)]; P.aL = { L: 136, pole: [-1, 0.5], hand: q > 0.5 ? "fist" : "rest", hrot: 26 * q }; } }   // he straightens the bow tie on the way
      const LIFT = { p: [X + 108 * s, Y - 328 * s], r: 11, a: [80, 84], k: [s, s], o: [-2 * s, 0], d: 0.12, flop: -0.3, pole: [1, 0.25], L: 164 }, CHEST = { p: [X + 24 * s, Y - 172 * s], r: -64, a: [100, 84], k: [0.84 * s, 0.72 * s], o: [0, -2 * s], d: 0.12, flop: 0.2, pole: [1, 0.6], L: 126 }, LOW = { p: [X + 84 * s, Y - 176 * s], r: 40, a: [140, 80], k: [0.88 * s, 0.8 * s], o: [0, 0], d: 0.12, flop: 0, pole: [1, 0.6], L: 130 }, SIDE = { p: [X + 98 * s, Y - 268 * s], r: 66, a: [147, 78], k: [0.94 * s, 0.94 * s], o: [2 * s, 4 * s], d: 0.12, flop: 0, pole: [1, 0.6], L: 146 };   // CHEST: he holds it against his chest
      const UPB = { p: [X + 92 * s, Y - 262 * s], r: 12, a: [80, 60], k: [s, s], o: [0, 6 * s], d: 0.12, flop: 0.1, pole: [1, 0.4], L: 140 };
      if (t >= c.capOff && !on && t < capBack) hold = track(t, W1(0), [[c.capOff, c.bald, LIFT, [0, -18 * s], eo], [c.kf + 0.2, c.kf + 0.25, CHEST], [c.back + 0.12, c.back + 0.3, LOW, [6, 10], (x) => x * x * (2 - x)], [c.back + 0.3, c.back + 0.45, SIDE, [8, 0], lin], [c.back + 0.45, capBack, W1(0), [8, -12], eo]]);
      else if (t >= M.capOut && t < c.up2) hold = track(t, W1(0.62), [[M.capOut, M.capOut + 0.24, UPB, [8, -10], eo], [M.capOut + 0.26, c.up2 - 0.02, BENCHCAP, [16, 0]]]);
      else if (t >= c.up2) { const q = 1 - E(c.up2, c.up2 + 0.25, t, soft); if (q > 0) { const S1 = shoulder(0, Y, s, HS(), 1); P.hR = [lerp(S1[0] + 7 * s, BENCHCAP.p[0], q), lerp(S1[1] + 88 * s, BENCHCAP.p[1] - 5, q)]; P.aR = { L: 112, pole: [1, 0] }; } }
    }
    /* his own hand pulls the cap down / pushes it up: at the rim, elbow out; in 2038 the elbow stays close, so the face of the man in the tulle stays free */
    const wins = [[-9, c.capB1], [c.capU1, c.capU1 + 0.24], [c.capD2, c.capB2], [c.capU2, c.capU2 + 0.24], [c.capD3, c.capB3], [c.capU3, c.capU3 + 0.26], [capBack - 0.5, M.capOut], [c.capOff, 99]];
    if (hold) { P.hR = [hold.p[0] + hold.o[0], hold.p[1] + hold.o[1]]; P.aR = { hand: "fist", pole: hold.pole, L: hold.L, max: 240 * s }; if (i === 0 && t > 0.9 && t < c.capD1 - 0.3) P.aR.hand = "rest"; }
    else if (on || (i === 3 && t < c.capOff)) for (const [a, b] of wins) if (t > a - 0.22 && t < b + 0.24) { const q = E(a - 0.22, a, t, soft) * (1 - E(b + 0.02, b + 0.24, t, soft)), w = headPt(X, s, HS(), ...RIM(d), Y), h0 = P.hR || [X + 37 * s, Y - 74 * s], n = i === 1 ? 1 : 0;
      P.hR = [lerp(h0[0], w[0] + 4 * s, q) + (n ? 8 : 26) * s * sin(PI * q), lerp(h0[1], w[1] + 9 * s, q)]; P.aR = { hand: q > 0.5 ? "fist" : "rest", pole: [1, lerp(0.66, 0.35, q)], L: lerp(122, n ? 124 : 166, q), max: 200 * s, hrot: -18 * q }; }
    if (i === 3 && t >= M.capOut + 0.1 && t < c.gone + 0.6) { const q = E(c.up2 - 0.15, c.up2 + 0.3, t, soft); P.hL = [lerp(X - 37 * s, X - 40 * s, q), lerp(Y - 74 * s, Y - 150 * s, q)]; P.aL = { L: 124, pole: [-1, 0.5], hrot: 30 * q }; }   // his arm for her
    put(id, P);
    if (i === 0) CAST.bush("t18", { k: hairK(t), q: E(c.capD1 - 0.1, c.capD1 + 0.16, t, soft) });
    CAST.cap(id, { on, d });
    ["h18", "h70"].forEach((h, n) => { if (!byId(`cp_${h}`)) return; const v = (n ? i === 3 : i === 0) && hold; if (!v) return CAST.cap(h, { on: false }); CAST.cap(h, { d: v.d, flop: v.flop, tf: capTf(v) }); });
    return P;
  }
  const f3 = (v) => Math.round(v * 1000) / 1000, capTf = (v) => `translate(${f1(v.p[0])} ${f1(v.p[1])}) rotate(${f1(v.r)}) scale(${f3(v.k[0])} ${f3(v.k[1])}) translate(${f1(-v.a[0])} ${f1(-v.a[1])})`;
  const BENCHCAP = { p: [44, 512], r: 0, a: [80, 10], k: [1.02, 0.742], o: [2, -5], d: 0.1, flop: 0.5, pole: [1, 0], L: 104 };   // where the cap stays

  /* ================= the others ================= */
  const eat = (t, a) => ({ q: bump(t, a, a + 1.0, 0.34, 0.36), bite: E(a + 0.36, a + 0.46, t) });
  function bench26(t) {
    const away = E(-0.12, M.spring + 0.05, t, eo) * (1 - E(1.0, 1.75, t, soft)), hot = t < 1.1, see = (k) => E(c.bench + 0.14 * k, c.bench + 0.14 * k + 0.5, t, soft), a = see(0), b = see(1), d = see(2);
    /* the left one peels a mandarin (three pulls), later eats a piece; the right one eats between them */
    const pull = [1.75, 2.35, 2.95].map((x) => bump(t, x, x + 0.5, 0.26, 0.2)), pu = Math.max(...pull), e1 = eat(t, 4.7), e2 = eat(t, 3.55), look1 = lerp(-2, 9, a);
    const s1 = live(t, 1.6, { lean: -11 * away, headX: -5 * away, head: -5 * away + 4 * a + 2 * e1.q, look: hot ? 9 : look1, turn: hot ? 0.25 : lerp(-0.08, 0.34, a), lookY: hot ? 0 : lerp(3, 0, a), mood: hot ? "scared" : a > 0.3 ? "side" : "calm", blink: hot ? 0 : blink(t, 1.6) }), m1 = headPt(NX1, sN, Object.assign({ sit: SIT }, s1), 86, 158);
    const hR = [lerp(NX1 + 14 + 13 * pu, m1[0] + 6, e1.q), lerp(FY - 90 - 5 * pu, m1[1] + 12, e1.q)];
    put("n1", { X: NX1, s: sN, q: 1, st: s1, hL: [NX1 - 14, FY - 92], hR, aL: { L: 124, hrot: 24, pole: [-0.9, 0.45] }, aR: { L: lerp(124, 116, e1.q), hrot: -24, pole: [0.9, 0.45], hand: e1.q > 0.2 ? "fist" : "rest" } });
    const s2 = live(t, 2.6, { lean: 6 * away, headY: 9 * away, head: 6 * away - 4 * b, look: hot ? -9 : lerp(2, -9, b), turn: hot ? -0.25 : lerp(0.08, -0.34, b), mood: hot ? "terrified" : b > 0.3 ? "raised" : "bored", blink: hot ? 0 : blink(t, 2.6) }), m2 = headPt(NX2, sN, Object.assign({ sit: SIT }, s2), 76, 158);
    const hL = [lerp(NX2 - 37 * sN, m2[0] - 6, e2.q), lerp(FY - 74 * sN, m2[1] + 12, e2.q)]; put("n2", { X: NX2, s: sN, q: 1, st: s2, hL, aL: { L: 112, pole: [-0.75, 0.66], hand: e2.q > 0.2 ? "fist" : "rest" } });
    put("n3", { X: -272, s: 1.02, st: live(t, 0.7, { look: hot ? 9 : lerp(4, 9, d), turn: lerp(0.2, 0.34, d), head: 3 * d, mood: hot ? "surprised" : d > 0.3 ? "dry" : "calm" }) });
    setT("mnd", `translate(${NX1 + 2} ${FY - 108})`); [0, 1, 2].forEach((k) => { const p = E(1.75 + 0.6 * k, 2.05 + 0.6 * k, t, soft); setO(`peel${k}`, p > 0.05 ? 1 : 0); setT(`peel${k}`, `rotate(${[28, 90, 152][k]}) scale(${f3(0.3 + 0.7 * p)})`); });
    [["sg1", hR, e1, 4], ["sg2", hL, e2, -4]].forEach(([k, h, e, dx]) => { setO(k, e.q > 0.25 && e.bite < 1 ? 1 : 0); setT(k, `translate(${f1(h[0] + dx * 0.2)} ${f1(h[1] - 24)}) scale(${f3(1 - 0.8 * e.bite)})`); });
  }
  /* ---- the tulle: a height profile over the floor: 0 = hanging from her waist while she stands, 1 = she has dropped onto the bench and it has come up over everybody ---- */
  const TQ = Array.from({ length: 46 }, (_, i) => -350 + i * 12);
  const prof = (pts, x) => { if (x <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], u = (x - x0) / (x1 - x0); return lerp(y0, y1, u * u * (3 - 2 * u)); } return pts[pts.length - 1][1]; };
  const STAND = [[-352, 664], [-338, 640], [-312, 600], [-278, 548], [-244, 508], [-166, 508], [-134, 548], [-100, 598], [-72, 636], [-56, 664], [220, 664]];
  const DROP = [[-352, 590], [-312, 566], [-276, 556], [-240, 560], [-168, 556], [-134, 536], [-102, 540], [-56, 562], [-14, 540], [18, 492], [44, 462], [78, 452], [110, 460], [138, 500], [164, 580], [180, 664], [220, 664]];
  const tulleG = ["#F4F5FA", "#FFFFFF", "#EEF0F7", "#FAFBFE"].map((f, i) => `<path id="tu${i}" fill="${f}" stroke="${i ? "#D5DAE7" : "#C6CDDD"}" stroke-width="${i ? 2.6 : 3.4}" stroke-linejoin="round"/>`).join("") + `<path id="tuF" fill="none" stroke="#D5DAE7" stroke-width="2.6" stroke-linecap="round"/>`;
  function poseTulle(q, wob = 0) {
    const h = TQ.map((x) => { const y = lerp(prof(STAND, x), prof(DROP, x), q); return y - 6 * wob * sin(x * 0.05); });
    [0, 26, 60, 98].forEach((dn, k) => { let D = ""; TQ.forEach((x, i) => { const y = Math.min(664, h[i] + dn * clamp((648 - h[i]) / 90)); D += i ? ` Q${f1(x - 6)} ${f1((y + Math.min(664, h[i - 1] + dn * clamp((648 - h[i - 1]) / 90))) / 2 - (y > 645 ? 1 : 9))} ${f1(x)} ${f1(y)}` : `M${f1(x)} ${f1(y)}`; }); setA(`tu${k}`, "d", D + ` V668 H${TQ[0]}Z`); });
    let F = ""; for (let i = 3; i < TQ.length - 1; i += 3) { const top = h[i] + 34; if (top < 618) F += `M${TQ[i]} ${f1(top)} Q${f1(TQ[i] + 5)} ${f1((top + 640) / 2)} ${f1(TQ[i] - 3)} 640 `; } setA("tuF", "d", F || "M0 0");
  }
  const rose = (x, y, r, col) => circ(x, y, r, col) + path(`M${f1(x - r * 0.5)} ${f1(y)} Q${f1(x)} ${f1(y - r * 0.9)} ${f1(x + r * 0.5)} ${f1(y)} Q${f1(x)} ${f1(y + r * 0.7)} ${f1(x - r * 0.25)} ${f1(y - r * 0.1)}`, "none", 'stroke="rgba(0,0,0,.18)" stroke-width="2.4" stroke-linecap="round"');
  const bouquet = g("bouq", path("M-9 4 L-5 40 H7 L10 4Z", "#5B8A4E") + [[-32, -8, -30], [32, -8, 30], [-22, -30, -14], [24, -30, 14]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="15" fill="#5B8A4E" transform="rotate(${r} ${x} ${y})"/>`).join("") + rose(-19, -8, 13, "#C8343B") + rose(19, -8, 13, "#C8343B") + rose(-9, -25, 13, "#F3C9CF") + rose(12, -26, 13, "#FBF8F0") + rose(0, -8, 14, "#E4797F") + rect(-9, 14, 18, 9, "#FBF8F0", 3));
  function bench38(t) {
    const pl = M.plop, sat = E(pl - 0.27, pl, t, (x) => x * x), dt = t - pl, pile = E(pl - 0.06, pl + 0.32, t, eo) + (dt > 0 ? 0.05 * Math.exp(-dt * 5) * sin(dt * 17) : 0);
    /* her shoe: it lands on every tap */
    const tp = (t - M.taps) / M.tapD, tap = tp > -1 && tp < M.tapN ? sin(PI * (((tp % 1) + 1) % 1)) : 0, bx = AX + 4 + 5 * sin(PI * clamp((t - LS("l5")) / 0.5)), by = lerp(498 - 10 * bump(t, LN.l5.words[2], LE("l5") + 0.1, 0.16, 0.2), 556, sat);
    const bl = dt > 0.02 && ((dt < 0.2) || (dt > 0.3 && dt < 0.38) || (dt > 0.48 && dt < 0.56)) ? 1 : dt > 0 ? 0 : blink(t, 2.2);
    put("tul", { X: NX2, s: sN, q: 1, st: live(t, 2.2, { look: dt > 0.2 ? -8 : -6, turn: -0.2, head: -3 + 4 * pile, headY: -6 * pile, mood: dt > 0 ? "buried" : "calm", wide: 1 + 0.1 * pile, blink: bl }) });
    const st = live(t, 0.9, { look: step(t, [[0, 9], [LS("l7") - 0.02, 9], [LE("l7") - 0.1, 7]]), turn: 0.26, head: 3 + nod(t, "l5") + 3 * sat, headY: dt > 0 ? 7 * Math.exp(-dt * 7) * cos(dt * 16) : 0, talk: say(t, "l5"), mood: pick(t, [[0, "annoyed"], [LE("l5"), "raised"], [LS("l7") + 0.15, "bored"]]), noLegs: 1 });
    put("amr", { X: AX, s: 0.98, q: sat, st, hL: [bx - 13, by + 4], hR: [bx + 13, by + 6], aL: { hand: "fist", L: 128, pole: [-0.95, 0.35], hrot: 40 }, aR: { hand: "fist", L: 128, pole: [0.95, 0.35], hrot: -40 } });
    poseTulle(pile, pile * (1 - clamp(pile)) * 3); setT("bouq", `translate(${f1(bx)} ${f1(by - 6)})`);
    setO("ashoe", sat < 0.3 ? 1 : 0); setT("ashoe", `translate(${AX + 34} 657) rotate(${f1(-17 * tap)} -20 0)`);
  }
  function bench53(t) { const w = step(t, [[0, 1], [LN.l8.words[3], -1, 0.3], [LS("l9") + 0.35, 1, 0.34]], 0.3, soft); const st = live(t, 1.9, { x: 5 * w, lean: -2.6 * w, look: 9, turn: 0.3, head: 4 + 2 * w + nod(t, "l8"), talk: say(t, "l8"), mood: pick(t, [[0, "bored"], [LS("l9") + 0.2, "flat"]]) }); if (t > LS("l9") + 0.55) st.lookY = -4; put("sin", { X: NX1 - 6, Y: FY + 24, s: 0.82, st }); CAST.bush("sin", { k: 1 }); }   // the weight goes from one foot to the other; at the end his eyes go up
  /* Amra at 70: she hurries in from the door on the left while the cap goes down, her hand is on it at c.hand; then she pulls him up and they go out arm in arm */
  const AIN = c.capD4 - 0.06, amX = (t) => lerp(lerp(-392, -236, E(AIN, c.hand - 0.03, t, (x) => lerp(x, eo(x), 0.6))), -206, E(c.hand + 0.26, LS("l19") + 0.18, t, soft)) - 420 * E(c.go, c.gone, t, out);
  let lastA = null;
  function amra70(t) {
    const T0 = lastT, X = amX(t), gt = t < c.go - 0.3 ? gait(t, amX, [AIN + 0.12, AIN + 0.27, c.hand - 0.02, c.hand + 0.46], 1, 9, 0.15) : gait(t, amX, M.aOut, 1, 11, 0.25), pull = bump(t, c.up2 - 0.1, c.up2 + 0.55, 0.2, 0.3), go = E(c.go, c.go + 0.4, t, soft);
    const st = live(t, 1.1, { look: 9, turn: 0.32, head: 4 + nod(t, "l19"), lean: 3 * (1 - go) + 5 * bump(t, AIN + 0.1, LS("l19") + 0.1, 0.26, 0.4) - 7 * pull - 2 * go, bob: 3 * gt.up, talk: say(t, "l19"), smile: 1, mood: "hopeful" });   // she teases the man she loves: soft raised brows, a smile between the words
    const cap = hp(T0, 22, lerp(76, 106, capD(t)) - 8), come = E(c.hand - 0.27, c.hand, t, soft), take = E(M.capOut - 0.12, M.capOut + 0.3, t, soft), link = [T0.H[0][0] - 9, T0.H[0][1] - 30], S1 = shoulder(0, FY, 1, Object.assign({ x: X, sit: 0 }, st, { y: 0 }), 1), far = [S1[0] - 4, S1[1] + 70], a = [lerp(far[0], cap[0], come), lerp(far[1], cap[1], come)];   // the bent arm comes in with her, the hand goes up to the rim
    lastA = put("am7", { X, s: 1, st, legs: { foot: gt.foot }, swing: gt.sw * go, hR: [lerp(a[0], link[0], take) + 78 * sin(PI * come) * (1 - come) + 4 * sin(PI * take), lerp(a[1], link[1], take) + 10 * sin(PI * take)], aR: { hand: "rest", pole: [lerp(0.7, -0.25, take), lerp(0.8, 1, take)], L: lerp(128, 126, take), max: 128, hs: 1.12, hrot: lerp(46, -30, take) } });
  }

  /* ================= Kenan, the chair, the client (their own layers at Z KZ) ================= */
  const trimmer = `${rect(-15, -16, 30, 54, "#2B3036", 11)}${rect(-4, 10, 8, 18, "#C8343B", 4)}<path d="M-17 -14 H17 L14 -32 H-14Z" fill="${CHROME}"/><path d="M-12 -32 v-8 M-6 -32 v-8 M0 -32 v-8 M6 -32 v-8 M12 -32 v-8" stroke="${CHROME2}" stroke-width="3.5" stroke-linecap="round"/>`;
  const CS = SIT + 6, YS = FY - 432 + CS;
  const capeD = (x, y) => `M${x - 38} ${y + 172} Q${x - 92} ${y + 186} ${x - 112} ${y + 226} Q${x - 146} ${y + 252} ${x - 150} ${y + 300} L${x - 142} ${y + 340} Q${x - 100} ${y + 328} ${x - 72} ${y + 346} Q${x - 36} ${y + 332} ${x} ${y + 348} Q${x + 36} ${y + 332} ${x + 72} ${y + 346} Q${x + 100} ${y + 328} ${x + 142} ${y + 340} L${x + 150} ${y + 300} Q${x + 146} ${y + 252} ${x + 112} ${y + 226} Q${x + 92} ${y + 186} ${x + 38} ${y + 172} Q${x} ${y + 190} ${x - 38} ${y + 172}Z`;
  const capeG = (col, own) => (own ? "" : [-1, 1].map((q) => rect(CX + (q < 0 ? -40 : 10), 570, 30, 74, "#33405E", 12) + ell(CX + (q < 0 ? -29 : 29), 646, 21, 10, "#1c1c1c")).join("")) + `<path d="${capeD(CX, YS)}" fill="${col}"/>` + line(`M${CX - 84} ${YS + 236} Q${CX - 104} ${YS + 280} ${CX - 98} ${YS + 322} M${CX - 30} ${YS + 214} Q${CX - 44} ${YS + 270} ${CX - 40} ${YS + 326} M${CX + 34} ${YS + 214} Q${CX + 48} ${YS + 270} ${CX + 42} ${YS + 326}`, "rgba(0,0,0,.09)", 8) + `<path d="M${CX - 40} ${YS + 170} Q${CX} ${YS + 192} ${CX + 40} ${YS + 170} L${CX + 43} ${YS + 187} Q${CX} ${YS + 209} ${CX - 43} ${YS + 187}Z" fill="rgba(255,255,255,.4)"/>`;
  const CL = ["k26", "k38", "k53", "uns"], CUTC = ["#7A4A24", "#1b1512", "#A8712F", "#3B2417"], CAPE0 = c.ph + 0.42, CAPE1 = c.ph + 0.84;   // Kenan lays the cape over the grandson while the phone is in front of him
  const inChair = (t) => (yrC(t) < 3 ? yrC(t) : t >= c.sit ? 3 : -1);
  /* one stroke: up the side of the head, a small arc away, back down; the hair falls once per stroke */
  const SP = 1.05, cutOn = (t) => 1 - E(c.clipOff - 0.03, c.clipOff + 0.06, t) + E(c.clipOn, c.clipOn + 0.3, t), isCut = (t) => t < c.clipOff || t > c.clipOn + 0.2;
  const strokeAt = (t) => { const u = ((t / SP) % 1 + 1) % 1; return u < 0.56 ? [soft(u / 0.56), 0] : [1 - soft((u - 0.56) / 0.44), sin(PI * (u - 0.56) / 0.44)]; };
  /* he walks round IN FRONT of the chair: to its other side while Tarik comes up, back to his place while the phone is up (after "Jutros, dedo"). kF = how near he is (feet lower, a bit bigger).
     FRONT = the time he is painted over chair and client: it starts when he has stepped clear of the armrest (x 133: his body ends at 178, the armrest starts at 181) and ends at c.ret: he arrives a small step too far left, his head clear of the curls, the phone still hides where he and the cape overlap; then he settles back */
  const FRONT = [c.rise - 0.12, c.ret], GO1 = [c.rise - 0.1, c.atChair + 0.06], RET = [c.ret - 0.7, c.ret - 0.02], isF = (t) => t >= FRONT[0] && t < FRONT[1], LOWE = [c.clipOn - 0.26, c.clipOn + 0.04];
  const kenX = (t) => lerp(lerp(KX - 20 * E(FRONT[0] - 0.32, FRONT[0] - 0.02, t, soft), KX2, E(GO1[0], GO1[1], t, soft)), KX - 11 * (1 - E(c.ret + 0.05, c.ret + 0.4, t, soft)), E(RET[0], RET[1], t, soft)), kF = (t) => bump(t, GO1[0], GO1[1], 0.4, 0.5) + bump(t, RET[0], RET[1], 0.24, 0.24);
  function kenan(t) {
    const x = kenX(t), boy = t > c.ret - 0.2 ? 1 : 0, still = t >= c.kf && t < c.kfE, us = t >= c.toUs - 0.05, kw = Math.abs(kenX(t + 0.02) - kenX(t - 0.02)) / 0.04, mv = clamp(kw / 160), wk = sin((x - KX) / 300 * PI * 5), F = isF(t), nf = kF(t), ks = 1 + 0.05 * nf, KY = FY + 15 * nf;
    const st = live(t, 1.8, { lean: -3.5 * boy * E(RET[1] - 0.24, RET[1], t) - 0.8 * bump(t, c.ret - 0.26, c.ret + 0.4, 0.22, 0.34) - (t > c.kf ? 2.5 * mv : -2 * mv), legL: 15 * wk * mv, legR: -15 * wk * mv }); st.bob += 3 * mv * Math.abs(cos((x - KX) / 300 * PI * 5));
    const lk = step(t, [[0, 8], [LS("l2") - 0.1, -8], [LS("l3") + 0.15, 8], [LS("l4") - 0.05, -7], [LE("l4"), 8], [LS("l7") - 0.08, -7], [LE("l7"), 8], [LS("l9") - 0.3, -8, 0.16], [LE("l9") - 0.25, 8], [c.clipOff - 0.02, -9], [c.sit - 0.2, -6], [c.ret, -8], [LE("l18") - 0.1, 8], [c.toUs, 0, 0.34]]);
    st.look = lk; st.turn = lk / 26; st.head = 0.42 * lk + nod(t, "l2", "l4", "l7", "l10", "l18", "l20"); st.lookY = isCut(t) && lk > 3 ? 4 : 0;
    /* l9: he has really opened his mouth to say it */
    st.talk = say(t, "l2", "l4", "l7", "l10", "l14", "l18", "l20", "cta") + 0.62 * bump(t, LS("l9") - 0.17, LS("l9") + 0.16, 0.1, 0.12);
    st.mood = pick(t, [[0, "calm"], [LS("l2") - 0.1, "raised"], [LE("l2") + 0.05, "calm"], [LS("l4") - 0.1, "dry"], [LE("l4"), "calm"], [LS("l7") - 0.1, "dry"], [LE("l7"), "calm"], [LS("l9") + 0.08, "stunned"], [LE("l9") - 0.2, "calm"], [LS("l10") - 0.1, "warm"], [c.bald + 0.05, "stunned"], [LS("l14"), "raised"], [c.kfE, "stunned"], [c.sit, "calm"], [LS("l18") - 0.05, "dry"], [LE("l18"), "calm"], [c.toUs + 0.12, "know"]]);
    if (t > c.ph + 0.3 && t < c.ret) st.lookY = 4;
    if (still) { const u = E(c.eyesUp, c.eyesUp + 0.26, t, soft); st.bob = 0; st.look = -7; st.lookY = lerp(1, -7, u); st.turn = -0.22; st.head = -2; st.wide = 1.06; st.blink = t >= c.blk && t < c.blkE ? 1 : 0; }
    Object.assign(st, { x, y: KY - FY, noL: 1, noR: 1, s: ks }); P2.pose(byId("ken"), Object.assign({}, st, { on: !F })); P2.pose(byId("kenF"), Object.assign({}, st, { on: F }));
    const s0 = shoulder(0, KY, ks, Object.assign({}, st, { y: 0 }), 0), s1 = shoulder(0, KY, ks, Object.assign({}, st, { y: 0 }), 1), amp = cutOn(t) * (us ? lerp(1, 0.3, E(c.toUs, c.toUs + 0.4, t)) : 1), [sp, so] = strokeAt(t);
    /* the trimmer lives in his viewer-right hand the whole film: cutting, or the hand resting on the chair's shoulder, or (all the way round the chair and back) down at his side */
    const rest = clamp(1 - cutOn(t)), low = E(c.rise - 0.3, c.rise - 0.06, t, soft) * (1 - E(LOWE[0], LOWE[1], t, soft)), b0 = boy ? CX - 93 : CX - 82;
    const hC = [b0 + (9 * sp - 15 * so) * amp, FY - (boy ? 220 : 236) - (boy ? 44 : 58) * lerp(0.5, sp, amp)], hF = [s1[0] + 8 * ks, s1[1] + 98 * ks], P = [0, 1].map((n) => lerp(lerp(hC[n], [CX - 74, FY - 264][n], rest), hF[n], low));
    ["", "c"].forEach((u) => { const on = (u === "c") === F, H = RIG.poseArm("kR" + u, s1, P, { off: !on, len: 122 * ks, max: 150 * ks, hs: ks, pole: [lerp(0.1, 0.7, low), 1], sleeve: -0.72, hand: "fist", hrot: lerp(8, 0, low) }); setO("kTl" + u, on ? 1 : 0); if (on) setT("kTl" + u, `translate(${f1(H[0] + lerp(9, 2, low))} ${f1(H[1] + lerp(-14, 12, low))}) rotate(${f1(lerp(lerp(30 + 12 * sp * amp - 14 * so * amp, 12, rest), 172, low))})`); });
    /* his left arm: hanging; it lays the cape over the grandson (then in front of the chair); at the end it shows us the bench */
    const lay = bump(t, CAPE0 - 0.24, CAPE1 + 0.36, 0.24, 0.34), pull = E(CAPE0, CAPE1, t, soft), pt = bump(t, LN.l20.words[4], LN.l20.words[7] + 0.05, 0.3, 0.35), hang = [s0[0] - 8 * ks, s0[1] + 98 * ks], hl = [lerp(hang[0], lerp(CX + 112, CX + 74, pull), lay) - 52 * pt, lerp(hang[1], 458, lay) - 46 * pt];
    ["", "c"].forEach((u) => RIG.poseArm("kL" + u, s0, hl, { off: (u === "c") !== F, len: 112 * ks, max: 140 * ks, hs: ks, pole: [-0.8, 0.6], sleeve: -0.72, hand: pt > 0.4 ? "open" : lay > 0.4 ? "fist" : "rest", flip: 1, hrot: -20 * pt }));
    /* the hair: two clippings leave at the top of each stroke and slide down the side of the cape, never over a face */
    for (let i = 0; i < 4; i++) { const n = Math.floor(t / SP) - (i > 1 ? 1 : 0), t0 = (n + 0.5) * SP + 0.07 * (i % 2), v = (t - t0) / 0.62, on = v > 0 && v < 1 && t0 > 0 && isCut(t0) && yrC(t0) === yrC(t) && (t0 < c.clipOff || t0 > c.clipOn + 0.35) && !(t0 < c.clipOff && t > c.clipOff + 0.5); setO(`hr${i}`, on ? 1 : 0); if (on) { setA(`hr${i}`, "fill", CUTC[Math.min(3, yrC(t))]); setT(`hr${i}`, `translate(${f1((boy ? CX - 84 : CX - 64) - 9 * (i % 2) - (boy ? 12 : 24) * v)} ${f1((boy ? 378 : 350) + 14 * (i % 2) + 150 * v * v)}) rotate(${f1(i * 70 + 150 * v)})`); } }
  }
  function client(t) {
    const n = inChair(t); CL.slice(0, 3).forEach((id, i) => P2.pose(byId(id), live(t, i, { on: n === i, x: CX, sit: CS, noLegs: 1, noL: 1, noR: 1, look: -6, turn: -0.15, head: -9, headX: -9, mood: ["smile", "dry", "smile"][i] })));
    ["k26", "k38", "k53", "unuk"].forEach((k, i) => setO(`cape${i}`, (i < 3 ? n === i : t >= CAPE0) ? 1 : 0));
    const inn = n === 3; setO("unsG", inn ? 1 : 0); P2.pose(byId("uns"), { on: inn }); if (!inn) return;
    const B = boyAt(t), full = t > CAPE1; put("uns", { X: CX, s: BS, q: 1, st: Object.assign(B.st, { sit: CS }), aL: { off: full }, aR: { off: full } }); CAST.bush("uns", { k: 1 });
    { const u = E(CAPE0, CAPE1, t, soft), px = CX + 78; setT("cape3", u < 1 ? `translate(${px} 470) scale(${f3(lerp(0.2, 1, u))} ${f3(lerp(0.4, 1, u))}) translate(${-px} -470)` : ""); }
  }
  /* the grandson: one path from the door to the chair (x, z, q = seated), the same pose on foot and in the chair, so the change of layer at c.sit is invisible */
  const BS = 0.96, boyX = (t) => lerp(-366, CX, E(c.door + 0.02, M.kid[4], t, (x) => lerp(x, soft(x), 0.45)));
  function boyAt(t) {
    const x = boyX(t), q = E(M.kid[4] - 0.08, c.sit, t, (u) => u * u * (3 - 2 * u)), wz = E(c.door + 0.1, M.kid[2], t, soft), z = lerp(lerp(985, 890, wz), KZ, q), gt = gait(t, boyX, M.kidF, 0, 12, 0.15);
    const look = step(t, [[0, 8], [c.sit - 0.15, -6], [LS("l16"), -9], [c.ret + 0.1, -4], [c.toUs + 0.25, 0, 0.3], [mid("l20", 0.5), -5, 0.3], [mid("l20", 0.5) + 0.7, 0, 0.3]]);
    return { x, z, q, gt, st: live(t, 3.3, { bob: 0.9 * sin(t * 1.7 + 3.3) * q + 4 * gt.up * (1 - q), lean: 0.8 * (1 - q) * bump(t, c.door, c.sit, 0.3, 0.3), look, turn: look / 30, head: 0.3 * look + nod(t, "l15", "l17"), talk: say(t, "l15", "l17"), smile: t < c.sit ? 1 : 0, mood: t < c.sit ? "hopeful" : "warm" }) };
  }
  let lastB = null;
  function unuk(t, C) {
    const on = t >= c.door && t < c.sit; if (!on) return; const B = boyAt(t), N = near(B.x, B.z, BS, C), hold = 1 - E(c.door + 0.36, c.door + 0.62, t, soft), S0 = shoulder(N.X, N.Y, N.s, B.st, 0);
    const P = { X: N.X, Y: N.Y, s: N.s, q: B.q, st: Object.assign(B.st, { sit: CS * B.q }), swing: B.gt.sw * 0.9, legs: { foot: B.gt.foot.map(([x, y]) => [x * 0.84 * N.r * (1 - 0.8 * B.q), y * N.r]) } };
    if (hold > 0.01) { const k = N.s; P.hL = [S0[0] - lerp(16, 66, hold) * k, S0[1] + lerp(86, 24, hold) * k]; P.aL = { L: 118, pole: [-0.7, 0.7] }; }   // the hand that holds the door for her
    lastB = put("unw", P); CAST.bush("unw", { k: 1 });
  }

  /* ================= the coat: a finished client walks out close past us, right → left (screen space, px) ================= */
  const CW = 5, COATS = [["k26", "#2F4468", "#C9B08A", "parka"], ["k38", "#7E2F3E", "#E9DCC2", "wool"], ["k53", "#47644C", "#D9C9A6", "puff"]];
  const coatG = COATS.map(([k, col, fur, kind], i) => {
    const D = "rgba(0,0,0,.17)", out = "M44 170 Q8 176 -14 200 Q-40 226 -46 306 L-58 440 L-58 620 H218 L218 440 L206 306 Q200 226 174 200 Q152 176 116 170Z";
    const furR = Array.from({ length: 15 }, (_, n) => { const a = (176 + n * 188 / 14) * PI / 180; return `<circle cx="${f1(80 - 98 * cos(a))}" cy="${f1(176 - 42 * sin(a) * -1)}" r="${f1(21 + 3 * sin(n * 2.1))}"/>`; }).join("");
    const body = `<path d="${out}" fill="${col}"/><path d="M150 186 Q200 214 206 306 L218 440 V620 H176 L172 300 Q168 226 150 186Z" fill="rgba(0,0,0,.10)"/>`
      + (kind === "puff" ? [[238, 28], [282, 14], [326, 8], [370, 5]].map(([y, n]) => `<path d="M${-46 + n} ${y + 6} Q80 ${y + 22} ${206 - n} ${y + 6}" stroke="${D}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("") + `<path d="M80 196 V620" stroke="${D}" stroke-width="5"/>` : kind === "wool" ? `<path d="M80 236 V620" stroke="${D}" stroke-width="4"/><path d="M40 176 L16 236 L52 256 L80 300 L108 256 L144 236 L120 176Z" fill="rgba(0,0,0,.16)"/>${[316, 356].map((y) => `<circle cx="62" cy="${y}" r="8" fill="#3A1820"/><circle cx="104" cy="${y}" r="8" fill="#3A1820"/>`).join("")}` : `<path d="M80 206 V620" stroke="${D}" stroke-width="11"/><path d="M80 206 V620" stroke="#D9B45E" stroke-width="3" stroke-dasharray="5 4"/><path d="M-18 330 h62 v16 h-62Z M116 330 h62 v16 h-62Z" fill="rgba(0,0,0,.18)"/>`)
      + `<path d="M-14 236 Q-20 320 -14 440 M176 236 Q184 320 176 440" stroke="${D}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    const col2 = kind === "wool" ? `<path d="M24 168 Q22 142 60 144 H100 Q138 142 136 168 Q138 206 80 210 Q22 206 24 168Z" fill="${fur}"/><path d="M32 176 Q80 204 128 174 M44 158 Q80 178 116 156" stroke="rgba(0,0,0,.13)" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M48 200 L38 316 L78 322 L84 206Z" fill="${fur}"/><path d="M42 296 L80 302" stroke="rgba(0,0,0,.16)" stroke-width="5"/>` : `<path d="M30 178 Q34 152 80 156 Q126 152 130 178 Q128 208 80 212 Q32 208 30 178Z" fill="${kind === "puff" ? "#3B5540" : "#263858"}"/>`;
    return g(`coat${i}`, `<g transform="translate(${-80 * CW} ${-106 * CW}) scale(${CW})"><g fill="${fur}">${kind === "wool" ? "" : furR + '<ellipse cx="80" cy="186" rx="98" ry="40"/>'}</g>${body}${kind === "wool" ? "" : `<g fill="${fur}">${furR}</g>`}<g id="coatH${i}">${P2.svg(`cm${i}`, L[k])}</g>${col2}</g>`, 'opacity="0"');
  }).join("");
  function coat(t) { COAT.forEach((a, i) => { const x = 400 - 2300 * (t - a), on = x > -720 && x < 1820; setO(`coat${i}`, on ? 1 : 0); if (on) setT(`coat${i}`, `translate(${f1(x)} ${f1(312 - 34 * Math.abs(sin((t - a) * 9 + 0.7)))}) rotate(${f1(1.2 * sin((t - a) * 9 + 0.7))})`); }); }
  function initCoat() { CAST.cap("mini", { d: 0 }); COATS.forEach((_, i) => { const e = byId(`coatH${i}`); if (!e) return; const up = e.querySelector(".upper"); e.querySelector(".legs").style.display = "none"; e.querySelector(".lshad").style.display = "none"; [...up.children].forEach((n) => { if (!n.classList.contains("head")) n.style.display = "none"; }); e.querySelector(".head").setAttribute("transform", "rotate(-4 80 170)"); e.querySelector(".facemv").setAttribute("transform", "translate(-14 0)"); { const ck = e.querySelector(".cheeks"); if (ck) ck.children[0].style.display = "none"; e.querySelectorAll("path").forEach((q) => { const d = q.getAttribute("d") || ""; if (d.includes("M43 102 L26 98")) q.setAttribute("d", d.replace("M43 102 L26 98", "M43 102 L37 101")); }); }   /* head and eyes to the left, to the door they walk to */ [...e.querySelector(".ears").children].forEach((q, n) => { if (n % 2 === 0) q.style.display = "none"; else q.setAttribute("transform", "translate(-15 2)"); }); e.querySelector(".pup").setAttribute("transform", "translate(-9 0)"); }); }

  /* ================= layers ================= */
  const Y1 = (n) => (t) => yr(t) === n, K = (h, on) => ({ Z: KZ, html: h, on }), N = (h, on) => ({ Z: 1000, html: h, on });
  const hairsG = Array.from({ length: 4 }, (_, i) => rect(-6, -2, 12, 4, "#5A3A26", 2, `id="hr${i}" opacity="0"`)).join("");
  W.SET.shop = () => [
    { Z: 1300, html: svg(ST.street()) }, { Z: 1290, html: svg(ST.FW.map((_, i) => ST.burst(i)).join("")) },
    N(svg(ST.wall() + ST.side() + ST.door() + ST.doorFrame() + ST.windowG() + ST.lights() + ST.calendar())), N(svg(ST.photo()), (t) => yr(t) >= 2),
    N(svg(ST.floor())), N(svg(ST.bench())),
    N(fig("n3", L.n3, { legs: false }), Y1(0)), N(fig("n1", L.n1) + fig("n2", L.n2) + svg(g("mnd", ST.mandarin(0, 0, 12) + [0, 1, 2].map((k) => g(`peel${k}`, '<path d="M9 -5 Q24 -6 27 7 Q17 13 8 6Z" fill="#F6A652"/><path d="M11 -2 Q21 -2 24 5" stroke="#FCE3B8" stroke-width="3" fill="none" stroke-linecap="round"/>', 'opacity="0"')).join("")) + ["sg1", "sg2"].map((k) => g(k, '<path d="M-9 4 Q-8 -9 3 -10 Q10 -8 9 2 Q0 9 -9 4Z" fill="#F08A2C"/><path d="M-5 0 Q-2 -6 4 -6" stroke="#FCE3B8" stroke-width="2.4" fill="none" stroke-linecap="round"/>', 'opacity="0"')).join("")), Y1(0)), N(fig("tul", L.tul, { w: 28 }), Y1(1)),
    N(svg(ST.tree(NX2 - 8, 566, 1.02)), Y1(2)),
    N(fig("t18", L.t18, { mid: CAST.capG("h18") }), Y1(0)), N(fig("t30", L.t30, { cuff: "#FBF8F0" }), Y1(1)), N(fig("t45", L.t45, { slipper: 1 }), Y1(2)), N(svg(CAST.capG("b70")) + fig("t70", L.t70, { mid: CAST.capG("h70") }), Y1(3)),
    N(P2.el("amr", L.amra, 0, FY) + svg(`<clipPath id="tuC"><rect x="-900" y="0" width="1800" height="649"/></clipPath><g clip-path="url(#tuC)">` + tulleG + `</g><g id="ashoe">${path("M-26 3 Q-26 -12 -8 -13 Q4 -9 20 -5 Q30 -2 29 4 Q0 9 -26 3Z", "#C22F38")}</g>` + bouquet + RIG.arm("amrA0", L.amra.shirt, L.amra.skin, { w: 28, cuff: "#D5DAE7" }) + RIG.arm("amrA1", L.amra.shirt, L.amra.skin, { w: 28, cuff: "#D5DAE7" })), Y1(1)),
    N(fig("sin", L.sin, { legs: false }), Y1(2)), N(fig("am7", L.amra70, { nails: "#C22F3E" }), (t) => yr(t) === 3 && t > AIN - 0.02 && t < c.gone + 0.6),
    N(fig("amd", L.amra70, { legs: false }), (t) => t >= c.door && t < c.sit + 0.4),
    { Z: 905, html: svg(ST.table(-206, FY + 4)), on: Y1(0) },
    K(P2.el("ken", L.kenan, 0, FY) + svg(RIG.arm("kL", L.kenan.shirt, S.b))), K(svg(ST.chairBack(CX))), K(CL.slice(0, 3).map((k) => P2.el(k, L[k], 0, FY)).join("") + P2.el("uns", unLook("uns"), 0, FY)), K(svg(ST.chairFront(CX) + g("unsG", RIG.legs("unsL", L.unuk.pants, "#F2EFE6") + RIG.arm("unsA0", L.unuk.shirt, L.unuk.skin) + RIG.arm("unsA1", L.unuk.shirt, L.unuk.skin), 'opacity="0"') + ["k26", "k38", "k53", "unuk"].map((k, i) => g(`cape${i}`, capeG(CAST.CAPE[k], i === 3), 'opacity="0"')).join("") + hairsG + g("kTl", trimmer) + RIG.arm("kR", L.kenan.shirt, S.b))),
    N(fig("unw", unLook("unw"), { shoe: "#F2EFE6" }), (t) => t >= c.door && t < c.sit),
    K(P2.el("kenF", L.kenan, 0, FY) + svg(RIG.arm("kLc", L.kenan.shirt, S.b) + g("kTlc", trimmer) + RIG.arm("kRc", L.kenan.shirt, S.b)), isF),
    { Z: 1000, scr: 1, html: svgAt(0, 0, 1080, 1920, coatG), on: (t) => COAT.some((a) => Math.abs(t - a) < 0.62) },
  ];
  /* the grandson exists twice (on foot, in the chair): the same look with its own bush ids */
  function unLook(id) { const b = L.unuk.headBack.split("_unuk").join(`_${id}`), h = P2.HAIR.bush_unuk().split("_unuk").join(`_${id}`); P2.HAIR[`bush_${id}`] = () => h; return Object.assign({}, L.unuk, { hair: `bush_${id}`, headBack: b }); }

  /* ================= the camera: the bench frame stands still from 0 to c.rise, and again from c.seated to c.toUs ================= */
  const BENCH = cam(0, 370, 1.8), TWO = cam(276, 356, 1.72), KEN = cam(KX2 - 4, 302, 3.6), DOORC = cam(-58, 356, 1.42), PHON = cam(256, 432, 1.8), PHON2 = cam(214, 432, 1.8), END = cam(212, 372, 1.86);
  function shot(t) {
    let C = BENCH;
    if (t >= c.kf && t < c.kfE) C = KEN;
    else if (t >= c.kfE && t < c.back - 0.05) C = mixC(mixC(DOORC, TWO, E(mid("l15", 0.5), c.sit + 0.1, t, soft)), mixC(PHON, PHON2, E(RET[0] - 0.05, RET[1], t, soft)), E(c.ph - 0.05, c.ph + 0.5, t, soft));   // it goes left with Kenan
    else if (t >= c.back - 0.05) C = mixC(PHON2, BENCH, E(c.back - 0.05, c.clipOn, t, soft));
    else C = mixC(BENCH, TWO, E(c.walk - 0.1, c.atChair, t, soft));
    if (t >= c.toUs) C = mixC(BENCH, END, E(c.toUs, c.toUs + 0.7, t, soft));
    return { s: "shop", C };
  }

  /* ================= one frame ================= */
  let lastT = null;
  function pose(t, C) {
    const y = yr(t); ST.year(yearAt(t));
    const life = 1.15, fw = [], add = (i, a, big) => { const u = (t - a) / life; if (u > 0 && u < 1) fw.push([i, u, big]); };
    [[c.fw1, 0], [c.fw2, 1], [c.fw3, 2]].forEach(([a, k]) => { add(k, a); add((k + 1) % 3, a + 0.24); add(3 + k % 2, a + 0.5); }); [[0, 1], [0.35, 0], [0.7, 5], [1.15, 1], [1.45, 2], [1.8, 5], [2.3, 0], [2.75, 1], [3.2, 5], [3.65, 0], [4.1, 2]].forEach(([d, i]) => add(i, c.fwBig + d, 1.3));
    ST.fire(fw); setO("phOld", y === 3 ? 0.28 : 0); setT("photoG", y === 3 ? "rotate(-2.2 -204 226)" : "");
    ST.poseDoor(E(c.door, M.doorOpen, t, eo) * (1 - E(c.sit, c.sit + 0.5, t)) + E(c.gone - 0.5, c.gone - 0.2, t)); { const d = t - M.doorOpen; setT("bell", d > 0 && d < 1.4 ? `rotate(${f1(16 * Math.exp(-d * 3) * sin(d * 26))} -314 116)` : ""); }
    lastT = tarik(t, C);
    if (y === 0) bench26(t); if (y === 1) bench38(t); if (y === 2) bench53(t);
    if (y === 3) { if (t > AIN - 0.02) amra70(t); CAST.cap("b70", { on: t >= c.up2, d: BENCHCAP.d, flop: BENCHCAP.flop, tf: capTf(BENCHCAP) });
      if (t >= c.door && t < c.sit + 0.4) put("amd", { X: -376, s: 0.9, st: live(t, 1, { look: 8, turn: 0.26, head: 3, mood: "warm" }) }); unuk(t, C); }
    kenan(t); client(t); coat(t);
  }

  /* ================= bubbles: dialogue only; beside the head, top ≥ 420, never over a face or the year ================= */
  const tarH = (t) => { const P = lastT; if (!P) return { Zl: 1000, x: TX, y: 250 }; const p = hp(P, 80, yr(t) === 0 ? -22 : worn(t) ? -30 : 40); return { Zl: 1000, x: p[0], y: p[1] }; };
  const kenH = (t) => ({ Zl: KZ, x: kenX(t) + 6, y: 226 });
  const heads = { tarik: tarH, kenan: kenH, amra: () => ({ Zl: 1000, x: AX + 50, y: 262 }), sin: () => ({ Zl: 1000, x: NX1 + 8, y: 300 }), unuk: (t) => { if (t >= c.sit || !lastB) return { Zl: KZ, x: CX, y: 262 }; const p = hp(lastB, 104, -24); return { Zl: 1000, x: p[0], y: p[1] }; }, amra70: () => { if (!lastA) return { Zl: 1000, x: -172, y: 250 }; const p = hp(lastA, 124, 46); return { Zl: 1000, x: p[0], y: p[1] }; } };
  const Bb = (id, who, lines, o = {}) => Object.assign({ who, a: LS(id) - 0.03, b: LE(id) + 0.04, lines, top: 420, cx: 700 }, o);
  const cut = (id, who, k, A, B, oA = {}, oB = {}) => [Bb(id, who, A, Object.assign({ b: mid(id, k) }, oA)), Bb(id, who, B, Object.assign({ a: mid(id, k) }, oB))];
  const W13 = LN.l13.words, W19 = LN.l19.words, W20 = LN.l20.words;
  const bubbles = [
    ...cut("l1", "tarik", 0.42, ["Kenane, spašavaj,"], ["večeras vodim", "Amru na doček!"], { cx: 730, a: -0.1 }, { cx: 676 }), Bb("l2", "kenan", ["Imaš termin?"], { top: 474, cx: 770 }),
    ...cut("l3", "tarik", 0.42, ["Ma kakav", "termin,"], ["sačekat ću", "pet minuta."], { cx: 610 }, { cx: 640 }), Bb("l4", "kenan", ["Samo još jedan", "ispred tebe."], { cx: 770 }),
    Bb("l5", "amra", ["Tariče, matičar", "nas čeka!"], { top: 452, cx: 728, side: 1, tl: 128 }), Bb("l6", "tarik", ["Amra,", "sljedeći sam."], { cx: 660 }), Bb("l7", "kenan", ["Samo još jedan."], { top: 474, cx: 760 }),
    Bb("l8", "sin", ["Babo, mama pita", "kad ćeš kući."], { top: 452, cx: 738, side: 1, tl: 156 }), Bb("l9", "tarik", ["Samo još jedan", "ispred mene."], { cx: 668 }),
    Bb("l10", "kenan", ["Izvoli, ti si."], { top: 474, cx: 770 }), Bb("l11", "tarik", ["Nema žurbe,", "čekam."], { cx: 640 }), Bb("l12", "tarik", ["Ja?"], { top: 490, cx: 560 }),
    /* l13: three short bubbles, one line each: they stay clear of the pompom and the raised cap */
    Bb("l13", "tarik", ["Kenane, spašavaj,"], { cx: 730, b: W13[2] - 0.02 }), Bb("l13", "tarik", ["večeras vodim"], { cx: 470, a: W13[2] - 0.02, b: W13[4] - 0.02 }), Bb("l13", "tarik", ["Amru na doček."], { cx: 336, a: W13[4] - 0.02 }), Bb("l14", "kenan", ["Pa šta da šišam?"], { cx: 540, b: c.kfE - 0.03 }),
    Bb("l15", "unuk", ["Imam termin", "u pet."], { cx: 766, tl: 88 }), Bb("l16", "tarik", ["Kad si ti", "zakazao?"], { cx: 380 }), Bb("l17", "unuk", ["Jutros, dedo."], { top: 436, cx: 680, b: LE("l17") + 0.08 }), Bb("l18", "kenan", ["Samo još jedan", "ispred tebe."], { cx: 0, fx: 1 }),
    Bb("l19", "amra70", ["Ljepotanu,"], { b: W19[1] - 0.02, top: 520, cx: 640, side: 1, tl: 124 }), Bb("l19", "amra70", ["kasnimo pedeset", "dvije godine."], { a: W19[1] - 0.02, top: 452, cx: 738, side: 1, tl: 128 }),
    Bb("l20", "kenan", ["Da ti klijenti ne", "ostare na klupi,"], { b: W20[7] - 0.02, cx: 600 }), Bb("l20", "kenan", ["nek zakažu sami", "u aplikaciji."], { a: W20[7] - 0.02, cx: 600, b: c.cta }),
  ];
  return { sets: [["shop", {}]], shot, pose: { shop: pose }, bubbles, heads, sharp: [[0, 999]], init: initCoat };
};
