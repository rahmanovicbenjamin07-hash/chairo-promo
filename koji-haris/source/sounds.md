# Ti si umro?! · sounds (v13, 2027-01-01)

No music, no bed. **Nobody has listened to them**: chosen by title, envelope and level. Levels and cues: `episodes/haris-sound.js`. Voices: ElevenLabs v4 (Ivan, Slobodan, Sara), `assets/vo-takes/`; Selma's laugh is Sara's own.

Epidemic Sound through the owner's Higgsfield connector, downloaded again for this version into `assets/sfx/es13/` (not in git). One download = one track in one video.

| file | title | id |
|---|---|---|
| ring | Marimba, Ringtone, Short 02 | f114dd38-a69f-4281-bd96-491f31c54747 |
| freeze | Time Magic, Spell, Reverse, Eerie 04 | 57f83656-1b97-46ca-b62a-fb3d8699fb24 |
| rewind | Time Magic, Rewind, Undo | 13a0f90e-0402-40d4-b802-9070635cb1b1 |
| rubber | Rubber, Friction, Thin, Stress, Bend 02 | 58853d6e-b7b3-4c75-acbc-6b6e51eec0ff |
| twang | Rubber Band, Twang | a8909e28-45a0-4fd0-91a2-a158c25d2533 |
| sigh | Breath, Male 06, Sigh, Exhale | 488fda53-6182-40f7-90ac-0b60465a50d4 |
| snip | Scissors, Cutting Hair, Single Cut | 4f8fc83e-1b25-4b17-a26e-1b158d6d5a9b |
| swing | Swish, Sword Swing, Short | 7329947d-9f54-4aef-8a06-78af4daece32 |
| tiptoe | Footsteps, On Wood, Barefoot, Tiptoe | 34d05009-2d24-4c3a-8c82-bd16faf0f187 |
| sofa | Leather Sofa, Sit Down | 290746e4-24f6-4ccd-94bf-5c61c306a469 |
| laugh | Voices, Laugh, Male, Small Group, Heartily | 5503a3c2-2b08-4735-a065-44861080d310 |
| shave, heart, ping, shing, gasp, gulp | as in v4 below | |

From the template: `click-soft.mp3`, `thud.wav`.

---
# v4 (old version)

No music, no bed, no room tone. **Nobody has listened to them**: chosen by title, spectrum and level. Levels and cues: `episodes/haris-sound.js`. Voices: free edge-tts, coloured in `tools/audio.py`.

## Freesound, CC0 (copied from `pod-peskirom/`, licences noted there)
325191 door bell · 658816 door latch · 495390 jacket whoosh (the phone is held out) · 263454 cloth whip (everybody turns)

## Epidemic Sound, through the owner's Higgsfield connector, 2027-01-01
**One download = one track in ONE video.** `assets/sfx/es/` is not in git; to run `tools/build.mjs` on another computer, download them again by id. Rendering works without them (`assets/audio/mix.wav`).

| file | title | id | used for |
|---|---|---|---|
| shave | Human, Misc, Shaving, Razor Blade Shaving 01 | 280013b8-5ea9-486d-a367-c25426003d5b | three strokes at the start, four different ones in slow motion |
| steel | Weapons, Knife, Long Metal Knife Scrape | 1d583608-9204-46bc-a2fc-d60c56dd1ce1 | the ride along the blade |
| heart | Human, Heartbeat, Designed, Heartbeats, Loopable 03 | adab3d6d-43c5-4832-a27e-b114ef6ae8bd | single beats |
| gulp | Food & Drink, Drinking, Human, Swallow, Gulp | 4091e7ba-85c4-4b2d-ad89-355c996252a4 | the Adam's apple up and down |
| ping | Metal, Impact, Small Hit, Clean Ping | 67324cf9-d1f2-4feb-bce1-f4bc486d8e4e | it stops at the blade; the glint on the shaved face |
| newsrip | Paper, Rip, Short, Newspaper, Rip, Tear, Variations | 15a27512-f9ad-402d-ba82-658ca0d22dd6 | the newspaper |
| newsdrop | Paper, Impact, Newspaper, Folded, Drop On Floor 03 | b7ac7e0c-fef3-422f-8895-d56aea9a0dc8 | its halves land |
| leather | Leather, Creak, Chair, Cushion, Sudden Hard Movement, Squeak | e684cff9-1b09-480d-a2b3-13712652fee1 | he shoots up; he lands on the chair back |
| claws | Animals, Cat Domestic, Scratch, Claws On Wicker, Furniture | bec40b73-b9e8-4ec0-a823-85365c0525a6 | the climb |
| fight | Fight, Grab, Push, Shove, Cloth, Leather Details, Grunts, Angry | d86cc4ff-9305-4623-b0a4-b3bf64c6654a | five men on the arm |
| clock | Clocks, Tick, Ticking Wall Clock | edd316ef-6fd9-457e-9f46-fdc185ea46e9 | half past five |
| whoosh | Swooshes, Whoosh, Rapier Sword Blade Whoosh, Impact 02 | 7170da2a-3049-4feb-89b1-d78575af834b | the blade in slow motion |
| shing | Weapons, Misc, Knife Shing, Metallic | 94ddd835-34d4-4e5b-9dcc-aab5a4828da6 | the blade goes up |
| gasp | Human, Breath, Male 06, Gasp, Shocked, Inhale, Variations | bf734cd4-6ccc-43d2-b68c-af3e546415dc | his eyes open |
| splat | Cleaning, Cloth, Wet Item, Drop To Ground, Splat 02 | c2275404-db35-452c-8f3f-abbcf30e2255 | downloaded, not used |

## Made here
`beep.wav` = the hang-up tone, 425 Hz, 0.23 s, synthesised. `thud.wav` and the other files in `assets/sfx/` came with the template.
