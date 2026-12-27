# Brojim glave · review log

(One section per round: what the owner said, what changed, what was measured, what nobody has checked.)

## Round 1 · v2 (2026-12-27) · `renders/v2-final.mp4`, 44.0 s
Script v1, approved by the owner word for word ("ok go build it"). v1 was only an internal render, the owner sees v2.

**Changed by me while joining picture and sound**
- The wave stays about 1.3 s with all seven hands up (was 0.75): the pause before "Evo ga opet." is 1.75 s.
- A passer behind Haris in the first seconds does the same look as Haris (not in the script, no words): "Svaki muškarac ovo radi" is seen, not only said.
- Phone: palm and jacket sleeve under it (in v1 only a loose thumb was seen).
- Emir is completely out of the picture before the cut; his steps are 3 dB softer; the watch buzzes once more under the hand.

**Measured / looked at**
- `npm run check` 0 errors (1 warning `dead_stretch`: the tool doesn't see motion drawn by script).
- All 15 cuts on their frame, no one-frame flashes (v2: only camera moves and cuts jump). Sheet at 4 fps of v1, key frames of v2-final.
- Heads: 4, 5, 7, always completely visible while he says the number. Tally 8 → 11 → 12.
- −14.3 LUFS, true peak −1.6 dBTP, no hole over 0.4 s under −45 dB, no click.
- Whisper line by line: every line right. "s kauča" is heard as "skauča" (that is how the voice says it).

**Not checked:** nobody has listened to it or watched it running; everything is stills and numbers. The sounds were chosen by description and measurement.

**Weakest places**
1. 7.0-7.6 s ("Da uđem i pitam?") and 29.5-30.5 s ("A što ne zakažeš?"): the pose is held, only face and mouth move.
2. l6 is a normal voice made closer and softer, not a real whisper (the free voice can't whisper).
3. "Zakazano" stands still for about 0.8 s.

**App:** booking 25 minutes ahead works only if the shop's "Najkasnije" is set to "Do samog početka" (the default is 24 h).

## Round 2 · v3 (2026-12-27) · `renders/v3-final.mp4`, 40.5 s
**Owner on v2:** "when the watch noti goes out and comes the shop scene, either kick out the scene where they all wave and put the barber say evo ga opet and aeveryone laughs in the shop / kid at the en "a sto ne zakazes u chairu" should be that, make vid a bit faster like 1.1x or sum"

**Changed**
- The wave is out. Straight from the watch to Kenan: "Evo ga opet.", then the seven, Kenan and the man in the chair laugh (2.2 s, it goes on behind Dino and steps back under "Dvanaesti put.").
- Emir: "A što ne zakažeš u Chairu?" (voice text: "u Čejru!", the only spelling and ending that stayed clear at this speed).
- `speed: 1.1` in config.js: picture and voices together, pitch unchanged. PET, SEDAM and l17 are spoken a little calmer so that they stay clear at 1.1x. "Zakazano" got 0.1 s more, so the speed doesn't eat it.

**Measured / looked at:** check 0 errors · 14 cuts clean · −14.3 LUFS, true peak −1.7 dBTP, no holes, no clicks · Whisper on the mix: every line right ("Čejru" is written "cijelu" or "učeiru", it doesn't know the name) · 5.1 syllables/s, talking 64 % of the time, median gap 0.59 s.

**Not checked:** nobody has listened to it or watched it running. The laughs were chosen from measurements in na-nulu.

**Weakest place:** the pauses. samo-nemoj-zvat v1 had about the same numbers (61 %, 0.62 s) and got "too slow, gap between talking points is too noticeable". If this one still feels slow: shorten the pauses, not the voices.
**Tools:** gaps.py, levels.py, hear-lines.sh, cuts.sh, key.sh now count with `speed`.

## Round 3 · v4 (2026-12-27) · `renders/v4-final.mp4`, 43.0 s
**Owner on v3:** "a sto ne zakazes u chairu" then guy says "u chairu?" and does the app scene / after "evo ga opet" to laugh is a big gap somehow feeling weird, should start myb a bit earlier? / then generate voices / myb video can be at 1.07x

**Changed**
- New line l13b, Haris: "U Chairu?" straight at the boy, then he looks at the phone in his hand, it lights up and comes up: "Ima u pola šest!" (0.75 s from line to line, was 1.05).
- The laugh: the first men crack up while Kenan says "opet" (`c.crack`), the laughter is heard as its last vowel ends (about 0.06 s after it, was about 0.3 s) and the faces are there with it. "Dvanaesti put." comes 0.2 s sooner after "opet".
- Real voices, ElevenLabs v4: Haris = Luka, Kenan = Ivan, Dino = Dominik, the watch = Sara, Emir = Maja +4 semitones. 5 calls, 769 characters, no retries; the outro line is Luka's take from kolika-je-plata.
- `speed: 1.07`. Slow takes run a little faster (`takeTempo` 1.02-1.2), l6 slower (0.95).

**Measured / looked at:** check 0 errors · 14 cuts clean · −14.3 LUFS, true peak −2.0 dBTP, no holes, no clicks · Whisper on the final file: every line right · 4.9 syllables/s, talking 66 % of the time · the laugh at 12.5 fps, the app scene at 4.5 fps, the whole film at 1.5 fps.

**Not checked:** nobody has listened to it or watched it running. Boy = a woman's voice raised, needs an ear. "PET?!": Whisper hears "Pet" in the voice alone and in the whole film, "Bit" when the line is cut out of the mix.

**Why longer than v3 (40.5 s):** the new line, 1.07x instead of 1.1x, and the real voices speak a little slower.

## Round 4 · v5 (2026-12-27) · `renders/v5-final.mp4`, 39.7 s
**Owner on v4:** "little boy sounds like a little girl, too high pitched i think / after "ima u pola sest" we have a long weird pause without talking / after he books should be smthn like "ovo je prelahko" then as he goes into the shop towards chair he should greet our barber i dont know if hes kenan like "ee kenane" / "a oni samo sjede" towards end we have so much empty space and somehow weird / make video 1.2 instead of 1.07 its still a bit slow somehow weird"

**Changed**
- Emir = Teddy (a real boy's voice) 1-2 semitones lower: SEDAM about 220 Hz (was 333), the question about 288 Hz (was 348).
- New lines: l14b "Ovo je prelahko!" on "Zakazano", l14c "Eee, Kenane!" as he walks in with his hand up; Kenan nods back. The barber is Kenan (the app screen says so).
- Silence: "Ima u pola šest!" → next word 0.35 s (was 3.4 s to "A oni?"); the walk-in to "A oni?" 0.38 s; "Oni samo sjede." → "Od sad…" 0.42 s (was 0.89).
- The last two shots are 12 % closer, so there is less empty wall.
- `speed: 1.2`; the fastest lines (l3, l6, l13, cta) are held back so that they stay clear.
- The street steps back under the boy's question; the hand clap on the watch 3 dB softer.

**Measured / looked at:** check 0 errors · 14 cuts clean · −14.3 LUFS, true peak −2.0 dBTP, no holes, no clicks · 5.2 syllables/s, talking 74 % of the time (v4: 66 %) · Whisper on the final file: every line right except "Ima u pola šest!" (it falls on Whisper's own 30 s cut; right when cut out alone) · the end scene at 6.5 fps, the whole film at 1.6 fps.

**Not checked:** nobody has listened to it or watched it running. Teddy is an American cartoon voice speaking Bosnian: needs an ear.

## Round 5 · v6 (2026-12-27) · `renders/v6-final.mp4`, 42.8 s
**Owner on v5:** "00:36 we cut to the guy talking od sad brojim s kauca, but lets make it like the trimmer goes over his head the barber does it and hes fresh, then he does that talk, also outro should myb go like "frizeru predji na aplikaciju besplatno, klikni link...""

**Changed**
- The haircut happens on screen, in the same shot: the trimmer goes over his head in 0.7 s, the fresh cut appears behind the blade, locks fall, the clock runs 17:30 → 18:00. His face goes from worried to a grin, then "Od sad brojim s kauča."
- Outro: "Frizeru, pređi na aplikaciju besplatno, klikni link u bio, tamo imaš sve." (one new Luka take). The picture stays sharp until "klikni".
- The jump to a bigger Haris at the end is gone; a small slow push in instead, Kenan stays in the frame.

**Measured / looked at:** check 0 errors (1 known false alarm) · 13 cuts clean, the old cut at l17 is now one shot · −14.3 LUFS, true peak −2.0 dBTP, no holes, no clicks · Whisper on the final file: every line right ("Ima u pola šest!" again on its 30 s cut, right when cut out alone) · the haircut at 12 fps and its last 8 frames enlarged, the outro at 2.4 fps.

**Not checked:** nobody has listened to it or watched it running. The rest of the film is as in v5 and was not looked at again.

**Weakest spot:** the outro is 4.1 s long now (was 1.7 s).
