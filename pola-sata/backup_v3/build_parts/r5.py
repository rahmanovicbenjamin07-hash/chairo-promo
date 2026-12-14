import io
def sub(f,ps):
    s=io.open(f,encoding='utf-8').read()
    for a,b in ps:
        assert s.count(a)==1,(f,s.count(a),a); s=s.replace(a,b)
    io.open(f,'w',encoding='utf-8',newline='\n').write(s)
sub('build_parts/q2_panels.js',[
('const FM = { x: 40, y: 372, s: 1.04 };','const FM = { x: 40, y: 378, s: 0.99 };'),
('ir(-230, -280, 460, 590, K.paper, 4) + ir(-210, -260, 420, 570, "#4A3D7A", 2)','ir(-230, -326, 460, 636, K.paper, 4) + ir(-210, -306, 420, 616, "#4A3D7A", 2)'),
('<rect x="-210" y="-260" width="420" height="562"/>','<rect x="-210" y="-306" width="420" height="608"/>'),
('Array.from({ length: 19 }, (_, i) => ir(-214, -260 + i * 31','Array.from({ length: 20 }, (_, i) => ir(-214, -306 + i * 31'),
('${ir(-168, -244, 336, 92, K.red, 10)}${txt(0, -180, 54, "#FFFFFF", "ZATVORENO")}','${ir(-172, -292, 344, 84, K.red, 10)}${txt(0, -234, 46, "#FFFFFF", "ZATVORENO")}'),
])
sub('build_parts/q3_pose.js',[
('y = -470 * (1 - dn) + (t > c.shutF','y = -620 * (1 - dn) + (t > c.shutF'),
('H2 = [MZ.x + 84, MZ.y - 338], H3','H2 = [MZ.x + 122, MZ.y - 352], H3'),
])
