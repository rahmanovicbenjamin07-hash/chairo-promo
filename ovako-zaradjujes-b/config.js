/* config.js — THE source of truth for this film (direction B: low-poly night, full film v2). Every on-screen string, voice
   line, cue and sound lives here. The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm.

     npm run build     → speaks the voice (edge-tts stand-in), writes timing.js, mixes assets/audio/mix.wav (+ stems)

   No hand-typed seconds for the picture: every cue is computed from the spoken words (L.w / L.s / L.e) or from the owner's clip (clip.hits). */
/* v5 (owner, round 4): the owner's clip on "Digni im cijene." (source/daytona.mp3, 3.66 s Balkan rap: "…koliko košta Daytona?
   …50…"). hits = its strong onsets in seconds INTO THE FILE, measured (5 ms energy frames, sharpest rise in the full band; the
   owner heard ≈ 0.8 / 1.2 / 1.6 / 2.0 / 2.45 / 2.9). They drive the type punches, the board's "+5 KM" and the bench walkout.
   lead = where her line ends relative to hit 1 (her line lands over the clip's quiet intro, then the first hit).
   tail = seconds into the clip where it has died away ("Šalim se." starts there). gain = linear level of the clip in the mix
   (mastered hot, ≈ −10 LUFS / +1.6 dBFS: 0.72 ≈ −2.9 dB puts its short-term loudness ≈ 2 dB over the bed's loudest, measured on the stems). */
