# Kviz: review log

## v2 (2026-12-11): the owner's six notes on v1

1. **The host talks on under the button storm.**
   - l02 is now "Koliko poruka treba da se zakaže": the storm starts on "poruka" and he keeps reading.
   - l03 "Ljudi, čekajte, nisam završio!" (angry, with the whole question on the board behind him).
   - l03b "Jedno šišanje?": on "šišanje" they slam again.
   - The board-only shot is gone.
2. **"The barber is talking in some strange language".** That was the sr-RS stand-in voice.
   - Kenan is now bs-BA Goran (−6 Hz).
   - The host is hr-HR Srećko.
   - Braco is Srećko +28 Hz, faster.
   - Kenan's "Nula." needed +8.9 dB before; now it needs −0.3 dB.
3. **The phone's rim drew over the hands.** The hands now sit above the phone frame (z-index 60 over `.iph-ring` 46).
4. **"2000 KM for what?"**
   - The host now says "Tačno! Sljedeće pitanje, za dvije hiljade maraka: koliko poruka, kad frizer ima Čeiro?".
   - The board shows "PITANJE ZA 2000 KM / KOLIKO PORUKA, / KAD FRIZER / IMA CHAIRO?".
   - They spam on "kad".
5. **The end card is centred in the frame** (brand at 690 px, the text from 840 px), over a full-frame scrim.
6. **The audience sits on the seats.** People and seats are on one 290 px grid; v1 had them half a seat apart.

The v1 sources are in `src-v1/`. The film is 35.9 s. Still NOT listened to: the new stand-in voices.

## v1 (2026-12-11)

Delivered:
- `renders/v1.mp4` → `renders/v1-final.mp4` → `video/Kviz v1.mp4` + `video/Kviz v1 (TikTok).mp4`;
- 1080×1920, 30 fps, 35.8 s.

What was built:
- A new drawn world, `lib/studio2d.js`, on the ja-sam-prvi multiplane engine and people:
  - the studio "KO ZNA, ZNA?": the host desk, three podiums with red buttons (alternating fists, gold lights on a press, red X / green ✓), the question board with seven states, the lighting truss, the stage lip, the audience row, the confetti;
  - Nana's kitchen: dedo under a pot → the bowl cut with a bite out of it.
- A new `lib/film.js`:
  - Kenan's chat (11 messages, the gold counter 1 → 11);
  - Mirza's real-app flow over his shoulder from the front row;
  - Kenan's lock screen with one real banner;
  - the headline;
  - the end card.
- All the phones are held (hands + sleeves), per the house rule against floating phones.

Measured:
- `npm run check`: 0 errors.
- Mix −14.1 LUFS, true peak −2.0 dBTP.
- freezedetect (0.8 s): none.
- silencedetect (−40 dB, 0.5 s): none.
- Whole-film sweep at 1 fps plus about 50 QA stills.
- Rendered with `--no-browser-gpu`.

NOT verified:
- **Not listened to.** The stand-in voices (Nana = Vesna pitched down, Kenan = sr-RS Nicholas) and the quiz beep, made with ffmpeg, are unheard.
- "Nula." (−27.9 LUFS raw) gets +8.9 dB of gain: check that it isn't noisy.
- Not tested in the TikTok or IG apps.

Weakest shots:
1. 11.3–12.0 s: the return from the kitchen lands on a very wide three-shot for about 0.15 s before the push to Kenan.
2. The win (30 s): Braco is cut at the left edge.
3. The OTS app shot: Mirza's head is big in the corner; the background stage is mostly hidden by the phone.

Open questions for the owner:
- Voices: stand-ins until the owner likes the film; ElevenLabs prompts only after that.
- The show name "KO ZNA, ZNA?" is invented.

