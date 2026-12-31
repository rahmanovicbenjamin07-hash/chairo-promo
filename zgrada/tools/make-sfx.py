# since v5 ne.wav and scream.wav come from tools/v4-cut.py (real actors): running this file puts the free voices back.
# tools/make-sfx.py: the sounds this film mixes itself (free edge-tts voices and the CC0 files in assets/sfx/dl). ne.wav = the whole house shouts "NE!"; heal.wav = the crash backwards; scream.wav = three men fall, from far away to near
import subprocess,os,numpy as np,sys
SR=48000; D="assets/sfx/dl/"; T=sys.argv[1] if len(sys.argv)>1 else "/tmp"; os.makedirs(T,exist_ok=True)
def load(f,af=None): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1"]+(["-af",af] if af else [])+["-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32).astype(float)
def save(f,x): x=x/np.abs(x).max()*.93; subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1" if x.ndim==1 else "2","-i","-","-c:a","pcm_s16le",f],input=x.astype(np.float32).tobytes())
def band(x,lo,hi): X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X*=1/(1+(lo/np.maximum(f,1))**4)*1/(1+(f/hi)**4); return np.fft.irfft(X,len(x))
rng=np.random.default_rng(5)
# ---- NE!
V=[("bs-BA-GoranNeural","NE!",0),("hr-HR-SreckoNeural","NE!",8),("sr-RS-NicholasNeural","НЕ!",-14),("bs-BA-VesnaNeural","NE!",0),("hr-HR-GabrijelaNeural","NE!",10),("sr-RS-SophieNeural","НЕ!",20),("bs-BA-GoranNeural","NE!",-22),("hr-HR-SreckoNeural","NE!",30),("sr-RS-NicholasNeural","НЕ!",16)]
N=int(1.35*SR); out=np.zeros((N,2))
for i,(v,t,p) in enumerate(V):
    f=f"{T}/ne{i}.mp3"
    if not os.path.exists(f): subprocess.run(["python3","-m","edge_tts","--voice",v,"--rate=-30%",f"--pitch={p:+d}Hz","--text",t,"--write-media",f],stderr=subprocess.DEVNULL)
    if not os.path.exists(f) or os.path.getsize(f)<900: print("skip",v,p); os.path.exists(f) and os.remove(f); continue
    x=load(f); a=np.abs(x)>.05*np.abs(x).max(); x=x[a.argmax():len(a)-a[::-1].argmax()]; L=len(x)/SR; k=max(.5,min(1.2,L/(.74+.1*rng.random()))); subprocess.run(["ffmpeg","-v","error","-y","-i",f,"-af",f"silenceremove=1:0:-38dB,atempo={k:.3f}",f"{T}/x.wav"]); x=load(f"{T}/x.wav")[:int(.95*SR)]
    m=np.minimum(1,np.arange(len(x))[::-1]/(.12*SR)); x=x*m; x/=np.abs(x).max(); x=np.tanh(x*2.6); x=band(x,190,9000); o=int((.0+.035*rng.random()*(i>0))*SR); pan=-.75+1.5*(i%5)/4; g=[1,1,1,.8,.8,.8,.7,.7,.7][i]; y=np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)],1)*g; n=min(len(y),N-o); out[o:o+n]+=y[:n]
    for d,q in((.09,.16),(.17,.1),(.27,.06)):   # the shout comes back from the houses
        e=o+int(d*SR); n=min(len(y),N-e); out[e:e+n]+=y[:n][:,::-1]*q
save("assets/sfx/ne.wav",out)
# ---- the crash backwards: bricks and rubble in reverse, softer at the top
a=load(D+"567249.mp3")[int(1.1*SR):int(3.2*SR)]; b=load(D+"418861.mp3"); n=int(1.55*SR); y=np.zeros(n); a=a[:n]; b=b[:n]; y[:len(a)]+=.8*a; y[:len(b)]+=.6*b; y=band(y[::-1],120,7000); y*=np.interp(np.arange(n),[0,.1*n,.8*n,n],[.2,.8,1,0]); save("assets/sfx/heal.wav",y)
# ---- three men fall towards us
s=load(D+"345455.mp3"); n=int(1.1*SR); y=np.zeros(n)
for k,o,g in((.86,0,1),(1.0,.07,.8),(1.16,.03,.6)):
    z=np.interp(np.arange(0,len(s)-1,k),np.arange(len(s)),s); z=z[int(.03*SR):][:n-int(o*SR)]; y[int(o*SR):int(o*SR)+len(z)]+=g*z
y*=np.interp(np.arange(n)/SR,[0,.25,1.05,1.1],[.06,.18,1,1]); far=band(y,300,2600); q=np.clip(np.arange(n)/n*1.25,0,1)**2; save("assets/sfx/scream.wav",far*(1-q)+y*q)
