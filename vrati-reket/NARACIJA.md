# Ep1 voice (v7: every role on ElevenLabs eleven_v4; v8 re-voiced b1 (drill sergeant) + cta ("pet maraka", not "petaka"); v9 added h3 + nt (the new ending); v10 re-voiced h3 ("u tri pičke materine", cut mid-word); v12 added nd ("Moraš vratiti dug."); v13 re-voiced cta ("šišaj sve iz zgrade"); texts + tags in assets/vo-takes/raw/prompts.json)
| id | who | voice | line (tag) |
|---|---|---|---|
| b1 | Bad guy 1 | Davor `kpx2bGcCm6NK1UJ5jxMH` (speed 1.0, no atempo; v8 take b1-v8) | [shouting, angry, military drill sergeant] Četrnaest dana, pet hiljada maraka! |
| t1 | Tarik | Ivan `jJ1MUnCKtrOI23TlUUHc` | [terrified] A ako ne vratim? |
| b2 | Bad guy 1 | Davor | [threatening] Vratit ćeš. |
| n1 | Narrator (2nd person, TO Tarik) | Dominik `5yVJCbHWDunWzfyT4PLW` | [amused] Posudio si pare da impresioniraš Amru. |
| n2 | Narrator | Dominik | [deadpan] Otišla je s dostavljačem sušija. |
| n3 | Narrator | Dominik (retry) | Sad moraš vratit te pare, [disappointed] a jedino što malo znaš je da šišaš. |
| n3b | Narrator | Dominik | [dry] A zadnji put si šišao sebe u osmom razredu. |
| n4a | Narrator | Dominik | [hopeful] Imaš dobar trimer. |
| n4b | Narrator | Dominik | [hesitant] Dobro, možda malo korišten. |
| m1 | Mama | Sara `4vkn1E85GfXGoH86xgU7` | [worried] Tarik, ko su ovi ljudi pred kućom? |
| t2 | Tarik | Ivan | [nervous] Klijenti mama. |
| n5 | Narrator | Dominik | [wry] Pozvo si raju prvo šišanje džaba. |
| n6 | Narrator | Dominik | [deadpan] Došao samo jedan lik. |
| h1 | Haris | Slobodan `adxhr4Ei7ASJ3Cz7fxwX` | [casual] Samo malo sa strane. |
| h2 | Haris | Slobodan (retry) | [confused] Jel to bilo... sa strane? |
| t3 | Tarik | Ivan | [nervous] Sad se tako nosi. |
| h3 | Haris | Slobodan `adxhr4Ei7ASJ3Cz7fxwX` (v10 take h3-v10) | [furious, finally letting it out] Ma nosi se u tri pičke materine! (bubble: "Ma nosi se / u tri p***") · v10: CUT inside "pičke" (to 1.73 s in the raw take, 50 ms fade): only "…u tri pi-" is heard; the glass card swipes in on the cut (r9 fadeUnder removed) |
| nt | Narrator | Dominik | [dry, embarrassed] Ahh, nećemo to. · v10: 0.1 s after the cut (no longer over Haris) |
| nd | Narrator | Dominik | [firm] Moraš vratiti dug. · v12 (owner): the stakes before the CTA, 0.1 s after nt; the counter swaps to DUG 5.000 KM on "dug" |
| cta | Narrator | Dominik (v13 take cta-v13, whole CTA in one call; v12: 0.08 s after nd) | [curious, energetic] Šta ćeš uraditi? Pozajmi još za mašinice ili šišaj sve iz zgrade za pet maraka. Pišite u komentar. |
Build: atempo narrator 1.18, Tarik/Haris/Mama 1.12, bad guy 1 1.0; owner's voiceEq on every line; Whisper (free) + large-v3/parakeet checks are in REVIEW.md round 7 and .claude/video/elevenlabs-notes.md.
v1–v6 used edge-tts stand-ins (Goran / Srecko / Vesna / Brian): see REVIEW.md rounds 1–6 and git history.

