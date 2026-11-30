/* config.js — THE source of truth for "Zima" (the winter twin of "Odmor"). Every on-screen string, colour, voice line and sound lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     npm run build     → speaks / reads the voice, writes timing.js, mixes assets/audio/mix.wav

   The film (same story as Odmor v5, but it is December: a mountain chalet, not a beach):
     1. THE PROBLEM  v2 (user notes): NIGHT, a much bigger window, a smaller table, a Christmas tree in the corner, ~28 s. "Konačno odmor. Planine,
                     snijeg, topli čaj…" → notifications pop fast one below another and the list scrolls (no shaking)
     2. THE FREEZE   grey + dark + silence, the headline "Ti si na odmoru. / Tvoj salon nije." (the voice says it)
     3. THE TURN     "Pusti Chairo da radi za tebe.": the banners drop, the Chairo logo draws over the grey, "radi za tebe."
     4. THE FIX      colour floods back; the phone rises, silent mode on, Raspored fills by itself
     4b. BACK HOME   "Vratiš se kući, a salon ti je pun." — a 3-way split: a tram, a café, a couch: three clients book on their
                     phones (no people drawn); then the barber's phone flips through a full week
     5. THE CTA      dark end card (DM bubbles with the keyword stream up behind it): the chair draws, "Chairo", "Pošalji mi u DM:" + a DM box typing ODMOR, "Šaljem ti besplatan link."
   No subtitles (the headline is the one big caption, on purpose). */
