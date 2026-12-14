  /* ================= the poses: one function per panel, pure functions of t ================= */
  const fl = (t, f, p = 0) => Math.sin(t * f + p);
  const DM3 = Math.PI * 2;
  const beamAt = (p, on, t) => { setA(`${p}beam`, "opacity", on > 0.02 ? 1 : 0); setA(`${p}beam`, "transform", `translate(${LAMP.hx} ${LAMP.hy}) scale(${Math.max(0.01, on).toFixed(3)}) translate(${-LAMP.hx} ${-LAMP.hy})`); const b = byId(`${p}lamp`).querySelector(".bulb"), v = on > 0.02 ? "#FFF6C8" : "#8E979D"; if (b.getAttribute("fill") !== v) b.setAttribute("fill", v); void t; };
  /* Sanela: one hand on the lamp, the other on the hip or pointing */
  function sanela(p, t, st, o = {}) {
    const s = Object.assign({ noL: 1, noR: 1, mood: "stern", look: 6, faceX: 5, bob: 1.3 * fl(t, 2.2), head: 2 + 1.3 * fl(t, 1.6), blink: blink(t, 0.9) }, st);
    P2.pose(byId(`${p}sa`), s);
    const X = SA.x, Y = SA.y, A = shoulder(X, Y, 1, s, 0), B = shoulder(X, Y, 1, s, 1);
    arm(`${p}sL`, A, o.hl || [X - 56, Y - 128], 0, { need: 132, palm: o.pl });
    arm(`${p}sR`, B, o.hr || [LAMP.hx - 26, LAMP.hy + 2], 1, { need: 132, palm: o.pr, point: o.point });
  }
  function poseA(t) {
    const on = E(c.lamp, c.lamp + 0.07, t, eo), sp1 = t < LE("s1"), clk = t >= c.clk - 0.02;
    beamAt("A", on, t);
    setA("Alamp", "transform", `rotate(${f1(3 * spring(t, c.lamp, 34, 7))} ${LAMP.bx} ${LAMP.by})`);
    poseClock("Ack", 150, -318, 1080 - 300 * (inW(t, c.clk, c.clk + 0.8) ? 1 - E(c.clk + 0.12, c.clk + 0.74, t) : 0));   // five hours run by: 13:00 -> 18:00
    sanela("A", t, { mood: sp1 ? "angry" : clk ? "dead" : "stern", bob: 1.3 * fl(t, 2.2) + 5 * spring(t, 0.1, 24, 5), head: sp1 ? 4 + 2 * fl(t, 13) : 3, lookY: clk ? -4 : 0 });
    const k = E(0, 0.12, t), sq = t < c.him + 0.1;
    const m = { noL: 1, noR: 1, mood: t < LS("m1") ? "fear" : t < c.clk ? "innocent" : "grin", look: t < c.clk ? -6 : 5, lookY: t < c.clk ? 0 : -6, faceX: -4, wide: 1 + 0.2 * k * (sq ? 1 : 0), pupS: sq ? 0.6 : 0.85, head: 0.8 * fl(t, sq ? 24 : 2) + (clk ? 5 * spring(t, c.clk, 16, 5) : 0), bob: 1.1 * fl(t, 1.9) + 6 * spring(t, 0.03, 22, 6), sweat: ((t + 0.25) / 1.15) % 1, blink: 0 };
    P2.pose(byId("Amz"), m);
    const A = shoulder(MZ.x, MZ.y, 1, m, 0), B = shoulder(MZ.x, MZ.y, 1, m, 1), q = E(c.him + 0.2, c.him + 0.4, t) * (1 - E(c.clk, c.clk + 0.2, t));
    /* both hands on the table; on "frizera" one pulls the cap down */
    arm("AmL", A, [MZ.x - 62, 216], 0, { need: 130 }); arm("AmR", B, L2([MZ.x + 62, 216], [MZ.x + 70, MZ.y - 340 + 3 * fl(t, 20)], q), 1, { need: 168, palm: q > 0.5 });
    const u = t * 2.1 + 3.3; setA("fly", "transform", `translate(${f1(106 + 40 * Math.cos(u) + 12 * fl(t, 9))} ${f1(196 + 14 * Math.sin(u * 2) + 5 * fl(t, 13))})`);
  }
  function poseE(t) {
    const off = t >= c.capOff, g = E(c.grab, c.grab + 0.2, t, eo), up = E(c.capOff, c.capOff + 0.26, t, eo), late = t >= c.pE2 - 0.3;
    beamAt("E", 1, t);
    poseClock("Eck", 150, -318, 1083 + t / 60);
    const sh = t >= c.capOff + 0.2 && t < LE("s4");
    sanela("E", t, { mood: t < c.capOff ? "stern" : t < LS("s4") - 0.05 ? "fear" : late ? "flat" : "shock", wide: off && t < c.pF ? 1.25 : 1, pupS: off && t < c.pF ? 0.6 : 1, lookY: off && !late ? -3 : 0, head: sh ? 2 * fl(t, 14) : 3, bob: 1.2 * fl(t, 2.2) + 7 * spring(t, c.capOff + 0.08, 22, 5), blink: 0 },
      t < c.mstop + 0.3 ? { hr: [SA.x + 96, 96], point: 1 } : late ? { hr: L2([SA.x + 60, 190], [SA.x + 108, 176], E(LS("s5") - 0.1, LS("s5") + 0.14, t)), pr: 1 } : {});
    const w = t < c.grab ? 1 : 0, m = { noL: 1, noR: 1, mood: off ? (late ? "sad" : "innocent") : "fear", look: off ? (t < c.capOff + 0.9 ? 0 : -6) : t < c.mstop ? -6 : 6 * Math.sign(fl(t, 7)), lookY: 0, faceX: off ? 0 : -3, wide: off ? 1 : 1.2, pupS: off ? 0.9 : 0.6, head: 0.7 * fl(t, 22) * w, bob: fl(t, 1.9), sweat: off ? 0 : ((t - c.pE) / 1.05) % 1, blink: off && inW(t, c.capOff + 0.5, c.capOff + 0.6) ? 1 : 0, headY: off ? -6 * spring(t, c.capOff, 26, 5) : 0 };
    P2.pose(byId("Emz"), Object.assign({}, m, { on: !off })); P2.pose(byId("EmzS"), Object.assign({}, m, { on: off }));
    const bo = byId("EmzS").querySelector(".boing"); if (bo) { const s = off ? 1 + 0.55 * Math.exp(-(t - c.capOff) * 4.2) * Math.cos((t - c.capOff) * 19) : 1, sx = off ? 1 - 0.26 * Math.exp(-(t - c.capOff) * 4.2) * Math.cos((t - c.capOff) * 19) : 1; bo.setAttribute("transform", `translate(80 96) scale(${sx.toFixed(3)} ${s.toFixed(3)}) translate(-80 -96)`); }
    const A = shoulder(MZ.x, MZ.y, 1, m, 0), B = shoulder(MZ.x, MZ.y, 1, m, 1);
    /* the right hand takes the cap off and lets it hang beside him */
    const H0 = [MZ.x + 62, 216], H1 = [MZ.x + 66, MZ.y - 344], H2 = [MZ.x + 104, MZ.y - 356], H3 = [MZ.x + 84, 150], dn = E(c.capOff + 0.7, c.capOff + 1.05, t);
    let H = t < c.capOff ? L2(H0, H1, g) : L2(L2(H1, H2, up), H3, dn);
    arm("EmL", A, [MZ.x - 62, 216], 0, { need: 130 }); arm("EmR", B, H, 1, { need: lerp(176, 150, dn), elbow: dn > 0.5 ? [MZ.x + 66, 214] : null });
    setA("Ecap", "opacity", off ? 1 : 0); setA("Ecap", "transform", `translate(${f1(H[0] + 8)} ${f1(H[1] - 10 + 40 * dn)}) rotate(${f1(lerp(24, 168, dn) + 8 * fl(t, 2.2))}) scale(0.8)`);
  }
  function poseI(t) {
    const en = E(c.enter, c.enter + 0.42, t, eo), on = E(c.lamp2, c.lamp2 + 0.07, t, eo), sit = E(c.sjedi + 0.12, c.sjedi + 0.36, t), w = en < 1 ? fl(t, 18) : 0;
    beamAt("I", on, t);
    setA("Ilamp", "transform", `rotate(${f1(3 * spring(t, c.lamp2, 34, 7))} ${LAMP.bx} ${LAMP.by})`);
    poseClock("Ick", 150, -318, 634 + t / 60);
    const s7 = LS("s7"), clk = inW(t, c.clk2, s7 - 0.06), sus = t >= s7 - 0.06;
    const hr = t < c.lamp2 - 0.2 ? [SA.x + 58, 196] : L2([SA.x + 58, 196], [LAMP.hx - 26, LAMP.hy + 2], E(c.lamp2 - 0.2, c.lamp2 - 0.02, t)), pt = t >= c.sjedi;
    sanela("I", t, { mood: t < c.clk2 ? "surprised" : clk ? "innocent" : t < c.lamp2 ? "stern" : "menace", look: 6, lookY: clk ? -6 : 0, wide: clk ? 1.2 : 1, head: clk ? 7 : sus ? 3 : 0 }, { hr, hl: pt ? L2([SA.x - 56, SA.y - 128], [SA.x - 64, SA.y - 150], E(c.sjedi, c.sjedi + 0.1, t)) : null });
    const lit = t >= c.lamp2, lu = t >= c.lookUs;
    const m = { noL: 1, noR: 1, x: lerp(250, 0, en), y: lerp(-34, 0, sit), mood: !lit ? (t < LS("m7") - 0.1 ? "cheer" : "smile") : "fear", look: lu ? 0 : -6, faceX: lu ? 0 : -4, wide: lit ? 1.24 : 1, pupS: lit ? 0.58 : 1, bob: 6 * Math.abs(w) + fl(t, 2) + 5 * spring(t, c.lamp2, 24, 6), legL: 14 * w, legR: -14 * w, head: lit ? 0.7 * fl(t, 23) : 2.5 * fl(t, 2.4), sweat: lit ? ((t - c.lamp2) / 1.0) % 1 : 0, blink: lu && inW(t, c.lookUs + 0.22, c.lookUs + 0.3) ? 1 : lit ? 0 : blink(t, 2) };
    P2.pose(byId("Imz"), m);
    const A = shoulder(MZ.x, MZ.y, 1, m, 0), B = shoulder(MZ.x, MZ.y, 1, m, 1), x = MZ.x + m.x, y = m.y, wv = t < c.her2 ? 1 - E(c.clk2 + 0.1, c.clk2 + 0.3, t) : 0, sup = E(c.lamp2 + 0.02, c.lamp2 + 0.16, t) * (1 - E(c.sjedi + 0.2, c.sjedi + 0.4, t));
    arm("ImL", A, L2([x - 62, 220 + y], [x - 92, 52 + y], sup), 0, { need: 140, palm: sup > 0.5 });
    arm("ImR", B, L2(L2([x + 62, 220 + y], [x + 84 + 8 * fl(t, 15), 24 + y], wv), [x + 96, 52 + y], sup), 1, { need: 140, palm: wv > 0.5 || sup > 0.5 });
  }
  function poseB(t) {
    QL.forEach((_, i) => { const mo = ["bored", "flat", "dead", "bored", "closed", "flat"][i], on = c.panB + i * (c.panB2 - c.panB - 0.2) / 6; const hop = spring(t, on, 20, 6);
      P2.pose(byId(`bq${i}`), { s: QS[i], mood: mo, look: [5, 0, -5, 3, 0, -4][i], bob: 1.2 * fl(t, 1.7, i) + 10 * hop, head: 2 * fl(t, 1.3, i * 2) + (i === 4 ? 10 : 0), blink: i === 4 ? 0 : blink(t, i * 0.6), armL: 4, armR: -4 });
      const k = t < on ? 0 : backO(clamp((t - on) / 0.16), 2); setA(`num${i}`, "opacity", k > 0 ? 1 : 0); setA(`num${i}`, "transform", `translate(${QX[i]} ${f1(BY - 432 * QS[i] - 34 + 2 * fl(t, 3, i))}) scale(${Math.max(0.01, k).toFixed(3)})`); });
    const se = E(c.panB2 - 0.3, c.panB2 - 0.1, t);
    P2.pose(byId("Bmz"), { s: 0.66, mood: se > 0.5 ? "sad" : "smile", look: -6, faceX: -4, head: -3 * se + fl(t, 2), bob: 1.2 * fl(t, 2), sweat: clamp((t - c.panB2 + 0.2) / 0.8), armL: 4, armR: -4 });
  }
  function poseC(t) {
    setA("bellC", "transform", `rotate(${f1(26 * Math.exp(-Math.max(0, t - c.dad) * 2.4) * fl(t, 30))} 90 -316)`);
    const kd = E(c.dad - 0.1, c.dad + 0.28, t, eo), wd = kd < 1 ? fl(t, 18) : 0;
    P2.pose(byId("Cd"), { on: t >= c.dad - 0.12, s: CD.s, x: lerp(50, 0, kd), y: lerp(-40, 0, kd), mood: "cheer", legL: 12 * wd, legR: -12 * wd, bob: 5 * Math.abs(wd) + 1.4 * fl(t, 2.1), head: 2 * fl(t, 2), armL: 6, armR: -6 });
    [c.son1, c.son2, c.son3].forEach((a, i) => { const k = t < a ? 0 : clamp((t - a) / 0.22), j = Math.sin(Math.PI * k); P2.pose(byId(`Cs${i}`), { on: t >= a, s: CS[i].s, x: lerp(-60, 0, eo(k)), y: -46 * j, mood: ["grin", "cheer", "smirk"][i], bob: 6 * Math.abs(fl(t, 6 + i, i)) * (k >= 1 ? 1 : 0), head: 5 * fl(t, 4 + i), look: -4, armL: 10 + 8 * fl(t, 7, i), armR: -10 - 8 * fl(t, 7, i) }); });
    const f = E(c.son1, c.son1 + 0.2, t), n = [c.son1, c.son2, c.son3].filter((a) => t >= a).length;
    P2.pose(byId("Cm"), { s: CM.s, mood: f > 0.3 ? "fearD" : t < c.dad ? "flat" : "innocent", look: 6, lookY: n, faceX: 5, wide: 1 + 0.07 * n * f, pupS: lerp(1, 0.6, f), head: 3 + 0.6 * fl(t, 20) * f, bob: 1.2 * fl(t, 2) + 5 * spring(t, c.son1, 20, 5), sweat: clamp((t - c.son2) / 0.8), armL: 4, armR: -4 });
  }
  function poseD(t) {
    const g = E(c.gone - 0.05, c.gone + 0.9, t, lin), w = g > 0 ? fl(t, 11) : 0, b = { noL: 1, noR: 1, s: 1, x: lerp(0, 190, g), mood: "cheer", look: 5, faceX: 5, legL: 15 * w, legR: -15 * w, bob: 5 * Math.abs(w) + 1.3 * fl(t, 2.4), head: 3 * fl(t, 3) };
    P2.pose(byId("Db"), b);
    const A = shoulder(DB.x, DB.y, 1, b, 0), B = shoulder(DB.x, DB.y, 1, b, 1), x = DB.x + b.x, BG = [x + 66, 214 + 3 * fl(t, 3)];
    const lift = 1 - E(c.sign + 0.34, c.sign + 0.6, t);
    arm("DbL", A, L2([x - 62, 236], [x - 70, 6], lift * E(c.sign - 0.1, c.sign + 0.1, t)), 0, { need: 136 }); arm("DbR", B, BG, 1, { need: 136 });
    setA("Dbag", "transform", `translate(${f1(BG[0])} ${f1(BG[1] + 14)}) rotate(${f1(6 * fl(t, 5) * (g > 0 ? 1 : 0.4))})`);
    const k = t < c.sign ? 0 : backO(clamp((t - c.sign) / 0.18), 1.8); setA("Dsg", "opacity", k > 0 ? 1 : 0); setA("Dsg", "transform", `rotate(${f1(10 * spring(t, c.sign + 0.1, 12, 2.4))} -10 -262) translate(-10 -262) scale(${Math.max(0.01, k).toFixed(3)}) translate(10 262)`);
    poseClock("Dck", 210, -300, 900 + 95 * E(c.sign + 0.2, c.pE - 0.1, t, lin));
    const up = E(c.sign + 0.1, c.sign + 0.3, t), m = { noL: 1, noR: 1, s: DM.s, mood: up > 0.4 ? "fearD" : "innocent", look: 6, faceX: 5, wide: 1 + 0.2 * up, pupS: lerp(1, 0.65, up), head: 3 + fl(t, 2), bob: 1.3 * fl(t, 2.1) + 4 * spring(t, c.sign, 20, 5), sweat: up * clamp((t - c.sign - 0.3) / 0.9) };
    P2.pose(byId("Dm"), m);
    const MA = shoulder(DM.x, DM.y, DM.s, m, 0), MB2 = shoulder(DM.x, DM.y, DM.s, m, 1);
    arm("DmL", MA, [DM.x - 60, 262], 0, { need: 134 }); arm("DmR", MB2, L2([DM.x + 62, 262], [DM.x + 106, 64 + 5 * fl(t, 9)], up), 1, { need: 138, palm: up > 0.5 });
  }
  function poseF(t) {
    const dn = E(c.shutF - 0.34, c.shutF, t, ei), y = -620 * (1 - dn) + (t > c.shutF ? -14 * Math.abs(spring(t, c.shutF, 26, 7)) : 0); setA("Fsh", "transform", `translate(0 ${f1(y)})`);
    const m = { noL: 1, noR: 1, s: FM.s, mood: dn < 0.9 ? "innocent" : "sad", look: dn < 0.9 ? -2 : 0, lookY: dn < 0.9 ? -6 : 0, head: dn < 0.9 ? -3 : 4, bob: 1.2 * fl(t, 2) - 3 * spring(t, c.shutF, 22, 6), blink: inW(t, c.shutF + 0.22, c.shutF + 0.3) ? 1 : 0 };
    P2.pose(byId("Fm"), m); const A = shoulder(FM.x, FM.y, FM.s, m, 0), B = shoulder(FM.x, FM.y, FM.s, m, 1), s = E(c.shutF + 0.08, c.shutF + 0.24, t);
    arm("FmL", A, L2([FM.x - 60, 230], [FM.x - 102, 150], s), 0, { need: 136, palm: s > 0.5 }); arm("FmR", B, L2([FM.x + 60, 230], [FM.x + 102, 150], s), 1, { need: 136, palm: s > 0.5 });
    for (let i = 0; i < 26; i++) { const u = ((t * (0.16 + (i % 5) * 0.03) + i * 0.137) % 1); setA(`sn${i}`, "cx", f1(-370 + (i * 197) % 740 + 16 * fl(t, 1.4, i))); setA(`sn${i}`, "cy", f1(-460 + 900 * u)); }
  }
  function poseH(t) {
    const done = E(c.cutH2 - 0.04, c.cutH2, t, lin) >= 1, cut = inW(t, c.cutH - 0.04, c.cutH2);
    poseClock("Hck", 262, -408, 600 + 25 * E(c.cutH + 0.06, c.cutH2, t, lin));
    const r = { s: HS, noL: 1, noR: 1, mood: t < LE("k1") ? "smile" : cut ? "flat" : "cheer", look: t < LE("k1") ? -3 : 0, lookY: 5, bob: 1.3 * fl(t, 2) + (cut ? 4 * Math.abs(fl(t, 22)) : 0), head: cut ? 4 * fl(t, 19) : 2 * fl(t, 2), blink: 0 };
    P2.pose(byId("Hk"), r);
    const SL = shoulder(HX, HY, HS, r, 0), SR = shoulder(HX, HY, HS, r, 1), z = cut ? 1 : 0;
    const H = done ? [-104, 60 + 4 * fl(t, 3)] : [lerp(-84, 20, z * (0.5 + 0.5 * fl(t, 13))), lerp(50, 4, z * Math.abs(fl(t, 13)))], hr = done ? -30 : lerp(50, 120, z * (0.5 + 0.5 * fl(t, 13))), sn = cut ? Math.max(0, fl(t, 30)) : 0.5;
    setA("HscA", "transform", `rotate(${f1(-16 * sn)})`); setA("HscB", "transform", `rotate(${f1(16 * sn)})`); setA("Hsc", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(hr)}) translate(0 -18)`); setA("Hfs", "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(hr)})`);
    arm("HkL", SL, H, 0, { need: 190, sleeve: 0.4 }); arm("HkR", SR, done ? [150, 84] : [118, 150], 1, { need: 190, sleeve: 0.4, palm: done });
    const d = { sit: SIT, noL: 1, noR: 1, mood: done ? "cheer" : cut ? "closed" : "smile", look: 0, head: cut ? 2 * fl(t, 17) : 1.4 * fl(t, 2.2), bob: fl(t, 2) + (done ? 6 * spring(t, c.cutH2, 20, 5) : 0), blink: 0 };
    P2.pose(byId("HmS"), Object.assign({}, d, { on: !done })); P2.pose(byId("HmC"), Object.assign({}, d, { on: done }));
    for (let i = 0; i < 16; i++) { const a = c.cutH + (i % 8) * 0.075 + (i > 7 ? 0.04 : 0), u = (t - a) / 0.62, on = u > 0 && u < 1, dir = (i * 2.4) % DM3; setA(`hh${i}`, "opacity", on ? 1 : 0); if (on) setA(`hh${i}`, "transform", `translate(${f1((i % 2 ? 1 : -1) * (40 + 150 * u * (0.5 + 0.5 * Math.abs(Math.sin(dir)))))} ${f1(60 - 150 * u + 420 * u * u)}) rotate(${f1(i * 47 + 420 * u)}) scale(1.2)`); }
    setA("Hcp", "transform", `translate(0 ${f1(0.8 * fl(t, 2))})`);
  }
  const POSE = { A: poseA, B: poseB, C: poseC, D: poseD, E: poseE, F: poseF, H: poseH, I: poseI };
  /* the sound words */
  function poseWords(t) {
    const w = (id, t0, d, x, y, r) => { const k = t < t0 || t > t0 + d ? 0 : backO(clamp((t - t0) / 0.14), 2.2) * (1 - E(t0 + d - 0.1, t0 + d, t, ei)); setA(id, "opacity", k > 0.02 ? 1 : 0); setA(id, "transform", `translate(${x} ${y}) rotate(${f1(r + 2 * fl(t, 30) * Math.exp(-Math.max(0, t - t0) * 6))}) scale(${Math.max(0.01, k).toFixed(3)})`); };
    w("wK1", c.lamp - 0.2, 1.0, PN.A.x - 34, PN.A.y + 196 + PN.A.oy, -8); w("wK2", c.lamp2, 0.75, PN.I.x - 30, PN.I.y + 196 + PN.I.oy, -8); w("wB", c.capOff + 0.02, 0.8, PN.E.x - 62, PN.E.y - 252 + PN.E.oy, -7); w("wS", c.cutH2 - 0.16, 0.42, PN.H.x + 6, PN.H.y + 130 + PN.H.oy, 6);
  }
