# Chairo — "Najjači dan u sedmici" · SPEC

GOAL:
Feel: a barber works six days a week and cannot say which one actually pays — a small sting of "I should know this".
Learn: Analitika → Posao (Sedmica) shows earnings (ZARADA), the week's bars and, under "Kad je najviše posla", the busiest and the quietest day.
Viewer leaves with: "Znam svoj najjači dan, a najmirniji ne moram ni raditi." Then: "Hoćeš li je za svoj salon? Napiši FRIZER u komentar i dobij je besplatno!"

AUDIENCE:
Barbers and salon owners in BiH, scrolling Instagram/TikTok. Bosnian (ijekavica, casual). Sound often off: the hook and the answer are big type; the app part is self-explanatory (header, stripes, the real copy).

OUTPUT:
HyperFrames, 1080 × 1920 portrait, 30 fps, ≤ 36 s (user OK past 30 s for the CTA; animatic 24.76 s). Every time comes from the voice (config.js → cues).

ONE SELLING POINT:
Analitika → Posao: "ZARADA" for the week, the weekday bars (P U S Č P S N, završeno / zakazano) and "Kad je najviše posla": "Najviše posla · Petak, 16–19 h · uvijek pun", "Najmirnije · Utorak, 9–11 h · 4 slobodna termina". (Board: `dizajn.html` §4 Salon — analitika; screens copied verbatim by `tools/dz-extract.py` → `lib/dz.js`.)

LOOK:
komentar/poziv family. Cream ground `#F2EFE6`, full light on frame 0; huge Plus Jakarta Sans 800 ink type in the top half, the real iPhone (`lib/iphone.js`) with the Posao screen already below it. The app part: the phone grows to full frame on the cream ground. No people, no illustration. CTA and brand close on dark `#141414` exactly as poziv (kicker "Besplatno / za tvoj salon", comment pill, 3D FRIZER, comment stream, yellow chip). Logo draw closes.

OBJECTS:
- `hook-q`: "Znaš li koji ti / je dan najjači / u sedmici?" (words land as spoken, word 1 on frame 0).
- `hook-a`: "Većina frizera / ne zna." (replaces the question).
- `phone`: iPhone 16 Pro, clock 09:41, page 1 = board "Posao" (Sedmica), page 2 = board "Posao · skrol"; nav pill + home bar are one persistent layer.
- `stripe`: white band behind the text (text keeps its colour), as in poziv.
- `dark`, `cta` (kicker, pill, big FRIZER, chip, stream), `brand` (logo, "Chairo", two lines, chairo.app).

MOTION:
- One continuous move: the phone drifts under the hook type, then grows to full frame (≈1.95×, whole phone in frame) in one 1.0 s ease while the answer dissolves.
- Header first (Analitika / Posao / Ova sedmica held ≥ 0.4 s), then stripes: ZARADA → the band sweeps the week and rests on Petak (others step back to 32 %) → the page scrolls up (0.7 s, first page drifts) → band over "Najviše posla · Petak" → band over "Najmirnije · Utorak".
- No titles above the phone during the app; type never moves while read; effects dissolve; cuts only to dark (CTA) and the brand hand-over (poziv code).

SHOTS (by voice line):
  v01  hook — frame 0 full light: first word "Znaš" + the phone with Analitika below; words land as spoken  ·  VO "Znaš li koji ti je dan najjači u sedmici?" · music from frame 0
  v02  the question dissolves, "Većina frizera / ne zna." lands word by word  ·  VO "Većina frizera ne zna."
  v03  the answer dissolves, phone grows to full frame, header held, stripe over ZARADA 255 KM, then the week's bars → rests on Petak  ·  VO "U Analitici vidiš zaradu i najpuniji dan." · whoosh (grow), soft sparkle on Petak, music lifts
  v04  page scrolls to "Kad je najviše posla"; band over "Petak, 16–19 h", then over "Najmirnije · Utorak, 9–11 h" (payoff)  ·  VO "A najmirniji dan? Taj možda ne trebaš ni raditi." · quiet paper flip, one pop
  v05  fade to dark; kicker "Besplatno / za tvoj salon"  ·  VO "Hoćeš li je za svoj salon?" · whoosh
  v06  FRIZER typed in the comment pill → send → big 3D FRIZER + "Napiši / u komentar" + chip, comment stream  ·  VO "Napiši frizer u komentar… i dobij je besplatno!" · key sounds, pop, impact
  end  brand close LAST: chair draws, "Chairo", "Znaj svoj najjači dan." / "Sve u Analitici.", chairo.app  ·  chime

SOUND:
Voice: edge-tts "Vesna" stand-in (final: user recording / ElevenLabs v3 takes). Music: synthesized 108 BPM (poziv arrangement in `tools/build.mjs`), kick + claps + shaker + 8th bass from frame 0, lifts on the best day and the scroll, biggest under the CTA, resolves on the brand close; voice ducked −11 dB. SFX: one real soft sound per beat (whoosh-short, sparkle, flip-a, pop, key-press, impact-bass-1, chime).

BANNED:
WhatsApp/Viber/iMessage marks · logo in a corner · titles above the phone during the app demo · text that moves while read · running labels · stacked sound effects · synthesized strike/swipe sounds · chill music · client-targeted copy · invented app features (no weekday earnings numbers beyond the board).

QA (check these moments in snapshots):
0 (frame 0) · 2.9 (question complete) · 4.6 (answer) · 6.3 (header) · 6.9 (ZARADA band) · 8.4 (band on the bars) · 9.9 (scrolled page) · 10.9 (band on Najmirnije) · 13.9 (kicker) · 16.6 (typing) · 18.5 (big FRIZER) · 21.0 (logo) · 22.5 (end card)
