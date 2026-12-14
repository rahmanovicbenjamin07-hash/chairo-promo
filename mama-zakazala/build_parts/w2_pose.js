  /* ================= the poses (pure functions of t) ================= */
  const f2 = (v) => Math.round(v * 100) / 100;
  const fl = (t, f, p = 0) => Math.sin(t * f + p);
  function poseDoor(t) {
    /* the swing doors: pushed open, then they swing on and on */
    const u = t - c.push, sw = u < 0 ? 0 : u < 0.16 ? u / 0.16 : Math.exp(-(u - 0.16) * 1.5) * Math.cos((u - 0.16) * 7.4), a = 0.16 + 0.84 * (1 - Math.abs(sw));
    ["a", "b"].forEach((k) => { setA(`wL${k}`, "transform", `scale(${f2(a)} 1)`); setA(`wR${k}`, "transform", `scale(${f2(a)} 1)`); });
    const walk = t > c.push + 0.16 && t < c.push + 0.72, w = walk ? fl(t, 11) : 0, rch = E(c.reach, c.draw - 0.1, t, (x) => x), dr = E(c.draw, c.draw + 0.14, t, (x) => backO(x, 1.6)), rel = t >= c.relief;
    const s = { s: MS, noL: 1, noR: 1, legL: 10 * w, legR: -10 * w, bob: 3 * Math.abs(w) + 1.2 * fl(t, 1.6), head: t < c.who ? -2 : 1.2 * fl(t, 1.2), mood: t >= c.draw ? (rel ? "smile" : "flat") : "menace", look: t >= c.imam && t < c.draw ? 0 : 0, lookY: t >= c.draw && t < c.draw + 0.3 ? 3 : 0, blink: inW(t, c.m1 + 0.1, c.m1 + 0.22) || inW(t, c.relief + 0.3, c.relief + 0.4) ? 1 : 0 };
    P2.pose(byId("md"), s);
    const A = shoulder(0, GY, MS, s, 0), B = shoulder(0, GY, MS, s, 1), jit = t >= c.reach && t < c.draw ? 1.5 * fl(t, 24) : 0;
    drawArm("mdL", A, [-146 + 3 * fl(t, 1.4), 486], 0, { need: 196 });
    const rest = [146, 486], ins = [20 + jit, 372], out = [128, 236], k = E(c.imam + 0.02, c.imam + 0.5, t), H = t < c.imam ? rest : t < c.draw ? L2(L2(rest, [62, 404], k), ins, rch) : L2(ins, out, dr);
    drawArm("mdR", B, H, 1, { need: 206, down: t < c.draw });
    const ph = t >= c.draw ? 1 : 0; setA("mdp", "opacity", ph); setA("mdF", "opacity", ph); setA("mdp", "transform", `translate(${f1(H[0])} ${f1(H[1] - 28)}) rotate(6)`); setA("mdF", "transform", `translate(${f1(H[0] + 12)} ${f1(H[1] - 14)})`);
  }
  
  /* ---------- the bench: the red one whispers, the old one hides behind the newspaper ---------- */
  let legsOff = 0;
  function poseBench(t) {
    if (!legsOff) { legsOff = 1; ["rd", "ol"].forEach((id) => byId(id).querySelectorAll(".legL,.legR").forEach((g) => { g.style.display = "none"; })); }
    const eyes = t >= c.eyes && t < c.imam, red = t >= c.red && t < c.cut, st = E(c.straight, c.straight + 0.1, t, (x) => backO(x, 2)), bye = t >= c.bye, talk = t >= LS("c1") - 0.05 && t < c.who;
    const r = { noL: 1, noR: 1, lean: bye ? 0 : red ? lerp(7, 0, st) : 5, x: bye ? 0 : red ? lerp(8, 0, st) : 6, y: red ? lerp(26, -8, st) : bye ? 0 : 14, mood: eyes ? "fear" : red ? (st > 0.5 ? "shock" : "fear") : bye ? "innocent" : "fear", look: eyes ? 6 * Math.sign(fl(t, 5)) : talk ? (t < LS("c2") ? 6 : -2) : bye ? 4 : 0, lookY: red ? -6 : talk ? -2 : 0, wide: eyes || (red && st > 0.5) ? 1.25 : bye ? 1 : 1.1, pupS: eyes ? 0.75 : 1, head: talk ? 6 + 1.5 * fl(t, 4) : bye ? 3 * fl(t, 2) : 2, bob: 1.4 * fl(t, 2) + (eyes ? 1.2 * fl(t, 26) : 0), blink: eyes || red ? 0 : blink(t, 0.4), sweat: eyes ? ((t - c.eyes) / 1.3) % 1 : 0 };
    P2.pose(byId("rd"), r);
    const A = shoulder(R1, BY, 1, r, 0), B = shoulder(R1, BY, 1, r, 1), ear = bye ? 1 : 0, HL = ear ? [R1 - 66, BY - 310] : [R1 - 50, 530 + r.y], HR = talk ? [R1 + 78, BY - 270 + r.y] : red && st > 0.5 ? [R1 + 48, 534] : [R1 + 52, 534 + r.y];
    drawArm("rdL", A, HL, 0, { need: ear ? 150 : 118 }); drawArm("rdR", B, HR, 1, { need: 128 });
    setA("rdp", "opacity", ear); setA("rdF", "opacity", ear); setA("rdp", "transform", `translate(${f1(HL[0] + 2)} ${f1(HL[1] - 10)}) rotate(8)`); setA("rdF", "transform", `translate(${f1(HL[0] + 2)} ${f1(HL[1])})`);
    const hide = t < c.who ? E(LE("c1") + 0.05, LE("c1") + 0.2, t) * 0 + (t < LS("o1") - 0.1 ? 1 : 0.35) : red ? 0.95 : bye ? 0.2 : 0.35, o = { noL: 1, noR: 1, mood: bye ? "surprised" : "innocent", look: t < c.who ? (t < LS("c2") ? 2 : -5) : bye || red ? -6 : 0, lookY: t < LS("o1") ? 5 : 0, head: 2 * fl(t, 1.5, 1), bob: 1.3 * fl(t, 1.9, 1), wide: 1.1, blink: blink(t, 1.3) }; P2.pose(byId("ol"), o);
    const py = lerp(530, 408, hide), C = shoulder(R2, BY, 1, o, 0), D = shoulder(R2, BY, 1, o, 1), sh = (eyes || red ? 1.6 * fl(t, 28) : 0);
    setA("paper", "transform", `translate(${f1(R2 + sh)} ${f1(py)}) rotate(${f1(fl(t, 1.7))})`); drawArm("olL", C, [R2 - 92 + sh, py + 22], 0, { need: 124 }); drawArm("olR", D, [R2 + 92 + sh, py + 22], 1, { need: 124 });
  }
  /* ---------- the chair ---------- */
  function poseSal(t) {
    setA("wheel", "transform", `rotate(${f2(1.6 * fl(t, 1.3))} 0 -410)`);
    poseClock("ck", CK.x, CK.y, t < c.chair ? 720 : t < c.cut ? 722 : t < c.ready ? lerp(722, 744, E(c.cut, c.ready, t)) : 745);
    setA("ckAll", "opacity", inW(t, c.mom, c.cut) || t >= c.bye ? 0 : 1);
    byId("cbBig").querySelector(".hrest").style.opacity = t >= c.cut + 0.55 ? 0 : 1;
    const sit = t >= c.chair, cut = t >= c.cut && t < c.ready, rdy = t >= c.ready && t < c.bye, last = t >= c.bye, scared = t < c.chair, tk = t >= c.take, sal = t >= c.salute && t < c.red;
    const e = { s: RS, noL: 1, noR: 1, mood: inW(t, LS("a1") + 0.5, c.glare + 0.2) ? "grin" : scared ? (t >= c.relief ? "smile" : "fear") : cut ? "smile" : rdy ? (tk ? "surprised" : t >= c.stare ? "fear" : "smile") : last ? (t >= LS("b5") - 0.08 ? "grin" : "smile") : sal ? "stern" : t >= c.mom ? "innocent" : "fear", look: scared ? -6 : cut ? -6 : last ? -2 : sal ? 0 : t >= c.mom ? -6 : -6, lookY: scared ? -3 : cut ? 2 : last ? -3 : sal ? -4 : t < c.mom ? -1 : 0, wide: scared || (t >= c.stare && rdy && !tk) ? 1.22 : 1, head: scared ? 1.2 * fl(t, 22) : sal ? -2 : 2 * fl(t, 2), bob: scared ? 1.2 * fl(t, 24) : 1.3 * fl(t, 2) + 7 * spring(t, c.salute, 20, 6), blink: scared || sal ? 0 : blink(t, 0.9), sweat: scared && t >= c.ask ? ((t - c.ask) / 1.2) % 1 : t >= c.stare && rdy && !tk ? ((t - c.stare) / 1.1) % 1 : 0 };
    P2.pose(byId("ba"), e);
    const A = shoulder(RX, RY, RS, e, 0), B = shoulder(RX, RY, RS, e, 1);
    /* the left hand: the clippers; the right: hangs, salutes, gives the lollipop, holds the phone */
    const cl = cut ? [lerp(82, 52, (t - c.cut) / (c.ready - c.cut)), 142 + 12 * fl(t, 14)] : scared ? [RX - 96 + 1.5 * fl(t, 25), 330 + 1.5 * fl(t, 23)] : last ? [RX - 66, 314] : [RX - 4, 306 + 2 * fl(t, 2)];
    const lk = E(c.lolly, c.lolly + 0.2, t, (x) => backO(x, 1.3)), tkK = E(c.take, c.take + 0.3, t);
    const talk = sit && !cut && !rdy; const R = last ? [RX + 88 + 9 * fl(t, 9), 208] : talk && !sal ? [RX + 84, 268 + 2 * fl(t, 2)] : sal ? L2([RX + 86, 330], [RX + 62, RY - 352 * RS], E(c.salute, c.salute + 0.12, t, (x) => backO(x, 1.4))) : rdy && t >= c.lolly ? L2([RX + 84, 340], [RX + 92, 250 + (tk ? 0 : 1.6 * fl(t, 26))], lk) : [RX + 84, 340 + (scared ? 1.5 * fl(t, 24) : 0)];
    drawArm("baL", A, cl, 0, { need: 134, sleeve: 0.4 }); drawArm("baR", B, R, 1, { need: 134, sleeve: 0.4 });
    if (talk) { cl[0] = R[0]; cl[1] = R[1]; } const ca = cut ? -52 + 10 * fl(t, 14) : scared ? -24 : sal ? 38 : 12, clOn = !last && !rdy; setA("baL", "opacity", cut || scared ? 1 : 0); setA("clp", "opacity", clOn ? 1 : 0); setA("baK", "opacity", clOn ? 1 : 0); setA("clp", "transform", `translate(${f1(cl[0])} ${f1(cl[1])}) rotate(${f1(ca)})`); setA("baK", "transform", `translate(${f1(cl[0])} ${f1(cl[1])}) rotate(${f1(ca)})`);
    setA("bap", "opacity", 0); setA("bap", "transform", `translate(${f1(R[0] - 2)} ${f1(R[1] - 26)}) rotate(5)`); setA("baF", "opacity", (t >= c.lolly && rdy && !tk) ? 1 : 0); setA("baF", "transform", `translate(${f1(R[0])} ${f1(R[1])})`);
    /* everybody squeezes into the picture */
    if (t >= c.lean) { const k = E(c.lean, c.lean + 0.2, t, (x) => backO(x, 1.2)), ans = t >= LS("b5") - 0.08; P2.pose(byId("rs"), { s: 0.95, x: lerp(-460, -176, k), y: 566, lean: 5, mood: ans ? "grin" : "smile", look: 5, head: 4 + 2 * fl(t, 3), bob: (ans ? 5 : 1.5) * Math.abs(fl(t, 7)), blink: blink(t, 0.5) }); }
    if (t >= c.last) { const k = E(c.last, c.last + 0.2, t, (x) => backO(x, 1.2)), ans = t >= LS("b5") - 0.08; P2.pose(byId("os"), { s: 0.95, x: lerp(-520, -284, k), y: 530, lean: 5, mood: ans ? "grin" : "smile", look: 5, head: 3 + 2 * fl(t, 2.6, 1), bob: (ans ? 5 : 1.5) * Math.abs(fl(t, 7, 1)), blink: blink(t, 1.1) }); }
    /* the giant in the chair */
    const ms = CS, hold = last || (sit && t >= LS("m5") - 0.1 && t < c.cut), K = last ? 1 : sit ? E(LS("m5") - 0.1, LS("m5") + 0.2, t) : 0;
    const m = { s: ms, sit: SIT / ms, noL: 1, noR: 1, mood: "flat", look: 0, head: 1.2 * fl(t, 1.6), bob: 1.2 * fl(t, 1.8), blink: blink(t, 0.2) };
    m.sit = SIT;
    if (t < c.dial) { m.mood = t < LS("m5") ? "menace" : "flat"; m.look = t < LS("b2") ? 0 : 6; m.lookY = t < LS("b2") ? 0 : -5; }
    else if (last) { m.mood = "smile"; m.look = t < c.lean + 0.1 ? 5 : t < LE("c3") ? -6 : 5; m.wide = 1.05; m.bob = 2 * Math.abs(fl(t, 5)); }
    else if (t < c.cut) { m.mood = t < c.mom + 0.1 ? "innocent" : t < LS("m6") ? "innocent" : t < c.ears - 0.2 ? "smile" : "innocent"; m.look = 5; m.lookY = 1; m.wide = 1.08; if (inW(t, c.glare, c.glare + 0.62)) { m.mood = "menace"; m.look = 8; m.lookY = -6; m.faceX = 5; m.wide = 1; } m.head = t >= LS("m6") && t < LE("m6") ? 4 * fl(t, 9) : 1.4 * fl(t, 2); }
    else if (t < c.ready) { m.mood = "closed"; m.blink = 1; m.bob = 2 * fl(t, 20); }
    else if (t < c.lolly + 0.1) { m.mood = "flat"; m.look = 0; }
    else if (!tk) { const ask = t >= LS("m7") - 0.08; m.mood = ask ? "innocent" : "menace"; m.look = 6; m.lookY = -5; m.faceX = 4; m.wide = ask ? 1.12 : 1; m.blink = inW(t, c.stare + 0.3, c.stare + 0.4) ? 1 : 0; m.head = 0; }
    else { m.mood = "grin"; m.look = t < c.take + 0.3 ? 5 : 0; m.wide = 1.12; m.blink = 0; m.bob = 3 * Math.abs(fl(t, 9)); }
    if (sit) P2.pose(byId(t < c.cut + 0.55 ? "mh" : "mc"), m);
    /* his hand comes out from under the cape: the phone, later the lollipop */
    const hh = [184 + 2 * fl(t, 2), lerp(520, 352, K)], th = [172, lerp(520, 372, E(c.take - 0.05, c.take + 0.2, t))], got = tk ? tkK : 0, showP = hold && K > 0.05, showL = tk && !last;
    setA("mArm", "opacity", showP || showL ? 1 : 0); const HM = showL ? th : hh; setA("mArmS", "opacity", showP || showL ? 1 : 0); drawArm("mhR", shoulder(0, DY, CS, m, 1), HM, 1, { need: 206, down: 1 });
    setA("mhp", "opacity", showP ? 1 : 0); setA("mhF", "opacity", showP || showL ? 1 : 0); setA("mhp", "transform", `translate(${f1(HM[0])} ${f1(HM[1] - 34)}) rotate(-8)`); setA("mhF", "transform", `translate(${f1(HM[0] + 8)} ${f1(HM[1] - (showL ? 0 : 18))})`);
    const onL = t >= c.lolly, redL = t >= c.swap; setA("lol", "opacity", onL && redL ? 1 : 0); setA("log", "opacity", onL && !redL ? 1 : 0); const LP = last ? [48, 364] : tk ? L2([R[0], R[1] - 20], [th[0], th[1] - 22], got) : [R[0], R[1] - 20]; ["lol", "log"].forEach((id) => setA(id, "transform", `translate(${f1(LP[0])} ${f1(LP[1])}) rotate(${f1(last ? -100 + 4 * fl(t, 6) : tk ? lerp(-10, -14, got) : -10)}) scale(${f2((last ? 0.75 : 0.4 + 0.6 * lk) * (1 + 0.35 * spring(t, c.swap, 16, 7)))})`));
    for (let i = 0; i < 6; i++) { const t0 = c.cut + 0.05 + i * 0.13, u = (t - t0) / 0.8, on = u > 0 && u < 1; setA(`hr${i}`, "opacity", on ? 1 : 0); if (on) setA(`hr${i}`, "transform", `translate(${f1((i % 2 ? 1 : -1) * (118 + 10 * i + 46 * u))} ${f1(120 - 130 * u + 420 * u * u)}) rotate(${f1(220 * u + i * 50)})`); }
    setA("lapM", "opacity", sit ? 1 : 0);
  }
  function poseMom(t) {
    const last = t >= c.bye, tell = !last && t >= LS("a2") - 0.05, red = !last && t >= c.red, s = { s: 1.3, noL: 1, noR: 1, mood: red ? "angry" : tell ? "stern" : t < LE("a1") + 0.1 || (last && t < LS("b5") + 0.1) ? (last && t < LE("c3") ? "surprised" : "smile") : "happy", look: red ? 6 : tell ? 4 : last ? (t < LE("c3") ? -5 : 2) : 0, lookY: red ? 3 : 0, faceX: red ? 4 : 0, head: 2.5 * fl(t, red ? 8 : 3), bob: 2 * Math.abs(fl(t, red ? 8 : 4)), blink: tell ? 0 : blink(t, 0.3), headY: 0 };
    P2.pose(byId("mm"), s); const B = shoulder(0, 386, 1.3, s, 1), up = last ? 0 : E(LS("a2") - 0.1, LS("a2") + 0.12, t, (x) => backO(x, 1.3)), wag = red ? 10 * fl(t, 15) : 6 * fl(t, 9);
    drawArm("mmR", B, L2([104, 330], [156 + wag, 30], up), 1, { need: 190, point: up > 0.5, rot: red ? -8 : 0 });
    [0, 1].forEach((i) => { const u = (t * 0.7 + i * 0.5) % 1; setA(`stm${i}`, "opacity", f1(0.8 * Math.sin(Math.PI * u))); setA(`stm${i}`, "transform", `translate(${-250 + i * 46} ${f1(140 - 60 * u)})`); });
  }
