# one-off round 1 (already applied, do not run again)
def ed(f, reps):
    s = open(f, encoding='utf8').read()
    for a, b in reps:
        assert s.count(a) == 1, (f, s.count(a), a[:90]); s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='\n').write(s)
ed('build_parts/s1_sets.js', [
 ('XP = -12, PPS = 0.72, PPY = 486', 'XP = -24, PPS = 0.72, PPY = 478'),
 ('''      { Z: 1005, html: svgAt(-230, 280''', '''      { Z: 1008, html: svgAt(-120, 340, 200, 130, `<g id="gift">${rect(-66, 392, 86, 76, "#C8343B", 6) + rect(-31, 392, 16, 76, "#F8E3A8") + rect(-70, 380, 94, 20, "#DB4A4F", 6) + rect(-31, 380, 16, 20, "#F8E3A8")}${path("M-23 380 Q-62 350 -58 374 Q-54 388 -23 380Z M-23 380 Q16 350 12 374 Q8 388 -23 380Z", "#F8E3A8")}</g>`), on: (t) => dayOf(t) === 0 },
      { Z: 1005, html: svgAt(-230, 280'''),
 ('rect(x - 62, 360, 124, 120, "#9C5D39", 26)', 'rect(x - 70, 372, 140, 110, "#9C5D39", 26)'),
 ('''      { Z: 996, html: svgAt(-230, 400, 460, 90, path(''', '''      { Z: 998, html: svgAt(-260, 100, 520, 420, `<g id="aT2">${armP("wSL", LOOK.herS) + armP("wSR", LOOK.herS)}</g><g id="aW2">${armP("wCL", LOOK.herC) + armP("wCR", LOOK.herC)}</g>`) },
      { Z: 996, html: svgAt(-230, 400, 460, 90, path('''),
 ('${armP("wSL", LOOK.herS) + armP("wSR", LOOK.herS) + armP("hSL", LOOK.himS) + armP("hSR", LOOK.himS)}', '${armP("hSL", LOOK.himS) + armP("hSR", LOOK.himS)}'),
 ('${armP("wCL", LOOK.herC) + armP("wCR", LOOK.herC) + armP("hCL", LOOK.himC) + armP("hCR", LOOK.himC)}', '${armP("hCL", LOOK.himC) + armP("hCR", LOOK.himC)}'),
 ('txt(0, 0, 34, "#FFFFFF", "Z")', 'txt(0, 0, 34, "#2F4A7C", "Z")'), ('txt(0, 0, 26, "#FFFFFF", "Z")', 'txt(0, 0, 26, "#2F4A7C", "Z")'),
 ('txt(0, -34, 82, "#B23A5E", "SALON SVADBI")', 'txt(0, -34, 80, "#B23A5E", "SVADBENI SALON")'),
 ('P2.el("mr", LOOK.man, 235, 700) + svgAt(100, 300, 400, 460, armP("mrL", LOOK.man, 27) + armP("mrR", LOOK.man, 27) + chair(-250, 700, 1) + chair(-244, 652, 1) + chair(-238, 604, 1))', 'P2.el("mr", LOOK.man, 385, 700) + svgAt(-500, 200, 1000, 560, armP("mrL", LOOK.man, 27) + armP("mrR", LOOK.man, 27) + chair(-420, 700, 1) + chair(-414, 652, 1) + chair(-408, 604, 1))'),
 ('''<g id="nvP" transform="translate(66 344)">${navPhone()}</g>`) },
''', '''<g id="nvP" transform="translate(66 344)">${navPhone()}</g>`) },
      { Z: 990, html: svgAt(-500, 480, 1000, 900, rect(150, 560, 130, 70, "#3F302A", 16) + line("M166 582 H264 M166 596 H264 M166 610 H264", "#73594B", 6) + rect(-40, 600, 170, 90, "#3F302A", 14) + rect(-24, 616, 138, 34, "#2E8B57", 6) + circ(-8, 672, 9, "#73594B") + circ(98, 672, 9, "#73594B") + `<g id="whR"><circle cx="-190" cy="790" r="180" fill="none" stroke="#2A2D33" stroke-width="30"/>${line("M-190 790 V960 M-360 780 H-20", "#2A2D33", 26)}${circ(-190, 790, 52, "#3A3F49")}</g><g id="whH">${line("M-64 900 L-58 700", "#2F4A7C", 44)}${circ(-60, 668, 25, S.a)}</g>`) },
'''),
])
ed('build_parts/s2_pose.js', [
 ('setA("aWeek", "opacity", d ? 1 : 0);', 'setA("aWeek", "opacity", d ? 1 : 0); setA("aT2", "opacity", d ? 0 : 1); setA("aW2", "opacity", d ? 1 : 0); setA("gift", "transform", `translate(0 ${f1(-rock)})`);'),
 ('free ? [XH + 84, 340 + 5 * fl(t, 7, 1)] : ', ''), ('free ? [XH - 84, 340 + 5 * fl(t, 7)]', 'free ? [XH - 92, 366 + 5 * fl(t, 7)]'),
 ('need: free || show ? 112 : 104, off: !hOn, palm: free', 'need: show ? 112 : 104, off: !hOn'),
 ('t < c.turn ? "surprised" : t < c.fin ? "fear" : "fearD"', 't < c.cika ? "innocent" : t < c.turn ? "shock" : t < c.fin ? "fear" : "fearD"'),
 ('[172, 560], 0,', '[322, 560], 0,'), ('[300, 560], 1,', '[448, 560], 1,'), ('shoulder(235, 700, 1, m, 0)', 'shoulder(385, 700, 1, m, 0)'), ('shoulder(235, 700, 1, m, 1)', 'shoulder(385, 700, 1, m, 1)'),
 ('    setA("frs", "transform"', '    const wr = moving(t) ? 5 * fl(t, 3.1) : 0; setA("whR", "transform", `rotate(${f2(wr)} -190 790)`); setA("whH", "transform", `rotate(${f2(wr)} -190 790)`);\n    setA("frs", "transform"'),
])
ed('build_parts/s3_shot.js', [
 ('tu: cam(-60, 290, 2.6), tub: cam(-92, 286, 3.0)', 'tu: cam(-10, 292, 2.46), tub: cam(-34, 288, 2.72)'),
 ('{ who: "nav", dn: 1, bot: 560, a: LS("n1")', '{ who: "nav", Tp2: 1440, a: LS("n1")'), ('{ who: "nav", dn: 1, bot: 560, a: LS("n2")', '{ who: "nav", Tp2: 1440, a: LS("n2")'),
])
