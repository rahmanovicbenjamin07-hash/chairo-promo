/* config.js — THE source of truth for "Skijanje". v3 (2026-11-30): "Zamisli…" story at the top of Jahorina, the meme echo, the forest crash. Every on-screen string, colour, voice line and sound lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     npm run build     → speaks / reads the voice, writes timing.js, mixes assets/audio/mix.wav

   The film (storyboard.md, approved 2026-11-30: night, floodlit piste, first-person POV only; v2 2026-11-30: straight run, tree
   crash, "Ne dozvoli…", the in-app booking, Christmas everywhere, SFX −6 dB):
     1. HOOK     the barber's phone RECORDING (REC ● 00:00): top of the slope, ski tips, push off, speed builds
     2. SPEED    STRAIGHT down the piste (a gentle drift + bob, speed building): lit pines, the big Christmas tree, the light arch
     3. TING     three opaque banners drop over the recording, one at a time; the camera wobbles, the ski tips drift
     4. STORM    banners pop fast, one below the other, the list scrolls; the run drifts toward a lone pine at the piste edge
     5. CRASH    the pine dead ahead fills the frame → HIT (branches + snow burst) → tumble → white-out → the phone face-up in the
                 snow, the screen cracked, REC stopped, one last lonely *ting*
     6. TURN     grey freeze + "Ne dozvoli da ti / se ovo desi." — the logo draws on "Koristi", "Chairo" on "Čero"
     7. HOW 1    a client's phone (festive bokeh): the Chairo APP: Kod koga ćeš? Kenan → usluga → Pet 4. + 17:30 → Zakaži → Zakazano
     8. HOW 2    the barber's phone (the piste, blurred): Raspored fills by itself, silent bell
     9. REPLAY   the same POV recording, REC ● again, a clean smooth run, no banners, a braking snow spray at the lens
    10. CTA      the njujork end card: logo, "Chairo", "Pošalji mi u DM:", the DM box types ODMOR, bubbles stream behind */
