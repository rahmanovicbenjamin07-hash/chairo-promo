# out-partying · Phase 2 directions

Trend reel "while they're out partying btw". 1080×1920, 30 fps, **≈ 8.0 s** (the owner's clip is 5.77 s; it sets the length, not the
12–15 s of the first pitch). All three use the same art style: low-poly night 3D, the ovako-zaradjujes-b rig (`lib/world.js`).
They differ in **where he is, how the camera gets into his POV, and how the three bookings escalate**.

Stills: frame 0 (the thumbnail) of each, rendered from `directions/<x>/index.html` + `scene.js` with the shared kit
`directions/shared/kit.js` (world.js renderer, post pass, person rig, rounded iPhone, Mirza's phone hand generalised as
`makeFaceHold`). Re-shoot with `python3 -m http.server 8765` in `out-partying/`, then `directions/shared/shot.sh <a|b|c> [cam=hand|hand2|pov|crane|safe]`.

- A: `directions/a/still.png`
- B: `directions/b/still.png`
- C: `directions/c/still.png`
- side by side: `directions/stills-abc.jpg`; safe-zone check: `directions/qa-safe-abc.jpg`; hand close-ups: `directions/<x>/qa-hand*.png`

The phone screens in the stills are a neutral placeholder (no copy). The build captures the real Raspored from `dizajn.html`
markup (poziv's `directions/shared/dz.js`) through `lib/phones.js` + `tools/capture-screens.mjs`, as in ovako-zaradjujes-b.

---

## The beat grid (verified on `source/trend.mp3`, 10 ms RMS, peak frames)

| | huss 1 | huss 2 | huss 3 | use |
|---|---|---|---|---|
| intro | quiet 0.00–0.55 | | | hook frame up from frame 0, slow drift |
| triplet 1 | **0.61** | **0.82** | **1.00** | on HIM: three breaths/heaves of his chest + a tiny camera breath (≤ 1.5 % push each) |
| bed | 1.00–2.20 | | | the calm move into POV (≈ 1.15 s), caption dissolves 1.0–1.3 |
| triplet 2 | **2.27** | **2.52** | **2.71** | booking 1 (gap to next triplet 0.96 s) |
| — | soft accent 3.21 | | | the stripe passes over the new row |
| triplet 3 | **3.67** | **3.91** | **4.08** | booking 2 (gap 0.70 s) |
| triplet 4 | **4.78** | **4.96** | **5.12** | booking 3 |
| tail | extra hit **5.62**, clip ends 5.77 | | | 5.62 = start of the fade to the logo |

The coordinator's onsets match within 0.03 s (onset rises ≈ 10–20 ms before each peak; taps land on the onset, the
row-landing on the peak). Gaps shrink 1.42 → 1.12 between triplet starts, so "faster each time" is in the audio.
Not heard, measured: −15.0 LUFS integrated, peaks −8…−13 dB RMS per huss.

**The 5.77 s problem:** the clip ends 0.15 s after the 5.62 hit, so the logo draw (≈ 2.3 s) has no clip under it. Options for the
owner: (1) clip fades 5.3–5.77 and the logo plays over quiet room tone (`room-night.mp3`, low) + one soft `chime` on the wordmark
(my pick); (2) loop the clip's 1.0–2.2 bed once under the logo; (3) end at 5.77 with no logo close (breaks "the logo draw always closes").

**Speed risk (memory: "too fast app section" was rejected):** three taps in ≈ 0.45 s per booking means the "Kome zakazuješ?"
sheet is up ~0.2 s and can't be read. Here the speed IS the joke, so each direction keeps one thing readable: the **booked row
lands and holds** in every gap, with the white stripe over it. Flag for the owner before building.

Common to all: taps = a thumb tap on each huss onset with `click-soft` very low under the clip (the huss carries it; one sound per
beat, never stacked), "Zakaži klijentu" → "Kome zakazuješ?" → a name from **Nedavni klijenti** (Dino, Mirza, Haris, Emir) →
"Dalje · usluga i vrijeme" → the sheet drops and the row lands (the service step is not shown, as in poziv: not designed).
Rows use board copy: e.g. "Mirza · Fade + brada · do 10:45 · 20 KM", "Dino · Fade + brada · …· 20 KM", "Haris · Fade · … · 15 KM";
header count ticks e.g. "7 termina · 108 KM" → 8 / 9 / 10 (sums in real KM). Close: a dark fade on 5.62, the Chairo chair draws
stroke by stroke, "Chairo", `chairo.app` (`lib/cta.js` brand close only; `cta.mode` off, no FRIZER, no voice).

