/* config.js — THE source of truth for "147 poruka" (decembar). Every on-screen string, colour, voice line and sound lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     npm run build     → speaks / reads the voice, writes timing.js, mixes assets/audio/mix.wav

   Concept A (approved 2026-11-30): ONE message — clients book themselves, so you stop answering messages. December = the barber's
   busiest, most exhausting month.
     1. HOOK      a giant red message badge spins 1 → 147 (odometer, tings) over the blurred living room: "Decembar." … "poruka"
     2. PAIN      three quick cuts of a December evening (no people): the couch by the tree, the family dinner, the bedroom at 00:13;
                  a message drops in on each ("Imaš li termin 31.?", "Može sutra?", "Halo??"), the corner counter keeps climbing
     3. LINE      the screen cracks to black, silence: "Radiš 8 sati. / A odgovaraš 24."
     4. HOW       3 clear steps, a big step number on top: 1 the link in the bio is tapped · 2 the client picks a time himself, Zakaži ✓
                  · 3 it lands in Raspored by itself while the badge counts 147 → 0
     5. PAYOFF    back on the couch by the tree: "Ti uživaj u praznicima. / Termini se zakazuju sami."
     6. CTA       "Napiši DECEMBAR u DM" — the DM box types the word, bubbles stream behind; every line stays */
