# round 5 (v4): one app screen, marked "this morning"; applied once, do not run again
def ed(f, reps):
    s = open(f, encoding='utf8', newline='').read(); crlf = '\r\n' in s; s = s.replace('\r\n', '\n')
    for a, b in reps:
        if s.count(a) != 1: raise SystemExit(f'{f}: {s.count(a)} x {a[:70]!r}')
        s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='').write(s.replace('\n', '\r\n') if crlf else s)
import re
D4 = re.search(r'\{ who: "(\w+)", a: LS\("d5"\)', open('build_parts/p5_shot.js', encoding='utf8').read()).group(1)
ed('config.js', [
  ('say: "U Čeiru je imala još samo jedan termin"', 'say: "Jutros je u Čeiru imala samo jedan termin"'),
  ('gap: 0.98, say: "A što si slagao"', 'gap: 0.8, say: "A što si slagao"'),
  ('c.phIn = L.s("d4") - 0.14;', 'c.phIn = L.w("d4", "imala") - 0.2;'),
  ('c.tapB = c.phIn + 0.5;', 'c.tapB = c.phIn - 1.5;'),
  ('c.phOut = c.done + 0.46;', 'c.phOut = c.done + 0.5;'),
  ('statusTime: "12:10"', 'statusTime: "08:10"'),
])
s = open('config.js', encoding='utf8').read()
s = re.sub(r'c\.svc = c\.tapB \+ 0\.24;', 'c.svc = c.phIn - 1.2;', s); s = re.sub(r'c\.tapS = c\.svc \+ 0\.36;', 'c.tapS = c.phIn - 0.6;', s)
s = re.sub(r'c\.roll = c\.tapS \+ 0\.26;', 'c.roll = c.phIn + 0.2;', s); s = s.replace('c.taps = [c.tapB, c.tapS, c.tapZ];', 'c.taps = [c.tapZ];')
open('config.js', 'w', encoding='utf8', newline='').write(s)
m = open('../muzjak/lib/film.js', encoding='utf8').read()
a, b = m.index('    const whole = V('), m.index('    go(ctaV, doneV')
f = open('lib/film.js', encoding='utf8').read()
i, j = f.index('    const whole = V('), f.index('    go(ctaV, doneV')
open('lib/film.js', 'w', encoding='utf8').write(f[:i] + m[a:b] + f[j:])
ed('build_parts/p5_shot.js', [('    { who: "mj", a: LS("m10")', '    { who: "%s", a: LS("d4") - 0.05, b: c.phIn + 0.02, lines: ["Jutros je u Chairu…"], at: LS("d4") + 0.3 },\n    { who: "mj", a: LS("m10")' % D4)])
