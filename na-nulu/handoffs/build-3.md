# Na nulu · build 3 (round 2: slower, empty doorway, the plan)

Newest: `renders/v6-final.mp4` (50.83 s). Three of three renders used. The source matches v6. Measurements, misses, weak shots: `REVIEW.md` round 2. SPEC clock table and shots updated. Nothing committed.

## What changed
- `config.js`, `episodes/na-nulu.js`: all rates, gaps and cues; l9b new; `say` spellings: l1 full stop after "pet", l3 "Siguran sii?", l10 "Jesil". Bubbles keep the right spelling.
- `episodes/na-nulu-picture.js`: call layout (bench pair seated, Haris in the window), plan shot (`whisp`), run with camera, whole street (`poseOut`, `hx(t)`, `outDoor`), knocking hand, fists.
- `lib/auto.js`: copied from auto-u-salonu, recoloured, own indicator light. `index.html` loads it.
- `lib/engine2d.js`: a bubble may have three lines (before, the third was dropped without a message).
- `tools/audio.py`: voice colour `fx: "low"` (l9b). `tools/cuts.sh`, `gaps.py`, `key.sh`: this round's cues.

## Traps
- `xcues` are for sound only; the picture sees only `cues`.
- Whisper on short cuts of the mix mishears; test with 1-2 s around the line before changing a voice.
- Phone time = `c.k21 - c.up`, doorstep = `c.k16 - c.land`: both are just over their minimum.

## Open
- Four bubbles under 0.9 s (list in REVIEW.md); needs one more render.
- Needs an ear: the whole balance, the tick, the door, the bips.
- Owner's answer on the key sound.
