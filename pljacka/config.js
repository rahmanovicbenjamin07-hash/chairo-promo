/* config.js — THE source of truth for "Pljačka" (direction A "Noćna radnja": low-poly night 3D shop, the ovako-zaradjujes-b
   family, 128 BPM hard Balkan-rap/trap). Every on-screen string, voice line, cue and sound lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     npm run build     → speaks the voice (edge-tts stand-ins), writes timing.js, mixes assets/audio/mix.wav (+ stems)

   Round 5 (renders/v5): script v4 (REVIEW.md Round 5): the hook (+ bangs, Senad's yelp, Kenan's shout) → four masks → Kenan gasps
   and drops the clipper (no words) → Haris, cold: „Mjesec dana nas držiš na seen." → Kenan's DM pile („Dolazimo.") → Senad, in
   the cape, raises a hand: „Ja sam se zakazao preko aplikacije." + his real „Zakazano" → the four book; Kenan picks the clipper
   up and cuts on. No cops, no siren.
   The 3D film is lib/world.js, the DOM layer lib/film.js, the phone screens lib/phones.js (+ lib/screens.js).

   TIME: no hand-typed seconds for the picture. Every cue comes from the voice (L.s / L.e / L.w) and is then snapped onto
   the 128 BPM grid (beat 0.469 s, bar 1.875 s) with up(t) / near(t) below, so a new take moves the picture by whole beats. */
