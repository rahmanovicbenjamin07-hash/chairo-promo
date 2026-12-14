# one-off round 6: the second round starts faster, his last face stays longer (already applied, do not run again)
def ed(f, reps):
    s = open(f, encoding='utf8').read()
    for a, b in reps:
        assert s.count(a) == 1, (f, s.count(a), a[:90]); s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='\n').write(s)
ed('config.js', [
 ('    { id: "z9", who: "zena", gap: 0.14, say: "Ja" },\n    { id: "h7", who: "muz", gap: 0.16, say: "Ko ja" },\n', ''),
 ('{ id: "h8", who: "muz", gap: 0.5,', '{ id: "h8", who: "muz", gap: 0.4,'), ('{ id: "h9", who: "muz", gap: 0.42,', '{ id: "h9", who: "muz", gap: 0.34,'),
 ('c.slam = c.him3 + 1.6;', 'c.slam = c.him3 + 1.95;'),
])
ed('build_parts/y3_shot.js', [
 ('a: LS("h6") - 0.05, b: LS("z9") - 0.04, lines: ["Ko je?"] },\n    { who: "out", dn: 1, bot: 590, a: LS("z9") - 0.04, b: LS("h7") - 0.05, lines: ["Ja."] },\n    { who: "in", dn: 1, bot: 590, a: LS("h7") - 0.05, b: LS("z10") - 0.05, lines: ["Ko ja?"] },', 'a: LS("h6") - 0.05, b: LS("z10") - 0.05, lines: ["Ko je?"] },'),
])
