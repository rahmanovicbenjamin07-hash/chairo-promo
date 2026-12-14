# one-off round 6 (v5) (already applied, do not run again)
import sys; sys.path.insert(0, 'C:/Users/Korisnik/AppData/Local/Temp/claude/s/621720340482/scratchpad')
from ed import ed, FILM
ed('lib/film.js', FILM)
ed('config.js', [('say: "Čovjek zakaže, dođe na vrijeme"', 'say: "Zakazao, došao na vrijeme"'), ('gap: 0.62, say: "Zakazao', 'gap: 0.5, say: "Zakazao')])
ed('build_parts/p5_shot.js', [('b: wT("r3", "dođe") - 0.04, lines: ["Čovjek zakaže,"]', 'b: wT("r3", "došao") - 0.04, lines: ["Zakazao,"]'), ('a: wT("r3", "dođe") - 0.04, b: c.mres3 - 0.02, lines: ["dođe na vrijeme."]', 'a: wT("r3", "došao") - 0.04, b: c.mres3 - 0.02, lines: ["došao na vrijeme."]')])
