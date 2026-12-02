# Glasovna poruka (karton) — review log

Copy of `../glasovna/` at v12 (picture of v11 + the breath sweep on the hook), restyled as a cardboard diorama. Story, voice,
timing, cues, sound mix and the app phone are unchanged; only the 3D world + the paper cards changed.

## Round 1 (2026-12-02) — v1

**User:** "make the same video in cardboard diorama style".

**Changed** (`lib/shop3d.js`, the block `KARTON` before the post passes; `index.html` end of the style):
- Every Standard/Physical material → painted card: the old colour (× its texture's average), a little less saturated, matte, a
  paper-fibre map + fibre bump, flat shading. Metal (chrome, steel, gold, brass) → foil over card (crinkle bump). Skin = raw kraft
  (Kenan lighter, the client darker). The cape keeps its Chairo print. The glass + the mouth decal are untouched.
- Folded-card facets: untouched spheres/cylinders/capsules/tori/circles rebuilt with few segments; the head (20×14), hair shell
  (28×12, a crisp paper edge, no fade), beard, tree cones and the cape lathe built with fewer segments in the source.
- Thin boards (shelves, counter top, slats, sill …) = sharp boxes whose rims show the cut edge of corrugated board (liners + flute).
  The window reveal is the cut through a thick board wall (big flute). Floor = raw kraft board; walls = cream card with the flutes
  showing through (ribs map + bump, sized per panel).
- Sky: layered paper bands, a banded sun glow, paper cut-out clouds with a cast shadow, the sun + moon on wire sticks,
  paper-confetti snow.
- Stop-motion: the 3D world steps at 15 fps (renderAt quantises t) with a tiny camera "boil" per step; the DOM overlays stay smooth.
- Miniature look: the depth of field aperture ×2.6, max blur 0.02 (tilt-shift); a warmer grade with soft blacks.
- Paper cards: the voice-message cards, the hook card and the stopwatch are paper cut-outs on a kraft board layer (offset edge,
  fibre noise). The phone app and the Chairo push stay the real UI.

**Not verified:** nothing listened to (the audio = glasovna v12's mix). Stills checked at 1, 3.9, 5, 6.3, 8, 10, 13, 18, 22.5 s.
**Weakest:** the close-ups of Kenan's face (big flat facets read low-poly more than cardboard); the cape is still a smooth grey.

**Measured:** 31.6 s · −14.0 LUFS · −1.5 dBTP · check 0 errors · render 2 m 11 s. Delivered video/Glasovna poruka karton v1.mp4 (= renders/v1-final.mp4); frames checked on the render (snaps/r1-sheet.jpg).
