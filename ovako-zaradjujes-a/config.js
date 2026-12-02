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
    // the hook: the narrator (a host, not a barber) in a close-up, the big type IS the line
    { id: "v01", gap: 0.12, say: "Frizeru, ovako zarađuješ više.", noCap: true },
    // before → after in the shop (the picture tells it; no subtitles in this sample)
    { id: "v02", gap: 0.4, say: "Dok ti šišaš, klijenti sami zakazuju.", noCap: true },
    // the client gets the reminder at home
    { id: "v03", gap: 0.6, say: "A aplikacija ih podsjeti da ne zaborave.", noCap: true },
  ],
  maxLength: 15,
  endHold: 0,
  endSeconds: 0,

  /* ---------- 3. music ----------
     false                                  voice + sound effects only
     { synth: true, bpm: 92, volume: 0.5 }  a warm synthesized bed (tools/build.mjs → "music"), ducked under the voice
     { file: "assets/audio/bed.mp3", volume: 0.4 }   your own track, ducked under the voice */
  music: { synth: true, bpm: 116, volume: 0.55 },  // the poziv groove (marimba, upright bass, claps, shaker), pushed to 116 for the toon energy

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ----------
     L.s(id) line start · L.e(id) line end · L.w(id, "word") the moment that word starts · L.endHold */
  cues: (L) => {
    const c = {};
    // 1. hook: word 1 is up on frame 0 (the thumbnail), the rest slam in as spoken
    c.hookWords = ["Frizeru,", "ovako", "zarađuješ", "više."].map((w, i) => (i ? L.w("v01", w) - 0.03 : 0));
    c.brows = L.w("v01", "više.") - 0.05;          // her brows lift on "više"
    c.point = L.w("v01", "više.") + 0.1;           // she starts pointing at the shop
    c.musicIn = 0;
    // 2. the shop: camera eases over while she points; BEFORE (Kenan typing, client annoyed), then the wipe to AFTER
    c.toShop = L.e("v01") - 0.25;                  // the camera move starts as the line ends
    c.shopIn = c.toShop + 1.3;                     // the move has settled
    c.lift1 = L.s("v02");                          // the groove lifts here
    c.buzz = c.toShop + 0.25;                      // his phone buzzes (BEFORE)
    c.dm1 = c.toShop + 0.45; c.dm2 = c.toShop + 0.85;
    c.wipe1 = L.w("v02", "klijenti") - 0.15;       // BEFORE → AFTER (soft panel wipe, same framing)
    c.wipeD = 0.55;
    c.push1 = L.w("v02", "zakazuju.") - 0.2;       // his phone on the station lights up by itself: "Novi termin"
    c.rowIn = c.push1;                             // (music: the bell)
    // 3. home: Mirza on the couch gets the reminder
    c.wipe2 = L.s("v03") - 0.3;
    c.push2 = L.w("v03", "podsjeti") - 0.1;
    c.ohRight = L.w("v03", "zaborave.") - 0.15;   // "oh right" face
    c.thumb = L.w("v03", "zaborave.") + 0.2;      // thumbs up
    // brand close: ink comes down, the chair draws itself, Chairo, chairo.app
    c.brand = L.e("v03") + 0.2;
    c.endLogo = c.brand + 0.35;
    c.endWord = c.endLogo + 0.45; c.endUrl = c.endLogo + 0.75;
    c.filmEnd = c.endUrl + 2.1;
    return c;
  },

  /* ---------- 5. sound effects ----------
     [cue name or seconds, file in assets/sfx, offset (s), volume, peak (s into the file)]
     One sound per story beat; never stack. */
  sfx: [
    ["toShop", "whoosh-short.mp3", 0.3, 0.22, 0.162],
    ["buzz", "buzz-0.42.wav", 0, 0.5, 0],
    ["wipe1", "flip-a.mp3", 0.2, 0.3, 0.05],
    ["push1", "notification.mp3", 0, 0.42, 0.229],
    ["wipe2", "flip-a.mp3", 0.2, 0.3, 0.05],
    ["push2", "buzz-0.25.wav", 0, 0.5, 0],
    ["thumb", "pop.mp3", 0, 0.35, 0.12],
    ["endWord", "chime.mp3", 0, 0.42, 0.42],
  ],
  ambience: [["shop-ambience.mp3", "toShop", "wipe2", 0.14]],
  sfxLists: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3" },
  hook: { words: ["FRIZERU,", "OVAKO", "ZARAĐUJEŠ", "VIŠE."] },
  dms: ["Ima li termin sutra?", "Brate, jesi tu?"],               // generic messenger bubbles (BEFORE)
  push1: { title: "Novi termin", body: "Mirza: Fade, pet 23.10. u 17:00", when: "sada" },   // barber push (app truth)
  push2: { title: "Sutra imaš termin", body: "Fade · Kenan, sutra u 17:00", when: "sada" },  // client reminder
  brandClose: { word: "Chairo", url: "chairo.app" },
  warm: "#E8C46A",

  // lib/screens.js reads window.CHAIRO when it loads (portrait() and the stock booking screens)
  booking: { appFont: "Plus Jakarta Sans", statusTime: "16:44", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
