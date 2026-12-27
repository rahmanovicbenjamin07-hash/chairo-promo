"""rms.py: loudest 0.5 s RMS of every line and of the hit, in the final mix (dB)"""
import json,re,subprocess,numpy as np
T=json.loads(re.search(r"window\.Z\.T = (\{.*\});",open("timing-real.js").read())[1]); SR=48000
x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i","assets/audio/mix.wav","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32)
def pk(a,b): return max(20*np.log10(np.sqrt(np.mean(x[int(t*SR):int((t+.5)*SR)]**2))+1e-9) for t in np.arange(a,max(a+.01,b-.5),.05))
h=T["cues"]["hit"]; print("HIT %.1f"%pk(h-.05,h+.6)," ".join(f"{k}:{pk(v['start'],v['end']):.1f}" for k,v in T["lines"].items()))
