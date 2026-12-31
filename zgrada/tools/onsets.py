# tools/onsets.py file … : where a recording is loud (0.05 s windows, dB under its own peak), so a cut starts on the hit
import sys,subprocess,numpy as np
for f in sys.argv[1:]:
    x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar","24000","-f","f32le","-"],capture_output=True).stdout,np.float32); n=1200; e=np.array([np.abs(x[i:i+n]).max() for i in range(0,len(x)-n,n)]); p=e.max(); d=20*np.log10(e/p+1e-6); hits=[i for i in range(1,len(d)) if d[i]>-14 and d[i]-d[i-1]>7]
    print(f.split("/")[-1],"%.2fs"%(len(x)/24000),"peak@%.2f"%(e.argmax()*.05),"hits:"," ".join("%.2f(%d)"%(i*.05,d[i]) for i in hits[:14]))
