s = open('config.js', encoding='utf8').read()
for x, y in [
 ('say: "Imaš termin"', 'say: "A termin"'),
 ('    { id: "a3", who: "adi", gap: 0.35, say: "Gospodine, molim vas" },\n', ''),
 ('gap: 0.35, say: "Gdje ti je razgovor"', 'gap: 0.75, say: "Gdje je razgovor"'),
 ('"Gore, na trećem. Kažu da je direktor grozan"', '"Gore. Kažu da je direktor grozan"'),
 ('gap: 0.95, say: "Grozan"', 'gap: 0.85, say: "Grozan"'),
 ('gap: 0.75, say: "Sjedi"', 'gap: 0.6, say: "Sjedi"'),
 ('gap: 1.65, say: "Vi ste', 'gap: 1.45, say: "Vi ste'),
 ('"Eto vidite. Grozan"', '"Eto, grozan"'),
 ('gap: 0.7, say: "A vi, direktore"', 'gap: 0.62, say: "A vi, direktore"'),
 ('gap: 1.75, say: "Drago', 'gap: 1.5, say: "Drago'),
 ('gap: 1.35, say: "Izvinite', 'gap: 1.15, say: "Izvinite'),
 ('gap: 1.3, say: "Dakle', 'gap: 1.1, say: "Dakle'),
 ('gap: 0.75, say: "Primljen"', 'gap: 0.62, say: "Primljen"'),
 ('gap: 0.8, say: "Vidite da nije grozan"', 'gap: 0.7, say: "Nije grozan"'),
 ('c.mol = L.s("a3") - 0.18;', 'c.mol = L.e("r1") + 0.06;                          // please, sir'),
 ('c.logoUp = L.e("s2") + 0.95;', 'c.logoUp = L.e("s2") + 0.8;'),
 ('rate: "+8%", pitch: "-20Hz"', 'rate: "+14%", pitch: "-20Hz"'),
 ('rate: "+12%", pitch: "+0Hz"', 'rate: "+16%", pitch: "+0Hz"'),
]:
    assert s.count(x) == 1, (s.count(x), x); s = s.replace(x, y)
open('config.js', 'w', encoding='utf8', newline='\n').write(s)