---

## A · "Zadnji u radnji" (the last one in the shop)

**Look.** The ovako shop after closing: lights off, one warm sconce left of the mirror (shade lit, no halo), the cold city in the
window, a broom on the wall. Kenan (no apron, dark tee) sits back in his own barber chair, left arm on the armrest, phone in his
right hand; the screen lights his face cool-white. Chequer floor, cold blue/violet grade. Most "barber" of the three: the chair
says it without a word.
**Camera.** Frame 0 front three-quarter from his left, waist-to-knees, face at ≈ 31 % height. 1.00–2.15: one eased **orbit**
round his right side at a constant ~0.9 m radius, rising, ending ~0.35 m above/behind his right shoulder looking down at the phone
(his shoulder edge just in frame, the head never crossed, no roll). The last 0.3 s is a gentle push (≤ 1.15×) so the full phone
sits centred with margin, active rows near frame centre.
**Escalation: "the day fills".** One day in Raspored, "Petak, 9. oktobar" with three "Slobodno · 30 min" rows. Each triplet books
the next free row top to bottom (Mirza → Dino → Haris); booking 1 shows the whole sheet, 2 and 3 are the same taps but the
camera's push creeps in a further 3 % each so the phone grows slightly as he speeds up. The header count ticks on each landing.
After the third, no "Slobodno" is left on screen: that's the payoff frame (5.12–5.62).
**Hook.** The trend's own TikTok-native caption: white, Plus Jakarta 700, lowercase, thin dark outline + soft shadow, two lines,
centred above his head on the dark wall (y 215–390), up from frame 0, dissolves during the orbit. Readable at 720p (≈ 50 px there).
**Sound.** trend.mp3 as the whole bed from frame 0; taps under it; nothing else until the logo (option 1 above).
Recreation variant: same grid (see the end).
**Length.** ≈ 8.0 s (5.62 fade → logo to ~7.9).
**Still:** `directions/a/still.png`. QA: grip correct (thumb over the near edge, four fingertips over the far edge, palm on the
back: `a/qa-hand.png`, `a/qa-hand2.png`), no clipping seen, face upper third, no bloom. Weak point: his left arm on the armrest is
long and straight; bend it a touch in the build.

## B · "Kod kuće" (1 a.m., on the edge of the bed)

