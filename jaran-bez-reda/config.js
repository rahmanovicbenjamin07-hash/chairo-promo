/* config.js: the source of truth for "Jaran si, al' termin nisi" ROUND 2 (2026-12-14): the same story and script (NARACIJA.md, word
   for word), rebuilt in the kod-njenih style on the owner's word ("make this video in the kod-njenih style, copy the style fully").
   Engine: kod-njenih (lib/people2d.js figures, a multiplane camera, centred speech bubbles, no moving mouths, the held real iPhone,
   the big push, the silent end card). The world is lib/jaran2d.js (the shop on the Miljacka · the fight · the sky over the river).
   Every time is a named cue computed from the voice; nothing is hard-coded in lib/. Round 1 sources: src-v1/.

   Story: Monday 14.12., 16:58, Kenan's shop on the Miljacka. The jaran bursts in ("ubaci me, jarani smo") while Mirza (17:00),
   Senad (17:30) and Adnan (18:00) wait on the bench → Kenan's fantasy: a fight game (HUD, combo, out through the window, over the
   Miljacka and the bridge to a twinkle star, K.O., 10/10/10) → HARD snap back → "Brate, zakaži se ko čovjek." → the guilt trip in
   the group chat → Kenan cuts in order → that evening the jaran books in Chairo (the push) → Wednesday 10:00 in the chair → the card. */
