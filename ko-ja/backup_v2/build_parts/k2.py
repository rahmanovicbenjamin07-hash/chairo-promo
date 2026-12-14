# one-off round 2: the second half mirrors the first (already applied, do not run again)
def ed(f, reps):
    s = open(f, encoding='utf8').read()
    for a, b in reps:
        assert s.count(a) == 1, (f, s.count(a), a[:90]); s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='\n').write(s)
def cut_between(f, a, b, new):
    s = open(f, encoding='utf8').read(); i = s.index(a); j = s.index(b, i); open(f, 'w', encoding='utf8', newline='\n').write(s[:i] + new + s[j:])
ed('config.js', [
 ('say: "Moj muž je kosmat"', 'say: "Moj muž je čupav"'), ('say: "Ni telefon te ne zna"', 'say: "Ni telefon te ne poznaje"'), ('say: "Našao sam u Čeiru, danas na pauzi"', 'say: "Našao sam preko Čeira, danas na pauzi"'),
 ('L.w("z3", "kosmat") - 0.1', 'L.s("z3") + 0.3'), ('L.w("h4", "Čeiru") - 0.16', 'L.w("h4", "Čeira") - 0.16'),
 ('''    { id: "z9", who: "zena", gap: 0.16, say: "Ja" },
    { id: "z10", who: "zena", gap: 0.85, say: "Primjećuješ li nešto" },
    { id: "h7", who: "muz", gap: 1.7, say: "Rođendan" },
''', '''    { id: "z9", who: "zena", gap: 0.14, say: "Ja" },
    { id: "h7", who: "muz", gap: 0.16, say: "Ko ja" },
    { id: "z10", who: "zena", gap: 0.14, say: "Tvoja žena" },
    { id: "h8", who: "muz", gap: 0.5, say: "Moja žena je kovrdžava" },
    { id: "h9", who: "muz", gap: 0.42, say: "Kad mi je rođendan" },
    { id: "z11", who: "zena", gap: 0.08, say: "Dvanaestog maja, u osam i petnaest" },
    { id: "h10", who: "muz", gap: 0.75, say: "Ona je" },
    { id: "z12", who: "zena", gap: 0.85, say: "A meni" },
'''),
 ('say: "Ko je" },\n    { id: "z9"', 'say: "Ko je" },\n    { id: "z9"'),
])
cut_between('config.js', '    c.open2 = ', '    c.logoUp = ', '''    c.peep2 = L.e("z10") + 0.1;                        // now he is at the peephole
    c.test2 = L.s("h9") - 0.2;                         // the two strips again, swapped
    c.mstop3 = L.e("z11") + 0.02;
    c.it2 = L.s("h10") - 0.2;
    c.mres3 = L.e("h10") + 0.04;
    c.open2 = L.e("h10") + 0.06;
    c.meni = L.s("z12") - 0.12;
    c.mstop4 = L.e("z12") + 0.02;
    c.him3 = L.e("z12") + 0.08;                        // his face
    c.slam = c.him3 + 1.15;                            // he closes the door, slowly
    c.mres4 = c.slam + 0.06;
''')
ed('config.js', [
 ('["mstop3", "mres3"]]', '["mstop3", "mres3"], ["mstop4", "mres4"]]'), ('c.logoUp = c.slam + 0.75;', 'c.logoUp = c.slam + 0.6;'),
 ('    ["kid", "snip.wav", 0.0, 0.1, 0.0, 0.3], ["kid", "snip.wav", 0.4, 0.1, 0.0, 0.3],\n', '    ["peep2", "pop.mp3", 0.0, 0.12, 0.0],\n'),
 ('["slam", "thud.wav", 0.0, 0.3, 0.0]', '["slam", "click-soft.mp3", -0.02, 0.2, 0.0]'),
 ('c.test, c.day2];', 'c.test, c.day2, c.test2];'),
])
ed('build_parts/y1_sets.js', [
 ('her2: { shirt: "#C8475E", top: "coat", acc2: "#FBF3DF"', 'her2: { shirt: "#E7B23C", top: "sweater", acc2: "#FBF3DF"'), ('skin: S.a, pants: "#3A3F4A", browC: "#9A6420"', 'skin: S.a, pants: "#5A4A78", browC: "#9A6420"'),
 ('${portrait("ph1", LOOK.himB, 2, 10, 104)}', '<g id="phA">${portrait("ph1", LOOK.himB, 2, 10, 104)}</g><g id="phB">${portrait("ph4", LOOK.him, 4, 18, 96)}</g>'),
 ('${rect(0, 166, 168, 456, "#A8693A", 4)}', '${rect(0, 146, 168, 476, "#A8693A", 4)}'),
 ('armP("pmR", LOOK.him, 42)) },', 'armP("pmR", LOOK.him, 42)), on: (t) => t < c.day2 },\n      { Z: 1000, html: P2.el("pw", LOOK.her2, 0, 520) + svgAt(-600, -300, 1200, 1300, armP("pwL", LOOK.her2, 42) + armP("pwR", LOOK.her2, 42)), on: (t) => t >= c.day2 },'),
])
s = open('build_parts/y2_pose.js', encoding='utf8').read()
# arms of the sceptical wife: one hand on the hip, one at the chin
for a, b in [('cr ? [XI + 30, 452]', 'cr ? [XI - 58, 484]'), ('0, { need: cr ? 150 : 136, down: cr }); drawArm("wfR", D, cr ? [XI - 34, 462]', '0, { need: 136 }); drawArm("wfR", D, cr ? [XI + 22, 333]'), ('1, { need: cr ? 150 : 136, down: cr });', '1, { need: 136 });'), (': [s.x + 70, 470]; drawArm("hmR", B, hr, 1, { need: 140 });', ': [s.x + 56, 492]; drawArm("hmR", B, hr, 1, { need: t >= 0.34 && hr[1] > 480 ? 124 : 140 });'),
 ('setA("day1", "opacity", d2 ? 0 : 1);', 'setA("phA", "opacity", d2 ? 0 : 1); setA("phB", "opacity", d2 ? 1 : 0); setA("day1", "opacity", d2 ? 0 : 1);'),
 ('* (1 - E(c.slam - 0.12, c.slam, t, (x) => x * x))', '* (1 - E(c.slam - 0.62, c.slam, t, (x) => x * x))'), ('spring(t, c.slam, 30, 9)', '0.4 * spring(t, c.slam, 30, 9)'),
 ('show = d2 && t >= c.kid && t < c.slam;', 'show = false;'), ('mood: d2 ? (show ? (t >= c.guess ? "shock" : "innocent") : "grin")', 'mood: d2 ? (t >= c.him3 ? "fear" : t >= c.open2 ? "grin" : "innocent")'),
]:
    assert s.count(a) == 1, (s.count(a), a); s = s.replace(a, b)
