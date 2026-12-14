import io
def ed(p,prs):
    s=io.open(p,encoding="utf-8").read()
    for a,b in prs:
        assert s.count(a)==1,(p,s.count(a),a[:60]); s=s.replace(a,b)
    io.open(p,"w",encoding="utf-8",newline="\n").write(s)
ed("config.js",[
('say: "Majstore, da mu se vide uši"','say: "Majstore, uši da mu se vide"'),
('say: "Gotovo. Hoćete lizalicu"','say: "Gotovo. I lizalica, mama rekla"'),
('c.lolly = L.w("b4", "Hoćete") - 0.1;','c.lolly = L.w("b4", "lizalica") - 0.22;'),
])
ed("build_parts/w3_shot.js",[
('lines: ["Majstore, da", "mu se vide uši!"]','lines: ["Majstore, uši", "da mu se vide!"]'),
('b: wT("b4", "Hoćete") - 0.05, lines: ["Gotovo!"]','b: wT("b4", "lizalica") - 0.16, lines: ["Gotovo!"]'),
('a: wT("b4", "Hoćete") - 0.05, b: LE("b4") + 0.35, lines: ["Hoćete lizalicu?"]','a: wT("b4", "lizalica") - 0.16, b: LE("b4") + 0.35, lines: ["I lizalica,", "mama rekla."]'),
('{ who: "mh", dn: 1, bot: 1130, a: LS("b5")','{ who: "mh", plain: 1, dn: 1, bot: 1130, a: LS("b5")'),
])
