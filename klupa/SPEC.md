# Chairo — "Klupa" · SPEC (ulica style, prototype 2026-12-11, built from preko-puta's kit)

GOAL:
A LEADS film (poziv shape) in the flat ulica street look. Every barber knows the bench of walk-ins where each one thinks he is
next. The film turns that into a boxing match (the style break), runs through the real fixes barbers try (a paper list, telling
one "ti si poslije njega", living with a full bench that scares off new clients), then shows the real fix: each client books his
own free time in Kenan's booking flow and walks in on his minute. Payoff: the empty bench gets carried out of the shop.

AUDIENCE:
Barbers / shop owners in BiH, TikTok/Reels, sound on (one-word captions carry it with sound off).

OUTPUT (r2: 33.55 s real, story 34.39 s; the beat table below is r1 timing, shifted ~+2.3 s after 3.2 s):
HyperFrames, 1080 × 1920, 30 fps, 31.25 s real (story 32.03 s at `config.speed` 1.025). Every time comes from the voice
(config.js → cues). Lines run end to end (squeeze), except the two gaps the break needs (v02 gap 1.3 s = JA! + whip + bells;
v03 gap 0.55 s = the nose-to-nose hold).

ONE SELLING POINT:
Clients book their own free time (Senad books "danas u 17:00" in Kenan's real flow 1/3 Kenan → 2/3 Fade → 3/3 danas 17:00 →
Zakaži · 15 KM → Zakazano), so each one walks in on his minute: Senad at 17:00, Adnan at 17:30, nobody waits.

THE BEATS (story s):
| s | beat |
|---|---|
| 0–3.1 | HOOK v01 "Frizeru, pet ljudi na klupi, i svaki misli da je on sljedeći." Frame 0: Kenan mid-cut on Mirza, the full bench fidgeting; push to the bench; on "svaki" each leans toward the chair, one by one |
| 3.2 | "JA!" all five hands up, shouting (layered stand-in shout), Kenan stops, confused |
| 3.8–7.8 | STYLE BREAK, a fully dressed boxing arena (screen space): whip in, dark arena, spotlights, crowd rows with pumping arms, camera flashes, ringside front row, ring with red/white/blue ropes and corner pads, brass ring bell struck 3× (synth bell), red gloves on Senad, blue on Adnan (punch slaps), announcer voice v02 "Senad: čeka od deset! Adnan: i on čeka od deset!" with the TV lower-third SENAD (red) · vs · ADNAN (blue) + "KO JE BIO PRIJE?", guard up, they step in and press forehead to forehead, faces flushing; arena stomp-clap music + crowd roar; whip back |
| 7.9–11.6 | v03 paper list over the price board, five names write in; it flutters away; "svađa ispočetka": all five up again, the bell once more |
| 11.6–16.2 | v04 Kenan points at Edin ("Ti si poslije njega"); Edin boils, gets up, walks out; a one-star review card slams in |
| 16.2–19.5 | v05 RE-HOOK: the street wide, the bench full again; two passers-by walk up, look at the bench, turn and walk off; "−15 KM" over each |
| 19.5–22.6 | v06 TURN: Senad on his sofa, phone up (kit size), Kenan's real booking flow, the stripe over the free times, Zakazano |
| 22.9–26.4 | v07 the shop at 17:00, the bench empty: Senad walks in and sits on "pet"; 17:30: Adnan walks in, fist bump (the ring, made up), Adnan sits; "Niko ne čeka": the empty bench |
| 26.5–29.1 | v08 PAYOFF: Kenan + Senad carry the empty bench out of the shop; Kenan walks back in and cuts |
| 29.2–32.0 | glass blur + quick CTA "Napiši FRIZER u komentar", "i dobij aplikaciju besplatno", chairo.app (preko-puta `cta: { quick, glass }`) |

NEW PIECES:
`lib/world.js` klupa() (the wooden bench, seat top y 1088) and paperList(); preko-puta's Dino shop, banners, grill, spit, coffee,
bed, accordion removed from the world. `lib/film.js` the ring set (screen-space `#ring`, fighters = World.person at ×1.6 with
glove groups + a guard pose), the review card `#fx #rev`. `tools/build.mjs` arc rewritten for this story (`music.steps/ring/
breath/hit`). `tools/sfx-klupa.py` synthesizes ring-bell.wav + crowd.wav; `assets/sfx/ja.wav` = five layered edge-tts "Ja!".

SOUND:
Stand-in voice (edge-tts Goran +15 %, announcer hr-HR Srećko +8 %); synth bed 112 BPM (bench groove → arena stomp-clap in the ring
→ breath at the turn → F-major lift → hit as the bench goes out); whooshes on whips, synth ring bell ×3 (+1 on "svađa"), crowd roar,
CC0 punch slaps on the gloves / touch / fist bump (Freesound 259714 unfa, 503277 Kinoton), pencil, flap, thud, taps, sparkle,
scrape, the end tone.

BANNED:
Alcohol, pork, real brands, invented Chairo features (no queue, no "who's next" feature), anything important in the bottom ~20 %.

QA TIMES (real s): 0 hook · 1.95 lean-in · 3.22 JA! · 3.85 whip in · 4.49 gloves · 5.95 lower-third · 6.63 face-off · 7.76 whip
back · 9.46 paper · 10.44 svađa · 12.68 pointing · 15.22 review card · 18.44 −15 KM · 19.5–21.9 booking · 22.93 Senad in ·
24.15 fist bump · 24.98 Niko · 26.83 carry · 28.29 empty shop · 29.27 CTA.
