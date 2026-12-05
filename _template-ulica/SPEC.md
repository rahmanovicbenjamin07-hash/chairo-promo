# Chairo — "{{NAME}}" · SPEC (ulica style)

<!-- Style is fixed: read STYLE.md. This brief only says what THIS story is. Keep each field short. -->

GOAL:
<!-- The escalation in one sentence: the barber's problem chain and what Chairo does at the end.
     Viewer leaves with: "Čestitam, upravo si napravio Chairo." -->

AUDIENCE:
Barbers / shop owners in BiH, TikTok/Reels, sound on (one-word captions carry it with sound off too).

OUTPUT:
HyperFrames, 1080 × 1920, 30 fps, ~30–40 s. Every time comes from the voice (config.js → cues). Lines run end to end (squeeze).

ONE SELLING POINT:
<!-- The app feature this film proves, in app-truth words (_template/README.md §6). -->

THE CHAIN (one icon per idea, STYLE.md §1):
<!-- vXX  what the barber does / what goes wrong  ·  bar icon + state (gold / red / grn)  -->
  v01  Otvorio si frizerski salon. · the shop builds itself · shop gold
  …
  vNN  Čestitam, upravo si napravio Chairo. · pull back, sign flips · —

NEW PIECES:
<!-- Props, people, shots this story needs that the kit does not have yet (lib/world.js, SH). -->

SOUND:
Stand-in edge-tts Goran +15 % → the owner's ElevenLabs v3 one-take (snimak/tts/PROMPTS.md). One sfx per beat; end tone.
Music: <ask the owner (STYLE.md §13); default the 112 BPM synth at 0.32>.

END:
Sign flips to the Chairo logo on "Chairo" → white end card (logo draws, Chairo, chairo.app) → "Napiši FRIZER u komentar" + yellow chip.

QA (cue names to snapshot):
