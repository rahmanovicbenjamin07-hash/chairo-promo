/* config.js: the source of truth for "Burek od 9" (v1, 2026-12-14). Script = NARACIJA.md (idea 5, ideas/2026-12-14-4), word for word.
   Style = kod-njenih (copied fully) with jaran-bez-reda's later fixes: lib/people2d.js figures, one multiplane camera that never
   stops (lib/burek2d.js, built from jaran-bez-reda/lib/jaran2d.js), centred speech bubbles for in-scene dialogue only, no moving
   mouths, Kenan's narration without bubble or captions, no frame-0 headline, the held phone WITHOUT the .hshadow box, the real
   funk track with dead stops, frizer-me-ostavio's spoken glass quick CTA. Every time is a named cue from the voice.

   Story: Monday 14.12., Brko Barber. 9:00 Kenan's first bite of a hot burek is cut off by Mirza → the burek waits on the shelf
   (time-lapse 11 → 13 → 15 → 17: it cools, a fly lands, the fly brings a mate, a pigeon walks in and takes it) → 18:00 mama
   calls (split frame) → his stomach growls → Senad's sandwich → a 1.5 s fantasy (one bite, paper and all) → hard snap →
   Tuesday 9:00 the clients book themselves in Chairo (push on the phone on the shelf) → he finally eats → the pigeon is back. */
