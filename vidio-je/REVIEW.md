# Vidio je · REVIEW

<!-- One section per round, newest at the bottom. Renders are never overwritten. -->

## Round 1 · 2026-12-29 · `renders/v3-final.mp4` (first one shown to the owner)
40.8 s, 1080x1920, 30 fps, free edge-tts voices, no music and no bed. v1 and v2 are my own check renders.

**Made:** script v1 as approved; car, cast, chat, story, app, shop, haircut, outro; 11 sounds, all CC0 (`source/sounds.md`).
**Fixed between v1 and v3:** Kenan's shirt ended over the bare floor at 18:05 (outer trouser leg added); elbow typing 0.4 → 0.6 s; the wheel shot (l14) lighter and closer; l11 and l18 start later so the wipe and the haircut have their own moment; l20 "Frizeru" was spoken as "Friziro" (said without the comma pause, −8 % rate, 5.8 syllables/s; the text keeps its comma).
**Measured:** `npm run check` 0 errors, 1 warning (dead_stretch, the planned silence). −14.3 LUFS, true peak −1.6 dBTP. Digital silence from the dots to the fall (14.15-15.8 s). Horn and l7 about equally loud (loudest 200 ms −6.2 / −6.3). Whisper on the finished file understands every line (l2 comes out as "Kada je video?"). All 17 hard cuts clean (seen frame by frame on v2; v3 changes only the sound and timing from l20 on, its ending was looked at again). Speech 72 % of the time (goal was about 80 %): the rest is the dots, the fall, the horn, the elbow, the tap on "Zakaži" and the haircut.
**NOT heard / NOT verified:** nobody has listened to it or watched it at normal speed; not tried on a phone. By ear: is the horn funny or just loud, does its held note sound natural (the real hoot is 0.25 s, its middle is held), do l2-l6 feel whispered (the free voice stays voiced), is "shout" on l7 / l9 harsh.
**Weakest shot:** the elbow typing (three presses in 0.6 s, "jjkklč" stands for about 0.2 s). Second: the haircut, one stroke in 0.8 s.

## Round 2 · 2026-12-29 · owner's notes on `v3-final`
1. 00:19 scene: phone buzzes a lot → client "što ne vidiš ko je" → barber "svi pišu za termin, kad bih im svima odgovorio ne bih nikad šišao".
2. End: client "poslao sam ti poruku", barber "zar si?".
3. "Delivered" instead of "seen"; with the story it has the same weight.
4. On script v2: "instead of isporuceno use poslano" · barber: "kad bih svima odgovorio nikog ne bih osisao" · "sta je ovo na dnu storya" · "generate voices also for this". The three dots were proposed as out; the owner edited the other lines and said nothing about them, so they are out.

