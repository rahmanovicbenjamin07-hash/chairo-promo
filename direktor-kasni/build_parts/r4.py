def ed(f, pairs):
    s = open(f, encoding='utf8').read()
    for p in pairs:
        a, b = p[0], p[1]; n = p[2] if len(p) > 2 else 1
        assert s.count(a) == n, (f, s.count(a), a); s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='\n').write(s)
ed('lib/people2d.js', [('    half: (c) => `', '''    /* direktor-kasni: he left in the middle of the haircut: curls on the viewer's left, short on the right */
    halfcurl: (c) => `<path d="M76 44 Q136 46 135 102 Q129 76 112 70 Q96 66 74 68Z" fill="${c}"/><path d="M138 106 Q141 84 132 72 L129 104Z" fill="${c}" opacity=".5"/><g fill="${c}"><circle cx="40" cy="70" r="25"/><circle cx="62" cy="50" r="27"/><circle cx="30" cy="93" r="16"/><circle cx="74" cy="58" r="16"/><circle cx="27" cy="114" r="10"/></g><path d="M86 42 V70" stroke="rgba(0,0,0,.12)" stroke-width="4" stroke-linecap="round"/>`,
    half: (c) => `''')])
ed('config.js', [
 ('"Gore. Kažu da je direktor grozan"', '"Gore. Kažu da je direktor strašan"'),
 ('gap: 0.72, say: "Grozan"', 'gap: 0.72, say: "Strašan"'), ('say: "Užasan"', 'say: "Užas"'), ('say: "Eto, grozan"', 'say: "Eto, strašan"'),
 ('say: "Zakazaću drugi, na Čeiru"', 'say: "Ništa. Ima drugi na Čeiru"'),
 ('gap: 1.15, say: "Izvinite', 'gap: 2.05, say: "Izvinite'), ('say: "Dakle, ja sam grozan"', 'say: "Znači, ja sam strašan"'), ('say: "Grozno dobar"', 'say: "Strašno dobar"'),
 ('gap: 1.95, say: "Drago', 'gap: 1.7, say: "Drago'),
 ('say: "Nije grozan"', 'say: "Nije strašan"'), ('say: "Vidjećeš u ponedjeljak"', 'say: "Čekaj ponedjeljak"'),
 ('c.atD = L.s("r6") - 0.75;', 'c.atD = L.e("a8") + 0.3;'),
 ('c.turn = L.s("r6") + 0.1;', 'c.turn = c.out2 + 0.5; c.see = L.s("r6") - 0.72;       // he turns, smiles, and only then knows the face'),
 ('c.mstop2 = c.ding;', 'c.mstop2 = L.s("r6") - 0.72;'),
])
ed('build_parts/u1_house.js', [
 ('hair: "curly", hairC: GREY, stache: GREYD', 'hair: "halfcurl", hairC: GREY, stache: GREYD'),
 ('P2.el("drK", LOOK.dir, 0, 0, 1)', 'P2.el("drK", Object.assign({}, LOOK.dir, { hair: "curly" }), 0, 0, 1)'),
 ('room(0, "#F6C7A6", "#D98E6A", shop)', 'room(0, "#BFDDEB", "#7FACC6", shop)'), ('room(1, "#C5E6E4", "#8FC3C4", zub)', 'room(1, "#F6D3D2", "#E0A0A2", zub)'),
 ('rect(-62, -456, 204, 262, "#D8EEF0", 14)', 'rect(-62, -456, 204, 262, "#EAF6F6", 14)'),
 ('<g id="plH" transform="translate(0 -126)">${line("M0 0 Q40 -40 66 -86", "#3F7A49", 9)}<g transform="translate(62 -82) rotate(58)">${path("M0 10 Q-30 -22 0 -62 Q30 -22 0 10Z", "#6BB176")}${line("M0 0 V-46", "rgba(0,0,0,.14)", 4)}</g></g></g>`; }', '</g>`; }\n  /* the leaf he shakes hands with: drawn over his hand, like fingers */\n  const plantHand = () => `<g transform="translate(${PLX} ${F3})"><g id="plH" transform="translate(0 -126)">${line("M0 0 Q34 -50 58 -84", "#3F7A49", 11)}<g transform="translate(52 -78) rotate(74)">${path("M0 12 Q-34 -16 0 -66 Q34 -16 0 12Z", "#6BB176")}${line("M0 4 V-48", "rgba(0,0,0,.16)", 4)}</g></g></g>`;'),
 ('armP("adL", LOOK.adi) + armP("adR", LOOK.adi))', 'armP("adL", LOOK.adi) + armP("adR", LOOK.adi) + plantHand())'),
 ('armP("drL", LOOK.dir) + armP("drR", LOOK.dir))', '`<g id="phD">${rect(-19, -40, 38, 72, "#16181B", 8)}${rect(-15, -35, 30, 60, "#5B7FA8", 5)}</g>` + armP("drL", LOOK.dir) + armP("drR", LOOK.dir))'),
])
ed('build_parts/u2_pose.js', [
 ('poseClock("kc", 250, F(2) - 420,', 'poseClock("kc", 250, -420,'),
 ('a = -2.7 + (i * 2.4) / 11', 'a = -2.8 + (i * 1.7) / 11'),
 ('vis("sci", true); sci(', 'vis("sci", armed); vis("cmb", armed); sci('),
 (' : t >= c.shop2 - 0.2 && t < c.phOut ? [SX - 84, -214 + 4 * fl(t, 6)] : [SX - 64, -140];', ' : [SX - 62, -132];'),
 ('Object.assign({ need: 138 }, oL)', 'Object.assign({ need: o2 }, oL)'), ('Object.assign({ need: 138 }, oR)', 'Object.assign({ need: o2 }, oR)'),
 ('HL, HR, oL = {}, oR = {}) =>', 'HL, HR, oL = {}, oR = {}, o2 = 138) =>'),
 ('arms2("adL", "adR", X, Y, a, L, R, oL, oR); }', 'const sw = 3 * fl(t, 2.2); arms2("adL", "adR", X, Y, a, L || [X - 58 + sw, Y - 126], R || [X + 58 + sw, Y - 126], Object.assign({}, oL, L ? { need: 138 } : {}), Object.assign({}, oR, R ? { need: 138 } : {}), 106); }'),
 # the director: the phone in his hand, the palm on his own line, the handshake
 ('R = [X + 44, Y - 226]; oR = { elbow: [X + 88, Y - 150] };', 'R = [X + 16, Y - 214]; oR = { elbow: [X + 92, Y - 158] };'),
 ('if (t >= c.red && t < c.froze) {', 'setA("phD", "transform", `translate(${f1(X + 4)} ${f1(Y - 226)}) rotate(-12)`); if (t >= c.red && t < c.froze) {'),
 ('vis("drL", d.on); vis("drR", d.on);', 'vis("drL", d.on); vis("drR", d.on); vis("phD", d.on && b2 && t > LS("r5") - 0.15);'),
 ('lookY: b2 && t > LS("r5") ? 6', 'lookY: b2 && t > LS("r5") ? 7'),
 ('R = [X + 12, Y - 272]; oR = { elbow: [X + 94, Y - 182] };', 'R = [X + 8, Y - 262]; oR = { elbow: [X + 94, Y - 182], point: 1 };'),
 # Adi: he smiles at the stranger, then he sees who it is
 ('caught = t >= c.red && t < c.gd,', 'caught = t >= c.see && t < c.gd,'),
 ('t < c.red ? "smile" : caught ? (t < c.froze ? "shock" : "fear")', 't < c.see ? "grin" : caught ? (t < c.red ? "shock" : "fear")'),
 ('caught ? (t < c.froze ? 6 : 0)', 'caught ? (t < c.froze ? 6 : 0)'),
 ('E(c.prim + 0.1, c.prim + 0.24, t)); }', 'E(c.prim, c.prim + 0.16, t)); }'),
 ('[DRS - 106, Y - 204 + 6 * fl(t, 18)]', '[DRS - 104, Y - 206 + 6 * fl(t, 18)]'),
 ('L2([X - 62, Y - 128], [X - 100, Y - 206], E(c.prim, c.prim + 0.16, t))', 'L2([X - 62, Y - 128], [X - 100, Y - 206 + 6 * fl(t, 18)], E(c.prim, c.prim + 0.16, t))'),
 ('plant) { L = [PLX + 74, F3 - 214 + 7 * fl(t, 13)]; }', 'plant) { L = [PLX + 76, F3 - 212 + 9 * fl(t, 13)]; }'),
 ('L = [PLX + 78, F3 - 206]; }', 'L = [PLX + 80, F3 - 208]; }'),
 ('shake ? 6 * fl(t, 13) : 1.5', 'shake ? 5 * fl(t, 13) : 1.5'),
])
ed('build_parts/u3_shot.js', [
 ('nr: cam(172, K3 - 268, 1.34), nrb: cam(176, K3 - 270, 1.42)', 'pl: cam(6, K3 - 276, 2.36), plb: cam(6, K3 - 278, 2.5), nr: cam(176, K3 - 268, 1.42), nrb: cam(180, K3 - 270, 1.5), dl: cam(DRS - 30, K3 - 296, 2.7), dlb: cam(DRS - 26, K3 - 298, 2.95)'),
 ('if (t < c.out2) return H(M(t, SH.nr, SH.nrb, c.near, c.out2));', 'if (t < LE("a8") + 0.02) return D(M(t, SH.pl, SH.plb, c.near, LE("a8")));\n    if (t < c.out2) return H(M(t, SH.nr, SH.nrb, LE("a8"), c.out2));'),
 ('    if (t < c.red) return D(W(t, SH.nrb, M(t, SH.ou, SH.oub, c.out2, c.red), c.out2, 0.3), 0.2);\n    if (t < c.dak) return H(W(t, SH.oub, M(t, SH.rd, SH.rdb, c.red, c.dak), c.red, 0.24));',
  '    if (t < c.see) return D(W(t, SH.nrb, M(t, SH.ou, SH.oub, c.out2, c.see), c.out2, 0.3), 0.2);\n    if (t < LS("r6") - 0.1) return H(W(t, SH.oub, M(t, SH.rd, SH.rdm, c.see, LS("r6")), c.see, 0.2));\n    if (t < c.froze) return D(M(t, SH.dl, SH.dlb, LS("r6") - 0.1, c.froze), 0.2);\n    if (t < c.dak) return H(M(t, SH.rdm, SH.rdb, c.froze, c.dak));'),
 ('rdb: cam(ADX, K3 - 316, 5.6)', 'rdm: cam(ADX, K3 - 310, 4.0), rdb: cam(ADX, K3 - 316, 5.6)'),
 ('lines: ["Kažu da je", "direktor grozan."]', 'lines: ["Kažu da je", "direktor strašan."]'), ('lines: ["Grozan?"]', 'lines: ["Strašan?"]'), ('lines: ["Užasan."]', 'lines: ["Užas."]'), ('lines: ["Eto. Grozan."]', 'lines: ["Eto. Strašan."]'),
 ('lines: ["Zakazaću drugi."]', 'lines: ["Ništa. Ima drugi."]'), ('lines: ["Dakle, ja sam", "grozan?"]', 'lines: ["Znači, ja sam", "strašan?"]'), ('lines: ["Grozno... dobar!"]', 'lines: ["Strašno... dobar!"]'),
 ('lines: ["Nije grozan!"]', 'lines: ["Nije strašan!"]'), ('lines: ["Vidjećeš", "u ponedjeljak."]', 'lines: ["Čekaj ponedjeljak."]'),
 ('bot: 600, a: LS("a8") - 0.05, b: c.out2,', 'bot: 500, a: LS("a8") - 0.05, b: LE("a8") + 0.02,'),
 ('bot: 580, a: LS("r6")', 'bot: 440, a: LS("r6")'), ('plain: 1, dn: 1, bot: 430, a: c.red + 0.04, b: c.froze + 0.1,', 'dn: 1, bot: 440, a: c.red + 0.04, b: c.froze,'),
 ('bot: 540, a: LS("r8")', 'bot: 440, a: LS("r8")'), ('bot: 560, a: LS("r9")', 'bot: 440, a: LS("r9")'),
])
