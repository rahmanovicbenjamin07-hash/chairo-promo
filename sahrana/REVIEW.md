# Sahrana: REVIEW

## Round 0 (rough), `renders/v1.mp4`

**What it is.** A rough animatic: every beat blocked in with staging, camera moves and timing, stand-in voices, synth music, basic SFX and the real CTA. Built from a copy of pljacka (kit, rig, haircuts, phone, build/mix). There is a new world (`lib/world.js`): the shop with the memorial at the mirror, the dusk street, the rival SALON across the street, the walk cycle with planted feet, and Edin's photo rendered from his own model at load.

**Measured.**
- 30.00 s, 1080×1920, 30 fps.
- −14.2 LUFS integrated, −2.4 dBFS true peak.
- `npm run check`: 0 errors, 3 warnings:
  - "Ne dopisuj se." is on screen 1.76 s (under 2.0 s).
  - "chairo.app" is on screen 1.60 s (under 2.0 s).
  - The brand close was compressed to fit ≤ 30 s.

**Voice listen check** (`tools/transcribe.mjs --free` on copies):

| line | heard |
|---|---|
| k1 | „Frizer Danas sahranjujemo klijenta." |
| k2 | „Fate, četvorka sa strane. Svake druge subote." (stand-in spells „Fejd") |
| k3 | „Nije se ni javio." |
| k4 | „Nije umro. Šiša se kod drugog." |
| s1 | „To je gore!" |
| k5 | „Sijedi." |

**Not heard or verified.**
- The mix by ear: music level vs voice, and whether the stop-hit lands.
- The sniff and candle-blow SFX are stand-ins (gulp, cloth).

**Known rough spots** (to fix if this card is picked):
1. **Hook.** The clippers are on the shelf almost from frame 0. The "wreath" lay-down is barely visible. Kenan turns to camera mid-hook and gets cropped at the right edge.
2. **Capes are simple cones** (no cloth solve):
   - Senad's tear wipe is a sleeved arm popping out of the cape.
   - Edin's arms are hidden under the rival cape, except the phone hand.
   - Edin's cape clips the chair arms slightly when he sits.
3. **Rack focus (~10.8 s).** Kenan's head is a large blurred shape in the foreground, and Edin is small in the window. The idea reads, but it needs a cleaner foreground and a larger Edin.
4. **Heads-snap shot.** Shows Kenan and Senad only; Adnan is off-frame. The rival barber's frozen reaction at the walk-out is weak (seen from behind the chair).
5. **The wave.** It is slow and small at this distance (telephoto through two windows). Kenan in black reads, the gesture barely.
6. **End scene.** Kenan's photo take-down is quick and half hidden. The CTA glass comes down right after it.
7. **Rig.** Low-poly bodies and stiff hands. No lip-sync beyond open/close on words. Mouths move only on their own lines.
8. **Brand close.** Compressed (close lines 1.6–1.8 s on screen) to stay ≤ 30 s.

**Weakest shot.** The rack focus to the window (the re-hook). It carries the joke and needs the most work.
