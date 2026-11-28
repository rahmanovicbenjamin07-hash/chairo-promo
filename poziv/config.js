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
     c) your own recording (one take, optionally voice-changed), timing from a transcript:
          { provider: "recording", file: "snimak/naracija.m4a", words: "snimak/naracija.json" }
     d) your own recordings, one take per speaker (lines cut out of each at the pauses, laid out on the film with gap):
          { provider: "recording", files: { nar: { file, words }, kenan: { file, words }, … } }
     e) one file per line ({id} = line id; words in <same name>.json from tools/transcribe.mjs; trimmed to the speech, laid out with gap):
          { provider: "recording", lines: "snimak/tts/{id}.mp3" }        (line.head / line.tail: seconds kept around the speech;
                                                                           line.from / line.to: file seconds, to skip a breath)
     tempo: 1.08 speeds a TTS voice up after generation without re-speaking it (edge / elevenlabs only). */
  // v6: ElevenLabs v3 takes, one file per line (narrator Katie, Kenan Will, Senad older library voice; prompts in TTS-PROMPTS.md;
  // words: node tools/transcribe.mjs snimak/tts/<id>.mp3 → ElevenLabs Scribe).
  // tempo: the v3 takes are slower than the v5 recordings (film 43.96 s at ×1, over maxLength 40); atempo, pitch kept. Senad stays slower (old man).
  voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", tempo: { nar: 1.12, kenan: 1.1, senad: 1.05 } },
  // v5 alternative: the user's own voice, one take per speaker (transcripts: node tools/transcribe.mjs snimak/<name>.m4a --free):
  // voice: { provider: "recording", files: {
  //   nar:   { file: "snimak/narator.m4a", words: "snimak/narator.json" },
  //   kenan: { file: "snimak/kenan.m4a",   words: "snimak/kenan.json" },
  //   senad: { file: "snimak/senad.m4a",   words: "snimak/senad.json" },
  // } },
  // Edge stand-in fallback: voice: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+5%" } (+ voices{} below)

  /* Per-speaker stand-in voices: tools/build.mjs speaks each line with { ...voice, ...voices[line.who] } (edge / elevenlabs;
     a changed voice re-speaks only its lines). Recording mode ignores this (voice.files picks each speaker's take). */
  voices: {
    nar:   { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+5%" },  // narrator
    kenan: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+8%" },  // the barber, mid-cut, relaxed
    senad: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+0%" }, // older client on the phone (no 3rd bs voice)
  },

  /* ---------- 2. the script (also kept readable in NARACIJA.md) ----------
     id     stable name, used by cues and the cache (assets/vo/<id>.mp3)
     who    speaker: nar / kenan / senad (picks the stand-in voice from voices{})
     say    exactly what is spoken. "|" splits the subtitle into chunks and is not spoken.
     gap    seconds of silence BEFORE the line (TTS + one-take-per-speaker modes; a single one-take recording keeps its own pauses)
     cap    the subtitle text when it should differ from say (same "|" chunks)
     noCap  no subtitle for this line (house rule: during an app demo the app does the talking) */
  vo: [
    // ---- 1. hook: the shop, mid-cut ----
    // v9: v01 + v02 are ONE continuous take (snimak/tts/v01-02.mp3, "Zamisli da si frizer usred šišanja… i opet telefon!"):
    // v01 = file start → the pause after "frizer" (1.384–1.462 s in the file), v02 joins on sample-exact (no gap, no fade, one level).
    { id: "v01", who: "nar", gap: 0, head: 0.005, file: "snimak/tts/v01-02.mp3", to: 1.42, tail: 0, say: "Zamisli da si frizer.", noCap: true }, // the hook box IS the line; v6: voice on frame 0 (the take opens straight on the voiced "Z", no breath)
    // the phone rings (v3: no swoosh — the banner drop + ring is the one beat)
    { id: "v02", who: "nar", file: "snimak/tts/v01-02.mp3", join: true, say: "Usred šišanja, | i opet telefon!" }, // v9: rest of the one take (gap ignored) // picked by user 2026-11-28; v3 gap 0.45 → 0.35; v6 → 0.25 (TTS take: tighter hook), text as generated
    // ---- 2. the call (subtitled: still the story part, shop + phone in frame) ----
    { id: "v03", who: "kenan", gap: 0.74, say: "Reci, Senade." }, // v9: 0.55 → 0.74 so everything after the one-take opener moves exactly one beat (−0.556 s) earlier: the beat-snapped cuts (push, cut to dark, brand) keep their v8 places relative to the words                // gap = 2nd ring + accept tap (v6 0.7 → 0.55: the 2nd ring already plays under v02)
    // v3: v04 split in two (no word changes) so the 0.94 s TTS pause inside it becomes a 0.3 s gap
    { id: "v04a", who: "senad", gap: 0.2, to: 2.73, say: "Kenane, sine… ima li šta danas?", cap: "Kenane, sine, ima li šta danas?" }, // v6: TTS "..." pause; subtitle keeps the comma; to 2.73: drops the exhale after "danas?"
    { id: "v04b", who: "senad", gap: 0.1, from: 0.245, say: "Ma ja ti te aplikacije… ne znam.", cap: "Ma ja ti te aplikacije ne znam." }, // v5: the recording opens with "Ma"; v6 gap 0.3 → 0.1: the TTS take opens with a chuckle (from 0.245: skip the inhale before it; the "heh" + breath out stay)
    // ---- 3. the app: Raspored takes the frame ----
    { id: "v05", who: "kenan", gap: 0.2, say: "Čekaj da vidim…", noCap: true },
    { id: "v06", who: "kenan", gap: 0.55, say: "U dva?", noCap: true },         // gap = header, then the stripe over 14:00 Slobodno (v2: 0.9 → 0.55)
    { id: "v07", who: "senad", gap: 0.15, say: "Može.", noCap: true },         // voice only: the app keeps the frame (no split back)
    { id: "v08", who: "kenan", gap: 0.2, say: "Evo, upisujem te.", noCap: true }, // tap Zakaži on "Evo"
    // gap = Kome zakazuješ? → Gost → "Senad" → Dalje → row lands at 14:00 → stripe over it
    // ---- 4. payoff ----
    // v3: 2.05 → 2.33: the Gost tap moved earlier (−0.37), the typed name holds 0.4 s (+0.18), and the header count gets its own
    // tick + stripe after the landing before "Neko zove" (stripe over the G avatar + "gost")
    { id: "v09", who: "nar", gap: 2.0, say: "Neko zove… neko zakaže u aplikaciji.", noCap: true }, // "zakaže u aplikaciji": stripe over Mirza / Adnan / Dino's photo avatars
    // v3: v10 split in two (no word changes): the 0.9 s TTS pause becomes 0.35 s. v10a waits for the pull-back (gap 0.9).
    { id: "v10a", who: "nar", gap: 0.7, say: "A ti sve vidiš — na jednom mjestu.", cap: "A ti sve vidiš na jednom mjestu." },   // v6 0.9 → 0.7 (length): starts during the pull-back; shop at full light, then dims; the sveska rises to the centre
    { id: "v10b", who: "nar", gap: 0.35, say: "Bez sveske… i olovke.", cap: "Bez sveske i olovke." },               // the strike through sveska + pen
    // ---- 5. CTA right after the payoff (user note 2026-11-28), reused from komentar/ (#k-free kicker, FRIZER pill, big 3D FRIZER, stream) ----
    { id: "v11", who: "nar", gap: 0.6, say: "Hoćeš li je za svoj salon?", noCap: true }, // v3 0.7 → 0.8, v6 → 0.6 (length): room for the beat-snapped cut to dark after the strike
    { id: "v12", who: "nar", gap: 0.2, say: "Napiši frizer u komentar… | i dobij je besplatno!", noCap: true }, // user v2 wording 2026-11-28
  ],
  maxLength: 40,  // user OK to go past 30 s for the CTA (2026-11-28); the build fails if the film would run longer (seconds)
  endHold: 1.4,   // min hold after the last word; cues.brand also makes the big FRIZER card readable ≥ 2.8 s (v3)
  endSeconds: 3.45, // v9 3.4 → 3.45: the one-beat shift put endUrl on a different frame phase (check: chairo.app 1.96 s < 2.0 floor); v3 3.9 → 3.4 ---- 6. brand close, LAST: dark, the chair draws, "Chairo", "Jedan raspored." / "Za sve klijente.", chairo.app

  /* ---------- 3. music ----------
     false                                  voice + sound effects only
     { synth: true, bpm: 92, volume: 0.5 }  a warm synthesized bed (tools/build.mjs → "music"), ducked under the voice
     { file: "assets/audio/bed.mp3", volume: 0.4 }   your own track, ducked under the voice */
  music: { synth: true, bpm: 108, volume: 0.46 }, // v2: more drive — 16th shaker, 8th-note bass, kick + light claps from frame 0; lift at "Može." (cues.lift1), again at rowIn, biggest under the CTA, resolves on the brand close

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ----------
     L.s(id) line start · L.e(id) line end · L.w(id, "word") the moment that word starts · L.endHold */
  cues: (L) => {
    const c = {};
    // the three structural cuts (push, cut to dark, brand close) snap to the 108 BPM beat grid of the music (it starts at 0);
    // taps follow the voice and are never snapped. If rounding would land before the previous line's last word, round up.
    const B = 60 / 108, snap = (t, notBefore) => { let s = Math.round(t / B) * B; if (s < notBefore) s = Math.ceil(t / B) * B; return s; };
    // 1. hook (frame 0: shop at full light, clippers moving, phone in Kenan's hand with Raspored open)
    c.hookIn = 0;
    c.hookWords = ["Zamisli", "da", "si", "frizer."].map((w, i) => (i ? L.w("v01", w) - 0.04 : 0)); // word 1 up on frame 0
    c.ring = L.w("v02", "Usred");        // v9: the ring + banner start on "usred" (one take: no gap after v01 any more); v3: no swoosh
    c.hookOut = c.ring - 0.13;           // v9: the hook box starts its 0.12 s fade here → fully gone before the banner's first frame (v8 rule)
    c.musicIn = 0;                       // the bed starts on frame 0 and never drops
    // 2. the call
    c.accept = L.s("v03") - 0.35;        // thumb taps accept; green in-call pill
    c.rings = [c.ring, Math.min(c.ring + 1.6, c.accept - 1.0)]; // two rings before he picks up (each ring ≈ 0.95 s)
    c.notebook = L.w("v02", "telefon"); // Mirza's eyes flick to the open sveska on the counter
    c.split = c.accept + 0.02;           // the frame splits — Senad (at home, old phone at his ear) on top, the shop + phone below
    c.splitDur = 0.7;
    c.capV03 = c.split + c.splitDur - 0.1; // v3: "Reci, Senade." waits until the seam has settled (no box floating over Mirza)
    c.glance = L.s("v04a") + 0.2;        // Mirza glances at the phone while Senad talks
    c.glanceBack = L.e("v04b") - 0.2;
    // 3. the app
    c.pushD = 1.1;
    c.phoneIn = snap(L.s("v05") - 0.1, L.w("v04b", "znam.")); // push into the phone; Senad's half leaves upward in the same move
    c.header = c.phoneIn + c.pushD;      // header first (Srijeda, 7. oktobar · termina · KM), held ≥ 0.45 s
    c.freeStripe = Math.max(L.s("v06") - 0.3, c.header + 0.45); // white band over 14:00 "Slobodno · 30 min", runs under "U dva?"
    c.lift1 = L.s("v07");                // "Može." → the groove lifts (voice only, the app keeps the frame)
    c.tap = L.w("v08", "Evo,") - 0.05;  // tap "Zakaži" in the 14:00 row
    c.sheet = c.tap + 0.2;               // "Kome zakazuješ?" slides up (title first)
    c.titleStripe = c.sheet + 0.4;       // v3: band over the title as the sheet settles
    c.callEnd = L.e("v08") + 0.3;        // v8 (visual only): the call is over after "Evo, upisujem te." — the green in-call pill eases back to the plain clock
    c.gost = L.e("v08") - 0.15;          // tap "Gost" (v3: +0.22 → −0.15: no idle hold on the sheet); the thumb leads in 0.45 s before
    c.typeName = c.gost + 0.4;           // "Senad" typed, caret in the field (5 letters × 0.16 s)
    c.dalje = c.typeName + 1.06;         // v3: the full name holds 0.42 s before the tap on "Dalje · usluga i vrijeme"
    c.sheetDown = c.dalje + 0.15;
    c.rowIn = c.dalje + 0.52;            // the free card fades (0.12 s), the Senad card lands at 14:00
    c.count = c.rowIn + 0.35;            // v3: header count ticks 6 → 7 termina, 96 → 108 KM, with a band over it
    c.senadStripe = Math.max(L.w("v09", "zove") - 0.1, c.count + 0.5); // band over the G avatar → "gost" on "Neko zove"
    c.senadStripeD = 0.7;                // + 0.15 s rest on "gost"
    c.proof = Math.max(L.w("v09", "zakaže") - 0.1, c.senadStripe + c.senadStripeD + 0.1); // one chained band over Mirza / Adnan / Dino's photo avatars (booked in the app)
    c.proofEach = 0.62;
    // 4. payoff: pull back to the shop; camera settles, then dims; the sveska rises; struck through on "sveske … olovke"
    c.pullBack = c.proof + 3 * c.proofEach;
    c.pullD = 1.3;
    c.capV10a = c.pullBack + c.pullD - 0.45; // v3: the v10a subtitle once the camera has settled
    c.dim = c.pullBack + c.pullD + 0.15;
    c.svIn = c.dim + 0.1;
    c.strike = L.w("v10b", "sveske") - 0.4; // v6: −0.15 → −0.4 (snapshots: the eased stroke first shows ~0.5 s after it starts, so at −0.15 it appeared at the end of "sveske"); v5: −0.05 → −0.15: the real line is slower (pause before "olovke"), so the eased line needs a head start to show on "sveske"
    c.strikeEnd = L.e("v10b") - 0.1;     // finishes as the voice ends; the soft swipe peaks here, after the words
    // 5. CTA straight after the payoff (copied from komentar/: same cue names)
    c.cta = snap(L.s("v11") - 0.3, c.strikeEnd + 0.3); // full dark; the sveska lifts away
    c.free = Math.max(c.cta + 0.3, L.s("v11") + 0.05); // kicker "Besplatno / za tvoj salon" with the question
    c.pill = L.s("v12") - 0.25;
    c.keysAt = L.w("v12", "frizer") - 0.05; // v6: Scribe times are accurate again (v5 had +0.15 for free Whisper putting "frizer" 0.22 s early); keys start just before the word
    c.keys = [0, 1, 2, 3, 4, 5].map((i) => c.keysAt + i * 0.085);
    c.post = Math.max(L.w("v12", "i dobij") - 0.1, c.keys[5] + 0.3); // send as "komentar" ends
    c.final = c.post + 0.45;             // big FRIZER lands under "i dobij je besplatno"
    c.chip = Math.max(L.w("v12", "besplatno") - 0.05, c.final + 0.45); // the yellow chip lands on "besplatno"
    c.pings = [];
    // 6. brand close, LAST: FRIZER card fully readable ≥ 2.8 s, then the chair draws, "Chairo", two lines, chairo.app
    // v6: the ≥ 2.8 s is counted from the card landing (c.final), the chip settled ≥ 2 s (was chip + 0.45 + 2.8: 40.07 s, over maxLength)
    c.brand = snap(Math.max(L.e("v12") + L.endHold, c.final + 2.8, c.chip + 0.45 + 2.0), L.e("v12"));
    c.endLogo = c.brand + 0.15;         // music: the bell arpeggio (tools/build.mjs) keys off this — keep (v7 audio = v6)
    c.logoDraw = c.brand + 0.4;         // v7: the chair starts drawing once the CTA has lifted away (v6 drew strokes over FRIZER at endLogo)
    c.endWord = c.brand + 0.75;
    c.endLines = c.brand + 1.0;
    c.endLine2 = c.brand + 1.2;
    c.endUrl = c.brand + 1.35;          // held 2.05 s (closing-line floor)
    return c;
  },

  /* ---------- 5. sound effects ----------
     [cue name or seconds, file in assets/sfx, offset (s), volume, peak (s into the file)]
     The peak is placed one frame after its picture. One sound per story beat; never stack. */
  sfx: [
    ["accept", "click-soft.mp3", 0, 0.7, 0.073],
    ["tap", "click-soft.mp3", 0, 0.7, 0.073],
    ["gost", "click-soft.mp3", 0, 0.6, 0.073],
    ["typeName", "key-press.mp3", 0, 0.35, 0],   // ONE soft typing sound for the whole name, not one per letter
    ["dalje", "click-soft.mp3", 0, 0.6, 0.073],
    ["rowIn", "thud.wav", 0, 0.55, 0],       // the landing (+ the music lifts a layer here)
    ["svIn", "flip-a.mp3", 0.45, 0.28, 0],   // the sveska settles in the centre: one soft paper sound
    ["strike", "flip-a.mp3", 0.4, 0.12, 0],  // v6 offset 0 → 0.4: with the line as it becomes visible (strike cue now leads "sveske" by 0.4 s)    // v4: plain, short, quiet paper sound (user hated the v2 scratch AND the v3 synthesized swipe: "too strong")
    ["cta", "whoosh-short.mp3", 0.1, 0.35, 0.162],
    ["post", "pop.mp3", 0, 0.35, 0.12],       // one pop on send
    ["endWord", "chime.mp3", 0, 0.42, 0.42],     // v3: one soft chime when "Chairo" lands
  ],
  // looping room tone under a stretch: [file, from cue, to cue, volume]; clipper.mp3 runs on under the call, lower
  ambience: [["shop-ambience.mp3", "hookIn", "phoneIn", 0.6], ["clipper.mp3", "hookIn", "accept", 1.5], ["clipper.mp3", "accept", "phoneIn", 0.7],
    ["shop-ambience.mp3", "pullBack", "cta", 0.45], ["clipper.mp3", "pullBack", "dim", 0.6]], // clipper.mp3 is quiet at source (−41.5 dB mean)
  // one sound repeated at a list of cue times: [cue array name, file, volume, peak]
  // ring.wav: generic two-tone trill synthesized by tools/build.mjs (not the iOS ringtone, not marimba)
  sfxLists: [["rings", "ring.wav", 0.16, 0], ["keys", "key-press.mp3", 0.3, 0]],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3" },
  hook: { lines: ["Zamisli da si", "frizer."], chats: ["Ima li termin sutra?", "Možeš li u 5?", "Brate jesi tu?"] },
  app: {
    title: "Danas", sub: "Pet, 13. nov", clock: "13:00", // v4: phone status-bar clock (+ in-call pill); the now-line sits on Mirza's 13:00 card top edge
    rows: [["09:00", "Haris", "Fade"], ["10:30", "Emir", "Brada"], ["13:00", "Adnan", "Fade + brada"]],
    newRow: ["17:30", "Mirza", "Fade · novi termin"],
  },
  endCard: { word: "Chairo", lines: ["Jedan raspored.", "Za sve klijente."], url: "chairo.app", drawDuration: 1.0, drawStagger: 0.07 },

  // lib/screens.js reads window.CHAIRO when it loads (portrait() and the stock booking screens)
  booking: { appFont: "Plus Jakarta Sans", statusTime: "13:00", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
