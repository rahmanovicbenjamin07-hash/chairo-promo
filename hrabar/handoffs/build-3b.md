# Build 3 B: inside, c.ins → c.next (22.98-33.01 s)
Done: all 7 beats of `stage-3b.md`, built and looked at. `npm run check` passes (0 errors, the known `dead_stretch` warning). No render, nothing heard.

Files: `episodes/hrabar-inside.js` (sets `low`, `fon`), `lib/offer.js` (the app page, `Offer.html / Offer.pose`), one `<script>` line in `index.html`, cues in `episodes/hrabar.js`.
Sheets: `snaps/b-5fps.jpg`, `b-door-12fps.jpg`, `b-moves-10fps.jpg`, `b-phone-10fps.jpg`, `b-cuts.jpg` (3 frames each side), `b-page.jpg` (page beside the app's design picture).

## Cues (sound: please read)
- **Moved:** `drop` is 0.36 s later (24.26, was 23.90), so `land2` = 24.42 (was 24.06): the boss still hangs while he says "Kenane". No line moved.
- New, all inside the block: `open2` 23.90 door wide open · `br1 br2 br3` 24.71 / 24.88 / 25.05 his three small steps (shoe contact; `br0` = he sets off) · `shut0` … `shut` 24.60 … 25.36 the door falls shut by itself.
- Keys jingle about `L("l9") word 1` … word 2 (he holds them up to Kenan). The cape opens at `cape2`, hem settles in about 0.6 s. Phone hand lets go of the edge at `tap - 0.66`, the pointing hand comes in from the lower right from `tap - 0.43`, leaves from `ok + 0.2`, gone at `ok + 0.46`.

## How it works
- Kenan `KX` -82, boss `KX - 77` (ends right under the handle), Haris `KX + 77`; the chair stands 196 further right than in camera A. Cameras `DOOR`, `TWO`, `UP`, `WSP`.
- The boss hangs on the OUTER handle: until `drop` he is `sefD`, painted behind wall and leaf, hidden before `bell2`; from `drop` on `sefL`, in front. Same pose function, so there is no jump.
- `walk()` = small steps with a planted foot. `swing()` = arm by angles, the hand follows the forearm.
- `fon`: phone and hands are in screen pixels (a `scr` layer), scale 1.6 px per pt, phone 659 px wide, top edge y 400. `poseHand(id, q)`: q 0 fingers round the edge, 1 drawn back to it. `foT` = the pointing hand, its origin is the fingertip (`TIPX, TIPY`).
- `lib/offer.js` asks for its own fonts (`__hf.buildReady.offer`): the page is hidden until its cut.

## Different from the script / brief
- The green cape hangs folded over Kenan's forearm from `ins` on (he is expecting his eight o'clock), then he shakes it out.
- The real page ends with the page sliding away together with the toast; here it stands still under the toast for the 0.58 s until the cut.
- "Pon 18.1." as the code writes it (NARACIJA.md has the long date). The help line "Imaš pitanje o ovome? Pogledaj odgovor" is in the code, not in NARACIJA.md.
- l9 and l12 are two bubbles each, one after the other. l9's bubble top is y 384 (not 420), so that it stays above the handle.
- The car inside is a plain side with door and windows; outside (`lib/suv.js`) its nose stops at the door. Not the same part of the car across the cut at `ins`.

## Fix round 1 (after the coordinator's review)
Tap: finger from the lower right, tip on the right end of "Prihvati", hand gone before `next`. Whisper: flat upright palm beside the mouth, no blink from `pull` to `app`, eyes boss → Kenan. "šišaj!" is lower (top y 586), its tail ends at the boss's hair. "Kenane, brzo," stays where it was: lower down it would cover the hanging boss and then the handle. No cue and no line time changed.