const CLIP = { file: "source/daytona.mp3", dur: 3.66, gain: 0.72, hits: [0.81, 1.229, 1.631, 2.021, 2.447, 2.925], lead: 0.12, tail: 3.45, fadeIn: 0.3, fadeOut: 0.25 };
window.Z = {
  /* v9 (final): the owner's ElevenLabs v3 takes, ONE narrator voice for everything, one file per line (snimak/tts/<id>.mp3,
     CTA: snimak/tts/cta-ask.mp3 + cta-comment.mp3, this film only), words: node tools/transcribe.mjs snimak/tts/<id>.mp3 (Scribe).
     Each file is trimmed to its speech and laid out with gap; levelled per line to one speech RMS in tools/build.mjs.
     Stand-in fallback: voice: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+0%" } */
  voice: { provider: "recording", lines: "snimak/tts/{id}.mp3" },

  /* the script (also in NARACIJA.md). v4 (owner, round 3): no countdown, no "Pod dva / Pod jedan"; the hook is a question,
     "Digni im cijene." is the killer, v5: the owner's clip plays on "Digni im cijene.", the bed is silent under "Aplikacija za salon.". noCap everywhere. */
  vo: [
    { id: "v01", gap: 0.1, say: "Najbolji način da zaradiš više kao frizer?", noCap: true },
    { id: "v03", gap: 0.6, say: "Digni im cijene.", noCap: true },
    // v5: "Šalim se." waits for the clip: it starts where the clip has died away (clip in = end of v03 + lead − hits[0])
    { id: "v04", gap: +(CLIP.lead - CLIP.hits[0] + CLIP.tail).toFixed(3), from: 0.3, gainDb: 4, say: "Šalim se.", noCap: true }, // v9: gainDb 4: the soft deadpan take read ≈ 5 dB under the others after levelling; from 0.3 skips the take's 0.35 s breath before "Šalim"
    // v10 (owner: "after 'Aplikacija za salon.' she waits weirdly"): the take's tail is cut at the word. "salon." ends 1.62 s in the
    // file (Scribe), its decay is under −50 dBFS from 1.661; the file then holds 0.28 s of near-silence and a click at 1.945 that
    // kept the whole tail in (the trim searched back from the file's end). to: 1.70 cuts before that, tail 0.06 keeps the decay.
    { id: "v05", gap: 0.3, to: 1.70, say: "Aplikacija za salon.", noCap: true },
    // v5: the bed is silent under v05 and comes back hard on v06 (the silence is the hit)
    // v10: gap 0.4 → 0.04: v06 starts 0.10 s after "salon." has died away (−50 dBFS), its first sound 0.015 s later
    { id: "v06", gap: 0.04, say: "Kad je zakazivanje lako, klijenti dolaze češće.", noCap: true },
    { id: "v07", gap: 0.55, say: "Ne kucaš poruke, nego šišaš.", noCap: true },
    { id: "v08", gap: 1.2, say: "A aplikacija ih podsjeti da ne zaborave.", noCap: true },
  ],
  maxLength: 44,
  endHold: 0,
  endSeconds: 0,

  /* the shared CTA (lib/cta.js): comment mode, NO brand close in this film (owner's call): noClose keeps FRIZER + the stream
     up to the film's end. v7: no urgency line, so no clear band in the stream. */
  cta: { mode: "comment", ask: true, askGap: 1.7, lineGap: 0.15, noClose: true, zoneBottom: 1520 },

  /* CLIP SLOT (v5): the owner's clip IS the music under "Digni im cijene." → the bench walkout: the bed drops out at clipIn and
     comes back on "Šalim se.". at = the cue it starts on; hits (film time) = cues.hits. */
  clip: Object.assign({ at: "clipIn" }, CLIP),

  /* v7 (owner, round 6): the owner's FULL track under the CTA, no loop: source/daytona-full.mp3 (160 s) played from `from` s into
     the mp3, straight through to the film's end (it starts `pre` s before "Hoćeš li je za svoj salon?", replacing the bed there),
     fadeIn / fadeOut (s) at its start / the film's end. It is mastered extremely hot (≈ −5.4 LUFS over 26–34 s, peaks +2.8 dBFS):
     gain = its linear level in the mix (well down, so the CTA sits at the film's loudness). Its rapped vocal is carved under the
     CTA voice: ducked by `duck` dB (attack 50 ms, release 180 ms) and its highs pulled down to `hiKeep` (a 900 Hz low-pass blend)
     while the narrator speaks; full again in the gaps. on: false brings the bed back under the CTA.
     hits = its strong onsets in seconds INTO THE MP3 (measured from 26 s: 5 ms energy frames, sharpest rise, full band ≥ 10 dB or
     the kick band ≥ 13 dB); the comment stream + the big FRIZER pulse on them (cues.ctaHits). */
  clipCta: { on: true, file: "source/daytona-full.mp3", from: 26.0, gain: 0.42, duck: -14, hiKeep: 0.35, pre: 0.05, fadeIn: 0.02, fadeOut: 0.9,
    hits: [26.34, 27.505, 27.905, 28.72, 29.19, 29.405, 30.24, 30.88, 31.73, 32.13, 32.575] },

  /* music: synthesized in tools/build.mjs: 140 BPM half-time trap/drill drive in F minor (808, clap on 3, rolling hats,
     dark pluck hook). v5: OUT for the clip, back on "Šalim se.", SILENT under "Aplikacija za salon." (room tone only), back
     hard on v06 (crash, kick, bells), biggest drop on v07 (v7: the owner's track under the CTA). Ducked −11 dB under the voice. */
  music: { synth: true, bpm: 140, volume: 0.5 },

  cues: (L) => {
    const c = {};
    const C = window.Z.clip;
    c.hookIn = 0; c.musicIn = 0;
    // 1. the hook (a question): the spoken words slam in near her face (word 1 is up on frame 0: the thumbnail)
    c.hookWords = ["Najbolji", "način", "da", "zaradiš", "više", "kao", "frizer"].map((w, i) => (i ? L.w("v01", w) - 0.05 : 0));
    c.brows = L.w("v01", "više") - 0.04;
    c.hookOut = L.e("v01") + 0.02;
    // ONE ROOM. The camera eases straight from her medium shot to a wide on HER (price board + Kenan behind);
    // Kenan walks from the chair to the board while it moves (scissors into his apron pocket)
    c.turn = L.e("v01") - 0.1;
    c.toWide = c.turn; c.wideIn = c.toWide + 1.25; c.moveEnd = c.wideIn;
    c.kWalk = c.turn + 0.05; c.kWalkEnd = c.kWalk + 1.0;
    // 2. "Digni im cijene." + the owner's clip (v5). Her line lands over the clip's quiet intro; the first hit comes right after
    //    it. Every hit punches the type (DIGNI / IM / CIJENE. beside her); Kenan chalks +5 KM over hits 4–6, the LAST hit lands
    //    the "+5 KM" (a pop on the board) and the bench walks out
    c.step = L.s("v03") + 0.05; c.stepEnd = c.step + 0.7;
    c.t3Words = ["Digni", "im", "cijene"].map((w) => L.w("v03", w) - 0.04);
    c.clipIn = L.e("v03") + C.lead - C.hits[0];
    c.hits = C.hits.map((h) => c.clipIn + h);
    c.clipEnd = c.clipIn + C.dur;
    const H = c.hits, nH = H.length;
    c.write = H[nH - 3] - 0.05;               // he chalks over the last three hits
    c.writeEnd = H[nH - 1];                    // … and the last hit lands the "+5 KM"
    c.plusPop = H[nH - 1];
    c.walk = H[nH - 1] + 0.03;                 // they stand up and walk out on the last hit
    c.walkEnd = c.walk + 1.15;
    c.t3Out = L.s("v04") - 0.1;                // the type holds through the clip, clears as "Šalim se." starts
    // 3. "Šalim se." — the camera pushes in on her (deadpan, one eyebrow up); her right hand goes behind her back; behind her
    //    Kenan wipes the +5 off, then walks back to the chair (soft, in the background)
    c.bedBack = L.s("v04") - 0.02;             // the bed comes back on "Šalim se."
    c.push4 = c.walk + 0.3; c.push4End = L.s("v04") + 0.6;   // the walkout reads in the wide first
    c.brow1 = L.s("v04") - 0.05;
    c.handBack = c.push4; c.handBackEnd = c.handBack + 0.55;
    c.wipe = L.s("v04") + 0.3;
    c.wipeEnd = c.wipe + 0.45;
    c.kBack = c.wipeEnd + 0.35; c.kBackEnd = c.kBack + 1.1;
    // 4. "Aplikacija za salon." — the bed is SILENT (voice + room tone). She stretches her right arm out toward the camera with
    //    the phone (the real app on its screen), the camera pushes in gently (stays on her); the gold floods out of her phone
    c.silence = L.s("v05") - 0.06;
    c.reveal = L.s("v05") - 0.12; c.revealEnd = c.reveal + 0.75;
    c.toPhone = c.reveal - 0.05; c.phoneIn = c.toPhone + 1.0;
    c.t5Words = ["Aplikacija", "za", "salon"].map((w) => L.w("v05", w) - 0.04);
    c.flood = c.revealEnd - 0.12;
    c.t5Out = L.e("v05") + 0.1;
    // 5. "Kad je zakazivanje lako, klijenti dolaze češće." — the bed is back hard; her phone runs the client booking quickly:
    //    Kenan → Petak / 17:00 → "Zakazano" (no finger: the buttons give, the thin white sweep points at each choice)
    c.mBack = L.s("v06") - 0.02;
    c.fTap1 = L.s("v06") + 0.3;                // "Nastavi" on Kenan
    c.fRoll = c.fTap1 + 0.3;                   // day + time drums roll to Petak / 17:00
    c.fTap2 = c.fRoll + 1.0;                   // "Zakaži" (after the sweep on "Petak … 17:00")
    c.done = c.fTap2 + 0.2;                    // "Zakazano"
    // 6. "Ne kucaš poruke, nego šišaš." — an eased move within the shop from her to Kenan cutting (face visible); the biggest drop.
    //    His quiet phone on the trolley shows the "Novi termin" pushes (they land while the camera travels)
    c.toKen = Math.max(L.e("v06") - 0.15, c.done + 1.0); c.kenIn = c.toKen + 1.4;
    c.lower = c.toKen + 0.5;                   // she lowers the phone as the camera leaves her
    c.n1 = c.toKen + 0.35; c.n2 = c.n1 + 0.35; c.n3 = c.n2 + 0.35;
    c.drop = L.s("v07");
    // 7. "A aplikacija ih podsjeti da ne zaborave." — Mirza on his couch at home (the only place outside the shop) gets the
    //    reminder, then a soft dip back to the shop: he walks in on time, Kenan double-takes
    c.home = Math.max(L.e("v07") + 0.45, c.kenIn + 1.3);
    c.remind = Math.max(L.w("v08", "aplikacija") - 0.02, c.home + 0.55);
    c.react = L.w("v08", "podsjeti") + 0.05;
    c.thumb = c.react + 0.15; c.thumbEnd = c.thumb + 1.3;   // v6: the thumbs-up: one eased 0.5 s arc, then held still ≈ 0.8 s+ (until the dip)
    c.arrive = Math.max(L.e("v08") + 0.1, c.thumbEnd + 0.05);   // soft dip to the shop
    c.dbl1 = c.arrive + 0.75; c.dbl2 = c.arrive + 1.15;
    // 8–9. the shared CTA (lib/cta.js, comment mode)
    Object.assign(c, window.ChairoCTA.cues(L, window.Z.cta, { start: c.arrive + 1.7 }));
    // 10. v7 (owner): no urgency line. The film ends on the CTA line + the comment stream: a short tail for the last words to be
    //     read and the song to fade (no logo close)
    c.filmEnd = L.e("ctaLine") + 1.35;
    c.brand = c.filmEnd + 1;                    // no brand close: lib/cta.js skips it (cta.noClose)
    c.endIn = c.filmEnd + 1;
    // music sections (tools/build.mjs): tense bed → OUT for the clip [clipIn, bedBack) → back under "Šalim se." → SILENT under
    // "Aplikacija za salon." [silence, mBack) → back hard on v06 (lift1 = mBack: crash, kick, bells) → biggest on v07 → the owner's track under the CTA
    c.musicOut = [[c.clipIn, c.bedBack], [c.silence, c.mBack]];
    // v7: the owner's full track under the CTA (Z.clipCta), from `from` s into the mp3 to the film's end, no loop; the bed is out
    const CC = window.Z.clipCta;
    if (CC && CC.on) {
      c.ctaClip = L.s("ctaAsk") - CC.pre;
      c.ctaHits = (CC.hits || []).map((h) => c.ctaClip + h - CC.from).filter((h) => h > c.ctaClip && h < c.filmEnd - 0.4);
      c.musicOut.push([c.ctaClip - 0.01, c.filmEnd + 5]);
    }
    c.lift1 = c.mBack; c.rowIn = c.n1; c.big = c.drop;
    c.pushes = [c.n1];
    c.clicks = [c.fTap1, c.fTap2];
    return c;
  },

  /* sound effects: [cue, file in assets/sfx, offset (s), volume, peak (s into the file)]. One per beat, never stacked. */
  sfx: [
    ["brow1", "tick.wav", 0, 0.35, 0.0],
    ["wipe", "flap-short.wav", 0, 0.3, 0.02],
    ["done", "haptic.wav", 0, 0.7, 0.0],
    ["remind", "notification.mp3", 0, 0.55, 0.229],
    ["dbl2", "pop.mp3", 0, 0.3, 0.12],
    ["cta", "whoosh-short.mp3", 0, 0.35, 0.1],
    ["ctaPost", "pop.mp3", 0, 0.45, 0.12],
  ],
  sfxLists: [["clicks", "click-soft.mp3", 0.75, 0.02], ["pushes", "notification.mp3", 0.35, 0.229], ["ctaKeys", "key-press.mp3", 0.35, 0.01]],
  // room tones (v4: the radio is gone)
  ambience: [["shop-ambience.mp3", "hookIn", "home", 0.1], ["room-night.wav", "home", "arrive", 0.18], ["shop-ambience.mp3", "arrive", "cta", 0.1]],

  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", gold: "#E9B45A" },
  hook: { lines: [["NAJBOLJI", "NAČIN"], ["DA", "ZARADIŠ", "VIŠE"], ["KAO", "FRIZER?"]] },
  t3: [["DIGNI", "IM"], ["CIJENE."]],
  t5: [["APLIKACIJA"], ["ZA", "SALON."]],
  prices: { head: "CIJENE", rows: [["Fade", "15 KM"], ["Brada", "8 KM"], ["Klasično", "12 KM"]], plus: "+5 KM" },
  pushes: [
    { title: "Novi termin", body: "Mirza: Fade, pet 23.10. u 17:00" },
    { title: "Novi termin", body: "Senad: Klasično, pet 23.10. u 17:30" },
    { title: "Novi termin", body: "Adnan: Fade + brada, sub 24.10. u 10:00" },
  ],
  remind: { app: "Chairo", when: "sada", title: "Sutra imaš termin", body: "Fade · Kenan, sutra u 17:00", lockDate: "Četvrtak, 22. oktobar", lockTime: "20:30" },
  lockTime: "16:44", lockDate: "Srijeda, 21. oktobar",

  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "16:44",
    who: "Kod koga ćeš?", does: "mi radi",
    barbers: [
      { name: "Lejla", sub: "Šišanje, boja", next: "Sutra u 10:00", look: "long" },
      { name: "Kenan", sub: "Tvoj frizer", next: "Petak u 17:00", look: "kenan" },
      { name: "Amar", sub: "Skin fade, dizajn", next: "Sutra u 12:30", look: "curly" },
    ],
    barberPick: 1, serviceTitle: "fade",
    chips: [], activeChip: 0, services: [], searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Danas", sub: "21. oktobar", long: "Srijeda, 21. oktobar", phrase: ["", "danas"] },
      { label: "Sutra", sub: "22. oktobar", long: "Četvrtak, 22. oktobar", phrase: ["", "sutra"] },
      { label: "Petak", sub: "23. oktobar", long: "Petak, 23. oktobar", phrase: ["u ", "petak"] },
      { label: "Subota", sub: "24. oktobar", long: "Subota, 24. oktobar", phrase: ["u ", "subotu"] },
    ],
    dayStart: 0, dayPick: 2, durationMin: 30,
    timesStart: [], timesPick: ["15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00"], timePick: 4,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Petak, 23. oktobar"], ["Vrijeme", "17:00 – 17:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Ferhadija 12", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
// the CTA lines (ids ctaAsk, ctaLine; same narrator, stand-in voice). v7: the urgency line (v11) is gone
window.Z.vo.push(...window.ChairoCTA.vo(window.Z.cta));
// v9: this film's own CTA takes (same narrator as the film), not the shared Katie takes in assets/vo/cta/
for (const l of window.Z.vo) if (l.id === "ctaAsk" || l.id === "ctaLine") l.file = `snimak/tts/${l.id === "ctaAsk" ? "cta-ask" : "cta-comment"}.mp3`;
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
