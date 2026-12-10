# Ne dođe B · naracija (identical to config.js vo[])

| id | who | text (subtitle) | spoken as |
|----|-----|-----------------|-----------|
| v01 | NAR | Zamisli da si frizer. (hook box) | |
| v02 | NAR | Subota, gužva, a Mirza u deset ne dođe. | |
| v03 | KENAN | Mirza, gdje si, brate? | |
| v04 | MIRZA | Joj, bruda, zaboravio. | Joj, bruda… zaboravio. |
| v05 | NAR | Dok se on javi, / cijeli dan ti se pomjeri. | Dok se on javi, cijeli dan ti se pomjeri. |
| v06 | NAR | Sad mu Chairo sam piše, dva sata prije. (no subtitle) | Sad mu Čero sam piše, dva sata prije. |
| v07 | MIRZA | Uh, u deset ne mogu… (no subtitle) | |
| v08a | NAR | I samo ga pomjeri. (no subtitle) | |
| v08b | NAR | A deset odmah uzme Adnan. (no subtitle) | |
| v09a | NAR | Stolica puna. | |
| v09b | NAR | A ti nikoga nisi zvao. | |
| CTA | shared | Hoćeš li je za svoj salon? / Napiši FRIZER u komentar… i dobij je besplatno! | `_template/assets/vo/cta/` |

Round 1: v09 is said as two lines (as one TTS line it held a 0.93 s pause). Gaps are negative in config.js (each TTS file keeps
~0.2–0.3 s of quiet head/tail): measured silence between lines is 0.07–0.11 s for one speaker and 0.17–0.18 s at a speaker change.

Round 2: v05 "Pola sata bačeno." → "Dok se on javi, cijeli dan ti se pomjeri." (owner's pick; same Vesna stand-in, transcribed back word for
word). Two subtitle chunks. Measured silence: v04→v05 0.17 s, v05→v06 0.09 s (v06 gap −0.19 → −0.16), the rest unchanged.

Round 3: v06 "…sam javi…" → "Sad mu Chairo sam piše, dva sata prije." (owner). Same Vesna stand-in (+5 %), "Čero" for the voice;
Whisper medium (bs) hears "Sad mu Čerosam piše dva sata prije." (Čero+sam run together, every word there). Measured silence
(vo.wav, −45 dB): v05→v06 0.09 s, v06→v07 0.15 s (speaker change); gaps in config.js unchanged; every line edge sits in silence.

Round 4: v04 "Joj… zaboravio sam." → "Joj, bruda… zaboravio." (owner). Same MIRZA stand-in (edge-tts hr-HR-SreckoNeural +4 %),
subtitle "Joj, bruda, zaboravio."; Whisper medium (bs, padded 1 s) hears "Joj, bruda, zaboravio." word for word. The line is 2.01 s
(was 1.55 s): everything after it moves +0.46 s. Gaps in config.js unchanged; measured silence (vo.wav, −45 dB): v03→v04 0.18 s,
v04→v05 0.16 s (speaker changes); inside v04 "Joj," 0.15 s and "bruda…" 0.12 s pauses; every line edge sits in silence.

Round 5 (real voice): the owner's ElevenLabs v3 takes, one file per line in `snimak/tts/` (prompts: TTS-PROMPTS.md), config.js
`voice: { provider: "recording", lines: "snimak/tts/{id}.mp3" }`, no tempo change. v01 + v02 are one take (`v01-02.mp3`), split in
its dead silence after "frizer." (file 1.62 s, −120 dB); the 0.32 s sentence pause is closed to ~0.09 s. The CTA keeps the shared
takes. Each file is trimmed to its speech (−50 dBFS) + 15 ms head / 60 ms tail. Words in `snimak/tts/<id>.json` are hand-set from
spectrograms + 10 ms RMS segments (no Scribe key here); Whisper medium (`--free`) and large-v3 (padded 1 s) originals are kept as
`<id>.whisper.json` / `<id>.whisper-large.json`.

