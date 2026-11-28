/* Chairo — "Kosa raste". Every time in the film is a beat number on one grid:
   100 BPM → one beat = 0.6 s = 18 frames at 30 fps; a bar = 4 beats.
   The picture (index.html + compositions/) and the music (tools/build-music.mjs)
   both read this file, so a change here moves both. Re-run the music after
   changing any beat:  node tools/build-music.mjs */
window.KOSA = {
  bpm: 100,
  beats: 34, // film length in beats → 20.4 s

  colors: {
    ink: "#141414",
    cream: "#F2EFE6",
    paper: "#E9E4D6", // calendar page, a shade under the wall
    muted: "rgba(20,20,20,.55)",
    hair: "#5A3D26",
    hairDark: "#3E2A1A",
    skin: "#E8C4A8",
    shirt: "#1F2A3A",
  },

  /* day counter: [beat, day]. Between two keys the counter rolls; on a key it lands. */
  days: [
    [0, 1], [3, 1], [3.02, 4], [4, 4], [4.02, 7], [5, 7], [5.02, 11], [6, 11], [6.02, 14],
    [7.5, 14], [8, 21],
    [11.5, 21], [12, 30],
    [15.5, 30], [16, 40],
    [25, 40], [25.02, 1],
  ],
  firstDate: { day: 9, month: 9, year: 2026 }, // Dan 1 = petak, 9. oktobar (month is 0-based)

  /* the line under the counter, like a field journal */
  notes: [
    { at: 0, text: "Svjež fade." },
    { at: 6, text: "Prve pobune." },
    { at: 8, text: "Faza: mullet." },
    { at: 12.5, bold: "Kos (Turdus merula)", text: " · podstanar" },
    { at: 16.5, text: "Bez dozvole za gradnju." },
    { at: 25.5, text: "Svjež fade. Opet." },
  ],

  mama: { at: 9, out: 11.75, text: ["Ošišaj se", "već jednom!"], who: "mama" },

  bird: { flyIn: 11, land: 12, nest: 15.5, babies: [16.5, 16.75, 17], grab: 25.25, leave: 26, gone: 27.75 },

  push: {
    at: 18,
    app: "Chairo",
    when: "sada",
    title: "Vrijeme je za fade?",
    body: "Opet isto: Fade · Kenan · pet 17:30",
  },
  tap: 21,          // finger on the banner → the phone rises with "Zakazano"
  phoneOut: 24,     // phone drops away
  snap: 25,         // hair snaps back to a fresh fade
  end: 28,          // the whole frame tears off like a calendar page

  /* the confirmed screen (lib/screens.js → done()) */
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
    word: "Chairo",
    lines: ["Kosa raste.", "Termin je jedan dodir."],
    url: "chairo.app",
    drawDuration: 1.0,
    drawStagger: 0.07,
  },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.KOSA.booking };
