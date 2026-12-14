# Chairo — "Samo da pitam" · SPEC (ulica style, prototype round 2026-12-11)

Brief: `ideas/2026-12-11/prototype-brief.md` (shared by five parallel prototypes; this folder only, no commit).

GOAL:
An epic, calm nature-documentary narrator tries to tell Kenan's legend ("Ovo je Kenan. Najbolji fade u gradu. Kenan ima jedan
san—") and the film keeps getting interrupted by Kenan's real working day: a call, a DM, a walk-in at the door, a 4-minute voice
message. Each restart is shorter, each cut-off rougher, until the narrator loses it. Kenan makes himself bookable in Chairo, Mirza
(the first caller) books himself, and the narrator finally finishes uninterrupted: "Kenan ima jedan san: da završi rečenicu."

AUDIENCE:
Barbers / shop owners in BiH, TikTok/Reels, sound on (captions carry it with sound off). Built for LEADS (poziv shape): every
interruption is a thing barbers really get all day, and the app turn is the real booking flow shown step by step.

OUTPUT:
HyperFrames, 1080 × 1920, 30 fps, ~30–33 s real incl. the glass CTA. `config.speed` 1.025. Times come from the voice (cues).

ONE SELLING POINT:
Clients see your free times and book themselves, so they stop calling, texting, walking in and sending voice messages mid-cut.
Shown: Mirza's client booking flow (lib/screens.js): Kenan → Fade → danas 17:00 → Zakaži → "Zakazano". No barber-side
"Novi termin" insert (memory 2026-12-10); one app sequence, one person, in his own place, phone in his hand.

TWO GENRES (the thing the owner judges; build them fully, don't half-ass):
- **EPIC (the documentary).** Kenan's shop at golden hour, heroic low angle, Kenan standing tall by his chair, clipper in hand,
  apron, slow push-in that never stops. Black letterbox bars top + bottom (~300 px each), warm teal/orange grade (CSS filters on
  the world + a warm overlay), vignette, soft film grain, golden light shafts from the window, dust motes and a few hair
  clippings drifting in slow motion, background softened (shallow depth). Type: documentary serif (Instrument Serif, from
  `dm-deleted-vo-b/assets/fonts/`): lower third "KENAN" (spaced caps) + "Brko Barber · Sarajevo" fading in during v01;
  narrator captions in this mode are serif italic subtitles (cream, phrase at a time, upper third), NOT the ulica word pops.
  Sound: synthesized cinematic bed (low strings/pad + soft taiko boom, slow ~70 BPM swell), shop silence, narrator close and calm.
- **REAL (the shop).** The normal bright ulica world, no bars, no grade, the ulica one-word caption pops, shop ambience, the
  energetic 112 BPM groove, clipper buzz. Things happen fast.
- **The collapse (each interruption):** the interrupting sound enters FIRST and overlaps the narrator; his audio is truncated
  mid-word (hard 15 ms fade, no tail). In ~0.3 s: bars snap out (power3.in), grade drains, grain/dust gone, the bed tape-stops,
  the camera whips to the source of the interruption. Never a hard cut; no shot under ~1 s.
- **The restart:** bars slide back in (0.35 s), grade warms, the bed swells back in mid-phrase as if nothing happened, the
  camera re-finds the heroic push. Each restart is shorter (full sentence → "Kenan ima jedan s—" → "Kenan im—" → "Ken—").

THE CHAIN (see NARACIJA.md for exact lines):
  0.0   EPIC hook, frame 0 already pushing on Kenan, serif subtitle "Ovo je Kenan." on frame 0
  ~3.0  BREAK 1: phone ring cuts "san—". Split frame (poziv): Mirza on top (home, sofa, phone to ear), Kenan below, mid-cut, phone
        wedged between ear and shoulder, clipper still going (no drawn hands needed). "Brate, jel imaš danas nešto?" / "U pet."
  ~6    RESTART 1 → BREAK 2: DM ping; a message bubble floats up from Kenan's phone on the counter: "Koliko je fade?" (Adnan).
        Kenan, not looking up: "Petnaest."
  ~9    RESTART 2 → BREAK 3: the door opens, Senad leans in (enters through the door he opens): "Može za deset minuta?" Kenan:
        "Ne može."
  ~12   RESTART 3 → BREAK 4: a voice message auto-plays from the counter phone: bubble with waveform and "4:12"; Edin's rambling
        voice ("Ćao brate, slušaj, ovako ti je bilo…") keeps going under the next line.
  ~14   RE-HOOK: the narrator loses it: "Četiri minute?! Ja ovo više ne mogu snimati." The top letterbox bar comes loose at one
        end, swings and falls with a thud; the bottom bar slides off; the KENAN title letters drop. The voice message cuts off.
  ~17   TURN (REAL, calm groove): "Onda je Kenan stavio termine u Chairo." / "Sad raja sama vidi kad je slobodan, i zakaže."
        Whip to Mirza on his sofa (normal day: TV game, headphones), phone rises in his hands (ulica phone, SH.H2): the booking
        flow 1/3 Kenan → 2/3 Fade → 3/3 danas 17:00 → Zakaži · 15 KM → Zakazano, every step shown, white stripe on key text.
  ~25   PAYOFF (EPIC again, bars glide in, bed huge): wall clock 17:00, Mirza sits in Kenan's chair (own cape), Kenan cuts in peace,
        his phone lies silent on the counter. "Ovo je Kenan. Kenan ima jedan san:" … "da završi rečenicu." Kenan smiles.
  ~30   Glass blur over the still-playing epic scene + quick CTA (preko-puta `cta: { quick, glass }`): "Napiši FRIZER u komentar",
        "i dobij aplikaciju besplatno", chairo.app small.

NEW PIECES:
Epic layer (bars, grade overlay, grain, vignette, light shafts, dust, serif lower third + subtitles), split-frame call layout,
phone-on-shoulder pose for Kenan, counter phone + floating message bubble + voice-message bubble, door + Senad leaning in,
falling-bar gag, Mirza's sofa scene (from preko-puta/_template-ulica house), wall clock at 17:00. Build tools: per-line `who`
voices (Z.voices), per-line `cut` (truncate after N chars/word, 15 ms fade) and `overlap` (next line starts before this one ends),
phone EQ on call / voice-message voices.

SOUND:
Stand-in edge-tts per role (narrator slower and deeper, Kenan, three client voices clearly different, phone-band EQ on call and
voice message); every line transcribed back and checked word for word. Two synthesized beds (epic cinematic / real 112 BPM
groove) switched by tape-stop and swell. SFX from the repo: ring (`telefon-zvoni/assets/sfx/ring.wav`), notification/pop for the
DM, door-bell for the door, clipper, thud for the falling bar, whoosh-short on whips, taps + sparkle in the app flow.

BANNED:
Alcohol, pork, real brands/apps (generic messenger bubbles), invented Chairo features, barber-side push insert, drawn phone-grip
hands where avoidable, anything important in the bottom ~20 %, shots under ~1 s, hard cuts.

QA TIMES: frame 0 · 1.5 (epic push + lower third) · break 1 mid-collapse · split call · restart 1 · DM bubble · door · voice message
"4:12" · bar falling · Mirza flow steps 1/3, 2/3, 3/3, Zakazano · payoff bars in · "rečenicu" · CTA fully on · last frame.
