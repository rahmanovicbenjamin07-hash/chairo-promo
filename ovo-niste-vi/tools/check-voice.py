"""check-voice.py: every line of assets/vo transcribed back with the local Whisper and compared with what it should say (letters only)."""
import json, glob, subprocess, sys, os, re, tempfile, unicodedata
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
ids = sys.argv[1:] or [os.path.basename(f)[:-5] for f in sorted(glob.glob("assets/vo/*.json"))]
N = lambda s: re.sub(r"[^a-z0-9 ]", "", unicodedata.normalize("NFD", s.lower().replace("đ", "d")).encode("ascii", "ignore").decode()).split()
for i in ids:
    want = json.load(open(f"assets/vo/{i}.json"))["text"]; d = tempfile.mkdtemp()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"assets/vo/{i}.mp3", "-ar", "16000", "-ac", "1", f"{d}/a.wav"])
    r = subprocess.run(["npx", "--yes", "hyperframes@0.9.94", "transcribe", f"{d}/a.wav", "--engine", "whisper", "--model", "medium", "--language", "bs", "--json", "-d", d], capture_output=True, text=True)
    try: j = json.load(open(json.loads(r.stdout.strip().split("\n")[-1])["transcriptPath"])); ws = j if isinstance(j, list) else j["words"]; got = " ".join((w.get("text") or w.get("word") or "").strip() for w in ws)
    except Exception as e: got = "?? " + r.stderr[-200:]
    print("OK  " if N(want) == N(got) else "DIFF", i, "|", want, "|", got, flush=True)
