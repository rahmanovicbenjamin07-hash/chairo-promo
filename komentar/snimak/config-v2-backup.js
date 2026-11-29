/* Chairo — "Komentar FRIZER" (#4, 2026-11-27): a comment-bait ad. "Zamisli…" → every feature of the app →
   "ne moraš zamišljati, zove se Chairo" → "Napiši FRIZER u komentar". Only phones and objects, no people.

     node tools/build.mjs      (speaks new/changed lines, writes timing.js + assets/audio/mix.wav)

   Voice: a free stand-in (Microsoft edge-tts "Goran", Bosnian male) — NO ElevenLabs on this one.
   Later the user records the narration; then switch voice to { provider: "recording", file, words }
   and give every line rec: [from, to] (see ../stalni/config.js), timed with a local speech-to-text.

   In vo[].say a "|" splits the subtitle into chunks (not spoken). cap = subtitle text when it differs
   from what is said ("Čero" is said, "Chairo" is written). noCap = no subtitle box (the app scenes carry
   their own titles at the top of the frame). */
window.Z = {
  voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+6%" },

  vo: [
    // 1. the idea: a pencil sketch of a phone
    { id: "v01", gap: 0.35, say: "Zamisli da tvoj salon | ima aplikaciju | koja radi umjesto tebe." },
    // 2. the sketch becomes real: the client books alone, at midnight
    { id: "v02", gap: 0.4, say: "Klijent sam zakaže: frizer, usluga, vrijeme.", noCap: true },
    { id: "v03", gap: 0.15, say: "Tri koraka — pa makar bilo i ponoć.", noCap: true },
    // 3. morning: Danas
    { id: "v04", gap: 0.45, say: "Ti ujutro otvoriš telefon i vidiš cijeli dan.", noCap: true },
    // 4. moving an appointment: the card lifts out and turns over to the client's side
    { id: "v05", gap: 0.45, say: "Treba pomjeriti termin?", noCap: true },
    { id: "v06", gap: 0.15, say: "Predložiš novo vrijeme, klijent prihvati jednim dodirom.", noCap: true },
    // 5. a regular appointment: a ring of Fridays around the phone
    { id: "v07", gap: 0.5, say: "Stalni klijent?", noCap: true },
    { id: "v08", gap: 0.15, say: "Napraviš mu stalni termin, i sam se ponavlja.", noCap: true },
    // 6. reminders: three phones, one push each
    { id: "v09", gap: 0.45, say: "Prije termina, svako dobije podsjetnik.", noCap: true },
    // 7. evening: Zarada, bars rising out of the screen
    { id: "v10", gap: 0.45, say: "A navečer vidiš koliko si zaradio.", noCap: true },
    // 8. back on paper: what's gone
    { id: "v11", gap: 0.5, say: "Bez poruka, | poziva, | pa čak i sveske." },
    // 9. the reveal
    { id: "v12", gap: 0.5, say: "E pa — ne moraš zamišljati.", noCap: true },
    { id: "v13", gap: 0.2, say: "Zove se Čero.", noCap: true },
    // 10. the call to action
    { id: "v14", gap: 0.55, say: "Hoćeš je besplatno za svoj salon?", noCap: true },
    { id: "v15", gap: 0.2, say: "Napiši frizer u komentar.", noCap: true },
  ],
  maxLength: 46,
  endHold: 2.6, // FRIZER stays up after the last word
  endSeconds: 0,
  music: false, // voice + sound effects only (user, 2026-11-26)

  cues: (L) => {
    const c = {};
    // 1. pencil sketch
    c.sketch = 0.45;
    c.scribble = Math.min(L.w("v01", "aplikaciju"), c.sketch + 1.5);
    // 2. sketch → real, night, client books
    c.real = L.s("v02") - 0.35;
    c.cam2 = c.real + 0.35;
    c.b1 = Math.max(L.w("v02", "frizer"), c.cam2 + 0.6);
    c.b2 = Math.max(L.w("v02", "usluga"), c.b1 + 0.45);
    c.b3 = Math.max(L.w("v02", "vrijeme"), c.b2 + 0.45);
    c.steps = L.w("v03", "Tri") - 0.05;
    c.slam = Math.max(L.w("v03", "koraka") + 0.3, c.steps + 0.55);
    c.booked = c.slam + 0.3;
    c.midnight = L.w("v03", "ponoć") - 0.15;
    // 3. morning
    c.morning = L.s("v04") - 0.4;
    c.danasOn = Math.max(L.w("v04", "otvoriš"), c.morning + 0.6);
    c.wave = Math.max(L.w("v04", "cijeli"), c.danasOn + 0.7);
    // 4. move an appointment
    c.lift = L.s("v05") + 0.05;
    c.newTime = Math.max(L.w("v06", "novo") - 0.05, c.lift + 0.7);
    c.flipC = Math.max(L.w("v06", "klijent") - 0.1, c.newTime + 0.55);
    c.accept = Math.max(L.w("v06", "dodirom"), c.flipC + 0.6);
    c.flipBack = c.accept + 0.35;
    c.drop = c.flipBack + 0.35;
    // 5. a regular appointment
    c.stalniIn = Math.max(L.s("v07") - 0.35, c.drop + 0.35);
    c.chip2 = Math.max(L.w("v08", "stalni"), c.stalniIn + 0.8);
    c.ring = Math.max(L.w("v08", "ponavlja") - 0.3, c.chip2 + 0.35);
    // 6. reminders
    c.remIn = L.s("v09") - 0.35;
    c.notif = Math.max(L.w("v09", "podsjetnik") - 0.15, c.remIn + 0.75);
    // 7. evening
    c.eveIn = L.s("v10") - 0.35;
    c.bars = Math.max(L.w("v10", "koliko") - 0.15, c.eveIn + 0.6);
    // 8. paper: what's gone — one object per noun in v11 ("Bez poruka, poziva, pa čak i sveske."),
    // each lands as its word starts and is crossed out before the next one drops in
    c.page = L.s("v11") - 0.4;
    c.gone = []; c.slash = [];
    ["poruka", "poziva", "sveske"].forEach((w, i) => {
      const g = Math.max(L.w("v11", w) - 0.25, i ? c.slash[i - 1] + 0.75 : 0);
      c.gone.push(g); c.slash.push(Math.max(L.w("v11", w) + 0.12, g + 0.3));
    });
    // 9. reveal
    c.sketch2 = L.s("v12") - 0.25;
    c.rise = Math.max(L.w("v12", "zamišljati") - 0.15, c.sketch2 + 0.7);
    c.brand = Math.max(L.w("v13", "Čero") - 0.1, c.rise + 1.25);
    // 10. call to action
    c.cta = L.s("v14") - 0.4;
    c.free = L.w("v14", "besplatno") - 0.05;
    c.pill = L.s("v15") - 0.25;
    c.type = L.w("v15", "frizer") - 0.05;
    c.keys = [0, 1, 2, 3, 4, 5].map((i) => c.type + i * 0.085);
    c.post = Math.max(L.e("v15") - 0.1, c.keys[5] + 0.3);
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
