# Chairo — "Ne dođe B" · SPEC

GOAL:
Feel: Saturday, the shop is full, and the 10:00 client just doesn't show. Everyone waits; the whole day shifts.
Learn: Chairo reminds the client itself, two hours before; he moves the booking himself (Pomjeri → time wheel → Pomjeri); the
freed 10:00 is booked at once by someone else. The barber never picks up the phone.
Viewer leaves with: **"Stolica puna. A ti nikoga nisi zvao."** Then: "Hoćeš li je za svoj salon? Napiši FRIZER u komentar i dobij je besplatno!"
Optimised for one thing: a barber comments FRIZER (shape copied from `poziv/`, our best lead film).

AUDIENCE:
Barbers and salon owners in BiH on Instagram/TikTok. Bosnian, ijekavica. Sound often off: subtitles on the story lines
(v02–v05, v09); none while the app talks (v06–v08), where the push header + stripe carry it.

OUTPUT:
HyperFrames, 1080 × 1920, 30 fps, 29.8 s incl. the glass CTA (round 6: every voice ×1.1, glass CTA without the logo close; round 1: lines nearly end to end; round 2: longer v05; round 4: longer v04; round 5: the owner's real ElevenLabs v3 takes, +5.6 s). Round 3: no shot under ~1 s. All times from the voice (config.js → cues).

ONE SELLING POINT:
Reminder push "Termin uskoro" (`Fade · Kenan, danas u 10:00`) → client taps → booking card (Pomjeri / Upute / Otkaži) →
Pomjeri → time wheel 10:00 → 17:00 → Pomjeri → barber gets "Termin pomjeren" (`Mirza: Fade, sub 12.12. u 17:00`) then
"Novi termin" (`Adnan: Fade, sub 12.12. u 10:00`). Copy and client screens from `ne-dodje/` (app truth there).

LOOK:
Direction A flat shop, as `poziv/`: sage wall with panel stripes, wooden arch mirror, shelf with three bottles, analog wall clock,
door left (round 3: wider, frame x 0–250, hinged on the right; round 4: left jamb 34 px wide, Adnan comes out from behind it at full size), two waiting clients on a bench, empty chair. Kenan (mustard sleeve) holds the cape. Call = split screen, Mirza's
bedroom (lilac, curtains drawn, asleep on his left side, his right arm on the duvet, phone on the duvet by his hand) on top,
shop below; round 2: his right hand picks the phone up and brings it to his up ear (elbow up-left, forearm from the duvet edge,
thumb on top, fingers curled over the phone, no arm over his head). Morning bedroom (cream, sunlit): Mirza asleep → the push buzzes the phone on the nightstand, he wakes, reaches, picks it up, his
head comes off the pillow (round 3: ≥ 1 s after the wipe lands) → cut: over his shoulder, sitting up (the push, 1.1 s) → cut: him
sitting on the edge of the bed, a medium shot with his face (feet on the floor, phone back + his hand at his chest), squinting,
saying v07, taps the push (1.0 s) → cut: over his shoulder, the phone HELD in his right hand (poziv's hand rig mirrored: thumb on the right edge, fingers round the
left, pyjama sleeve from bottom right), the room sharp in front of him (window, wardrobe, chair with jacket, rug, his knees).
Kenan's phone: over his shoulder in the shop, in his LEFT hand (poziv rig, mustard sleeve), the shop sharp around it (08:02 clock,
empty chair, empty bench: round 2, nobody waits at 08:02; the bench guys are back at 10:00). No blur, no phone floating alone (round 1). `lib/iphone.js`, white-band stripe on app screens.
End (round 6/7): the glass CTA over the continuing scene (lib/cta.js `quick` + `glass`, as preko-puta): the camera eases back to the
opening wide, the shop keeps playing behind a dark blur (Kenan cutting Adnan, the bench guys breathing). Round 7: ONE centred block,
no stagger, three levels: Napiši / FRIZER / u komentar · "i dobij aplikaciju besplatno" + "još 27 mjesta" (plain type, the number in
gold; still while she talks, it steps 27 → 26 → 25 → 24 from "besplatno", 0.38 s apart, one soft tick each, then holds) · small
chairo.app. No logo/typed "Chairo", no written ask, no chip, no pill. Held to the last frame; no logo close.
Transitions (round 7): the cuts to Kenan's shop (toKenan) and to the wide (outCut) are 0.5 s panel wipes (right → left, centred on
the cut, sage / warm light), whoosh on each.

