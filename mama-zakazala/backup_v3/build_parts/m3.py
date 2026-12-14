# one-off round 3 fixes after the blind viewer (already applied, do not run again)
def ed(f, reps):
    s = open(f, encoding='utf8').read()
    for a, b in reps:
        assert s.count(a) == 1, (f, s.count(a), a[:80])
        s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='\n').write(s)
ed('config.js', [
 ('say: "Sinoć, u Čeiru, dok sam večerao"', 'say: "Sinoć, preko Čeira"'),
 ('say: "Majstore, neka mu se vide uši"', 'say: "Majstore, da mu se vide uši"'),
 ('{ id: "a2", who: "mama", gap: 0.95,', '{ id: "a2", who: "mama", gap: 0.8,'),
 ('gap: 1.55, say: "Gotovo. Lizalica"', 'gap: 1.55, say: "Gotovo. Hoćete lizalicu"'),
 ('{ id: "m7", who: "medo", gap: 1.1,', '{ id: "m7", who: "medo", gap: 0.95,'),
 ('gap: 1.75, say: "Mama, zakaži i meni"', 'gap: 1.5, say: "Mama, zakaži i meni"'),
 ('{ id: "b5", who: "frizer", gap: 0.55, say: "Jesam, mama. Jeo sam" }', '{ id: "a4", who: "mama", gap: 0.6, say: "Majstore, a jesi li ti jeo" },\n    { id: "b5", who: "frizer", gap: 0.35, say: "Jesam, mama" }'),
 ('c.phIn = L.w("m4", "Čeiru") - 0.16;', 'c.phIn = L.w("m4", "preko") - 0.02;'),
 ('c.tapZ = L.e("m4") + 0.04; c.done = c.tapZ + 0.08; c.phOut = c.done + 0.6;', 'c.tapZ = c.phIn + 1.0; c.done = c.tapZ + 0.08; c.phOut = c.done + 0.66;'),
 ('c.lolly = L.w("b4", "Lizalica") - 0.2;', 'c.lolly = L.w("b4", "Hoćete") - 0.1;'),
 ('c.last = L.s("b5") - 0.3;', 'c.last = L.s("a4") - 0.28;'),
 ('["mstop3", "mres3"]]', '["mstop3", "mres3"], ["mstop4", "mres4"]]'),
 ('c.logoUp = L.e("b5") + 0.4;', 'c.mstop4 = c.last; c.mres4 = L.e("b5") + 0.1;\n    c.logoUp = L.e("b5") + 0.5;'),
 ('["bye", "door-bell.mp3"', '["last", "pop.mp3", 0.04, 0.12, 0.0],\n    ["bye", "door-bell.mp3"'),
])
ed('build_parts/w1_sets.js', [
 ('CK = { x: -196, y: -86 }', 'CK = { x: -200, y: -168 }'),
 ('L-150 -262 M0 -340 L150 -262', 'L-112 -262 M0 -340 L112 -262'), ('[-128, -66, 0, 66, 128]', '[-96, -50, 0, 50, 96]'), ('rx="158" ry="24"', 'rx="120" ry="20"'), ('M-150 -262 H150 M-70 -282 L70 -242 M70 -282 L-70 -242', 'M-112 -262 H112 M-54 -279 L54 -245 M54 -279 L-54 -245'),
 ('rect(-150, DT - 178, 300, 104, INK, 14) + rect(-141, DT - 169, 282, 86, "none", 10, `stroke="${GOLD}" stroke-width="4"`) + txt(0, DT - 104, 62,', 'rect(-128, DT - 132, 256, 84, INK, 13) + rect(-120, DT - 124, 240, 68, "none", 9, `stroke="${GOLD}" stroke-width="4"`) + txt(0, DT - 73, 50,'),
 ('${armP("mhR", LOOK.medo, 36)}${miniPhone', '${miniPhone'),
 ('      { Z: 1000, html: svgAt(-600, -100, 1200, 900, big(chairFront() +', '      { Z: 1000, html: svgAt(-600, -100, 1200, 900, `<g id="mArmS">${armP("mhR", LOOK.medo, 38)}</g>`), on: (t) => t >= c.chair && t < c.bye },\n      { Z: 1000, html: svgAt(-600, -100, 1200, 900, big(chairFront() +'),
])
ed('build_parts/w2_pose.js', [
 ('[-120 + 3 * fl(t, 1.4), 460], 0, { need: 200 }', '[-146 + 3 * fl(t, 1.4), 486], 0, { need: 196 }'),
 ('const rest = [122, 460]', 'const rest = [146, 486]'),
 ('drawArm("mhR", [150, 470], HM, 1, { need: 130 });', 'setA("mArmS", "opacity", showP || showL ? 1 : 0); drawArm("mhR", shoulder(0, DY, CS, m, 1), HM, 1, { need: 206, down: 1 });'),
 # the clippers: left hand while he waits or cuts; right hand while they talk; gone when he is done
 ('const R = last ? [RX + 64, RY - 312 * RS] : sal ?', 'const talk = sit && !cut && !rdy; const R = last ? [RX + 92, 262 + 1.5 * fl(t, 2.2)] : talk && !sal ? [RX + 84, 268 + 2 * fl(t, 2)] : sal ?'),
 ('const ca = cut ? -52 + 10 * fl(t, 14) : scared ? -24 : 14, clOn = !last;', 'if (talk) { cl[0] = R[0]; cl[1] = R[1]; } const ca = cut ? -52 + 10 * fl(t, 14) : scared ? -24 : sal ? 38 : 12, clOn = !last && !rdy; setA("baL", "opacity", cut || scared || last ? 1 : 0);'),
 ('translate(${f1(R[0] - 2)} ${f1(R[1] - 10)}) rotate(-8)', 'translate(${f1(R[0] - 2)} ${f1(R[1] - 26)}) rotate(5)'),
 ('look: scared ? -6 : cut ? -6 : last ? 0 :', 'look: scared ? -6 : cut ? -6 : last ? 7 :'),
 ('last ? "innocent" : sal ? "stern"', 'last ? (t >= LS("b5") - 0.1 ? "smile" : "surprised") : sal ? "stern"'),
 ('translate(${f1(-90 + i * 36 + 20 * fl(t, 6, i))} ${f1(-10 + 420 * u * u)})', 'translate(${f1((i % 2 ? 1 : -1) * (118 + 10 * i + 46 * u))} ${f1(120 - 130 * u + 420 * u * u)})'),
 ('const tell = t >= LS("a2") - 0.05, red = t >= c.red,', 'const last = t >= c.last, tell = !last && t >= LS("a2") - 0.05, red = !last && t >= c.red,'),
 ('tell ? "stern" : t < LE("a1") + 0.1 ? "smile" : "happy"', 'tell ? "stern" : t < LE("a1") + 0.1 || (last && t < LS("b5") + 0.2) ? "smile" : "happy"'),
 ('up = E(LS("a2") - 0.1, LS("a2") + 0.12, t, (x) => backO(x, 1.3))', 'up = last ? 0 : E(LS("a2") - 0.1, LS("a2") + 0.12, t, (x) => backO(x, 1.3))'),
])
ed('build_parts/w3_shot.js', [
 ('d2: cam(0, 250, 2.1), d2b: cam(0, 244, 2.3), d3: cam(26, 222, 2.45), d3b: cam(28, 220, 2.6)', 'd2: cam(0, 256, 2.02), d2b: cam(0, 250, 2.14), d3: cam(30, 232, 2.95), d3b: cam(32, 230, 3.12)'),
 ('s0: cam(40, 270, 2.1), s0b: cam(50, 262, 2.25)', 's0: cam(46, 262, 2.05), s0b: cam(54, 256, 2.18)'),
 ('    return full("sal", slide(drift(M(t, SH.l0, SH.l0b, c.last, c.logoUp), t, 0.3), c.last, -1));', '''    const q = E(c.last, c.last + 0.22, t, eo), y0 = q * HALF + BAR * q, sq = E(c.last, c.last + 0.18, t, eo);
    return [{ s: "mom", C: drift(SH.m0, t, 0.2), cy: -480 + q * 955, y0: 0, y1: q * HALF }, { s: "sal", C: drift(M(t, cam(96, 244, 2.3), cam(104, 238, 2.5), c.last, c.logoUp), t, 0.3), cy: 1445, x: (1 - sq) * 1100, y0, y1: 1920 }];'''),
 ('a: LS("c1") - 0.05, b: LS("o1") - 0.07', 'a: -1, b: LS("o1") - 0.07'),
 ('Tp: 1400, a: LS("m2")', 'Tp: 1390, a: LS("m2")'),
 ('lines: ["Sinoć, u Chairu."]', 'lines: ["Sinoć..."]'),
 ('{ who: "ba", dn: 1, bot: 440, a: LS("b1")', '{ who: "ba", dn: 1, bot: 610, a: LS("b1")'),
 ('{ who: "ba", dn: 1, bot: 420, a: LS("b2")', '{ who: "ba", dn: 1, bot: 650, a: LS("b2")'),
 ('b: LS("a2") - 0.07, lines: ["Jesam, mama."]', 'b: LE("m6") + 0.12, lines: ["Jesam, mama."]'),
 ('lines: ["Majstore, neka", "mu se vide uši."]', 'lines: ["Majstore, da", "mu se vide uši!"]'),
 ('{ who: "ba", dn: 1, bot: 400, a: LS("b4") - 0.05, b: wT("b4", "Lizalica") - 0.05,', '{ who: "ba", dn: 1, bot: 720, a: LS("b4") - 0.05, b: wT("b4", "Hoćete") - 0.05,'),
 ('{ who: "ba", dn: 1, bot: 400, a: wT("b4", "Lizalica") - 0.05, b: LS("m7") - 0.1, lines: ["Lizalica?"] }', '{ who: "ba", dn: 1, bot: 720, a: wT("b4", "Hoćete") - 0.05, b: LE("b4") + 0.35, lines: ["Hoćete lizalicu?"] }'),
 ('a: LS("m7") - 0.05, b: c.bye,', 'a: LS("m7") - 0.05, b: c.take + 0.1,'),
 ('{ who: "ba", dn: 1, bot: 470, a: LS("b5") - 0.05, b: c.logoUp, lines: ["Jesam, mama.", "Jeo sam."] }', '{ who: "mm", Tp2: 740, a: LS("a4") - 0.05, b: LS("b5") - 0.07, lines: ["Majstore, a jesi", "li ti jeo?"] },\n    { who: "ba", dn: 1, bot: 1190, a: LS("b5") - 0.05, b: c.logoUp, lines: ["Jesam, mama."] }'),
])
