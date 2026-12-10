# Zaradi više, radi manje · REVIEW

## Round 1 (2026-12-08) · v1
BRIEF (verbatim): "create me a video which will prove to users in this format, which will prove to users that this
application can make them earn more while having to work less." (Context: trideset-prvi v1 — "something about this video is
so far… what's even the point of this video?")

BUILT: 16 lines (NARACIJA.md), close shots, register + calendar as the proof, night tint for the hours, real app flow,
two lock-screen pushes (Novi termin / Termin uskoro), shutter in daylight, blurred end card.
MEASURED: npm run check 0 errors; renders/v2-final.mp4 (v1 had a 0.93 s frozen hold on Mirza's sofa → push-in added) →
video/Zaradi više v1.mp4: 1080×1920, 30 fps, 35.3 s, −14.1 LUFS, TP −1.0 dBTP; freezedetect: none. Frames from the real mp4
checked: register text fits (140,00 / 160,00 / −20,00 / +540,00 KM), sign never cut by the bar in the street shot.
NOT VERIFIED: voice not ASR-checked (stand-in); real-device TikTok/IG view.
WEAKEST SHOT: v04 DM inbox rows are small at phone scale 0.86 (the badge carries it); the Kenan card portrait in the
booking flow's step 1 reads as a blank face at this size.

## Round 2 (2026-12-08) · v2
NOTES (verbatim): "I liked everything, but at the part where you says then you created so that every user can can appoint
through their phone, that doesn't make sense to be compared with the missing term appointments. How I would say it as like I
want you to say because of the chairo. Because of the chairo notification for the users, for the clients, I don't know,
appointment, they don't miss your appointments next time, or things like that. And also for the like money count, I don't know
how accurate like 140 Bosnische mark is like how accurate that is, so try to like either avoid it or make the number more reliable."
CHANGED: see NARACIJA.md v2. Each fix line now names its leak (Senad → self-booking; Mirza → "zbog Chairo obavijesti…").
No absolute daily income any more: only the delta from the visible price (2 × 15 KM = 30 KM/day, × 27 days = 810 KM).
MEASURED: check 0 errors; renders/v3-final.mp4 → video/Zaradi više v2.mp4: 35.7 s, −14.0 LUFS, TP −1.3 dBTP, no frozen stretch.
NOT VERIFIED: stand-in voice by ear ("Sa Čerom", "Čero obavijesti").

## Round 3 (2026-12-08) · v3
NOTES (verbatim): "at the end you say like you just created chairo. I would like change it so it suits the video more… Also at
the pricing, the 20 Bosnian mark … is overflowing. The fade plus beard also, maybe let's try with a different color… I don't
know how red will work on this. … at the top the icons, okay, just I do something else, just do what I said from above."
CHANGED: v15 → "Više zarađuješ, manje radiš. To je Chairo."; price board wider (240) + 18 px rows, "20 KM" now inside the frame;
"Fade + brada" row muted red. Top icons untouched (owner said skip).
MEASURED: check 0 errors; renders/v4-final.mp4 → video/Zaradi više v3.mp4 (+ TikTok 12 Mbps): 36.3 s, −14.0 LUFS, TP −1.3 dBTP.
Board frame at 12.2 s from the real mp4: all three prices inside the board.
NOT VERIFIED: stand-in v15 by ear (the two sentences run close: squeezed 0.74 s).

## Round 4 (2026-12-08) · v4
NOTES (verbatim): "remove the background that we are currently using. We are going to use it only for the other videos. …
at the beginning I don't get a hook, like I'm not hooked. I don't know why I'm watching this… Only from the half of the video
you mentioned that your pay… Until then, you didn't mention it even." (background = the lock-screen wallpaper, asked.)
CHANGED: hook line v00 + register/calendar picture (NARACIJA v4); Kenan stands behind the register for the build and is
placed back at the chair inside the v01 whip; cut1 moved after that whip; sticker 1 now starts with v01. Lock wallpaper → CSS
matte blue waves; assets/img/lock-wall.jpg deleted from this film only.
MEASURED: check 0 errors; renders/v5-final.mp4 → video/Zaradi više v4.mp4 (+ TikTok): 39.3 s, −14.0 LUFS, TP −1.3 dBTP,
freezedetect none. Frames 2.4 s (−810,00 KM, red month) and 22.6 s (new wallpaper) checked from the mp4.
NOT VERIFIED: stand-in v00 by ear (two sentences squeezed −0.67 s).
WEAKEST SHOT: the hook frame has no motion besides the counter and marks; snow flakes are the only other life.

## Round 5 (2026-12-08) · v5
NOTES (verbatim): "I said I want you to use the red as the main color. Right now we have a blue… at the top, these icons that
are changing, can we maybe put a question mark on the money one? Also, can you add… sound effect to the getting messages? Also
make the music bit… quieter… I like the snowy like theme right now that we have."
CHANGED: house + shop blues → matte reds via config.recolor (world.js rc(): wainscot, chairs, counter, cabinet, lamps, sign,
trims, sofa; Kenan's apron); phones, bar, brand light blue (✓, +KM, end card) untouched; snow kept. Money icon: red "?" badge
from hookN until moneyGrn (film.js + .qm CSS). v04: a notification ping on every DM row (dm0–dm9, vol 0.10–0.13, 0.35 s), the
count4 haptic dropped. Music 0.3 → 0.2 (−3.5 dB).
MEASURED: check 0 errors; renders/v6-final.mp4 → video/Zaradi više v5.mp4 (+ TikTok): 39.3 s, −14.0 LUFS, TP −1.4 dBTP,
freezedetect none.
NOT VERIFIED: the ping density by ear (10 pings in 1.1 s).

## Round 6 (2026-12-08) · v6
NOTES (verbatim): "the brand color and everything should look red. The blue parts that are left, make them green. Parts like
the icons on the top. I don't know what else is like blue, but at the end scene should have it like green and things like that."
CHANGED: every leftover blue → green (#5FBF84 light, #2E8B57 mid, #1E4D33 dark, #0F3320 ink): bar background + ✓ slots + ✓
badges + Chairo bar logo ring; end card (tint, logo ring, "besplatno", seats pill + number); mid stickers ("Napiši u komentar",
avatar ring); register +KM look; calendar ✓ marks; sign lettering gradient; lock wallpaper waves; DM dot/avatars, chat bubble +
back arrow; config brand colour. World: clock-rim edge, facade band, card terminal, sign back → recolor map.
KEPT blue on purpose: the winter sky, window + mirror glass, the night tint (night).
MEASURED: check 0 errors; renders/v7-final.mp4 → video/Zaradi više v6.mp4 (+ TikTok): 39.3 s, −14.0 LUFS, TP −1.4 dBTP, no freezes.
