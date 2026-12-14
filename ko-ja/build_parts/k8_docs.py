import io
def rd(p): return io.open(p,encoding="utf-8").read()
def wr(p,s): io.open(p,"w",encoding="utf-8",newline="\n").write(s)
s=rd("ELEVENLABS-PROMPT.md")
for a,b in [("[sighs] On je.","[sighs] E, on je."),("[proud] Našao sam preko Čeira, danas na pauzi!","[proud] Našao na Čeiru, danas na pauzi!"),("[flatly] Moja žena je kovrdžava.","[flatly] Moja žena ima kovrdže."),("[quietly] Ona je.","[quietly] Ona je.\n[nervous] Znam da nije u proljeće!"),("h9, h10)","h9, h10, h11)")]:
    assert s.count(a)==1,a; s=s.replace(a,b)
wr("ELEVENLABS-PROMPT.md",s)
s=rd("REVIEW.md"); s=s.replace("  <- current","")
s=s.replace("## Not checked","""## v4 (39.5 s)  <- current
- A viewer compared ten films and put this one first again, but missed a last line: he only looked scared. Now he shuts the door and says through it
  "Znam da nije u proljeće!" while she laughs outside. More natural wording: "E, on je", "Našao na Chairu", "Moja žena ima kovrdže".

## Not checked""")
wr("REVIEW.md",s)
