# one-off fixes after sweep a1/a2 (already applied, do not run again)
def ed(f,p):
    s=open(f,encoding='utf8').read()
    for a,b in p: assert s.count(a)==1,(f,s.count(a),a); s=s.replace(a,b)
    open(f,'w',encoding='utf8').write(s)
ed('build_parts/t1_sets.js',[
 ('P2.el("ta", LOOK.bar','P2.el("tarB", LOOK.bar'),('TX = 60,','TX = 88,'),
 ('`<g transform="translate(0 0)">${chairBack()}','`<g transform="translate(0 196) scale(.68)">${chairBack()}'),
 ('rect(x0, yb, w, 700, WINED)','rect(x0, yb, w, 1700, WINED)'),
 ('''      { Z: 1180, html: P2.el("dn2"''','''      { Z: 1300, html: svgAt(-3000, 560, 6000, 1500, planks(610, 1900, 660, { tones: ["#C98B54", "#BF7F49", "#D3985F", "#B87843"] })) },
      { Z: 1180, html: P2.el("dn2"'''),
 ('P2.el("em3", LOOK.emir, 66, 452 + 40) + svgAt(-400, 100, 800, 700, chairBack()) + P2.el("oc", LOOK.oldc, 0, 640) + svgAt(-400, 100, 800, 700, chairFront() + `<g id="cape3">${cape()}</g>`) + svgAt(-500, -100, 1000, 900,','P2.el("em3", LOOK.emir, 66 + CX3, 452 + 40) + svgAt(-400 + CX3, 100, 800, 700, `<g transform="translate(${CX3} 0)">${chairBack()}</g>`) + P2.el("oc", LOOK.oldc, CX3, 640) + svgAt(-400, 100, 900, 700, `<g id="cape3" transform="translate(${CX3} 0)">${chairFront()}${cape()}</g>`) + svgAt(-500, -100, 1000, 900, `<g transform="translate(${CX3} 0)">` +'),
 ('fingers("clpf", S.b)}</g>` + armP("e3R", LOOK.emir, 31))','fingers("clpf", S.b)}</g>` + armP("e3R", LOOK.emir, 31) + "</g>")'),
 ('  function callSet() {','  const CX3 = 128;\n  function callSet() {'),
 ('rainG("rnB", 60, 1500, 1500, 4)','rainG("rnB", 150, 1500, 1500, 4)'),('rainG("rnF", 34, 1200, 1400, 6)','rainG("rnF", 70, 1200, 1400, 6)'),
 ('armP("dkL", LOOK.dinoG2) + `<g id="emHand">${zArm("emH", "#F7F3E8", S.b, 30)}</g>` + armP("dkR", LOOK.dinoG2)','armP("dkL", LOOK.dinoG2) + armP("dkR", LOOK.dinoG2) + `<g id="emHand">${zArm("emH", "#FFFFFF", S.b, 30)}</g>`'),
])
ed('build_parts/t2_pose.js',[
 ('byId("ta")','byId("tarB")'),
 ('E(0, 0.2, t)); point = 1;','E(-0.25, 0.06, t)); point = 1;'),
 ('drawArm("dnL", A, HL, 0, { need: 138, palm: pl }); drawArm("dnR", B, HR, 1, { need: 138, palm: pr });','const kc = cel ? E(LS("e4") + 0.1, LS("e4") + 0.26, t) : 0, ku = hid ? E(c.niko, c.niko + 0.16, t) : vid ? E(c.vidi, c.vidi + 0.2, t) : kc;\n    drawArm("dnL", A, HL, 0, { need: 138, palm: pl, elbow: kc > 0.4 ? [XH - 98, 306] : null }); drawArm("dnR", B, HR, 1, { need: 138, palm: pr, elbow: ku > 0.4 ? [XH + 100, 312] : null });'),
 ('translate(${f1(20 + on * 4 * fl(t, 80))} 446)','translate(${f1(-82 + on * 4 * fl(t, 80))} 446)'),
 ('const X = 66, Y = 492; P2.pose','const X = 66, Y = 492; P2.pose'),
 ('JX = NX + 96, JY = 486','JX = NX + 82, JY = 478'),
 ('drawArm("emH", [-112, 470], L2([-112, 474], [JX + 4, JY - 12 + 2 * fl(t, 4)], kv), 1, { need: 60, sleeve: 0.5 })','drawArm("emH", [-84, 494], L2([-88, 494], [JX + 2, JY - 10 + 2 * fl(t, 4)], kv), 1, { need: 40, sleeve: 0.45 })'),
 ('mood: aj ? (t >= c.look3 ? "sad" : "innocent") : vr ? "flat" : caught ? "innocent" : n2 ? "flat" : "smile", look: aj ? 0','mood: aj ? (t >= c.look3 ? "sad" : "innocent") : vr ? "flat" : caught ? "innocent" : t >= c.slob ? (t > LS("e11") + 0.35 ? "grin" : "innocent") : n2 ? "flat" : "smile", look: aj || (t >= c.slob && !vr) ? 0'),
 ('lookY: aj ? 0 : caught ? 3 : 5, head: aj ? 4','lookY: aj || (t >= c.slob && !vr) ? 0 : caught ? 3 : 5, head: aj ? 4'),
])
ed('build_parts/t3_shot.js',[
 ('z2: cam(XE - 4, 290, 4.0, 4), z3: cam(XE, 283, 6.1, -2), z3b: cam(XE, 283, 6.4, -2)','z2: cam(XE - 4, 288, 4.4, 4), z3: cam(XE, 278, 7.4, -2), z3b: cam(XE, 278, 7.9, -2)'),
 ('c0: cam(14, 296, 2.1, 0, 800), c0b: cam(16, 290, 2.3, 0, 800), w0: cam(0, 292, 1.95, 0, 900), w0b: cam(8, 286, 2.12, 0, 900)','c0: cam(14, 262, 2.0, 0, 800), c0b: cam(10, 256, 2.16, 0, 800), w0: cam(0, 296, 2.2, 0, 900), w0b: cam(10, 290, 2.42, 0, 900)'),
 ('e2: cam(2, 330, 2.75), e2b: cam(2, 326, 2.95)','e2: cam(2, 330, 2.75), e2b: cam(2, 326, 2.95), s2: cam(34, 250, 2.02), s2b: cam(36, 244, 2.16)'),
 ('j0: cam(-50, 296, 1.94), j0b: cam(-44, 290, 2.06)','j0: cam(-30, 262, 1.98), j0b: cam(-14, 246, 2.2)'),
 ('    if (t < c.vrati) return full("new", drift(M(t, SH.e2, SH.e2b, c.niko2, c.vrati), t, 0.2));','    if (t < c.slob) return full("new", drift(M(t, SH.e2, SH.e2b, c.niko2, c.slob), t, 0.2));\n    if (t < c.vrati) return full("new", drift(W(t, SH.e2b, M(t, SH.s2, SH.s2b, c.slob, c.vrati), c.slob, 0.22), t, 0.2));'),
 ('W(t, SH.e2b, M(t, SH.v0','W(t, SH.s2b, M(t, SH.v0'),
 ('{ who: "es", dn: 1, bot: 440, a: LS("e9")','{ who: "es", Tp: 1400, a: LS("e9")'),('{ who: "es", dn: 1, bot: 440, a: LS("e10")','{ who: "es", Tp: 1400, a: LS("e10")'),('{ who: "es", dn: 1, bot: 440, a: LS("e11")','{ who: "es", Tp: 1400, a: LS("e11")'),
 ('who: "ta", dn: 1, bot: 560','who: "ta", dn: 1, bot: 420'),
 ('em3: () => ({ x: 66,','em3: () => ({ x: 194,'),
])
