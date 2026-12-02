/* config.js — THE source of truth for this film. Every on-screen string, colour, voice line and sound lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     node tools/build.mjs     → speaks / reads the voice, writes timing.js, mixes assets/audio/mix.wav

   How time works: there are NO hand-typed seconds for the picture. The voice decides the timing.
   build.mjs measures every spoken word, then calls cues(L) below, so a cue like "the finger taps when he says
   'zakaže'" is written as L.w("v04", "zakaže"). Change a line, rebuild, and the picture follows.

   See README.md → "Voiceover" for the three voice modes. */
window.Z = {
  /* ---------- 1. the voices: edge-tts stand-ins (animatic) — narrator + six client voices that talk over each other ----------
     Client lines are placed with `at` (absolute start, s) so they OVERLAP (build.mjs v2: `at`, negative `gap`, per-line `pan` / `vol`,
     voice `pitch`). They get denser: starts 0.75 → 0.4 s apart. The narrator cuts through on v02. */
  voice: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+14%", pitch: "+3Hz" },
  voices: {
    // v12: the narrator's final ElevenLabs v3 takes (one file per line, prompts in TTS-PROMPTS.md, words from Scribe next to
    // each file); every other speaker stays an edge stand-in until the owner sends theirs (switch them on per voice the same way)
    nar: { provider: "recording", lines: "snimak/tts/{id}.mp3" },
    // edge stand-in fallback: nar: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+14%", pitch: "+3Hz" },
    // v13: ALL voices are the owner's ElevenLabs v3 takes (one file per line, named by vo[] id; words from Scribe next to each)
    kenan: { provider: "recording", lines: "snimak/tts/{id}.mp3" },
    dino: { provider: "recording", lines: "snimak/tts/{id}.mp3" },
    goran: { provider: "recording", lines: "snimak/tts/{id}.mp3" },
    srecko: { provider: "recording", lines: "snimak/tts/{id}.mp3" },
    gabrijela: { provider: "recording", lines: "snimak/tts/{id}.mp3" },
    sreckoLow: { provider: "recording", lines: "snimak/tts/{id}.mp3" },
    sreckoHi: { provider: "recording", lines: "snimak/tts/{id}.mp3" },
    goranHi: { provider: "recording", lines: "snimak/tts/{id}.mp3" },
    gabrijelaHi: { provider: "recording", lines: "snimak/tts/{id}.mp3" },
    /* edge stand-in fallback (v12 and before; swap a line back in to re-use the cached TTS in assets/vo/):
    kenan: { provider: "edge", id: "bs-BA-GoranNeural", rate: "-8%", pitch: "-14Hz" },
    goran: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+12%" },
    srecko: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+16%" },
    gabrijela: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+14%" },
    sreckoLow: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+20%", pitch: "-8Hz" },
    sreckoHi: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+22%", pitch: "+7Hz" },
    dino: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+16%", pitch: "-3Hz" },
    goranHi: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+26%", pitch: "+5Hz" },
    gabrijelaHi: { provider: "edge", id: "hr-HR-GabrijelaNeural", rate: "+26%", pitch: "+8Hz" }, */
  },

  /* ---------- 2. the script (readable copy in NARACIJA.md) ---------- */
  vo: [
    // v7 (owner R6: "Petnaest. kills the energy, then a gap; too many notifications"): seven client voices instead of ten, the
    // pile-up keeps building, Kenan's tired "Petnaest." comes LAST-but-one, one more voice asks over his tail, then the tape-stop
    // and the narrator cuts through. duck: −5 dB music duck under the client voices; cutAt: hard cut at the release
    // v10 (owner R9: "different levels, some near, some far, so it feels stressful"): every client voice has its own distance.
    // vol = level after the shared −19 dB RMS levelling (−2 … −14 dB); far = { lp: low-pass Hz, verb: reverb send } (build.mjs v10)
    { id: "q1", who: "goran", at: 0.0, pan: -0.2, vol: 0.79, duck: -5, cutAt: "release", say: "Koliko je fade?", noCap: true },                                   // close, −2 dB
    { id: "q2", who: "srecko", at: 0.95, pan: 0.7, vol: 0.29, far: { lp: 2400, verb: 0.45 }, duck: -5, cutAt: "release", say: "Koliko je brada?", noCap: true },   // far right, −9 dB
    { id: "q4", who: "gabrijela", at: 1.5, pan: 0.45, vol: 0.65, duck: -5, cutAt: "release", say: "Koliko košta šišanje?", noCap: true },                         // mid, −4 dB
    { id: "q5", who: "sreckoLow", at: 1.95, from: 0.18, tempo: 1.1, pan: -0.8, vol: 0.17, far: { lp: 1700, verb: 0.6 }, duck: -5, cutAt: "release", say: "Fade i brada, koliko?", noCap: true },  // far left, −14 dB
    { id: "q6", who: "sreckoHi", at: 2.4, pan: 0.2, vol: 0.7, duck: -5, cutAt: "release", say: "Brate, koliko je fade?", noCap: true },                          // in your ear, −2 dB
    { id: "q9", who: "goranHi", at: 2.85, pan: -0.55, vol: 0.265, far: { lp: 2000, verb: 0.5 }, duck: -5, cutAt: "release", say: "Cijena za bradu?", noCap: true },  // far, −11 dB
    { id: "kenan", who: "kenan", at: 3.3, from: 1.22, to: 2.12, pan: -0.1, vol: 1.4, duck: -9, cutAt: "release", say: "Petnaest.", noCap: true },   // Kenan's tired answer, last-but-one, dry and close (readable)
    { id: "q10", who: "gabrijelaHi", at: 3.98, tempo: 1.15, to: 0.8, tail: 0, pan: 0.35, vol: 0.42, far: { lp: 4500, verb: 0.2 }, duck: -5, cutAt: "release", say: "Koliko je", noCap: true },  // −6 dB: the DJ rewind swallows its tail
    // v13: q10's take pauses 0.2 s before "Fejd?!": a jump cut (q10b, same take, join + from) takes it out so "Fe-" lands just
    // before the rewind grabs the pile (4.76), as v12's "fa-|de" did
    { id: "q10b", who: "gabrijelaHi", file: "snimak/tts/q10.mp3", join: true, from: 0.93, gap: 0.02, tempo: 1.15, pan: 0.35, vol: 0.42, far: { lp: 4500, verb: 0.2 }, duck: -5, cutAt: "release", say: "fejd?!", noCap: true },   // spelled as said (Scribe: "Fejd"), for the letter alignment
    // v10 (owner R9: "a DJ rewind that instantly triggers Deseti put danas, no delay"): the narrator starts WITH the rewind
    // (cues.rew = her start), near the end of q10 ("fa-|de?!" is spun back); the rewind is gone by the end of "Deseti"
    // v11 (owner R10: "a tad after the rewind"): she starts 0.2 s after the rewind (first syllable ≈ +0.26, on beat 9 = 5.00)
    // v12 (real take): from 0.19 skips the take's 0.2 s low hum before "D"; at 4.98 puts the "De" burst at 5.04 (+0.28 on the rewind)
    // v13 (real client/Kenan takes): kenan from 1.22 skips the take's [sighs] (0.1–1.2 s) so "Petnaest." stays at 3.3 and
    // readable; q5 from 0.18 skips a breath; q5 ×1.1 / q10 ×1.15 keep them inside their v12 slots (all are cut at the release)
    { id: "v02", who: "nar", at: 4.98, from: 0.19, to: 1.84, vol: 1.25, say: "Deseti put danas." },
    // v12: recording gaps are silence + ~0.08 s (tight trims: head 0.015, tail 0.06); edge gaps were silence − ~0.28 s
    { id: "v02b", who: "nar", gap: 0.22, tempo: 1.1, to: 2.45, vol: 1.15, say: "A navečer, opet isto." },
    // THE FIX — one continuous thought, no dead pauses (≤ 0.35 s between lines); the visuals keep moving under the voice
    { id: "v03", who: "nar", gap: 0.64, tempo: 1.1, say: "U Chairu su usluge i cijene već na profilu.", noCap: true },
    { id: "v04", who: "nar", gap: 0.08, tempo: 1.1, say: "Klijent vidi cijenu i zakaže.", noCap: true },
    { id: "v04b", who: "nar", gap: 0.16, tempo: 1.1, say: "Tebi stigne termin i klijent dođe.", noCap: true },   // v10: no ellipsis pause
    // THE PAYOFF IN THE STORY — Dino walks in already knowing what he booked (customer speech, his bubble carries it)
    { id: "dino", who: "dino", gap: 0.1, tempo: 1.15, to: 1.62, vol: 1.05, say: "E, imam zakazano.", noCap: true },   // v10: shorter; he talks as soon as he is in
    // CALM AFTER — the day goes by: Raspored fills by itself, the phone stays quiet
    // v8 (owner R7: "weird long pause"): two placed lines, back to back (the TTS sentence pause is gone)
    // v12: ONE take "Bez pitanja, bez poruka." (v05a.mp3) split in two lines: v05a ends in the comma pause (to, tail 0), v05b
    // jumps over the rest of the pause (join + from: same take, one level, gap after v05a's end) so they run back to back
    { id: "v05a", who: "nar", gap: 0.15, to: 1.1, tail: 0, say: "Bez pitanja.", noCap: true },
    { id: "v05b", who: "nar", file: "snimak/tts/v05a.mp3", join: true, from: 1.3, gap: 0.04, vol: 1.45, say: "Bez poruka.", noCap: true },
    { id: "v05", who: "nar", gap: 0.05, to: 1.7, snapWord: "šišaš", duck: -4, say: "Ti samo šišaš." },   // v10: placed ≥ gap so "šišaš" lands on the next beat (build.mjs)
    { id: "v06", who: "nar", gap: 0.7, to: 1.64, say: "Hoćeš li je za svoj salon?", noCap: true },
    { id: "v07", who: "nar", gap: 0.34, tempo: 1.08, say: "Pošalji nam frizer u di-em… | i dobij je besplatno!", noCap: true },
  ],
  maxLength: 46,
  endHold: 1.6,
  endSeconds: 3.4,

  /* ---------- 3. music ----------
     false                                  voice + sound effects only
     { synth: true, bpm: 92, volume: 0.5 }  a warm synthesized bed (tools/build.mjs → "music"), ducked under the voice
     { file: "assets/audio/bed.mp3", volume: 0.4 }   your own track, ducked under the voice */
  music: { synth: true, bpm: 108, volume: 0.46, bigAtRowIn: true }, // v2: more drive — 16th shaker, 8th-note bass, kick + light claps from frame 0; lift at "Može." (cues.lift1), again at rowIn, biggest under the CTA; v14: ends on a button at cues.musicEnd (no brand close)

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {};
    const B = 60 / 108, snap = (t, notBefore) => { let s = Math.round(t / B) * B; if (s < notBefore) s = Math.ceil(t / B) * B; return s; };
    const Q = ["q1", "q2", "q4", "q5", "q6", "q9", "q10"];   // v7: seven voices (was ten)
    // 1. HOOK: client voices pile up; each spoken question pops its bubble; DMs stack on Kenan's lock screen and buzz
    c.hookIn = 0; c.musicIn = 0;
    c.qs = Q.map((id, i) => (i ? L.s(id) + 0.05 : 0));     // v3: the hero bubble is already on screen at frame 0
    // v7: six DMs (was ten): one on the lock screen at frame 0, the last lands with the voice that asks over Kenan's answer
    // v10 (owner R9): the last DM lands WITH the DJ rewind (cues.rew), near the end of the last client line
    c.rew = L.s("v02") - 0.22;   // v12: the real take's "De" sits 0.065 s into the line (rewind 4.76, "De" 5.04 = +0.28)   // v11 (owner R10): the DJ rewind starts first, the narrator lands on its tail (v10: together)
    c.dms = [0, L.s("q2") + 0.1, L.s("q4") + 0.1, L.s("q5") + 0.55, L.s("q9") + 0.1, c.rew];
    c.kenan = L.s("kenan"); c.kenanEnd = L.e("kenan");   // v4: Kenan answers (mouth moves, his bubble, head still for a moment)
    c.dmsBuzz = c.dms.filter((_, i) => i % 2 === 0 && i);  // a haptic on every second DM only (no machine-gun)
    // v10 (owner R9: "the tape-stop sounds weird; want a DJ rewind / spin-back"): tools/build.mjs spins the pile-up itself
    // backwards (voices, hook music, shop + clipper beds) over rewD: the platter is grabbed, stops, and is pulled back faster
    // and faster (pitch rises), then the fader is cut. The shake, Kenan's blink and the bubbles' dim sync with cues.rew;
    // cues.release = the pile is gone (rewind over); the break (K) comes in on the first beat after the rewind's grab
    c.rewD = 0.45;
    c.release = c.rew + c.rewD;
    c.breakIn = Math.ceil((c.rew + 0.15) / B) * B;   // music: K starts on this beat (under the rewind's tail: never silent)
    c.hookBedEnd = c.release + 0.1;   // the shop + clipper beds run into the rewind (they are spun back with it)
    c.capV02 = L.s("v02");
    // 2. v6 THE COST: the lights go out in the shop (dip to night blue), Kenan at home on the sofa, 22:41. Split frame: him on
    // top, his phone below. Two more DMs drop in on the words, he types the same answer again, sends, and the next one lands.
    // v10 (owner R9: "≈ 1.25× faster, fewer delays, the sigh + turn too long"): tighter in, faster keys, the sigh is short and
    // the whip goes 0.3 s into it
    c.nightIn = L.s("v02b") - 0.3;       // the shop darkens (0.3 s), then the night fades up (0.35 s)
    c.nightUp = c.nightIn + 0.22;
    c.nDms = [L.w("v02b", "navečer") + 0.05, L.w("v02b", "opet") - 0.05];
    c.nKeys = [...Array(10)].map((_, i) => L.w("v02b", "isto") - 0.2 + i * 0.04);   // "Fade 15 KM"
    c.nSend = c.nKeys[9] + 0.12;
    c.nReply = c.nSend + 0.22;            // …and the next one already lands
    c.sigh = c.nReply + 0.1;
    c.nDmsAll = [...c.nDms, c.nReply];
    // 3. THE FIX: whip to the CLIENT's phone on "Chairu"; punch in on "Usluge i cijene" while it is said; service step on
    // "cijenu"; tap "Nastavi" on "zakaže" → "Zakazano"
    // v10 (owner R9: "0:12–0:16 ≈ 1.25× faster"): every hold and move × 0.8, the narrator ×1.1 (tempo) with tighter gaps;
    // each key screen stays ≥ 0.6 s, the sheens are 0.8 s
    // v11 (owner R10: "too fast now, ≈ 1.1× v9"): holds and moves ≈ × 0.9 of v9 (v10 was × 0.8), narrator ×1.04 (was ×1.1)
    c.whipD = 0.4;
    c.whipIn = Math.max(L.s("v03") - 0.25, c.sigh + 0.3);
    c.drop = c.whipIn + c.whipD * 0.55;   // music: the groove drops where the whip lands
    c.punch = c.whipIn + c.whipD - 0.02;
    c.punchD = 0.45;
    c.homeStripe = Math.max(c.punch + c.punchD - 0.05, L.w("v03", "usluge") - 0.05);
    c.punchOut = Math.max(c.homeStripe + 0.95, L.w("v03", "profilu") - 0.05);   // v10: out on "profilu" (the profile comes into view)
    c.punchOutD = 0.4;
    c.tapZakazi = c.punchOut + 0.4;
    c.service = c.tapZakazi + 0.18;
    c.svcStripe = Math.max(c.service + 0.4, L.w("v04", "cijenu") - 0.15);
    c.tapNastavi = Math.max(L.w("v04", "zakaže") - 0.05, c.service + 1.0);   // the sheen (service + 0.12, 0.82 s) has passed
    c.done = c.tapNastavi + 0.18;
    c.doneStripe = c.done + 0.36;
    // 4. whip back to Kenan's phone on "Tebi stigne termin": "Novi termin" lands, the camera pushes onto it
    c.whipBack = Math.max(c.done + 0.8, L.s("v04b") - 0.2);   // "Zakazano" on screen ≥ 0.8 s (its sheen has passed)
    c.notif = c.whipBack + c.whipD - 0.05;
    c.notifStripe = c.notif + 0.4;
    // 5. THE PAYOFF IN THE STORY: on "dođe" the shop bell rings, we turn to the door, Dino walks in and says it himself
    // v10 (owner R9: "no delay; Dino much shorter"): the turn starts on "dođe", he talks as soon as he is in (his line is placed
    // straight after v04b), says it, goes: door scene ≈ 1.6–2 s
    c.bell = Math.max(L.w("v04b", "dođe") - 0.05, c.notif + 0.95);   // "Novi termin" stays readable ≥ 0.95 s before we turn
    c.doorD = 0.4; c.door = c.bell - 0.05;
    c.walk = c.bell + 0.1; c.walkEnd = Math.max(c.walk + 0.55, L.s("dino") + 0.12);
    c.dinoSays = L.s("dino");
    c.swapDino = c.door + c.doorD + 0.1;  // Mirza → Dino in the chair while the shop is off screen
    c.dinoExit = L.e("dino") - 0.2;      // he walks on, out of frame right, toward the chair (never two Dinos on screen)
    // 6. CALM AFTER (v7 owner R6 order): on "Bez pitanja." tilt straight DOWN from the door to the counter: Kenan's phone lies
    // there with Dino's booking, Raspored fills row by row ("Bez poruka."); then tilt UP to the chair: Dino in the cape, Kenan calm
    // in the mirror, nods and smiles, "Ti samo šišaš." with the music lift
    c.deskD = 0.5; c.deskIn = Math.max(L.s("v05a") - 0.2, c.dinoExit + 0.1);
    c.rows = [0, 1, 2, 3].map((i) => c.deskIn + c.deskD - 0.2 + i * 0.18);   // v10: 0.18 apart (was 0.22)
    c.dinoHl = c.rows[3] + 0.25;          // the highlight lands on Dino's row
    c.snip = L.w("v05", "šišaš");             // a clean clipper pass on the word (v10: the layout puts it on a beat)
    // v10: the tilt up + music lift two beats before "šišaš" (one beat if the sheen on Dino's row would still be running)
    c.hlDino = [c.rows[3] + 0.01, 0.7];       // with Dino's row; out as the tilt up starts
    c.pullBack = c.snip - 2 * B >= c.hlDino[0] + c.hlDino[1] - 0.1 ? c.snip - 2 * B : c.snip - B;
    // v9/v10: the sheens: hlX = [start, duration] (flat arrays: build.mjs rounds cues); v10: 0.8–0.85 s (were 0.9–1.0)
    c.hlHome = [c.homeStripe, 0.9];
    c.hlSvc = [c.service + 0.12, 0.82];        // the card has slid in; gone as the finger reaches "Nastavi"
    c.hlDone = [c.done + 0.05, 0.72];          // rides in with "Zakazano"; out before the whip back
    c.hlNotif = [c.notif + 0.12, 0.78];       // after the banner lands; out at the door turn
    c.pullD = 0.6;
    c.toChair = c.pullBack;
    c.nod = c.pullBack + c.pullD - 0.1;
    c.cutOn = c.pullBack + 0.3;
    c.capV05 = Math.max(c.pullBack + 0.35, L.s("v05") - 0.05);
    c.rowIn = c.pullBack;                     // music: the big lift lands with the tilt back up (beat)
    // 6. CTA (DMs) straight after the payoff, crossfaded
    c.cta = snap(L.e("v05") + 0.3, L.e("v05") + 0.2);   // v4: the payoff lands, then straight into the CTA (was +0.9: dead gap)
    c.free = c.cta + 0.3;   // the kicker flips in once the dark ground is down (no shop showing through)
    c.panel = Math.max(c.free + 0.9, L.s("v07") - 0.35);
    c.keysAt = L.w("v07", "frizer") - 0.05;
    c.keys = [0, 1, 2, 3, 4, 5].map((i) => c.keysAt + i * 0.085);
    c.post = Math.max(L.w("v07", "di-em") + 0.05, c.keys[5] + 0.3);   // send: FRIZER lands in the thread
    c.final = c.post + 0.65;
    c.chip = Math.max(L.w("v07", "besplatno") - 0.05, c.final + 0.45);
    // v14 (owner R13: "end at 0:30, no Chairo closer on this video"): no brand close. The film ends on the FRIZER CTA at
    // beat 54 (= 30.00 s at 108 BPM); the music plays a fill on the last beat of the bar and lands a button on the downbeat
    // before it (beat 53 = 29.44), ringing out into the end. (was: c.brand = snap(max(v07 end, chip) + 2.6) → 31.11, logo draw …)
    c.filmEnd = Math.round(30 / B) * B;
    if (c.filmEnd < L.e("v07") + 1.0) throw new Error(`v07 ends at ${L.e("v07")}: too late for a 30 s end`);
    c.musicEnd = c.filmEnd - B;   // the ending hit (bar downbeat); build.mjs: groove up to here, a fill on the beat before
    return c;
  },

  /* ---------- 5. sound effects ---------- */
  sfx: [
    ["nSend", "pop.mp3", 0, 0.22, 0.12],          // his answer goes out (soft)
    ["whipIn", "whoosh-short.mp3", 0.05, 0.22, 0.162],
    ["tapZakazi", "click-soft.mp3", 0, 0.7, 0.073],
    ["tapNastavi", "click-soft.mp3", 0, 0.7, 0.073],
    ["whipBack", "whoosh-short.mp3", 0.05, 0.22, 0.162],
    ["notif", "notification.mp3", 0, 0.5, 0],     // the barber's push lands: one sound
    ["bell", "chime.mp3", 0, 0.3, 0.05, 1.5],     // v6: the shop door bell (chime, pitched up ×1.5 so it is not the logo chime)
    ["cta", "whoosh-short.mp3", 0.1, 0.3, 0.162],
    ["post", "pop.mp3", 0, 0.4, 0.12],
  ],
  // v7: the hook's shop bed ends at the release (it is tape-stopped with the pile-up; was → nightIn)
  ambience: [["shop-ambience.mp3", "hookIn", "hookBedEnd", 0.6], ["clipper.mp3", "hookIn", "hookBedEnd", 1.3],
    ["room-night.wav", "nightIn", "whipIn", 0.5],
    ["shop-ambience.mp3", "whipBack", "cta", 0.45], ["clipper.mp3", "cutOn", "cta", 0.9]],
  // [cue list, file, vol, peak, rate jitter ±] — haptic on every second hook DM; the night DMs buzz once each; keys; soft pops
  // as Raspored fills (quiet: the calm beat)
  sfxLists: [["dmsBuzz", "haptic.wav", 0.16, 0], ["nDmsAll", "haptic.wav", 0.14, 0], ["nKeys", "key-press.mp3", 0.22, 0, 0.04],
    ["rows", "pop.mp3", 0.16, 0.12, 0.06], ["keys", "key-press.mp3", 0.3, 0]],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: "#AFC4A3" },
  // one bubble per client line (q1…q10, same order); ans = the Raspored row whose price answers it (Adnan Fade 15 KM,
  // Mirza Fade + brada 20 KM, Senad Klasično 12 KM, Dino Fade + brada 20 KM — all from dizajn.html)
  // v3: only four land (one per row, ans set), the other six dissolve during the push
  // v7: seven (q1 q2 q4 q5 q6 q9 q10), the answers flight is gone (v6)
  bubbles: [["Koliko je fade?"], ["Koliko je brada?"], ["Koliko košta šišanje?"], ["Fade i brada, koliko?"], ["Brate, koliko je fade?"],
    ["Cijena za bradu?"], ["Koliko je fade?!"]],
  // customer DMs stacking on Kenan's lock screen during the hook (customer speech, not app copy)
  // v7: six (was ten)
  dms: [["Adnan", "Koliko je fade?"], ["Edin", "Brate, koliko brada?"], ["Haris", "Koliko šišanje?"],
    ["Faruk", "Fade + brada koliko?"], ["Emir", "Imaš li danas? Koliko fade?"], ["Mirza", "Koliko je fade??"]],
  kenanSays: "Petnaest.",
  // v6 the night (customer speech in a generic messenger, not app copy): an open thread with Haris, two banners from others on
  // the words, his typed answer, and the next one already landing
  night: { clock: "22:41", thread: "Haris", first: "Koliko je fade?", banners: [["Edin", "Koliko brada?"], ["Tarik", "A za dijete?"]],
    type: "Fade 15 KM", reply: ["Emir", "Koliko je fade?"] },
  dinoSays: "E, imam zakazano.",   // v10 (owner R9)   // v6: his own line, a bubble at the door (customer speech)   // v4: Kenan's own answer bubble (his board: Fade 15 KM)
  app: { clock: "12:10" },   // v3: Raspored "SAD" sits at 12:00, client home "Prvi slobodan: danas u 15:30",
  push: { title: "Novi termin", body: "Dino: Fade + brada, pet 9.10. u 17:30" },
  // v14: no brand close on this film (owner R13); was endCard: { word: "Chairo", lines: ["Cijena uz svaku uslugu.", "Ti samo šišaš."], url: "chairo.app" }

  // lib/screens.js reads window.CHAIRO when it loads (portrait() and the stock booking screens)
  booking: { appFont: "Plus Jakarta Sans", statusTime: "13:00", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
