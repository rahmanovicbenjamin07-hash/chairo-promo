/* Chairo — "Kosa raste", hard-cut cut, slowed down. Every time is a beat on one grid:
   100 BPM → one beat = 0.6 s = 18 frames at 30 fps; a bar = 4 beats = 2.4 s.
   Four stages, each held long enough to read: Dan 1 → (time-lapse) Dan 21 → (bird) Dan 40 → the fix.
   The picture (index.html + compositions/) and the music (tools/build.mjs)
   both read this file. After changing any beat:  node tools/build.mjs */
window.KOSA = {
  bpm: 100,
  beats: 44, // → 26.4 s

  colors: { ink: "#141414", cream: "#F2EFE6" },

  /* the counter: [beat, day]; between two keys it rolls (a time-lapse), on a key it holds */
  days: [[0, 1], [4, 1], [7.5, 21], [16, 21], [19.5, 40], [32, 40], [32.02, 1]],
  /* hair and beard grow with the counter; the ground flips only on the milestones */
  grounds: [[0, "cream"], [7.5, "ink"], [19.5, "cream"], [32, "ink"]],

  /* shots: [beat, framing, (optional) framing to zoom into across the shot]; a hard cut on each key.
     W wide bust · M medium · F his face, caption-safe · T<y> the top of the head, centred on y (viewBox units) */
  shots: [
    [0, "W"],             // Dan 1, fresh
    [4, "W", "M"],        // the time-lapse: a slow push while it all grows
    [8, "F", "F2"],       // Dan 21: slow zoom into the mess (hair, beard)
    [12, "M"],            // mama
    [16, "W"],            // the second roll; the bird glides in
    [20, "T6"],           // it lands, builds a nest, chicks
    [24, "W"],            // pull back: the whole state of him
    [32, "W"],            // the drop: fresh again
    [34, "T6"],           // the bird glares, lets go of the nest, leaves
  ],

  /* his face over time: [beat, state] (happy · up · annoyed · upBird · deadpan · grin · watch) */
  faces: [[0, "happy"], [5.5, "up"], [11, "annoyed"], [16.5, "upBird"], [21, "deadpan"], [32, "grin"], [34.5, "watch"]],
  blinks: [2.5, 9.2, 15.2, 23.5, 27.2, 33.6],

  captions: [
    { at: 0.5, to: 4, lines: ["SVJEŽ FADE."] },
    { at: 8.5, to: 11, lines: ["ZARASLO SE?"] },
    { at: 21.5, to: 26, lines: ["KIRIJU NE PLAĆAJU."], size: 84 },
    { at: 32.5, to: 35.95, lines: ["SVJEŽ FADE.", "OPET."] },
  ],

  mama: { at: 11, out: 15.5, text: ["Daj se", "ošišaj."], who: "mama" },
  bird: { flyIn: 16.5, land: 19.5, nest: 20.25, babies: [21, 21.25, 21.5], grab: 32.5, leave: 34, gone: 36, drop: 1.3 /* s for the empty nest to fall out */ },

  push: { at: 25, app: "Chairo", when: "sada", title: "Vrijeme je za fade?", body: "Opet isto: Fade · Kenan · pet 17:30" },
  tap: 28,
  phoneOut: 31.5,
  snap: 32,      // the drop
  end: 36,       // hard cut to the end card
  squawk: 43,    // the bird gets the last word; the track ends on it

  booking: {
    appFont: "Plus Jakarta Sans",
    barbers: [{ name: "Kenan", look: "kenan" }],
    barberPick: 0,
    days: [{ phrase: ["u ", "petak"] }],
    dayPick: 0,
    timesPick: ["17:30"],
    timePick: 0,
    done: {
      label: "Zakazano",
      seeYou: "Vidimo se",
      service: "Fade · 30 min",
      price: "15 KM",
      rows: [["Dan", "Petak, 20. novembar"], ["Vrijeme", "17:30 – 18:00"], ["Plaćanje", "U salonu"]],
      whereLabel: "Gdje",
      where: "Ferhadija 12",
      directions: "Upute",
      calendar: "Dodaj u kalendar",
      button: "Gotovo",
    },
  },

  endCard: {
    word: "Chairo", lines: ["Kosa raste.", "Termin je jedan dodir."], url: "chairo.app",
    // as in chairo-307 / video2: the chair draws itself, the word and url rise out of a blur,
    // and the line is typed calmly with a caret that blinks before and after
    drawDuration: 1.0, drawStagger: 0.07,
    wordAt: 37.25,            // beats
    caretAt: 37.75,           // the caret appears and blinks on the beat
    typeAt: [38.5, 39.75],    // each line starts typing on its beat
    typeMs: 34, wordPause: 0.045,
    urlAt: 41,
    keyVolume: 0.45,          // the typing track (assets/audio/typing.wav, built by tools/build.mjs)
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.KOSA.booking };
