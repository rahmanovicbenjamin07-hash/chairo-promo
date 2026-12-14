# round 1: applied once, do not run again
def ed(f, reps):
    s = open(f, encoding='utf8').read()
    for a, b in reps:
        n = s.count(a)
        if n != 1: raise SystemExit(f'{f}: {n} x {a[:70]!r}')
        s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='\n').write(s)
p = 'build_parts/'
ed(p + 'n1_sets.js', [
  ('const CK = { x: 150, y: -70 };', 'const CK = { x: -192, y: -86 };'),
  ('rect(-330, -150, 350, 128, INK, 18) + rect(-320, -140, 330, 108, "none", 12, `stroke="${GOLD}" stroke-width="4"`) + txt(-155, -60,', 'rect(-112, -150, 350, 128, INK, 18) + rect(-102, -140, 330, 108, "none", 12, `stroke="${GOLD}" stroke-width="4"`) + txt(63, -60,'),
  ('CK.x, CK.y, 56)', 'CK.x, CK.y, 46)'),
  ('rect(-64, 66, 336, 534, "#FBF3DF", 6) + rect(-42, 88, 292, 512, "#B9C2C9")', 'rect(-4, 66, 336, 534, "#FBF3DF", 6) + rect(18, 88, 292, 512, "#B9C2C9")'),
  ('rect(-42, 88 + i * 28.4', 'rect(18, 88 + i * 28.4'),
  ('rect(-8, 150, 224, 92, "#D8453C", 10) + txt(104, 210, 38,', 'rect(48, 150, 196, 80, "#D8453C", 10) + txt(146, 202, 31,'),
  # the car: he stands through the sunroof
  ('[-176, 198].map', 'rect(-76, 262, 170, 14, "#8E2C33", 6) + [-176, 198].map'),
  ('  const carDoor = () => path("M-140 384 H-10 V470 H-140Z", "#D8453C") + rect(-140, 380, 130, 10, "#B8333B", 4) + rect(-70, 412, 46, 10, "#B8333B", 5);\n', ''),
  ('  /* the window hole: the best man leans out of it, so the door covers him up to the chest */\n', ''),
  ('lerp(1250, 214,', 'lerp(1250, 196,'),
  ('      { Z: 940, html: svgAt(-700, 0, 1600, 800, `<g id="carA">${carBody()}</g>`), on: (t) => t >= c.car },\n      { Z: 936, html: P2.el("km", LOOK.kum, 0, 0), on: (t) => t >= c.car },\n      { Z: 934, html: svgAt(-700, 0, 1600, 800, `<g id="carB">${carDoor()}</g>` + armP("kmR"',
   '      { Z: 941, html: P2.el("km", LOOK.kum, 0, 0), on: (t) => t >= c.car },\n      { Z: 940, html: svgAt(-700, 0, 1600, 800, `<g id="carA">${carBody()}</g>`), on: (t) => t >= c.car },\n      { Z: 934, html: svgAt(-700, 0, 1600, 800, armP("kmL", LOOK.kum) + armP("kmR"'),
  ('txt(0, 70, 56, "#7A4A5A", "DAMIR I SANJA"', 'txt(0, 60, 54, "#7A4A5A", "DAMIR I SANJA"'),
  ('return s + bottle(10, "#E8805A")', 'return s + `<g id="plat"><g transform="translate(0 -172) scale(1.35)">${roast(0)}</g></g>` + bottle(10, "#E8805A")'),
])
ed(p + 'n2_pose.js', [
  ('lerp(0, -128, E(c.car', 'lerp(-78, -140, E(c.car'),
  (' setA("carB", "transform", `translate(${f1(CX)} ${f1(60 + bo * 0.5 + jx)})`);', ''),
  ('x: CX - 92, y: 742 + jx, s: 0.94', 'x: CX + 8, y: 520 + jx, s: 0.94'),
  ("const K = shoulder(0, 0, 0.94, m, 1), H = k2 ? [CX - 178 + 2 * fl(t, 3), 392 - 12 * E(c.kum, c.kum + 0.2, t)] : [CX - 24, 452];\n", "const KL = shoulder(0, 0, 0.94, m, 0), KR = shoulder(0, 0, 0.94, m, 1), H = k2 ? [CX - 118 + 2 * fl(t, 3), 246 - 12 * E(c.kum, c.kum + 0.2, t)] : [CX - 92, tri ? 320 : 196 + 10 * fl(t, 9)];\n"),
  ('drawArm("kmR", k2 ? shoulder(0, 0, 0.94, m, 0) : K, H, k2 ? 0 : 1, { need: 110, down: 1 });', 'drawArm("kmL", KL, H, 0, { need: 122, down: k2 || tri }); drawArm("kmR", KR, [CX + 92, 322], 1, { need: 120 });'),
  ('setA("bann", "transform", `rotate(', 'setA("plat", "transform", `translate(${f1(lerp(620, -24, E(c.roast, c.roast + 0.4, t, eo)))} 0)`); setA("bann", "transform", `translate(0 ${w ? -120 : 0}) rotate('),
])
ed(p + 'n3_shot.js', [
  ('o0: cam(0, 322, 2.5), o0b: cam(0, 318, 2.66), o1: cam(4, 336, 2.9), o1b: cam(4, 332, 3.0), sp: cam(0, 336, 2.42)', 'o0: cam(36, 268, 1.94), o0b: cam(34, 272, 2.04), o1: cam(22, 318, 2.5), o1b: cam(20, 316, 2.6), sp: cam(16, 336, 2.36)'),
  ('car0: cam(6, 330, 1.95), car0b: cam(16, 326, 2.05), tr: cam(-128, 306, 2.3), km: cam(34, 330, 2.5), kmb: cam(44, 326, 2.62)', 'car0: cam(46, 322, 1.92), car0b: cam(50, 316, 2.0), tr: cam(-140, 306, 2.3), km: cam(56, 284, 2.3), kmb: cam(62, 278, 2.42)'),
  ('s2: cam(84, 388, 3.0), s2b: cam(88, 390, 3.16)', 's2: cam(78, 336, 2.62), s2b: cam(82, 338, 2.74)'),
  ('a0: cam(0, 250, 1.32), a0b: cam(0, 262, 1.42), a1: cam(0, 372, 2.2), a1b: cam(0, 370, 2.3), a2: cam(14, 372, 2.4), a2b: cam(18, 372, 2.5)', 'a0: cam(0, 196, 1.36), a0b: cam(0, 206, 1.46), a1: cam(0, 300, 2.1), a1b: cam(0, 302, 2.2), a2: cam(8, 304, 2.2), a2b: cam(10, 306, 2.32)'),
  ('km: (t) => ({ s: "str", x: carX(t) - 92 })', 'km: (t) => ({ s: "str", x: carX(t) + 8 })'),
  ('dm: () => ({ s: "str", x: DMX(0), y: 250 })', 'dm: (t) => ({ s: "str", x: DMX(t) })'),
  ('bot: 500, a: LS("g1")', 'bot: 590, a: LS("g1")'),
  ('{ who: "km", dn: 1, bot: 560,', '{ who: "km", dn: 1, bot: 480,'),
  ('{ who: "km", dn: 1, bot: 470,', '{ who: "km", dn: 1, bot: 500,'),
  ('{ who: "ed", dn: 1, bot: 420,', '{ who: "ed", Tp: 590,'),
  ('bot: 560, a: LS("h1")', 'bot: 850, a: LS("h1")'), ('bot: 560, a: LS("h2")', 'bot: 850, a: LS("h2")'), ('bot: 560, a: LS("d3")', 'bot: 850, a: LS("d3")'),
  ('1250 + shove', '1300 + shove'),
])
