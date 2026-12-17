# SPEC · Anketa

GOAL: FRIZER comments from barbers. Clients think booking is easy because the barber carries it; Chairo is the last client's answer.
AUDIENCE: barbers in Bosnia. Instagram/TikTok 9:16.
OUTPUT: 1080×1920, 30 fps, 39.0 s, voices + funk bed, dialogue bubbles only, no captions, no narrator.
ONE SELLING POINT: the client books himself; the barber answers nothing ("Sam se upisao.").
LOOK: kod-njenih 2.5D (engine2d + people2d). Street (four façades) and shop (Brko Barber), clock 17:12, Wednesday 16 December.
CAST: Kenan (frizer), Faruk (hair `halfcut`, finished on line 21), clients Mirza (blue), Dino (orange), Tarik (green), Edin (dark coat, beard); five men on the bench; reporter = hand, red sleeve, plain foam mic.
MOTION: one camera track `SH` in episodes/anketa.js: 7 hard cuts street/shop, pans and pushes inside a shot, mic to the lens on line 22.
APP: lib/app-screens.js: booking wheel → Zakazano (Edin), push + Raspored Pet 18 (Kenan), generic Poruke and incoming call.
SOUND: edge-tts (tools/edge-takes.mjs), music-funk.wav with one stop on line 21, one real sound per event, fx held under the voice (`fxFloorDb`).
OUTRO: glass over the playing shop, "Napiši FRIZER u komentar" + "i šaljemo ti Chairo za tvoj salon".
BANNED: ElevenLabs, narrator, WhatsApp/Viber/Instagram look, logo or pill in the outro, needy Kenan.
