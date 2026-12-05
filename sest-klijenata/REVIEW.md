# Šest klijenata: review

## Round 1 (v1 → v2), 2026-12-03

Delivered: `video/Šest klijenata v2.mp4` (= renders/v2-fixed-final.mp4)

### Measurements

| What | Value |
|---|---|
| Length | 39.07 s, 1080×1920, 30 fps |
| Loudness | −14.0 LUFS integrated, −2.0 dBTP true peak |
| Voice over music | 17.8–19.7 dB under every line |
| `npm run check` | 0 errors. Warnings: the `.sweep` z-index −1 lint, a THREE shader console warning, and #e-word sitting at y 1408–1500 (inside our 1520 limit, accepted). |
| Black frames | 0 (blackdetect on the delivered file) |
| Loop | Last frame vs frame 0 is the same 6-grid. SSIM 0.945 in the video, 0.966 in stills. The grid sits ~10 px higher on frame 0 and card 1 is mid-blink. |

### Changes in v2

- **Gallery dive:** card 1 now draws over its neighbours while it opens (renderOrder).
- **Client 2 cut:** the 360° orbit went behind Kenan (yellow back, black void). It is now a side swing to −1.3 rad and back, with a stronger cutSwap pulse.
- **Client 2 pinch:** the "samo malo" hand was off-frame; the arm is raised into frame.
- **Chats:**
  - Kenan's chat open: there was ghosting, so the opacity is now instant and the lock screen hides later.
  - Mirza's phone used to arrive with a black screen; the chat now shows before the rig flies in.
- **Brand turn:**
  - The white flash as Kenan's phone flew past (16.53–16.67) is gone: a smaller scale-up, the screen dims, and an earlier fade.
  - #pd-scr and #pa-scr went fully black when their filter tweened from "none". They now use fromTo brightness(1).
- **Sleeping Kenan** was unreadable and the "z" sprites drew as dark squares. The head is rolled towards the camera, the side camera has a dutch tilt, and GTAO is off in the bedroom.
- **Client 4:** his forearm read as a long tube. The elbow is higher, and the sleeve is slimmer and darker.
- **Client 5** was a legless pill. He now has legs and shoes, and stands clear of the door bar.
- **Bench people:** their arms were straight. They are now bent.
- **Client 6** was out of frame during v10. It is re-framed: the camera swings to the calendar for the 2024 → 2026 flip, then to Kenan for the blink (kBlink = calFlip + 1.0).
- **Loop:**
  - The shop wobbles are quantised to whole cycles over the film (QW), and the clock and daylight blend back to the frame-0 hour after gBack.
  - The end mark fades from filmEnd − 0.42, so it is gone on the last frame.
- **Renderer glitch:** both renders had one black frame at frame 86 (2.867 s). It did not appear in qa-snap stills; it is a capture glitch (the BeginFrame calibration timeout warning). It was patched with ffmpeg `freezeframes` (frame 85 repeated) into renders/v2-fixed.mp4. If v3 is rendered, check frame 86 again.

### Not heard

- The audio was only metered, never listened to. Line timing, music ducking and SFX level were judged from numbers and cue maths only.
- The voice is still the edge-tts stand-in (Vesna). The real Sara v3 takes (see NARACIJA.md) will change line lengths. Re-run timing, then check v07 especially.

### Weakest shots

1. **Bench and client 5 (26.5–29.1):** simple capsule figures. They read as mannequins next to the sculpted clients.
2. **v07 (19.3–21.0):** link → Kenan → Šišanje → 08:00 → done in ~1.7 s. Every tap answers at once, but it is dense for a first viewer.
3. **Sleeping Kenan (22.9–23.4):** the face is mostly beard; it reads as asleep only because of the "z z z".
4. **Night bedroom wide (13.5–14.0):** the phone on the nightstand is small until the dive starts.
5. **Client 4's arm** still reaches up from low on the cape, and the cape logos read big.
6. **Safe zones:** the 800 px phones touch the margins (status bar and composer), the same accepted cost as in dedo-hamo. The calendar flip (33.0–33.6) drifts into the right button zone as the camera leaves it. Nothing important sits under the buttons.

QA material: snaps/audit1 (v1: sheets, 15 fps strips around every whip, dive, tap and zoom-through, safe-zone sheet, loop) and snaps/audit2 (v2: sheets, loop).

## Round 2 (v2 → v3), 2026-12-03

Delivered: `video/Šest klijenata v3.mp4` (= renders/v3c-final.mp4)

User direction: the grid is the hub; zoom into a client's card, then normal stable framing inside his segment (no camera-flow rule for this film); faster; better quality and look.

