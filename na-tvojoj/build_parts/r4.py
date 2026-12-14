# one-off round 4 (v2) (already applied, do not run again)
import sys; sys.path.insert(0, 'C:/Users/Korisnik/AppData/Local/Temp/claude/s/621720340482/scratchpad')
from ed import ed, FILM
ed('lib/film.js', FILM)
ed('config.js', [('say: "Zakažu sami"', 'say: "Sami zakažu"')])
ed('build_parts/n3_shot.js', [
 ('bot: 894, a: LS("h1")', 'bot: 946, a: LS("h1")'), ('bot: 894, a: LS("h2")', 'bot: 946, a: LS("h2")'), ('bot: 894, a: LS("d3")', 'bot: 946, a: LS("d3")'), ('lines: ["Zakažu sami."]', 'lines: ["Sami zakažu."]')])
