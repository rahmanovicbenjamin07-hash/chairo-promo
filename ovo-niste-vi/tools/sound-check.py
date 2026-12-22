"""sound-check.py: per sfx event: where the fx stem really rises vs its cue; per second: mix level; and that the music stem is empty."""
import json, os, subprocess, numpy as np
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
def rd(f): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar","48000","-f","f32le","-"],capture_output=True).stdout,np.float32)
db=lambda a:20*np.log10(np.sqrt((a**2).mean())+1e-9)
fx,vo,mix,mu=[rd(f"assets/audio/{n}.wav") for n in ("fx","vo","mix","music")]
print("music stem peak:",float(abs(mu).max()) if len(mu) else 0)
ev=json.load(open("assets/audio/sfx-events.json")); print(type(ev).__name__, str(ev)[:300])
L=json.load(open("assets/audio/levels.json")); print(str(L)[:200])
s=[]
for i in range(int(len(mix)/4800)): s.append(db(mix[i*4800:(i+1)*4800]))
q=[(round(i/10,1)) for i,v in enumerate(s) if v<-50]; print("quiet 0.1 s blocks (< -50 dB):",q)
pk=[(round(i/10,1),round(20*np.log10(abs(fx[i*4800:(i+1)*4800]).max()+1e-9),1)) for i in range(len(s))]; print("fx peaks > -6 dB:",[p for p in pk if p[1]>-6])
