# Sjedi · build 1 (stage 1) handoff

**Done:** engine copied, voices + mix built, set, cast, strip, all shots posed, key stills. No render yet.

**Files**
- `config.js` voices · `episodes/sjedi.js` lines, cues, sfx · `episodes/sjedi-picture.js` set, poses, shots, bubbles, phone · `lib/cast/cast.js` looks + the strip (one path for all three heads) · `lib/app-screens.js` app · `lib/film.js` outro only.
- `tools/key.sh [prefix…]` key stills from cues → `snaps/key/` · `tools/tile.sh out.jpg cols width files…` contact sheet · `tools/quiet.py` gaps · `tools/levels.py` voice over effects · `tools/hear-lines.sh wav ids…` Whisper per line.

**Next (stage 2)**
1. Watch every shot in motion (only stills and one 0.5 s run of the phone rise were looked at).
2. Edin's and Dino's phones; Dino's near arm is switched off from c.phones + 0.3 (hidden behind Tarik's phone).
3. Sounds missing: girl's laugh, bench creak, hand on skin, heavier strip clipper. Read the licence of each reused sound (dl/ came from other films) and log it in REVIEW.md.
4. REVIEW.md, `npm run check`, render v1.

**Decisions**
- Tarik turns his own head, the clipper twirls; Kenan's free hand does not touch his chin (it would cross his own chest).
- Kenan's walk around the chair is hidden by the cut at "Čekaj".
- l20: Kenan large in front, bench left, Haris in the chair right (bench and chair are too far apart for one close frame).
- Bench men are hidden in close shots by the door (no elbows in the frame edge).
- April afternoon, Tuesday 13 April: 16:48 in December would be dark.
- "Bježi!": Dino clear, Edin + Tarik through the whisper effect, −5 dB.

**Open**
- l5 "Fade" is heard as "Fejde", l8 as "krenu oko drugog" when cut from the track, the raw takes of Edin/Tarik in l12 as "Vježi".
- Nothing was listened to by ear.
