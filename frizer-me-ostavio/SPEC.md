# Chairo — "Frizer me ostavio" · SPEC

Source: idea card `frizer-me-ostavio` (ideas/2026-12-14-2/cards.json, 4th card; picked by the owner 2026-12-14), engine = the
viral "njenog oca" film (ideas/2026-12-14-2/context.md): felt pain + one real joke + a twist where booking in Chairo matters.
Bosnian fixes from ideas/2026-12-14-2/council-meme.md applied.

GOAL:
Every guy has felt it: his barber leaves him "na seen" for three weeks, and he sulks like a dumped boyfriend, while tomorrow at
ten he is in his friend Kemo's music video and every other barber is full. The twist: Leo never left him. The booking link was in
Leo's storiju the whole time; Emir skipped the sticker forty times. He taps it, gets 08:30 tomorrow, and Leo just gets the push.
Viewer leaves with: the barber who doesn't answer DMs isn't ignoring you, he has a link (and barbers: Chairo is free).

AUDIENCE:
Young guys (20s) and barbers in BiH + diaspora, TikTok/Reels/Shorts, sound on, Bosnian (ijekavica). Comedy; the barber-facing
line is in the end CTA ("Frizeri: Chairo je besplatan · link u biu").

OUTPUT:
HyperFrames, 1080 × 1920, 30 fps, ~35–40 s (ja-sam-prvi length). Every time comes from the voice (config.js → cues).

ONE SELLING POINT:
The shop's booking link (chairo.app/book/<code>, a link sticker on the barber's storiju): client picks barber → service → day &
time → "Termin je zakazan"; the barber gets the push "Novi termin" — `Emir: Fade, uto 15.12. u 08:30`. No DMs needed.

LOOK:
Exactly ja-sam-prvi: flat drawn 2D world (lib/world2d.js, lib/people2d.js), matte colours, no glow. Fast: punch-ins on whoever
talks, whips between places, speech bubbles for in-scene lines (the narrator's VO gets none), something changes every 1–2 s.
Frame 0 headline designed into the world: red tape "TRI SEDMICE" + gold label "NA SEEN." (ja-sam-prvi .hk .tape style).
Night act: Emir's bedroom, dark blue with phone glow on his face. Day act: Leo's shop, warm wood (ja-sam-prvi's shop).
End: glass quick CTA over the still-playing last scene (memory: glass blur + quick text, no logo, no counter).

OBJECTS:
- Emir (narrator, ~25): fringe grown out shaggy, 3 weeks since the last fade; hoodie. Mouth moves only on his dialogue lines.
- Tarik (jaran): his friend, cap, brings a döner bag (not burek); grabs the phone.
- Leo: the ja-sam-prvi barber, IDENTICAL look (recurring character).
- Kemo (reper): only as a chat name + in the last shot (sunglasses, chain), glancing at Emir's fade.
- Two other barbers: only as DM replies on Emir's phone ("Puno do ponedjeljka." / "Javi se sutra.").
- Emir's phone (lib/iphone.js, held in his hand in the scene): Leo's storiju (Leo laughing with a client in the chair), the DM
  thread with Leo (his 9 messages, "Seen"), a voice-message bubble at 03:12, Kemo's text, the paused storiju + corner text sticker
  "DM NE GLEDAM. ZAKAZIVANJE PREKO LINKA ↓" with a link sticker "ZAKAŽI TERMIN", the web booking flow (real copy).
- Leo's phone: lock-screen push "Novi termin", then turned to the camera: DM inbox with a "412" unread badge.
- Generic messenger look only (no Instagram/WhatsApp marks); storiju = generic story UI (progress bars, avatar, name "leo.barber").

MOTION:
ja-sam-prvi rules: one paused GSAP timeline, cues from words; punch-ins on the talker; whips with whoosh between places; bubbles
pop on the line and leave at its end; phone always HELD in a hand inside the scene, never a floating full-frame phone; taps =
finger dot + click, next screen ≤ 0.05 s after the press; every shot ≥ ~1 s; no linear motion; screens via Screens.reveal().

SHOTS (by voice line):
  v01  0 s: bedroom dark, Emir on the bed lit by his phone, Leo's storiju playing on it (Leo laughing with a client). Headline
       TRI SEDMICE / NA SEEN. complete on frame 0 · Emir VO hook.
  v02  punch into the storiju: Leo cracking up with the client; cut back to Emir's face, wounded · the joke line.
  v03  the DM thread: his 9 messages climbing, "Seen" under the last one.
  v04  03:12 on the clock, hoodie up, he holds the mic button: voice-message bubble, his voice cracks.
  v05  door: Tarik with a döner bag, deadpan · bubble.
  v06  Emir's phone: ting, Kemo: "Spot sutra u 10. Dođi uredan." · Emir VO.
  v07  quick DMs to other barbers, replies land: "Puno do ponedjeljka." / "Javi se sutra." · Emir VO.
  v08  Tarik grabs the phone, holds the storiju on pause, zooms into the corner sticker · bubble.
  v09  close on Emir's face · his question (bubble).
  v10  Tarik taps back: the same sticker on every storiju · bubble (second-best line).
  v11  link sticker → web booking (real copy): Leo → Fade 15 KM → uto 15.12. 08:30 → "Termin je zakazan" · Emir VO.
  v12  whip to the shop (night or closing time): Leo's phone on the station, push "Novi termin / Emir: Fade, uto 15.12. u 08:30",
       Leo smiles · bubble "Eto ga."
  v13  morning, Emir in Leo's chair (clock 08:30) · bubble.
  v14  Leo turns his phone around: DM inbox, "412" badge punch-in · bubble (the payoff).
  v15  Kemo's spot: Emir sharp in the background, Kemo slows and glances at the fade · Emir VO.
  v16  glass quick CTA over the spot: "Pošalji ovo svom frizeru." / "Koliko te dugo frizer držao na seen?" / Napiši u komentar /
       pill "Frizeri: Chairo je besplatan · link u biu" · Emir VO.

SOUND:
Voice: edge-tts stand-ins only (memory 2026-12-13: no ElevenLabs until the owner asks), every line transcribed back and matched
word for word. Lines run end to end, no gaps; replies overlap where someone interrupts.
Music: synthesized in tools/build.mjs (no third-party): moody lo-fi R&B (~92 BPM, Rhodes chords, soft kick) in the bedroom,
switching to a clean boom-bap beat on the booking (v11 "Termin je zakazan" hit) and staying up through the shop and the spot;
never a dead stop on a punchline. Repo SFX: ting, click-soft, whoosh-short, pop, shutter; one sound per beat.

BANNED:
House list + memory.md "Never do". Specific: no "Ko te šišo?" shapes; no burek; no rakija/alcohol; no WhatsApp/IG marks;
no logo on the end; no "još N mjesta"; Leo must not look bad at cutting or rude (he's busy and has a system); no floating phone;
no slow/sighing delivery (Emir sulks with attitude, fast); no "aplikacija za frizere"; don't say "besplatno" outside the CTA pill.

QA (check these moments in snapshots):
frame 0 (headline) · v02 punch-in · v03 seen · v04 voice message 03:12 · v05 Tarik bubble · v07 replies · v08 sticker zoom ·
v11 each web step + "Termin je zakazan" · v12 push · v14 412 badge · v15 spot · CTA.
