/* episodes/sata-close.js: at the table, one picture without a cut from the cake to "Ja ću!": the three of them behind the table. CLOSE(W, M) */
window.CLOSE = function (W, M) {
  const { c, LINES, LS, LE, E, eo, lerp, clamp, inW, f1, rect, circ, ell, path, setT, setO, setA, SET, byId } = W, { man, armsOf, show, A, sv, lay, box, bp, hp, g, sm3, HARF, HAR, CUR, OTW, body, stand, seat, say, mv, mix, spr, cakeG, poseCake, heapG, off, dropP } = M, sin = Math.sin, cos = Math.cos, w = (i, n) => LINES[i].words[n];
  const TEAL = "#4C7F80", WHT = "#F3EBDB", WHD = "#D8CBB2";
  const wall = (dado = 1200) => rect(-900, -900, 3000, dado + 900, TEAL) + Array.from({ length: 26 }, (_, i) => rect(-900 + i * 120, -900, 44, dado + 900, "rgba(255,255,255,.045)")).join("") + rect(-900, dado, 3000, 1400, WHT) + rect(-900, dado - 12, 3000, 24, WHD);
  const lamp = () => rect(536, -900, 8, 1290, "#2A2F36") + `<path d="M356 560 Q540 660 724 560 L980 1300 H100Z" fill="#FFE7A8" opacity=".10"/>` + `<path d="M470 390 H610 L720 540 H360Z" fill="#E9B26A"/><path d="M560 390 H610 L720 540 H610Z" fill="rgba(120,60,10,.16)"/>` + ell(540, 540, 180, 20, "#FFF1C4") + rect(500, 372, 80, 22, "#2A2F36", 8);
  /* the drop of cream that jumps out of the cake, on his cheek: it stays there till the end of the evening */
  const CRM = `<path d="M108 122 Q104 112 114 112 Q118 104 126 110 Q136 112 131 122 Q135 131 125 132 Q123 143 118 132 Q107 132 108 122Z" fill="#F29CA8"/><path d="M113 118 Q117 112 123 115" stroke="#FFE3E8" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const SWT = (id) => `<g id="${id}">${dropP(0, 0, 1.3)}</g>`;
  M.CRM = CRM; M.wallT = wall; M.HARK = { ...HARF, faceAdd: CRM };
  const HT = { ...HARF, faceAdd: `<g id="wCr">${CRM}</g>` };

  /* ================= two: Haris, she, the father; the table in front ================= */
  const HP = [205, 1096, 2.08], GP = [532, 1084, 1.88], FP = [858, 1088, 2.08];
  const table = () => `<path d="M-300 1398 H1400 V1560 H-300Z" fill="#FFFBF2"/>` + rect(-300, 1392, 1700, 10, "#E3D8C2") + rect(-300, 1552, 1700, 700, "#F1E9D8") + rect(-300, 1552, 1700, 12, "#DCD2BC") + [-60, 130, 330, 520, 720, 900, 1090].map((x, i) => `<path d="M${x} 1566 q${i % 2 ? 14 : -14} 160 ${i % 2 ? -6 : 8} 520" stroke="#DCD2BC" stroke-width="8" fill="none" stroke-linecap="round"/>`).join("") + rect(-300, 1650, 1700, 12, "#C8553D");
  const pl = (x, y) => ell(x, y, 96, 24, "#D9DEE2") + ell(x, y - 5, 96, 23, "#fff") + ell(x, y - 5, 62, 14, "#EEF1F3"), gl = (x, y) => `<path d="M${x - 24} ${y - 84} h48 l-8 84 h-32Z" fill="rgba(200,60,70,.72)"/><path d="M${x - 28} ${y - 114} h56 l-12 114 h-32Z" fill="rgba(255,255,255,.4)"/>`;
  const SPL = Array.from({ length: 15 }, (_, i) => ({ a: -2.9 + i * 0.19, v: 620 + 360 * Math.abs(sin(i * 7.7)), r: 9 + 9 * Math.abs(sin(i * 3.1)) }));
  const CX = 716, CY = 1512, HIT = 0.26;   /* where the cake lands; how long the drop flies to his cheek */
  SET.two = () => [lay(sv(wall() + lamp())), lay(box("wG", CUR)), lay(box("wH", HT)), lay(box("wF", OTW)), lay(sv(table() + pl(180, 1500) + pl(452, 1482) + gl(330, 1486))), armsOf("wG", CUR, ["rest"], ["rest", "open"]), armsOf("wH", HARF, ["rest", "flat"], ["rest"]), lay(sv(cakeG("wCk"))), armsOf("wF", OTW, ["fist", "rest"], ["fist", "rest", "point"]),
    lay(sv(heapG("wHp") + g("wSp", SPL.map((q, i) => `<circle id="wS${i}" r="${f1(q.r)}" fill="${i % 2 ? "#F29CA8" : "#FFF6E6"}"/>`).join(""), 'opacity="0"') + g("wFl", `<path d="M-22 0 Q-14 -18 4 -14 Q22 -12 20 2 Q16 16 -2 14 Q-18 14 -22 0Z" fill="#F29CA8"/>`, 'opacity="0"')))];
  function two(t) {
    if (t < c.c2 - 0.1 || t > c.c6 + 0.1) return; const B = t >= c.up, sl = c.splat, dn = E(sl - 0.1, sl, t, (x) => x * x);
    /* HARIS */
    const H = body(t, 0.9, { X: HP[0], Y: HP[1], s: HP[2], look: 9, lookY: -1, turn: 0.36, head: 2, mood: "caught" }, B ? [[c.up - 9, 0.01, { mood: "sweaty", head: 5, look: 9, lookY: 0, turn: 0.3 }], [w("f5", 1), 0.2, { look: 8, lookY: -2, head: 2 }], [w("f5", 4) - 0.05, 0.16, { mood: "shockO", lookY: -9, look: 2, turn: 0.1, headY: -3 }], [c.ding, 0.1, { mood: "oh", look: 9, lookY: -3, turn: 0.4, headY: -8 }, eo], [c.run - 0.04, 0.1, { mood: "joy", look: 0, lookY: 0, turn: 0, headY: 0 }]]
      : [[sl, 0.08, { mood: "squeeze", headY: 8, look: 0 }, eo], [sl + HIT, 0.08, { mood: "squeeze", head: -8, headY: 2 }, eo], [sl + HIT + 0.24, 0.16, { mood: "shockO", look: 9, lookY: -2, turn: 0.34, head: -3, headY: -4 }], [LE("f4") + 0.06, 0.2, { mood: "caught", look: 0, lookY: 0, turn: 0, head: 0, headY: 0 }], [LS("h4") - 0.05, 0.16, { mood: "sweaty", head: 5, look: 9, lookY: 0, turn: 0.3 }]]);
    say(H, t, "h4", "h6"); const up = E(c.run, c.run + 0.2, t, eo), away = E(c.run + 0.3, c.run1, t, (x) => x * x); H.Y -= 190 * up; H.X -= 620 * away; H.lean = -9 * away; up > 0 ? stand(H) : seat(H); show("wH", H); setO("wCr", t > sl + HIT ? 1 : 0);
    const hc = B ? E(w("f5", 4), w("f5", 4) + 0.2, t, eo) * (1 - up) : 0; A("wH", H, 0, up > 0 ? bp(H, 6, 270) : mix([HP[0] - 92, 1440], hp(H, 34, 44), hc), { h: "rest", abs: hc > 0.4 ? 62 : up > 0 ? 200 : 110, m: 1, len: 1.16, el: [-1, 0.4] });
    A("wH", H, 1, up > 0 ? bp(H, 154, 262) : [HP[0] + 96, 1446], { h: "rest", abs: up > 0 ? 160 : 250, len: 1.16 });
    /* SHE */
    const G = body(t, 2.6, { X: GP[0], Y: GP[1], s: GP[2], look: 8, lookY: 0, turn: 0.32, head: -3, mood: "pity" }, B ? [[c.up - 9, 0.01, { look: -9, lookY: 0, turn: -0.4, head: 4, mood: "really" }], [w("f5", 3), 0.18, { lookY: -7, mood: "asks" }], [c.ding + 0.04, 0.12, { look: 8, lookY: -2, turn: 0.36, mood: "asks" }], [c.run + 0.06, 0.16, { look: -9, turn: -0.4, mood: "really" }]]
      : [[sl, 0.08, { mood: "squeeze", headY: 7 }, eo], [sl + 0.32, 0.16, { mood: "oh", headY: 0, look: 6, lookY: 8 }], [LE("f4") + 0.1, 0.3, { look: -9, lookY: 0, turn: -0.4, head: 4, mood: "really" }]]);
    seat(G); show("wG", G); A("wG", G, 0, [GP[0] - 84, 1424], { h: "rest", abs: 110, m: 1, len: 1.12 }); A("wG", G, 1, [GP[0] + 84, 1424], { h: "rest", abs: 250, len: 1.12 });
    /* THE FATHER: puts it down harder than he meant to */
    const F = body(t, 1.2, { X: FP[0], Y: FP[1], s: FP[2], look: -6, lookY: 7, turn: -0.2, head: 3, mood: "stern" }, B ? [[c.up - 9, 0.01, { look: -9, lookY: 0, turn: -0.36, head: 0, headY: 0, mood: "dryK" }], [c.up, 0.3, { lookY: -6, head: -5, mood: "asks" }, sm3], [c.ista, 0.16, { lookY: -1, head: -4, mood: "dryK" }], [LE("f5") + 0.02, 0.14, { mood: "dry", head: 0 }], [c.ding + 0.05, 0.14, { look: 8, lookY: -2, turn: 0.36, mood: "asks" }], [c.run + 0.1, 0.18, { look: -9, turn: -0.36, mood: "dryK" }]]
      : [[sl - 0.24, 0.13, { headY: -8, head: -4, look: 0, lookY: 0, mood: "stern" }, eo], [sl - 0.08, 0.08, { headY: 12, head: 4, mood: "shout", lookY: 6 }, eo], [sl + 0.3, 0.25, { headY: 0, head: 0, mood: "angry", lookY: 4, look: -4 }], [LS("h4") - 0.12, 0.2, { look: -9, lookY: 0, turn: -0.36, mood: "dryK" }]]);
    say(F, t, "f4", "f5"); seat(F); show("wF", F); const lift = E(sl - 0.3, sl - 0.12, t, eo), hy = t < sl ? lerp(1428 - 90 * lift, CY - 8, dn) : CY, hx = lerp(796, CX, dn);
    if (t < sl) { poseCake("wCk", hx, hy, 1.12, 3 * lift * (1 - dn), 0.82, null); off("wHp"); } else { off("wCk"); const q = spr(t, sl, 0.42, 24, 7), k = 1.28; setO("wHp", 1); setT("wHp", `translate(${CX} ${CY}) scale(${(k * (1 + q)).toFixed(3)} ${(k * (1 - q)).toFixed(3)})`); }
    const rel = E(sl + 0.5, sl + 0.75, t, sm3), tp = B ? E(c.ista - 0.04, c.ista + 0.16, t, eo) * (1 - E(LE("f5") + 0.06, LE("f5") + 0.26, t, sm3)) : 0;
    A("wF", F, 0, mix([hx - 96, hy + 12], [CX - 150 + 30, 1500], rel), { h: rel > 0.5 ? "rest" : "fist", abs: rel > 0.5 ? 60 : 70, m: 1, len: 1.12, el: [-0.6, 1] }); A("wF", F, 1, mix(mix([hx + 92, hy + 12], [CX + 200, 1470], rel), hp(F, 160, 66), tp), { h: tp > 0.4 ? "point" : rel > 0.5 ? "rest" : "fist", abs: tp > 0.4 ? -72 + 7 * sin(t * 16) : rel > 0.5 ? 290 : -70, len: 1.12, el: [0.6, 1] });
    /* what flies */
    const v = t - sl, on = v > 0 && v < 0.8; setO("wSp", on ? 1 : 0); if (on) SPL.forEach((q, i) => setT("wS" + i, `translate(${f1(CX + cos(q.a) * q.v * v)} ${f1(CY - 40 + sin(q.a) * q.v * v + 1700 * v * v)})`));
    const fl = v > 0 && v < HIT; setO("wFl", fl ? 1 : 0); if (fl) { const q = v / HIT, m = hp(H, 120, 122); setT("wFl", `translate(${f1(lerp(CX - 40, m[0], q))} ${f1(lerp(CY - 60, m[1], q) - 260 * q * (1 - q) * 1.6)}) rotate(${f1(-300 * q)}) scale(2)`); }
  }

  return { two };
};
