# Build 13 · Pljačka path A · 2026-12-03 · owner's Round 13 notes on v12 (all 8)

**Built:** renders/v13.mp4 → renders/v13-final.mp4 → renders/v13-telegram.mp4 (1080×1920, crf 20). **31.006 s · −14.1 LUFS · TP −1.9 dBTP.**
`npm run check`: 0 errors / 0 warnings. Full notes: REVIEW.md Round 13. Sheets: renders/v13-sheet-{notifications,guns,aplikacija}.jpg.

## Done
1. **Guns on the last word:** `gunHit` = w(v06,"zakazao") + 0.52 = 12.32. The four snap one by one (`gunSnaps` 12.05/12.14/12.23/12.32, Dino → Haris). The cut is at 12.00. v07 gap is −0.1, so Haris is audible from 12.72.
2. **Phone arm:** the show pose is built from the arm chain (`SEN_ARM`, `forearmQ`). The IK pole follows the hold hand's cuff. The turn back is a roll about the forearm, then a 0.17 s pull in to the unchanged read pose.
3. **Outro:** ctaL2 „Pošalji mu ovaj video." (stand-in spelled „Pošalji, mu ovaj video.") and ctaL3 „Klijenti se mogu zakazati sami.". The big type updated. The bubble label now reads 0:31. NARACIJA.md is updated.
4. **THCF sting:** the drop is at 1.365 s in the file (on „deixa"; the vocal is „Vem, vem e deixa calado", Portuguese). It is read from 0.74 s, with the drop on gunHit, on the raw bus. It has its own −13 dB duck, with a 0.3 s free window after the drop. The bed is cut −22 dB under it (`music.cuts`). The licence risk is noted in REVIEW.
5. **Booking:** no Petak tap. The time drum comes in on 20:30, and ONE tap on 20:00 rolls it (the title and summary swap). The flow is 0.34 s shorter, and the ctaL1 gap is cut 4.0 → 3.66.
6. **Cocks:** cock-1/2/3 per dryer + rack-1911 on the hit (CC0 Freesound 841325, 841326, 467300, 465488). The key-press and the guns gasp are removed.
7. **Music:** Mixkit #680 „Epical Drums 05" → source/music/mixkit-680-epical-drums-05.mp3, in 1.11, volume 0.55. The Goat line is commented out in config.
8. **Notifications:** the beat is now 8.72–10.43 (1.71 s; was 3.16 s). It cuts in on „držiš" under v05. Nine banners come in accelerating, with pops and the phone buzzing, the stack overflowing and a push in. „Dolazimo." lands at 9.93 with a ding + impact. v06 gap 3.7 → 0.95.

## Files touched
- **config.js:** vo gaps (v06, v07, ctaL1), ctaL2/ctaL3 text, ctaLines, `share.dur`, `music` (+ cuts), the cues (DM, guns, THCF, flow), sfx, the new `sfxSeq` + `stings`, `dm.msgs` (10).
- **tools/build.mjs:** new `sfxSeq`, `stings` (raw bus, own duck) and `music.cuts`.
- **lib/world.js:**
  - robberAt aimG per `gunSnaps`
  - the GUNCAM whip and shake retimed to gunHit
  - `SEN_ARM` / `forearmQ` and the senadAt phone block
  - senThumb TAPS (no Petak; 20:00 at 172,392)
  - kenanAt phone buzz
  - DM camera push + punch
- **lib/phones.js:**
  - D: the accelerating flood, the sweep sooner
  - F: the drum on 20:30 → roll; tE0/fn2 for the pre-tap state; no Petak press
- **lib/film.js:** comments, and `data-layout-allow-safe-zone` on the CTA lines.
- **Assets and docs:**
  - assets/sfx/thcf-feat-cut.mp3, assets/sfx/dl/{cock-1,cock-2,cock-3,rack-1911}.mp3
  - source/music/mixkit-680-epical-drums-05.mp3
  - assets/screens/* recaptured; assets/vo/ctaL2/ctaL3 re-spoken
  - NARACIJA.md, REVIEW.md Round 13

## Open issues
- **Nothing was listened to.** THCF placement and level, the cocks, the busy „Dolazimo." hit (pops + buzz + ding + impact), and the music level were all set from analysis only.
- **Weakest:** the turn back to his eyes (15.30–15.62): ~4 frames of the phone edge-on, with spread fingers, then the pull in. It reads as a fumble.
- The phone screen in the „aplikacija" shot is still small (~140 px).
- The first 0.1 s of the flood shows the phone still rising.
- THCF is likely a commercial song excerpt (licence risk: the owner decides).
- No preview server was left running: a hyperframes warm-check headless Chrome from this folder's check was stopped. Nothing committed.
