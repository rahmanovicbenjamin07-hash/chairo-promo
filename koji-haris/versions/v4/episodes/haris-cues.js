/* episodes/haris-cues.js: named moments, hung on the voice (L.s = start, L.e = end, L.w = word n of a line, from 0). Picture and sound use ONLY these. Story seconds (film = /1.2). */
window.Z.cues = (L) => { const { s, e, w } = L, c = {};
  /* 1. frame 0: the blade goes up the foam, Haris enjoys it. stop = she says "moramo razgovarat": the blade stops; open = his eyes snap open; near1 = "pauza": the blade comes closer */
  c.stop = w("l2", 1) + 0.08; c.open = c.stop + 0.12; c.near1 = s("l4") + 0.45;
  /* 2. "PAUZA?!": far = the picture shows all of him; rise … top = he grows out of the chair up to his toes; bench = the picture on the bench, his eyes above it */
  c.far = s("l5") - 0.1; c.rise = w("l5", 2) - 0.1; c.top = c.rise + 0.75; c.bench = s("l6") - 0.3;
  /* 3. THE MOVE: mv = on the steel; ride = the camera starts; edge = it is down at the edge, in front of the throat; gulp … hit = the Adam's apple goes up and stops at the blade; down = it goes back; mvE = the end */
  c.mv = e("l6") + 0.16; c.ride = c.mv + 0.12; c.edge = c.mv + 1.75; c.gulp = c.edge + 0.12; c.hit = c.gulp + 0.95; c.down = c.hit + 0.5; c.mvE = s("l7") - 0.06;
  /* 4. the fight for the relationship. */
  c.two = c.mvE; c.not = s("l10") - 0.05;
  /* 5. "IMA NEKO DRUGI?!": slow = time slows down; st = the four strokes; paper = the newspaper falls in two; real = time is back */
  c.boom = s("l11") - 0.08; c.slow = e("l11") - 0.25; c.st = [0, 1, 2, 3].map((i) => c.slow + 0.45 + i * 0.86); c.paper = c.st[3] + 0.62; c.real = s("l12") - 0.95; c.shaved = c.real;
  /* 6. the plea and the turn */
  c.plea = s("l12") - 0.12; c.kohar = e("l14"); c.koji = s("l15"); c.dead = e("l15") + 0.05; c.eK = c.dead + 0.35; c.eH = c.eK + 0.72; c.eB = c.eH + 0.62; c.eK2 = c.eB + 0.62; c.sweat = c.eH + 0.18; c.beep = e("l16") + 0.1;
  /* 7. the fight: grab = five men on his arm; climb = Haris up the back of the chair, in steps */
  c.grab = s("l17") - 0.18; c.climb = e("l17") + 0.62; c.steps = [0, 0.3, 0.58, 0.88].map((d) => c.climb + d); c.perch = c.steps[3] + 0.3;
  /* 8. the list. ph = Dino holds the phone out to us; r1 / r2 = the two rows; tick = the clock: half past five; bell; door; look */
  c.ph = s("l19") - 0.42; c.r1 = s("l19"); c.r2 = w("l19", 3) - 0.05; c.clock = e("l19") + 0.1; c.tick = c.clock + 0.34; c.bell = c.tick + 0.3; c.door = c.bell + 0.02; c.in = c.door + 0.5; c.pts = s("l21") - 0.52; c.on = s("l21");
  /* cta = the blur and the card, at once; from here a voice only */
  c.cta = e("l21") + 0.04; c.filmEnd = e("cta") + 0.45; return c; };
