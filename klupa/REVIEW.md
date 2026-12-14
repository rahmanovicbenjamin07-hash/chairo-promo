# Chairo — "Klupa" · review log

<!-- One section per round (STYLE.md §11): the owner's notes verbatim, what changed, what was measured, what was NOT
     heard/verified, the weakest shot. Every internal re-render gets its own number. -->

## Round 1 · 2026-12-11 · prototype (ideas/2026-12-11/prototype-brief.md) · renders/v2.mp4 (Telegram: renders/v2-tg.mp4)

**Your notes:**
- (waiting: review the script in NARACIJA.md together with v2)

**Built (straight to a prototype, script not pre-approved, as the brief says):**
- Shape: hook (0–3.1 s) → JA! + boxing break (3.2–7.9 s) → paper list → "ti si poslije njega" + one star → re-hook (full bench
  scares off passers-by, −15 KM) → Senad books in Kenan's real flow → 17:00 / 17:30 walk-ins, nobody waits → the empty bench
  carried out → glass quick CTA. 31.25 s real at speed 1.025.
- **The style break (most polish):** a separate screen-space arena set, not a filter: dark arena, two spotlight beams + a top
  spot, three crowd rows with pumping arms, 14 camera flashes, a ringside front row of silhouettes, a ring with red/white/blue
  ropes + red/blue corner pads, a brass ring bell with a hammer struck 3× (shake on every ding), red gloves pop onto Senad's
  hands, blue onto Adnan's (punch slaps), a TV lower-third (SENAD red · gold "vs" · ADNAN blue, then "KO JE BIO PRIJE?")
  timed to the announcer's words, guard up, both step in and press forehead to forehead, faces flushing red, a slow push
  through the whole break. Its own sound: whoosh + crash in, synth ring bell, crowd roar, an arena stomp-stomp-clap replacing
  the groove, a crash on the whip out. In and out are one-direction whip-slides (0.34 s, blur), never a hard cut.
- Kit: copied preko-puta's lib/ + tools/ + index.html (glass quick CTA, booking flow, squeeze fix, `--no-browser-gpu`);
  world.js: the bench + the paper list added, Dino's shop/grill/spit/etc. removed. Music arc in build.mjs rewritten for this
  story (`music.steps / ring / breath / hit`). No feature bar (the hook and the ring carry the opening).
- New sounds: `tools/sfx-klupa.py` (ring bell, crowd, synthesized, seeded); `assets/sfx/ja.wav` (five edge-tts "Ja!" layered
  and pitched); CC0 punch slaps copied from pljacka (Freesound 259714 unfa, 503277 Kinoton).
- Internal round v1 → v2: v1 had the two "−15 KM" tags overlapping, the second cut at the frame edge → stacked, both in frame.
  Before v1 (snapshots): hook pushed in (people were small), Edin/Haris seats swapped so Kenan points at his neighbour, the
  walk-in no longer passes through Kenan's spot, fist-bump emoji bubble removed, face-off spacing so the two heads touch
  instead of overlapping, the empty bottom third of the arena filled with the front row.

**Measured:**
- `npm run check`: 0 errors (one-word caption floors, sky contrast, world overflow = the style; the price board marked
  `data-layout-ignore` because the paper list covers it in v03).
- Full scan of v2 every 0.5 s (contact sheet) + a frame-diff for one-frame outliers: one flag at 15.23 s = the intended shake
  on the review-card slam. No empty frames, no GPU boxes (rendered with software GL).
- Mix −14 LUFS, true peak −1.4 dBTP. Stand-in voices transcribed back (local Whisper): v02 "Senad, čekajte deset! Adnan, i on
  čekao 10." / v06 "…slobodno vrijeme u čeru i zakaže." = the script with Whisper's usual roughness, real Bosnian/Croatian.

**Not verified:**
- Not every caption word checked against its spoken word (edge-tts word boundaries, trusted).
- The hands: carrying the bench is arms-out-and-walk (no grip drawn), animatic level; the fist bump is two arms swung out.
- No one listened to the whole mix on speakers; the crowd/bell levels are by numbers only.

**Weakest shot:**
- v08 the bench carry: it reads, but the grip is not drawn and the bench leaves fast; then the v07 walk-ins (the camera
  is wide and the people are small). The 0–8 s part (hook + break) got the polish, per the brief.

