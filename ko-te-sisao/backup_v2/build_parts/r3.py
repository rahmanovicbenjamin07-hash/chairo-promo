# v1 -> v2 (viewer notes). One-off: do not run twice.
import re
def ed(f, pairs):
    s = open(f, encoding='utf8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a)
        s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='\n').write(s)
ed('build_parts/t1_sets.js', [
 ('zArm(id, L.shirt, L.skin, w)', 'zArm(id, L.sleeve || L.shirt, L.skin, w)'),
 ('emir: { shirt: "#FFFFFF",', 'emir: { shirt: "#FFFFFF", sleeve: "#E3DDD0",'),
 ('clockG("nc", 268, -120, 56)', 'clockG("nc", -355, -290, 56)'),
 ('${line("M62 -30 L74 -96", "#2F8F8A", 10)}', ''),
 ('zArm("emH", "#F7F3E8"', 'zArm("emH", "#E3DDD0"'),
])
ed('build_parts/t2_pose.js', [
 ('poseClock("nc", 268, -120,', 'poseClock("nc", -355, -290,'),
 ('if (gas) PL = [XE - 22, 372];', 'if (gas) PL = [XE - 16, 376];'),
 ('drawArm("emL", C, PL, 0, { need: 150, point });', 'drawArm("emL", C, PL, 0, { need: 150, point, elbow: gas ? [XE - 104, 420] : null });'),
 ('b2 ? [WXE - 14, 396 + 2 * fl(t, 2)] : [WXE - 30, 470], 0, { need: 144 }', 'b2 ? [WXE - 10, 398 + 2 * fl(t, 2)] : [WXE - 64, 486], 0, { need: 144, elbow: b2 ? [WXE - 102, 424] : null }'),
])
ed('build_parts/t3_shot.js', [
 ('lines: ["četrnaest puta!"]', 'lines: ["Četrnaest puta!"]'),
 ('lines: ["Zvao sam te"]', 'lines: ["Zvao sam te..."]'),
 ('{ who: "dk", dn: 1, bot: 560, a: LS("d6") - 0.05, b: c.spin + 0.16, lines: ["Dobar dan,", "imam u pet!"] }', '{ who: "dk", dn: 1, bot: 350, a: LS("d6") - 0.05, b: c.spin + 0.16, lines: ["Dobar dan, imam u pet!"] }'),
 ('b: wT("e12", "Slobodan") - 0.06, lines', 'b: wT("e12", "Sad") - 0.06, lines'),
 ('a: wT("e12", "Slobodan") - 0.06, b: c.aja, lines: ["Slobodan sam", "u petak u pet."]', 'a: wT("e12", "Sad") - 0.06, b: c.aja, lines: ["Sad sam i ja", "na Chairu."]'),
 ('const BF = 60, BLH = 70,', 'const BF = 66, BLH = 76,'),
])
ed('config.js', [
 ('say: "Vrati mi se. Slobodan sam u petak u pet"', 'say: "Vrati mi se. Sad sam i ja na Čeiru"'),
 ('{ id: "d6", who: "dino", gap: 2.35,', '{ id: "d6", who: "dino", gap: 2.8,'),
 ('c.sun = c.rain + 1.2; c.grow1 = c.sun + 0.16; c.grow2 = c.grow1 + 0.3;', 'c.sun = c.rain + 1.15; c.grow1 = c.sun + 0.24; c.grow2 = c.grow1 + 0.46;'),
])