# Ep2 voice ("Investitori", ep2-v8: ALL ElevenLabs eleven_v4 again. Owner r8: "its good, generate voices where they are missing": the 7 lines that were on edge-tts stand-ins since r2–r7 got their ElevenLabs take; `voice.map` in episodes/ep2.js is empty. The stand-ins stay on disk in assets/vo-takes/edge/ (put a line back in voice.map to hear one); the old v1 EL takes stay in assets/vo-takes/raw/<id>.mp3; texts + tags in assets/vo-takes/raw/prompts.json, picks in tools/v7-pick.mjs PICK)
| id | who | voice | line (tag / delivery) |
|---|---|---|---|
| e2n1 | Narrator | Dominik `5yVJCbHWDunWzfyT4PLW` (v1) | Vi ste izabrali. (untagged) |
| e2n2 | Narrator | Dominik (**r8 take e2n2-v8**) | [amused] Posudio si još petsto maraka od još sumnjivijeg lika. |
| e2t1 | Tarik | Ivan `jJ1MUnCKtrOI23TlUUHc` (**r9 take e2t1-v9**, API speed 1.0, no sigh so no `from`; r8 take e2t1-v8 was "proud and fast") | [disappointed, resigned] Investiitori... (bubble "…Investitori."; disappointed, pitch falling, 1.30 s on the wide) |
| e2n3 | Narrator | Dominik (v1) | [dry] Prošla su tri dana. Gledao si tutorijale na Jutjubu i nisi spavao uopšte. |
| e2h1 | Haris | Slobodan `adxhr4Ei7ASJ3Cz7fxwX` (v1) | [annoyed] Popravi ovo. I ne pričaj. |
| e2h3 | Haris | Slobodan (**r8 take e2h3**) | [confused, demanding] A sredina? Vrati mi kosu u sredini! |
| e2t3 | Tarik | Ivan (**r8 take e2t3**) | [deadpan, firm] Druže nije ti ovo getea. (bubble "Druže, nije ti ovo GTA.") |
| e2h2 | Haris | Slobodan (**r8 take e2h2-v8**) | [suspicious, annoyed] Gdje si učio šišat? |
| e2t2 | Tarik | Ivan (v1) | [smug] Jutjub. (bubble "YouTube.") |
| e2n4 | Narrator | Dominik (**r10 take e2n4-v10**; v1, e2n4-v9 `Raja, iz…` and r9 retry e2n4-v9-r `A raja…` all heard "rađa" by the owner/Whisper, so the line was reworded) | [warm] Ljudi iz komentara su ostavili bakšiš. Dvadeset šest maraka. |
| e2n5 | Narrator | Dominik (v1) | [upbeat] Haris je okačio frizuru i telefon nije stao. |
| e2c3 | Client 3 | Marko `peXmQaCErbfrWCM5FqjH` (v11; Adnan `FXFcxnjikw0naYO1PPrU` until v10, echoey) | [casual, cheeky, dismissive] Platit ću ti sutra. |
| e2n6 | Narrator | Dominik (**r8 take e2n6-v8**) | [dry] Za deset maraka trebaš šišati pedeset ljudi dnevno, a zadužio si se za još petsto maraka. |
| e2b3 | 3rd bad guy | **Jusuf `mP6GNwIkel9neaN9zZIg`** (**r9 take e2b3-v9**, speed 1.1, no pitch shift, `to: 2.6` since r12 (r9–r11 `to: 2.31` cut "sedamsto" to "sedams-"); r8 Martin take e2b3-v8 "not deep enough, surprised") | [calm, deep, mocking, dismissive] Petsto? Vraćaš sedamsto. (bubble "Petsto? / Vraćaš 700.") |
| e2cta | Narrator | Dominik (v1, one call) | [dry] Sumnjivi lik ti je udario kamatu. Ostalo ti je deset dana. [curious, energetic] Šta ćeš uraditi? Digni cijenu na dvadeset maraka ili radi od sedam do ponoći. Pišite u komentar. |
Build: atempo narrator 1.18, Tarik / Haris / client 3 1.12, 3rd guy 1.0; the owner's voiceEq on every line; level −19 LUFS per line. v1: 687 characters in 13 calls; r2–r7: 0 calls (edge stand-ins, see REVIEW.md); **r8: 371 characters in 7 calls, 0 retries** (free Whisper medium on every take, large-v3 on e2t3 + e2h3: word-exact, "getea" heard as "getea"). Hand word fixes (words.json `fix` + `note`): e2b3 (Vraćaš / sedamsto), e2n6 (trebaš), e2n2 (od / lika).
**r9 (owner notes on ep2-v8): 227 characters in 4 calls (3 lines + 1 retry on e2n4).** The 3rd guy is now Jusuf (deeper than Martin; no pitch shift). Hand word fixes: e2b3, e2n4 (words.json `note`). Old takes stay in assets/vo-takes/raw/.
**r10 (owner notes on ep2-v9): 67 characters in 1 call, 0 retries** (e2n4 reworded "Ljudi iz komentara su ostavili bakšiš. Dvadeset šest maraka."; hand word fix in words.json `note`). Old takes stay in assets/vo-takes/raw/.

