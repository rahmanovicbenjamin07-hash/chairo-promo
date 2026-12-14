def ed(f, pairs):
    s = open(f, encoding='utf8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a); s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='\n').write(s)
ed('lib/people2d.js', [('    shirt: (id, L) => `<path d="M66 186 L80 204 L94 186"', '''    /* direktor-kasni: an office jacket, white shirt, plain tie (no bow tie, no flower) */
    office: (id, L) => `<path d="M62 186 L80 262 L98 186Z" fill="#F4F1E8"/><path d="M74 192 H86 L84 202 H76Z M76 202 H84 L89 244 L80 256 L71 244Z" fill="${L.acc2 || "#8E3B46"}"/><path d="M62 186 L46 204 L54 214 L50 222 L80 266 L110 222 L106 214 L114 204 L98 186 L80 262Z" fill="rgba(255,255,255,.13)"/><path d="M80 264 V306" stroke="rgba(0,0,0,.25)" stroke-width="3"/><circle cx="87" cy="280" r="3.5" fill="rgba(0,0,0,.35)"/>`,
    shirt: (id, L) => `<path d="M66 186 L80 204 L94 186"''')])
ed('build_parts/u1_house.js', [
 ('top: "suit", acc2: "#F4F1E8", hair: "curly"', 'top: "office", acc2: "#8E3B46", hair: "curly"'),
 ('${rect(8, -424, 160, 50, "#FBF3E3", 8)}${txt(88, -390, 26, "#2F3A46", "DIREKTOR")}', ''),
 ('${rect(0, -462, 176, 462, "#3A2A22")}</g>`', '${rect(0, -462, 176, 462, "#3A2A22")}${rect(-4, -546, 184, 54, "#2F3A46", 10)}${txt(88, -508, 30, "#FBF3E3", "DIREKTOR")}</g>`'),
 ('P2.el("drB", LOOK.dir, 0, 0)', 'P2.el("drK", LOOK.dir, 0, 0, 1) + P2.el("drB", LOOK.dir, 0, 0)'),
])
ed('build_parts/u2_pose.js', [
 ('P2.pose(byId("drB"), d);', 'const bk = away; P2.pose(byId("drB"), Object.assign({}, d, { on: d.on && !bk })); P2.pose(byId("drK"), Object.assign({}, d, { on: d.on && bk, look: 0, legL: 7 * fl(t, 17), legR: -7 * fl(t, 17) }));'),
 ('if (tDak || (t >= c.zas && t < c.think)) { L = [X - 22, Y - 190]; R = [X + 20, Y - 180]; oL = { elbow: [X - 92, Y - 168] }; oR = { elbow: [X + 92, Y - 168] }; }', 'if (t >= c.zas && t < c.think) { L = [X - 82, Y - 216 + 5 * fl(t, 6)]; oL = { palm: 1 }; }'),
 ('R = [X + 26, Y - 268]; oR = { elbow: [X + 94, Y - 178] };', 'R = [X + 12, Y - 272]; oR = { elbow: [X + 94, Y - 182] };'),
 ('[t < c.dive ? -232 : -104, 0, 0]', '[t < c.dive ? -250 : -104, 0, 0]'),
])
ed('build_parts/u3_shot.js', [
 ('wd: cam(92, -1290, 0.56), wdb: cam(96, -1420, 0.6), nr: cam(236, K3 - 262, 1.5), nrb: cam(238, K3 - 264, 1.56)', 'wd: cam(96, -1440, 0.56), wdb: cam(100, -1530, 0.62), nr: cam(172, K3 - 268, 1.34), nrb: cam(176, K3 - 270, 1.42)'),
 ('sh: cam(6, -262, 1.98)', 'sh: cam(30, -262, 1.94)'),
 ('bot: 420, a: LS("a8") - 0.05, b: c.near,', 'bot: 600, a: LS("a8") - 0.05, b: c.out2,'),
])
ed('config.js', [
 ('gap: 0.75, say: "Gdje je', 'gap: 0.55, say: "Gdje je'), ('gap: 0.85, say: "Grozan"', 'gap: 0.72, say: "Grozan"'), ('gap: 0.6, say: "Sjedi"', 'gap: 0.48, say: "Sjedi"'),
 ('gap: 1.15, say: "Direktor kasni"', 'gap: 1.05, say: "Direktor kasni"'), ('gap: 1.5, say: "Drago', 'gap: 1.95, say: "Drago'), ('gap: 1.1, say: "Dakle', 'gap: 0.95, say: "Dakle'),
 ('gap: 0.5, say: "Grozno dobar"', 'gap: 0.38, say: "Grozno dobar"'), ('gap: 0.6, say: "Dobro sam', 'gap: 0.45, say: "Dobro sam'), ('gap: 0.6, say: "Zašto', 'gap: 0.5, say: "Zašto'),
 ('c.near = L.e("a8") + 0.1;', 'c.near = L.s("a8") - 0.16;'), ('L.e("s2") + 0.8;', 'L.e("s2") + 0.72;'), ('c.atA = c.upA + 0.82', 'c.atA = c.upA + 0.76'),
])
