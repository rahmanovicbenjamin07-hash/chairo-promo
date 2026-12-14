# one-off round 5 (v2): the friend in the bush after his haircut, "Tiho. Mužjak laže." (already applied, do not run again)
def ed(f, reps):
    s = open(f, encoding='utf8', newline='').read(); crlf = '\r\n' in s; s = s.replace('\r\n', '\n')
    for a, b in reps:
        assert s.count(a) == 1, (f, s.count(a), a[:80]); s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='').write(s.replace('\n', '\r\n') if crlf else s)
ed('lib/film.js', [
 ('tl.fromTo(id("flow"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2, ease: "power3.out", ...IR }, o.done);', 'tl.fromTo(id("flow"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.14, ease: "power2.out", ...IR }, o.done - 0.04);   // no empty screen between the two'),
 ('{ autoAlpha: 1, duration: 0.01, ...IR }, o.done);', '{ autoAlpha: 1, duration: 0.01, ...IR }, o.done - 0.08);'),
 ('[[".rise", 0], [".rise2", 0.05], [".rise3", 0.1], [".rise4", 0.15]]', '[[".rise", -0.07], [".rise2", -0.04], [".rise3", -0.01], [".rise4", 0.03]]'),
 ('{ opacity: 1, y: 0, duration: 0.24, ease: "power3.out", ...IR }, o.done + d)', '{ opacity: 1, y: 0, duration: 0.17, ease: "power3.out", ...IR }, o.done + d)'),
])
ed('config.js', [
 ('gap: 0.72, say: "Broji protivnike"', 'gap: 0.6, say: "Broji suparnike"'),
 ('say: "Mužjak rezerviše"', 'say: "Mužjak zakazuje"'),
 ('gap: 0.62, say: "Mužjak zove"', 'gap: 0.5, say: "Mužjak zove"'),
 ('gap: 0.9, say: "Brate, šta', 'gap: 0.8, say: "Brate, šta'),
 ('gap: 0.85, say: "Tiho. Još jedan"', 'gap: 0.7, say: "Tiho. Još jedan"'),
 ('gap: 1.0, say: "Obojica', 'gap: 0.9, say: "Obojica'),
 ('    { id: "s5", who: "samir", gap: 0.42, say: "Ne znam ga" },\n', '    { id: "s5", who: "samir", gap: 0.42, say: "Ne znam ga" },\n    { id: "t5", who: "tarik", gap: 0.42, say: "Tiho. Mužjak laže" },\n'),
 ('c.hide = L.e("s5") + 0.2; ', 'c.bush2 = L.s("t5") - 0.28;                        // the friend in the bush: a clean haircut, the pigeon stayed\n    c.hide = L.e("t5") + 0.3; '),
 ('c.vf2, c.date];', 'c.vf2, c.date, c.bush2];'),
])
ed('build_parts/m1_look.js', [('    edo: { shirt', '    tarC: { shirt: "#6FA3CF", top: "hoodie", acc2: "#4F83B0", hair: "clean", hairC: TN, skin: S.a, pants: "#3A3F4A", browC: "#7A4A22", browW: 8, belt: false },\n    edo: { shirt')])
ed('build_parts/m5_date.js', [('  function poseDate(t) {', '''  /* ---------- the bush at the date: he is shaved, the pigeon is still there ---------- */
  function bush2Set() {
    makeSet("bush2", [
      { Z: 1700, html: svgAt(-4000, -3000, 8000, 4600, housesB("#9CB4DE", "#C4C6E6")) },
      { Z: 1250, html: svgAt(-1000, -200, 2000, 500, garland()) },
      { Z: 1090, html: svgAt(-1100, 200, 2200, 1200, bush(HB - 70, 5, "#3B7A54", "#2F6746", "#4E9468")) },
      { Z: 1000, html: P2.el("tn", LOOK.tarC, TX, TY) + svgAt(-400, -300, 900, 1000, pigeon("pgn")) },
      { Z: 985, html: svgAt(-400, -300, 900, 1100, armP("tnL", LOOK.tarC) + armP("tnR", LOOK.tarC)) },
      { Z: 960, html: svgAt(-1100, 300, 2200, 1300, bush(HB, 31, "#4A8F63", "#3B7A54", "#63AB7C")) },
    ]);
  }
  function poseBush2(t) {
    const u = E(c.bush2, c.bush2 + 0.26, t, (x) => backO(x, 1.4)), lz = t >= cut("t5", "Mužjak");
    const s = { noL: 1, noR: 1, y: lerp(110, 0, u), bob: 1.2 * fl(t, 2), mood: lz ? "smirk" : "innocent", look: lz ? (inW(t, cut("t5", "Mužjak"), cut("t5", "Mužjak") + 0.42) ? -6 : 0) : 0, wide: lz ? 1 : 1.15, head: 1.6 * fl(t, 2), blink: 0 };
    P2.pose(byId("tn"), s); const A = shoulder(TX, TY, 1, s, 0), B = shoulder(TX, TY, 1, s, 1);
    drawArm("tnL", A, [TX - 70, TY - 84 + s.y], 0, { need: 128 }); drawArm("tnR", B, [TX + 150, TY - 130 + s.y], 1, { need: 132 });
    const ph = Math.floor(t * 2.6) % 3 === 0 ? 9 : 0; setA("pgn", "transform", `translate(${f1(TX + 2 + s.head * 2.4)} ${f1(TY - 432 + 2 + s.y - s.bob)})`); setA("pgnH", "transform", `translate(${ph} ${ph ? 3 : 0})`);
  }
  function poseDate(t) {''')])
ed('build_parts/m4_shot.js', [
 ('c.deny, c.logoUp), c.deny, 0.24);', 'c.deny, c.bush2), c.deny, 0.24);\n    if (t >= c.bush2) return { s: "bush2", C: hand(M(SH.se, SH.seb, c.bush2, c.logoUp), 0.8) };'),
 ('shopSet(); dateSet();', 'shopSet(); dateSet(); bush2Set();'), ('date: poseDate };', 'date: poseDate, bush2: poseBush2 };'),
 ('lines: ["Broji protivnike."]', 'lines: ["Broji suparnike."]'),
 ('b: c.tapZ + 0.04, lines: ["Mužjak rezerviše."], bot: 736', 'b: Math.min(c.tapZ - 0.12, LE("t3") + 0.1), lines: ["Mužjak zakazuje."], bot: 720'),
 ('b: c.logoUp, lines: ["Ne znam ga."], at: LE("s5") },', 'b: c.bush2, lines: ["Ne znam ga."], at: LE("s5") },\n    { who: "cam", a: LS("t5") - 0.05, b: cut("t5", "Mužjak"), lines: ["Tiho."] },\n    { who: "cam", a: cut("t5", "Mužjak"), b: c.logoUp, lines: ["Mužjak laže."] },'),
])
