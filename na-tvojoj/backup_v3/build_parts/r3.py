# round 3 (after the blind viewer): applied once, do not run again
exec(open('build_parts/r1.py', encoding='utf8').read().split("ed(p + 'n1_sets.js'")[0])
ed('config.js', [
  ('say: "Mislio sam da si gotov"', 'say: "Mislio sam da si se ošišao"'),
  ('gap: 0.62, say: "Kume, svatovi kreću u dva"', 'gap: 0.56, say: "Kume, vjenčanje je u dva"'),
  ('gap: 0.62, say: "I ja sam na svadbi"', 'gap: 0.56, say: "I ja sam na svadbi"'),
  ('gap: 0.95, say: "Na tvoju"', 'gap: 0.85, say: "Na tvoju"'),
  ('gap: 1.25, say: "Nisam u salonu', 'gap: 1.75, say: "Nisam u salonu'),
  ('gap: 1.0, say: "Majstore, gdje si? Ženim se danas" },', 'gap: 0.9, say: "Majstore, gdje si? Ženim se danas" },\n    { id: "b5", who: "majstor", gap: 0.5, say: "Na svadbi sam" },'),
  ('c.hall = L.s("h1") - 0.72;', 'c.hall = L.s("h1") - 1.3;                          // first the couple: the finished haircut'),
  ('c.table = L.s("h1") - 0.22;', 'c.table = L.s("h1") - 0.3;'),
  ('c.logoUp = c.stare + 1.0;', 'c.logoUp = L.e("b5") + 0.42;'),
])
ed(p + 'n1_sets.js', [
  ('"</g>" + clockG("ck", CK.x, CK.y, 46)', '"</g>" + `<g id="ckG">${clockG("ck", CK.x, CK.y, 46)}</g>`'),
  ('txt(146, 202, 31,', 'txt(146, 200, 27,'),
  ('{ Z: 1000, html: P2.el("a2", LOOK.f2, 0, GY) }', '{ Z: 1000, html: P2.el("a2", LOOK.f2, 0, GY) + svgAt(-400, -100, 800, 800, scissG("sc2") + armP("a2R", LOOK.f2)) }'),
  ('{ Z: 1000, html: P2.el("a3", LOOK.f3, 0, GY) }', '{ Z: 1000, html: P2.el("a3", LOOK.f3, 0, GY) + svgAt(-400, -100, 800, 800, scissG("sc3") + armP("a3R", LOOK.f3)) }'),
  ('clockG("sc", 250, -200, 56)', 'clockG("sc", 286, -60, 56)'),
])
ed(p + 'n2_pose.js', [
  ('setA("sgn", "opacity", t < c.car ? 1 : 0);', 'setA("sgn", "opacity", t < c.car ? 1 : 0); setA("ckG", "opacity", t >= c.tri && t < c.kum + 0.1 ? 0 : 1);'),
  ('L2(rest, [X + 34, 398], up)', 'L2(rest, [X + 34, 404], up)'),
  ('{ need: 130, down: t < c.split });', '{ need: 130, down: t < c.split, elbow: t < c.split && up > 0.02 ? L2([X + 84, 430], [X + 88, 448], up) : null });'),
  ('fk = [lerp(BX + 60, BX + 30, m0), lerp(458, 420, m0)]', 'fk = [lerp(BX + 60, BX + 18, m0), lerp(458, 440, m0)]'),
  ('poseClock("sc", 250, -200,', 'poseClock("sc", 286, -60,'),
  ('const V = [176, 470]', 'const V = [172, 292]'),
  ('translate(${f1(W[0] - 2)} ${f1(W[1] - 118)})', 'translate(${f1(W[0] + 4)} ${f1(W[1] + 102 * (0.5 + 0.5 * out))})'),
  ('setA("edF", "transform", `translate(${f1(W[0])} ${f1(W[1] - 2)})`)', 'setA("edF", "transform", `translate(${f1(W[0])} ${f1(W[1] + 8)}) rotate(90)`)'),
  ('    if (n === "w2") P2.pose(byId("a2"), { ear: 1,', '    const snip = (id, arm, H, rot) => { const st = { bob: 0 }, k = Math.max(0, fl(t, 18)); drawArm(arm, shoulder(0, GY, 1, st, 1), H, 1, { need: 130 }); setA(id, "transform", `translate(${f1(H[0])} ${f1(H[1])}) rotate(${f1(rot)}) translate(0 -18)`); setA(`${id}A`, "transform", `rotate(${f1(-14 * k)})`); setA(`${id}B`, "transform", `rotate(${f1(14 * k)})`); };\n    if (n === "w2") snip("sc2", "a2R", [104 + 8 * fl(t, 7), 262], 10); if (n === "w3") snip("sc3", "a3R", [100, 290 + 4 * fl(t, 5)], 8);\n    if (n === "w2") P2.pose(byId("a2"), { ear: 1, noR: 1,'),
  ('bob: 4 * Math.abs(fl(t, 6)), blink: blink(t, 0.2), armR: -140 + 14 * fl(t, 11)', 'blink: blink(t, 0.2)'),
  ('P2.pose(byId("a3"), { ear: 1, mood: "smirk", head: 2.5 * fl(t, 3), bob: 1.6 * fl(t, 2.6), armR: -30 + 10 * fl(t, 5),', 'P2.pose(byId("a3"), { ear: 1, noR: 1, mood: "smirk", head: 2.5 * fl(t, 3),'),
])
ed(p + 'n3_shot.js', [
  ('a0: cam(0, 196, 1.36), a0b: cam(0, 206, 1.46), a1: cam(0, 300, 2.1), a1b: cam(0, 302, 2.2), a2: cam(8, 304, 2.2), a2b: cam(10, 306, 2.32)', 'a0: cam(0, 118, 3.5, 0, 1240), a0b: cam(0, 126, 3.2, 0, 1240), a1: cam(0, 266, 2.06), a1b: cam(0, 270, 2.16), a2: cam(8, 272, 2.2), a2b: cam(10, 276, 2.32)'),
  ('C = W(t, SH.a0b', 'C = W(t, SH.a0b') if False else ('c.table, c.down), c.table, 0.3)', 'c.table, c.down), c.table, 0.36)'),
  ('lines: ["Mislio sam da si gotov."]', 'lines: ["Mislio sam", "da si se ošišao."]'),
  ('lines: ["Kume, svatovi", "kreću u dva!"]', 'lines: ["Kume, vjenčanje", "je u dva!"]'),
  ('bot: 850, a: LS("h1")', 'bot: 894, a: LS("h1")'), ('bot: 850, a: LS("h2")', 'bot: 894, a: LS("h2")'), ('bot: 850, a: LS("d3")', 'bot: 894, a: LS("d3")'),
  ('b: c.logoUp, lines: ["Ženim se danas!"] },', 'b: LS("b5") - 0.07, lines: ["Ženim se danas!"] },\n    { who: "mb", Tp: 700, a: LS("b5") - 0.05, b: c.logoUp, lines: ["Na svadbi sam."] },'),
])
