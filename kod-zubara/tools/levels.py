"""levels.py: per line voice level over the sounds (dB, RMS), silences (< -50 dB) in the mix"""
import json,re,subprocess,numpy as np
T=json.loads(re.search(r"window\.Z\.T = (\{.*\});",open("timing-real.js").read())[1]); SR=48000
L=lambda f:np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32)
vo,fx,mx=[L(f"assets/audio/{n}.wav") for n in("vo","fx","mix")]; d=lambda x:20*np.log10(max(1e-6,np.sqrt(np.mean(x**2))))
print(" ".join(f"{k}:{d(vo[int(v['start']*SR):int(v['end']*SR)])-d(fx[int(v['start']*SR):int(v['end']*SR)]):.0f}" for k,v in T["lines"].items()))
h=SR//20; q=[d(mx[i:i+h])<-50 for i in range(0,len(mx)-h,h)]; i=0
while i<len(q):
    j=i
    while j<len(q) and q[j]: j+=1
    if j-i>=4: print(f"silence {i/20:.2f}-{j/20:.2f}")
    i=max(j,i+1)
# the same on the frames where the voice really sounds (20 ms, within 22 dB of the line's loudest), effects + bed together
o=[]
for k,v in T["lines"].items():
    a,b=int(v['start']*SR),int(v['end']*SR); h=SR//50; q=[(np.mean(vo[i:i+h]**2),np.mean(fx[i:i+h]**2)) for i in range(a,b-h,h)]; m=max(x for x,_ in q); q=[z for z in q if z[0]>m*10**-2.2]; o.append(f"{k}:{10*np.log10(sum(x for x,_ in q)/sum(y for _,y in q)):.0f}")
print("voiced frames only:"," ".join(o))
