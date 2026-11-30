/* config.js — THE source of truth for this film. Every on-screen string, colour, voice line and sound lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (plain JS, no imports).
     node tools/build.mjs   → speaks the voice, writes timing.js, mixes assets/audio/mix.wav
   No hand-typed seconds for the picture: the voice decides the timing; cues(L) below hangs the picture on the words. */
window.Z = {
  /* ---------- 1. voices: all ElevenLabs v3 takes (v12): narrator Katie + five client voices that talk over each other ---------- */
  // v11: the narrator is real (ElevenLabs v3, Katie, prompts in TTS-PROMPTS.md), one file per line; tempo speeds her up
  // after the fact (atempo, pitch kept) like poziv. Edge stand-in fallback: voice: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+12%" }
  // v12: the five clients are real too (ElevenLabs v3 takes by the owner, snimak/tts/q1–q5.mp3, who "kl"), tempo kl; the CTA lines
  // (who "cta", the shared Katie takes in assets/vo/cta/ = the v11 v07/v08 files) keep her ×1.08 so the close sounds like the rest of her
  voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", tempo: { nar: 1.08, kl: 1.1, cta: 1.08 } },

  /* ---------- 2. the script (readable copy in NARACIJA.md; keep identical) ----------
     v2: the hook is two lines (v01a/v01b) so each big-type punch has its own cue. q1..q5 overlap with `at` (absolute start, s):
     they start right after the hook line ends (~2.74 s) as Kenan swaps to sitting up on the phone; v02 cuts through with a negative gap.
     v6 (owner: "they should be in different volumes, some louder, some quieter"): a real pile-up, not five equal voices. q1 is the lead
     (loudest, near the centre, q2 enters a bit later so "Kenane, ima li šta u petak?" reads); q2/q3 medium, left/right; q4/q5 quiet, wide and
     dull (lp = one-pole low-pass in Hz, build.mjs), like voices further away. v12: the real takes (snimak/tts/q1.mp3 …) keep this idea, all ×0.84 so the pile-up sits under her. v04/v05/v06 are split into short lines
     (same words) so each beat gets its own cue and the pauses stay tiny. */
  vo: [
    // v11: narrator = ElevenLabs v3 (Katie) takes, one file per line (snimak/tts/{id}.mp3, words from Scribe → {id}.json).
    // v01 / v04 / v06 are ONE take each (two glued takes sounded disconnected in poziv): the parts are cut in the take's own
    // pauses (`to` = cut point in the file, just before the next word's onset; `tail: "to"` cuts exactly there) and the next part `join`s, so the take
    // plays through untouched with its natural spacing while each part keeps its own cue (L.s / L.e / L.w).
    { id: "v01a", who: "nar", gap: 0, file: "snimak/tts/v01.mp3", from: 0.15, head: 0.005, to: 1.70, tail: "to", say: "Frizer na moru.", noCap: true },
    { id: "v01b", who: "nar", file: "snimak/tts/v01.mp3", join: true, say: "A klijenti opet zovu.", noCap: true }, // Scribe hears "Ah, klijenti" (short breathy "A")
    // clients (v12): the owner's ElevenLabs v3 takes, one file each (Scribe words in snimak/tts/qN.json), trimmed to the speech,
    // ×1.1; v6 mix idea kept (q1 lead loudest + near the centre, q2/q3 medium, q4/q5 quieter, wide, low-passed), levels re-measured
    { id: "q1", who: "kl", atAfter: ["v01b", 0.38], pan: -0.1, vol: 0.84, say: "Kenane, ima li šta u petak?", noCap: true },
    { id: "q2", who: "kl", atAfter: ["v01b", 1.04], pan: 0.4, vol: 0.59, say: "Jesi li otvoren u subotu?", noCap: true },  // Scribe: "otvoreno"
    { id: "q3", who: "kl", atAfter: ["v01b", 1.42], pan: -0.45, vol: 0.52, say: "Možeš li me ubaciti sutra?", noCap: true },
    { id: "q4", who: "kl", atAfter: ["v01b", 1.82], pan: 0.8, vol: 0.38, lp: 2800, say: "Brate, kad se vraćaš?", noCap: true },
    { id: "q5", who: "kl", atAfter: ["v01b", 2.04], to: 2.0, pan: -0.75, vol: 0.42, lp: 3200, say: "Ima li termin za bradu?", noCap: true },
    // v02: the take opens with a 0.75 s [sighs]; from 0.98 skips it (it would be dead air before "Pola")
    { id: "v02", who: "nar", gap: -0.5, from: 0.98, say: "Pola godišnjeg potrošiš na dogovaranje termina." },
    { id: "v03", who: "nar", gap: 0.05, say: "Ili se odmaraš, a Chairo zakazuje za tebe." },
    { id: "v04a", who: "nar", gap: 0.05, file: "snimak/tts/v04.mp3", to: 1.40, tail: "to", say: "Novi termin.", noCap: true },
    { id: "v04b", who: "nar", file: "snimak/tts/v04.mp3", join: true, to: 2.54, tail: "to", say: "I opet.", noCap: true },
    { id: "v04c", who: "nar", file: "snimak/tts/v04.mp3", join: true, say: "I opet.", noCap: true },
    { id: "v05a", who: "nar", gap: 0.12, say: "Klijenti zakažu sami.", noCap: true },
    { id: "v05b", who: "nar", gap: 0.42, say: "Ti ne podigneš ni slušalicu.", capY: 1400, capAt: "capSleep" },
    { id: "v06a", who: "nar", gap: 0.08, file: "snimak/tts/v06.mp3", to: 1.95, tail: "to", say: "Vratiš se odmoran.", capAt: "capShop" },
    { id: "v06b", who: "nar", file: "snimak/tts/v06.mp3", join: true, say: "A sedmica već puna.", noCap: true },
    // v12: the CTA lines (ctaAsk "Hoćeš li je za svoj salon?", ctaLine "Napiši frizer u komentar… i dobij je besplatno!") come from
    // lib/cta.js (shared component, _template README §4b), appended after this object: window.Z.vo.push(...ChairoCTA.vo(Z.cta))
  ],
  // the shared end CTA + brand close (lib/cta.js): comment mode, this film's close lines, brand close snapped to the music's beat
  cta: { mode: "comment", ask: true, closeLines: ["Termini idu i kad ti odmaraš.", "Chairo zakazuje za tebe."], bpm: 108 },
  maxLength: 40,
  endHold: 0,     // the film length comes from the CTA's filmEnd cue
  endSeconds: 0,

  music: { synth: true, bpm: 108, volume: 0.46, bigAtRowIn: true },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    const B = 60 / 108, snap = (t, notBefore) => { let s = Math.round(t / B) * B; if (s < notBefore) s = Math.ceil(t / B) * B; return s; };
    const Q = ["q1", "q2", "q3", "q4", "q5"];
    c.hookIn = 0; c.musicIn = 0;
    // 1. hook: frame 0 = beach + Kenan + "FRIZER NA MORU." already up; "A KLIJENTI OPET ZOVU." slams in on its words, the phone lights up + buzzes
    c.punch2 = L.s("v01b") + 0.02; c.punch3 = L.w("v01b", "opet") - 0.03;
    c.buzz = [0, 0.62, 1.24].map((d) => c.punch2 + 0.04 + d).filter((t) => t < L.e("v01b") + 0.2);
    // 2. v6 (owner: the v5 zoom-into-the-phone + roll + match cut was disorienting): no cut, no roll. The hook type lifts, the camera pushes
    // gently toward Kenan (1 → 1.1, one slow eased move), he lifts his head and pushes his sunglasses up, and the same beach softly
    // dissolves (0.55 s) into him sitting up with the phone at his ear; the push keeps going through the dissolve
    c.hookOut = L.e("v01b") + 0.08;
    c.wake = c.hookOut; c.camIn = c.hookOut; c.camD = 2.2;
    // v7 (no double exposure): the beach stays solid; the relaxed figure fades out (outD), THEN the stressed one fades/pops in (inD)
    c.xfade = c.hookOut + 0.3; c.outD = 0.18; c.inD = 0.25; c.xfadeD = c.outD + c.inD;
    c.stress = c.xfade;
    c.qs = Q.map((id) => L.s(id) + 0.04); c.qs[0] = Math.max(c.qs[0], c.xfade + c.xfadeD - 0.15);   // the first bubble lands as he appears
    c.sunset = L.s("v02") - 0.1; c.sunsetD = Math.max(1.2, L.e("v02") - L.s("v02") - 0.2);
    // 3. the split frame: top relaxed + Chairo, bottom stressed
    c.splitIn = L.s("v03") - 0.15; c.splitD = 0.55;
    c.lift1 = c.splitIn;
    c.cap03 = c.splitIn + c.splitD - 0.1;
    c.pushA = [L.w("v03", "Chairo") + 0.1, L.w("v03", "Chairo") + 0.65]; // two "Novi termin" pushes stack on the towel phone in the split top
    // 4. v6: the top half takes the frame while the towel phone lifts off the towel and grows upright to the centre (no camera roll),
    // the beach softly blurs + darkens behind it; one push per cue: "Novi termin." "I opet." "I opet."
    c.grow = Math.max(L.e("v03") - 0.35, c.pushA[1] + 0.5); c.growD = 1.0;
    c.pushes = ["v04a", "v04b", "v04c"].map((id) => L.s(id) + 0.04);
    // 5. v6: a soft fade to black while the phone drifts a touch closer (no dive): then the 3-panel clients
    // v10 (owner on v9: "it should be fast paced, like whole scene is unraveling while she talks, and as soon as she is done we go next
    // scene"): v9's 1.43 s hold was a misread. The black now fades up during the end of v04c's "I opet." (after the last push has
    // landed), so the first panel is already landing on "Klijenti". One panel per word, short punchy slides (panelD), each "Zakazano"
    // pop right as its panel lands: Mirza on "Klijenti", Adnan on "zakažu", Dino on "sami". All done before "sami" ends.
    c.diveD = 0.4;
    c.dive = Math.max(c.pushes[2] + 0.42, L.e("v04c") - 0.5);
    c.panelD = 0.32;
    { const a = c.dive + c.diveD - 0.12, w = ["Klijenti", "zakažu", "sami"].map((x) => L.w("v05a", x) - c.panelD + 0.04);
      c.cards = [Math.max(a, w[0])]; for (let i = 1; i < 3; i++) c.cards.push(Math.max(w[i], c.cards[i - 1] + 0.34)); }
    c.ticks = c.cards.map((t) => t + c.panelD + 0.02);   // "Zakazano" pops (+ the pop sound), right as each panel lands
    c.mcap = c.cards[1] + c.panelD;                           // "Klijenti zakažu sami." box on the middle panel
    // v10: no hold. The wipe to the sleep shot starts as soon as she finishes the line (line end + 0.12), quick but smooth;
    // v05b's gap (0.42) brings "Ti ne podigneš ni slušalicu." in right behind it
    c.sleep = L.e("v05a") + 0.12; c.sleepD = 0.4;
    c.hold = c.sleep - (c.ticks[2] + 0.3);                    // read-only: what's left between the last pop settling and the wipe
    c.hat = c.sleep + c.sleepD + 0.03;
    c.zzz = [c.hat + 0.35, c.hat + 1.15];
    c.capSleep = c.sleep + c.sleepD * 0.6;  // v10: the wipe (sine.inOut) has cleared the caption band (y 1400) ~0.35·sleepD in; the subtitle waits for it (never over the cards)
    // 6. back at the shop: Kenan walks in through the door toward us; then the full Raspored
    c.shop = L.s("v06a") - 0.12;
    c.door = c.shop + 0.12;
    c.capShop = c.shop + 0.3;    // the subtitle waits for the shop wipe (no two subtitles crossing)
    c.rasp = L.s("v06b") - 0.15; c.rowIn = c.rasp + 0.45;
    c.days = [0.9, 1.1, 1.3, 1.5, 1.7].map((d) => c.rasp + d);
    c.stripe = c.rasp + 0.5;
    // sea ambience windows (the beach shots)
    c.sea0 = 0; c.sea1 = c.stress + 0.2; c.sea2 = c.splitIn; c.sea3 = c.dive + c.diveD; c.sea4 = c.sleep; c.sea5 = c.shop + 0.3;
    // 7. CTA + brand close: the shared component (lib/cta.js). The dark comes down on the beat after "A sedmica već puna."
    Object.assign(c, window.ChairoCTA.cues(L, window.Z.cta, { start: snap(L.e("v06b") + 0.25, L.e("v06b") + 0.1) }));
    return c;
  },

  /* ---------- 5. sound effects: [cue, file, offset, volume, peak]. One sound per story beat. ---------- */
  sfx: [
    ["splitIn", "whoosh-short.mp3", 0.05, 0.3, 0.162],
    ["door", "door-bell.mp3", 0, 0.22, 0.02],
    ["grow", "whoosh-short.mp3", 0.05, 0.22, 0.162],
    ["rowIn", "chime.mp3", 0, 0.4, 0.42],
    ["cta", "whoosh-short.mp3", 0.1, 0.3, 0.162],
    ["ctaPost", "pop.mp3", 0, 0.35, 0.12],
    ["endWord", "chime.mp3", 0, 0.42, 0.42],
  ],
  // sea: CC0, freesound.org/people/blukotek/sounds/276535 ("sea waves beach Poland Sopot"), via Openverse
  // v12 (owner on v11: "water waves are too loud and kill the narrator sometimes"): a soft bed only. Lower (v11: 0.55 / 0.45 / 0.55)
  // and ducked under every narrator line (build.mjs, ambienceDuck: from the voice layout, look-ahead so it is down at her first syllable)
  ambience: [["sea-waves.mp3", "sea0", "sea1", 0.3], ["sea-waves.mp3", "sea2", "sea3", 0.25], ["sea-waves.mp3", "sea4", "sea5", 0.3]],
  ambienceDuck: { db: -12, attack: 0.08, release: 0.45, look: 0.12, who: ["nar", "cta"] },
  sfxLists: [["buzz", "haptic.wav", 0.3, 0], ["qs", "pop.mp3", 0.12, 0.12], ["pushA", "notification.mp3", 0.4, 0], ["pushes", "notification.mp3", 0.5, 0], ["ticks", "pop.mp3", 0.3, 0.12], ["days", "click-soft.mp3", 0.25, 0.073], ["ctaKeys", "key-press.mp3", 0.3, 0]],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3" },
  // the hook type = the spoken words, word for word, in two punches (v01a / v01b); each inner array = one slab line
  hook: { punches: [["FRIZER NA MORU."], ["A KLIJENTI", "OPET ZOVU."]] },
  // the "Klijenti zakažu sami" notification cards (v4): [name, booking line] — same bookings as the pushes below
  cards: [["Mirza", "Fade, pet 23.10. u 17:00"], ["Adnan", "Fade + brada, sub 24.10. u 10:30"], ["Dino", "Fade, sub 24.10. u 11:30"]],
  pushes: [
    ["Edin", "Brada, čet 22.10. u 16:30"], ["Mirza", "Fade, pet 23.10. u 17:00"], ["Senad", "Klasično, pet 23.10. u 18:00"],
    ["Adnan", "Fade + brada, sub 24.10. u 10:30"], ["Dino", "Fade, sub 24.10. u 11:30"],
  ],
  push: { title: "Novi termin" },
  bubbles: [["msg", "Mirza", "Kenane, ima li šta u petak?"], ["call", "Senad"], ["msg", "Adnan", "Možeš li me ubaciti sutra?"], ["call", "Edin"], ["msg", "Tarik", "Ima li termin za bradu?"]],
  booking: { appFont: "Plus Jakarta Sans", statusTime: "13:00", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.Z.vo.push(...window.ChairoCTA.vo(window.Z.cta));   // the CTA voice lines (ctaAsk, ctaLine), last
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
