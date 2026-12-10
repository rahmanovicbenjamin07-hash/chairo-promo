# Chairo — "Trideset prvi" · SPEC (ulica style, Mirzi brand look)

GOAL: a December film on the 31.12. rush. Everyone wants a haircut on the 31st → the sveska is full in two days → the
"first to message gets it" story → 200 DMs in ten minutes → a holiday price → at the till: „Prošli put je bilo deset!" →
the barber "made" a way for the client to see free times AND the price before booking → he only gets "Novi termin" →
1 January locked for himself → "Čestitam, upravo si napravio Chairo." → FRIZER comment CTA.

BASE: copied from `jedanaest-mirzi/` (kit, world, screens, notif, iphone, build tools); new story code in lib/film.js,
config.js, world additions. Not built with new-ulica.sh.

LOOK
- Mirzi brand: light blue `#7CCBF5` on navy, red/white/blue pole, navy bar. Matte everywhere: no glow, no bloom, no sheen
  (bar state glows and barLogo glow removed), no red flood.
- Winter day: soft grey-blue sky (`#8AA5BD → #CFDCE6`), grey-white clouds, matte snow caps on towers / sign / cornice /
  lamps / bins / benches / bushes, snowy firs instead of palms, snowy sidewalks with slush lines and curb banks, falling
  snow layer (hidden over the interior close-ups, cam4 → cam14). Small matte bulb string under the cornice, slow twinkle.
- New props (lib/world.js): wall calendar (NOVEMBAR → DECEMBAR flip, red ring on 31), price board with flip digits +
  red "31.12." tag, kasa desk with register "15,00 KM" + card terminal, roll-down shutter with padlock, scarves / beanies
  on the crowd.
- Feature bar: 7 icons (shop, book, chat, money, time, bell, off), slot 108. Tried fixes gold → red: sveska (book),
  story/DMs (chat), holiday price (money). App features ✓: free times (time), price shown (money → green), Novi termin
  (bell), Neradni dan (off). Bar flips to the Chairo logo on "napravio Chairo".
- Comment stickers (band just under the bar, top 372, never over a person): 1 on lines 3–4 „Kad se ti šišaš za Novu
  godinu? / Napiši u komentar"; 2 on lines 9–10 „Označi frizera koji radi 31. / Označi ga u komentaru".
- Phones 2D, centred x 540, scale 0.86 (top ≈ 790, bottom ≈ 1534) so nothing reaches the caption zone.
- Lock screen: user's wallpaper (assets/img/lock-wall.jpg, from dijaspora-leo), 100 % battery, flashlight + camera
  circles, centred date + clock, push "Novi termin / Mirza: Fade, čet 31.12. u 14:00".

AUDIO
- Stand-in voice: edge-tts hr-HR-GoranNeural +15 % (narrator), hr-HR-SreckoNeural +12 % for the client line (v10).
  config.speed 1.025. No ElevenLabs yet (prompts only after the owner likes the film).
- Music: Epidemic Sound "Musical, Song & Phrase, Jazz, Big Band, Agent Movie" (id 844f76ff-7fe6-499d-83bc-564c250738d6),
  downloaded 2026-12-08 through Higgsfield for this video → source/music-bigband-agent.mp3 → source/music.wav (32.0 s,
  no head silence). Not used by any other film. volume 0.3, fixed level (duck 0), fade-out 0.6 s.
  Stems: voice −19.0 LUFS, music −39.6 LUFS → music ≈ 20.6 dB under the voice.
- SFX: short one-shots only (pops, whooshes, page flip, register, shutter, padlock click, notif), volumes ~0.1–0.26.
  No ambience beds, no synth.

OUTPUT: 1080 × 1920, 30 fps, 30.84 s real (story 31.61 s at speed 1.025). Mix −14 LUFS.
Deliverables: video/Trideset prvi v1.mp4 and video/Trideset prvi v1 (TikTok).mp4.
