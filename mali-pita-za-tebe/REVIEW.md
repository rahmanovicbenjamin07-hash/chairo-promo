# Chairo — "Mali pita za tebe" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Finished · 2026-12-29
Owner on `v6-final`: "were done, commit and push it". No notes. The render is not in git (gitignored): rebuild it with `npm run render` + `node tools/final.mjs`. `rough/` (round 0, rejected as a format) is not in git either.

## Round 4 · 2026-12-29 · renders/v6-final.mp4 (owner's notes on v5-final)

**Owner's notes, word for word:** "There is a weird pause after the allogeno part from our barber. Then like the scene looks weird a bit. Maybe you should even cut him off a split second before and go with the wipes scene." (read as: the wife's scene) / "on "kakvo dijete" add "bolan" so its "kakvo dijete bolan"" / "at the last scene, as she goes www, we should display some like heart particles or effects on her as she's saying that" / "put the video at 1.2x"

**Changed:**
- 0:35: the end of "ženo" is clipped and the picture cuts hard to her "Nek zakaže u Chairu" (gap 0.42 s → none). His silent look after the shout is out
- same moment: after the second hit her arm swings through and drops to her side (before: a stiff arm with the towel held against his stomach)
- 0:21: "KAKVO DIJETE, BOLAN?! Ja ga ŠIŠAM!" (new take of the whole line, bubble in two lines)
- 0:42: hearts while she says "Awww!": 15 from behind her head, 6 small ones off her shoulders
- film speed 1.2 instead of 1.1 (config `speed`; picture and voices, pitch unchanged)
- voices: 1 call, 54 characters, 0 retries

**Measured (v6-final.mp4):** 48.2 s, 1080x1920, 30 fps, -14.3 LUFS, peak -2.5 dBFS, no stretch of 0.4 s or more where the picture stands still. Check: 0 errors, 1 warning (`dead_stretch`, false as before). Whisper: every line right on the whole mix except the short "Pa" and "Au!"; "Kakvo" is written "Kako" when that line is cut out alone (the old take too). Fastest lines 7.5 syllables/s ("Nek zakaže u Chairu…", "Klijentica", "Klikni link…").

**NOT heard / NOT verified:** nobody has listened or watched at normal speed; not tried on a phone.

**Weakest:** the outro and "Nek zakaže u Chairu…" are quick at 1.2x.

## Round 3 · 2026-12-29 · renders/v5-final.mp4 (owner's notes on v4-final)

**Owner's notes, word for word:** "when the girl, like the wife, reads out Amra, the name of the contact, it sounds weird … it sounds like she's calling her" / "When the wife hits our barber, he should, on the first hit, go like oh or ouch … And then the second one should go like … alo zeno!" / "when he answers Zatebe, she should like go … when women go like AWWW"

**Changed:**
- 0:05: "Piše mu neka Amra: Idu praznici, treba da se sredimo." (wording mine). The name falls in pitch (188 → 140 Hz) instead of rising (174 → 235 Hz)
- 0:34: first slap "Au!" (eyes shut, then he looks at his arm); 0:36: second slap "Alo, ženo!" (eyes wide, hand up), then the crooked mouth and the raised eyebrow as before. Camera a little wider, so his hair stays in the picture
- 0:46: "Awww!" after "Za tebe.": eyes shut, head to one side, one long open mouth; the blur starts as it ends
- voices: 3 calls, 190 characters, 0 retries (Sara 74 + 34, Ivan 82). Nothing else touched

**Measured (v5-final.mp4):** 52.5 s, 1080x1920, 30 fps, -14.3 LUFS, peak -2.5 dBFS, no stretch of 0.4 s or more where the picture stands still. Check: 0 errors, 1 warning (`dead_stretch`, false as before). Whisper on the finished film: new lines right; on the whole film it skips "To je samo frizura", "Au!", "Awww" and "Pa"; played alone the first three are there ("Awww" written "Oooo").

**NOT heard / NOT verified:** nobody has listened or watched at normal speed; not tried on a phone.

**Weakest:** the length, 52.5 s (3.8 s longer than v4, all of it the new reactions and the longer reading line).

## Round 2 · 2026-12-29 · renders/v4-final.mp4 (owner's notes on v3-final + the real voices)

**Owner's notes, word for word:** "instead of "Sedam mu je" do "ima sedam godina" / 00:30 after "da ga sredim za praznike" she should not take it so lightly like shes already slapping him keep her angry still a bit, and him weirded out by the slap / "nek zakaze u chairu da se ovo ne desi opet" do that instead and at the end isntead of "da ti budem lijep" do "za tebe" / generate voices then well see"

