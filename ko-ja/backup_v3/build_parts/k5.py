# one-off round 5 (already applied, do not run again): the strips appear at once (no white gap), with a small zoom
s = open('build_parts/y3_shot.js', encoding='utf8').read()
assert s.count('x: (1 - q) * -1100') == 2 and s.count('x: (1 - q) * 1100') == 2
s = s.replace('x: (1 - q) * -1100', 'x: 0').replace('x: (1 - q) * 1100', 'x: 0')
for a in ('drift(mixC(SH.tw, SH.twb, z), t, 0.3)', 'drift(mixC(SH.tm, SH.tmb, z), t, 0.3)'):
    assert s.count(a) == 2; s = s.replace(a, 'punch(' + a + ', q)')
a = '    const inn = (A, B, a, b)'; assert s.count(a) == 1
s = s.replace(a, '    const punch = (C, q) => Object.assign({}, C, { z: 1000 - (1000 - C.z) / lerp(1.16, 1, q) });\n' + a)
open('build_parts/y3_shot.js', 'w', encoding='utf8', newline='\n').write(s)