### Measurements

| What | Value |
|---|---|
| Length | 35.40 s (v2: 39.07), 1080×1920, 30 fps |
| Loudness | −14.0 LUFS integrated, −1.9 dBTP true peak |
| Voice over music | 18.4–19.7 dB under every line |
| `npm run check` | 0 errors (1 lint warning, unchanged: the `.sweep` z-index) |
| Black frames | 0 (blackdetect); no single-frame luma spikes (YAVG scan of all 1062 frames) |
| Loop | Last frame vs frame 0: the same 6-grid, SSIM 0.958 |

### Changes in v3

- **Grid hub:** each client = a 0.52 s zoom into his numbered card, then a 0.42 s pull-back + 0.08 s hold. The zooming card shows its segment's own live shot, dissolving in over the idle portrait (card 3 dissolves into the bedroom, card 5 into the glass door). The fly-out window, both whip-pans, the orbit dive and all Hermite camera tracks are gone. The end is still the grid (the loop).
- **Inside a segment:** stable framings with hard cuts and a gentle drift (a slow push plus a few mm of sway). Close-ups on every punchline: client 1's three hairs, Kenan's look, client 2's tear, client 6's cobweb, the calendar flip, Kenan's blink. The footballer photo and Kenan's lock screen now cut in centred and big (800 px) instead of flying in.
- **Speed:** voice +12% → +18%; gaps 0.15–0.55 s (v08 1.45 s, filled by the push → sleep → pull-back). Booking taps keep v2's spacing (0.4 / 0.38 / 0.42 s). Kenan's push now lands on "a ti", the sleep close-up on "spavaš".
- **Look:** a soft key area light (camera-left, high) and a cool rim area light (behind right) in the shop; a slight split-tone grade (cool shadows, warm highlights). Close-ups use a wider aperture, so shelves blur.
- **Open items fixed:**
  - the bedroom wide is now shot from beyond the nightstand: Kenan's face and the lit phone are both in frame;
  - Kenan's hair in bed is a lighter brown (0x6a4429), so it reads brown in moonlight;
  - client 5's box hip ("belt") is now a rounded ellipsoid.
  - Client 2's pinch hand sits inside the frame now, and Kenan's look at camera turns in 0.4 s (it was 0.9 s and landed mid-blink).
- **Bug found (and the real cause of the old "renderer black frame"):** the `#glwrap` filter was one GSAP keyframes tween over the whole film. On seeks it resolved to `brightness(0)`; v3 rendered frames 2–49 black (qa-snap stills too, so it was the page, not the capture). It is now one `tl.set` per frame. Noted in README §5 and `_template/README.md`.
- **Live-card artifact:** the window's HDR sprites (sun/moon/plane) rendered raw into the live card turned into a rainbow square (v3b, 23.6 s). They are hidden for the live card render only.
- Renders: v3 (black frames 2–49, not delivered), v3b (rainbow sprite, not delivered), v3c (delivered).

### Not heard

- The audio was only metered, never listened to. The music re-timed from the timeline; the whooshes now sit on the 6 zoom-ins plus the last pull-back.
- The voice is still the edge-tts stand-in. Sara's real takes will change line lengths, so re-run `npm run build` and check the v07 tail (push → sleep → pull-back) again.

### Weakest shots

1. **Grid hold for v01 + v02 (0–4.2 s):** the cards idle and the camera pushes slowly, but nothing else happens for 4 s. It is the hook; a card "pick me" wiggle on "jedan od njih" could add life.
2. **Bench (25.5–26.9):** a foreground counter with a spray bottle fills the lower third; the four people read, but the frame is busy.
3. **Client 6 close-up (28.4–30.6):** 2.2 s on one framing. The cobweb reads at the lower right, the mop is cropped at the top, and the cape logo peeks in at the bottom-left corner.
4. **Card dissolves (12.2 s card 3, 21.0 s, 24.4 s card 5):** mid-dissolve, the small card briefly shows a double image (a portrait plus the bedroom or door). It reads as a transition, but it is visible at 15 fps.
5. **Client 2 side shot (9.2–9.75):** the clippers are mostly hidden behind his long hair; it reads as "the cut starts" mainly through the falling hair and the sound.
6. **Safe zones:** the 800 px phones still reach x 940 (into the right button column, x > 900), the same accepted cost as v2. Nothing important sits in the top 200 px or below y 1520. The bedroom phone sits around y 1380.

QA material: snaps/r11–r14 (stills during the build), snaps/audit3 (v3c: 4 fps sheets, zoom/ 15 fps strips around all 7 grid zooms, loop).
