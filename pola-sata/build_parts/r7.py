# one-off round 7 (v3): a logical ending + no empty app screen (already applied, do not run again)
def ed(f, reps):
    s = open(f, encoding='utf8', newline='').read(); crlf = '\r\n' in s; s = s.replace('\r\n', '\n')
    for a, b in reps:
        assert s.count(a) == 1, (f, s.count(a), a[:80]); s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='').write(s.replace('\n', '\r\n') if crlf else s)
ed('lib/film.js', [
 ('tl.fromTo(id("flow"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2, ease: "power3.out", ...IR }, o.done);', 'tl.fromTo(id("flow"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.14, ease: "power2.out", ...IR }, o.done - 0.04);   // no empty screen between the two'),
 ('{ autoAlpha: 1, duration: 0.01, ...IR }, o.done);', '{ autoAlpha: 1, duration: 0.01, ...IR }, o.done - 0.08);'),
 ('[[".rise", 0], [".rise2", 0.05], [".rise3", 0.1], [".rise4", 0.15]]', '[[".rise", -0.07], [".rise2", -0.04], [".rise3", -0.01], [".rise4", 0.03]]'),
 ('{ opacity: 1, y: 0, duration: 0.24, ease: "power3.out", ...IR }, o.done + d)', '{ opacity: 1, y: 0, duration: 0.17, ease: "power3.out", ...IR }, o.done + d)'),
])
ed('config.js', [
 ('gap: 0.55, say: "Gdje si ti bio"', 'gap: 0.55, say: "Već"'),
 ('gap: 0.28, say: "Kod frizera"', 'gap: 0.3, say: "Rekao sam pola sata"'),
 ('gap: 0.5, say: "Za pola sata"', 'gap: 0.6, say: "Ko se ošiša za pola sata"'),
])
ed('build_parts/q4_shot.js', [('lines: ["Gdje si ti bio?"]', 'lines: ["Već?!"]'), ('lines: ["Kod frizera."]', 'lines: ["Rekao sam", "pola sata."]'), ('lines: ["Za pola sata?!"]', 'lines: ["Ko se ošiša", "za pola sata?!"]')])
