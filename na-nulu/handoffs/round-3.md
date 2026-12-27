# Na nulu · round 3 (owner's notes on v7, 2026-12-24)

Owner, verbatim:
> maybe speed it up a bit at 00:12 the guys on bench have the bubble "evo me krenuo sam" and they shouldnt it doesnt make sense for them
> barber is cutting him to 0 and asks what we'll do today when this guy lost a bet, should be sum like dodji na 0 or similar to keep spirit of video
> 00:07 voice over says "zakasni i minuta" "minute" or "minut" is correct not with a at end

Build ONLY this. No new ideas; recommend them. Script: `NARACIJA.md` (already updated to v3). State of the film: `handoffs/build-4.md`, `REVIEW.md` round 2b.

## 1. The voice says "minut" (l2)
Text and bubble are right ("i minut"); the free voice adds an "a" (Whisper heard "minuta" too).
- Try several takes of the whole line: respelling in `say`, punctuation after "minut", rate. Words stay "Ako zakasni i minut, šišaš me džabe godinu dana!".
- If the voice keeps adding it: cut the vowel out of the audio between the "t" and "šišaš" (there is a comma there, a short pause is natural), with a tiny fade.
- Proof: Whisper on the line alone AND on the final mix hears "minut", AND no voiced vowel (periodic energy) between the "t" and the "š" in the waveform/spectrogram. Report the numbers. Don't pass it on Whisper alone.
- Check that no other line has an added or changed ending.

## 2. The call (l7): only Haris on the phone says it
- Remove the two bench bubbles (`also`) and the two choir voices (l7b, l7c). Delete the choir code that is dead afterwards.
- Dino doesn't conduct any more: the finger stays up ("listen to this") through the whole line, mouth shut in a big, sure grin. `conS` sounds go with the gesture.
- Edin and Tarik lean in and listen, mouths shut, grins growing. On the last word all three burst out laughing as now.
- One bubble, and its tail ends ON THE PHONE. In v7 it ends on Dino's hair, so it reads as if Dino says it. The clock stays free.

## 3. Kenan: "Dođi na nulu!" (l16)
- Replaces "Šta ćemo danas?". Calm, pleased, a little louder than usual: he calls Dino over and collects the bet. Same shot (cape open, chair turned). Bubble "Dođi / na nulu!" or one line, whatever sits better.
- Dino's "Na nulu." (l17) is OUT, voice and bubble: it answered the old question. The shot of him in the chair stays, short (about 0.6-0.7 s): furious, jaw shut, clipper clicks on, then the stroke as now. Cues that hang on l17 (`d17`, `clk`, `close`, `sit17`…) move to `e("l16")` or later.
- The free voice must clearly say "Dođi na nulu" (Whisper on the line alone).

## 4. A bit faster: 47.0 s → about 42-43.5 s, not more
The first version (31.7 s, 6.6 syll/s) was "too fast, hard to understand half", so this is a small step. Mostly pauses, a little voice.
- Voices: every rate about +4 points, none above +12 %. Target about 5.8 syll/s over the film (platio-na-maturi: 5.80), no line above about 6.7.
- Gaps (v7 → target): l1-l2 .18→.14 · l2-l3 .30→.22 · l3-l4 .18→.12 · l4-l5 .25→.20 · l5-l6 .65→.55 · l6-l7 .25→.20 · l7-l8 .35 stays · l8-l9 1.15→.90 · l9-l9b 1.65→1.40 (his face ≥ 0.8) · l9b-l10 1.25→1.05 · l10-l11 .18→.12 · l11-l12 .16→.12 · l12-l13 1.35→1.15 · l13-l14 .75→.65 · l14-l15 .35→.30 · l15-l16 1.90→1.60 · l16-l18 about 2.3 (chair .65, stroke about 1.05, finished head .35) · l18-l19 .24 stays · l19-l20 .35→.28 · l20-l21 .55→.40 · l21-l22 .28→.20 · l22-CTA .25→.20 · end hold .7→.6.
- They are targets: if an action becomes jerky or unreadable, give it its time back and say so. The phone stays at full size ≥ 2.3 s. No bubble under 0.8 s, and none under 0.95 s with more than two words.
- The car scene has to stay as clear as in v7 (plan, block, point at the car, he goes, 16:59, cheer, blink, back). Don't squeeze it below the numbers above.

## Do NOT build (offered to the owner, no answer yet)
A cut to the bench on "Uuu"; a key jingle.

## Check and deliver
- `npm run build` → `npm run check` (0 errors; the one `dead_stretch` warning is known) → look at the changed shots at 30 fps and at the whole film at ≥ 5 fps, every cut, the clock in every shot (table in SPEC.md).
- One render: `renders/v8.mp4` → `node tools/final.mjs` → `v8-final.mp4`. A second one (v9) only for a real fault. Don't touch v7.
- Measure: length, LUFS, true peak, voice over effects (≥ 9 dB), floor in the gaps, `node na-nulu/tools/pace.cjs na-nulu` from the repo root, line times.
- Whisper on the final mix, whole film: every line there, in order.
- `SPEC.md`: update what changed. `REVIEW.md`: "Round 3" (what changed, line times, measured, NOT verified, weakest shots). `snaps/v8-contact.jpg`, `snaps/v8-cuts.jpg`. Handoff `handoffs/build-5.md`.
