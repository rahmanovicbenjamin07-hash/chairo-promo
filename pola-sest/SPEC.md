# SPEC · Pola šest

GOAL: FRIZER leads. A cancellation at 17:30 is a panic without Lista čekanja, and nothing to do with it.
AUDIENCE: barbers. Instagram/TikTok 9:16.
OUTPUT: 1080×1920, 30 fps, 46.8 s, voices + funk bed, dialogue bubbles only, no captions, no bubble for the Narrator.
ONE SELLING POINT: the waitlist tells everyone who asked for that day, and the first to book gets the slot.
LOOK: vjeran-frizeru / kod-njenih 2.5D (engine2d + people2d + W2 panels), one room (Brko Barber), Friday evening and Wednesday midday.
CAST: Kenan, Emir (red cap, blue jacket), Dino (orange), Faruk (half cut), Haris (green; id `amar` in the code), Tarik (yellow), Mirza (asleep), two unnamed men (ids `haris`, `senad`; the other two of the five).
STAGE: chair x 0, Kenan right, door left, clock and calendar on the back wall. Clients elsewhere exist only as bordered panels.
MOTION: camera track `SH` in episodes/pola-sest.js; moves 0.5–0.6 s, slow push in each shot. The opening and line 21 share the cameras OPEN/OPEN2.
APP: lib/app.js = waitlist step rebuilt from booking-flow-modal.tsx + bs/bookings.ts against the two PNGs in source/; pushes from send-push/copy.ts; Chairo icon and launch screen on line 18.
SOUND: edge-tts stand-ins (tools/edge-takes.mjs), music-funk.wav with three dead stops, one real sound per event (credits in assets/sfx/dl/CREDITS.md).
OUTRO: A, Narrator over glass: "Hoćeš ovo u svoj salon? Napiši FRIZER u komentar i dobiješ besplatno."
BANNED: ElevenLabs until the owner asks, sr-RS, invented app copy, floating phones, the price step, "mašinicu spustio".