SOUND:
Round 5: the owner's ElevenLabs v3 takes, one file per line (`snimak/tts/`, prompts in TTS-PROMPTS.md; v01+v02 one take, split in
its silence). Round 6: all takes ×1.1 (voice.tempo, pitch kept), the shared CTA takes too; new v09a take ("Stolica" with S). Word times hand-set from spectrograms (Whisper originals kept as `.whisper*.json`). "Chairo" spoken "Čero".
(Until round 4: edge-tts stand-ins NAR bs-BA-VesnaNeural, KENAN bs-BA-GoranNeural, MIRZA hr-HR-SreckoNeural.)
Synth 108 BPM: tense D-minor (low marimba, muted bass, kick on 1) under v01–v05; poziv groove (four on the floor, claps,
shaker, 8th bass) from v06; biggest at the CTA, running under the held CTA to a 1 s fade (round 6: no logo close, so no held F). Duck −11 dB under voice. Mix −14 LUFS / −1 dBTP.
One real sound per beat (repo sfx): buzz, clicks per tap, whoosh, cape flap, door, clipper.

BEATS (film times, v10 / round 6, every voice ×1.1; shots and cue rules unchanged except the split, now 0.5 s before v03):
| # | t | VO | Picture |
|---|---|----|---------|
| 1 | 0–1.36 | NAR "Zamisli da si frizer." | Shop wide, hook box word by word (0 / 0.43 / 0.62 / 0.80), out 1.20 |
| 2 | 1.34–4.67 | NAR "Subota, gužva… a Mirza u deset ne dođe." | Bench full, push-in 3.01, Kenan looks at the door 3.10, clock to 10:15 3.55, bench looks 4.03 |
| 3 | 4.70–6.51 | KENAN "Mirza, gdje si, brate?" | Dial + split 4.20 (r6: −0.5 s before v03, was −0.3, so the seam subtitle is in with his voice); grab 5.72 |
| 4 | 6.43–9.88 | MIRZA "Joj, bruda… zaboravio." | Mirza with the phone at his ear (split 5.43 s) |
| 5 | 9.93–12.56 | NAR "Dok se on javi, cijeli dan ti se pomjeri." | Split closes 9.63; watch 10.14, phone 10.30; clock 10:15 → 10:50 from 11.03; sigh 11.47, lean back 11.71 |
| 6 | 12.55–15.28 | NAR "Sad mu Čero sam piše, dva sata prije." | Wipe 12.26; push buzzes 12.71; wakes 12.96, picks it up 13.28; cut 13.73 over his shoulder, band 14.01 |
| 7 | 15.32–17.47 | MIRZA "Uh, u deset ne mogu…" | Cut 15.22 to his face; taps the push 16.64; cut 16.67 over his shoulder (r7: his booking already rising on the cut frame, no lock-screen frame), Pomjeri 17.20 → wheel 17.58 |
| 8a | 17.55–18.67 | NAR "I samo ga pomjeri." | Pomjeri 18.08 (on "pomjeri") |
| 8b | 18.69–20.55 | NAR "A deset odmah uzme Adnan." | Wipe 18.03–18.53 (switch 18.28) over Kenan's shoulder; "Termin pomjeren" 18.58, "Novi termin" 19.36 |
| 9a | 20.53–21.83 | NAR "Stolica puna." | Wipe 20.32–20.82 (switch 20.57) to the wide, clock to 10:00, Adnan out from behind the jamb (fully out 21.17) |
| 9b | 21.80–23.61 | NAR "A ti nikoga nisi zvao." | Sits 22.27, cape 22.42, clippers 22.87 |
| CTA | 23.36–29.84 | shared CTA voice ×1.1 (ask 23.66, line 25.16–28.64) | Glass + camera back to the opening wide 23.36 (0.9 s); the whole block 23.66; još 27 → 26 → 25 → 24 at 27.84 / 28.22 / 28.60 (from "besplatno"); held to 29.84 |

No confirmation screen on Mirza's phone after Pomjeri: the app has none for a move (round 2 check of dizajn.html, Dizajn.dc.html,
screens.js, ne-dodje; "Pomjereno" exists only in the salon-side activity feed). The barber's "Termin pomjeren" push is the confirmation.
