/* episodes/ana-cues.js: named moments, hung on the voice (L.s = start, L.e = end, L.w = word n of a line, from 0). Story time (the film is `speed` times faster). Picture and sound use ONLY these. Places: F = we stand where the mirror hangs and look into the shop; B = we stand behind the chair and look over his head into the mirror. */
window.Z.cues = (L) => { const { s, e, w } = L, c = {};
  /* 1. F. He orders, Kenan tells the wife, she is glad. bz = the clipper is on */
  c.ask = s("l2"); c.bz = w("l3", 1) - 0.1;
  /* 2. B, THE MOVE, one take. b1 = the cut; q0 = a quick pass down the left side; s1 s2 s3 = a stripe starts (A, N, A), sD = how long a stripe is; q4 = a quick pass down the right side while we go back; bald = all the hair is gone, ANA stands free */
  c.b1 = e("l3") + 0.05; c.qD = 0.34; c.q0 = c.b1 + 0.1; c.sD = 0.58; c.s1 = c.q0 + c.qD + 0.1; c.s2 = c.s1 + 0.74; c.s3 = c.s2 + 0.74; c.q4 = c.s3 + c.sD + 0.02; c.bald = c.q4 + c.qD;
  /* 3. B. bzE = the clipper goes off: dead silence, ANA; slap = Kenan's hand lands on the letters; l4 word 0 through his teeth */
  c.slap = s("l4") - 0.16; c.bzE = c.bald + 0.03;
  /* 4. F, the whispering. f1 = the cut; white = the blood leaves his face; sus = she looks up from the phone; pen = his hand goes to the pencil; up = she gets up */
  c.f1 = w("l4", 1) - 0.12; c.white = e("l6") - 0.06; c.forgot = w("l7", 3) - 0.04; c.sus = c.forgot + 0.1; c.pen = s("l8") + 0.1; c.freeze = e("l9") + 0.02; c.up = s("l10") + 0.24;
  /* 5. B, the race: b2 = the cut; L0 … L1 = the one stroke beside his covering hand; arr = she is there; rev = the hand goes away: LANA, and the boom; his word comes after it */
  c.b2 = e("l10") + 0.06; c.L0 = c.b2 + 0.3; c.rev = s("l12") - 0.66; c.arr = c.rev - 0.08; c.L1 = c.rev - 0.26; c.read = s("l13");
  /* 6. F. f2 = the cut; hug; kiss; aww */
  c.f2 = s("l14") - 0.1; c.mene = w("l14", 2); c.hug = e("l15") + 0.16; c.kiss = c.hug + 0.34; c.aww = s("l16");
  /* 7. B, the one picture. b3 = the cut, her cheek is still on his head; let = she lifts it off; off = the L is on her cheek, ANA on his head; eyes = the others see it; mir = she looks into the mirror; sum = she has read both; ko = the boom, her scream starts right behind it */
  c.b3 = e("l16") - 0.12; c.let = c.b3 + 0.1; c.off = c.let + 0.4; c.eyes = c.off + 0.2; c.ko = s("l17") - 0.25; c.mir = c.ko - 0.74; c.sum = c.ko - 0.36;
  /* 8. run = he shoots out of the chair, the cape stays in the air and falls; gone = he is out of the picture; slam = the door, the last blow. cta = the blur and the card, at once; from here a voice only */
  c.run = e("l17") - 0.16; c.gone = c.run + 0.84; c.slam = c.run + 1.44; c.cta = s("o1") - 0.1; c.filmEnd = e("cta") + 0.45; return c; };
