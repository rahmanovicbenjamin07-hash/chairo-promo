/* episodes/sata-door.js: door = the front door: Haris opens, Dino in uniform with the umbrella; rev = the father's face, close, one eye twitching. DOOR(W, M) */
window.DOOR = function (W, M) {
  const { c, LINES, LS, LE, E, eo, lerp, clamp, inW, f1, rect, circ, ell, path, setT, setO, setA, SET, byId } = W, { man, armsOf, show, A, sv, lay, box, bp, hp, g, sm3, DRVF, CUR, OTT, NAVY, busI, GR, GRD, GRL, OR, ORD, body, stand, seat, say, mix, spr, umbF, put, off, dropP, heapG, D2R } = M, sin = Math.sin, cos = Math.cos;
  /* ================= the front door ================= */
  const HP = [252, 1096, 2.16], DP = [806, 1090, 2.14], X0 = 548, X1 = 1052, Y0 = 560, Y1 = 1690;
  const DRVW = { ...DRVF, faceAdd: [[36, 74, 0.9], [118, 80, 1], [110, 140, 0.8]].map((q) => dropP(...q)).join("") };
  const out = () => `<clipPath id="oC"><rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}"/></clipPath><g clip-path="url(#oC)">` + rect(X0, Y0, 520, 700, "#3B4E63") + rect(X0, 1180, 520, 520, "#454D57") + rect(X0, 1170, 520, 16, "#8C959B") + rect(560, 640, 90, 540, "#2F4054") + [0, 1, 2].map((i) => rect(580, 680 + i * 110, 34, 50, i % 2 ? "#F6CF7E" : "#46607A", 4)).join("")
    /* the bus that waits for him */
    + `<path d="M600 720 H1012 Q1040 722 1044 750 V1150 Q1044 1176 1020 1176 H600Z" fill="#F1E7D0"/>` + rect(600, 960, 444, 200, "#3C8A68") + rect(600, 1150, 444, 30, "#2A3038") + [620, 726, 832].map((x) => rect(x, 780, 92, 140, "#34475A", 10) + rect(x + 6, 786, 80, 128, "#F3D592", 7)).join("") + rect(938, 780, 90, 330, "#2A3038", 8) + rect(946, 788, 74, 314, "#F3D592", 5) + circ(690, 1176, 52, "#20262D") + circ(690, 1176, 24, "#B9C0C6") + ell(820, 1260, 230, 22, "rgba(243,213,146,.22)")
    + g("oR", [0, 1].map((k) => Array.from({ length: 34 }, (_, i) => { const x = X0 - 40 + ((i * 97) % 620), y = Y0 + ((i * 211) % 1130) - k * 1130; return `<path d="M${x} ${y} l-13 66" stroke="#E4F1F8" stroke-width="5" stroke-linecap="round" opacity=".6"/>`; }).join("")).join("")) + "</g>";
  const hall = () => rect(-900, -900, 3000, 2100, "#D9A066") + Array.from({ length: 24 }, (_, i) => rect(-900 + i * 124, -900, 50, 2100, "rgba(255,255,255,.06)")).join("") + rect(-900, 1200, 3000, 490, "#F3EBDB") + rect(-900, 1190, 3000, 22, "#D8CBB2") + rect(-900, 1660, 3000, 30, "#D8CBB2") + rect(-900, 1690, 3000, 900, "#A8703F") + [0, 1, 2].map((i) => rect(-900, 1740 + i * 74, 3000, 4, "rgba(70,35,10,.32)")).join("")
    + rect(X0 - 40, Y0 - 40, X1 - X0 + 80, Y1 - Y0 + 40, "#F3EBDB", 8) + rect(X0 - 40, Y0 - 40, X1 - X0 + 80, 14, "#D8CBB2", 6);
  const leaf = () => g("oL", rect(X0, Y0, X1 - X0, Y1 - Y0, "#2F6B57", 4) + rect(X0 + 56, Y0 + 60, X1 - X0 - 112, 420, "none", 8, 'stroke="#23533F" stroke-width="10"') + rect(X0 + 56, Y0 + 560, X1 - X0 - 112, 480, "none", 8, 'stroke="#23533F" stroke-width="10"') + circ(X1 - 42, Y0 + 540, 20, "#E7C266")) + g("oS", rect(X0, Y0, X1 - X0, Y1 - Y0, "#0E1F18"), 'opacity="0"');
  SET.door = () => [lay(sv(hall() + out())), ...man("oD", DRVW, ["fist", "rest"], ["fist", "point", "rest"], umbF("oU")), lay(sv(leaf() + ell(HP[0], HP[1] + 326 * HP[2], 170, 20, "rgba(60,30,10,.25)"))), ...man("oH", M.HARK || M.HARF, ["rest", "open"], ["rest", "open", "fist"])];
  function door(t) {
    if (t < c.c6 - 0.1 || t > c.c8 + 0.1) return; const op = E(c.open6, c.open6 + 0.26, t, eo) + spr(t, c.open6 + 0.22, 0.04, 20, 7), sx = 1 - 0.9 * op, T = `translate(${X0} 1125) scale(${sx.toFixed(3)} ${(1 + 0.05 * op).toFixed(3)}) translate(${-X0} -1125)`; setT("oL", T); setT("oS", T); setO("oS", 0.24 * op); { const r = (t * 2100) % 1130; setT("oR", `translate(${f1(-r * 0.2)} ${f1(r)})`); }
    const sk = E(c.see, c.see + 0.1, t, eo), rc = spr(t, c.see + 0.02, 1, 18, 6);
    const D = body(t, 3.4, { X: DP[0] + 18 * rc, Y: DP[1], s: DP[2], look: -3, lookY: 9, turn: -0.06, head: 5, mood: "warm" }, [[LS("d3") + 0.55, 0.14, { lookY: 7, look: -6, turn: -0.2, head: 2 }], [c.see - 0.12, 0.12, { lookY: 0, look: -9, turn: -0.36, head: 0 }], [c.see, 0.07, { mood: "shockO", headY: -10, head: -5 }, eo], [LS("d4") - 0.04, 0.1, { mood: "shout", headY: 4, head: 6, lean: -4 }, eo], [LE("d4") + 0.1, 0.16, { mood: "angry", headY: 2, head: 3 }]]);
    D.on = t > c.open6 - 0.05; say(D, t, "d3", "d4"); stand(D); show("oD", D); const pt = E(LS("d4") - 0.08, LS("d4") + 0.06, t, eo), ux = lerp(716, 700, sk), uy = 1330 + 5 * sin(t * 6) * (1 - sk);
    if (D.on) put("oU", ux, uy, 10 - 6 * sk + 5 * rc, 1.12); else off("oU"); A("oD", D, 0, [ux - 2, uy + 20], { h: "fist", abs: 6, el: [-0.5, 1], len: 0.84 }); A("oD", D, 1, mix([ux + 40, uy + 96], [676, 1216], pt), { h: pt > 0.4 ? "point" : "rest", abs: pt > 0.4 ? -86 : 262, el: [1, 0.7], len: 1.16 });
    const H = body(t, 0.9, { X: HP[0] - 16 * rc, Y: HP[1], s: HP[2], look: 8, lookY: 0, turn: 0.32, head: 3, mood: "joy" }, [[c.open6 + 0.22, 0.2, { lookY: 7, mood: "glad", head: 0 }], [LS("d3") + 0.5, 0.2, { lookY: 0, look: 9, mood: "caught", turn: 0.38 }], [c.see, 0.08, { mood: "shockO", headY: -9, head: -7 }, eo], [LE("d4") - 0.05, 0.12, { mood: "ouch", headY: 2, look: 0, lookY: 0, turn: 0 }], [LE("d4") + 0.4, 0.3, { mood: "sweaty", look: -9, lookY: -2, turn: -0.32, head: -4 }, sm3]]);   /* he feels it in his neck */
    stand(H); show("oH", H); const hd = 1 - E(c.open6 + 0.3, c.open6 + 0.5, t, sm3), kx = X0 + (X1 - 42 - X0) * sx; A("oH", H, 1, mix(bp(H, lerp(148, 176, sk), lerp(294, 214, sk)), [Math.min(kx, 520), 1290], hd * (t > c.open6 - 0.2 ? 1 : 1)), { h: sk > 0.5 ? "open" : hd > 0.5 ? "fist" : "rest", abs: sk > 0.5 ? 34 : hd > 0.5 ? 80 : 172, el: [1, 0.7], len: 1.14 });
    A("oH", H, 0, bp(H, lerp(12, -16, sk), lerp(294, 214, sk)), { h: sk > 0.5 ? "open" : "rest", abs: sk > 0.5 ? -34 : 188, m: sk > 0.5 ? 1 : 0, el: [-1, 0.7] });
  }

  /* ================= rev: the father at the table, close, face to us; nothing moves in his face but one eye ================= */
  const FX = 540, FS = 3.9, FY0 = 1110 + 8 * FS;   /* the middle of his head = 1110 */
  SET.rev = () => [lay(sv(M.wallT(1330))), ...man("rF", OTT, ["rest"], ["rest"])];
  /* the twitch: short uneven jerks, 0 = open, 1 = pinched; they come faster towards the end (story seconds after c.twi) */
  const JERK = [[0.06, 0.6], [0.36, 0.85], [0.47, 1], [0.8, 0.8], [0.9, 1], [1.2, 1], [1.3, 0.8], [1.41, 1], [1.62, 0.9], [1.72, 1], [1.82, 1]], twitch = (u) => JERK.reduce((m, [a, k]) => { const v = (u - a) / 0.05; return Math.max(m, v < -1 || v > 1.5 ? 0 : k * (v < 0 ? 1 + v : 1 - v / 1.5)); }, 0);
  function rev(t) {
    if (t < c.split - 0.1 || t > c.c8 + 0.1) return; const tw = twitch(t - c.twi), up = clamp((t - c.split) / (c.c8 - c.split));
    const F = body(t, 1.2, { X: FX, Y: FY0, s: FS, look: 0, lookY: 0, turn: 0, head: 0, mood: "twitch" }); F.blink = 0; F.head = 1.4 * tw; F.headX = 0.5 * up * sin(t * 47); F.flush = 0.36 * up * up; seat(F); show("rF", F);
    A("rF", F, 0, bp(F, 8, 330), { h: "rest", abs: 180, m: 1 }); A("rF", F, 1, bp(F, 152, 330), { h: "rest", abs: 180 });
    setT("tLu", `translate(0 ${f1(2 + 11.5 * tw)})`); setT("tLl", `translate(0 ${f1(-9 * tw)})`); setT("tB0", `translate(0 ${f1(0.8 * tw)})`); setT("tB1", `translate(0 ${f1(6 * tw)}) rotate(${f1(8 * tw)} 100 89)`); setT("tGl", `translate(${f1(0.6 * tw)} ${f1(-1.6 * tw)}) rotate(${f1(-1.6 * tw)} 80 106)`);
  }
  return { door, rev };
};
