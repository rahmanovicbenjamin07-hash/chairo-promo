# Look and Output

## Typography

- Two faces max: one display face for headlines and one UI face matched to the product (ideally the app's own font).
- All text readable at 720p. If in doubt, make it bigger and shorter.
- Headlines: 3–6 words. Tight tracking on large display type, normal tracking on UI text.
- Only real UI copy from the app. Never invent labels, numbers or features.

## Stage and color

- Stage from the brief: the app UI is dark (ink `#141414`); illustrated films use a cream ground (`#F2EFE6`) with ink type. Keep it consistent across the whole video. No decorative gradients, no dark empty void.
- Brand colors from memory.md (Chairo section): one accent for highlights and CTA, used sparingly.
- Soft, large-radius shadows under devices and floating UI cards.
- Texture comes from the scene itself (paper, room, objects) so no frame feels plain. Grain only if the direction calls for it, very low opacity.
- One consistent light direction across 2D shadows and 3D layers.
- No glow. Pull focus with framing, light and the white stripe on key text. No busy backgrounds behind UI.

## Devices and app footage

- Flat mockups: put the recording in a rounded `overflow:hidden` div inside a bezel div. **Animate the outer frame, never the video.**
- 3D device shots: first check the HyperFrames catalog (`ios26-liquid-glass`, the 3D section, `3D UI Reveal`, `App Showcase`). If a screen recording has to play inside a 3D phone with real camera moves, use Remotion `template-three` (use `@remotion/media` for video textures; `useVideoTexture()` is deprecated).
- Use 2–3× screenshots for textures so they stay crisp in zooms.
- Callouts: show the screen's header first (so the viewer knows which screen it is), then a clearly visible **white stripe** passes over the key text; the text keeps its colour. Pushing in on the real UI region is fine. No labels or titles above the phone, no red circles. Rebuild screens only from the design boards (`dizajn.html`) or `lib/screens.js`.
- Screen recordings: record at the highest resolution with OpenScreen/Recordly auto-zoom and smoothed cursor, or Playwright MCP (`--save-video=1920x1080`).

## Platform safe zones (9:16)

- Keep text and key UI out of the bottom ~20% and the right edge, where platform buttons and captions sit. Keep the top ~10% clear too.
- Render a safe-zone overlay in review stills to check this.

## Output spec (default)

| Setting | Default |
|---|---|
| Masters | **1080×1920 (9:16)** by default. 1920×1080 / 1080×1080 only if the brief asks |
| App Store preview | 886×1920 |
| Frame rate | **30 fps** (repo default). 60 fps only if the brief asks for fast UI scrolling |
| Codec | H.264 via `node tools/final.mjs` (CRF 23 house default; 18 if the user wants a higher-quality master) |
| Audio | AAC, final mix around -14 LUFS, true peak -1 dBTP |
| Aspect ratios | A separate composition per ratio, re-laid out. Never crop one master into another |

## Pre-render look checklist

- [ ] Fonts loaded correctly (no fallback fonts in stills)?
- [ ] Text readable at 720p?
- [ ] No invented UI copy?
- [ ] Shadows and light direction consistent?
- [ ] Safe zones respected?
- [ ] Recordings sharp in the deepest zoom?