**Render:** `renders/v5-final.mp4`, 42.8 s (v4 = my check render).
**Changed:** the four notes; new shop scene (ten real buzzes on wood, one new message each, 40 to 50, Haris's own message is pushed out of the list); the silence now stands on "Poslano 14:10"; l18 / l19 swapped hands; ElevenLabs v4 voices (Haris = Luka, Faruk = Martin, Edin = Dominik, Kenan = Ivan, client = Davor; 5 calls, 834 characters, no retry; outro line reused).
**Changed without a note, to match the real app:** "Utorak, 12. januar · 18:30 – 19:00" instead of "Danas, ..."; free times every 15 minutes (18:45, 19:00).
**Measured:** check 0 errors, 1 warning (`sweep_static`, cause not found; the render moves normally). -14.3 LUFS, true peak -1.9 dBTP. Digital silence 14.5-16.05 s. Whisper on the finished file understands every line; l2 is written "Kacimu pisao" ("Kad si" runs together, normal speech). Shout l7 about 3 to 4 dB over the talking. Speech 75 % of the time. All hard cuts clean on v5.
**NOT heard / NOT verified:** nobody has listened or watched at normal speed; not tried on a phone.
**Weakest shot:** the client's line (l11): bubble, clipper and phone close together for 1.4 s. Second: the haircut, one stroke in 0.8 s.

## Round 3 · 2026-12-29 · owner's notes on `v5-final`
"video should be in 1.2x main narrator voice changed, "sto ne vidis..." line is off mispronounced sounds like why do you not see, the guy asking "online?" should be "jel online?" then gap between dialog bubbles should be smaller"

**Render:** `renders/v8-final.mp4`, 34.4 s (v6, v7 = my check renders).
**Changed:** film speed 1.2 (config `speed`, picture drawn at the new pace, no dropped frames) · Haris = Slobodan instead of Luka, outro included · new take of l11 in one breath (the old one and the first new one split into "Što ne vidiš? Ko je?") · l5a "Jel online?" (voice + bubble) · pauses between replies 0.11-0.20 s (0.23-0.39 before), the action pauses shorter too. Buzz files 0.3 s instead of 0.36 so they stay separate at 1.2x.
**Measured:** check 0 errors, 1 warning (`sweep_static`, as before). -14.3 LUFS, true peak -1.9 dBTP. Digital silence 11.7-13.05 s. Whisper large-v3 on the finished file: every line right; l2 is still written "Kacimo pisao" (runs together at every tempo, same take as round 2). Haris's lines evened out in tone (1.4 to 7.4 dB, before 4.7 to 20.9). "Possible click" at 28.11 s = the k of "poruku", also in the raw take.
**NOT heard / NOT verified:** nobody has listened or watched at normal speed; not tried on a phone.
**Weakest shot:** the haircut, one stroke in 0.67 s at the new speed. Second: l11 (bubble, clipper, phone close together).

## Round 4 · 2026-12-29 · owner's notes on `v8-final`
1. "the scene where they look at the sent msg and no reply then falls on steering wheel is weird, not connected at all … there should be a sigh or aah or aajj"
2. "outro is pretty weird like poslao sam ti poruku then zar jesi and insta switch to outro". I proposed two endings; owner: "ok do 1 and 2 with a".

**Render:** `renders/v10-final.mp4`, 37.9 s (v9 = my check render).
**Changed:** (1) over "Poslano 14:10" Haris says "A meni ništa." (l9); then l10, a real sigh: on the breath his shoulders drop and his eyes close, Faruk and Edin look at him; on "ajj" the phone goes down and his head sinks (1 s instead of 0.25 s), the sigh ends in the horn. The silent beat is gone. (2) l19 = "Zar jesi? Ja sam vidio samo termin."; Haris takes his eyes off him, one blink, slowly to us, 0.8 s before "Frizeru, …"; Kenan goes back to the hair meanwhile.
**Measured:** check 0 errors, 1 warning (`sweep_static`, as before). -14.3 LUFS, true peak -1.7 dBTP. Whisper large-v3 on the finished file: every line right, l10 = "Aj...", l2 still "Kacimo pisao". First l9 take was mumbled ("Ameninjušta" at every tempo), one retry. "Possible click" at 29.5 s = the k of "poruku".
**NOT heard / NOT verified:** nobody has listened or watched at normal speed; not tried on a phone. The sigh can only be judged by ear.
**Weakest shot:** the haircut, one stroke in 0.67 s.

## Round 5 · 2026-12-29 · owner's note on `v10-final`
"for outro client in chair doesnt need to talk it out, as barber finsihes the "ja sam vidio samo termin" you can blur out bg and do the narration as is we just dont need to show it as talking from client"

**Render:** `renders/v11-final.mp4`, 37.5 s.
**Changed:** the blur and the outro card start as Kenan finishes (`c.cta = e(l19) + 0.04`, full blur after about 0.7 s); "Frizeru, …" and "Klikni link …" are the same recordings, now a voice over the card, 0.47 s after Kenan; Haris no longer talks, smiles or waves. The card stands for the whole narration (about 5 s), as in kod-zubara and kolika-je-plata.
**Measured:** check 0 errors, 1 warning (`sweep_static`, as before). -14.3 LUFS, true peak -1.7 dBTP. Whisper on the finished file: every line right, l2 still "Kacimo pisao". No ElevenLabs calls this round.
**NOT heard / NOT verified:** nobody has listened or watched at normal speed; not tried on a phone.
**Weakest shot:** the haircut, one stroke in 0.67 s.

## Finished · 2026-12-29
Owner on `v11-final`: "were done", commit and push. No notes. The render is not in git (gitignored).
