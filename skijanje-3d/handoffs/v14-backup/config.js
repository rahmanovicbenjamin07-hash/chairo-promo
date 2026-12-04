/* config.js — THE source of truth for "Skijanje". Every on-screen string, colour, voice line and sound lives here.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (so: plain JS, no imports).

     npm run build     → speaks / reads the voice, writes timing.js, mixes assets/audio/mix.wav

   The film (storyboard.md; 3D v1 2026-11-30: the same story in REAL 3D, lib/slope3d.js, the look of "147 poruka"):
     1. HOOK     the phone RECORDING (REC ● 00:00) on the summit of Jahorina: the station, the Christmas tree, ridges, stars
     2. PUSH     straight down the floodlit piste, speed builds
     3. TINGS    three opaque banners, one at a time; he drifts to the right edge
     4. STORM    banners pop fast, the list scrolls
     5. OFF      "Izgubiš kontrolu…": the stack is swiped off, he leaves the piste into the dark forest
     6. MEME     (Roblox v2) the user's short clip, once, dry (5.75 s): right → LEFT → a zig + the jump → straight at the pine
     7. CRASH    into a pine's low branches → hit → tumble → white-out
     8. PHONE    3D: the phone face-up in the snow, the screen = the frozen recording + the crack, one lonely ting
     9. TURN     grey freeze + "Ne dozvoli da ti / se ovo desi." — the logo on "Koristi", "Chairo" on "Čero"
    10. HOW 1    the client's phone (the Chairo APP booking) over the big Christmas tree out of focus (3D bokeh)
    11. HOW 2    the barber's phone: Raspored fills, over the piste out of focus
    12. REPLAY   the same recording, clean, a hockey stop + a spray at the lens
    13. CTA      the end card: DM ODMOR
   ROBLOX v4 (2026-11-30): 0. COLD OPEN the cracked phone + "medooo" → a VHS rewind → the run; the call = a compact pill, he LOOKS
   DOWN at it, snaps up into the forest → the meme; Mirza (the caller) is the new 17:30 in Raspored + the replay's one Chairo push;
   the replay lands the same jump clean; a ~4 s end card that dissolves into frame 0 (a loop). */
