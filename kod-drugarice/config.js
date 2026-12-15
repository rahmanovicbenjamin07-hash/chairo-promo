/* config.js: the source of truth for "Kod drugarice" v11 (2026-12-14). A guy tells his barber about tonight's first date and the girl's father;
   the father is the man behind the newspaper on the next chair. Chairo is only named after the freeze. Brief: BRIEF.md.
   World: lib/drugarica2d.js (one set: the shop). Every time is a named cue computed from the voice. */
window.Z = {
  /* ---------- 1. voice ----------  v9: the owner's ElevenLabs takes (tools/split-takes.mjs): Ivan = the guy, Davor = the father, Dominik = the barber, Sara = narrator */
  voice: { provider: "files", dir: "assets/vo-takes", ext: "mp3", lufs: -19,
    tempo: { guy: 1.18, miro: 1.16, dad: 1.1, nar: 1.15 } },
  voices: {
    guy: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+24%", pitch: "+14Hz" },
    miro: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+16%", pitch: "+16Hz" },
    dad: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+2%", pitch: "-26Hz" },
    nar: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+12%", pitch: "+0Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.14, keep: 0.12, head: 0.02, tail: 0.05 },
  captions: false,

  /* ---------- 2. the script ----------  gap = silence BEFORE the line (s) */
  vo: [
    { id: "g1", who: "guy", gap: 0.12, say: "Majstore, sredi me! Večeras prvi dejt, a njen otac ne smije znati." },
    { id: "m1", who: "miro", gap: 0.14, say: "Zašto, kakav je?" },
    { id: "g2", who: "guy", gap: 0.16, say: "Kažu ćelav, brkat, i od novina ne diže glavu." },
    { id: "m2", who: "miro", gap: 0.8, say: "Možda je bolje da šutimo." },
    { id: "g3", who: "guy", gap: 0.16, say: "Ma čekaj, sad dolazi najbolje! Rekla mu je da uči kod drugarice!" },
    { id: "f1", who: "dad", gap: 0.66, say: "I on povjerovao?" },
    { id: "g4", who: "guy", gap: 0.24, say: "Sve!" },
    { id: "f2", who: "dad", gap: 0.24, tempo: 1.22, say: "A kako se zove cura?" },
    { id: "g5", who: "guy", gap: 0.18, say: "Maja." },
    { id: "f3", who: "dad", gap: 0.5, tempo: 1.35, say: "Kod drugarice, kažeš?" },
    { id: "n1", who: "nar", gap: 0.62, say: "Ne daj da ti se ovo desi u salonu." },
    { id: "n2", who: "nar", gap: 0.16, say: "Neka ti klijenti zakazuju na Čeiru." },
  ],
  maxLength: 34, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: a REAL recorded track. Dead on "Maja.", back when the colour comes back ---------- */
  // 2026-12-15: NO MUSIC (the owner: no music that is not halal) → volume 0; voice + effects only. Was volume 0.27.
  music: { file: "assets/audio/music.src.wav", volume: 0, floorDb: -36, edit: { stops: [["mstop", "fix"]], endFade: "endCard", endFadeLen: 1.4, endGain: 0.4 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* 1. the hook: both chairs in one picture */
    c.secret = L.w("g1", "otac") - 0.1;                // he looks left and right: a secret
    c.q = L.s("m1") - 0.12;
    /* 2. three words, three proofs (PEAK 1) */
    c.desc = L.s("g2") - 0.22;                         // v2: flow to the client; the father is behind them
    c.bald = L.w("g2", "ćelav") + 0.02;                // the paper sinks: a bald head
    c.brk = L.w("g2", "brkat") + 0.02;                 // the moustache tips spring out at the sides
    c.turn = L.w("g2", "novina") - 0.1;                // he turns a page
    c.know = L.e("g2") + 0.16;                          // the barber understands
    /* 3. he tries to stop him */
    c.hush = L.s("m2") - 0.06;
    c.best = L.s("g3") - 0.2;
    c.said = L.w("g3", "Rekla") - 0.1;
    c.peek = L.w("g3", "drugarice") + 0.1;             // the paper sinks: two eyes (PEAK 2)
    c.eyes = L.e("g3") + 0.14;                          // now he speaks: flow to him
    c.f1 = L.s("f1");
    c.all = L.s("g4") - 0.22;
    c.name = L.s("f2") - 0.3;
    /* 4. the name */
    c.maja = L.s("g5") - 0.2;
    c.mstop = L.s("g5") + 0.02;
    c.rev = L.e("g5") - 0.18;                          // over to the newspaper
    c.down = L.s("f2") + 0.06;                      // v8 (owner): he puts the newspaper away while he asks for her name
    c.pock = c.rev + 0.2;                              // after the name: the hand is in the jacket pocket already
    c.bat = c.rev + 0.3;                              // and out comes a whole baseball bat, fast (PEAK 3)
    c.swing = c.bat + 0.28;                             // one turn
    c.t1 = c.swing + 0.2;                              // v11 (owner: too slow): one tap as he starts to talk, not two before it
    c.t3 = L.w("f3", "kažeš") - 0.16;                  // tap between the words; the last tap is the freeze (c.frz)
    c.look = L.w("f3", "kažeš") - 0.12;                // out to both of them
    c.frz = L.e("f3") + 0.12;                           // everything stops
    /* 5. the point */
    c.fix = L.w("n2", "klijenti") - 0.12;              // the colour is back, both get a time
    c.slide = L.w("n2", "zakazuju") + 0.14;            // the father leaves for his own time
    c.logoUp = L.w("n2", "Čeiru") - 0.06;            // v3 (owner): the end scene lands on the last word and is 2 s, not 3
    c.endCard = c.logoUp + 0.1;
    c.filmEnd = c.logoUp + 2.0;
    c.brand = c.filmEnd;
    c.whooshes = [];
    c.taps = [];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET (the house rule) */
  sfx: [
    /* v2 (owner): no sounds while he is being described; everything behind them happens silently */
    ["down", "flap-short.wav", 0.1, 0.16, 0.0, 0.35],
    ["swing", "whoosh-short.mp3", 0.02, 0.12, 0.0],
    ["t1", "slap.wav", 0.0, 0.36, 0.0], ["t1", "thud.wav", 0.0, 0.1, 0.0], 
    ["t3", "slap.wav", 0.0, 0.32, 0.0], ["t3", "thud.wav", 0.0, 0.09, 0.0], ["frz", "slap.wav", 0.0, 0.36, 0.0],
    ["frz", "impact-bass-1.mp3", 0.0, 0.16, 0.0, 0.5],
    ["fix", "pop.mp3", 0.0, 0.09, 0.0], ["fix", "pop.mp3", 0.16, 0.09, 0.0], ["slide", "flap-short.wav", 0.12, 0.14, 0.0, 0.35],
    ["logoUp", "pop.mp3", 0.0, 0.14, 0.0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  shop: { sign: "MIRO" },
  endCta: { ask: "Napiši u komentare", word: "CHAIRO", sub: "besplatno" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" } };
