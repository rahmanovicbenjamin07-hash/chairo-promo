# Chairo — "Koliko je fade?" · SPEC

GOAL:
Feel: you are mid-cut and the same question lands again and again ("Koliko je fade? Koliko brada?"), the tenth time today. Calm after: the price is already in the app.
Learn: in Chairo the services and KM prices are on the salon profile, so the client sees the price, books and comes; Kenan just cuts.
Viewer leaves with: **"Cijena je već tu, uz svaku uslugu. Ti samo šišaš."** Then: "Hoćeš li je za svoj salon? Pošalji nam FRIZER u DM i dobij je besplatno!"

AUDIENCE:
Barbers and salon owners in BiH on Instagram/TikTok. Bosnian (ijekavica). Sound often off, so the hook bubbles carry the questions from frame 0, the app is self-explanatory (header first, band over the price, punch-in on the price row), captions on the story part only (v02, v05, cream boxes).

OUTPUT:
HyperFrames, 1080 × 1920 portrait, 30 fps, ≤ 46 s (v1 animatic 25.1 s; v2 build-out 30.1 s; v3 critic pass 28.8 s; v5 29.0 s; v6 with a real middle 39.5 s; v7 tightened 34.5 s; v8/v9 33.4 s; v10 30.07 s; v11 31.18 s; v12/v13 34.53 s; v14 exactly 30.00 s, no brand close). Every time comes from the voice (config.js → cues).

ONE SELLING POINT:
Prices and services sit on the salon profile in Chairo: client home card "Usluge i cijene · Šišanje od 12 KM · brada od 8 KM", service step "Kenan mi radi…" with the price (Fade + brada · 20 KM), then "Zakazano", and the barber gets "Novi termin" (`Mirza: Fade, pet 23.10. u 17:00`). Board: `dizajn.html` (client home, service step, Zakazano) and README §6 for the push copy.

LOOK:
Poziv world, direction A: flat illustrated shop (sage wall `#AFC4A3`, wooden arch mirror, shelf with three bottles, counter), Kenan (mustard sleeve) cutting Mirza (crop + beard, ink cape), phone in Kenan's left hand (`lib/iphone.js`, hands as in poziv). Screens verbatim from `dizajn.html` via `tools/dz-extract.py` → `lib/dz.js`. Question bubbles: generic speech bubbles (cream with ink text, some ink with cream text), Plus Jakarta Sans 800, no messenger look. Hook box / subtitles: solid dark box on the cape (y ≈ 660). End: dark ground, FRIZER CTA (komentar/poziv code) is the last shot. v14 (owner R13): no brand close on this film (no logo draw, "Chairo", end lines or chairo.app); it ends at 30.00 s on the CTA.

