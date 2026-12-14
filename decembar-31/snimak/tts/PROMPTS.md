# ElevenLabs prompts for the 31. decembar narrator (Round 6, what v8 uses)

Voice **Ivan - Clear Croatian Narrator** (`jJ1MUnCKtrOI23TlUUHc`), model **eleven_v4**, language `bs`, mp3 44.1 kHz 128 k,
stability **0.3**, similarity 0.75, style 0.5, speaker boost on. The tags are performed, not spoken (Scribe read-back has no tag
words; `[laughs]` comes out as a real laugh).

## One take (v8 uses this, take `candidates/onetake-stab03-t2`)
```
[excited] Zamisli da si frizer! Trideset prvi decembar. Cijeli grad hoće fade do šest! [sarcastic] Pa si rekao: dođi rano. [frustrated] I svi su došli u osam! Pa si tad i otvorio. [exasperated] I šišao si do ponoći. [laughs] I Novu godinu dočekao s mašinicom u ruci! [excited] Ove godine, sedmicu ranije, raja vidi kad si slobodan! [confident] Mirza uzme zadnji termin. Pola šest. Kad se popuni, popunjeno je! [relieved] Trideset prvi: Mirza sjedne u pola šest. U šest zaključavaš! [warmly] A Novu godinu dočekaš sa svojima. [proud] Čestitam! Upravo si napravio Čero!
```
Then: `node tools/transcribe.mjs …/full.mp3` (Scribe; split "31." into "Trideset" + "prvi" in the .json), `node tools/split-take.mjs …/full.mp3`.
In one take the voice skipped the `[laughs]`, so v06 is the per-line prompt `[laughs] I Novu godinu dočekao s mašinicom u ruci!`
(take `candidates/lines-stab03/v06-t2`, +1.8 dB to match).

## Per line
The same text per line is in `config.js` vo[].speak and in `candidates/prompts.json`. No tag on v09 (short line).
