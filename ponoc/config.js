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
  voice: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+8%", tempo: 1.05 }, // tempo: atempo after the TTS (pitch kept), mild (≤ ×1.05)
  /* Stand-ins per speaker (round 2: Bosnian voices only, every line transcribed back; REVIEW.md round 2).
     Final = the owner's recording or ElevenLabs v3 per line (TTS-PROMPTS.md). */
  voices: {
    nar:   { id: "bs-BA-VesnaNeural", rate: "+14%" },                     // narrator (Katie in the final, as poziv)
    kenan: { id: "bs-BA-GoranNeural", rate: "+0%", pitch: "-6Hz" },        // half asleep: slower, lower
    mirza: { id: "bs-BA-GoranNeural", rate: "+16%", pitch: "+14Hz" },      // young, loud, cheerful: faster, higher
    zena:  { id: "bs-BA-VesnaNeural", rate: "+0%", pitch: "-6Hz" },       // dry, sleepy: lower than the narrator
  },

  /* ---------- 2. the script (NARACIJA.md is the readable copy; approved 2026-12-09) ---------- */
  vo: [
    // ---- 1. hook: the bedroom at night, both asleep (frame 0 readable moonlit blue) ----
    { id: "v01", who: "nar", gap: 0, say: "Zamisli da si frizer.", noCap: true },
    // round 3: three lines back to back (no gaps): v01 → v02a → v02b; v02b strong, disappointed, a bit angry ("a opet", the owner's wording)
    { id: "v02a", who: "nar", gap: 0, say: "Ponoć je, ti i žena…", cap: "Ponoć je, ti i žena…" },
    { id: "v02b", who: "nar", gap: 0, say: "A opet telefon!", gain: 2.5,
      voice: { rate: "+22%", pitch: "-14Hz", volume: "+40%" } },     // edge-tts can't act: lower, faster, louder is as angry as it gets (final voice: TTS-PROMPTS.md)
    // gap = RE-HOOK: the ring starts on "A opet", the lamp clicks on "telefon!" (full warm light, the wife sits up glaring); Kenan reaches for the phone
    { id: "v03", who: "kenan", gap: 0.5, say: "Halo…?", cap: "Halo?" },
    // round 3: the call flows like a real phone chat, 0.1–0.25 s between lines (gaps are now real silence: build.mjs trims edge lines to the voice)
    { id: "v04a", who: "mirza", gap: 0.1, say: "Brate, jesi budan?" },
    { id: "v04b", who: "mirza", gap: 0.1, say: "Ima li šta sutra za fade?" },
    { id: "v05", who: "zena", gap: 0.12, say: "Reci mu da spavaš." },
    { id: "v06", who: "kenan", gap: 0.1, say: "Spavam, Mirza.", voice: { pitch: "-3Hz", rate: "-6%" } },
    { id: "v07", who: "mirza", gap: 0.1, say: "Dobro, u koliko onda?" },
    // gap = 2nd pattern break: the tape rewind, 00:12 → 23:59
    { id: "v08", who: "nar", gap: 1.15, say: "A mogao je zakazati sam.", noCap: true },
    // gap = Mirza books: Kenan → Fade → sutra → 17:00 → Zakaži → "Zakazano" (taps, no voice)
    { id: "v09", who: "nar", gap: 2.2, say: "U ponoć, za deset sekundi. | A ti spavaš." },
    { id: "v10", who: "nar", gap: 0.6, say: "Ujutru samo vidiš, novi termin.", noCap: true },
    { id: "v11", who: "nar", gap: 0.2, say: "Klijenti zakazuju sami. | Tvoj telefon šuti." },
    // ---- the CTA lines are added below from lib/cta.js (ChairoCTA.vo): shared Katie takes in assets/vo/cta/ ----
  ],
  maxLength: 40,
  endHold: 0,
  endSeconds: 0,

  /* ---------- the end: CTA + brand close (lib/cta.js, README → "End CTA") ----------
     mode   "comment": "Napiši frizer u komentar… i dobij je besplatno!" (comment pill)
            "dm":      "Pošalji nam frizer u DM… i dobij je besplatno!" (DM thread; stand-in voice until assets/vo/cta/cta-dm.mp3 exists)
     ask    true: "Hoćeš li je za svoj salon?" first · closeLines: the two lines under "Chairo" on the brand close
     more:  names / words (the sender stream), lines { l1, l2 }, kicker, chip, bpm (snap the close to the beat), hold */
  cta: { mode: "comment", ask: true, closeLines: ["Klijenti zakazuju sami.", "Ti spavaš."] },

  /* ---------- 3. music ----------
     false                                  voice + sound effects only
     { synth: true, bpm: 92, volume: 0.5 }  a warm synthesized bed (tools/build.mjs → "music"), ducked under the voice
     { file: "assets/audio/bed.mp3", volume: 0.4 }   your own track, ducked under the voice */
  music: { synth: true, bpm: 108, volume: 0.46 }, // poziv's energetic groove; the drums drop in on the lamp click (cues.hit)

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ----------
     L.s(id) line start · L.e(id) line end · L.w(id, "word") the moment that word starts · L.endHold */
  cues: (L) => {
    const c = {};
    const B = 60 / 108, snap = (t, notBefore) => { let s = Math.round(t / B) * B; if (s < notBefore) s = Math.ceil(t / B) * B; return s; };
    // 1. hook: moonlit bedroom, both asleep, the hook box lands word by word (word 1 on frame 0)
    c.hookWords = ["Zamisli", "da", "si", "frizer."].map((w, i) => (i ? L.w("v01", w) - 0.04 : 0));
    c.hookOut = L.s("v02a") - 0.08;            // the hook box is gone before "Ponoć je, ti i žena…" (its subtitle takes over)
    // round 3: the ring starts on "A opet": cut to his phone ringing on the nightstand (00:12, "Mirza")
    c.ring = L.s("v02b") - 0.03;
    c.rings = [c.ring];                       // one double ring; he answers before a second one
    c.stir = c.ring;                           // Kenan frowns in his sleep (seen when we're back on the bed)
    // RE-HOOK: the lamp clicks ON "telefon!" → full warm light, the wife sits up glaring; 3-frame freeze; the music drops in
    c.hit = L.w("v02b", "telefon!") - 0.02;
    c.freeze = 0.1;
    c.grab = c.hit + 0.3;                      // Kenan's arm goes to the nightstand, the phone to his ear
    c.ear = c.grab + 0.75;
    // 2. the call: split, Mirza on top
    c.split = Math.max(L.s("v03") - 0.2, c.ear - 0.1);
    c.splitDur = 0.6;
    c.capUp = c.split;                         // subtitles move up under the seam while the split is on
    c.chip = L.w("v04b", "Ima");               // Mirza digs in the chips bag between the lines
    c.turnAway = L.s("v05") - 0.1;             // the wife: "not looking at him"
    c.glare2 = L.s("v07") ;                    // she turns back and glares at Kenan
    // 2nd pattern break: the tape rewind, 00:12 → 23:59 (things fly backwards)
    c.rewind = L.e("v07") + 0.12;
    c.rewindD = 1.0;
    // 3. same night, 23:59: Mirza in his bed books himself
    c.mroom = c.rewind + c.rewindD;            // Mirza's room fills the frame
    c.phoneUp = Math.max(L.w("v08", "zakazati") - 0.15, c.mroom + 0.35);
    c.tapB = c.phoneUp + 0.5;                  // 1/3 Kenan → Nastavi
    c.svc = c.tapB + 0.3;                      // 2/3 the service drum rolls to Fade
    c.tapS = c.tapB + 0.65;                    // Nastavi
    c.tRoll = c.tapS + 0.3;                   // 3/3 sutra: the time drum rolls to 17:00
    c.free = c.tRoll + 0.45;                   // the stripe over 17:00
    c.tapZ = c.free + 0.5;                     // Zakaži · 15 KM
    c.done = c.tapZ + 0.18;                    // "Zakazano" lands (the stamp)
    c.doneStripe = c.done + 0.55;
    // 4. back in the bedroom (night, both asleep, his phone dark); the wife pulls the blanket over him
    c.bed2 = Math.max(L.s("v09") - 0.2, c.done + 0.75);
    c.blanket = L.w("v09", "A") - 0.05;
    // 5. morning: sun, Kenan stretches, the wife brings coffee; his lock screen: "Novi termin"
    c.morning = Math.max(L.e("v09") + 0.05, L.s("v10") - 0.3); // never while "A ti spavaš." is still on screen
    c.stretch = c.morning + 0.05;
    c.coffee = c.stretch + 0.7;               // round 2: stretch first, the coffee as his arms come down, then the phone
    c.lockAM = Math.max(L.w("v10", "novi") - 0.3, c.coffee + 0.75);
    c.ban = Math.max(L.w("v10", "novi") - 0.12, c.lockAM + 0.3);
    c.bell = c.ban + 0.1;
    // 6. Raspored: his phone unlocks onto Thursday, Mirza's 17:00 row with the white stripe
    c.rasp = Math.max(L.s("v11") - 0.1, c.ban + 0.8);
    c.rowStripe = L.w("v11", "zakazuju") - 0.05;
    c.proof = L.w("v11", "Tvoj") - 0.05;      // a chained band over the other rows booked in the app
    // the CTA + brand close (lib/cta.js)
    Object.assign(c, window.ChairoCTA.cues(L, window.Z.cta, { start: L.e("v11") + 0.15 }));
    return c;
  },

  /* ---------- 5. sound effects ----------
     [cue name or seconds, file in assets/sfx, offset (s), volume, peak (s into the file)]
     The peak is placed one frame after its picture. One sound per story beat; never stack. */
  sfx: [
    ["hit", "click-soft.mp3", 0, 0.9, 0.073],      // the lamp click (the music drops in on the same frame)
    ["grab", "flap-short.wav", 0.3, 0.18, 0],       // the phone off the nightstand (soft)
    ["rewind", "dj-rewind.wav", 0, 0.85, 0],        // DJ vinyl rewind (CC0, richienoodles, freesound.org/people/richienoodles/sounds/178555), the music stops under it
    ["tapB", "click-soft.mp3", 0, 0.6, 0.073],
    ["tapS", "click-soft.mp3", 0, 0.6, 0.073],
    ["tapZ", "click-soft.mp3", 0, 0.7, 0.073],
    ["done", "thud.wav", 0, 0.5, 0],               // the stamp
    ["blanket", "flap-short.wav", 0, 0.3, 0],
    ["ban", "haptic.wav", 0.1, 0.55, 0],           // the push buzzes in his hand
    ["rasp", "click-soft.mp3", 0, 0.45, 0.073],
    ["cta", "whoosh-short.mp3", 0.1, 0.3, 0.162],
    ["ctaPost", "pop.mp3", 0, 0.35, 0.12],
    ["endWord", "chime.mp3", 0, 0.42, 0.42],
  ],
  ambience: [["room-night.wav", 0, "hit", 0.5], ["room-night.wav", "bed2", "morning", 0.4]],
  sfxLists: [["rings", "ring.wav", 0.16, 0], ["ctaKeys", "key-press.mp3", 0.3, 0]],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3" },
  hook: { lines: ["Zamisli da si", "frizer."] },
  night: { time: "00:12", date: "Četvrtak, 10. decembar", caller: "Mirza", rewindFrom: "00:12", rewindTo: "23:59" },
  morning: { time: "07:30", date: "Četvrtak, 10. decembar" },
  push: { title: "Novi termin", body: "Mirza: Fade, čet 10.12. u 17:00" },
  rasp: { date: "Četvrtak, 10. decembar", count: "6 termina · 91 KM", clock: "07:31",
    days: [["Pon", "7"], ["Uto", "8"], ["Sri", "9"], ["Čet", "10"], ["Pet", "11"], ["Sub", "12"]], day: 3 },

  // lib/screens.js reads window.CHAIRO when it loads (portrait() and the stock booking screens)
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "23:59",
    barbers: [{ name: "Kenan", sub: "Fade, brada", next: "Sutra u 17:00", look: "kenan" }],
    services: [
      { name: "Klasično", sub: "30 min", price: "12 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Fade + brada", sub: "45 min", price: "20 KM" },
    ],
    serviceStart: 0, servicePick: 1, barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 3 }, { label: "Brada" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Sutra", sub: "10. decembar", long: "Četvrtak, 10. decembar", phrase: ["", "sutra"] },
      { label: "Petak", sub: "11. decembar", long: "Petak, 11. decembar", phrase: ["u ", "petak"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["15:00", "16:00", "17:00", "17:30", "18:30"],
    timesPick: ["15:00", "16:00", "17:00", "17:30", "18:30"],
    timePick: 2,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Kenan", " mi radi", "fade", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Četvrtak, 10. decembar"], ["Vrijeme", "17:00 – 17:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Brko Barber", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
// the CTA voice lines go last (lib/cta.js is loaded before this file, in index.html and in tools/build.mjs)
window.Z.vo.push(...window.ChairoCTA.vo(window.Z.cta));
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