**Changed:**
- lines: "Tarik! Ima sedam godina." · "Nek zakaže u Chairu, da se ovo ne desi opet!" · "Za tebe."
- 0:33: she no longer laughs. Stern face from "da ga sredim", she rips the towel off him and slaps him before she says a word, holds it up through "Pa što ne piše TAKO?!" and slaps him again. He flinches, looks at his arm, leans away with one eyebrow up and a crooked mouth. She stays stern while she sends the link, and is soft only at "Za tebe."
- all voices ElevenLabs: Lana = Sara, Kenan + outro = Ivan, the boy = Teddy 2 semitones lower. 5 calls, 1232 characters, 1 retry ("S AMROM")
- follows from the notes: her giggle sound is out, a second slap sound is in; Kenan no longer touches his hair on the last line (it belonged to "lijep")

**Measured (v4-final.mp4):** 48.7 s, 1080x1920, 30 fps, -14.3 LUFS, true peak -2.5 dB, no stretch of 0.4 s or more where the picture stands still. Check: 0 errors, 1 warning (`dead_stretch`, false as before). Whisper on the finished film: every line right, except that it leaves out the short "Pa" in "Pa što ne piše TAKO?!" (the sound is there) and writes "bez jedne" for "bez ijedne". Talking 4-7 syllables/s; median pause 0.21 s.

**NOT heard / NOT verified:** nobody has listened or watched at normal speed; not tried on a phone.

**Weakest:** the r in "IMAŠ DIJETE S AMROM?!" is soft (cut out alone, local Whisper writes "sa mrom" or "sa mnom"; right in the finished film, and the bubble shows the words). Then the length, 48.7 s.

## Round 1 · 2026-12-29 · renders/v3-final.mp4 (first full film; v1 and v2 are my own check renders, not shown)

**Owner's note it answers:** the opening in the living room, the phone pings, lights up and we see the notification; make it nice; no rough versions.

**Built:**
- living room in the evening: Lana on the sofa, Kenan shaving behind the open bathroom door, his phone on the table. Ping: the screen lights the room, the card "Amra / Idu praznici, treba da se sredimo." drops in, the camera goes to it, the words light up as she reads
- all five pings show the lit phone and the readable message (3 texts, photo, video message, push "Novi termin")
- the script word for word as approved (v3). First line also in a bubble, for people without sound
- my own staging, not discussed: the boy speaks as a VIDEO message (hair over his eyes, lifts it at "Ne vidim tablu"); the ending blurs as Kenan finishes and the outro is a voice-over (owner's note on vidio-je round 5)

**Measured:** 47.5 s, 1080x1920, 30 fps, -14.3 LUFS, true peak -2.2 dBTP. Check: 0 errors, 1 warning (`dead_stretch`: the tool does not see motion drawn by our engine; frame by frame nothing stands still for 0.4 s or more). Whisper: every line recognised, "Mama mu je…" and "Zakazala!…" only when tested alone; it writes "bez jedne" and "koja" for "bez ijedne" and "ko ja". Speaking speed about 5.6 syllables/s on average; "Koji mali?!" is the fastest (7.2).

**NOT heard / NOT verified:** nobody has listened or watched at normal speed; not tried on a phone. All voices are free stand-ins.

**Weakest:** the boy's voice (a man's voice made smaller). Then the length (47.5 s, aim was 35-45).

**Owner's answer:** see Round 2.

**Edit points:** lines and pauses `episodes/pita.js` · moments `episodes/pita-cues.js` · picture `episodes/pita-picture.js` · phone screens `lib/phones.js` · sounds `episodes/pita-sound.js`

## Round 0 · 2026-12-29 · renders/v0-gruba.mp4 (rough: voices over still pictures)

**Question to the owner:** does this film carry? Nothing more is built until the answer.

**Built / measured:**
- 49.2 s, 1080x1920, 30 fps · -14.8 LUFS, peak -3.3 dB · talking 86 % of the time · about 44.7 s at 1.1x
- voices: free stand-ins (Lana Gabrijela, Kenan Goran, boy = Goran pitched up); no music, no background, one ping per message
- local Whisper on the whole mix: all lines recognised (it writes "bez jedne" for "bez ijedne" and "koja" for "ko ja": sounds run together)
- stills looked at: one per line, about 10 different pictures; the push date pet 5.3. is a real Friday (2027)

**Not verified:** nobody has listened to it; whether the shouts sound angry and the boy sounds like a boy is open.

**Weakest spot:** the boy's stand-in voice, and the length (over the 35-45 s aim at normal speed).

**Files:** `rough/` (lines.json = text, order, gaps · voices.py = sound · page.html = pictures · join.py = video)

**Owner's answer:** "opennign she should be in living room, phone pings and lights up we see the noti not just sound cue, make sure its nice, dont ever do this rough build shit ever again"
