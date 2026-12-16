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
