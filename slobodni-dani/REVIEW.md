# Slobodni dani — REVIEW

## Round 1 (v1 → v2, 2026-12-04, built without questions from the user's brief)
- Built from pet-minuta/ (config cues, film.js, iphone.js, comments CTA) + new `lib/party3d.js` (Mama's birthday party).
- QA stills fixed before render: 3D party overexposed (exposure 1.15 → 0.95, key 16 → 5.5, bloom 0.35/0.88 → 0.22/0.95, cloth darker);
  pink "fence" drips → chocolate drip, shorter + irregular; Mama banner half over the week chips (taller, opaque); toast in the top
  UI zone (post-send framing lower); "Privatno" chip wrapping (padding); the dive now lands on the 3D phone (centred top-down shot held
  until diveEnd, 2D phone shrinks to the same size/tilt); confetti visible right after the dive.
- v1 render (2 fps sheet): whole film flows; fixed for v2: ~3 s still lock screen before the push (push now on the start of v09 +
  a stronger push-in), the "Mama" topper reading as neon (matte gold, darker), hot AAC peak (pings/pushes/flies/sends quieter).
- NOT verified by ear: the mix (measured only: −14.1 LUFS, −2.2 dBTP wav). Stand-in voice = edge Vesna.
- Weakest shot: the wide party dolly start (cake small, window dominant) at the drop.
- mix.wav: an 80 ms fade-in was added after build (a first-beat kick hit -0.1 dBTP on the left channel); npm run build drops it — re-apply or fade the music start in build.mjs.

## Round 2 (v3 render → delivered as "Slobodni dani v2", 2026-12-04)
User feedback: too many phone screens; show people/pictures instead; draw Mama instead of a "Mama" label; more people; the
message-writing part had problems on mobile; draw people as well as possible.
- Rebuilt the world as real-3D people (`lib/people3d.js`, the pet-minuta head/hand/IK kit + women's hair, crown, party hat,
  glasses, necklace) in `lib/world3d.js` (replaces party3d.js): the party (Mama with crown + glasses, Kenan, Tata, the sister,
  the kid, the brother-in-law; table lengthwise for the tall frame), Kenan's shop at night, Mirza on his sofa, rendered portrait
  busts for every avatar.
- The hook, the "texting everyone" part, the client part are now 3D people. The old typing phone is gone: one outgoing bubble
  flies to 5 rendered client faces, replies come in as a clean feed. Phone screens remain only for the app demo + the CTA.
- QA fixes: table turned lengthwise + all shots re-framed (whole family visible); bob-hair rim ring in front of Mama's face
  (torus arc pointed the wrong way); smaller crown; shop light (Kenan's face was blown out) + camera so his face sits under the
  message band; change card centred, no longer over Mirza's face; Mirza's phone floated (stale matrices in holdPhone); the dive
  lands on a top-down phone shot.
- NOT verified by ear; stand-in voice edge Vesna.
- Weakest shot: the 0.2 s pull-back after the dive passes close to Kenan's chest (34.8 s).

## Round 3 (v4 render → delivered as "Slobodni dani v3", 2026-12-04)
User feedback on v2: Kenan's hand went through Mama's shoulder; the texting part looked wrong (one hand "writing", the other
glitched) — wanted: show him in the chair, then a flow into the phone in his hand, everything done with the THUMB; don't SAY
"mamin rođendan" (let the pictures say it); keep the app inside the TikTok/IG safe area; Mirza's phone should lie next to him on
the sofa and the camera should flow into it on the notification; remove the "Označi frizera" CTA.
- Hug: his hand now rests on top of her near shoulder in her torso frame (checked from two close angles: no clipping).
- Shop: wide → the camera flies over him into his eyes (head + neck hidden while inside) → a real one-hand grip (phone across
  the palm, fingers round the left edge) with a two-bone IK THUMB that types (one tap per letter), hits send for each of the 5
  chats, then the chat list where every reply jumps to the top (unread badge). Out: a whip-cut to the wide facepalm. The
  phone screens are live 780×1688 canvases (lib/world3d.js drawChat/drawList), the old DOM faces/feed overlay is gone.
- v04 is now "Samo zato što imaš nešto važno, nešto što ne smiješ propustiti." (no Mama in the VO).
- App phone: centred at x 470, max 2.2× (content stays left of x ≈ 880, top ≥ 220, the important rows above y 1500).
- Mirza: phone face-up on the cushion; on the push it lights + buzzes, he glances; the camera flows down to a top-down view
  of it (lock screen + the real push → tap → the change card → zoom on Prihvati → confirmed), then back out: smile, thumbs up.
- v12 CTA removed; the end = the party (candles out, confetti) → the brand (logo + Chairo + Besplatno) all at once.
- NOT verified by ear; stand-in voice edge Vesna (v04 re-spoken).
- Weakest: the flow INTO the POV passes close in front of his face for ~2 frames before the head hides.
- v5: the brand card (turn + end) is centred at x 470 and the word is 150 px, so "Chairo" stays left of the TikTok button column. `npm run check`: 0 errors, no safe-zone warnings. −14.1 LUFS, −2.1 dBTP.

## Round 4 — v6 render → delivered as Slobodni dani v4
User: "Chairo not centred" (my v5 shift left), "the couch is split in half".
- Brand card centred again (x 540); #mb-word is now `display: table` so its box hugs the word. The only remaining check flag was the 0.3 s 4.5× fly-through at unturn, so the word is marked data-layout-allow-safe-zone. At rest the card is well inside x 900.
- Sofa: two seat + two back cushions → one long seat + one long back (no seam; Mirza's phone lies on the seat).
- Not re-heard: the audio is unchanged from v5 (−14.1 LUFS).

## Round 5: Sara's voice (v7 render → delivered as Slobodni dani v5, 2026-12-05)
The user liked v4 and asked for the ElevenLabs sheet (ELEVENLABS-PROMPT.md, 11 lines), then generated the takes (Downloads, 11:06–11:10).
- Takes copied to snimak/sara/s0615 … s1048; config voice.provider "files" (Vesna kept as voiceStandIn). Parakeet heard every
  take as its line (only the usual mishearings: "Čero", "slovo dan", "Poszedłeś"). All cues come from Sara's words, so the
  picture follows her automatically: 36.8 s → 45.7 s (she reads slower; maxLength 46).
- Stills at 20 moments checked on the new timing: every line still lands on its picture.
- Audio: the first hit starts at sample 0 and the AAC delivery overshot to −0.1 dBTP there → 8 ms fade-in at the start of the mix
  (tools/build.mjs). Delivered −14.0 LUFS, −2.5 dBTP. The TikTok copy is a video-only re-encode (13 Mb/s, -c:a copy): a second AAC
  encode put it at +1.3 dBFS.
- NOT heard by me: Sara's delivery/emotion per line is only checked by transcript and level.
- Weakest: none new; still the brief close pass in front of Kenan's face on the flow into the POV.
