# Direction B: Low-poly night

**Look in one sentence:** a flat-shaded low-poly barbershop at night (Three.js, the off-the-clock family). Cold window light, warm sconces and phone light on the faces. When the app takes over, warm gold light floods out from Kenan's phone across the shop.

**Palette:** ink `#141414` (cards, brand close), cream `#F2EFE6` (type, card text), accent `#515151` (wainscot, her blazer), gold `#E9B45A` / `#F2C46B` (the flood + "VIŠE."). Night grade cool (0.88 / 0.97 / 1.14), gold grade warm (1.08 / 1.0 / 0.86). Type: Plus Jakarta Sans 800.

**Music:** synthesized in `tools/build.mjs`, **104 BPM** in F. Marimba 8ths, upright bass, kick + claps and a 16th shaker from frame 0. Four-on-the-floor lift on the gold flood, a bell on the "Novi termin" push, resolves under the logo. Ducked −11 dB under the voice. Night-energetic rather than chill.

**Good at:** mood and a clear before → after. The cold-to-gold flood shows the change without words. Real characters with readable faces (blinks, brows, lip sync from the voice's letter times), and one continuous world: the camera eases from the host into the shop. Renders fast (11.6 s in ~18 s) because everything is code, and any shot can be re-timed from config.js.

**Weakest point:** the characters are deliberately blocky. In 3/4 and profile, Kenan's eyes sit on the face silhouette and the hands are simple mitts, so close-ups of hands on phones read rough. The phone on the trolley is small (the 2D card carries the push). Also, the 0.4 s dip between the shop and the living room is a soft dip to dark rather than a dissolve, chosen to avoid the double exposure the owner dislikes.

**A full ~30–40 s film in this style would take:** about 2–3 more build days. That means a problem middle (DM pile-up while cutting, an angry client), the gold payoff, the client-side moment, the FRIZER CTA (lib/cta.js) and a polish pass on hands, the phone-in-hand pose and Kenan's 3/4 face, plus a frame audit per round. Reuse is high: `lib/world.js` already has the shop, the living room, a rig for four characters, lip sync, cards and post. Render time: about 1–1.5 min locally for 40 s at 1080×1920 / 30 fps (this sample took 18 s).
