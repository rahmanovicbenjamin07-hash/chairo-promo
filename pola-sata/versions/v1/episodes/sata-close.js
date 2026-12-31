/* episodes/sata-close.js: at the table, straight cuts. two = the three of them behind the table; fcu = the father's face, his eyes climb to the haircut; hcu = Haris swallows. CLOSE(W, M) */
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
    if (t < c.c2 - 0.1 || t > c.c6 + 0.1) return; const B = t >= c.c5, sl = c.splat, dn = E(sl - 0.1, sl, t, (x) => x * x);
    /* HARIS */
    const H = body(t, 0.9, { X: HP[0], Y: HP[1], s: HP[2], look: 9, lookY: -1, turn: 0.36, head: 2, mood: "caught" }, B ? [[c.c5, 0.01, { mood: "sweaty", look: 8, lookY: -2 }], [w("f6", 2) - 0.05, 0.16, { mood: "shockO", lookY: -9, look: 2, turn: 0.1, headY: -3 }], [c.ding, 0.1, { mood: "oh", look: 9, lookY: -3, turn: 0.4, headY: -8 }, eo], [c.run - 0.04, 0.1, { mood: "joy", look: 0, lookY: 0, turn: 0, headY: 0 }]]
      : [[sl, 0.08, { mood: "squeeze", headY: 8, look: 0 }, eo], [sl + HIT, 0.08, { mood: "squeeze", head: -8, headY: 2 }, eo], [sl + HIT + 0.24, 0.16, { mood: "shockO", look: 9, lookY: -2, turn: 0.34, head: -3, headY: -4 }], [LE("f4") + 0.06, 0.2, { mood: "caught", look: 0, lookY: 0, turn: 0, head: 0, headY: 0 }], [LS("h4") - 0.05, 0.16, { mood: "sweaty", head: 5, look: 9, lookY: 0, turn: 0.3 }]]);
    say(H, t, "h4", "h6"); const up = E(c.run, c.run + 0.2, t, eo), away = E(c.run + 0.14, c.run1, t, (x) => x * x); H.Y -= 190 * up; H.X -= 620 * away; H.lean = -9 * away; up > 0 ? stand(H) : seat(H); show("wH", H); setO("wCr", t > sl + HIT ? 1 : 0);
    const hc = B ? E(w("f6", 2), w("f6", 2) + 0.2, t, eo) * (1 - up) : 0; A("wH", H, 0, up > 0 ? bp(H, 6, 270) : mix([HP[0] - 92, 1440], hp(H, 34, 44), hc), { h: "rest", abs: hc > 0.4 ? 62 : up > 0 ? 200 : 110, m: 1, len: 1.16, el: [-1, 0.4] });
    A("wH", H, 1, up > 0 ? bp(H, 154, 262) : [HP[0] + 96, 1446], { h: "rest", abs: up > 0 ? 160 : 250, len: 1.16 });
    /* SHE */
    const G = body(t, 2.6, { X: GP[0], Y: GP[1], s: GP[2], look: 8, lookY: 0, turn: 0.32, head: -3, mood: "pity" }, B ? [[c.c5, 0.01, { look: -9, lookY: 0, turn: -0.36, head: 3, mood: "really" }], [w("f6", 1), 0.18, { lookY: -7, mood: "asks" }], [c.ding + 0.04, 0.12, { look: 8, lookY: -2, turn: 0.36, mood: "asks" }], [c.run + 0.06, 0.16, { look: -9, turn: -0.4, mood: "really" }]]
      : [[sl, 0.08, { mood: "squeeze", headY: 7 }, eo], [sl + 0.32, 0.16, { mood: "oh", headY: 0, look: 6, lookY: 8 }], [LE("f4") + 0.1, 0.3, { look: -9, lookY: 0, turn: -0.4, head: 4, mood: "really" }]]);
    seat(G); show("wG", G); A("wG", G, 0, [GP[0] - 84, 1424], { h: "rest", abs: 110, m: 1, len: 1.12 }); A("wG", G, 1, [GP[0] + 84, 1424], { h: "rest", abs: 250, len: 1.12 });
    /* THE FATHER: puts it down harder than he meant to */
    const F = body(t, 1.2, { X: FP[0], Y: FP[1], s: FP[2], look: -6, lookY: 7, turn: -0.2, head: 3, mood: "stern" }, B ? [[c.c5, 0.01, { look: -9, lookY: -1, turn: -0.36, head: -4, mood: "dryK" }], [LE("f6") + 0.02, 0.14, { mood: "dry", head: 0 }], [c.ding + 0.05, 0.14, { look: 8, lookY: -2, turn: 0.36, mood: "asks" }], [c.run + 0.1, 0.18, { look: -9, turn: -0.36, mood: "dryK" }]]
      : [[sl - 0.24, 0.13, { headY: -8, head: -4, look: 0, lookY: 0, mood: "stern" }, eo], [sl - 0.08, 0.08, { headY: 12, head: 4, mood: "cross", lookY: 6 }, eo], [sl + 0.3, 0.25, { headY: 0, head: 0, mood: "dry", lookY: 4, look: -4 }], [LS("h4") - 0.12, 0.2, { look: -9, lookY: 0, turn: -0.36, mood: "dryK" }]]);
    say(F, t, "f4", "f6"); seat(F); show("wF", F); const lift = E(sl - 0.3, sl - 0.12, t, eo), hy = t < sl ? lerp(1428 - 90 * lift, CY - 8, dn) : CY, hx = lerp(796, CX, dn);
    if (t < sl) { poseCake("wCk", hx, hy, 1.12, 3 * lift * (1 - dn), 0.82, null); off("wHp"); } else { off("wCk"); const q = spr(t, sl, 0.42, 24, 7), k = 1.28; setO("wHp", 1); setT("wHp", `translate(${CX} ${CY}) scale(${(k * (1 + q)).toFixed(3)} ${(k * (1 - q)).toFixed(3)})`); }
    const rel = E(sl + 0.5, sl + 0.75, t, sm3), tp = B ? E(LS("f6") - 0.06, LS("f6") + 0.14, t, eo) * (1 - E(LE("f6") + 0.06, LE("f6") + 0.26, t, sm3)) : 0;
    A("wF", F, 0, mix([hx - 96, hy + 12], [CX - 150 + 30, 1500], rel), { h: rel > 0.5 ? "rest" : "fist", abs: rel > 0.5 ? 60 : 70, m: 1, len: 1.12, el: [-0.6, 1] }); A("wF", F, 1, mix(mix([hx + 92, hy + 12], [CX + 200, 1470], rel), hp(F, 160, 66), tp), { h: tp > 0.4 ? "point" : rel > 0.5 ? "rest" : "fist", abs: tp > 0.4 ? -72 + 7 * sin(t * 16) : rel > 0.5 ? 290 : -70, len: 1.12, el: [0.6, 1] });
    /* what flies */
    const v = t - sl, on = v > 0 && v < 0.8; setO("wSp", on ? 1 : 0); if (on) SPL.forEach((q, i) => setT("wS" + i, `translate(${f1(CX + cos(q.a) * q.v * v)} ${f1(CY - 40 + sin(q.a) * q.v * v + 1700 * v * v)})`));
    const fl = v > 0 && v < HIT; setO("wFl", fl ? 1 : 0); if (fl) { const q = v / HIT, m = hp(H, 120, 122); setT("wFl", `translate(${f1(lerp(CX - 40, m[0], q))} ${f1(lerp(CY - 60, m[1], q) - 260 * q * (1 - q) * 1.6)}) rotate(${f1(-300 * q)}) scale(2)`); }
  }

  /* ================= the back of a head with the fresh fade (his, over the shoulder); origin = the middle of the head, r 60 ================= */
  const backHead = () => `<path d="M-128 210 Q-132 118 -84 92 L-34 78 H34 L84 92 Q132 118 128 210Z" fill="${HAR.shirt}"/><path d="M-46 84 Q0 104 46 84 L40 66 H-40Z" fill="#FBF8F0"/><rect x="-26" y="40" width="52" height="42" fill="#E9B992"/>` + [-1, 1].map((q) => circ(q * 66, 6, 17, HAR.skin) + circ(q * 68, 7, 8.5, "rgba(110,45,15,.18)")).join("") + circ(0, 0, 60, HAR.skin)
    + `<path d="M-59 -8 Q-60 34 -30 48 Q0 56 30 48 Q60 34 59 -8Z" fill="${HAR.hairC}" opacity=".28"/><path d="M-61 -18 Q-60 20 -32 30 Q0 38 32 30 Q60 20 61 -18Z" fill="${HAR.hairC}" opacity=".5"/><path d="M-61 -14 Q-66 -80 0 -84 Q66 -80 61 -14 Q34 10 0 12 Q-34 10 -61 -14Z" fill="${HAR.hairC}"/><path d="M-40 -50 Q-10 -70 26 -62 M-46 -28 Q-10 -46 40 -36 M-30 -8 Q4 -20 36 -14" stroke="rgba(255,255,255,.22)" stroke-width="5" fill="none" stroke-linecap="round"/>`;

  /* ================= fcu: the father looks up from his eyes to his hair ================= */
  SET.fcu = () => [lay(sv(wall(1430))), lay(box("fF", OTW)), lay(sv(g("fH", backHead())))];
  function fcu(t) {
    if (t < c.c3 - 0.1 || t > c.c4 + 0.1) return;
    const F = body(t, 1.2, { X: 640, Y: 1130, s: 4.5, look: -9, lookY: 7, turn: -0.3, head: 3, mood: "dry" }, [[c.up, 0.55, { lookY: 2, head: -4 }, sm3], [c.up + 0.1, 0.2, { mood: "asks" }], [LE("f5") - 1.1, 0.3, { headY: -4, lookY: 0, head: -6 }], [c.svj - 0.05, 0.16, { headY: 6, head: 4, lookY: 6, mood: "dryK" }]]); say(F, t, "f5"); stand(F); show("fF", F);
    setT("fH", `translate(${f1(150 - 10 * E(c.up, c.svj, t, sm3))} ${f1(1560 + 14 * E(c.up, c.up + 0.6, t, sm3) + 6 * sin(t * 2.2))}) rotate(${f1(-3 + 2 * sin(t * 1.7))}) scale(4.1)`);
  }

  /* ================= hcu: Haris; the lump in the throat, one drop of sweat ================= */
  SET.hcu = () => [lay(sv(wall(1430))), lay(box("qH", { ...HARF, faceAdd: CRM })), lay(sv(g("qGu", `<ellipse rx="26" ry="20" fill="rgba(150,70,30,.28)"/><path d="M-20 -6 Q0 -22 20 -6" stroke="rgba(255,255,255,.45)" stroke-width="7" fill="none" stroke-linecap="round"/>`) + g("qSw", dropP(0, 0, 4.4)) + g("qSx", dropP(0, 0, 3.4))))];
  function hcu(t) {
    if (t < c.c4 - 0.1 || t > c.c5 + 0.1) return;
    const H = body(t, 0.9, { X: 540, Y: 1130, s: 4.5, look: 9, lookY: -1, turn: 0.26, head: 0, mood: "caught" }, [[c.gulp, 0.1, { headY: -5 }], [c.gulp + 0.14, 0.14, { headY: 7, mood: "squeeze" }], [c.gulp + 0.34, 0.14, { headY: 0, mood: "sweaty", look: 0, lookY: 0, turn: 0 }], [w("h5", 1) - 0.06, 0.16, { mood: "sweaty", look: -8, lookY: -7, turn: -0.22, head: -5 }]]); H.blink = 0; say(H, t, "h5"); stand(H); show("qH", H);
    const u = E(c.gulp, c.gulp + 0.16, t, eo) - E(c.gulp + 0.16, c.gulp + 0.36, t, sm3), n = bp(H, 80, 182); setT("qGu", `translate(${f1(n[0])} ${f1(n[1] - 46 * u)})`);
    const a = clamp((t - c.c4) / 1.3), b = clamp((t - c.c4 - 0.5) / 1.2), p = hp(H, 33, 66 + 78 * a * a), q = hp(H, 128, 62 + 60 * b * b); setT("qSw", `translate(${f1(p[0])} ${f1(p[1])})`); setO("qSx", b > 0 ? 1 : 0); setT("qSx", `translate(${f1(q[0])} ${f1(q[1])})`);
  }
  return { two, fcu, hcu, backHead };
};
