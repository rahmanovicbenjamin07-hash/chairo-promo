# one-off: t3_shot.js from ko-ja's y3_shot.js (already applied, do not run again)
s=open('../ko-ja/build_parts/y3_shot.js',encoding='utf8').read()
def cut(a,b,new):
    global s
    i=s.index(a); j=s.index(b,i); s=s[:i]+new+s[j:]
def ed(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
cut('  const SH = {','  let camNow','''  const EY = 290;
  const SH = {
    o0: cam(-34, 306, 2.1), o0b: cam(-38, 304, 2.18), pt: cam(XH + 12, 258, 3.7, -3), ptb: cam(XH + 12, 256, 3.9, -3), nk: cam(XH + 2, 284, 3.0), nkb: cam(XH + 2, 280, 3.16),
    z1: cam(XE, 296, 2.7, -4), z2: cam(XE - 4, 290, 4.0, 4), z3: cam(XE, 283, 6.1, -2), z3b: cam(XE, 283, 6.4, -2), nj: cam(XH, 292, 3.1), njb: cam(XH, 288, 3.4),
    p0: cam(PXS[0] - 6, PY + 4, 4.5, -2, 1300), p1: cam(PXS[1], PY + 4, 4.6, 1, 1300), p2: cam(PXS[2] + 4, PY + 4, 4.9, -1, 1300), ce: cam(-6, 298, 2.2), ceb: cam(-20, 290, 2.5), zv: cam(XH + 4, 296, 2.75), zvb: cam(XH + 4, 292, 2.95),
    c0: cam(14, 296, 2.1, 0, 800), c0b: cam(16, 290, 2.3, 0, 800), w0: cam(0, 292, 1.95, 0, 900), w0b: cam(8, 286, 2.12, 0, 900), w1: cam(WXE - 10, 286, 2.8, 0, 860), w1b: cam(WXE - 6, 284, 3.3, 0, 860),
    vi: cam(XH + 4, 280, 3.1), vib: cam(XH + 4, 276, 3.35), gs: cam(XE - 2, 288, 3.6, 3), gsb: cam(XE - 2, 286, 4.0, 3), iz: cam(-4, 304, 2.06), izb: cam(-8, 302, 2.12),
    r0: cam(0, 330, 1.96), r0b: cam(0, 318, 2.16), n0: cam(-84, 342, 1.78), n0b: cam(-70, 336, 1.9), y1: cam(NX, 312, 2.7, 4, 960), y2: cam(NX + 4, 306, 4.0, -4, 960), y3: cam(NX, 302, 5.6, 2, 960), y3b: cam(NX, 302, 5.9, 2, 960),
    e2: cam(2, 330, 2.75), e2b: cam(2, 326, 2.95), v0: cam(-104, 352, 2.04), v0b: cam(-104, 346, 2.3), j0: cam(-50, 296, 1.94), j0b: cam(-44, 290, 2.06),
  };
''')
cut('    if (t < c.peep) return full','  }\n\n  /* ================= the line between','''    if (t < c.point) return full("old", drift(M(t, SH.o0, SH.o0b, 0, c.point), t, 0.3));
    if (t < c.niko) return full("old", W(t, SH.o0b, M(t, SH.pt, SH.ptb, c.point, c.niko), c.point, 0.16, eo));
    if (t < c.tz1) return full("old", drift(W(t, SH.ptb, M(t, SH.nk, SH.nkb, c.niko, c.tz1), c.niko, 0.18), t, 0.2));
    /* the soap zoom: one, two, three */
    if (t < c.tz2) return full("old", snap(SH.z1, t, c.tz1)); if (t < c.tz3) return full("old", snap(SH.z2, t, c.tz2)); if (t < c.nije) return full("old", snap(M(t, SH.z3, SH.z3b, c.tz3, c.nije), t, c.tz3));
    if (t < c.pics) return full("old", drift(M(t, SH.nj, SH.njb, c.nije, c.pics), t, 0.2));
    if (t < c.cel) { const d = (c.cel - c.pics) / 3, a1 = c.pics + d, a2 = a1 + d; return full("old", t < a1 ? slide(SH.p0, c.pics) : t < a2 ? W(t, SH.p0, SH.p1, a1, 0.2) : W(t, SH.p1, SH.p2, a2, 0.2)); }
    if (t < c.zvao) return full("old", drift(M(t, SH.ce, SH.ceb, c.cel, c.zvao), t, 0.3));
    if (t < c.p14) return full("old", drift(W(t, SH.ceb, M(t, SH.zv, SH.zvb, c.zvao, c.p14), c.zvao, 0.18), t, 0.3));
    if (t < c.win) return full("p14", drift(M(t, SH.c0, SH.c0b, c.p14, c.win), t, 0.2));
    if (t < c.bolji) return full("win", slide(drift(M(t, SH.w0, SH.w0b, c.win, c.phOut), t, 0.3), c.win));
    if (t < c.vidi) return full("win", drift(M(t, SH.w1, SH.w1b, c.bolji, c.vidi), t, 0.2));
    if (t < c.gasp) return full("old", drift(M(t, SH.vi, SH.vib, c.vidi, c.gasp), t, 0.2));
    if (t < c.izl) return full("old", snap(M(t, SH.gs, SH.gsb, c.gasp, c.izl), t, c.gasp));
    if (t < c.rain) return full("old", jolt(W(t, SH.gsb, M(t, SH.iz, SH.izb, c.izl, c.rain), c.izl, 0.16, eo), t, c.izl + 0.1, 1.2));
    if (t < c.nova) return full("out", jolt(drift(M(t, SH.r0, SH.r0b, c.rain, c.nova), t, 0.3), t, c.rain, 1.2));
    if (t < c.ty1) return full("new", slide(drift(M(t, SH.n0, SH.n0b, c.nova, c.ty1), t, 0.3), c.nova));
    if (t < c.ty2) return full("new", snap(SH.y1, t, c.ty1)); if (t < c.ty3) return full("new", snap(SH.y2, t, c.ty2)); if (t < c.niko2) return full("new", snap(M(t, SH.y3, SH.y3b, c.ty3, c.niko2), t, c.ty3));
    if (t < c.vrati) return full("new", drift(M(t, SH.e2, SH.e2b, c.niko2, c.vrati), t, 0.2));
    if (t < c.aja) return full("new", drift(W(t, SH.e2b, M(t, SH.v0, SH.v0b, c.vrati, c.aja), c.vrati, 0.3), t, 0.3));
    return full("new", drift(W(t, SH.v0b, M(t, SH.j0, SH.j0b, c.aja, c.logoUp), c.aja, 0.2), t, 0.3));
''')
ed('    const inn = ','    const snap = (C, t, t0) => { const q = E(t0, t0 + 0.1, t, eo); return Object.assign({}, C, { z: 1000 - (1000 - C.z) / lerp(0.84, 1, q) }); };\n    const inn = ')
ed('doorSet(); peepSet(); barBuild();','oldSet(); winSet(); callSet(); outSet(); newSet(); barBuild();')
ed('{ hall: poseHall, peep: posePeep }','{ old: poseOld, win: poseWin, p14: poseCall, out: poseOut, new: poseNew }')
ed('[c.back, c.wife1, c.day2]','[c.pics, c.win, c.nova]')
cut('  const HEAD = {','  const BF = 60','''  const HEAD = { dn: () => ({ x: XH }), em: () => ({ x: XE }), em2: () => ({ x: WXE, Z: 860 }), dn2: () => ({ x: WXD, Z: 1180 }), em3: () => ({ x: 66, Z: 1120 }), dk: () => ({ x: NX, Z: 960 }), es: () => ({ x: 0 }), ta: () => ({ x: TX }) };
  const BUBS = [
    { who: "em", dn: 1, bot: 560, a: -1, b: LS("d1") - 0.06, lines: ["Ko te šišao?!"] },
    { who: "dn", dn: 1, bot: 560, a: LS("d1") - 0.05, b: c.tz1, lines: ["Niko."] },
    { who: "em", dn: 1, bot: 420, plain: 1, a: LS("e2") - 0.05, b: c.nije, lines: ["Pogledaj me u oči."] },
    { who: "dn", dn: 1, bot: 560, a: LS("d2") - 0.05, b: c.pics, lines: ["Nije to", "što misliš."] },
    { who: "em", plain: 1, dn: 1, bot: 420, a: LS("e3") - 0.05, b: c.cel, lines: ["Osam godina", "te šišam!"] },
    { who: "em", dn: 1, bot: 560, a: LS("e4") - 0.05, b: c.zvao, lines: ["Ćelu sam ti krio!"] },
    { who: "dn", dn: 1, bot: 560, a: LS("d3") - 0.05, b: c.p14, lines: ["Zvao sam te"] },
    { who: "em3", plain: 1, dn: 1, bot: 420, a: c.p14, b: LS("e5") - 0.07, lines: ["četrnaest puta!"] },
    { who: "em3", dn: 1, bot: 420, a: LS("e5") - 0.05, b: c.win, lines: ["Radio sam!"] },
    { who: "em2", dn: 1, bot: 560, a: LS("e6") - 0.05, b: LS("d4") - 0.06, lines: ["Gdje si ga našao?"] },
    { who: "dn2", dn: 1, bot: 560, a: LS("d4") - 0.05, b: c.phIn + 0.04, lines: ["Na Chairu."] },
    { who: "em2", dn: 1, bot: 500, a: LS("e7") - 0.05, b: c.vidi, lines: ["Je l' bolji od mene?"] },
    { who: "dn", dn: 1, bot: 520, a: LS("d5") - 0.05, b: c.gasp + 0.02, lines: ["Pa... vidi."] },
    { who: "em", dn: 1, bot: 560, a: LS("e8") - 0.05, b: c.rain, lines: ["Izlazi!"] },
    { who: "dk", dn: 1, bot: 560, a: LS("d6") - 0.05, b: c.spin + 0.16, lines: ["Dobar dan,", "imam u pet!"] },
    { who: "dk", dn: 1, bot: 420, plain: 1, a: LS("d7") - 0.05, b: c.niko2, lines: ["Ko te to šiša?!"] },
    { who: "es", dn: 1, bot: 440, a: LS("e9") - 0.05, b: LS("e10") - 0.07, lines: ["Niko."] },
    { who: "es", dn: 1, bot: 440, a: LS("e10") - 0.05, b: c.slob, lines: ["Nije to", "što misliš."] },
    { who: "es", dn: 1, bot: 440, a: LS("e11") - 0.05, b: c.vrati, lines: ["Bio je slobodan", "u pola pet."] },
    { who: "es", dn: 1, bot: 440, a: LS("e12") - 0.05, b: wT("e12", "Slobodan") - 0.06, lines: ["Vrati mi se."] },
    { who: "es", dn: 1, bot: 440, a: wT("e12", "Slobodan") - 0.06, b: c.aja, lines: ["Slobodan sam", "u petak u pet."] },
    { who: "ta", dn: 1, bot: 560, a: LS("t1") - 0.05, b: c.logoUp - 0.05, lines: ["A ja?"] },
  ];
''')
ed('h = HEAD[B.who](t), p = PANELS.find((q) => q.s === h.s) || PANELS[0], k = 1000 / (1000 - p.C.z)','h = HEAD[B.who](t), p = PANELS[0], k = 1000 / ((h.Z || 1000) - p.C.z)')
open('build_parts/t3_shot.js','w',encoding='utf8').write(s)
a=open('../ko-ja/build_parts/assemble.py',encoding='utf8').read()
a=a.replace('door2d','soap2d').replace('"Ko ja?"','"Ko te šišao?"').replace("'y1_sets.js', 'e_cape.js', 'g_arms.js', 'h_cam.js', 'y2_pose.js', 'y3_shot.js'","'d_chair.js', 't1_sets.js', 'e_cape.js', 'g_arms.js', 'h_cam.js', 't2_pose.js', 't3_shot.js'").replace('a phone call splits the picture: shot(t) returns a LIST of panels,\n   each with its own set, camera and cut.','a TV soap: the triple zoom, the wind that only blows for one man, curtains, a chair that turns.')
open('build_parts/assemble.py','w',encoding='utf8').write(a)
