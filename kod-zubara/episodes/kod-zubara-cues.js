/* episodes/kod-zubara-cues.js: named moments, hung on the voice (L.s = start, L.e = end, L.w = word n of a line, from 0). The picture and the sounds use ONLY these; no typed seconds anywhere else. */
window.Z.cues = (L) => { const { s, e, w } = L, c = {};
  /* 1-2: Kenan to us; the dentist leans in; he opens his mouth, mirror and fingers go in */
  c.evo = w("l1", 5) - 0.06; c.in2 = Math.max(e("l1") - 0.02, s("l2") - 0.24); c.zini = w("l2", 5); c.open = c.zini + 0.14; c.tool = e("l2") - 0.02; c.toolIn = c.tool + 0.2;
  /* 3-6: the question, no, what, NO */
  c.k3 = s("l3") - 0.12; c.hair = w("l3", 3) - 0.04; c.k4 = s("l4") - 0.1; c.wag = s("l4") - 0.02; c.k5 = s("l5") - 0.12; c.k6 = s("l6") - 0.06; c.no2 = s("l6") + 0.46;
  /* 7-8: the nurse; the door, the man comes in */
  c.k7 = s("l7") - 0.14; c.door = s("l8") - 0.28; c.enter = e("l8") - 0.14;
  /* 9: the dentist is sad; on "nema" his foot is on the pedal; the drill comes nearer, Kenan's eyes follow the tip */
  c.k9 = s("l9") - 0.18; c.drill = w("l9", 1) - 0.02; c.tip = e("l9") + 0.06; c.near = c.tip + 0.3;
  /* 10: up the chair backwards; the lamp, the tray; on top */
  c.climb = s("l10") - 0.1; c.lamp = c.climb + 0.34; c.tray = c.climb + 0.52; c.ima2 = w("l10", 1); c.top = e("l10") - 0.12; c.stop = e("l10") + 0.06; c.quiet = c.stop + 0.38;
  /* 11-13: numb; what does he say; the phone */
  c.k11 = s("l11") - 0.14; c.k12 = s("l12") - 0.12; c.pocket = e("l12") - 0.1; c.phone = s("l13") - 0.16; c.k13 = s("l13") - 0.1;
  /* 14: she gets it; three phones come up, three scans */
  c.k14 = s("l14") - 0.14; c.sami = w("l14", 2) - 0.04; c.scan = e("l14") - 0.2; c.scan2 = c.scan + 0.12; c.scan3 = c.scan + 0.22;
  /* 15: the dentist's phone: Friday is full, he rolls on to Saturday, 10:00, "Zakaži", "Zakazano"; the nurse's and the man's phone: "Vidimo se" */
  c.k15 = s("l15") - 0.2; c.full = w("l15", 1) - 0.02; c.roll = w("l15", 2) - 0.24; c.sat = c.roll + 0.34; c.ten = w("l15", 4); c.tap = w("l15", 5) - 0.14; c.ok = c.tap + 0.05;
  c.k16 = s("l16") - 0.12; c.k17 = s("l17") - 0.12;
  /* v5: from c.k16 on one wide shot: the nurse and the man say their day over their own phones, Kenan forgotten on top (no more full-screen phones for those two) */
  /* 18: nobody looks at him any more; he slides down into the chair, hands on his belly */
  c.quiet2 = e("l17") + 0.06; c.slide = c.quiet2 + 0.26; c.seat = c.slide + 0.42; c.k18 = s("l18") - 0.26; c.mir = w("l18", 1);
  /* the nurse to us; the outro */
  c.kcta = s("cta") - 0.22; c.cta = w("cta", 4) - 0.34; c.filmEnd = e("cta") + 0.65;
  /* job 6, line 1: "nigdje" = both hands open; the nurse's arm puts an instrument on the tray at the end of "mira"; cut closer on "Evo" (c.evo above sits on "mira": word 5); "gledaj" = the glove comes in */
  c.nig1 = w("l1", 3) - 0.05; c.arm1 = c.nig1 + 0.28; c.put1 = w("l1", 5) + 0.16; c.evo2 = w("l1", 6) - 0.03; c.gled = w("l1", 7) - 0.04; return c; };
