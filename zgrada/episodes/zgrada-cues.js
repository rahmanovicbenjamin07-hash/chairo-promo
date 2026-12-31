/* episodes/zgrada-cues.js: named moments, hung on the voice (L.s = start, L.e = end, L.w = word n of a line, from 0). Picture and sound use ONLY these. One camera, no cut anywhere: the words "from … to" below are camera or lift moves. */
window.Z.cues = (L) => { const { s, e, w } = L, c = {};
  /* l1: frame 0 = Kenan big in the open lift at 17:00. pull → wide = the camera pulls back: it is a whole building, PETAK on the roof, the times on the floors */
  c.pull = 0.42; c.wide = 1.7; c.g0 = e("l3") - 0.2;
  /* wob = "zakasni": the whole building creaks and shakes once, everybody looks up */
  c.wob = w("l3", 5);
  /* THE GLIDE: Kenan stays still mid-frame, the floors slide up past him. f1730, f18, f20 = the lift is level with that floor (one smooth run, never stepped) */
  c.f1730 = w("l2", 6) + 0.05; c.f18 = w("l2", 9) + 0.2; c.f20 = w("l2", 11) + 0.3; c.candle = w("l2", 12) + 0.12;
  /* bang = the door upstairs; eyes = Kenan looks up; up0 → up1 = lift and camera shoot back up; ding = the lift stops at 17:00; step = he steps out */
  c.bang = e("l2") + 0.16; c.eyes = c.bang + 0.02; c.up0 = c.bang + 0.12; c.up1 = c.up0 + 0.72; c.ding = c.up1; c.step = c.up1 + 0.06;
  /* clock = Kenan's arm shows the clock (half past five) */
  c.clock = s("l5") - 0.08; c.crack1 = e("l5") + 0.06; c.down1 = c.crack1 + 0.12;
  /* FALL 1: fall1 → land1, onto Mirza; cup = the coffee comes down */
  c.fall1 = e("l6") + 0.02; c.land1 = c.fall1 + 0.5; c.cup = c.land1 + 0.3;
  /* FALL 2: all three onto the groom */
  c.crack2 = e("l8") + 0.02; c.fall2 = c.crack2 + 0.28; c.land2 = c.fall2 + 0.48;
  /* crack3 = the last floor starts to go while he shouts; dive = the camera drops through AHEAD of them; home = it is at the table; plop1, plop2 = plaster in the soup; lookUp = the wife's eyes go up; scream = from above, louder and louder; crash */
  c.crack3 = s("l10") - 0.05; c.dive = e("l10") - 0.06; c.home = c.dive + 0.52; c.plop1 = c.home + 0.12; c.plop2 = c.plop1 + 0.42; c.lookUp = c.plop2 + 0.12; c.scream = c.home + 0.45; c.crash = c.home + 1.2; c.settle = c.crash + 0.85;
  /* point = every arm goes to Haris; self = his own finger turns round; bonk = one last piece on his head */
  c.point = e("l11") + 0.06; c.self = c.point + 0.72; c.bonk = c.point + 1.18;
  /* heal0 → heal1 = the camera rises through the holes and every floor closes behind it; phone = Haris (17:00, in the chair) holds the phone out to us */
  c.heal0 = s("l12") - 0.1; c.heal1 = c.heal0 + 1.7; c.phone = w("l12", 10) - 0.1;
  /* the app: wheel0 → wheel1 = petak → subota (17:00 stays); tap = "Pomjeri"; done = "Pomjereno"; phDn = the arm goes down */
  c.wheel0 = s("l13") + 0.4; c.wheel1 = c.wheel0 + 0.55; c.tap = c.wheel1 + 0.45; c.done = c.tap + 0.06; c.phDn = s("l14") + 0.08;
  /* THE DRAWER: the phone is down, the camera holds, his flat slides out of PETAK; then the camera goes after it, over the street, into SUBOTA. clack = it is in */
  c.sl0 = c.phDn + 0.4; c.clack = c.sl0 + 1.35;
  /* back = the camera goes back to Kenan in the lift, r0 → r20 = the glide again, ding2 = home */
  c.back = c.clack + 0.04; c.r0 = s("l15") - 0.25; c.r20 = s("l16") - 0.12; c.ding2 = c.r20;
  c.hOff = w("l16", 1) + 0.12; c.sit = w("l16", 2);
  /* out0 → out1 = Haris calls: the camera pulls back to both buildings; crack4 = his floor in SUBOTA cracks, hOn = the helmet goes back on; ne = NE! */
  c.out0 = s("l17") - 0.24; c.out1 = c.out0 + 0.62; c.crack4 = e("l17") + 0.06; c.hOn = c.crack4 + 0.44; c.ne = s("l18");
  c.cta = s("o1") - 0.22; c.filmEnd = e("cta") + 0.7; return c; };
