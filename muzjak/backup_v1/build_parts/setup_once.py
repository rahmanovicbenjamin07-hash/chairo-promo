# one-off: adapts the copied helper parts + writes assemble.py (already applied; don't run again)
import io
f = 'build_parts/m2_sets.js'
s = io.open(f, encoding='utf-8').read()
def sub(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a)
    s = s.replace(a, b)
sub('QS = 0.66, QY = 520', 'QS = 0.66, QY = 446')
sub('LOOK.edo, -112, 560) + P2.el("fcl", LOOK.w2, -196, 576)', 'LOOK.edo, -104, 424) + P2.el("fcl", LOOK.w2, -196, 492)')
sub('M-250 576 L-236 330 Q-196 306 -156 330 L-142 576Z', 'M-256 560 L-240 356 Q-196 326 -152 356 L-136 560Z')
sub('{ Z: 1040, html: P2.el("smB", Object.assign({}, LOOK.sam, { hair: "shag" }), 0, GY, 1)', '{ Z: 1150, html: P2.el("smB", Object.assign({}, LOOK.sam, { hair: "wild" }), 0, GY, 1)')
sub('lerp(1000, 640, runK(t))', 'lerp(1000, 800, runK(t))')
sub('TY = 596, SX', 'TY = 548, SX')
io.open(f, 'w', encoding='utf-8', newline='\n').write(s)

f = 'build_parts/i_bub.js'
s = io.open(f, encoding='utf-8').read()
sub('if (B.who === "up") { B.Tp = 290; B.Bm = B.Tp + H; continue; }', 'if (B.who === "up") { B.Tp = B.Tp || 290; B.Bm = B.Tp + H; continue; }\n      if (B.who === "cam") { B.Bm = 1446; B.Tp = B.Bm - H; continue; }')
sub('if (B.who === "up") { tx = 640; ty = B.Tp - 78; }', 'if (B.who === "up") { tx = 640; ty = B.Tp - 78; } else if (B.who === "cam") { tx = 540; ty = B.Bm + 64; }')
sub('const hs = B.who === "up" ? null : HEAD[B.who](t), off = !hs ||', 'const me = B.who === "cam", hs = B.who === "up" || me ? null : HEAD[B.who](t), off = me ? false : !hs ||')
sub('byId("bubP").setAttribute("d", d);', 'byId("bubP").setAttribute("d", d); byId("bubP").setAttribute("stroke-dasharray", me ? "20 13" : "none");')
io.open(f, 'w', encoding='utf-8', newline='\n').write(s)

a = io.open('../ko-je-mirela/build_parts/assemble.py', encoding='utf-8').read()
a = a.replace('lib/mirela2d.js: "Ko je Mirela?", the drawn 2.5D world (engine: kod-njenih/lib/njenih2d.js', 'lib/wild2d.js: "Mužjak", the drawn 2.5D world (engine: ko-je-mirela')
a = a.replace('lib/mirela2d.js', 'lib/wild2d.js')
a = a.replace('Sets: HOME (twice; the roles swap), STREET (tree, flower stall, the door KOD MIRELE), SHOP.', "Sets: FRONT (the barber's, three times of day), BUSH (the friend with the phone), SHOP, FIC; over them the leaves + the recording frame.")
i = a.index('parts = ['); j = a.index(']', i) + 1
a = a[:i] + "parts = ['b_sets.js', 'c_clock.js', 'm1_look.js', 'd_chair.js', 'm2_sets.js', 'e_cape.js', 'g_arms.js', 'm3_pose.js', 'h_cam.js', 'm4_shot.js', 'i_bub.js']" + a[j:]
a = a.replace('LOOK.mirela, "#CDBCE8"', 'LOOK.edo, "#BFDDE6"')
io.open('build_parts/assemble.py', 'w', encoding='utf-8', newline='\n').write(a)
