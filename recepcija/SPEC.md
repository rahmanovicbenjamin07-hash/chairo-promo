# Chairo — "Recepcija" · SPEC (ulica style)

<!-- Style is fixed: read STYLE.md. This brief only says what THIS story is. Keep each field short. -->

GOAL:
Hook "Nije X, nego Y": the barber is a receptionist with scissors (phone, DMs, reminder calls, rescheduling) while a half-fade client waits;
he fires the receptionist (the desk rolls down the street) and clients book, get reminded and reschedule themselves. "Ti si opet frizer."

AUDIENCE:
Barbers / shop owners in BiH, TikTok/Reels, sound on (one-word captions carry it with sound off too). Goal: FRIZER comments (leads).

OUTPUT:
HyperFrames, 1080 × 1920, 30 fps, ~24.5 s (speed 1.025). Every time comes from the voice (config.js → cues). Lines run end to end.

ONE SELLING POINT:
Clients pick a free time and book themselves; barber gets "Novi termin"; client gets "Sutra imaš termin" the evening before; a move sends "Termin pomjeren".

THE CHAIN (no feature bar in this film):
  v01  recepcioner sa makazama · desk, bell ding, headset, "Brko Barber, izvolite!"
  v02  half-fade client waits · re-hook whip, clock spins 20 min
  v03  phone + DMs · ring, two DM cards
  v04  calls Mirza, moves Senad · Mirza on sofa; sveska 17:30 → 18:00; watch tap
  v05  fires the receptionist · box, props fly, desk rolls out (hit)
  v06  client books himself · Mirza POV phone flow → Zakazano
  v07  reminder · Kenan "Novi termin" → Mirza "Sutra imaš termin"
  v08  move from the app · Senad POV 17:30 → 18:00 → Kenan "Termin pomjeren"
  v09–v11  payoff · clipper swoop, "Konačno." (client), wide: opet frizer

NEW PIECES:
Reception desk on casters (+box), desk bell, key board, sveska + pen hand, headset/vest/ear-phone groups on Kenan,
half-fade client (hLong) with crossed arms + watch, Mirza's room props, POV held phone with lib/hand.js rigs (3 holders).

SOUND:
Stand-in edge-tts Goran +15 % (client line: hr-HR-SreckoNeural). One sfx per beat. Music: synth arc 118 BPM at 0.32
(Dm stress groove → hit on "otpustio" → F-major lift on the app → bigger from "Ti si opet frizer").

END:
Glass-blur quick CTA over the still-playing wide: Napiši / FRIZER / u komentar / chip "i dobij aplikaciju besplatno" / chairo.app. No wordmark.

QA (cue names to snapshot):
bell1, whip2 (re-hook), ring3, whip4, strike4, fire5, roll5, phone6, done6, ban7k, ban7m, tapP8, ban8, whip9, fresh10, wide11, cta
