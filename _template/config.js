/* config.js — THE source of truth for this film. Every on-screen string, colour, voice line and sound lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     node tools/build.mjs     → speaks / reads the voice, writes timing.js, mixes assets/audio/mix.wav

   How time works: there are NO hand-typed seconds for the picture. The voice decides the timing.
   build.mjs measures every spoken word, then calls cues(L) below, so a cue like "the finger taps when he says
   'zakaže'" is written as L.w("v04", "zakaže"). Change a line, rebuild, and the picture follows.

   See README.md → "Voiceover" for the three voice modes. */
window.Z = {
  /* ---------- 1. the voice (pick ONE) ----------
     a) free stand-in, no account (Microsoft neural voices, needs `pip3 install edge-tts`):
          { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+12%" }        (female; male: "bs-BA-GoranNeural")
     b) ElevenLabs text-to-speech (needs ELEVENLABS_API_KEY in ../.env):
          { provider: "elevenlabs", id: "<voice id>", model: "eleven_multilingual_v2", language: "bs",
            settings: { stability: 0.45, similarity_boost: 0.8, style: 0, use_speaker_boost: true } }
     c) a recording (words: node tools/transcribe.mjs <file>), in one of three layouts:
        c1) one take, every line and speaker in script order (film keeps your pauses, gap ignored):
          { provider: "recording", file: "snimak/naracija.m4a", words: "snimak/naracija.json" }
        c2) one take per speaker (vo[].who); lines cut out of each at the pauses, laid out with gap:
          { provider: "recording", files: { nar: { file: "snimak/nar.m4a", words: "snimak/nar.json" },
                                            barber: { file: "snimak/barber.m4a", words: "snimak/barber.json" } } }
        c3) one file per line ({id} = line id, words in <same name>.json), trimmed to the speech, laid out with gap:
          { provider: "recording", lines: "snimak/tts/{id}.mp3", tempo: { nar: 1.1 } }   (tempo: a number or per who)
            per line: file (own take instead of {id}), from / to (file seconds: skip a breath), head / tail (seconds
            kept around the speech), tempo, join: true (continue the previous line's take, same file, no gap / fade)
     tempo: 1.08 speeds a TTS voice up after generation without re-speaking it (edge / elevenlabs; c3 too). */
  voice: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+10%" },
  /* Several speakers in a TTS draft: give each line a who and a voice per who here; each line is spoken with
     { ...voice, ...voices[line.who] } (a changed voice re-speaks only its lines). Recording mode ignores this.
     voices: { nar: { id: "bs-BA-VesnaNeural" }, barber: { id: "bs-BA-GoranNeural", rate: "+8%" } }, */

  /* ---------- 2. the script (also kept readable in NARACIJA.md) ----------
     id     stable name, used by cues and the cache (assets/vo/<id>.mp3)
     say    exactly what is spoken. "|" splits the subtitle into chunks and is not spoken.
     who    speaker (optional): picks voices[who] for TTS, the take in voice.files, the tempo in voice.tempo
     gap    seconds of silence BEFORE the line (TTS and per-speaker / per-line recordings; one take keeps its own pauses)
     cap    the subtitle text when it should differ from say (same "|" chunks)
     noCap  no subtitle for this line (house rule: during an app demo the app does the talking) */
  vo: [
    // ---- 1. the hook: the viewer's problem ----
    { id: "v01", gap: 0.35, say: "Zamisli da si frizer.", noCap: true }, // the big type IS the line
    { id: "v02", gap: 0.3, say: "Klijenti ti pišu cijeli dan… | a ti samo želiš šišati." },
    // ---- 2. the turn ----
    { id: "v03", gap: 0.45, say: "Chairo je tu da pomogne.", noCap: true },
    // ---- 3. the app: one selling point ----
    { id: "v04", gap: 0.35, say: "Klijent sam zakaže termin… | a ti ga samo vidiš u rasporedu.", noCap: true },
    // ---- 4. the CTA lines are added below from lib/cta.js (ChairoCTA.vo): shared recordings in assets/vo/cta/ ----
  ],
  maxLength: 40,  // the build fails if the film would run longer (seconds); 30 s story + the CTA (owner OK past 30 for the CTA)
  endHold: 0,     // the CTA sets the film length itself (cues.filmEnd = the brand close's last frame)
  endSeconds: 0,

  /* ---------- the end: CTA + brand close (lib/cta.js, README → "End CTA") ----------
     mode   "comment": "Napiši frizer u komentar… i dobij je besplatno!" (comment pill)
            "dm":      "Pošalji nam frizer u DM… i dobij je besplatno!" (DM thread; stand-in voice until assets/vo/cta/cta-dm.mp3 exists)
     ask    true: "Hoćeš li je za svoj salon?" first · closeLines: the two lines under "Chairo" on the brand close
     more:  names / words (the sender stream), lines { l1, l2 }, kicker, chip, bpm (snap the close to the beat), hold */
  // the end: the glass quick CTA, the same in every film, no logo (owner 2026-12-11). The old logo-draw close: mode "comment", ask: true, closeLines.
  cta: { mode: "comment", quick: true, glass: true, glassDark: 0.5, glassBlur: 14, ask: false, kicker: false, lines: { l1: "Napiši", l2: "u komentar" },
    url: "chairo.app", zIndex: 75, chip: "i dobij aplikaciju besplatno" },

  /* ---------- 3. music ----------
     false                                  voice + sound effects only
     { synth: true, bpm: 92, volume: 0.5 }  a warm synthesized bed (tools/build.mjs → "music"), ducked under the voice
     { file: "assets/audio/bed.mp3", volume: 0.4 }   your own track, ducked under the voice */
  music: { synth: true, bpm: 92, volume: 0.5 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ----------
     L.s(id) line start · L.e(id) line end · L.w(id, "word") the moment that word starts · L.endHold */
  cues: (L) => {
    const c = {};
    // 1. hook
    c.hookIn = 0;
    c.hookWords = ["Zamisli", "da", "si", "frizer."].map((w, i) => (i ? L.w("v01", w) - 0.04 : 0)); // word 1 is up on frame 0 (the thumbnail)
    c.pings = [0, 1, 2].map((i) => L.s("v02") + 0.1 + i * 0.45); // messages pile up while he says it
    c.wish = L.w("v02", "šišati.") - 0.05;
    // 2. turn → phone
    c.phoneIn = L.s("v03") - 0.3;
    c.musicIn = c.phoneIn; // the synth bed starts here (before: voice + room only)
    // 3. the app: a new booking lands in the schedule
    c.tap = L.w("v04", "zakaže") - 0.05;
    c.rowIn = c.tap + 0.04;
    c.wave = L.w("v04", "rasporedu.") - 0.1; // the white stripe passes over the new row
    // 4. CTA: the glass quick CTA (cta, ctaAll, filmEnd from lib/cta.js); start = when the glass comes down
    Object.assign(c, window.ChairoCTA.cues(L, window.Z.cta, { start: L.e("v04") + 0.15 }));
    return c;
  },

  /* ---------- 5. sound effects ----------
     [cue name or seconds, file in assets/sfx, offset (s), volume, peak (s into the file)]
     The peak is placed one frame after its picture. One sound per story beat; never stack. */
  sfx: [
    ["phoneIn", "whoosh-short.mp3", 0.1, 0.45, 0.162],
    ["tap", "click-soft.mp3", 0, 0.7, 0.073], ["tap", "haptic.wav", 0, 0.5, 0],
    // (no sound on rowIn: the row answers the tap at once, so the tap click is that beat; never stack)
    ["wave", "sparkle.mp3", 0, 0.25, 0.1],
    // the CTA (lib/cta.js cues)
    ["cta", "whoosh-short.mp3", 0.1, 0.3, 0.162],
    ["ctaAll", "pop.mp3", 0, 0.35, 0.12],
  ],
  // looping room tone under a stretch: [file, from cue, to cue, volume]
  ambience: [["shop-ambience.mp3", "hookIn", "phoneIn", 0.24]],
  // one sound repeated at a list of cue times: [cue array name, file, volume, peak]
  sfxLists: [["pings", "pop.mp3", 0.32, 0.12]],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3" },
  hook: { lines: ["Zamisli da si", "frizer."], chats: ["Ima li termin sutra?", "Možeš li u 5?", "Brate jesi tu?"] },
  app: {
    title: "Danas", sub: "Pet, 13. nov",
    rows: [["09:00", "Haris", "Fade"], ["10:30", "Emir", "Brada"], ["13:00", "Adnan", "Fade + brada"]],
    newRow: ["17:30", "Mirza", "Fade · novi termin"],
  },

  // lib/screens.js reads window.CHAIRO when it loads (portrait() and the stock booking screens)
  booking: { appFont: "Plus Jakarta Sans", statusTime: "16:44", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
// the CTA voice lines go last (lib/cta.js is loaded before this file, in index.html and in tools/build.mjs)
window.Z.vo.push(...window.ChairoCTA.vo(window.Z.cta));
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
