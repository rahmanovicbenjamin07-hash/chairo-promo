# Sound Design

Sound is half the polish. A silent transition feels cheap even if the motion is perfect.

## Three layers, always

1. **VO**: clean, normalized, the loudest element when present.
2. **Music bed**: ducked under the VO and brought up in gaps and on the final payoff.
3. **SFX**: every tap and every thing that lands gets its own sound, but **one sound per story beat, never stacked**.

## SFX map (default)

| Event on screen | Sound |
|---|---|
| Whip-pan / fast slide | whoosh, timed so its peak lands on the cut |
| Cursor click / tap | soft UI click |
| Element pops in | short pop/tick (vary pitch slightly across a stagger) |
| Zoom punch-in | soft physical thud (no sub-drop) |
| Big reveal (device, logo, key feature) | a big, energetic payoff in the music plus one real sound on the frame |
| Typing on screen | light keyboard ticks, not continuous |
| Number counter / chart grow | rising tick or shimmer |
| End card / logo | clean hit plus a short tail |

Rules:
- SFX hit on the exact frame of the visual event. For whooshes, put the peak on the cut.
- One sound per moment. Real, soft, physical sounds (click, paper, haptic) over synthetic hits, sub-drops or cartoon boings. Start from `_template/assets/sfx/`.
- Don't reuse one identical sample back-to-back. Vary the sample or pitch.
- Silence is a tool: a half-beat of near-silence before the main reveal makes it hit harder.

## Music

- Pick the track before final timing so cuts can land on beats.
- Cut on the beat. Big reveals land on downbeats or drops.
- Duck music under VO by roughly 12–18 dB (sidechain or keyframed). Bring it up in VO gaps.
- Match the song's energy to the video's arc: build through the middle, peak at the payoff.
- Music is synthesized in code by `tools/build.mjs`, driven by the same timing as the picture. It never drops out at a cut. If a third-party track is ever used (e.g. Pixabay, some are in YouTube Content ID), record its license URL in the video log in `.claude/video/memory.md`.

## Loudness and mix defaults

These are standard starting points. Adjust by ear.
- Final mix target: about **-14 LUFS integrated**, true peak no higher than **-1 dBTP** (fits YouTube, TikTok, Instagram).
- Normalize every VO clip to the same loudness before placing it, so scenes don't jump in volume.
- Example ffmpeg final pass: `ffmpeg -i mix.wav -af loudnorm=I=-14:TP=-1:LRA=11 out.wav`
- Example ffmpeg duck: `sidechaincompress` with the VO as the sidechain input on the music track.
- Check the mix on laptop speakers and on headphones before export.

## VO (see `_template/README.md` §4)

- Drafts: edge-tts stand-in, per line, cached in `assets/vo/`. Final: the user's own recording in `snimak/`, optionally ElevenLabs Voice Changer. ElevenLabs TTS only if the user can't record.
- After every voice change, run `node tools/transcribe.mjs <file> [--free]` and `npm run build`; the picture re-times itself.
- Write VO lines short and punchy, one idea per line. Many viewers watch muted, so captions carry the message too.
