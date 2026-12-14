def ed(f, pairs):
    s = open(f, encoding='utf8').read()
    for a, b, *n in pairs:
        n = n[0] if n else 1
        assert s.count(a) == n, (f, s.count(a), a[:90])
        s = s.replace(a, b)
    open(f, 'w', encoding='utf8').write(s)
ed('build_parts/q1_look.js', [
 ('A: { x: 0, y: 0, w: 500, h: 880,', 'A: { x: 0, y: 0, w: 500, h: 880, oy: -62,'), ('E: { x: 0, y: 1808, w: 500, h: 880,', 'E: { x: 0, y: 1808, w: 500, h: 880, oy: -62,'), ('I: { x: 764, y: 2712, w: 500, h: 880,', 'I: { x: 764, y: 2712, w: 500, h: 880, oy: -62,'),
 ('H: { x: 120, y: 2712, w: 740, h: 880,', 'H: { x: 120, y: 2712, w: 740, h: 880, oy: -24,'),
])
ed('build_parts/q2_panels.js', [
 ('{ Z: 1300, html: svgAt(60, -420, 200, 200, kitClock(p)) }', '{ Z: 1060, html: svgAt(60, -420, 200, 200, kitClock(p)) }'),
 ('    s += ir(-340, -408, 330, 92, INK, 14) + txt(-175, -342, 52, K.yel, "KOD KEMALA");\n    s += ir(60', '    s += ir(60'),
 ('let s = rect(-900, -900, 1800, 1100, K.sky)', 'let s = rect(-900, -900, 1800, 1500, K.sky)'), ('let s = rect(-900, -900, 1800, 1100, K.pink)', 'let s = rect(-900, -900, 1800, 1500, K.pink)'),
 ('CD = { x: 40, y: 340, s: 0.96 }, CS = [{ x: 148, y: 352, s: 0.66 }, { x: 218, y: 360, s: 0.52 }, { x: 276, y: 366, s: 0.4 }], CM = { x: -188,', 'CD = { x: 36, y: 340, s: 0.96 }, CS = [{ x: 136, y: 352, s: 0.66 }, { x: 200, y: 362, s: 0.52 }, { x: 252, y: 370, s: 0.4 }], CM = { x: -166,'),
 ('DM = { x: -190,', 'DM = { x: -168,'),
 ('''${ip("M-24 0 H24 L28 62 H-28Z", "#D8B07A")}${il("M-12 0 q0 -20 12 -20 q12 0 12 20", 5)}${txt(0, 40, 17, INK, "BUREK")}''', '''${ip("M-38 0 H38 L43 78 H-43Z", "#D8B07A")}${il("M-15 0 q0 -24 15 -24 q15 0 15 24", 5)}${txt(0, 48, 21, INK, "BUREK")}'''),
 ('    s += ir(-250, -400, 500, 96, INK, 14) + txt(0, -332, 56, K.yel, "KOD KEMALA") + ir(-230', '    s += ir(-230'),
 ('ir(-352, -404, 270, 84, INK, 14) + txt(-217, -344, 42, K.yel, "KOD KEMALA")', 'ir(-330, -330, 250, 130, INK, 14) + txt(-205, -274, 44, K.yel, "KOD") + txt(-205, -224, 44, K.yel, "KEMALA")'),
])
ed('build_parts/q3_pose.js', [
 ('poseClock("Ack", 150, -318, 900 + (t - c.clk) / 60 + 2 * spring(t, c.clk, 40, 8));', 'poseClock("Ack", 150, -318, 900 - 300 * (inW(t, c.clk, c.clk + 0.8) ? 1 - E(c.clk + 0.12, c.clk + 0.74, t) : 0));   // five hours run by: 10:00 -> 15:00'),
 ('H2 = [MZ.x + 112, MZ.y - 300]', 'H2 = [MZ.x + 84, MZ.y - 338]'),
 ('[x - 74, 60 + y], sup), 0', '[x - 92, 52 + y], sup), 0'), ('[x + 78, 60 + y], sup), 1', '[x + 96, 52 + y], sup), 1'),
 (', pt ? { hr: L2([LAMP.hx - 26, LAMP.hy + 2], [SA.x + 112, 168], E(c.sjedi, c.sjedi + 0.12, t)), point: 1 } : { hr });', ', { hr, hl: pt ? L2([SA.x - 56, SA.y - 128], [SA.x - 64, SA.y - 150], E(c.sjedi, c.sjedi + 0.1, t)) : null });'),
 ('PN.A.x - 130, PN.A.y + 178', 'PN.A.x - 128, PN.A.y + 178 + PN.A.oy'), ('PN.I.x - 130, PN.I.y + 178', 'PN.I.x - 92, PN.I.y + 186 + PN.I.oy'), ('PN.E.x + 120, PN.E.y - 236', 'PN.E.x + 96, PN.E.y - 262 + PN.E.oy'),
])
ed('build_parts/q4_shot.js', [
 ('const at = (p, x, y, k, r = 0) => cam(PN[p].x + x, PN[p].y + y, k, r);', 'const at = (p, x, y, k, r = 0) => cam(PN[p].x + x, PN[p].y + y + (k > 2.6 ? PN[p].oy || 0 : 0), k, r);   // a push-in aims at the drawing, a wide shot at the frame'),
 ('a2: at("A", 128, -262, 4.1, 2.2), a2b: at("A", 130, -268, 4.5, 2.6)', 'a2: at("A", 150, -300, 4.7, 2.2), a2b: at("A", 150, -304, 5.3, 2.6)'),
 ('a1: at("A", 62, -8, 2.85, 0.6), a1b: at("A", 66, -10, 3.0, 0.4)', 'a1: at("A", 62, 6, 2.85, 0.6), a1b: at("A", 66, 4, 3.0, 0.4)'),
 ('c0: at("C", 20, 20, 1.78, 0.5), c1: at("C", 34, 60, 1.92, 0), d0: at("D", 0, -6, 1.78, -0.5), d1: at("D", 4, 0, 1.9, 0)', 'c0: at("C", 0, 16, 1.78, 0.5), c1: at("C", 14, 44, 1.88, 0), d0: at("D", 0, -6, 1.76, -0.5), d1: at("D", 0, 4, 1.84, 0)'),
 ('h0: at("H", 4, 0, 1.86, 0.5), h1: at("H", 8, 20, 2.1, 0)', 'h0: at("H", 4, 0, 2.02, 0.5), h1: at("H", 8, 10, 2.2, 0)'),
 ('i1: at("I", 140, -250, 3.6, 2)', 'i1: at("I", 150, -304, 4.6, 2)'), ('i3: at("I", 78, 6, 2.5, 0), i3b: at("I", 88, 6, 3.1, 0), i4: at("I", 88, 8, 3.3, 0)', 'i3: at("I", 8, 2, 2.34, 0), i3b: at("I", 22, -4, 2.5, 0), i4: at("I", 92, 6, 3.4, 0)'),
 ('[c.lookUs, c.page, SH.i3b, SH.i4]', '[c.lookUs, c.page, SH.i4, SH.i4, "push", 0.26]'),
 ('ly = C0.y - P.y, flat', 'ly = C0.y - P.y - (P.oy || 0), Oy = Y + k0 * (P.oy || 0), flat'), ('ty = Y + (960 + kl * (0 - ly) - Y) * qx', 'ty = Oy + (960 - kl * ly - Oy) * qx'),
 ('y: PN[p].y + y });', 'y: PN[p].y + (PN[p].oy || 0) + y });'),
 ('b: c.mstop + 0.5, lines: ["Skini kapu."]', 'b: c.mstop + 0.2, lines: ["Skini kapu."]'),
 ('{ who: "Fm", a: LS("m5") - 0.05, b: c.pE2 + 0.02, lines: ["Nisam došao", "na red."], at: c.shutF }', '{ who: "up", a: LS("m5") - 0.05, b: c.pE2 + 0.02, lines: ["Nisam došao", "na red."], Tp: 206 }'),
 ('at: LE("s8"), bot: 400 }', 'at: LE("s8") }'), ('at: LE("s9"), bot: 400 }', 'at: LE("s9"), bot: 420 }'),
 ('{ who: "up", a: LS("s2") - 0.04, b: c.pB + 0.06, lines: ["Pet sati?!"], Tp: 1330 }', '{ who: "up", a: LS("s2") - 0.04, b: c.pB + 0.06, lines: ["Pet sati?!"], Tp: 1370 }'),
])
ed('config.js', [
 ('{ id: "m2", who: "mirza", gap: 0.5', '{ id: "m2", who: "mirza", gap: 0.62'), ('{ id: "m4", who: "mirza", gap: 0.5', '{ id: "m4", who: "mirza", gap: 0.72'),
 ('c.logoUp = c.page + 0.66;', 'c.logoUp = c.page + 1.0;'),
])
