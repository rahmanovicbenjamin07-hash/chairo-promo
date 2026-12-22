# Chairo — "Ovo niste vi" · SPEC

Script, staging and owner decisions: `NARACIJA.md` (approved). This file is the short brief.

GOAL: Everyone has one terrible passport photo they carry for ten years. Laugh at it, then see the one-minute way to not repeat it. Leaves with: "Pošalji ovo nekome ko ima najgoru sliku u pasošu."
AUDIENCE: young clients in BiH on TikTok/Reels; Bosnian; speech in bubbles, so it reads with the sound off.
OUTPUT: 1080 × 1920, 30 fps, 46.9 s (speed 1.1 in `config.js`). Every time comes from the voices (`episodes/film.js` cues).
ONE SELLING POINT: booking a named barber for today in the app: Kenan → Fade → 18:00 → Zakaži · 20 KM → Zakazano.
LOOK: the platio-na-maturi 2.5D drawn engine. The photo is a white-bordered card that stays on the same pixels while places and years change behind it.
OBJECTS: Tarik (2016–2026), counter clerk, policeman, bank teller + colleague, receptionist, registrar, Lejla, Kenan; passport, photo, punch, calendar per year, held phone.
MOTION: places pass behind the still photo through a door/shutter/light seam; bubbles stay still after they pop in; no idle camera drift.
SHOTS: airport → bathroom 2016 → counter, flash → bank 2018 → hotel 2021 → wedding 2024 → counter 2026, punch → bathroom, booking → Kenan's shop → counter, second flash → airport → glass outro.
SOUND: free edge-tts voices, NO MUSIC (outro included), a room bed per place, one real sound per event, silence only in the written pauses.
BANNED: music · repeated footsteps · floating phone · drifting bubbles · enlarged app UI · real coat of arms · anything essential in the bottom 20 %.
QA (film seconds, v7): 2.72 back from the passport push-in · 9.37 snip · 12.61 flash · 12.89 closed · 18.70–19.37 hotel copies · 19.76 fold · 19.98–20.22 into the pocket · 20.32 pat · 25.73 punch · 29.82–33.08 booking · 36.71 flash 2 · 40.03 shutter · 40.79 passport open
