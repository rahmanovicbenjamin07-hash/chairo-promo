/* config.js — THE source of truth for "while they're out partying". Every on-screen string, colour, beat and cue lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (plain JS, no imports).

   v7: longer raw huss segments + no per-breath duck (huss, music), the CTA over the continuing scene (camera pulls back out, dark glass), new caption.
   v6: no CTA voice (the CTA is four lines on the music beats, ctaPlan), booking 1 tightened, the POV placed in the phone frame (rig.pov).
   v5: the sound is source/music.mp3 (continuous) + v3's huss segments of trend.mp3, raw (config huss) + the CTA voice; the picture is still timed
   from the owner's clip source/trend.mp3 (5.77 s, huss breathing) through the arrangement below (now only a timing map):
   `beats` are the measured PEAKS (10/5 ms RMS, tools/build.mjs prints them again on every build); a tap touches the
   screen on the huss ONSET (peak − tapLead), a row lands on the third peak. cues(B) turns beats into every picture cue,
   so lib/world.js, lib/phones.js and lib/film.js never type a second.

     node tools/build.mjs            → timing.js (cues), assets/audio/mix.wav (clip + looped bed, −14 LUFS), index.html duration
     node tools/capture-screens.mjs  → assets/screens/R/NNN.jpg (the Raspored screen, captured from the real DOM) */
