# round 3 (after the blind viewer): applied once, do not run again
import re
def ed(f, reps):
    s = open(f, encoding='utf8').read()
    for a, b in reps:
        n = s.count(a)
        if n != 1: raise SystemExit(f'{f}: {n} x {a[:70]!r}')
        s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='\n').write(s)

ed('config.js', [
  ('    edo: { provider', '    lejla: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+10%", pitch: "+4Hz" },\n    edo: { provider'),
  ('    { id: "n3", who: "tarik", gap: 0.4, say: "Prilazi" },\n', ''),
  ('id: "n4", who: "tarik", gap: 0.3', 'id: "n4", who: "tarik", gap: 0.72'),
  ('id: "n5", who: "tarik", gap: 0.5', 'id: "n5", who: "tarik", gap: 0.42'),
  ('id: "n7", who: "tarik", gap: 0.5', 'id: "n7", who: "tarik", gap: 0.42'),
  ('gap: 0.62, say: "Tri sata. Mužjak zove"', 'gap: 0.62, say: "Mužjak zove"'),
  ('id: "s1", who: "samir", gap: 1.0', 'id: "s1", who: "samir", gap: 0.9'),
  ('say: "U Čeiru imaju dva termina, u pet i u pola šest" },', 'say: "U Čeiru ima mjesta za obojicu" },\n    { id: "t3", who: "tarik", gap: 0.42, say: "Mužjak rezerviše" },'),
  ('    { id: "b2", who: "edo", gap: 0.7, say: "Čujem te" },\n', '    { id: "b2", who: "edo", gap: 0.7, say: "Čujem te" },\n    { id: "t4", who: "tarik", gap: 0.5, say: "Prvi dejt. Zasad ide dobro" },\n    { id: "l1", who: "lejla", gap: 0.55, say: "Ko je ono u žbunju" },\n    { id: "s5", who: "samir", gap: 0.42, say: "Ne znam ga" },\n'),
  ('["mstop3", "mres3"]]', '["mstop3", "mres3"], ["mstop4", "mres4"]]'),
  ('c.app1 = L.s("n3") - 0.16;', 'c.app1 = L.s("n4") - 0.56;'),
  ('c.call = L.w("n8", "Mužjak") - 0.16;', 'c.call = L.s("n8") + 0.06;'),
  ('c.phIn = L.w("s3", "imaju") - 0.06;', 'c.phIn = L.e("s3") - 0.06;'),
  ('c.tapZ = L.e("s3") + 0.02;', 'c.tapZ = L.e("t3") + 0.06;'),
  ('c.fic = L.e("b2") + 0.14;\n    c.logoUp = c.fic + 0.8;', '/* the date: the same hidden phone, the same question */\n    c.date = L.e("b2") + 0.14;\n    c.caught = L.s("l1") - 0.12;\n    c.mstop4 = c.caught - 0.02;\n    c.deny = L.s("s5") - 0.16;\n    c.hide = L.e("s5") + 0.2;                          // the leaves close\n    c.mres4 = c.hide;\n    c.logoUp = c.hide + 0.34;'),
  ('c.shop, c.vf2];', 'c.shop, c.vf2, c.date];'),
  ('["fic", "flap-light.wav", 0.0, 0.16, 0.0, 0.5],', '["caught", "pop.mp3", 0.0, 0.1, 0.0],\n    ["hide", "flap-light.wav", 0.0, 0.18, 0.0, 0.5],'),
])

