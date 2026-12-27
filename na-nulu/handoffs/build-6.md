# Na nulu · build 6 (round 4: round-4.md)

Newest: `renders/v11-final.mp4` (45.90 s). v10-final: the same film with "kasnio dva sata" and "Dođi" less clear, don't show it. Both renders used. Source matches v11. Details: `REVIEW.md` round 4. Nothing committed. No ElevenLabs call was made.

## How it is built
- Voices: `config.js` `takes` → `assets/vo-takes/<line>.wav/json`, made by `python3 tools/v4-cut.py` from `raw/`. Per line in `episodes/na-nulu.js`: `takeTempo`, `dbT` (only for takes); `rate`, `say`, `db`, `tail` only for the free voices. Without `takes` the free voices come back (tested in a copy: 44.27 s, no new tts call).
- Word starts in `v4-cut.py` are read off the spectrogram. `LIFT` raises two swallowed syllables ("kasNIO", "Dođi").
- The laugh: `c.lauS` (sound, on "-lu"), `c.lau` (cut), `c.slap`, `c.d17` (cut to the chair = lau + 1.0). Picture: `inLau`, `LB` (where the four stand), `lauArms`. Sound: `lauE`, `lauT` with `under()` = the level ride; `env` in an sfx entry may now be a function of the cues.

## Traps
- l4: any other tempo made Whisper hear "kasnije od dva" more often. After a change test several cuts of the mix, not one.
- Whisper skips 28-41 s when it reads the whole film; read from 26 s on for that part.
- A longer laugh = `c.d17` AND the gap of l18 by the same amount.

## Open
- Needs an ear: the laughs, the balance, l10 at 0.82.
- Offered earlier, no answer: a cut to the bench on "Uuu"; a key jingle.
