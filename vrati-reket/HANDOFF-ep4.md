# Vrati reket: handoff for episode 4 (written 2026-12-17)

Read this first, then `SERIES.md` (bible + Arc), `episodes/ep3-SCRIPT.md` (the table at the top is the first draft; the **V2 → V10 CHANGES** sections below it override it, newest wins), the Ep3 rounds in `REVIEW.md` (11 rounds of owner notes), the ep3 voice table in `NARACIJA.md`, `.claude/video/memory.md` ("Never do" overrides everything) and `.claude/video/elevenlabs-notes.md`. `HANDOFF-ep2.md` holds the engine and build mechanics.

Order: owner's inputs → pitch the script as a table (who · line · picture · DUG) → owner approves → build in subagents with free voices → one render per round → build ONLY the owner's notes → ElevenLabs when he says "generate".

## Where ep3 ended
- **Final: `renders/ep3-v11.mp4`** (51.3 s, 1080×1920, 30 fps) + `ep3-v11-tg.mp4`. Owner: "we are done with this one". Nothing from ep3 is committed yet (ask first).
- **Open before ep3 is posted** (asked several times, not answered):
  1. The crowd laugh `assets/sfx/dl/laugh.mp3` is **Epidemic Sound**: the owner must have an active subscription, or it gets swapped.
  2. Ep3 shows Doplata, which ships in **app 2.0.0**: it must be live in the stores first.
- **Story as built:** "VI STE IZABRALI · B · 67 %" + 60 KM bakšiš → open 7 to midnight, nobody comes (+0 KM) → he carries the chair to the trg and cuts a random guy for free: "Koliko dugo šišaš?" / "Šesti dan." (people laugh, the guy panics) → the clippers die at half a head: "A jeb…", smack, "Evo ga." → "Otišao si viralno!" 300.000 views, comment "Idi na lajv!" → the scam DM from super_kosa_777, "KOSA ZA 3 DANA! 1.200 KM za jedan video" → "Ne mogu reklamirat prevaru." → DAN 7, the phone ruins every cut: "Brate, šišaš mene ili telefon?", 83 missed calls → he puts in Chairo and sets Doplata +100 % from 21:00 → DAN 8, +10 becomes +20: "Četiristo maraka za jedan dan." → bad guy 1: "Gledali smo video." / "…Hvala?" / "Još šest dana." → the scam DM pops up again and this time he doesn't swipe → vote.
- **Counter: DAN 8/14 · DUG 5.034 KM · 6 days left · TREBA 839 KM/DAN · PLAĆENO 12 %** (666 of 5.700).
- **Ep3 vote:** A = "Reklamiraj prevaru" (1.200 KM za jedan video) · B = "Šišaj 24 sata na lajvu" (ljudi šalju bakšiš, nema spavanja).

## What ep4 needs from the owner first
1. Which option won and its % (recap stamp).
2. The combined TikTok + IG comment count (1 comment = 1 KM bakšiš, off the debt).

## The math to plan with
- A full day = **400 KM**: 07:00–24:00, 30 min a cut, 28 × 10 + 6 × 20 (from 21:00).
- 6 days × 400 = 2.400, so at his pace he is **2.634 KM short** (minus the new tips).
- If A won: −1.200, still 1.434 short. If B won, the live has to be able to bring in about as much as the ad, or voters feel they picked the wrong option.
- For the arc (ep5 = a few hundred KM short, the comments close it), ep4 needs roughly 2.000+ KM beyond the normal 400 a day, and one setback. Show the sum on screen; no money out of nowhere.

## Starting points for the ep4 script (ideas, NOT approved)
- **If A won:** he advertises something he himself called a scam. The cost should come from that choice and be seen (comments, the people who made him viral). Haris still has the empty middle from ep2, so he is the natural person to try the spray.
- **If B won:** 24 hours of cutting in front of everyone, no sleep, tips coming in live.
- **Planted:** the 3rd guy's clippers already died once on the square. The arc has them die for good in ep4, mid-job.
- **From the arc, not used yet:** a big group job (matura / wedding). It must grow out of something shown (e.g. the viral video), not appear from nowhere.