**Recommendations (not built, for the owner to pick):**
- The announcer v02 as a real ElevenLabs announcer voice (big, drawn out "Seeeenad"); prompt in snimak/tts/PROMPTS.md.
- Hook ends at 3.1 s, the brief says ~2.5 s: shorten v01 to "Frizeru, pet ljudi na klupi, svaki misli da je sljedeći." if wanted.
- Frame the shop shots tighter in v04–v08 (more of the people, less road).
- A short "DING" + "KO JE BIO PRIJE?" callback on "svađa ispočetka" is in (one bell); a 0.5 s cut back into the ring there
  would be a stronger callback but adds a second break.

## Round 2 · 2026-12-11 · renders/v3.mp4 (Telegram: renders/v3-tg.mp4)

**Your notes (verbatim):**
- "i think its a bit off, like they dont seem to fight each other at the start to switch to boxing ring, we need to make sure 2 of those guys actually want to fight, then boxing ring"
- "also the boxing narrator should probs be something like ko ce se sisati u 17:00 loud boxing narrator style, the boxers hands must be up in a guard, them jumping moving a bit left and right to simulate box moevments"

**Changed:**
- The fight before the ring (new lines v01b/v01c, own stand-in voices): after "JA!" Senad jumps up, finger in Adnan's face:
  "Ja sam bio prvi!". Adnan gets up in his face: "Ma kakav ti, ja sam!". Two shoves (punch slaps, a small camera shake),
  both flush red and steam, the other three lean away, and the camera pushes in on the two. Only then the whip to the ring.
- The announcer: "Senad protiv Adnana! Ko će se šišati u pet?!" ("u pet" because that's how people say the time; the
  lower-third says "KO SE ŠIŠA U 17:00?"). The stand-in is pitched down and compressed with an arena echo
  (`voices.spiker.fx`, a small addition in tools/build.mjs that keeps the length so word times stay true).
- The ring: the gloves go on straight into a guard at the chin (no arms down). The gloves pump, both bounce on their toes
  and shuffle left/right with a lean from the bell until they step in, and they keep bouncing in the face-off.
- The film is +2.3 s (33.55 s real), all from the fight beat.

**Measured:** check 0 errors. Snapshots of the fight and the ring looked at, plus 10 fps strips of the shove and the
footwork. Frame-diff scan: one flag at 17.53 s = the intended review-card shake. Stand-ins transcribed: "Ja sam bio prvi",
"Maka kapti, ja sam" (fast, but heard), "Senat protivabnana. Keo će se šišati upet" (the echo smears it a little).

**Not verified:** the shove arms read at speed (in the stills they're small, the body knock-back carries it); the
announcer stand-in is a TTS voice and can't really do the loud boxing style, so the real take (prompt in
snimak/tts/PROMPTS.md) is what will sell it.

**Weakest shot:** the stand-in announcer (flat compared with what you described), then the bench carry (unchanged).

## Round 3 · 2026-12-11 · renders/v4.mp4 (Telegram: renders/v4-tg.mp4)

**Your notes (verbatim):**
- "so it should go like this, while they are arguing in shop, do the bells and in meantime transition to box scene
  is it possible that we transtioin part by part to this new boxing scene, instead of sliding new ready scene, so like boxing gloves popout on their hands, the bg darkens audience appears from below, ring is created around them the narrator starts talkign and everythign goes as intended, its like we are upgrading changing current scene instead of putting a new prepared one"
- "also as boxing scene ends we need one guy to hit the other, send a croche to the head or something so we have dynamic"
- "\"pa si jednom rekao ti si poslije njega on ustao otisao ostavio ti jednu zvjezdicu\" here you dont know to who you were talking, who got angry, probs we need smthn like \"a drugi ustade..\""

**Changed:**
- No slide into the ring any more; the shop turns into the arena around them, 1.3 s, in this order:
  1. On Adnan's second shove the brass bell pops in over the shop and rings.
  2. The ring Senad and Adnan take over from the shop ones on the exact same spot (same size on screen), and the gloves
     pop onto their hands in a guard.
  3. The shop darkens under the arena, the spotlights come on.
  4. The crowd rises from below (whoosh + roar), ding 2.
  5. The two step back into their corners as they grow to ring size; the canvas and the back posts come up, the back
     ropes draw out from the middle; ding 3.
  6. The apron and the corner posts rise, the front ropes draw, the front row rises.
  7. The announcer starts (v02 starts 0.4 s later than in v3 to make room).
- The hook after "…u pet?!": Senad leans back and winds up, the right hand swings up into Adnan's jaw (the arm stays
  attached). A white flash, a yellow burst on the jaw, and a shake on the hit. Adnan's head snaps, he flies back
  toward his corner with his guard dropped and his arms flailing, eyes shut. The crowd jumps and roars, the camera
  flashes go off, the bell rings. Then the whip back to the shop (v03 starts 0.5 s later).
