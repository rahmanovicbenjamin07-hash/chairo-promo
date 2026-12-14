# one-off edits after sweep a1 (already applied; don't run again)
import io, re
def edit(f, ps):
    s = io.open(f, encoding='utf-8').read()
    for a, b in ps:
        assert s.count(a) == 1, (f, s.count(a), a)
        s = s.replace(a, b)
    io.open(f, 'w', encoding='utf-8', newline='\n').write(s)

edit('build_parts/m2_sets.js', [
    ('FCL = { x: 196, y: -36 }', 'FCL = { x: 196, y: -96 }'),
    ('rect(-250, -118, 330, 118, INK, 18) + rect(-240, -108, 310, 98,', 'rect(-250, -198, 330, 118, INK, 18) + rect(-240, -188, 310, 98,'),
    ('txt(-85, -34, 72,', 'txt(-85, -114, 72,'),
    ('(by > -150 && by < 60 &&', '(by > -230 && by < 60 &&'),
    ('M-1300 -430 H1300', 'M-1300 -520 H1300'), ('rect(-1300, -452, 2600, 30,', 'rect(-1300, -542, 2600, 30,'),
    ('by = -410 + r * 46', 'by = -500 + r * 46'), ('for (let r = 0; r < 22; r++) for (let i = 0; i < 19; i++)', 'for (let r = 0; r < 24; r++) for (let i = 0; i < 19; i++)'),
    # the bush: bigger leaves, three clear greens
    ('for (let i = 0; i < 120; i++) { const x = -760 + (i * 137 + seed * 11) % 1520, y = y0 + 12 + (i * 89 + seed * 7) % 420, a = (i * 67) % 360; s += `<g transform="translate(${x} ${y}) rotate(${a})">${path("M0 0 Q16 -13 38 0 Q16 13 0 0Z", i % 3 ? d : hl)}</g>`; }',
     'for (let i = 0; i < 190; i++) { const x = -560 + (i * 137 + seed * 11) % 1120, y = y0 + 6 + (i * 89 + seed * 7) % 440, a = -90 + ((i * 67) % 130) - 65; s += `<g transform="translate(${x} ${y}) rotate(${a})">${path("M0 0 Q26 -20 62 0 Q26 20 0 0Z", i % 3 ? d : hl)}${line("M8 0 H50", "rgba(255,255,255,.12)", 3)}</g>`; }'),
])
edit('build_parts/m3_pose.js', [
    ('lerp(150, 96, runK(t))', 'lerp(118, 96, runK(t))'),
    ('drawArm("edL", SL, [-4, 330], 0, { need: 190, sleeve: 0.4 });', 'drawArm("edL", SL, [-52, 282], 0, { need: 130, sleeve: 0.4 });'),
])
edit('build_parts/m4_shot.js', [
    ('hd: cam(-4, 244, 3.1), hdb: cam(0, 244, 3.36)', 'hd: cam(2, 286, 3.2), hdb: cam(6, 288, 3.46)'),
    ('c0: cam(10, 256, 1.9), c0b: cam(2, 252, 1.98), c1: cam(-6, 236, 2.14), c1b: cam(-8, 234, 2.22), sp: cam(146, 258, 2.5), spb: cam(146, 256, 2.62), fc: cam(96, 278, 3.3, 0, 800), fcb: cam(96, 280, 3.5, 0, 800)',
     'c0: cam(0, 256, 1.9), c0b: cam(-4, 252, 1.98), c1: cam(-10, 240, 2.1), c1b: cam(-12, 238, 2.18), sp: cam(116, 258, 2.6), spb: cam(116, 256, 2.75), fc: cam(96, 270, 3.9, 0, 800), fcb: cam(96, 272, 4.15, 0, 800)'),
    ('b0: cam(50, 236, 2.14), b0b: cam(54, 232, 2.26), b1: cam(66, 226, 2.5), b1b: cam(68, 224, 2.66)', 'b0: cam(56, 228, 2.4), b0b: cam(58, 226, 2.54), b1: cam(70, 226, 2.7), b1b: cam(72, 224, 2.86)'),
    ('s1: cam(24, 170, 2.3), s1b: cam(24, 166, 2.42), v0: cam(22, 226, 2.2), v0b: cam(30, 214, 2.44)', 's1: cam(-26, 214, 2.02), s1b: cam(-24, 208, 2.14), v0: cam(22, 280, 2.2), v0b: cam(30, 274, 2.4)'),
    ('f0: cam(6, 290, 2.9), f0b: cam(6, 288, 3.1)', 'f0: cam(10, 296, 3.3), f0b: cam(10, 294, 3.5)'),
    ('lerp(0.42, 1.02, E(c.fic', 'lerp(0.3, 0.84, E(c.fic'),
    ('tr: () => ({ Zl: 1000,', 'sm: () => ({ Zl: 800, x: 96, y: GY - 452 }), tr: () => ({ Zl: 1000,'),
    ('{ who: "up", a: LS("s1") - 0.05, b: c.rev, lines: ["Brate, šta radiš", "u žbunju?"], Tp: 300 }', '{ who: "sm", a: LS("s1") - 0.05, b: c.rev, lines: ["Brate, šta radiš", "u žbunju?"], at: LE("s1"), bot: 470 }'),
    ('{ who: "up", a: LS("s2") - 0.05, b: c.self - 0.02, lines: ["A jesi li", "vidio sebe?"], Tp: 1300 }', '{ who: "cam", say: 1, a: LS("s2") - 0.05, b: c.self - 0.02, lines: ["A jesi li", "vidio sebe?"] }'),
])
edit('build_parts/i_bub.js', [('me ? "20 13" : "none"', 'me && !B.say ? "20 13" : "none"')])