window.Z = {
  /* ---------- 1. the voice ---------- v8: the REAL voice = the user's ElevenLabs takes ("Sara – Sharp & Professional", Eleven v4,
     playful tags), one file per line in source/sara-raw/ (t01…t09). Word times: tools/sara-words.mjs (parakeet, mapped onto the
     script words) → source/sara-raw/words.json (cached; a changed file is transcribed again on the next build).
     Swap a take: drop the new mp3 into source/sara-raw/ under the same name (e.g. t05.mp3) → npm run build.
     v1–v7 stand-in was edge-tts Goran: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+0%", lufs: -19 } (+ voices{} rates). */
  voice: { provider: "files", dir: "source/sara-raw", tempo: 1.0, lufs: -19, head: 0.04, tail: 0.05,
    map: { v01: "t01", v02: "t02", v03: "t03", v04: "t04", v05: "t05", v06: "t06", v07: "t07", v08: "t08", v09: "t09" } },
  voices: { fast: { rate: "+24%" }, quick: { rate: "+32%" }, hook: { rate: "+8%" } },   // (edge only; v8 "files" ignores these)   // v7: the hook lines at a natural pace   // v3: the turn line, quicker; v6: the hook line, snappier
  captions: false,
  // the one line on the grey freeze, in two lines (one line does not fit 1080 px at a readable size)
  headline: ["Ne dozvoli da ti", "se ovo desi."],
  turnLine: "",

  /* ---------- 2. the script ----------  gap = silence BEFORE the line */
  vo: [
    // ROBLOX v1 (redirect 2026-11-30): frame 0 is already speeding down the piste (REC running); no summit, no Jahorina
    // ROBLOX v3 (user, 2026-11-30): a much shorter hook; the pictures carry it (3 tings → the incoming call → he veers off)
    // ROBLOX v4: a 1.2 s cold open (the cracked phone + "medooo", a VHS rewind) before the run: v01 at run0 + 0.2
    // v6: the cold open is longer (the phone + "…medo je tamo, medooo!" ≈ 2 s, then a 4-frame tape rewind): v01 at run0 + ≈0.1, faster
    // v7 (user): the voice says WHY he loses his balance: the call (on "zove"), the messages (on "piše ti poruke"), "izgubiš fokus" (the drift)
    // v8 (Sara takes, head/tail 0.04 s instead of edge's 0.06/0.22): gaps re-set so the SPEECH lands where v7's did; v01–v04 flow
    // like one sentence (≈0.35 / 0.2 / 0.2 s of silence between the takes)
    { id: "v01", gap: 2.20, who: "hook", say: "Ti si frizer na skijanju." },
    { id: "v02", gap: 0.27, who: "hook", say: "I niotkuda, neko te zove…" },
    { id: "v03", gap: 0.12, who: "hook", say: "…piše ti poruke…" },
    { id: "v04", gap: 0.12, who: "hook", say: "…i izgubiš fokus." },
    // the MEME (meme-short.wav, 5.75 s) starts at ≈7.0 s (cues.meme0), the crash on "medooo" (meme0 + 5.22); v05 is said FAST (+24%)
    // right on the cracked phone: its gap is set so it starts ≈ still + 0.08 (v4: 13.22 s); the grey freeze 0.2 s into it
    // v8: cross = e(v04) + 0.08 → still = e(v04) + 6.0; gap 6.08 → v05 starts still + 0.08 (its speech still + 0.12)
    // v9: the phone now settles 0.74 s later (still = crash + 1.34, was + 0.6): gap 6.08 → 6.82 (v05 still starts still + 0.08)
    { id: "v05", gap: 6.82, who: "fast", say: "Ne dozvoli da ti se ovo desi. Koristi Čero.", cap: "Ne dozvoli da ti se ovo desi. Koristi Chairo." },
    { id: "v06", gap: 0.75, say: "Klijenti sami zakažu termin u aplikaciji." },
    { id: "v07", gap: 1.45, say: "Termin ti odmah sjedne u raspored. Bez ijedne poruke." },
    // v4: tighter (the replay = s(v08) − 0.4 → endIn ≈ 3.6 s: Mirza's push, the clean jump, the hockey stop)
    { id: "v08", gap: 0.55, say: "A ti skijaš na miru." },
    { id: "v09", gap: 1.55, say: "Pošalji mi u DM riječ odmor, i šaljem ti besplatan link za Čero.", cap: "Pošalji mi u DM riječ ODMOR, i šaljem ti besplatan link za Chairo." },
  ],
  /* the meme (ROBLOX v2): the user's SHORT clip assets/sfx/meme-short.wav (5.75 s, −18 LUFS, edited by the user; v1 used the 11.45 s
     meme-offroad.wav), played ONCE, dry, right after "Izgubiš kontrolu…" (cues.meme0). plays = [offset, gain, ffmpeg filter | null].
     Word times inside the clip (checked by 50 ms RMS: speech 0.10–1.45, 1.90–2.45, silence 2.50–2.75, 2.80–4.95, 5.00–5.60):
       0.10–1.45 "Desno ski, Suade!" → swerve RIGHT · 1.90–2.45 "Lijeva!" → hard LEFT · 2.80–4.95 "…ne u basamake, medo je tamo" →
       one quick zig, the jump over a snow block, straight at the pine · 5.00–5.60 "medooo" (loudest at 5.20) → the crash
       (cues.crash = meme0 + crashAt) */
  meme: { file: "meme-short.wav", crashAt: 5.22, plays: [[0.0, 1.0, null]],
    words: { r1: 0.1, l1: 1.9, straight: 2.8, medo: 5.0 } },
  maxLength: 48,
  endHold: 1.2,
  fadeOut: 0.35,                          // v4: the master fade at the very end (short: the film loops into frame 0)
  endSeconds: 2.7,

  /* ---------- 3. music + the wind ---------- */
  // upbeat synth (kick, claps, 16th hats, offbeat synth bass, chord stabs); cut HARD at the crash, silent through the freeze,
  // a light bed under the two app scenes, the full groove back at the replay
  music: { synth: true, bpm: 122, volume: 0.6, sections: [1.0, 0.75, 1.05], floorDb: -40 },
  // the wind / speed rumble (the sea synth: rumble + breeze, no waves), its level follows cues.windV (0..1)
  // v6: under the incoming call's ringtone (cues.ring) the music ducks by this much (and the wind by sea.buzzDuckDb)
  ringDuckDb: -12,
  sea: { volume: 0.13, buzzDuckDb: -4, voDuckDb: -8, rumble: 0.55, foam: 0, breeze: 0.5, hushFloor: 0.12 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {};
    const Z = window.Z;
    c.hookIn = 0;
    // v4 COLD OPEN: 0 → rw0 the cracked phone in the snow + the "medooo" tail (sfx), rw0 → run0 a fast VHS rewind, then the run
    c.open0 = 0;
    // v6: the cold open holds the phone for the whole "…medo je tamo, medooo!" (1.95 s, assets/sfx/meme-medo-open.wav), then a
    // CRISP tape rewind: exactly 4 frames (rw0 → run0, each a different moment of the run going backwards, the first with one
    // clean RGB-split flash), then a hard cut to REC 00:00. Both on frame boundaries (30 fps).
    // v11 (user: the opening transition looked broken): the camera dives INTO the cracked screen (zoomIn → rw0), the screen's frozen
    // frame becomes the picture, then a CONTINUOUS 10-frame rewind (fast → slowing) back to the start of the run. run0 is unchanged
    // (2.0 + 4/30), so every later cue / voice line stays where it was; the rewind now starts 0.2 s earlier, over the "medooo" tail.
    c.run0 = 2.0 + 4 / 30;
    // v12: a photo-flash pop + the rewind. v13 (user): NO rewind: the phone holds to run0, a quick white flash, then the run
    // (rw0 = run0 = the phone's last moment; the name is kept for the code that ends the phone shot on it)
    c.rw0 = c.run0;
    c.hush0 = [-1, c.run0];                          // music + wind hushed through the cold open (tools/build.mjs)
    c.musicIn = c.run0;                              // the music's grid starts (on a downbeat) with the run
    c.recStart = c.run0;                             // REC ● 00:00 when the run starts
    c.push = c.run0 - 1.2;                           // v6: the run's distance starts here, so REC 00:00 shows the same spot as v5
    // v3: three single tings right after v01, then the INCOMING CALL; v5: the view stays FORWARD (no look-down): he drifts off the
    // piste while it rings and enters the forest as the meme starts
    // v7: CALL FIRST (the card + the ringtone on "zove"), then the MESSAGES (tings on "piše ti poruke"), then "izgubiš fokus" =
    // the drift becomes visible; the swipe-off + the meme right after v04 ends
    c.call = L.w("v02", "zove") - 0.04;              // the iOS incoming-call card + the marimba ringtone + the vibration
    c.ting1 = L.w("v03", "piše") + 0.04;
    c.ting2 = L.w("v03", "poruke") + 0.04;
    c.ting3 = c.ting2 + 0.42;
    c.focus = L.w("v04", "izgubiš");                 // the drift starts to show (lib/slope3d.js HK)
    c.storm0 = c.call; c.storm = [];                 // (no storm)
    // v8: e(v04) now ends 0.04 s after the speech (edge: 0.22 s), so + 0.08 keeps v7's feel: the swipe 0.12 s after "fokus" ends,
    // the meme 0.22 s after it
    // v10: the offsets after "fokus" come from the variant (normalno 0.08 / 0.1 = v9; brzo: the meme right on the line's end)
    c.cross = L.e("v04") + Z.cut.crossAfter;         // the card + the banners are swiped off as he enters the forest
    c.ring = [c.call, c.cross];                      // v6: the music (and the wind) duck under the ringtone (tools/build.mjs)
    c.rings = []; for (let r = c.call; r < c.cross - 0.35; r += 1.0) c.rings.push(r);   // v7: one ring a second (ringtone-v7.wav)
    c.meme0 = c.cross + Z.cut.memeAfter;
    c.veer = c.cross;
    c.memes = Z.meme.plays.map((p) => c.meme0 + p[0]);
    for (const [k, v] of Object.entries(Z.meme.words)) c["m_" + k] = c.meme0 + v;   // m_r1 m_l1 m_straight m_medo
    c.crash = c.meme0 + Z.meme.crashAt;
    c.frozen = c.crash - 0.12;                       // the cracked phone's frozen frame: the pine filling the frame
    // v6: ONE clean impact: a 3-frame white flash with a camera kick (crash → flashEnd), a short readable fall onto the snow
    // (flashEnd → still, no white-out), then a hard cut to the phone settling in the snow
    c.flashEnd = c.crash + 0.1;
    c.tumble = c.flashEnd;
    c.white = c.flashEnd;                            // (no white-out any more; kept as a name)
    // v9 (user: "the phone on the floor looks like it just appears there"): the phone visibly GETS there. The phone is the camera:
    // flashEnd → slam it is THROWN (the recording spins through the air: sky, trees, snow, motion blur), slam = the lens slams into
    // the snow (jolt, snow over the lens, a crack line in the image), dropCut = a hard cut to the OUTSIDE shot: the phone drops into
    // frame, hits the snow at pHit (the screen crack spreads from the hit point, a puff of snow cubes), one small bounce (pHit2),
    // a short skid + turn, settled at still = EXACTLY the frame-0 pose (lib/slope3d.js)
    c.slam = c.crash + 0.58;
    c.dropCut = c.slam + 0.12;
    c.pHit = c.dropCut + 0.14;
    c.pHit2 = c.pHit + 0.2;
    c.still = c.pHit2 + 0.3;                         // the phone lying face-up in the snow, the screen cracked (crash + 1.34)
    c.lastTing = c.still + 0.2;
    c.buzzes = [c.ting1, c.ting2, c.ting3, ...c.storm, c.lastTing];
    c.buzzLen = c.buzzes.map(() => 0.3);
    // the turn: grey + silence, "Ne dozvoli da ti / se ovo desi." then the logo draws on "Koristi", "Chairo" on "Čero"
    c.freeze = Math.max(c.lastTing + 0.1, L.s("v05") + 0.2);   // v3: a brief cracked-phone hold
    c.cap1 = c.freeze + 0.02;
    c.cap2 = L.w("v05", "se ovo") - 0.05;
    c.brandIn = L.w("v05", "Koristi") - 0.12;
    c.wordIn = L.w("v05", "Čero") - 0.08;
    // 7. the client's phone, the Chairo APP: Kod koga ćeš? → Kenan → Nastavi → (Fade + brada) Nastavi → Pet 4. + 17:30 → Zakaži → Zakazano
    c.color = Math.max(c.wordIn + 0.4, L.e("v05") + 0.02);   // v3: straight to the app once "Čero" lands
    c.hush = [c.crash, c.color];
    c.calm = c.color;
    c.aBarber = Math.max(c.color + 0.72, L.w("v06", "Klijenti"));
    c.aN1 = c.aBarber + 0.32;
    c.aUs = c.aN1 + 0.1;
    c.aN2 = c.aUs + 0.5;
    c.aVr = c.aN2 + 0.1;
    c.aDay = Math.max(c.aVr + 0.3, L.w("v06", "termin") - 0.1);
    c.aTime = c.aDay + 0.45;
    c.roll = 0.5;
    c.aZakazi = c.aTime + c.roll + 0.2;
    c.aDone = c.aZakazi + 0.12;
    c.aCheck = c.aDone + 0.18;
    c.aStripe = c.aCheck + 0.25;
    c.taps = [c.aBarber, c.aN1, c.aN2, c.aZakazi];
    c.swipes = [c.aDay, c.aTime];
    // 8. the barber's phone: Raspored fills, silent bell
    c.s8 = Math.max(L.s("v07") - 0.25, c.aStripe + 0.9);
    c.up = c.s8;
    c.upD = 0.55;
    c.landed = c.up + c.upD;
    c.silent = c.landed + 0.02;
    c.lands = [];
    {
      const t0 = Math.max(c.landed + 0.12, L.w("v07", "sjedne") - 0.05);
      const step = Math.max(0.3, Math.min(0.48, (L.w("v07", "poruke") - t0) / 4));
      for (let k = 0; k < 5; k++) c.lands.push(t0 + k * step);
    }
    c.mirza = c.lands[0];                            // v4: the first to land ("sjedne") = Mirza's 17:30, highlighted
    c.stripe = c.lands[4] + 0.35;
    // 9. the replay: the same recording, REC from 00:00, a clean run; v4: Mirza's push (one quiet banner), the SAME jump landed
    //    cleanly, then the hockey stop + a braking spray at the lens
    c.replay = L.s("v08") - 0.4;
    c.drawn = c.replay;                              // the music's accent: the full groove is back
    c.rpBan = c.replay + 0.5;                        // the Chairo push "Novi termin · Mirza: Fade + brada, pet 4.12. u 17:30"
    c.rpBanOut = c.rpBan + 1.6;
    c.rpJump = c.replay + 1.25;                      // the replay jump: the wedge rpJump − 0.2 → rpJump, 0.9 s of air
    // the end card + CTA (v4: ~4 s; every line appears and stays; the last 0.35 s dissolves into frame 0 → a seamless loop)
    c.endIn = L.s("v09") + 0.25;
    c.brake = c.endIn - 1.05;
    c.spray = c.endIn - 0.55;
    c.brand = c.endIn;
    c.logoDraw = c.endIn + 0.05;
    c.endWord = c.endIn + 0.25;
    c.ctaL0 = c.endIn + 0.38;
    c.pill = Math.min(c.ctaL0 + 0.15, L.w("v09", "odmor") - 0.35);
    c.keys = [];
    { const k0 = Math.max(c.pill + 0.3, L.w("v09", "odmor") - 0.05); for (let i = 0; i < Z.endCard.dmWord.length; i++) c.keys.push(k0 + i * 0.075); }
    c.send = c.keys[c.keys.length - 1] + 0.25;
    c.ctaL1 = Math.max(c.send + 0.22, L.w("v09", "šaljem") - 0.05);
    c.endUrl = Math.max(c.ctaL1 + 0.4, L.w("v09", "link") - 0.05);
    Z.endSeconds = L.e("v09") + 0.4 - c.endIn;
    c.filmEnd = c.endIn + Z.endSeconds;
    c.loop0 = c.filmEnd - 0.35;                      // the end card dissolves into the cold-open frame (= frame 0)
    c.whips = [c.color, c.s8, c.replay];

    // ---- v2: no carving anywhere (the run and the replay are straight); no carve sfx ----
    c.turns = [];
    // the speed (m/s) and the wind level (0..1), sampled every 0.1 s
    const ease = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
    const vAt = (t) => {
      if (t < c.crash) {
        if (t < c.push) return 0;
        let v = 12.5;                                            // already at speed on frame 0
        v += 1.5 * ease((t - c.ting1) / 1.5);
        v += 2.0 * ease((t - c.storm0) / (c.cross - c.storm0));
        v += 6.0 * ease((t - c.cross) / (c.crash - c.cross));   // the forest: faster and faster
        return v;
      }
      if (t < c.crash + 0.95) return 0;
      if (t >= c.s8 && t < c.replay) return 2.2;                     // scene 8 background: a slow glide
      if (t >= c.replay && t < c.endIn) return (6 + 8 * ease((t - c.replay) / 1.1)) * (1 - ease((t - c.brake) / (c.endIn - 0.12 - c.brake)));
      return 0;
    };
    c.spdV = []; c.windV = [];
    for (let t = 0; t < c.filmEnd + 0.5; t += 0.1) {
      const v = vAt(t);
      c.spdV.push(Math.round(v * 100) / 100);
      const still = (t >= c.still && t < c.color) || t < c.run0 ? 0.3 : 0;
      const s8 = t >= c.s8 && t < c.replay ? 0.25 : 0;
      c.windV.push(Math.round(Math.max(still, s8, (t < c.run0 ? 0 : Math.min(1, 0.12 + v / 17))) * (t >= c.color && t < c.s8 ? 0 : 1) * (t >= c.endIn ? 0 : 1) * 100) / 100);
    }
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file)]
     v2: EVERY effect −6 dB (×0.5) so the voice and the music lead; the crash still lands but is never harsh. */
  sfx: [
    // v4 cold open: the "medooo" tail of the meme (meme-short.wav 4.95–5.70, cut to assets/sfx/meme-medo-tail.wav) on frame 0,
    // at the meme's own level (×1.1 makes up the fx stem's 0.9); the VHS rewind = the reversed whoosh, soft
    // v6: "…medo je tamo, medooo!" (meme-offroad.wav 9.50–11.45 = the original clip 25.45–27.40, cut in the −36 dB gap before
    // "medo"; 15 ms in / 150 ms out) → assets/sfx/meme-medo-open.wav
    ["open0", "meme-medo-open.wav", 0.0, 1.1, 0.0],
    ["run0", "shutter.wav", -1 / 30, 0.32, 0.004],       // v13: the white flash = a camera shutter click (tools/make-shutter.py); no rewind whoosh
    // [.., maxDur]: v6 the ringtone (tools/make-ringtone.mjs: marimba + vibration, 2 rings) stops at the swipe (cross − call = 1.7 s).
    // The ONE exception to "SFX quieter": it must be HEARD (the music ducks −12 dB under it: cues.ring).
    // v7: ringtone-v7.wav (6 rings, 1.0 s apart) until the swipe; 0.16 (v6 0.34) so the voice (v02–v04, said over it) stays clearly above
    // v8: 0.13 (v7 0.16): the real voice (Sara) needs the ringtone a little lower to stay ≥ 8 LU over it on v03 / v04
    ["call", "ringtone-v7.wav", 0.0, 0.13, 0.0, "cross"],
    ["cross", "whoosh-short.mp3", 0.0, 0.15, 0.0],        // the swipe: he looks up, off the piste
    // v6: the crash = ONE impact (this thud + one soft snow puff in tools/build.mjs); no bass hit, no tumble whoosh, no second thud,
    // no branch-snap burst, no extra crunches, no hit on the freeze
    ["crash", "thud.wav", 0.0, 0.45, 0.0],
    // v9: the phone landing: ONE soft thump as the lens slams into the snow + a tiny crack tick as the screen cracks (outside shot)
    ["slam", "thud.wav", 0.0, 0.16, 0.0],
    ["pHit", "tick.wav", 0.0, 0.06, 0.0],
    ["brandIn", "whoosh-short.mp3", 0.0, 0.11, 0.0],     // the logo draws
    ["color", "sparkle.mp3", 0.0, 0.13, 0.0],            // the colour comes back
    ["aCheck", "chime.mp3", 0.0, 0.21, 0.416],           // "Zakazano"
    ["landed", "flip-a.mp3", -0.4, 0.06, 0.05],          // the barber's phone turning to face us
    ["stripe", "chime.mp3", 0.0, 0.15, 0.416],           // the full day
    ["spray", "whoosh-rev.wav", -0.2, 0.1, 0.0],         // the braking spray
    ["rpBan", "ting.wav", 0.0, 0.085, 0.0],              // v4: Mirza's push in the replay: ONE soft ting (half the run's tings)
  ],
  ambience: [],
  sfxLists: [
    ["whips", "whoosh-short.mp3", 0.14, 0.0],            // every whip-pan
    ["taps", "click-soft.mp3", 0.25, 0.0],               // the app taps
    ["taps", "haptic.wav", 0.17, 0.0],
    ["swipes", "tick.wav", 0.12, 0.0],                   // the day / time drums roll
    ["lands", "pop.mp3", 0.11, 0.0],                     // each booking lands in Raspored
    ["keys", "key-press.mp3", 0.15, 0.0],                // the DM word typed on the end card
  ],
  // every *ting* (three single ones, the storm, the lonely last one)
  buzzSfx: { msg: ["ting.wav", 0.17], call: ["ting.wav", 0.17], ping: null },
  // per ting: the three single ones clear, the storm under the voice ("Pogledaš samo na sekundu…"), the lonely last one clear
  buzzGain: [1, 1, 1, 1.1],
  // synthesized snow sounds (tools/build.mjs): the crash crunch (+ the branches snapping), the braking spray (no carving in v2)
  // v6: crunch = the ONE soft snow puff layered on the crash thud (×0.5 in build.mjs); no snap burst, no second/third crunch
  // v14: land = the phone dropping into the snow on the outside shot (pHit, + ×0.4 on the bounce)
  snowSfx: { carve: 0.07, crunch: 0.25, brake: 0.14, land: 0.2 },
  // synthesized Christmas in the music (tools/build.mjs): sleigh bells on the groove, a bell melody over the chords
  xmas: { jingle: 0.55, bells: 0.5 },

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  // the banners: [0], [1], [2] one at a time, then the storm; the last one lands on the cracked screen. kind msg | call
  cards: [
    { kind: "msg", who: "Mirza", text: "Imaš li slobodno sutra?" },
    { kind: "msg", who: "Amar", text: "Brate, može danas u 5?" },
    { kind: "msg", who: "Senad", text: "Jel radiš subotom?" },
    { kind: "msg", who: "Edin", text: "Koliko je brada?" },
    { kind: "call", who: "Tarik", text: "3 propuštena poziva" },
    { kind: "msg", who: "Dino", text: "Možeš li me ubaciti danas?" },
    { kind: "msg", who: "Faruk", text: "Imaš li termin za fade?" },
    { kind: "msg", who: "Haris", text: "Javi se kad vidiš" },
    { kind: "msg", who: "Emir", text: "Brate??" },
    { kind: "call", who: "Adnan", text: "Propušteni poziv" },
    { kind: "msg", who: "Nedim", text: "Ima li mjesta pred Novu?" },
    { kind: "msg", who: "Mirza", text: "Halo?" },
    { kind: "msg", who: "Amar", text: "Jesi li vidio poruku?" },
    { kind: "msg", who: "Mirza", text: "Jesi li tu?" },
  ],
  /* the client's phone: the Chairo APP booking (screens from dizajn.html via kako-radi/lib/dz.js → lib/dzapp.js; app truth:
     Zakazano shows the service, the price in KM, Dan / Vrijeme / Plaćanje "U salonu", Gdje, "Dodaj u kalendar", "Gotovo").
     "Danas" = srijeda, 2. decembar 2026; the booking = petak, 4. decembar u 17:30 (Raspored in scene 8 shows that day). */
  app: { clock: "19:42", date: "Ponedjeljak, 30. novembar",
    days: ["Danas", "Sutra", "Pet 4.", "Sub 5.", "Pon 7."], pickDay: 2,
    times: ["15:30", "16:30", "17:30", "18:00", "18:30"], pickTime: 2,
    services: [["Fade", "15 KM", "30 min"], ["Fade + brada", "20 KM", "45 min"], ["Skin fade"], ["Klasično"], ["Makaze"]], pickService: 1,
    bookDate: "Petak, 4. decembar",
    // Raspored (scene 8): the booked day + its week strip (no Sunday, as in the app board)
    raspDate: "Petak, 4. decembar", raspStrip: [["Pon", "30"], ["Uto", "1"], ["Sri", "2"], ["Čet", "3"], ["Pet", "4"], ["Sub", "5"]], raspPick: 4 },
  /* v4: the replay's one banner = the REAL Chairo push to the barber for a new booking (bsaas-app supabase/functions/send-push/copy.ts,
     locale bs, category staff_bookings, type booking_created: title "Novi termin", body `${client}: ${service}, ${when}` with
     when = "<weekday> <d>.<m>. u <H:MM>" → Mirza / Fade + brada / Friday 4 Dec 2026 17:30) */
  replayPush: { title: "Novi termin", body: "Mirza: Fade + brada, pet 4.12. u 17:30" },
  /* v10: TikTok + Instagram Reels UI safe zones (1080×1920; tools/safezone.mjs draws them on render stills): TOP y 0–200, RIGHT x 900–1080
     × y 650–1600, BOTTOM y 1520–1920, text ≥ 60 px from the left. Everything the viewer must read sits outside them:
     callTop  the incoming-call card's top (v9: 40, under the apps' top bar) · stackY the message stack (newest, then the 2 behind;
              v9: 280 / 296 / 312) — the stack ends at y ≤ 642, so its right end (x 1020) stays above the RIGHT column
     pushY    the replay's Chairo push (v9: 196) · phone [y, scale] of the two app phones while they float (v9: [0 → −14, 1.95 → 1.98]):
              the key rows (Kenan, the drums, Zakaži, Zakazano, Raspored + Mirza's 17:30) then lie in x 210–870, y 205–1495
     phoneIn  the phones' entry pose [y, scale] (v9: rig7 560 / 1.82, rig8 620 / 1.8) · dmW the end card's DM box width (v9: 840 → x 960) */
  safe: { callTop: 220, stackY: [460, 476, 492], pushY: 232, phone: { y: [-130, -142], scale: [1.74, 1.765] }, phoneIn: { rig7: [430, 1.62], rig8: [490, 1.6] }, dmW: 700 },
  endCard: { word: "Chairo", lines: ["Pošalji mi u DM:", "Šaljem ti besplatan link."], dmWord: "ODMOR", dmPlaceholder: "Poruka…", url: "chairo.app", drawDuration: 0.5, drawStagger: 0.04 },
};

