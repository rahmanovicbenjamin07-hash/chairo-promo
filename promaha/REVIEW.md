# Promaha · REVIEW

## Round 2 (2026-12-24) · `renders/v4-final.mp4` · 35.8 s · real voices (owner: "generate voices")
ElevenLabs v4, 6 calls, 904 characters, 0 retries: Kenan = Ivan, Haris = Luka, Tarik = Martin, Edin = Davor, Dino = Dominik, Emir = Boris; Faruk's shout = Davor 1.5 semitones lower; outro = the take sjedi uses. Prompts: `assets/vo-takes/raw/prompts.json`, cut: `tools/v4-cut.py`, tempo per voice in `config.js → takes` (1.12-1.25, single lines `takeTempo`). Without `takes` the free voices come back.
- Both "VRATAAA!" are real shouts, so the shout / cry filters are off; only l20 keeps the "through the glass" filter.
- Bubble "a ne na vratima." came 0.8 s too early (also in v2): now on the word. v3 → v4 changes only that (frames 961-987), same sound.
- 33.6 → 35.8 s: the actors speak slower; gaps and pauses are as in v2.
- Line times (s): l1 0.10 · l2 1.66 · l3 2.67 · l4 3.81 · l5 5.59 · l6 8.24 · l7 9.65 · l8 11.07 · l9 13.57 · l10 14.93 · l11 15.63 · l12 17.43 · l13 18.27 · l14 18.82 · slam 19.82 · l15 20.28 · l16 22.66 · l17 24.71 · l18 25.70 · l19 26.26 · l20 28.52 · l21 31.07 · CTA 33.69-35.33.
- Measured: −14.3 LUFS, true peak −1.2 dBTP, no silence (−45 dB, 0.1 s). Voice over effects 8-21 dB while the voice sounds (l13 lowest). `npm run check`: 0 errors, 1 warning. Whisper large-v3 on the final file: every line there and in order ("Ima l' gužve" heard "Ima li gužve" on the mix, "Imal guže" on the final file).
- Looked at: whole film at 5 fps, the changed bubble at 10 fps.
- **Not verified:** nobody has listened to it.
Contact sheet: `snaps/v4-contact.jpg`.

## Round 1 (2026-12-24) · picture and render · `renders/v2-final.mp4` (first one shown to the owner)
33.60 s, 1080x1920, 30 fps, h264 + aac. `v1` was internal only. Contact sheet (2 fps): `snaps/v2-contact.jpg`; stills: `snaps/key/`.

**Looked at:** v1 and v2 whole at 5 fps, the fast moments at 10–15 fps, every cut of v1. `npm run check`: 0 errors, 1 warning. Not watched in real time by anybody; the sound is measured, NOT heard.

**Changed from v1 to v2 (my own review)**
- Haris before the cut looked like a girl with a bob: now a young man's messy wet mop, ears free, thicker brows, light beard shadow.
- Frame 0: Kenan's hand had no arm. Edin beams, Emir is sincere and smiles on "Jesam. U trojci.".
- Longer: cape over the face (new closer cut with Kenan in the wind), the bench tilting their heads, the hand on the handle, the shop breathing out.

**Final file:** −14.3 LUFS, true peak −1.2 dBTP, LRA 5.6, no silence (−45 dB, 0.1 s). Whisper: every line there and in order.

**Weakest spots**
- "Ima l' gužve?" (gust under it now) and "u tramvaju" are the least clear lines with the free voices; the bubbles carry them.
- The cutting is 1.05 s and "Zakazano" 0.74 s: both read in stills, both are quick.
- In the second choir and in the stares Haris is slightly cut by the left edge.

## Round 1 (2026-12-24) · sound part · 33.60 s, no music, free edge-tts
Voices, timing and mix only; the picture has its own part. Everything below is measured on `assets/audio/mix.wav` (before the render and `tools/final.mjs`). Lines, cues and sounds: `episodes/promaha.js`.

**Line times (s)**
l1 0.10–1.34 · l2 1.31–2.19 · l3 2.43–3.46 · l4 3.56–4.44 · l5 4.98–6.57 · l6 7.13–8.45 · l7 8.42–9.87 · l8 9.84–11.25 · l9 12.35–13.52 · l10 13.49–14.21 · l11 14.18–14.80 · l12 15.87–16.64 · l13 16.68–17.26 · l14 17.24–18.41 · l15 18.85–19.37 · l16 20.94–22.74 · l17 22.78–23.90 · l18 23.87–24.31 · l19 24.28–25.24 · l20 26.54–27.53 · l21 29.00–31.42 · CTA 31.38–33.09. End 33.60.

