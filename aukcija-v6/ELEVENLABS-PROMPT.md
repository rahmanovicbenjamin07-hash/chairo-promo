# Aukcija v6: ElevenLabs, ONLY the 2 new lines

**Done 2026-12-12 (v6.1): both lines are recorded and in the film.**

Every other line in v6 is the owner's existing take (assets/vo-takes, from the v3 recordings). Only these two are new. In the
film they are edge-tts stand-ins right now (assets/vo-v6/). Model v4, the same settings as the v3 takes. The brand is spelled **Čeiro**
(neither line uses it).

## 1. Narrator, voice Sara (1 line, the hook over the action from frame 0)
```
[playful] [fast] Kad frizer ima još jedan termin za subotu…
```
It has to fit in about 1.7 s. The build speeds it up to fit (`tempo` on the line in config.js), but a fast read sounds better.

## 2. Braco, voice Davor (1 line, his micro-gag after "Čekaj… može to sam?")
```
[playful] [fast] Kum ima prednost!
```

How it goes in: save the two downloads as `assets/vo-takes/n02.mp3` (Sara) and `assets/vo-takes/a13k.mp3` (Davor), replacing the
stand-ins. In `config.js`, drop the `tempo: 1.3` on n02 and the `tempo: 1.08` on a13k so they get the shared 1.22, then run `npm run build`.
The build re-transcribes any file that changed (parakeet) and levels each line to −19 LUFS like the other takes.
