  /* ================= the poses (pure functions of t) ================= */
  const fl = (t, f, p = 0) => Math.sin(t * f + p);
  const DMX = (t) => lerp(-78, -140, E(c.car + 0.05, c.car + 0.5, t));
  function poseStr(t) {
    const X = DMX(t); poseClock("ck", CK.x, CK.y, t < c.tri ? 720 + t / 8 : 727 + (t - c.tri) / 4);
    setA("sgn", "opacity", t < c.car ? 1 : 0); setA("ckG", "opacity", t >= c.tri && t < c.kum + 0.1 ? 0 : 1); const car = t >= c.car, tri = t >= c.tri && t < c.kum, k2 = t >= c.kum, s = { x: X, ear: k2 ? 0 : 1, noR: 1, bob: 1.6 * fl(t, 3.2), head: 2 * fl(t, 2.2), mood: "fear", look: 0, blink: blink(t, 0.3) };
    if (t < c.split) { s.mood = t < c.sign ? "fear" : "smile"; s.look = t < c.sign ? -5 + 10 * E(0.5, 0.8, t) : 0; s.bob = 3 * Math.abs(fl(t, 6)); }
    else if (t < c.ask) { s.mood = "flat"; s.lookY = -5; }
    else if (t < c.big) { s.mood = t < c.mstop ? "innocent" : "flat"; s.lookY = -5; s.wide = t < c.mstop ? 1 : 1.08; }
    else if (t < c.back) { s.mood = "shock"; s.wide = 1.3; s.pupS = 0.65; s.blink = 0; s.lookY = -2; s.bob = 8 * spring(t, c.big, 22, 6); s.head = 0; }
    else if (t < c.hang) { s.mood = t < LE("g3") + 0.1 ? "sad" : "fearD"; s.lookY = -5; s.head = 3 * fl(t, 5); }
    else if (t < c.tri) { s.mood = t < c.car + 0.3 ? "flat" : "fear"; s.look = car ? 6 : 0; s.faceX = car ? 5 : 0; s.wide = car ? 1.15 : 1; s.head = car ? 3 : 0; }
    else if (tri) { const dn = t >= c.tri3; s.mood = dn ? "sad" : "fear"; s.lookY = dn ? 5 : -6; s.head = dn ? 4 : -2; }
    else { s.mood = t > c.kum + 0.5 ? "surprised" : "flat"; s.look = 6; s.faceX = 5; }
    P2.pose(byId("dm"), s);
    const B = shoulder(0, GY, 1, s, 1), up = t < c.split ? E(c.sign - 0.06, c.sign + 0.12, t) * (1 - E(c.split - 0.3, c.split, t)) : t >= c.back && t < c.hang ? E(c.back, c.back + 0.2, t) : t >= c.big && t < c.back ? 0 : 0;
    /* his free hand: at the flower (he is the groom), then at the wild hair */
    const rest = [X + 70, 470 + 2 * fl(t, 2)], R = t < c.split ? L2(rest, [X + 34, 404], up) : t >= c.back && t < c.hang ? L2(rest, [X + 98, 226 + 6 * fl(t, 7)], up) : rest;
    drawArm("dmR", B, R, 1, { need: 130, down: t < c.split, elbow: t < c.split && up > 0.02 ? L2([X + 84, 430], [X + 88, 448], up) : null });
    if (!car) return;
    const CX = carX(t), jx = t < c.car + 0.9 ? 5 * spring(t, c.car + 0.42, 22, 5) : 0, bo = 2 * fl(t, 16);
    setA("carA", "transform", `translate(${f1(CX)} ${f1(60 + bo * 0.5 + jx)})`);
    const m = { noL: 1, noR: 1, x: CX + 8, y: 520 + jx, s: 0.94, mood: k2 ? "smile" : tri ? "flat" : "cheer", look: -6, faceX: -5, head: -4 + 2.4 * fl(t, 3), bob: 1.5 * fl(t, 2.6), blink: blink(t, 0.8) }; P2.pose(byId("km"), m);
    const KL = shoulder(0, 0, 0.94, m, 0), KR = shoulder(0, 0, 0.94, m, 1), H = k2 ? [CX - 118 + 2 * fl(t, 3), 246 - 12 * E(c.kum, c.kum + 0.2, t)] : [CX - 92, tri ? 320 : 196 + 10 * fl(t, 9)];
    drawArm("kmL", KL, H, 0, { need: 122, down: k2 || tri }); drawArm("kmR", KR, [CX + 92, 322], 1, { need: 120 }); setA("kmp", "opacity", k2 ? 1 : 0); setA("kmF", "opacity", k2 ? 1 : 0); setA("kmp", "transform", `translate(${f1(H[0])} ${f1(H[1] - 26)}) rotate(-6)`); setA("kmF", "transform", `translate(${f1(H[0])} ${f1(H[1] - 14)})`);
  }
  /* ---------- the hall: first the call, then the real wedding ---------- */
  function poseHall(t) {
    const w = t >= c.hall, wv = t >= c.wave && t < c.back + 0.2, eat = (p) => 0.5 + 0.5 * fl(t, 3.4, p);
    const guest = (id, mood, p, o = {}) => P2.pose(byId(id), Object.assign({ mood: wv ? "cheer" : mood, look: wv ? 0 : 4 * fl(t, 0.8, p), head: wv ? 4 * fl(t, 7, p) : 2 * fl(t, 1.7, p), bob: wv ? 5 * Math.abs(fl(t, 7, p)) : 1.5 * fl(t, 2, p), blink: wv ? 0 : blink(t, p), armR: wv ? -146 + 16 * fl(t, 13, p) : -4, armL: 4 }, o));
    guest("u1", "smile", 0.4, { armR: 4, armL: wv ? 146 + 16 * fl(t, 13) : 4 }); guest("u2", "smile", 1.2); if (!w) guest("te", "smile", 2.1);
    setA("plat", "transform", `translate(${f1(lerp(620, -24, E(c.roast, c.roast + 0.4, t, eo)))} 0)`); setA("bann", "transform", `translate(0 ${w ? -146 : 0}) rotate(${f1(0.5 * fl(t, 1.4))} 0 -200)`);
    /* the barber */
    const st = t >= c.stare, call = !w || (t >= c.hall && t < c.down) || t >= c.next + 0.02, s = { noL: 1, noR: 1, mood: "smile", look: 0, head: 1.6 * fl(t, 2), bob: 1.4 * fl(t, 2.2), blink: blink(t, 0.6) };
    if (!w) {
      if (t < c.mstop) s.mood = "smile"; else if (t < c.big) { s.mood = "flat"; s.look = lerp(0, 6, E(c.turn, c.turn + 0.16, t)); s.lookY = -6 * E(c.turn, c.turn + 0.16, t); s.head = -5 * E(c.turn, c.turn + 0.16, t); s.blink = 0; }
      else if (t < c.back) { s.mood = t < c.wave ? "innocent" : "grin"; s.head = -2 * (t < c.wave); }
      else if (t < c.roast) { s.mood = "innocent"; s.head = 4 * fl(t, 5); } else { s.mood = "happy"; s.look = -5; s.lookY = 6; s.blink = 0; }
    } else if (t < c.down) { s.mood = "angry"; s.head = 4 * fl(t, 9); s.bob = 3 * Math.abs(fl(t, 8)); }
    else if (t < c.push) { s.mood = "stern"; s.look = 6; s.faceX = 5; s.head = 3; } else if (t < c.ring2) { s.mood = "surprised"; s.look = 6; s.lookY = 5; s.faceX = 5; s.head = 4; s.wide = 1.12; }
    else if (t < c.next) { s.mood = "flat"; s.look = -4; s.lookY = 6; s.head = -2; } else { s.mood = st ? "dead" : "fear"; s.look = 0; s.head = st ? 0 : 2 * fl(t, 3); s.blink = st ? (inW(t, c.stare + 0.34, c.stare + 0.44) ? 1 : 0) : 0; s.wide = st ? 1 : 1.15; }
    P2.pose(byId("mb"), s);
    const A = shoulder(BX, FY, 1, s, 0), B = shoulder(BX, FY, 1, s, 1), hd = (s.head || 0) * 1.2;
    const kEar = !w ? 1 : t < c.down ? 1 : t < c.next ? 1 - E(c.down, c.down + 0.2, t) : E(c.next, c.next + 0.2, t), L = L2([-180, 474], [BX - 70 + hd * 0.6, FY - 312 - s.bob], kEar); void call;
    drawArm("mbL", A, L, 0, { need: 150 }); const pv = kEar > 0.04 ? 1 : 0;
    setA("mbp", "opacity", pv); setA("mbF", "opacity", pv); setA("mbp", "transform", `translate(${f1(L[0] + 2)} ${f1(L[1] - 10)}) rotate(${f1(lerp(70, 8, kEar))})`); setA("mbF", "transform", `translate(${f1(L[0] + 2)} ${f1(L[1])})`);
    setA("cellB", "opacity", w && !pv ? 1 : 0); const bz = t >= c.ring2 && t < c.next ? 3 * fl(t, 70) : 0; setA("cellB", "transform", `translate(${f1(bz)} 0)`);
    const m0 = !w ? (t >= c.roast ? E(c.roast, c.roast + 0.28, t) : t < c.mstop ? eat(0) * 0.35 : 0) : t >= c.push - 0.3 ? 0 : 0.2, fk = [lerp(BX + 60, BX + 18, m0), lerp(458, 440, m0)];
    drawArm("mbR", B, fk, 1, { need: 128, down: 1 }); setA("fork", "transform", `translate(${f1(fk[0])} ${f1(fk[1] - 8)}) rotate(${f1(lerp(8, -14, m0))})`); setA("bite", "opacity", 1);
    setA("dnA", "opacity", w ? 1 : 0);
    if (!w) return;
    /* Denis eats in peace; the couple dances */
    const d = { noL: 1, noR: 1, mood: st ? "innocent" : t >= c.push ? (t >= c.next ? "flat" : "smirk") : "smile", look: t >= c.push && t < c.next ? -5 : st ? -6 : 0, faceX: t >= c.push && t < c.next ? -4 : 0, lookY: t < c.down ? 5 : 0, head: 2 * fl(t, 1.8, 1), bob: 1.6 * fl(t, 2.4, 1), blink: blink(t, 1.4) }; P2.pose(byId("dn"), d);
    const C = shoulder(NX, FY, 1, d, 0), D = shoulder(NX, FY, 1, d, 1); drawArm("dnL", C, [NX - 76, 488], 0, { need: 128 }); drawArm("dnR", D, [NX + 74, 470 - 8 * eat(1)], 1, { need: 124, down: 1 });
    const sw = fl(t, 5.2), g = { mood: "happy", lean: 4 * sw, x: 10 * sw, bob: 5 * Math.abs(fl(t, 5.2)), armL: 60 + 10 * sw, armR: -50 + 10 * sw, s: 0.94, look: 5 }; P2.pose(byId("cd"), g); P2.pose(byId("cs2"), Object.assign({}, g, { look: -5, lean: 4 * sw, armL: 50, armR: -60 + 10 * sw }));
  }
  function poseSmall(n, t) {
    const snip = (id, arm, H, rot) => { const st = { bob: 0 }, k = Math.max(0, fl(t, 18)); drawArm(arm, shoulder(0, GY, 1, st, 1), H, 1, { need: 130 }); setA(id, "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(rot)}) translate(0 -18)`); setA(`${id}A`, "transform", `rotate(${f1(-14 * k)})`); setA(`${id}B`, "transform", `rotate(${f1(14 * k)})`); };
    if (n === "w2") snip("sc2", "a2R", [104 + 8 * fl(t, 7), 262], 10); if (n === "w3") snip("sc3", "a3R", [100, 290 + 4 * fl(t, 5)], 8);
    if (n === "w2") P2.pose(byId("a2"), { ear: 1, noR: 1, mood: t < LS("a2") + 0.2 ? "smile" : "grin", head: 3 * fl(t, 4), blink: blink(t, 0.2) });
    else if (n === "w3") P2.pose(byId("a3"), { ear: 1, noR: 1, mood: "smirk", head: 2.5 * fl(t, 3), blink: blink(t, 0.5) });
    else P2.pose(byId("nv"), { ear: 1, mood: t < c.stare ? (t < wT("x1", "Ženim") ? "fear" : "smile") : "innocent", head: 2 * fl(t, 2.2), bob: t < c.stare ? 3 * Math.abs(fl(t, 6)) : 1.4 * fl(t, 2), lookY: t < c.stare ? 0 : -6, blink: blink(t, 0.9), armR: -6 });
  }
  /* ---------- Denis's shop ---------- */
  function poseSal(t) {
    const inv = t >= c.inv, sm2 = t >= c.same, out = E(c.inv, c.inv + 0.3, t, (x) => backO(x, 1.2));
    poseClock("sc", 286, -60, 780 + t / 60);
    const e = { s: RS, noL: 1, noR: 1, mood: inv ? (sm2 ? (t > LE("d2") ? "grin" : "innocent") : "flat") : "smile", look: inv ? (sm2 && t > LS("d2") ? -3 : 5) : -3, lookY: inv ? 5 : 5, faceX: inv ? 3 : -2, wide: sm2 ? 1.2 : 1, head: inv ? 4 : 2 * fl(t, 2), bob: 1.2 * fl(t, 2) + 6 * spring(t, c.same, 20, 6), blink: inv ? 0 : blink(t, 0.9) };
    P2.pose(byId("ed"), e); const SL = shoulder(RX, RY, RS, e, 0), SR = shoulder(RX, RY, RS, e, 1);
    const H = inv ? [-70, 214] : [lerp(-64, -44, 0.5 + 0.5 * fl(t, 9)), 222 + 8 * fl(t, 9)], sn = inv ? 0.4 : Math.max(0, fl(t, 24)), hr = 62;
    setA("sciA", "transform", `rotate(${f1(-16 * sn)})`); setA("sciB", "transform", `rotate(${f1(16 * sn)})`); setA("sci", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${hr}) translate(0 -18)`); setA("edK", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${hr})`);
    drawArm("edL", SL, H, 0, { need: 190, sleeve: 0.4 });
    const V = [172, 292], W = L2([128, 372], V, out); drawArm("edR", SR, inv ? W : [128, 372], 1, { need: 200, sleeve: 0.4 });
    setA("inv", "opacity", inv ? 1 : 0); setA("edF", "opacity", inv ? 1 : 0); setA("inv", "transform", `translate(${f1(W[0] + 4)} ${f1(W[1] + 102 * (0.5 + 0.5 * out))}) rotate(${f1(5 - 2 * out + 1.5 * fl(t, 3))}) scale(${f1(0.5 + 0.5 * out)})`); setA("edF", "transform", `translate(${f1(W[0])} ${f1(W[1] + 8)}) rotate(90)`);
    P2.pose(byId("ct"), { sit: SIT, noL: 1, noR: 1, mood: inv ? (sm2 ? "shock" : "flat") : t >= c.svadba ? "smile" : "smile", look: inv ? 6 : 0, lookY: inv ? 0 : t >= LS("g4") - 0.1 ? -6 : 0, faceX: inv ? 5 : 0, wide: sm2 ? 1.28 : 1, pupS: sm2 ? 0.7 : 1, head: inv ? 2 : 1.6 * fl(t, 2), bob: 1.2 * fl(t, 2), blink: inv ? 0 : blink(t, 0.3) });
    setA("cape", "transform", `translate(0 ${f1(0.8 * fl(t, 2))})`);
  }