i = s.index('    } else {\n      const lookn'); j = s.index('  function posePeep(t)')
s = s[:i] + '''    } else {
      /* the other way round: he plays her part */
      const cr = t >= c.peep2 && t < c.open2, fr = t >= c.him3, h = { noL: 1, noR: 1, bob: 1.3 * fl(t, 2.2) * (fr ? 0.3 : 1), mood: t < c.peep2 ? "surprised" : t < LE("z11") - 0.5 ? "smirk" : t < c.it2 ? "shock" : t < c.open2 ? "bored" : fr ? "fear" : "grin", look: t >= c.it2 && t < c.open2 ? 0 : fr ? (t > c.slam - 0.7 ? 0 : -6) : -6, faceX: t >= c.it2 && t < c.open2 ? 0 : -6, head: -2 + 2 * fl(t, 1.8) * (fr ? 0.3 : 1), wide: fr ? 1.24 : 1, pupS: fr ? 0.7 : 1, blink: fr ? 0 : blink(t, 0.3), sweat: fr ? ((t - c.him3) / 1.2) % 1 : 0 };
      P2.pose(byId("h2"), h); const A = shoulder(XI, GY, 1, h, 0), B = shoulder(XI, GY, 1, h, 1), cl = fr ? E(c.slam - 0.8, c.slam - 0.55, t) : 0;
      drawArm("h2L", A, cl ? L2([XI - 60, 490], [XI - 96, 404], cl) : [XI - 60, 490], 0, { need: 132 }); drawArm("h2R", B, cr ? [XI + 22, 333] : [XI + 60, 490], 1, { need: 136 });
      const me = t >= c.meni, w = { noL: 1, noR: 1, bob: 1.3 * fl(t, 2.1), mood: t < c.peep2 ? "smile" : me ? (t >= c.him3 ? "smirk" : "innocent") : t >= c.open2 ? "happy" : "stern", look: 6, faceX: 6, head: me ? 5 : 2 * fl(t, 2), blink: me ? 0 : blink(t, 0.8) };
      P2.pose(byId("w2"), w); const C = shoulder(XO, GY, 1, w, 0), D = shoulder(XO, GY, 1, w, 1), up = t >= c.open2 && !me;
      drawArm("w2L", C, up ? [XO - 70, 300 + 4 * fl(t, 6)] : [XO - 58, 486], 0, { need: 134 }); drawArm("w2R", D, t < c.day2 + 0.6 ? [-34 + 10 * fl(t, 42), 318] : up ? [XO + 70, 300 + 4 * fl(t, 6, 1)] : me ? [XO + 58, 486] : [XO + 56, 490], 1, { need: 134 });
    }
  }
''' + s[j:]
a = '  function posePeep(t) {\n'; assert s.count(a) == 1
s = s.replace(a, a + '''    if (t >= c.day2) {
      const ans = t >= LS("z11") - 0.06, w = { s: 1.5, noL: 1, noR: 1, bob: (ans && t < LE("z11") ? 5 * Math.abs(fl(t, 9)) : 2 * fl(t, 2.2)), mood: t < c.test2 ? (t < LS("h8") + 0.5 ? "grin" : "flat") : ans ? (t < LE("z11") ? "stern" : "smirk") : "flat", look: 0, head: ans && t < LE("z11") ? 4 * fl(t, 9) : 2 * fl(t, 2), blink: ans ? 0 : blink(t, 0.6), wide: 1.05 };
      P2.pose(byId("pw"), w); const A = shoulder(0, 520, 1.5, w, 0), B = shoulder(0, 520, 1.5, w, 1), wv = t < LS("h8") + 0.5; drawArm("pwL", A, [-120, 350], 0, { need: 190 }); drawArm("pwR", B, wv ? [150, 24 + 12 * fl(t, 10)] : ans ? [140, 70 + 10 * fl(t, 9)] : [120, 350], 1, { need: 196, palm: wv, point: !wv && ans });
      setA("pph", "opacity", 0); setA("pphF", "opacity", 0); return;
    }
''')
open('build_parts/y2_pose.js', 'w', encoding='utf8', newline='\n').write(s)
ed('build_parts/y3_shot.js', [
 ('n2: cam(XI + 42, 296, 2.6), n2b: cam(XI + 46, 300, 2.85)', 'n2: cam(XI - 4, 268, 2.8), n2b: cam(XI - 4, 262, 3.1)'),
 ('if (t < c.him1) return full("hall", slide(drift(M(t, SH.w1, SH.w1b, c.wife1, c.him1), t, 0.3), c.wife1));', 'if (t < c.both) return full("hall", slide(drift(M(t, SH.w1, SH.w1b, c.wife1, c.both), t, 0.3), c.wife1));\n    if (t < c.him1) return full("hall", drift(W(t, SH.w1b, M(t, SH.a0, SH.a0b, c.both, c.him1), c.both, 0.22), t, 0.3));'),
 ('W(t, SH.w1b, M(t, SH.m1, SH.m1b, c.him1, c.test), c.him1, 0.24)', 'W(t, SH.a0b, M(t, SH.m1, SH.m1b, c.him1, c.test), c.him1, 0.24)'),
])
s = open('build_parts/y3_shot.js', encoding='utf8').read()
i = s.index('    if (t < c.notice) return'); j = s.index('  }\n', s.index('c.slam, 2));'))
s = s[:i] + '''    if (t < c.peep2) return full("hall", slide(jolt(drift(M(t, SH.b0, SH.b0b, c.day2, c.peep2), t, 0.3), t, c.day2 + 0.26, 0.8), c.day2));
    if (t < c.test2) return full("peep", drift(inn(SH.pe, SH.peb, c.peep2, c.test2), t, 0.3));
    if (t < c.it2) { const q = E(c.test2, c.test2 + 0.18, t, eo), z = sm(c.test2, c.it2, t); return [{ s: "hall", C: drift(mixC(SH.tw, SH.twb, z), t, 0.3), cy: HALF / 2, x: (1 - q) * -1100, y0: 0, y1: HALF }, { s: "peep", C: drift(mixC(SH.tm, SH.tmb, z), t, 0.3), cy: 1445, x: (1 - q) * 1100, y0: HALF + BAR, y1: 1920 }]; }
    if (t < c.open2) return full("hall", drift(M(t, SH.tw, SH.w1b, c.it2, c.open2), t, 0.3));
    if (t < c.meni) return full("hall", drift(W(t, SH.w1b, M(t, SH.b0, SH.b0b, c.open2, c.meni), c.open2, 0.26), t, 0.3));
    if (t < c.him3) return full("hall", drift(W(t, SH.b0b, M(t, SH.n1, SH.n1b, c.meni, c.him3), c.meni, 0.2), t, 0.3));
    if (t < c.slam - 0.62) return full("hall", drift(W(t, SH.n1b, M(t, SH.n2, SH.n2b, c.him3, c.slam - 0.6), c.him3, 0.2), t, 0.3));
    return full("hall", jolt(drift(W(t, SH.n2b, SH.e0, c.slam - 0.62, 0.3), t, 0.3), t, c.slam, 0.8));
''' + s[j:]
i = s.index('    { who: "pm", plain: 1'); j = s.index('    { who: "out", dn: 1, bot: 590, a: LS("h3")')
s = s[:i] + '    { who: "off", plain: 1, dn: 1, bot: 1560, a: c.photo + 0.02, b: c.back, lines: ["Moj muž je čupav."] },\n' + s[j:]
i = s.index('    { who: "out", dn: 1, bot: 590, a: LS("z9")'); j = s.index('  ];\n', i)
s = s[:i] + '''    { who: "out", dn: 1, bot: 590, a: LS("z9") - 0.04, b: LS("h7") - 0.05, lines: ["Ja."] },
    { who: "in", dn: 1, bot: 590, a: LS("h7") - 0.05, b: LS("z10") - 0.05, lines: ["Ko ja?"] },
    { who: "out", dn: 1, bot: 590, a: LS("z10") - 0.05, b: c.peep2 + 0.02, lines: ["Tvoja žena!"] },
    { who: "pm", plain: 1, dn: 1, bot: 420, a: LS("h8") - 0.05, b: c.test2, lines: ["Moja žena", "je kovrdžava."] },
    { who: "in", Tp2: 760, a: LS("h9") - 0.05, b: LS("z11") - 0.04, lines: ["Kad mi je rođendan?"] },
    { who: "pm", Tp: 1680, a: LS("z11") - 0.04, b: wT("z11", "osam") - 0.12, lines: ["Dvanaestog maja,"] },
    { who: "pm", Tp: 1680, a: wT("z11", "osam") - 0.12, b: c.it2, lines: ["u osam i petnaest!"] },
    { who: "in", dn: 1, bot: 610, a: LS("h10") - 0.05, b: c.open2 + 0.12, lines: ["Ona je."] },
    { who: "out", dn: 1, bot: 600, a: LS("z12") - 0.05, b: c.him3 + 0.02, lines: ["A meni?"] },
''' + s[j:]
s = s.replace('lines: ["Ni telefon", "te ne zna."]', 'lines: ["Ni telefon te", "ne poznaje."]').replace('{ who: "in", dn: 1, bot: 610, a: LS("z6")', '{ who: "in", dn: 1, bot: 590, a: LS("z6")').replace('lines: ["Našao sam", "u Chairu!"]', 'lines: ["Našao sam", "preko Chaira!"]')
open('build_parts/y3_shot.js', 'w', encoding='utf8', newline='\n').write(s)
ed('config.js', [('    c.him1 = L.s("h4") - 0.14;', '    c.both = L.s("z6") - 0.16;\n    c.him1 = L.s("h4") - 0.14;')])
