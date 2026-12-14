# one-off round 3 (already applied, do not run again): photo ids clashed with the app phone; the hand that closes the door
def ed(f, reps):
    s = open(f, encoding='utf8').read()
    for a, b in reps:
        assert s.count(a) == 1, (f, s.count(a), a[:90]); s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='\n').write(s)
ed('build_parts/y1_sets.js', [('<g id="phA">', '<g id="wpA">'), ('<g id="phB">', '<g id="wpB">')])
ed('build_parts/y2_pose.js', [('setA("phA", "opacity", d2 ? 0 : 1); setA("phB", "opacity", d2 ? 1 : 0);', 'setA("wpA", "opacity", d2 ? 0 : 1); setA("wpB", "opacity", d2 ? 1 : 0);'),
 ('L2([XI - 60, 490], [XI - 96, 404], cl) : [XI - 60, 490], 0, { need: 132 })', 'L2([XI - 60, 490], [XI - 128, 452], cl) : [XI - 60, 490], 0, { need: cl > 0.5 ? 120 : 132 })')])
