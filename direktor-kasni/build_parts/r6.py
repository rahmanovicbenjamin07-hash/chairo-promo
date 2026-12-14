def ed(f, pairs):
    s = open(f, encoding='utf8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a); s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='\n').write(s)
ed('build_parts/u1_house.js', [('armP("adL", LOOK.adi) + armP("adR", LOOK.adi) + plantHand())', 'plantHand() + armP("adL", LOOK.adi) + armP("adR", LOOK.adi))')])
ed('build_parts/u2_pose.js', [('L = [PLX + 84, F3 - 218 + 9 * fl(t, 13)]; oL = { elbow', 'L = [PLX + 96, F3 - 226 + 9 * fl(t, 13)]; oL = { palm: 1, rot: 20, elbow'), ('L = [PLX + 86, F3 - 214]; oL = { elbow', 'L = [PLX + 96, F3 - 222]; oL = { palm: 1, rot: 20, elbow')])
ed('build_parts/u3_shot.js', [('bot: 440, a: LS("r6")', 'bot: 555, a: LS("r6")'), ('dn: 1, bot: 440, a: c.red + 0.04', 'dn: 1, bot: 555, a: c.red + 0.04'),
 ('nr: cam(176, K3 - 268, 1.42), nrb: cam(180, K3 - 270, 1.5)', 'nr: cam(222, K3 - 268, 1.42), nrb: cam(230, K3 - 270, 1.5)')])
