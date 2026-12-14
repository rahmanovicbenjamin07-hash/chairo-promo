# one-off round 4 (v2): the whole shop answers Mama (already applied, do not run again)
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
 ('{ id: "c3", who: "crveni", gap: 1.5, say: "Mama, zakaži i meni" }', '{ id: "c3", who: "crveni", gap: 1.35, say: "Teta, zakažite i meni" }'),
 ('{ id: "a4", who: "mama", gap: 0.6, say: "Majstore, a jesi li ti jeo" }', '{ id: "a4", who: "mama", gap: 0.3, say: "Hoću, sine. Jeste li svi jeli" }'),
 ('{ id: "b5", who: "frizer", gap: 0.35, say: "Jesam, mama" }', '{ id: "b5", who: "svi", gap: 0.4, say: "Jesmo, mama" }'),
 ('    mama: { provider', '    svi: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+8%", pitch: "-4Hz", volume: "+10%" },   // in the real recording: four men together\n    mama: { provider'),
 ('c.bye = L.s("c3") - 0.44;', 'c.bye = L.s("c3") - 0.5; c.lean = L.s("c3") - 0.2;'),
 ('c.last = L.s("a4") - 0.28;', 'c.last = L.w("a4", "svi") - 0.12;'),
 ('c.mstop4 = c.last; c.mres4 = L.e("b5") + 0.1;', 'c.mstop4 = L.e("a4") - 0.02; c.mres4 = L.s("b5") + 0.02;'),
 ('c.cut, c.bye];', 'c.cut];'),
 ('["last", "pop.mp3", 0.04, 0.12, 0.0],\n    ["bye", "door-bell.mp3", 0.0, 0.07, 0.0, 0.9],', '["bye", "pop.mp3", 0.04, 0.12, 0.0],\n    ["lean", "flap-short.wav", 0.0, 0.1, 0.0, 0.3],\n    ["last", "flap-short.wav", 0.0, 0.1, 0.0, 0.3],'),
])
ed('build_parts/d_chair.js', [('let s = rect(-56, 330, 112, 60, LEATHER, 24) + rect(-20, 350, 40, 40, CHROME2, 6);', 'let s = `<g class="hrest">${rect(-56, 330, 112, 60, LEATHER, 24) + rect(-20, 350, 40, 40, CHROME2, 6)}</g>`;')])
ed('build_parts/w1_sets.js', [
 ('{ Z: 1010, html: P2.el("ba", LOOK.bar, RX, RY) },', '{ Z: 1030, html: P2.el("os", LOOK.old, 0, 0), on: (t) => t >= c.last },\n      { Z: 1016, html: P2.el("rs", LOOK.red, 0, 0), on: (t) => t >= c.lean },\n      { Z: 1010, html: P2.el("ba", LOOK.bar, RX, RY) },'),
 ('on: (t) => t < c.chair || t >= c.bye }', 'on: (t) => t < c.chair }'),
 ('on: (t) => t >= c.cut + 0.55 && t < c.bye }', 'on: (t) => t >= c.cut + 0.55 }'),
 ('armP("mhR", LOOK.medo, 38)}</g>`), on: (t) => t >= c.chair && t < c.bye }', 'armP("mhR", LOOK.medo, 38)}</g>`), on: (t) => t >= c.chair }'),
 ('big(chairBack())), on: (t) => t >= c.chair }', '`<g id="cbBig">${big(chairBack())}</g>`), on: (t) => t >= c.chair }'),
])
ed('build_parts/w2_pose.js', [
 ('|| t >= c.last ? 0 : 1);\n    const sit = t >= c.chair && t < c.bye,', '|| t >= c.bye ? 0 : 1);\n    byId("cbBig").querySelector(".hrest").style.opacity = t >= c.cut + 0.55 ? 0 : 1;\n    const sit = t >= c.chair,'),
 ('last ? [RX + 92, 262 + 1.5 * fl(t, 2.2)]', 'last ? [RX + 88 + 9 * fl(t, 9), 208]'),
 ('look: scared ? -6 : cut ? -6 : last ? 7 :', 'look: scared ? -6 : cut ? -6 : last ? -2 :'),
 ('last ? (t >= LS("b5") - 0.1 ? "smile" : "surprised")', 'last ? (t >= LS("b5") - 0.08 ? "grin" : "smile")'),
 ('cut || scared || last ? 1 : 0)', 'cut || scared ? 1 : 0)'),
 ('setA("bap", "opacity", last ? 1 : 0)', 'setA("bap", "opacity", 0)'),
 ('setA("baF", "opacity", last || (', 'setA("baF", "opacity", ('),
 ('else if (t < c.cut) { m.mood', 'else if (last) { m.mood = "smile"; m.look = t < c.lean + 0.1 ? 5 : t < LE("c3") ? -6 : 5; m.wide = 1.05; m.bob = 2 * Math.abs(fl(t, 5)); }\n    else if (t < c.cut) { m.mood'),
 ('const hold = ', 'const hold = ') if False else ('hold = sit && t >= LS("m5") - 0.1 && t < c.cut, K = sit ? E(LS("m5") - 0.1, LS("m5") + 0.2, t) : 0;', 'hold = last || (sit && t >= LS("m5") - 0.1 && t < c.cut), K = last ? 1 : sit ? E(LS("m5") - 0.1, LS("m5") + 0.2, t) : 0;'),
 ('showL = tk && sit;', 'showL = tk && !last;'),
 ('const onL = t >= c.lolly && t < c.bye,', 'const onL = t >= c.lolly,'),
 ('const LP = tk ?', 'const LP = last ? [-6, 276] : tk ?'),
 ('rotate(${f1(tk ? lerp(-10, -14, got) : -10)})', 'rotate(${f1(last ? -112 + 4 * fl(t, 6) : tk ? lerp(-10, -14, got) : -10)})'),
 ('    /* the giant in the chair */', '''    /* everybody squeezes into the picture */
    if (t >= c.lean) { const k = E(c.lean, c.lean + 0.2, t, (x) => backO(x, 1.2)), ans = t >= LS("b5") - 0.08; P2.pose(byId("rs"), { s: 0.95, x: lerp(-460, -176, k), y: 566, lean: 5, mood: ans ? "grin" : "smile", look: 5, head: 4 + 2 * fl(t, 3), bob: (ans ? 5 : 1.5) * Math.abs(fl(t, 7)), blink: blink(t, 0.5) }); }
    if (t >= c.last) { const k = E(c.last, c.last + 0.2, t, (x) => backO(x, 1.2)), ans = t >= LS("b5") - 0.08; P2.pose(byId("os"), { s: 0.95, x: lerp(-520, -284, k), y: 530, lean: 5, mood: ans ? "grin" : "smile", look: 5, head: 3 + 2 * fl(t, 2.6, 1), bob: (ans ? 5 : 1.5) * Math.abs(fl(t, 7, 1)), blink: blink(t, 1.1) }); }
    /* the giant in the chair */'''),
 ('const last = t >= c.last, tell', 'const last = t >= c.bye, tell'),
 ('|| (last && t < LS("b5") + 0.2) ? "smile"', '|| (last && t < LS("b5") + 0.1) ? (last && t < LE("c3") ? "surprised" : "smile")'),
 ('look: red ? 6 : tell ? 4 : 0', 'look: red ? 6 : tell ? 4 : last ? (t < LE("c3") ? -5 : 2) : 0'),
])
s = open('build_parts/w3_shot.js', encoding='utf8').read()
a = s.index('    if (t < c.last) return full("bench"'); b = s.index('  }\n', s.index('const q = E(c.last, c.last + 0.22'))
s = s[:a] + '''    const q = E(c.bye, c.bye + 0.22, t, eo), y0 = q * HALF + BAR * q, G0 = cam(-34, 270, 1.78), G1 = cam(-40, 266, 1.86);
    return [{ s: "mom", C: drift(SH.m0, t, 0.2), cy: -480 + q * 955, y0: 0, y1: q * HALF }, { s: "sal", C: drift(W(t, SH.k3, M(t, G0, G1, c.bye + 0.2, c.logoUp), c.bye, 0.24), t, 0.3), cy: lerp(960, 1445, q), y0, y1: 1920 }];
''' + s[b:]
open('build_parts/w3_shot.js', 'w', encoding='utf8', newline='\n').write(s)
ed('build_parts/w3_shot.js', [
 ('{ who: "rd", dn: 1, bot: 600, a: LS("c3") - 0.05, b: c.last, lines: ["Mama, zakaži i meni."] }', '{ who: "rs", dn: 1, bot: 1140, a: LS("c3") - 0.05, b: LS("a4") - 0.07, lines: ["Teta, zakažite i meni."] }'),
 ('{ who: "mm", Tp2: 740, a: LS("a4") - 0.05, b: LS("b5") - 0.07, lines: ["Majstore, a jesi", "li ti jeo?"] }', '{ who: "mm", Tp2: 770, a: LS("a4") - 0.05, b: wT("a4", "Jeste") - 0.05, lines: ["Hoću, sine."] },\n    { who: "mm", Tp2: 770, a: wT("a4", "Jeste") - 0.05, b: LS("b5") - 0.07, lines: ["Jeste li svi jeli?"] }'),
 ('bot: 1190, a: LS("b5") - 0.05, b: c.logoUp, lines: ["Jesam, mama."]', 'bot: 1130, a: LS("b5") - 0.05, b: c.logoUp, lines: ["Jesmo, mama!"]'),
 ('mm: () => ({ s: "mom", x: 0 }) };', 'mm: () => ({ s: "mom", x: 0 }), rs: () => ({ s: "sal", x: -170 }) };'),
 ('[c.ask, c.chair, c.cut, c.bye, c.last].map', '[c.ask, c.chair, c.cut].map'),
])