window.Z = {
  /* ---------- 1. the voice ---------- Stand-in: edge-tts Goran (free). "Chairo" is spoken "Čero" (say) / written Chairo (cap). */
  voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+0%", lufs: -19 },
  captions: false,
  // the one line on the grey freeze, in two lines (one line does not fit 1080 px at a readable size)
  headline: ["Ne dozvoli da ti", "se ovo desi."],
  turnLine: "",

  /* ---------- 2. the script ----------  gap = silence BEFORE the line */
  vo: [
    // v3: a story the viewer imagines, at the top of Jahorina
    { id: "v01", gap: 0.3, say: "Zamisli: skijaš na vrhu Jahorine." },
    { id: "v02", gap: 0.4, say: "Snimaš svoj spust…" },
    { id: "v03", gap: 0.55, say: "I odjednom: poruka. Pa još jedna. I još jedna." },
    { id: "v04", gap: 0.4, say: "Izgubiš kontrolu…" },
    /* v3: the MEME, an echo in his head while the pines rush in (no subtitles). The user's real clip (assets/sfx/meme-basamake.wav,
       −18 LUFS, speech 0.25–3.05 s: "…ne u basamake, medo je tamo, medooo!"; the meme as written: "Ne u basamake, ima medo tamo"),
       played 3× overlapping: [offset (s), gain (dB), pan, ffmpeg filter]. The first distant + reverberant + quiet, the last dry + loud;
       an earlier play drops by duckPrev dB when the next one comes in, so the last one is clear. The crash lands on "medooo"'s tail. */
    { id: "m1", gap: 0.1, clip: "assets/sfx/meme-basamake.wav", from: 0.2, to: 3.12, say: "ne u basamake, medo je tamo, medooo", duckPrev: -9,
      echo: [
        [0, -6.5, -0.45, "highpass=f=320,lowpass=f=2600,aecho=0.8:0.9:170|340|520|700:0.6|0.45|0.33|0.24"],
        [0.85, -3.5, 0.45, "highpass=f=200,lowpass=f=4800,aecho=0.8:0.8:120|250|390:0.45|0.3|0.18"],
        [1.7, 1.0, 0, null],
      ] },
    // the crash: the pine fills the frame → tumble → white-out → the cracked phone + one last ting
    { id: "v05", gap: 3.0, say: "Ne dozvoli da ti se ovo desi. Koristi Čero.", cap: "Ne dozvoli da ti se ovo desi. Koristi Chairo." },
    { id: "v06", gap: 0.7, say: "Klijenti sami zakažu termin u aplikaciji." },
    { id: "v07", gap: 1.4, say: "Termin ti odmah sjedne u raspored. Bez ijedne poruke." },
    { id: "v08", gap: 0.6, say: "A ti skijaš na miru." },
    { id: "v09", gap: 2.3, say: "Pošalji mi u DM riječ odmor, i šaljem ti besplatan link za Čero.", cap: "Pošalji mi u DM riječ ODMOR, i šaljem ti besplatan link za Chairo." },
  ],
  maxLength: 50,
  endHold: 1.2,
  endSeconds: 2.7,

  /* ---------- 3. music + the wind ---------- */
  // upbeat synth (kick, claps, 16th hats, offbeat synth bass, chord stabs); cut HARD at the crash, silent through the freeze,
  // a light bed under the two app scenes, the full groove back at the replay
  music: { synth: true, bpm: 122, volume: 0.6, sections: [1.0, 0.75, 1.05], floorDb: -40 },
  // the wind / speed rumble (the sea synth: rumble + breeze, no waves), its level follows cues.windV (0..1)
  sea: { volume: 0.13, buzzDuckDb: -4, voDuckDb: -8, rumble: 0.55, foam: 0, breeze: 0.5, hushFloor: 0.12 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {};
    const Z = window.Z;
    c.hookIn = 0;
    c.recStart = 0;                                  // REC ● 00:00 on frame 0
    // v3: the SUMMIT of Jahorina (the lift's top station, the wide view over the lit valley) until the push off on "spust"
    c.push = L.w("v02", "spust") - 0.15;             // push off over the lip: the camera dips, speed builds
    c.poleL = c.push - 0.05;                         // the poles plant (no hands: shafts come in from the frame edges)
    // v2: the run is STRAIGHT (no carving): a gentle drift + bob, the speed building. Three single tings, then the storm.
    c.ting1 = L.w("v03", "poruka") - 0.12;
    c.ting2 = L.w("v03", 5) - 0.1;                   // "Pa još jedna." (I odjednom poruka Pa još JEDNA)
    c.ting3 = L.w("v03", -1) - 0.1;                  // "I još jedna."
    // the storm: banners pop fast, one below the other
    c.storm0 = Math.max(c.ting3 + 0.45, L.s("v04") - 0.05);
    const storm = []; { let t = c.storm0; const g = [0.2, 0.18, 0.16, 0.15, 0.14, 0.13, 0.12, 0.12, 0.11]; storm.push(t); for (const d of g) { t += d; storm.push(t); } }
    c.storm = storm;
    // the crash: the pine dead ahead fills the frame → HIT → tumble → white-out → the phone
    // v3: "Izgubiš kontrolu…": the storm peaks, he looks up (the stack is swiped off), veers off the piste through a gap in the
    // net into the dark pine FOREST; the pines rush past both sides faster and faster while the meme echoes in his head
    c.lookUp = Math.max(storm[storm.length - 1] + 0.22, L.w("v04", "kontrolu") + 0.15);
    c.exit = c.lookUp + 0.7;                         // crossing the fence line
    c.forestIn = c.lookUp + 1.25;                    // in the forest corridor, straight down between the pines
    { const m = Z.vo.find((v) => v.id === "m1"); c.memeTakes = m.echo.map((e) => L.s("m1") + e[0]); }
    // the crash: right on the tail of the last (dry, loud) "medooo"
    c.crash = c.memeTakes[c.memeTakes.length - 1] + 2.84;
    c.cross = c.crash - 0.45;                        // the last look: the pine rushes in (the cracked phone's frozen frame)
    // a heartbeat under the echo, faster and faster (fx stem, low)
    c.thumps = []; { let t = c.lookUp + 0.3, d = 0.62; while (t < c.crash - 0.12) { c.thumps.push(t); t += d; d = Math.max(0.3, d * 0.9); } }
    c.tumble = c.crash;                              // 0.95 s of tumbling
    c.white = c.crash + 0.8;                         // snow covers the lens
    c.still = c.crash + 1.2;                         // the phone lying face-up in the snow, the screen cracked
    c.lastTing = c.still + 0.55;
    c.buzzes = [c.ting1, c.ting2, c.ting3, ...storm, c.lastTing];
    c.buzzLen = c.buzzes.map(() => 0.3);
    // the turn: grey + silence, "Ne dozvoli da ti / se ovo desi." then the logo draws on "Koristi", "Chairo" on "Čero"
    c.freeze = Math.max(c.lastTing + 0.6, L.s("v05") - 0.3);
    c.cap1 = L.s("v05") - 0.05;
    c.cap2 = L.w("v05", "se ovo") - 0.05;
    c.brandIn = L.w("v05", "Koristi") - 0.12;
    c.wordIn = L.w("v05", "Čero") - 0.08;
    // 7. the client's phone, the Chairo APP: Kod koga ćeš? → Kenan → Nastavi → (Fade + brada) Nastavi → Pet 4. + 17:30 → Zakaži → Zakazano
    c.color = L.e("v05") + 0.12;
    c.hush = [c.crash, c.color];
    c.calm = c.color;
    c.aBarber = Math.max(c.color + 0.72, L.w("v06", "Klijenti"));
    c.aN1 = c.aBarber + 0.32;
    c.aUs = c.aN1 + 0.1;
    c.aN2 = c.aUs + 0.5;
    c.aVr = c.aN2 + 0.1;
    c.aDay = Math.max(c.aVr + 0.3, L.w("v06", "termin") - 0.1);
    c.aTime = c.aDay + 0.45;
    c.roll = 0.5;
    c.aZakazi = c.aTime + c.roll + 0.2;
    c.aDone = c.aZakazi + 0.12;
    c.aCheck = c.aDone + 0.18;
    c.aStripe = c.aCheck + 0.25;
    c.taps = [c.aBarber, c.aN1, c.aN2, c.aZakazi];
    c.swipes = [c.aDay, c.aTime];
    // 8. the barber's phone: Raspored fills, silent bell
    c.s8 = Math.max(L.s("v07") - 0.25, c.aStripe + 0.9);
    c.up = c.s8;
    c.upD = 0.55;
    c.landed = c.up + c.upD;
    c.silent = c.landed + 0.02;
    c.lands = [];
    {
      const t0 = Math.max(c.landed + 0.12, L.w("v07", "sjedne") - 0.05);
      const step = Math.max(0.3, Math.min(0.48, (L.w("v07", "poruke") - t0) / 4));
      for (let k = 0; k < 5; k++) c.lands.push(t0 + k * step);
    }
    c.stripe = c.lands[4] + 0.35;
    // 9. the replay: the same recording, REC from 00:00, a clean run, a braking spray at the lens
    c.replay = L.s("v08") - 0.4;
    c.drawn = c.replay;                              // the music's accent: the full groove is back
    // the end card + CTA
    c.endIn = L.s("v09") - 0.8;
    c.brake = c.endIn - 1.05;
    c.spray = c.endIn - 0.55;
    c.brand = c.endIn;
    c.logoDraw = c.endIn + 0.05;
    c.endWord = c.endIn + 0.3;
    c.ctaL0 = L.s("v09") - 0.05;
    c.pill = L.s("v09") + 0.15;
    c.keys = [];
    { const k0 = L.w("v09", "odmor") - 0.05; for (let i = 0; i < Z.endCard.dmWord.length; i++) c.keys.push(k0 + i * 0.085); }
    c.send = c.keys[c.keys.length - 1] + 0.3;
    c.ctaL1 = Math.max(c.send + 0.25, L.w("v09", "šaljem") - 0.05);
    c.endUrl = L.e("v09") + 0.05;
    Z.endSeconds = L.e("v09") + 2.3 - c.endIn;
    c.filmEnd = c.endIn + Z.endSeconds;
    c.whips = [c.color, c.s8, c.replay];

    // ---- v2: no carving anywhere (the run and the replay are straight); no carve sfx ----
    c.turns = [];
    // the speed (m/s) and the wind level (0..1), sampled every 0.1 s
    const ease = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
    const vAt = (t) => {
      if (t < c.crash) {
        if (t < c.push) return 0;
        let v = 13.5 * ease((t - c.push) / 3.4);
        v += 1.5 * ease((t - c.ting1) / 1.5);
        v += 3.5 * ease((t - c.storm0) / (c.lookUp + 1 - c.storm0));
        v += 3.5 * ease((t - c.forestIn + 0.4) / (c.crash - c.forestIn));   // faster and faster through the forest
        return v;
      }
      if (t < c.crash + 0.95) return 18.5 * (1 - ease((t - c.crash) / 0.95));
      if (t >= c.s8 && t < c.replay) return 2.2;                     // scene 8 background: a slow glide
      if (t >= c.replay && t < c.endIn) return (6 + 8 * ease((t - c.replay) / 1.1)) * (1 - ease((t - c.brake) / (c.endIn - 0.12 - c.brake)));
      return 0;
    };
    c.spdV = []; c.windV = [];
    for (let t = 0; t < c.filmEnd + 0.5; t += 0.1) {
      const v = vAt(t);
      c.spdV.push(Math.round(v * 100) / 100);
      const still = t >= c.still && t < c.color ? 0.3 : 0;
      const s8 = t >= c.s8 && t < c.replay ? 0.25 : 0;
      c.windV.push(Math.round(Math.max(still, s8, Math.min(1, 0.12 + v / 17)) * (t >= c.color && t < c.s8 ? 0 : 1) * (t >= c.endIn ? 0 : 1) * 100) / 100);
    }
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file)]
     v2: EVERY effect −6 dB (×0.5) so the voice and the music lead; the crash still lands but is never harsh. */
  sfx: [
    ["push", "whoosh-short.mp3", 0.1, 0.08, 0.0],        // push off
    ["cross", "whoosh-short.mp3", 0.0, 0.15, 0.0],        // the pine rushes in
    ["exit", "whoosh-short.mp3", -0.1, 0.09, 0.0],        // v3: off the piste, through the gap in the net
    ["crash", "thud.wav", 0.0, 0.45, 0.0],                // the impact
    ["crash", "impact-bass-1.mp3", 0.0, 0.07, 0.0],       // (very loud file: keep ≤ 0.15; v2 ≤ 0.08)
    ["tumble", "whoosh-rev.wav", 0.25, 0.11, 0.0],        // tumbling
    ["white", "thud.wav", 0.05, 0.27, 0.0],               // the phone lands in the snow
    ["freeze", "impact-bass-1.mp3", 0.0, 0.06, 0.0],      // the freeze: one deep hit, low
    ["brandIn", "whoosh-short.mp3", 0.0, 0.11, 0.0],     // the logo draws
    ["color", "sparkle.mp3", 0.0, 0.13, 0.0],            // the colour comes back
    ["aCheck", "chime.mp3", 0.0, 0.21, 0.416],           // "Zakazano"
    ["landed", "flip-a.mp3", -0.4, 0.06, 0.05],          // the barber's phone turning to face us
    ["stripe", "chime.mp3", 0.0, 0.15, 0.416],           // the full day
    ["spray", "whoosh-rev.wav", -0.2, 0.1, 0.0],         // the braking spray
  ],
  ambience: [],
  sfxLists: [
    ["whips", "whoosh-short.mp3", 0.14, 0.0],            // every whip-pan
    ["taps", "click-soft.mp3", 0.25, 0.0],               // the app taps
    ["taps", "haptic.wav", 0.17, 0.0],
    ["swipes", "tick.wav", 0.12, 0.0],                   // the day / time drums roll
    ["lands", "pop.mp3", 0.11, 0.0],                     // each booking lands in Raspored
    ["keys", "key-press.mp3", 0.15, 0.0],                // the DM word typed on the end card
  ],
  // every *ting* (three single ones, the storm, the lonely last one)
  buzzSfx: { msg: ["ting.wav", 0.17], call: ["ting.wav", 0.17], ping: null },
  // per ting: the three single ones clear, the storm under the voice ("Pogledaš samo na sekundu…"), the lonely last one clear
  buzzGain: [1, 1, 1, 0.62, 0.55, 0.52, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 1.1],
  // synthesized snow sounds (tools/build.mjs): the crash crunch (+ the branches snapping), the braking spray (no carving in v2)
  snowSfx: { carve: 0.07, crunch: 0.25, brake: 0.14, heart: 0.28 },
  // synthesized Christmas in the music (tools/build.mjs): sleigh bells on the groove, a bell melody over the chords
  xmas: { jingle: 0.55, bells: 0.5 },

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  // the banners: [0], [1], [2] one at a time, then the storm; the last one lands on the cracked screen. kind msg | call
  cards: [
    { kind: "msg", who: "Mirza", text: "Imaš li slobodno sutra?" },
    { kind: "msg", who: "Amar", text: "Brate, može danas u 5?" },
    { kind: "msg", who: "Senad", text: "Jel radiš subotom?" },
    { kind: "msg", who: "Edin", text: "Koliko je brada?" },
    { kind: "call", who: "Tarik", text: "3 propuštena poziva" },
    { kind: "msg", who: "Dino", text: "Možeš li me ubaciti danas?" },
    { kind: "msg", who: "Faruk", text: "Imaš li termin za fade?" },
    { kind: "msg", who: "Haris", text: "Javi se kad vidiš" },
    { kind: "msg", who: "Emir", text: "Brate??" },
    { kind: "call", who: "Adnan", text: "Propušteni poziv" },
    { kind: "msg", who: "Nedim", text: "Ima li mjesta pred Novu?" },
    { kind: "msg", who: "Mirza", text: "Halo?" },
    { kind: "msg", who: "Amar", text: "Jesi li vidio poruku?" },
    { kind: "msg", who: "Mirza", text: "Jesi li tu?" },
  ],
  /* the client's phone: the Chairo APP booking (screens from dizajn.html via kako-radi/lib/dz.js → lib/dzapp.js; app truth:
     Zakazano shows the service, the price in KM, Dan / Vrijeme / Plaćanje "U salonu", Gdje, "Dodaj u kalendar", "Gotovo").
     "Danas" = srijeda, 2. decembar 2026; the booking = petak, 4. decembar u 17:30 (Raspored in scene 8 shows that day). */
  app: { clock: "19:42", date: "Ponedjeljak, 30. novembar",
    days: ["Danas", "Sutra", "Pet 4.", "Sub 5.", "Pon 7."], pickDay: 2,
    times: ["15:30", "16:30", "17:30", "18:00", "18:30"], pickTime: 2,
    services: [["Fade", "15 KM", "30 min"], ["Fade + brada", "20 KM", "45 min"], ["Skin fade"], ["Klasično"], ["Makaze"]], pickService: 1,
    bookDate: "Petak, 4. decembar",
    // Raspored (scene 8): the booked day + its week strip (no Sunday, as in the app board)
    raspDate: "Petak, 4. decembar", raspStrip: [["Pon", "30"], ["Uto", "1"], ["Sri", "2"], ["Čet", "3"], ["Pet", "4"], ["Sub", "5"]], raspPick: 4 },
  endCard: { word: "Chairo", lines: ["Pošalji mi u DM:", "Šaljem ti besplatan link."], dmWord: "ODMOR", dmPlaceholder: "Poruka…", url: "chairo.app", drawDuration: 0.5, drawStagger: 0.04 },
};
