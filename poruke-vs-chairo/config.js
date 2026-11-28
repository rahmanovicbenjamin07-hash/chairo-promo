/* Chairo — "Poruke vs Chairo". Every time in the film is a beat on one grid:
   120 BPM → one beat = 0.5 s = 15 frames at 30 fps; a bar = 4 beats.
   The picture (compositions/) and the sound (tools/build.mjs) both read this
   file, so a change here moves both. Re-run after changing any beat:
     node tools/build.mjs */
window.DUEL = {
  bpm: 120,
  beats: 42, // → 21.0 s
  end: 36,   // hard cut to the end card

  colors: {
    ground: "#0b0b0b",
    ink: "#141414",
    cream: "#F2EFE6",
    heat: "#5a0f0f",   // the red on the left half
    red: "#FF4A3D",
    coral: "#FF5A36",  // the messenger's own colour (not a real app's)
  },

  /* the shared clock: [beat, time]. A jump scrambles for half a beat, then slams on the beat. */
  clock: [[0, "14:02"], [8, "16:47"], [16, "19:30"], [24, "21:15"], [32, "23:58"]],
  weekday: "Četvrtak",
  heat: [0.18, 0.3, 0.45, 0.7, 0.85], // left-half red per act

  /* both phones sleep and wake together (the barber is working) */
  lock: [5.5, 13.5, 21.5],
  wake: [8, 16, 24],
  battery: { left: [64, 9], right: [81, 74] },

  /* ---------------- LEFT: "Poruke", chat with Mirza ---------------- */
  left: {
    contact: "Mirza",
    // [beat, who, text]  who: "in" (Mirza) | "out" (the barber; sent at the end of its typing)
    messages: [
      [0.5, "in", "Imaš li sutra u 5?"],
      [8.25, "in", "Izvini, može u 6?"],
      [16.25, "in", "A ustvari prekosutra?"],
      [32.5, "in", "Ok onda u 5? 🙏"],
    ],
    // the barber typing: [start, end, text, mode]  mode "send" sends it at end; "erase" deletes it back to nothing
    typing: [
      [1.25, 3.25, "Imam. Vidimo se sutra 👍", "send"],
      [9, 10.5, "Može u 6.", "send"],
      [17, 18.75, "Prekosutra je subota, a ja", "erase"],
      [18.75, 19.25, "", "erased"],
      [19.25, 20.25, "Može. U koliko?", "send"],
      [24.75, 25.25, "Može", "send"],
      [25.75, 26.25, "Ne može", "send"],
      [26.6, 27, "Sutra?", "send"],
      [27.4, 27.9, "Ko je ovo", "send"],
      [28.3, 28.8, "U 5 može", "send"],
      [29.2, 29.5, "Ok", "send"],
      [29.9, 30.6, "Izvinite, ko je pi", "hold"],
    ],
    seen: [4.25, "Viđeno"],
    // other people writing while the chat is open: [beat, name, text]
    banners: [
      [11.75, "Senad", "Brate jel radiš subotom?"],
      [17.5, "Adnan", "Šta košta brada?"],
      [18.25, "Nepoznat broj", "Jel to frizer?"],
      [19.0, "Edin", "Ima li danas mjesta?"],
      [20.0, "Senad", "???"],
      [24.5, "Tarik", "Brate HITNO"],
      [25.0, "Edin", "Može li za 2?"],
      [25.5, "Nepoznat broj", "Koliko je fade?"],
      [26.0, "Adnan", "A sa bradom?"],
      [26.5, "Senad", "Javi se"],
      [27.0, "Tarik", "Svadba je sutra!!"],
      [27.5, "Haris", "Može li danas?"],
      [28.0, "Faruk", "Skin fade sutra?"],
      [28.5, "Dino", "Jel slobodno u 5?"],
      [29.0, "Nepoznat broj", "Halo?"],
      [29.5, "Emir", "Samo brada, 5 min"],
      [30.0, "Tarik", "BRATE"],
      [30.5, "Mama", "Jesi jeo?"],
    ],
    // unread badge on the back arrow: [beat, count]; rolls between keys
    unread: [[0, 0], [11.75, 1], [17.5, 2], [18.25, 3], [19, 4], [20, 5], [22.4, 7], [24.5, 9], [31, 48], [32.6, 99]],
    // lock-screen pushes: [beat, name, text]
    pushes: [
      [6.5, "Mirza", "Izvini, može u 6?"],
      [14.5, "Mirza", "A ustvari prekosutra?"],
      [22.25, "Tarik", "Brate hitno, svadba mi je sutra"],
      [22.75, "Mama", "Jesi jeo išta?"],
    ],
    dotsFrom: 33.25, // Mirza is typing again…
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
      [2, "mirza", 8],
      [8.5, "mirza", 9],   // he moved it himself (the push said so)
      [10, "haris", 0],
      [11.5, "emir", 1],
      [16.5, "faruk", 2],
      [18, "senad", 5],
      [19.5, "adnan", 7],
      [24.5, "dino", 8],
      [26, "tarik", 4],
      [27.5, "edin", 6],
    ],
    // lock-screen pushes, word for word as supabase/functions/send-push/copy.ts writes them
    pushes: [
      [6.5, "Termin pomjeren", "Mirza: Fade, pet 23.10. u 18:00. Ranije: pet 23.10. u 17:00"],
      [14.5, "Novi termin", "Faruk: Skin fade, pet 23.10. u 11:00"],
      [22.5, "Novi termin", "Dino: Fade + brada, pet 23.10. u 17:00"],
    ],
  },

  endCard: {
    lines: ["Ti šišaj.", "Chairo zakazuje."],
    url: "chairo.app",
    drawDuration: 1.0,
    drawStagger: 0.07,
  },
};
