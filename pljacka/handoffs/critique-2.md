# pljacka v2 critique (Phase 6, 4 critics, read-only)

## 

DESIGN critic: Pljačka path A v2 (renders/v2-final.mp4). I made no edits.
Frames are in /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/crit/design/ (4 fps contact sheets sheet0–3.png; 30 fps strips w1–w5.png; key frames in full/; phones_crop.png).

1. **17.3–20.7 s, bench payoff (Severity: blocker).**
   - What I saw: Kenan's two forearms are huge tan cylinders lying flat across the frame, often right across the face or eyes (18.4, 19.9–20.5). His free hand sits palm-down on top of the skull like a salute. The clipper is a thin black stick.
   - Emir's "clean fade" still has the shiny bald dome, and the mullet tail still hangs down his neck (18.5–19.2), so he does not get a fade.
   - Haris's and Tarik's results are a dark cap with a hard edge at the brow and pale sides. That reads as a beanie or bowl, not a fade.
   - Why it matters: this is the core joke (orchestrator note 4: the bad cuts and the fix must read instantly). The builder only admits "half reads".
   - Fix:
     - `lib/world.js` `benchKenan`: one hand holds the clipper against the side of the head with the forearm angled down and out of the face; the free hand goes on the client's shoulder; camera from the front three-quarter side.
     - `haircut()` / `clipHair`: the clean fade must remove Emir's bald cap and mullet. Make it a skin-to-dark gradient on the sides with a textured top, not a hard-edged cap.

2. **11.2–13.1 s, phone close-up hands (Severity: blocker).**
   - What I saw: the left hand is four separate dark-brown lozenges stacked down the phone's edge, with no palm and no hand connecting them. The right hand is a lumpy coil of segments.
   - Haris's face is cut at the nose, so only lips and chin show at the top of frame.
   - The phone and rounded iPhone rim are fine. The banner is fine too: upper third, and close to the sletis-s-mora look.
   - Why it matters: Never-do #9 ("phone hands … full-width fingers in proportion"). These are not toothpicks, but they read as stacked donuts, which is just as bad. Faces belong in the upper third, not cropped.
   - Fix: kit.js `makeFaceHold`. Fingers should be continuous tapered capsules joined to one palm mesh, curled round the back with only the tips over the edge. Use one thumb, not a ring stack. In `camAt` (phonePush), either keep Haris's eyes in frame above the phone or frame below the chin completely.

