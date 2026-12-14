import re
def ed(f, pairs):
    s = open(f, encoding='utf8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:80])
        s = s.replace(a, b)
    open(f, 'w', encoding='utf8').write(s)
ed('lib/people2d.js', [('<circle cx="120" cy="134" r="22"/></g>`,', '<circle cx="120" cy="134" r="22"/><ellipse cx="80" cy="118" rx="66" ry="34"/></g>`,')])
H = 'build_parts/p1_home.js'
ed(H, [
 ('rect(-23, -46, 46, 92, wp, 8)', '`<rect id="${id}w" x="-23" y="-46" width="46" height="92" rx="8" fill="${wp}"/>`'),
 ('''  const homeDoor = () => rect(320, 10, 250, 600, HW.trim, 4) + rect(344, 34, 202, 576, "#5C8C7C", 4) + rect(368, 62, 154, 210, "#6FA291", 8) + rect(368, 306, 154, 250, "#6FA291", 8) + circ(366, 290, 11, GOLD) + circ(445, 150, 8, GOLD);''',
  '''  const homeDoor = () => rect(320, 10, 250, 600, HW.trim, 4) + rect(344, 34, 202, 576, "#B98B6E") + rect(344, 520, 202, 90, "#8A5A3B") + rect(404, 120, 82, 110, "#D8C2A0", 4);
  const homeLeaf = () => `<g id="leafH"><g transform="translate(-546 0)">${rect(344, 34, 202, 576, "#5C8C7C", 4)}${rect(368, 62, 154, 210, "#6FA291", 8)}${rect(368, 306, 154, 250, "#6FA291", 8)}${circ(366, 290, 11, GOLD)}${circ(445, 150, 8, GOLD)}</g></g>`;'''),
 ('{ Z: 1000, html: P2.el("hd", LOOK.denis, HDX, GY) + P2.el("hd2", LOOK.maja2, HDX, GY) },',
  '{ Z: 1000, zf: (t) => lerp(1000, 1235, leaveK(t)), html: P2.el("hd", LOOK.denis, HDX, GY) + P2.el("hd2", LOOK.maja2, HDX, GY) },\n      { Z: 1250, html: svgAt(300, 0, 300, 640, homeLeaf()) },'),
 ('  function homeSet() {', '  /* Denis walks to the door and out of it */\n  const leaveK = (t) => (t >= c.home2 ? 0 : E(c.leave + 0.04, c.leave + 0.66, t, lin));\n  function homeSet() {'),
 ('translate(-4 470) scale(.5)', 'translate(4 474) scale(.34)'),
 ('path("M-32 452 H24 L18 504 H-26Z", "#7FB4C4")}${rect(-34, 446, 60, 10, "#9CCBD6", 4)}', 'path("M-20 466 H28 L22 506 H-14Z", "#7FB4C4")}${rect(-23, 460, 54, 9, "#9CCBD6", 4)}'),
])
P = 'build_parts/p4_pose.js'
ed(P, [
 ('''const Hr = L2(L2([PHX, PHY + wob], [MX + 112, 626], kH), [MX + 40, 470], away), off = kH > 0.4 || away > 0.6 ? 0 : 1;''',
  '''/* he snatches his phone back on the way out */
    const sn = two ? 0 : E(c.leave - 0.34, c.leave - 0.14, t), pull = two ? 0 : E(c.leave - 0.1, c.leave + 0.05, t), tk = !two && t >= c.leave - 0.14;
    const Hr = L2(L2([PHX, PHY + wob], [MX + 112, 626], kH), [MX + 52, 500], tk ? E(c.leave, c.leave + 0.25, t) : 0), PHh = L2([PHX, PHY + wob], [HDX - 34, 400], pull), off = kH > 0.4 || pull >= 1 ? 0 : 1, HP = tk ? PHh : Hr;'''),
 (', away = !two && t >= c.slam ? E(c.slam, c.slam + 0.3, t) : 0;', ';'),
 ('setA("mph", "transform", `translate(${f1(Hr[0] + 2)} ${f1(Hr[1] - 24)}) rotate(6)`); setA("mphF", "transform", `translate(${f1(Hr[0] + 20)} ${f1(Hr[1] - 8)})`);',
  'setA("mph", "transform", `translate(${f1(HP[0] + 2)} ${f1(HP[1] - 24)}) rotate(6)`); setA("mphF", "transform", `translate(${f1(HP[0] + 20)} ${f1(HP[1] - 8)})`); setA("mphw", "fill", two ? "#C8573B" : "#2B3F63");'),
 ('''const k = E(c.leave, c.leave + 0.62, t, ei), w = k > 0 && k < 1 ? Math.sin((t - c.leave) * 22) : 0; bx = 420 * k; b.x = bx; b.legL = 20 * w; b.legR = -20 * w; if (k > 0) { b.bob = 8 * Math.abs(w); b.look = 7; b.faceX = 6; b.mood = "fear"; } }''',
  '''const k = leaveK(t), w = k > 0 && k < 1 ? Math.sin((t - c.leave) * 22) : 0; b.x = 333 * k; b.legL = 20 * w; b.legR = -20 * w; if (k > 0) { b.bob = 8 * Math.abs(w); b.look = k < 0.8 ? 7 : -7; b.faceX = k < 0.8 ? 6 : -5; b.mood = "grin"; b.noL = b.noR = 0; b.armL = 22 * w; b.armR = 22 * w; } }'''),
 ('let bx = 0;', 'const bx = 0;'),
 ('const gone = !two && t >= c.slam - 0.1; if (gone) b.on = false;', 'const out = !two && t >= c.slam, gone = !two && leaveK(t) > 0; if (out) b.on = false;\n    { const op = two ? 0 : E(c.leave + 0.14, c.leave + 0.32, t) * (1 - E(c.slam - 0.16, c.slam, t, ei)); setA("leafH", "transform", `translate(546 0) scale(${lerp(1, 0.12, op).toFixed(3)} 1)`); }'),
 ('PB = [HDX + bx + 78, 330 +', 'PB = [HDX + bx + 80, 352 +'),
 ('drawArm(`${R}L`, C1, [HDX + bx - 30, 398 - (b.bob || 0)], 0, { need: 130, off: gone });', 'drawArm(`${R}L`, C1, two || t < c.leave - 0.4 ? [HDX - 30, 398 - (b.bob || 0)] : L2(L2([HDX - 30, 398], [PHX + 10, PHY + 2], sn), [HDX - 34, 400], pull), 0, { need: 130, off: gone });'),
 ('${f1(PB[0] - 16 - 52 * eo(u) - (i % 3) * 12 * u)} ${f1(PB[1] - 52 + (i - 2.5) * 15 * u - 10 * u)}', '${f1(PB[0] - 14 - 34 * eo(u) - (i % 3) * 8 * u)} ${f1(PB[1] - 46 + (i - 2.5) * 12 * u + 14 * u)}'),
 ('''      P2.pose(byId("dB"), q); P2.pose(byId("dBin"), q);''', '''      P2.pose(byId("dB"), q); P2.pose(byId("dBin"), q);
      for (const id of ["bqA", "bqB"]) setA(id, "transform", `translate(${f1(DRS.x + DRS.w / 2 + 64 * q.s)} ${f1(606 + (-150 - 10 * k) * q.s - q.bob)}) rotate(${f1(10 + 3 * w)}) scale(${(0.5 * q.s).toFixed(3)})`);
      /* she waits twenty minutes: the clock over the window runs */
      poseClock("fc", FCL.x, FCL.y, 1080 + 20 * E(c.shut, c.boil - 0.12, t, e3));'''),
 ('hr = lerp(hr, 8, k);', 'hr = lerp(hr, -34, k);'), ('hr = lerp(8, -62, k)', 'hr = lerp(-34, -62, k)'),
 ('poseClock("sc", 10, -250, 1083);', 'poseClock("sc", 10, -250, 1100 + (t - c.burst) / 60);\n    { const q = E(c.ann + 0.12, c.ann + 0.46, t, e3), ct = -Math.cos(Math.PI * q); setA("tagT", "transform", `scale(${Math.max(0.04, Math.abs(ct)).toFixed(3)} 1)`); setA("tagW", "opacity", ct > 0 ? 1 : 0); }'),
])

ed('build_parts/p2_street.js', [
 ('WIN = { x: XC - 330, w: 350, y: 110, h: 270 };', 'WIN = { x: XC - 330, w: 350, y: 110, h: 270 }, FCL = { x: XC - 155, y: 14 };'),
 ("""s += rect(XC - 260, -76, 540, 116, INK, 18) + rect(XC - 250, -66, 520, 96, "none", 12, `stroke="${GOLD}" stroke-width="4"`) + txt(XC + 10, 5, 70, GOLD, "KOD MIRELE", 'letter-spacing="2"');""",
  """s += rect(XC + 54, -128, 266, 176, INK, 18) + rect(XC + 64, -118, 246, 156, "none", 12, `stroke="${GOLD}" stroke-width="4"`) + txt(XC + 187, -52, 56, GOLD, "KOD") + txt(XC + 187, 14, 56, GOLD, "MIRELE", 'letter-spacing="1"') + clockG("fc", FCL.x, FCL.y, 50);"""),
 ('(by > 60 && bx > WIN.x - 110 && bx < x + w + 60)', '(by > 60 && bx > WIN.x - 110 && bx < x + w + 60) || (by > -200 && bx > XC - 290 && bx < XC + 340)'),
 ("""P2.el("dBin", LOOK.denis, DRS.x + DRS.w / 2, 606, 1)""", """P2.el("dBin", LOOK.denis, DRS.x + DRS.w / 2, 606, 1) + svgAt(DRS.x - 100, 0, 500, 700, `<g id="bqB">${bouquet()}</g>`)"""),
 ("""P2.el("dB", LOOK.denis, DRS.x + DRS.w / 2, 606, 1)""", """P2.el("dB", LOOK.denis, DRS.x + DRS.w / 2, 606, 1) + svgAt(DRS.x - 100, 0, 500, 700, `<g id="bqA">${bouquet()}</g>`)"""),
])
S = 'build_parts/p3_shop.js'
ed(S, [
 ("""${rect(-48, -28, 96, 56, "#FFFDF6", 6, 'stroke="#C8343B" stroke-width="2.5"')}${txt(0, -4, 19, INK, "ZA MAJU")}${txt(0, 17, 17, "#C8343B", "5 godina")}""",
  """<g id="tagT">${rect(-48, -28, 96, 56, "#FFFDF6", 6, 'stroke="#C8343B" stroke-width="2.5"')}<g id="tagW">${txt(0, -4, 19, INK, "ZA MAJU")}${txt(0, 17, 17, "#C8343B", "5 godina")}</g></g>"""),
])
ed('build_parts/p5_shot.js', [
 ('sB: cam(XB - 10, 250, 1.72), sBb: cam(XB, 252, 1.8)', 'sB: cam(XB + 14, 250, 1.66), sBb: cam(XB + 22, 252, 1.74)'),
 ('sC: cam(XC + 60, 270, 2.0, 0, 1200), sCb: cam(XC + 70, 276, 2.1, 0, 1200), sW: cam(XC - 154, 452, 2.2)', 'sC: cam(XC + 130, 250, 1.95, 0, 1200), sCb: cam(XC + 136, 254, 2.05, 0, 1200), sW: cam(XC - 40, 440, 2.15)'),
 ('kl: cam(26, 298, 2.3), klb: cam(40, 298, 2.4)', 'kl: cam(84, 300, 1.84), klb: cam(104, 300, 1.84), km: cam(-60, 296, 2.3), kmb: cam(-66, 296, 2.42)'),
 ('else if (t < c.card) C0 = W(SH.kpb, mixC(SH.kl, SH.klb, sm(c.phDown, c.card, t)), c.phDown, 0.24);', 'else if (t < c.slam + 0.06) C0 = W(SH.kpb, mixC(SH.kl, SH.klb, sm(c.phDown, c.slam, t)), c.phDown, 0.24);\n      else if (t < c.card) C0 = W(SH.klb, mixC(SH.km, SH.kmb, sm(c.slam, c.card, t)), c.slam + 0.06, 0.24);'),
 ('C0 = W(SH.klb, mixC(SH.card', 'C0 = W(SH.kmb, mixC(SH.card'),
 ('r3: cam(18, 226, 2.2), r3b: cam(16, 224, 2.36)', 'r3: cam(-58, 236, 1.94), r3b: cam(-54, 230, 2.08)'),
 ('    for (const L of set.L) {', '    if (sh.s === "street") { const q = byId("mj").parentNode, v = t >= c.stall && t < c.door ? "polygon(-9000px -9000px, 9000px -9000px, 9000px 612px, -9000px 612px)" : "none"; if (q.__cp !== v) { q.style.clipPath = v; q.__cp = v; } }\n    for (const L of set.L) {'),
])