## v3 (2026-12-11)
- User: "What is this guy doing here?" about the over-the-shoulder Mirza head (#ots) during the booking. A cropped back-of-head blob read as a random person in front of the app.
- Removed #ots entirely. The phone now rises from the crowd (camera on Mirza's row) at mirza + 0.6 (was + 0.3), held in his blue-puffer hands.
- Build: 35.88 s, -14.1 LUFS / -2.1 dBTP final. Check passed. Stills 23.2–26.6 OK. freezedetect 0.8 s: none.
- Not verified: audio by ear (stand-in voices).

## v4 (2026-12-11)
- User: cut Braco's "Jedanaest!" at the end; the currency should be euro, because the film is for the whole Balkans, not only Bosnia.
- l16 is removed. The win shot (2000 €, confetti) eases straight into the CTA. Film 35.31 s (was 35.88).
- Money is now in euros everywhere. Voice: "hiljadu eura", "dvije hiljade eura" ×2. On screen: hook, boards, chat "10 €", app prices (5/10/15/12/7 €), "Zakaži · 10 €".
- Build: 0 errors. Final -14.1 LUFS / -2.0 dBTP. freezedetect and silencedetect: none. Stills checked for every € spot and the new ending.
- Not verified: audio by ear (stand-in voices).

## v5 (2026-12-11)
- User: they interrupt him early; he says, disappointed and angry, "Brate, hoćeš li me pustiti da završim pitanje?"; the question must not show on the board until he finishes; then he starts the question from the beginning.
- l02 "Koliko poruka treba da se…" is cut off by the buttons. l03 is the new complaint, spoken by a new `hostMad` voice (Srećko +2%, −8 Hz: slower and lower). l03b is the whole question again. l04 gap 0.5.
- The board shows "PITANJE ZA 1000 €" until e(l03b) − 0.05; then the question appears as they slam (spam2 = e(l03b) + 0.02).
- New shots: a push in on the angry host during l03 (SH.hostC). New cue `redo`: Braco + Nana hold back with fists twitching over the buttons while he re-reads.
- Film 38.0 s. Check: 0 errors. Final -14.1 LUFS / -2.0 dBTP. freezedetect and silencedetect: none. Stills 1.5–11.5 checked.
- Weakest: Braco's bubble still covers the last board line ("ŠIŠANJE?") in his close-up. Not verified: audio by ear (the stand-in can't really act "fed up").

## v6 (2026-12-11): real narration
- The owner's ElevenLabs takes (website, v4) are copied untouched to assets/vo-takes/raw/b1–b9. Host = Ivan (b1–b4), Braco = Dylan (b5), Nana = Sara (b6), Kenan = Slobodan (b7–b9).
- Each block was checked against the script with parakeet (local). All 17 lines are present and in the right order.
- tools/split-takes.mjs cuts each block at the longest pause between its two lines, giving assets/vo-takes/<id>.mp3. config voice.provider "files", tempo 1.15.
- Film 38.19 s. Final -14.0 LUFS / -2.0 dBTP. freezedetect and silencedetect: none. Frames from the render checked at 9 cue points.
- API check: the key works, but free plan + 0 credits means library voices can't be used through the API. Takes have to come from the website.
- Not verified: the sound by ear.

## v7 (2026-12-11): bubbles instead of mouths, a stage you can tell from the crowd
- The owner asked for floating messages above the characters instead of moving mouths. Every mouth now stays closed (`talkOf` → 0).
  - Every voice line is a speech bubble over its speaker (`BUBS` in lib/studio2d.js, built from config `vo[]` + the word times).
  - A long line is cut into chunks of 1–2 short lines that swap on their first word.
  - "Čeiro" is shown as "Chairo".
  - The bubble sits above the head. In close-ups with no room above (Kenan with the chat or lock-screen phone), it sits beside the head with a side tail, wrapped to 2 lines and shrunk to fit (it never covers a face).
  - A bubble shows only while the speaker's head is in frame, and never for Kenan while Mirza's app is up.
  - l01 has no bubble: the frame-0 headline already says "PITANJE ZA 1000 €".
  - Off-screen lines get no bubble: "Koliko poruka…" during the storm, the re-read question (camera on Braco and Nana), "A frizer?", the end of l09 and Kenan's app line.
