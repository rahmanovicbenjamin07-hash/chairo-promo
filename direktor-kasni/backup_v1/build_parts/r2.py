def ed(f, pairs):
    s = open(f, encoding='utf8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a); s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='\n').write(s)
ed('build_parts/d_chair.js', [('return s + [-1, 1].map(', 'return s + `<g class="shoes">` + [-1, 1].map('), ('"#1c1c1c"); }).join("") + rect(-30', '"#1c1c1c"); }).join("") + "</g>" + rect(-30')])
ed('build_parts/u1_house.js', [
 ('<g transform="translate(${CX} ${CHY})">${chairFront()}<g id="capeS">', '<g id="chS" transform="translate(${CX} ${CHY})">${chairFront()}<g id="capeS">'),
 ('clockG("hc", -255, -480, 50)', 'clockG("hc", 340, -470, 50)'),
 ('rect(330, -420, 84, 110, "#F4F1E8", 8) + line("M346 -390 H398 M346 -366 H398 M346 -342 H380", "#D9A441", 7)', 'rect(-330, -540, 84, 110, "#F4F1E8", 8) + line("M-314 -510 H-262 M-314 -486 H-262 M-314 -462 H-280", "#D9A441", 7)')])
ed('build_parts/u2_pose.js', [('poseClock("hc", -255, -480,', 'poseClock("hc", 340, -470,'),
 ('vis("capeS", t < c.cutEnd && t < c.cut || cutting);', 'vis("capeS", t < c.cutEnd); { const q = byId("chS").querySelector(".shoes"), v = t < c.cutEnd ? "visible" : "hidden"; if (q.style.visibility !== v) q.style.visibility = v; }')])
ed('build_parts/u3_shot.js', [('bx = vy > 60 ?', 'bx = vy > 60 && ((t > c.run && t < c.sek1 + 0.1) || (t > c.dive && t < c.shop2)) ?'),
 ('s0: cam(-96, -262, 1.84), s0b: cam(-110, -268, 1.98)', 's0: cam(-112, -268, 2.0), s0b: cam(-122, -274, 2.16)')])
