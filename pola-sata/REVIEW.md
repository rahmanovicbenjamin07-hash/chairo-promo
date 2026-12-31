# Pola sata · review

## Round 1 · v1 (2026-12-30), first render for the owner
Built from the picked card without a script stop. Free voices.

Changed against the card, and why:
- "Šta je pola sata?" instead of "Ma šta je pola sata.": the free voice says it as a question.
- The dinner lines are one joke per line; "zakasnila pola sata" became "zakasnila kod frizera", so that the viewer hears what Haris did.
- New: "Vozač ima istu." (the father has seen the same fade on the driver) takes the tension up one more step before the bell; the umbrella is hung on the rail of the bus in the picture, so the doorbell has a reason.
- The girlfriend has no name (Lana is the wife in mali-pita-za-tebe).
- The reminder says "danas u 17:00" and the clock 15:00: two hours before.

Own doubts:
- 52 s against the 43 s on the card.
- The free voices are flat in "TI?!", "Strašno." and "Kreni.". Whisper hears every line in the finished file right except "Ode" (Odi), "veče" (večer) and the č before ŠIŠAO.
- Third film with the father of the girlfriend.

## Round 2 · v2 (2026-12-31)
Owner on v1: "kick out fina frizura svjeza part u can put like fina frizura vozac ima istu dont make this as dialogue scene feels weird / put video in 1.2x make voices so i can properly tets"

Done:
- "Fina frizura. Svježa." / "Ma… stara." and both close-ups are gone. One line instead, "Fina frizura. Vozač ima istu.", in the same picture as the cake: he looks up at the hair, points at his own, nobody answers, the bell rings.
- The whole film at 1.2x (picture and voices). Four fast lines held back 4-12 % (h1, f1, f4, d3).
- ElevenLabs voices: Haris + outro = Slobodan, father = Davor, Dino = Dominik, girlfriend = Sara. 4 calls, 963 characters, 0 retries; "Klikni link u bio…" is Slobodan's take from vidio-je.
- Follows from the longer voices: Haris leaves the table a moment later, so that "Ja ću!" is not left without him; bell and chair a little shorter and quieter under it.
- 42.9 s (v1 was 52.2 s). v1 is in versions/v1 (files) and renders/v1-final.mp4.
- Checked on the finished file: 1286 frames without a flash, a grey box or a frozen spot; every line word-right (the transcript of the whole film leaves out "Ostao vam kišobran u auto–", two models hear it in every shorter window).

## Round 3 · v3 (2026-12-31)
Owner on v2: "When the driver is in the door … and he goes like you, then we should split the screen where the father maybe is on top screen and he slowly turns, instead of making him a full new scene. So it's like we see the reason and reaction instead of reason then reaction. … pause from "...u autobusu" to "ti!" is too long, should go like and feel he interrupted himself"

Done:
- On "TI?!" the father's half slides in from the top while the door scene moves into the lower half (0.2 s, everybody whole); he turns during and after the shout. The full-screen shot of the turn is gone. The turn itself is slower (1.55 s, was 1.3), the whole passage from "TI?!" to "Mjesec dana poslije." is shorter (2.2 s, was 2.6).
- "u auto–TI?!": 0.03 s of silence (was 0.35). Dino recognises Haris in the middle of "auto", not after it.
- Needed because the two now stay in the picture: Dino shuts his mouth and keeps pointing, Haris feels it in his neck and looks back.
- Two faults seen on full-size stills: Dino's sleeve stuck out behind the door leaf (also in v1 and v2); the father's ear touched her cheek.
- 42.1 s. v2 is in versions/v2 (files) and renders/v2-final.mp4.

## Round 4 · v4 (2026-12-31)
Owner on v3: (1) "make him turn around maybe a bit faster and then have his one eye twitching like he's really frustrated"; (2) "the guys waiting should be visibly angry or upset … the driver while talking should be angry … not so joyful and jolly … matching expressions to the situations"; (3) "at 00:10 we cannot even see how the cake breaks … it's not really noticeable. So we need either some particle or it happening a bit later"

Done:
- The turn takes 1.0 s (was 1.5); then angry brows and seven short uneven jerks of one eye for 0.95 s.
- Bus stop: the two who wait are annoyed from the start, angry when the bus comes, shouting and gritting their teeth after the wave; the father angry too. Dino furious from the moment the door opens, fist to his own chest on "pa kasnim i ja!" (he used to smooth his hair with a smile). His line is recorded again, angry (Dominik, 72 characters).
- New mouth in lib/people2d.js: mY = a real shout, corners down. The old "yell" was the laughing mouth with angry brows. Also used on "ŠIŠAO!", "Neka budala" and "TI?!".
- The cake: it used to fall while the picture was still sliding. Now the slide of the picture ends first, then the top of the cake (in front of his sleeve, the umbrella lifts) slides to the edge, tips, falls (0.9 s) and bursts: 30 blobs that stay on the pavement, 4 strawberries that bounce, louder splat. The line comes after it.
- 43.0 s (v3 42.1 s: the cake needs 0.8 s more). v3 is in versions/v3 (files) and renders/v3-final.mp4.
- Checked on the finished file: 1289 frames, all match the page (worst block 11.2), no flash, no frozen spot, -14.2 LUFS / -2.2 dBTP, all lines understood.

## Round 5 · v5 (2026-12-31)
Owner on v4: "make the driver when he comes to the door … say maybe a bit longer line, like TO SI TI?! Then as he says that, we have the top screen of the father appearing. We don't need to show the turning around, just put his head and eye twitching, looking at us … maybe some sound effect, just to move up the tension, and that's it."

Done:
- "TO SI TI?!" (Dominik, new take, no pause after "u auto–"). First take: "TO" blurred ("Dositi"), one retry, clear.
- The father's half slides in while he says it: only his face, close, looking at us (the same father as at the table; no turn, no girlfriend). On "TI" one eye starts to twitch, 11 uneven jerks, faster towards the end; slow push-in, his face gets a little red.
- Sound: strings that slide up for 1.65 s and are cut dead with the picture. The chair creak is gone.
- 42.9 s. v4 is in versions/v4 (files, with the turning head) and renders/v4-final.mp4.
- Checked on the finished file: 1286 frames, all match the page (worst block 11.5), no real flash (35.37 s = the phone buzzes), no frozen spot, -14.2 LUFS / -2.2 dBTP, all lines understood.
- Owner on v5: "commit and push it" = finished.
