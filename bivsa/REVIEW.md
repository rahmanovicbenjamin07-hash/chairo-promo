# Bivša se udaje: review log (2026-12-14, overnight)

Current: v5, see below. v4: `video/Bivša se udaje v4.mp4` (= `renders/v4-final.mp4`, 39.0 s). Four render rounds, each one looked at on contact sheets (3 frames a second). A fresh reader who saw only pictures retold v3; the faults from that report went into v4.

- Check: 0 errors, 1 expected warning (the checker cannot see motion drawn by code).
- App buttons (TikTok + Instagram): 10 moments looked at, no bubble and no talking face is covered. The invitation card at the bottom is partly under the caption.

## Weakest point
It needs one coincidence (the groom is in the next chair). Kod njenih has the same kind of coincidence.

## Not checked
- Nobody has listened to the sound. Only the levels were measured (about -14 LUFS, true peak under -1 dBTP).
- The voices are free stand-ins (edge-tts). With the real voices the times move, and the film has to be built and looked at again.

Sound check (2026-12-14): local speech-to-text on the final mix understood 16 of 16 lines; nobody has listened to it.

## v5 (2026-12-14, owner's notes on v4)
Owner: "has potential". 1) the appointment early in the morning, so "A danas uranio?" makes sense; 2) the barber's hand gestures; 3) at the end he winks at the girl.
- **Early:** slot 07:00 (was 14:00), booked the evening before (bed at night, phone 20:52, "sutra u 07:00"; Kenan gets the push at closing time). Wall clock 06:50, 07:00 when he sits down; sunrise in the shop window. New h5: "Morao sam, sinoć na Čeiru ostao samo jedan termin, u sedam ujutro."
- **Hands:** `src-parts/2a-hands.js`: five drawn hands (open, flat, grip, point, thumb) + one gesture track with eased moves; the elbow never crosses his chest. v4's raised finger in the "no" shot looked like a rude gesture: now the palms cross (no, no), then he points down at the groom. Hands on cheeks, both eyes covered at "kasnio", one eye peeks at "uranio".
- **Wink:** new `wink` mood in people2d.js (one eye, raised brow), head tilts to her, she laughs. +0.4 s before the end card.
- Voices are still stand-ins. Nobody has listened to the mix.
- First v5 render had a floating barber hand in the "Čestitam" close-up; fixed. Delivered: `video/Bivša se udaje v5.mp4` (= `renders/v5b-final.mp4`, 39.8 s).

## v6 (2026-12-14, owner: shorter + faster)
Groom says only "Majstore, sredi ga." and the film cuts straight to the wedding: out are "nek bude ljepši od mene", the flower, "Svadba je u šest", "Isto kao njega" and the haircut. Pauses tightened everywhere, barber / groom / girl speak a bit faster. 39.8 → 29.4 s. The clipper is heard over the cut; Adnan keeps his trimmed ginger beard at the wedding so he is recognised. Delivered: `video/Bivša se udaje v6.mp4`. v5 source: `source-v5/`. Nobody has listened to the mix.

## v7 (2026-12-14, owner's notes on v6)
"Nek bude ljepši od mene" is back; Adnan makes fun of the groom without rude words ("smotanog Damira iz Beča, sigurno nosi leptir-mašnu": the bow tie on the suit jumps, the groom has one under the cape and straightens it, Adnan wears one at the wedding); the groom's hair sides are the same solid black as the top (they were 50% see-through). 31.5 s. Delivered: `video/Bivša se udaje v7.mp4` (= `renders/v7c-final.mp4`). Nobody has listened to the mix.

## v8 (2026-12-14): the real voices
Takes from Downloads (2026-12-14 10:00-10:02; the 9:55 set belongs to bolestan-sam): b1 Ivan = Adnan (7 lines), b2 Davor = Damir (3), b3 Dominik = Kenan (2), b4 Sara = the girl (1). Cut by `tools/split-takes.mjs`. Tempo: Adnan 1.2 ("Čestitam" 1.0), Damir 1.13, Kenan 1.16, the girl 1.18. 32.6 s, -14.1 LUFS, true peak -2.0 dBTP. Speech-to-text on the cut takes found every line; nobody has listened to the mix. "Čestitam" was recorded very quietly and is raised 13 dB. Delivered: `video/Bivša se udaje v8.mp4`.
