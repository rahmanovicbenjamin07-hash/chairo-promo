# Chairo — "Ne dođe" · SPEC (ulica style)

GOAL:
Take the barber through the no-show problem he really has: a client doesn't come and the chair sits empty → he calls
everyone the day before (half a day on the phone) → he texts (half don't read) → "javi ako ne možeš" (the client tells him five
minutes before) → the client's phone reminds him the evening before and 2 h before, he moves the booking himself, and the
freed 17:00 is booked by someone else (= Chairo). Viewer leaves with: "Čestitam, upravo si napravio Chairo."

AUDIENCE:
Barbers / shop owners in BiH, TikTok/Reels, sound on (one-word captions carry it with sound off too).

OUTPUT:
HyperFrames, 1080 × 1920, 30 fps, 27.8 s real (story 28.47 s, speech 0.04–24.55 s story, then the end card). `config.speed` 1.025 (r4, the template default).
Every time comes from the voice (config.js → cues). Lines run end to end (squeeze).

ONE SELLING POINT:
The app reminds the client for the barber ("Sutra imaš termin" the evening before, "Termin uskoro" 2 h before, body
`Fade · Kenan, sutra/danas u 17:00`); a client who can't come moves the booking himself (barber gets "Termin pomjeren"), and
the freed time is simply free again, so another client books it (barber gets "Novi termin" / `Adnan: Fade, pet 23.10. u 17:00`).

THE CHAIN (one icon per idea):
  v01  Otvorio si frizerski salon. · the shop builds itself, Kenan drops in holding the cape · shop gold
  v02  Zakazuješ termine, ali Mirza ne dođe. · clock 16:58 → 17:00 on "Mirza"; Kenan glances at it, looks out; "?" · —
  v03  Stolica prazna, sat bačen. · close on the empty chair; the minute hand sweeps to 17:20; he taps the clipper · —
  v04  Pa si svakog zvao dan ranije. · evening (dusk tint); notebook Mirza/Senad/Adnan/Edin; phone at his ear; ticks · phone gold
  v05  Čitav dan na telefonu. · page turns (Tarik, Dino, Faruk, Haris), ticks go on; clock spins 18:00 → 23:00 · phone red
  v06  Pa si slao poruke. · big phone (1.3): a generic chat list, "Sutra u 17:00, vrijedi?" … sent to four · chat gold
  v07  Pola ih ne pročita. · Senad + Adnan ✓✓ and "Važi." / "Može."; the stripe passes Mirza + Edin: one grey ✓ · chat red
  v08  Pa si rekao: „Javi ako ne možeš.“ · next day; at the door he sees a client out: bubble "Javi ako ne možeš." → "Važi." · javi gold
  v09  A on javi pet minuta prije. · punch in; clock 16:55; counter phone lights, bubble "Mirza / Brate ne mogu danas"; the cape drops · javi red
  v10  Pa si napravio da mu telefon sam javi dan pred termin, · whip home, evening; Mirza's lock screen: "Sutra imaš termin" · bell grn ✓
  v11  i dva sata prije termina, · daylight, lock 15:00; "Termin uskoro / Fade · Kenan, danas u 17:00" · (bell re-pops)
  v12  a ako ne može, on ga samo pomjeri. · client home → Pomjeri on "može" → time wheel 17:00 → 18:30 → Pomjeri · move (repeat) grn ✓
  v13  A termin u pet odmah uzme Adnan. · whip to the shop; Kenan's lock: "Termin pomjeren" on "termin", then "Novi termin"
       (Adnan, 17:00) stacks on top on "odmah"; Adnan walks in with his phone and sits on "Adnan", the cape drops · phone, chat, javi grn ✓
  v14  Čestitam, upravo si napravio Chairo. · phone drops, Kenan cuts Adnan; pull back; the sign flips · —

NEW PIECES:
Copied from telefon-zvoni: counter phone (`config.counterPhone`), phone-at-ear arm (`earP`), speech/message bubbles, the phone +
lock screen + lib/notif.js pushes, touch dots, the time drum (Screens.flow), whips. New here: the cape held over Kenan's hand
(`World.heldCape`, inside his element, drops on "prije"), the dusk tint (`#dusk`), notebook ticks + a second page, a generic
chat-list screen (index.html `.msl`), Mirza's lock screen with two stacked dates/times, Kenan's lock with two stacked pushes,
the wall clock driven in continuous minutes. Shots T2 C3 N4 N5 S6 S8 S9 H2b G8 (film.js `S`). Bar icon `javi` (extraIcons).

SOUND:
Stand-in edge-tts Goran +15 % (the kit's base rate, no per-line rate/tempo) → the owner's ElevenLabs v3 one-take.
One sfx per beat (tick, pop, flip, pencil, buzz, thud, notification + haptic, whooshes, flap, clipper, sparkle); end tone.
Music: the kit default (112 BPM synth at 0.32), still an open question (STYLE.md §13).

END:
Sign flips to the Chairo logo on "Chairo" → white end card (logo draws, Chairo, chairo.app) → "Napiši FRIZER u komentar" + yellow chip.

QA (cue names to snapshot):
clock2 five2 q2 shrug2 chair3 tap3 book4 tick4 page5 tick5 red5 sent6 read7 stripe7 say8 ok8 cam9 msg9 red9 ban10 ban11
home12 tapP12 flick12 tapM12 banA adnan13 ban13 sit13 out sign card cardCta
