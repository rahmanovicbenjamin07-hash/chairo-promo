import io
def ed(p,prs):
    s=io.open(p,encoding="utf-8").read()
    for a,b in prs:
        assert s.count(a)==1,(p,s.count(a),a[:60]); s=s.replace(a,b)
    io.open(p,"w",encoding="utf-8",newline="\n").write(s)
ed("config.js",[
('    { id: "n6", who: "tarik", gap: 0.5, say: "Podne. Drugi pokušaj" },\n    { id: "n7", who: "tarik", gap: 0.42, say: "Mlađi mužjak je brži" },\n',''),
('say: "Mužjak zove"','say: "Drugi pokušaj. Mužjak zove"'),
('''    /* attempt 2, noon */
    c.noon = L.s("n6") - 0.3;
    c.tip = L.w("n6", "Drugi") - 0.16;
    c.teen = L.s("n7") - 0.42;
    c.teenIn = c.teen + 0.62;
    c.shutD = c.teenIn + 0.36;
    /* attempt 3, three o'clock */
    c.three = L.s("n8") - 0.34;
    c.call = L.s("n8") + 0.06;''','''    /* attempt 2, three o'clock (v4: the noon attempt with the boy on the scooter is cut; its cues never come) */
    c.three = L.s("n8") - 0.34;
    c.noon = c.three; c.tip = c.three; c.teen = 999; c.teenIn = 999; c.shutD = 999;
    c.call = L.w("n8", "Mužjak") - 0.06;'''),
('c.whooshes = [c.dt, c.noon, c.three,','c.whooshes = [c.dt, c.three,'),
('    ["teen", "whoosh-short.mp3", 0.0, 0.14, 0.0],\n    ["teenIn", "door-bell.mp3", 0.0, 0.08, 0.0, 0.9],\n    ["shutD", "thud.wav", 0.0, 0.18, 0.0],\n',''),
])
ed("build_parts/m4_shot.js",[
('''      else if (t < c.tip) C0 = W(SH.p0b, M(SH.ck, SH.ckb, c.noon, c.tip), c.noon, 0.2);
      else if (t < c.shutD) C0 = W(SH.ckb, M(SH.n0, SH.n0b, c.tip, c.teenIn), c.tip, 0.3);
      else if (t < c.three) C0 = W(SH.n0b, SH.n1, c.shutD, 0.5);
''',''),
('C0 = jolt(jolt(C0, t, c.shutD, 1), t, c.face + 0.04, 1.4);','C0 = jolt(C0, t, c.face + 0.04, 1.4);'),
('1440 + t - c.date','36000 + t - c.date'),
('[[c.shutD, c.shutD + 0.3], [c.face','[[c.face'),
('''    { who: "cam", a: LS("n6") - 0.05, b: cut("n6", "Drugi"), lines: ["Podne."] },
    { who: "cam", a: cut("n6", "Drugi"), b: c.teen, lines: ["Drugi pokušaj."] },
    { who: "cam", a: LS("n7") - 0.05, b: c.three - 0.02, lines: ["Mlađi mužjak", "je brži."] },
    { who: "cam", a: LS("n8") - 0.05, b: LS("n9") - g, lines: ["Mužjak zove."] },
''','''    { who: "cam", a: LS("n8") - 0.05, b: cut("n8", "Mužjak"), lines: ["Drugi pokušaj."] },
    { who: "cam", a: cut("n8", "Mužjak"), b: LS("n9") - g, lines: ["Mužjak zove."] },
'''),
])
ed("build_parts/m3_pose.js",[('E(c.noon - 0.04, c.noon + 0.42, t)) : lerp(722, 900','E(c.noon - 0.04, c.noon + 0.42, t)) : lerp(602, 900')])
ed("ELEVENLABS-PROMPT.md",[('[whispers] Podne. Drugi pokušaj.\n[whispers] Mlađi mužjak je brži.\n[whispers] Mužjak zove.','[whispers] Drugi pokušaj. Mužjak zove.'),('n5, n6, n7, n8','n5, n8')])
ed("SCRIPT.md",[('| Same place, noon | Tarik | Podne. Drugi pokušaj. | the clock, the rose hangs |\n| | Tarik | Mlađi mužjak je brži. | a boy on a scooter goes in first |\n| Same place, 15:00 | Tarik | Mužjak zove. |','| Same place, 15:00 | Tarik | Drugi pokušaj. Mužjak zove. |')])
p="REVIEW.md"; s=io.open(p,encoding="utf-8").read().replace("  <- current","").replace(" (current)","")
add="""## v4  <- current
- The ten-film viewer said the middle was slow. The noon attempt (the boy on the scooter) is cut: ten o'clock, then three o'clock, then he is caught.
- The recording clock in the cafe shows ten hours now, not 24 minutes.

"""
i=s.find("## Not "); s=(s[:i]+add+s[i:]) if i>=0 else s+"\n"+add
io.open(p,"w",encoding="utf-8",newline="\n").write(s)