# Ep3 voice ("Na trgu", ep3-v3 DRAFT: free edge-tts only, 0 ElevenLabs calls; NO ElevenLabs until the owner says "generate")
Takes: assets/vo-takes/edge/e3*.mp3, pointed at by `voice.map` in episodes/ep3.js. Five roles share two base voices, so three of them are also shifted in size (`asetrate × k` + `atempo 1/k`: pitch and formants move, length stays) to keep neighbours apart.
| Role | Lines | Edge voice | rate / pitch | size shift | build tempo |
|---|---|---|---|---|---|
| Narrator | e3n1–n4, n6–n9, e3cta | hr-HR-SreckoNeural | +0 % / +8 Hz | – | 1.18 |
| Tarik | e3t1, t2, t5, t6 (t7: see v5) | bs-BA-GoranNeural | +0 % / −6 Hz | – | 1.12 |
| The guy on the square | e3g1 | hr-HR-SreckoNeural | +8 % / −22 Hz | × 0.87 (bigger) | 1.12 |
| Client | e3k3 | hr-HR-SreckoNeural (was Goran: too close to Tarik, and "dvadeset maraka" was heard as "27") | −6 % / +6 Hz | × 1.16 (smaller, higher) | 1.12 |
| Bad guy 1 | e3b1, e3b2 | bs-BA-GoranNeural | −10 % / −22 Hz | × 0.86 (bigger, deeper) | 1.0 |
Texts = the script (ep3-SCRIPT.md). Free local Whisper large-v3: 16 of 16 lines understood (after the client retake).
**v2 (2026-12-17):** 9 new free edge takes, same settings per role: e3t6, e3n4-v2, e3n6, e3n7, e3k3, e3n8, e3n9, e3b2-v2, e3cta-v2 (`-v2` = the line id had a v1 take, which stays on disk). Unchanged: e3n1–n3, g1, t1, t2, t5, b1. Cut from the film, takes kept: e3n5, k1, t3, k2, t4. Free Whisper large-v3: 9 of 9 word-exact.
**v3 (2026-12-17):** 2 new free edge takes, same settings per role: e3n1-v3 "Vi ste izabrali. I ostavili šezdeset maraka bakšiša." and e3t2-v3 "Ne mogu reklamirat prevaru." (old takes stay on disk). Free Whisper large-v3: both correct ("60", "reklamirat'"). 0 paid calls.
**v5 (2026-12-17):** 2 new free edge takes. e3t7 "A jeb…" (Tarik): Goran −12 % / −10 Hz, tempo 1.0, take text "A jebem ti.", CUT in the build at 0.628 s (inside the b closure 0.585–0.645 s, 30 ms fade), −1.5 dB; its word times in words.json are split by hand (`note`). e3b2-v3 "Još šest dana." (bad guy 1): same settings and size shift as before, take text "Jooš šest dana." (with plain "Još" Whisper heard "Juš"). Whisper large-v3 on the final mix: both right. Old takes stay on disk. 0 paid calls.

