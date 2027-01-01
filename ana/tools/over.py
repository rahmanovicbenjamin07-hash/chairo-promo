"""tools/over.py: how far each sound of the mime stands above the clipper that runs under it (loudest 80 ms, whole band and 1.5-6 kHz). Reads the levels out of episodes/masinica-sound.js. Under +3 dB in both = hard to hear."""
import re,subprocess,numpy as np
SR=48000; h=open("episodes/masinica-sound.js",encoding="utf-8").read(); DIP=float(re.search(r"DIP = (-?[\d.]+)",h)[1]); LV=float(re.search(r"LV = (-?[\d.]+)",h)[1])
def load(f): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i","assets/sfx/"+f,"-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32).astype(float)
def band(x):
    k=np.fft.rfft(x); q=np.fft.rfftfreq(len(x),1/SR); k[(q<1500)|(q>6000)]=0; return np.fft.irfft(k,len(x))
def top(x,w=.08): n=int(w*SR); return 20*np.log10(max(np.sqrt(np.mean(x[i:i+n]**2)) for i in range(0,max(1,len(x)-n),n//4))+1e-9)
c=load("masinica.wav"); c=c/np.abs(c).max()*10**((LV+DIP)/20); c=c[SR:3*SR]; cf,cb=(20*np.log10(np.sqrt(np.mean(v**2))) for v in (c,band(c)))
for k,f,a,d,db in re.findall(r'\["(x\w+)", "([^"]+)", ([\d.]+), ([^,]+(?:, "\w+"\))?), (-?[\d.]+),',h):
    d=float(d) if re.match(r"^[\d.]+$",d) else .4; x=load(f)[int(float(a)*SR):int((float(a)+d)*SR)]; x=x/np.abs(x).max()*10**(float(db)/20); print(f"{k:6s} {top(x)-cf:+5.1f} dB  bright {top(band(x))-cb:+5.1f} dB")
