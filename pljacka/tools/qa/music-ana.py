import sys, wave, numpy as np, json
def load(f):
    w=wave.open(f); n=w.getnframes(); x=np.frombuffer(w.readframes(n),dtype=np.int16).reshape(-1,2).astype(np.float32)/32768; return x.mean(1), w.getframerate()
def rms50(x,sr):
    h=int(sr*0.05); m=len(x)//h; r=np.sqrt((x[:m*h].reshape(m,h)**2).mean(1)+1e-12); return 20*np.log10(r)
def onsets(x,sr):
    # spectral flux onsets (STFT 1024 / hop 256, log magnitude, positive differences), adaptive threshold (moving median + delta), 25 ms min gap
    N,H=1024,256; win=np.hanning(N); m=(len(x)-N)//H
    fr=np.stack([x[i*H:i*H+N]*win for i in range(m)]); mag=np.log1p(100*np.abs(np.fft.rfft(fr,axis=1)))
    fl=np.maximum(0,np.diff(mag,axis=0)).sum(1); fl=fl/ (fl.max()+1e-9)
    k=int(0.25*sr/H); med=np.array([np.median(fl[max(0,i-k):i+k+1]) for i in range(len(fl))])
    gap=int(0.025*sr/H); out=[]
    for i in range(1,len(fl)-1):
        if fl[i]>med[i]+0.04 and fl[i]>=fl[i-1] and fl[i]>=fl[i+1] and (not out or i-out[-1]>=gap): out.append(i)
    return (np.array(out)+1)*H/sr
f=sys.argv[1]; end=float(sys.argv[2]); x,sr=load(f); r=rms50(x,sr); t=np.arange(len(r))*0.05
on=onsets(x,sr)
use=t< end-1.2
print(f, "min RMS before end-1.2:", round(r[use].min(),1), "at", round(t[use][r[use].argmin()],2), "mean", round(r[use].mean(),1))
low=t[use][r[use]< -30]; print("frames < -30 dB:", [round(v,2) for v in low][:40])
print("onsets/s:", round(len(on[on<end-1.2])/(end-1.2),2))
if len(sys.argv)>3:
    for a,b,name in json.loads(sys.argv[3]):
        sel=(on>=a)&(on<b); rs=(t>=a)&(t<b); print(f"  {name:10s} {a:6.2f}-{b:6.2f} onsets/s {sel.sum()/(b-a):5.2f}  rms mean {r[rs].mean():6.1f} min {r[rs].min():6.1f}")
