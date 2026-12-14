# one-off round 1 fixes (already applied, do not run again)
import re
def ed(f, reps):
    s = open(f, encoding='utf8').read()
    for a, b in reps:
        assert s.count(a) == 1, (f, s.count(a), a[:70])
        s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='\n').write(s)
ed('build_parts/w1_sets.js', [
 ('const lolly = (id) => `<g id="${id}">${line("M0 34 V-20", "#FBF8F0", 7)}${circ(0, -44, 28, "#E5475B")}${line("M0 -44 m-15 0 a15 15 0 1 1 15 15 a9 9 0 1 1 -2 -18", "#F9C4CC", 6)}</g>`;',
  'const lolly = (id, a = "#E5475B", b = "#F9C4CC") => `<g id="${id}">${line("M0 34 V-20", "#FBF8F0", 7)}${circ(0, -44, 30, a)}${line("M0 -44 m-15 0 a15 15 0 1 1 15 15 a9 9 0 1 1 -2 -18", b, 6)}</g>`;'),
 ('+ lolly("lol") +', '+ lolly("log", "#7DB84A", "#D6EDB8") + lolly("lol") +'),
 ('rect(-330, 452, 660, 40, "#8A5A3B", 12) + rect(-330, 520, 660, 400, "#A8693A", 8)', 'rect(-330, 400, 660, 34, "#8A5A3B", 12) + rect(-330, 455, 660, 34, "#8A5A3B", 12) + rect(-340, 566, 680, 34, "#A8693A", 10) + [-300, 0, 276].map((x) => rect(x, 596, 26, 84, "#8A5A3B", 4)).join("") + ell(0, 684, 340, 14, "#B97B3C")'),
 ('html: P2.el("rd", LOOK.red, R1, BY) + P2.el("ol", LOOK.old, R2, BY) }', 'html: P2.el("rd", LOOK.red, R1, BY) + P2.el("ol", LOOK.old, R2, BY) + svgAt(-400, 480, 800, 260, knees(R1, LOOK.red.pants) + knees(R2, LOOK.old.pants)) }'),
 ('  function benchWall() {', '''  const knees = (x, pc) => [-1, 1].map((d) => { const kx = x + d * 34; return rect(kx - 14, 566, 28, 92, pc, 10) + ell(kx + d * 5, 664, 24, 11, "#1c1c1c") + `<rect x="${kx - 25}" y="524" width="50" height="56" rx="22" fill="${pc}"/>` + line(`M${kx - 16} 575 Q${kx} 583 ${kx + 16} 575`, "rgba(0,0,0,.28)", 3); }).join("");
  function benchWall() {'''),
 ('rect(-2600, -2000, 5200, 2600, "#F3D9A4") + boards(-2600, 2600, 330, 1400)', 'rect(-2600, -2000, 5200, 2600, "#F3D9A4") + boards(-2600, 2600, 330, 760) + planks(760, 1500, 760, { tones: ["#C98A4E", "#BE7F44", "#D2955A", "#B8773C"] })'),
 ('txt(-PW + 92, -PH + 50, 30, "#FFFFFF", "MAMA")', 'rect(-PW + 26, -PH + 66, 128, 44, "#16181B", 22) + txt(-PW + 90, -PH + 98, 28, "#FFFFFF", "MAMA")'),
])
ed('build_parts/w2_pose.js', [
 ('  function poseBench(t) {\n', '  let legsOff = 0;\n  function poseBench(t) {\n    if (!legsOff) { legsOff = 1; ["rd", "ol"].forEach((id) => byId(id).querySelectorAll(".legL,.legR").forEach((g) => { g.style.display = "none"; })); }\n'),
 # the barber: clippers held against his own chest; the cut stays on the near side of the head
 ('[lerp(48, -60, (t - c.cut) / (c.ready - c.cut)), -26 + 12 * fl(t, 14)]', '[lerp(84, 40, (t - c.cut) / (c.ready - c.cut)), 92 + 14 * fl(t, 14)]'),
 (': last ? [RX - 74, 440] : [RX - 92, 180 + 2 * fl(t, 2)];', ': last ? [RX - 78, 226] : [RX - 4, 306 + 2 * fl(t, 2)];'),
 ('[RX + 96, 236 + (tk ? 0 : 1.6 * fl(t, 26))], lk)', '[RX + 92, 250 + (tk ? 0 : 1.6 * fl(t, 26))], lk)'),
 ('const ca = cut ? -60 + 10 * fl(t, 14) : scared ? -24 : -20,', 'const ca = cut ? -52 + 10 * fl(t, 14) : scared ? -24 : 14,'),
 ('const onL = t >= c.lolly && t < c.bye; setA("lol", "opacity", onL ? 1 : 0); const LP', 'const onL = t >= c.lolly && t < c.bye, redL = t >= c.swap; setA("lol", "opacity", onL && redL ? 1 : 0); setA("log", "opacity", onL && !redL ? 1 : 0); const LP'),
 ('setA("lol", "transform", `translate(', '["lol", "log"].forEach((id) => setA(id, "transform", `translate('),
 ('scale(${f2(0.4 + 0.6 * lk)})`);', 'scale(${f2((0.4 + 0.6 * lk) * (1 + 0.35 * spring(t, c.swap, 16, 7)))})`));'),
 ('showL = tk;', 'showL = tk && sit;'),
 # he asks about strawberry BEFORE he takes it
 ('else if (!tk) { m.mood = "menace"; m.look = 6; m.lookY = -5; m.faceX = 4;', 'else if (!tk) { const ask = t >= LS("m7") - 0.08; m.mood = ask ? "innocent" : "menace"; m.look = 6; m.lookY = -5; m.faceX = 4; m.wide = ask ? 1.12 : 1;'),
 ('else { m.mood = t < LE("m7") ? "innocent" : "grin"; m.look = t < LE("m7") ? 5 : 0; m.lookY = t < LE("m7") ? -3 : 0; m.wide = 1.12; m.blink = 0; }', 'else { m.mood = "grin"; m.look = t < c.take + 0.3 ? 5 : 0; m.wide = 1.12; m.blink = 0; m.bob = 3 * Math.abs(fl(t, 9)); }'),
 # the glare: the barber smiles at "jesi li jeo", Medo looks at him
 ('m.look = -5; m.lookY = 1; m.wide = 1.08;', 'm.look = 5; m.lookY = 1; m.wide = 1.08; if (inW(t, c.glare, c.glare + 0.62)) { m.mood = "menace"; m.look = 8; m.lookY = -6; m.faceX = 5; m.wide = 1; }'),
 ('mood: scared ? (t >= c.relief ? "smile" : "fear")', 'mood: inW(t, LS("a1") + 0.5, c.glare + 0.2) ? "grin" : scared ? (t >= c.relief ? "smile" : "fear")'),
])
ed('build_parts/w3_shot.js', [
 ('{ who: "md", dn: 1, bot: 520, a: LS("m1") - 0.05, b: c.ask,', '{ who: "md", Tp: 1130, a: LS("m1") - 0.05, b: c.ask,'),
 ('{ who: "ba", dn: 1, bot: 560, a: LS("b1")', '{ who: "ba", dn: 1, bot: 440, a: LS("b1")'),
 ('{ who: "md", dn: 1, bot: 520, a: LS("m2") - 0.05,', '{ who: "md", Tp: 1400, a: LS("m2") - 0.05,'),
 ('{ who: "md", dn: 1, bot: 500, a: LS("m3")', '{ who: "md", Tp: 1290, a: LS("m3")'),
 ('{ who: "md", dn: 1, bot: 500, a: LS("m4")', '{ who: "md", Tp: 1290, a: LS("m4")'),
 ('{ who: "ba", Tp: 1600, a: LS("b3")', '{ who: "ba", dn: 1, bot: 1190, a: LS("b3")'),
 ('a: wT("b4", "Lizalica") - 0.05, b: c.take - 0.1,', 'a: wT("b4", "Lizalica") - 0.05, b: LS("m7") - 0.1,'),
 ('by: cam(-6, 372, 2.5), byb: cam(-4, 370, 2.64)', 'by: cam(-4, 396, 2.6), byb: cam(-8, 388, 2.78)'),
])
ed('config.js', [
 ('{ id: "a2", who: "mama", gap: 0.3,', '{ id: "a2", who: "mama", gap: 0.95,'),
 ('{ id: "c3", who: "crveni", gap: 1.1,', '{ id: "c3", who: "crveni", gap: 1.75,'),
 ('c.mres2 = L.e("m6") + 0.06;', 'c.glare = L.e("m6") + 0.12; c.mres2 = L.s("a2") - 0.04;'),
 ('c.take = L.s("m7") - 0.24;', 'c.swap = L.e("m7") + 0.16; c.take = c.swap + 0.3;'),
 ('["take", "flap-short.wav", 0.0, 0.1, 0.0, 0.3],', '["swap", "pop.mp3", 0.0, 0.12, 0.0],\n    ["take", "flap-short.wav", 0.0, 0.1, 0.0, 0.3],'),
])
