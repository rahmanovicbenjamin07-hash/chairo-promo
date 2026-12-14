def ed(f, pairs):
    s = open(f, encoding='utf8').read()
    for p in pairs:
        a, b = p[0], p[1]; n = p[2] if len(p) > 2 else 1
        assert s.count(a) == n, (f, s.count(a), a); s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='\n').write(s)
ed('config.js', [
 ('gap: 1.7, say: "Drago', 'gap: 2.35, say: "Drago'), ('gap: 1.45, say: "Vi ste', 'gap: 1.32, say: "Vi ste'), ('gap: 1.05, say: "Direktor kasni"', 'gap: 0.98, say: "Direktor kasni"'),
 ('gap: 0.5, say: "Zašto', 'gap: 0.4, say: "Zašto'), ('gap: 0.62, say: "Primljen"', 'gap: 0.52, say: "Primljen"'), ('gap: 0.7, say: "Nije', 'gap: 0.58, say: "Nije'), ('L.e("s2") + 0.72;', 'L.e("s2") + 0.65;'),
 ('gap: 2.05, say: "Izvinite', 'gap: 1.9, say: "Izvinite'), ('c.cutEnd = c.cut + 1.3;', 'c.cutEnd = c.cut + 1.2;'),
])
ed('build_parts/u2_pose.js', [
 ('R = [X + 74, Y - 232 + 8 * fl(t, 9)]; L = [X - 74, Y - 226 + 8 * fl(t, 9, 1)]; oL = oR = { palm: 1 };', 'R = [X + 94, Y - 246 + 8 * fl(t, 9)]; L = [X - 94, Y - 240 + 8 * fl(t, 9, 1)]; oL = { palm: 1, elbow: [X - 82, Y - 170] }; oR = { palm: 1, elbow: [X + 82, Y - 170] };'),
 ('L = [X - 78, Y - 222]; oL = { palm: 1 };', 'L = [X - 96, Y - 238]; oL = { palm: 1, elbow: [X - 84, Y - 166] };'),
 ('L = [X - 76, Y - 222]; R = [X + 76, Y - 222]; oL = oR = { palm: 1 };', 'L = [X - 94, Y - 236]; R = [X + 94, Y - 236]; oL = { palm: 1, elbow: [X - 84, Y - 166] }; oR = { palm: 1, elbow: [X + 84, Y - 166] };'),
 ('L = [X - 78, Y - 226]; R = [X + 78, Y - 226]; oL = oR = { palm: 1 };', 'L = [X - 94, Y - 238]; R = [X + 94, Y - 238]; oL = { palm: 1, elbow: [X - 84, Y - 168] }; oR = { palm: 1, elbow: [X + 84, Y - 168] };'),
 ('L = [X - 84, Y - 226 + 6 * fl(t, 7)]; oL = { palm: 1 };', 'L = [X - 98, Y - 240 + 6 * fl(t, 7)]; oL = { palm: 1, elbow: [X - 88, Y - 168] };'),
 ('L = [X - 82, Y - 216 + 5 * fl(t, 6)]; oL = { palm: 1 };', 'L = [X - 98, Y - 236 + 5 * fl(t, 6)]; oL = { palm: 1, elbow: [X - 88, Y - 166] };'),
 ('L = [X - 78, Y - 214 + 8 * fl(t, 16)]; }', 'L = [X - 92, Y - 206 + 8 * fl(t, 16)]; oL = { elbow: [X - 74, Y - 160] }; }'),
 ('L = [PLX + 76, F3 - 212 + 9 * fl(t, 13)]; }', 'L = [PLX + 84, F3 - 218 + 9 * fl(t, 13)]; oL = { elbow: [X - 66, Y - 164] }; }'),
 ('L = [PLX + 80, F3 - 208]; }', 'L = [PLX + 86, F3 - 214]; oL = { elbow: [X - 66, Y - 164] }; }'),
 ('blink: caught || beg ? 0 :', 'blink: caught || beg || t > LE("s2") ? 0 :'),
])
ed('build_parts/u3_shot.js', [('dl: cam(DRS - 30, K3 - 296, 2.7), dlb: cam(DRS - 26, K3 - 298, 2.95)', 'dl: cam(DRS + 26, K3 - 300, 3.0), dlb: cam(DRS + 22, K3 - 304, 3.25)')])