**Look.** A small bedroom: unmade bed, the bedside lamp OFF, a glass of water, the black cape over a chair, the city + moon in the
window. He sits hunched on the bed's edge, elbows near his knees, phone low in his right hand, the left hand under it. Cold blue
room; a warm sliver of hall light through the door ajar (unlit warm plane + a point light, no halo). The most "grind" posture of
the three, closest to the trend's real clips.
**Camera.** Frame 0 low front three-quarter from his right, nearly full body (face ≈ 36 % height, the window above him).
1.00–2.15: a **crane up and over** him: the camera rises and moves forward above his head (staying ≥ 0.35 m above it) and tilts
down into a **top-down look at the phone in his hands** (the owner's liked "camera pushing down into a phone, no roll"; the up
vector stays on his forward axis so the phone reads upright).
**Escalation: "the week fills" + the light warms.** Each booking is on a different day using the real week strip
(Pon 5 · Uto 6 · Sri 7 · Čet 8 · Pet 9 · Sub 10): booking 1 on Čet, 2 on Pet, 3 on Sub; on 2 and 3 the first huss is the day tap.
Each landing warms the room one step (cold → gold, the off-the-clock / ovako gold flood from the phone outward): booking 3 lands in
full gold. That's the strongest visual escalation, and it reads with sound off.
**Hook.** TikTok "background" caption: black lowercase type on white rounded boxes (one per line), above his head
(y 260–440). The most native-looking: it reads as a real trend post.
**Sound.** trend.mp3 from frame 0. The gold steps can carry one soft `sparkle`/`chime` at a low level on the third landing only
(not on every step: one sound per beat).
**Length.** ≈ 8.0 s.
**Still:** `directions/b/still.png`. QA: grip correct (`b/qa-hand.png`, `b/qa-hand2.png`), the left hand sits under the phone
without touching it, no clipping, no bloom. Weak point: the phone is small in frame 0 (it's low and edge-on); the breath beat on
triplet 1 has to carry the shot. The crane end frame (`cam=crane`) is still rough.

## C · "U autu ispred radnje" (parked outside the closed shop)

**Look.** He's in his parked car at night outside the dark shop ("BRKO BARBER" sign unlit, barber pole off), driver's window open,
left forearm on the sill, phone in his right hand over the wheel. Seen from outside the window, front three-quarter. Warm street
lamp from the front-left against the cold night: the best skin tones of the three. A takeaway cup in the console, his cape folded
on the passenger seat. Dash clock "01:12".
**Camera.** Frame 0 outside the window, chest-up, face at ≈ 27 % height. 1.00–2.15: a gentle **push in through the open window**
(an opening, not a person) rising over his LEFT shoulder to look down at the phone over the wheel (his cheek/shoulder edge stays
at frame left; no roll, head never crossed).
**Escalation: "three in one minute".** The phone's status-bar clock (and the dash clock at the frame edge) read 01:12 through all
three bookings; just after the third lands the clock turns 01:13. Hands escalate too: booking 1 one thumb; for 2 the left hand
comes off the sill and holds the phone; 3 is two thumbs. The proof of speed is a real clock, not a counter.
**Hook.** House type (ovako `.bt`): Plus Jakarta 800, cream, tight tracking, lowercase, on the soft dark radial backing, above his
head on the car roof (y 215–380). Most on-brand, least "trend-native".
**Sound.** trend.mp3 from frame 0; under the intro a faint street/room tone could sit (it's outside) but the clip's own bed is
enough; I'd add nothing.
**Length.** ≈ 8.0 s.
**Still:** `directions/c/still.png`. QA: grip correct and the phone clears the wheel rim (`c/qa-hand.png`, `c/qa-hand2.png`),
no clipping, no bloom. Weak points: the car interior is the least readable set at phone size (lots of dark mass); the 01:13 clock
detail is too small to land without a push, and it isn't the owner's stated setting (shop or home).

---

## Recommendation

**A, with B's light escalation borrowed.** A is the clearest read in the first second (barber chair + empty shop + phone = "a
barber grinding after hours"), it's set where the owner asked, and "the day fills until no Slobodno is left" is the single most
legible payoff for barbers in a 0.96 → 0.70 s rhythm. Its orbit into the over-the-shoulder POV is the calmest of the three moves.
Folding B's cold → gold step per booking into A gives it a visual escalation that works with sound off.
B is the close second (most trend-native caption + posture). C is the weakest at phone size.

## Recreation variant (owner asked to compare)

Same picture plan and the same beat grid, so the two audio versions are swappable in one build (`config.clip` switch):
- **Huss:** "Huss Huss Huss Sound Effect", freesoundslibrary.com
  (https://www.freesoundslibrary.com/huss-huss-huss-sound-effect/, 2 s, MP3 320 kbps in a zip). License **CC BY 4.0**, commercial
  use allowed; attribution required: "Downloaded from www.freesoundslibrary.com" (put it in the post caption). Usable. Caveat: the
  site claims to own it, but the sound is a meme derived from a Roblox clip, so its provenance is unverifiable (low risk for a
  2 s SFX; owner's call). Their /license page 404s; terms are from the sound page + About page. No CC0 alternative found.
  Cut one triplet from it and place it at the 4 measured triplet times.
- **Voice:** the owner's clip has no words, so the recreation can stay voiceless (the caption carries the line, as in the trend).
  If a spoken line is wanted, the stand-in is free **edge-tts en-US-AndrewNeural** (rate −10 %, flat/deadpan), "while they're out
  partying btw" at 0.05–1.45 s over the quiet intro with triplet 1 ducked ~6 dB under it; the final take would be ElevenLabs v3
  with a `[deadpan] [whispers]` tag. Not generated yet.
- **Bed:** low `room-night.mp3` + a soft synthesized pulse at the clip's tempo, no music drop at the logo.

## Open questions for the owner

1. The clip is 5.77 s: OK to close the logo draw over quiet room tone + one chime (option 1), or loop the bed?
2. Three bookings in ≈ 0.45 s each: OK that the sheet flashes and only the landed rows are readable?
3. Caption style: trend-native white outline (A), white boxes (B), or house cream type (C)?
4. Recreation: voiceless (like your clip) or with the spoken stand-in line?
5. Is the CC BY attribution line in the post caption acceptable for the recreation's huss?
