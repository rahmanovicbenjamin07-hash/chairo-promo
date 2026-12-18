# SPEC · Tier lista (tier-lista)

GOAL: comments arguing about the tiers + barber leads ("Napiši FRIZER u komentar").
AUDIENCE: barbers in BiH, young, on TikTok/Reels; their clients argue in the comments.
OUTPUT: 1080×1920, 30 fps, 38.8 s, renders/vN.mp4.
ONE SELLING POINT: your S-tier clients get their own price (Posebni klijenti, −20 %), and every 6th visit is free (Kartica vjernosti); no-shows don't count.
LOOK: kod-njenih 2.5D drawn engine (lib/engine2d.js + people2d.js), people big, no moving mouths, bubbles beside the speaker (top ≥ 420 px), narration without bubble. Mirror tier list: six tape strips S red, A orange, B yellow, C lime, D green, F blue; "KLIJENTI" in white marker; polaroids with drawn faces. B stays empty.
OBJECTS: Kenan (barber, clipper in his right hand all film, free hand for polaroids + phone), Haris in the chair, Tarik + Dino on the bench; clips: Senad (DM only), Faruk + son, Edin (long hair) with a photo, Adnan, Mirza. Phone: HandPhone grip rig + IPhone, real app screens (lib/app-tier.js: Ponuda → Kartica vjernosti, Posebni klijenti, sheet "Novi posebni klijent" with % popusta 20, InfoTip note).
MOTION: each tier = slap polaroid on its row → ONE smooth push into the photo (0.6 s, zoom of #glwrap + the clip set drawn inside the photo rect, engine sh.zoom/sh.pip) → clip ~2 s → the same move back out. Cuts only between shop framings (tier two-shot / bench / two-shot / phone).
SHOTS: TS (tier + Kenan + Haris) l1–l4; bench l5–l6; two-shot l7; bench "eto"; TS l8–l14 (C, A, S clips); two-shot l15–l16; APP (phone off the shelf, turned to us) l17; bench l18; APP l19 (scroll up to Kartica vjernosti, tap ⓘ → note); two-shot l20; TS l21 (Haris's polaroid stuck in A); glass outro over the still-playing shop.
SOUND: free edge-tts voices (tools/edge-takes.mjs), funk track with dead stops (stopA/B/C), one sfx per event (slap, door bell, buzz, clipper on/die, chime-tight on taps' result, key presses, cash, stars, ooh-fade, laugh).
BANNED: SMS, in-app payments, ElevenLabs, logos/counters/pill chips in the outro, sitcom reveals, boomer jokes, religious references.
QA: 0.2 F · 1.6 F clip (DM) · 5.6 D clip · 7.5 bench · 13.2 C phone · 17.0 A clip · 18.5 "Ti ne javiš" · 21.8 S pay · 22.8 stars · 26.0/27.5/28.8 phone add Mirza −20 % · 32.0 InfoTip · 33.8 "Jesam li S?" · 35.5 Haris in A · 36.5 outro. Plus every 0.5 s (snaps/h).
