# ElevenLabs notes: read before every call, append after

Credits are scarce (owner, 2026-12-14). Rules:
- ONE take per line. No candidate batches.
- Check with free local Whisper (`tools/transcribe.mjs --free`), not Scribe.
- At most ONE retry per line, and only when it is clearly wrong.
- Log every call below.

## Known problems → fixes (newest first)
- 2027-01-01 na-zvucniku v7: 2 calls, 132 characters, 0 retries: (1) Dominik `[embarrassed, disappointed in himself, soft groan] Ne... neeee...` (0.5 / 1.0) = three times "ne", 3.2 s, the first one breath only, the 2nd and 3rd creaky and voiced: those two used, tempo 1.3. Right in the mix under a laugh 19 dB lower. Owner on the scream of v5: "should not scream so loud". (2) Ivan `[confused, offended, loud] Šta? Dino? [outraged, questioning] ŠTA?!` (0.45 / 1.05) = three clear questions, 0.25 s pauses, all cuttable. Owner verdict pending.
- 2027-01-01 na-zvucniku v5: 7 calls, 875 characters, 1 retry (outro), no quota error (Slobodan Haris 263, Ivan Kenan + outro 191 + retry 70, Dominik Dino 130 + his scream 43, Sara girlfriend 115, Maja mum 63; stability 0.5, scream 0.35; speed 1.05, mum and scream 1.0). "Klikni link u bio…" reused from mali-pita-za-tebe (Ivan), tempo 0.92. Pauses 0.1-0.5 s, all cuttable (`na-zvucniku/tools/v4-cut.py`). (1) **Two words that run together ("to plegaće", "gorem Edo"): 0.06 s of silence between them in the cut (`GAP` in that tool) made both right at once, no retry needed.** (2) Ivan "za termin ne mora" = "me mora" on the cut line; `za termin NE mora` (capitals) = right. (3) A loudspeaker effect with drive and room turns "krava lizala" into "krama lizao": drive 0.2, 1.3-5.2 kHz up, 40 % of the room (`wall` in `tools/audio.py`) keeps every word. (4) Dominik `[desperate, horrified, screaming] NEEEEEEE!` = a real held scream, 1.4 s. (5) Slobodan `[long groan, dying of embarrassment, sighing out] Ajoooj...` = 2.5 s, first a breathy "aah", then a creaky "ajoj", 12 dB quieter than his talking; used from 0.7 s on at tempo 1.27. (6) Maja `[caring, motherly, loud, clear] Sine! Jesi li obuko tople gaće?` = warm and loud, 0.3 s pause after "Sine!". Owner verdict pending.
- 2026-12-31 pola-sata v5: 2 calls, 89 characters, 1 retry, no quota error: Dominik `[shocked, furious, shouting] TO SI TI?!` (0.4 / 1.05) = "Dositi": a very short line all in capitals blurs its first word. `[shocked, recognizing him, loud, clear] To si TI?!` (0.5 / 1) = word-right. Capitals only on the word that carries the stress. Owner verdict pending.
- 2026-12-31 pola-sata v4: 1 call, 72 characters, 0 retries, no quota error: Dominik `[angry, fed up, shouting] Neki lik ZAKASNIO kod frizera, pa kasnim i JA!` (stability 0.4 / 1.05) = word-right, really angry, 235-327 Hz (the `[cheerful, amused, loud]` take: 222-269 Hz). The cheerful tag was my mistake: the voice must have the mood of the situation, not of the joke. Owner verdict pending.
- 2026-12-31 zgrada v5: 6 calls, 1168 characters, 1 retry (Mirza's l7), no quota error (one call per character: Ivan Kenan + outro 569, Luka Haris 295, Dominik groom 101, Martin Mirza 90 + retry 42, Sara wife 71; talking stability 0.5, the shouters and Sara 0.4, speed 1.05). "Klikni link u bio…" reused from mali-pita-za-tebe (Ivan), tempo 0.95. Pauses 0.12-0.5 s, all cuttable (`zgrada/tools/v4-cut.py`). (1) Martin `[outraged, shouting] KO SI TI?!` runs together ("KOSITI", "Hositi"), boosting the K and S did not help; retry `[shocked, outraged, shouting] Kooo si TI?!` = right in the film. **Three one-syllable shouted words: write the first vowel long.** (2) **A choir "NE!" and a falling scream cost two short lines per actor**: `[shouting, angry] NEEE!` (0.75 s) and `[screaming, panicked] AAAAAAAAA!` (0.9-1.1 s) at the end of each character's own call; five actors + three pitched copies = a house (`ne()`, `scream()` in the same tool). It comes out dense: -8 dB in the mix. (3) Sara `[suspicious, angry, firm] Ko je od vas kasnio?` is heard "Koje/Koji je" at 1.19x, right at 1.07x: keep the punchline slow. (4) Ivan swallows the last "-ni", "-ći", "-ši": +5 to +7 dB in the cut. Owner verdict pending.
- 2026-12-31 pod-peskirom v2: 5 calls, 1038 characters, 0 retries, no quota error (Slobodan Haris 308 + his shouts in their own call 86, Dominik Dino 338, Ivan Kenan + outro 260, Sara neighbour 46; stability 0.5, speed 1.05, shouts 0.35 / 1.0). "Klikni link u bio…" reused from mali-pita-za-tebe (Ivan). Pauses 0.12-0.5 s, all cuttable (`pod-peskirom/tools/v4-cut.py`). Every line word-right by large-v3 on the raw takes. (1) **Slobodan shouts for real:** `[shocked, shouting] DINO?!`, `[furious, shouting] LAGAO SAM!`, `[panicked, shouting] NEMA!` in one call. (2) His "D" of "DINO" is soft: a leather creak on the same spot made it "Vino"; the creak 4 dB down and shorter, the D +5 dB. (3) "LAGAO SAM!" cut out alone is written "Lago sam", right on the whole film. (4) Ivan "šutit." ends in a hiss that reads as "šutiti": cut the take 0.1 s earlier. (5) Slobodan drawls "Kenaneee" with `[guilty, confiding, firm]`, 0.4 s on the last e. (6) Against edge the takes are 1.0-1.2 x longer: bring each line to edge length first (`takeTempo`), then the owner's 1.1x. Owner verdict pending.
- 2026-12-31 pola-sata v2: 4 calls, 963 characters, 0 retries, no quota error (one call per character: Slobodan Haris 431, Davor father 293, Dominik Dino 207, Sara 32; stability 0.5, speed 1.05, Slobodan 1.0). "Klikni link u bio…" reused from vidio-je (Slobodan), tempo 0.96. Pauses 0.25-0.5 s, all cuttable (`pola-sata/tools/v4-cut.py`). Every line word-right by large-v3, raw and on the whole mix at 1.2x. (1) Davor `[dry, suspicious, firm, in one breath] Fina frizura, vozač ima istu.` (comma, not a full stop) = one sentence, 0.25 s at the comma, 5 dB quieter than his other lines raw. (2) Dominik `[friendly, cheerful, loud] Ostao vam kišobran u autobusu.` cut hard at the end of "auto" (before the b); 8.9 syllables/s at 1.2x, held back to tempo 0.88. (3) Slobodan's first line of the call came out duller than the rest: +5 dB at 2.5 kHz in the cut. (4) "Ja ću!" cut out alone is written "Jatju" (the bell rings under it), right on the raw take and on the whole film. Owner verdict pending.
- 2026-12-29 samo-upalim-masinicu v8: 4 calls, 592 characters, 0 retries, no quota error (one call per character: Ivan Kenan + outro 223, Davor client 151, Luka Haris 116, Sara wife 102; stability 0.5, speed 1.05). "Klikni link u bio…" reused from mali-pita-za-tebe (Ivan), tempo 0.92. Pauses 0.25-0.6 s, all cuttable (`samo-upalim-masinicu/tools/v4-cut.py`). Every line word-right by large-v3. (1) **A speaker who gets cut off by a noise: let the actor say the WHOLE sentence and cut the take inside the word** ("tri mje|seca", 4 ms fade); the rest of the same take goes on faint and muffled under the noise. (2) `Bil ti` for "Bi l' ti" = right, but it is ONE word: cues that count words shift by one. (3) Ivan `[deadpan, clear, firm] Da.` = 0.3 s, 2 dB quieter than the rest, +2 dB in the mix. (4) Davor puts 0.4 s between "Kenane," and "ti". Owner verdict pending.
- 2026-12-29 mali-pita-za-tebe v6: 1 call, 54 characters, 0 retries, no quota error: Ivan `[shocked, shouting] KAKVO DIJETE, BOLAN?! Ja ga ŠIŠAM!` (0.5 / 1.05) = 3.1 s, 0.35 s pause before "Ja" (squeezed), "bolan" quieter than "dijete" (+4 dB in the cut). Cut out alone it is written "Kako dijete bolan" by large-v3 and medium, and so is the old take without "bolan"; right on the whole film ("Kakvo djete, bolan"). Compare with an accepted take before spending a retry. Owner verdict pending.
- 2026-12-29 mali-pita-za-tebe v5: 3 calls, 190 characters, 0 retries, no quota error (Sara 74 + 34, Ivan 82). (1) **A name read off a phone sounds like calling the person** (owner on v4: "sounds like she's calling her"): `[suspicious, slow, clear] Amra... Idu praznici` rises on the name (174 → 235 Hz). `[suspicious, firm] Piše mu neka Amra: "Idu praznici, treba da se sredimo."` (0.5 / 1.05) falls (188 → 140 Hz) = a statement; "-mra" +6 dB in the cut, tempo 0.94. (2) Ivan `[startled, yelping in pain, loud] Auuu!` (0.35 / 1.0) = a real yelp of 0.6 s, 340 → 174 Hz, said twice (the first one used). (3) Ivan `[shocked, indignant, shouting] Alo, ženo!` = word-right, 300-360 Hz. (4) **Sara `[touched, melting, adoring] Awwww!` = a real "aww"** (not "av"), said twice; the second one falls 348 → 211 Hz and lifts at the end, 1.0 s. Owner verdict pending.
- 2026-12-29 mali-pita-za-tebe v4: 5 calls, 1232 characters, 1 retry (l8), no quota error (Sara Lana 449 + her shouts in their own call 187 + retry 41, Ivan Kenan + outro 480, Teddy boy 75; talking 0.5 / 1.05, shouts stability 0.35). Pauses 0.25-0.5 s, all cuttable (`mali-pita-za-tebe/tools/v4-cut.py`). (1) Sara `[outraged/furious/shocked, shouting]` with stability 0.35 = five real shouts in one call, 281-381 Hz against 180-230 Hz talking. (2) **`S AMROM` (shouted) is written "sa mrom" / "sa mnom" by large-v3, "samrom" by medium, on the first take and on the retry with `S ÁMROM`**: every sound is there but the r is soft; the retry holds the name longer and is used. Next time avoid "s/sa + Am…" on a key line. (3) `[…] Pa, što…` and `[…] A, Amra?`: "Pa" and the first "A" are in the spectrogram, large-v3 drops them on the cut line; "Pa" +7 dB. (4) Ivan "Hoće" loses the h ("Oće"), +6 dB on the first 0.2 s: right on the whole film. (5) Teddy `[confident, friendly, loud]` = 283-337 Hz, used 2 semitones lower. (6) The outro on Ivan is fast (7.2 syll/s raw): tempo 0.92. Owner verdict pending.
- 2026-12-29 vidio-je round 4: 3 calls, 207 characters, 1 retry (l9), no quota error (Slobodan 96 + 41, Ivan 70). (1) **A sigh works on the first take:** Slobodan `[long exhausted groan, giving up, sighing out] Aaajjj...` = 2.2 s, a breathy "aah" and then a creaky "ajj" with the breath running out; heard "Aj..." in the mix. Hang the picture on the start of the second part. (2) Slobodan `[quiet, hurt, low voice] A meni ništa.` = mumbled, garbled alone at every tempo ("Ameninjušta") although Whisper had it right inside the whole take: always check a line cut out on its own, too. `[disappointed, clear, firm]` is right everywhere. Don't use "quiet / low voice" for a line that carries the meaning.
- 2026-12-29 vidio-je round 3: 6 calls, 765 characters, 3 retries (l11, l16, l18), no quota error (Slobodan Haris 546 incl. the outro + 34 + 43, Davor client 50 + 51, Martin Faruk 41). Owner on Luka as the hero: "main narrator voice changed" → Slobodan. (1) Davor `[casual, friendly, suggesting] Što ne vídiš ko je?` falls after "vidiš" = two questions; the owner heard the same fault in round 2 ("sounds like why do you not see"). `[casual, helpful, in one breath] Što ne vidiš koje?` ("koje" in one word) = one sentence. Whisper writing "Što, ne vidiš" or "Što ne vidiš? Koje?" was the warning: take it seriously. (2) Slobodan `Ima u pola sedam!` = "Ima un pola"; `Ima, u pola sedam!` is right, cut the breath after "Ima". (3) Slobodan `[casual, dry, firm] Poslao` = "Poslala" by medium, also raw; `[casual, clear, firm]` is right. (4) His tone moves between lines (250-600 Hz minus 1.5-4 kHz: 4.7 to 20.9 dB in one call): evened with a bell at 2.5 kHz per line (`TONE` in `vidio-je/tools/v4-cut.py`).
- 2026-12-29 vidio-je round 2: 5 calls, 834 characters, 0 retries, no quota error (one call per character: Luka Haris 468, Ivan Kenan 126, Martin Faruk 120, Dominik Edin 77, Davor client 43; stability 0.5, speed 1.05). Outro line reused from samo-nemoj-zvat (Luka). Pauses 0.1-0.75 s, all cuttable (`vidio-je/tools/v4-cut.py`). Every line word-right by large-v3 on the raw takes. (1) **Low talking in a car** = `[secretive, serious, firm]` (Luka stays voiced; Martin and Dominik come out half whispered, no effect needed, still word-right). (2) "Frizeru" is right with Luka (the free voice says "Friziro"); `Onlajn`, `stori`, `Čeiru` all right. (3) Luka `[casual, dry, firm] Poslao sam ti poruku.` is fast and swallows "-ku": tempo 0.86, +7 dB on the end in the cut. (4) `[direct, a bit annoyed, firm]` on three short sentences = 0.4 s pauses, squeezed to 0.22; tempo 0.9. Owner verdict pending.
- 2026-12-27 kolika-je-plata v6: 2 calls, 195 characters (Luka: scream 78, outro 117), 0 retries, no quota error. (1) `[screaming in horror at the top of his lungs, voice cracking] MOOOJ AUTOOOO!!!` (stability 0.3, speed 1.0) = a real held scream on the first take: 2.0 s, median 410 Hz (v5's `[shocked, shouting] Moj auto!` 1.05 s, 300 Hz), heard "MOJ AUTO!!!" by large-v3. 0.1 s of closure before the T: a good place for a picture cut. (2) `[friendly, firm] Frizeru, nek te dijaspora ne zove tek kad stigne. Klikni link u bio, tamo imaš aplikaciju besplatno.` (0.5 / 1.05) = word-exact ("dijaspora" written "diaspora"); the ends of "stigne" and "besplatno" are weak, +8 / +6 dB in the cut. (3) Boris "Zatvorio me": the last syllable got lost under a key sound at 1.1x ("Zatvori onaj"), +5 dB in the cut and the sound 0.07 s later were enough only at a held-back tempo; at the full 1.1x (v7) the street noise under it also had to go down 9 dB (the voice alone was clear all along). Owner verdict pending.
- 2026-12-27 samo-nemoj-zvat v4: 6 calls, 1039 characters, 2 retries (both used), no quota error (one call per character: Luka Haris 695 incl. the outro, Ivan Kenan 160, Martin Tarik 86, Maja sister 37; retries 32 + 29; stability 0.5, speed 1.05). Pauses 0.18-0.5 s, all cuttable (`samo-nemoj-zvat/tools/v4-cut.py`). (1) Luka `[nervous, pleading] Ajde ti nazovi.` = "nazoli" by 3 models, raw too (the v is an l); retry `[pleading, loud] Ajde ti nazovi!` = right. (2) Ivan `[friendly, curious] Halo? Ko je?`: weak l, "Hava" once the phone effect is on; retry `[curious, loud] Haloo? Ko je?` = right. (3) `[terrified, screaming] NEEEEEEEEE!` (Luka 1.65 s at 348 Hz, Martin 1.5 s at 410 Hz) = real screams, used braked to 0.6 / 0.64 in the slow motion. (4) Martin `Ni slučajno!` as the first line of a call: soft N heard "Mi", +7 dB on the first 0.13 s. (5) Luka `[deep voice, nervous] Pogrešan broj.` = 109 Hz without any pitch shift. (6) A girl of 8 = Maja +4 semitones, `[bored, firm]`, 274 Hz. (7) A towel snap on the start of "Opet." made it "Popit": keep sharp effects 0.15 s away from the start of a word. Owner verdict pending.
- 2026-12-27 brojim-glave v5: 3 calls, 189 characters, 1 retry, no quota error (Teddy Emir 73 + retry 53, Luka Haris 63; stability 0.5, speed 1.05). Owner on v4's Maja +4 semitones: "sounds like a little girl, too high pitched" (second film with this note: don't use it for a boy). (1) Teddy `[innocent, curious] A što ne zakažeš u Čeiru?` = soft, "ne" heard "ni" over a street; retry `[confident, friendly, loud]` = clear but 30 Hz higher, used 2 semitones lower (about 288 Hz). `[excited, shouting] Sedam!` = 232 Hz, clear. (2) Whisper hears "ne zakažeš" as "ne zna kažeš" with every voice when the line is cut out alone, right on the whole film. (3) Luka `[amazed, happy] Ovo je prelahko!`, `[cheerful, loud] Eee, Kenane!` = word-exact, the "Eee" 0.6 s long. Owner verdict pending.
- 2026-12-27 brojim-glave v4: 5 calls, 769 characters, 0 retries, no quota error (one call per character: Luka Haris 548, Maja Emir 73, Ivan Kenan 62, Sara watch 59, Dominik Dino 27; stability 0.5, speed 1.05). Outro line reused from kolika-je-plata (Luka). Pauses 0.17-0.7 s, all cuttable (`brojim-glave/tools/v4-cut.py`). Every line word-right by large-v3 on the raw takes. (1) `[surprised, curious] U Čeiru?!` (Luka) = clear, rises like a question; a tag before the one-letter "U" and "A" was fine (Luka, Maja). (2) Dominik `[calm, firm] Dvanaesti put.`: "put" almost swallowed, +7 dB in the cut. (3) Ivan `[amused, firm] Evo ga opet.`: "-pet" 8 dB weaker than "o", +6 dB in the cut. (4) Luka `[shocked, loud] Pet?!`: soft P and T, heard "Bit" when the line is cut out of the mix; +9 dB on the P, +8 dB on the T, right on the whole film. (5) Sara `[cheerful, energetic, loud] Bravo! Dvadeset hiljada koraka!` = 3 s, used at tempo 1.2. Owner verdict pending.
- 2026-12-27 hrabar v5: 3 calls, 555 characters, 0 retries, no quota error (one call per character: Luka Haris 256, Ivan Kenan 157, Davor boss 142; stability 0.5, speed 1.05). Outro line reused from sjedi. Pauses 0.25-0.55 s, all cuttable (`hrabar/tools/v4-cut.py`). Every line word-right by large-v3 on the raw takes and on the final. (1) One man in two sizes = one actor, acted (`[timid, nervous]` / `[confident, loud]`) plus a small pitch shift in the cut (+2.5 / -2.5 semitones, length kept), used at tempo 1.0. (2) Davor: `[angry, shouting] U subotu radiš!` = a real shout (f0 296 Hz), `[nervous, polite] Može, šefe.` = small but voiced (162 Hz), no whisper. (3) `E, [pleased, warm] to može.` keeps the "E" (0.25 s pause after it, squeezed). (4) Luka `[bored, firm] Opet ovaj.` is clear without any respelling, also over a ringing phone (edge said "opitovaj"). (5) Whisper trap of our own: two input files with the same name overwrite each other in `hear-many.sh`. Owner verdict pending.
- 2026-12-27 kolika-je-plata v5: 1 call, 107 characters (Luka). Owner on v4's shout (`[panicked, shouting] MOJ AUTO!`, tempo 0.82, "shout" drive): "so modified weirdly somehow it aint fitting". Now `[shocked, shouting] Moj auto!` = 1.05 s, steady pitch (f0 median 293 Hz), used plain, no stretch, no effect. `[sad, firm] Auto ide limaru. …` (Luka) = voiced, word-exact, 4.8 s. Owner accepted the film with both.
- 2026-12-27 kolika-je-plata v4: 6 calls, 909 characters, 0 retries, no quota error (one call per character: Luka Edin 520 incl. the outro line, Dominik Dino 107, Boris Senad 106, Martin Tarik 65, Ivan Kenan 63, Davor Faruk 48; stability 0.5, speed 1.05). Pauses 0.12-0.6 s, all cuttable (`kolika-je-plata/tools/v4-cut.py`). Every line word-right by large-v3 on the raw takes. (1) Boris `[annoyed, firm] Ničiji?` swallows the end: right alone, "Nići?" in the mix; fixed without a retry: "-ji" +5/+9 dB in the cut and the street bed 6 dB lower under the line. (2) A one-letter first word with the tag AFTER it works: `I? [curious, casual] Kolika je plata gore?` (0.6 s pause, squeezed). (3) Davor says "Ima l' tamo šta" right (heard "Ima li"). (4) Luka `[panicked, shouting] MOJ AUTO!` = 0.95 s, a real shout, slowed to 0.82 for a longer one. (5) `Hiljadu i dvjesta` comes back as "1200". Owner verdict pending.
- 2026-12-27 odoh-ja v4: 6 calls, 951 characters, 2 retries (both used), no quota error (one call per character: Luka Haris 411, Maja son 200, Sara wife 181, Ivan Kenan 98; retries 31 + 30; stability 0.5, speed 1.05). Outro line reused from sjedi. Pauses 0.2-0.45 s, all cuttable. (1) Ivan `[calm, friendly] Zakaži iz auta.` = "Zakaže" by large-v3 (the i runs into "iz", formants between i and e); retry `[amused, firm] Zakažii iz auta!` (double i, no comma) = clear i, right, no pause. (2) Sara `[angry, firm] Ajde, odosmo mi.` = "oda smo mi" with a nearly silent "mi"; retry `[angry, loud] … mi!` = right and voiced to the end. (3) **A 7-year-old = Maja +4 semitones** (`asetrate=44100*1.259921,aresample=44100,atempo=0.793701`): median f0 281-320 Hz, `[serious, firm]` lines word-right by large-v3, a different voice from Sara as the mother. (4) Luka says the h of "odoh" (l1, l8). (5) A new tag in the middle of a line (`[curious, friendly] … Dinu? [overjoyed, loud] Ženi se!`) works, 0.3 s pause before it. Owner: film dropped at v4 ("nope delete this one"), nothing said about the voices, so they are neither approved nor rejected.
- 2026-12-24 na-nulu v10: 3 calls, 890 characters, 0 retries, no quota error (one call per character: Dominik Dino 558, Luka Haris 208, Ivan Kenan 124; stability 0.5, speed 1.05). Outro line reused from auto-u-salonu. Pauses 0.15-0.41 s, all cuttable. Every line word-right by large-v3 on the raw takes. (1) Dominik says "i minut" right (the free voice Srećko adds an "a": "minuta"; there `minutt` helps). (2) `[laughing hard] Hahahahaha!` (Dominik) = a laugh of about 1.7 s between two lines. Owner verdict pending.
- 2026-12-24 promaha v4: 6 calls, 904 characters, 0 retries, no quota error (one call per character: Luka Haris 290, Ivan Kenan 243, Davor Edin + Faruk's shout 106, Dominik Dino 104, Martin Tarik 92, Boris Emir 69; stability 0.5, speed 1.05). Outro line reused from auto-u-salonu. Pauses 0.1-0.4 s, all cuttable (`promaha/tools/v4-cut.py`). Every line word-right by large-v3 on the raw takes. (1) **A choir "VRATAAA!"** = `[shouting, angry] VRATAAA!` / `[shouting, furious] VRATAAA!` inside each character's own call: 1.0-1.2 s, f0 333-386 Hz, "furious" 30-50 Hz higher than "angry"; one actor 1.5 semitones lower gives another man. (2) **Martin `[cheerful, loud] Ima l' gužve?`** = heard "Ima lgužve" raw, "Ima li gužve" on the mix (Slobodan could not do "Ima l"). (3) Ivan `[dry, firm] Eto. Tako drži.` keeps the "o" of "Eto" (sjedi's `[calm, kind]` whispered it). (4) Boris `[calm, curious]`, `[warm, sincere]` = voiced, 132-137 Hz; "trojci" clear. (5) Luka `[terrified, shouting]`, `[panicked, shouting]` 270-290 Hz, clear. (6) Edge → v4: 33.6 → 35.8 s at tempo 1.12-1.25. Owner verdict pending.
- 2026-12-24 sjedi v13: 6 calls, 815 characters, 0 retries, no quota error (one call per character: Ivan Kenan 267, Martin Tarik 204, Luka Haris 139, Davor Edin 104, Dominik Dino 68, Boris Mirza 33; stability 0.5, speed 1.05). Outro line reused from auto-u-salonu. Pauses 0.15-0.5 s, all cuttable (`sjedi/tools/v4-cut.py`). Every line word-right by large-v3 on the mix. (1) **Martin `[outraged, shouting] HALO?!`** = a real shout, 0.63 s, f0 291 → 372 Hz, loudest line of the take, heard "Halo" alone and in the mix (the edge voice was heard "Hvala"). (2) `[urgent, whispering] Bježi!` (Martin, Davor) = real whispers, heard "Pješi" raw, fine 8 dB under Dominik's voiced `[panicked, urgent] Bježi!`. (3) Ivan `[calm, kind] Eto. Sjedi.` almost whispers the "o" of "Eto" (heard "Et" on the mix): that syllable +11 dB in the cut fixed it, no retry. (4) Luka `[panicked, shouting] Zakazao sam!` f0 254 → 294 Hz, clear. (5) "Fejd" on Martin `[casual, pleased]` heard "Fade". (6) A line that opens the call with a soft "B" (Dominik "Bježi!") was heard "Ježi" under a door sound: first 0.1 s +9 dB in the cut fixed it. (7) Edge → v4: 30.0 → 31.0 s at tempo 1.15-1.24. Owner verdict pending.
- 2026-12-24 samo-jos-jedan v4: 1 call, 55 characters, 0 retries: Sara `[warm, amused] Ljepotanu, kasnimo pedeset dvije godine.` = word-right by medium + large-v3 (0.25 s breath after the comma). The owner wants "ljepotanu", not "ljepotane".
- 2026-12-24 samo-jos-jedan v3: 6 calls, 1063 characters, 0 retries, no quota error (one call per character: Ivan Kenan 292, Martin Tarik 18/30/45 209, Sara Amra + crowd 166, Jusuf Tarik 70 141, Luka grandson + crowd 138, Dominik son + crowd 117; stability 0.5, speed 1.05). Outro line reused from auto-u-salonu. Pauses 0.14-0.45 s, all cuttable (`samo-jos-jedan/tools/v4-cut.py`, which also does the ages by pitch). Every line word-right by large-v3. (1) **Voice Bosanac `NVQoCdKIRfHxJajHNODB` (bs, old, rough): don't use, echoey**: free preview tail 570 ms after phrases (rejected Adnan 330, Jusuf / Martin / Sara 120-130, Ivan 50). (2) `[confused, firm] Pa, šta da šišam?` kept "Pa" (comma). (3) `[curious] Imaš termin?` (Ivan) = heard as a question. (4) A crowd = `[shouting, happy] Tri, dva, jedan!` / `[shouting, overjoyed] Novaaaa!` at the end of 3 characters' calls: the three countdowns run within 0.06 s of each other on their own; two pitched copies each (-1.8 / +1.6 semitones, 35 / 60 ms late). (5) Don't squeeze pauses under 0.08 s in a line with a "p" or "t" inside a word ("spašavaj"): the closure is about as long. Owner verdict pending.
- 2026-12-23 samo-sekunda v8: 6 calls, 1184 characters, 0 retries, no quota error (one call per character: Ivan Kenan + outro 381, Martin Tarik 314, Davor Dino 180, Slobodan Haris 125, Dominik Adnan 115, Sara Sara 69; stability 0.5, speed 1.05). Pauses 0.08-0.5 s, all cuttable (`samo-sekunda/tools/v4-cut.py`). (1) **Screams and groans work as text**: `[screaming, panicked] AAAAAAAAA!` = a held, voiced "a" of 0.9-1.0 s (Dominik ~355 Hz, Davor ~200 Hz), slowed to 0.85 to last 1.1-1.2 s; `[groaning in pain] Ajjj...` = a clear a → j glide (Dominik heard "Aj, aj" by 2 models). (2) Untagged `A u sedam?` (Slobodan) = word-exact. (3) "vidiš šta" on Ivan heard "vidi šta" by large-v3 (š runs into š). (4) Ivan's first "ne može." ends in a very weak "e" (Whisper still right). (5) Trimming a take at −35 dB cut the soft "P" of "Prekini" (heard "Rekini"): keep 50 ms in front. (6) ffmpeg: with `-af atempo`, put `-ss/-t` BEFORE `-i`, or the cut points move with the tempo. Owner verdict pending.
- 2026-12-23 auto-u-salonu v9: 5 calls, 724 characters, 1 retry (not used), no quota error (Ivan Kenan 260 + outro 61, Luka Emir 168, Martin Tarik 173, retry 62; stability 0.5, speed 1.05). Pauses 0.26-0.44 s, all cuttable (`auto-u-salonu/tools/v4-cut.py`). Every story line word-right by large-v3 on the raw takes and on the mix. (1) Ivan `[warm, direct] Pošalji ovo nekome…` = "Pošalje" again; the comma retry was ALSO "Pošalje" plus a pause: a retry for this is wasted, reword so no "o" follows "Pošalji" (e.g. without "ovo"). (2) Worked: Luka `[terrified, shouting]`, `[outraged, shouting]`; Ivan `[exasperated, shouting]`, `[furious, shouting]`, `[shocked, upset] Moj salon...`; Martin `[panicked, loud]`, `[hopeful, friendly]`. Owner verdict pending.
- 2026-12-22 vracam-se v3: 10 calls, 709 characters, 1 retry, no quota error (one call per character: Ivan Kenan + outro 194, Martin Tarik 168, Sara Klinac + TV reporter 93, Davor thief 91, Maja Mama 47, Nina lady 38, Slobodan Haris + bench 32, Boris and Luka bench 14 each; stability 0.5, speed 1.05). Pauses 0.27-0.5 s, all cuttable (`vracam-se/tools/v4-cut.py`). (1) Martin `[calm, firm] Nije gotovo.` heard "Mi je gotovo" by medium + large-v3; retry `Ne... nije gotovo.` with the "Ne..." cut off = right by both. (2) Ivan `[firm, friendly] Pošalji frizeru…` (no "ovo") = "Pošalji" right: the "-i ovo" problem goes away without "ovo". (3) "Batman" written `Betmen` = right everywhere. (4) Takes about as long as edge: tempo 1.06-1.25 enough. Owner verdict pending.
- 2026-12-22 dobro-je v8: 4 calls, 1017 characters, 1 retry (not used), no quota error (Ivan Kenan + outro 346, Martin Edin 349, Martin Treći 256, retry 66; stability 0.5, speed 1.05). Pauses 0.13-0.5 s, all cuttable (`dobro-je/tools/v4-cut.py`). Every line word-right by large-v3 except the outro. (1) Ivan `Pošaljii ovo frizeru…` (double i, no comma; worked for Martin) = "Pošalje" by large-v3, "Posel je" by medium. (2) Retry with the comma, `Pošalji, ovo frizeru…` = clear "i", but ~0.2 s pause after it here, the thing the owner rejected on ovo-niste-vi: kept the first take. (3) One actor for a man and his talking reflection: two Martin calls, the reflection 1 semitone lower. Owner verdict pending.
- 2026-12-22 kenan-nije-tu v6: 8 calls, 992 characters, 0 retries, no quota error (one call per character: Boris Haris 270 incl. 7 lines, Sara TV presenter 192, Dominik Dino 163, Martin Emir 140, Ivan Kenan + outro 90, Davor commentator 55, Jusuf policeman 48, Luka goalkeeper 34; stability 0.5, speed 1.05). Pauses 0.14–0.6 s, all cuttable (`kenan-nije-tu/tools/v4-cut.py`). (1) Ivan `[firm, friendly] Pošalji, ovo frizeru koji…` (comma after Pošalji) = "Pošalji" right by medium + large-v3, no audible pause: use this instead of "Pošalji ovo". (2) Boris: "sjednem" heard "sjednim/sjedno", "nikom nisi" heard "niko mi si" (runs together); not retried. (3) A crowd "Ja!" = one `[loud] Ja!` at the end of 4 characters' calls + free pitch-shifted copies. Owner verdict pending.
- 2026-12-22 ovo-niste-vi v8 (owner on v7): **a spliced or paused "Pošalji" is rejected** ("we say Posalji then pause then we continue with rest"). No comma after it, no splice: the comma take also drops the pitch like a finished sentence, so closing the gap does not save it. What worked: Martin `[firm, friendly] Pošaljii ovo nekome ko ima najgoru sliku u pasošu!` (double i, no comma) = no gap, "Pošalji ovo" by medium + large-v3 at tempo 1.0–1.15. Still weak: "pasošu" half whispered, heard "pasašu/pasušu". 2 calls, 91 characters, of which 24 wasted by mistake: a placeholder entry "cta" in prompts.json was sent as text. Keep only real lines in prompts.json, because the tool sends every entry that has no file.
- 2026-12-22 ovo-niste-vi v7: 10 calls, 994 characters, 1 retry, no quota error (one call per character: Martin Tarik 386 (9 lines incl. the outro), Sara counter clerk 199, Jusuf policeman 123, Maja Lejla 57, Ivan Kenan 45, Luka 38, Nina 33, Dominik 29, Davor 17; stability 0.5, speed 1.05). Pauses 0.17–0.5 s, all cuttable (`ovo-niste-vi/tools/v4-cut.py`). (1) Martin `[firm, friendly] Pošalji ovo nekome…` = "Pošalje" by medium + large-v3, no "i" in the spectrogram (same "-i ovo" problem as Ivan in kao-prosli-put); retry `Pošalji, ovo nekome…` has a clear "i", but the retry's "pasošu" was heard "pasašu", so the used line is spliced: retry up to "najgoru" + first take "sliku u pasošu". large-v3 still flips between "Pošalji" and "Pošalje" with the tempo and the cut. (2) Last syllables go quiet on Martin ("Nažalost", "pasošu"): levelling did not fully fix it. (3) New hr female voices Nina and Maja: one line each / two lines, right in one take.
- 2026-12-22 kao-prosli-put v9/v10: 3 calls, 1083 characters, 1 retry, 476 credits on the usage counter. (1) Ivan "[firm, friendly] Pošalji ovo frizeru kod kojeg…" (no comma) = large-v3 "Pošalje"/"Pošalj je" on the first take AND the retry: "-i ovo" runs together, so a retry does not help. (2) Two characters, one call each, stability 0.5, speed 1.05, a light tag per line = all lines cut cleanly at pauses of 0.12 to 0.4 s. (3) "Fejd" under drawer slams at 0 dB was heard "Vejt"; slams 7-8 dB lower → "Fejt". Owner verdict pending.
- 2026-12-18 vrati-reket ep4 v7: 9 calls, 918 characters, 1 retry, no quota error (one call per character: Dominik narrator 394, Ivan Tarik 163, Davor bad1 105, Martin client + crowd 57, Sara Mama + crowd 44, Boris 36, Slobodan 35, Jusuf 32; stability 0.5, speed 1.05). Quota still not readable (401 user_read); 30-day counter 42,556 → 42,978 (+422 credits for 918 characters). Pauses between lines 0.08–0.45 s, all cuttable (`vrati-reket/tools/e4-cut.mjs`). (1) **Dominik `[resigned, sad]` AND `[sad, firm]` both WHISPER "Fali"** (no harmonics for 0.6 s, formants only) in "Tri dana do roka. Fali tri i po hiljade.": a sad tag on Dominik whispers the word after a sentence break; the retry did not fix it. Kept take 1 and lifted the word +10 dB in the cut (+3 dB on the rest of the sentence) and lowered the music duck under the line; large-v3 hears "fali" on the mix. Next time: no "sad" on Dominik, or reword so the stressed word is not sentence-initial. (2) `[deadpan]` Dominik whispers the unstressed last syllable of "marka"/"marke": large-v3 hears "pola marki" on the voice stem and the mix (raw take "marke"). (3) Ivan `[excited, urgent] Bježim!` = B kept (voice bar), but high: f0 rises to ~330 Hz (asked for low and urgent; "excited" lifts Ivan). `[panicked, shouting] NEEEE, gdje ćeš?!` = a 0.4 s "Ne", ~350 Hz shout, large-v3 "Ne, gdje ćeš?". `[cold, firm, menacing]` (no "quiet") = voiced to the end, 142 Hz median. (4) Jusuf `[calm, deep, satisfied] A tu si.` = −27 LUFS raw, ~96 Hz with a creaky, quiet "si" (needed +6 dB on the mix); clearly deeper than Davor (~120 Hz). (5) Sara `[crying, sad] Nema ga.` = voiced, opens with a crying in-breath; Whisper always hears "Ne, maga" (crying smear), the spectrogram shows "Nema ga". (6) Boris `[laughing, amused]` puts ~0.8 s of laughter BEFORE the line: cut it off when timing is tight. (7) Narrator line tempo 1.18 made large-v3 hear "Čecero" for "četvero"; 1.12 fixed it. (8) Whisper large-v3 wrote every number as digits ("73%", "143", "400", "24", "1", "2"): all word starts set by hand (FIXALL). (9) Crowd lines on a rising crowd bed need +1 … +5 dB over −19 LUFS and no laugh/shutter on top to be heard ("Snimaj" was "Nima je" under a laugh). Owner verdict pending.
- 2026-12-18 tier-lista v13: 6 calls, 1056 characters, 0 retries, no quota error (one call per character: Ivan Kenan 680 (13 lines incl. the outro), Davor Haris 206, Boris Tarik 61, Dominik Dino 44, Slobodan Faruk 44, Luka Edin 21; stability 0.5, speed 1.05, blank line between lines). Quota still not readable (401 user_read); 30-day usage 42,087 credits before the batch. Pauses between lines 0.18–0.4 s, all cuttable (`tier-lista/tools/v4-cut.mjs`). (1) **Spoken letters work with the tag AFTER the letter**: `De. [deadpan] Dovede …`, `Ce. [deadpan, mocking] …`, `A! [calm] …`, `Es. [calm, firm] …` all kept the letter (large-v3 "D." "C." "Ah!" "S."), 0.3 s pause after it (squeezed). `[dry, firm] De bar plati dvojicu.` and `[indignant, loud] De je gore od ef!` (Boris) kept "De" too (heard "Dbar" / "Dje": spectrogram shows d-closure + e + j glide = "De je", not "Đe"). "U ef ti ide" heard "U FT ide" (as edge); "Tir lista" word-exact; "Be." heard "B.". (2) **"frizer" on Ivan**: large-v3 heard "Freezeru" on the raw take (as ubaci-malog) but "Frizeru" (= frizer u) on the mix; the spectrogram has no English r (F3 stays ~3.8 kHz): plain "frizer" kept, owner's ear wanted. (3) "al javi" heard "ali javi" by large-v3: the spectrogram has one vowel before the j glide = "al" (Whisper normalises). (4) Dominik `[smug] Jesam reko.` heard "Jesam rekao" by large-v3 (raw, cut, mix): a k-closure + one short weak vowel (0.11 s) = "reko", but the "ko" is soft; −28 LUFS raw (+9 dB to level), voiced. (5) Whisper large-v3 word starts on cut lines were up to 0.6 s off again (l1 "ef"/"ko", l3 "Dovede", l11 "Kasni", l14 "plati"/"ostavi", l17 "klijenti"/"minus"/"dvadeset" (digits "20"), l19 "Ko"/"dođe", l21 "Be", cta "Napiši"): set from gaps + spectrogram (`FIX`, and `FIXEND` for a word END the build must keep: written into `mapped`). Edge → v4: 47.157 → 47.346 s at atempo Kenan 1.1 / Haris 1.14 / Tarik 1.12 / Dino 1.2 / Faruk 1.2 / Edin 1.1. Owner verdict pending.
- 2026-12-18 ubaci-malog v7: 3 calls, 618 characters, 0 retries, no quota error (one call per character: Ivan Mirza 396, Martin Lik 217, Sara Ajdin 5; stability 0.5, speed 1.05, "TATA!" at 1.0). Pauses 0.1–0.35 s, all cuttable (`ubaci-malog/tools/v4-cut.mjs`); the gap after Ivan's `[exasperated, shouting] Jel ovaj lik normalan?!` was only ~0.1 s (found on a 3-band envelope, silencedetect missed it). (1) A 6-year-old = Sara `TATA!` (caps, untagged) +4 semitones (`asetrate=44100*1.259921,aresample=44100,atempo=0.793701`, length kept): median f0 340 Hz (peak 444). large-v3 then hears "Kata!" (+3 and +4 st; +5 st "Tata!"), medium hears "Tata!", the unshifted take is "Tata!" by large-v3: a one-word Whisper wobble, not retried, needs an ear. (2) Martin `[happy, loud] Fala Mirza, …` heard "Hvala" by medium AND large-v3 (raw and mix); the spectrogram shows a weak fricative then a short voiced onset, can't settle f vs hv: v4 may "correct" colloquial "Fala" to "Hvala" — next time write it so it can't be normalised or ask the owner. (3) Martin `[casual, focused] Ajdin... dječije... odmah poslije mene.`: large-v3 hears "Ajde" (raw + mix), medium "Ajdin"/"Ađin"; the envelope shows a nasal murmur at the end (n); last word "mene" comes out in vocal fry (weak formants). (4) `[confused, casual] Pa, kako da ga ubacim?` kept "Pa" (comma after it), but leaves a 0.15 s pause after "Pa". (5) Ivan's "ovaj" in the shouted line heard "ovo" on the cut line (large-v3 + medium) but "ovaj" on the whole take; the spectrogram shows the j glide (F2 up to ~2.1 kHz): judge on the whole call. (6) large-v3 word starts on cut lines were up to 0.6 s off (l11 "odmah"/"poslije", l9 "kako", l2 "malog"): set from the envelope (`FIX` in v4-cut.mjs). Real takes at atempo 1.08 Mirza / 1.06 Lik made the film 31.40 → 31.05 s (shorter than edge). Owner verdict pending.
- 2026-12-17 anketa v6: 1 call, 67 characters, 0 retries. Sara `[warm, firm] Napiši frizer u komentar i šaljemo ti Čeiro besplatno!` = "Napiši" right by medium + large-v3 (v5's `[energetic, friendly]` gave "Natiši"), no pause before "i". Adding a line at the END moves the whole film's master gain: replay it with `mixGains` (config.js). Owner verdict pending.
- 2026-12-17 anketa v5: 10 calls, 812 characters, 1 retry call (2 short lines). One call per character; pauses 0.26-0.5 s, clean to cut. (1) Sara's untagged `Odmah odgovoriš?` / `Uvijek se javiš?` fell in pitch = statements; `[curious, surprised] …?!` fixed "javiš" (f0 157 → 390 Hz at the end) and gave "odgovoriš" a higher peak. (2) Sara `[energetic, friendly] Napiši frizer u komentar!` heard "Natiši" by medium + large-v3: reused the end of dvanaest-recenzija `nar-b` (same voice, settings, text; word-exact). (3) A whispered last syllable ("odgovori") was heard "odgovorim" on the MIX only, because the music sat on it: +7 dB on the last syllable (`fadeUnder` with a positive db) fixed it. (4) This API key cannot read the remaining quota (401, no user_read); `/v1/usage/character-stats?metric=credits` shows only what was used. Owner verdict pending.
- 2026-12-17 dvanaest-recenzija v11: 7 calls, 1041 characters, 0 retries, no quota error (one call per character, narrator split in two; stability 0.5, speed 1.05, blank line between lines). Pauses between lines 0.17-0.5 s, all cuttable. "Guglu", "Gugl", "Gugl Maps", "Čeiru" all heard right by large-v3. `[firm] Ti.` = voiced, 0.3 s; `[alarmed, loud] Ko ti je rekao?!` (Martin) -14.6 LUFS raw, voiced to the end; `[proud, firm] … [warm, firm] …` inside one line works without a whisper. Cut single lines are misheard more than the whole call ("Majstor je vrh", "Večera sigurno"): judge on the whole call and the mix. large-v3 word times on short cut lines are up to 0.3 s off: cue words set from a spectrogram. Edge → v4: 41.0 → 43.9 s at atempo 1.15 narrator / 1.1-1.14 others. Owner verdict pending.
- 2026-12-17 ista-svadba v11: 7 calls, 810 characters, 0 retries, one call per character (stability 0.5, speed 1.05, blank line between lines). Gaps were 0.2-0.5 s, enough to cut on (Slobodan "loud" only 0.1-0.2 s: cut from a spectrogram). Davor `[sheepish, firm] Moja.` opens with 0.6 s of breath: cut. "Ámare" (accent on the first a) is heard "Amare" by large-v3 (Ivan). Owner verdict pending.
- 2026-12-17 ista-svadba v10: 9 of 16 calls went through (8 Sara, 1 Martin with Adnan's 2 lines), then HTTP 401 quota_exceeded. The quota counter falls slower than characters: 108 credits for 239 characters, 47 for 103 (about 0.45 per character). Check the remaining quota BEFORE a batch. The outro take was reused from pola-sest (`ctab`, same text, same voice).
- 2026-12-17 obracun v17: 1 call, 60 characters. Owner: the v16 fix made "teermini" (accent on e). Never stretch a whole word to slow it: the stressed-sounding vowel grows too. Mark the accent in the text ("Termíni": short e, pitch peak on the i), then lengthen only the needed vowels with `obracun/tools/vowel-stretch.py` (removed 2026-12-22: `git show 151d7b6d:obracun/tools/vowel-stretch.py`) (i ×2.1 +4.5 dB, n ×1.3, last i ×1.5). Owner verdict: BAD ("weirdly focused teermini, then aplikaciju really fast"). Don't patch accents by stretching vowels; the owner made the take (v18, then a better first half in v19; used at tempo 1). For a wrong accent: reword the line or ask the owner for a take.
- 2026-12-17 pola-sest v8 (owner on v7): 2 calls, 130 characters, 0 retries. A ":" or comma before a spoken button name makes Sara stop ("klijent klikne: Obavijesti me"); written as one lowercase phrase, `[firm] Dan je pun, klijent klikne obavijesti me.`, it runs through.
- 2026-12-17 obracun v16: 1 call, 61 characters. Sara rushes the long i in "Termini" (owner). "Termiini" at speed 1.0 lengthens that vowel 0.05 → 0.09 s only; the rest came from stretching the word (tempo 0.8, joined in the gap before "idu") and a lower line tempo (1.12, not 1.25).
- 2026-12-17 obracun v14: 2 calls, 264 characters, 0 retries. Owner on v13: Slobodan (Adnan) "is changing, sometimes really hollow": separate calls with different tags at stability 0.3 gave 250–600 Hz vs 1.5–4 kHz balance from 7.9 to 17.5 dB ("Osam. Uvijek osam." worst), and quiet takes were lifted 7.8 dB. Fix: Martin, ALL lines of the character in ONE call (blank line between, a light tag per line, stability 0.5, speed 1.05), cut at the pauses: word-exact, clean 0.35 s gaps. Do this for any character with several short lines. Ivan's vocative "Amare" is mispronounced ("A Mare"): renamed to Mirza (vocative = same word), fine.
- 2026-12-17 pola-sest v7 (owner on v6): Sara at atempo 1.3 with pauses cut to 0.1 s = "sped up too much" on the feature line and the CTA. Those two now run at 1.1 with pauses up to 0.24 s (`tempo` + `squeeze` on the line).
- 2026-12-17 obracun v12: 22 calls, 904 characters, 2 retries (Sara narrator, Ivan Kenan, Slobodan Adnan, Luka Amar). Slobodan can't do the clipped "Ima l šta": heard "i malo / imao šta" (untagged and `[cheerful]`), and "Imal" = "Imam"; write the full "Ima li šta brate?" (word-exact, quiet at −26 LUFS raw, voiced, levelled). 4-digit amounts come back as digits: word times by hand from a spectrogram. On the mix large-v3 lost "obračun" (next line overlapped by 0.06 s) and heard "Seska" for "Sveska" (raw take fine; lowering the drawer sfx did not change it): no negative gaps on real takes. Edge → v4: 39.6 → 42.4 s at atempo 1.25 narrator / 1.18–1.2 others.
- 2026-12-17 pola-sest v6 (owner on v5): 2 calls, 46 characters. (1) Sara's "Amaru" = "pronunciation completely off", although large-v3 was word-exact: avoid the name Amar in the dative, "Pišeš Harisu." used instead. (2) Luka `[stressed, loud] Radim do osam!` = "too much emotion, angry" (median f0 258 Hz); a man turning someone down is just sorry: `[apologetic, calm] Radim do osam.` with a full stop (116 Hz, −27 LUFS raw) opens with ~0.5 s of breath, skipped with `from`.
- 2026-12-17 pola-sest v5: 33 calls, 1080 characters, 3 retries, all 3 fixed it (Sara narrator, Ivan Kenan, Martin Emir, Dominik Dino, Slobodan Faruk, Luka Amar, Boris Tarik, Jusuf the bearded man). (1) Boris `[cheerful] Može petak?` heard "Može to je tako" → untagged is word-exact. (2) Martin `[pleading] Ni pola sata?` heard "Mi pola sata" → untagged `Ni pola sata?!`. (3) Sara `[excited, firm] … stigne obavijest.` heard "odavijest" by 2 models → `[firm]`. Pattern: short questions go untagged. "Čijih šest?" (Ivan `[calm, firm]`) is fine as written by large-v3 (medium hears "Čih"). Edge → v4: 46.9 → 49.4 s at atempo 1.3 narrator / 1.2–1.24 others. On a mix of real voices the fx that fitted edge sat above the voice in 3 spots: read the per-line fx column of the build.
- 2026-12-17 platio-na-maturi v13: 23 calls, 996 characters, 2 retries. (1) Ivan `[energetic] Pošalji ovo…` heard "Pošalje" by medium + large-v3; `[firm, friendly]` = word-exact by large-v3 on the raw take. (2) Ivan `[warm, firm] Svi su se smijali.` heard "smijeli" by both; with "!" medium hears "smijali", large-v3 still "smijeli". (3) One character at two ages: Ivan +3 semitones (`asetrate=44100*1.189207,aresample=44100,atempo=0.840896`, length kept) = Kenan at 16, words still right. (4) Edge → v4 grew the film 41.7 → 46.1 s even at atempo 1.2–1.3. (5) Check the MIX, not only the takes: a laugh sfx hid a whole line (overFx −0.4 dB in levels.json); aim for ≥ 6 dB.
- 2026-12-17 oslobodio-se v6: 16 calls, 661 characters, 0 retries (Sara Ajla, Martin Tarik, Ivan Kenan; API speed 1.1, atempo 1.14–1.16). Every line word-right in large-v3 ("ni kad" is written "nikad", same sound). Worked: Sara `[shouting, angry] Prekidamo!` (−16.7 LUFS raw), `[shocked, angry] Šta, frizer?!`, `[disappointed, firm]`; Ivan `[calm, firm]`; Martin `[casual, hopeful]`. One-word lines ("Slušam.", "Raskid?") untagged at speed 1.0. Film 34.8 → 36.6 s against the edge stand-ins.
- 2026-12-17 jesi-otvoren v5: 17 calls, 663 characters, 0 retries. New to the cast: Luka "Pleasant" `olecVpv03asgm9w2Vs6l` (Edin; free preview decay ~50 ms = dry, −25.6 LUFS raw, levelled) and Boris `ORj2QX1ZOw3xbwFO9F41` (Senad, `[cheerful, loud]` −16.3 raw, carries well). Medium misheard 5 lines (m1, s1, n1, m2, cta), large-v3 had them right: not retries. Ivan `[calm, slightly smug] Ne radi nedjeljom.` opens with ~0.65 s of breath: skip with `from`. Hand word starts go in words.json as `fix: {word: s}`; editing `words` directly is overwritten by the build. "šiške", "Čeiru" fine as written.
- 2026-12-17 vjeran-frizeru v4: 24 calls, 875 characters, 3 retries, all 3 fixed it. (1) Sara `[disgusted, cold] Fuj, gadiš mi se.` = a whisper (−30 LUFS raw, 36 % voiced) although large-v3 was word-exact: "cold" whispers; `[disgusted, angry, firm] Fuj, gadiš mi se!` is voiced (−18.7). (2) Ivan `[calm, firm] Čeiro. Ja samo šišam.` was heard "ja sam ušišan" by medium + large-v3; `Ja... samo šišam.` at speed 1.0 is word-exact. (3) Martin `[sheepish, hopeful] Jel i dalje…` lost "Jel"; untagged at speed 1.0 is word-exact. Real takes made the film 33.2 → 42.2 s at atempo 1.08; 1.2–1.22 + tighter gaps = 38.0 s. Run large-v3 on the MIX too: clipper, applause and "uuu" sfx masked "Fuj", "čast", "rođendan" while the voice track alone was right.
- 2026-12-17 vrati-reket ep3-v10: 4 calls, 156 characters, 2 retries. (1) Martin can't do "Koliko dugo šišaš?" low: 4 takes in v9-v10 (worried / casual / deep) have a median f0 of 222-290 Hz, and only `[worried, loud]` voices the last "šaš". His lower takes were other lines (dolazim-27 `[casual, hopeful]` 157 Hz). Cast another voice for this line. (2) Two lines in one call do share the tone, but Ivan `[annoyed, dry] A jebem ti... Uvijek radi.` whispered the first sentence ("dry" + "..." ); `[annoyed, firm]` voiced it, with "Uvijek" starting high (291 Hz). Measure the pitch where two takes meet, not only the level.
- 2026-12-17 vrati-reket ep3-v9: 2 calls, 69 characters, 1 retry. Marko Conversational sounded "hollow, not clear" to the owner: the raw take is boomy (80–300 Hz), thin at 500–3000 Hz and band-limited at ~8 kHz; our EQ is not the cause. Recast to Martin. `[worried, firm] Koliko dugo šišaš?` whispered the last "šaš" (no harmonics, 23 dB under the peak) although large-v3 was word-exact: Whisper does not catch a swallowed syllable, look at the spectrogram. `[worried, loud] … šišaš?!` is voiced to the end, but high (f0 ~290 Hz).
- 2026-12-17 vrati-reket ep3-v8: 19 calls, 942 characters, 1 retry. (1) Ivan `[annoyed, muttering] A jebem ti.` = a whisper (noise, hardly any harmonics, −31.7 LUFS raw): avoid "muttering"; retry `[annoyed, firm] A jebem ti.` is voiced (−19.2) and gets its mutter from −1.5 dB in the build. (2) v4 whispers the last syllable of some lines ("dolazi", "skuplje", "dana"): it sits at −36…−42 dB after a short gap and looks like breath on an envelope. A `to` cut there made Whisper hear "skup". Look at a spectrogram (formants = speech) before trimming a tail, and run Whisper on the mix afterwards. (3) Ivan `[nervous] Hvala?` opens with 0.85 s of breath: skip it with `from`. (4) Davor `[calm, firm, threatening]` = voiced, −19…−22 LUFS (ep1 "[low, menacing]" was −27). (5) Marko Conversational `[worried]` −21.1 LUFS raw, fine once levelled to −19. (6) Real takes ran ~4 s longer than the edge stand-ins over a 50 s film.
- 2026-12-16 evo-me-za-pet r8 (v8): 1 call, 44 characters, 0 retries. Owner on v7: Edin (Marko "Conversational, Detached" `peXmQ…`, `[annoyed, dry]`, mixed at −5 dB) was "so muted and can't be heard properly". Recast to Martin `[annoyed, firm] Ja sam bio u pola jedanaest.` (speed 1.1): fully voiced, −17.0 LUFS raw (Marko −20.5), large-v3 word-exact (medium "jedanast!"), mixed at the same −19 LUFS as everyone. Lessons: don't push a secondary character down in the mix to make him "further away" (−5 dB on a dry detached voice reads as inaudible on a phone); Marko Detached is quiet/flat for an annoyed line, Martin + "[firm]" carries. Build gotcha: one louder line moves the sfx VREF (median line peak) and the master −14 LUFS gain for the whole film; evo build.mjs now takes `Z.vref` + `Z.mixGains` to pin them so the rest of the mix stays bit-identical.
- 2026-12-16 dolazim-27 r8 (v9): 19 calls, 774 characters, 0 retries (Ivan Kenan, Slobodan Faruk, Davor Haris, Martin Emir, Marko-Conversational Dino, Dominik narrator; chorus "Čuvaš mi termin?" = 5 real takes Slobodan/Davor/Martin/Marko/Jusuf + 3 copies pitch-shifted ±1.5–2 st with `asetrate,aresample,atempo` (length kept; Whisper still word-right) instead of 8 calls). **"Zakaže se sam." works on v4**: `[light] Zakaže se sam.` (Dominik) = large-v3 word-exact "Zakaže se sam." (medium "Zakarže": an a, not the imperative i); edge Vesna had been heard as "Zakaži/Zakazaj" in every spelling. Tag before a short first word was fine on all of: `[dry, cool] U koliko?` (heard "Ukoliko." by medium AND large-v3: the "?" came out flat, which suits the dry read), `[flat, deadpan] Kad slećeš?`, `[casual] I ja dvadeset sedmog`, and `[relaxed, shrugging] Pa, kad sletim.` (the comma after "Pa" kept it whole; the 0.47 s pause squeezed to 0.12; compare burek "Pa sad i mama" lost twice). Dominik "podsjetnik" → medium "pocjetnik", large-v3 "pocijetnik" (natural d→t assimilation before sj; not retried, needs an ear). Medium mangles Ivan "komšiluka" ("koj skonšiluka") and "Pošalji ovo frizeru" ("Posad je ovo frizer u"): large-v3 word-exact on both, not retries. "dvadeset sedmog/sedmi" → digits "27." on all four DM lines: word starts set by hand (tools/fix-words.mjs). Build gotcha: the files provider matched takes against the bubble text (`say` "27.") so cue words like "sedmog" were missing: dolazim-27 build.mjs now aligns files against `speak`. Film 33.87 → 36.03 s (+6 %) at atempo narrator 1.12 / Kenan 1.06 / Faruk 1.08 / DMs 1.1 / chorus 1.06.
- 2026-12-16 evo-me-za-pet v7: 15 calls, 590 characters, 0 retries (Slobodan Adnan, Ivan Kenan, Marko-Conversational Edin, Dominik narrator; API speed 1.1, atempo 1.12 / narrator 1.18). The v4 film came out SHORTER than the edge stand-ins (36.37 → 35.28 s): with atempo the takes are not always longer, so don't pre-pad. Whisper medium mistimes words after a closure / pause in 4 of 15 lines (a6 "bradu" 0.13 s early, n3 "stigne"/"podsjetnik" 0.15 s late, n4 "zauzeto" 0.12 s late, k1 digits "11."): set the cue words from the 3-band envelope (`fix` + `note` in words.json). Medium heard "Evo mi je za pet" for Slobodan's "Evo me za pet" (large-v3 word-exact) and "Adnan ostigne" for "Adnanu stigne" (large-v3 right): not retries. Plain untagged short lines (Krenuo sam / Skrećem / Parkiram!) came out 0.6–0.8 s, no drag. A 2-sentence CTA in ONE call with the "?" + per-line squeeze (maxPause 0.12) = 0.12 s pause left, no need for 2 calls.
- 2026-12-16 vrati-reket ep2-v10: 1 call, 67 characters, 0 retries. **Dominik reads "raja" as "rađa" even with a comma ("Raja, iz…") or mid-sentence ("A raja iz…")**: the owner still heard "radja" on the v9 retry that the spectrogram called clean. Don't fight a word the voice mispronounces: reword around it (here "Ljudi iz komentara su ostavili bakšiš."). Whisper medium word-exact on the first take; "26" written as digits again → word times set by hand from the envelope + a >3.5 kHz sibilant band (Whisper also put "maraka" 0.23 s early).
- 2026-12-16 vrati-reket ep2-v9: 4 calls, 227 characters, 1 retry. (1) **A sentence-initial "Raja" comes out "Rađa"** on Dominik: the v1 take AND `[warm] Raja, iz komentara …` (the comma did not help) both show a d-closure (dark gap + broadband release, 3-band envelope: hi band drops to −20 dB then a burst) before the j; the retry `[warm] A raja iz komentara …` (lowercase, mid-sentence, as ep1 "Pozvo si raju") has a smooth j glide, no closure. Whisper (medium AND large-v3) writes "rađa" for all three takes, so it can't judge this: zoomed spectrogram (`showspectrumpic` 0–8 kHz on the first 0.7 s) settles it. (2) **Deeper 3rd guy = Jusuf `mP6GNwIkel9neaN9zZIg`** (hr, middle-aged, "Calm, Narrative"): previews measured with a free autocorrelation f0 (account previews via /v1/voices/<id> preview_url): Jusuf median 104 Hz / p10 81 vs Martin 116 / 106 (Davor 103 is cast; Bosanac 154, Boris 152 higher). `[calm, deep, mocking, dismissive] Petsto? Vraćaš sedamsto.` (speed 1.1) = word-exact (large-v3 "500 vraćaš 700."), voiced, falls to ~80 Hz with creak on "sedamsto", −24.0 LUFS raw; a 0.38 s pause after "Petsto?" (squeezed) and a short breathy puff after the last word (cut with `to`). "Petsto?" still rises 108→175 Hz (the "?"). (3) Ivan `[disappointed, resigned] Investiitori...` at API speed 1.0 = no leading sigh (r8's `[disappointed]` gave 0.35 s), f0 falls 144 → 80 Hz across the word, 1.30 s in the film (r8 0.94); Whisper writes it "Investitori..." (the doubled i is read as a long i, not two vowels).
- 2026-12-16 vrati-reket ep2-v8: 7 calls, 371 characters, 0 retries. Martin `[firm, confident, deep] Petsto?! Vraćaš sedamsto!` (speed 1.0) = fully voiced (clear harmonics on every vowel, −20.3 LUFS raw) where v1 `[low, menacing]` was a whisper (noise only, −25.1): avoid "low/menacing/quiet" on Martin when he must sound strong; a spectrogram (`showspectrumpic`, 0–4 kHz) settles "is it whispering" in one look. Ivan `[disappointed] Investitori.` opened with a 0.35 s unvoiced sigh before the word: skipped in the build with `from` (raw s), no retry. Ivan `[deadpan, firm] Druže nije ti ovo getea.` = "getea" heard by large-v3 (medium writes "GTA!"). Slobodan `[suspicious, annoyed] Gdje si…` kept "Gdje" (a tag before a 1-syllable first word was fine here). Whisper stretched "500" over the following pause (Martin): fix the next word's start from the envelope.
- 2026-12-16 vrati-reket ep2-v1: 13 calls, 687 characters, 0 retries. Whisper medium writes numbers as digits ("500", "26", "10", "7"): the picker can't map them onto spelled words and mis-times the words around them (e2n4 put "Dvadeset" on the tail of "bakšiš"); check every line with a number and set a `fix` + `note` in words.json from the envelope. Medium also heard Martin's "Petsto" as "Pecdo": large-v3 heard it right, not a retry. Adnan (`FXFcxnjikw0naYO1PPrU`, young, casual hr) works for a short cheeky client line.
- 2026-12-15 vrati-reket ep1-v12: Dominik "[firm] Moraš vratiti dug." = word-exact (Whisper medium) in one take, −17.8 LUFS raw, 1.84 s, no lead-in noise: "[firm]" on a 2-syllable first word is safe (unlike a tag before a short plosive). After any `tools/v7-pick.mjs` run, diff words.json: it rebuilds every line from the raw Whisper JSON and silently dropped a hand fix made in words.json (r10 h3); the picker now keeps entries that carry a `note`.
- 2026-12-15 vrati-reket ep1-v10: to cut a line mid-word, voice the WHOLE sentence and cut it in the build (`to` in raw-take seconds + a 50 ms `fade`), not a truncated text: Slobodan "[furious, finally letting it out] Ma nosi se u tri pičke materine!" = word-exact (Whisper medium), −17.8 LUFS raw, 2.96 s, and the two-part tag was NOT read aloud. Find the cut from a 3-band envelope (all / >3 kHz / <1 kHz, 10 ms): the "č" shows as a hi-only band (1.68–1.76) after the "i" vowel, the k as a dip. Whisper put "pičke" on the tail of "tri" (1.32; the p-burst after a 0.13 s closure was at 1.51) and stretched it over "materine": fix start/end by hand, or the build's [from,to] word window drops the word. Whisper on the cut clip heard "piti" = the word implied, not said.
- 2026-12-15 vrati-reket ep1-v9: a swear line is fine on v4: Slobodan "[angry, annoyed] Ma nosi se u pičku materinu!" came back word-exact (Whisper medium), −19.0 LUFS raw, 2.64 s. The k-closure inside "pičku" is a 0.14 s silence under −40 dB: the build's default squeeze (maxPause 0.08) would shorten it mid-word, so the line gets a looser squeeze (maxPause 0.2).
- 2026-12-15 vrati-reket ep1-v9: Dominik "[dry, embarrassed] Ahh, nećemo to." = word-exact (Whisper "Ah, nećemo to."), but quiet (−29.4 LUFS raw) and the "Ahh" is a long breathy sigh (~0.65 s) with no real pause after it; Whisper put "nećemo" 0.2 s early (into the sigh tail): boundary fixed by hand from the envelope (raw/nt.json). "embarrassed" gives a sighed interjection, not a quick one.
- 2026-12-15 vrati-reket ep1-v8: Davor "[shouting, angry, military drill sergeant] Četrnaest dana, pet hiljada maraka!" (speed 1.0) = a real barked shout in one take: raw −17.3 LUFS (v7 "[low, menacing]" was −27.2), 2.72 s (v7 3.20), only a 0.23 s pause at the comma. Whisper medium AND large-v3 write the numbers as digits ("14 dana, 5000 maraka!"): words right, but the build can't map digits onto 5 script words, so the word times were cut from the signal envelope by hand (raw/b1-v8.json; Whisper's in b1-v8.whisper.json). Expect this on any number line.
- 2026-12-15 vrati-reket ep1-v8: "za petaka" was stressed like "petak" (Friday) by Dominik (owner). "za pet maraka" heard word-exact by Whisper medium. Use "pet maraka" / "5 KM", not "petaka", on v4.
- 2026-12-15 vrati-reket ep1-v7: Dominik "[disappointed] Sad moraš vratit te pare …" lost "Sad" (heard "Moraš …" by Whisper medium, large-v3, parakeet). Fixed by moving the tag to the beat it belongs to: "Sad moraš vratit te pare, [disappointed] a jedino što malo znaš je da šišaš." (no tag in front of a short first word; the mid-line tag gave only a 0.35 s pause, squeezed). Same lesson as burek "Pa sad i mama".
- 2026-12-15 vrati-reket ep1-v7: Slobodan "[confused] Jel to bilo sa strane?" swallowed the "l" of "bilo" ("bio" / "bi ovo" / "bio vas a" by 3 engines). Fixed with "[confused] Jel to bilo... sa strane?" (the "..." hesitation keeps "bilo" whole; squeezed to 0.06 s).
- 2026-12-15 vrati-reket ep1-v7: OK as written: Davor "[low, menacing]" / "[threatening]" at speed 1.0 (slow, heavy; "Vrati ćeš" = ASR spelling), Ivan "[terrified] A ako ne vratim?" ("Aako"), "[nervous] Klijenti mama." (no comma), Sara "[worried] Tarik, ko su …", Dominik "[amused] Posudio …" (medium heard "Osudio"; large-v3 + parakeet heard "Posudio": not a fix target), "[wry] Pozvo si raju …" (Whisper answered in Cyrillic, words right), "šišaj zgradu" heard "šiša iz gradu" (as with edge).
- 2026-12-15 vrati-reket ep1-v7: v4 takes are ~20–30 % longer than the squeezed edge stand-ins, and have almost no dead air to squeeze; a film re-voiced from edge grows (39.0 → 43.8 s here even with atempo 1.18 narrator / 1.12 others on API speed 1.1). Expect it when estimating length.
- 2026-12-15 burek r5: Ivan "[annoyed] Pa sad i mama." AND the retry "[annoyed] Pa sad i mama!" both lost "Pa": the line opens with ~0.4 s of breathy noise, then "sad i mama" (heard "Sadim mama" / "Sad i mama" by Whisper medium, large-v3, parakeet). Not fixed (one retry used). Next time: no tag on a line whose first word is a short plosive, or lead in with a word the line can lose ("E pa sad i mama").
- 2026-12-15 burek r5: Sara "[warm] Sine jesi jeo?" heard "Sina …" by 3 engines; fixed with "[warm, curious] Sine, jesi jeo?" (a comma after a vocative that opens the line keeps its final vowel; squeeze removes the pause).
- 2026-12-15 burek r5: Ivan "[confident] … zakazuju sami u Čeiru." heard "sani" by 3 engines; fixed with "[firm]" (same text). "[firm]" keeps consonants crisp on Ivan.
- 2026-12-15 burek r5: OK as written: "Čeiru" again, "došo" (heard došao/došlo: transcriber artefact), "[whispering, pleading] Nemoj brate." (heard "Ne moj brate"; quiet raw, −25 LUFS, levelled), Slobodan "[cheeky] Eh ja sam sljedeći!" ("Eh" very short, heard only by Whisper on the final mix as "Ehe"). Ivan "[energetic, cheeky] Pošalji ovo svom frizeru." heard 3 different ways (Pošal je / Pošalje / Pošadio): ambiguous, not retried.
- 2026-12-14 jesi-budan v7: "[through gritted teeth]" on Sara blurred the first consonants: "Fali mi tvoja ruka" was heard as "Fare / Vari / Pari mi tvoja ruka" by Whisper medium, Whisper large-v3 and parakeet. Fixed with plain "[angry]" (heard "Fali" by all). Avoid "gritted teeth" on a line whose first word carries the meaning.
- 2026-12-14 jesi-budan v7: "[flat, sleepy]" (speed 1.0) on Sara swallowed "ga": "Evo ga opet" heard as "Evo byo / be opet" by 3 engines. Fixed with "[flat, tired]" (heard "Evo ga opet"). "sleepy" slurs short function words; use "tired".
- 2026-12-14 jesi-budan v7: "[flat, sleepy]" also left a ~0.5 s pause at the "." in "Evo ga opet. Senad u sedam." (squeeze cut it to 0.1 s). A "." inside a v4 line = a pause; the build's squeeze handles it, but drop it if the line must run.
- 2026-12-14 jesi-budan v7: Whisper medium (--free) is too rough to judge Bosnian v4 takes alone ("No i ti" for "Ma i ti", "Pošaj ovo frizer u", "Je li imaš ti i"). Before calling a take wrong, re-check the doubtful lines with free Whisper large-v3 (`hyperframes transcribe --engine whisper --model large-v3 --language bs`) and parakeet; retry only when all of them mishear the same word. That saved 4 unneeded retries here.
- 2026-12-14 jesi-budan v7: OK as written, no problem heard by the 3 engines: "Fejd" (for fade), "Čeiru" (for Chairu), "priviđaš", "reć", "al", "Jel". Final devoicing "Senad" → "Senat" on a shout ([shouting] Ko je Senad?!) is a transcriber artefact, not a fix target.
- 2026-12-14 jesi-budan v7: a long one-word take is fine untagged: "ŠTA?!" (caps + ?!) came out 0.56 s, high-pitched (f0 ~250 Hz, p90 360) — angry, no drag.
- 2026-12-14 jesi-budan v7: two-sentence CTA split into 2 calls (question, then ask) costs no extra characters and gives a clean cut; Ivan "[energetic, cheeky]" / "[energetic]" both transcribed word-exact (large-v3).
- 2026-12-14 jaran-bez-reda v5: v4 rushes vowels Bosnians lengthen ("jaarani"). Respell or stretch, then measure the vowel.
- 2026-12-14 jaran-bez-reda v5: [excited] on an entitled character came out "too excited". Match the social emotion, not the energy.
- 2026-12-14 jaran-bez-reda v4 / tri-levata-b: a comma before a trailing "brate / ba / majstore" makes v4 pause. Drop those commas, and any comma where speech runs through.
- 2026-12-14 frizer-me-ostavio-b v6: the owner says "korišćenja". Don't respell it as "korištenja".
- 2026-12-13 telefon-otkaz: raw v4 takes sound hollow. Apply the owner's voiceEq (memory.md, Standing preferences).
- 2026-12-16 vrati-reket ep2-v10: voice Adnan `FXFcxnjikw0naYO1PPrU` sounds echoey ("like he's talking from the bathroom"). Don't use it. Before casting a new voice, download its free preview and measure the decay after phrase ends (−10 → −35 dB below peak): Adnan ~250 ms, Marko "Conversational, Detached" `peXmQaCErbfrWCM5FqjH` ~40 ms (dry, noise floor −66 dB).
- 2026-12-13 telefon-otkaz: voice Marko `ocaele7kOTNS1wQzhbSM` sounds echoey. Don't use it.
- 2026-11-29 kako-radi: "Sarah" has an English accent, and tagged one-word lines drag. Use native BCS voices and keep one-word lines plain.

## Voices in use
| Voice | ID | Sex | Used for |
|---|---|---|---|
| Ivan | `jJ1MUnCKtrOI23TlUUHc` | male | lead (Leo, Dino, Kenan, Tarik) |
| Davor | `kpx2bGcCm6NK1UJ5jxMH` | male | Zlatko, Levat 1, bad guy 1 (vrati-reket) |
| Slobodan | `adxhr4Ei7ASJ3Cz7fxwX` | male | Dino (burek), Haris (vrati-reket), Adnan (evo-me-za-pet) |
| Marko (Conversational, Detached) | `peXmQaCErbfrWCM5FqjH` | male | client 3 (vrati-reket ep2 r11), Edin (evo-me-za-pet v7 only: at −5 dB owner said "so muted, can't be heard" → recast to Martin r8); NOT the echoey Marko `ocaele7k…` |
| Martin | `CgDf4YS1Sotf0h6n2vtV` | male | Edin (evo-me-za-pet from r8, `[annoyed, firm]`), Emir (dolazim-27), Mirza (burek), the 3rd bad guy "investor" (vrati-reket ep2 v1–v8; owner r9: "not deep enough") |
| Jusuf | `mP6GNwIkel9neaN9zZIg` | male | dolazim-27 chorus voice; the 3rd bad guy (vrati-reket ep2 from v9; hr middle-aged "Calm, Narrative", deepest unused BCS male: preview f0 median 104 Hz) |
| Adnan | `FXFcxnjikw0naYO1PPrU` | male | client 3 "Platit ću ti sutra." (vrati-reket ep2) |
| Dominik | `5yVJCbHWDunWzfyT4PLW` | male | Senad (jesi-budan, burek; voice list: "young, casual, calm and friendly"), narrator (vrati-reket) |
| Boris | `ORj2QX1ZOw3xbwFO9F41` | male | Senad (jesi-otvoren), preko-puta |
| Luka (Pleasant) | `olecVpv03asgm9w2Vs6l` | male | Edin (jesi-otvoren) |
| Sara | `4vkn1E85GfXGoH86xgU7` | female | Amra (jesi-budan), Mama (burek, vrati-reket), Ajdin age 6 at +4 semitones (ubaci-malog) |
| Nina | `FXlzTee7Zx2caYKIAwBF` | female | bank clerk (ovo-niste-vi) |
| Maja | `0jvpZ98RZwx5FBOSZAc3` | female | Lejla (ovo-niste-vi) |

## Call log (film · line · voice · chars · result)
| film | line | voice | chars | result |
|---|---|---|---|---|
| jesi-budan v7 | a1 | Sara | 28 | ok (`[shocked] Šta? Ko je Senad?!`) |
| jesi-budan v7 | a2 | Sara | 46 | ok (`[suspicious] …`) |
| jesi-budan v7 | a3 | Sara | 44 | ok (`[suspicious, annoyed] …`; Whisper "Niko ne nedira koti", large-v3 "Nikome ne dirakoti": all letters there) |
| jesi-budan v7 | a4 | Sara | 43 | WRONG WORD: `[through gritted teeth]` → "Fali" heard as Fare/Vari/Pari by 3 engines |
| jesi-budan v7 | a5 | Sara | 24 | ok (`[shouting]`, loudest take, −16.8 LUFS raw) |
| jesi-budan v7 | k1 | Ivan | 41 | ok (`[sleepy, mumbling] Fejd …`, quiet, low) |
| jesi-budan v7 | aw | Sara | 5 | ok (`ŠTA?!` untagged) |
| jesi-budan v7 | k0 | Ivan | 33 | ok (`[exasperated]`) |
| jesi-budan v7 | s1 | Dominik | 42 | ok (`[innocent]`) |
| jesi-budan v7 | k2 | Ivan | 42 | ok (`[firm] … Čeiru`) |
| jesi-budan v7 | a8 | Sara | 42 | WRONG WORD: `[flat, sleepy]` → "ga" heard as byo/be by 3 engines |
| jesi-budan v7 | k3 | Ivan | 24 | ok (`[waking up]`; 0.5 s pause after "Daj", squeezed) |
| jesi-budan v7 | a7 | Sara | 37 | ok (`[cold, angry]`) |
| jesi-budan v7 | k5 | Ivan | 38 | ok (`[casual, dismissive]`; large-v3 word-exact) |
| jesi-budan v7 | cta | Ivan | 55 | ok (`[energetic, cheeky]`) |
| jesi-budan v7 | cta2 | Ivan | 55 | ok (`[energetic]`) |
| jesi-budan v7 | a4 retry | Sara | 27 | ok (`[angry] Fali mi tvoja ruka.`) |
| jesi-budan v7 | a8 retry | Sara | 41 | ok (`[flat, tired] Evo ga opet. Senad u sedam.`) |
| burek r5 | k01 | Ivan | 54 | ok (cut inside "taman" in the build) (`[cheerful] Devet sati topao burek prvi zalogaj i taman`) |
| burek r5 | m01 | Martin | 29 | ok (`[casual] Brate jesi slobodan?`) |
| burek r5 | k02 | Ivan | 49 | ok (`[matter-of-fact] Burek ide na policu. Pet minuta.`) |
| burek r5 | k03 | Ivan | 33 | ok (`[deadpan] U jedanaest se ohladio.`) |
| burek r5 | b01 | Slobodan | 28 | ok (`[cheeky] Eh ja sam sljedeći!`) |
| burek r5 | k04 | Ivan | 31 | ok (`[deadpan] U jedan sletila muha.`) |
| burek r5 | k05 | Ivan | 35 | ok (`[deadpan] U tri muha dovela jarana.`) |
| burek r5 | k06 | Ivan | 27 | ok (`[dramatic] U pet uđe golub.`) |
| burek r5 | k07 | Ivan | 35 | ok (`[whispering, pleading] Nemoj brate.`) |
| burek r5 | k7b | Ivan | 24 | WRONG WORD: "Pa" lost (heard "Sadim/Sad i mama", 3 engines) (`[annoyed] Pa sad i mama.`) |
| burek r5 | ma1 | Sara | 21 | WRONG WORD: "Sine" heard "Sina" (3 engines) (`[warm] Sine jesi jeo?`) |
| burek r5 | k08 | Ivan | 27 | ok (`[quick, casual] Jesam mama.`) |
| burek r5 | ma2 | Sara | 25 | ok (`[suspicious] Šta to reži?`) |
| burek r5 | k09 | Ivan | 49 | ok (`[indignant] A Senad mi u salon došo sa sendvičem.`) |
| burek r5 | k9b | Ivan | 47 | ok (`[mischievous, guilty] Vaj šta bih mu sad radio.`) |
| burek r5 | s01 | Dominik | 35 | ok (`[nervous] Brate što me tako gledaš?`) |
| burek r5 | k10 | Ivan | 46 | WRONG WORD: "sami" heard "sani" (3 engines) (`[confident] Od sutra se zakazuju sami u Čeiru.`) |
| burek r5 | k11 | Ivan | 33 | ok (`[happy] Prije telefon. Sad burek.`) |
| burek r5 | k12 | Ivan | 23 | ok (`[dismissive] Zakaži se.`) |
| burek r5 | k13 | Ivan | 45 | ok-ish ("Pošalji" heard 3 different ways; kept) (`[energetic, cheeky] Pošalji ovo svom frizeru.`) |
| burek r5 | k13b | Ivan | 58 | ok (`[energetic] A ti napiši kad je tvoj frizer zadnji put jeo?`) |
| burek r5 | k7b retry | Ivan | 24 | STILL WRONG: "Pa" lost again (`[annoyed] Pa sad i mama!`); used anyway (no 2nd retry) |
| burek r5 | ma1 retry | Sara | 31 | ok (`[warm, curious] Sine, jesi jeo?`) |
| burek r5 | k10 retry | Ivan | 41 | ok (`[firm] Od sutra se zakazuju sami u Čeiru.`) |
| vrati-reket ep1-v7 | b1 | Davor | 51 | ok (`[low, menacing] Četrnaest dana, pet hiljada maraka.`) |
| vrati-reket ep1-v7 | t1 | Ivan | 28 | ok (`[terrified] A ako ne vratim?`) |
| vrati-reket ep1-v7 | b2 | Davor | 25 | ok (`[threatening] Vratit ćeš.`) |
| vrati-reket ep1-v7 | n1 | Dominik | 47 | ok (`[amused] Posudio si pare da impresioniraš Amru.`) |
| vrati-reket ep1-v7 | n2 | Dominik | 42 | ok (`[deadpan] Otišla je s dostavljačem sušija.`) |
| vrati-reket ep1-v7 | n3 | Dominik | 75 | WRONG WORD: "Sad" lost (3 engines) (`[disappointed] Sad moraš vratit te pare a jedino što malo znaš je da šišaš.`) |
| vrati-reket ep1-v7 | n3b | Dominik | 49 | ok (`[dry] A zadnji put si šišao sebe u osmom razredu.`) |
| vrati-reket ep1-v7 | n4a | Dominik | 28 | ok (`[hopeful] Imaš dobar trimer.`) |
| vrati-reket ep1-v7 | n4b | Dominik | 38 | ok (`[hesitant] Dobro, možda malo korišten.`) |
| vrati-reket ep1-v7 | m1 | Sara | 44 | ok (`[worried] Tarik, ko su ovi ljudi pred kućom?`) |
| vrati-reket ep1-v7 | t2 | Ivan | 24 | ok (`[nervous] Klijenti mama.`) |
| vrati-reket ep1-v7 | n5 | Dominik | 39 | ok (`[wry] Pozvo si raju prvo šišanje džaba.`) |
| vrati-reket ep1-v7 | n6 | Dominik | 31 | ok (`[deadpan] Došao samo jedan lik.`) |
| vrati-reket ep1-v7 | h1 | Slobodan | 29 | ok (`[casual] Samo malo sa strane.`) |
| vrati-reket ep1-v7 | h2 | Slobodan | 33 | WRONG WORD: "bilo" heard "bio" (3 engines) (`[confused] Jel to bilo sa strane?`) |
| vrati-reket ep1-v7 | t3 | Ivan | 27 | ok (`[nervous] Sad se tako nosi.`) |
| vrati-reket ep1-v7 | cta | Dominik | 108 | ok (`[curious, energetic] Šta ćeš uraditi? Pozajmi još za mašinice ili šišaj zgradu za petaka. Pišite u komentar.`) |
| vrati-reket ep1-v7 | n3 retry | Dominik | 76 | ok (`Sad moraš vratit te pare, [disappointed] a jedino što malo znaš je da šišaš.`) |
| vrati-reket ep1-v7 | h2 retry | Slobodan | 36 | ok (`[confused] Jel to bilo... sa strane?`) |
| vrati-reket ep1-v8 | b1 (b1-v8) | Davor | 78 | ok (`[shouting, angry, military drill sergeant] Četrnaest dana, pet hiljada maraka!`; Whisper digits "14 dana, 5000 maraka!") |
| vrati-reket ep1-v8 | cta (cta-v8) | Dominik | 112 | ok (`[curious, energetic] Šta ćeš uraditi? Pozajmi još za mašinice ili šišaj zgradu za pet maraka. Pišite u komentar.`) |
| vrati-reket ep1-v9 | h3 | Slobodan | 45 | ok (`[angry, annoyed] Ma nosi se u pičku materinu!`) |
| vrati-reket ep1-v9 | nt | Dominik | 34 | ok (`[dry, embarrassed] Ahh, nećemo to.`; Whisper "Ah,") |
| vrati-reket ep1-v10 | h3 (h3-v10) | Slobodan | 66 | ok (`[furious, finally letting it out] Ma nosi se u tri pičke materine!`; cut inside "pičke" in the build) |
| vrati-reket ep1-v12 | nd | Dominik | 25 | ok (`[firm] Moraš vratiti dug.`; Whisper word-exact) |
| vrati-reket ep1-v13 | cta (cta-v13) | Dominik | 119 | ok-ish: whole CTA in one call (`[curious, energetic] Šta ćeš uraditi? Pozajmi još za mašinice ili šišaj sve iz zgrade za pet maraka. Pišite u komentar.`); "Pišite" heard "Tišite" by medium + large-v3 on the whole take, "Pišite" by large-v3 on the tail alone; kept, no retry. Whisper split "u raditi?" so a word-count match shifted every cue by one word: merged by hand |
| vrati-reket ep2-v1 | e2n1 | Dominik | 16 | ok (`Vi ste izabrali.` untagged: short first word) |
| vrati-reket ep2-v1 | e2n2 | Dominik | 64 | ok (`[amused] Posudio si još petsto …`; medium heard "sumnjivih", large-v3 word-exact "sumnjivijih") |
| vrati-reket ep2-v1 | e2t1 | Ivan | 14 | ok (`Investitori...` untagged one-word line, 0.85 s) |
| vrati-reket ep2-v1 | e2n3 | Dominik | 79 | ok (`[dry] Prošla su tri dana. Gledao si tutorijale na Jutjubu …`: "Jutjubu" respelled, heard "YouTube-u") |
| vrati-reket ep2-v1 | e2h1 | Slobodan | 35 | ok (`[annoyed] Popravi ovo. I ne pričaj.`) |
| vrati-reket ep2-v1 | e2h2 | Slobodan | 38 | ok (`[impressed] Brate... ko te ovo naučio?`: "Brate" kept, ~0.5 s hesitation) |
| vrati-reket ep2-v1 | e2t2 | Ivan | 14 | ok (`[smug] Jutjub.` heard "Youtube.") |
| vrati-reket ep2-v1 | e2n4 | Dominik | 63 | ok (`[warm] Raja iz komentara ostavila bakšiš. Dvadeset šest maraka.`; Whisper wrote "26": word times set by hand) |
| vrati-reket ep2-v1 | e2n5 | Dominik | 53 | ok (`[upbeat] Haris je okačio frizuru i telefon nije stao.`) |
| vrati-reket ep2-v1 | e2c3 | Adnan `FXFcxnjikw0naYO1PPrU` | 28 | ok (`[casual] Platit ću ti sutra.`; first use of Adnan) |
| vrati-reket ep2-v1 | e2n6 | Dominik | 61 | ok (`[deadpan] Po deset maraka trebaš šišati pedeset ljudi dnevno.`) |
| vrati-reket ep2-v1 | e2b3 | Martin | 40 | ok (`[low, menacing] Petsto. Vraćaš sedamsto.` speed 1.0; medium "Pecdo", large-v3 "500. Vraćaš 700." = right) |
| vrati-reket ep2-v1 | e2cta | Dominik | 182 | ok (`[dry] Sumnjivi lik … [curious, energetic] Šta ćeš uraditi? Digni cijenu na dvadeset maraka ili radi od sedam do ponoći. Pišite u komentar.`, one call, 10.3 s raw) |
| vrati-reket ep2-v8 | e2n2-v8 | Dominik | 62 | ok (`[amused] Posudio si još petsto maraka od još sumnjivijeg lika.`; medium + large-v3 word-exact, "500" digits) |
| vrati-reket ep2-v8 | e2t1-v8 | Ivan | 27 | ok (`[disappointed] Investitori.`; 0.35 s sigh before the word, cut with `from`) |
| vrati-reket ep2-v8 | e2h3 | Slobodan | 57 | ok (`[confused, demanding] A sredina? Vrati mi kosu u sredini!`; large-v3 word-exact) |
| vrati-reket ep2-v8 | e2t3 | Ivan | 40 | ok (`[deadpan, firm] Druže nije ti ovo getea.`; large-v3 "getea", medium "GTA!") |
| vrati-reket ep2-v8 | e2h2-v8 | Slobodan | 41 | ok (`[suspicious, annoyed] Gdje si učio šišat?`; medium word-exact) |
| vrati-reket ep2-v8 | e2n6-v8 | Dominik | 95 | ok (`[dry] Za deset maraka trebaš šišati pedeset ljudi dnevno, a zadužio si se za još petsto maraka.`; digits; "trebaš" start fixed by hand) |
| vrati-reket ep2-v8 | e2b3-v8 | Martin | 49 | ok (`[firm, confident, deep] Petsto?! Vraćaš sedamsto!` speed 1.0; voiced, not whispering; "Petsto?!" exclaimed) |
| vrati-reket ep2-v9 | e2b3-v9 | Jusuf `mP6GNwIkel9neaN9zZIg` | 58 | ok (`[calm, deep, mocking, dismissive] Petsto? Vraćaš sedamsto.` speed 1.1; first use of Jusuf; large-v3 "500 vraćaš 700."; puff after the last word cut with `to: 2.31`) |
| vrati-reket ep2-v9 | e2t1-v9 | Ivan | 40 | ok (`[disappointed, resigned] Investiitori...` speed 1.0; no sigh; pitch falls 144→80 Hz) |
| vrati-reket ep2-v9 | e2n4-v9 | Dominik | 64 | WRONG SOUND: `[warm] Raja, iz komentara …` still "Rađa" (d-closure before the j, same as v1; Whisper "Rađa" too) |
| vrati-reket ep2-v9 | e2n4-v9 retry (e2n4-v9-r) | Dominik | 65 | ok (`[warm] A raja iz komentara ostavila bakšiš. Dvadeset šest maraka.`; no closure, smooth glide; Whisper medium + large-v3 still write "rađa" = transcriber bias; "26" digits: words set by hand) |
| vrati-reket ep2-v10 | e2n4-v10 | Dominik | 67 | ok (`[warm] Ljudi iz komentara su ostavili bakšiš. Dvadeset šest maraka.`; medium word-exact, "26" digits: bakšiš / Dvadeset / šest / maraka set by hand) |
| vrati-reket ep2-v11 | e2c3-v11 | Marko `peXmQaCErbfrWCM5FqjH` | 48 | ok (`[casual, cheeky, dismissive] Platit ću ti sutra.`; first use; Whisper medium word-exact "Platit ću ti sutra!"; tail dry: −30 → −60 dB in ~0.15 s after "sutra" vs Adnan ~0.3 s plateau; replaces Adnan, owner: echoey) |
| evo-me-za-pet v7 | a1 | Slobodan | 42 | ok (`[tired, casual] Evo me za pet minuta brate`; medium "Evo mi je za pet…", large-v3 word-exact; "brate" trails quiet ~−40 dB) |
| evo-me-za-pet v7 | k1 | Ivan | 36 | ok (`[dry, deadpan] Znači pola jedanaest.`; "11." digits, "jedanaest" set by hand) |
| evo-me-za-pet v7 | a2 | Slobodan | 10 | ok (`Krenuo sam` untagged; heard "Krenu osam" by medium + large-v3 = word split only) |
| evo-me-za-pet v7 | a3 | Slobodan | 7 | ok (`Skrećem` untagged) |
| evo-me-za-pet v7 | a4 | Slobodan | 9 | ok (`Parkiram!` untagged) |
| evo-me-za-pet v7 | a5 | Slobodan | 49 | ok (`[casual, apologetic] Sori brate malo sam zakasnio`; heard "Sorry, brate,") |
| evo-me-za-pet v7 | a6 | Slobodan | 38 | ok (`[innocent, casual] A možeš mi i bradu?`; quiet raw −25.5 LUFS; "bradu" set by hand) |
| evo-me-za-pet v7 | e1 | Marko `peXmQaCErbfrWCM5FqjH` | 42 | ok (`[annoyed, dry] Ja sam bio u pola jedanaest`; heard "jedanest" by medium + large-v3) |
| evo-me-za-pet v7 | n1 | Dominik | 34 | ok (`[wry] I tako ti ode cijela subota.`; the "I" kept) |
| evo-me-za-pet v7 | n2 | Dominik | 56 | ok (`[matter-of-fact] Sljedeće subote Kenan radi preko Čeira.`) |
| evo-me-za-pet v7 | n3 | Dominik | 65 | ok (`[matter-of-fact] Dva sata prije termina Adnanu stigne podsjetnik.`; medium "Adnan ostigne podsjetnik", large-v3 "Adnanu stigne pocijetnik"; "Dva" kept) |
| evo-me-za-pet v7 | a7 | Slobodan | 37 | ok (`[casual, smug] Ma bolje pola dvanaest`; "12." digits) |
| evo-me-za-pet v7 | n4 | Dominik | 44 | ok (`[amused] A u deset mu je mjesto već zauzeto.`; word-exact) |
| evo-me-za-pet v7 | k2 | Ivan | 54 | ok (`[calm, slight smirk] Tvojih pet minuta je moja subota.`; large-v3 word-exact; pauses squeezed −0.23 s) |
| evo-me-za-pet v7 | cta | Ivan | 67 | ok (`[energetic, cheeky] Koliko si ti najviše kasnio? Napiši u komentar.`; one call, word-exact) |
| dolazim-27 r8 | f1 | Slobodan | 63 | ok (`[relaxed, casual] Brate dolazim dvadeset sedmog čuvaj mi termin`; large-v3 "Brate, dolazim 27. Čuvaj mi termin.", digits → words by hand) |
| dolazim-27 r8 | h1 | Davor | 38 | ok (`[casual] Dolazim dvadeset sedmog brate`; "27." digits; "brate" trails off quietly) |
| dolazim-27 r8 | e1 | Martin | 44 | ok (`[casual, hopeful] Brate dvadeset sedmi čuvaj`; medium "Brate, 27. čuvaj!") |
| dolazim-27 r8 | d1 | Marko `peXmQ…` | 29 | ok (`[casual] I ja dvadeset sedmog`; medium "i ja 27.") |
| dolazim-27 r8 | k1 | Ivan | 21 | ok (`[dry, cool] U koliko?`; medium + large-v3 "Ukoliko." = flat, no question lift) |
| dolazim-27 r8 | f2 | Slobodan | 36 | ok (`[relaxed, shrugging] Pa, kad sletim.`; medium word-exact, "Pa" kept) |
| dolazim-27 r8 | k2 | Ivan | 27 | ok (`[flat, deadpan] Kad slećeš?`; medium "kad slećeš.") |
| dolazim-27 r8 | f3 | Slobodan | 36 | ok (`[casual, unbothered] Zavisi od avio.`; large-v3 word-exact) |
| dolazim-27 r8 | ch-slobodan | Slobodan | 34 | ok (`[hopeful, casual] Čuvaš mi termin?`; chorus lead) |
| dolazim-27 r8 | ch-davor | Davor | 34 | ok (same text; medium "Čuvajš", large-v3 exact) |
| dolazim-27 r8 | ch-martin | Martin | 34 | ok (same text) |
| dolazim-27 r8 | ch-markoc | Marko `peXmQ…` | 34 | ok (same text) |
| dolazim-27 r8 | ch-jusuf | Jusuf | 34 | ok (same text; the last voice = the dead stop) |
| dolazim-27 r8 | n1 | Dominik | 59 | ok (`[light, storytelling] Ovaj put Faruk ne piše. Otvori Čeiro.`; medium word-exact; 0.34 s pause at the "." squeezed) |
| dolazim-27 r8 | n1b | Dominik | 22 | ok (`[light] Zakaže se sam.`; large-v3 word-exact "Zakaže") |
| dolazim-27 r8 | n2 | Dominik | 55 | ok-ish (`[light, storytelling] A kad sleti stigne mu podsjetnik.`; "podsjetnik" heard pocjetnik/pocijetnik by medium/large-v3; kept) |
| dolazim-27 r8 | n3 | Dominik | 39 | ok (`[light, satisfied] Svi u svoje vrijeme.`; word-exact) |
| dolazim-27 r8 | k3 | Ivan | 65 | ok (`[dry, slightly smug] Iz Minhena se zakazuje isto ko iz komšiluka.`; large-v3 word-exact) |
| dolazim-27 r8 | cta | Ivan | 70 | ok (`[warm, direct] Pošalji ovo frizeru kod kojeg ne možeš uhvatiti termin.`; large-v3 word-exact) |
| evo-me-za-pet r8 | e1 (e1-v8) | Martin | 44 | ok (`[annoyed, firm] Ja sam bio u pola jedanaest.`; recast from Marko Detached ("so muted"); voiced, −17.0 LUFS raw; medium "jedanast!", large-v3 word-exact) |
| vrati-reket ep3-v8 | e3n1 | Dominik | 52 | ok; "60" digits, no pause before "I" (`Vi ste izabrali. I ostavili šezdeset maraka bakšiša.`) |
| vrati-reket ep3-v8 | e3n2 | Dominik | 56 | ok (`[dry] Radiš od sedam do ponoći. Samo što niko ne dolazi.`) |
| vrati-reket ep3-v8 | e3n3 | Dominik | 51 | ok (`Pa izneseš stolicu na trg i šišaš prvog lika džaba.`) |
| vrati-reket ep3-v8 | e3g1 | Marko Conversational | 28 | ok (`[worried] Koliko dugo šišaš?`) |
| vrati-reket ep3-v8 | e3t1 | Ivan | 20 | ok (`[deadpan] Šesti dan.`) |
| vrati-reket ep3-v8 | e3t7 | Ivan | 32 | WRONG DELIVERY: whispered, −31.7 LUFS (`[annoyed, muttering] A jebem ti.`) |
| vrati-reket ep3-v8 | e3t6 | Ivan | 22 | ok (`[deadpan] Uvijek radi.`) |
| vrati-reket ep3-v8 | e3n4 | Dominik | 53 | ok (`[excited] Otišao si viralno! Trista hiljada pregleda!`) |
| vrati-reket ep3-v8 | e3n6 | Dominik | 52 | ok; medium "poroku", large-v3 exact (`[dry] Odmah si dobio sumnjivu poruku za sponzorstvo.`) |
| vrati-reket ep3-v8 | e3t2 | Ivan | 34 | ok (`[firm] Ne mogu reklamirat prevaru.`) |
| vrati-reket ep3-v8 | e3n7 | Dominik | 39 | ok (`[dry] Sutradan te svi zovu. Cijeli dan.`) |
| vrati-reket ep3-v8 | e3k3 | Martin | 46 | ok (`[annoyed, firm] Brate, šišaš mene ili telefon?`) |
| vrati-reket ep3-v8 | e3n8 | Dominik | 114 | ok; large-v3 "stario" on the raw take, "stavio" on the mix and by medium (`[resigned] Ne može ovako. [matter-of-fact] Ubacio si aplikaciju i stavio si da je poslije devet sve duplo skuplje.`) |
| vrati-reket ep3-v8 | e3n9 | Dominik | 39 | ok (`[amused] Četiristo maraka za jedan dan.`) |
| vrati-reket ep3-v8 | e3b1 | Davor | 44 | ok (`[calm, firm, threatening] Gledali smo video.`) |
| vrati-reket ep3-v8 | e3t5 | Ivan | 16 | ok (`[nervous] Hvala?`) |
| vrati-reket ep3-v8 | e3b2 | Davor | 40 | ok (`[calm, firm, threatening] Još šest dana.`) |
| vrati-reket ep3-v8 | e3cta | Dominik | 177 | ok (`[dry] Zarađuješ četiristo na dan a treba ti više nego duplo. [curious, energetic] Šta ćeš uraditi? Reklamiraj prevaru ili šišaj dvadeset četiri sata na lajvu. Pišite u komentar.`) |
| vrati-reket ep3-v8 | e3t7 retry (e3t7-r) | Ivan | 27 | ok (`[annoyed, firm] A jebem ti.`; cut inside the b in the build) |
| vrati-reket ep3-v9 | e3g1-v9 | Martin | 34 | WRONG DELIVERY: last syllable whispered (`[worried, firm] Koliko dugo šišaš?`; large-v3 word-exact) |
| vrati-reket ep3-v9 | e3g1-v9 retry (e3g1-v9-r) | Martin | 35 | ok (`[worried, loud] Koliko dugo šišaš?!`; large-v3 word-exact; +1.5 semitones in the film = e3g1-v9-up) |
| vrati-reket ep3-v10 | e3g1-v10 | Martin | 36 | WRONG: high (267 Hz median), last syllable whispered (`[casual, relaxed] Koliko dugo šišaš?`) |
| vrati-reket ep3-v10 | e3g1-v10 retry (e3g1-v10-r) | Martin | 39 | WRONG: 235 Hz median, last syllable whispered (`[casual, firm, deep] Koliko dugo šišaš?`, speed 1.0, stability 0.5) |
| vrati-reket ep3-v10 | e3t76-v10 | Ivan | 41 | HALF: "A jebem ti" whispered, "Uvijek radi." ok and used (`[annoyed, dry] A jebem ti... Uvijek radi.`) |
| vrati-reket ep3-v10 | e3t76-v10 retry (e3t76-v10-r) | Ivan | 40 | ok, "A jeb" used; large-v3 "jeben" (`[annoyed, firm] A jebem ti. Uvijek radi.`) |
| vrati-reket ep3-v10 | e3t76-evoga | Ivan | 38 | ok, both halves used; "A jeb" breathy and ~8 dB quieter, last "ga" breathy (`[annoyed, bored] A jebem ti... evo ga.`; 154 / 138 Hz median) |
| vrati-reket ep3-v10 | e3t76-evoga retry (e3t76-evoga-r) | Ivan | 49 | NOT USED: "Evo ga" ~3 semitones above "A jeb" (`[annoyed, bored, firm] A jebem ti. Evo ga, brate.`) |
| vrati-reket ep3-v10 | e3g1-slob | Slobodan | 36 | WRONG: last syllable whispered, 173 Hz median (`[relaxed, casual] Koliko dugo šišaš?`); used joined with the retry |
| vrati-reket ep3-v10 | e3g1-slob retry (e3g1-slob-r) | Slobodan | 42 | WRONG: high, ~220 Hz median; "šaš" voiced thanks to the trailing word (`[relaxed, casual] Koliko dugo šišaš brate?`); only "šaš" used |
| vjeran-frizeru v4 | l1 | Sara | 42 | ok (`[furious, shouting] Ti nisi vjeran nikome!`) |
| vjeran-frizeru v4 | l2 | Sara | 35 | ok (`[angry] Ni meni, ni Ameli, ni Sari!`) |
| vjeran-frizeru v4 | l3 | Slobodan | 22 | ok (`[shocked] Ima i Sara?!`) |
| vjeran-frizeru v4 | l4 | Martin | 44 | ok (`[panicked, loud] Ljubavi, usred šišanja sam!`) |
| vjeran-frizeru v4 | l5 | Ivan | 24 | ok (`[calm, firm] Meni jeste.`) |
| vjeran-frizeru v4 | l6 | Sara | 7 | ok (`Molim?!`) |
| vjeran-frizeru v4 | l7 | Ivan | 58 | ok (`Pet termina. [calm, firm] Nijednom nije otišao kod drugog.`) |
| vjeran-frizeru v4 | l8 | Sara | 29 | ok (`[suspicious] A otkud ti znaš?`) |
| vjeran-frizeru v4 | l9 | Ivan | 28 | ok (`[dry, firm] Vidi se po kosi.`) |
| vjeran-frizeru v4 | l10 | Sara | 60 | ok (`Pet puta kod njega, [angry, offended] a meni ni na rođendan!`) |
| vjeran-frizeru v4 | l11 | Sara | 41 | ok (`[suspicious, curious] I šta dobije za to?`) |
| vjeran-frizeru v4 | l12 | Ivan | 37 | ok (`[calm, firm] Šesto šišanje besplatno.`) |
| vjeran-frizeru v4 | l13 | Sara | 26 | ok (`[skeptical] A ko to broji?`) |
| vjeran-frizeru v4 | l14 | Ivan | 34 | WRONG WORD ("ja sam ušišan") (`[calm, firm] Čeiro. Ja samo šišam.`) |
| vjeran-frizeru v4 | l15 | Martin | 37 | ok (`[hopeful, loud] Sa Sarom sam otkazao!`) |
| vjeran-frizeru v4 | l16 | Ivan | 37 | ok (`[deadpan, firm] Otkazani se ne broje.`) |
| vjeran-frizeru v4 | l17 | Sara | 35 | WRONG DELIVERY: whispered (`[disgusted, cold] Fuj, gadiš mi se.`) |
| vjeran-frizeru v4 | l18 | Dominik | 29 | ok (`[impressed, loud] Svaka čast!`) |
| vjeran-frizeru v4 | l19 | Martin | 42 | WRONG WORD: "Jel" lost (`[sheepish, hopeful] Jel i dalje besplatno?`) |
| vjeran-frizeru v4 | l20 | Ivan | 47 | ok (`[dry, firm] Jeste. Nju si izgubio, pečate nisi.`) |
| vjeran-frizeru v4 | cta | Ivan | 60 | ok (`[warm, direct] Pošalji ovo nekome ko je vjeran samo frizeru.`) |
| vjeran-frizeru v4 | l17-r | Sara | 42 | ok (`[disgusted, angry, firm] Fuj, gadiš mi se!`) |
| vjeran-frizeru v4 | l19-r | Martin | 22 | ok (`Jel i dalje besplatno?`) |
| vjeran-frizeru v4 | l14-r | Ivan | 37 | ok (`[calm, firm] Čeiro. Ja... samo šišam.`) |
| vjeran-frizeru v5 | l11 (l11b) | Sara | 50 | ok (`[angry, offended, shaming] I šta sad imaš od tog?!`; replaces "I šta dobije za to?", owner: too big a jump in emotion after l10; median 263 Hz vs l10 254) |
| jesi-otvoren v5 | m1 | Slobodan | 37 | ok (`[casual, hopeful] Jesi otvoren danas?`) |
| jesi-otvoren v5 | a1 | Martin | 29 | ok (`[casual, hopeful] Samo šiške.`) |
| jesi-otvoren v5 | t1 | Jusuf | 23 | ok (`[casual] Na pet minuta.`) |
| jesi-otvoren v5 | d1 | Davor | 31 | ok (`[casual, hopeful] A sutra rano?`) |
| jesi-otvoren v5 | e1 | Luka | 46 | ok (`[casual, hopeful] Jesi kući mogu doć kod tebe?`) |
| jesi-otvoren v5 | c1 | Sara | 25 | ok (`[annoyed, firm] Ugasi to.`) |
| jesi-otvoren v5 | s1 | Boris | 48 | ok (`[cheerful, loud] E Kenane! Imaš mašinicu u autu?`) |
| jesi-otvoren v5 | k1 | Ivan | 39 | ok (`[calm, firm] Nedjelja je brate odmaram.`) |
| jesi-otvoren v5 | s2 | Boris | 46 | ok (`[hopeful, persuasive] A samo malo ovdje vidiš?`) |
| jesi-otvoren v5 | n1 | Dominik | 62 | ok (`[light, storytelling] Kenan u Čeiru nedjelju stavi da ne radi.`) |
| jesi-otvoren v5 | n2 | Dominik | 58 | ok (`[light, storytelling] Klijenti vide da je danas zatvoreno.`) |
| jesi-otvoren v5 | m2 | Slobodan | 45 | ok (`[casual, satisfied] Onda ponedjeljak u devet.`) |
| jesi-otvoren v5 | a2 | Martin | 20 | ok (`[casual] Pola deset.`) |
| jesi-otvoren v5 | t2 | Jusuf | 6 | ok (`Deset.`) |
| jesi-otvoren v5 | c2 | Sara | 50 | ok (`[happy, relaxed] Kako je lijepo kad više ne zvoni.`) |
| jesi-otvoren v5 | k2 | Ivan | 40 | ok (`[calm, slightly smug] Ne radi nedjeljom.`) |
| jesi-otvoren v5 | cta | Ivan | 58 | ok (`[warm, direct] Pošalji ovo frizeru koji ne spušta telefon.`) |
| platio-na-maturi v13 | l3 | Slobodan | 34 | ok (`[confused, loud] Kakve šesnaeste?!`) |
| platio-na-maturi v13 | l1 | Slobodan | 40 | ok (`[shocked, loud] Brate, onaj nije platio!`) |
| platio-na-maturi v13 | l2 | Ivan | 48 | ok (`[calm, firm] Platio je. Dvije hiljade šesnaeste.`) |
| platio-na-maturi v13 | l6 | Ivan | 22 | ok (`[nervous] Milion puta.`) |
| platio-na-maturi v13 | l5 | Martin | 50 | ok (`[cheerful] Sredi me za maturu. Radio si ovo prije?`) |
| platio-na-maturi v13 | l4 | Ivan | 62 | ok (`[warm] Imam šesnaest godina, garažu i prvog klijenta u životu.`) |
| platio-na-maturi v13 | l8 | Martin | 8 | ok (`Večeras.`) |
| platio-na-maturi v13 | l7 | Ivan | 29 | ok (`[nervous] A kad ti je matura?`) |
| platio-na-maturi v13 | l9 | Ivan | 23 | ok (`[nervous] Imaš li kapu?`) |
| platio-na-maturi v13 | l10 | Sara | 37 | ok (`[loud, bossy] Zadnji red, skini kapu!`) |
| platio-na-maturi v13 | l11 | Ivan | 42 | ok (`[serious] Sedam dana nisam otvarao garažu.`) |
| platio-na-maturi v13 | l12 | Martin | 40 | ok (`[cheerful] Može opet? Gore ne može biti.`) |
| platio-na-maturi v13 | l13 | Ivan | 52 | MISHEARD: "smijeli" (2 models) (`[warm, firm] Svi su se smijali. Jedini on se vratio.`) |
| platio-na-maturi v13 | l14 | Ivan | 49 | ok (`[warm, proud] Na njegovoj glavi sam naučio zanat.`) |
| platio-na-maturi v13 | l15 | Slobodan | 37 | ok (`[curious] I svaki put to objašnjavaš?`) |
| platio-na-maturi v13 | l17 | Ivan | 39 | ok (`[warm] I čim krene zakazivati, piše mu.`) |
| platio-na-maturi v13 | l16 | Ivan | 67 | ok (`[confident] Od danas ne. Čeiro, posebni klijenti, Mirza, besplatno.`) |
| platio-na-maturi v13 | l18 | Martin | 44 | ok (`[pleased] Za tebe besplatno. I zaslužio sam.`) |
| platio-na-maturi v13 | l19 | Dominik | 40 | ok (`[shocked, loud] Brate, onaj nije platio!`) |
| platio-na-maturi v13 | l20 | Slobodan | 54 | ok (`[calm, firm, smug] Platio je. Dvije hiljade šesnaeste.`) |
| platio-na-maturi v13 | cta | Ivan | 61 | MISHEARD: "Pošalje" (2 models) (`[energetic] Pošalji ovo frizeru kod kojeg ideš od prvog dana.`) |
| platio-na-maturi v13 | cta retry | Ivan | 66 | ok (`[firm, friendly] Pošalji ovo frizeru kod kojeg ideš od prvog dana.`) |
| platio-na-maturi v13 | l13 retry | Ivan | 52 | ok (`[warm, firm] Svi su se smijali! Jedini on se vratio.`) |
| pola-sest v5 | l1 | Sara | 86 | ok (`[energetic, firm] Zamisli da si frizer, petak je, pun si i u pola šest ti neko otkaže.`) |
| pola-sest v5 | l2 | Dominik | 42 | ok (`[rushed, apologetic] Brate ne mogu u šest!`) |
| pola-sest v5 | l3 | Ivan | 30 | ok (`[angry, loud] Sad mi javljaš?!`) |
| pola-sest v5 | l4 | Sara | 29 | ok (`[tense, firm] Imaš pola sata.`) |
| pola-sest v5 | l5 | Sara | 12 | OWNER: "Amaru" pronounced wrong (`Pišeš Amaru.`) |
| pola-sest v5 | l6 | Luka | 31 | OWNER: too angry (`[stressed, loud] Radim do osam!`) |
| pola-sest v5 | l7 | Sara | 28 | ok (`[firm] Pišeš Mirzi, ne čita.`) |
| pola-sest v5 | l8 | Slobodan | 6 | ok (`A ja?!`) |
| pola-sest v5 | l9 | Sara | 45 | ok (`[firm] Staviš na stori. Javi se neko u devet.`) |
| pola-sest v5 | l10 | Boris | 17 | ok (`Jel još slobodno?`) |
| pola-sest v5 | l11 | Ivan | 29 | ok (`[disappointed, firm] Bilo je.`) |
| pola-sest v5 | l12 | Sara | 61 | ok (`A u srijedu si petorici rekao [disappointed] da je petak pun.`) |
| pola-sest v5 | l13a | Luka | 29 | ok (`[hopeful] Ima li šta u petak?`) |
| pola-sest v5 | l13b | Boris | 22 | MISHEARD: "Može to je tako" (`[cheerful] Može petak?`) |
| pola-sest v5 | l13c | Jusuf | 22 | ok (`[hopeful] Petak brate?`) |
| pola-sest v5 | l14 | Martin | 24 | MISHEARD: "Mi pola sata" (`[pleading] Ni pola sata?`) |
| pola-sest v5 | l15 | Ivan | 23 | ok (`[calm, firm] Ni minute.`) |
| pola-sest v5 | l16 | Sara | 42 | ok (`Sad ti trebaju, [firm] a ne znaš ni ko su.`) |
| pola-sest v5 | l17 | Ivan | 44 | ok (`[frustrated, thinking] Jedan je imao kapu...`) |
| pola-sest v5 | l18 | Sara | 43 | ok (`[warm, firm] Sa Čeirom ih ne moraš pamtiti.`) |
| pola-sest v5 | l19 | Sara | 49 | ok (`[firm] Dan je pun, klijent klikne: Obavijesti me.`) |
| pola-sest v5 | l20 | Martin | 21 | ok (`[cheerful] Nema veze!`) |
| pola-sest v5 | l21 | Sara | 37 | ok (`[firm] Petak, pola šest, neko otkaže.`) |
| pola-sest v5 | l22 | Sara | 51 | MISHEARD: "odavijest" (2 models) (`[excited, firm] Svima koji čekaju stigne obavijest.`) |
| pola-sest v5 | l23 | Sara | 49 | ok (`[excited, firm] Ko prvi zakaže, njegov je termin.`) |
| pola-sest v5 | l24 | Martin | 4 | ok (`Moj!`) |
| pola-sest v5 | l25 | Dominik | 44 | ok (`[friendly, apologetic] Brate izvini za šest!`) |
| pola-sest v5 | l26 | Ivan | 24 | ok (`[calm, firm] Čijih šest?`) |
| pola-sest v5 | l27 | Martin | 6 | ok (`Mojih.`) |
| pola-sest v5 | cta | Sara | 63 | ok (`[warm, firm] Hoćeš ovo za svoj salon? Napiši frizer u komentar.`) |
| pola-sest v5 | l13b retry | Boris | 11 | ok (`Može petak?`) |
| pola-sest v5 | l14 retry | Martin | 14 | ok (`Ni pola sata?!`) |
| pola-sest v5 | l22 retry | Sara | 42 | ok (`[firm] Svima koji čekaju stigne obavijest.`) |
| pola-sest v6 | l5b | Sara | 13 | ok (`Pišeš Harisu.`) |
| pola-sest v6 | l6b | Luka | 33 | ok, breath first (`[apologetic, calm] Radim do osam.`) |
| obracun v12 | l1 | Sara | 79 | ok (`[energetic, firm] Zamisli da imaš dva frizera na procenat i večeras je obračun.`) |
| obracun v12 | l2 | Slobodan | 16 | BAD: "Ima l" heard "i malo" / "imao" by medium + large-v3 (`Ima l šta brate?`) |
| obracun v12 | l3 | Ivan | 37 | ok (`[nervous, firm] Evo, samo da saberem.`) |
| obracun v12 | l4 | Sara | 56 | ok (`[firm, amused] Prvi put ti izađe jedno, drugi put drugo.`) |
| obracun v12 | l5 | Ivan | 46 | ok (`[confused, firm] Adnane, jel ovo tri ili osam?`) |
| obracun v12 | l6 | Slobodan | 35 | ok (`[firm, offended] Osam. Uvijek osam.`) |
| obracun v12 | l7 | Sara | 39 | ok (`[tense, firm] Treći put više ne smiješ.`) |
| obracun v12 | l8 | Luka | 33 | ok (`[calm, firm] Kod mene piše drugo.`) |
| obracun v12 | l9 | Ivan | 33 | ok (`[annoyed, firm] Dobro. Ispočetka.`) |
| obracun v12 | l10 | Slobodan | 42 | ok (`[impatient, firm] Hoćemo završit do devet?`) |
| obracun v12 | l11 | Sara | 64 | ok (`[warm, firm] U Čeiru svakom frizeru jednom postaviš udio salona.`) |
| obracun v12 | l12 | Sara | 60 | ok (`[warm, firm] Termini idu kroz aplikaciju, a ona računa sama.`) |
| obracun v12 | l13 | Sara | 13 | ok (`Kraj mjeseca.`) |
| obracun v12 | l14 | Slobodan | 27 | BAD: "Ima l" heard "i malo" / "imao" by medium + large-v3 (`[cheerful] Ima l šta brate?`) |
| obracun v12 | l15 | Ivan | 59 | ok (`[confident, firm] Adnane, tebi hiljadu četiristo četrdeset.`) |
| obracun v12 | l17 | Ivan | 43 | ok (`[confident, firm] Amare, hiljadu i dvjesto.`) |
| obracun v12 | l16 | Slobodan | 36 | ok (`[surprised, firm] Toliko i kod mene.`) |
| obracun v12 | l19 | Slobodan | 21 | ok (`[excited] Evo krećem!`) |
| obracun v12 | l20 | Ivan | 56 | ok (`[relaxed, firm] Obračun je gotov. Sveska može u penziju.`) |
| obracun v12 | cta | Sara | 77 | ok (`[warm, firm] Nemoj više trošiti vrijeme na obračun. Napiši frizer u komentar.`) |
| obracun v12 | l2 retry | Slobodan | 15 | BAD, not used (`Imal šta brate?`, heard "Imam šta") |
| obracun v12 | l14 retry | Slobodan | 17 | ok, used for l2 AND l14 (`Ima li šta brate?`) |
| obracun v14 | adnan-all (l2, l6, l10, l14, l16, l19) | Martin | 221 | ok (6 lines in one call) |
| obracun v14 | l17 | Ivan | 43 | ok (`[confident, firm] Mirza, hiljadu i dvjesto.`) |
| obracun v16 | l12 | Sara | 61 | ok (`[warm, firm] Termiini idu kroz aplikaciju, a ona računa sama.`) |
| pola-sest v8 | l19b | Sara | 48 | ok (`[firm] Dan je pun, klijent klikne obavijesti me.`) |
| pola-sest v8 | ctab | Sara | 82 | ok (`[warm, firm] Hoćeš ovo u svoj salon? Napiši frizer u komentar i dobiješ besplatno.`) |
| obracun v17 | l12 | Sara | 60 | ok (`[warm, calm] Termíni idu kroz aplikaciju, a ona računa sama.`) |
| ista-svadba v10 | n1 | Sara | 87 | sent (`[energetic, firm] Zamisli da imaš tri frizera i sva trojica traže slobodno istu subotu.`) |
| ista-svadba v10 | n7 | Sara | 46 | sent (`[firm, amused] I svaki kaže da je tražio prvi.`) |
| ista-svadba v10 | n11 | Sara | 35 | sent (`[firm] A ti to nisi nigdje zapisao.`) |
| ista-svadba v10 | n13 | Sara | 37 | sent (`[firm] Dođe subota. Dogovorili su se.`) |
| ista-svadba v10 | n18 | Sara | 55 | sent (`[warm, firm] Sa Čeirom slobodan dan traže u aplikaciji.`) |
| ista-svadba v10 | n19 | Sara | 70 | sent (`[firm] Ti vidiš sva tri zahtjeva. Ko je tražio prvi, prvi je na listi.`) |
| ista-svadba v10 | n23 | Sara | 58 | sent (`[firm] A kod njih dvojice tu subotu niko ne može zakazati.`) |
| ista-svadba v10 | n24 | Sara | 26 | sent (`[firm] Subota, deset sati.`) |
| ista-svadba v10 | adnan-all (d2, d9) | Martin | 59 | sent (`[cheerful, firm] Svadba. / [offended, firm] Ja sam ti pisao!`) |
| ista-svadba v11 | kenan-all | Ivan | 271 | ok (`[confused, firm] Čija svadba? / [offended, firm] A mene kad si mislio zvati? / [annoyed, firm] Dogovorite se. / [surprised, firm] Svi u deset? / [calm, firm] Faruk može. Adnan može. Ámare, ti radiš. / [calm, firm] Zadnji si tražio. / [disappointed, firm] A mene niko nije zvao.`) |
| ista-svadba v11 | amar-all | Luka | 164 | ok (`[casual, firm] Svadba. / [offended, firm] Rekao sam ti na stepenicama! / [offended, firm] Što baš ja?! / [friendly, firm] Sjedi, brate. / [calm, firm] Neko mora raditi.`) |
| ista-svadba v11 | faruk-all | Slobodan | 100 | ok (`[excited, loud] Svadba, brate! / [offended, loud] Ja još u oktobru! / [triumphant, loud] Jesam rekao?!`) |
| ista-svadba v11 | haris-all | Davor | 62 | ok (`[sheepish, firm] Moja. / [sheepish, firm] Pa, neko mora raditi.`) |
| ista-svadba v11 | tarik-all | Boris | 109 | ok (`[cheerful, firm] Ja sam kod Amara u deset. / [confused, firm] Svi. / [cheerful, firm] Ja sam kod Amara u deset.`) |
| ista-svadba v11 | dino-all | Dominik | 52 | ok (`[casual, firm] Ja kod Adnana. / [confused, firm] Svi.`) |
| ista-svadba v11 | mirza-all | Jusuf | 52 | ok (`[casual, firm] Ja kod Faruka. / [confused, firm] Svi.`) |
| dvanaest-recenzija v11 | nar-a | Sara | 227 | ok (`[warm, firm] Zamisli da si frizer deset godina a na Guglu imaš dvanaest recenzija. / [warm, firm] A iz stolice svi kažu isto. / [amused, firm] Večeras se niko ne sjeti. / [warm, firm] A ko je nov u gradu to ne čuje. On gleda Gugl.`) |
| dvanaest-recenzija v11 | nar-b | Sara | 282 | ok (`[warm, firm] U Čeiru jednom dodaš link na Gugl Maps. / [warm, firm] Par sati nakon šišanja klijentu stigne pitanje. / [warm, firm] Svako bira sam. / [warm, firm] Isto što ti kaže u stolici. Samo sad čuju i drugi. / [energetic, friendly] Hoćeš to za svoj salon? Napiši frizer u komentar.`) |
| dvanaest-recenzija v11 | mirza-all | Martin | 245 | ok (`[surprised, firm] Samo dvanaest?! / [proud, firm] Top si brate! [warm, firm] Nikom ne govorim za tebe. / [casual, firm] Hoću, večeras! / [casual, firm] Ista dva dugmeta. / [casual, firm] Ja ću na Gugl. Top si brate! / [alarmed, loud] Ko ti je rekao?!`) |
| dvanaest-recenzija v11 | kenan-all | Ivan | 47 | ok (`[calm, firm] Ostavi mi to na Guglu. / [firm] Ti.`) |
| dvanaest-recenzija v11 | dino-all | Dominik | 104 | ok (`[cheerful, firm] Ludilo brate! / I tebi stiglo? / [cheerful, firm] Ja ću privatno. Vrh je, samo duže gore.`) |
| dvanaest-recenzija v11 | tarik-all | Boris | 66 | ok (`[cheerful, firm] Majstore, vrh! / [cheerful, firm] Večeras sigurno!`) |
| dvanaest-recenzija v11 | edin-all | Luka | 70 | ok (`[casual, firm] Dvanaest? Idem dalje. / [friendly, firm] Kažu da si top.`) |
| anketa v5 | kenan-all | Ivan | 210 | ok (`[calm, firm] Ovo je od jutros. Odgovaram do ponoći. / [calm, firm] Evo ga opet. Zove dok se ne javim. / [calm, firm] Ima. Stojećih. / Koji je to? / [calm, firm] A, on se sam upisao. / [calm, firm] Nismo se još čuli.`) |
| anketa v5 | rep-all | Sara | 283 | ok except l3, l7 (flat questions) and the CTA ("Natiši") (`[friendly, curious] Kako zakazuješ šišanje? / Odmah odgovoriš? / Kako zakazuješ? / Uvijek se javiš? / Kako zakazuješ? / Ima li mjesta? / Kako zakazuješ? / A šta kaže frizer? / Edin, petak u pet? / [friendly, firm] Frizeru, jel istu muku mučiš? / [energetic, friendly] Napiši frizer u komentar!`) |
| anketa v5 | edin-all | Davor | 73 | ok (`[calm, firm] Na Čeiru. Petak, pet sati. / [calm, firm] Ništa. Zakazano je.`) |
| anketa v5 | mirza-all | Martin | 45 | ok (`[casual, firm] Samo mu pišem. Odmah odgovori.`) |
| anketa v5 | dino-all | Dominik | 42 | ok (`[casual, firm] Nazovem ga. Uvijek se javi.`) |
| anketa v5 | tarik-all | Slobodan | 48 | ok (`[relaxed, firm] Samo svratim. Uvijek ima mjesta.`) |
| anketa v5 | b1-all | Boris | 17 | ok (`Samo sam svratio.`) |
| anketa v5 | b2-all | Jusuf | 5 | ok (`I ja.`) |
| anketa v5 | b3-all | Luka | 11 | ok (`I ja brate!`) |
| anketa v5 | rep-all retry (l3, l7) | Sara | 78 | ok (`[curious, surprised] Odmah odgovoriš?! / [curious, surprised] Uvijek se javiš?!`) |
| anketa v6 | cta6 | Sara | 67 | ok (`[warm, firm] Napiši frizer u komentar i šaljemo ti Čeiro besplatno!`) |
| ubaci-malog v7 | mirza-all (l1 l4 l4b l5 l8 l10 l14 cta) | Ivan | 396 | ok; "ovo" for "ovaj" on the cut l4 only (whole take "ovaj"), cta "Napiši" right, "frizer" = "Freezer" (`[amused, firm] Zamisli da si frizer i uleti ti lik u salon. / [exasperated, shouting] Jel ovaj lik normalan?! / [angry, firm] Sad mi punac, otac i žena misle da sam gej! / [annoyed, firm] Koji je tebi brate? / [deadpan, firm] Subota je puna. / [deadpan, firm] Ubaci ga sam. / [deadpan, firm] Zamisli. / [warm, firm] Nek ti ga ubace sami preko aplikacije. Napiši frizer u komentar i dobiješ je besplatno.`) |
| ubaci-malog v7 | lik-all (l2 l6 l9 l11 l12) | Martin | 217 | ok, unsure: "Fala" heard "Hvala" (2 models), "Ajdin" heard "Ajde" by large-v3 (`[cheerful, loud] E Mirza, kad ćeš mi ubacit malog? / Što, šta je problem?! / [confused, casual] Pa, kako da ga ubacim? / [casual, focused] Ajdin... dječije... odmah poslije mene. / [happy, loud] Fala Mirza, ubacio sam ga!`) |
| ubaci-malog v7 | ajdin-all (l7) | Sara | 5 | ok raw ("Tata!"); +4 st kid shift heard "Kata!" by large-v3, "Tata!" by medium (`TATA!`, speed 1.0) |
| tier-lista v13 | kenan-all (h2 l1 l3 l7 l8 l11 l13 l14 l16 l17 l19 l21 cta) | Ivan | 680 | ok; large-v3 word-right on the mix ("Freezeru" on the raw take, "Frizeru" on the mix; "ali" for "al"; digits "20") (`[casual, dry] Eh, pazi sad ovo. Tir lista klijenata. / [dry, firm] U ef ti ide ko ne dođe, ne javi, a sutra pita jesi slobodan. / De. [deadpan] Dovede dijete bez najave. / [dry, firm] De bar plati dvojicu. / Ce. [deadpan, mocking] Samo malo skrati. / A! [calm] Kasni pet minuta al javi. / [deadpan, firm] Ti ne javiš. / Es. [calm, firm] Dođe na vrijeme, plati, šuti i ostavi recenziju. / [firm] Es šuti. / [calm, firm] Zato es ima svoju cijenu. Posebni klijenti, Mirza, minus dvadeset. / [calm, firm] Svako šesto šišanje besplatno. Ko ne dođe ne broji se. / [dry, calm] Sad si možda Be. / [warm, firm] Imaš li ti svoju listu klijenata? Napiši frizer u komentar i dobiješ aplikaciju besplatno.`) |
| tier-lista v13 | haris-all (h1 l2 l10 l12 l15 l20) | Davor | 206 | ok, word-exact (l15 cut after "sam" for the interruption; l10 −26 LUFS raw, voiced) (`[curious] Kakva su ovo slova brate? / [offended, guilty] Ovo je lično. / [sheepish, guilty] Ja sam ti pokazao jednom. / [relieved, happy] To sam ja! / [eager] Pa, to sam ja! / [hopeful, eager] A ja? Jesam li es?`) |
| tier-lista v13 | tarik-all (l5 l18) | Boris | 61 | ok; "Dje gore od F." = "De je" (spectrogram), −13.6 LUFS raw (`[indignant, loud] De je gore od ef! / [offended] A mi ostali?!`) |
| tier-lista v13 | dino-all (l6 l7b) | Dominik | 44 | ok-ish: "reko" heard "rekao" by large-v3, soft last syllable (`[dismissive] Nema šanse. / [smug] Jesam reko.`) |
| tier-lista v13 | faruk-all (l4) | Slobodan | 44 | ok, word-exact (`[casual, cheeky] Može i mali kad smo već tu?`) |
| tier-lista v13 | edin-all (l9) | Luka | 21 | ok, word-exact (`[casual] Malo. Ovako.`) |
| vrati-reket ep4-v7 | e4-narrator (e4n1 n10 n6 n7 n11 n12) | Dominik | 394 | ok except "Fali" whispered (e4n11) and the soft "-ka/-ke" (e4n7); large-v3 word-right on the raw take (digits) (`[matter-of-fact] Sedamdeset tri posto za lajv. I sto četrdeset tri marke bakšiša. / [dry] Još dva dana po četiristo. Pa lajv. / [dry] Lajv gleda četvero ljudi. Jedno ti je mama. / [deadpan] Bakšiš: jedna marka. Dvije. Pola marke. / [resigned, sad] Tri dana do roka. Fali tri i po hiljade. / [warm, firm] Sezona jedan je gotova. [curious, energetic] Šta da Tarik radi u sezoni dva? Pišite u komentar.`) |
| vrati-reket ep4-v7 | e4-tarik (e4t1 t12 t13 t11) | Ivan | 163 | ok; "Bježim!" high (~330 Hz peak) (`[determined, firm] Dvadeset četiri sata. Ne spavam. / [panicked, shouting] NEEEE, gdje ćeš?! / [excited, urgent] Bježim! / [cold, firm, menacing] Ovo im nije trebalo.`) |
| vrati-reket ep4-v7 | e4-bad1 (e4b9 b12 b11) | Davor | 105 | ok, word-exact; "Nema?" rises 105 → 198 Hz (`[calm, firm, threatening] Dobar dan. Gdje je Tarik? / Nema? / [calm, firm, threatening] Nije ti to trebalo.`) |
| vrati-reket ep4-v7 | e4-bad2 (e4b13) | Jusuf | 32 | ok, quiet creaky "si" (`[calm, deep, satisfied] A tu si.`) |
| vrati-reket ep4-v7 | e4-sara (c3, e4m3) | Sara | 44 | ok; "Nema ga" heard "Ne, maga" (crying) (`Jel to onaj s lajva? / [crying, sad] Nema ga.`) |
| vrati-reket ep4-v7 | e4-martin (e4k1, c2) | Martin | 57 | ok, word-exact (`[annoyed, firm] Ja idem. / [excited, loud] Snimaj, snimaj!`) |
| vrati-reket ep4-v7 | e4-slobodan (c1) | Slobodan | 35 | ok, word-exact on the raw take (`[mocking, amused] Ko je ovaj levat?`) |
| vrati-reket ep4-v7 | e4-boris (c4) | Boris | 36 | ok; 0.8 s laugh before "Joj" (cut) (`[laughing, amused] Joj, bruka brate!`) |
| vrati-reket ep4-v7 | e4-narrator retry (e4-narrator-r, e4n11 only) | Dominik | 52 | STILL WRONG, not used: "Fali" whispered again (`[sad, firm] Tri dana do roka. Fali tri i po hiljade.`) |
| kao-prosli-put v9 | kenan-all (l1/l22, l3-l8, l13, l15, l17, l19-l21, l24, l26, l27, cta) | Ivan | 742 | ok, except cta heard "Pošalje" (retried) (tags in the film's raw/prompts.json) |
| kao-prosli-put v9 | emir-all (l2/l23, l12, l14, l16, l18, l25, l28) | Martin | 263 | ok, word-exact on the raw take |
| kao-prosli-put v9 | cta retry (cta-r, used) | Ivan | 78 | still heard "Pošalje" by large-v3 (`[firm, friendly] Pošalji ovo frizeru kod kojeg se uvijek šišaš kao prošli put.`) |
| ovo-niste-vi v7 | tarik-all (l2, l4, l6, l7, l9, l16, l19, l22, cta) | Martin | 386 | ok, except cta heard "Pošalje" (retried) |
| ovo-niste-vi v7 | pol-all (l1, l3, l24, l25) | Jusuf | 123 | ok |
| ovo-niste-vi v7 | sal-all (l8, l10, l15, l17, l21, l23) | Sara | 199 | ok (`[flat, tired]` / `[flat, bored]`; "Istekao" heard "Iste kao") |
| ovo-niste-vi v7 | tel-all (l5) | Dominik | 29 | ok |
| ovo-niste-vi v7 | bank-all (l11) | Nina | 33 | ok (`[amused]`) |
| ovo-niste-vi v7 | rec-all (l12) | Luka | 38 | ok ("Dvaput" heard "Dva put") |
| ovo-niste-vi v7 | mat-all (l13) | Davor | 17 | ok (untagged) |
| ovo-niste-vi v7 | lej-all (l14, l18) | Maja | 57 | ok (`[deadpan, firm]`, `[firm]`) |
| ovo-niste-vi v7 | kenan-all (l20) | Ivan | 45 | ok (`[calm, confident]`) |
| ovo-niste-vi v7 | cta retry (cta-r, used up to "najgoru") | Martin | 67 | "Pošalji" borderline; "pasošu" heard "pasašu" (first take used there) |
| ovo-niste-vi v8 | cta-v8 (used whole) | Martin | 67 | ok, runs through; "pasošu" heard "pasušu" (`[firm, friendly] Pošaljii ovo nekome … u pasošu!`) |
| ovo-niste-vi v8 | placeholder "cta" | Martin | 24 | SENT BY MISTAKE, deleted (`(only as a retry: cta-r)`) |
| kenan-nije-tu v6 | haris-all | Boris | 270 | ok |
| kenan-nije-tu v6 | tv-all | Sara | 192 | ok |
| kenan-nije-tu v6 | dino-all | Dominik | 163 | ok |
| kenan-nije-tu v6 | emir-all | Martin | 140 | ok |
| kenan-nije-tu v6 | kenan-all (l16, outro) | Ivan | 90 | ok |
| kenan-nije-tu v6 | kom | Davor | 55 | ok |
| kenan-nije-tu v6 | cop | Jusuf | 48 | ok |
| kenan-nije-tu v6 | gol | Luka | 34 | ok |
| dobro-je v8 | kenan-all (l1/l25, l9, l11, l20, l22, l24, l27-l29, cta) | Ivan | 346 | ok, except cta heard "Pošalje" (used) |
| dobro-je v8 | edin-all (l2/l26, l5, l7, l10, l12, l14, l16, l19, l21, l23) | Martin | 349 | ok, word-exact |
| dobro-je v8 | treci-all (l4, l6, l8, l13, l15, l17, l18, l30) | Martin | 256 | ok, word-exact |
| dobro-je v8 | cta retry (not used) | Ivan | 66 | clear "Pošalji", but a ~0.2 s pause after it |
| vracam-se v3 | tarik-all (l2 l6 l8 l10 l15) | Martin | 168 | ok, except "Nije gotovo" heard "Mi je gotovo" |
| vracam-se v3 | tarik-all-r (l8) | Martin | 18 | retry, ok (used without "Ne...") |
| vracam-se v3 | kenan-all (l11 l12 l16 cta) | Ivan | 194 | ok |
| vracam-se v3 | lopov-all (l7 l9) | Davor | 91 | ok |
| vracam-se v3 | sara-all (l4 at +4 st, l14) | Sara | 93 | ok |
| vracam-se v3 | mama (l5) | Maja | 47 | ok |
| vracam-se v3 | gospoda (l1) | Nina | 38 | ok |
| vracam-se v3 | haris-all (l3, bench) | Slobodan | 32 | ok |
| vracam-se v3 | b2 (bench) | Boris | 14 | ok |
| vracam-se v3 | b3 (bench) | Luka | 14 | ok |
| auto-u-salonu v9 | kenan-all (l2 l2b l4 l6 l8 l12) | Ivan | 260 | ok |
| auto-u-salonu v9 | cta | Ivan | 61 | used; "Pošalje" by large-v3 |
| auto-u-salonu v9 | cta-r | Ivan | 62 | not used; still "Pošalje", plus a pause |
| auto-u-salonu v9 | emir-all (l1 l3 l10 l12b) | Luka | 168 | ok |
| auto-u-salonu v9 | tarik-all (l5 l7 l9 l11) | Martin | 173 | ok |
| samo-sekunda v8 | kenan-all (l1 l3 l14 l17 l20 l22 cta) | Ivan | 381 | ok, word-exact except "vidi šta" |
| samo-sekunda v8 | tarik-all (l2 l4 l6 l8 l10 l12 l16 l18 l24) | Martin | 314 | ok, word-exact |
| samo-sekunda v8 | haris-all (l7 l5 l19 l21) | Slobodan | 125 | ok, word-exact |
| samo-sekunda v8 | adnan-all (l9 l13a, scream, groan) | Dominik | 115 | ok |
| samo-sekunda v8 | dino-all (l11 l13b l15, scream, groan) | Davor | 180 | ok; scream and groan judged by spectrogram only |
| samo-sekunda v8 | sara-all (l23 l25) | Sara | 69 | ok, word-exact |
| auto-u-salonu v11 | l1-v11 | Luka | 47 | ok (`[casual, friendly] Brate izvini što sam kasnio.`) |
| auto-u-salonu v11 | l2-v11 | Ivan | 51 | ok (`[casual, amused] Ma ništa. Niko ne kasni kao Tarik.`) |
| auto-u-salonu v12 | cta-v12 (l13, cta) | Ivan | 132 | ok (`[exasperated, direct] …` + `[warm, direct] Klikni link u bio, tamo imaš sve.`) |
| auto-u-salonu v17 | gasp | Luka | 20 | ok (`[gasps in shock] Ah!` = a 0.35 s in-breath, a gap, then "Ah"; only the breath used) |
| kolika-je-plata v4 | edin-all (l1 l2 l3 l8 l9 l14 l16 l18 cta) | Luka | 520 | ok, word-exact |
| kolika-je-plata v4 | dino-all (l4 l11 l17) | Dominik | 107 | ok, word-exact |
| kolika-je-plata v4 | tarik-all (l5 l10) | Martin | 65 | ok, word-exact |
| kolika-je-plata v4 | faruk-all (l6) | Davor | 48 | ok, word-exact |
| kolika-je-plata v4 | kenan-all (l7 l12) | Ivan | 63 | ok, word-exact; "Kad ćeš" runs together |
| kolika-je-plata v4 | senad-all (l13 l15) | Boris | 106 | ok, word-exact; the end of "Ničiji" lifted in the cut |
| kolika-je-plata v5 | edin-b (l16 l18) | Luka | 107 | ok, word-exact |
| kolika-je-plata v6 | edin-scream (l16) | Luka | 78 | ok, 410 Hz, 2.0 s, cut at 1.75 by the slam |
| kolika-je-plata v6 | edin-cta (cta) | Luka | 117 | ok, word-exact |
| kod-zubara v4 | kenan-all (l1 l4 l6 l10 l11 l13 l18) | Ivan | 249 | ok; numb lines spelled "Fami fakažite!", "Fajro!", "Fad... mir." with `[slurred, …]`; "A! A!" came out three times (last two used); "mira" and "mir" end quiet, lifted 6-7 dB in the cut |
| kod-zubara v4 | zubar-all (l2 l3 l5 l9 l12 l15) | Martin | 243 | ok except l3: "ima l' mjesta" swallowed the l' and fell like a statement |
| kod-zubara v4 | zubar-all-r (l3) | Martin | 44 | retry, ok: "ima li" + `[curious, hopeful]` |
| kod-zubara v4 | sestra-all (l7 l14 l16 cta) | Sara | 164 | ok, word-exact |
| kod-zubara v4 | covjek-all (l8 l17) | Davor | 65 | ok, word-exact |
| nesto-sam-zaboravio v2 | tata-all (l1-l5 l7-l9 l12-l15 cta, sigh) | Dominik | 593 | ok, word-exact; `[huge sigh of relief] Aaah...` is a real breath, cut to 0.5 s |
| nesto-sam-zaboravio v2 | zena-all (l10 l11, laugh) | Sara | 101 | ok, word-exact; `[laughing warmly] Hahahaha!` used as her laugh |
| nesto-sam-zaboravio v2 | sin-all (l6 at +4 st) | Maja | 26 | ok; "tu sam" turns to "trusam" if the pause in the line is squeezed to 0.06-0.16 s, clear at 0.24 s (`keep`) |
| brojim-glave v4 | haris-all (l1-l6 l8 l12 l13b l14 l15 l17) | Luka | 548 | ok, word-exact; P and T of "Pet" lifted in the cut |
| brojim-glave v4 | emir-all (l7 l13, +4 st) | Maja | 73 | ok, word-exact |
| brojim-glave v4 | kenan-all (l10 l16) | Ivan | 62 | ok, word-exact; "-pet" lifted |
| brojim-glave v4 | sat-all (l9) | Sara | 59 | ok, word-exact |
| brojim-glave v4 | dino-all (l11) | Dominik | 27 | ok; "put" lifted |
| nesto-sam-zaboravio v5 | tata-screams (l3 l5 l8 l13) | Dominik | 187 | l5 l8 l13 ok, 394 Hz, stability 0.3 (`[screaming in terror, voice cracking] DIJETEEE!`, `[screaming, horrified] ŽENIN ROĐENDAAAN!`, `[screaming with joy, ecstatic] FRIZEEER!`); l3 `PEGLAAA!` heard Pigla / Brigla / Regla when cut out alone |
| nesto-sam-zaboravio v5 | tata-screams-r (l3) | Dominik | 32 | retry, ok: `[screaming, panicked] PEEEGLAAA!` (the first vowel written long too) = clear "e" |
| nesto-sam-zaboravio v5 | tata-cta | Dominik | 61 | ok, word-exact |
| nesto-sam-zaboravio v5 | zena-giggle | Sara | 42 | ok: `[giggling, trying to hold it in] Hihihihi!` = two runs of short "hi", the first used (0.75 s) |
| nesto-sam-zaboravio v5 | sin-boy (l6 at +3 st) | Teddy `XjGYkUkzth8BPs29fmcV` | 29 | ok, word-exact in Bosnian; `[deadpan, firm]` comes out at 195 Hz, +3 st = 232 Hz. Replaces Maja +4 (owner: "sounds like a little girl"). In the finished film |
| nesto-sam-zaboravio v7 | zena-shout (l10) | Sara | 51 | ok, word-exact on the first take: `[furious, shouting] TI NE ZNAŠ KAD MI JE ROĐENDAN?!`, stability 0.35 = a real shout, 345 Hz (calm lines 197). In the finished film |
| kod-zubara v6 | kenan-b (l6 l18) | Ivan | 58 | ok: "Nema!" `[desperate, loud]`, "Napokon... mir." `[relieved, happy]`; pause in it cut 0.28 s shorter. Replaces "A! A!" from v4: owner "badly made"; wordless "A-A!" shouts don't work, use a real word |
| kod-zubara v6 | sestra-b (cta) | Sara | 68 | ok, word-exact |
| brojim-glave v5 | emir-boy (l7; l13 not used) | Teddy | 73 | ok; the question too soft |
| brojim-glave v5 | emir-boy-r (l13 at -2 st) | Teddy | 53 | retry, ok |
| brojim-glave v5 | haris-b (l14b l14c) | Luka | 63 | ok, word-exact |
| brojim-glave v6 | haris-cta (cta) | Luka | 91 | ok, word-exact; "Frizeru, pređi na aplikaciju besplatno, klikni link u bio, tamo imaš sve." `[warm, confident]`; 0.3 s pause after "Frizeru" |
| vidio-je r2 | haris-all (l1 l3 l5b l8 l14-l18 l20) | Luka | 468 | ok, word-exact; "-ku" of "poruku" lifted in the cut |
| vidio-je r2 | faruk-all (l2 l5a l7) | Martin | 120 | ok, word-exact |
| vidio-je r2 | edin-all (l4 l6) | Dominik | 77 | ok, word-exact |
| vidio-je r2 | klijent-all (l11) | Davor | 43 | ok; Whisper puts a comma after "Što" |
| vidio-je r2 | kenan-all (l12 l19) | Ivan | 126 | ok, word-exact |
| vidio-je r3 | haris-b (all Haris lines + outro) | Slobodan | 546 | ok, except l16 and l18 (retried) |
| vidio-je r3 | faruk-b (l5a) | Martin | 41 | ok (`Jel onlajn?`) |
| vidio-je r3 | klijent-b (l11) | Davor | 50 | BAD, not used: two questions |
| vidio-je r3 | klijent-c (l11) | Davor | 51 | ok, one sentence |
| vidio-je r3 | haris-c (l16) | Slobodan | 34 | ok (`Ima, u pola sedam!`) |
| vidio-je r3 | haris-d (l18) | Slobodan | 43 | ok, word-exact at every tempo |
| vidio-je r4 | haris-e (l9 l10) | Slobodan | 96 | l10 sigh ok; l9 BAD, mumbled |
| vidio-je r4 | haris-f (l9) | Slobodan | 41 | ok, word-exact at every tempo |
| vidio-je r4 | kenan-b (l19) | Ivan | 70 | ok, word-exact |
| mali-pita-za-tebe v4 | lana-talk (l1 l2 l4 l5 l6 l9 l10 l12 l13) | Sara | 449 | ok, word-exact |
| mali-pita-za-tebe v4 | lana-shout (l3 l5b l7 l8 l11) | Sara | 187 | ok; l8 "S AMROM" smeared, replaced |
| mali-pita-za-tebe v4 | lana-amra (l8) | Sara | 41 | retry, used: the name longer, still written "sa mrom" |
| mali-pita-za-tebe v4 | kenan-all (k1-k9 o1 o2) | Ivan | 480 | ok, word-exact |
| mali-pita-za-tebe v4 | mali (b1, -2 st) | Teddy | 75 | ok, word-exact |
| mali-pita-za-tebe v5 | lana-pise (l2) | Sara | 74 | ok, word-exact |
| mali-pita-za-tebe v5 | kenan-au (ka kb) | Ivan | 82 | ok ("Au" said twice, one used) |
| mali-pita-za-tebe v5 | lana-aww (l14) | Sara | 34 | ok (said twice, the second used) |
| mali-pita-za-tebe v6 | kenan-bolan (k5) | Ivan | 54 | ok, right on the whole film |
| samo-upalim-masinicu v8 | kenan-all (l1 l4 l8 o1) | Ivan | 223 | ok, word-right |
| samo-upalim-masinicu v8 | klijent-all (l2 l3 + under the clipper) | Davor | 151 | ok, word-right |
| samo-upalim-masinicu v8 | zena-all (l5 + under the clipper) | Sara | 102 | ok, word-right |
| samo-upalim-masinicu v8 | haris-all (l6 l7) | Luka | 116 | ok, word-right |
| zgrada v5 | kenan-all (l1 l2 l3 l5 l10 l12 l15 l16 o1, NE, scream) | Ivan | 569 | ok, word-right |
| zgrada v5 | haris-all (l4 l6 l8 l13 l14 l17, scream) | Luka | 295 | ok, word-right |
| zgrada v5 | mirza-all (l7, NE, scream) | Martin | 90 | NE and scream ok; l7 ran together, not used |
| zgrada v5 | mirza-all-r (l7) | Martin | 42 | retry, ok |
| zgrada v5 | mladoz-all (l9, NE, scream) | Dominik | 101 | ok, word-right |
| zgrada v5 | zena-all (l11, NE) | Sara | 71 | ok, word-right |
| na-zvucniku v5 | haris-all (l2 l3 l4 h1) | Slobodan | 263 | ok, word-right; groan quiet |
| na-zvucniku v5 | kenan-all (k1 l5 l6 o1) | Ivan | 191 | ok, except o1 "ne" heard "me" (retried) |
| na-zvucniku v5 | kenan-o1 (o1) | Ivan | 70 | retry, ok: `NE` in capitals |
| na-zvucniku v5 | dino-all (l1 d1) | Dominik | 130 | ok, word-right |
| na-zvucniku v5 | dino-ne (n1) | Dominik | 43 | ok, a real scream |
| na-zvucniku v5 | mama-all (m1) | Maja | 63 | ok; 0.06 s added before "gaće" |
| na-zvucniku v5 | cura-all (g1 g2) | Sara | 115 | ok, word-right |
| na-zvucniku v7 | dino-ne2 (n1) | Dominik | 65 | ok: small, ashamed; 2nd and 3rd "ne" used |
| na-zvucniku v7 | kenan-sta (k1) | Ivan | 67 | ok, word-right |
