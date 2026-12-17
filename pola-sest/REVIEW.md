# REVIEW

## First draft (2026-12-17) · renders/v2.mp4 (Telegram copy: v2-tg.mp4)
46.83 s, −14.1 LUFS, true peak −1.3 dBTP (tg: −14.1 / −1.8). `npm run check`: 0 errors, 4 warnings (stripe z-index; three "dead stretch", the checker does not see the drawn world move).
v1 is the same cut before the fix round. Fixed after looking at v1: Emir's body left his legs in the "Moj!" jump, Kenan's hand stretched to the floor when he takes the phone (6.6), his arm dropped and came back between the scratch and the cap mime (24.6), "Ni pola sata?" stayed up one frame into the next shot.
Fixed earlier: phone screen staying visible after the close-up, bubbles over faces, hair falling over the client's eye, Emir's back-of-head shot.

Lines (start–end): l1 0.10–3.78 · l2 3.84–5.22 · l3 5.28–6.09 · l4 6.23–7.27 · l5 7.39–8.26 · l6 8.36–9.28 · l7 9.36–10.68 · l8 10.98–11.76 · l9 11.92–14.07 · l10 14.17–15.14 · l11 15.54–16.02 · l12 16.44–18.61 · l13 18.67–20.41 · l14 20.51–21.51 · l15 21.61–22.26 · l16 22.56–24.42 · l17 24.52–25.58 · l18 25.78–27.35 · l19 27.47–29.58 · l20 29.88–30.59 · l21 30.89–32.74 · l22 33.24–35.01 · l23 35.41–37.08 · l24 37.16–37.59 · l25 39.19–40.59 · l26 40.69–41.56 · l27 41.98–42.59 · outro 43.34–46.12

Looked at: stills through the film, panel moves, both rewinds, the five walking in and the chair turn at about 15 fps, v1 and v2 every 0.5 s, both frames at most cuts of v1. Hands and faces close up only at the moments that were fixed.
Voices: free edge-tts, every line read back by local Whisper. "Sa Chairom" is respelled "Sa Čeyrom" for the voice (Whisper: "Sa Čerom"). "A ja?!" is slowed down.
Not verified: nobody has listened to it or watched it in real time or on a phone. Sound is measured only.

Different from NARACIJA.md (no spoken line changed): it is already dark at 17:30 in December, so line 9 shows the street windows going out and the room dimming. Kenan's counter phone is only in the two push-in shots. Mirza is the sixth cell in the grid, asleep. "Kojih šest?" / "Mojih." keep their dead stop. Length 46.8 s instead of ~42.

Weakest: 27.5–29.8 the app close-up, small text on a black screen, title cut at the top; 33.1–37.1 the six-cell grid, faces small; 39.0–40.6 Dino takes a small part of the door shot; 21.6–22.3 the five leaving are mostly hidden at the left edge; 15.0–16.0 quiet on purpose, may feel long.

## Fix round (2026-12-17) · renders/v3.mp4 (Telegram copy: v3-tg.mp4)
46.83 s, −14.1 LUFS, true peak −1.6 dBTP (tg: −14.1 / −1.8). `npm run check`: 0 errors, 4 warnings (same kinds as v2). Line times, voice track and music track are identical to v2 (vo.wav and music.wav byte for byte); only the step sounds moved.

1. Hook: small push instead of the rise to the wall; both heads whole from 0:00 to 0:03. Clock and calendar are smaller and hang together between the door and Kenan, in every shop shot.
2. Dino (both door shots, same framing): about 1.6× bigger, whole clock in frame.
3. "A ja?!": the arm goes under the cape and comes out at its edge.
4. Tarik: short ginger hair, ginger moustache, lighter skin (panel, the five, the grid).
5. The five come in one by one, 16.7–18.2, a step sound each; the ones inside get nudged.
6. "Ni minute.": wider shot, the five seen turning sad and leaving to both sides. They leave 0.1 s earlier and a little slower.
7. Clock 18:05 with the empty chair; the second rewind starts there.
8. App close-up: whole phone in frame with margin, waitlist row at about y 1270 of 1920, real app type sizes.
9. Chair turn: a drawn side view in the middle; front and back never narrower than 60 %.

Side changes that follow from these: both rewinds re-aimed at the moved clock; shot 21 (30.8) keeps the same framing as shot 1; "Sad mi javljaš?!" and "Kojih šest?" broken into two lines, and those two, "Ni minute.", "A ja?!" and Dino's bubbles moved off the clock and calendar.

