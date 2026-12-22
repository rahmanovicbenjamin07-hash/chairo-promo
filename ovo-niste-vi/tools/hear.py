"""hear.py <model> <file…>: what the free local Whisper hears, with word times."""
import subprocess, sys, json, tempfile
m = sys.argv[1]
for f in sys.argv[2:]:
    d = tempfile.mkdtemp(); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f, "-af", "adelay=300:all=1,apad=pad_dur=0.3", "-ar", "16000", "-ac", "1", f"{d}/a.wav"])
    r = subprocess.run(["npx", "--yes", "hyperframes@0.9.94", "transcribe", f"{d}/a.wav", "--engine", "whisper", "--model", m, "--language", "bs", "--json", "-d", d], capture_output=True, text=True)
    try:
        j = json.load(open(json.loads(r.stdout.strip().split("\n")[-1])["transcriptPath"])); ws = j if isinstance(j, list) else j["words"]
        print(m, f.split("/")[-1], "|", " ".join(f"{(w.get('text') or w.get('word')).strip()}@{w['start']-0.3:.2f}" for w in ws), flush=True)
    except Exception: print(m, f, "??", r.stderr[-200:])
