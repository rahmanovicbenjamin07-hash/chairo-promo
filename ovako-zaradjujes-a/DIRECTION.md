# Direction A: Toon / cel-shaded 3D

**Look in one sentence:** a Saturday-morning comic in 3D: chunky big-head characters with thick ink outlines, flat 3-band cel shading with halftone dots in the shadows, on a cream world, with comic type that slams in.

**Sample:** `renders/v1-final.mp4` (11.5 s, with audio) · Telegram copy `renders/v1-tg.mp4` · stills in `snaps/` (hook, after, reminder).

**Palette:** ink `#141414` (outlines, hair, apron, couch), cream `#F2EFE6` / wall `#EDE8DC` (ground), accent `#515151` (clothes, counter, phone), and one warm accent, Chairo gold `#E8C46A` (the narrator's comic burst, earrings, "VIŠE.", a bottle). Skin tones are the only other colours. Notifications use the app's own dark card (`#141414`, cream text).

**Music:** the house groove from poziv / sletis-s-mora (marimba 8ths, upright bass, claps on 2 + 4, 16th shaker; four-on-the-floor from line 2; a bell on "Novi termin"; it resolves into a held chord under the logo). **116 BPM**, bright and bouncy for the cartoon energy. Ducked under the voice. SFX, one per beat: whoosh (move to the shop), buzz (his phone), flip (each panel wipe), notification (Novi termin), buzz (Mirza's reminder), pop (thumbs up), chime (logo).

**What this look is good at**
- Faces read instantly, even at phone size: angry client, stressed then happy Kenan, Mirza's "oh right" and thumbs up. It is the most emotional of the three looks and makes the before/after obvious without words.
- Everything is code: every pose, the mouth (driven by the voice's letter timings), blinks and brows are functions of time. A new script re-times itself, and new scenes reuse the same cast and sets.
- The comic panel wipe (a cream-and-ink bar sweeping across, same framing) is a clear, calm way to show before → after, and it can repeat as the film's signature.
- It renders fast: 11.5 s in about 7 s locally.

**Weakest point**
- The characters are deliberately simple (capsule arms, mitten hands, sphere heads). Close-ups of hands doing fine work (scissors, typing) read as cartoon, not craft, and the phone screens inside the 3D world are too small to read, so the readable copy has to sit on cards anchored under the phones. The hook→shop camera move is a sideways pan (1.3 s, smoothstep ease, pull-back mid-move). It is calm, but it is the busiest moment; a dissolve or wipe would be calmer still.

**What the full ~30–40 s film would take in this style**
- Reuse: the cast builder (`person()`: Kenan, client, Mirza, narrator), the shop and living room sets, the cards, the wipe and the brand close are all in `lib/toon.js` / `lib/film.js`. New beats are mostly new poses + one or two new sets (e.g. a street or a car for another client) and the FRIZER CTA (`lib/cta.js`, DOM, works on top as-is).
- Work: about 1–1.5 days to block out a 35 s film (more poses, 2–3 more client moments, the CTA, music arrangement with a drop on the payoff), then 1–2 review rounds. The riskiest part is hand/prop poses (each needs an anatomy check, per memory).
- Render: about 20–30 s locally for 35 s (this sample: 6.5–8 s for 11.5 s, hardware GPU), so iteration is cheap.