OBJECTS:
- `shop`, `kenan` (arm + clippers, keeps buzzing; his FACE in the arch mirror: neutral → frown, brows down, squint, sweat drop, head shake → long blink at the release → smile at the payoff), `mirza` (eyes dart after the voices, settle), `rig` (Kenan's phone in his LEFT hand), `counter`.
- `bubbles`: 10, one per client voice line (q1–q10, `config.bubbles`), popping on the voice; the first ("Koliko je fade?") is the hero size. Four have a target row in Raspored (`config.bubbles[i][1]`), the other six dissolve at the push.
- `dms`: 10 customer DM cards stacking on Kenan's lock screen during the hook (generic: initial avatar, name, "sada", text), the phone buzzes each time.
- Kenan's phone layers: `L-dms` (lock + DMs) → unlock → `L-ras` (Raspored, `dizajn.html`) → `L-lock` ("Novi termin / Dino: Fade + brada, pet 9.10. u 17:30") → `L-sleep`.
- `client`: the client's room (sand wall, window, lamp, plant), the client's RIGHT hand (Kenan's hand mirrored, darker skin, denim sleeve), a terracotta-cased phone: `L-home` ("Ćao Dino", "Usluge i cijene · Šišanje od 12 KM · brada od 8 KM") → `L-svc` (Fade + brada · 20 KM) → `L-done` ("Zakazano · Vidimo se u petak u 17:30").
- `stripe()` (v9: a wide soft slanted white sheen, Gaussian, passes once left → right, power2.inOut, clipped to the item's radius, nothing held; v10: 0.65–0.85 s), `touch` (thumb dot on the client's phone), `caps`, CTA: `k-free`, `dmp` (generic DM thread: "Chairo" header, composer "Poruka…", send button, sent bubble "FRIZER" + "Poslano"), big 3D `FRIZER`, "Pošalji nam" / "u DM", yellow chip, other salons' FRIZER cards rising, to the last frame (v14: no `brand`).

- v6 `night` (split, seam y 760): `#night-svg` Kenan on the sofa (`#kh-head` with the phone light inside it, `#kh-torso`), `#rig3` his phone (left hand) with a generic thread (`#n-kb` keyboard, `#n-comp` composer, `#nb0–2` banners, `#n-out` his answer); `#dip` night-blue dip under it.
- v6 `entry` (door shot, Kenan's POV behind the counter): street through the doorway, `#dpanel` door (left hinge), `#dbell`, `#dw` Dino standing (people.js `standing`), `#dino-bub`. Dino replaces Mirza in the chair (`#dn-head`) while off screen.
- v6 `desk` (top-down counter): `#rig4` Kenan's phone lying flat with Raspored (`#L-ras`, moved here from his hand), comb, clippings, `#sunpatch`; `#shop-warm` warms the shop for the payoff.
- v6 removed: the Raspored "answers" bubble flight (the night replaces it).
MOTION:
- The camera never stops: hook = baked push-in on Kenan + Mirza (scale 1 → 1.15) with a shake that grows with the pile-up (smooth sine noise, up to 9 px / 0.7°); hard release on the narrator (0.32 s settle, no shake); beat-snapped push into the phone (1.0 s); drift; whip-pan to the client's room (0.42 s, shop pans out left as the room comes in from the right) and back; pull back to the shop; slow drift into the CTA.
- Bubbles pop on their voice (0.3 s, back.out(1.4)), float + jitter, then each flies into its price (0.42 s, shrinking) and dissolves; the price pulses (×1.45); the first hit on each row gets the white band.
- App screens slide in from the right (0.42 s, power3.out); header first, then the band; taps = thumb dot + click; no labels above the phone.
- No stepped motion, no leftover frames, effects dissolve.

SHOTS (by voice line, v11 times, 31.18 s):
  q1–q10  0.00–4.76  shop, Kenan mid-cut: hero bubble + one DM at frame 0; seven voices (q1 q2 q4 q5 q6 q9 q10, 0.45 s apart) at different distances, six DMs, seven bubbles; Kenan's tired "Petnaest." last-but-one (3.30), q10 asks over his tail (3.98); push-in + growing shake
  rew  4.76–5.21 v10 DJ REWIND (0.45 s): the last DM ("Mirza · Koliko je fade??") lands at 4.76 and the whole pile-up (voices, hook music, shop + clipper beds, haptics) is spun back: grabbed, stopped, pulled back faster and faster (to −4.2×, pitch rising), fader cut at 5.21. The shake dies out over it, the camera settles, Kenan blinks (4.81), the bubbles dim (4.76)
  v02  4.96 (v11, owner R10: "a tad after the rewind") the narrator line starts 0.2 s after the rewind; her first syllable is at 5.04 (+0.28 s), with the break (K) on beat 9 (5.00), on the rewind's tail: big cream "Deseti put danas."  ·  NAR "Deseti put danas."
  v02b 6.27 THE COST (as v10, +0.2 s): dip to night blue, 6.49 the night: split frame — Kenan on the sofa above, his phone below, 22:41, thread "Haris · Koliko je fade?" (normal messenger dock); banners 6.78 "Edin · Koliko brada?", 7.37 "Tarik · A za dijete?"; "Fade 15 KM" typed 7.60–7.96 (0.04 s a key), 8.08 sent, 8.30 "Emir · Koliko je fade?" lands, 8.40 sigh, 8.70 whip (0.3 s into the sigh)  ·  NAR "A navečer, opet isto."
  v03  8.70 whip to the CLIENT's phone (v11: narrator ×1.0, holds ≈ ×0.9 of v9); 9.08 punch-in ×3.1 (0.45 s) on "Usluge i cijene · Šišanje od 12 KM · brada od 8 KM", sheen 9.52 (0.9 s); punch-out on "profilu" 10.70 (0.4 s)  ·  NAR "U Chairu su usluge i cijene već na profilu."
  v04  11.10 tap "Zakaži termin" → 11.28 service step, sheen over "Fade + brada · 20 KM" 11.40 (0.82 s) → tap "Nastavi" 12.43 on "zakaže" → 12.61 "Zakazano", sheen over "Vidimo se u petak u 17:30." 12.66 (0.72 s)  ·  NAR "Klijent vidi cijenu i zakaže."
  v04b 13.41 whip back to Kenan's lock screen; 13.76 "Novi termin / Dino: Fade + brada, pet 9.10. u 17:30" lands, push onto it, sheen 13.88 (0.78 s); held to 14.69  ·  NAR "Tebi stigne termin i klijent dođe." (no pause)
  dino 14.74 on "dođe": bell, turn to the door (0.4 s), the door swings open, Dino steps in 14.84–15.48, talks at once (15.36) with his mouth on the vowels + a cream bubble; 16.53 he walks on out of frame right; door scene 14.74–16.68 (1.9 s, as v10)  ·  DINO "E, imam zakazano."
  v05a 16.68 tilt straight DOWN onto the counter: Kenan's phone, Raspored "Petak, 9. oktobar"; rows 16.98 / 17.16 / 17.34 / 17.52 (Mirza, Senad, Adnan, Dino), clock 17:31 → 19:40, sun patch; sheen over Dino's row 17.53 (0.7 s)  ·  NAR "Bez pitanja." + "Bez poruka."
  v05  18.33 (beat 33) tilt UP to the chair, music lift: Dino in the cape, Kenan calm in the mirror, nods 18.83 and smiles; clipper pass on "šišaš" 19.44 (beat 35; build.mjs snaps the word to the beat)  ·  NAR "Ti samo šišaš." (duck −4 dB)
  v06  20.56 (beat) dark; kicker "Besplatno / za tvoj salon" 20.86  ·  NAR "Hoćeš li je za svoj salon?"
  v07  22.18 DM thread; FRIZER typed 23.08, sent 23.80; 24.45 big FRIZER (v11: tilted start pose from its first visible frame, 24.25) + "Pošalji nam" / "u DM", chip 24.90, FRIZER pills float  ·  NAR "Pošalji nam frizer u DM… i dobij je besplatno!"
  end    v14 (v13 times): 28.59 v07 ends; FRIZER + "Pošalji nam" / "u DM" + chip stay, FRIZER sways, the chip breathes (from 28.76), pills keep rising; 28.89 tom run, 29.44 music button (beat 53, F: kick, crash, marimba, bells, pad, bass); 29.74–30.00 cosine tail to silence; 30.00 last frame (no brand close)

SOUND:
- Voices (edge-tts stand-ins): narrator `bs-BA-VesnaNeural` +8 %; clients `bs-BA-GoranNeural`, `hr-HR-SreckoNeural`, `sr-RS-NicholasNeural`, `hr-HR-GabrijelaNeural`, `sr-RS-SophieNeural` (+ pitch/rate variants), +12…+26 % rate, panned and levelled per voice (v10: see "hook voice distances" below), placed with `at` so they overlap (build.mjs v2: `at`, negative `gap`, `pan`, `vol`, voice `pitch`). Final narrator: the user's recording.
- Music: 108 BPM synth (poziv). v6: K break release → nightIn; N night (nightIn → the whip): filtered Dm–Bb groove (kick 1+3, brushes, low-pass bass + stabs, dark motif, pad), tom fill + pickup into the drop at the whip; G groove from the fix through door/chair/counter; full groove (CTA level) from "Ti samo šišaš." (`rowIn`, `music.bigAtRowIn`), v14: plays to beat 52, a tom run on 52, a button on the downbeat of beat 53 (29.44, `cues.musicEnd`) that rings into the 30.00 end (0.26 s cosine fade on the master); ducked −11 dB under the narrator, only −5 dB under the client voices (the beat drives the hook) and −4 dB under "Ti samo šišaš." (per-line `duck`, build.mjs v3).
- SFX (v3): no pops on the client voices, a haptic on every second DM (0.16), four answer pops with ±6 % pitch jitter (0.30), client voices + clipper hard-cut at the release, whoosh on each whip (0.22), clicks on taps, `notification` on "Novi termin", whoosh at the CTA, key-press per letter, pop on send (v14: the "Chairo" chime is gone with the brand close). Beds and ambience all end at the CTA (22.78). Beds: shop ambience + clipper in the shop shots.
- v10 DJ rewind (`cues.rew` = the narrator's start → `release`, 0.45 s, tools/build.mjs "pile bus"; replaces the v7–v9 tape-stop and its synthesized motor/thump): everything that starts before `rew` goes to a second set of stems and is read with a moving playhead: forward → stop in ≈ 0.07 s (the grab) → backwards, accelerating to −4.2× (box-filtered, no aliasing), a high-pass opening with the speed, +3 dB through the grab, the fader cut over the last 30 %; then silence. No SFX file, no synthesis: the pile-up itself is spun back. v11: the narrator (main bus) starts 0.2 s after `rew` (`rew = L.s("v02") − 0.2`; first syllable +0.28 s), the K break on the first beat ≥ rew + 0.15 (5.00). Rewind window: pile −21.1 dB vs narrator −19.8 dB (pre-master).
- v10 hook voice distances (`vo[].vol`, `pan`, `far: { lp, verb }`): close q1/q6 −2 dB, q4 −4, q10 −6 (lp 4.5 kHz, a little room), far q2 −9 (lp 2.4 kHz), q9 −11 (2 kHz), q5 −14 dB (1.7 kHz, most room); pans −0.8 … +0.7; Kenan dry, +1 dB, centre.

BANNED:
WhatsApp/Viber/iMessage look (generic bubbles) · logo in a corner · titles/labels above the phone during the app flow · text that moves while read · running labels · closing slogans over the action · red circles · stacked SFX · invented app features or copy · dark void / glow / gradients / pill chips · emoji · two copies of a character · barber-less or client-targeted framing (audience = barbers).
Film-specific: no banner while the app is open (the push is shown on the lock screen) · no invented price list on screen (only the board's copy: "Šišanje od 12 KM · brada od 8 KM", "Fade + brada 20 KM") · no "Nova rezervacija" · the barber's phone never shows client screens (client screens are on the client's own phone).

QA (real seconds, v11, 31.18 s; end lines updated for v14, 30.00 s):
- 0.0 frame 0: hero "Koliko je fade?" bubble + one DM on screen, lock 12:10; 3.0 pile-up, Kenan frowning + sweat; 3.6 "Petnaest." bubble; 4.1 "Koliko je fade?!" over it
- 4.76 last DM lands + rewind starts; 5.04 narrator's first syllable (+0.28 s), "Deseti put danas." up; 4.85 bubbles dimming, Kenan's eyes shut; 5.2 shake gone
- 6.35 dip (no double exposure); 6.8 night split, caption on the seam; 6.9 Edin banner; 7.8 "Fade" typing (left-aligned, caret); 8.1 "Fade 15 KM" sent; 8.35 Emir banner; 8.6 eyes closed; 8.8 whip
- 9.9 sheen on "Usluge i cijene"; 10.9 punch-out; 11.7 sheen on Fade + brada; 12.8 "Vidimo se u petak u 17:30."
- 14.3 "Novi termin" held clean
- 14.9 turn to the door; 15.6 Dino in, bubble "E, imam zakazano."; 16.5 he starts out; 16.8 tilt down to the counter
- 17.0–17.6 rows landing, 17.8 sheen on Dino's row; 18.5 tilt up; 18.9–20.3 Dino in the chair, Kenan nods + smiles, "Ti samo šišaš." (only one Dino at any time)
- 20.9 kicker; 22.4 thread; 23.8 sent FRIZER; 24.25–24.5 big FRIZER enters tilted (no flat frame); 24.9 chip + pills; v14: 27.7 chip; 28.6 v07 ends, FRIZER + chip + pills held and moving; 29.44 music button; 30.0 last frame on the CTA (no logo, never a still frame: min frame step 2.1 over 27.5–30)
