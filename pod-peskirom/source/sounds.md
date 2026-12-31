# Pod peškirom · sounds (2026-12-30)

No music, no bed, no room tone: voices, silence, one effect per event. **Nobody has listened to them**: chosen by title, spectrum and level. Levels and cues: `episodes/peskir-sound.js`. Voices: free edge-tts, coloured in `tools/audio.py`.

## Freesound, CC0 (copied from `na-nulu/` and `mali-pita-za-tebe/`, licences noted there)
| file in `assets/sfx/dl/` | title (author) | used for |
|---|---|---|
| [495390](https://freesound.org/s/495390/) | Foley_Clothes_Jacket_Whoosh_Sequence_Stereo.wav (Nox_Sound) | THE MOVE: through the cloth in (dull, lower) and out (bright), the same piece from 6.24 s |
| [263454](https://freesound.org/s/263454/) | Clothes Whipping (AlecCorday) | the two towels torn off (0.77 s, 4.04 s) |
| [325191](https://freesound.org/s/325191/) | Office/Store Door Bell Jingle (on a string) (EpicWizard) | the shop's door bell (7.24 s) |
| [658816](https://freesound.org/s/658816/) | open and close door hard.wav (tlabrant1) | the door latch, softly under the bell (0.15 s) |
| [571512](https://freesound.org/s/571512/) | Soft-Notifications - Bell - HighDing.mp3 (LegitCheese) | the push ping, twice; `571512-clean.wav` = the cleaned copy made for nesto-sam-zaboravio |

## Epidemic Sound, through the owner's Higgsfield connector, 2026-12-30
**One download = one track in ONE video. Do not copy `assets/sfx/es/` into another film; download again there.** The files are not in git (public repo, `.gitignore`): before running `tools/build.mjs` on another computer, download them by id into `assets/sfx/es/`. Rendering alone works without them (`assets/audio/mix.wav`). Not checked: whether the plan covers posting a promo film.

| file | title | id | used for |
|---|---|---|---|
| keys | Objects, Keys, Drop On Floor, Internal 01 | 315e496b-8019-4924-80a9-bc37362b450d | Dino's car key hits the floor, 0.35 s after it slides out |
| wetsquish | Cleaning, Cloth, Wet Towel, Squish, Squelch 03 | 72501a85-9c74-4805-a19c-ae76e6add3e9 | the wet towel lands on Dino's face |
| gasp | Human, Breath, Male 06, Gasp, Shocked, Inhale, Variations | bf734cd4-6ccc-43d2-b68c-af3e546415dc | Dino breathes in and holds it |
| leather | Leather, Creak, Chair, Cushion, Sudden Hard Movement, Squeak | e684cff9-1b09-480d-a2b3-13712652fee1 | Haris shoots up |
| spray | Objects, Household, Hygiene, Perfume, Spray, Single 01 | 63b219bd-7b9e-46db-bef2-71be3789736b | psst, psst |
| sniff | Human, Sniff, Man, Short x3 | 7d6260df-4408-4c72-9797-71900172d395 | Haris smells his wrist (the second of the three) |
| fingersqueak | Finger Rub On Polished Table, Squeak 03 | f8e98edc-c678-408e-9173-f8db61cfd775 | Kenan's finger slips |
| wetdrop | Cleaning, Cloth, Wet Towel, Drop On Ground 04 | f9561fb7-1b6e-4571-b59a-576bac43193b | the three slaps (three pitches) |

## Made here
`tap.wav` = a thumb on glass, synthesised with numpy (330 Hz falling + 1.45 kHz + a click, 70 ms).
The other files in `assets/sfx/` came with the template and are not used.
