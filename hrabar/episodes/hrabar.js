/* episodes/hrabar.js: lines (NARACIJA.md v4, approved word for word) and cues. NO MUSIC. Times of the picture come only from here.
   Lines, times and cues are locked. The sounds: episodes/hrabar-sound.js. */
Object.assign(window.Z, {
  /* gap = seconds after the line before it; same = the same recording as another line */
  vo: [
    { id: "l1", who: "sef", gap: 0.1, fx: "phone", rate: "+6%", keep: 0.04, say: "U subotu, radiš.", speak: "U subotu radiš!" },
    { id: "l2", who: "haris", gap: 0.16, pitch: "+60Hz", speak: "Može, šefe." },
    { id: "l3", who: "haris", gap: 0.45, pitch: "+60Hz", speak: "Ne smijem mu reći da neću." },
    { id: "k3", who: "kenan", gap: 0.18, rate: "+4%", speak: "Čekaj da te ošišam, bićeš hrabriji." },   /* the rule of the film, said before it happens */
    { id: "l4", who: "haris", gap: 1.95, keep: 0.2, say: "Ma, ne mogu, šefe.", speak: "Ma... ne mogu, šefe." },
    { id: "m5", who: "sef", gap: 0.2, fx: "phone", speak: "Molim?!" },
    { id: "l5", who: "haris", gap: 2.1, pitch: "-35Hz", speak: "Neću!" },
    { id: "l6", who: "haris", gap: 0.3, pitch: "-35Hz", speak: "I hoću povišicu!" },
    { id: "l7", who: "sef", gap: 0.8, fx: "phone", rate: "-6%", pitch: "+40Hz", say: "Može... šefe.", speak: "Može, šefe." },   /* Haris's own words from line 2, now small and from the boss */
    { id: "k7", takeTempo: 1.05, who: "kenan", gap: 0.75, rate: "+4%", speak: "To te drži sedmicu." },   /* why he has to come back every week */
    { id: "r1", who: "haris", gap: 2.66, pitch: "-28Hz", say: "Opet... ovaj.", speak: "Opet ovaj." },   /* the dots: without them the voice says "opitovaj" */
    { id: "r2", who: "haris", gap: 2.05, pitch: "-35Hz", speak: "E, to može." },
    { id: "l13", who: "sef", gap: 1.1, fx: "phone", pitch: "+25Hz", speak: "Šefe, mogu li u subotu slobodno?" },
    { id: "l14", who: "haris", gap: 0.25, rate: "+6%", keep: 0.04, pitch: "-35Hz", say: "U subotu, radiš.", speak: "U subotu radiš." },   /* the boss's line 1, spoken the same way, now from Haris */
    { id: "l15", who: "kenan", gap: 0.38, rate: "+4%", say: "Daj klijentu stalni termin i hrabar je, svake sedmice.", speak: "Daj klijentu stalni termin i hrabar je svake sedmice." },   /* the comma: "hrabar je", not "hrabre" */
    { id: "cta", who: "kenan", gap: 0.25, rate: "+4%", speak: "Klikni link u bio, tamo imaš sve." },
  ],
  /* every event that needs a sound has its own cue. st* = shoes on the floor, always the moment of contact */
  cues: (L) => { const { s, e, w } = L, c = {};
    /* ONE call, the boss stays on the line. cover = his hand goes over the phone, he turns to Kenan and whispers; clk1 = the clipper clicks on, still in Kenan's line */
    c.nod = s("l2"); c.cover = e("l2") + 0.1; c.clk1 = w("k3", 4) - 0.05; c.in1 = c.clk1 - 0.1;
    /* CUT 1 = two passes, each one makes him bigger AT ONCE, all in one shot without a cut.
       bz1a … bz1b = up his side, fall1 = that lock falls, g1 = the first growth starts under the clipper · bz1c … bz1d = the fringe comes off his face, fall1b, g1b = the second growth · g1e = he is normal; feet1 = the shoes on the footrest */
    c.bz1a = e("k3") + 0.14; c.bz1b = c.bz1a + 0.6; c.fall1 = c.bz1a + 0.36; c.g1 = c.bz1a + 0.22; c.bz1c = c.bz1b + 0.12; c.bz1d = c.bz1c + 0.5; c.fall1b = c.bz1c + 0.28; c.g1b = c.bz1c + 0.18; c.g1e = c.g1b + 0.75; c.feet1 = c.g1b + 0.45;
    /* ans = the phone is up again; look = "Molim?!" is over, his eyes go to Kenan */
    c.ans = s("l4") - 0.28; c.look = e("m5") + 0.04;
    /* CUT 2, the same again: bz2a … bz2b = the other side, fall2, g2 = bigger · comb … quiff = the quiff stands up, g2b = bigger again · g2e = the giant; sho1, sho2 = the big shoes hit the floor */
    c.bz2a = e("m5") + 0.42; c.bz2b = c.bz2a + 0.5; c.fall2 = c.bz2a + 0.3; c.g2 = c.bz2a + 0.2; c.comb = c.bz2b + 0.06; c.quiff = c.comb + 0.24; c.g2b = c.comb + 0.12; c.g2e = c.g2b + 0.9; c.sho1 = c.g2b + 0.56; c.sho2 = c.g2b + 0.7;
    /* six = the low camera; hart = his free hand; quiet = nobody says anything; brow = his brow goes up while the boss is silent; smug = the boss has given in; hang = the call is over */
    c.six = s("l6") - 0.1; c.hart = s("l6") + 0.35; c.quiet = e("l6"); c.brow = c.quiet + 0.25; c.smug = e("l7") - 0.1; c.hang = e("l7") + 0.2;
    /* like a king: kcape = the cape comes off, st1 … st3 = the heavy steps, lamp = the quiff brushes the lamp, bell1 = the door opens, duck = he bends under the frame. Kenan says k7 from king + .45 on */
    c.king = c.hang + 0.14; c.kcape = c.king + 0.12; c.st1 = c.king + 0.62; c.lamp = c.king + 0.86; c.st2 = c.king + 1.06; c.bell1 = c.king + 1.14; c.st3 = c.king + 1.5; c.duck = c.king + 1.32; c.out = c.king + 1.85;
    /* the street, NO wind: he comes up from under the frame, stands in the sun. ring = the phone rings, up = he starts to lift it; ph = straight cut to the phone in his hand, "Ronaldo" */
    c.ring = c.out + 0.95; c.up = c.ring + 0.2; c.ph = c.ring + 0.75;
    /* one shot, one phone: dec = his fingertip on the red button, dark = the call is gone · ping = Chairo, page = the offer stands · tap = the same finger on "Prihvati", ok = the answer · next = straight cut to next Monday */
    c.dec = e("r1") + 0.08; c.dark = c.dec + 0.12; c.ping = c.dec + 0.6; c.page = c.ping + 0.4; c.tap = e("r2") + 0.06; c.ok = c.tap + 0.04; c.next = s("l13") - 0.06;
    c.k15 = e("l14") + 0.28; c.cta = s("cta") - 0.1; c.filmEnd = e("cta") + 0.9; return c; },
});
