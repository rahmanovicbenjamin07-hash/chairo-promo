def ed(f, pairs):
    s = open(f, encoding='utf8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:80])
        s = s.replace(a, b)
    open(f, 'w', encoding='utf8').write(s)
ed('build_parts/p5_shot.js', [
 ('kl: cam(84, 300, 1.84), klb: cam(104, 300, 1.84)', 'ks: cam(22, 290, 2.36), ksb: cam(30, 288, 2.46), kl: cam(96, 236, 1.84), klb: cam(106, 238, 1.86)'),
 ('else if (t < c.slam + 0.06) C0 = W(SH.kpb, mixC(SH.kl, SH.klb, sm(c.phDown, c.slam, t)), c.phDown, 0.24);',
  'else if (t < c.leave - 0.1) C0 = W(SH.kpb, mixC(SH.ks, SH.ksb, sm(c.phDown, c.leave, t)), c.phDown, 0.24);\n      else if (t < c.slam + 0.06) C0 = W(SH.ksb, mixC(SH.kl, SH.klb, sm(c.leave, c.slam, t)), c.leave - 0.1, 0.34);'),
])
ed('build_parts/p4_pose.js', [
 ('mood: sp ? "angry" : t < c.ja ? "surprised" : "fear"', 'mood: sp ? "angry" : t < c.ja ? "innocent" : "fear"'),
 ('look: 6, faceX: 5, mood: "surprised", head: 2 * fl(1.7)', 'look: 6, faceX: 5, mood: "innocent", head: 2 * fl(1.7)'),
 ('mood: pre ? "surprised" : "fear", look: pre ? 7 : 0', 'mood: pre ? "innocent" : "fear", look: pre ? 7 : 0'),
])
ed('config.js', [
 ('who: "mirela", gap: 0.85', 'who: "mirela", gap: 0.75'), ('who: "mirela", gap: 1.35', 'who: "mirela", gap: 1.15'), ('gap: 1.75, say: "Ko je Marko"', 'gap: 1.5, say: "Ko je Marko"'),
 ('c.forgot = L.e("d5") + 0.42', 'c.forgot = L.e("d5") + 0.3'), ('c.home2 = L.e("r4") + 0.5;', 'c.home2 = L.e("r4") + 0.42;'),
])
