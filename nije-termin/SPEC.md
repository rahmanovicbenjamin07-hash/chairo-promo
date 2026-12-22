# SPEC: Nije bio termin (`nije-termin`)

**GOAL:** Comedy that ends on the Chairo turn: a barber who answers "Jesi slobodan u petak?" like a booking request learns to put bookings in a link, and then misreads the same question again.
**AUDIENCE:** Young Bosnian Instagram/TikTok viewers (the views), and barbers who book through DMs (the leads, via the CTA).
**OUTPUT:** 1080×1920, 30 fps, 30.56 s including the CTA, Bosnian, edge-tts stand-in voices.
**ONE SELLING POINT:** With "Zakaži se ovdje" + a chairo.app link in the bio, real bookings come in as a "Novi termin" push, not as DMs.
**LOOK:** kod-njenih / jesi-budan flat 2.5D world (`lib/termin2d.js`), a clean family barbershop (warm wood floor, green wainscot, analog clock, CIJENE board). Matte colours, no glow. Kenan identical to jesi-budan. Amra is jesi-budan's Amra in an emerald date dress (`TOP.dressS`), red heels, lipstick, gold earrings.
**OBJECTS:** Kenan, Amra (date look, plus a pink-tee home look in the insert), Tarik (hook client), Edin (payoff client), two red chairs, door with a bell, wall clock, three held iPhones (`#rigK` Kenan right hand only, `#rigG` Amra under the cape, `#rigB` Kenan at night).
**MOTION:** A multiplane camera with face framing. Whips (0.16 s, blurred) between time jumps, pushes on reactions. Something changes every ~0.7 s. All motion is eased, nothing linear.

## SHOTS (per voice line; times from timing.js)
| t (s) | line | on screen |
|---|---|---|
| 0.00 | (hook) | Kenan mid-fade on Tarik. His phone is low in his free hand and Amra's DM banner "Jesi slobodan u petak?" is already lit at frame 0 |
| 0.05–1.53 | a1 Amra "Jesi slobodan u petak?" | Slow push. Thumb taps the banner at 1.55 |
| 1.65–2.94 | k1 Kenan "Jesam, dođi u 8." | Chat opens: her story heart and "Baš ti lijepo stoji ova frizura ♥♥", with a stripe on the hearts. Tarik glances down at the phone. Kenan keeps his eyes on the fade. Reply sent at 2.90 |
| 3.22–4.47 | (insert) | Whip to Amra's room: pink tee, phone at her chest, hearts rising, the emerald dress on its hanger |
| 4.47 | (Friday) | Whip to the wall clock at 20:00, then to the door |
| 5.32–6.69 | | Door bell. Amra walks in dressed for a date (perfume puff) and sits |
| 6.81–7.09 | | Kenan throws the cape on her in one move. Music dead stop |
| 7.19–8.68 | k2 Kenan "Šta radimo, malo sa strane?" | Punch-in on her face |
| 8.98–10.78 | (10 s) | Clock second hand ticking. Two-shot: her face goes door → up → resigned smile. Kenan's one small "innocent" look holding the trimmer |
| 10.78–11.73 | a2 Amra "…samo vrhove." | Two-shot |
| 11.95–14.50 | f1 Lejla "ŠIŠA TE??" · f2 Ajla "Rekla si da je spoj!!" | Her phone from under the cape: group chat "Cure". Her eyes go phone → him |
| 14.85–18.1 | (that night) | Kenan alone in his own chair, 22:40. "Uredi profil": "Fade · brada · DM za termin" selected and deleted, "Zakaži se ovdje ↓" typed, link "chairo.app", Gotovo, the profile shows the bio and link |
| 18.1–19.7 | | Monday 11:20, cutting Edin. "Chairo · Novi termin · Mirza: Fade, sri 23.12. u 17:00" lands. Kenan glances and gives a small smirk/nod |
| 19.85–21.33 | a3 Amra "Jesi slobodan u petak?" | Her banner stacks on top of the push |
| 21.45–22.57 | k3 Kenan "Zakaži se u Chairu." | Chat (history shows Tuesday's exchange). Kenan is smug |
| 23.02–24.35 | a4 Amra ★ "Ne za šišanje, budalo." | Music dead stop. The phone pushes in on her line |
| 24.4–25.35 | (realisation) | Close on Kenan: stunned → caught with himself, head drops. The trimmer stops, then Edin looks up |
| 25.40–29.96 | CTA (Kenan) | Glass over the still-running shop: gold "Napiši u komentar ↓", "Koliko tebi / dnevno stigne / „jesi slobodan”?", "Pošalji ovo frizeru / kojem treba aplikacija.", pill "Frizeri: Chairo je besplatan · link u biu" |
| 30.56 | end | 0.6 s after the last word |

**SOUND:** music-funk.wav with dead stops at the cape (7.07–11.77; the clock ticks fill it) and before ★ (22.90–24.62). One soft real SFX per beat (clipper hum, key clicks, whoosh, door bell, perfume spray, cape flap, pops, Chairo buzz). Voices at -19 LUFS, mix -14 LUFS.
**BANNED:** ElevenLabs, Instagram branding, alcohol/pork, romance beyond a crush, moving mouths, floating phones / .hshadow, glow, features Chairo doesn't have.
**QA times:** 0, 1.0, 1.9, 2.6, 3.9, 4.8, 5.6, 6.9, 7.4, 8.3, 9.4, 10.4, 11.2, 12.8, 14.0, 15.3, 16.3, 17.5, 18.6, 19.5, 20.5, 22.0, 23.5, 24.8, 26.5, 30.0
