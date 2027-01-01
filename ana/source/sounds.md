# Sounds in "Ana"

No music, no background bed; since v5 tension sounds in three places (owner). Voices: ElevenLabs v4 since v4 (Ivan, Slobodan, Sara, Dominik; takes and prompts in `assets/vo-takes/raw`), free edge-tts before. Mix: `episodes/ana-sound.js` → `tools/build.mjs` → `assets/audio/mix.wav`.

## Epidemic Sound (licensed for this one film, files stay out of git: `.gitignore` → `assets/sfx/es/`)
One download = one film and one delivered version: for v6, v7 and v8 all of them were downloaded again (2027-01-01; v8 without the drum build-up and the door). For another film download again.

| file | title | id | where |
|---|---|---|---|
| es/chair.mp3 | Objects, Wheeled, Office Chair, Squeak, Creak 02 | 90794b13-5432-4182-a6c7-ae9c7f1bc2fa | not used since v3 (the chair no longer turns) |
| es/marker.mp3 | Marker Pen, Draw Line On Cardboard Sheet 03 | 6795270a-9313-4856-8aef-da788ce2780b | the one stroke of the L |
| es/kiss.mp3 | Human, Kiss, Single | c31d6e90-c40c-4fd3-956a-e1cac61447b4 | the kiss |
| es/peel.mp3 | Objects, Medical, Band Aid, Plaster, Peel Off Skin | 8b6d8c92-9dc1-4ad2-9d1e-6c003b14d45d | her cheek comes off his head |
| es/heart.mp3 | Human, Heartbeat, Cinematic, 58 BPM | 39b81e29-d741-44c3-966a-202ec7feb4bc | the heart: lub and dub cut out of one beat, driven so that a phone plays it |
| es/strings.mp3 | Designed, Riser, Short, Build Up, Strings, Horror, Suspense | 48cd3976-59bf-4939-9f2a-286a3f3d5e7e | climbs while he draws, and before the last line (inside es/riser.wav since v6) |
| es/taiko.mp3 | Designed, Impact, Trailer, Big Taiko Hit | ae760119-668e-47d4-a10f-392070586710 | A, N, A; the L on her cheek |
| es/boom.mp3 | Designed, Boom, Low Hit | 6d82b75c-2d2f-40b3-9e1b-4d822c1173d5 | not used since v6 (only sub-bass) |
| es/screech.mp3 | Designed, Riser, Long, Build Up, Screech, Eerie, Suspense | e2f0c719-e2a6-403b-b2f4-ec222fd1c6bb | the high part of the build-up; `tools/riser.py` makes es/riser.wav out of it and strings.mp3 |
| es/expl.mp3 | Designed, Stinger, Cinematic Impact, Distorted, Long Tail, Explosion | 1e92f1ec-5a7b-4833-b149-8816f639f027 | the blow under the shout |
| es/horns.mp3 | Designed, Stinger, Big Epic Hit, Cinematic, Horns, Long Reverberant Tail | 76816cb8-4d9e-4972-bb0c-22018466531f | not used since v7 (too dark for a good end) |
| es/orch.mp3 | Designed, Stinger, Orchestra, Aggressive Impact | 502ffdda-b849-46a2-9d8c-c48491f0bb44 | the shout |
| es/fanfare.mp3 | Cartoon, Musical, Success, Fanfare | a7890bad-75d0-415f-b721-e31c7b87fd6f | LANA: "ta-daaa", C major |
| es/cannon.mp3 | Explosions, Misc, Confetti Cannon, Small Explosion, Debris 01 | b3d8fb12-aa25-4199-a58b-6af0a2a77e7a | LANA: the confetti |
| es/shimmer.mp3 | Games, Video, Positive, Shimmer, Bright | ea9bfde3-50e5-48a4-9143-1ce9158b05e6 | the glitter while the confetti falls (a fifth higher) |
| es/build.mp3 | Musical, Stinger, Drums, Percussion Build Up, Tribal, Impact 01 | cfaa80f9-b998-48d7-873d-02f8e7f9312b | only v7, not used any more |
| es/door.mp3 | Doors, Wood, Heavy Door, Slam | bdf59492-09fd-4b72-a027-c3520243899c | only v7, not used any more |
| es/steps.mp3 | Footsteps, Human, Approaching, Wooden Floor | ea82a23a-4777-4b26-ad50-e52202d05b88 | she walks up to them |
| (not used) | Designed, Riser, Short, Fast, Build Up, Suspenseful | f49e5a72-8c82-441c-86ae-a53a85c4dfc9 | downloaded, too airy |
| es/run.mp3 | Footsteps, Human, Wood, Sneakers, Run, Fast Tempo, Steady | 8cf39b4e-e59d-4f15-842e-fb9e542a557b | he is gone |

## Freesound, CC0 (already in the repo)
| file | title | where |
|---|---|---|
| masinica.wav, masinica-off.wav | [655747](https://freesound.org/s/655747/) Hair Clippers (VIPERSTRONG), made by `samo-upalim-masinicu/tools/clipper.py` | the clipper, one take, three bites |
| dl/393899.mp3 | [393899](https://freesound.org/s/393899/) Slaps (Rodzuz), copied from `na-nulu` | his palm lands on the bald head |
| dl/263454.mp3 | [263454](https://freesound.org/s/263454/) Clothes Whipping (AlecCorday) | the cape snaps, the cape comes down |
| dl/325191.mp3 | [325191](https://freesound.org/s/325191/) | the bell on the shop door |
