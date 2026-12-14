# one-off round 4 (already applied, do not run again): the photo marks the new day, a clearer last line, the boy in front, hands on hips, a light dog
def ed(f, reps):
    s = open(f, encoding='utf8').read()
    for a, b in reps:
        assert s.count(a) == 1, (f, s.count(a), a[:90]); s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='\n').write(s)
ed('config.js', [
 ('say: "Ni telefon te ne poznaje"', 'say: "Ni telefon te ne prepoznaje"'), ('say: "A meni"', 'say: "A kad je meni"'),
 ('{ id: "z5", who: "zena", gap: 1.5,', '{ id: "z5", who: "zena", gap: 1.3,'), ('{ id: "h5", who: "muz", gap: 1.5,', '{ id: "h5", who: "muz", gap: 1.35,'), ('{ id: "h6", who: "muz", gap: 1.2,', '{ id: "h6", who: "muz", gap: 1.95,'),
 ('c.day2 = L.s("h6") - 0.5;                          // another day, the other way round', 'c.day2 = L.s("h6") - 1.45; c.swap = c.day2 + 0.42;  // the family photo: the old one changes into a new one\n    c.knock2 = L.s("h6") - 0.5;                        // another day, the other way round'),
 ('c.slam = c.him3 + 1.15;', 'c.slam = c.him3 + 1.6;'), ('c.logoUp = c.slam + 0.6;', 'c.logoUp = c.slam + 0.9;'),
 ('["day2", "thud.wav", 0.24, 0.18, 0.0, 0.2], ["day2", "thud.wav", 0.38, 0.18, 0.0, 0.3],', '["swap", "pop.mp3", 0.0, 0.14, 0.0], ["knock2", "thud.wav", 0.24, 0.18, 0.0, 0.2], ["knock2", "thud.wav", 0.38, 0.18, 0.0, 0.3],'),
])
s = open('build_parts/y1_sets.js', encoding='utf8').read()
assert s.count('XK = 256') == 1; s = s.replace('XK = 256', 'XK = 240')
i = s.index('      { Z: 1010, html: P2.el("kd"'); j = s.index('\n', i) + 1; kid = s[i:j]; s = s[:i] + s[j:]
k = s.index('      { Z: 985, html: svgAt(-60, -2500, 120, 3400, slab()'); s = s[:k] + kid.replace('Z: 1010', 'Z: 988') + s[k:]
a = s.index('  const dog = (id)'); b = s.index('\n', a); d = s[a:b]
d = d.replace('"#D9A066"', '"#F6EEDF"').replace('"#C98A4E"', '"#D9CBB4"').replace('"#F2DCBB"', '"#FFFFFF"'); s = s[:a] + d + s[b:]
open('build_parts/y1_sets.js', 'w', encoding='utf8', newline='\n').write(s)
ed('build_parts/y2_pose.js', [
 ('setA("wpA", "opacity", d2 ? 0 : 1); setA("wpB", "opacity", d2 ? 1 : 0);', 'const nw = t >= c.swap; setA("wpA", "opacity", nw ? 0 : 1); setA("wpB", "opacity", nw ? 1 : 0);'),
 ('x: lerp(0, -196, go), noL', 'x: (t >= c.test && t < c.it) || (t >= c.test2 && t < c.it2) ? 170 : lerp(0, -180, go), noL'),
 ('cr ? [XI - 58, 484] : t >= c.open', 'cr ? [XI - 60, 490] : t >= c.open'), ('cr ? [XI + 22, 333] : t >= c.open', 'cr ? [XI + 60, 490] : t >= c.open'),
 ('cr ? [XI + 22, 333] : [XI + 60, 490]', '[XI + 60, 490]'), ('t < c.day2 + 0.6 ?', 't < c.knock2 + 0.6 ?'),
 ('E(c.slam - 0.8, c.slam - 0.55, t)', 'E(c.slam - 0.95, c.slam - 0.68, t)'),
])
ed('build_parts/y3_shot.js', [
 ('    if (t < c.peep2) return full("hall", slide(jolt(drift(M(t, SH.b0, SH.b0b, c.day2, c.peep2), t, 0.3), t, c.day2 + 0.26, 0.8), c.day2));',
  '    if (t < c.knock2) return full("hall", slide(drift(M(t, SH.ph, SH.phb, c.day2, c.knock2), t, 0.2), c.day2));\n    if (t < c.peep2) return full("hall", jolt(drift(W(t, SH.phb, M(t, SH.b0, SH.b0b, c.knock2, c.peep2), c.knock2, 0.3), t, 0.3), t, c.knock2 + 0.26, 0.8));'),
 ('kd: () => ({ s: "hall", x: XK - 196 })', 'kd: () => ({ s: "hall", x: XK - 180 })'),
 ('"ne poznaje."', '"ne prepoznaje."'), ('lines: ["A meni?"]', 'lines: ["A kad je meni?"]'),
])