window.Z = {
  /* ---------- 1. voice ----------  r5 (owner: "u can generate voices its ok now"): EVERY role on ElevenLabs eleven_v4, ONE take per
     line (credits are scarce). tools/eleven-r5.mjs → assets/vo-takes/raw (prompts.json = the exact texts + audio tags, API speed 1.1),
     free local Whisper (tools/transcribe.mjs --free; doubtful lines re-checked with Whisper large-v3 + parakeet), tools/pick-r5.mjs →
     assets/vo-takes/<id>.mp3 + words.json. Retried once: k7b, ma1, k10. Kenan = Ivan (jJ1MUnCKtrOI23TlUUHc), Mirza = Martin
     (CgDf4YS1Sotf0h6n2vtV), Dino = Slobodan (adxhr4Ei7ASJ3Cz7fxwX), Senad = Dominik (5yVJCbHWDunWzfyT4PLW), Mama = Sara
     (4vkn1E85GfXGoH86xgU7). voice.tempo 1.1 (atempo, pitch kept), the owner's voiceEq on every line, inner pauses squeezed.
     `say` = the spoken words (no tags; "Čeiru" for Chairo); the bubbles are written in lib/burek2d.js (BUBS) with punctuation.
     v1–v4 voices (edge stand-ins) are in git history / REVIEW.md. */
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19, tempo: 1.1 },
  voiceEq: "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2",
  squeeze: { thr: -40, maxPause: 0.08, keep: 0.06, head: 0.02, tail: 0.04 },
  captions: false,

  /* ---------- 2. the script (NARACIJA.md) ----------  gap = silence BEFORE the line (negative = overlap). */
  vo: [
    /* k01 is cut off mid-word: the take says "…i taman", the cut (line.to, seconds in the take) lands inside "taman", under the door bell + Mirza */
    { id: "k01", who: "kenan", gap: 0.0, say: "Devet sati topao burek prvi zalogaj i taman", to: 3.13, fade: [0.008, 0.04] },
    { id: "m01", who: "mirza", gap: -0.12, say: "Brate jesi slobodan" },
    { id: "k02", who: "kenan", gap: 0.05, say: "Burek ide na policu Pet minuta" },
    { id: "k03", who: "kenan", gap: 0.06, say: "U jedanaest se ohladio" },
    /* v2: the next client on the bench stands up the moment the chair is free (Kenan's hand is already on its way to the burek) */
    { id: "b01", who: "dino", gap: 0.05, say: "Eh ja sam sljedeći" },
    { id: "k04", who: "kenan", gap: 0.08, say: "U jedan sletila muha" },
    { id: "k05", who: "kenan", gap: 0.08, say: "U tri muha dovela jarana" },
    { id: "k06", who: "kenan", gap: 0.08, say: "U pet uđe golub" },
    { id: "k07", who: "kenan", gap: 0.45, say: "Nemoj brate", squeeze: { thr: -50 } },         // whispered; the gap = the pigeon lands on the shelf
    /* v2: the phone rings (18:00, the empty shelf), Kenan to camera, annoyed */
    { id: "k7b", who: "kenan", gap: 1.45, say: "Pa sad i mama" },                         // the gap = the pigeon walks out with the burek
    { id: "ma1", who: "mama", gap: 0.05, say: "Sine jesi jeo" },
    { id: "k08", who: "kenan", gap: 0.05, say: "Jesam mama" },
    { id: "ma2", who: "mama", gap: 0.95, say: "Šta to reži" },                             // the gap = the growl
    /* v2: Senad walks in through the door with a big sandwich; Kenan's narration runs on over the fantasy */
    { id: "k09", who: "kenan", gap: 0.06, say: "A Senad mi u salon došo sa sendvičem" },
    { id: "k9b", who: "kenan", gap: 0.06, say: "Vaj šta bih mu sad radio" },
    { id: "s01", who: "senad", gap: 0.12, say: "Brate što me tako gledaš" },
    { id: "k10", who: "kenan", gap: 0.08, say: "Od sutra se zakazuju sami u Čeiru" },
    { id: "k11", who: "kenan", gap: 0.25, say: "Prije telefon Sad burek", squeeze: { maxPause: 0.3, keep: 0.24 } },
    { id: "k12", who: "kenan", gap: 0.3, say: "Zakaži se" },
    /* r5: the CTA in two calls (sentence + question, jesi-budan) */
    { id: "k13", who: "kenan", gap: 0.08, say: "Pošalji ovo svom frizeru" },
    { id: "k13b", who: "kenan", gap: 0.12, say: "A ti napiši kad je tvoj frizer zadnji put jeo" },
  ],
  maxLength: 42, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: the REAL recorded funk track (kod-njenih / aukcija). Dead stop when the pigeon grabs the burek (back on the
     call), dead stop on the snap back from the fantasy (back on Tuesday morning) ---------- */
  music: { file: "assets/audio/music-funk.wav", volume: 0.27, floorDb: -36, edit: { stops: [["grab", "split"], ["snap", "morn"]], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* k01: frame 0, the burek at his mouth; the door bell cuts him off; whip to Mirza in the door */
    c.bite0 = L.w("k01", "prvi") - 0.05;
    c.door = L.s("m01") - 0.22;
    c.mirza = L.s("m01") - 0.04;
    /* k02: the burek goes on the shelf; Mirza in the chair, the navy cape snaps on */
    c.k02 = L.s("k02") - 0.06;
    c.shelfPut = L.w("k02", "policu") - 0.05;
    c.capeOn = L.w("k02", "Pet") - 0.06;
    /* k03 → k06: the time-lapse (clock 11 → 13 → 15 → 17, a cape colour per client, the burek on the shelf in every shot, the bench
       never empty: two waiting at 11:00, one stands up the moment the chair is free) */
    c.lap1 = L.s("k03") - 0.06;
    c.cold = L.w("k03", "ohladio") - 0.05;
    /* v2 b01: the red-cape client gets up and walks out; Kenan reaches for the burek; the next guy is already up: punch-in + bubble */
    c.up = L.w("k03", "se") - 0.04;
    c.reach = c.up + 0.42;
    c.next = L.s("b01") - 0.22;
    c.dPunch = c.next + 0.04;
    c.dWalk = L.e("b01") - 0.3;
    c.lap2 = L.s("k04") - 0.06;
    c.fly1 = L.w("k04", "sletila") - 0.1;
    c.lap3 = L.s("k05") - 0.06;
    c.fly2 = L.w("k05", "dovela") - 0.15;
    c.bump = L.w("k05", "jarana") - 0.02;
    c.lap4 = L.s("k06") - 0.06;
    c.pigIn = L.w("k06", "golub") - 0.25;
    c.pigLand = L.e("k06") + 0.35;
    /* k07: Kenan frozen (clipper on the neck) → the pigeon looks him in the eye, grabs the burek, walks out (MUSIC DEAD STOP) */
    c.kfrz = L.s("k07") - 0.06;
    c.pigEye = L.e("k07") - 0.05;
    c.grab = L.e("k07") + 0.38;
    c.pigOut = c.grab + 0.2;
    /* v2 k7b: 18:00, the phone rings in his hand under the empty shelf: "Pa sad i mama." to camera */
    c.ring = L.s("k7b") - 0.32;
    /* ma1 / k08 / ma2: the call, split frame (mama on top, the shop below); the growl + the belly */
    c.split = L.s("ma1") - 0.12;
    c.growl = L.e("k08") + 0.04;
    c.belly = c.growl - 0.04;
    c.lean = L.s("ma2") - 0.06;
    /* v2 k09: whip to the bench: the door swings, Senad walks in with a big sandwich, sits, unwraps, bites; Kenan's eyes narrow */
    c.bench = L.s("k09") - 0.06;
    c.senIn = c.bench + 0.08;
    c.senSit = L.w("k09", "salon") + 0.05;
    c.unwrap = L.w("k09", "došo") - 0.05;
    c.eat = c.unwrap + 0.2;   // the sandwich goes up to his mouth (a bite, chewing)
    c.narrow = L.w("k09", "sendvičem") + 0.05;
    /* v2 k9b: the fantasy under Kenan's "Vaj šta bih mu sad radio.": warm wash, the dive, ONE bite (paper and all), cheeks huge */
    c.fan0 = L.s("k9b") - 0.08;
    c.chomp = c.fan0 + 0.5;
    /* s01: HARD SNAP back: Senad hugging his sandwich, Kenan still at the chair (MUSIC DEAD STOP) */
    c.snap = L.s("s01") - 0.12;
    /* k10: Tuesday 9:00; push down onto the phone on the shelf: "Novi termin" lands; he keeps cutting */
    c.morn = L.s("k10") - 0.06;
    c.top = L.w("k10", "zakazuju") - 0.12;
    c.push = L.w("k10", "sami") - 0.06;
    /* k11: ★ the fresh burek, the bite he never got at 9:00; punch-in on his happy face */
    c.k11 = L.s("k11") - 0.1;
    c.biteB = L.w("k11", "burek") - 0.12;
    /* k12: the pigeon is back in the doorway; Kenan points at his phone without looking; the pigeon, offended */
    c.pigBack = L.s("k12") - 0.3;
    c.point = L.w("k12", "Zakaži") - 0.04;
    c.offend = L.w("k12", "se") - 0.05;
    /* k13: frizer-me-ostavio's glass quick CTA over the still-playing last shot; the film ends ~0.6 s after the last word */
    c.cta = L.s("k13") - 0.04;
    c.filmEnd = L.e("k13b") + 0.6;
    c.brand = c.filmEnd;
    c.endCard = c.filmEnd;
    c.whooshes = [c.mirza, c.k02, c.lap1, c.lap2, c.lap3, c.lap4, c.ring, c.bench, c.morn, c.top, c.k11];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  quiet, under the voice */
  sfx: [
    ["door", "door-bell.mp3", 0.0, 0.14, 0.0, 1.0],
    ["capeOn", "flap-short.wav", 0.0, 0.08, 0.0, 0.35],
    ["lap1", "clipper-on.wav", 0.1, 0.06, 0.0, "grab"],
    ["up", "flap-short.wav", 0.0, 0.07, 0.0, 0.35],
    ["next", "scrape.wav", 0.0, 0.08, 0.0, 0.4],
    ["dWalk", "flap-short.wav", 0.15, 0.07, 0.0, 0.35],
    ["fly1", "assets/sfx/dl/fly.wav", 0.0, 0.07, 0.0, 1.5],
    ["fly2", "assets/sfx/dl/fly.wav", 0.0, 0.07, 0.0, 1.4],
    ["pigIn", "flap-light.wav", 0.0, 0.14, 0.0, 0.6],
    ["pigOut", "flap-light.wav", 0.0, 0.14, 0.0, 0.6],
    ["senIn", "door-bell.mp3", 0.0, 0.12, 0.0, 1.0],
    ["growl", "assets/sfx/dl/growl-loud.wav", 0.0, 1.3, 0.0, "lean", true],   // r5 "should be louder": growl-loud.wav = growl.wav driven into tanh + 300/600 Hz boost (harmonics a phone speaker plays), at ~voice loudness, the music ducks under it, cut at mama's lean
    ["chomp", "assets/sfx/dl/crunch.wav", 0.0, 0.32, 0.0],
    ["snap", "whoosh-rev.wav", 0.0, 0.16, 0.5],
    ["push", "haptic.wav", 0.12, 0.08, 0.0],
    ["morn", "clipper-on.wav", 0.15, 0.05, 0.0, "k11"],
    ["biteB", "assets/sfx/dl/crunch.wav", 0.05, 0.18, 0.0],
    ["pigBack", "flap-short.wav", 0.0, 0.08, 0.0, 0.35],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0]],
  ringback: null,
  /* v2: the ringtone from the ring cue until the call opens (build.mjs ring: it dips under the voice, never covers a word) */
  ring: { file: "assets/sfx/ring.wav", vol: 0.14, duck: -12, windows: [["ring", "split"]] },
  clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  shop: { sign: "BRKO" },
  /* v2: 18:00, the incoming call on Kenan's phone (a plain iOS call screen, no app marks) */
  ringScreen: { name: "Mama", sub: "mobitel" },
  /* Tuesday 9:00, the phone on the shelf: the shared banner (lib/notif.js) at true iOS scale. App truth: barber push "Novi termin",
     body "<client>: <service>, <day> <dd.mm.> u <hh:mm>" */
  lock: { date: "Utorak, 15. decembar", time: "9:00" },
  push: { title: "Novi termin", body: "Mirza: Fade, uto 15.12. u 09:30" },
  /* the end: frizer-me-ostavio's glass quick CTA (k13 spoken by Kenan) */
  endCta: { lines: ["Pošalji ovo svom frizeru.", "Kad je tvoj frizer zadnji put jeo?"], ask: "Napiši u komentar", barber: "Frizeri: Chairo je besplatan · link u biu" },
  booking: { appFont: "Plus Jakarta Sans", statusTime: "9:00", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