# Ep3 voice, FINAL (ep3-v8, 2026-12-17: ALL ElevenLabs eleven_v4; replaces the edge stand-ins above, which stay on disk in assets/vo-takes/edge/)
| id | who | voice | text sent (tag / delivery) |
|---|---|---|---|
| e3n1 | Narrator | Dominik `5yVJCbHWDunWzfyT4PLW` | Vi ste izabrali. I ostavili šezdeset maraka bakšiša. |
| e3n2 | Narrator | Dominik `5yVJCbHWDunWzfyT4PLW` | [dry] Radiš od sedam do ponoći. Samo što niko ne dolazi. (the final "zi" is a whisper until raw ~4.0: do not cut earlier) |
| e3n3 | Narrator | Dominik `5yVJCbHWDunWzfyT4PLW` | Pa izneseš stolicu na trg i šišaš prvog lika džaba. |
| e3g1 | Guy on the square | Slobodan `adxhr4Ei7ASJ3Cz7fxwX` (owner: "u can use slobodan ok") | **v11: raw/e3g1-slob-join3.mp3** (tools/e3g1-join.py: the final "š" comes from take 1, so the word ends whole). v10 was raw/e3g1-slob-join-flat.mp3, cut off at the end; joined from raw/e3g1-slob `[relaxed, casual] Koliko dugo šišaš?` (last syllable whispered) + raw/e3g1-slob-r `[relaxed, casual] Koliko dugo šišaš brate?` (high, but "šaš" voiced); recipe below. (Rejected: v9 Martin e3g1-v9-up "like a woman"; v8 Marko "hollow") |
| e3t1 | Tarik | Ivan `jJ1MUnCKtrOI23TlUUHc` | [deadpan] Šesti dan. |
| e3t7 | Tarik | Ivan `jJ1MUnCKtrOI23TlUUHc` | **v10: raw/e3t76-evoga** `[annoyed, bored] A jebem ti... evo ga.`, raw 0.12-0.75, cut inside the b closure, 40 ms fade, no voiceEq. (Not used any more: e3t76-v10-r; v9: e3t7-r) |
| e3t6 | Tarik | Ivan `jJ1MUnCKtrOI23TlUUHc` | **v10: "Evo ga.", the same take raw/e3t76-evoga**, raw 1.86-2.50, tempo 1.0, "ga" lifted 10 dB. (Replaces "Uvijek radi.": e3t76-v10; v9: e3t6) |
| e3n4 | Narrator | Dominik `5yVJCbHWDunWzfyT4PLW` | [excited] Otišao si viralno! Trista hiljada pregleda! |
| e3n6 | Narrator | Dominik `5yVJCbHWDunWzfyT4PLW` | [dry] Odmah si dobio sumnjivu poruku za sponzorstvo. |
| e3t2 | Tarik | Ivan `jJ1MUnCKtrOI23TlUUHc` | [firm] Ne mogu reklamirat prevaru. |
| e3n7 | Narrator | Dominik `5yVJCbHWDunWzfyT4PLW` | [dry] Sutradan te svi zovu. Cijeli dan. |
| e3k3 | DAN 7 client | Martin `CgDf4YS1Sotf0h6n2vtV` | [annoyed, firm] Brate, šišaš mene ili telefon? |
| e3n8 | Narrator | Dominik `5yVJCbHWDunWzfyT4PLW` | [resigned] Ne može ovako. [matter-of-fact] Ubacio si aplikaciju i stavio si da je poslije devet sve duplo skuplje. (tempo 1.15) |
| e3n9 | Narrator | Dominik `5yVJCbHWDunWzfyT4PLW` | [amused] Četiristo maraka za jedan dan. |
| e3b1 | Bad guy 1 | Davor `kpx2bGcCm6NK1UJ5jxMH` (speed 1.0) | [calm, firm, threatening] Gledali smo video. |
| e3t5 | Tarik | Ivan `jJ1MUnCKtrOI23TlUUHc` | [nervous] Hvala? (breath before the word skipped, `from` 0.84) |
| e3b2 | Bad guy 1 | Davor `kpx2bGcCm6NK1UJ5jxMH` (speed 1.0) | [calm, firm, threatening] Još šest dana. (the final "a" of "dana" is a whisper until raw ~1.80: do not cut before 1.84) |
| e3cta | Narrator | Dominik `5yVJCbHWDunWzfyT4PLW` | [dry] Zarađuješ četiristo na dan a treba ti više nego duplo. [curious, energetic] Šta ćeš uraditi? Reklamiraj prevaru ili šišaj dvadeset četiri sata na lajvu. Pišite u komentar. |
Build: atempo narrator 1.18 (e3n8 1.15), Tarik / guy / client 1.12, bad guy 1 1.0; the owner's voiceEq; -19 LUFS per line. 19 calls, 942 characters, 1 retry (e3t7: the first take was whispered). `voice.map` in episodes/ep3.js is empty. Word starts set by hand (words.json `note`) on e3n1, n2, n3, n4, n6, n8, n9, t5, t7, b2, cta.
ep3-v9: + 2 calls, 69 characters (e3g1-v9 + retry). "A jeb…" keeps its take; its voiced "A" starts 0.10 s after the clippers die.
ep3-v10: + 4 calls, 156 characters (e3g1-v10 + retry, both unused; e3t76-v10 + retry, one half of each used).
ep3-v10, round 10b: + 4 calls, 165 characters (e3t76-evoga 38, used for both halves; its retry 49, unused; e3g1-slob 36 + retry 42, both unused).
ep3-v10, round 10c: 0 calls. **How e3g1-slob-join was made** (`python3 tools/e3g1-join.py`, needs praat-parselmouth + numpy): e3g1-slob 0.000-1.060 s + e3g1-slob-r 1.080-1.400 s, 30 ms equal-power crossfade inside the second "š"; the retry piece starts at -3.5 dB and glides to +2 dB over 0.10 s; 40 ms fade-out. `-join.mp3` = pitch untouched; `-join-flat.mp3` (in the film) = take 1 with pitch above 190 Hz compressed to 190 * (f / 190) ^ 0.6. To go back to the untouched pitch: PICK e3g1 in tools/v7-pick.mjs → "e3g1-slob-join" (transcribe it first).

