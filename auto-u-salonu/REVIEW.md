# Auto u salonu · REVIEW

## Round 1 (2026-12-23) · renders/v3-final.mp4 · 51.97 s, 1080×1920, 30 fps, no music, free edge-tts
v1 = first full render (GPU on). v2 = Tarik's head raised in the window for the drive-off, rendered with `--no-browser-gpu`. v3 = line 1 slower, clipper lower under it.

**Measured on v3**
- −14.2 LUFS, true peak −2.2 dBTP. `npm run check`: 0 errors, 1 warning (dead_stretch: the checker does not see the drawn world).
- One silence: 24.20–25.05 s, the planned dead stop after "termin ti je u šest".
- Voice over sounds, per line (dB, RMS): l1 14, l2 7, l3 8, l4 12, l5 10, l6 7, l7 14, l8 11, l9 11, l10 13, l11 11, l12 11, l13 10, l14 13, l15 11, l16 10, l17 12, l18 15, l19 17, l20 16, l21 18, l22 19, l23 7, l24 16, l25 8, l26 15, cta 20.
- Whisper large-v3 on the voices alone: every line right except "Fade" and a clipped last "i" in "Sljedeći" (right when that line is transcribed alone). On the full mix it also hears "Minhen mi je" as "Minhen nije" (still so in v3), "ljetu" for "ljeto" and "Tariće" for "Tariče".
- Impact: file onset 1.40 s placed on c.hit. Onsets were read from loudness curves.

**NOT heard by anyone:** the sound was measured, not listened to. "Fade" is spoken from "fejd"; Whisper writes "fejed / peje", so it needs an ear.

**Changed against NARACIJA.md:** no words changed. Spoken spelling only: commas dropped after names, "fejd", "Znači," for "Znači…". Length 52 s against the ~42 s target.

**Added in the picture:** the car's headlights in the shop window before the hit, one late brick before "A zid?!", the suitcase on the car roof, Emir climbing into the back seat above the phone.

**App:** reschedule mode read from bsaas-app `booking-flow-modal.tsx` (2/2, "Pomjeri", "Pomjereno", "Vidimo se sutra u 9:00."). NOT checked: whether a shop's notice rule would let a client move a termin 10 minutes before it.

**Weakest:** the dust (flat round puffs, hides Emir for about a second); the wide two-shots (l12, l13, l15, l22) have small figures and a lot of floor; stand-in voices, Kenan and Tarik are the same voice at two pitches.

**Sounds, Freesound CC0 (licence read on each sound page), -hq previews in assets/sfx/dl/:** 426021 skid + crash, 592388 crash with glass, 567249 bricks tumbling, 418861 rubble, 542330 one brick, 457294 airbag hiss, 439247 window motor, 433584 engine start + idle, 76806 tyres. From other films in the repo (licence not re-checked): 727878 street, 390167 scissors, car-door, glass-crack, cape, scrape, thud, haptic, click-soft, clipper-on, shop-ambience.

