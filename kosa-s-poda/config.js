/* config.js: the source of truth for "Kosa s poda" v3 (2026-12-15; v1 = 49.7 s, v2 cut to 21-34 s, v3 = real voices, v4 = no music, v5 = no ambience beds: one-shot sound effects on every moment + a shine on the price tag). A fact-STORY film (the owner's format for leads): one true, crazy barber
   fact → the whole true story of it → only the last ~4 s are Chairo. Facts + sources: BRIEF.md.
   World: lib/kosa2d.js (SHOP · MOON · ROOM (the collector) · HOME (Armstrong)). Every time is a named cue from the voice. */
const FX = "assets/sfx/fx2/", MC = "assets/sfx/mc/";   // MC = the real Minecraft XP orb (random/orb.ogg from Mojang's asset server), 8 pitches
const SFXG = 0.7;   // v6: every effect about 3 dB quieter (owner: "a bit quieter")
window.Z = {
  /* ---------- 1. voice ----------  v3: the owner's ElevenLabs takes (tools/split-takes.mjs): Ivan = narrator, Davor = the buyer, Dominik = the barber.
     The edge voices below are only the fallback stand-ins (v1/v2). */
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19,
    tempo: { nar: 1.18, kupac: 1.1, frizer: 1.0 } },
  voices: {
    nar: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+24%", pitch: "-2Hz" },
    frizer: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+10%", pitch: "-10Hz" },
    kupac: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+18%", pitch: "+26Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.14, keep: 0.12, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s). Armstrong never speaks: he was the quiet one */
  vo: [
    { id: "n1", who: "nar", gap: 0.12, say: "Ovaj frizer je kosu s poda prodao za tri hiljade dolara! I umalo završio na sudu." },
    /* v2 (2026-12-15, owner: 21-34 s): "Amerika", "Onda zazvoni telefon", "Ali zovu ga opet", "Frizer zove kupca" and
       "A novac? Skoro sav potrošen" are cut; the phone rings in the gap before k1 / k2, the barber is on the phone in the gap before k3 */
    { id: "n2", who: "nar", gap: 0.16, say: "Jednom mjesečno mu dolazi tihi čovjek." },
    { id: "k1", who: "kupac", gap: 0.62, say: "Prodaj mi njegovu kosu!" },
    { id: "f1", who: "frizer", gap: 0.12, say: "Ne!" },
    { id: "k2", who: "kupac", gap: 0.56, say: "Tri hiljade dolara!" },
    { id: "n6", who: "nar", gap: 0.2, say: "I pokupi kosu s poda." },
    { id: "n7", who: "nar", gap: 0.3, say: "Znaš li ko je to bio?" },
    { id: "n8", who: "nar", gap: 0.22, say: "Nil Armstrong! Prvi na Mjesecu." },
    { id: "n9", who: "nar", gap: 0.2, say: "Kupac ima i kosu Linkolna i Napoleona." },
    { id: "n10", who: "nar", gap: 0.66, say: "Armstrong sazna, i traži kosu nazad!" },
    { id: "k3", who: "kupac", gap: 0.54, say: "Ne dam!" },
    { id: "n12", who: "nar", gap: 0.18, say: "Advokat piše: ili kosa, ili tri hiljade u dobrotvorne svrhe!" },
    { id: "n14", who: "nar", gap: 0.18, say: "Kupac ponudi da plati, ali kosu ne vraća." },
    { id: "n15", who: "nar", gap: 0.2, say: "A frizer ostane bez klijenta s Mjeseca." },
    { id: "n16", who: "nar", gap: 0.26, say: "Ko je tvoj najbolji klijent? Čeiro ti ga pokaže!" },
  ],
  maxLength: 60, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. NO music (v4, owner 2026-12-15: the films must be fully halal). The empty space is filled with real recorded
     ambience per place (CC0, Freesound via Openverse, levelled to -24 LUFS in assets/sfx/amb/) + one-shot sounds ---------- */
  music: {},
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* 1. the hook: the bag of hair, the price, the letter */
    c.price = L.w("n1", "tri") - 0.06;
    c.court = L.w("n1", "umalo") + 0.06;               // the envelope lands on it
    /* 2. the quiet client, once a month */
    c.town = L.s("n2") - 0.16;
    c.month = L.w("n2", "Jednom") - 0.04;              // the months flip
    c.quiet = L.w("n2", "dolazi") + 0.06;              // in on him
    /* v2: the camera beat is cut; press/shoo collapse onto ring so the microphones never show */
    /* 3. the phone (it rings in the gaps: no narrator line) */
    c.ring = L.e("n2") + 0.04;
    c.press = c.ring; c.shoo = c.ring;
    c.pick = L.s("k1") - 0.12;
    c.no = L.s("f1") - 0.02;
    c.ring2 = L.s("k2") - 0.5;
    c.offer = L.s("k2") - 0.03;
    c.eyes = L.w("k2", "hiljade");
    c.sweep = L.s("n6") - 0.14;                        // the hair jumps off the floor into the bag
    c.sold = c.sweep + 1.0;                           // v5: as the last hair lands, so the tag + shine hold ~0.5 s before the cut                // the price tag
    /* 4. who he was */
    c.who = L.s("n7") - 0.14;
    c.mstop = c.who;
    c.dive = L.e("n7") - 0.1;                          // into his eyes
    c.moon = L.s("n8") - 0.04;                         // PEAK 1
    c.mres = c.moon;
    /* 5. the collector */
    c.grab = 0.06;                                     // frame one: the hair jumps off the floor into the bag
    c.room = L.s("n9") - 0.2;
    c.f1 = L.w("n9", "Linkolna") - 0.06;
    c.f2 = L.w("n9", "Napoleona") - 0.06;
    c.f3 = L.w("n9", "Napoleona") + 0.46;                           // Monroe's frame: shown, not said (v2)
    c.mine = L.e("n9") + 0.08;                          // and now his
    /* 6. he finds out */
    c.home = L.s("n10") - 0.12;
    c.learn = L.w("n10", "sazna") + 0.02;
    c.back = L.w("n10", "nazad") - 0.04;                       // the barber on the phone (no line: he calls in the gap)
    c.nope = L.s("k3") - 0.12;                         // PEAK 2: the collector hugs the frame
    /* 7. the lawyer */
    c.law = L.s("n12") - 0.18;
    c.letter = L.w("n12", "piše") + 0.1;
    c.mstop2 = c.letter;
    c.orA = L.w("n12", "kosa") - 0.06;
    c.orB = L.w("n12", "tri") - 0.06;
    /* v2: the wallet beat is cut; money/empty/bills collapse onto end1 so the wallet never shows */
    c.end1 = L.s("n14") - 0.16;
    c.money = c.end1;
    c.mres2 = c.letter + 1.4;                          // the music only dips under the letter
    c.empty = c.end1;
    c.bills = c.end1;
    /* 8. how it ended */
    c.pay = L.w("n14", "ponudi") + 0.1;                // the cheque
    c.keep = L.w("n14", "ali") + 0.02;                 // the frame stays
    c.night = L.s("n15") - 0.2;
    c.look = L.w("n15", "klijenta") - 0.1;                // up to the Moon in the window
    /* 9. Chairo */
    c.phIn = L.s("n16") - 0.22;
    c.top = L.w("n16", "najbolji") - 0.02;             // in on the first name
    c.logoUp = L.e("n16") + 0.24;
    c.endCard = c.logoUp + 0.1;
    c.phOut = c.endCard;
    c.filmEnd = c.logoUp + 2.0;
    c.brand = c.filmEnd;
    c.whooshes = [c.town, c.room, c.home, c.end1];
    c.taps = [];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]
     v5 (owner 2026-12-15): NO ambience beds (they sounded like wind noise). Quiet stretches stay quiet; every picture moment gets
     its own one-shot instead. fx2/ = CC0 Freesound one-shots (via Openverse), peak -1 dBFS; xp0-7 = one pickup "pling" a semitone apart */
  sfx: [
    /* the hook: 8 bits of hair jump into the bag (an XP-style pling each, rising), the price, the lawyer's envelope */
    ...Array.from({ length: 8 }, (_, i) => ["grab", `${MC}orb${i}.wav`, 0.4 + i * 0.11, 0.55, 0.0]),
    ["grab", "pop.mp3", 1.02, 0.1, 0.0],                                  // the "? $" tag pops up
    ["price", `${FX}cash.wav`, 0.0, 0.34, 0.1], ["price", `${FX}sparkle.wav`, 0.06, 0.16, 0.0, 0.8],
    ["court", "whoosh-short.mp3", -0.1, 0.06, 0.0], ["court", `${FX}slap.wav`, 0.12, 0.4, 0.0], ["court", "thud.wav", 0.14, 0.12, 0.0],
    /* the quiet client: the shop calendar tears three months off, then he cuts */
    ...[0, 0.26, 0.52].map((o) => ["month", `${FX}rip.wav`, o, 0.2, 0.0, 0.3]),
    ["town", `${FX}scissors.wav`, 0.3, 0.3, 0.0, 1.9],
    /* the calls */
    ["ring", "ring.wav", 0.0, 0.1, 0.0, 0.5], ["ring2", "ring.wav", 0.0, 0.1, 0.0, 0.42],
    ["no", "impact-bass-1.mp3", 0.0, 0.05, 0.0, 0.4],
    ["eyes", "pop.mp3", 0.0, 0.1, 0.0],
    /* he sweeps the hair into the bag: the same plings again, and the price */
    ...Array.from({ length: 8 }, (_, i) => ["sweep", `${MC}orb${i}.wav`, 0.56 + i * 0.085, 0.55, 0.0]),
    ["sold", `${FX}cash.wav`, 0.0, 0.34, 0.1], ["sold", `${FX}sparkle.wav`, 0.14, 0.16, 0.0, 0.8],
    ["who", `${FX}scissors.wav`, 0.1, 0.26, 0.0, 0.9],
    ["moon", "impact-bass-1.mp3", 0.0, 0.12, 0.0, 0.9],
    /* the collector shows his hair: each frame pops onto the wall, then a rising ping on each name; Armstrong's lands with a sparkle */
    ...[0, 1, 2].map((i) => ["room", "pop.mp3", 0.3 + i * 0.32, 0.08, 0.0]),
    ["f1", `${FX}ping0.wav`, 0.0, 0.36, 0.0], ["f2", `${FX}ping1.wav`, 0.0, 0.36, 0.0], ["f3", `${FX}ping2.wav`, 0.0, 0.36, 0.0],
    ["mine", `${FX}sparkle.wav`, 0.0, 0.2, 0.0, 0.9], ["mine", "thud.wav", 0.0, 0.1, 0.0],
    /* Armstrong at home: his calendar tears off the months (the ~19th second) */
    ...[0, 1, 2, 3].map((i) => ["home", `${FX}rip.wav`, 0.1 + i * 0.2, 0.3, 0.0, 0.28]),
    ["learn", "pop.mp3", 0.0, 0.1, 0.0],
    ["nope", "thud.wav", 0.12, 0.14, 0.0],
    /* the lawyer's letter: it flies in and lands with a slap, opens, then the two choices: the hair (pop) or the money (cash) */
    ["law", "whoosh-short.mp3", 0.2, 0.06, 0.0], ["law", `${FX}slap.wav`, 0.58, 0.4, 0.0],
    ["letter", "flap-light.wav", 0.0, 0.16, 0.0, 0.5], ["letter", "impact-bass-1.mp3", 0.14, 0.06, 0.0, 0.6],
    ["orA", "pop.mp3", 0.0, 0.14, 0.0], ["orA", `${MC}orb5.wav`, 0.02, 0.45, 0.0],
    ["orB", `${FX}cash.wav`, 0.0, 0.3, 0.1],
    ["pay", `${FX}slap.wav`, 0.0, 0.22, 0.0], ["keep", "thud.wav", 0.0, 0.1, 0.0],
    /* Chairo: the phone pops up, the top client lights up */
    ["phIn", "whoosh-short.mp3", 0.04, 0.06, 0.0], ["phIn", `${FX}popup.wav`, 0.16, 0.3, 0.0], ["top", `${FX}ping2.wav`, 0.0, 0.22, 0.0],
    ["endCard", "pop.mp3", 0.0, 0.14, 0.0],   // v6: the chair mark pops with the card
  ].map((e) => { e[3] *= SFXG; return e; }),
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  /* app truth: bsaas-app top-clients-modal.tsx + i18n/locales/bs/analytics.ts (Analitika → Najbolji klijenti). The names + numbers are a made-up shop */
  top: {
    head: "Analitika", title: "Najbolji klijenti", intro: "Tvoji klijenti koji najviše troše. Računaju se samo završeni termini.",
    ranges: ["90 dana", "12 mjeseci", "Ukupno"], sorts: ["Potrošeno", "Posjete", "Zadnja posjeta"], summary: "6 klijenata · ukupno 420 KM",
    rows: [["Adnan", "6 posjeta · zadnja Sub 12.12.", "120 KM", "a"], ["Mirza", "5 posjeta · zadnja Pet 11.12.", "90 KM", "b"], ["Emir", "4 posjete · zadnja Sri 9.12.", "70 KM", "d"],
      ["Tarik", "4 posjete · zadnja Uto 8.12.", "60 KM", "e"], ["Haris", "3 posjete · zadnja Sub 5.12.", "45 KM", "f"], ["Dino", "2 posjete · zadnja Čet 3.12.", "35 KM", "g"]],
  },
  lock: { date: "", time: "", count: 0, messages: [] },
  endCta: { ask: "Napiši u komentare", word: "CHAIRO", sub: "besplatno" },
  booking: { appFont: "Plus Jakarta Sans", statusTime: "12:10" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
