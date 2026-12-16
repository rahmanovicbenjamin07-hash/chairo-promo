# ElevenLabs notes: read before every call, append after

Credits are scarce (owner, 2026-12-14). Rules:
- ONE take per line. No candidate batches.
- Check with free local Whisper (`tools/transcribe.mjs --free`), not Scribe.
- At most ONE retry per line, and only when it is clearly wrong.
- Log every call below.

## Known problems → fixes (newest first)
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
| Sara | `4vkn1E85GfXGoH86xgU7` | female | Amra (jesi-budan), Mama (burek, vrati-reket) |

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