p = 'build_parts/'
ed(p + 'm1_look.js', [
  ('tar: { shirt: "#4E8C6A", top: "hoodie", acc2: "#3B7054"', 'tar: { shirt: "#6FA3CF", top: "hoodie", acc2: "#4F83B0"'),
  ('    teen: {', '    maj: { shirt: "#F4F1EA", top: "tee", hair: "dome", hairC: "#C9CED3", stache: "#C9CED3", skin: S.a, pants: "#2B2B33", apron: "#7A4A5A", browC: "#A9B1B7", browW: 7, belt: false },\n    lej: { shirt: "#8E6AAE", top: "sweater", acc2: "#F4EEE2", hair: "mbun", hairC: "#5A2E1E", skin: S.a, pants: "#2B3A55", browC: "#4A2416", lashes: 1, lipC: "#B5483F", earrings: "#E7C266", browW: 5, belt: false },\n    teen: {'),
])
s = open(p + 'm2_sets.js', encoding='utf8').read()
s = s[:s.index('  /* the last picture: the new whisperer')]
open(p + 'm2_sets.js', 'w', encoding='utf8', newline='\n').write(s)
ed(p + 'm2_sets.js', [
  ('QY)).join(""), on: (t) => t < c.call - 0.1 }', 'QY)).join(""), on: (t) => t < c.three }'),
  ('P2.el("fe", LOOK.edo, -104, 424) + P2.el("fcl", LOOK.w2, -196, 492), on: (t) => t >= c.call - 0.1 }', 'P2.el("fe", LOOK.maj, -104, 424) + P2.el("fcl", LOOK.w2, -196, 492), on: (t) => t >= c.three }'),
  ('armP("feL", LOOK.edo, 24) + armP("feR", LOOK.edo, 24)', 'armP("feL", LOOK.maj, 24) + armP("feR", LOOK.maj, 24)'),
  ('`<g id="fph">', '`${rect(-420, 340, 800, 40, "#C48B54")}${rect(-420, 340, 800, 8, "#DDA76C")}<g id="fph">'),
  ('opacity="0"/>`).join("")}`), on: (t) => t >= c.call - 0.1 }', 'opacity="0"/>`).join("")}`), on: (t) => t >= c.three }'),
  ('miniPhone("smp") + `<g id="roseG">', 'miniPhone("smp") + `<g id="smF">${fingers("smf", S.a)}</g>` + `<g id="roseG">'),
])
s = open(p + 'm3_pose.js', encoding='utf8').read()
s = s[:s.index('  /* ---------- behind the ficus')]
open(p + 'm3_pose.js', 'w', encoding='utf8', newline='\n').write(s)
ed(p + 'm3_pose.js', [
  ('if (t < c.call - 0.1) QK', 'if (t < c.three) QK'),
  ('translate(${f1(2 + bzz)} 332)', 'translate(${f1(14 + bzz)} 318)'),
  ('translate(${f1(20 + 12 * i)} 344)', 'translate(${f1(34 + 12 * i)} 330)'),
  ('[X + 128, 330], E(c.run + 0.1, c.face, t));', '[X + 98, 322], E(c.run + 0.1, c.face, t));'),
  ('[X - 128, 330], E(c.run', '[X - 98, 322], E(c.run'),
  ('let L = [X - 62, 470], R', 'let EL = null, L = [X - 62, 470], R'),
  ('206], k);\n', '206], k); if (k > 0.02) EL = L2([X - 62, 420], [X - 122, 290], k);\n'),
  ('drawArm("smL", A, L, 0, { need: 136 });', 'drawArm("smL", A, L, 0, { need: 136, elbow: EL });'),
  ('rotate(${f1(12 - 60 * (1 - pL))})`);\n', 'rotate(${f1(12 - 60 * (1 - pL))})`); setA("smF", "opacity", a === 2 ? 1 : 0); setA("smF", "transform", `translate(${f1(L[0] + 2)} ${f1(L[1] - 4)}) rotate(${f1(12 - 60 * (1 - pL))})`);\n'),
  ('[TX - 70, TY - 130 + s.y]', '[TX - 70, TY - 84 + s.y]'),
])
ed(p + 'm4_shot.js', [
  (' f0: cam(10, 296, 3.3), f0b: cam(10, 294, 3.5),', ' d0: cam(-6, 318, 2.1), d0b: cam(6, 310, 2.22), d1: cam(26, 296, 2.62), d1b: cam(22, 294, 2.72), d2: cam(-22, 294, 2.72), d2b: cam(-24, 292, 2.8),'),
  ('      else if (t < c.call) C0 = W(SH.n1, M(SH.ck, SH.ckb, c.three, c.call), c.three, 0.2);\n      else if (t < c.ring) C0 = W(SH.ckb, M(SH.c0, SH.c0b, c.call, c.ring), c.call, 0.3);', '      else if (t < c.ring) C0 = M(SH.c0, SH.c0b, c.three, c.ring);'),
  ('    if (t < c.fic) {\n', '    if (t < c.date) {\n'),
  ('M(SH.v1, SH.v1b, c.near, c.fic)', 'M(SH.v1, SH.v1b, c.near, c.date)'),
  ('    return { s: "fic", C: drift(M(SH.f0, SH.f0b, c.fic, c.logoUp), t, 0.3) };', '    const D0 = t < c.caught ? M(SH.d0, SH.d0b, c.date, c.caught) : t < c.deny ? W(SH.d0b, M(SH.d1, SH.d1b, c.caught, c.deny), c.caught, 0.18, (x) => backO(x, 0.7)) : W(SH.d1b, M(SH.d2, SH.d2b, c.deny, c.logoUp), c.deny, 0.24);\n    return { s: "date", C: hand(D0, 0.8) };'),
  ('|| inW(t, c.vf2, c.fic);', '|| inW(t, c.vf2, c.logoUp);'),
  ('lerp(0.3, 1, E(0, 0.42, t, eo)) : t < c.rev', 'Math.min(lerp(0.3, 1, E(0, 0.42, t, eo)), t < c.three ? lerp(1, 0.12, E(c.three - 0.2, c.three, t, ei)) : lerp(0.12, 1, E(c.three, c.three + 0.34, t, eo))) : t < c.rev'),
  ('t < c.fic ? lerp(0.35, 1, E(c.vf2, c.vf2 + 0.34, t, eo)) : lerp(0.3, 0.84, E(c.fic + 0.04, c.fic + 0.34, t, (x) => backO(x, 1))));', 't < c.date ? lerp(0.35, 1, E(c.vf2, c.vf2 + 0.34, t, eo)) : t < c.hide ? lerp(0.2, 1, E(c.date, c.date + 0.36, t, eo)) : lerp(1, 0.12, E(c.hide, c.hide + 0.3, t, e3)));'),
  (': 2 + t - c.vf2; return', ': t < c.date ? 2 + t - c.vf2 : 1440 + t - c.date; return'),
  ('t >= c.three + 0.2 && t < c.shop', 't >= c.three && t < c.shop'),
  ('shopSet(); ficSet();', 'shopSet(); dateSet();'),
  ('shop: poseShop, fic: poseFic', 'shop: poseShop, date: poseDate'),
  ('y: RY - 400 * RS }),\n', 'y: RY - 400 * RS }),\n    dl: () => ({ Zl: 1000, x: DX, y: DGY - 440 }), ds: () => ({ Zl: 1000, x: -DX, y: DGY - 440 }),\n'),
  ('    { who: "cam", a: LS("n3") - 0.05, b: LS("n4") - g, lines: ["Prilazi…"] },\n', ''),
  ('    { who: "cam", a: LS("n8") - 0.05, b: cut("n8", "Mužjak"), lines: ["Tri sata."] },\n    { who: "cam", a: cut("n8", "Mužjak"), b:', '    { who: "cam", a: LS("n8") - 0.05, b:'),
  ('{ who: "sm", a: LS("s1") - 0.05, b: c.rev, lines: ["Brate, šta radiš", "u žbunju?"], at: LE("s1"), bot: 470 }', '{ who: "up", a: LS("s1") - 0.05, b: c.rev, lines: ["Brate, šta radiš", "u žbunju?"], Tp: 1300, tx: 560 }'),
  ('b: c.phIn + 0.02, lines: ["U Chairu…"], at: LS("s3") + 0.2, bot: 400 },', 'b: c.phIn + 0.02, lines: ["U Chairu ima", "mjesta za obojicu."], at: LS("s3") + 0.2, bot: 440 },\n    { who: "cam", a: LS("t3") - 0.05, b: c.tapZ + 0.04, lines: ["Mužjak rezerviše."], bot: 830 },'),
  ('b: c.fic, lines: ["Čujem te."], at: LE("b2") },', 'b: c.date, lines: ["Čujem te."], at: LE("b2") },\n    { who: "cam", a: LS("t4") - 0.05, b: cut("t4", "Zasad"), lines: ["Prvi dejt."] },\n    { who: "cam", a: cut("t4", "Zasad"), b: c.caught, lines: ["Zasad ide dobro."] },\n    { who: "dl", a: LS("l1") - 0.05, b: LS("s5") - g, lines: ["Ko je ono", "u žbunju?"], at: LE("l1") - 0.2 },\n    { who: "ds", a: LS("s5") - 0.05, b: c.logoUp, lines: ["Ne znam ga."], at: LE("s5") },'),
])
ed(p + 'i_bub.js', [
  ('B.Bm = 1446;', 'B.Bm = B.bot || 1446;'),
  ('if (B.who === "up") { tx = 640;', 'if (B.who === "up") { tx = B.tx || 640;'),
  ('off = me ? false :', 'off = me || B.who === "up" ? false :'),
])
ed(p + 'assemble.py', [("'m3_pose.js', 'h_cam.js'", "'m3_pose.js', 'm5_date.js', 'h_cam.js'")])
