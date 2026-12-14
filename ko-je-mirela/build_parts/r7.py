import io
def ed(p,prs):
    s=io.open(p,encoding="utf-8").read()
    for a,b,*n in prs:
        k=n[0] if n else 1
        assert s.count(a)==k,(p,s.count(a),a[:60]); s=s.replace(a,b)
    io.open(p,"w",encoding="utf-8",newline="\n").write(s)
ed("config.js",[
('say: "Ova što te čeka danas u šest"','say: "Ova što te čeka u šest"'),
('say: "Zakazao sam preko Čeira"','say: "Zakazao sam na Čeiru"'),
('L.w("d4", "preko") - 0.16','L.w("d4", "na") - 0.1'),
('gap: 0.5, say: "Zakazao, došao na vrijeme"','gap: 0.55, say: "Ovakvog čuvaj, dušo"'),
('    { id: "r4", who: "mirela", gap: 0.25, say: "Takvog ne prati, takvog čuvaj" },\n',''),
('c.mres3 = L.s("r4") - 0.1;','c.mres3 = L.s("r3") + 0.02;'),
('L.w("r4", "čuvaj")','L.w("r3", "čuvaj")'),
('c.home2 = L.e("r4") + 0.42;','c.home2 = L.e("r3") + 0.7;'),
])
ed("build_parts/p5_shot.js",[
('lines: ["Ova što te čeka", "danas u šest."]','lines: ["Ova što te čeka", "u šest."]'),
('lines: ["Zakazao sam", "preko Chaira."]','lines: ["Zakazao sam", "na Chairu."]'),
('''    { who: "mi", a: LS("r3") - 0.05, b: wT("r3", "došao") - 0.04, lines: ["Zakazao,"], at: LS("r3") + 0.5 },
    { who: "mi", a: wT("r3", "došao") - 0.04, b: c.mres3 - 0.02, lines: ["došao na vrijeme."], at: LE("r3") },
    { who: "mi", a: LS("r4") - 0.05, b: wT("r4", "takvog") - 0.05, lines: ["Takvog ne prati,"], at: LS("r4") + 0.5 },
    { who: "mi", a: wT("r4", "takvog") - 0.05, b: c.home2 - 0.1, lines: ["takvog čuvaj."], at: c.cuvaj },
''','''    { who: "mi", a: LS("r3") - 0.05, b: c.home2 - 0.1, lines: ["Ovakvog čuvaj,", "dušo."], at: c.cuvaj },
'''),
('''      else if (t < c.mres3) C0 = W(SH.efb, mixC(SH.r3, SH.r3b, sm(c.wise, c.mres3, t)), c.wise, 0.28);
      else C0 = W(SH.r3b, mixC(SH.r4, SH.r4b, sm(c.mres3, c.home2, t)), c.mres3, 0.34);
''','''      else C0 = W(SH.efb, mixC(SH.r4, SH.r4b, sm(c.wise, c.home2, t)), c.wise, 0.3);
'''),
])
ed("build_parts/p4_pose.js",[(' if (t < wT("r3", "dođe")) { r.look = 3; r.lookY = 6; r.faceX = 2; }','')])
ed("build_parts/p1_home.js",[('DK = "#33241C"','DK = "#C9923E"'),('browC: "#241812"','browC: "#8A5E20"',4)])
ed("ELEVENLABS-PROMPT.md",[('[cold] Ova što te čeka danas u šest.','[cold] Ova što te čeka u šest.'),('Zakazao sam preko Čeira.','Zakazao sam na Čeiru.'),('[proud] Zakazao, došao na vrijeme.\n[warmly] Takvog ne prati, takvog čuvaj.','[warmly] Ovakvog čuvaj, dušo.')])
ed("SCRIPT.md",[('Ova što te čeka danas u šest.','Ova što te čeka u šest.'),('Zakazao sam preko Chaira.','Zakazao sam na Chairu.'),('Zakazao, došao na vrijeme. Takvog ne prati, takvog čuvaj.','Ovakvog čuvaj, dušo.')])