## Round 2 (2026-12-23) · renders/v5-final.mp4 · 47.67 s (orchestrator's nine notes; v4 = first pass, v5 = own fixes)
1. **Crash sound:** seven real recordings layered into one dense hit (`tools/crash.py` → `assets/sfx/crash-mix.wav`). Loudest 0.5 s: hit −5.0 dB, story lines −10.8 to −14.8, cta −10.0. Clipper and room lower under l1–l2.
2. **Crash framing:** Kenan's head and clipper hand stay in frame from the headlights to l3; he does not move.
3. **Dust:** soft gradients, low and uneven, faces clear the whole time, gone before l4.
4. **Wide shots:** one tight two-shot (car's nose, chair, Kenan) for l7 second half, l9, l13, l15, l22; montage closer; wall clock bigger. l12 stays wider (scale 1.55, was 1.5) because Tarik's whole head has to fit.
5. **Wing mirror dropped:** the arm can't reach beside Emir's head without crossing Kenan's chest. The clipper goes over to his right hand, he brushes the collar.
6. **"Ne. Tvoj fade.":** spoken from "Ne. Tvoj fejd!". Whisper large-v3 writes "Ne, tvoj fade" in the voice test and in the full v5 mix; the line cut out of the mix by itself comes back as "fejs". "Minhen mi je" is right in the full mix (slower line, quieter clipper).
7. **Pace:** 51.97 → 47.67 s, no words cut. Target was 46–47.
8. **Suitcase** clear of Kenan's shoe, to the right.
9. **Drive-off:** the engine starts under l24, the car is moving on the first frame.
Own fixes in v5: no brick crosses Emir, Tarik's head whole in l12, no sliver of his face in l13/l15. The scissors sound went out (the montage is clipper only).

**Measured on v5:** −14.4 LUFS, true peak −2.0 dBTP, one silence 23.18–23.85 (the dead stop), check 0 errors + the same dead_stretch warning. Voice over sounds (dB): l1 24, l2 21, l3 6, l4 12, l5 10, l6 9, l7 14, l8 12, l9 12, l10 13, l11 11, l12 13, l13 9, l14 14, l15 12, l16 10, l17 11, l18 15, l19 17, l20 18, l21 15, l22 19, l23 10, l24 12, l25 8, l26 11, cta 17.
**Still NOT heard by anyone.** Weakest: l12 framing; l3 sits only 6 dB over the crash tail; "Danas 18:00" is on screen for only about 0.3 s once the phone is up; stand-in voices.

## Round 2b (2026-12-23) · renders/v6-final.mp4 · first render shown to the owner
Only change from v5: the car starts inside the hole (auto-picture.js line 90, −560 → −372), so the wall no longer opens ~4 frames before the car shows. 47.67 s, −14.4 LUFS, −2.0 dBTP, check 0 errors, one silence 23.18–23.85.

## Round 3 (2026-12-23) · renders/v8-final.mp4 · 31.97 s · script v2 + line 2b (v7-final = the same film without the freeze, 28.57 s)
**The owner on v6 (from NARACIJA.md):** "ur doing so much to make it funny with the dialogue of barber and client and its shit, address the situation / car crashes in, the client jumps from the chair somewhere on the floor to hide or whatever, barber shocked drops the trimmer / ur then doing like the guy will drive him what the hell whats the joke there".
**The owner's note for the freeze:** "when car crashes you should probs do sum like the pause we have on ubaci-malog like 'jel ovaj lik normalan' or similar then it continues but script is ok".

**Changed:** everything after the hit is new. Emir dives, lands, crawls behind the turning chair, peeks. The trimmer flies out of Kenan's hand, bounces twice and buzzes on the floor to the end. Emir stands up for l10, "Napolje!" in two voices, bumper falls. Out: everything in the script's Cut list. No script word changed. The car's entry (x −372) is as in v6; around it the camera now pulls back to a wide shot, and the airbag fires at the unfreeze so Tarik's face shows. Window glass clearer for the same reason.
**The freeze:** 3.59 → 6.88 s. Rewind (ubaci-malog's file) from 3.57, held picture 0.28 s, hands up from +0.30 s, push onto Kenan 0.7 s, line 4.37–6.72, runs on 0.16 s after it with a hard cut back to the dive. The shop stands on its own clock, checked at 30 fps on both sides.

**App:** `bsaas-app/src/components/booking-detail-modal.tsx` with its header, title, summary card, action tiles and help link; copy from `src/i18n/locales/bs`. Before it the launch screen from `app.json` (chair on black). Port: `lib/app-termin.js`. Film data: name, address, price, code K7M2QX, the 2 h cutoff. NOT checked: a path from launch straight into this screen (the film skips Home).

**Measured on v8-final:** −14.8 LUFS, true peak −1.1 dBTP. Only quiet stretch under −45 dB (0.1 s or longer): 6.66–6.88, the end of the freeze. `npm run check`: 0 errors, 1 warning (dead_stretch, the checker does not see the drawn world). On the mix before final.mjs: loudest hit −5.2 dB, lines −10.5 to −15.6; voice over sounds (dB) l1 21, l2 9, l2b 19, l3 9, l4 12, l5 13, l6 15, l7 13, l8 15, l9 8, l10 12, l11 13, l12 18, cta 16.
**Whisper large-v3 on v8-final:** l2b right both ways. Whole film: "Kejoti" (l1), "Tarice" (l6), "Na polje" (l12), the cta only as "uvijek kasnije na Šišanje". Lines cut out alone: "Kaj oti je" (l1), "kasnije" (l2), "Kjena ne, ja sam li" (l5), "napola glavi" (l10), "Napođem" (l12, Kenan's voice; the second reads "Napolje"), "Pošaljite to nekomu koji" (cta; right on v7, same take).

**NOT heard by anyone:** the sound was measured, not listened to.
**Weakest:** the frozen wide shot has a lot of floor and Kenan at the right edge; the trimmer hangs in front of Kenan's chest, then falls dark against the dark counter and lands close to the frame edge; Kenan has no head in the dead-stop shot; "Sutra?" is only 8 dB over the buzz; Tarik's face is small in l11; stand-in voices, Kenan and Tarik share one voice at two pitches.

**New sounds, all Freesound CC0, in assets/sfx/dl/** (licence read on each page, except the rewind: taken from ubaci-malog, whose REVIEW.md logs it as CC0): rewind https://freesound.org/s/162493/ · body fall https://freesound.org/s/346695/ · thud on wood https://freesound.org/s/447922/ · turning chair squeak https://freesound.org/s/804959/ · chair squeak https://freesound.org/s/540148/ · plastic thumps https://freesound.org/s/581278/ · plastic fall https://freesound.org/s/274457/ · hair clipper https://freesound.org/s/440997/ (made into trimmer-floor.wav by `tools/buzz.py`) · falling metal chair, used for the bumper https://freesound.org/s/411525/ · office chair roll https://freesound.org/s/523751/
**Tools changed:** `build.mjs` (per-line `pitch`; `with`/`late` for two voices at once; `mute`), `audio.py` (`env`: a volume curve on one sound; `mute` + `over`: a freeze cuts every sound but the marked ones).

## Round 4 (v9): owner on v8: "a lot better, generate voices then we will fix"
- All roles on ElevenLabs v4: Kenan = Ivan, Emir = Luka, Tarik = Martin (5 calls, 724 characters, 1 unused retry). Script and picture unchanged; the picture re-timed itself to the voices. Tempo 1.12 Kenan, 1.14 Emir/Tarik, l3 1.22, l10 1.2.
- Whisper large-v3 on the mix: every story line understood ("kasnije" for "kasni" under the crash lead-in); the outro reads "Pošalje" for "Pošalji". Measured, NOT heard.
- Not touched, waiting for the owner's notes: small figures in the crash wide, small Tarik on "Pa… kad sam već tu…".

## Round 5 (v10): "00:07 to 00:10 the barbers mouth is moving even though he does not talk / from fixes u can do myb 2 only"
- Mouth: `lib/people2d.js` set the open mouth's size only while talking, so a silent open mouth kept a stale size that differed per render worker. Now always set. Other films with this rig copy may have the same bug.
- Fix 2: camera on l11 closer on Tarik (k 1.92 → 3.0).
- Side changes: real mouth movement on Kenan's "Moj salon…" (the bug used to move it) and Tarik's l11. Crash wide untouched. Sound and timing as v9. Frames checked at 10 fps (6.8-12 s) and 5 fps (25.3-27.7 s).

## Round 6 (v11): "aint we at the start saying tarik is after this guy then later saying its tomorrow whats going on there"
- Real contradiction. l1/l2 are now "Brate, izvini što sam kasnio." / "Ma ništa. Niko ne kasni kao Tarik." (Luka 47 + Ivan 51 characters, no retry; tempo 1.3 / 1.24). 34.4 s. Camera on l2 lower so the two-line bubble stays off Kenan's face. Rest unchanged.
- Whisper: raw take "Tarik", on the mix "Tari" (the k lands under the start of the crash sound). Not heard by anyone.

## Round 7 (v12): "to change up the CTA. I don't know how much I like this blurry one because it's cutting so suddenly… one sentence leading to that new outro" (samo-sekunda's link CTA)
- New l13 to camera, picture sharp, then samo-sekunda's outro block (same CSS, copy "Klikni LINK u bio", chip, chairo.app). The blur eases in over 0.8 s (was 0.3), text 0.3 s later. 37.3 s.
- Ivan, 1 call, 132 characters, no retry, word-right on the raw take and the mix. Side effect: the "Pošalji/Pošalje" problem is gone with that line.

## Round 8 (v13): "conversation … a bit more condensed … small delay … between all chats … after second 'sta je ovo' there is a pause again until barber talks … video myb needs to be at like 1.1x"
- Script gaps cut (l4 0.4 → −0.06, l5 0.5 → −0.09, l11 0.42 → 0.08, l12 0.4 → 0.06, the others 0.04–0.06), pauses inside lines shortened, `speed: 1.1` for the whole film. 37.3 → 31.1 s. Measured quiet between replies ≤ 0.22 s, under 0.15 s for most.
- Kept: the freeze lead-in 1.29 s, the dive 1.48 s, the dead stop after "sutra" 0.67 s, the phone 2.0 s, the bumper 1.2 s.
- Whisper: every line understood on the mix ("Kenan" for "Kenane" once). Measured, NOT heard.

## Round 9 (v14): "when barber says 'termin ti je sutra' the trimmer scene is kept like 0.2s longer and trimmer pauses then, like stutters and stops for scene, then continues as the video continues"
- l9 gap 0.6 → 0.9 (scene +0.27 s real). Trimmer: buzz, two short cut-outs, then stops for ~0.35 s of full silence; starts again with "Sutra?" (cues tOff / tOn drive picture and sound together). 31.4 s. Nothing else changed.
- Checked at 30 fps and on the level curve of the final file. Measured, NOT heard.

## Round 10 (v15): "extend the trimmer scene for like .5s and make it have a third hope for life buzz in that scene or if needed extend it even more bcs its really short"
- Dead stop 0.79 → 1.68 s (+0.89): buzz, two stutters, ~0.33 s dead, one stronger last buzz (~0.24 s, louder and shaking harder), dead again ~0.33 s, cut to "Sutra?" where it runs again. 32.2 s. Nothing else changed. Measured, NOT heard.

## Round 11 (v16): "nah instead of the trimmer scene, lets just unzoom so they all in scene, and we pause the sound for a bit, then he continues with '..sutra"
- Trimmer close-up and stutter removed. After "Termin ti je sutra!" the camera pulls back (0.33 s) to Tarik, Emir and Kenan in one frame; all sound out for 1.15 s; the camera goes in on Tarik as he says "…sutra?" (same take, bubble with dots). 31.7 s. Read "he" as Tarik. Measured, NOT heard.

## Round 12 (v17): "we need some effect or sfe on that zoom out and a myb slight gasp from client in chair"
- Pull-back: whoosh-short + a short, soft impact-bass-1 when it lands (house sfx, copied from zadnji-put). Then silence, then Emir's gasp (Luka v4 `[gasps in shock] Ah!`, 20 characters, only the in-breath used) with his mouth open and a small start. Pause 0.14 s longer. 31.9 s. Measured, NOT heard.

## Round 13 (v18): "zoom out … should be a comedic pause … gasp is not timed properly at all … check how we do the comedic pauses (ubaci-malog) … some effect … not too long"
- ubaci-malog: record effect on the last syllable, all sound cut, straight onto the reaction (its slow PAUZA wide was dropped in its round 2). Done the same way here: rec-scratch (from nije-termin / vrati-reket) + HARD CUT to all three with a 0.15 s snap back on "sutra!"; Emir's gasp 0.36 s after the cut (was 0.82); ~0.4 s digital silence; HARD CUT to Tarik "…sutra?". Whoosh, bass hit and camera glides removed. Pause 1.13 s, 31.7 s. Measured, NOT heard.
- rec-scratch.mp3 has no source or license noted in the films it came from: not verified.

## Round 14 (v19): "get rid of this comedic pause … show the Tarik that crashed … open-eyed, shocked, looking into the barber, blinks once, we have the sound effect for blink … then continues as usual"
- Wide shot, record scratch, gasp and dead silence removed. Cut on the end of "sutra!" to Tarik close (k 2.95 → 3.12), eyes wide on Kenan; one blink 0.4 s in (0.14 s shut) with "Blink 01" (nomiqbomi, CC0, https://freesound.org/people/nomiqbomi/sounds/578325); 0.33 s later "Sutra?". Trimmer and street run on underneath. 0.86 s, 31.4 s. Measured, NOT heard.