## What the owner rejected or corrected on ep3 (don't repeat)
- **Clients or jobs out of nowhere, forced coincidences** (Amra booking the sushi guy, a wedding offer through Amra). He wants cause and effect he can see.
- **Vote options that weren't set up** (home visits), or **two versions of the same idea** (selling the bedsheet / ads on the bedsheet). Options must be truly different and shown earlier in the episode.
- **Money that solves too much** too early, and extra mini-deadlines that shrink the debt.
- **Vote subtitles that speculate** about the next episode: state what the option is, nothing more.
- **Pushy Chairo:** one casual line in the story. But whenever the app is seen it must have the **Chairo icon/logo and match the real app** (built from bsaas-app code).
- **A weak pain point:** show the problem happening to him (the phone stopping each cut), don't just say it.
- **Hard cuts inside a scene where things change by themselves** (tripod gone, cape suddenly on). One continuous move, props stay put.
- **Layering:** people standing in the doorway, someone passing over others on the stairs.
- **Effects too strong for the eye** (big electric bolts). Small and soft.
- **Crude figures** ("potatoes"), even inside a phone picture.
- **Voices:** hollow, or a man who sounds like a woman; two neighbouring lines by one character in clearly different moods (record them in ONE take); a word cut off at the end.
- He likes short swears cut off mid-word, deadpan answers and bored reactions.

## Voices
| Role | Voice | ID | Note |
|---|---|---|---|
| Narrator | Dominik | `5yVJCbHWDunWzfyT4PLW` | build tempo 1.18 |
| Tarik | Ivan | `jJ1MUnCKtrOI23TlUUHc` | 1.12; "muttering" tags come out whispered |
| Bad guy 1 | Davor | `kpx2bGcCm6NK1UJ5jxMH` | 1.0, [calm, firm, threatening] |
| 3rd guy | Jusuf | `mP6GNwIkel9neaN9zZIg` | |
| Haris (+ the guy on the trg, ep3) | Slobodan | `adxhr4Ei7ASJ3Cz7fxwX` | |
| Mama | Sara | `4vkn1E85GfXGoH86xgU7` | |
| DAN 7 client (ep3) | Martin | `CgDf4YS1Sotf0h6n2vtV` | good annoyed; high (235+ Hz) and whispery on casual lines |
Don't use: Adnan `FXFcxnjikw0naYO1PPrU`, Marko `ocaele7kOTNS1wQzhbSM` (echoey), Marko "Conversational" `peXmQaCErbfrWCM5FqjH` (hollow on ep3; he was client 3 in ep2). **We are short of clean male voices for new characters**: if ep4 needs one, let the owner pick a new voice before the final.

**ElevenLabs is OFF for ep4 until the owner says "generate".** Then one take per line, at most one retry, log every call. Check each take for pitch and whispered last syllables, not only the words: Whisper hears whispered endings as correct.

## Built for ep3, ready to reuse
- `lib/set/square.js`: the trg, with the tripod phone, the carried chair and bystanders who film and laugh.
- `lib/handphone.js`: the phone in Tarik's hand. `lib/chairo-app.js`: the real app screens (icon → launch → Popusti i nagrade → Novo pravilo). App facts: a % surcharge can be 1–100 and the day ends at 24:00.
- `lib/set/basement.js`, opt-in: wall clock (`wallExtra`), jar capacity (`jarCap`), waiting people beside the door (`roomWho`).
- `lib/hud/hud.js`, opt-in: whole-number PLAĆENO (`HUD.whole`), recap without a stamp while `recap.pct` is null.
- `tools/build.mjs`: per-line level (`db`), lines under 0.45 s. `tools/e3g1-join.py`: example of joining two takes (needs praat-parselmouth + numpy in a venv).
- Set state: sofa broken, 8th-grade photo crooked + cracked, bulb broken, BAKŠIŠ jar (86 coins' worth), clippers that cut out.

## Build and render
- `config.js → episode: "ep4"`, a new `episodes/ep4.js` modelled on `ep3.js`; `npm run build`, `npm run check` (0 errors; the `dead_stretch` warning is known). `maxLength` is 52.
- **Render loudness:** the renderer sometimes comes out ~3 dB quiet. Render, then `node tools/final.mjs <render>` to put `mix.wav` back, and make the Telegram copy with `-c:a copy` (a second encode clipped).
- Real voices run longer than the free ones: the draft should be ≤ ~47 s.
- Scrubbing backwards in the preview can show "DAN 0/14"; renders are fine.
- The owner keeps only the latest render of each episode in `renders/`.
