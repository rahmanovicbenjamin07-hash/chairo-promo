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
  voice: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+0%" }, // animatic stand-in; final = recording / ElevenLabs v3 takes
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
    // ---- 1. hook: the question + the answer nobody knows (big type on the cream ground, the phone already below) ----
    { id: "v01", gap: 0.3, say: "Znaš li koji ti je dan najjači u sedmici?", noCap: true }, // the big type IS the line
    { id: "v02", gap: 0.5, say: "Većina frizera ne zna.", noCap: true },
    // ---- 2. the app: Analitika, Posao → the busiest day, then the quietest ----
    { id: "v03", gap: 0.6, say: "U Analitici vidiš zaradu i najpuniji dan.", noCap: true },
    { id: "v04", gap: 0.55, say: "A najmirniji dan? Taj možda ne trebaš ni raditi.", noCap: true }, // payoff
    // ---- 3. CTA straight after the payoff (poziv wording; code from komentar/ §10 via poziv/) ----
    { id: "v05", gap: 0.7, say: "Hoćeš li je za svoj salon?", noCap: true },
    { id: "v06", gap: 0.2, say: "Napiši frizer u komentar… | i dobij je besplatno!", noCap: true },
    // ---- 4. brand close: chair draws, no voice ----
  ],
  maxLength: 36,  // the build fails if the film would run longer (seconds); user OK past 30 s for the CTA
  endHold: 1.4,   // min hold after the last word; cues.brand also keeps the big FRIZER card readable ≥ 2.8 s
  endSeconds: 4.2, // how long the end card stays (0 = no end card)

  /* ---------- 3. music ----------
     false                                  voice + sound effects only
     { synth: true, bpm: 92, volume: 0.5 }  a warm synthesized bed (tools/build.mjs → "music"), ducked under the voice
     { file: "assets/audio/bed.mp3", volume: 0.4 }   your own track, ducked under the voice */
  music: { synth: true, bpm: 108, volume: 0.46 }, // poziv v2 arrangement (build.mjs): kick + claps + shaker + 8th bass, lifts on the payoffs, biggest under the CTA

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ----------
     L.s(id) line start · L.e(id) line end · L.w(id, "word") the moment that word starts · L.endHold */
  cues: (L) => {
    const c = {};
    const B = 60 / 108, snap = (t, notBefore) => { let x = Math.round(t / B) * B; if (x < notBefore) x = Math.ceil(t / B) * B; return x; };
    // 1. hook (frame 0: cream ground, the question's first word, the phone with Analitika already below)
    c.hookIn = 0;
    c.musicIn = 0;
    c.hookWords = ["Znaš", "li", "koji", "ti", "je", "dan", "najjači", "u", "sedmici?"].map((w, i) => (i ? L.w("v01", w) - 0.04 : 0));
    c.v02Words = ["Većina", "frizera", "ne", "zna."].map((w) => L.w("v02", w) - 0.04);
    c.hookOut = L.s("v02") - 0.12;            // the question dissolves just before the answer lands
    // 2. the app: the phone grows to full frame, header first, then the stripes
    c.zoom = L.s("v03") - 0.35;               // the answer dissolves, the phone grows (one continuous move)
    c.zoomD = 1.0;
    c.header = c.zoom + c.zoomD;              // "Analitika · Posao · Ova sedmica" readable, held ≥ 0.4 s
    c.stripeZar = Math.max(L.w("v03", "zaradu") - 0.15, c.header + 0.4);          // band over ZARADA 255 KM
    c.stripeBars = Math.max(L.w("v03", "najpuniji") - 0.25, c.stripeZar + 1.1);   // band sweeps the week and rests on Petak
    c.barsD = 0.9;
    c.lift1 = c.stripeBars + c.barsD - 0.2;   // music lifts as the best day lights up
    c.scroll = Math.max(L.s("v04") - 0.05, c.stripeBars + c.barsD + 0.35);        // the page scrolls to "Kad je najviše posla"
    c.scrollD = 0.7;
    c.rowIn = c.scroll;                       // second music lift
    c.stripeBusy = c.scroll + c.scrollD + 0.05;                                   // band over "Najviše posla · Petak, 16–19 h"
    c.stripeQuiet = Math.max(L.w("v04", "najmirniji") - 0.1, c.stripeBusy + 0.85); // band over "Najmirnije · Utorak, 9–11 h"
    c.quietD = 0.8;
    // 3. CTA straight after the payoff (cue names as in poziv/komentar)
    c.cta = snap(L.s("v05") - 0.3, c.stripeQuiet + c.quietD + 0.2);
    c.free = Math.max(c.cta + 0.3, L.s("v05") + 0.05);   // kicker "Besplatno / za tvoj salon" with the question
    c.pill = L.s("v06") - 0.25;
    c.keysAt = L.w("v06", "frizer") - 0.05;
    c.keys = [0, 1, 2, 3, 4, 5].map((i) => c.keysAt + i * 0.085);
    c.post = Math.max(L.w("v06", "i dobij") - 0.1, c.keys[5] + 0.3);
    c.final = c.post + 0.45;                  // big FRIZER lands under "i dobij je besplatno"
    c.chip = Math.max(L.w("v06", "besplatno") - 0.05, c.final + 0.45);
    c.pings = [];
    // 4. brand close, LAST: FRIZER card readable ≥ 2.8 s, then the chair draws, "Chairo", two lines, chairo.app
    c.brand = snap(Math.max(L.e("v06") + L.endHold, c.final + 2.8, c.chip + 0.45 + 2.0), L.e("v06"));
    c.endLogo = c.brand + 0.15;
    c.logoDraw = c.brand + 0.4;
    c.endWord = c.brand + 0.75;
    c.endLines = c.brand + 1.0;
    c.endLine2 = c.brand + 1.2;
    c.endUrl = c.brand + 1.35;
    return c;
  },

  /* ---------- 5. sound effects ----------
     [cue name or seconds, file in assets/sfx, offset (s), volume, peak (s into the file)]
     One sound per story beat; never stacked. */
  sfx: [
    ["zoom", "whoosh-short.mp3", 0.1, 0.4, 0.162],       // the phone grows
    ["stripeBars", "sparkle.mp3", 0.25, 0.22, 0.1],      // the best day lights up
    ["scroll", "flip-a.mp3", 0.05, 0.25, 0],             // the page scrolls (plain, quiet)
    ["stripeQuiet", "pop.mp3", 0.1, 0.3, 0.12],          // the quiet day
    ["cta", "whoosh-short.mp3", 0.1, 0.35, 0.162],
    ["post", "pop.mp3", 0, 0.35, 0.12],                  // one pop on send
    ["final", "impact-bass-1.mp3", 0.05, 0.3, 0.073],    // the big FRIZER lands
    ["endWord", "chime.mp3", 0, 0.42, 0.42],             // one soft chime when "Chairo" lands
  ],
  ambience: [],
  sfxLists: [["keys", "key-press.mp3", 0.3, 0]],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3" },
  hook: { q: ["Znaš li koji ti", "je dan najjači", "u sedmici?"], a: ["Većina frizera", "ne zna."] },
  // app screens are copied verbatim from dizajn.html §4 (lib/dz.js, tools/dz-extract.py): Posao (Sedmica) → Posao · skrol
  endCard: { word: "Chairo", lines: ["Znaj svoj najjači dan.", "Sve u Analitici."], url: "chairo.app", drawDuration: 1.0, drawStagger: 0.07 },

  // lib/screens.js reads window.CHAIRO when it loads (portrait() and the stock booking screens)
  booking: { appFont: "Plus Jakarta Sans", statusTime: "09:41", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
