/* config.js — THE source of truth for this film ("ulica" style: the flat street world, "…upravo si napravio Chairo").
   Read STYLE.md first. The browser loads this with <script src="config.js">; tools/build.mjs loads it with vm (plain JS).

     npm run build   → speaks / cuts the voice, writes timing.js, mixes assets/audio/mix.wav

   What a new story changes here: vo[] (the script), the STORY cues (block 2+), sfx, bar (icons + states), cast/capes, copy.
   What it does NOT change: block 1 of the cues (the measured opening), squeeze, the look tokens. */
window.Z = {
  /* VOICE. Start with the edge-tts stand-in (free, instant). When the owner sends the ElevenLabs v3 one-take
     (snimak/tts/full.mp3 + full.json, see snimak/tts/PROMPTS.md), cut it into lines with
       node tools/split-take.mjs snimak/tts/full.mp3
     and swap to the recording line below. oneLevel: one gain for the whole take (keeps its dynamics). */
  voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", oneLevel: true },   // owner's ElevenLabs take (full.mp3 split; v13 = pickup p13.mp3)
  // stand-in was: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+15%" }
  // voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", oneLevel: true },

  /* THE SCRIPT. One short line per beat, at the voice's natural speed: never a per-line rate/tempo to cram a line
     (owner: "less words instead of making it weirdly fast"). Captions are built from `say`, one word at a time; the last
     word (Chairo) is green. gap 0.05 = the next line starts 0.05 s after this one's trimmed tail (no waiting, ever). */
  vo: [
    { id: "v01", gap: 0.04, say: "Otvorio si frizerski salon. A preko puta otvorio Dino." },
    { id: "v02", gap: 0.05, say: "Dino spustio fade na pet maraka. Pa si ti spustio na četiri." },
    { id: "v03", gap: 0.05, say: "Pa je on dao kafu gratis. Pa si ti dao ćevape." },
    { id: "v04", gap: 0.05, say: "Pa je on doveo harmonikaša. Pa si ti okrenuo janje ispred salona," },
    { id: "v05", gap: 0, say: "i ostavio mu trideset loših recenzija. Pa ti je on poslao poreznu." },
    { id: "v06", gap: 0.05, say: "Sad su oba salona puna. Raja jede, pjeva, a niko se ne šiša." },
    { id: "v07", gap: 0.05, say: "A Mirza, koji je haos čupav, ne može na red ni kod koga." },
    { id: "v08", gap: 0.05, say: "Piše i Dini i tebi, a vi ništa. Obojica ste kod roštilja." },
    { id: "v09", gap: 0.05, say: "Pa si napravio da raja sama vidi kad si slobodan i zakaže." },
    { id: "v10", gap: 0.05, say: "Ujutro: Mirza u devet, Senad u pola deset, Adnan u deset." },
    { id: "v11", gap: 0.05, say: "Bez ćevapa. Bez harmonike. Po staroj cijeni." },
    { id: "v12", gap: 0.05, duck: -16, say: "A Dino? Njemu je bolje da otvori ćevabdžinicu." },
    // "Chairo" is said "Čero" (speak = stand-in only; the owner's take says it himself; captions keep the script)
    // v3 (owner: hold the ĆEVABDŽINICA sign longer, ≥ ~1.3 s readable before the whip): v13 waits 1.0 s after v12 (no voice sped up)
    { id: "v13", gap: 0.45, gain: -3, say: "Čestitam, upravo si napravio Chairo.", speak: "Čestitam, upravo si napravio Čero." },
  ],
  /* no gaps (owner v5: "fully dynamic, no stopping"): each line trimmed to its real signal (−40 dBFS, 0.02 s head, 0.05 s
     tail); any pause inside a line over 0.15 s is cut down to 0.13 s, in the silence only. Applies to TTS AND recordings. */
  /* SPEED: the whole film (voice, picture, music, sfx) runs this much faster, as one setting (STYLE.md §SPEED). The voice
     is laid out at its natural speed (the story clock); tools/build.mjs time-stretches the finished mix (atempo, pitch kept)
     and lib/kit.js K.publish() plays the timeline at this timeScale. Cues stay on the story clock. 1 = off.
     telefon-zvoni r2 ran at 1.05 (owner: "a bit faster"); the house default is 1.025 (ne-dodje r4). */
  speed: 1.025,
  squeeze: { thr: -40, maxPause: 0.15, keep: 0.13, head: 0.02, tail: 0.05 },
  maxLength: 50,
  endHold: 0,
  endSeconds: 0,

  /* MUSIC: OPEN QUESTION (STYLE.md). The reference has no bed; napravio-si-chairo shipped this light 112 BPM synth groove
     at 0.32 and the owner never commented on it. Keep it until he decides; `music: null` turns it off. */
  /* v3 (owner-approved): `arc` = the story-shaped bed in tools/build.mjs (the war builds, a breath at v09, the clean lift, a bell run on the ćevabdžinica flip, the final hit on "Chairo") */
  music: { synth: true, arc: true, bpm: 112, volume: 0.32 },

  /* CUES: every picture/sound moment, from the voice. L.s(id) start · L.e(id) end · L.w(id, "word") that word's first letter.
     Never type seconds into lib/film.js; add a cue here. */
  cues: (L) => {
    const c = {};
    /* ---- 1. THE OPENING (measured from the reference, frame by frame at 30 fps; DON'T CHANGE) ----
       facade grows f0 · camera slow zoom f5–f25 · cornice drops f6 · sign mid-air f11 · lamps unroll f11 · props pop f14–f19 ·
       bar f16 · first icon lights f21 · barber drops f20 · push-in f31–f45. The curves themselves are in lib/kit.js opening(). */
    const F = (n) => Math.max(0, c.build + (n - 0.02) / 30);
    c.build = 0;
    c.bFacade = F(0);
    c.zoomB = F(5);
    c.bCornice = F(6);
    c.bSign = F(11);
    c.bLamps = F(11);
    c.bProps = F(14);
    c.bKenan = F(20);
    c.signIn = F(14);
    c.barIn = F(16);
    c.iconShop = F(21);
    c.push1 = F(31);
    c.chase = 0.16; // the sign's marquee bulbs: one chase step (s), the whole film

    /* ---- 2+. THE STORY: two shops face to face; a price war that escalates gag by gag (price → freebies → party → reviews →
       tax inspection) until both shops are full of freeloaders and nobody gets a haircut; Mirza can't get a cut or an
       answer anywhere; Kenan makes himself bookable (Mirza books 09:00 at 23:40 from bed) → next morning three bookings,
       each sits on his time, no grill, no accordion, the old price → Dino at 1 a.m. at 3 KM, still answering DMs. ---- */
    const W = (id, w) => L.w(id, w);
    // v01 "Otvorio si frizerski salon. A preko puta otvorio Dino.": Kenan's shop builds (block 1); whip across the street,
    // Dino's shop builds with the same measured curves; Dino drops in on his name
    c.whip1 = Math.max(W("v01", "A preko") - 0.16, c.push1 + 14 / 30);
    c.dBuild = c.whip1 + 0.2;
    c.dSign = Math.max(W("v01", "otvorio Dino"), c.dBuild + 0.25);
    c.dDrop = W("v01", "Dino.") - 0.05;
    // v02 "Dino spustio fade na pet maraka. Pa si ti spustio na četiri.": Dino's banner slams up "5 KM"; whip; Kenan's "4 KM"
    c.cam2 = W("v02", "Dino") - 0.05;
    c.banD2 = W("v02", "pet") - 0.06;
    c.whip2 = W("v02", "Pa si") - 0.16;
    c.banK2 = W("v02", "četiri") - 0.06;
    // v03 "Pa je on dao kafu gratis. Pa si ti dao ćevape.": Dino's KAFA GRATIS table + guests with cups; Kenan's ĆEVAPI GRATIS grill
    c.whip3 = L.s("v03") - 0.16;
    c.kafa3 = W("v03", "kafu") - 0.05;
    c.guests3 = W("v03", "gratis");
    c.whip3b = W("v03", "Pa si") - 0.16;
    c.cev3 = W("v03", "ćevape") - 0.05;
    c.eat3 = c.cev3 + 0.25;
    // v04 "Pa je on doveo harmonikaša. Pa si ti okrenuo janje ispred salona.": the accordion player; the lamb on the spit
    c.whip4 = L.s("v04") - 0.16;
    c.harm4 = W("v04", "harmonikaša") - 0.05;
    c.whip4b = W("v04", "Pa si") - 0.16;
    c.spit4 = W("v04", "janje") - 0.08;
    c.turn4 = W("v04", "ispred");
    // v05 "i ostavio mu trideset loših recenzija. Pa ti je on poslao poreznu." (v2: flows on from v04's comma, gap 0): Kenan types; 1-star cards rain on Dino's
    // shop; Dino boils; whip back: the tax inspector walks into Kenan's shop
    c.type5 = W("v05", "ostavio") - 0.1;
    c.n5 = W("v05", "trideset") - 0.05;
    c.whip5 = W("v05", "loših") - 0.2;
    c.rain5 = W("v05", "loših");
    c.boil5 = W("v05", "recenzija");
    c.whip5b = W("v05", "Pa ti") - 0.16;
    c.insp5 = W("v05", "Pa ti") + 0.05;
    c.por5 = W("v05", "poreznu");
    // v06 "Sad su oba salona puna. Raja jede, pjeva, a niko se ne šiša.": the wide on both shops, crowds pop in; push to the
    // eaters (the inspector on the couch with a plate); whip to the singers; both chairs empty; three icons red
    c.wide6 = L.s("v06") - 0.12;
    c.pop6 = W("v06", "oba");
    c.pun6 = W("v06", "puna");
    c.jede6 = W("v06", "Raja") - 0.16;
    c.pjeva6 = W("v06", "pjeva") - 0.16;
    c.niko6 = W("v06", "niko") - 0.16;
    c.sisa6 = W("v06", "šiša") - 0.16;
    c.red6 = [W("v06", "niko"), W("v06", "ne šiša"), W("v06", "šiša") + 0.12];
    [c.red6a, c.red6b, c.red6c] = c.red6; // the bar takes one number per state
    // v07 "A Mirza, koji je haos čupav, ne može na red ni kod koga.": Mirza (v2: wild overgrown hair) on the street between
    // the shops; hand to his hair on "haos čupav"
    c.whip7 = L.s("v07") - 0.16;
    c.mWalk7 = L.s("v07") + 0.05;
    c.koji7 = W("v07", "koji"); // v3: fed-up from here (owner: not happy, no cheery hand-up)
    c.osisa7 = W("v07", "haos");
    c.k7 = W("v07", "ne može") - 0.2;
    c.d7 = W("v07", "ni kod") - 0.05;
    c.q7 = W("v07", "koga");
    // v08 "Piše i Dini i tebi, a vi ništa. Obojica ste kod roštilja.": his phone: a chat to Dino (on "Dini"), a chat to Kenan
    // (on "tebi"), grey ticks, no answer ("ništa"); the phone drops: both barbers at the grill
    c.cam8 = L.s("v08") - 0.1;
    c.barUp8 = L.s("v08") - 0.2;
    c.phone8 = L.s("v08") + 0.1;
    c.msgD8 = W("v08", "Dini") - 0.05;
    c.chatK8 = Math.max(W("v08", "i tebi") - 0.02, c.msgD8 + 0.45);
    c.nil8 = Math.min(c.msgD8 + 0.3, c.chatK8 - 0.12);
    c.msgK8 = Math.max(W("v08", "tebi") + 0.05, c.chatK8 + 0.2);
    c.nil8b = Math.max(W("v08", "ništa"), c.msgK8 + 0.3);
    c.go8 = Math.max(W("v08", "Obojica") - 0.1, c.msgK8 + 1.0);
    c.barDown8 = c.go8 + 0.2;
    c.cam8b = c.go8 + 0.05;
    c.grill8 = W("v08", "roštilja");
    // v09 "Pa si napravio da raja sama vidi kad si slobodan i zakaže.": THE TURN. Whip home, 23:40, Mirza in bed: Kenan's
    // booking: 1/3 Kenan → Nastavi → 2/3 Fade → Nastavi → 3/3 sutra, the free times (09:00 first) → Zakaži → Zakazano
    c.whip9 = L.s("v09") - 0.16;
    c.barUp9 = L.s("v09") - 0.5;
    c.phone9 = L.s("v09") + 0.02;
    c.tapB9 = c.phone9 + 0.62;
    c.svc9 = c.tapB9 + 0.3;
    c.tapS9 = Math.max(W("v09", "vidi") - 0.05, c.tapB9 + 0.62);
    c.free9 = W("v09", "slobodan") - 0.1;
    c.tapZ9 = Math.max(W("v09", "zakaže") - 0.08, c.tapS9 + 0.75);
    c.done9 = c.tapZ9 + 0.18;
    // v10 "Ujutro: Mirza u devet, Senad u pola deset, Adnan u deset.": whip to the morning shop, the phone stays put: Kenan's
    // lock screen, the three "Novi termin" (booked overnight) stack on the names; each client sits on his time (flash + time)
    c.whip10 = Math.max(W("v10", "Mirza") - 0.4, c.done9 + 0.72);
    c.lock10 = c.whip10 + 0.2;
    c.ban10 = [Math.max(W("v10", "Mirza"), c.lock10 + 0.2), W("v10", "Senad") - 0.05, W("v10", "Adnan") - 0.05];
    c.bell10 = c.ban10[0] + 0.1;
    c.sit10 = [W("v10", "devet"), W("v10", "deset,"), W("v10", "deset.")];
    c.sit10a = c.sit10[0];
    // v11 "Bez ćevapa. Bez harmonike. Po staroj cijeni.": the phone drops; the grill + spit poof; the accordion player walks
    // off; the banner flips back to the real price (Fade 15 KM)
    c.go11 = Math.max(L.s("v11") + 0.02, c.ban10[2] + 1.05);
    c.barDown11 = c.go11 + 0.2;
    c.cam11 = c.go11 + 0.05;
    c.cev11 = Math.max(W("v11", "ćevapa"), c.cam11 + 0.25);
    c.harm11 = W("v11", "harmonike") - 0.05;
    c.flip11 = W("v11", "staroj") - 0.03;
    c.grn11 = W("v11", "cijeni");
    // v12 "A Dino? Njemu je bolje da otvori ćevabdžinicu." (v2): whip to Dino's shop (daylight), Dino by his empty chair; on
    // "otvori" the chair slides aside, a table + plates where it stood, a grill in front of him, he goes happy in his apron;
    // on "ćevabdžinicu" his sign flips DINO BARBER → ĆEVABDŽINICA DINO
    c.whip12 = L.s("v12") - 0.16;
    c.set12 = W("v12", "otvori") - 0.05;
    c.sign12 = W("v12", "ćevabdžinicu") - 0.05;
    // v13: whip back to Kenan's day; pull back to the street; the sign turns into Chairo on "Chairo"
    c.whip13 = L.s("v13") - 0.16;
    c.out = c.whip13 + 0.42;
    c.sign = W("v13", "Chairo") - 0.05;
    c.rest13 = c.sign + 0.36;
    c.barOut = L.s("v13") + 0.1;

    /* ---- END (v2, owner: "after 'Čestitam…' blur the bg like we did before, and just quickly type out chairo, and the comment
       for app, don't make it stagger"): right after the last word the scene keeps playing behind the glass (lib/cta.js
       quick + glass); "Chairo" typed from ctaType, the whole CTA at ctaAll (fully on ~0.55 s after card), held to the end ---- */
    c.card = L.e("v13") + 0.08;
    c.cta = c.card;
    c.ctaType = c.cta + 0.08;
    c.ctaAll = c.cta + 0.3;
    c.filmEnd = L.e("v13") + 2.8;
    return c;
  },

  /* SOUND: [cue, file in assets/sfx, offset, volume, peak (s into the file), maxDur?]. One sound per beat, never stacked. */
  sfx: [
    ["signIn", "pop.mp3", 0, 0.42, 0.12],
    ["iconShop", "click-soft.mp3", 0, 0.55, 0.073],
    ["push1", "whoosh-short.mp3", 0.12, 0.42, 0.162],
    ["whip1", "whoosh-short.mp3", 0.1, 0.45, 0.162],
    ["dSign", "pop.mp3", 0, 0.4, 0.12],
    ["dDrop", "thud.wav", 0, 0.35, 0.02],
    ["banD2", "thud.wav", 0, 0.6, 0.02],
    ["whip2", "whoosh-short.mp3", 0.1, 0.45, 0.162],
    ["banK2", "thud.wav", 0, 0.62, 0.02],
    ["whip3", "whoosh-short.mp3", 0.1, 0.42, 0.162],
    ["kafa3", "pop.mp3", 0, 0.4, 0.12],
    ["whip3b", "whoosh-short.mp3", 0.1, 0.42, 0.162],
    ["cev3", "thud.wav", 0, 0.45, 0.02],
    ["whip4", "whoosh-short.mp3", 0.1, 0.42, 0.162],
    ["harm4", "pop.mp3", 0, 0.42, 0.12],
    ["whip4b", "whoosh-short.mp3", 0.1, 0.42, 0.162],
    ["spit4", "thud.wav", 0, 0.55, 0.02],
    ["type5", "key-press.mp3", 0, 0.35, 0.0],
    ["n5", "pop.mp3", 0, 0.35, 0.12],
    ["whip5", "whoosh-short.mp3", 0.1, 0.42, 0.162],
    ["whip5b", "whoosh-short.mp3", 0.1, 0.42, 0.162],
    ["por5", "thud.wav", 0, 0.5, 0.02],
    ["wide6", "whoosh-short.mp3", 0.1, 0.4, 0.162],
    ["pop6", "pop.mp3", 0, 0.4, 0.12],
    ["pjeva6", "whoosh-short.mp3", 0.1, 0.35, 0.162],
    ["niko6", "whoosh-short.mp3", 0.1, 0.35, 0.162],
    ["sisa6", "whoosh-short.mp3", 0.1, 0.35, 0.162],
    ["whip7", "whoosh-short.mp3", 0.1, 0.4, 0.162],
    ["k7", "thud.wav", 0.2, 0.32, 0.02],
    ["q7", "pop.mp3", 0, 0.34, 0.12],
    ["phone8", "click-soft.mp3", 0, 0.5, 0.073],
    ["msgD8", "flap-short.wav", 0, 0.3, 0.0],
    ["msgK8", "flap-short.wav", 0, 0.3, 0.0],
    ["go8", "whoosh-short.mp3", 0.35, 0.4, 0.162],
    ["whip9", "whoosh-short.mp3", 0.1, 0.45, 0.162],
    ["tapB9", "click-soft.mp3", 0, 0.45, 0.073],
    ["tapS9", "click-soft.mp3", 0, 0.45, 0.073],
    ["tapZ9", "click-soft.mp3", 0, 0.5, 0.073],
    ["done9", "sparkle.mp3", 0, 0.4, 0.1],
    ["whip10", "whoosh-short.mp3", 0.1, 0.45, 0.162],
    ["bell10", "haptic.wav", 0, 0.45, 0],
    ["go11", "whoosh-short.mp3", 0.35, 0.4, 0.162],
    ["cev11", "pop.mp3", 0, 0.42, 0.12],
    ["harm11", "whoosh-short.mp3", 0.1, 0.3, 0.162],
    ["flip11", "sparkle.mp3", 0, 0.4, 0.1],
    ["whip12", "whoosh-short.mp3", 0.1, 0.42, 0.162],
    ["set12", "thud.wav", 0, 0.45, 0.02],
    ["sign12", "pop.mp3", 0, 0.42, 0.12],
    ["whip13", "whoosh-short.mp3", 0.1, 0.42, 0.162],
    ["sign", "sparkle.mp3", 0, 0.4, 0.1],
    // the reference's own end-card tone (cut raw from its silent tail): every ulica film ends on it
    ["card", "assets/sfx/ref/end-tone.wav", 0, 0.75, 0.25],
  ],
  ambience: [],
  // one sound repeated at a list of cue times: [cue array name, file, volume, peak]
  sfxLists: [["ban10", "notification.mp3", 0.45, 0.05], ["sit10", "flap-light.wav", 0.3, 0.05]],

  /* THE FEATURE BAR: one icon per idea, in story order (the first sits on the right). gold = the barber tried it, red = it
     failed, grn = Chairo did it (✓). shop · price · free food · party · reviews · booking · the time */
  bar: {
    icons: ["shop", "money", "food", "party", "star", "phone", "clock"],
    extraIcons: {
      // a plate of ćevapi
      food: '<ellipse cx="20" cy="27" rx="15" ry="5"/><rect x="10" y="18" width="20" height="5" rx="2.5"/><rect x="12" y="11" width="16" height="5" rx="2.5"/>',
      // a music note (the party)
      party: '<path d="M16 29 V10 L30 7 V26"/><circle cx="12.5" cy="29" r="3.5"/><circle cx="26.5" cy="26" r="3.5"/>',
      // a wall clock
      clock: '<circle cx="20" cy="20" r="13"/><path d="M20 12 V20 L26 23"/>',
    },
    states: [
      ["shop", "gold", "iconShop"],
      ["money", "gold", "banK2"], ["food", "gold", "cev3"], ["party", "gold", "spit4"],
      ["star", "gold", "rain5"], ["star", "red", "por5"],
      ["money", "red", "red6a"], ["food", "red", "red6b"], ["party", "red", "red6c"],
      ["phone", "grn", "done9"], ["clock", "grn", "sit10a"], ["money", "grn", "grn11"],
    ],
  },

  /* THE CAST: [id, look, world x, z, visible at frame 0]. Kenan (green apron, beard) in his shop; Dino (black shirt, red apron,
     moustache) across the street at x 2085 by his red chair (2280; v7: was 2165, partly behind it); the tax inspector; the accordion player; Mirza; the
     morning clients; the freeloaders on both sides. mirzaH = Mirza at home (in bed, line 9). */
  cast: [
    ["kenan", "kenan", 780, 19, true], ["dino", "dino", 2085, 19, false], // v7: both clear of their chairs (were 862 / 2165), both in front of the chair layer (z 19 > chair front 18; was 13)
    ["sage", "sage", 338, 14, false], ["insp", "insp", 1700, 30, false], ["edin", "edin", 554, 14, false], ["red", "red", 662, 15, false],
    ["k1", "k1", 790, 24, false], ["c1", "c1", 1330, 34, false],
    ["p1", "p1", 2660, 14, false], ["p2", "p2", 2780, 15, false], ["p3", "p3", 2860, 14, false], ["p4", "p4", 2460, 24, false], ["p5", "p5", 3210, 24, false],
    ["harm", "harm", 3080, 24, false],
    ["k2", "k2", 1250, 38, false], ["p6", "p6", 2020, 38, false],
    ["mirza", "mirza", 2500, 26, false], ["senad", "senad", 977, 16, false], ["adnan", "adnan", 977, 16, false],
    ["mirzaH", "mirza", -890, 11, true],
  ],
  capes: ["capeM", "capeS", "capeA"], // the morning: a different cape tint per client (the swaps read as new clients)
  harmX: 3080,
  looks: {
    // v2 (owner: "Mirza, koji je haos čupav"): a wild overgrown mop for v07–v09 (World HAIR.messy); the fresh cut (fade)
    // comes on once he is in Kenan's chair in v10 (film.js)
    mirza: { shirt: "#F08A3C", hair: "messy", hairC: "#151515", skin: "#C98B62", browC: "#151515" },
    dino: { shirt: "#2B2E35", apron: "#A23434", hair: "side", hairC: "#0f0f0f", stache: "#0f0f0f", skin: "#F2C6A0", clipper: true, browC: "#0f0f0f" },
    insp: { shirt: "#6B7B8C", hair: "cap", hairC: "#2B3A55", skin: "#E4AE84", tie: "#1F2B48", stache: "#3b2a1d", board: true, pants: "#3B4654" },
    harm: { shirt: "#F4F4F0", hair: "bald", hairC: "#3b2a1d", stache: "#3b2a1d", skin: "#E4AE84", tie: "#A23434", pants: "#2B2E35" },
    k1: { shirt: "#E07A9B", hair: "short", hairC: "#2a1d15", skin: "#F2C6A0" },
    k2: { shirt: "#3FB0B0", hair: "fade", hairC: "#151515", skin: "#C98B62" },
    p1: { shirt: "#F2C230", hair: "curly", hairC: "#5A3A22", skin: "#F2C6A0" },
    p2: { shirt: "#4A8BD6", hair: "buzz", hairC: "#1f1612", skin: "#E4AE84" },
    p3: { shirt: "#9DB384", hair: "side", hairC: "#6b4a2c", skin: "#A86E4A" },
    p4: { shirt: "#E7845A", hair: "short", hairC: "#151515", skin: "#E4AE84" },
    p5: { shirt: "#8E5BD0", hair: "fade", hairC: "#2a1d15", skin: "#F2C6A0" },
    p6: { shirt: "#E04848", hair: "curly", hairC: "#151515", skin: "#C98B62" },
  },

  /* LOOK + COPY (app truth: STYLE.md) */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3", brand: "#7CE3A4" },
  sign: "BRKO BARBER",
  dSign: "DINO BARBER",
  // the real price list; during the war the banner on the facade says 4 KM, on "po staroj cijeni" it flips back to Fade 15 KM
  prices: { title: "CIJENE", rows: [["Fade", "15 KM"], ["Klasično", "12 KM"], ["Fade + brada", "20 KM"]] },
  // v08: a generic messenger (not the app): the same question to both barbers, one grey tick each, no answer
  chat: { text: "Imaš li danas termin?", time: "13:05", dino: { name: "Dino Barber", c: "#A23434" }, kenan: { name: "Brko Barber", c: "#1E6B47" } },
  // v12 (v2): Dino's sign flips to this (two lines on the same navy sign)
  dSign2: ["ĆEVABDŽINICA", "DINO"],
  // v3: Dino's price banner flips with the sign (was still "FADE 15 KM → 5 KM" next to ĆEVABDŽINICA)
  dBan2: { t: "ĆEVAPI", o: "10 kom", n: "8 KM" },
  // v10: Kenan's lock screen in the morning: the three bookings that came in overnight (barber push "Novi termin")
  lockK: { date: "Petak, 23. oktobar", time: "08:52" },
  pushes: [
    { who: "mirza", time: "23:40", title: "Novi termin", body: "Mirza: Fade, pet 23.10. u 09:00", chip: "09:00", cape: "capeM" },
    { who: "senad", time: "06:58", title: "Novi termin", body: "Senad: Fade, pet 23.10. u 09:30", chip: "09:30", cape: "capeS" },
    { who: "adnan", time: "07:31", title: "Novi termin", body: "Adnan: Klasično, pet 23.10. u 10:00", chip: "10:00", cape: "capeA" },
  ],
  /* END CTA (v2): lib/cta.js comment mode, `quick` + `glass` (the out-partying v6 glass: the scene keeps playing behind a dark
     blur). No voice, no ask, no kicker, no stagger, no brand close: chair + "Chairo" typed, then Napiši / FRIZER / u komentar
     + chairo.app as one block, held. zIndex 75: over the captions (70) so the last caption fades under the glass */
  cta: { mode: "comment", quick: true, glass: true, glassDark: 0.5, glassBlur: 14, ask: false, kicker: false, lines: { l1: "Napiši", l2: "u komentar" },
    url: "chairo.app", zIndex: 75,
    // v3 (owner): out-partying's chip line, in the same block (no stagger)
    chip: "i dobij aplikaciju besplatno" },
  card: { name: "Chairo", url: "chairo.app", l1: "Napiši", word: "FRIZER", l2: "u komentar", chip: "besplatno za tvoj salon" },
  // v09: the real client booking flow (bsaas-app booking-flow-modal), Thursday 23:40, for Friday morning
  booking: {
    appFont: "Plus Jakarta Sans", statusTime: "23:40",
    barbers: [{ name: "Kenan", sub: "Fade, brada", next: "Sutra u 9:00", look: "kenan" }],
    services: [
      { name: "Klasično", sub: "30 min", price: "12 KM" },
      { name: "Fade", sub: "30 min", price: "15 KM" },
      { name: "Fade + brada", sub: "45 min", price: "20 KM" },
    ],
    serviceStart: 0, servicePick: 1,
    barberStart: 0, barberPick: 0,
    chips: [{ label: "Tvoje" }, { label: "Šišanje", count: 3 }, { label: "Brada" }], activeChip: 1, searchLabel: "Traži uslugu", continueLabel: "Nastavi",
    days: [
      { label: "Sutra", sub: "23. oktobar", long: "Petak, 23. oktobar", phrase: ["", "sutra"] },
      { label: "Subota", sub: "24. oktobar", long: "Subota, 24. oktobar", phrase: ["u ", "subotu"] },
    ],
    dayStart: 0, dayPick: 0, durationMin: 30,
    timesStart: ["09:00", "09:30", "10:00", "10:30", "11:00"],
    timesPick: ["09:00", "09:30", "10:00", "10:30", "11:00"],
    timePick: 0,
    otherDate: "Drugi datum", onlyFree: "Samo slobodna vremena", bookLabel: "Zakaži · 15 KM",
    title: ["Kenan", " mi radi", "fade", ","],
    done: {
      label: "Zakazano", seeYou: "Vidimo se", service: "Fade · 30 min", price: "15 KM",
      rows: [["Dan", "Petak, 23. oktobar"], ["Vrijeme", "09:00 – 09:30"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje", where: "Brko Barber", directions: "Upute", calendar: "Dodaj u kalendar", button: "Gotovo",
    },
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
