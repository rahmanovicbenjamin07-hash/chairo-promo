/* config.js — THE source of truth for "Njujork". Every on-screen string, colour, voice line and sound lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     npm run build     → speaks / reads the voice, writes timing.js, mixes assets/audio/mix.wav

   The film (user brief: motion all the time, a strong line, fast-paced, clean; "you're in New York on holiday, chilling, then
   *ting* — you answer a message, the next one, you keep getting interrupted. To avoid that, use Chairo."). Winter night, no people.
     1. HOOK         Times Square at night in the snow, billboards switching, cabs crossing, steam; "NJUJORK" slams in, letter by letter
     2. CALM         whip-pan to the bridge + the skyline: "Opuštaš se… i onda:" → *ting*
     3. INTERRUPTED  three fast cycles, each in a different place (bridge → tree plaza → Times Square): the phone shoots up with a chat,
                     the reply types itself (the keys flash), sent, the phone drops, whip-pan, *ting* again; then a storm of notifications
     4. THE TURN     grey freeze + silence: "Da to izbjegneš," and the Chairo logo draws on "koristi Chairo."
     5. THE FIX      colour whips back (the tree plaza), the phone rises on silent, Raspored fills by itself
     6. THE CTA      dark end card, "Pošalji mi u DM:" + the DM box typing ODMOR, DM bubbles streaming behind — every line stays */
