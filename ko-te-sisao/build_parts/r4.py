import io
def ed(p,prs):
    s=io.open(p,encoding="utf-8").read()
    for a,b in prs:
        assert s.count(a)==1,(p,s.count(a),a[:60]); s=s.replace(a,b)
    io.open(p,"w",encoding="utf-8",newline="\n").write(s)
ed("config.js",[
('say: "Vrati mi se. Sad sam i ja na Čeiru"','say: "Vrati mi se. Više ne moraš zvati, samo zakažeš"'),
('gap: 2.8, say: "Dobar dan','gap: 3.1, say: "Dobar dan'),
('c.sun = c.rain + 1.15; c.grow1 = c.sun + 0.24; c.grow2 = c.grow1 + 0.46;','c.sun = c.rain + 0.95; c.grow1 = c.sun + 0.42; c.grow2 = c.grow1 + 0.64;'),
])
ed("build_parts/t1_sets.js",[
('fill="#A9DDE6"/>`) },\n      { Z: 1200, html: svgAt(-2600, -2400, 5200, 3600, rect(-2600, -420','fill="#A9DDE6"/>`) },\n      { Z: 1200, html: svgAt(-2600, -2400, 5200, 3600, rect(-2600, -420'),
('1800, 2400, rainG("rnF", 70, 1200, 1400, 6)) },','1800, 2400, rainG("rnF", 70, 1200, 1400, 6)) },\n      { Z: 890, html: svgAt(-1200, -1200, 2400, 3000, `<g id="nght" opacity="0">${rect(-1200, -1200, 2400, 3000, "#18234A")}</g>`) },'),
])
ed("build_parts/t2_pose.js",[
('    const sun = E(c.sun, c.sun + 0.2, t); setA("skyB"','    const nb = (q) => { const u = Math.max(0, 1 - Math.abs(t - q) / 0.24); return u * u * (3 - 2 * u); }; setA("nght", "opacity", f2(0.82 * Math.max(nb(c.grow1), nb(c.grow2))));   // two nights go by; the hair changes in the dark\n    const sun = E(c.sun, c.sun + 0.2, t); setA("skyB"'),
])
ed("build_parts/t3_shot.js",[
('b: wT("e12", "Sad") - 0.06, lines: ["Vrati mi se."]','b: wT("e12", "Više") - 0.06, lines: ["Vrati mi se."]'),
('a: wT("e12", "Sad") - 0.06, b: c.aja, lines: ["Sad sam i ja", "na Chairu."]','a: wT("e12", "Više") - 0.06, b: c.aja, lines: ["Više ne moraš zvati,", "samo zakažeš."]'),
])
ed("ELEVENLABS-PROMPT.md",[("Vrati mi se. Sad sam i ja na Čeiru.","Vrati mi se. Više ne moraš zvati, samo zakažeš.")])
ed("SCRIPT.md",[("Vrati mi se. Sad sam i ja na Chairu.","Vrati mi se. Više ne moraš zvati, samo zakažeš.")])
ed("BRIEF.md",[("Vrati mi se. Sad sam i ja na Chairu.","Vrati mi se. Više ne moraš zvati, samo zakažeš.")])
