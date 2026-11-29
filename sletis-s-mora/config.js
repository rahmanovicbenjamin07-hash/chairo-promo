/* config.js — THE source of truth for this film. Every on-screen string, colour, voice line and sound lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (plain JS, no imports).
     node tools/build.mjs   → speaks the voice, writes timing.js, mixes assets/audio/mix.wav
   No hand-typed seconds for the picture: the voice decides the timing; cues(L) below hangs the picture on the words. */
window.Z = {
  /* ---------- 1. voices: edge-tts stand-ins (animatic). Narrator + five client voices that talk over each other (koliko-je-fade set) ---------- */
  voice: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+12%" },
  voices: {
    nar: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+12%" },
    goran: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+12%" },
    srecko: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+16%" },
    nicholas: { provider: "edge", id: "sr-RS-NicholasNeural", rate: "+14%" },
    gabrijela: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+14%" },
    goranLow: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+20%", pitch: "-9Hz" },
  },

  /* ---------- 2. the script (readable copy in NARACIJA.md; keep identical) ----------
     q1..q5 overlap with `at` (absolute start, s); v02 cuts through with a negative gap. v04/v05/v06 are split into short lines
     (same words) so each beat gets its own cue and the pauses stay tiny. */
  vo: [
    { id: "v01", who: "nar", gap: 0, say: "Na moru si. A klijenti zovu bez prestanka.", noCap: true },
    { id: "q1", who: "goran", at: 2.9, pan: -0.3, say: "Kenane, ima li šta u petak?", noCap: true },
    { id: "q2", who: "srecko", at: 3.45, pan: 0.45, vol: 0.92, say: "Jesi li otvoren u subotu?", noCap: true },
    { id: "q3", who: "nicholas", at: 3.95, pan: -0.55, vol: 0.9, say: "Možeš li me ubaciti sutra?", noCap: true },
    { id: "q4", who: "gabrijela", at: 4.45, pan: 0.6, vol: 0.9, say: "Brate, kad se vraćaš?", noCap: true },
    { id: "q5", who: "goranLow", at: 4.9, pan: -0.25, vol: 0.92, say: "Ima li termin za bradu?", noCap: true },
    { id: "v02", who: "nar", gap: -0.5, say: "Pola godišnjeg potrošiš na dogovaranje termina." },
    { id: "v03", who: "nar", gap: 0.05, say: "Ili se odmaraš, a Chairo zakazuje za tebe." },
    { id: "v04a", who: "nar", gap: 0.05, say: "Novi termin.", noCap: true },
    { id: "v04b", who: "nar", gap: 0.04, say: "Novi termin.", noCap: true },
    { id: "v04c", who: "nar", gap: 0.04, say: "Novi termin.", noCap: true },
    { id: "v05a", who: "nar", gap: 0.08, say: "Klijenti zakažu sami." },
    { id: "v05b", who: "nar", gap: 0.04, say: "Ti ne podigneš ni slušalicu." },
    { id: "v06a", who: "nar", gap: 0.08, say: "Vratiš se odmoran." },
    { id: "v06b", who: "nar", gap: 0.04, say: "A sedmica već puna.", noCap: true },
    { id: "v07", who: "nar", gap: 0.3, say: "Hoćeš li je za svoj salon?", noCap: true },
    { id: "v08", who: "nar", gap: 0.15, say: "Napiši frizer u komentar… | i dobij je besplatno!", noCap: true },
  ],
  maxLength: 40,
  endHold: 1.4,
  endSeconds: 3.45,

  music: { synth: true, bpm: 108, volume: 0.46, bigAtRowIn: true },

  /* ---------- 4. cues ---------- */
  cues: (L) => {
    const c = {};
    const B = 60 / 108, snap = (t, notBefore) => { let s = Math.round(t / B) * B; if (s < notBefore) s = Math.ceil(t / B) * B; return s; };
    const Q = ["q1", "q2", "q3", "q4", "q5"];
    c.hookIn = 0; c.musicIn = 0;
    // 1. hook: relaxed Kenan, the phone buzzes on the towel (every ~0.7 s)
    c.buzz = [0.25, 0.85, 1.45, 2.0].filter((t) => t < L.s("q1") - 0.2);
    // 2. pile-up: cut to stressed Kenan answering; each client voice pops a call / message around him
    c.stress = L.s("q1") - 0.12;
    c.qs = Q.map((id) => L.s(id) + 0.04);
    c.sunset = L.s("v02") - 0.1; c.sunsetD = Math.max(1.2, L.e("v02") - L.s("v02") - 0.2);
    // 3. the whip to the split frame: top relaxed + Chairo, bottom stressed
    c.splitIn = L.s("v03") - 0.15; c.splitD = 0.55;
    c.lift1 = c.splitIn;
    c.cap03 = c.splitIn + c.splitD - 0.1;
    c.pushA = [L.w("v03", "Chairo") + 0.1, L.w("v03", "Chairo") + 0.65]; // two "Novi termin" pushes stack on the towel phone in the split top
    // 4. the top half grows to full frame, camera pushes to the phone; pushes stack, one per "Novi termin."
    c.grow = Math.max(L.e("v03") - 0.35, c.pushA[1] + 0.5); c.growD = 1.0;
    c.pushes = ["v04a", "v04b", "v04c"].map((id) => L.s(id) + 0.05);
    // 5. montage: clients booking on their own phones (three strips), then Kenan asleep
    c.strips = [L.s("v05a") - 0.05, L.w("v05a", "zakažu") - 0.05, L.w("v05a", "sami") - 0.08];
    c.ticks = c.strips.map((t) => t + 0.5);
    c.sleep = L.s("v05b") - 0.1;
    c.hat = c.sleep + 0.5;
    // 6. back at the shop: Kenan walks in; then the full Raspored
    c.shop = L.s("v06a") - 0.1;
    c.door = c.shop + 0.15;
    c.rasp = L.s("v06b") - 0.2; c.rowIn = c.rasp + 0.45;
    c.days = [0.9, 1.1, 1.3, 1.5, 1.7].map((d) => c.rasp + d);
    c.stripe = c.rasp + 0.5;
    // 7. CTA
    c.cta = snap(L.e("v06b") + 0.25, L.e("v06b") + 0.1);
    c.free = Math.max(c.cta + 0.3, L.s("v07") + 0.05);
    c.pill = L.s("v08") - 0.25;
    c.keysAt = L.w("v08", "frizer") - 0.05;
    c.keys = [0, 1, 2, 3, 4, 5].map((i) => c.keysAt + i * 0.085);
    c.post = Math.max(L.w("v08", "i dobij") - 0.1, c.keys[5] + 0.3);
    c.final = c.post + 0.45;
    c.chip = Math.max(L.w("v08", "besplatno") - 0.05, c.final + 0.45);
    c.brand = snap(Math.max(L.e("v08") + L.endHold, c.final + 2.8, c.chip + 0.45 + 2.0), L.e("v08"));
    c.endLogo = c.brand + 0.15; c.logoDraw = c.brand + 0.4; c.endWord = c.brand + 0.75; c.endLines = c.brand + 1.0; c.endLine2 = c.brand + 1.2; c.endUrl = c.brand + 1.35;
    return c;
  },

  /* ---------- 5. sound effects: [cue, file, offset, volume, peak]. One sound per story beat. ---------- */
  sfx: [
    ["splitIn", "whoosh-short.mp3", 0.05, 0.3, 0.162],
    ["grow", "whoosh-short.mp3", 0.05, 0.22, 0.162],
    ["rowIn", "chime.mp3", 0, 0.4, 0.42],
    ["cta", "whoosh-short.mp3", 0.1, 0.3, 0.162],
    ["post", "pop.mp3", 0, 0.35, 0.12],
    ["endWord", "chime.mp3", 0, 0.42, 0.42],
  ],
  ambience: [],
  sfxLists: [["buzz", "haptic.wav", 0.3, 0], ["qs", "pop.mp3", 0.12, 0.12], ["pushA", "notification.mp3", 0.4, 0], ["pushes", "notification.mp3", 0.5, 0], ["ticks", "pop.mp3", 0.25, 0.12], ["days", "click-soft.mp3", 0.25, 0.073], ["keys", "key-press.mp3", 0.3, 0]],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3" },
  hook: { lines: ["Na moru si.", "A klijenti zovu", "bez prestanka."] },
  pushes: [
    ["Edin", "Brada, čet 22.10. u 16:30"], ["Mirza", "Fade, pet 23.10. u 17:00"], ["Senad", "Klasično, pet 23.10. u 18:00"],
    ["Adnan", "Fade + brada, sub 24.10. u 10:30"], ["Dino", "Fade, sub 24.10. u 11:30"],
  ],
  push: { title: "Novi termin" },
  bubbles: [["msg", "Mirza", "Kenane, ima li šta u petak?"], ["call", "Senad"], ["msg", "Adnan", "Možeš li me ubaciti sutra?"], ["call", "Edin"], ["msg", "Tarik", "Ima li termin za bradu?"]],
  endCard: { word: "Chairo", lines: ["Termini idu i kad ti odmaraš.", "Chairo zakazuje za tebe."], url: "chairo.app", drawDuration: 1.0, drawStagger: 0.07 },
  booking: { appFont: "Plus Jakarta Sans", statusTime: "13:00", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
