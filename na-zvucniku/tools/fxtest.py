"""fxtest.py in.mp3 out.wav fx : one voice file through a colour of audio.py (for trying out)"""
import sys; A = sys.argv[1:]; exec(open("tools/audio.py").read().split("mode, plan = sys.argv")[0])
y = load(A[0]); y = tempo(y * db(-19) / np.sqrt(np.mean(y[np.abs(y) > .01] ** 2)), 1.2); y = colour(y, A[2]); save(A[1], np.stack([y, y], 1) * .9)
