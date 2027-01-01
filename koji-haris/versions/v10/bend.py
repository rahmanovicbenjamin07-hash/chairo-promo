"""bend.py: gives a shouted line the melody of a QUESTION (v10: "TI SI UMRO?!"). Every ElevenLabs take fell to 113 Hz on "umro" = a statement; a native question stays up and rises at the end.
in: raw/haris-ti2.mp3 2.2-3.5 s -> out: raw/haris-ti-pitanje.wav. Needs Praat for Python: python3 -m venv V && V/bin/pip install praat-parselmouth && V/bin/python tools/bend.py"""
import os, subprocess, tempfile, parselmouth as pm
from parselmouth.praat import call
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets/vo-takes/raw"); t = tempfile.mktemp(suffix=".wav")
subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-ss", "2.2", "-to", "3.5", "-i", f"{R}/haris-ti2.mp3", "-ar", "48000", "-ac", "1", t], check=True)
PITCH = [(.06, 330), (.14, 410), (.24, 400), (.32, 270), (.44, 235), (.58, 225), (.78, 245), (.86, 290), (.96, 400), (1.06, 450), (1.25, 450)]   # TI high, "si um" low, "ro" up
LONG = [(.84, 1), (.87, 1.35), (1.0, 1.35), (1.05, .7), (1.25, .7)]   # the last vowel held, so the rise is heard
s = pm.Sound(t); m = call(s, "To Manipulation", 0.005, 80, 600)
for kind, name, pts in (("PitchTier", "pitch", PITCH), ("DurationTier", "duration", LONG)):
    T = call("Create " + kind, "x", 0, s.duration)
    for a, b in pts: call(T, "Add point", a, b)
    call([T, m], f"Replace {name} tier")
call(m, "Get resynthesis (overlap-add)").save(f"{R}/haris-ti-pitanje.wav", "WAV"); os.remove(t)
