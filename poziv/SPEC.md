# Chairo — "Poziv" · SPEC

GOAL:
Feel: you're mid-cut, hands full, the phone rings again, and the only "system" is a scribbled notebook on the counter. Stress.
Learn: Kenan answers, sees straight away that 14:00 is free, and books the caller himself as a **gost** in two taps, in the same
Raspored where the younger clients book themselves in the app.
Viewer leaves with: **"Neko zove, neko zakaže u aplikaciji. A ti sve vidiš na jednom mjestu. Bez sveske i olovke." Then: "Hoćeš li je za svoj salon? Napiši FRIZER u komentar i dobij je besplatno!"**

AUDIENCE:
Barbers and salon owners in BiH, scrolling Instagram/TikTok. Bosnian (ijekavica, casual Sarajevo speech). Sound often off, so
subtitles on the story part (hook + call), and the app is self-explanatory with sound off (header, stripe, the row landing).

OUTPUT:
HyperFrames, 1080 × 1920 portrait, 30 fps, ≤ 40 s (user OK past 30 s for the CTA; v3 build 38.40 s).
Every time comes from the voice (config.js → cues), none typed by hand.

ONE SELLING POINT:
The barber books a client who calls, as a **gost**, straight into Raspored: free row "Slobodno · 30 min" → "Zakaži" →
"Kome zakazuješ?" → "Gost" → name in "Ime ili broj telefona" → the row "G · Senad · Klasično · gost · do 14:30 · 12 KM" sits
next to the bookings clients made themselves in the app. (Board: `dizajn.html` Raspored; memory.md app truth.)

LOOK:
Direction **A · flat illustrated shop** (`directions/a.png`, scratch `directions/a/index.html`), the `stalni/` world:
sage wall `#AFC4A3` with soft panel stripes, wooden arch mirror, shelf with three bottles, flat shapes with soft shading,
one light from upper left. Kenan (mustard sleeve `#B98A2E`, `people.js` skin) works the clippers at Mirza's temple; Mirza
(`People.face`, crop + beard) under an ink `#141414` cape with a white neck strip. Phone (`lib/iphone.js`) in Kenan's left
hand in the foreground, thumb left edge, fingers round the right, soft shadow under it. Screens copied verbatim from
`dizajn.html` (`directions/shared/dz.js`). Hook box: Plus Jakarta Sans 700–800, solid dark box just below centre.
End card (LAST, after the CTA): dark, the chair draws stroke by stroke, "Chairo", two short lines, `chairo.app`.
Senad's home (top half of the split): warm cream wallpaper `#E6D3B3`, wood window with mustard curtains, a framed sage picture,
terracotta sofa `#B86A4B`, olive-brown cardigan `#7C6A4E`; same flat people.js style as Mirza.

OBJECTS:
- `shop`: sage wall, arch mirror (empty), shelf + 3 bottles, counter under the mirror.
- `kenan`: mustard sleeve + hand with clippers (right), hand holding the phone (left). Face only if it fits the framing; never two copies.
- `mirza`: in the chair, cape, neck strip, eyes may follow the phone.
- `notebook` (sveska): open spiral notebook + pen on the counter, illegible scribbles and crossed-out lines (squiggles, **no readable text**).
  v2 payoff: on "vidiš" it rises from the counter to the centre, big (`#svbig`, 760 px wide), over the dimmed shop; one hand-drawn
  strike (cream edge, ink core) runs through sveska AND pen from "sveske" to "olovke". The counter copy hides the same frame (never two).
- `senad` (v2): older man at home on the sofa, grey side hair + thin top, glasses, grey moustache, forehead lines, cardigan, an old
  bar phone held to his ear. Mouth opens with his own letter timing on v04, small nods, blinks. Top half of the split only.
