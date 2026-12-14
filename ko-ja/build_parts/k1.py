# one-off round 1 fixes (already applied, do not run again)
def ed(f, reps):
    s = open(f, encoding='utf8').read()
    for a, b in reps:
        assert s.count(a) == 1, (f, s.count(a), a[:80]); s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='\n').write(s)
ed('build_parts/y1_sets.js', [
 ('XK = 262,', 'XK = 256,'),
 ('rect(-3000, -2400, 3000, 3020, "#E9E4D3") + rect(-3000, 330, 3000, 290, "#7FB8A8")', 'rect(-3000, -2400, 3000, 3400, "#E9E4D3") + rect(-3000, 330, 3000, 670, "#7FB8A8")'),
 ('rect(-262, 10, 108, 150, "#8A9AA0", 6) + rect(-252, 20, 88, 130, "#BFE0EA") + line("M-208 20 V150 M-252 84 H-164", "#8A9AA0", 6)', 'rect(-250, -90, 120, 160, "#8A9AA0", 6) + rect(-240, -80, 100, 140, "#BFE0EA") + line("M-190 -80 V60 M-240 -12 H-140", "#8A9AA0", 6)'),
 ('rect(-78, 214, 34, 46, "#5E6A70", 6) + circ(-61, 232, 8, "#E7C266") + rect(-70, 246, 18, 6, "#FBF8F0", 2)', 'rect(-70, 236, 34, 46, "#5E6A70", 6) + circ(-53, 254, 8, "#E7C266") + rect(-62, 268, 18, 6, "#FBF8F0", 2)'),
 ('rect(0, -2400, 3000, 3020, "#F2B8A0")', 'rect(0, -2400, 3000, 3400, "#F2B8A0")'), ('rect(14 + i * 62, -2400, 26, 3020, "#EEAB90")', 'rect(14 + i * 62, -2400, 26, 3400, "#EEAB90")'),
 ('rect(0, 596, 3000, 24, "#FBF3DF")', 'rect(0, 586, 3000, 60, "#FBF3DF")'),
 ('rect(82, -86, 204, 168, "#8A5A3B", 8) + rect(94, -74, 180, 144, "#CFE6EA") + `<svg x="94" y="-74" width="180" height="144"', 'rect(104, -82, 164, 134, "#8A5A3B", 7) + rect(113, -73, 146, 116, "#CFE6EA") + `<svg x="113" y="-73" width="146" height="116.8"'),
 ('{ Z: 1300, html: svgAt(-3000, -2400, 6000, 3400,', '{ Z: 1060, html: svgAt(-3000, -2400, 6000, 3400,'),
 ('svgAt(-3000, 590, 3010, 1500, planks(612, 2000, 640, { tones: ["#B9B4A6", "#AEA99B", "#C4BFB1", "#B3AE9F"] })) + svgAt(0, 590, 3000, 1500, planks(612, 2000, 640, { tones: ["#D9A066", "#CF945A", "#E0AB74", "#C98D52"] }))', 'svgAt(-3000, 590, 6000, 1500, planks(612, 2000, 640, { tones: ["#D9A066", "#CF945A", "#E0AB74", "#C98D52"] }) + rect(-3000, 612, 3000, 1500, "#C4BFB1") + line("M-3000 676 H0 M-3000 770 H0 M-3000 900 H0", "#AEA99B", 5) + [60, 150, 240, 330, 420].map((x) => line(`M${-x} 612 L${-x * 2.6} 1200`, "#AEA99B", 5)).join(""))'),
 ('${line("M0 0 L-6 -24", S.a, 9)}<g id="snpB">${line("M0 0 L8 -24", S.a, 9)}</g></g>', '${line("M0 0 L-8 -36", S.a, 12)}<g id="snpB">${line("M0 0 L8 -36", S.a, 12)}</g></g>'),
 ('P2.el("pm", LOOK.him, 0, 620)', 'P2.el("pm", LOOK.him, 0, 520)'),
])
ed('build_parts/y2_pose.js', [
 ('x: lerp(0, -108, go)', 'x: lerp(0, -196, go)'),
 ('[XK - 50, GY - 236 + 2 * fl(t, 5)]', '[XK - 54, GY - 250 + 2 * fl(t, 5)]'),
 ('d2 ? 78 : lerp(72, 24, go)', 'd2 ? 88 : lerp(90, -34, go)'), ('rotate(${f1(glad ? 4 * fl(t, 10) : 0)})`', 'rotate(${f1(glad ? 4 * fl(t, 10) : 0)}) scale(.86)`'),
 ('said(t, "h3") ? [s.x + 66, 246]', 'said(t, "h3") ? [s.x + 92, 334 + 5 * fl(t, 9)]'),
 ('lookn ? [XI + 44, 232 + 4 * fl(t, 12)]', 'lookn ? [XI + 26, 330 + 2 * fl(t, 12)]'),
 ('shoulder(0, 620, 1.52, s, 0), B = shoulder(0, 620, 1.52, s, 1)', 'shoulder(0, 520, 1.52, s, 0), B = shoulder(0, 520, 1.52, s, 1)'),
 ('drawArm("pmL", A, [-150, 360], 0,', 'drawArm("pmL", A, [-150, 330], 0,'),
 (': wave ? [152, 60 + 12 * fl(t, 10)]', ': wave ? [150, 20 + 12 * fl(t, 10)]'),
])
ed('build_parts/y3_shot.js', [
 ('ph: cam(184, -2, 4.1, 0, 1300), phb: cam(184, -2, 4.4, 0, 1300)', 'ph: cam(186, -15, 5.1, 0, 1060), phb: cam(186, -15, 5.5, 0, 1060)'),
 ('cam(184, 40, 2.8, 0, 1300)', 'cam(186, 20, 3.4, 0, 1060)'),
 ('x: XK - 108', 'x: XK - 196'), ('off: () => ({ s: "hall", x: 184 })', 'off: () => ({ s: "hall", x: 186 })'),
 ('bot: 480, a: LS("z5")', 'bot: 610, a: LS("z5")'), ('bot: 480, a: LS("z6")', 'bot: 610, a: LS("z6")'), ('bot: 480, a: LS("z8")', 'bot: 610, a: LS("z8")'), ('bot: 500, a: LS("h4")', 'bot: 600, a: LS("h4")'), ('bot: 500, a: LS("z10")', 'bot: 600, a: LS("z10")'), ('bot: 480, a: LS("h7")', 'bot: 560, a: LS("h7")'),
 ('who: "kd", dn: 1, bot: 640', 'who: "kd", dn: 1, bot: 560'),
])
s = open('build_parts/y3_shot.js', encoding='utf8').read().replace('dn: 1, bot: 560,', 'dn: 1, bot: 590,')
open('build_parts/y3_shot.js', 'w', encoding='utf8', newline='\n').write(s)