/* ---------- v10: TWO CUTS of the same film ----------  window.Z.variant = "brzo" | "normalno" (then npm run build → render → final)
   normalno = v9: Sara at tempo 1.0, head/tail 0.04 / 0.05 s, the v9 gaps                → video/Skijanje Roblox v10.mp4
   brzo     = Sara ×1.1 (atempo, pitch kept), takes trimmed tight (head/tail 0.025 s), the smallest natural gaps: the hook
              v01→v04 almost back-to-back, the meme right after "fokus", v05 on the settled phone, tighter app / replay gaps
                                                                                       → video/Skijanje Roblox v10 brzo.mp4
   Word times scale with the tempo (tools/build.mjs divides every word time by voice.tempo), so every cue still lands on its word.
   Nothing is ever cut INSIDE a take: only the silence before / after each take and the gaps between them change.
   v05's gap is computed: it starts v05Lead after the phone settles (still = e(v04) + crossAfter + memeAfter + crashAt + 1.34). */
window.Z.variant = "normalno";
(function (Z) {
  const VARIANTS = {
    normalno: { tempo: 1.0, head: 0.04, tail: 0.05, crossAfter: 0.08, memeAfter: 0.1, v05Lead: 0.08,
      gaps: { v01: 2.20, v02: 0.27, v03: 0.12, v04: 0.12, v06: 0.75, v07: 1.45, v08: 0.55, v09: 1.55 } },
    brzo: { tempo: 1.1, head: 0.025, tail: 0.025, crossAfter: 0.02, memeAfter: 0.05, v05Lead: 0.0,
      gaps: { v01: 2.17, v02: 0.10, v03: 0.03, v04: 0.03, v06: 0.40, v07: 1.32, v08: 0.55, v09: 0.90 } },
  };
  const V = VARIANTS[Z.variant];
  if (!V) throw new Error(`config.js: unknown variant "${Z.variant}" (brzo | normalno)`);
  Object.assign(Z.voice, { tempo: V.tempo, head: V.head, tail: V.tail });
  const STILL_AFTER_CRASH = 0.58 + 0.12 + 0.14 + 0.2 + 0.3;   // slam → dropCut → pHit → pHit2 → still (cues below)
  const gaps = { ...V.gaps, v05: V.crossAfter + V.memeAfter + Z.meme.crashAt + STILL_AFTER_CRASH + V.v05Lead };
  for (const l of Z.vo) if (gaps[l.id] != null) l.gap = Math.round(gaps[l.id] * 1000) / 1000;
  Z.cut = V;
})(window.Z);
