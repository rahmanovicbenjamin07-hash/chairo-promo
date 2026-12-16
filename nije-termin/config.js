/* config.js: the source of truth for "Nije bio termin" (nije-termin, v1, 2026-12-15). Card #5 of ideas/2026-12-15/ideas.md.
   STYLE = kod-njenih (the drawn 2.5D multiplane world, people2d figures, centred speech bubbles, no moving mouths, the real funk track
   with dead stops); engine = jesi-budan (lib/budan2d.js → lib/termin2d.js, the held-phone rig with forearms, the generic messenger,
   the true-size lock-screen banners, the glass CTA) + its tools (edge voices, music.edit.stops). Every time is a named cue from the voice.
   Story days: Tue 15.12. 14:32 the DM (hook) · Fri 18.12. 20:00 Amra walks in · that night the bio · Mon 21.12. 11:20 the push + the payoff. */
window.Z = {
  /* ---------- 1. voice ----------  edge-tts STAND-INS ONLY (never sr-RS, no ElevenLabs until the owner asks) */
  voice: { provider: "edge", lufs: -19 },
  voices: {
    amra: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+12%", pitch: "+8Hz" },     // her DMs, read in her voice
    amraS: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "-4%", pitch: "+4Hz" },     // "…samo vrhove": she gives in, small
    amraT: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+4%", pitch: "-2Hz" },     // ★ dry, a bit annoyed
    kenan: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+14%", pitch: "+2Hz" },
    lejla: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+18%", pitch: "+28Hz" },        // friend 1 (group chat), quieter
    ajla: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+12%", pitch: "-14Hz" },         // friend 2 (group chat), quieter
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,
  headline: null,

  /* ---------- 2. the script (NARACIJA.md) ----------  gap = silence BEFORE the line (s). say = the words (no . ? ! inside). */
  vo: [
    { id: "a1", who: "amra", gap: 0.05, say: "Jesi slobodan u petak" },                       // frame 0: her DM banner on his phone
    { id: "k1", who: "kenan", gap: 0.12, say: "Jesam dođi u osam" },                          // typed without looking, trimmer going
    { id: "k2", who: "kenan", gap: 4.25, say: "Šta radimo malo sa strane" },                  // Fri 20:00, the cape on her
    { id: "a2", who: "amraS", gap: 2.1, say: "Samo vrhove" },                                 // after "10 seconds" (2 s on screen)
    { id: "f1", who: "lejla", gap: 0.75, say: "Šiša te", gain: -4 },                          // her friends' group chat
    { id: "f2", who: "ajla", gap: 0.1, say: "Rekla si da je spoj", gain: -4 },
    { id: "a3", who: "amra", gap: 5.35, say: "Jesi slobodan u petak" },                       // the next DM (after the bio + the push)
    { id: "k3", who: "kenan", gap: 0.12, say: "Zakaži se u Chairu", speak: "Zakaži se u Čeiru" },
    { id: "a4", who: "amraT", gap: 0.45, say: "Ne za šišanje budalo" },                       // ★ music dead stop before it
    { id: "cta", who: "kenan", gap: 1.05, say: "Koliko tebi dnevno stigne jesi slobodan" },   // the glass CTA, spoken by Kenan
    { id: "cta2", who: "kenan", gap: 0.12, say: "Pošalji ovo frizeru kojem treba aplikacija" },
  ],

  maxLength: 34, endHold: 0.6, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: kod-njenih's REAL recorded funk track, a fixed level; dead stops on the cape throw (back once she says
     "samo vrhove") and right before the ★ line (back on Kenan's face). ---------- */
  music: { file: "assets/audio/music-funk.wav", volume: 0.27, floorDb: -36, edit: { stops: [["mstop", "mres"], ["mstop2", "mres2"]], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* 1. HOOK, Tue 14:32: Kenan mid-fade on Tarik; his phone low in his free hand, Amra's banner already there (frame 0) */
    c.open = L.e("a1") + 0.02;                          // his thumb on the banner: the chat (the hearts, her selfie) — he never looks
    c.hearts = c.open + 0.3;                            // the stripe over her hearts
    c.kp = L.w("k1", "dođi") - 0.12;                   // punch on Kenan: eyes on the fade, not on the phone
    c.typ = L.s("k1") + 0.05;                           // the reply types as he says it
    c.send = L.e("k1") - 0.04;
    /* 2. her side (dramatic irony): Amra at home, hearts, the dress on the hanger */
    c.aroom = c.send + 0.32;
    /* 3. Fri 20:00: the clock, the door, she walks in dressed up, perfume; the cape */
    c.fri = c.aroom + 1.25;
    c.door = c.fri + 0.85;
    c.walk = c.door + 0.22;
    c.puff = c.walk + 0.12;
    c.sitA = c.walk + 1.15;
    c.cape = c.sitA + 0.12;
    c.capeOn = c.cape + 0.28;
    c.mstop = c.capeOn - 0.02;                          // DEAD STOP on the cape
    c.hf = L.w("k2", "strane") - 0.1;                   // punch in on her face
    /* 4. RE-HOOK: "10 seconds": the clock ticks, Kenan waits with the trimmer, her face goes through options → "…samo vrhove." */
    c.tick = L.e("k2") + 0.3;
    c.two = c.tick + 1.0;
    c.mres = L.e("a2") + 0.04;
    c.trim = L.e("a2") + 0.06;
    /* 5. her phone under the cape: the group chat */
    c.gc = L.e("a2") + 0.22;
    c.g1 = L.s("f1") - 0.06; c.g2 = L.s("f2") - 0.06;
    /* 6. TURN, that night: Kenan in his own chair, his bio "DM za termin" → "Zakaži se ovdje ↓" + chairo.app */
    c.turn = L.e("f2") + 0.35;
    c.del = c.turn + 0.55; c.bio = c.del + 0.35; c.link = c.bio + 0.85; c.save = c.link + 0.6; c.prof = c.save + 0.05;
    /* 7. Mon 11:20, cutting Edin: one quiet "Novi termin" (Chairo), then Amra's DM again */
    c.day = c.prof + 0.85;
    c.push = c.day + 0.45;
    c.nod = c.push + 0.55;
    c.b2 = L.s("a3") - 0.15;
    c.open2 = L.e("a3") + 0.02;
    c.typ2 = L.s("k3") + 0.05;
    c.send2 = L.e("k3") - 0.04;
    c.mstop2 = L.s("a4") - 0.12;                        // DEAD STOP before the ★ line
    c.rep = L.s("a4") - 0.06;                           // her reply lands
    c.real = L.e("a4") + 0.05;                          // he finally looks: caught
    c.mres2 = c.real + 0.22;   // the realisation stop stays under 0.3 s of dead air
    c.cta = L.s("cta") - 0.05;
    c.filmEnd = L.e("cta2") + 0.6;
    c.brand = c.filmEnd; c.endCard = c.cta;
    c.whooshes = [c.aroom, c.fri, c.turn, c.day];
    c.taps = [c.open, c.save, c.open2];
    c.keys = [0, 0.18, 0.36, 0.54, 0.72].map((d) => c.typ + d).concat([0, 0.18, 0.36, 0.54].map((d) => c.bio + d), [0, 0.2].map((d) => c.link + d), [0, 0.18, 0.36, 0.54].map((d) => c.typ2 + d));
    c.ticks = [-0.1, 0.1, 0.3, 0.5, 0.7, 0.9, 1.1, 1.3, 1.5, 1.7].map((d) => c.tick + d);   // the clock ticks under the whole decision (no dead air)
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET, below the voice */
  sfx: [
    ["open", "clipper-on.wav", -1.55, 0.05, 0, 1.6],   // the trimmer already running at frame 0
    ["send", "whoosh-short.mp3", 0, 0.04, 0],
    ["aroom", "pop.mp3", 0.35, 0.05, 0],
    ["door", "door-bell.mp3", 0, 0.12, 0],
    ["puff", "assets/sfx/dl/spray.mp3", 0, 0.07, 0, 0.7],
    ["cape", "flap-short.wav", 0.1, 0.16, 0],
    ["trim", "clipper-on.wav", 0, 0.05, 0, 1.2],
    ["g1", "pop.mp3", 0, 0.05, 0], ["g2", "pop.mp3", 0, 0.05, 0],
    ["push", "buzz-0.25.wav", 0, 0.14, 0],
    ["b2", "buzz-0.25.wav", 0, 0.12, 0],
    ["send2", "whoosh-short.mp3", 0, 0.04, 0],
    ["rep", "pop.mp3", 0, 0.06, 0],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.06, 0.0], ["taps", "click-soft.mp3", 0.07, 0.0], ["keys", "key-press.mp3", 0.03, 0.0], ["ticks", "tick.wav", 0.12, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "KENAN" },
  lock: { date: "utorak, 15. decembar", time: "14:32", date2: "ponedjeljak, 21. decembar", time2: "11:20", count: 0, messages: [] },
  /* the DMs (generic dark messenger; no Instagram/WhatsApp look). Her thread: the hearts he never sees. */
  dm: { name: "Amra", sub: "aktivna sada", ago: "sada", msg: "Jesi slobodan u petak?", reply: "Jesam, dođi u 8.",
    story: "Reagovala je na tvoju priču", nice: "Baš ti lijepo stoji ova frizura",
    reply2: "Zakaži se u Chairu.", star: "Ne za šišanje, budalo." },
  /* her friends' group chat (generic messenger) */
  group: { name: "Cure", sub: "Lejla, Ajla, ti", old: "U petak u 8 idem kod njega", oldA: "AAAAA", oldB: "Javi sve!!", me: "Stavio mi je ogrtač.", f1: ["Lejla", "ŠIŠA TE??", "#E8C46A"], f2: ["Ajla", "Rekla si da je spoj!!", "#7FC4A6"] },
  /* his profile (a generic social app: "Uredi profil"); the bio moves the bookings out of the DMs */
  bio: { title: "Uredi profil", cancel: "Otkaži", done: "Gotovo", photo: "Promijeni sliku", name: "Kenan", user: "kenan.frizer", oldBio: "Fade · brada · DM za termin", newBio: "Zakaži se ovdje ↓", link: "chairo.app", posts: "312", followers: "2.481", following: "190" },
  push: { app: "Chairo", when: "sada", title: "Novi termin", body: "Mirza: Fade, sri 23.12. u 17:00" },
  endCta: { lines: ["Koliko tebi dnevno stigne „jesi slobodan”?", "Pošalji ovo frizeru kojem treba aplikacija."], ask: "Napiši u komentar", barber: "Frizeri: Chairo je besplatan · link u biu" },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, lock: window.Z.lock, booking: { appFont: "Plus Jakarta Sans" } };