const BPM = 128, BEAT = 60 / BPM;                                 // 0.46875 s
const up = (t) => Math.ceil(t / BEAT - 1e-6) * BEAT;              // the next beat at or after t
const near = (t) => Math.round(t / BEAT) * BEAT;                  // the nearest beat
window.Z = {
  /* ---------- 1. the voice ----------
     NOW: free edge-tts stand-ins, one male voice per role (three different Microsoft neural voices, so the roles are told
     apart; tools/tts.py only takes a rate, no pitch). FINAL: ElevenLabs v3 takes, one file per line (NARACIJA.md):
       voice: { provider: "recording", lines: "snimak/tts/{id}.mp3" }   + node tools/transcribe.mjs snimak/tts/<id>.mp3 (Scribe)
     The CTA lines carry their own files (the shared Katie takes in assets/vo/cta/) in every mode. */
  /* v16 (Round 16): the owner's final ElevenLabs v3 takes, one file per line in snimak/tts/<id>.mp3 (+ <id>.json, Scribe word times:
     node tools/transcribe.mjs snimak/tts/<id>.mp3). To go back to the edge-tts stand-ins, swap the two lines below and put the
     stand-in spellings back in say: (v01 „pljaćka", v05 / ctaL1 „sinu", ctaL2 „Pošalji, mu"; the git history has them). */
  // voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+10%" },   // ≤ v15: edge-tts stand-ins (voices{} below)
  voice: { provider: "recording", lines: "snimak/tts/{id}.mp3" },
  voices: {
    // v2 (owner: the v1 cop voice was gibberish: sr-RS-NicholasNeural reads Latin-script Bosnian as noise). Every stand-in is
    // listen-tested with node tools/transcribe.mjs assets/vo/<id>.mp3 --free (Whisper must give the words back): REVIEW.md Round 2.
    leader: { id: "bs-BA-GoranNeural", rate: "+6%" },                      // Haris, the crew leader: loud, close, front and centre
    crew2: { id: "hr-HR-SreckoNeural", rate: "+6%", pitch: "-8Hz" },       // the crew under Haris on v03 (layers, quieter, panned)
    crew3: { id: "bs-BA-GoranNeural", rate: "+2%", pitch: "-18Hz" },
    crew4: { id: "bs-BA-GoranNeural", rate: "+4%", pitch: "+12Hz" },
    kenan: { id: "hr-HR-SreckoNeural", rate: "+10%", pitch: "+4Hz" },     // Kenan, the barber
    harisCold: { id: "bs-BA-GoranNeural", rate: "-4%", pitch: "-6Hz" },     // v5: Haris, cold and flat (v05): the same voice, slower, lower
    senad: { id: "hr-HR-SreckoNeural", rate: "-6%", pitch: "+22Hz" },       // v5: Senad, small and shaky (v06): a third voice, higher, slower
    senadScared: { id: "hr-HR-SreckoNeural", rate: "-10%", pitch: "+34Hz" },
    harisAngry: { id: "bs-BA-GoranNeural", rate: "+12%", pitch: "-2Hz" },   // v11: Haris, angry (v07): the same voice, faster
    narr: { id: "bs-BA-VesnaNeural", rate: "+4%" },                        // v8: the CTA narrator stand-in (female; the final take is ElevenLabs Katie, NARACIJA.md) // v6 (owner: „doesn't look or sound scared at all"): higher, smaller, slower; build.mjs adds a tremble (line.shake)
  },

  /* ---------- 2. the script v4 (approved 2026-12-03, REVIEW Round 5; also in NARACIJA.md, keep them identical) ----------
     gap = seconds of silence before the line (sets where each line lands on the 128 grid with the stand-ins; the cues follow).
     The three heist lines ARE the big type (lib/film.js slams each word in with its voice), so no subtitles at all.
     v03 = Haris's take + three other voices layered under it (line.with: same start, quieter, panned, duller). */
  vo: [
    // ---- 1. HOOK: Kenan mid-cut on Senad from frame 0; the door slams open on beat 1, four masks pour in, dryers up ----
    // v3: spelled „pljaćka" for the edge-tts stand-in: Goran then says the word Whisper gives back as „pljačka" (the „č" spelling came back
    // „piacke"/„pljaczka"); the on-screen type stays PLJAČKA. gap 1.2 → 0.85: „OVO" lands as the four hit their marks (critique: hook soft).
    // v5: gap 0.85 → 1.15: the burst-in now has its own sounds first (the slam, the door into the wall, Senad's yelp, Kenan's shout)
    /* v19 (owner, Round 19 item 1: „sounds muted, not a strong hook"): the take is boxy (most of its energy at 300–1000 Hz), so a
       shout chain (tools/build.mjs processLine): cut the box, presence + air, a fast compressor, light saturation, +3 dB over the
       other lines, and the fx / music duck under it (the door slam before it is untouched) */
    { id: "v01", who: "leader", gap: 1.15, to: 1.3, say: "Ovo je pljačka!", noCap: true,   // → OVO JE PLJAČKA. (big type, word by word)
      fx: { eq: [["hp", 90, 0, 0.7], ["peak", 420, -3.5, 1.0], ["peak", 2600, 4.5, 0.9], ["hs", 8000, 3, 0.7]],
        comp: { thr: -22, ratio: 3.5, att: 0.002, rel: 0.06, knee: 6 }, drive: 1.6, gain: 2.2,
        duck: { fx: -6, music: -4, att: 0.015, rel: 0.08 } } },
    { id: "v02", who: "leader", gap: 0.25, to: 1.26, vol: 1.19, say: "Nećemo pare.", noCap: true },                 // → he shoves the cash away; NEĆEMO PARE.
    // v3: everyone says „fejd" (a Bosnian barber's word; the type stays FADE.); two layers only, both Goran (no hard-H hr „Koćemo"),
    // staggered ≥ 120 ms so it is a gang shout, not a flanger. Whisper: lead „Hoćemo fade." · layer „Hoćemo fejt."
    { id: "v03", who: "leader", gap: 0.3, to: 1.38, vol: 1.05, say: "Hoćemo fejd.", noCap: true },                  // → HOĆEMO FADE. (all four, Haris leads)
    // v17 (owner, Round 17 item 3: „nobody can hear them"): the crew up to −4.2 / −5.3 / −5.3 dB under Haris (was −18…−22; Haris 1.2 → 1.05 so the whole moment sits at ≈ −17 LUFS, the bus limiter idle), less low-pass,
    // wider. Delays 0.15/0.30/0.22 → 0.07/0.05/0.06: each take's „fejd" lands 40–60 ms after Haris's (Hoćemo ≈ 70–80 ms after); at these
    // levels the old 150–300 ms stagger smeared the words (Whisper on the mix: „Hoće me.", „Hoćeš li mofit?")
    { id: "v03b", who: "crew3", with: "v03", delay: 0.07, vol: 0.65, pan: -0.5, lp: 7000, say: "Hoćemo fejd.", noCap: true },
    { id: "v03c", who: "crew4", with: "v03", delay: 0.05, vol: 0.57, pan: 0.55, lp: 6000, say: "Hoćemo fejd.", noCap: true },
    // v16: the owner's fourth voice (snimak/tts/v03d.mp3), a third layer between the other two, centred
    { id: "v03d", who: "crew2", with: "v03", delay: 0.06, vol: 0.57, pan: 0.1, lp: 6500, say: "Hoćemo fejd.", noCap: true },
    // ---- 2. REWARD: four masks off on four beats (no voice) → Kenan: NO words, a sharp gasp, the clipper drops (v5) ----
    // ---- 3. Haris, cold and flat → Kenan's phone: the unanswered DM pile, the last one from Haris yesterday „Dolazimo." ----
    // stand-in spelled „siin": Goran reads „seen" as a number (Whisper „na 7."); „siin" comes back „na sin." = the slang „seen" as
    // it is said. The ElevenLabs take uses the real „seen" (NARACIJA.md).
    // v6 (owner): „…na seenu" (the locative, as said); stand-in spelled „sinu" (Goran reads „seenu" as „seno", „siinu" as „sino"; „sinu" = the slang said aloud. Whisper on the mix)
    { id: "v05", who: "harisCold", gap: 2.21, to: 2.42, vol: 1.08, say: "Mjesec dana nas držiš na seenu.", noCap: true },
    // ---- 4. Senad, still in the cape, raises a hand (small, shaky) and trails off; v11 (owner, Round 11 item 4): no „preko aplikacije" ----
    // v6: terrified: a stammer on „Ja… ja", a trembling voice (shake: tremolo + a pitch wobble, tools/build.mjs)
    // v13 (owner, Round 13 item 8: the notification beat was the slowest part): the banners now flood in UNDER Haris's line and
    // „Dolazimo." lands ≈ 0.1 s after it, so Senad comes in much sooner (gap 3.7 → 0.95)
    /* v15 (owner, Round 15 items 2 + 3): the phone beat (Haris's chat + Kenan's gulp, ≈ 2.1 s) comes before him, so gap 0.95 → 1.546 (puts Haris's first word, gunHit = the music switch, on beat 3 of the Brazilian
       track's last bar before its break: film 12.516);
       and he is CUT OFF: his audio ends 0.14 s into „zakazao" (a 30 ms fade, cutAt), Haris barks over it (v07 gap −0.08) */
    { id: "v06", who: "senadScared", gap: 0.97, vol: 1.15, shake: { hz: 7.5, depth: 0.32, vib: 0.0011 }, say: "Ja… ja sam se zakazao…", noCap: true,
      cutAt: { word: "zakazao", after: 0.14, fade: 0.03 } },
    // ---- 4b. v11: the four snap their dryers onto him like guns (+ a gasp) as Haris barks, angry ----
    // v13 (owner, Round 13 item 1): Haris barks right on the tail of Senad's „zakazao" (gap 0.12 → −0.1: ≈ 0.12 s of air)
    { id: "v07", who: "harisAngry", gap: -0.08, vol: 0.94, say: "Šta si se zakazao?!", noCap: true },
    // ---- 4c. v11: Senad, stammering, holds up his phone → he books them in front of the four (the flow) ----
    { id: "v08", who: "senadScared", gap: 0.22, from: 1.55, vol: 1.11, shake: { hz: 7.5, depth: 0.32, vib: 0.0011 }, say: "Pa… pa aplikacija…", noCap: true },
    // ---- 5. CTA v11 (owner's pick, Round 11): „Znaš frizera koji te drži na seenu?" (big type on the glass) → „Pošalji mu ovo."
    // (a phone: share sheet → the chat „Moj frizer 💈" → the film goes out as a video bubble → „Seen") → „Frizeru, klijenti se
    // mogu zakazati sami." → the logo close. Stand-in „seenu" spelled „sinu" (as v05); the screen says „seenu" (ctaLines).
    // v13 (owner, Round 13 item 3): ctaL2 „Pošalji mu ovaj video." · ctaL3 „Klijenti se mogu zakazati sami." (no „Frizeru,")
    // gap 4.0 → 3.66: the booking flow lost its no-op Petak tap (0.34 s), so the glass → ctaL1 timing is unchanged
    // v19 (owner, Round 19 item 2): the punch beat (cut → wind-up → hit → 0.3 s of reaction) comes before the glass: gap 3.66 → 4.75
    // (+1.09 s = cues.cta − v18's cta), so ctaL1 still starts 0.35 s after the glass, as before
    // v19: the narrator lines ride the music −3 dB and the fx (the brawl's hits) −4 dB down under them (narrator ≥ 8 dB over music + fx)
    { id: "ctaL1", who: "narr", gap: 4.75, vol: 1.32, fx: { duck: { fx: -4, music: -3, att: 0.06, rel: 0.25 } }, say: "Znaš frizera koji te drži na seenu?", noCap: true },
    { id: "ctaL2", who: "narr", gap: 0.25, vol: 1.4, fx: { duck: { fx: -4, music: -3, att: 0.06, rel: 0.25 } }, say: "Pošalji mu ovaj video.", noCap: true },   // v13: stand-in spelled with the comma after „Pošalji" (Whisper „Posalji mu ovaj video."; without it „Pošaljimo u ovaj video.")
    // v17 (owner, Round 17 item 2): the new take „Klijenti se mogu i sami zakazati." (the v16 take is snimak/tts/ctaL3-v16.mp3 + .json)
    { id: "ctaL3", who: "narr", gap: 1.3, vol: 1.33, fx: { duck: { fx: -4, music: -3, att: 0.06, rel: 0.25 } }, say: "Klijenti se mogu i sami zakazati.", noCap: true },
  ],
  maxLength: 35,  // owner (round 1): "as long as it needs to be nice, try not to go far above 33 s"
  endHold: 0,     // the CTA sets the film length itself (cues.filmEnd = the brand close's last frame)
  endSeconds: 0,

  /* ---------- the end: CTA + brand close (lib/cta.js, README §4b) ----------
     v2 (owner, round 1: ≤ ~33 s): comment mode WITH the ask line „Hoćeš li je za svoj salon?" (shared Katie takes), the logo close
     with its full hold (lines ≥ 2 s). The scene keeps playing behind the dark glass (memory "Keep doing"). */
  /* v8 (owner on v7, „Short punch"): this film's own CTA (lib/film.js ctaLines): „Ne možeš odgovoriti svima." → „Zato postoji
     Chairo." → „Napiši FRIZER u komentar.", one line at a time, centred, over the same dark glass; lib/cta.js (untouched) still
     draws the glass and the logo close; its comment pill / FRIZER / chip / stream are switched off for this film (film.js). */
  cta: { mode: "comment", ask: false, bpm: BPM, closeLines: ["Šišaj.", "Ne dopisuj se."] },
  /* v11: the FRIZER comment keyword is gone (lib/cta.js comment pill / FRIZER / chip / stream stay hidden: lib/film.js). On screen:
     ctaL1 big on the glass; ctaL2 = the share phone (share: below), no type; ctaL3 big on the glass under the phone's „Seen". */
  ctaLines: [["ctaL1", "Znaš frizera koji te drži na seenu?"], ["ctaL3", "Klijenti se mogu i sami zakazati."]],   // v13: no „Frizeru,"; v17: the new line
  /* v11: the share flow (lib/film.js share phone, a generic dark DM app: no Instagram/WhatsApp/Viber look). thumb = the film's
     hook frame (OVO JE PLJAČKA.), extracted from the v10 render. */
  share: { title: "Podijeli", send: "Pošalji", contacts: [["Moj frizer 💈", "short"], ["Amar", "curly"], ["Lejla", "long"], ["Edin", "short"]],
    chat: "Moj frizer 💈", chatSub: "Aktivan prije 2 h", place: "Poruka…", dur: "0:34", seen: "Seen", thumb: "assets/cta-thumb.jpg", time: "19:58" },

  /* ---------- 3. music ----------
     v5 (owner on v4: „MUSIC is really bad: far too chill; everything here should be dynamic and fast-paced"): a driving heist/trap
     track, synthesized in tools/build.mjs, 128 BPM grid felt double-time (kick + clap/snare on every beat pair, 16th hats with
     1/32 rolls, a distorted sliding 808, a minor brass stab hook, string ostinato in 16ths, risers into hits):
       0 → slam     tension intro: ticking 16th hats, a pulsing 808, a riser into the door
       slam         the DROP on the door (impact + full kit + brass hook)
       masks[]      a brass hit + an 808 slide on each mask
       harisCut     full energy through the gasp + Haris
       dmCut        a tension build under the DM pile (snare roll + riser + rising strings) landing on „Dolazimo." (the hit)
       button       full energy again (the booking), biggest at the CTA, logo bells
     Fixed level: NO ducking per hit, only the voice duck; never drops out at a cut.
     v6 (owner: „the even-chiller switch when Senad turns around: really bad"): the deflate + tense bed are gone, full energy
     through his line. The owner picks a real downloaded track next: to swap it in, add
       file: "source/music/<file>.mp3", in: <seconds into the track to start from>, gain: 1, fadeOut: 1.5
     to the line below (file wins over synth: ONE continuous unlooped read from `in`, a 1.5 s fade-out at the film's end, the voice
     duck kept; volume still sets its level in the mix), then npm run build. Remove `file` to go back to the synthesized bed. */
  /* v7 (the owner picked the track): „Goat (UK Drill Instrumental)" by kontraa, Freesound 790938, CC0 1.0 (source/music-candidates/
     CANDIDATES.md #1; copied to source/music/kontraa-goat.mp3). ONE continuous unlooped read at full level, the synthesized bed OFF
     (file wins; no synth hits layered on top), the normal voice duck kept. in = 13.0: the track's dead stop → 808 slam (onset 13.539 s
     in the decoded file) lands at film 0.539, 4 ms before the door BANG's measured onset (0.543 in the fx stem). 47 s of track left: no loop, the last 1.5 s fade. */
  // music: { file: "source/music/kontraa-goat.mp3", in: 13.0, gain: 1, fadeOut: 1.5, bpm: BPM, volume: 0.3 },   // v7–v12 (Goat); to go back, swap this line in
  /* v13 (owner, Round 13 item 7): „Epical Drums 05" by Grigoriy Nuzhny, Mixkit #680 (https://assets.mixkit.co/music/680/680.mp3),
     Mixkit Stock Music Free License (https://mixkit.co/license/#musicFree). source/music-candidates/round11/CANDIDATES.md #8.
     in = 1.11 (the researcher's in-point: the track's first big hit, 1.58 s into the file, lands on the door slam, cue 0.469). The drop is weak:
     the door SFX carries the slam. cuts = the bed gets out of the way of the owner's THCF sting (stings below). */
  // v13–v14: music: { file: "source/music/mixkit-680-epical-drums-05.mp3", in: 1.11, gain: 1, fadeOut: 1.5, bpm: BPM, volume: 0.55, cuts: [["thcfIn", "thcfOut", -22, 0.04, 0.35]] },
  /* v15 (owner, Round 15 item 4): TWO tracks. (1) „Phonk Brazilian Aura (Short Loop)" by Alex Morgan (FMA, album „Phonk Drift"),
     CC BY 4.0: https://freemusicarchive.org/music/alex-morgan/phonk-drift/phonk-brazilian-aura-short-loop/ (source/music/
     am-phonk-brazilian-aura.mp3). in = 14.30 (the researcher's in-point: its drop lands on the door slam). Its first beat change (the
     loop's 1-bar break, the kick drops out) is at 27.74 s in the file (film 13.44, a bar line of its 130 BPM grid: bars at 14.81 +
     1.846 k s). (2) BEFORE that, on Haris's first word („Šta", cue gunHit, placed on the track's beat 3 of that last bar, file 26.82 =
     film 12.52) a hard cut (30 ms crossfade) to the START of „t4k3 d0p3" by DJ HU15051 (FMA, album „Free Phonk"), CC BY 4.0:
     https://freemusicarchive.org/music/dj-hu15051/free-phonk/dj-hu15051-t4k3-d0p3/ (source/music/dj-hu15051-t4k3-d0p3.mp3): its
     0.2 s of digital silence is skipped (in 0.2), so its opening hit IS the switch; it plays out to the end, the last 1.5 s fade.
     Credits: "Phonk Brazilian Aura" by Alex Morgan, CC BY 4.0 · "t4k3 d0p3" by DJ HU15051, CC BY 4.0 (REVIEW.md, NARACIJA.md). */
  music: { segments: [{ file: "source/music/am-phonk-brazilian-aura.mp3", in: 14.3, at: 0, gain: 1 },
    { file: "source/music/dj-hu15051-t4k3-d0p3.mp3", in: 0.2, at: "gunHit", gain: 0.85 }], xfade: 0.03, fadeOut: 1.5, bpm: BPM, volume: 0.17 },
  // volume 0.2 → 0.17: at 0.2 „Ovo je pljačka!" sat only 5.6 dB over the bed (speech frames); t4k3 is ≈ 1.5 dB denser: gain 0.85
  // the v6 synthesized bed (to go back: replace the line above with this one): { synth: true, bpm: BPM, volume: 0.4, key: "F minor", style: "heist-trap" }

  /* ---------- 4. cues: every picture/sound moment, from the voice, snapped to the beat ----------
     L.s(id) line start · L.e(id) line end · L.w(id, "word") the moment that word starts */
  cues: (L) => {
    const c = {};
    c.beat = BEAT;
    // 1. HOOK — frame 0: Kenan mid-cut on Senad (clipper buzzing, camera already moving); the door SLAMS open on beat 1
    c.hookIn = 0; c.musicIn = 0;
    c.slam = BEAT;                                       // the drop: door kicked open, the four pour in (≈ 0.8 s to their marks)
    c.marks = c.slam + 0.55;                             // v3: they pop in fast (owner, round 1), on their marks as „OVO" lands
    c.type1 = L.s("v01") - 0.04;                         // OVO JE PLJAČKA. (each word slams with its voice: lib/film.js)
    c.counterCut = up(L.e("v01") + 0.05);                // v3: cut to the cash after „pljačka" (the OVO JE PLJAČKA. block clears at the cut)
    c.shove = L.w("v02", "pare") - 0.12;                 // he shoves the cash away (the notes slide off along the counter)
    c.type2 = L.s("v02") - 0.04;                         // NEĆEMO PARE.
    /* v16 (the real takes: Haris says „pare" late in his line, so PARE. was on screen only 0.2 s): the crew cut waits ≥ 0.45 s after
       „pare" (the next beat), even when that is on Hoćemo's first breath */
    c.crewCut = Math.max(near(L.s("v03") - 0.3), up(L.w("v02", "pare") + 0.45));    // v3: before HOĆEMO lands                 // the four together, from Kenan's side
    c.type3 = L.s("v03") - 0.04;                         // HOĆEMO FADE.
    // v16: the real „fejd" ends 0.1 s before the first mask: FADE. holds to that cut (it leaves in its last 0.2 s; was up(…) − 0.45: 0.23 s on screen)
    c.typeOut = up(L.e("v03") + 0.1);             // v3: the type is fully gone before the first-mask framing
    // 2. REWARD — four masks off on four beats (one face per hit, clean whip between), then Kenan
    c.masks = [0, 1, 2, 3].map((i) => up(L.e("v03") + 0.1) + i * BEAT);   // fringe · mullet+bald patch · stepped fade · runway
    c.stabs = c.masks;
    // v6 (owner: „Keep Kenan's shocked ooh, but DON'T cut to the barber there"): no Kenan shot. The picture stays on the last
    // unmasked robber and goes straight on to Haris; Kenan's gasp and the clipper hitting the tiles are heard off screen
    c.gasp = c.masks[3] + 0.3;
    c.drop = c.gasp + 0.18;                              // the clipper slips out of his hand (off screen) …
    c.clatter = c.drop + 0.42;                           // … and hits the tiles (≈ 0.9 m fall)
    // Haris, cold (v05): a hard cut to him as he starts (never before Dino's face has held ≥ 0.45 s)
    c.harisCut = Math.max(L.s("v05") - 0.12, c.masks[3] + 0.45);
    /* v15 (owner, Round 15 item 3: the lock-screen flood was illogical: old messages can't arrive as new notifications): on Haris's
       „…držiš na seenu" he SHOVES HIS OWN PHONE at Kenan (at the lens): their chat, a month of his own unanswered messages; his thumb
       flicks it from the top (1. okt) down to the last one, „Zadnji put pitam." with a grey „Seen 23:47" under it (the hit, held
       readable), then a quick cut to Kenan's guilty face: a gulp. ≈ 2.1 s for phone + gulp. (dmCut keeps its name: the shove.) */
    c.dmCut = L.w("v05", "držiš") - 0.06;                 // his left hand comes up with the phone (from under the frame)
    c.shoveUp = c.dmCut + 0.22;                           // the phone is out at the lens (a small overshoot settles by +0.1)
    c.scrollA = c.shoveUp + 0.1;                          // the thumb flicks: the chat flies from the top …
    c.scrollB = c.scrollA + 0.55;                         // … to the bottom (a fast smooth scroll, a small rubber-band settle)
    c.seenHit = c.scrollB + 0.03;                         // „Seen 23:47" under the last bubble (the hit; the camera pushes in on it)
    c.gulpCut = c.seenHit + 0.62;                         // held readable ≈ 0.6 s, then Kenan's guilty face
    c.gulp = c.gulpCut + 0.2;                             // the swallow (throat + head bob)
    // 4. Senad (v6: terrified): a cut to him in the chair, he swivels to the four, one hand half up in surrender, trailing off
    c.senadCut = Math.max(L.s("v06") - 0.65, c.gulp + 0.4);   // v15: after Kenan's gulp (v06's gap sets it); he swivels, hand up, then speaks
    c.swivel = c.senadCut - 0.47;                         // v7: he has swivelled round (during Kenan's phone, Senad off screen) by the cut
    // v11 (owner, Round 11 item 4): THE GUNS: as Haris barks „Šta si se zakazao?!" the four snap their dryers onto Senad (a whip
    // onto the barrels in his face, a click + a gasp), both his hands fly up, shaking
    /* v13 (owner, Round 13 items 1 + 4 + 6): the guns land INSIDE his last word: the cut at gunsUp, then the four dryers snap onto
       him one after another (gunSnaps, by robber index [Haris, Emir, Tarik, Dino]: Dino first), each with a cocking sound; Haris's,
       the last, IS the hit of the owner's THCF clip (its 808 drop). Haris's „Šta si se zakazao?!" follows tight (v07 gap −0.1). */
    /* v15 (owner, Round 15 item 2): Haris's „Šta si se zakazao?!" CUTS SENAD OFF (v06 cutAt, v07 overlaps it): the four dryers snap on
       (+ the cocks) right on Haris's first word, the last (Haris's, + the rack) on it; the cut to the guns as Senad's „za…" starts.
       gunHit is also the music switch (music.segments) */
    /* v16: the real take: Scribe puts „Šta" at 0.22 s in v07.mp3, but its „Š" is audible from 0.08 and loud from ≈ 0.13 (measured,
       10 ms RMS), the „t" closure is 0.26–0.36: the hit (dryers, rack, music switch) lands on the loud „Š" */
    c.gunHit = L.w("v07", "Šta") - 0.09;
    c.gunSnaps = [c.gunHit, c.gunHit - 0.05, c.gunHit - 0.1, c.gunHit - 0.15];
    c.gunsUp = c.gunSnaps[3] - 0.06;
    c.gunCocks = [c.gunSnaps[3], c.gunSnaps[2], c.gunSnaps[1]];   // Dino · Tarik · Emir (sfx); Haris's rack is on gunHit
    // „Pa… pa aplikacija…": a cut back onto Senad; his left hand brings the phone up to his eyes (the right stays up in surrender),
    // Haris and Emir step in round the chair to look, Tarik and Dino keep the dryers on him
    c.senad2 = L.s("v08") - 0.1;
    c.phonesOut = c.senad2 + 0.05;                        // the phone out from under the cape, up to his eyes (0.5 s)
    c.crowd = c.senad2 + 0.1;                             // Haris + Emir step in (0.55 s)
    c.button = c.senad2;                                  // (the name kept for the light: warm from here)
    c.flowIn = c.senad2 + 0.4;                            // his app: the barber step staggers in
    c.flowCam = Math.max(L.e("v08") - 0.05, c.flowIn + 0.5);   // his POV onto his phone (true scale)
    c.fTapK = c.flowCam + 0.3;                            // thumb on Kenan's card
    c.fTapN = c.fTapK + 0.34;                             // „Nastavi" → the day + time step
    c.fS2 = c.fTapN + 0.2;                                // the new step is in (staggered)
    /* v13 (owner, Round 13 item 5: „both clicks on the time do nothing"): no tap on the already-picked „Petak"; the time drum
       comes in on 20:30 and ONE tap on „20:00" rolls it there (the title and the summary change with it) */
    c.fTapT = c.fS2 + 0.42;                               // thumb on „20:00" (the slot after his own 19:30): the drum rolls to it
    c.fTapD = c.fTapT;                                    // (kept well-formed; no Petak tap any more)
    c.fNote = c.fTapT + 0.3;                              // the stripe over „Petak, 23. oktobar · 20:00 – 20:30" (once the roll has settled)
    c.fTapZ = c.fTapT + 0.6;                              // „Zakaži · 15 KM"
    c.done = c.fTapZ + 0.2;                               // „Zakazano" staggers in
    c.doneStripe = c.done + 0.62;                         // the stripe over „u petak u 20:00."
    c.taps = [c.fTapK, c.fTapN, c.fTapT, c.fTapZ];
    c.booked = c.done;
    // v11 (owner: flow → outro): the cut back to the wide (Kenan cutting Senad again) IS the CTA: the glass comes down with it
    c.backCut = c.done + 1.3;                             // „Zakazano" fully in ≥ 1.1 s
    c.pickup = c.backCut - 1.45;                          // Kenan bends for the clipper (off screen, during the phone close-up)
    c.zak = c.senad2; c.zakIn = c.zak + 0.3;              // (lib/phones.js Z: Senad's own „Zakazano" is no longer shown; kept well-formed)
    c.zakStripe = c.zakIn + 0.6; c.zakCam = c.senad2;
    // 5. CTA v11 + brand close: the dark glass over the continuing scene; ctaL1 big, word by word; on ctaL2 the share phone rises:
    // share sheet → tap „Moj frizer 💈" → the chat, the film goes out as a video bubble → a beat → „Seen" (the joke) → ctaL3 big
    // below the phone → the logo close (lib/cta.js)
    /* v19 (owner, Round 19 item 2): after „Zakazano" the cut to the shop is THE PUNCH: the four turn on Kenan, Haris steps in, winds
       up (a big right hook) and lands it on Kenan's jaw; his head snaps back (a 3-frame hit-stop + a camera kick). punchHit = backCut +
       0.79 = film 21.36, the kick of „t4k3 d0p3" at 8.135 s into the track (measured: the low-band onsets of the music stem); then 0.3 s
       of the reaction in the clear before the glass comes down (cta). Behind the glass they keep brawling (brawl: one exchange per
       entry of Z.fight.pattern, at Z.fight.gaps, to the brand close) */
    c.fightCut = c.backCut;
    c.punchStep = c.fightCut + 0.05;                      // Haris steps in (0.3 s)
    c.punchWind = c.fightCut + 0.34;                      // the wind-up: the fist goes back, the torso twists away
    c.punchHit = c.fightCut + 0.79;                       // the hit (contact)
    c.cta = c.punchHit + 0.3;
    { const F = window.Z.fight, out = [], kinds = { hit: [], block: [], miss: [] }; let tt = c.cta + 0.55, k = 0;
      while (tt < L.e("ctaL3") + 0.5 && k < 64) { out.push(tt); tt += F.gaps[k % F.gaps.length]; k++; }
      out.forEach((h, j) => kinds[F.pattern[j % F.pattern.length][4]].push(h));
      c.brawl = out; c.brawlHits = kinds.hit; c.brawlBlocks = kinds.block; c.brawlMiss = kinds.miss; }
    c.ctaLines = ["ctaL1", "ctaL3"].map((id) => L.s(id) - 0.06);
    c.shareIn = L.s("ctaL2") - 0.25;                      // the phone rises with the share sheet
    c.shareTap = L.w("ctaL2", "mu") + 0.12;               // the tap on „Moj frizer 💈" (on „mu": the send lands on „ovo")
    c.chatIn = c.shareTap + 0.22;                         // the chat slides in
    c.sent = c.chatIn + 0.32;                             // the video bubble goes out (a send whoosh)
    c.seen = c.sent + 0.85;                               // a beat … then the small grey „Seen" (a soft tick)
    { const snapB = (t, nb) => { let s = Math.round(t / BEAT) * BEAT; if (s < nb) s = Math.ceil(t / BEAT) * BEAT; return s; };
      c.brand = snapB(Math.max(L.e("ctaL3") + 0.7, c.ctaLines[1] + 2.4), L.e("ctaL3") + 0.5);
      c.endIn = c.brand; c.endLogo = c.brand + 0.25; c.endWord = c.endLogo + 0.4; c.endLines = c.endLogo + 0.65; c.endLine2 = c.endLogo + 0.85;
      c.endUrl = c.endLogo + 1.0; c.filmEnd = c.endUrl + 2.1; }   // chairo.app reads ≥ 2 s (check: line_unread)
    // lib/cta.js's own comment-mode parts are hidden in this film; their cues only keep its animate() well-formed
    c.ctaFree = c.cta + 0.9; c.ctaIn = c.cta + 1.0; c.ctaKeys = [0, 1, 2, 3, 4, 5].map((i) => c.ctaIn + 0.45 + i * 0.085);
    c.ctaFinal = c.ctaIn + 1.0; c.ctaChip = c.ctaFinal + 0.45; c.ctaPost = c.brand + 1.0;
    return c;
  },

  /* v19 (owner, Round 19 item 2): the brawl behind the CTA glass, one exchange per entry, cycled: [attacker, defender, hand, kind,
     result]; K = Kenan, H = Haris, T = Tarik; hand R / L (the attacker's); kind jab / cross / hook; result hit (the defender's head
     snaps), block (fist on the guard), miss (he slips it). gaps = seconds between exchanges (cycled, uneven on purpose). lib/world.js
     fightAt poses them; Emir and Dino cheer with their dryers up, Senad cowers in the chair. */
  fight: { pattern: [["H", "K", "L", "jab", "block"], ["K", "H", "R", "cross", "hit"], ["T", "K", "R", "hook", "hit"], ["K", "T", "L", "hook", "miss"],
      ["H", "K", "R", "cross", "hit"], ["K", "H", "R", "hook", "hit"], ["T", "K", "L", "jab", "block"], ["K", "H", "L", "jab", "hit"]],
    gaps: [0.62, 0.5, 0.7, 0.56, 0.66, 0.48, 0.6, 0.54] },

  /* ---------- 5. sound effects ----------
     [cue name or seconds, file in assets/sfx, offset (s), volume, peak (s into the file), until (cue: fade out by then), fadeOut].
     One sound per beat, full tails (≥ 300 ms), never stacked. CC0 recordings in assets/sfx/dl/ (licences in REVIEW.md).
     The siren is a real recording, cut so it is gone before the cop's line: NO record scratch. */
  sfx: [
    [0, "clipper.mp3", 0, 0.42, 0, "slam", 0.3],                    // frame 0: Kenan's clipper buzzing (cut by the slam)
    ["slam", "assets/sfx/dl/door-kick.mp3", 0, 1.8, 0],             // CC0 Freesound 767041 (DeqstersLab): the door kicked in
    ["slam", "assets/sfx/dl/yelp.mp3", 0.1, 1.1, 0.05],             // v5: CC0 Freesound 402405 „Susto" (eudes87): Senad's scared yelp
    ["slam", "assets/sfx/dl/bang-wall.mp3", 0.16, 1.0, 0.07],        // v5: CC0 Freesound 406641 (tlcolbe): the door bangs into the wall
    ["slam", "assets/sfx/dl/shout.mp3", 0.34, 0.85, 0.05],           // v5: CC0 Freesound 697439 (NiGo.13): Kenan's short shout
    ["marks", "assets/sfx/dl/boots.mp3", -0.55, 0.45, 0],            // CC0: boots running in
    ["shove", "assets/sfx/dl/cash.mp3", 0, 0.55, 0],                 // CC0: the notes sliding off the counter
    // v7 (owner: „remove the gasp on the hair reveals"): Kenan's gasp is gone. The clipper clatter (masks[3] + 0.9) went with it: it
    // sat under the last vine boom's full-level body (the boom holds ≈ its peak level for 1.1 s) and, with no gasp and Kenan off
    // screen, it had no cause; one sound per beat. (Kenan's off-screen drop/pick-up picture is unchanged.)
    // v15: Haris's phone shove → the scroll → „Seen" → Kenan's gulp
    ["dmCut", "assets/sfx/dl/cloth2.mp3", -0.08, 0.3, 0],            // CC0: the phone out of his hoodie pocket
    ["dmCut", "whoosh-short.mp3", 0.04, 0.3, 0.162],                 // the shove at the lens
    ["scrollA", "whoosh-short.mp3", 0.02, 0.16, 0.05],               // the flick (a soft swipe under the flying dates)
    ["seenHit", "tick.wav", 0, 0.5, 0],                              // „Seen" (the same small dry tick as the closer's „Seen")
    ["seenHit", "impact-bass-1.mp3", 0, 0.34, 0, "gulpCut", 0.25],   // the hit under it (its rumble faded by the cut)
    ["gulp", "assets/sfx/dl/gulp.mp3", 0, 0.9, 0.25],                // v15: CC0 Freesound 531755 „Gulp - Hard Swallow" (magnuswaker): Kenan's gulp
    /* v13 (owner, Round 13 item 6): gun-loading sounds, one per dryer as it snaps onto him (staggered 0.09 s), the last (Haris's
       pistol rack, the slide slamming home) on the THCF drop. The key-press click and Kenan's gasp are gone (the sting carries it).
       CC0 Freesound previews (REVIEW.md Round 13): cock-1 = 841325, cock-2 = 841326 (Pancakebees „Pistol Cock 1/2"),
       cock-3 = 467300 (XfiXy8 „Pistol Cock.wav"), rack-1911 = 465488 (J.Anthracite „1911 Pistol Cocking", cut 5.80–6.70 s) */
    ["gunHit", "assets/sfx/dl/rack-1911.mp3", 0, 0.55, 0.401],
    ["phonesOut", "assets/sfx/dl/cloth2.mp3", 0, 0.32, 0],           // v11: Senad's phone out from under the cape
    ["fNote", "flip-a.mp3", 0, 0.1, 0],                              // v6: the stripe over the picked day + time
    ["booked", "notification.mp3", 0, 0.26, 0.229],                  // Haris's booking lands („Zakazano")
    // v19: no clipper after the booking (Kenan is fighting): the punch instead. CC0 Freesound (REVIEW.md Round 19): punch-k* = 503277
    // „Face Punch, Body Impact, 4x" (Kinoton), punch-u* = 259714 „Punch In The Face" (unfa, 12 takes), cut one hit per file
    ["punchWind", "whoosh-short.mp3", 0.28, 0.42, 0.162],            // the haymaker's swing (its peak just before contact)
    ["punchHit", "assets/sfx/dl/punch-k1.wav", 0, 1.0, 0.005],      // the hit
    ["punchHit", "impact-bass-1.mp3", 0, 0.5, 0, "cta", 0.3],         // its weight (faded by the glass)
    ["punchHit", "assets/sfx/dl/punch-u3.wav", 0.012, 0.45, 0.005],   // a second, duller layer (the body of the hit)
    // the CTA (lib/cta.js cues)
    ["cta", "whoosh-short.mp3", 0.1, 0.3, 0.162],
    ["shareTap", "click-soft.mp3", 0, 0.32, 0.073],                  // v11: the tap on „Moj frizer 💈"
    ["sent", "whoosh-short.mp3", 0, 0.22, 0.162],                    // v11: the video goes out
    ["seen", "tick.wav", 0, 0.5, 0],                                 // v11: „Seen" (a small dry tick, then nothing)
    ["endWord", "chime.mp3", 0, 0.42, 0.42],
  ],
  ambience: [["room-night.wav", "hookIn", "cta", 0.18]],
  /* v7 (owner: „use the vine boom on every guy's reveal… each new boom RESTARTS the sound from that point, the previous one is cut"):
     a monophonic retrigger (a sampler choke), tools/build.mjs: [cue list, file, volume, onset (s into the file where the boom
     starts: it lands on each cue), cut fade (s)]. Each hit plays the file RAW from its start; the next hit cuts the previous one
     (an 8 ms fade-out ending exactly on the new hit, no click); the last one plays out its whole tail. Gain only, no other
     processing. The owner's file: source/sfx/vine-boom.mp3 (= assets/sfx/vine-boom.mp3, chillbroo-vine-boom-sound-123-412318). */
  chokes: [["masks", "assets/sfx/vine-boom.mp3", 0.85, 0.315, 0.008]],
  /* v13: the cocks per dryer: [cue list, files (one per hit, in order), vol, peak (s into each file: the click that lands on the cue)] */
  sfxSeq: [["gunCocks", ["assets/sfx/dl/cock-1.mp3", "assets/sfx/dl/cock-2.mp3", "assets/sfx/dl/cock-3.mp3"], [0.75, 0.75, 0.42], [0.259, 0.277, 0.143]],
    /* v19: the brawl behind the glass: a different take per hit (5th element = their own bus, −12 dB under the narrator: tools/build.mjs),
       blocks duller and quieter, whiffs a soft swish */
    ["brawlHits", ["assets/sfx/dl/punch-k2.wav", "assets/sfx/dl/punch-u7.wav", "assets/sfx/dl/punch-k3.wav", "assets/sfx/dl/punch-u10.wav", "assets/sfx/dl/punch-k4.wav", "assets/sfx/dl/punch-u12.wav", "assets/sfx/dl/punch-u6.wav", "assets/sfx/dl/punch-u9.wav"], [0.5, 0.55, 0.45, 0.55, 0.5, 0.5, 0.55, 0.5], 0.005, -12],
    ["brawlBlocks", ["assets/sfx/dl/punch-u1.wav", "assets/sfx/dl/punch-u4.wav", "assets/sfx/dl/punch-u2.wav"], 0.3, 0.005, -12],
    ["brawlMiss", ["whoosh-short.mp3"], 0.16, 0.162, -12]],
  /* v13 (owner, Round 13 item 4): the owner's clip source/sfx/thcf-feat-cut.mp3 (3.12 s cut from a song: Portuguese vocal „vem, vem e
     deixa calado", an 808 drop at 1.365 s on „deixa"), as a sting on the guns: [cue (where `peak` lands), file, vol, peak, read from
     (s into the file), duck under the voice (dB), free (s after the cue with no duck: the drop punches through Senad's last syllable)].
     Raw (no soft-clip), like the vine boom. The music bed is cut under it (music.cuts). */
  // v15 (owner, Round 15 item 1: „remove the THCF sound"): the sting is gone (assets/sfx/thcf-feat-cut.mp3 stays on disk)
  stings: [],
  // one sound per cue in a list: [cue array name, file, volume, peak]
  sfxLists: [
    // v7: the cloth pull per mask is gone: the owner's vine boom (chokes below) is the one sound on each mask hit
    ["taps", "click-soft.mp3", 0.3, 0.073],               // v6: the thumb on the glass (v11: Senad's)
  ],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3",
    cold: "#2b4a6b", gold: "#F2B640" },
  // v2: the three heist lines are the big type, word for word with the voice (cream Plus Jakarta 800, two lines each, top band)
  hook: { lines: [["v01", "OVO JE", "PLJAČKA."], ["v02", "NEĆEMO", "PARE."], ["v03", "HOĆEMO", "FADE."]] },
  cast: {
    leader: "Haris",                                      // black dryer, kitchen-scissors fringe
    crew: ["Haris", "Emir", "Tarik", "Dino"],             // mask order left → right = unmask order
    cuts: ["crooked kitchen-scissors bowl fringe", "mullet with a big bald patch", "hard stepped fade", "shaved runway"],
    dryers: ["black", "pink", "white", "red"],
    barber: "Kenan", chair: "Senad",
  },
  /* v15 (owner, Round 15 item 3): HARIS's phone: his chat with Kenan, a month of his own unanswered messages (outgoing, right side),
     date stamps between them, nothing from Kenan; under the last one the small grey „Seen 23:47" (the same style as the closer's
     „Seen"). The generic dark DM look of the closer's „Moj frizer 💈" chat (lib/film.js #shr): no Instagram/WhatsApp/Viber/iMessage look.
     The texts: the owner's four (1. / 8. / 15. / 22. okt) + earlier ones from the v13 thread in between. [stamp, [bubbles]] */
  dm: { chat: "Kenan Barber 💈", sub: "Aktivan prije 3 h", look: "kenan", place: "Poruka…", time: "19:52", seen: "Seen 23:47",
    msgs: [["1. okt 14:12", ["Brate imaš termin?"]], ["3. okt 10:26", ["Termin?"]], ["4. okt 18:30", ["Termin??"]], ["6. okt 13:02", ["Ima li šta subota?"]],
      ["8. okt 11:05", ["Halo?"]], ["11. okt 20:41", ["Brate termin", "Kenane"]], ["15. okt 09:17", ["Kenane??"]], ["17. okt 16:48", ["Kenane brate"]],
      ["19. okt 21:33", ["???"]], ["22. okt 23:40", ["Zadnji put pitam."]]] },
  lock: { date: "petak, 23. oktobar", time: "19:52" },
  // lib/screens.js reads window.CHAIRO when it loads
  // v5: SENAD's „Zakazano" (lib/screens.js done(), copy from the design board): Fade 15 KM, petak 19:30 – 20:00 (he is in the
  // chair now: the phones say 19:52). The four's phones (Haris's POV) show the next free slot, 20:00 – 20:30: `bookingNext`.
  booking: { appFont: "Plus Jakarta Sans", statusTime: "19:52",
    barbers: [{ name: "Kenan", sub: "Tvoj frizer", next: "Petak u 19:30", look: "kenan" }], barberPick: 0,
    days: [{ label: "Petak", sub: "23. oktobar", long: "Petak, 23. oktobar", phrase: ["u ", "petak"] }], dayPick: 0,
    timesPick: ["19:30"], timePick: 0,
    done: { label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Petak, 23. oktobar"], ["Vrijeme", "19:30 – 20:00"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Brko Barber, Ferhadija 12", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo" } },
};
// the CTA voice lines go last (lib/cta.js is loaded before this file, in index.html and in tools/build.mjs)
window.Z.bookingNext = { timesPick: ["20:00"], row: ["Vrijeme", "20:00 – 20:30"] };   // v5: the robbers' booking (the slot after Senad's)
/* v6: Haris's whole client booking flow (lib/screens.js flow() + done(), the design board's screens and copy; README §6: pick the
   barber → the day → the time → „Zakazano"). Laid over Z.booking for his phone only (lib/phones.js F). Kenan is the shop's only
   barber in this film, so one card. The free times are the ones after Senad's 19:30. */
window.Z.bookingFlow = {
  who: "Kod koga ćeš?", does: "mi radi", serviceTitle: "fade",
  barbers: [{ name: "Kenan", sub: "Tvoj frizer", next: "Petak u 20:00", look: "kenan" }], barberPick: 0,
  chips: [], activeChip: 0, services: [], searchLabel: "Traži uslugu", continueLabel: "Nastavi",
  days: [{ label: "Petak", sub: "23. oktobar", long: "Petak, 23. oktobar", phrase: ["u ", "petak"] },
    { label: "Subota", sub: "24. oktobar", long: "Subota, 24. oktobar", phrase: ["u ", "subotu"] },
    { label: "Ponedjeljak", sub: "26. oktobar", long: "Ponedjeljak, 26. oktobar", phrase: ["u ", "ponedjeljak"] }],
  dayStart: 0, dayPick: 0, durationMin: 30,
  timesStart: [], timesPick: ["20:00", "20:30", "21:00", "21:30"], timePick: 0,
  otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
  doneRow: ["Vrijeme", "20:00 – 20:30"],
};
// v8: no shared CTA voice lines (ChairoCTA.vo): this film's CTA lines are in vo[] above
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