- The owner said the stage and the crowd level look the same. The stage is now a raised platform:
  - a warm matte honey plank deck with a navy + gold inlay ring;
  - a thick gold lip with bulbs;
  - a panelled navy riser with footlights;
  - a dark house floor below;
  - the audience rows dimmed (house lights down: brightness .74).
- Measured: check passes; final −14.0 LUFS / −2.0 dBTP; freezedetect 0.8 s: none. Stills checked at about 30 bubble chunks plus the wide shots.
- Weakest: Braco's "Jedna!" bubble still covers the board's last line ("ŠIŠANJE?") in his close-up (since v5).
- Not verified: the sound by ear (unchanged from v6).
- **Owner verdict on v7: "I like better the v6 version."** The working sources are back to v6 (src-v6 → root). The v7 sources are kept in `src-v7/`. Which part lost is not yet known (the bubbles, the honey stage, or both).

## v8 (2026-12-11): v7 wins after all; the bubbles are centred and still
- The owner compared v6 and v7 again and prefers v7. They said "at some frames the captions are moving from right to left, make them stay at the center". The working sources are v7 again (src-v7 → root).
- The bubble box is now centred (x 540) and fixed for the whole line:
  - Its bottom edge is set once per line and per set (`layoutBuild`): above the highest point the speaker's head reaches while the bubble is up, sampled from `shot()`.
  - Only the tail (≤ 70 px) turns toward the speaker.
  - A 2-line chunk drops to one line when there's no room.
  - The beside-the-head side mode is gone. In the chat shot it flipped from right to left between chunks.
- Kenan's phone close-ups were reframed so a centred bubble fits above his head and his whole face clears the phone: `SH.kenC` cam(KX, 694, 333) → (KX, 895, −111); the lock-screen end (KX, 690, 350) → (KX, 890, −100). He is smaller in these shots now.
- Check: 0 errors. Final −14.0 LUFS / −2.0 dBTP. freezedetect: none. Stills checked at about 30 times.
- Weakest: Kenan is smaller in the chat and lock-screen shots; the CTA bubble covers the board's "KENAN" for about 0.6 s before the end card.

## v9 (2026-12-11): the CTA bubble ran over the end card
- The owner sent a screenshot: "a ti napiši / koliko je" sat on top of the end card (the Chairo logo + "Koliko je tebi trebalo poruka?").
- Cause: only a line's LAST chunk was capped at the line's end (BEND l17 = c.endCard); the middle chunks ran until the next chunk started.
- Fix: every chunk is capped at the line's end now. The render was checked at 35.1–37.2: the end card is clean.
- Final −14.0 LUFS / −2.0 dBTP.

## v10 (2026-12-11): the host goes red; less shake
- The owner asked for two things: when the host is angry about the interruption, make him red; and "the screen is shaking too much".
- Red: a new P2.pose option `red` (lib/people2d.js) fades in a matte red flush (#D23A2C, opacity up to .85) over the face AND the ears, without the ja-sam-prvi steam.
  - It builds over 0.5 s from c.host2, holds through "Brate, hoćeš li me pustiti da završim pitanje?" and fades over 0.4 s after it.
  - His angry head tremble was cut too (4° at 18 rad/s → 2° at 14).
- Shake: the camera jolt on every button press is 0.15, down from 0.6. The presses come every ~0.12 s, so the old jolts read as a constant tremble.
- Measured: check passes; final loudness logged by final.mjs. Stills 2.9–6.5 checked.
- Not verified: the shake by eye at full speed (only stills checked).
- **Owner: "revert it, it does not fit well".** The working sources are back to v9 (src-v9 → root); v10 is kept in src-v10/. v9 is current.
