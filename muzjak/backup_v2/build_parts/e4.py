# round 4: applied once, do not run again
exec(open('build_parts/e3.py', encoding='utf8').read().split("ed('config.js'")[0])
p = 'build_parts/'
ed(p + 'm2_sets.js', [
  ('function housesB() {\n    let s = rect(-4000, -3000, 8000, 4600, "#F6C48E") + rect(-4000, -300, 8000, 1900, "#F9D7A4");', 'function housesB(k1 = "#F6C48E", k2 = "#F9D7A4") {\n    let s = rect(-4000, -3000, 8000, 4600, k1) + rect(-4000, -300, 8000, 1900, k2);'),
])
ed(p + 'm5_date.js', [
  ('housesB() + rect(-4000, -3000, 8000, 4600, "#5B4A86", 0, \'opacity=".2"\')', 'housesB("#9CB4DE", "#C4C6E6")'),
  ('(de && !away ? "innocent" : "surprised")', '(de ? "innocent" : "flat")'),
])
ed(p + 'm4_shot.js', [
  ('c0: cam(0, 256, 1.9), c0b: cam(-4, 252, 1.98), c1: cam(-10, 240, 2.1), c1b: cam(-12, 238, 2.18)', 'c0: cam(30, 256, 1.9), c0b: cam(32, 252, 1.98), c1: cam(34, 240, 2.1), c1b: cam(36, 238, 2.18)'),
  ('lines: ["Mužjak rezerviše."], bot: 830', 'lines: ["Mužjak rezerviše."], bot: 736'),
  ('lerp(0.2, 1, E(c.date, c.date + 0.36, t, eo)) : lerp(1, 0.12,', 'lerp(0.2, 1, E(c.date, c.date + 0.36, t, eo)) + 0.42 * E(c.caught, c.caught + 0.2, t) : lerp(1.42, 0.12,'),
])
