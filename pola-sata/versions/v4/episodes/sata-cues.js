/* episodes/sata-cues.js: named moments, hung on the voice (L.s = start, L.e = end, L.w = word n of a line, from 0). Picture and sound use ONLY these.
   No cut from 0 to `dad3`: shop → m1 (the strip slides) → street → m2 → dine. Then straight cuts: c1 …; the last scene is the first picture of the dining room again (day). */
window.Z.cues = (L) => { const { s, e, w } = L, c = {};
  c.half = w("h1", 4) - 0.05; c.girl = w("h1", 6) - 0.05; c.cure = w("h1", 9) - 0.02;                       /* he shows the clock · he pulls a face */
  c.wheel = w("d1", 3) - 0.1; c.shrug = s("h2") - 0.04; c.half2 = w("h2", 2) - 0.05; c.snip = e("h2") - 0.35;
  /* move 1 */ c.m1 = e("h2") + 0.02; c.m1e = c.m1 + 1.25;
  c.slip = c.m1e - 0.06; c.tip = c.slip + 0.5; c.fall = c.tip + 0.24; c.plop = c.fall + 0.32;   /* the picture stands still first (owner on v3: "we cannot even see how the cake breaks"): the top slides to the edge, tips, falls, bursts; then he says it */
  c.bus = e("f1") - 0.05; c.stop = c.bus + 0.95; c.wave = c.bus + 0.45; c.waveE = c.wave + 0.8; c.dopen = c.stop + 0.2; c.dop1 = c.dopen + 0.32;
  c.look = s("d2") + 0.35; c.ja = w("d2", 5) - 0.04; c.fold = w("d2", 2) - 0.1; c.hang = c.fold + 0.52;
  /* move 2 */ c.m2 = e("d2") + 0.42; c.m2e = c.m2 + 1.35;
  c.hi = c.m2e + 0.15; c.dad = e("h3") + 0.12; c.dad1 = c.dad + 0.34;            /* the door opens */
  c.c1 = s("f3") - 0.05; c.c2 = s("f4") - 0.05; c.splat = w("f4", 1) - 0.02; c.up = e("h4") + 0.12; c.ista = w("f5", 2) - 0.05;   /* he looks up at the haircut · the driver has the same one */
  c.ding = e("f5") + 0.16; c.run = s("h6") - 0.08; c.run1 = e("h6") + 0.28;
  c.c6 = e("h6") + 0.14; c.open6 = c.c6 + 0.2; c.see = w("d3", 4) - 0.02;   /* he looks up in the middle of "auto" and cuts himself off */
  /* "TI?!" = the picture splits: the father on top turns round WHILE the two stand in the door below (owner on v2: "see the reason and reaction instead of reason then reaction") */
  c.split = s("d4") - 0.1; c.splitE = c.split + 0.26; c.turn = s("d4") + 0.12; c.turnE = c.turn + 1.2;   /* then his one eye twitches till c8 */
  c.c8 = s("h7") - 0.2; c.days = c.c8 + 0.08; c.daysE = c.days + 1.2; c.pup = e("h7") - 0.1; c.ping = c.pup + 0.3; c.pdn = e("h8") + 0.02; c.kre = s("f7");
  c.cta = e("f7") + 0.12; c.filmEnd = e("cta") + 0.7; return c; };
