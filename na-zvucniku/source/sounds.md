# Na zvučniku · sounds (2027-01-01)

No music bed, no room tone: voices, silence, one effect per event. **Nobody has listened to them**: chosen by title, spectrum and level. Levels and cues: `episodes/zvuk-sound.js`. Voices: ElevenLabs (raw takes in `assets/vo-takes/raw/`), coloured in `tools/audio.py` (`wall` = out of the speaker on the wall). No Epidemic Sound in this film.

## The song (the owner's file)
Desireless, "Voyage Voyage": a commercial recording, given by the owner for this film. `source/voyage-14-34s.wav` is seconds 14–34 of it; used: 15.15 s (start) and 23.44 s ("Voyage, voyage"). No licence here: for posting, the platform's own music rules decide.

**Not in git** (the repo is public): `source/voyage-14-34s.wav`, `assets/sfx/own/song1.wav`, `song2.wav`. The finished `assets/audio/mix.wav` is in git, so `npm run render` works without them. To rebuild the sound: cut seconds 14–34 of the song to `source/voyage-14-34s.wav`, then `python3 tools/make-sounds.py` and `node tools/build.mjs`.

## Made here (`tools/make-sounds.py` → `assets/sfx/own/`; run it again after any change of timing, then `node tools/build.mjs`)
| file | used for |
|---|---|
| song1.wav, song2.wav | the song out of the shop's speaker, cut dead by his thumb |
| laugh1–4.wav | the bench laughs, exactly as long as the picture (from the CC0 files below) |
| hit.wav | the cone jumps at "Sine!"; again, quieter, when he sees what the phone is connected to |
| lap.wav | made, not used |

## Freesound, CC0 (copied from older films, licences noted there)
| file in `assets/sfx/dl/` | title (author) | used for |
|---|---|---|
| [859265](https://freesound.org/s/859265/) | Man laughing various (SPAudiobooks) | laughs, from 7.88, 9.3, 12.6 and 12.65 s |
| [44884](https://freesound.org/s/44884/) | manlaugh.wav (moxobna) | laughs, from 73.91 and 83.38 s |
| [413666](https://freesound.org/s/413666/) | Man Laughing.mp3 (bvaudio) | laughs, from 48.69 s |
| [450528](https://freesound.org/s/450528/) | Male Laughter 01 24bit 48Khz.WAV (arbernaut) | laughs, from 21.8 and 24.3 s |

The other files in `assets/sfx/dl/` came with the copied engine and are not used.

## From the repo's own set (`assets/sfx/`)
tap.wav (thumb on the glass) · click-soft.mp3 (earbuds in) · pop.mp3 (earbuds out) (thud.wav is not used any more: since v7 Dino sinks down quietly).
