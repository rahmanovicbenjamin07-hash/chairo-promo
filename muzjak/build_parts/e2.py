import io
def edit(f, ps):
    s = io.open(f, encoding='utf-8').read()
    for a, b in ps:
        assert s.count(a) == 1, (f, s.count(a), a); s = s.replace(a, b)
    io.open(f, 'w', encoding='utf-8', newline='\n').write(s)
edit('build_parts/m4_shot.js', [('hd: cam(2, 286, 3.2), hdb: cam(6, 288, 3.46)','hd: cam(4, 304, 3.5), hdb: cam(8, 306, 3.72)'),
 ('lines: ["U Chairu…"], at: LS("s3") + 0.2','lines: ["U Chairu…"], at: LS("s3") + 0.2, bot: 400')])
edit('build_parts/m3_pose.js', [('translate(${f1(26 + bzz)} 332)','translate(${f1(2 + bzz)} 332)'),('translate(${f1(44 + 12 * i)} 344)','translate(${f1(20 + 12 * i)} 344)'),
 ('translate(${f1(X + 60 + 46 * u + 10 * fl(t, 8, i))} ${f1(250 - 120 * u)})','translate(${f1(X + 104 + 40 * u + 10 * fl(t, 8, i))} ${f1(216 - 130 * u)})')])
