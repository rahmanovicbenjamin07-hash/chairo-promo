# pljacka · handoff build-4 (script v3 „the DM motive" built: renders/v4.mp4, v4-final.mp4, v4-telegram.mp4; waiting on the owner's notes)

**Done.** Script v3 as approved (REVIEW.md Round 4 has the beat-by-beat, measurements, snapshot paths, weakest shots). 33.35 s,
v4-final −14.1 LUFS / −1.4 dBTP, `npm run check` 0 errors / 0 warnings, no 1-frame flashes (30 fps frame diff, 1001 frames), music
stem never under −38.0 dB RMS / 50 ms, silencedetect only on the end fade. v04/v05/v06 Whisper-exact on file and on the mix.

**Files touched (all in pljacka/).** config.js (voices: harisHot; vo v04/v05/v06; cues after the masks; sfx/sfxLists; `dm` and
`booking` copy; cta.askGap 5.19; header comments) · tools/build.mjs (music: TH0/ST1, Dolazimo hit) · lib/phones.js (rewritten:
D = DM thread, Z = Screens.done() Zakazano) · tools/capture-screens.mjs (panes D/Z, loads lib/screens.js) · assets/screens/{D,Z}
(L removed) · lib/world.js (glove holds for Kenan + cop, robberAt / kenanAt / senadAt / copAt rewrites, camAt shots after the masks,
lights, bench code removed) · index.html (title v4) · NARACIJA.md (table + v04/v05/v06 prompts) · SPEC.md (v3 block on top) ·
REVIEW.md Round 4 · renders/v4*. lib/cta.js and the shared CTA voice NOT touched. v1–v3 renders untouched. pljacka-b/ not touched.

**Re-run loop.** `npm run build` → `node tools/capture-screens.mjs` (ALWAYS after a cue change: the D/Z frame windows come from
cues) → `npm run check` → snapshot → `npm run render -- -o renders/vN.mp4` → `node tools/final.mjs renders/vN.mp4` →
`ffmpeg -i renders/vN-final.mp4 -vf scale=1080:1920,setsar=1 -pix_fmt yuv420p -c:v libx264 -crf 20 -c:a aac -b:a 192k -movflags +faststart renders/vN-telegram.mp4`.
Voice check: copy the mp3 to the scratchpad first (transcribe.mjs writes `<file>.json` next to its input and would clobber the
build's TTS cache in assets/vo/), and also cut the segment out of assets/audio/mix.wav.

**What's left / open.**
- Fingertip „beads" on every phone hold (skin and glove); the siren reverse wide is busy/dark; the button tells „booking" mainly
  through Haris's 0.6 s POV.
- v04 stand-in is spelled „javvili" in config.js (Whisper-safe); the ElevenLabs take should use the real „javili" (NARACIJA prompt does).
- Length 33.35 s: 32.88 is one beat away (askGap ≤ ~5.0 with today's button, or trim the button by a beat).
- Open owner questions: is 1.4 s on „Dolazimo." and ≈ 1.5 s readable Zakazano enough; keep the reverse wide; CTA ask line kept
  (`cta` mode) — remove later via config.
- Bodies/limbs/claw mask glove (critique design #10) still untouched.
- No preview server was started (snapshot/render only).
