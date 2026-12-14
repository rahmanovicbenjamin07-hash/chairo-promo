def ed(f, pairs):
    s = open(f, encoding='utf8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:90])
        s = s.replace(a, b)
    open(f, 'w', encoding='utf8').write(s)
ed('build_parts/p1_home.js', [
 ('maja2: { shirt: "#2E7A78", top: "coat", acc2: "#F6E3BE", hair: "lana", hairC: AUB, skin: S.a, pants: "#2B3A55"', 'maja2: { shirt: "#2E7A78", top: "coat", acc2: "#E8637A", hair: "mbun", hairC: AUB, skin: S.a, pants: "#2B3A55"'),
 ('    denisH:', '    denisS: { shirt: "#3F6FB0", top: "coat", acc2: "#F4F1EA", scarf: "#E7B23C", hair: "shag", hairC: DK, skin: S.a, pants: "#2B2B33", browC: "#241812", browW: 7, belt: false },\n    denisH:'),
 ('denis2: { shirt: "#E7B23C", top: "sweater", acc2: "#F6E3BE"', 'denis2: { shirt: "#3F6FB0", top: "coat", acc2: "#F4F1EA"'),
 ('''rect(x - 20, 462, 40, 40, col, 8) + ell(x, 464, 18, 5, "#5E3E26") + ell(x, 502, 32, 6, "#F4F1EA");''', '''ell(x, 502, 32, 6, "#F4F1EA") + rect(x - 20, 462, 40, 39, col, 8) + ell(x, 464, 18, 5, "#5E3E26");'''),
])
p = 'build_parts/p2_street.js'; s = open(p, encoding='utf8').read()
for a in ('P2.el("dBin", LOOK.denis,', 'P2.el("dn", LOOK.denis,', 'P2.el("dB", LOOK.denis,'):
    assert s.count(a) == 1; s = s.replace(a, a.replace('LOOK.denis', 'LOOK.denisS'))
i = s.index("\n    + [[-120, -330, 120]"); j = s.index(";\n", i)
s = s[:i] + '''
    + [["M-10 120 Q-60 20 -150 -40", 26], ["M0 60 Q60 -40 150 -70", 26], ["M-90 0 Q-120 -60 -110 -130", 15], ["M80 -40 Q110 -110 90 -170", 15], ["M-4 -60 Q-30 -160 -70 -220", 22], ["M6 -80 Q40 -190 30 -260", 20], ["M110 -60 Q150 -110 200 -120", 12], ["M-120 -26 Q-170 -30 -200 -80", 12]].map(([d, w]) => `<g transform="translate(${TREE} -60)">${line(d, "#7A5238", w)}</g>`).join("")
    + [[-126, -36, 54, -24], [118, -70, 50, -14], [-96, -100, 26, 60], [92, -126, 26, -60], [166, -116, 34, -10]].map(([x, y, w, r]) => ell(TREE + x, y - 72, w / 2, 8, "#FFFFFF", `transform="rotate(${r} ${TREE + x} ${y - 72})"`)).join("") + ell(TREE, 606, 74, 13, "#FFFFFF")''' + s[j:]
# snow on the roofs and the ground edge
a = '+ path(`M${x - 14} ${562 - h} L${x + w / 2} ${562 - h - 120} L${x + w + 14} ${562 - h}Z`, rf);'
assert s.count(a) == 1
s = s.replace(a, a[:-1] + ' + path(`M${x + w / 2 - 110} ${562 - h - 64} L${x + w / 2} ${562 - h - 128} L${x + w / 2 + 110} ${562 - h - 64} q-18 22 -36 4 q-18 24 -38 2 q-18 26 -36 0 q-20 24 -38 0 q-16 20 -36 -2 q-20 16 -36 -4Z`, "#FFFFFF");')
open(p, 'w', encoding='utf8').write(s)
ed('build_parts/p3_shop.js', [
 ('<g transform="translate(-178 -150)">', '<g transform="translate(-178 -262)">'),
 ('clockG("sc", 10, -250, 62)', 'clockG("sc", 262, -300, 56)'),
 ('rect(x, y, w, 640, "#8FA3DC") + rect(x, y + 330, w, 310, "#F2B5A8") + rect(x, 560, w, 80, "#D9C7C2")', 'rect(x, y, w, 636, "#8FA3DC") + rect(x, y + 330, w, 306, "#F2B5A8") + rect(x, 560, w, 56, "#D9C7C2")'),
 ('''i % 3 === 2 ? rect(-13, -9, 26, 18, "#FBF8F0", 2) : path("M-16 0 Q0 -14 18 0 Q0 14 -16 0Z", i % 3 ? "#D8925A" : "#C77F48") + line("M-14 0 H14", "#8A5A3B", 2.5)''', '''[0, 60, 120].map((r) => `<path d="M-12 0 H12" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" transform="rotate(${r})"/>`).join("") + circ(0, 0, 4.5, "#FFFFFF")'''),
])
ed('build_parts/p4_pose.js', [
 ('"transform", `rotate(${f1(6 * W * fl(12) + 2 * W)} -178 -150)`', '"transform", `rotate(${f1(6 * W * fl(12) + 2 * W)} -178 -262)`'),
 ('poseClock("sc", 10, -250,', 'poseClock("sc", 262, -300,'),
 ('two || t < c.leave - 0.4 ? [HDX - 30, 398 - (b.bob || 0)] : L2(L2([HDX - 30, 398],', 'two || t < c.leave - 0.4 ? [HDX - 56, 474] : L2(L2([HDX - 56, 474],'),
 ('L2(hp ? [x - 48, 486] : [x - 52, 510], [x - 34, 356], hh), 0, { need: 130, palm: hh > 0.5 }', 'L2(hp ? [x - 48, 486] : [x - 52, 510], [x - 67, 316], hh), 0, { need: 150, palm: hh > 0.5 }'),
 ('L2(hp ? [x + 48, 486] : [x + 52, 510], [x + 34, 356], hh), 1, { need: 130, palm: hh > 0.5 }', 'L2(hp ? [x + 48, 486] : [x + 52, 510], [x + 67, 316], hh), 1, { need: 150, palm: hh > 0.5 }'),
 ('E(c.mres3 + 0.3, c.mres3 + 0.6, t)), hp', 'E(c.mres3 - 0.04, c.mres3 + 0.14, t)), hp'),
])
ed('build_parts/p5_shot.js', [
 ('r3: cam(-58, 236, 1.94), r3b: cam(-54, 230, 2.08)', 'r3: cam(52, 150, 2.7), r3b: cam(52, 146, 2.9)'),
 ('lines: ["Sam zakazao,"], at: LS("r3") + 0.5', 'lines: ["Čovjek zakaže,"], at: LS("r3") + 0.5'),
 ('a: wT("r3", "došao") - 0.04, b: c.mres3 - 0.02, lines: ["došao na vrijeme."]', 'a: wT("r3", "dođe") - 0.04, b: c.mres3 - 0.02, lines: ["dođe na vrijeme."]'),
 ('b: wT("r3", "došao") - 0.04', 'b: wT("r3", "dođe") - 0.04'),
])
s = open('build_parts/p4_pose.js', encoding='utf8').read().replace('wT("r3", "došao")', 'wT("r3", "dođe")'); open('build_parts/p4_pose.js', 'w', encoding='utf8').write(s)
ed('build_parts/i_bub.js', [
 ('    const d = bubPath(L, B.Tp, R, B.Bm, tx, ty)', '    const hs = B.who === "up" ? null : HEAD[B.who](t), off = !hs || Math.abs(proj(hs.Zl, hs.x, hs.y, C0)[0] - 540) > 640;   // the speaker is out of the picture: no tail\n    const d = off ? plainPath(L, B.Tp, R, B.Bm) : bubPath(L, B.Tp, R, B.Bm, tx, ty)'),
 ('  let bubLast = "";', '  const plainPath = (L, T0, R, B0) => `M${f1(L + 32)} ${f1(T0)} H${f1(R - 32)} Q${f1(R)} ${f1(T0)} ${f1(R)} ${f1(T0 + 32)} V${f1(B0 - 32)} Q${f1(R)} ${f1(B0)} ${f1(R - 32)} ${f1(B0)} H${f1(L + 32)} Q${f1(L)} ${f1(B0)} ${f1(L)} ${f1(B0 - 32)} V${f1(T0 + 32)} Q${f1(L)} ${f1(T0)} ${f1(L + 32)} ${f1(T0)}Z`;\n  let bubLast = "";'),
])
ed('config.js', [
 ('say: "U Čeiru je imala još samo jedan termin, danas u šest"', 'say: "U Čeiru je imala još samo jedan termin"'),
 ('say: "Sam zakazao, došao na vrijeme"', 'say: "Čovjek zakaže, dođe na vrijeme"'),
 ('rest: ", sutra u 10:00"', 'rest: ", danas u 18:00"'),
 ('c.tapB = c.phIn + 0.62;', 'c.tapB = c.phIn + 0.5;'), ('c.tapS = c.svc + 0.4;', 'c.tapS = c.svc + 0.36;'), ('c.roll + 0.75);', 'c.roll + 0.6);'), ('c.phOut = c.done + 0.5;', 'c.phOut = c.done + 0.46;'),
 ('c.logoUp = c.lookUs + 0.62;', 'c.logoUp = c.lookUs + 0.85;'),
])
