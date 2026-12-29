"""env.py file: loudness every 0.1 s (dB) of a sound, to find onsets"""
import sys,subprocess,numpy as np
for f in sys.argv[1:]:
    x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar","8000","-f","f32le","-"],capture_output=True).stdout,np.float32)
    n=800; r=[20*np.log10(max(1e-5,np.sqrt(np.mean(x[i:i+n]**2)))) for i in range(0,min(len(x),8000*24)-n,n)]
    print(f); print(" ".join(f"{i/10:.0f}:" + ",".join(f"{-v:.0f}" for v in r[i:i+10]) for i in range(0,len(r),10)))
