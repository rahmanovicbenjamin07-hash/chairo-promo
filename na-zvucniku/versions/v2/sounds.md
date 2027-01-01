# Na zvučniku · sounds (2027-01-01)

No music bed, no room tone: voices, silence, one effect per event. **Nobody has listened to them**: chosen by title, spectrum and level. Levels and cues: `episodes/zvuk-sound.js`. Voices: free edge-tts, coloured in `tools/audio.py` (`spk` = a boxy speaker in a room). No Epidemic Sound in this film.

## Made here, no samples (`tools/make-sounds.py` → `assets/sfx/own/`; run it again after any change of timing, then `node tools/build.mjs`)
| file | used for |
|---|---|
| muz.wav | his music out of the shop's speaker, until his thumb stops it (a story sound, not a bed) |
| hit.wav | the cone jumps at "Sine!"; again, quieter, when he sees what the phone is connected to |
| pf1.wav, pf2.wav | "pff": somebody holds a laugh back |
| lap.wav | made, not used |

## Freesound, CC0 (copied from older films, licences noted there)
| file in `assets/sfx/dl/` | title (author) | used for |
|---|---|---|
| [859265](https://freesound.org/s/859265/) | Man laughing various (SPAudiobooks) | the bench laughs, from 7.88 s and 12.65 s |
| [44884](https://freesound.org/s/44884/) | manlaugh.wav (moxobna) | the bench laughs, from 73.91 s and 83.38 s |
| [413666](https://freesound.org/s/413666/) | Man Laughing.mp3 (bvaudio) | bear ears, the big laugh, from 48.69 s |
| [450528](https://freesound.org/s/450528/) | Male Laughter 01 24bit 48Khz.WAV (arbernaut) | the big laugh, from 24.3 s |
| [655747](https://freesound.org/s/655747/) | Hair Clippers.mp3 (VIPERSTRONG) | the clipper after "Al' ne smijem mu reć." |
| [394026](https://freesound.org/s/394026/) | medium jacket ruffling running coat rubbing cloth.wav (rightaway) | Dino's hands on his head and eyes, his slide to the floor |

The other files in `assets/sfx/dl/` came with the copied engine and are not used.

## From the repo's own set (`assets/sfx/`)
tap.wav (thumb on the glass) · click-soft.mp3 (earbuds in) · key-press.mp3 (typing) · pop.mp3 (message sent; earbuds out) · whoosh-short.mp3 (Dino's X) · thud.wav (Dino lands on the floor). Several of these files begin with silence: the plan starts them at their first sound.
