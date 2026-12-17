# SPEC · Vjeran samo frizeru

GOAL: show Kartica vjernosti (every 6th visit a free Šišanje, counted by the app) through a couple's fight the barber wins with one dry line.
AUDIENCE: barbers and their clients. Instagram/TikTok 9:16.
OUTPUT: 1080×1920, 30 fps, 33.3 s, voices + funk bed, dialogue bubbles only, no captions, no narrator.
ONE SELLING POINT: the app counts completed visits and gives the reward by itself; "Ja samo šišam."
LOOK: dolazim-27 / kod-njenih 2.5D (engine2d + people2d), one room (Brko Barber), December evening outside, clock 18:42.
CAST: Kenan (dolazim-27 look, unchanged), Emir (hair `half`, light blue cape), Ona (red coat, long hair), bench: Dino, Tarik, third man.
STAGE: chair x 0, Kenan right, Ona left, door behind her, bench left of the door (depth 1230), mirror for Dino at its left end.
MOTION: 26 framings in lib order in `SH` (episodes/vjeran.js): cuts between angles, pans/pushes 0.3–0.5 s inside an angle, a slow push in every shot.
APP: lib/home-app.js = Početna from home.tsx + loyalty-stamp-card.tsx + hero-card.tsx (today's booking 18:30, "Sad", "0 KM"); Chairo icon → launch screen on line 14.
SOUND: edge-tts stand-ins (tools/edge-takes.mjs), music-funk.wav with two dead stops, one real sound per event.
OUTRO: glass over the playing shop, one line + white label.
BANNED: ElevenLabs, sr-RS, invented app copy, floating phones, constant smirk.
