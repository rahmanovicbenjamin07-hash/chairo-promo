import re
def ed(f, pairs):
    s = open(f, encoding='utf8').read()
    for a, b, *n in pairs:
        n = n[0] if n else 1
        assert s.count(a) == n, (f, s.count(a), a[:80])
        s = s.replace(a, b)
    open(f, 'w', encoding='utf8').write(s)
ed('build_parts/p2_street.js', [
 ('const majZ = (t) => (t < c.stall ? 1300 : t < c.door ? 1040 : 1000);', '/* the people change place in the middle of the whip, never while we look at them */\n  const ST = c.stall + 0.16, DO = c.door + 0.15;\n  const majZ = (t) => (t < ST ? 1160 : t < DO ? 1040 : 1000);'),
 ('on: (t) => t >= c.stall && t < c.door + 0.3 }', 'on: (t) => t >= c.stall && t < c.door + 0.3 }'),
 ('{ Z: 1290, html: svgAt(-500, -800, 1200, 1500, treeG()) }', '{ Z: 1150, html: svgAt(-500, -800, 1200, 1500, treeG()) }'),
 ('on: (t) => t >= c.street && t < c.door }', 'on: (t) => t >= c.street && t < DO }'),
 ('on: (t) => t >= c.door && t < c.in + 0.3 }', 'on: (t) => t >= c.door && t < c.in + 0.3 }'),
])
ed('build_parts/p4_pose.js', [
 ('const st = t < c.stall ? "A" : t < c.door ? "B" : "C";', 'const st = t < ST ? "A" : t < DO ? "B" : "C";'),
 ('setA("shShe", "opacity", t >= c.shadow - 0.4 ? 1 : 0);', 'setA("shShe", "opacity", t >= c.shut ? 1 : 0);'),
])
ed('build_parts/p5_shot.js', [
 ('v = t >= c.stall && t < c.door ?', 'v = t >= ST && t < DO ?'),
 ('    { who: "mi", a: LS("r3") - 0.05', '    { who: "mj", a: LS("m12") - 0.05, b: c.wise - 0.02, lines: ["Danas?!"], at: LS("m12") + 0.3, bot: 330 },\n    { who: "mi", a: LS("r3") - 0.05'),
])
ed('config.js', [
 ('    { id: "r3", who: "mirela", gap: 1.15', '    { id: "m12", who: "maja", gap: 0.5, say: "Danas" },\n    { id: "r3", who: "mirela", gap: 0.62'),
 ('c.forgot = L.e("d5") + 0.3;', 'c.forgot = L.s("m12") - 0.2;'),
])
