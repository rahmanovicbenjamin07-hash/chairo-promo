# one-off round 2, after the fresh viewer (already applied, do not run again)
def ed(f, reps):
    s = open(f, encoding='utf8').read()
    for a, b in reps:
        assert s.count(a) == 1, (f, s.count(a), a[:90]); s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='\n').write(s)
ed('config.js', [
 ('say: "Zašto smo skrenuli"', 'say: "Svadba je za sat, gdje si skrenuo"'), ('gap: 1.05, say: "Svadba je za sat vremena"', 'gap: 0.95, say: "Sad ćeš na šišanje"'),
 ('say: "I sad ćemo čekati red"', 'say: "I sad ćemo još red čekati"'), ('say: "Nećemo. Zakazao sam preko Čeira"', 'say: "Nećemo. Zakazao sam jutros preko Čeira"'),
 ('gap: 2.7, say: "Evo me"', 'gap: 2.3, say: "Evo me"'), ('gap: 0.45, say: "Zete, sad si za slike"', 'gap: 0.3, say: "E zete, sad možeš na slike"'),
 ('gap: 0.9, say: "Stigli ste na svadbu"', 'gap: 0.75, say: "Stigli ste na svadbu"'),
 ('gap: 1.5, say: "Pa šta ja govorim cijelu sedmicu" },', 'gap: 1.35, say: "Pa šta ja govorim cijelu sedmicu" },\n    { id: "h9", who: "muz", gap: 0.3, say: "Sutra" },'),
 ('c.card = c.turn + 0.72;', 'c.card = c.turn + 0.62;'), ('c.mres2 = L.e("h8") + 0.04;', 'c.mres2 = L.e("h9") + 0.04;'),
 ('c.logoUp = c.fin + 0.95;', 'c.logoUp = L.e("h9") + 0.7;'),
])
ed('lib/people2d.js', [
 ('const sp = [[-6, 60, -34, 40], [166, 60, 194, 40], [40, -10, 26, -34], [120, -10, 136, -36], [80, -20, 84, -48], [-4, 120, -30, 122], [164, 120, 190, 124]];', 'const sp = [[166, 60, 194, 40], [40, -10, 26, -34], [120, -10, 136, -36], [80, -20, 84, -48], [164, 120, 190, 124]];   // sutra: no strands on the passengers\' side'),
 ('  TOP.dress = (id, L)', '  /* sutra: a wedding guest: the suit with a red tie, no flower */\n  TOP.tie = (id, L) => TOP.coat(id, L) + `<path d="M73 188 H87 L84 200 L90 236 L80 246 L70 236 L76 200Z" fill="#C8343B"/>`;\n  TOP.dress = (id, L)'),
 ('hoodie: 1, suit: 1 };', 'hoodie: 1, suit: 1, tie: 1 };'),
])
s = open('build_parts/s1_sets.js', encoding='utf8').read()
assert s.count('top: "suit"') == 2; s = s.replace('top: "suit"', 'top: "tie"')
for a, b, n in [('XM = -338', 'XM = -380', 1), ('"SVADBENI SALON"', '"SALON ZA SVADBE"', 1), ('rect(163, 20, 14, 790, "#5B6470", 5) + clockG("pk", 170, -20, 52', 'rect(183, 10, 14, 800, "#5B6470", 5) + clockG("pk", 190, -36, 50', 1), ('chair(-470, 806, 1.1) + chair(-462, 758, 1.1)', 'chair(-486, 806, 1.1) + chair(-478, 758, 1.1)', 1)]:
    assert s.count(a) == n, a; s = s.replace(a, b)
open('build_parts/s1_sets.js', 'w', encoding='utf8', newline='\n').write(s)
ed('build_parts/s2_pose.js', [
 ('poseClock("pk", 170, -20', 'poseClock("pk", 190, -36'), ('"h7", "h8"]), lean', '"h7", "h8", "h9"]), lean'),
 ('free = t >= c.him3 && !d, show', 'free = false, show'),
 ('wt ? [XW - 6, 418 + 2 * fl(t, 9)] : [XW - 62, 470], 0, { need: 108 })', 'wt ? [XW - 6, 418 + 2 * fl(t, 9)] : pt ? [XW - 66, 326 + 5 * fl(t, 13)] : !d && t >= c.wow && t < c.go ? [XW - 66, 334 + 4 * fl(t, 6)] : [XW - 62, 470], 0, { need: 108, point: pt })'),
 ('pt ? [XW + 92, 318 + 5 * fl(t, 13)] : wt ?', 'wt ?'), ('!d && t >= c.wow && t < c.go ? [XW + 84, 330 + 4 * fl(t, 6)] : [XW + 62, 470], 1, { need: 108, point: pt || wt }', '[XW + 62, 470], 1, { need: 108, point: wt }'),
])
ed('build_parts/s3_shot.js', [
 ('m0: cam(-178, 316, 2.16), m0b: cam(-182, 312, 2.28)', 'm0: cam(-206, 320, 2.0), m0b: cam(-208, 316, 2.1)'),
 ('lines: ["Zašto smo", "skrenuli?"]', 'lines: ["Svadba je za sat,", "gdje si skrenuo?"]'), ('lines: ["Svadba je", "za sat vremena!"]', 'lines: ["Sad ćeš", "na šišanje?!"]'),
 ('lines: ["I sad ćemo", "čekati red?"]', 'lines: ["I sad ćemo još", "red čekati?"]'), ('lines: ["Zete, sad si", "za slike!"]', 'lines: ["E zete, sad", "možeš na slike!"]'),
 ('b: c.fin + 0.7, lines: ["Pa šta ja govorim", "cijelu sedmicu?"] },', 'b: c.fin, lines: ["Pa šta ja govorim", "cijelu sedmicu?"] },\n    { who: "h", dn: 1, bot: 600, a: LS("h9") - 0.06, b: c.logoUp - 0.04, lines: ["Sutra."] },'),
])
