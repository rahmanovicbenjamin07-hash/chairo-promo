/* Chairo — "Komentar FRIZER" (#4, 2026-11-27): a comment-bait ad. "Zamisli…" → every feature of the app →
   "ne moraš zamišljati, Chairo već postoji" → "Napiši u komentar riječ FRIZER". Only phones and objects, no people.

     node tools/build.mjs      (writes timing.js + assets/audio/mix.wav)

   Voice (v3, 2026-11-28): the user's own phone recording (snimak/naracija.m4a, from Downloads/74260_1.m4a),
   pauses shortened with tools/tighten.mjs → snimak/naracija-tight.wav, turned into ElevenLabs "Will" with
   tools/voice-change.mjs (stability 0.4, same voice as Stalni termin v6), polished with ffmpeg (EQ + compressor)
   → snimak/naracija-will.wav; word timing from tools/transcribe.mjs → snimak/naracija-will.json.
   The film keeps the recording's rhythm: each line's rec: [from, to] is its window in the recording, and its
   say is what was actually said (word for word — the build checks the word count).

   In vo[].say a "|" splits the subtitle into chunks (not spoken). noCap = no subtitle box (the app scenes carry
   their own titles at the top of the frame). */
window.Z = {
  voice: { provider: "recording", file: "snimak/naracija-will.wav", words: "snimak/naracija-will.json" },

  vo: [
    // 1. a fast flight through a 3D salon → the phone on the counter lights up and lifts off
    { id: "v01", rec: [0, 3.6], say: "Zamisli da tvoj salon | ima aplikaciju | koja radi umjesto tebe." },
    // 2. night: the client books alone
    { id: "v02", rec: [3.6, 8.6], say: "Klijent sam zakaže u tri koraka: odabere frizera, odabere uslugu i vrijeme,", noCap: true },
    { id: "v03", rec: [8.6, 10.4], say: "pa makar bilo i pola noći.", noCap: true },
    // 3. morning: Danas
    { id: "v04", rec: [10.4, 13.7], say: "Ti ujutro otvoriš telefon i vidiš cijeli radni dan.", noCap: true },
    // 4. moving an appointment: the card lifts out and turns over to the client's side
    { id: "v05", rec: [13.7, 16.1], say: "Treba pomjeriti termin? Nema problema.", noCap: true },
    { id: "v06", rec: [16.1, 19.1], say: "Predloži novo vrijeme, klijent ga prihvati jednim klikom.", noCap: true },
    // 5. a regular appointment: a ring of Fridays around the phone
    { id: "v07", rec: [19.1, 20.2], say: "Stalni klijenti?", noCap: true },
    { id: "v08", rec: [20.2, 22.9], say: "Napraviš mu stalni termin i sam se ponavlja.", noCap: true },
    // 6. reminders: three phones, one push each
    { id: "v09", rec: [22.9, 25.2], say: "Prije svakog termina dobiju podsjetnik,", noCap: true },
    // 7. evening: Zarada, bars rising out of the screen
    { id: "v10", rec: [25.2, 27.5], say: "a navečer vidiš koliko si zaradio,", noCap: true },
    // 8. on paper: what's gone
    { id: "v11", rec: [27.5, 29.8], say: "Bez poruke, | poziva, | pa čak i sveske." },
    // 9. the reveal
    { id: "v12", rec: [29.8, 31.4], say: "E, pa ne moraš zamišljati.", noCap: true },
    { id: "v13", rec: [31.4, 32.6], say: "Chairo već postoji.", noCap: true },
    // 10. the call to action
    { id: "v14", rec: [32.6, 33.6], say: "Hoćeš je besplatno?", noCap: true },
    { id: "v15", rec: [33.6, 37], say: "Napiši u komentar riječ FRIZER i ja ću ti se javiti.", noCap: true },
  ],
  maxLength: 46,
  endHold: 2.8, // FRIZER stays up after the last word
  endSeconds: 0,
  music: false, // voice + sound effects only (user, 2026-11-26)

  cues: (L) => {
    const c = {};
    // 1. the salon: fly in, arrive at the counter, the screen wakes, the phone lifts off
    c.flyEnd = L.w("v01", "ima") - 0.05;
    c.appOn = L.w("v01", "aplikaciju");
    c.up = L.w("v01", "koja") - 0.1;
    c.real = Math.max(L.s("v02") - 0.2, c.up + 1.0); // the phone is in its start pose; night spreads out of it
    // 2. night, client books
    c.cam2 = c.real + 0.35;
    c.b1 = Math.max(L.w("v02", "frizera") - 0.1, c.cam2 + 0.6);
    c.b2 = Math.max(L.w("v02", "uslugu"), c.b1 + 0.45);
    c.b3 = Math.max(L.w("v02", "vrijeme"), c.b2 + 0.45);
    c.steps = c.b3 + 0.45;
    c.slam = c.steps + 0.5;
    c.booked = c.slam + 0.3;
    c.midnight = Math.max(L.w("v03", "pola") - 0.15, c.booked + 0.1);
    // 3. morning
    c.morning = Math.max(L.s("v04") - 0.3, c.midnight + 0.85);
    c.danasOn = Math.max(L.w("v04", "otvoriš"), c.morning + 0.6);
    c.wave = Math.max(L.w("v04", "cijeli"), c.danasOn + 0.7);
    // 4. move an appointment
    c.lift = L.s("v05") + 0.05;
    c.newTime = Math.max(L.w("v06", "novo") - 0.05, c.lift + 0.7);
    c.flipC = Math.max(L.w("v06", "klijent") - 0.1, c.newTime + 0.55);
    c.accept = Math.max(L.w("v06", "klikom"), c.flipC + 0.6);
    c.flipBack = c.accept + 0.35;
    c.drop = c.flipBack + 0.35;
    // 5. a regular appointment
    c.stalniIn = Math.max(L.s("v07") - 0.35, c.drop + 0.35);
    c.chip2 = Math.max(L.w("v08", "stalni"), c.stalniIn + 0.8);
    c.ring = Math.max(L.w("v08", "ponavlja") - 0.3, c.chip2 + 0.35);
    // 6. reminders
    c.remIn = L.s("v09") - 0.35;
    c.notif = Math.max(L.w("v09", "termina"), c.remIn + 0.75);
    // 7. evening
    c.eveIn = Math.max(L.s("v10") - 0.35, c.notif + 0.9);
    c.bars = Math.max(L.w("v10", "koliko") - 0.15, c.eveIn + 0.6);
    // 8. paper: what's gone — one object per noun in v11, each lands as its word starts
    // and is crossed out before the next one drops in
    c.page = L.s("v11") - 0.4;
    c.gone = []; c.slash = [];
    ["poruke", "poziva", "sveske"].forEach((w, i) => {
      const g = Math.max(L.w("v11", w) - 0.25, i ? c.slash[i - 1] + 0.6 : 0);
      c.gone.push(g); c.slash.push(Math.max(L.w("v11", w) + 0.08, g + 0.3));
    });
    // 9. reveal: the real phone spins in off the paper (no sketch any more — the narration is quicker now)
    c.rise = Math.max(L.w("v12", "zamišljati") - 0.15, c.slash[2] + 0.5);
    c.brand = Math.max(L.w("v13", "Chairo") - 0.1, c.rise + 1.0);
    // 10. call to action
    c.cta = Math.max(L.s("v14") - 0.4, c.brand + 0.9);
    c.free = L.w("v14", "besplatno") - 0.05;
    c.pill = L.s("v15") - 0.25;
    c.type = L.w("v15", "FRIZER") - 0.05;
    c.keys = [0, 1, 2, 3, 4, 5].map((i) => c.type + i * 0.085);
    c.post = c.keys[5] + 0.35;
    c.final = c.post + 0.45;
    return c;
  },

  /* sound effects: [cue name or seconds, file, offset (s, added to the cue), volume, peak (s into the file)] */
  sfx: [
    ["real", "whoosh-short.mp3", 0.1, 0.45, 0.162], ["real", "sparkle.mp3", 0.15, 0.25, 0.1],
    ["b1", "click-soft.mp3", 0, 0.7, 0.073], ["b1", "pop.mp3", 0.12, 0.3, 0.12],
    ["b2", "click-soft.mp3", 0, 0.7, 0.073], ["b2", "pop.mp3", 0.12, 0.3, 0.12],
    ["b3", "click-soft.mp3", 0, 0.7, 0.073], ["b3", "pop.mp3", 0.12, 0.3, 0.12],
    ["slam", "whoosh-short.mp3", -0.05, 0.35, 0.162], ["booked", "chime.mp3", 0, 0.4, 0.05], ["booked", "haptic.wav", 0, 0.5, 0],
    ["morning", "whoosh-short.mp3", 0.15, 0.35, 0.162], ["danasOn", "haptic.wav", 0, 0.4, 0],
    ["lift", "whoosh-short.mp3", 0.05, 0.3, 0.162],
    ["flipC", "whoosh-short.mp3", 0.05, 0.4, 0.162],
    ["accept", "click-soft.mp3", 0, 0.7, 0.073], ["accept", "haptic.wav", 0, 0.5, 0], ["accept", "chime.mp3", 0.3, 0.4, 0.05],
    ["drop", "pop.mp3", 0.3, 0.3, 0.12],
    ["stalniIn", "whoosh-short.mp3", 0.1, 0.35, 0.162],
    ["chip2", "click-soft.mp3", 0, 0.7, 0.073], ["chip2", "haptic.wav", 0, 0.5, 0],
    ["ring", "whoosh-short.mp3", 0.1, 0.35, 0.162], ["ring", "sparkle.mp3", 0.4, 0.2, 0.1],
    ["remIn", "whoosh-short.mp3", 0.1, 0.35, 0.162],
    ["notif", "notification.mp3", 0, 0.38, 0.229], ["notif", "notification.mp3", 0.14, 0.26, 0.229], ["notif", "notification.mp3", 0.28, 0.2, 0.229],
    ["eveIn", "whoosh-short.mp3", 0.1, 0.35, 0.162],
    ["page", "whoosh-short.mp3", 0.15, 0.5, 0.162],
    ["rise", "whoosh-short.mp3", 0.2, 0.5, 0.162], ["rise", "impact-bass-1.mp3", 1.1, 0.35, 0.073],
    ["brand", "sparkle.mp3", 0.1, 0.3, 0.1],
    ["cta", "whoosh-short.mp3", 0.1, 0.35, 0.162],
    ["pill", "pop.mp3", 0.1, 0.3, 0.12],
    ["post", "click-soft.mp3", 0, 0.7, 0.073], ["post", "haptic.wav", 0, 0.5, 0], ["post", "chime.mp3", 0.12, 0.35, 0.05],
    ["final", "impact-bass-1.mp3", 0.05, 0.3, 0.073],
  ],
  keyVolume: 0.3,
  tickVolume: 0.22,
};
