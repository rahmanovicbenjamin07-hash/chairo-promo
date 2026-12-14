# one-off round 2 fixes (already applied, do not run again)
def ed(f, reps):
    s = open(f, encoding='utf8').read()
    for a, b in reps:
        assert s.count(a) == 1, (f, s.count(a), a[:70])
        s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='\n').write(s)
ed('build_parts/w1_sets.js', [
 ('    return s + clockG("ck", CK.x, CK.y, 62, "#5E3E26");', '''    /* ceiling beam + a wagon-wheel lamp */
    s += rect(-3200, -2400, 6400, 1990, "#8A5A3B") + rect(-3200, -424, 6400, 18, "#6E4529");
    s += `<g id="wheel">${line("M0 -410 V-330", "#5E3E26", 7)}${line("M0 -340 L-150 -262 M0 -340 L150 -262", "#5E3E26", 5)}${[-128, -66, 0, 66, 128].map((x, i) => rect(x - 5, -262 + (i % 2 ? 8 : i === 2 ? 12 : 0), 10, 18, "#FBF3DF", 2) + circ(x, -234 + (i % 2 ? 8 : i === 2 ? 12 : 0), 17, "#FFE9A8")).join("")}<ellipse cx="0" cy="-262" rx="158" ry="24" fill="none" stroke="#6E4529" stroke-width="15"/>${line("M-150 -262 H150 M-70 -282 L70 -242 M70 -282 L-70 -242", "#6E4529", 7)}</g>`;
    return s + clockG("ck", CK.x, CK.y, 62, "#5E3E26");'''),
])
ed('build_parts/w2_pose.js', [
 ('lerp(84, 40, (t - c.cut) / (c.ready - c.cut)), 92 + 14 * fl(t, 14)]', 'lerp(82, 52, (t - c.cut) / (c.ready - c.cut)), 142 + 12 * fl(t, 14)]'),
 ('last ? [RX - 78, 226]', 'last ? [RX - 66, 314]'),
 ('  function poseSal(t) {\n', '  function poseSal(t) {\n    setA("wheel", "transform", `rotate(${f2(1.6 * fl(t, 1.3))} 0 -410)`);\n'),
])
s = open('build_parts/w3_shot.js', encoding='utf8').read()
a = s.index('    if (t < c.who + 0.2) {'); b = s.index('    if (t < c.ask) return full("door"')
s = s[:a] + '''    if (t < c.m1 + 0.2) { const q = 1 - E(c.m1, c.m1 + 0.2, t), D = t < c.who ? jolt(jolt(M(t, SH.d0, SH.d0b, 0, c.who), t, c.push + 0.12, 1), t, c.push + 0.64, 1.2) : t < c.m1 ? W(t, SH.d0b, M(t, SH.d1, SH.d1b, c.who + 0.1, c.m1), c.who, 0.16, (x) => backO(x, 0.8)) : W(t, SH.d1b, SH.d2, c.m1, 0.26); return two("door", D, "bench", drift(M(t, SH.b0, SH.b0b, 0, c.m1), t, 0.3), q); }
''' + s[b:]
open('build_parts/w3_shot.js', 'w', encoding='utf8', newline='\n').write(s)
ed('build_parts/w3_shot.js', [
 ('a: LS("c2") - 0.05, b: c.who, lines: ["Izbacivač."] }', 'a: LS("c2") - 0.05, b: c.who - 0.04, lines: ["Izbacivač."] }'),
 ('{ who: "md", Tp: 1430, off: 1, a: c.who + 0.02, b: c.m1 + 0.1, lines: ["Izbacio je", "pola grada."] }', '{ who: "rd", dn: 1, bot: 1150, a: c.who + 0.02, b: c.m1, lines: ["Izbacio je", "pola grada."] }'),
 ('d1: cam(0, 196, 2.75), d1b: cam(0, 192, 2.95)', 'd1: cam(0, 190, 2.5), d1b: cam(0, 182, 2.75)'),
 ('k2: cam(60, 226, 2.66), k2b: cam(64, 226, 2.8), k3: cam(44, 250, 2.3)', 'k2: cam(76, 236, 2.3), k2b: cam(80, 236, 2.42), k3: cam(52, 250, 2.15)'),
 ('be: cam(R1 + 6, 338, 5.6), beb: cam(R1 + 6, 338, 6.1)', 'be: cam(R1 + 16, 338, 5.4), beb: cam(R1 + 16, 338, 5.9)'),
])
ed('config.js', [('c.mres3 = L.e("m7") + 0.1;', 'c.mres3 = c.take;')])
