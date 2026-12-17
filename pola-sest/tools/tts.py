"""Speak one line with a free Microsoft neural voice (edge-tts) and save word timing.

    python3 tools/tts.py <voice> <rate> <out.mp3> <out.json> <text>

Writes the mp3 and a JSON with the same "alignment" shape the ElevenLabs
/with-timestamps endpoint returns (characters + start/end seconds per character),
so tools/build.mjs can treat both the same way. Letter times inside a word are
spread evenly over the word; spaces and punctuation take the time of the word
before them (or the first word, at the start of the line).
"""
import asyncio
import time
import json
import os
import sys

import edge_tts


async def speak(voice, rate, mp3, text):
    words = []
    comm = edge_tts.Communicate(text, voice, rate=rate, pitch=os.environ.get("TTS_PITCH", "+0Hz"), boundary="WordBoundary")   # r3: voice.pitch was ignored before
    with open(mp3, "wb") as f:
        async for ch in comm.stream():
            if ch["type"] == "audio":
                f.write(ch["data"])
            elif ch["type"] == "WordBoundary":
                words.append((ch["offset"] / 1e7, (ch["offset"] + ch["duration"]) / 1e7, ch["text"]))
    return words


def align(text, words):
    n = len(text)
    st, en = [None] * n, [None] * n
    cur = 0
    for a, b, w in words:
        i = text.find(w, cur)
        if i < 0:
            continue
        for k in range(len(w)):
            st[i + k] = a + (b - a) * k / len(w)
            en[i + k] = a + (b - a) * (k + 1) / len(w)
        cur = i + len(w)
    first = next((s for s in st if s is not None), 0.0)
    prev_s, prev_e = first, first
    for i in range(n):
        if st[i] is None:
            st[i], en[i] = prev_e, prev_e
        prev_s, prev_e = st[i], en[i]
    return {"characters": list(text), "character_start_times_seconds": st, "character_end_times_seconds": en}


def main():
    voice, rate, mp3, js, text = sys.argv[1:6]
    words = None
    for i in range(25):  # oslobodio-se: the free service often returns no audio at random: ask again
        try:
            words = asyncio.run(speak(voice, rate, mp3, text))
            if words:
                break
        except Exception as e:
            if "No audio" not in str(e) or i == 24:
                raise
            time.sleep(0.8)
    if not words:
        raise SystemExit("no word timing came back")
    with open(js, "w", encoding="utf-8") as f:
        json.dump({"alignment": align(text, words), "words": words}, f, ensure_ascii=False)


if __name__ == "__main__":
    main()