window.Z = {
  /* ---------- 1. voice ----------  ROUND 5 (owner, 2026-12-14): every spoken role on ElevenLabs eleven_v4 (owner: "u can create
     elevenlabs voices"). One request per take, 3–8 candidates per line (tools/eleven-r5.mjs, prompts snimak/r5/prompts.json, all in
     snimak/r5/cand/, each transcribed back with Scribe); the picks are copied to snimak/r5/<id>.mp3 + .json by tools/r5-pick.py and
     read through line.take (no API call at build time). language_code bs, similarity 0.75, mp3_44100_128 (the account max).
     Never Marko ocaele7kOTNS1wQzhbSM (echo room). Never mixed with edge-tts. The meme clips fx1 / fx2 stay as they are.
     voiceEq = the owner-picked cleanup EQ (telefon-otkaz round 6 "E") on every ElevenLabs line; each line levelled to −19 LUFS. */
  voice: { provider: "elevenlabs", model: "eleven_v4", language: "bs", lufs: -19, tempo: 1.1 },
  voices: {
    kenan: { provider: "elevenlabs", id: "jJ1MUnCKtrOI23TlUUHc", name: "Ivan - Clear Croatian Narrator" },   // cocky + calm to camera
    jaran: { provider: "elevenlabs", id: "jVBTQrP67HZEE22UqQGF", name: "Mihael - Croatian Radio TV host" },  // r6: ENTITLED, not excited (re-auditioned, REVIEW.md round 6)
    mirza: { provider: "elevenlabs", id: "CgDf4YS1Sotf0h6n2vtV", name: "Martin - Conversational" },           // flat, dry, annoyed
    ann: { provider: "clip" },                                                                                 // the real meme clips
  },
  voiceEq: "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2",
  /* round 6 (owner): r5's "away" fx (doppler pitch drop + lowpass) is gone ("like the guy is going down"). v06 is a take with a long
     held "smoooo" (line.cut ends it before the voice's own release) and a plain volume fade over the held o (line.fade, build.mjs) */
  squeeze: { thr: -36, maxPause: 0.08, keep: 0.06, head: 0.02, tail: 0.04 },
  captions: false,

  /* ---------- 2. the script (NARACIJA.md, word for word) ----------  gap = silence BEFORE the line (negative = overlap).
     round 5: take = the picked ElevenLabs take; speak = the words sent (commas that made the voice pause dropped; bubbles keep
     `say`), tags = the v4 audio tags sent before them. Kenan's to-camera lines (v02 v05 v09 v10 v11 v12) are
     narration: no bubble, mouth closed. The fantasy action (~2 s of punches, no line) is the gap before v06. */
  vo: [
    { id: "v01", who: "jaran", gap: 0.0, say: "Brate, ubaci me, jarani smo!", take: "snimak/r6/v01.mp3", speak: "Brate ubaci me jaraani smo.", tags: "[casual] [entitled]", tempo: 1.0 },  // r6: "jaraani" + API speed 0.9 = the long second a (ja-raa-ni); no atempo
    { id: "v02", who: "kenan", gap: 0.05, say: "Trojica zakazanih sjede, a svi gledaju u mene ko da sam ih izdao.", take: "snimak/r5/v02.mp3", speak: "Trojica zakazanih sjede a svi gledaju u mene ko da sam ih izdao.", tags: "[cocky] [ironic]" },
    { id: "v03", who: "mirza", gap: -0.15, say: "Ja sam u pet, brate.", take: "snimak/r5/v03.mp3", speak: "Ja sam u pet brate.", tags: "[flat] [dry] [unimpressed]" },
    { id: "v04", who: "jaran", gap: 0.05, say: "Ja sam ti prvi dao glavu kad si šišo u kupatilu!", take: "snimak/r6/v04.mp3", speak: "Ja sam ti prvi dao glavu kad si šišo u kupatilu.", tags: "[matter-of-fact] [slightly offended]" },
    { id: "v05", who: "kenan", gap: 0.05, say: "A u glavi mi je bilo ovako.", take: "snimak/r5/v05.mp3", speak: "A u glavi mi je bilo ovako.", tags: "[confident] [teasing]" },
    /* round 4 (owner, 2026-12-14): the REAL meme announcer clips (assets/sfx/meme/, sources in REVIEW.md round 4), not TTS.
       clip.marks = where each word starts in the file (waveform + spectrogram); "!" = where the word ends. Cut on silence only,
       5 ms / 40 ms edge fades, no squeeze, no tempo, levelled to −19 LUFS like the other voices.
       fx1 keeps its full arcade reverb tail (it is the sound people know); the punches start when "Fight!" ENDS (cue act0), and
       v06's gap is set so the fight keeps v3's 2.18 s from act0 to v06 (act0 → v06 = 2.18 s, as in v3). */
    { id: "fx1", who: "ann", gap: 0.1, say: "Round one… Fight!",
      clip: { file: "assets/sfx/meme/zoeira-round-one-fight-mk.mp3", from: 0.015, to: 2.99, fade: [0.005, 0.05], lufs: -19,
              marks: { Round: 0.02, one: 0.53, Fight: 1.39, "!": 2.12 } } },
    { id: "v06", who: "jaran", gap: 1.37, say: "Jarani smooooo!", take: "snimak/r6/v06.mp3", speak: "Jarani smo-oooooooooooooooooooo!", tags: "[shouting]", cut: 2.48, fade: { from: 1.10 } },  // r6: held o 0.86–2.49 s in the take; fade 1.10 → 2.48
    { id: "fx2", who: "ann", gap: 0.1, say: "K.O.!",
      clip: { file: "assets/sfx/meme/ko-sound-effect_ksccnkc5.mp3", from: 0.012, to: 1.29, fade: [0.004, 0.04], lufs: -19,
              marks: { K: 0.02, O: 0.65, "!": 1.26 } } },
    { id: "v07", who: "kenan", gap: 0.2, say: "Brate, zakaži se ko čovjek.", take: "snimak/r5/v07.mp3", speak: "Brate zakaži se ko čovjek.", tags: "[deadpan] [confident]" },
    { id: "v08", who: "jaran", gap: 0.05, say: "Promijenio si se otkad imaš salon.", take: "snimak/r6/v08.mp3", speak: "Promijenio si se otkad imaš salon.", tags: "[slightly offended] [casual]" },
    { id: "v09", who: "kenan", gap: 0.08, say: "Pet minuta kasnije, u grupi: neki ljudi zaborave odakle su.", take: "snimak/r5/v09.mp3", speak: "Pet minuta kasnije u grupi neki ljudi zaborave odakle su.", tags: "[sarcastic] [amused]" },
    { id: "v10", who: "kenan", gap: 0.08, say: "A ja šišam redom, ko se zakazao u Chairu.", take: "snimak/r5/v10.mp3", speak: "A ja šišam redom ko se zakazao u Čeru.", tags: "[cocky] [calm]" },
    { id: "v11", who: "kenan", gap: 0.08, say: "Uveče, gle ko mi se zakazao.", take: "snimak/r5/v11.mp3", speak: "Uveče gle ko mi se zakazao.", tags: "[cocky] [playful]" },
    { id: "v12", who: "kenan", gap: 0.1, say: "Jaran si, al' termin nisi.", take: "snimak/r5/v12.mp3", speak: "Jaran si al termin nisi.", tags: "[confident]" },
    { id: "v13", who: "jaran", gap: 0.1, say: "A popust za jarana?", take: "snimak/r6/v13.mp3", speak: "A popust za jarana?", tags: "[casual] [entitled]" },
    { id: "v14", who: "kenan", gap: 0.05, say: "Popust ti je što nisi izletio kroz prozor.", take: "snimak/r5/v14.mp3", speak: "Popust ti je što nisi izletio kroz prozor.", tags: "[calm] [sarcastic]" },
    /* round 4: the spoken CTA (frizer-me-ostavio's v16 shape), straight after v14 */
    { id: "v15", who: "kenan", gap: 0.05, say: "Pošalji ovo svom frizeru. A ti napiši, jel tebi jaran ikad tražio preko reda?", take: "snimak/r6/v15.mp3", speak: "Pošalji ovo svom frizeru. A ti napiši jel tebi jaran ikad tražio preko reda?", tags: "[friendly] [confident]" },  // r6 (owner): "jel tebi", not "je li ti"
  ],
  /* round 5: 40 → 42 (the eleven_v4 voices are slower than edge +12 %; 41.68 s at atempo 1.1 + tight squeeze). round 6: 42 → 43
     (v06's held "smoooo" + fade is 0.62 s longer, v01 at tempo 1.0 for the long a +0.16 s, the entitled v04 +0.22 s: 42.27 s) */
  maxLength: 43, endHold: 0.4, fadeOut: 0.35, endSeconds: 0,

  /* ---------- 3. music: the REAL recorded funk track (kod-njenih / aukcija). Dead stop on "ovako" until FIGHT!, and dead at the
     snap back until the jaran's guilt trip ---------- */
  music: { file: "assets/audio/music-funk.wav", volume: 0.27, floorDb: -36, edit: { stops: [["mstop", "mres"], ["mstop2", "mres2"]], endFade: "cta", endFadeLen: 1.9, endGain: 0.3 } },
  sea: { volume: 0 }, snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 }, xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    /* v01: frame 0, the two-shot: the jaran's arm round Kenan, the door still swinging; push in on the jaran */
    c.punch1 = L.w("v01", "jarani") - 0.12;
    /* v02: pan to the bench (three staring, a watch check, the clock 16:58), then Kenan's face to camera on "mene" */
    c.bench = L.s("v02") - 0.05;
    c.watch = L.w("v02", "gledaju") - 0.1;
    c.kenFace = L.w("v02", "mene") - 0.1;
    /* v03: Mirza (overlaps v02's tail) */
    c.mirza = L.s("v03") - 0.06;
    /* v04: the jaran, offended, points at his own head */
    c.jaran4 = L.s("v04") - 0.06;
    c.point = L.w("v04", "glavu") - 0.1;
    /* v05: Kenan's eyes narrow; the light flickers on "ovako"; the fantasy */
    c.ken5 = L.s("v05") - 0.06;
    c.narrow = L.w("v05", "glavi") - 0.05;
    c.flick = L.w("v05", "ovako") - 0.05;
    c.mstop = c.flick + 0.04;                          // MUSIC DEAD STOP
    c.fight0 = L.e("v05") + 0.03;
    c.round = L.s("fx1") - 0.02;
    c.fightW = L.w("fx1", "Fight") - 0.04;
    c.mres = c.fightW;
    /* the combo (no line, round 3: real punches, ~2 s): jab, jab, hook, uppercut (lifts him), collar grab + spin, throw */
    c.act0 = L.w("fx1", "!") + 0.06;                // round 4: when the real clip's "Fight!" ends (its reverb tail runs under the jabs)
    const ga = c.act0, gz = L.s("v06") - 0.12;
    c.hJab1 = ga + 0.06;
    c.hJab2 = ga + 0.28;
    c.hHook = ga + 0.54;
    c.hUp = ga + 0.84;
    c.hGrab = ga + 1.16;
    c.hThrow = ga + 1.56;
    c.hGlass = c.hThrow + 0.2;
    /* v06: outside, over the Miljacka and the bridge, smaller and smaller → a twinkle star */
    c.sky = gz;
    c.star = L.e("v06") - 0.3;
    /* fx2: K.O. back in the arena (the window gone), the bench holds up 10 / 10 / 10 */
    c.ko = L.s("fx2") - 0.06;
    c.cards = L.s("fx2") + 0.25;
    /* v07: HARD SNAP back: HUD gone in one frame, window intact, the jaran's arm still on Kenan */
    c.snap = L.s("v07") - 0.14;
    c.mstop2 = c.snap;
    c.calm = L.w("v07", "zakaži") - 0.1;
    /* v08: the jaran, hand on heart, backs out of the door */
    c.jaran8 = L.s("v08") - 0.06;
    c.mres2 = c.jaran8;
    c.backOut = L.w("v08", "otkad") - 0.05;
    c.doorOut = L.e("v08") - 0.15;
    /* v09: Kenan shows us his phone: the group chat; the camera punches in on the jaran's message */
    c.chat = L.s("v09") - 0.08;
    c.msg = L.w("v09", "neki") - 0.12;
    c.react1 = L.w("v09", "zaborave") - 0.05;
    c.react2 = L.w("v09", "odakle") - 0.05;
    /* v10: the time-lapse in the chair: Mirza 17:00 → Senad 17:30 → Adnan 18:00, the clock runs, the window goes to dusk */
    c.lapse = L.s("v10") - 0.08;
    c.swap1 = L.w("v10", "redom") - 0.04;
    c.swap2 = L.w("v10", "zakazao") - 0.04;
    c.lapseEnd = L.e("v10");
    /* v11: evening: Kenan shows us the lock screen; the push comes out of the phone on "gle" */
    c.eve = L.s("v11") - 0.08;
    c.push = L.w("v11", "gle") - 0.06;
    /* v12: punch on Kenan's smirk; the phone goes into the pocket */
    c.ken12 = L.s("v12") - 0.08;
    c.pocket = L.s("v12") + 0.1;
    c.smirk = L.w("v12", "termin") - 0.08;
    /* v13: whip to Wednesday 10:00: the jaran in the chair, white cape, sulky */
    c.wed = L.s("v13") - 0.1;
    /* v14: Kenan deadpan, the clipper on; the jaran glances at the window; K.O. flashes on the glass */
    c.ken14 = L.s("v14") - 0.04;
    c.clipOn = L.s("v14") + 0.12;
    c.glance = L.w("v14", "izletio") - 0.2;
    c.koFlash = L.w("v14", "izletio") + 0.12;
    /* round 4: v15 = the glass quick CTA over the still-playing Wednesday shot (frizer-me-ostavio): the glass comes down as v15
       starts, the whole block at once; the film ends ~0.6 s after the last word */
    c.cta = L.s("v15") - 0.04;
    c.filmEnd = L.e("v15") + 0.6;
    c.brand = c.filmEnd;
    c.endCard = c.filmEnd;                           // the world (the v14 bubble, the K.O. on the glass) and the clipper run to the end
    c.whooshes = [c.bench, c.kenFace, c.mirza, c.jaran4, c.sky, c.ko, c.chat, c.lapse, c.eve, c.wed];
    c.pops = [c.msg];
    c.ticks = [c.react1, c.react2];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  under the voice */
  sfx: [
    ["flick", "pop.mp3", 0.0, 0.05, 0.0],
    ["hJab1", "assets/sfx/dl/punch-u1.wav", 0.0, 0.34, 0.054],         // one punch per hit, the files' own tails (klupa, CC0)
    ["hJab2", "assets/sfx/dl/punch-u2.wav", 0.0, 0.34, 0.048],
    ["hHook", "assets/sfx/dl/punch-u6.wav", 0.0, 0.4, 0.074],
    ["hUp", "assets/sfx/dl/punch-k2.wav", 0.0, 0.44, 0.091],
    ["hGrab", "assets/sfx/dl/punch-u9.wav", 0.0, 0.34, 0.076],
    ["hThrow", "assets/sfx/dl/punch-k2.wav", 0.0, 0.4, 0.091],
    ["hGlass", "assets/sfx/dl/glass-unfa.mp3", 0.0, 0.38, 0.34],
    ["star", "assets/sfx/dl/bell-ding.wav", 0.0, 0.16, 0.03],
    ["ko", "assets/sfx/dl/crowd.wav", 0.0, 0.07, 0.05, "snap"],         // the crowd: cut dead at the snap
    ["snap", "whoosh-rev.wav", 0.0, 0.2, 0.5],
    ["doorOut", "door-bell.mp3", 0.0, 0.12, 0.0, 1.0],
    ["lapse", "clipper-on.wav", 0.15, 0.08, 0.0, "lapseEnd"],
    ["push", "haptic.wav", 0.04, 0.1, 0.0],
    ["push", "ting.wav", 0.06, 0.09, 0.0],
    ["clipOn", "clipper-on.wav", 0.0, 0.09, 0.0, "endCard"],
    ["koFlash", "assets/sfx/dl/bell-ding.wav", 0.0, 0.12, 0.03],
  ],
  ambience: [],
  sfxLists: [["whooshes", "whoosh-short.mp3", 0.03, 0.0], ["pops", "pop.mp3", 0.1, 0.0], ["ticks", "tick.wav", 0.06, 0.0]],
  ringback: null, clipper: null, buzzSfx: {}, buzzGain: [], cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  shop: { sign: "KENAN" },
  /* the group chat on Kenan's phone (a generic messenger; no WhatsApp / Viber / iMessage look) */
  chat: {
    name: "Ekipa", sub: "Dino, Tarik, Jaran, ti", day: "Danas",
    before: [{ who: "Dino", text: "Ko je za basket večeras?", col: "#2F6FDC" }, { who: "Tarik", text: "Ja, poslije osam", col: "#C2453F" }],
    msg: { who: "Jaran 🐐", text: "neki ljudi zaborave odakle su 💔", col: "#1F7A6B" },
    reacts: ["💀", "😂"],
  },
  /* the push that evening (app truth: barber push "Novi termin", body "Ime: usluga, dan dd.mm. u hh:mm"); story day Mon 14.12. */
  push: { app: "Chairo", when: "sada", title: "Novi termin", body: "Jaran 🐐: Fade,", body2: "sri 16.12. u 10:00" },
  lock: { date: "Ponedjeljak, 14. decembar", time: "20:41", count: 0, messages: [] },
  tag: { day: "SRI", num: "16", text: "Srijeda, 10:00" },
  /* round 4: frizer-me-ostavio's glass quick CTA (owner: "the outro cta should be same as in frizer-me-ostavio") */
  endCta: { lines: ["Pošalji ovo svom frizeru.", "Jel tebi jaran ikad tražio preko reda?"], ask: "Napiši u komentar", barber: "Frizeri: Chairo je besplatan · link u biu" },
  booking: { appFont: "Plus Jakarta Sans", statusTime: "17:03", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" }, booking: window.Z.booking, lock: window.Z.lock };
