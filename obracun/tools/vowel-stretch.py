"""Stretch chosen parts of one take (WSOLA, pitch kept): python3 tools/vowel-stretch.py in.mp3 out.mp3 '[[t0,t1,factor,dB],...]'  (times in s, in the input)"""
import sys, json, subprocess, numpy as np
src, out, segs = sys.argv[1], sys.argv[2], json.loads(sys.argv[3]); SR = 44100
x = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',src,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout, np.float32).astype(float)
n = len(x); rate = np.ones(n); db = np.zeros(n)
for a, b, f, g in segs: rate[int(a*SR):int(b*SR)] = f; db[int(a*SR):int(b*SR)] = g
k = np.hanning(int(.03*SR)); k /= k.sum(); x = x * 10 ** (np.convolve(db, k, 'same') / 20)
pos = np.concatenate([[0], np.cumsum(rate)]); N = int(pos[-1])
F = int(.024*SR) // 2 * 2; H = F // 2; R = int(.005*SR); win = np.hanning(F + 1)[:F]
X = np.pad(x, (F + R, 2*F + R)); o = F + R; y = np.zeros(N + 2*F); prev = None
for t in range(0, N, H):
    c = int(np.interp(t, pos, np.arange(n + 1))) + o - H          # frame centred on output time t
    if prev is not None:
        ref = X[prev + H:prev + H + F]
        if prev + H == c: pass
        else:
            best, s = -9, 0
            for d in range(-R, R + 1, 2):
                w = X[c + d:c + d + F]; q = (w @ ref) / (np.sqrt((w @ w) * (ref @ ref)) + 1e-9) - abs(d) * 1e-5
                if q > best: best, s = q, d
            c += s
    y[t:t + F] += X[c:c + F] * win; prev = c
y = y[H:H + N].astype(np.float32)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','192k',out], input=y.tobytes(), check=True)
