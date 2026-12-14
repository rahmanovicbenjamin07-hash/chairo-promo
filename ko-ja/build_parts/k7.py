import io
def rd(p): return io.open(p,encoding="utf-8").read()
def ed(p,prs):
    s=rd(p)
    for a,b in prs:
        assert s.count(a)==1,(p,s.count(a),a[:60]); s=s.replace(a,b)
    io.open(p,"w",encoding="utf-8",newline="\n").write(s)
ed("config.js",[
('gap: 0.7, say: "On je"','gap: 0.7, say: "E, on je"'),
('say: "Našao sam preko Čeira, danas na pauzi"','say: "Našao na Čeiru, danas na pauzi"'),
('L.w("h4", "Čeira")','L.w("h4", "Čeiru")'),
('say: "Moja žena je kovrdžava"','say: "Moja žena ima kovrdže"'),
('gap: 0.85, say: "A kad je meni" },','gap: 0.85, say: "A kad je meni" },\n    { id: "h11", who: "muz", gap: 1.95, say: "Znam da nije u proljeće" },'),
('c.slam = c.him3 + 1.95;                            // he closes the door, slowly','c.slam = L.s("h11") - 0.36;                        // he closes the door, slowly; the last line comes through it'),
('c.mres4 = c.slam + 0.06;','c.mres4 = L.e("h11") + 0.06;'),
('c.logoUp = c.slam + 0.9;','c.logoUp = L.e("h11") + 0.62;'),
])
ed("build_parts/y3_shot.js",[
('lines: ["Našao sam", "preko Chaira!"]','lines: ["Našao", "na Chairu!"]'),
('lines: ["On je."]','lines: ["E, on je."]'),
('lines: ["Moja žena", "je kovrdžava."]','lines: ["Moja žena", "ima kovrdže."]'),
('lines: ["A kad je meni?"] },','lines: ["A kad je meni?"] },\n    { who: "in", dn: 1, bot: 590, a: LS("h11") - 0.05, b: c.logoUp, lines: ["Znam da nije", "u proljeće!"] },'),
('W(t, SH.n2b, SH.e0, c.slam - 0.62, 0.3)','W(t, SH.n2b, M(t, SH.e0, SH.e0b, c.slam, c.logoUp), c.slam - 0.62, 0.3)'),
('e0: cam(0, 320, 2.0),','e0: cam(0, 320, 2.0), e0b: cam(0, 322, 2.12),'),
])
ed("build_parts/y2_pose.js",[
('(t >= c.him3 ? "smirk" : "innocent") : t >= c.open2','(t >= wT("h11", "nije") ? "cheer" : t >= c.him3 ? "smirk" : "innocent") : t >= c.open2'),
('bob: 1.3 * fl(t, 2.2) * (fr ? 0.3 : 1), mood','bob: 1.3 * fl(t, 2.2) * (fr ? 0.3 : 1) + (said(t, "h11") ? 3 * Math.abs(fl(t, 9)) : 0), mood'),
])
