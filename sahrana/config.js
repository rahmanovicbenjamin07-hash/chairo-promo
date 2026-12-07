/* config.js — THE source of truth for "Sahrana" (rough animatic, Phase 4). Low-poly 3D barber shop (the pljacka look), dusk.
   A regular stopped coming, so Kenan holds a funeral for him in the shop; then the „dead" man walks past the window into the
   barber shop across the street. Every on-screen string, voice line, cue and sound lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (plain JS, no imports).

     npm run build     → speaks the voice (edge-tts stand-ins), writes timing.js, mixes assets/audio/mix.wav (+ stems)
     node tools/capture-screens.mjs → Edin's lock screen with the lapsed-client push (assets/screens/L)

   TIME: no hand-typed seconds for the picture. Every cue comes from the voice (L.s / L.e / L.w) plus short action offsets. */
const BPM = 124, BEAT = 60 / BPM;                                 // 0.4839 s
const up = (t) => Math.ceil(t / BEAT - 1e-6) * BEAT;
const near = (t) => Math.round(t / BEAT) * BEAT;
window.Z = {
  /* ---------- 1. the voice: free edge-tts stand-ins (listen-checked with tools/transcribe.mjs --free, REVIEW.md Round 0) ---------- */
  voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+0%" },
  voices: {
    kenan: { id: "bs-BA-GoranNeural", rate: "+20%", pitch: "-6Hz" },        // Kenan: solemn, low, played dead straight
    kenanFlat: { id: "bs-BA-GoranNeural", rate: "+14%", pitch: "-10Hz" },   // the ★ line: flat, slower
    senad: { id: "hr-HR-SreckoNeural", rate: "+6%", pitch: "+10Hz" },      // Senad: a second, different voice
  },

  /* ---------- 2. the script ----------
     gap = seconds of silence before the line. say = what the TTS reads (stand-in spellings), cap = the subtitle (| = chunks). */
  vo: [
    // HOOK: Kenan in black lays the clippers on the shelf like a wreath, before Edin's photo on the mirror (big type = the line)
    { id: "k1", who: "kenan", gap: 0.3, say: "Frizer. Danas sahranjujemo klijenta.", noCap: true },
    // REWARD: Senad bowed in the chair, Adnan with a candle; the eulogy in barber terms (stand-in „Fejd": Goran reads „Fade" as „fa-de")
    { id: "k2", who: "kenan", gap: 0.85, say: "Fejd, četvorka sa strane. | Svake druge subote.", cap: "Fade, četvorka sa strane. | Svake druge subote." },
    { id: "k3", who: "kenan", gap: 0.85, say: "Nije se ni javio." },
    // RE-HOOK: rack focus to the window: Edin walks by, alive, into the shop across the street; three heads snap
    { id: "k4", who: "kenanFlat", gap: 1.7, say: "Nije umro. | Šiša se kod drugog." },
    { id: "s1", who: "senad", gap: 0.12, say: "To je gore." },
    // across the street: the push, the wave, Edin walks out in the other cape and into Kenan's chair
    { id: "k5", who: "kenan", gap: 4.3, say: "Sjedi.", noCap: true },
  ],
  maxLength: 30.0,
  endHold: 0, endSeconds: 0,

  /* ---------- the end: the shared comment CTA + brand close (lib/cta.js), over the continuing scene ---------- */
  cta: { mode: "comment", ask: true, askGap: 0.55, bpm: BPM, hold: 0.6, closeLines: ["Šišaj.", "Ne dopisuj se."] },

  /* ---------- 3. music: synthesized (tools/build.mjs, style "funeral-trap"): a mock-solemn organ hit on frame 0 into driving
     trap drums (124 BPM, D minor), full through the eulogy (no comic dip), a STOP-HIT on the window (the kit stops for one beat on
     a big organ + 808 hit, the organ holds, the kit slams back in on the heads), the drop on the push, biggest at the CTA,
     logo bells. Fixed level, only the voice duck. ---------- */
  music: { synth: true, style: "funeral-trap", bpm: BPM, volume: 0.42 },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    c.beat = BEAT; c.hookIn = 0; c.musicIn = 0;
    // HOOK: the clippers touch the shelf on frame ~6 (the organ hit), the type slams with the voice
    c.lay = 0.35;                                         // the clippers land on the shelf
    c.drop = 2 * BEAT;                                   // the trap kit comes in
    c.type1 = L.s("k1") - 0.04;
    c.typeOut = L.e("k1") + 0.05;
    // REWARD 1: Senad bowed (push-in) → Adnan with the candle → Kenan's eulogy at the mirror → the tear → „Nije se ni javio."
    c.senCut = L.e("k1") + 0.05;                         // push-in on Senad, head bowed
    c.adnCut = c.senCut + 0.7;                          // Adnan on the bench, the candle
    c.eulCut = Math.max(c.adnCut + 0.6, L.w("k2", "četvorka") - 0.1);                         // Kenan at the mirror
    c.touch = L.w("k2", "Svake") - 0.05;                 // he touches the photo on „Svake druge subote"
    c.tearCut = L.e("k2") + 0.1;                         // Senad wipes a tear with the cape
    c.tear = c.tearCut + 0.15;
    c.jCut = L.s("k3") - 0.12;                           // close on Kenan: „Nije se ni javio."
    // RE-HOOK: rack focus past the photo to the window; Edin walks by (alive) and into the shop across the street
    c.rack = L.e("k3") + 0.15;
    c.stopHit = c.rack + 0.45;                           // the rack lands on him: the stop-hit
    c.walk0 = c.rack - 0.6; c.walk1 = c.rack + 1.9;      // Edin's walk along the far pavement, to the rival door
    c.rivalDoor = c.walk1 - 0.15;
    c.snapCut = c.stopHit + 0.5;                         // the three heads snap to the window (reverse wide)
    c.snap = c.snapCut + 0.08;
    c.kitBack = c.snap;                                  // the kit slams back in on the heads
    // REWARD 2
    c.k4Cut = Math.max(L.s("k4") - 0.15, c.snapCut + 0.55);                          // Kenan, flat (★)
    c.s1Cut = L.s("s1") - 0.08;                          // Senad: „To je gore."
    c.across = L.e("s1") + 0.15;                         // cut across the street: Edin under the other barber's cape, clippers rising
    c.push = c.across + 0.55;                            // his phone: the lapsed-client push (insert, true-scale banner)
    c.phoneCut = c.push - 0.2;
    c.pushStripe = c.push + 0.75;
    c.lookOut = c.push + 1.7;                            // he looks out the window: Kenan in black, a slow wave
    c.wave = c.lookOut + 0.05;
    c.getUp = c.lookOut + 0.85;                          // he gets up in the other cape and walks out; the barber frozen
    c.walkOut0 = c.getUp + 0.3; c.walkOut1 = c.getUp + 1.4;
    c.enter = Math.max(L.s("k5") - 0.45, c.getUp + 0.75);              // cut: he comes in through Kenan's door                          // he comes in through Kenan's door
    c.sit = L.e("k5") + 0.05;                            // sits in Kenan's chair
    c.blow = c.sit + 0.35;                               // Senad blows out the candle
    c.photoDown = c.sit + 0.55;                          // Kenan takes the photo down
    // CTA: the dark glass comes down over the continuing scene as soon as the last beat lands
    Object.assign(c, window.ChairoCTA.cues(L, window.Z.cta, { start: c.photoDown + 0.15 }));
    // rough cut (≤ 30 s): the brand close comes as soon as the chip has landed and the line has ended (lib/cta.js waits ≥ 2.45 s)
    { const b = Math.max(L.e("ctaLine") + 0.35, c.ctaChip + 1.5, c.ctaFinal + 1.9);
      c.brand = c.endIn = b; c.endLogo = b + 0.25; c.endWord = c.endLogo + 0.4; c.endLines = c.endLogo + 0.65; c.endLine2 = c.endLogo + 0.85; c.endUrl = c.endLogo + 1.0; c.filmEnd = c.endUrl + 1.69; }
    return c;
  },

  /* ---------- 5. sound effects: [cue or s, file, offset, volume, peak, until, fadeOut]. One sound per beat, full tails. ---------- */
  sfx: [
    ["lay", "thud.wav", 0, 0.55, 0],                                 // the clippers laid on the shelf
    ["touch", "tick.wav", 0, 0.25, 0],                               // his finger on the frame glass
    ["tear", "assets/sfx/dl/gulp.mp3", 0.25, 0.35, 0.25],           // (stand-in) Senad's sniff/swallow
    ["stopHit", "impact-bass-1.mp3", 0, 0.55, 0],                   // the stop-hit on the window
    ["snap", "whoosh-short.mp3", -0.05, 0.35, 0.162],                // three heads snap
    ["rivalDoor", "assets/sfx/dl/bang-wall.mp3", 0, 0.12, 0.07],      // the rival's door (far, quiet)
    ["across", "clipper.mp3", 0.2, 0.35, 0, "getUp", 0.3],          // the rival's clipper buzzing up
    ["push", "buzz-0.25.wav", 0, 0.6, 0],                            // the phone buzz (the banner lands)
    ["pushStripe", "flip-a.mp3", 0, 0.1, 0],
    ["getUp", "assets/sfx/dl/cloth.mp3", 0, 0.45, 0],               // up out of the chair in the cape
    ["enter", "assets/sfx/dl/bang-wall.mp3", -0.05, 0.25, 0.07],      // Kenan's door
    ["blow", "assets/sfx/dl/cloth2.mp3", 0, 0.25, 0],               // (stand-in) the candle blown out
    ["cta", "whoosh-short.mp3", 0.1, 0.3, 0.162],
    ["ctaPost", "pop.mp3", 0, 0.35, 0.12],
    ["endWord", "chime.mp3", 0, 0.42, 0.42],
  ],
  ambience: [["room-night.wav", "hookIn", "cta", 0.16]],
  sfxLists: [["ctaKeys", "key-press.mp3", 0.3, 0]],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3" },
  hook: { lines: [["k1", "FRIZER.", "DANAS", "SAHRANJUJEMO", "KLIJENTA."]] },
  cast: { barber: "Kenan", chair: "Senad", bench: "Adnan", client: "Edin" },
  // Edin's lock screen + the lapsed-client push (app truth: bsaas-app send-push copy)
  lock: { date: "subota, 24. oktobar", time: "17:42" },
  push: { title: "Dugo se nismo vidjeli", body: "Brko Barber te čeka, zakaži termin kad ti odgovara.", when: "sada" },
  rival: "SALON",
};
window.Z.vo.push(...window.ChairoCTA.vo(window.Z.cta));
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" } };
