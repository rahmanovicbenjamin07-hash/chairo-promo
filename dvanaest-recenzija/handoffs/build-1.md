# Build handoff 1 · 2026-12-17 · stage 1 done
Done: engine copy, 24 edge voices, word times, build (38.8 s), three sets (shop, win, tram), cast, app screens (ask, profil, plain card), 9 key stills in snaps/key/.
Files: episodes/recenzije.js (lines, cues, SH camera track, poses), lib/review-app.js (screens), lib/cast/cast.js, tools/edge-takes.mjs → tools/edge-words.mjs → npm run build, tools/stills.sh name=time ….
Not built yet (stage 2):
- door scene l7-l9 (Mirza, Tarik, Dino in jackets: LOOK.mirzaJ / tarikJ / dinoJ; only Kenan + broom stand there now), cape-off sweep + mirror check (l3), bubbles hitting the door and dropping (cues hits[]), Edin walking off (cue walk) and coming back (win2).
- Chairo icon/launch before Profil, link paste (cue paste), push banner "Kako ti je bilo?" with the Chairo icon (cue buzz), ask screen opening, sweep over both buttons, taps, message sheet for Dino (07-05 sheet), Mirza's typing on Google (no Google design), l20 same bubble as l4, tram → window light transition, scene push to phone ~820 px.
- bubbles for l8, l9, second halves of l18 / l19; blinks; hair clippings.
- full sound pass (only clipper-off, cloth, bell, three thuds placed); use assets/sfx/chime-tight.wav for the buzz/confirm; measure onsets.
- true peak / LUFS check on the final, REVIEW.md, render v1.
Open: l22 is misheard by Whisper in every edge variant tried; music is quiet under l20-l21 (track's own break), check.
Changes in shared-engine copies: engine2d.js has limb/zLimb from oslobodio-se and bubbles never above y 256; tools/build.mjs levels very short words ("Ti.") by RMS.