| id | take after trimming (s) | stand-in v8 (s) | film (v9) | transcribed back |
|----|----|----|----|----|
| v01 | 1.47 | 1.55 | 0.00–1.47 | Zamisli da si frizer ✓ |
| v02 | 3.66 | 2.90 | 1.51–5.17 | Subota, gužva, a Mirza u deset ne dođe ✓ ("gužva" drawn out ~0.6 s, "…" 0.29 s) |
| v03 | 1.97 | 2.03 | 5.27–7.25 | Mirza, gdje si, brate ✓ |
| v04 | 3.78 | 2.01 | 7.35–11.12 | Joj, bruda, zaboravio ✓ (whole take heard "zaborav joj"; the cut-out ending alone: "zaboravio") |
| v05 | 2.89 | 2.55 | 11.22–14.11 | Dok se on javi, cijeli dan ti se pomjeri ✓ |
| v06 | 2.97 | 2.70 | 14.13–17.10 | Sad mu Čero sam piše, dva sata prije ✓ ("Savmu Čeru sam piše" / "Čero sam piše") |
| v07 | 2.34 | 1.79 | 17.20–19.54 | "Udeset ne mogu" — the "Uh" runs into "u" (one drawn vowel 0.02–0.86 s with a dip) |
| v08a | 1.21 | 1.25 | 19.64–20.84 | I samo ga pomjeri ✓ |
| v08b | 2.04 | 1.97 | 20.86–22.91 | A deset odmah uzme Adnan ✓ |
| v09a | 1.38 | 1.24 | 22.93–24.31 | **"Štolica puna"** — both models, also on the word alone; its hiss sits at 3–6.5 kHz (š-like) |
| v09b | 1.97 | 1.75 | 24.33–26.30 | A ti nikoga nisi zvao ✓ |

Measured silence between lines (vo.wav, −45 dB): one speaker 0.07–0.10 s, speaker change 0.16–0.17 s (gaps in config.js are now
positive, 0.02 / 0.1, as the takes have no quiet head/tail left); v09b → CTA ask ~0.15 s (cta.askGap −0.04 → 0.08).

Round 6 (owner on v9): every take ×1.1 (`voice.tempo: 1.1`, ffmpeg atempo, pitch kept), the shared CTA takes too. The
`snimak/tts/<id>.json` word times stay on each take's own clock; build.mjs divides them (and v01/v02's from/to) by the tempo.
New v09a take (`snimak/tts/v09a.mp3`; the old "Štolica" take + its jsons are `v09a.old.*`): Whisper medium (`--free`) and large-v3
(padded 1 s) both hear **"Stolica puna."**; the first "s" hiss sits at 8–11 kHz (centroid 8–10.5 kHz; the old take's was 3.3–5.5 kHz,
š-like). Words hand-set from the spectrogram: Stolica 0.045–0.74, puna. 0.93–1.36 (file clock). Gaps re-set for the faster
takes so the measured silences stay minimal (vo.wav, −45 dB): one speaker 0.08–0.10 s, speaker change 0.16 s, v09b → CTA ask 0.25 s.

| id | film (v10, ×1.1) | seam before (silence) |
|----|----|----|
| v01 | 0.00–1.36 | — |
| v02 | 1.34–4.67 | 0.09 |
| v03 | 4.70–6.51 | 0.16 (speaker change) |
| v04 | 6.43–9.88 | 0.16 (speaker change) |
| v05 | 9.93–12.56 | 0.16 (speaker change) |
| v06 | 12.55–15.28 | 0.09 |
| v07 | 15.32–17.47 | 0.16 (speaker change) |
| v08a | 17.55–18.67 | 0.16 (speaker change) |
| v08b | 18.69–20.55 | 0.09 |
| v09a | 20.53–21.83 | 0.09 |
| v09b | 21.80–23.61 | 0.09 |
| ctaAsk | 23.66–25.13 | 0.25 |
| ctaLine | 25.16–28.64 | 0.13 |
(Line edges overlap where a gap is negative: only the quiet head/tail of each trimmed file overlaps, never speech.)
