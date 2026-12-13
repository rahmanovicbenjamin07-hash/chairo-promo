# Telefon daje otkaz — SPEC (v1; v2 changes below the table)

28.5 s · 1080×1920 · flat shop (ne-dodje-b look, Kenan identical) → over-the-shoulder app → beach → shared glass quick CTA.
Today Sat 12.12.2026 → "Utorak" = 15. decembar. Prices in KM. Voice-timed: every cue in `config.js` comes from `L.s/L.e/L.w`.

| # | t (s) | Shot | Voice |
|---|---|---|---|
| 1 | 0.00–4.05 | Wide shop. Kenan cutting Mirza with a cordless trimmer (real strokes), phone lying edge-on on the counter buzzing. Hook words slam in. Slow push. | v01 NAR "Zamisli da si frizer. Usred šišanja, i opet telefon!" |
| 2 | 4.05–5.42 | Buzz stops (music continues). Kenan freezes. Slab rotates up, turns to us (lock 14:32) → tired face, tiny legs, arms on hips. Push in. Both stare. | — |
| 3 | 5.42–11.32 | Phone sighs, talks; crouches, picks the bag up (charger-cable strap), slings it. | v02 PHONE "Brate. Četrdeset sedmi poziv danas." · v03 "Ja dajem otkaz." |
| 4 | 11.32–13.10 | Kenan panics, cuts faster; phone unzips the bag, sunglasses on. | v04 KENAN "A ko će mi zakazivat'?" |
| 5 | 13.02–17.57 | Phone turns its screen to Kenan → cut over Kenan's shoulder: sunglasses pushed up, real client flow (Kenan → Fade → Utorak 15. dec → 17:00 → Zakaži · 15 KM → Zakazano), Screens.reveal, taps answered at once. Face back. | v05 PHONE "Chairo. Klijenti vide slobodne termine i zakažu sami." · v06 "Ja idem na more." |
| 6 | 17.57–19.87 | Wide: hops off the counter, door swings open, it walks out (10 little steps), door shuts. Kenan & Mirza watch. | v07 NAR "Telefon ne može više?" |
| 7 | 19.87–22.76 | Soft dissolve to the beach: phone on a tiny lounger, sunglasses, smile, orange juice; 3 "Novi termin" banners land (shared ChairoNotif, true scale). | v07 "Ne mora. Neka zakažu sami." |
| 8 | 22.76–28.54 | Shared glass quick CTA over the continuing beach (as ne-dodje-b r7), count 27→24. | ctaAsk + ctaLine (shared Katie takes) |

**v2 (2026-12-13):** 26.6 s. Edge-tts stand-ins for every role (times in NARACIJA.md; shots follow the voice cues, so the table's
seconds are v1's). Shot 2: the phone jumps up off the counter, legs grow mid-air, lands upright; lock 14:32 + red "47" on the
Phone icon. Shot 6: it disappears behind the wall left of the doorway. Shot 7: relaxed lounge, juice in its hand. Shot 8: no counter.
Bag: cable strap hooked over the top-right corner, hangs with gravity, swings.

**v3 (2026-12-13):** 25.3 s. Shot 1 is one continuous shot: the camera sits at the wide from frame 0 and makes one slow eased push
(1.1× → 1.2×, sine.inOut) over the whole hook line (v2 snapped from 1.0× to 1.1× on "Usred" = the punch-in). v01 is one sentence
("Zamisli da si frizer, usred šišanja, i opet telefon!"), no pause. Shot 2: no "47" badge / Phone icon, no lock-screen hold: the
face comes on as it lands and "Brate." starts 0.17 s later (everything after shifts ~1.4 s earlier). The jump is heard: spring
boing on take-off (Freesound #731262, CC0), pop + soft thud on the landing, music kept ducked over the jump.

**v4 (2026-12-13):** 25.4 s. Shot 6: the phone disappears at the open door (the open leaf's free edge, x 46) instead of the jamb
(x 34): the leaf's hinge strip is drawn in front of it, so it is never seen in the gap between the jamb and the leaf. Shot 8: CTA
voice and offer line say "dobiješ" ("Napiši FRIZER u komentar i dobiješ je besplatno!" / "i dobiješ aplikaciju besplatno").

**v5 (2026-12-13):** 29.2 s. Picture as v4 (approved); every line re-voiced on ElevenLabs eleven_v4 with emotion tags (narrator + CTA
voice 4vkn1E85GfXGoH86xgU7, phone Marko, Kenan Davor; NARACIJA.md) and every cue re-timed from the new words. Shot 2→3: the phone
sighs right after it lands (face on, lids droop), then "Brate." ~1.1 s after the landing (v4 0.17 s). Shots 3–8 run ~1–3.8 s later.

**v6 (2026-12-13):** 29.2 s. Same as v5 (same takes, picture, timing, SFX, music); every voice line gets the cleanup EQ the owner picked (A/B "E": `config.voiceEq`) against the hollow "inside a well" sound.

**v7 (2026-12-13):** 30.4 s. Picture, SFX, music as v6; the phone (v02, v03, v05, v06) re-voiced with Slobodan (owner pick, replaces the
roomy-sounding Marko) on eleven_v4 with the same emotion tags + owner EQ; cues follow the new timings (shots 3–8 run 0.7–1.2 s later). Shot 2→3:
"Brate." 1.35 s after the landing (v6 1.12) — the new sigh is a little longer.

**v8 (2026-12-13):** 26.2 s (v7 30.4). Owner round 8: no sigh, no moaning. The 4 phone lines re-voiced angry/fast with Slobodan
(NARACIJA.md). Shot 2→3: the face comes on at take-off (c.face = c.sitUp) with an ANGRY expression (V-shaped lids, thick brows
down/in, a frown when the mouth is shut, a wider mouth when shouting) that replaces the tired drooping lids; it stays angry until
it turns its screen to Kenan (v05). "Brate!" starts mid-jump (voiced 0.24 s after take-off, 0.26 s before the landing), mouth
moving in the air. Jump motion unchanged; boing shortened to 0.22 s (gone before "Brate!"), landing pop 0.7 → 0.5 (falls in the
"Bra-te" gap). Camera pull-out off the face timed from the landing (c.camOut = upLand + 0.45, as v7). Snappy back-and-forth:
v03 → v04 → v05 gaps 0.05 / 0.03 / 0; "Čero!" snaps straight in after Kenan. Shots 3–8 run ~3.3–4.1 s earlier.