window.Z = {
  /* ---------- 1. the clip + the beats (measured on source/trend.mp3, 2026-12-02) ---------- */
  clip: { file: "source/trend.mp3", dur: 5.773 },
  /* the clip's own beats (SOURCE seconds, measured): t1 0.61/0.825/1.01 · T2 2.265/2.515/2.71 · accent 3.21 ·
     T3 3.69/3.935/4.075 · T4 4.815/4.965/5.11 · hit 5.61. No-huss beds: 4.20–4.72 (A) and 3.26–3.64 (B), flat −18 … −20 dB. */
  src: { t1: [0.61, 0.825, 1.01], T2: [2.265, 2.515, 2.71], accent: 3.21, T3: [3.69, 3.935, 4.075], T4: [4.815, 4.965, 5.11], hit: 5.61 },
  /* v2: the clip RE-EDITED from its own pieces (owner: stretch the bookings "with the sound we have").
     Each piece is a source range [a, b] or a bed gap { bed: seconds } (cut from bed A/B, looped if longer); pieces are joined
     with equal-power crossfades of `xf` s. A triplet is split between its huss at measured quiet points (5 ms RMS, ≈ −17 … −20 dB
     = bed level), so no crossfade window (the last / first xf of a piece) touches a huss: onsets 2.515 / 2.70 / 3.65 / 3.91 /
     4.075 / 4.77 / 4.965 / 5.11 so each huss lands on its own step with a bed gap between.
     `m` names the huss/hits inside a piece → film-time beats (config.beats is computed from this, see arrange()). */
  arr: {
    xf: 0.04, bedA: [4.20, 4.72], bedB: [3.26, 3.64], fadeOut: 1.3,
    pieces: [
      { src: [0.00, 2.20], m: { t1: [0.61, 0.825, 1.01] } },          // intro · triplet 1 (on him) · the rising bed (the move)
      { bed: 0.06 },                                                    // POV settles (v12, owner: "on 00:02 … a delay before starting motion … kill retention": 0.45 → 0.06, the first tap comes right after the push)
      { src: [2.20, 2.44], m: { b1: [2.265] } },                        // booking 1 · Zakaži (16:00)
      { bed: 0.32 },                                                    //   "Kome zakazuješ?" up (v6: 0.62 → 0.32, Zakaži → Haris 0.83 → 0.53 s)
      { src: [2.44, 2.62], m: { b1: [2.515] } },                        //   Haris
      { bed: 0.345 },                                                   //   Haris selected (v6: 0.48 → 0.345, Haris → Dalje 0.635 → 0.50 s)
      { src: [2.62, 3.84], m: { b1: [2.71], acc: [3.21], b2: [3.69] } },// Dalje · row lands · accent: stripe · booking 2 Zakaži
      { bed: 0.42 },
      { src: [3.84, 4.03], m: { b2: [3.935] } },                        //   Emir
      { bed: 0.30 },
      { src: [4.03, 4.72], m: { b2: [4.075] } },                        //   Dalje · lands · its bed
      { bed: 0.22 },
      { src: [4.70, 4.90], m: { b3: [4.815] } },                        // booking 3 · Zakaži
      { bed: 0.28 },
      { src: [4.90, 5.095], m: { b3: [4.965] } },                       //   Mirza (its tail is loud until 5.05)
      { bed: 0.22 },
      { src: [5.07, 5.50], m: { b3: [5.11] } },                         //   Dalje · lands
      { bed: 0.15 },                                                    // payoff: no "Slobodno" left (v12, owner: "wait a bit less then start the zooming out": 0.40 → 0.15)
      { src: [5.50, 5.72], m: { hit: [5.61] } },                        // the hit: dark + the comment pill
      /* v6: the arrangement ends on the hit; the CTA (no voice) is timed on the music's beats, see ctaPlan + the block at the end */
    ],
  },
  /* v3: the rig overrides read by lib/world.js (defaults there). hookTurn 0 = v1's hook (the phone faces his eyes in the wide shot;
     v2's 0.32 turned it toward the lens and it read as a flat strip of screen; owner: "in the v1 video it was perfect") */
  /* v6 (owner on v5: the phone must not tilt toward the camera): no hookTurn / orbitTurn any more; the POV is placed in the phone's
     frame (lib/world.js camAt: a° off the screen normal toward phi, D m out), above his forehead, so his unchanged grip reads upright */
  rig: { pov: { a: 20, phi: 75, D: 1.2, fov: 10.5, look: [0, 0, 0] } },
  /* v3: the owner's music bed (source/music.mp3, "do i clench my fists (slowed + reverb)", 172 s, −14.4 LUFS; commercial song,
     baked in by the owner's choice) under everything from film 0 to the end. Measured: 62.4 BPM (beat 0.9615 s, first beat at
     track 0.31 s; the slowed kick, double-time 124.8). `start` = the track second at film 0: 0.27 s (≈ the track's own start; its
     first second is a fade-in from silence) puts a beat on the dark hit (8.69) and, 4 beats later, on the logo hit.
     `gain` dB vs. the clip (before the −14 LUFS master gain), `huss` dB dip on every huss/hit, `vo` dB under the CTA voice. */
  /* v4 (owner: "use the new one", the looped clip bed "sounds bad"): the music is THE background, one unlooped read of the track
     from `start` to the end at full level (`gain` dB before the −14 LUFS master), ducked only under the CTA voice (`vo` dB) and a
     slight `huss` dB dip on every huss one-shot (v5: the dip is gone). No trend.mp3 bed any more: config `arr` only times the picture now.
     start 2.193 = 0.27 + 2 beats: at 0.27 the track's own fade-in left the hook (0–1 s) 20–35 dB under the song (silent); at 2.193
     it is −3 dB at film 0 and full by 0.5 s. The beats still land on the dark hit (8.69) and the logo hit (12.54), and the track's
     drop (track 8.0 s, after its 1 s break) lands at film 5.81, on booking 2's Emir tap. */
  /* v7 (owner on v6: the huss "sounds low quality bcs its adjusted"): the per-breath music duck (v5–v6 hussDuck, up to −8 dB pumping
     under every breath) is gone. The music sits at ONE fixed level, `gain` dB, low enough that the raw huss reads on top. */
  music: { file: "source/music.mp3", start: 2.193, bpm: 62.4, beat0: 0.31, gain: -4, vo: -8, fadeOut: 1.3 },
  /* v5 (owner on v4: "why did you change the huss huss huss ??? the sound is completely different, cut it out from the old sound and
     put it on top of this one, now the tempo changed also"): the huss is v3's, untouched. Each segment is the RAW trend.mp3 audio
     [a, b] (source seconds: ~20 ms before the onset → the end of the breath's tail, where the 10 ms level is back at the clip's
     bed), placed exactly where v3's arrangement (arr above) put it: film = beats[key][idx] − src + a. Triplets v3 played whole
     (the hook t1, the CTA's T3 + T4) stay whole with their natural spacing. Nothing between segments (no bed, no loops).
     No processing at all: no filter / gate / compressor / rate. Only `gain` dB (one number for every segment) and a `fade` s
     raised-cosine in/out at each cut edge (in the clip's bed, before the onset / after the tail) so nothing clicks.
     The one exception, as in v3: the two CTA triplets sit `vo` dB under the voice (v3's clip duck, measured on v3-final: −6 dB).
     segs: [beat key, index, the beat's source second, a, b, note, (1 = under the voice)] */
  /* v7 (owner on v6: "the huss is so cut and short its barely understandable"): v5–v6 cut each split breath to a dry 80–160 ms
     slice with 8 ms edges. Now every segment is a LONGER raw stretch of trend.mp3: the clip's own room/bed before the onset (pre-roll),
     the whole breath, its complete tail back to the bed, a `fadeIn` s raised-cosine in and a soft `fadeOut` s out (both in the bed).
     Neighbouring segments of one triplet are ADJACENT, non-overlapping source stretches (one ends where the next begins: no source second
     is used twice inside the bookings, so nothing loops). Where v3's arrangement played the source continuously (b1 Dalje → accent →
     b2 Zakaži: the same film−source offset) it is one continuous segment. Inside an original triplet the next breath starts only
     0.15–0.25 s after the last, so a middle breath (Emir, Mirza) can't be 300 ms without containing the next huss: they get all the
     source there is between their neighbours. Still no filter / gate / compressor / rate / reordering: one gain + the edge fades.
     segs: [beat key, index, the beat's source second, a, b, note, group] — group "cta" = `cta` dB (under the CTA, the text leads) */
  huss: {
    gain: -2, fadeIn: 0.03, fadeOut: 0.08, cta: -6,
    segs: [
      ["t1", 0, 0.61, 0.50, 1.30, "hook triplet, whole + tail"],
      ["b1", 0, 2.265, 2.10, 2.40, "b1 Zakaži"],
      ["b1", 1, 2.515, 2.40, 2.70, "b1 Haris"],
      ["b1", 2, 2.71, 2.70, 3.83, "b1 Dalje · accent (row pass) · b2 Zakaži: one stretch, as v3 played it"],
      ["b2", 1, 3.935, 3.83, 4.06, "b2 Emir (max: Zakaži's tail → Dalje's onset)"],
      ["b2", 2, 4.075, 4.06, 4.45, "b2 Dalje"],
      ["b3", 0, 4.815, 4.56, 4.94, "b3 Zakaži (double peak)"],
      ["b3", 1, 4.965, 4.94, 5.10, "b3 Mirza (max: Zakaži's tail → Dalje's onset)"],
      ["b3", 2, 5.11, 5.10, 5.45, "b3 Dalje"],
      ["hit", 0, 5.61, 5.45, 5.76, "the hit: the camera starts pulling out"],
      /* v7: under the CTA he keeps breathing: three WHOLE original triplets with their tails, `cta` dB under the booking huss */
      ["cA", 0, 2.265, 2.18, 2.95, "CTA triplet A: FRIZER · · u komentar", "cta"],
      ["cB", 0, 3.69, 3.58, 4.40, "CTA triplet B: the chip", "cta"],
      ["cC", 0, 4.815, 4.68, 5.40, "CTA triplet C: in the hold", "cta"],
      ["end", 0, 5.61, 5.45, 5.76, "logo hit"],
    ],
  },
  /* v3: the CTA voice. ElevenLabs TTS is not allowed by the repo key (HTTP 401 missing text_to_speech; Scribe works), so this is
     the edge-tts stand-in bs-BA-VesnaNeural at +18 % (2.72 s of speech; Scribe word times in the .json). Placed so `anchor`
     ("frizer") starts on beats.ca[0]; the clip is ducked `clipDuck` dB under it. `lead` dB = the voice over the clip's level. */
  vo: null,   // v6 (owner: "ditch narrator"): no CTA voice and no duck under it. v3–v5: { file: "snimak/tts/v01.edge18.mp3", words: "snimak/tts/v01.edge18.json", anchor: "frizer", lead: 1 }
  /* v7 (owner on v6: "zoom out of the phone … go back to where camera started … dark overlay … glass … show text faster … all while the
     scene continues, guy in back continues with his huss huss huss"): on the hit the camera eases back out of the POV to frame 0's wide
     framing (`pull` s), a dark glass (blur) comes over the scene, and the four lines come in ~0.4 s apart over it, on hits:
     FRIZER on a music beat with CTA triplet A's first huss, "u komentar" on A's third huss, the chip on triplet B's first huss,
     "Napiši" `lead` s before FRIZER. Triplet C on the next music beat in the hold; the logo on the first beat ≥ `hold` s after the chip.
     `first` = FRIZER's beat comes at least this long after the hit (the pull-out is mostly done). */
  /* v12 (owner: "as soon as it starts pop the cta, dont wait until zoomed out completely"): FRIZER no longer waits for a music beat
     ≥ 1.3 s after the hit; it comes `first` s after the hit (unsnapped), so "Napiši" lands ~0.3 s into the pull (0.05 s read badly over the still-sharp screen), over a faster glass */
  ctaPlan: { first: 0.7, snap: false, pull: 1.2, glass: 0.5, lead: 0.40, gap: 0.42, hold: 1.9, tail: 2.15 },
  tapLead: 0,                        // v2: the listed beats sit 10–35 ms BEFORE the measured 5 ms peaks (build prints both) = on the onset: the thumb touches there
  lufs: -14,
  filmEnd: 0,                        // set by arrange(): the end of the last piece
  dbg: false,
  tapClick: false,                   // SPEC: the huss IS the tap sound (no click). true → click-soft on each third tap

  /* ---------- 2. the arrangement → film-time beats (build.mjs, the browser and the capture all call this) ---------- */
  arrange: (Z) => {
    const A = Z.arr, xf = A.xf, out = [];
    let bedN = 0;
    A.pieces.forEach((p) => {
      if (p.src) { out.push({ a: p.src[0], b: p.src[1], m: p.m || {} }); return; }
      // a bed gap of d s = n chunks of d/n + xf s each (every crossfade eats xf); a chunk ≤ 0.46 s, alternating bed A / B
      const n = Math.ceil(p.bed / 0.46 - 1e-9), d = p.bed / n;
      for (let i = 0; i < n; i++) {
        const R = (bedN++ % 2 === 0 || d + xf > A.bedB[1] - A.bedB[0]) ? A.bedA : A.bedB;
        out.push({ a: R[0], b: +(R[0] + d + xf).toFixed(4), bed: 1, m: {} });
      }
    });
    let S = 0; const beats = {};
    out.forEach((p, k) => {
      p.S = k ? S - xf : 0; S = p.S + (p.b - p.a);
      Object.entries(p.m).forEach(([key, ts]) => { (beats[key] = beats[key] || []).push(...ts.map((s) => +(p.S + s - p.a).toFixed(4))); });
    });
    return { pieces: out, beats, end: +S.toFixed(3) };
  },

  /* ---------- 3. cues: every picture moment, from the (film-time) beats ---------- */
  cues: (B, Z) => {
    const c = {}, L = Z.tapLead;
    c.t1 = B.t1.slice();
    c.capOut = 1.15; c.capOutEnd = 1.60;               // the caption dissolves while the orbit is still gentle
    c.orbit = B.t1[2] - 0.01; c.orbitEnd = 2.0;         // one eased orbit round his right side … (v6: 1.85 → 2.0: the POV is now further round, above his forehead, so the move gets 0.15 s more)
    c.pushEnd = Math.min(2.32, B.b1[0] - L + 0.03);   // v12: never after booking 1's sheet starts (the bed before it is 0.06 s now)                                   // … flowing into the push to 1.10× (v6: 2.20 → 2.32)
    c.creepEnd = B.hit[0];                              // then a barely-there creep to 1.15×
    c.freeLook = Math.min(2.36, B.b1[0] - L - 0.36);   // v12: the white pass ends as the first tap lands                                  // a white pass over the 16:00 "Slobodno" row (what is being booked)
    c.books = ["b1", "b2", "b3"].map((k, i) => {
      const b = B[k], tap = b.map((x) => x - L), slow = [1, 0.85, 0.62][i];   // v3: booking 3's sheet a touch quicker (0.16 s) so Mirza gets his pass
      return {
        tap,                                            // the thumb touches: Zakaži · the name · Dalje
        sheetUp: tap[0] + 0.03, sheetUpD: 0.26 * slow,  // the sheet slides up
        nameStripe: Math.max(tap[1] - 0.38, tap[0] + 0.03 + 0.26 * slow - 0.015),   // the white pass over the client's row in "Nedavni klijenti" (on the dark row, before the tap; v3: booking 3's starts as the sheet lands)
        nameStripeD: Math.min(0.34, tap[1] - 0.03 - Math.max(tap[1] - 0.38, tap[0] + 0.03 + 0.26 * slow - 0.015)),   // …and ends before the tap selects the row
        sheetDown: tap[2] + 0.03,                        // the sheet slides down (0.16 s)
        land: tap[2] + 0.11,                             // the booked row staggers in
        count: tap[2] + 0.2,                             // the header count changes
        light: tap[2] + 0.06,                            // one light step (0.4 s)
        stripe: i === 0 ? B.acc[0] - 0.09 : tap[2] + 0.42,   // the white pass over the new row (booking 1: on the accent)
      };
    });
    c.payoff = c.books[2].land + 0.2;                   // whole afternoon booked
    /* v7: the CTA over the continuing scene (lib/cta.js `stack` + `glass`), every line on a hit (Z.ctaBeats, set at the end of this file) */
    const H = B.hit[0], CB = Z.ctaBeats, P = Z.ctaPlan;
    c.pull = H; c.pullEnd = H + P.pull;               // the camera eases back out to the hook framing (reverse orbit), hand + phone unchanged
    c.breaths = [...B.cA, ...B.cB, ...B.cC];          // his chest heaves on every CTA huss
    Object.assign(c, {
      cta: H, ctaGround: P.glass,                     // the dark glass comes over the scene while the camera pulls out
      ctaLines: CB.lines.slice(),                     // "Napiši" · FRIZER · "u komentar" · the chip
      ctaStream: CB.lines[1] + 0.15,                  // the sender pills start floating up behind once FRIZER is there
      brand: CB.brand - 0.05,                         // the CTA lifts away, the chair draws (on a beat)
    });
    c.endIn = c.brand; c.endLogo = c.brand + 0.2; c.endWord = c.endLogo + 0.4; c.endUrl = c.endLogo + 0.9;
    c.filmEnd = Z.filmEnd;
    c.screenFrom = 2.0; c.screenTo = H + 0.3;           // captured screen window (static outside)
    return c;
  },

  /* ---------- 4. the end: lib/cta.js comment mode, fast (beat-driven), then the brand close ---------- */
  /* v6 (owner on v5: "ditch narrator, write it out cleanly … line by line with text, nice type animation and the bubbles behind"):
     lib/cta.js comment mode with `stack`: no comment pill, no typing; four lines rise one by one, the sender pills float behind */
  /* v7: `glass` = no dark screen: the 3D scene keeps playing behind a dark glass (rgba deep × glassDark + backdrop blur glassBlur px);
     the logo then draws on deep (`brandDeep` = the deep layer's opacity over the scene) */
  cta: { mode: "comment", stack: true, glass: true, glassDark: 0.5, glassBlur: 14, brandDeep: 1, ask: false, kicker: false, lines: { l1: "Napiši", l2: "u komentar" },
    chip: "i dobij aplikaciju besplatno", closeLines: [], url: "chairo.app", ground: "#0b0b0b",
    /* v10 (owner: "too high up … a bit above center"): block top 460 → 610 (centre ≈ y 865); one continuous drift up 36 px, no stepped moves */
    closeTop: 610, closeStill: true },   // v12 (owner): the chair draws as before, nothing moves, the words fade in place (v11 faded the logo too; v10 closeDrift: 36)

  /* ---------- 4. copy ---------- */
  caption: ["dok su svi", "u izlasku btw"],          // v7 (owner): "dok su svi u izlasku btw", lowercase; v1–v6 "while they're out / partying btw". Never re-cased or re-worded
  statusTime: "23:40",
  /* Raspored, Friday before-state (SPEC → OBJECTS). Rows: [time, name, service, until, price] · "pause" · "free" */
  raspored: {
    sel: "Pet", date: "Petak, 9. oktobar",
    counts: ["5 termina · 85 KM", "6 termina · 100 KM", "7 termina · 108 KM", "8 termina · 123 KM"],
    rows: [
      ["09:00", "Faruk", "Skin fade", "09:40", "18 KM"],
      ["11:00", "Tarik", "Fade + brada", "11:45", "20 KM"],
      ["12:00", "pause"],
      ["13:00", "Adnan", "Fade", "13:30", "15 KM"],
      ["16:00", "free", 0], ["16:30", "free", 1], ["17:00", "free", 2],
      ["17:30", "Dino", "Fade + brada", "18:15", "20 KM"],
      ["18:15", "Edin", "Klasično", "18:45", "12 KM"],
    ],
    // the three bookings, in order: the name tapped under "Nedavni klijenti" and the row that lands in the free slot
    booked: [["Haris", "Fade", "16:30", "15 KM"], ["Emir", "Samo brada", "16:50", "8 KM"], ["Mirza", "Fade", "17:30", "15 KM"]],
  },

  /* ---------- 5. look ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3" },
  /* the light, one step per booking: cold → warm1 → warm2 → gold (grade, hemi/key, sconce, phone light) */
  light: {
    cold: { hs: 0x2a3a66, hg: 0x140e0c, hi: 0.7, kc: 0x86a2ff, ki: 0.7, sc: 2.0, shade: 0xc8823e, gold: 0, win: 2.5, phone: 0xa8ccff, pi: 0.2, grade: [0.88, 0.97, 1.14], expo: 1.5 },
    // v2: the gold goes into the ROOM (sconce up, the shop-front lamps on, warm walls), the light on his skin stays near-white
    gold: { hs: 0xffe6cc, hg: 0x3a2618, hi: 0.95, kc: 0xffdcb8, ki: 1.0, sc: 4.4, shade: 0xe0a055, gold: 0.9, goldC: 0xffd9b4, front: 2.6, win: 1.2, phone: 0xfff0e0, pi: 0.3, grade: [1.04, 1.0, 0.94], expo: 1.25 },
  },

  booking: { appFont: "Plus Jakarta Sans", statusTime: "23:40", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
/* the arrangement → film-time beats + the film's length (one place, every consumer reads Z.beats / Z.filmEnd) */
{ const Z = window.Z, R = Z.arrange(Z); Z.ARR = R; Z.beats = R.beats;
  /* v7: the CTA on the music's beat grid + the source's own triplet spacing (the arrangement ends on the hit) */
  const MU = Z.music, bt = 60 / MU.bpm, P = Z.ctaPlan, H = R.beats.hit[0], S = Z.src;
  const beatAt = (n) => +(MU.beat0 + n * bt - MU.start).toFixed(4), nAfter = (t) => Math.ceil((t + MU.start - MU.beat0) / bt - 1e-9);
  const trip = (src, t0) => src.map((x) => +(t0 + x - src[0]).toFixed(4));
  const fr = P.snap === false ? +(H + P.first).toFixed(4) : beatAt(nAfter(H + P.first)), cA = trip(S.T2, fr), chip = +(cA[2] + P.gap).toFixed(4), cB = trip(S.T3, chip);
  const cC = trip(S.T4, beatAt(nAfter(chip + 0.8))), brand = beatAt(nAfter(chip + P.hold));
  const lines = [+(fr - P.lead).toFixed(4), fr, cA[2], chip];
  Z.ctaBeats = { lines, brand };
  Object.assign(Z.beats, { cA, cB, cC, end: [brand] });
  Z.filmEnd = Z.cta.filmEnd = +(brand + 0.2 + 0.9 + P.tail).toFixed(3); }
