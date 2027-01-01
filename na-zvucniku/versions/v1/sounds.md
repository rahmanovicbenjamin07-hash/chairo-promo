# Na zvučniku · sounds (2027-01-01)

No music bed, no room tone: voices, silence, one effect per event. **Nobody has listened to them**: chosen by title, spectrum and level. Levels and cues: `episodes/zvuk-sound.js`. Voices: free edge-tts, coloured in `tools/audio.py` (`spk` = a boxy speaker in a room, `soft` = whispering into the phone). No Epidemic Sound in this film.

## Made here, no samples except where noted (`tools/make-sounds.py` → `assets/sfx/own/`; run it again after any change of timing, then `node tools/build.mjs`)
| file | used for |
|---|---|
| muz.wav | his music out of the shop's speaker, until his thumb stops it (a story sound, not a bed) |
| ride.wav | THE MOVE: the sound flies from the phone to the speaker |
| hit.wav | the cone jumps at "Sine!"; again, small, when he finds the speaker with his eyes |
| die.wav | the clipper runs, then dies at "krava" (made from the CC0 file 655747) |
| lap.wav | the phone lands on his lap |

## Freesound, CC0 (copied from older films, licences noted there)
| file in `assets/sfx/dl/` | title (author) | used for |
|---|---|---|
| [655747](https://freesound.org/s/655747/) | Hair Clippers.mp3 (VIPERSTRONG) | the clipper behind his head after "Ali ne smijem mu reć." |
| [394026](https://freesound.org/s/394026/) | medium jacket ruffling running coat rubbing cloth.wav (rightaway) | Kenan's tap on the shoulder; Dino slides off the bench |

The other files in `assets/sfx/dl/` came with the copied engine and are not used.

## From the repo's own set (`assets/sfx/`)
tap.wav (thumb on the glass) · click-soft.mp3 (earbud in) · pop.mp3 (earbuds out) · thud.wav (Dino lands on the floor)
