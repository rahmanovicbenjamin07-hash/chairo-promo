/* Chairo — "Poruke vs Chairo" (B: slower, one phone talks at a time).
   Every time in the film is a beat on one grid:
   96 BPM → one beat = 0.625 s; a bar = 4 beats.
   The picture (compositions/) and the sound (tools/build.mjs) both read this
   file, so a change here moves both. Re-run after changing any beat:
     node tools/build.mjs */
window.DUEL = {
  bpm: 96,
  beats: 48, // → 30.0 s
  end: 42,   // hard cut to the end card

  colors: {
    ground: "#0b0b0b",
    ink: "#141414",
    cream: "#F2EFE6",
    heat: "#5a0f0f",   // the red on the left half
    red: "#FF4A3D",
    coral: "#FF5A36",  // the messenger's own colour (not a real app's)
  },

  /* the shared clock: [beat, time]. A jump scrambles for half a beat, then slams on the beat. */
  clock: [[0, "14:02"], [9, "16:47"], [17, "19:30"], [27, "21:15"], [37, "23:58"]],
  weekday: "Četvrtak",
  heat: [0.18, 0.3, 0.45, 0.7, 0.85], // left-half red per act

  /* who has the floor: [beat, "L" | "R"]. The other phone dims and steps back. */
  focus: [[0, "L"], [5, "R"], [9, "L"], [12, "R"], [17, "L"], [23.75, "R"], [27.5, "L"], [32, "R"], [37, "L"], [39.65, "R"]],

  /* when each phone is asleep: [lock, wake] */
  sleep: { L: [[8.25, 17]], R: [[8.25, 15], [27.5, 34]] },
  battery: { left: [64, 9], right: [81, 74] },

  /* enlarged copies over the clock, so the line can be read: [in, out, side, kind, ref]
     kind: "push" (ref = index into that side's pushes) · "bubble" (ref = text) · "input" (the barber's text field, live)
           · "summary" (the Raspored day line) */
  callouts: [
    [9.85, 11.9, "L", "push", 0],
    [12.25, 15.1, "R", "push", 0],
    [17.85, 20.1, "L", "bubble", "A ustvari prekosutra?"],
    [32.35, 35, "R", "push", 1],
    [37.6, 39.6, "L", "bubble", "Ok onda u 5? 🙏"],
    [39.7, 42, "R", "summary"],
  ],

  /* ---------------- LEFT: "Poruke", chat with Mirza ---------------- */
  left: {
    contact: "Mirza",
    // [beat, who, text]  who: "in" (Mirza) | "out" (the barber; sent at the end of its typing)
    messages: [
      [0.75, "in", "Imaš li sutra u 5?"],
      [17.05, "in", "Izvini, može u 6?"],   // came in while the phone slept
      [17.75, "in", "A ustvari prekosutra?"],
      [37.5, "in", "Ok onda u 5? 🙏"],
    ],
    // the barber typing: [start, end, text, mode]  mode "send" sends it at end; "erase" types and holds it;
    // "erased" deletes the previous line back to nothing; "hold" types and leaves it there
    typing: [
      [1.75, 3.75, "Imam. Vidimo se sutra 👍", "send"],
      [18.75, 20.75, "Prekosutra je subota, a ja", "erase"],
      [22.25, 22.8, "", "erased"],
      [22.95, 23.6, "Može. U koliko?", "send"],
      [28.25, 28.75, "Može", "send"],
      [30.25, 31, "Ko je ovo?", "send"],
      [31.75, 33, "Izvinite, ko je pi", "hold"],
    ],
    seen: [4.75, "Viđeno"],
    // other people writing while the chat is open: [beat, name, text]
    banners: [
      [27.75, "Senad", "Brate jel radiš subotom?"],
      [28.9, "Adnan", "Šta košta brada?"],
      [29.9, "Tarik", "Brate hitno, svadba mi je sutra"],
      [31.0, "Mama", "Jesi jeo išta?"],
      [31.6, "Edin", "Ima li danas mjesta?"],
    ],
    bannerLife: 2.2, // beats on screen
    // unread badge on the back arrow: [beat, count]; rolls between keys
    unread: [[0, 0], [27.75, 1], [28.9, 2], [29.9, 3], [31, 4], [31.6, 5], [33, 48], [37.6, 99]],
    // lock-screen pushes: [beat, name, text]
    pushes: [
      [9.75, "Mirza", "Izvini, može u 6?"],
    ],
    dotsFrom: 38.25, // Mirza is typing again…
  },

  /* ---------------- RIGHT: Chairo · Raspored, Petak 23. oktobar ---------------- */
  right: {
    title: "Raspored",
    dateStrip: [["Pon", 19], ["Uto", 20], ["Sri", 21], ["Čet", 22], ["Pet", 23], ["Sub", 24]],
    dayPick: 4,
    dayLabel: "Petak, 23. oktobar",
    slots: ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"],
    pause: { slot: 3, label: "Pauza", sub: "ručak · do 13:00" },
    // bookings: id, name, service line, price (KM), portrait look
    people: {
      mirza: ["Mirza", "Fade · do {+30}", 15, "short"],
      haris: ["Haris", "Fade · do {+30}", 15, "kenan"],
      emir: ["Emir", "Samo brada · do {+20}", 8, "curly"],
      faruk: ["Faruk", "Skin fade · do {+40}", 18, "kenan"],
      senad: ["Senad", "Klasično · do {+30}", 12, "short"],
      adnan: ["Adnan", "Fade · do {+30}", 15, "curly"],
      dino: ["Dino", "Fade + brada · do {+45}", 20, "long"],
      tarik: ["Tarik", "Fade · do {+30}", 15, "short"],
      edin: ["Edin", "Fade + brada · do {+45}", 20, "kenan"],
    },
    // [beat, id, slot]: drop into a slot; a second entry for the same id moves it
    bookings: [
      [6, "mirza", 8],
      [15.4, "mirza", 9],   // he moved it himself (the push said so)
      [24.15, "haris", 0],
      [24.9, "emir", 1],
      [25.65, "faruk", 2],
      [26.4, "senad", 5],
      [34.4, "dino", 8],    // came in on the lock screen
      [35, "adnan", 7],
      [35.6, "tarik", 4],
      [36.2, "edin", 6],
    ],
    // lock-screen pushes, word for word as supabase/functions/send-push/copy.ts writes them
    pushes: [
      [12.15, "Termin pomjeren", "Mirza: Fade, pet 23.10. u 18:00. Ranije: pet 23.10. u 17:00"],
      [32.25, "Novi termin", "Dino: Fade + brada, pet 23.10. u 17:00"],
    ],
  },

  endCard: {
    lines: ["Ti šišaj.", "Chairo zakazuje."],
    url: "chairo.app",
    drawDuration: 1.0,
    drawStagger: 0.07,
  },
};