window.Z = {
  /* ---------- 1. the voice ----------
     Stand-in: edge-tts Goran (free). Final: the user's own recording or ElevenLabs v3 takes, one file per line (NARACIJA.md has the
     prompts), e.g. voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", lufs: -19, match: "line" } + each line's say
     set to what was actually said. "Chairu" is spoken "Čeru": say holds the spelling the voice reads, cap the subtitle spelling. */
  voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+8%", lufs: -19 },
  // captions: off by default (the user removed them in kako-radi); true = a dark box per line on the story parts
  captions: false,
  // the one big caption: on the grey freeze, line by line with the voice
  headline: ["Ti si na odmoru.", "Tvoj salon nije."],

  /* ---------- 2. the script (also in NARACIJA.md) ----------  gap = silence BEFORE the line */
  vo: [
    { id: "v01", gap: 1.4, say: "Konačno odmor. Planine, snijeg, topli čaj…" },   // gap: the night view settles first
    { id: "v02", gap: 3.9, say: "Ti si na odmoru. Tvoj salon nije." },               // gap: the banner storm, then the freeze
    { id: "v03", gap: 0.6, say: "Pusti Čero da radi za tebe.", cap: "Pusti Chairo da radi za tebe." },
    { id: "v04", gap: 0.7, say: "Klijenti sami zakazuju, a telefon šuti." },      // gap: the colour comes back, the phone rises
    { id: "v05", gap: 0.35, say: "Raspored se puni dok ti uživaš." },
    { id: "v06", gap: 0.9, say: "Vratiš se kući, a salon ti je pun." },                         // back home: the busy salon
    { id: "v07", gap: 0.3, say: "Chairo je odradio sav posao, a ti nisi potrošio ni trunku energije.", cap: "Chairo je odradio sav posao, a ti nisi potrošio ni trunku energije." },
    { id: "v08", gap: 1.7, say: "Pošalji mi u DM riječ odmor, i šaljem ti besplatan link za Čero.", cap: "Pošalji mi u DM riječ ODMOR, i šaljem ti besplatan link za Chairo." }, // gap: the end card opens first
  ],
  maxLength: 38,
  endHold: 1.6,     // after "odmaraš." the last bookings land + the stripe on the count, before the end card
  endSeconds: 2.7,   // end card: the chair draws, "Chairo", two lines, chairo.app (each line reads ≥ 2 s)

  /* ---------- 3. music: percussion only (tools/build.mjs → "music"), one grid from frame 0, never stops ----------
     part 1 (0 → cues.calm): a tense, slightly irritating pulse (tight 16th ticks, a muted kick on every beat, rim knocks), muffled
     on every buzz; part 2 (cues.calm → end): a relaxed but alive groove (soft kick, shaker, claps, finger snaps), the end card
     keeps it, one soft accent when the chair is drawn. sections = gain per part; floorDb = the level it is ducked to under the voice */
  music: { synth: true, bpm: 104, volume: 0.62, sections: [1.0, 1.25, 1.35], floorDb: -40 },
  // the sea (synthesized gently in build.mjs: slow swells + a soft wash + a little wind), ducked under every buzz in part 1
  // the mountain air instead of the sea: the same synth with the foam off and the breeze up (a soft wind)
  sea: { volume: 0.34, buzzDuckDb: -9, rumble: 0.22, foam: 0, breeze: 0.55 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ----------
     L.s(id) line start · L.e(id) line end · L.w(id, "word") the moment that word starts · L.endHold */
  cues: (L) => {
    const c = {};
    c.hookIn = 0;
    // 1. THE PROBLEM: banners rapid-fire right after "Konačno odmor." (each buzz = one banner, cards[] below in order)
    c.b0 = L.e("v01") + 0.35;
    {
      const gaps = [0.3, 0.28, 0.26, 0.24, 0.22, 0.2, 0.19, 0.18, 0.17, 0.16, 0.15, 0.15, 0.14, 0.14, 0.13], out = [c.b0];
      for (const g of gaps) { if (out.length >= window.Z.cards.length) break; out.push(out[out.length - 1] + g); }
      c.buzzes = out;
      c.buzzLen = out.map((_, i) => (window.Z.cards[i].kind === "call" ? 1.02 : 0.42));
    }
    // 2. THE FREEZE: grey + dark + silence, the headline (line 1 with "Ti si na odmoru.", line 2 on "Tvoj")
    c.freeze = c.buzzes[c.buzzes.length - 1] + 0.3;
    c.cap1 = L.s("v02") - 0.05;
    c.cap2 = L.w("v02", "Tvoj") - 0.05;
    // 3. "Zato postoji Chairo.": the headline goes, the banners drop, the logo draws, the word on "Čero"
    c.brandIn = L.s("v03") - 0.12;
    c.wordIn = L.w("v03", "Čero") - 0.08;
    c.subIn = L.w("v03", "radi") - 0.06;             // "radi za tebe." under the word
    // 4. THE FIX: colour floods back (the music + sea return with it), the phone rises silent, Raspored fills
    c.color = L.e("v03") + 0.12;
    c.calm = c.color;
    c.hush = [c.freeze, c.color];
    c.up = c.color + 0.2;
    c.upD = 1.0;
    c.focus = c.up + 0.1;
    c.landed = c.up + c.upD;
    c.silent = c.landed + 0.02;
    c.lands = [];
    {
      const t0 = Math.max(c.landed + 0.3, L.w("v04", "zakazuju") - 0.05);
      const step = Math.max(0.45, Math.min(0.65, (L.e("v05") + 0.2 - t0) / 4));
      for (let k = 0; k < 5; k++) c.lands.push(t0 + k * step);
    }
    c.stripe = c.lands[4] + 0.4;
    // back home (v4, user note: no salon, no people): the frame splits into three bands — a night tram, a café, a couch at home —
    // and in each a client books a slot on their phone (tap a time, tap Zakaži, ✓ Zakazano); then the bands slide away and the
    // barber's phone flips through the week, every day full
    c.split = L.s("v06") - 0.3;
    c.bk = [c.split + 0.75, c.split + 1.55, c.split + 2.35];
    c.taps = []; c.bk.forEach((t) => c.taps.push(t, t + 0.6));
    c.oks = c.bk.map((t) => t + 0.72);
    c.unsplit = c.bk[2] + 1.35;
    c.days = [];
    {
      const t0 = c.unsplit + 0.55, step = Math.max(0.38, Math.min(0.6, (L.e("v07") - 0.15 - t0) / 4));
      for (let k = 0; k < 5; k++) c.days.push(t0 + k * step);
    }
    // the end card + CTA: it opens 0.8 s before the CTA line; the DM box types the word as the voice says it
    c.endIn = L.s("v08") - 0.8;
    c.brand = c.endIn;
    c.logoDraw = c.endIn + 0.05;
    c.drawn = c.endIn + 0.55;
    c.endWord = c.endIn + 0.3;
    c.ctaL0 = L.s("v08") - 0.05;                    // "Pošalji mi u DM:"
    c.pill = L.s("v08") + 0.15;                     // the DM box pops in
    c.keys = [];
    { const k0 = L.w("v08", "odmor") - 0.05; for (let i = 0; i < window.Z.endCard.dmWord.length; i++) c.keys.push(k0 + i * 0.085); }
    c.send = c.keys[c.keys.length - 1] + 0.3;       // the send button is pressed, the word flies up as a sent message
    c.ctaL1 = Math.max(c.send + 0.25, L.w("v08", "šaljem") - 0.05);   // "Šaljem ti besplatan link."
    c.endUrl = L.e("v08") + 0.05;
    window.Z.endSeconds = L.e("v08") + 1.8 - c.endIn; // the card holds 2 s after the last word
    c.filmEnd = c.endIn + window.Z.endSeconds;
    return c;
  },

  /* ---------- 5. sound effects ----------
     [cue name or seconds, file in assets/sfx, offset (s), volume, peak (s into the file)] — one sound per story beat */
  sfx: [
    ["freeze", "impact-bass-1.mp3", 0.0, 0.15, 0.0],      // the freeze: one deep hit as everything stops
    ["brandIn", "whoosh-short.mp3", 0.0, 0.22, 0.0],     // the banners drop away, the logo starts to draw
    ["color", "sparkle.mp3", 0.0, 0.28, 0.0],            // the colour floods back
    ["landed", "flip-a.mp3", -0.5, 0.14, 0.05],          // the phone turning to face us
    ["split", "whoosh-short.mp3", 0.0, 0.24, 0.0],       // the three bands slide in
    ["unsplit", "whoosh-short.mp3", 0.0, 0.18, 0.0],     // … and away
    ["stripe", "chime.mp3", 0.0, 0.3, 0.416],            // the payoff: the full day (soft, under the music)
  ],
  ambience: [],
  // the fix is silent on purpose: the bookings land without a sound (the phone is on silent)
  sfxLists: [["keys", "key-press.mp3", 0.3, 0.0], ["taps", "click-soft.mp3", 0.45, 0.0], ["oks", "pop.mp3", 0.32, 0.012]],   // one soft key per typed letter in the DM box
  // the problem: per buzz [file, volume] (messages = a short buzz + a soft ping, missed calls = the long double buzz)
  buzzSfx: { msg: ["buzz-0.42.wav", 0.42], call: ["buzz-wood-l.wav", 0.4], ping: ["ping.wav", 0.15] },

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  // the problem: the banners that rapid-fire over the view (generic messenger + missed calls; names from app truth). kind msg | call
  cards: [
    { kind: "msg", who: "Mirza", text: "Imaš li slobodno u subotu?" },
    { kind: "msg", who: "Adnan", text: "Brate, kad možeš?" },
    { kind: "call", who: "Senad", text: "Propušteni poziv" },
    { kind: "msg", who: "Edin", text: "Može sutra u 5?" },
    { kind: "msg", who: "Mirza", text: "Halo?" },
    { kind: "call", who: "Tarik", text: "Propušteni poziv (2)" },
    { kind: "msg", who: "Dino", text: "Jesi li to zatvorio?" },
    { kind: "msg", who: "Faruk", text: "Javi se kad vidiš" },
    { kind: "msg", who: "Haris", text: "Ima li šta za petak?" },
    { kind: "call", who: "Mirza", text: "Propušteni poziv (3)" },
    { kind: "msg", who: "Kenan", text: "Ima li termin danas?" },
    { kind: "msg", who: "Adnan", text: "???" },
    { kind: "msg", who: "Emir", text: "Radiš li 31.?" },
    { kind: "call", who: "Dino", text: "Propušteni poziv" },
    { kind: "msg", who: "Tarik", text: "Možeš li me ubaciti?" },
    { kind: "msg", who: "Senad", text: "Javi se hitno" },
  ],
  app: { clock: "14:32", date: "Ponedjeljak, 5. oktobar" },
  // end card: the chair draws itself, the word, two short lines, the url
  endCard: { word: "Chairo", lines: ["Pošalji mi u DM:", "Šaljem ti besplatan link."], dmWord: "ODMOR", dmPlaceholder: "Poruka…", url: "chairo.app", drawDuration: 0.5, drawStagger: 0.04 },
};