- v04 is now "Pa si jednom rekao: „Ti si drugi, poslije njega.“ A drugi ustade, izađe, i ostavi ti jednu zvjezdicu."
  The double "drugi" makes it clear the one you called second is the one who leaves. In the picture, Kenan points at
  Edin on "drugi" and glances over at Haris on "njega". This is the stand-in wording; change it if you want it different.
- Film 34.95 s.

**Measured:** check 0 errors. Snapshots of every build step, the frame before and after the hook, plus a full contact
sheet of v4 every 0.5 s. The frame-diff scan has no flags. The washed-out frame at ~27 s is the existing 17:30 time-jump
flash. Stand-in v04 transcribed back:
"Pa si jednom rekao, ti si drugi, poslije njega, a drugi u stadeizađe i ostaviti jednu zvjezdicu" (the script).

**Not verified:** the hook lasts 0.1 s and the burst covers the moment of contact, so it reads as a hit from the motion
and the sound, not from a clear glove-on-jaw frame. The mid-build frames (ring half built) are checked in stills only,
not watched at full speed.

**Weakest shot:** the stand-in announcer (still TTS, not a real boxing announcer), then the bench carry (unchanged).

## Round 4 · 2026-12-11 · renders/v5.mp4 (Telegram: renders/v5-tg.mp4)

**Your notes (verbatim):** "how to give u elevenlabs api so u can generate i think this is good" → the key is in the
repo-root .env (git-ignored, mode 600).

**Changed (voice only, picture unchanged):**
- All lines are now ElevenLabs eleven_v3 in Bosnian (language "bs"), using voices from your account:
  - narrator: Matijasević Boris (the voice PROMPTS.md recommends)
  - ring announcer: Marko (deep, confident) with a light arena echo
  - Senad: "Adnan - Energetic" (young)
  - Adnan: Davor (casual)
- v3 audio tags per line: [energetic] v01, [angry] Senad / Adnan, [shouting] announcer, [sarcastic] v03, [frustrated]
  v05, [confident] v06, [amused] v08. tools/build.mjs sends `line.tag` and cuts its characters out of the word timings,
  so cues and captions stay on the words.
- ElevenLabs reads slower (the film went to 40.8 s), so `tempo` speeds it up without re-generating: narrator ×1.14,
  Senad ×1.2, Adnan ×1.12, announcer ×1.05. The film is now 37.3 s; v3 is 35 s.
- Everything is re-timed to the new voice automatically: the cues come from the words.

**Measured:** check 0 errors. Full v5 contact sheet every 0.5 s, no frame-diff flags. Mix −14.1 LUFS, peak −1.1 dBFS.
All ten lines transcribed back as the script (local Whisper), e.g. v02 "Senat protiv Adnana, ko će se šišati upet?",
v06 "…slobodno vrijeme u Čeru i zakaže." "Chairo" is said "Čeru" as intended.

**Not verified:** nobody has listened yet; I can only check the words, not the acting (how loud the announcer is, whether
the [angry] takes sound angry). The hook runs 3.6 s (the brief says ~2.5 s) because Boris reads v01 slower.

**Weakest shot / to decide:** if a voice doesn't fit, it's a one-line change in config.js `voices` (other Croatian/Bosnian
voices on the account: Bosanac (rough, old), Ivan (ad narrator), Luka, Tomislav, Slobodan, Dylan, Sini). Re-generating
one line costs only that line.

## Round 5 · 2026-12-11 · renders/v6.mp4 (Telegram: renders/v6-tg.mp4)

**Your notes (verbatim):** "yo use elevenv4 tf this one is bad, the narrator is talking thorugh his nose u can probs use this one jJ1MUnCKtrOI23TlUUHc"

**Changed:**
- Every line now uses the `eleven_v4` model (I tested it on your key; the v3 audio tags like [shouting] still steer
  the delivery and aren't read out).
- The narrator is now Ivan (jJ1MUnCKtrOI23TlUUHc, "Clear Croatian Narrator") instead of Matijasević Boris. The
  announcer (Marko), Senad (Adnan - Energetic) and Adnan (Davor) stay the same, now on v4. Same tags and tempo as round 4.
- Film 37.9 s.

**Measured:** check 0 errors, a full v6 contact sheet, no frame-diff flags. The two frames with the phone over the
street are the phone rising in and dropping out during the transitions, as in preko-puta. Transcripts match the
script, except v03, which came back "Ma si i me napisao na papir" (script: "Pa si imena pisao na papir"). That can be
Whisper mishearing it; listen to "imena pisao" first.

**Not verified:** how the voices sound (tone, nasal or not); I only check the words.