3. **9.4–10.9 s, phones-up wide (Severity: major; the owner's specific ask).**
   - The phones never come up to eye level. All four stay at belly or chest height, and there is no visible "raise".
   - Each phone is about 60 px tall in 1080 wide. You can read 19:41, but the banner is an illegible grey smear on all four.
   - Dino's phone (green, right) and the far-left robber's phone are partly cut by the frame edges.
   - Kenan's tan forearm swings up through the foreground at 9.4–10.0. The top 35% of the frame is empty dark wall, and the faces sit mid-frame.
   - Why it matters: the brief says "screens to Kenan's eyes" and the notification must be visible on all four phones. It is not readable on any of them in this shot. "Nothing jutting into frame" is also broken.
   - Fix:
     - `robberAt` phone pose: phone up beside the face at chin or eye height, arm extended toward Kenan.
     - `camAt`: tighter framing on the four so the phones are at least 140 px tall, all four inside the frame, and Kenan's hand removed or dropped to his chest before the cut.

4. **≈7.60 s (one frame, frame 228), whip from Dino to Kenan (Severity: major).**
   - On one frame there is an extreme close-up of a brown bowl-cut head seen from behind and the side. The camera passes through or next to a robber.
   - The frame before (≈7.5) has a bright bloom flare on the back wall.
   - Why it matters: house rule "no leftover frames … check every frame". The builder claimed "no 1-frame leftovers".
   - Fix: `camAt` at the c.kenan cut. Make it a hard cut, or a whip path that clears all heads. Frame-diff 7.4–7.7.

5. **14.4–15.6 s, cops (Severity: major).**
   - The half-beard cop's beard is an unlit flat black polygon over the whole lower face. It reads as a gaping black mouth with the lips floating on it, and it shows while the siren is still sounding.
   - The bowl-cut cop's hair reads as a brown knit beanie with a rim, so the bad haircut does not land.
   - Cop bodies are black blobs; the vest does not read in this light.
   - Why it matters: Never-do (pljacka v1): a character must not look like he is making the siren sound. A black "open mouth" during the siren repeats that exact complaint.
   - Fix: `copAt` / cop beard material. Use dark brown with shading and a stubble edge, kept below the lips, plus fill light on the faces. The bowl cut needs a real crooked fringe and skin above the ears. Brighten the vest (grey-blue plus a light rim).

6. **1.3–3.7 s, hook type over faces (Severity: major).**
   - NEĆEMO sits across Kenan's head and PARE. over his mouth and chin for the whole cash shot.
   - OVO JE PLJAČKA. sits over the robbers' heads, then carries across the cut and covers Kenan's face at 2.4–2.6.
   - Why it matters: house rule says text goes next to the action, not over a face. The builder's "never on a mask face" claim dodges this.
   - Fix: `lib/film.js` hook block. Clear the old block at the cut. In `camAt` for the counter shot, drop Kenan's head to around 40% of frame height, or move the type to the empty side.

7. **0.0–1.0 s, frame 0 / thumbnail (Severity: major).**
   - The bottom ~45% of the frame is an empty brown counter top. Kenan is small at top-left, the clipper cannot be seen at this size, and the scene is dim blue, not "full light".
   - At 0.5–1.0 Kenan is pushed out of the left edge; only his raised arm shows.
   - Why it matters: house rule (frame 0 is the thumbnail, full light, big action) and the owner's "weak hook".
   - Fix: `camAt` hook. Lower the camera and move it closer over the counter edge, with Kenan and Senad filling the upper two thirds. Add a warm key light on them. Keep Kenan inside the frame through the slam.

8. **2.4–3.7 s, cash gag (Severity: major).**
   - A big black dryer nozzle juts into frame right beside Kenan's face for the whole shot.
   - Haris is not visible. The swat is an anonymous light-blue block rising from the bottom edge.
   - The flying notes are pastel purple and teal cards that read as confetti, not KM.
   - Kenan's arms are rigid and spread like a T.
   - Why it matters: "nothing jutting into frame". The joke needs Haris visibly refusing the money.
   - Fix:
     - `camAt` counter shot: over-the-shoulder that shows Haris's masked head and shoulder, with the dryer lowered out of frame.
     - Notes: KM-like green and tan with a printed face, larger.
     - `kenanAt`: elbows bent, wad held at chest.

9. **4.9–7.5 s, haircut legibility (Severity: major).**
   - Haris's crooked mushroom and Emir's bald patch read.
   - Tarik's "stepped flat-top" reads as a normal dark bowl or a beanie.
   - Dino's "shaved runway" is a cream-white stripe, not skin, so it reads as a skunk-dyed wig, not a shaved stripe.
   - Why it matters: orchestrator note 4, the core joke.
   - Fix: `haircut()`. Make the runway scalp skin tone with a stubble shade and a raised hair edge. Give Tarik a visible ledge, skin-shaved sides, and an off-level, crooked top.

10. **5.0, 6.5, 9.5–10.9, 17.0 s, mannequin bodies and claw gloves (Severity: major).**
   - The mask-pull glove is three thin black claw segments (toothpick fingers).
   - In the bench wide at 17.0, limbs are straight cylinders, hands lie flat on thighs, and the hoodies are urn-shaped lathe vases with ball shoulders.
   - In the phones shot, arms bend at a hard 90° between straight blocks.
   - Why it matters: Never-do #9 and orchestrator note 5 ("bodies still blocky mannequins"). The builder says the hoodie fixed it; it did not.
   - Fix: the kit rig in `lib/world.js` / kit.js. Taper the forearms, use a curved elbow blend, use the same full glove as the phone hold for the mask pull, and narrow the hoodie waist so it is not a vase.

11. **4.9–5.0 s, mask clipping (Severity: minor).**
   - Haris's orange fringe pokes through the front of the balaclava as an orange shard on the forehead, just before the peel.
   - Fix: `setPeel` / `haircut()`. Hide hair above the peel plane, or shrink the hair scale while the mask is on.

12. **20.7–21.7 s, Senad button, plus overall siren-section lighting (Severity: minor).**
   - Senad's arms stick straight out sideways at shoulder height (a T-pose, left arm cut by the frame), not "hands up". His half cut does not read; it looks like a normal full bowl.
   - The man behind him is a faceless back of a head.
   - In the cop shots (13.3–16.8 s) the faces are underlit and muddy.
   - Fix:
     - `senadAt`: forearms vertical, palms forward, beside the head.
     - `haircut()`: half the head bare to the skin.
     - Lighting: add fill on the faces under the siren light without losing the blue/red.

## 

READABILITY critique of pljacka/renders/v2-final.mp4 (32.9 s), most severe first. Frames I looked at are in /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/crit/readability/ (sheet_01..04.png = 0.25 s contact sheets; q/ = full-res frames and crops: ovo.png, pare.png, hook.png, f_11.8.png, phones.png, mid.png, cops.png). I measured the CTA and hook line centres in pixels on the rendered frames.

1. **Severity: blocker. 13.1–16.8 s. The cops do not read as cops.**
   - What I saw: the wide at 13.5 is dark. The cops are small silhouettes in mid-frame, and a robber's back covers the left half. The "helmets" at 13.9–14.4 look like black motorcycle helmets over a black top, with no vest and no shield in frame.
   - The speaking cop's medium shot (14.7–16.7) is a bearded head with a brown bowl cut that reads as a beanie, on a plain black body. Nothing in that shot says police.
   - Why it matters: "Mi smo zakazani u osam." is the flip. If he reads as another robber or a biker, the "the cops booked at 20:00 too" joke is lost. House rule: "The viewer must always know what's going on and why."
   - Fix: in `lib/world.js camAt`, brighten and tighten the siren wide so the three cops fill the frame and nothing blocks the foreground. In `copAt`, keep the vest (a high-vis stripe or plain "POLICIJA" lettering) and the shield or visor in frame on the speaking cop's medium. Lift the dark grade in `lightAt` for that shot.

2. **Severity: major. 1.3–2.35 s. "OVO JE / PLJAČKA." reads as "OVQ JE".**
   - What I saw: the line spacing is so tight that the caron on Č touches the bottom of the last O of OVO (crop q/ovo.png). At 720p this reads as a Q.
   - Why it matters: the owner's "dumb mistakes" note, and the brief's "accents Č/Ć clean".
   - Fix: in `lib/film.js` hook type, raise line-height by about 0.12 em, or measure the ascender clearance of line 2 against the descender of line 1. Re-check Ć in NEĆEMO and HOĆEMO afterwards.

3. **Severity: major. 2.6–3.75 s. "NEĆEMO / PARE." sits on Kenan's face.**
   - What I saw: the type block (y≈292–550) covers his forehead, eyes and nose. The cream letters run right through his pupils (q/pare.png).
   - Why it matters: the brief says the type must not overlap heads. This is the reaction face for the cash gag, and the type hides it.
   - Fix: in `camAt`, frame the counterCut shot so Kenan's head sits below y≈620. Or drop the camera and tilt up so his head is lower in frame.

4. **Severity: major. 0–1.2 s. Frame 0 has no hook line, and the picture is small.**
   - What I saw: Kenan and Senad fill only the left third of a dim blue wide. There is no text until "OVO" at 1.25 s, so the thumbnail and the first 1.2 s carry no line.
   - Why it matters: Never-do (pet-sest-il-sedam: "the hook must be a big, instantly readable image + line"), and the owner said the v1 hook was weak.
   - Fix: in `config.js` vo, cut the v01 gap from 1.2 to about 0.55 s so "OVO JE PLJAČKA." lands right on the door slam. In `camAt`, frame the opening tighter on Kenan's clipper and Senad's head (about 60 % of the frame).

5. **Severity: major. 9.4–10.3 s. The phones-up beat cannot be read.**
   - What I saw: in the wide, each phone is about 40 px wide on 1080. The phones are held at chest height, not "to Kenan's eyes" as REVIEW.md claims. It reads as four guys holding small dark rectangles; you cannot see that it is the same notification on all four.
   - Why it matters: this is the beat that sets up the story (all four got the same reminder). Never-do: "nothing was understandable… tiny on-screen text".
   - Fix: in `robberAt`, raise the phones to face height. In `camAt`, frame waist-up on the four so each phone is at least about 120 px wide. Optionally hold one beat longer before phonePush.

6. **Severity: major. 17.3–20.8 s. The bench fades do not read as a before/after.**
   - What I saw: a tan forearm bar crosses each face and head (s_18.0 / s_20.5). The old cut and the new cut are never both clearly visible, and nothing shows the finished clean fade on its own.
   - Why it matters: "the bench ending… a visible clipper pass" (orchestrator, round 1). The builder lists this as its own weakest shot.
   - Fix: in `benchKenan` / `camAt`, shoot from the far side, or put Kenan behind the bench so his forearm stays out of the top band. End each head on a 0.4 s clean hold of the finished fade, and brighten the fade colour in `clipHair` / `haircut`.

7. **Severity: major. 21.9–29.5 s. "Je" is never defined, and the app is never named before the logo.**
   - What I saw: the voice asks "Hoćeš li je za svoj salon?" while the screen says "Besplatno / za tvoj salon". Nothing on screen says what "je" (it) is. The only trace of Chairo before the logo close at 29.5 s is a tiny chair icon in the banner.
   - Why it matters: the viewer must know what's going on (house rule), and the app should be named once, casually (memory, hook-reward).
   - Fix: show the app name on the notification. In `lib/phones.js`, add an iOS-style app label row ("Chairo") above the title, then re-capture with `node tools/capture-screens.mjs`. Or put "Chairo" in the CTA headline (cta config / `lib/cta.js` copy).

8. **Severity: major. 10.3–13.1 s. The notification is only just readable at 720p, and the shot is short.**
   - What I saw: at the tightest push (11.8 s) the phone is about 60 % of frame width. The title cap height is about 28 px on 1080 (about 19 px at 720p) and the body about 20 px (about 13 px at 720p). The banner is fully readable for only about 1.7 s (11.4–13.1), with the stripe taking part of that.
   - Both gloved hands overlap the banner's bottom corners, and the lower 60 % of the screen is empty black.
   - The push crops Haris at the mouth, so you lose who is showing it.
   - Why it matters: the owner said "Make fucking sure the notification is nicely made in the phone". It is at true scale, which is correct, but the camera has to bring it close.
   - Fix: in `camAt` phonePush, push until the phone is about 85 % of width with the banner near frame centre (Never-do, poziv: active rows near the centre). Move the fingers in `solveHold` below the banner. Hold the read until about 13.5 s by moving `c.siren` one beat later in config.js cues.

9. **Severity: minor. About 3.4–3.75 s and 5.25–5.43 s. The type overlaps heads at the shot edges.**
   - What I saw: the tail of "NEĆEMO PARE." sits over the masked heads as the crew shot starts. "HOĆEMO FADE." is still on screen (fading) over Haris's mask as the first-mask framing begins, as the builder admits.
   - Fix: in config.js cues, set `typeOut = c.masks[0] - 0.35`, or frame the first mask lower.

10. **Severity: minor. 1.3–5.4 s. The hook type stack is off-centre.**
    - What I saw: the line centres measure x≈497–504, about 40 px left of 540. The faces and the CTA are centred, so the stack looks shifted left.
    - Why it matters: the centring rule (x = 540 ± 4) is written for the CTA, but the same off-centre look applies here.
    - Fix: in `lib/film.js`, keep the type centred and clear the right rail by narrowing max-width instead of shifting the block left.

11. **Severity: minor. 0–2.3 s. The shop sign is mirrored, so "Brko Barber" never reads.**
    - What I saw: the window sign shows reversed fragments ("ƎB") next to the hook type. The shop name is never readable, so "Brko Barber te čeka" on the reminder doesn't tie back to Kenan's shop. That makes "the four were Kenan's clients" harder to get.
    - Fix: in `lib/world.js`, put a readable "BRKO BARBER" sign or mirror decal that faces the camera inside the shop (a mirror or the wall behind Kenan) in the opening shot.

12. **Severity: minor. CTA, 22.3–29.5 s.**
    - Measured centres: "Besplatno" block c=544.5 (+4.5, at the limit). "FRIZER" is at c=548.5 mid-landing (27.0 s) and settles at 539.5 (28.5 s). "Napiši" is 541.5 and "u komentar" 542.
    - The floating FRIZER pills have about 10 px text, which is unreadable at 720p. That is acceptable only as decoration.
    - The logo close is clean: all lines measure 537.5–542, and "chairo.app" is about 28 px tall.
    - Fix: check the horizontal origin of the "Besplatno" letter-spacing and FRIZER's landing transform in `lib/cta.js`, so every line is within ±4 during motion too.

## 

BRAND critic, pljacka v2-final.mp4 (32.9 s). I extracted frames every 0.25 s, made contact sheets and pulled full-res frames at 1.6, 10.6, 12.0, 12.9, 30.0 and 30.1 s, plus dense crops of the hook type (1.2–4.2 s), the notification (10.9–13.5 s) and the logo draw (29.4–31 s). Everything is in /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/crit/brand/

1. **1.5–2.6 s — Severity: major.**
   - **What's wrong:** The hook type collides with itself. The Č caron of PLJAČKA touches the last O of OVO, so line 1 reads "OVQ JE" in every frame of the block. The cause is `#hook .ln` line-height 0.98 at 150 px in index.html. The window's horizontal mullion also runs straight behind "PLJAČKA." at the baseline-left and reads like a strikethrough.
   - **Why it matters:** The hook line is a "dumb mistake" the owner will see on frame 1. The rule is that the hook must be big and instantly readable (Never-do 2026-12-02, pet-sest / pljacka v1).
   - **Fix:** In index.html set `#hook .ln` line-height to about 1.12, or add a margin above line 2. Then move `#hook` top, or the hook camera in world.js camAt (the `t < c.counterCut` block), so the mullion isn't behind the text. Check the Ć in NEĆEMO and HOĆEMO for the same clearance.

2. **2.6–3.7 s — Severity: major.**
   - **What's wrong:** "NEĆEMO / PARE." sits right on Kenan's face in the cash shot. His eyes sit between and under the two lines for the whole line.
   - **Why it matters:** This covers the reaction the gag depends on. REVIEW Round 2 claims "the type never sits on a mask face", which is literally true but hides that it sits on Kenan's.
   - **Fix:** In camAt (cash shot), lower Kenan in frame so his head is below y ≈ 640, or move this block's `#hook` top up to about 150 px for v02 only. "HOĆEMO FADE." also overlaps the first mask framing at about 4.9–5.1 s (the builder admits this); end `typeOut` 0.15 s earlier in config cues.

3. **10.0–13.3 s — Severity: major.**
   - **What's wrong:** The notification shows the timestamp "jučer", yet it slides in live, element by element, with `notification.mp3`, on all four phones at once.
   - **Why it matters:** A banner that arrives now says "sada" on iOS. A push from yesterday would sit in the stack and not animate in. This breaks app truth and story logic, and the owner will read it as a dumb mistake.
   - **Fix:** In config.js `app.lapsed.when`, change "jučer" to "sada". Then rerun `node tools/capture-screens.mjs`.

4. **10.2–13.3 s — Severity: major.**
   - **What's wrong:** The banner is not "the established sletis look at true scale" as the builder claims.
     - sletis-s-mora `.lk .nf`: 15 px/600 title, 38 px icon r9, 72 px card height, translucent with backdrop blur.
     - pljacka `lib/phones.js` `.nf`: 18 px/700 title, 44 px icon r11, taller card, flat opaque grey (no blur).
   - **Why it matters:** The title is visibly heavier and larger than iOS, which repeats the owner's v1 complaint ("scaled up and bad"; Never-do "real iOS banner at true scale, the established look"). The owner will compare it with sletis.
   - **Fix:** Copy the sletis `.lk .nf` / `.ai` / `.h` / `.m` rules into phones.js verbatim (15/600 title, 15 body, 13 time, 38 px icon). Keep the body on two lines. Recapture the screens.

5. **11.0–13.3 s — Severity: major.**
   - **What's wrong:** The push-in on Haris's phone is a dead-on, phone-to-lens frame filling about 60% of the width. Haris is cropped to his chin, and nothing moves from about 12.0 to 13.3 s (the frames are identical apart from the stripe).
   - **Why it matters:** This reads as a product demo shoved at the viewer, the exact Never-do from pljacka-b v1 ("phones turned to the lens, notifications as a demo; the app beat must come out of the story"). It is also static staging (Never-do: "something changes every 1–2 s"). The story motivation (they show Kenan) is lost when Haris's face is out of frame.
   - **Fix:** In camAt's phonePush block (`seg(t, c.phonePush, c.phonePush + 0.85)`), frame over Kenan's shoulder at a slight angle, with Haris's eyes in the upper third above the phone, the whole phone in frame and a slow continuous drift. Cut to the siren about 0.6 s earlier, or keep the push moving through the hold.

6. **11.0–13.3 s — Severity: major.**
   - **What's wrong:** The gloved hands cover the banner. The right-hand thumb's top segment overlaps the banner's bottom-right corner. The left index fingertip butts against the bottom-left under the icon. The four left fingers wrap about 90 px onto the screen glass.
   - **Why it matters:** The one piece of app UI in the film is partly occluded. Owner note: "make fucking sure the notification is nicely made in the phone".
   - **Fix:** Either move the banner up in phones.js (`.nf` top 290 → about 240, still in the upper third), or move the grip lower in `solveHold` / `makeFaceHold` (world.js / kit.js) so no glove crosses the banner's rect. Check it on the full-res frame at 12.0 s.

7. **10.0–13.3 s — Severity: minor.**
   - **What's wrong:** The lock screen is a dead black slab below the banner, about 55% of the screen. The wallpaper is a near-black gradient, and there are no flashlight/camera buttons and no lock glyph.
   - **Why it matters:** The established sletis lock screen has a lock icon and the `.qb` buttons. Without them it reads as a fake or dead phone, which is a lock-screen detail of app truth.
   - **Fix:** In phones.js, add the sletis `.lock` icon and the two `.qb` buttons (bottom 46 px), and give the wallpaper some mid-tone so the screen reads as a lit iPhone.

8. **11.7–12.0 s — Severity: minor.**
   - **What's wrong:** The "white stripe" is a 30%-opacity skewed sheen that barely registers in the frames, and it is scored with `sparkle.mp3` (config sfx `pushStripe`).
   - **Why it matters:** README §5 calls for a clearly visible white stripe over the key text, clipped to the radius. Never-do bans synth hits and a swish on every text change.
   - **Fix:** In phones.js `sweep()`, raise the sheen peak to about 0.6, use a narrower band and clip it to the `.bd` radius. Drop the sparkle cue, or swap in a soft real tick such as `flip-a.mp3` at about 0.1.

9. **0–2.6 s — Severity: minor.**
   - **What's wrong:** The only shop sign, "BRKO BARBER" on the window behind Senad, is drawn mirrored (world.js line 50: `g.scale(-1,1)`) and cropped. On screen it reads as "ꓭ3ꓘ" next to the barber pole.
   - **Why it matters:** Mirrored text looks like a bug to the owner. The push body "Brko Barber te čeka" is never set up, so the app line has no anchor in the story.
   - **Fix:** Either remove the mirror (the viewer reads it as text, not as physics), or frame the hook so the sign is fully readable for about 0.5 s. Otherwise keep it out of frame.

10. **22.3–23.9 s — Severity: minor.**
    - **What's wrong:** In the CTA, the voice says "Hoćeš li je za svoj salon?" while the screen shows the kicker "Besplatno / za tvoj salon".
    - **Why it matters:** Memory 2026-11-29 says on-screen type must be the spoken words, word for word. The ask line itself is present and correct in comment mode, but it is never written on screen.
    - **Fix:** Check whether lib/cta.js has an ask-line display option (config.js `cta.kicker` / `lines`). If not, flag it as a template change and don't hack around it in pljacka.

11. **29.95–30.25 s — Severity: minor.**
    - **What's wrong:** The logo draw reads as a pop, not a stroke-by-stroke draw. At 30.0 s one stroke is partial and by 30.2 s the chair is complete, with "Chairo" already fading in. The chair is cream on deep, upright and not inverted, which is correct.
    - **Why it matters:** House rule: "the chair draws itself stroke by stroke". With a 1.0 s drawDuration, a 0.07 s stagger and power3.inOut, the visible part of the draw is about 0.25 s. lib/cta.js is identical to the template, so this is a template default.
    - **Fix:** Pass `drawDuration: 1.6, drawStagger: 0.14` in config.js `cta`. The film has enough hold (the close ends at 32.88 s with the URL at 30.78 s), but recheck the ≥ 2 s line-hold warnings afterwards.

Not found / OK:
- **Notification copy:** matches the real lapsed-client push ("Dugo se nismo vidjeli" / "Brko Barber te čeka, zakaži termin kad ti odgovara.").
- **Icon:** the cream chair on #141414, upright.
- **Invented UI and copy:** no prices, names or UI beyond app truth.
- **Never-do visuals:** no glow blobs, pill chips over the action, WhatsApp look or emoji.
- **CTA:** comment mode with the ask line, then the logo close with chairo.app.
- **Fonts:** Plus Jakarta 800 for the hook type.

## 

PACING critic: pljacka/renders/v2-final.mp4 (32.90 s). Ranked from most to least severe.

What I measured: 4 fps contact sheets plus full-res frames, all looked at. Frame-diff motion energy at 10 fps. Per-stem RMS at 25–100 ms windows (mix, music, fx, vo). silencedetect at −40 dB and −30 dB. ebur128 gives −14.1 LUFS. I ran Whisper medium (`tools/transcribe.mjs --free --whole`) on every voice segment of the final mix and of the vo stem.

Scratch files are in /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/crit/pacing/:
- sheet_1..5.png
- hi/*.png
- asr/*.json
- rms.py

1. **1.20–2.32 s · BLOCKER · "Ovo je pljačka" is still not proven Bosnian.**
   - What: Whisper failed on "pljačka" all 3 times: the final mix gives "Ovo je piatska.", the vo stem "Ovo je pljaczke.", the raw assets/vo/v01.mp3 "Ovo je piaczke." The builder admitted this in Round 2 but shipped it anyway. This is the hook line and the film's title.
   - Why: Never-do 2026-12-02, "stand-in voices that come out as gibberish… Listen to every stand-in line". The owner's v1 complaint was exactly this.
   - Fix: re-voice v01 in config.js `vo` and do not render until Whisper gives back "pljačka". Options: an ElevenLabs v3 take via `voice: {provider:"recording"}` / snimak/tts/v01.mp3, or the leader voice at rate −5…0 % with "Ovo je pljačka." (a full stop, not "!").

2. **8.33–8.46, 10.38–10.57, 11.05–11.27, 12.31–12.44, 12.93–13.15 s (also 0.98–1.15 and 19.60–19.90) · BLOCKER · the music drops out.**
   - What: silencedetect at −30 dB finds 5 holes of 0.13–0.22 s. The mix falls to −45…−50 dB RMS in them, and the music stem to −84…−92 dB.
     - 10.38–10.57 straddles the push cut (10.31).
     - 12.93–13.15 is 0.2 s of dead air right before the siren cut (13.125).
     - 19.60–19.90 (mix −36 dB) sits on the Tarik cut (19.69), inside the "full" bench section.
     - 8.33–8.46 lands in Kenan's comma pause, so voice and music both vanish.
   - Why: Never-do 2026-11-01 "music dropping out at a cut"; house rule §5 "Music never drops out at a cut". The builder's "Never drops out at a cut" claim is false.
   - Fix (tools/build.mjs, pljacka v2 bed):
     - In the `thin` and `strip` branches, sustain the bass to the next downbeat (pos 0 `B*4`, or pos 2 `B*1.5`), keep the pos-3 pickup when `thin`, and add a low pad under `thin`.
     - Hats decay `exp(-q*60)` and do not fill the gap on their own.
     - Gate: `silencedetect=n=-30dB:d=0.08` must report nothing before 32.3 s.

3. **10.0–13.1 s · MAJOR · the app payoff is a frozen still with tiny text and no voice.**
   - What:
     - Frame-diff is 0.3 from 11.2 to 13.05 s: 1.9 s of a literally frozen phone close-up. Before it, 10.0–10.35 is a static wide (0.3–0.9).
     - The white stripe at 11.46 barely registers (diff stays 0.3; only a small glint at the right end of the body).
     - The banner is at true scale but occupies only a thin strip: title ≈27 px, body ≈22 px tall in the 1080 frame, with the lower 60 % of the screen black.
     - No voice from 9.23 to 14.88 (5.65 s). The whole joke rests on reading that banner.
   - Why: Never-do "static staging… something changes every 1–2 s"; pet-sest-il-sedam (3) "tiny on-screen text, the joke depended on reading"; Never-do 2026-11-30 "scene keeps waiting after the line"; Keep doing "clearly visible white stripe".
   - Fix (lib/world.js `camAt`, phonePush block):
     - Keep the camera pushing continuously after the whole-phone read, until the banner spans about 80–85 % of frame width. Only the camera moves; the phone stays at true scale and in the same pose.
     - Make the stripe brighter and wider in lib/phones.js.
     - Pull the siren in: in config.js, `c.siren = c.phonesUp + 6*BEAT` (saves about 0.9 s), or add a reaction cut (Kenan reading) at about 11.9.

4. **14.40–14.75 s · MAJOR · the speaking cop's black half-beard reads as a gaping open mouth while the siren is still audible.**
   - What: After helmets[1] (14.53), the second cop's lower face is a solid black band with the lips on top. In hi/t14.5.png and t14.7.png it looks like a wide-open black mouth. The siren tail is still in the fx stem until about 14.68 (−33…−41 dB at 14.5–14.7). The same face then delivers the line.
   - Why: owner v1 note "the siren plays while the cop opens his mouth"; Never-do 2026-12-02 "mouths move only on their own voice line". The open-mouth look comes back by design.
   - Fix: in `haircut()`/`copAt`, make the beard stubble-brown and leave skin between lips and beard. Or make the bowl-cut cop (helmets[0]) the speaker. Also put helmets[1] after `c.sirenOut`.

5. **0.00–1.20 s · MAJOR · the hook is still soft.**
   - What:
     - Frames 0–0.47 are nearly still (diff 1.1–1.6 per 0.1 s).
     - It is a wide shot: Kenan is small at the left edge, face down. The "slam" door sits at the right 12 % of the frame.
     - The four only read at about 0.9–1.0 s. No type or voice until 1.20–1.26 s (`gap: 1.2` on v01).
   - Why: Never-do pet-sest-il-sedam (2) "hook must be a big, instantly readable image + line"; v1 hook note "the guys pop in fast"; house rule §5 first-frame hook.
   - Fix:
     - `camAt` hook: start tighter, with Kenan and Senad filling the lower two-thirds and the door in frame behind them (centre-right, about a third of the width).
     - config.js: `c.slam` about 0.3 s, `c.marks = c.slam + 0.55`, v01 `gap` 1.2 → about 0.75, so "OVO" slams in as they hit their marks.

6. **4.02–5.28 s · MAJOR · "Hoćemo fade" is smeared and not natural Bosnian.**
   - What: Whisper on the final mix gives "Hoćemo fada", on the vo stem "Hoćemo fadi". The lead bs-BA voice says "fa-de" literally. Two layers say "fejd" (v03b/d) and one says "fa-de" (v03c). With 20–70 ms offsets the chorus is phasey and says two different words. A Bosnian barber says "fejd".
   - Why: owner note on non-Bosnian stand-ins; house rule on overlapping voices (one clear lead).
   - Fix (config.js `vo`):
     - Set `say: "Hoćemo fejd."` on v03 and v03c. The on-screen type can stay FADE.
     - Use 0 ms delay for the layers or ≥120 ms stagger (a gang shout, not a flanger), or cut to two layers.
     - Re-check with Whisper on the mix.

7. **16.875–20.86 s · MAJOR · bench: the establishing wide flashes by and the third fade is never shown finished.**
   - What:
     - The row is on screen for about 0.25 s before the crane dives in (diff 56 → 43 at 16.9–17.2).
     - No cops are visible on the bench (16.9 frame), so the "zakazani u osam" payoff (cops are clients too) never shows.
     - On Tarik (19.69 →), Kenan's forearm covers his face from 20.3 until the cut at 20.86. The clean fade is never read.
     - At 20.6 Tarik's brows render on top of the forearm (a depth glitch).
   - Why: Never-do 2026-11-29 "hard insta-cuts that start the next scene before the current one finishes"; "the viewer must always know what's going on".
   - Fix:
     - `camAt` bench: hold the wide (all robbers plus the three cops) for at least 0.9 s.
     - Each head: the pass ends with the forearm out of frame at least 0.35 s before the next cut. Consider 2 beats per head and `c.button` after a clean read of Tarik.
     - Fix the brow depth (it should be occluded) in `haircut`/head build.

8. **9.375–9.75 s · MAJOR · the "all four raise their phones at once" beat is upstaged.**
   - What: The cut to the wide lands exactly on `phonesUp`. Kenan's foreground forearm sweeps through the centre of the frame (9.4–9.75, hi/p.png) and covers Haris's raise. The phones stop at chest height, each about 4 % of frame width, never to Kenan's eyes. The gesture the owner asked for reads as an arm crossing the lens.
   - Why: owner v1 note "they ALL raise their phones at the same time"; Never-do 2026-12-02 "Kenan's raised hand pokes up" (the builder's own weakest-shot #2, not fixed).
   - Fix:
     - `kenanAt`: Kenan's hands come down before the wide, or keep him out of frame.
     - `camAt`: cut to the wide 0.15–0.25 s before `c.phonesUp` so the raise starts on screen, and frame tighter on the four.
     - `robberAt`/`solveHold`: phones end at face height, aimed at Kenan.

9. **21.44–29.53 s · MAJOR · the CTA eats 35 % of the film and stalls, and its type lags the voice.**
   - What:
     - The CTA runs 11.4 s of 32.9. From 22.6 to 26.2 the frame is essentially still (diff 0.1–0.5): the scene behind the glass is frozen, not "breathing".
     - The voice asks "Hoćeš li je za svoj salon?" (22.29–23.88) while the screen says "Besplatno / za tvoj salon".
     - The voice says "frizer" at about 24.8, but the big "Napiši FRIZER u komentar" only arrives at about 26.5. By then the voice is already on "i dobij je besplatno".
   - Why: Never-do 2026-11-29 "on-screen type must be the spoken words"; Keep doing "CTA over the continuing scene… keeps playing"; Never-do 2026-11-30 "scene unravels WHILE the voice speaks".
   - Fix:
     - lib/cta.js cues / config `cta`: bring `ctaPost`/`ctaFinal` forward to `L.w("ctaLine","Napiši")`, and cut `askGap`.
     - lib/world.js: keep the film clock running behind the glass (Senad's tremble, the camera drift).

10. **14.75–16.875 s and 7.8–9.35 s · MINOR · locked-off talking shots.**
    - What: The cop medium is static for 2.1 s (diff 1–3, only lip flaps). The Kenan close is nearly static for 1.5 s.
    - Why: Never-do "something changes every 1–2 s".
    - Fix (`camAt`): a slow push or arc on each, and/or the other two cops reacting in frame.

11. **20.86–21.44 s · MINOR · the Senad button is 0.58 s and does not read.**
    - What: Shot from the front, his half cut looks like normal hair (hi/t21.3.png), and the dark glass comes down after 0.58 s. The button gag doesn't land.
    - Fix: in config.js, `c.button` holds about 1.0 s before `cta`. In `camAt`, use an angle that shows the uncut long side.

12. **13.13–14.88 s and 5.25–5.42 s · MINOR · siren blip and type overlap.**
    - What:
      - The siren is only audible for about 1.0 s (fx −20 at 13.4 → −43 by 14.3), then 0.6 s of ambience only before the line. It reads as a blip, not a raid.
      - "HOĆEMO FADE." is still fading over the masked Haris close at 5.25–5.42 (the builder admitted this).
    - Fix:
      - `sfx` siren: hold it to `copLine − 0.45` with a 0.3 s fade, while keeping the cop's mouth shut (item 4).
      - `c.typeOut = c.masks[0] − 0.45` so the type is fully gone before the first-mask framing.
