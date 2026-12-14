# one-off fixes after sweep b1/b2 (already applied, do not run again)
def ed(f,p):
    s=open(f,encoding='utf8').read()
    for a,b in p: assert s.count(a)==1,(f,s.count(a),a); s=s.replace(a,b)
    open(f,'w',encoding='utf8').write(s)
ed('build_parts/t3_shot.js',[
 ('z3: cam(XE, 278, 7.4, -2), z3b: cam(XE, 278, 7.9, -2)','z3: cam(XE, 280, 6.7, -2), z3b: cam(XE, 280, 7.2, -2)'),
 ('{ who: "es", dn: 1, bot: 440, a: LS("e12")','{ who: "es", Tp: 1400, a: LS("e12")'),('{ who: "es", dn: 1, bot: 440, a: wT("e12"','{ who: "es", Tp: 1400, a: wT("e12"'),
])
ed('build_parts/t2_pose.js',[('s * (166 - 12 * b(y) - (y - 60) * 0.09 * b(y + 80))','s * (122 - 14 * b(y) - Math.max(0, y - 60) * 0.045 * b(y + 80))')])
ed('build_parts/t1_sets.js',[('zArm("emH", "#FFFFFF", S.b, 30)','zArm("emH", "#F7F3E8", S.b, 36)')])
ed('config.js',[('gap: 2.55, say: "Dobar dan','gap: 2.35, say: "Dobar dan')])
