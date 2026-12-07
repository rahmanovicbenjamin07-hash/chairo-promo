# Direction C: Blocky

**Look in one sentence:** a bright, clean, slightly plastic toy world (Three.js, rounded-box geometry, soft shadows)
where blocky avatar people with big drawn-on faces act the story out, and real Chairo notification cards pop out of their phones.

**Sample:** `renders/v1-final.mp4` (11.9 s, 1080×1920, 30 fps) · Telegram copy `renders/v1-tg.mp4` ·
stills `snaps/still-hook.png`, `snaps/still-after.png`, `snaps/still-reminder.png`.

**Palette:** brand ink `#141414` (type outline, apron, Kenan's hair, checker floor, notification cards), cream `#F2EFE6`
(walls, type fill, card text), accent `#515151` (station cart, Kenan's trousers). Playful accents are the app's own alt
accents: yellow `#FFD23F` (narrator's jacket, "VIŠE.", the BRKO BARBER sign, the "power-up" ring), orange `#FF8A3D` (Mirza's hoodie),
mint `#7CF2C4` (wainscot, couch), lime `#C6F432` (window frames). Type: Plus Jakarta Sans 800, cream with a thick ink outline.

**Music:** synthesized in `tools/build.mjs` (`music.style: "bouncy"`), **116 BPM**, C major I–V–vi–IV, kick on four, claps on 2 + 4,
offbeat hats, an octave-bouncing pluck bass, a marimba hook; a snare fill + lift into the "after", bells + held chord on the logo.
Ducked −11 dB under the voice. Mix −14.0 LUFS, true peak −1.5 dBTP (measured, not heard).

**What this look is good at**
- Faces. Annoyed client → pleased client, Kenan's stressed brows → smile, Mirza's "oh right" → thumbs up all read in a split
  second, even on a small screen. Emotion first is easy here.
- Before → after in the same framing: the change is in the faces and the hands, so nothing has to cut.
- Fast and cheap to iterate: everything is code (no assets), every frame is a pure function of time, renders in ~10 s.
- Stands out in a feed of footage and flat illustration; playful without being childish if the copy stays adult.

**Weakest point**
- Small actions are harder to read than in illustration: "typing" and "cutting" are suggested by a bobbing hand + DM bubbles
  and a clipper moving at the head, not fully animated. The phone screens are too small in a wide shot, so the real copy
  lives on the DOM cards above (not on the 3D screen).
- The look risks reading "kids' game" to some barbers; it is our own (no Roblox marks/UI/smiley), but the reference is obvious.
- Transitions are soft dissolves (0.45 s) between three separate sets; a continuous camera move would need one connected set.

**Building the full ~30–40 s film in this style**
- Reuse: the rig (`lib/world.js`: IK arms/legs, keyed poses, canvas faces with voice-driven mouth), the three sets, the card + brand-close layer.
- Add per film: 2–3 more sets (e.g. shop exterior, a second client's place), 1–2 more characters (outfit/hair presets, ~20 lines each),
  a richer action vocabulary (walk cycle, sit-down, phone pick-up, real clipper strokes), the FRIZER CTA (`lib/cta.js`) after the payoff.
- Effort: ~1 day of build for a solid v1, then 2–3 review rounds. Render: ~10 s for 12 s here → **~30–45 s for a 35 s film**
  (hardware GPU); the CTA is DOM, so it adds nothing noticeable.