**Moments**
- Slam 18.31, neck 0.22 s later (18.53). Comb slides in view 0.6 s, bench tilts 0.65, Haris's face alone 0.70, then l16.
- Cutting (cut0 → comb) 1.05 s. Hand on the handle 0.64 s, stares 0.82 s. Phone shot 1.84 s, of which "Zakazano" 0.74 s; then the shop breathes out for 0.66 s.
- After door 3 shuts: 0.16 s of nothing but a very low room before "Kenane, ukočio sam se!".
- Length: 33.37 s in v1. For v2 the gust starts under l2 (the cape is up 0.5 s longer), and the handle, bench and breathing-out shots are longer; partly paid for with a shorter gap before l17 and a shorter tail: 33.60 (SPEC limit was 33.5; the last 0.1 s stays so the hairdryer has 0.46 s).

**Voices** (all edge-tts; `say` is only how the voice is told to say it, bubbles keep the approved words)
- l6 "Kod vas nešto pušee!" +5 %: heard "puše" (every plain take is heard "puši"). l8 "Jesam! U troj-ci." +5 %. l11 "Ne moguu!" +5 %, l12 "Pod libeluu." +15 %, l15 +5 %.
- l5 is one breath ("Radite, e super, …"). l9 and l16: Haris +50 / +70 Hz with a new half-shouted colour (`cry` in `tools/audio.py`). l9 holds its pitch to the end (raw take 284 / 259 / 262 Hz); l16 drops on the last "je".
- Choir: Haris joins the second one (`l14d`, `tools/shout.py`). First: three voices, vowel held about 0.5 s; second: four voices, higher, vowel about 0.65 s, 1.1 dB louder.