- `dim` (v2): `#141414` at 74 % over the shop for the payoff (muted, the shop still reads through; not a void).
- `phone`: iPhone 16 Pro, status-bar clock 13:00 (v4; now-line on the top edge of Mirza's 13:00 card); while the call is active the clock sits in the **green in-call pill** (generic iOS).
- `callBanner`: compact iOS-style incoming call banner at the top of Raspored: "Senad", round decline (red) / accept (green) buttons. No messenger look, no extra copy.
- `raspored` (before): board Raspored, "Srijeda, 7. oktobar", now-line on Mirza's row (13:00 "Mirza · Fade + brada · do 13:45 · 20 KM"),
  **14:00 "Slobodno · 30 min" + "Zakaži"** (same markup as the board's 15:30 free row), 15:30 Slobodno stays, 16:00 Adnan · Fade · do 16:30 · 15 KM,
  17:30 Dino · Fade + brada · do 18:15 · 20 KM. Header count ticks "6 termina · 96 KM" → "7 termina · 108 KM" as the Senad row lands (user OK 2026-11-28).
- `kome`: board sheet "Kome zakazuješ?" — Iz aplikacije · **Gost** · "Ime ili broj telefona" · Nedavni klijenti (Dino, Mirza, Haris, Emir) · "Dalje · usluga i vrijeme".
- `raspored` (after): **the board's own Raspored, verbatim**: 14:00 "G" avatar · "Senad" · "Klasično · gost · do 14:30" · "12 KM".
- `stripe`: the white highlight stripe (passes over text, text keeps its colour).
- `fingerDot`: soft tap indicator (the thumb), as in the earlier films.
- `subBox`: solid dark subtitle box (hook + call only).
- `endCard`.

MOTION:
- One continuous camera: v01–v02 medium framing (shop + Mirza + phone large in the lower half, call banner readable);
  just after the accept the frame **splits** in one 0.7 s move: Senad's half slides down over the top 860 px while the shop slides
  down under it (Mirza's head just under the seam, phone lower right with the in-call pill); at v05 the push into Raspored takes the
  Senad half out upward in the same move; the app is framed at ≈ 2.0× with the status bar whole and Dino 17:30 ≈ y 1370;
  at the end of v09 one smooth pull-back to the shop, then the shop dims for the sveska. Dark ground for the CTA, then the brand close.
- Phone tilts slowly −2° → −5° during the push; screen content never moves while being read.
- Screens: header shows first, then the white stripe passes over the key text. Sheet slides up / down, rows land with a short settle (no bounce).
- Taps = thumb dot + its own click. Typing "Senad" appears letter by letter in ~0.8 s (one sound).
- Service step is **not shown**: after "Dalje · usluga i vrijeme" the sheet slides down and the row lands (we don't invent the service screen).
- Clippers keep moving through the call (that's the "mid-cut" signal); hands are flat shapes, don't hold on them close.
- Effects dissolve, never pop off in one frame. No stepped motion. Shorten by cutting actions, never by speeding them.

SHOTS (by voice line):
  v01  hook — frame 0 full light: Kenan mid-cut, Mirza in the chair, notebook open on the counter, phone in hand with Raspored (phone lower in frame, v3). Hook box "Zamisli da si / frizer." on the cape above the phone, words land as spoken  ·  NAR "Zamisli da si frizer." · clipper hum + room, music from frame 0
  (gap) the call banner "Senad" drops onto Raspored right after v01 (green button breathes with each ring)  ·  ring (no swoosh, v3)
  v02  ring keeps going; Mirza's eyes flick to the sveska, then the phone  ·  NAR "Usred šišanja, i opet telefon!" (subtitle on the cape, off the phone screen) · 2nd ring
  v03  thumb taps accept; the banner shrinks up into the status clock, green in-call pill; the frame SPLITS: Senad at home on top, shop + phone below  ·  KENAN "Reci, Senade." (subtitle on the seam once it has settled) · click
  v04a/b  split: Senad talks (mouth, nods), clippers keep going, Mirza glances at the phone  ·  SENAD "Kenane, sine… ima li šta danas?" / (chuckle) "Ma ja ti te aplikacije… ne znam." (subtitles on the seam, without the "…"; v6: 0.1 s between them, the chuckle opens v04b)
  v05  push into the phone, Senad's half leaves upward in the same move; Raspored fills the frame, header first  ·  KENAN "Čekaj da vidim…" (no subtitles from here: the app talks)
  v06  white band over 14:00 "Slobodno · 30 min" (starts 0.3 s before, runs under the line)  ·  KENAN "U dva?"
  v07  hold on the free row; Senad is voice only (the app keeps the frame)  ·  SENAD "Može." · the groove lifts (four-on-the-floor, full claps)
  v08  thumb taps "Zakaži" on "Evo"; "Kome zakazuješ?" slides up, band over the title; the frame rises 60 px while the sheet is up  ·  KENAN "Evo, upisujem te." · click
  (gap) thumb glides to "Gost" and taps (end of "te") → "Nedavni klijenti" fades to 0.15 → caret → "Senad" typed, held 0.4 s → tap "Dalje · usluga i vrijeme" → sheet down → free card fades, Senad card lands at 14:00 → header count ticks 6 → 7 with a band over it  ·  click · one soft typing sound · click · thud (landing) + bell, music lifts again
  v09  "Neko zove": band over Senad's G avatar, resting on "gost"; "zakaže u aplikaciji": one chained band over Mirza / Adnan / Dino's photo avatars (0.62 s each); then the pull-back  ·  NAR "Neko zove… neko zakaže u aplikaciji."  (no push banner; app is open)
  v10a  back in the shop at full light; subtitle once the camera settles; then the shop dims (muted, phone too), the sveska + pen rise to the centre (centre y 960), big  ·  NAR "A ti sve vidiš — na jednom mjestu." (subtitle, without "—", under the sveska) · soft paper on arrival
  v10b  one tapered, slightly bowed hand stroke runs through sveska AND pen ("sveske" → end of "olovke"); the sveska stays fully lit  ·  NAR "Bez sveske… i olovke." (subtitle "Bez sveske i olovke." under the sveska) · ONE short quiet paper sound (`flip-a.mp3` 0.12, v4; v6: lands with the visible line)
  v11  full dark (beat-snapped), the sveska lifts away; CTA kicker "Besplatno / za tvoj salon" flips in (komentar/ #k-free), block centred ≈ y 900  ·  NAR "Hoćeš li je za svoj salon?" · whoosh
  v12  comment pill slides up ("Dodaj komentar…"), FRIZER typed (caret follows), send as "komentar" ends → kicker gone → big 3D FRIZER under "i dobij je besplatno", "Napiši" / "u komentar", yellow chip on "besplatno" (user OK), comment stream on 3 lanes BELOW the chip  ·  NAR "Napiši frizer u komentar… i dobij je besplatno!" · key-press per letter, one pop on send
  hold  FRIZER card fully readable ≥ 2.8 s from its landing, chip settled ≥ 2 s (cues.brand, beat-snapped; v6)
  brand  LAST (endSeconds 3.4): the CTA lifts away, the chair draws stroke by stroke, "Chairo" (soft chime), "Jedan raspored." / "Za sve klijente.", chairo.app (42 px, cream 85 %) held 2.05 s  ·  no voice · the music resolves (held F chord, bells, +5 dB)

SOUND:
- Voice: drafts = edge-tts stand-ins, one per speaker (`config.js → voices`): NAR bs-BA-VesnaNeural +5%, KENAN bs-BA-GoranNeural +8%,
  SENAD hr-HR-SreckoNeural 0% (older, slower). build.mjs speaks each line with `{ ...voice, ...voices[who] }`. Final: the user's recording.
- Music (v2, more drive): **108 BPM**, F – Dm – Bb – C, synthesized in `tools/build.mjs`. From frame 0: marimba 8ths (nearly straight),
  upright bass in 8ths, soft kick on 1 + 3, light claps on 2 + 4, a 16th shaker. "Može." (cues.lift1): four-on-the-floor, full claps,
  off-beat open brush, marimba answers an octave up. Row landing (cues.rowIn): bell + high marimba runs. CTA (cues.cta): the biggest —
  snare under the claps, chord stabs, busier bass. Brand close (cues.brand): resolves to a held F chord (marimba roll, bells, pad, bass).
  Never drops at a cut; ducked −11 dB under every voice line (was −7: the busier groove needs more room).
- v3: ring at 0.16 (≈ −24 dB, under the voice); the push, cut to dark and brand close snap to the 108 BPM beat grid; mix −14 LUFS, true peak ≤ −1 dBTP.
- One sound per beat (real, soft): ring (`ring.wav`, generic two-tone trill synthesized in `tools/build.mjs`) ·
  accept `click-soft` · Zakaži `click-soft` · Gost `click-soft` · typing `key-press` (once) · Dalje `click-soft` · landing `thud.wav` ·
  sveska arrives `flip-a.mp3` (soft) · strike `flip-a.mp3` at 0.12 (v4: plain, short, quiet; nothing synthesized — the v3 swipe was rejected) · CTA `whoosh-short` · send `pop` · "Chairo" lands `chime.mp3` (soft). Beds: `clipper.mp3` (until accept,
  then lower under the call, again after the pull-back until the dim), `shop-ambience.mp3`. The split itself is silent.
- Stripes are silent. No sparkle, no sub-drops, no stacked hits.

BANNED:
WhatsApp/Viber/iMessage marks (generic iOS call UI only) · logo in a corner · titles or labels above the phone during the app flow ·
text that moves while it is being read · running labels · closing slogans over the action · red marker circles · stacked sound effects ·
invented app features or copy · dark void / glow / decorative gradients / pill chips · emoji · two copies of a character.
Film-specific: **no push banner or "Novi termin" while the app is open** · no readable text in the notebook · no invented service/time
screen · no copy that isn't on the board (only the before-state edits listed in OBJECTS) · no "Nova rezervacija".

QA (real seconds from the v3 build, 2026-11-28, stand-in voices; film 38.40 s; stills in `snaps/v3/`):
- 0.0 frame 0: hook word 1 "Zamisli" in the box on the cape, shop at full light, phone with Raspored fully clear below it, sveska on the counter
- 1.2 "Zamisli da si / frizer." whole; box clear of Mirza's eyes and of the phone screen
- 2.6 call banner "Senad" (drops 1.80) readable; v02 subtitle on the cape above the phone, not on the screen
- 5.0 split mid-move, no subtitle yet (accept 4.66, split 4.68–5.38); 5.6 "Reci, Senade." on the settled seam
- 8.0 / 10.3 Senad talking, v04a / v04b on the seam (no dead air between them)
- 12.3 push (11.67–12.77, beat 21), Senad's half leaving upward
- 13.6 band over 14:00 "Slobodno · 30 min" (13.22–14.07) under "U dva?"
- 15.95 "Kome zakazuješ?" + band over the title; 16.4 thumb on "Gost" (tap 16.60)
- 17.75 "Senad" typed, recent list faded to 0.15; 18.35 Dalje tap (18.06) above the caption band, sheet leaving
- 18.75 Senad card landed at 14:00 (18.58), one 14:00 label; 19.1 count "7 termina · 108 KM" + band
- 19.8 band resting on Senad's "gost"; 20.5 / 21.1 / 21.8 band over Mirza / Adnan / Dino avatars (from 20.23, 0.62 s each)
- 22.8 pull-back (22.09–23.39); 23.7 v10a subtitle, shop dimming (23.54); 24.5 sveska centred and lit, subtitle under it
- 25.8 strike drawing (25.16–26.57); 26.9 struck sveska + pen held, fully lit
- 27.5 cut to dark (27.22, beat 49), sveska lifting away; 28.3 "Besplatno / za tvoj salon"
- 29.6 pill with "Dodaj komentar…" (no cream slab); 30.5 FRIZER typed, caret after the R; 31.0 kicker leaving, nothing doubled
- 32.6 big FRIZER (31.31) + "u komentar" + chip (31.76), stream below the chip on 3 lanes; 33.6 stream, no overlaps
- 35.4 chair drawing (brand 35.00, beat 63); 37.8 "Chairo" + two lines + chairo.app (last frame)
