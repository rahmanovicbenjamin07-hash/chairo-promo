# SPEC · Ista svadba

GOAL: leads from shop owners: three barbers want the same Saturday off; with Chairo the requests sit in one list and the owner decides.
AUDIENCE: barbershop owners. Instagram/TikTok 9:16.
OUTPUT: 1080×1920, 30 fps, 47.4 s, narrator (2nd person) + character voices, funk bed, dialogue bubbles only, no captions.
ONE SELLING POINT: day-off requests in the app; who asked first is first on the list; nobody can book a barber on an approved day off.
LOOK: kod-njenih 2.5D (engine2d + people2d), one shop (Brko Barber); wall calendar UTORAK 15 / SUBOTA 16, clock 10:00 on Saturday.
CAST: Kenan (owner, 26, dry), Amar, Adnan, Faruk (barbers), Haris (groom, light blue cape), clients Tarik (green cape), Dino, Mirza.
STAGE: Kenan's chair x 0, Kenan 190, door −400…−130, stations AMAR 590 / ADNAN 970 / FARUK 1350.
TIME: Tuesday → Saturday (all gone) → rewind → Tuesday with Chairo → client books → Saturday (Amar works). Lines 24–25 reuse the camera of 13–14.
MOTION: shots in `SH` (episodes/svadba.js): cuts between angles, pans/pushes 0.35–0.6 s, a slow push in every shot.
APP: lib/svadba-app.js, three screens rebuilt from the app code: Zatraži, Zahtjevi, client booking wheel.
SOUND: edge-tts stand-ins (tools/edge-takes.mjs), music-funk.wav with dead stops at lines 4 and 27 and bass only under 13–17, one real sound per event.
OUTRO: glass over the playing shop, "Napiši FRIZER u komentar" + one white label.
BANNED: ElevenLabs (until the owner says so), wedding scenes beyond the one photo, logo/counter in the outro, invented app copy.
