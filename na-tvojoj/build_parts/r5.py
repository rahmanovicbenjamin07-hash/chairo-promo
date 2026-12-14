import io
def ed(p,prs):
    s=io.open(p,encoding="utf-8").read()
    for a,b,*n in prs:
        k=n[0] if n else 1
        assert s.count(a)==k,(p,s.count(a),a[:60]); s=s.replace(a,b)
    io.open(p,"w",encoding="utf-8",newline="\n").write(s)
ed("config.js",[('say: "U Čeiru ima termin, danas u jedan"','say: "Ima na Čeiru, danas u jedan"'),('L.w("k2", "ima") + 0.1','L.w("k2", "danas") - 0.06')])
ed("build_parts/n3_shot.js",[('lines: ["U Chairu", "ima termin."]','lines: ["Ima", "na Chairu!"]')])
ed("build_parts/n1_sets.js",[('DK = "#33241C"','DK = "#8A4B2A"'),('hairC: DK, skin: S.a, pants: "#2F3B57", browC: "#241812"','hairC: DK, skin: S.a, pants: "#2F3B57", browC: "#5E2F17"',2)])
ed("ELEVENLABS-PROMPT.md",[("U Čeiru ima termin, danas u jedan.","Ima na Čeiru, danas u jedan!")])
ed("SCRIPT.md",[("U Čeiru ima termin, danas u jedan.","Ima na Chairu, danas u jedan!")])
def log(p,add):
    s=io.open(p,encoding="utf-8").read().replace("  <- current","").replace(" (current)","")
    i=s.find("## Not "); s=(s[:i]+add+s[i:]) if i>=0 else s+"\n"+add
    io.open(p,"w",encoding="utf-8",newline="\n").write(s)
log("REVIEW.md","""## v4  <- current
- After the ten-film comparison: "Ima na Chairu, danas u jedan!" is the more natural sentence; the groom has chestnut hair, because five films had
  the same black bush of hair.

""")
log("../sutra/REVIEW.md","""## v3  <- current
- The husband has dark blond hair, because five films had the same black bush of hair. Nothing else changed. A viewer found the three "Sutra" beats a bit long;
  I kept all three, because the third one (she only opens her mouth) is the joke.

""")
