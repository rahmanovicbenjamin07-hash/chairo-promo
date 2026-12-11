/* lib/film.js — the film on ONE paused root timeline ("main"). Read STYLE.md first.

   The style lives in lib/kit.js (K.*): camera + shots, people, the measured opening, bar, captions, phone, sign flip, end card.
   THIS file is the story: replace the BEATS section with yours. Every time is a cue from config.js (c.<name>), never a typed
   second. Rules for beats: each beat starts ON its word; nothing holds still for more than ~0.3 s while the voice runs
   (fill with a slow push, a sway, the barber cutting); one sound per beat (config.sfx). Seek-safe: no random, no timers. */
(function () {
  const tl = gsap.timeline({ paused: true });
  const K = Ulica.make(tl);
  const { c, SH, IR, TOTAL } = K;
  tl.to({}, { duration: TOTAL }, 0);

  /* ======================================================================================================
     BEATS — the story. Example: 4 lines (config.js vo v01–v04). Replace from here to END BEATS.
     ====================================================================================================== */

  // v01 "Otvorio si frizerski salon." — the shop builds itself (measured), the marquee chases, the bar rises, push in to the chair
  K.opening(SH.A);

  // v02 "Prvi klijent je došao, sjeo, ošišao se, otišao." — one client: walks in, sits tall, cape, the cut, leaves
  K.toChair("c1", "cape1", 140, c.c1walk, c.c1sit - c.c1walk);
  K.cutting(c.c1cut - 0.05, c.c1leave - 0.05);
  K.mood("c1", "happy", c.c1cut + 0.2);
  K.leaveChair("c1", "cape1", c.c1leave - 0.05);

  // v03 "Kad se termin približi, stigne: Termin uskoro." — whip home over the phone; the real client home, the countdown,
  // the lock screen, the push (lib/notif.js), the buzz; he gets up as "uskoro" is read
  K.sit("mirzaH", 0, 0.01);
  K.phonePose("mirzaH", 0, true);
  K.mood("mirzaH", "smile", 0);
  K.whip(SH.H2, c.whip3);
  K.sway("mirzaH", c.whip3, c.go - 0.1);
  K.barToTop(c.barUp);
  const P = K.phone();
  P.rise(c.phoneUp);
  P.stripeTime(c.stripe3);
  P.ticks(c.ticks);
  P.lock(c.lock);
  P.notify(c.ban, c.bell);
  K.mood("mirzaH", "happy", c.ban + 0.15);
  P.drop(c.go - 0.05);
  K.barToBottom(c.barDown);

  // v03 → v04: he walks to the shop (profile stride, one eased move, the camera tracks with a blur) and sits straight in the chair
  K.stand("mirzaH", c.go, 0.22);
  K.phonePose("mirzaH", c.go + 0.1, false);
  tl.set("#mirzaH", { zIndex: 22 }, c.go);
  const w0 = c.go + 0.15;
  tl.fromTo("#mirzaH", { x: K.SOFAX - 80 }, { x: K.CHAIRX - 80, duration: c.arrive - w0, ease: "power2.inOut", ...IR }, w0);
  K.stride("mirzaH", w0, c.arrive);
  K.cam(SH.I, w0, c.arrive - w0, "power2.inOut", 6);
  tl.set("#mirzaH", { zIndex: 16 }, c.arrive);
  K.sit("mirzaH", c.arrive, 0.22, "chair");
  tl.fromTo("#capeM", { autoAlpha: 0, y: K.TOP - 18 }, { autoAlpha: 1, y: K.TOP + 6, duration: 0.18, ...IR }, c.arrive + 0.15);
  K.mood("mirzaH", "happy", c.arrive + 0.1);
  K.mood("kenan", "laugh", c.arrive + 0.1);
  K.cutting(c.arrive + 0.45, TOTAL);

  // v04 "Čestitam, upravo si napravio Chairo." — one pull back to the street, the sign turns into Chairo on "Chairo"
  K.cam(SH.wide, c.out, c.sign - c.out, "power2.inOut");
  K.signFlip(c.sign);
  K.barOut(c.barOut);

  /* ====================================== END BEATS ====================================== */

  K.captions();
  ChairoCTA.mount(document.querySelector("#root"), Z.cta); // the glass quick CTA, no logo (owner 2026-12-11)
  ChairoCTA.animate(tl, c, Z.cta);

  K.publish("main"); // registers the film at config.speed (lib/kit.js)
})();