window.Z = {
  /* ---------- 1. the voice ---------- Stand-in: edge-tts Goran (free). "Chairo" is spoken "Čero" (say) / written Chairo (cap). */
  voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+10%", lufs: -19 },
  captions: false,
  // the one line on the grey freeze (line 2 unused here; the logo + "Chairo" answer it)
  headline: ["Da to izbjegneš,", ""],
  turnLine: "",
  title: "NJUJORK",

  /* ---------- 2. the script ----------  gap = silence BEFORE the line */
  vo: [
    { id: "v01", gap: 0.25, say: "Njujork. Prvi dan odmora." },
    { id: "v02", gap: 0.35, say: "Opuštaš se… i onda:" },
    { id: "v03", gap: 0.6, say: "Odgovoriš na poruku." },                     // *ting* just before it (cycle 1)
    { id: "v04", gap: 0.75, say: "Pa na sljedeću." },                         // cycle 2
    { id: "v05", gap: 1.15, say: "I sljedeću." },                             // cycle 3
    { id: "v06", gap: 0.5, say: "Stalno te neko prekida." },                  // the storm
    { id: "v07", gap: 0.3, say: "Da to izbjegneš, koristi Čero.", cap: "Da to izbjegneš, koristi Chairo." },   // the freeze → the logo
    { id: "v08", gap: 0.5, say: "Klijenti sami zakazuju, telefon šuti, a ti uživaš u Njujorku." },
    { id: "v09", gap: 2.0, say: "Pošalji mi u DM riječ odmor, i šaljem ti besplatan link za Čero.", cap: "Pošalji mi u DM riječ ODMOR, i šaljem ti besplatan link za Chairo." },
  ],
  maxLength: 34,
  endHold: 1.2,
  endSeconds: 2.7,

  /* ---------- 3. music + the city ---------- */
  music: { synth: true, bpm: 112, volume: 0.62, sections: [1.0, 1.25, 1.35], floorDb: -40 },
  // the city hum (the sea synth: a low rumble + a little wind, no waves)
  sea: { volume: 0.26, buzzDuckDb: -6, rumble: 0.5, foam: 0, breeze: 0.22 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {};
    const Z = window.Z, R = Z.replies;
    c.hookIn = 0;
    c.title = 0.12;                                  // "NJUJORK" slams in, letter by letter
    c.cutB = L.s("v02") - 0.22;                      // whip: Times Square → the bridge
    // one chat cycle from its *ting* T: the phone shoots up, the message is there, the reply types, sent, the phone drops
    const cycle = (T, n) => {
      const keys = []; for (let i = 0; i < R[n].length; i++) keys.push(T + 0.5 + i * 0.055);
      const send = keys[keys.length - 1] + 0.12;
      return { T, keys, send, drop: send + 0.38 };
    };
    const c1 = cycle(L.s("v03") - 0.45, 0);
    c.cutC = c1.drop + 0.22;                         // whip: bridge → tree plaza
    const c2 = cycle(Math.max(L.s("v04") - 0.35, c.cutC + 0.28), 1);
    c.cutA = c2.drop + 0.22;                         // whip: tree plaza → Times Square
    const c3 = cycle(Math.max(L.s("v05") - 0.3, c.cutA + 0.28), 2);
    const chats = [c1, c2, c3];
    c.chatT = chats.map((x) => x.T);
    c.chatK0 = c1.keys; c.chatK1 = c2.keys; c.chatK2 = c3.keys;   // plain number lists (the build keeps numbers only)
    c.typing = [].concat(...chats.map((x) => x.keys));
    c.sends = chats.map((x) => x.send);
    c.drops = chats.map((x) => x.drop);
    c.whips = [c.cutB, c.cutC, c.cutA];
    // the storm: banners pile up over everything (the phone stays up with the last chat)
    c.storm0 = Math.max(c3.send + 0.3, L.s("v06") - 0.1);
    const storm = []; { let t = c.storm0; const g = [0.16, 0.15, 0.14, 0.13, 0.12, 0.12, 0.11, 0.11]; storm.push(t); for (const d of g) { t += d; storm.push(t); } }
    c.storm = storm;
    c.buzzes = [...c.chatT, ...storm];
    c.buzzLen = c.buzzes.map(() => 0.3);
    // the turn: grey + silence, "Da to izbjegneš," then the logo draws on "koristi", "Chairo" on "Čero"
    c.freeze = Math.max(storm[storm.length - 1] + 0.3, L.s("v07") - 0.3);
    c.cap1 = L.s("v07") - 0.05;
    c.cap2 = c.cap1 + 0.01;
    c.brandIn = L.w("v07", "koristi") - 0.12;
    c.wordIn = L.w("v07", "Čero") - 0.08;
    c.subIn = c.wordIn;
    // the fix: colour whips back on the tree plaza, the phone rises on silent, Raspored fills
    c.color = L.e("v07") + 0.12;
    c.calm = c.color;
    c.hush = [c.freeze, c.color];
    c.up = c.color + 0.12;
    c.upD = 0.8;
    c.focus = c.up + 0.05;
    c.landed = c.up + c.upD;
    c.silent = c.landed + 0.02;
    c.lands = [];
    {
      const t0 = Math.max(c.landed + 0.2, L.w("v08", "zakazuju") - 0.05);
      const step = Math.max(0.34, Math.min(0.5, (L.w("v08", "uživaš") - t0) / 4));
      for (let k = 0; k < 5; k++) c.lands.push(t0 + k * step);
    }
    c.stripe = c.lands[4] + 0.35;
    // the end card + CTA
    c.endIn = L.s("v09") - 0.8;
    c.brand = c.endIn;
    c.logoDraw = c.endIn + 0.05;
    c.drawn = c.endIn + 0.55;
    c.endWord = c.endIn + 0.3;
    c.ctaL0 = L.s("v09") - 0.05;
    c.pill = L.s("v09") + 0.15;
    c.keys = [];
    { const k0 = L.w("v09", "odmor") - 0.05; for (let i = 0; i < Z.endCard.dmWord.length; i++) c.keys.push(k0 + i * 0.085); }
    c.send = c.keys[c.keys.length - 1] + 0.3;
    c.ctaL1 = Math.max(c.send + 0.25, L.w("v09", "šaljem") - 0.05);
    c.endUrl = L.e("v09") + 0.05;
    Z.endSeconds = L.e("v09") + 1.8 - c.endIn;
    c.filmEnd = c.endIn + Z.endSeconds;
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file)] */
  sfx: [
    ["title", "impact-bass-1.mp3", 0.25, 0.12, 0.0],     // the title lands
    ["freeze", "impact-bass-1.mp3", 0.0, 0.15, 0.0],      // the freeze: one deep hit as everything stops
    ["brandIn", "whoosh-short.mp3", 0.0, 0.22, 0.0],     // the banners + the phone drop away, the logo draws
    ["color", "sparkle.mp3", 0.0, 0.28, 0.0],            // the colour comes back
    ["landed", "flip-a.mp3", -0.5, 0.14, 0.05],          // the phone turning to face us
    ["stripe", "chime.mp3", 0.0, 0.3, 0.416],            // the full day
  ],
  ambience: [],
  sfxLists: [
    ["whips", "whoosh-short.mp3", 0.3, 0.0],             // every whip-pan
    ["typing", "key-press.mp3", 0.2, 0.0],               // the reply typing itself
    ["sends", "whoosh-short.mp3", 0.12, 0.0],            // a reply sent
    ["keys", "key-press.mp3", 0.3, 0.0],                 // the DM word typed on the end card
  ],
  // every *ting* (the three chats + the storm): the two-note ting
  buzzSfx: { msg: ["ting.wav", 0.42], call: ["ting.wav", 0.42], ping: null },

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  // the three chats: who writes, what, and what you answer (typed live)
  chats: [
    { who: "Mirza", col: "#E8C46A", msg: "Imaš li slobodno sutra?" },
    { who: "Adnan", col: "#9FC2B8", msg: "Brate, kad možeš?" },
    { who: "Edin", col: "#E39A6E", msg: "Može li danas fade?" },
  ],
  replies: ["Može u 14h", "Petak u 16h", "Sutra u 10?"],
  // the storm banners (after the three chats); kind msg | call
  cards: [
    { kind: "msg", who: "Mirza", text: "Imaš li slobodno sutra?" },
    { kind: "msg", who: "Adnan", text: "Brate, kad možeš?" },
    { kind: "msg", who: "Edin", text: "Može li danas fade?" },
    { kind: "msg", who: "Senad", text: "Ima li šta za petak?" },
    { kind: "call", who: "Tarik", text: "Propušteni poziv" },
    { kind: "msg", who: "Dino", text: "Jesi li to zatvorio?" },
    { kind: "msg", who: "Faruk", text: "Javi se kad vidiš" },
    { kind: "msg", who: "Haris", text: "Radiš li 31.?" },
    { kind: "call", who: "Kenan", text: "Propušteni poziv (2)" },
    { kind: "msg", who: "Emir", text: "Možeš li me ubaciti?" },
    { kind: "msg", who: "Mirza", text: "Halo?" },
    { kind: "msg", who: "Adnan", text: "???" },
  ],
  app: { clock: "19:42", date: "Ponedjeljak, 5. oktobar" },
  endCard: { word: "Chairo", lines: ["Pošalji mi u DM:", "Šaljem ti besplatan link."], dmWord: "ODMOR", dmPlaceholder: "Poruka…", url: "chairo.app", drawDuration: 0.5, drawStagger: 0.04 },
};
