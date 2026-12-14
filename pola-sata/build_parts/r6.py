import io,re
def sub(f,ps):
    s=io.open(f,encoding='utf-8').read()
    for a,b in ps:
        assert s.count(a)==1,(f,s.count(a),a); s=s.replace(a,b)
    io.open(f,'w',encoding='utf-8',newline='\n').write(s)
sub('build_parts/q2_panels.js',[
('262, 46, 290, K.red)).join("") + ir(-420, 224, 840, 26, "#FFFFFF", 4)','272, 46, 290, K.red)).join("") + ir(-420, 222, 840, 48, "#FFFFFF", 4)'),
(' + il("M22 262 h-26 M22 268 h-26", 4);',';'),
('s += ie(112, 252, 78, 19, "#FFFFFF")','s += `<g transform="translate(0 -7)">` + ie(112, 252, 78, 19, "#FFFFFF")'),
('circ(x, y, 4.5, K.grn)).join("");','circ(x, y, 4.5, K.grn)).join("") + `</g>`;'),
('else s += ie(-112, 256, 40, 10, "#FFFFFF")','else s += `<g transform="translate(-40 -8)">` + ie(-112, 256, 40, 10, "#FFFFFF")'),
('ell(-112, 215, 18, 4, "#5E3E26");','ell(-112, 215, 18, 4, "#5E3E26") + `</g>`;'),
('<g id="fly">${ell(0, 0, 7, 5, INK)}<ellipse cx="-4" cy="-6" rx="6" ry="4" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/><ellipse cx="5" cy="-6" rx="6" ry="4" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/></g>',
 '<g id="fly"><ellipse cx="-7" cy="-8" rx="8" ry="4.5" fill="#DDEFF5" stroke="${INK}" stroke-width="1.6" transform="rotate(28 -7 -8)"/><ellipse cx="7" cy="-8" rx="8" ry="4.5" fill="#DDEFF5" stroke="${INK}" stroke-width="1.6" transform="rotate(-28 7 -8)"/>${ell(0, 0, 10, 7.5, INK)}${circ(9, -1, 5, INK)}</g>'),
('clockG("Hck", 250, -330, 54)','clockG("Hck", 262, -408, 54)'),
('<g id="wB">','<g id="wS">${burst(0, 0, 128, "ŠIC!", 84)}</g><g id="wB">'),
])
sub('build_parts/q3_pose.js',[
('900 - 300 * (inW','1080 - 300 * (inW'),
('10:00 -> 15:00','13:00 -> 18:00'),
('903 + t / 60','1083 + t / 60'),
('630 + t / 60','634 + t / 60'),
('poseClock("Hck", 250, -330','poseClock("Hck", 262, -408'),
('const u = t * 2.1; setA("fly", "transform", `translate(${f1(112 + 46 * Math.cos(u) + 12 * fl(t, 9))} ${f1(206','const u = t * 2.1 + 3.3; setA("fly", "transform", `translate(${f1(106 + 40 * Math.cos(u) + 12 * fl(t, 9))} ${f1(196'),
('PN.A.x - 128, PN.A.y + 178','PN.A.x - 34, PN.A.y + 196'),('PN.I.x - 92, PN.I.y + 186','PN.I.x - 30, PN.I.y + 196'),
('PN.E.x + 96, PN.E.y - 262 + PN.E.oy, 7);','PN.E.x - 104, PN.E.y - 246 + PN.E.oy, -7); w("wS", c.cutH2 - 0.16, 0.42, PN.H.x + 6, PN.H.y + 130 + PN.H.oy, 6);'),
('H3 = [MZ.x + 92, 150]','H3 = [MZ.x + 76, 158]'),
])
sub('build_parts/q4_shot.js',[
('a: LS("s2") - 0.04, b: c.pB + 0.06, lines: ["Pet sati?!"], Tp: 1370','a: c.clk + 0.2, b: c.pB + 0.06, lines: ["Pet sati", "kod frizera?!"], Tp: 1330'),
])
s=io.open('config.js',encoding='utf-8').read()
for a,b in [('say: "Pet sati" }','say: "Pet sati kod frizera" }'),('15:00\n','13:00 -> 18:00\n'),('statusTime: "15:04"','statusTime: "18:04"'),('time: "15:04"','time: "18:04"'),
('''    c.tapB = c.phIn + 0.5;
    c.svc = c.tapB + 0.24;
    c.tapS = c.svc + 0.36;
    c.roll = c.tapS + 0.26;
''','''    /* v1b: one screen, not three: the barber and the service are picked before the phone is seen; she only picks the time */
    c.tapB = c.phIn - 1.5;
    c.svc = c.phIn - 1.2;
    c.tapS = c.phIn - 0.6;
    c.roll = c.phIn + 0.5;
'''),
('c.roll + 0.62);','c.roll + 0.72);'),('c.phOut = c.done + 0.5;','c.phOut = c.done + 0.72;'),
('c.taps = [c.tapB, c.tapS, c.tapZ];','c.taps = [c.tapZ];')]:
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
io.open('config.js','w',encoding='utf-8',newline='\n').write(s)
s=io.open('lib/film.js',encoding='utf-8').read()
i=s.index('    go({ x: whole.x, y: whole.y + 700'); j=s.index('    go(tv2, ctaV, zz, 0.3);')
s=s[:i]+'''    const near = V(400, 930, 1.86), tv2 = V(446, 900, 2.06), zz = c.tapZ - 0.36;
    go({ x: near.x, y: near.y + 900, scale: near.scale, rotation: -4 }, near, c.phIn, 0.28, "power3.out");
    go(near, tv2, c.phIn + 0.28, zz - c.phIn - 0.28, "sine.inOut");
'''+s[j:]
s=s.replace('tl.set("#rigA", { x: whole.x, y: whole.y + 700','tl.set("#rigA", { x: whole.x, y: whole.y + 900').replace('const whole = V(422, 985, 1.44), card = V(470, 900, 1.62), svcV = V(470, 930, 1.78), timeV = V(452, 900, 2.02), ','const whole = V(400, 930, 1.86), ')
io.open('lib/film.js','w',encoding='utf-8',newline='\n').write(s)
