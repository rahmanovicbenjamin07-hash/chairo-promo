/* episodes/haris-cues.js (v9): named moments, hung on the voice (L.s = start, L.e = end, L.w = word n of a line, from 0). Picture and sound use ONLY these. Story seconds (film = /1.2). */
window.Z.cues = (L) => { const { s, e, w } = L, c = {};
  /* 1. it rings; tap = his thumb on green; two = the phone is at his ear */
  c.ring1 = 0.02; c.tap = e("l1") - 0.1; c.two = e("l1") + 0.1;
  /* 2. "moramo razgovarat": the blade stops; "ne ide": his eyes open */
  c.stop = w("l2", 1) + 0.1; c.open = w("l3", 4) - 0.04;
  /* 3. time stands still: fz = now; look = he looks at us; push = one finger moves the blade away; lean = he comes to us; thumb, near = closer; tapb = he taps the blade; girl = "a njega" */
  c.fz = e("l3") + 0.06; c.push = c.fz + 0.34; c.look = c.fz + 0.66; c.lean = c.look + 0.02; c.thumb = s("l4") + 0.12; c.near = s("l5") - 0.06; c.tapb = w("l5", 1) + 0.06; c.girl = w("l5", 4); c.leave = w("l5", 7);
  /* 4. "Ja odoh.": walk = off on tiptoe; go = first step; hold = the cape is at its end, his hand near the handle; back = time runs again; snap = the cape pulls him off his feet */
  c.walk = s("l6") - 0.1; c.go = e("l6") - 0.1; c.hold = c.go + 1.36; c.back = s("l7") - 0.02; c.snap = c.back + 0.16; c.land = c.snap + 0.3;
  /* 5. he talks with his hands: sw = three sweeps of the razor */
  c.sw = [w("l8", 0) + 0.02, w("l8", 2) + 0.02, w("l8", 3) + 0.02]; c.snip = c.sw[2] + 0.2;
  /* 6. his eyes in the steel; fz2 = time stands still again; us = the eyes come to us; run2 = it goes on */
  c.pov = s("l9") - 0.3; c.fz2 = e("l9") + 0.12; c.us = c.fz2 + 0.2; c.done = w("l10", 4) - 0.02;
  /* 7. nobody breathes; gig = she starts to laugh; nema = the cut to the whole shop; prank = the word; out = they understand: everybody breathes out */
  c.run2 = e("l10") + 0.12; c.nema = c.run2 + 0.02; c.gig = s("l11") + 0.02; c.prank = w("l11", 1); c.out = w("l11", 2) + 0.16;
  /* 8. "umro sam": hand on his heart; slow = Haris turns his head to him; all = the shout; rzr = Kenan sees what he holds; hide = behind his back */
  c.again = s("l12") - 0.1; c.slow = e("l12") - 0.06; c.all = s("l13"); c.rzr = w("l13", 2) + 0.24; c.hide = e("l13") + 0.05;
  c.cta = e("l13") + 0.48; c.filmEnd = e("cta") + 0.45; return c; };