# Ep4 voice ("Lajv", season finale, ep4-v7, 2026-12-18: ALL ElevenLabs eleven_v4; owner: "just make the voices")
ONE call per character (all of that character's lines, a blank line between lines, a light tag per line; stability 0.5, speed 1.05), raw takes in assets/vo-takes/raw/e4-<who>.mp3 (prompts in raw/prompts.json, ids `e4-*`), cut per line in the pauses by `tools/e4-cut.mjs` → assets/vo-takes/<id>.wav (`voice.ext: "wav"`, `voice.map` empty in episodes/ep4.js). The four trg crowd lines are sfx: cut, ×1.1, owner's voiceEq, −19 LUFS → assets/sfx/crowd/c1-el … c4-el.wav. The edge stand-ins of v1–v6 stay in assets/vo-takes/edge/ (episodes/ep4-v6.js points at them).
| id | who | voice | tagged text sent | take (raw s) |
|---|---|---|---|---|
| e4n1 | Narrator | Dominik `5yVJCbHWDunWzfyT4PLW` | [matter-of-fact] Sedamdeset tri posto za lajv. I sto četrdeset tri marke bakšiša. | e4-narrator 0–4.70 |
| e4n10 | Narrator | Dominik | [dry] Još dva dana po četiristo. Pa lajv. | e4-narrator 4.70–7.62 |
| e4n6 | Narrator | Dominik | [dry] Lajv gleda četvero ljudi. Jedno ti je mama. | e4-narrator 7.62–10.77 (tempo 1.12) |
| e4n7 | Narrator | Dominik | [deadpan] Bakšiš: jedna marka. Dvije. Pola marke. | e4-narrator 10.77–14.77 (tempo 1.12) |
| e4n11 | Narrator | Dominik | [resigned, sad] Tri dana do roka. Fali tri i po hiljade. | e4-narrator 14.77–18.06; "Fali" whispered → +10 dB, rest of the sentence +3 dB in the cut. Retry `[sad, firm] …` (raw/e4-narrator-r.mp3) whispered "Fali" too: not used |
| e4n12 | Narrator | Dominik | [warm, firm] Sezona jedan je gotova. [curious, energetic] Šta da Tarik radi u sezoni dva? Pišite u komentar. | e4-narrator 18.06–23.04 |
| e4t1 | Tarik | Ivan `jJ1MUnCKtrOI23TlUUHc` | [determined, firm] Dvadeset četiri sata. Ne spavam. | e4-tarik 0–2.76 |
| e4t12 | Tarik | Ivan | [panicked, shouting] NEEEE, gdje ćeš?! | e4-tarik 2.76–4.45 |
| e4t13 | Tarik | Ivan | [excited, urgent] Bježim! | e4-tarik 4.45–5.41 |
| e4t11 | Tarik | Ivan | [cold, firm, menacing] Ovo im nije trebalo. | e4-tarik 5.41–7.20 (tempo 1.1) |
| e4b9 | Bad guy 1 | Davor `kpx2bGcCm6NK1UJ5jxMH` | [calm, firm, threatening] Dobar dan. Gdje je Tarik? | e4-bad1 0–2.20 (tempo 1.0) |
| e4b12 | Bad guy 1 | Davor | Nema? (untagged) | e4-bad1 2.20–2.95 |
| e4b11 | Bad guy 1 | Davor | [calm, firm, threatening] Nije ti to trebalo. | e4-bad1 2.95–4.56 |
| e4b13 | Bad guy 2 | Jusuf `mP6GNwIkel9neaN9zZIg` | [calm, deep, satisfied] A tu si. | e4-bad2 0–1.36 (tempo 1.1; "si" +6 dB in the cut) |
| e4m3 | Mama | Sara `4vkn1E85GfXGoH86xgU7` | [crying, sad] Nema ga. | e4-sara 1.77–3.52 (tempo 1.1; opens with a crying in-breath) |
| e4k1 | Live client | Martin `CgDf4YS1Sotf0h6n2vtV` | [annoyed, firm] Ja idem. | e4-martin 0–0.98 |
| c1 | Trg crowd | Slobodan `adxhr4Ei7ASJ3Cz7fxwX` | [mocking, amused] Ko je ovaj levat? | e4-slobodan 0.03–1.50 → crowd/c1-el.wav |
| c2 | Trg crowd | Martin | [excited, loud] Snimaj, snimaj! | e4-martin 1.07–2.40 → crowd/c2-el.wav |
| c3 | Trg crowd | Sara | Jel to onaj s lajva? (untagged) | e4-sara 0.02–1.62 → crowd/c3-el.wav |
| c4 | Trg crowd | Boris `ORj2QX1ZOw3xbwFO9F41` | [laughing, amused] Joj, bruka brate! | e4-boris 1.08–2.72 (the laugh before "Joj" dropped) → crowd/c4-el.wav |
Build: atempo narrator 1.18 (e4n6 / e4n7 1.12: at 1.18 "četvero" was heard "Čecero"), Tarik / client 1.12, Tarik's eyes line / Mama / bad guy 2 1.1, bad guy 1 1.0; owner's voiceEq; −19 LUFS per line. Word starts set by hand (FIXALL in tools/e4-cut.mjs, from the 3-band envelope + spectrograms) on e4n1, n10, n6, n7, n11, n12, t1, m3. Edge stand-ins kept: crowd murmur / swell layers, laughs, Mama's sob in the strip, the fight yelp.
**9 calls, 918 characters, 1 retry (e4n11, unused); 30-day credit counter 42,556 → 42,978 (+422).**
