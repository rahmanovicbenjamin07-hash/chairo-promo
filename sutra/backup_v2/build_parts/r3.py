# one-off round 3: the last joke adds up, no ribbons on the car (already applied, do not run again)
def ed(f, reps):
    s = open(f, encoding='utf8').read()
    for a, b in reps:
        assert s.count(a) == 1, (f, s.count(a), a[:90]); s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='\n').write(s)
ed('config.js', [
 ('{ id: "z6", who: "zena", gap: 0.5, say: "I sad ćemo još red čekati" }', '{ id: "z9", who: "zena", gap: 0.46, say: "Tebi je sve sutra" },\n    { id: "z6", who: "zena", gap: 0.16, say: "I sad ćemo još red čekati" }'),
 ('{ id: "h8", who: "muz", gap: 1.35, say: "Pa šta ja govorim cijelu sedmicu" },\n    { id: "h9", who: "muz", gap: 0.3, say: "Sutra" }', '{ id: "h8", who: "muz", gap: 1.35, say: "Eto" },\n    { id: "h9", who: "muz", gap: 0.28, say: "I njima je sve sutra" }'),
 ('c.now = L.s("z6") - 0.2;', 'c.now = L.s("z9") - 0.2;'), ('c.phIn = L.w("h6", "Zakazao") - 0.1;', 'c.phIn = L.w("h6", "preko") - 0.1;'),
 ('c.fin = L.e("h8") + 0.04;', 'c.fin = L.s("h9") + 0.5;'), ('c.logoUp = L.e("h9") + 0.7;', 'c.logoUp = L.e("h9") + 0.8;'),
])
s = open('build_parts/s1_sets.js', encoding='utf8').read()
i = s.index("    /* the guests' white ribbons"); j = s.index('    return s;\n', i); s = s[:i] + s[j:]
open('build_parts/s1_sets.js', 'w', encoding='utf8', newline='\n').write(s)
ed('build_parts/s2_pose.js', [('setA("bow", "opacity", d ? 0 : 1); ', ''), ('["z1", "z2", "z3", "z4", "z5", "z6", "z7", "z8"]', '["z1", "z2", "z3", "z4", "z5", "z6", "z7", "z8", "z9"]'),
 ('(said(t, "z2") || said(t, "z3"))', '(said(t, "z2") || said(t, "z3") || said(t, "z9"))')])
ed('build_parts/s3_shot.js', [
 ('    { who: "w", dn: 1, bot: 600, a: LS("z6") - 0.05', '    { who: "w", dn: 1, bot: 600, a: LS("z9") - 0.05, b: LS("z6") - 0.06, lines: ["Tebi je sve sutra!"] },\n    { who: "w", dn: 1, bot: 600, a: LS("z6") - 0.05'),
 ('b: c.phIn + 0.04, lines: ["Nećemo."] },', 'b: wT("h6", "Zakazao") - 0.08, lines: ["Nećemo."] },\n    { who: "h", dn: 1, bot: 530, a: wT("h6", "Zakazao") - 0.08, b: c.phIn + 0.04, lines: ["Zakazao sam", "jutros."] },'),
 ('b: c.fin, lines: ["Pa šta ja govorim", "cijelu sedmicu?"] },', 'b: LS("h9") - 0.06, lines: ["Eto."] },'),
 ('{ who: "h", dn: 1, bot: 600, a: LS("h9") - 0.06, b: c.logoUp - 0.04, lines: ["Sutra."] }', '{ who: "h", dn: 1, bot: 560, a: LS("h9") - 0.06, b: c.logoUp - 0.04, lines: ["I njima je", "sve sutra."] }'),
])