window.Z = {
  voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", tempo: 1.08, lufs: -19 },   // ElevenLabs Sarah (v4), one take: snimak/tts/full.mp3, each line cut at the pauses
  captions: false,

  vo: [
    { id: "v01", file: "snimak/tts/full.mp3", from: 0, to: 3.72, gap: 0.2, say: "Decembar. Sto četrdeset sedam poruka." },
    { id: "v03", file: "snimak/tts/full.mp3", from: 3.72, to: 6.74, gap: 0.4, say: "Imaš li termin? Može sutra? Halo?" },   // gap: the living room comes into focus
    { id: "v04", file: "snimak/tts/full.mp3", from: 6.74, to: 10.2, gap: 0.75, say: "Radiš osam sati, a odgovaraš dvadeset četiri." },
    { id: "v05", file: "snimak/tts/full.mp3", from: 10.2, to: 12.07, gap: 0.35, say: "Sa Čairom, jedan link.", cap: "Sa Chairom, jedan link." },
    { id: "v06", file: "snimak/tts/full.mp3", from: 12.07, to: 13.82, gap: 0.25, say: "Klijent sam bira termin." },
    { id: "v07", file: "snimak/tts/full.mp3", from: 13.82, to: 16.03, gap: 0.25, say: "Gotovo. Nula poruka." },
    { id: "v08", file: "snimak/tts/full.mp3", from: 16.03, to: 19.43, gap: 0.3, say: "Ti uživaj u praznicima, termini se zakazuju sami." },
    { id: "v09", file: "snimak/tts/full.mp3", from: 19.43, to: 23.25, gap: 1.0, say: "Napiši decembar u DM, i šaljem ti besplatan link.", cap: "Napiši DECEMBAR u DM, i šaljem ti besplatan link." },
  ],
  maxLength: 32,
  endHold: 1.0,
  endSeconds: 2.7,

  music: { synth: true, bpm: 108, volume: 0.62, sections: [1.0, 1.25, 1.35], floorDb: -40 },
  // a quiet room tone (the sea synth: a low hum, no waves)
  sea: { volume: 0.14, buzzDuckDb: -6, rumble: 0.4, foam: 0, breeze: 0.12 },

  cues: (L) => {
    const c = {};
    const Z = window.Z;
    c.hookIn = 0;
    // 1. HOOK: "Decembar." at once; the badge counts 1 → 147 (accelerating) and lands on "poruka"
    c.decIn = 0.06;
    c.cnt0 = 0.25;
    c.cnt1 = Math.max(c.cnt0 + 0.8, L.w("v01", "poruka") - 0.08);
    c.porIn = L.w("v01", "poruka") - 0.04;
    c.countTings = [];
    for (let k = 0; k < 12; k++) c.countTings.push(c.cnt0 + (c.cnt1 - c.cnt0) * Math.sqrt(k / 11));
    // 2. PAIN: the living room comes into focus, then three messages, three places
    c.s1 = L.e("v01") + 0.12;
    c.b1 = L.s("v03") - 0.06;
    c.cutS2 = L.w("v03", "Može") - 0.22;
    c.b2 = c.cutS2 + 0.12;
    c.cutS3 = L.w("v03", "Halo") - 0.22;
    c.b3 = c.cutS3 + 0.12;
    c.buzzes = [...c.countTings, c.b1, c.b2, c.b3];
    c.buzzLen = c.buzzes.map(() => 0.25);
    // 3. LINE: crack → black → silence, the two lines; the white stripe under "24"
    c.crack = Math.max(L.e("v03") + 0.15, c.b3 + 0.45);
    c.l1 = Math.max(L.s("v04") - 0.04, c.crack + 0.42);
    c.l2 = Math.max(L.w("v04", "a") - 0.04, c.l1 + 0.35);
    c.l2stripe = L.w("v04", "dvadeset") - 0.05;
    // 4. HOW: the phone rises on the dark; step 1 the link, step 2 the client books, step 3 Raspored + the badge 147 → 0
    c.m1 = L.s("v05") - 0.3;
    c.calm = c.m1;
    c.hush = [c.crack, c.m1];
    c.step1 = L.s("v05") - 0.02;
    c.tapLink = L.w("v05", "link") + 0.02;
    c.m2 = L.s("v06") - 0.2;
    c.step2 = c.m2 + 0.05;
    c.tapTime = Math.max(c.m2 + 0.35, L.w("v06", "bira") - 0.05);
    c.tapBook = c.tapTime + 0.38;
    c.booked = c.tapBook + 0.1;
    c.m3 = L.s("v07") - 0.2;
    c.step3 = c.m3 + 0.05;
    c.lands = []; for (let k = 0; k < 5; k++) c.lands.push(c.m3 + 0.28 + k * 0.22);
    c.cd0 = c.m3 + 0.25;
    c.cd1 = Math.max(c.cd0 + 0.8, L.w("v07", "Nula") - 0.02);
    c.stripe = c.lands[4] + 0.25;
    c.taps = [c.tapLink, c.tapTime, c.tapBook];
    c.oks = [c.booked];
    // 5. PAYOFF: whip back to the couch by the tree, the two lines
    c.pay = L.e("v07") + 0.12;
    c.p1 = L.s("v08") - 0.04;
    c.p2 = L.w("v08", "termini") - 0.04;
    c.whips = [c.cutS2, c.cutS3, c.pay];
    // 6. CTA
    c.endIn = L.s("v09") - 0.8;
    c.brand = c.endIn;
    c.logoDraw = c.endIn + 0.05;
    c.drawn = c.endIn + 0.55;
    c.endWord = c.endIn + 0.3;
    c.ctaL0 = L.s("v09") - 0.05;
    c.pill = L.s("v09") + 0.15;
    c.keys = [];
    { const k0 = L.w("v09", "decembar") - 0.05; for (let i = 0; i < Z.endCard.dmWord.length; i++) c.keys.push(k0 + i * 0.075); }
    c.send = c.keys[c.keys.length - 1] + 0.3;
    c.ctaL1 = Math.max(c.send + 0.25, L.w("v09", "šaljem") - 0.05);
    c.endUrl = L.e("v09") + 0.05;
    Z.endSeconds = L.e("v09") + 1.2 - c.endIn;
    c.filmEnd = c.endIn + Z.endSeconds;
    return c;
  },

  sfx: [
    ["decIn", "impact-bass-1.mp3", 0.02, 0.12, 0.0],     // "Decembar." lands
    ["crack", "crack.wav", -0.005, 0.8, 0.0],            // the screen cracks (glass: the hit, the splinters, the tinkles)
    ["crack", "impact-bass-1.mp3", 0.12, 0.12, 0.0],     // … to black
    ["m1", "sparkle.mp3", 0.1, 0.24, 0.0],               // the fix begins
    ["cd1", "chime.mp3", 0.0, 0.3, 0.416],               // the badge hits 0
    ["stripe", "pop.mp3", 0.0, 0.2, 0.012],              // the full day
  ],
  ambience: [],
  sfxLists: [
    ["whips", "whoosh-short.mp3", 0.3, 0.0],
    ["taps", "click-soft.mp3", 0.45, 0.0],
    ["oks", "pop.mp3", 0.32, 0.012],
    ["keys", "key-press.mp3", 0.3, 0.0],
  ],
  // every ting (the count + the three messages)
  buzzSfx: { msg: ["ting.wav", 0.36], call: ["ting.wav", 0.36], ping: null },

  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  hook: { top: "Decembar.", unit: "poruka", count: 147 },
  pain: [
    { kind: "msg", who: "Mirza", text: "Imaš li termin 31.?" },
    { kind: "msg", who: "Adnan", text: "Može sutra?" },
    { kind: "msg", who: "Senad", text: "Halo??" },
  ],
  lines: ["Radiš 8 sati.", "A odgovaraš 24."],
  steps: ["Jedan link", "Klijent bira termin", "Termin je u rasporedu"],
  payoff: ["Ti uživaj u praznicima.", "Termini se zakazuju sami."],
  profile: { user: "kenan.barber", name: "Kenan Barber", bio: ["Fade · brada · klasično", "Ferhadija 12, Sarajevo"], link: "chairo.app/book/kenan" },
  cards: [],
  app: { clock: "21:47", date: "Ponedjeljak, 5. oktobar" },
  endCard: { word: "Chairo", lines: ["Napiši mi u DM:", "Šaljem ti besplatan link."], dmWord: "DECEMBAR", dmPlaceholder: "Poruka…", url: "chairo.app", drawDuration: 0.5, drawStagger: 0.04 },
};