Looked at: changed ranges at 15 fps (5.4–10.7 and the phone range at lower rates), chair turn frame by frame, both frames of 16 cuts, v2 against v3 once a second. The cut sheet and the v2 comparison were made on the render just before the last one; after it only the "Ni minute." bubble and the door framing (4 units) changed, and those shots were looked at again.
Not verified: nobody has listened to it or watched it in real time or on a phone. The new step sounds are placed by cue, not heard.

Weakest: 21.8–22.2 the walk-off is short (about 0.4 s) and the five are small behind the chair; 3.2–5.2 there is still plain wall under the clock, right of Dino; 24.6–25.6 the "Jedan je imao kapu…" bubble covers the clock's top and the word PETAK; 28–29.7 the waitlist rows are small at true app size; the 33.1–37.1 grid is unchanged.

## Owner on v3 (2026-12-17) · renders/v4.mp4 (Telegram copy: v4-tg.mp4)
Owner: "Kojih šest?" → "Čijih šest?"; "klijent tapne" → "klijent klikne". Only these two lines changed (text, free voice, bubble). No answer yet on the closer move on the waitlist button; not built.
46.9 s (v3 46.8), −14.1 LUFS, true peak −1.6 dBTP (tg: −14.1 / −1.8), check 0 errors. After line 19 everything comes 0.04–0.06 s later.
The free voice swallowed "Čijih" ("Čih"); the voice text is spelled "Čijiih", and local Whisper on the finished mix hears "Čijih šest? Mojih." and "Dan je pun, klijent klikne Obavijesti me."
Looked at: both changed ranges at 5 fps. Not verified: nobody has listened to it.

## ElevenLabs voices (2026-12-17) · renders/v5.mp4 (Telegram copy: v5-tg.mp4)
Owner on v4: "this is good generate voices with elevenlabs". Script and picture unchanged, only re-timed to the new voices.
49.38 s (v4 46.9), −14.1 LUFS, true peak −1.6 dBTP (tg: −14.1 / −1.8), check 0 errors. 33 calls, 1080 characters, 3 retries (l13b, l14, l22).
Cast: narrator Sara · Kenan Ivan · Emir Martin · Dino Dominik · Faruk Slobodan · Amar Luka · Tarik Boris · bearded man Jusuf. Free takes kept in assets/vo-takes/edge/.
Side changes: the owner's cleanup EQ; voices sped up 1.2–1.3×; broom, Tarik's panel whoosh/buzz, the hit under "Moj!" and the cancel buzz turned down (they covered the voice).
Looked at: the film every 0.5 s to 0:48. Whisper large-v3 on the final file hears every line right except two spots where bubbles overlap / "Može petak?" comes out as "Može li je petak". Not verified: nobody has listened to it.

## Owner on v5 (2026-12-17) · renders/v6.mp4 (Telegram copy: v6-tg.mp4)
Owner: "Amaru" is pronounced wrong, use another name; "Radim do osam" is too angry, he should just sound sorry.
"Pišeš Harisu." (new take) and "Radim do osam." (new take, calm; bubble with a full stop, was "!"). 2 calls, 46 characters. Nothing else changed; from line 7 on everything comes about 0.39 s earlier.
48.99 s, −14.1 LUFS, true peak −1.7 dBTP, check 0 errors. Whisper on the finished file hears both lines right. Looked at: 0:07–0:13 at 4 fps, the rest once a second. Not verified: nobody has listened to it.

## Owner on v6 (2026-12-17) · renders/v7.mp4 (Telegram copy: v7-tg.mp4)
Owner: the outro and "klijent klikne…" are sped up a bit too much.
Same takes, no new calls. l19 and cta: tempo 1.3 → 1.1, and their pauses kept up to 0.24 s (were cut to 0.1). l19 2.0 → 2.7 s, cta 2.3 → 2.9 s. The other narrator lines stay at 1.3.
50.19 s, −14.1 LUFS, true peak −1.7 dBTP (tg −14.2 / −1.7), check 0 errors. Whisper hears both lines right; looked at 27.5–33.5 and 45–50 at 4 fps. Not verified: nobody has listened to it.

## Owner on v7 (2026-12-17) · renders/v8.mp4 (Telegram copy: v8-tg.mp4)
Owner: outro = "Hoćeš ovo u svoj salon? Napiši FRIZER u komentar i dobiješ besplatno."; "klijent klikne obavijesti me" in one phrase, no pause.
Two new takes (l19b, ctab), 130 characters, no retries, both at tempo 1.1. Outro card: new text, one line more. The tap sits on "klikne" (30.8).
51.13 s, −14.1 LUFS, true peak −1.7 dBTP (tg −14.1 / −1.9), check 0 errors. Whisper on the finished file hears both lines right; no gap after "klikne" on the spectrogram. Looked at: the tap at 10 fps, the outro card. Not verified: nobody has listened to it.