**Measured**
- −14.3 LUFS, true peak −1.2 dBTP.
- Loudest 0.2 s of the film: the slam −7.7 dB; then the second choir −8.7, l16 −9.5, l9–l11 −9.7, the first choir −9.8.
- Voice over effects + bed (dB, frames where the voice sounds): l1 17 · l2 12 (the gust now blows under it) · l3 11 · l4 13 · l5 9 · l6 11 · l7 11 · l8 9 · l9 16 · l10 16 · l11 22 · l12 18 · l13 8 · l14 15–16 · l15 11 · l16 17 · l17 17 · l18 18 · l19 12 · l20 11 · l21 9 · CTA 11. One choir voice (l14c) reads 0 because its last 0.1 s runs into the slam. Over the whole line, pauses included, l13 is 5.
- Quiet between replies: 0.04–0.13 s where they answer each other, l16→l17 0.19. Longer on purpose: l2→l3 0.27 (gust) · l4→l5 0.70 (hairdryer) · l5→l6 0.64 (second crack, storm) · l8→l9 1.21 (ear on the shoulder) · l11→l12 1.15 (cutting) · l14→l15 0.48 (slam, neck) · l15→l16 1.50 (comb, bench, his face) · l19→l20 1.20 (handle, stares) · l20→l21 1.39 (phone, breath).
- Floor in the gaps (50 ms frames, the pause and the outro left out): p10 −29.3, median −23.0 dB (sjedi v11: −28.4 and −17.1, so this film's gaps are quieter in the middle).
- Whisper large-v3 on the full mix plus its last 7 s: every line there and in order. It writes "Ima u gužve", in v2 "Ima ogužde" (Ima l' gužve), "Jesi LP rođen u tramaju" (Jesi l' ti … tramvaju), "na krivo". The mix has to be checked in two parts: past 30 s Whisper invents a closing sentence.
- Cut out alone (on the build before the last balance), weaker: l2 "I malo goževe", l3 "Bratan!", l6 "Kod vas nešto kuši", l8 "u trojici", l15 "Prosvo je".
- Onsets (`tools/cues.py`): every hit is within 10 ms of its cue, or 26 ms early where it swells in (cape, second crack); the bench creak begins 86 ms before its hit. Soft sounds with a fade-in speak 10–100 ms after theirs.

**What sounds where**
1. Living shop: hair salon + murmur + room, never ducked. It drops only under door 3 and the quiet after it, on Haris's face and when the hand is on the handle.
2. Four winds: short gust · two quick hits · long howl with everything flapping · short and whistling. At the end a thin whistle outside. All step back 11 dB under a voice.
3. Hairdryer: warm and low, both gusts of door 2 pull its motor down, door 3 kills it.
4. Neck: small click · dry click · second dry click · long wooden creak with a knock · big crack · one click back. Never ducked.

**Sounds** (Freesound; licence read on each sound's own page on 2026-12-24, reused ones too: all CC0 1.0, `https://freesound.org/s/<id>/`)
| id | sound (author) | used for |
|---|---|---|
| 764581 | AMBIENCE Hair Salon (elricadavis) | the living shop |
| 244915 | Small coffee shop quiet (JarredGibb) | murmur under it |
| 860933 | Room Tone Small Apartment (artemditkovsky) | room |
| 569109 | Short Wind/Air Woosh, A gust of wind (NIKOKnecht) | door 1, gust |
| 352421 | wind_gust (joseph.larralde) | door 2, two hits |
| 331527 | Wind Howling thru window crack (DAVESTALKER) | door 3, the howl |
| 406380 | material flapping quickly in heavy wind like flag (kyles) | door 3, everything flaps |
| 468209 | Wind Howling and whistling and banging louder (markdmurray) | door 4 |
| 396533 | Wind Whistling Window Frame (pavelvon) | outside, at the end |
| 725396 | A wooden door being opened and closed (serøutōnin--deprivəd) | door 1 (`door-open.wav`, `door-close.wav`, source per sjedi/REVIEW.md) |
| 658816 | open and close door hard (tlabrant1) | door 2 open |
| 485111 | Glass Door Closing 1_1 (Joao_Janz) | door 2 shut |
| 736559 | Opening Glass Door (Kraftaggregat) | door 3 wide open |
| 619695 | Gentle Door Close (monochromerose0) | door 3 shut softly |
| 352439 | Wooden Door, Open, Soft Close, Hard Close (Kinoton) | door 4 open |
| 455758 | door wood old with inlaid glass close hard rattle (kyles) | the slam |
| 452595 | door wood hit +window rattle slam bang (kyles) | the slam's thump |
| 104347 | Glass Windows Shaking (RutgerMuller) | windows after the slam |
| 841852 | Falling into sand with knees (Dreadman247) | snow off the door frame |
| 214002 | door handle 7 (FenrirFangs) | handle down, handle let go |
| 494565 | Shop door bell (775noise) | bell, doors 1, 3, 4 |
| 325191 | Office/Store Door Bell Jingle (EpicWizard) | bell, door 2 |
| 503134 | Small Bell Ringing (se2001) | bell shaking after the slam |
| 218222 | knuckles crack9 (Reitanna) | neck 1, 10° |
| 118256 | Cracking Knuckles (pwausc1) | neck 2, 14° |
| 449608 | Knuckles Cracking (SMuntsinger) | neck 3, 22° |
| 802595 | Creaking Floorboards 13 Long Slow (qubodup) | neck 4, the creak to 38° |
| 144943 | Knock_1 (deleted_user_2104797) | the knock at its end |
| 574752 | Bone Breaks (celery snaps) (ericnorcross81) | neck 5, back to 0° |
| 475965 | knuckles cracking (borq1) | one click back to 38° |
| 637534 | flap flag throw unfurl (kyles) | the cape goes up like a sail |
| 263454 | Clothes Whipping (AlecCorday) | cape falls, flaps, comes off |
| 389440 | Papers Flapping; Intense (RossBell) | receipts whirling |
| 67040 | Newspaper_9 (waterboy920) | the page on Faruk's face |
| 457028 | Hair Dryer / Hairdryer (Breviceps) | hairdryer |
| 445965 | Scissors / cutting / hair cutting (Breviceps) | snips, the last one along the fringe |
| 662311 | Electric Hair Clipper, being used (ARodLRU2018) | clipper |
| 257349 | small water drops (arseniiv) | wet hair |
| 321487 | Dropping a Pen on Wood (dslrguide) | comb laid on the hair |
| 533811 | peine (JSROSERO) | comb sliding |
| 361661 | Item Drop_Plastic 001 (mjvilches) | comb on the floor |
| 454378 | wood creak low sit down on loose park bench (kyles) | holding on to the bench, leaning |
| 804959 | squeaking of rotating desk chair (MeanRaccoon) | Haris turns with his whole body |
| 657255 | Old Clock Pendulum (Tom_Kaszuba) | ticks at 18:40 and 18:55 |
| 578325 | Blink 01 (nomiqbomi) | the blink |
| 495390 | Foley_Clothes_Jacket_Whoosh_Sequence (Nox_Sound) | hands to the head |
| 476804 | Clothing: Rustling 2 (Phone out of Pocket) (Sheyvan) | phone |
| 718692 | small switch flick (ccovi) | tap |
| 815289 | Klick - Generic Notification Sound (Demcker) | one ping on "Zakazano" |
| 25281 | Sighs2_ses1 (freesound) | the shop breathes out |
| 520276 | Zisa, Relief, Moan, Tired, Exhale_2 (hisoul) | the same, second person |
| 818132 | MKE600 - Breath - Exhale (Sadiquecat) | the same, third person |
| 163164 | heavy cloth rustle (jacobzeier) | winding the scarf |
| 802602 | Soft Hand Impacts (JelloApocalypse) | patting it flat |

`haptic.wav` is synthesised in this repo. The files copied from sjedi that this film doesn't use were deleted.

**Not verified**
- Nobody has listened to it. Sounds were chosen from titles, envelopes and spectrograms, voices from Whisper and pitch.
- No render: nothing was checked against the moving picture, only against the cues. The page smack uses the picture's own time (`c.s7 + 0.34`), typed in both files.
- The salon recording has people in it; whether words can be made out was not checked.

**Weakest now**
- l6: right in the full mix, but alone under the howl the last word is still misheard. It is the line whose meaning turns on one vowel.
- l8 "trojci" is heard as "trojici" about half the time.
- The voices are stand-ins: the choir is a held vowel from calm takes, Haris's fear is pitch and colour, not acting.
- The slam is only 1 dB over the second choir (the limiter holds it); its attack and bass set it apart more than its level.
- l13 "A sad?" is the tightest line over its wind and bell.
