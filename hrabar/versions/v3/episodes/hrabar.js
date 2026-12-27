/* episodes/hrabar.js: lines (NARACIJA.md v3, approved word for word) and cues. NO MUSIC. Times of the picture come only from here.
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
    { id: "l6", who: "haris", gap: 0.3, pitch: "-35Hz", keep: 0.25, speak: "I hoću povišicu! Dođi da ti kažem u lice!" },
    { id: "l7", who: "sef", gap: 0.7, fx: "phone", speak: "Dolazim." },
    { id: "l8", who: "haris", gap: 5.35, raw: "assets/vo/l8-frizura", fx: "shout", speak: "KENANE, FRIZURA!" },   /* two shouts from tools/shout.py, joined */
    { id: "l9", who: "sef", gap: 1.22, pitch: "+60Hz", rate: "+3%", speak: "Kenane, brzo, šišaj!" },
    { id: "l10", who: "haris", gap: 0.15, pitch: "+60Hz", speak: "Šefe?!" },
    { id: "l11", who: "kenan", gap: 0.25, rate: "+4%", speak: "On ti je svaki ponedjeljak u osam." },
    { id: "l12", who: "haris", gap: 0.22, pitch: "+60Hz", say: "Meni daj, u pola osam.", speak: "Meni daj u pola osam." },   /* the comma: without it the voice says "daju" */
    { id: "l13", who: "sef", gap: 2.3, fx: "phone", same: "l1", speak: "U subotu radiš!" },
    { id: "l14", who: "haris", gap: 0.22, pitch: "-35Hz", speak: "Neću." },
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
    /* six = the low camera; hart, point = his free hand; quiet = nobody says anything; brow, swal = his face before "Dolazim." */
    c.six = s("l6") - 0.1; c.hart = s("l6") + 0.35; c.point = w("l6", 6) - 0.1; c.quiet = e("l6"); c.brow = c.quiet + 0.22; c.swal = e("l7") + 0.02; c.hang = e("l7") + 0.14;
    /* like a king: kcape = Kenan pulls the cape off, st1 … st3 = the heavy steps, lamp = the quiff brushes the lamp, bell1 = the door opens, duck = he bends under the frame */
    c.king = c.hang + 0.14; c.kcape = c.king + 0.12; c.st1 = c.king + 0.62; c.lamp = c.king + 0.86; c.st2 = c.king + 1.06; c.bell1 = c.king + 1.14; c.st3 = c.king + 1.5; c.duck = c.king + 1.32; c.out = c.king + 1.85;
    /* outside: out = he comes up from under the frame, leaf = the first leaves, gust, wreck = the hair is gone, grab = both hands, s0 … s0e = he shrinks */
    c.leaf = c.out + 0.66; c.gust = c.out + 0.86; c.wreck = c.gust + 0.42; c.grab = c.gust + 0.3; c.s0 = c.gust + 0.46; c.s0e = c.s0 + 0.76;
    /* the handle: turn = he turns to the door, jump … land1 = one jump, misses; car = the SUV rolls in, carS = it stands; back1 = he runs to the glass */
    c.turn = c.s0e + 0.05; c.jump = c.turn + 0.36; c.land1 = c.jump + 0.32; c.car = c.jump - 0.15; c.carS = c.car + 0.75; c.back1 = s("l8") - 0.2;
    /* inside, 8:00: hnd = the handle rattles, bell2 = the door swings in with the boss on it, drop = he lets go, land2 = his shoes on the floor */
    c.ins = e("l8") + 0.04; c.hnd = c.ins + 0.3; c.bell2 = c.hnd + 0.18; c.drop = c.bell2 + 0.8; c.land2 = c.drop + 0.16;
    c.two = e("l9") - 0.25; c.up11 = s("l11") - 0.2; c.cape2 = w("l11", 4) - 0.1; c.low12 = s("l12") - 0.24; c.pull = s("l12") - 0.05;
    c.open2 = c.bell2 + 0.44; c.br0 = c.land2 + 0.12; c.br1 = c.br0 + 0.17; c.br2 = c.br0 + 0.34; c.br3 = c.br0 + 0.51; c.shut0 = c.land2 + 0.18; c.shut = c.land2 + 0.94;   /* B: open2 = the door is wide open, the boss still hangs on it and says "Kenane" (so drop is 0.36 s later than in stage 2); he runs three small steps to Kenan (br1, br2, br3 = shoes on the floor); the door falls shut by itself, shut = it closes */
    /* the phone: app = the camera goes in, page = it stands, ping = the offer is there, tap, ok = the answer, next = next Monday */
    c.app = e("l12") - 0.12; c.ping = c.app + 0.18; c.page = c.app + 0.5; c.tap = c.page + 1.24; c.ok = c.tap + 0.04; c.next = s("l13") - 0.06;
    c.k15 = e("l14") + 0.28; c.cta = s("cta") - 0.1; c.filmEnd = e("cta") + 0.9; return c; },
});
