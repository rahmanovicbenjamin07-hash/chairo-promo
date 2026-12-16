/* lib/notif.js — THE Chairo phone notification (global ChairoNotif). Every push on a phone uses this; never a one-off design.

   The look is the lock-screen card from sletis-s-mora / koliko-je-fade: a real iOS banner at TRUE scale on the lib/iphone.js
   phone (built in points, 390×844 screen): frosted dark card 372 pt wide (9 pt from each screen edge), 24 pt corners,
   the Chairo app icon (the chair from lib/cta.js on ink, 44 pt) on the left, the title bold 17 pt, the body 15 pt under it,
   the time ("sada") right of the title. Scale the PHONE (IPhone root) with GSAP; never scale the card up inside the phone.

   Usage (index.html: load after lib/cta.js and lib/iphone.js):
     ChairoNotif.inject();                                    // once: adds the CSS (classes prefixed cn-)
     ph.content.insertAdjacentHTML("beforeend", lockHTML + ChairoNotif.html({ id: "push", title: "Termin uskoro",
       body: "Fade · Kenan, danas u 17:00", top: 268 }));      // top = pt from the screen top (268 sits under a 106 pt lock clock)
     ChairoNotif.arrive(tl, "#push", c.ban, { shake: "#phoneHost" });   // slide down + soft overshoot, then the buzz
   The buzz sound is the film's: put haptic.wav (or notification.mp3) on the same cue in config.js sfx.

   html({ title, body, time = "sada", id, top = 268, icon = true }) → string (the card, absolutely placed in the screen)
   arrive(tl, sel, t, { shake, from = -90, dur = 0.45, buzz = 0.1 }) → adds to the film's ONE paused timeline:
     the card from opacity 0 / y −90 pt / 0.96 → in place with back.out(1.4); at t + buzz the `shake` element (the phone's
     host, screen space) buzzes sideways ±5 px for 0.36 s and returns to x 0. Seek-safe: fromTo + immediateRender:false, set at 0.

   Copy (app truth, bsaas-app send-push copy):
     barber, new booking:  title "Novi termin"     body "Mirza: Fade, pet 23.10. u 17:00"
     client, reminder:     title "Termin uskoro"   body "Fade · Kenan, danas u 17:00"
     a move:               title "Termin pomjeren"
   With the app open there is NO banner (only a buzz and the bell badge): show it on the lock screen. */
(function () {
  const css = `
  .cn{position:absolute;left:9px;right:9px;min-height:84px;border-radius:24px;display:flex;align-items:center;gap:12px;padding:12px 14px 12px 12px;
    background:rgba(72,72,84,.5);-webkit-backdrop-filter:blur(24px) saturate(1.6);backdrop-filter:blur(24px) saturate(1.6);
    box-shadow:inset 0 .5px 0 rgba(255,255,255,.16);color:#fff;font-family:"Inter",-apple-system,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
  .cn .cn-ic{width:44px;height:44px;border-radius:11px;flex:none;background:#141414;box-shadow:inset 0 0 0 1px rgba(242,239,230,.2);
    display:flex;align-items:center;justify-content:center}
  .cn .cn-tx{flex:1;min-width:0}
  .cn .cn-h{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
  .cn .cn-tt{font-size:17px;font-weight:700;letter-spacing:-.2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .cn .cn-tm{font-size:13px;font-weight:400;color:rgba(255,255,255,.55);flex:none}
  .cn .cn-bd{font-size:15px;line-height:1.25;margin-top:2px;color:rgba(255,255,255,.92);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:-.2px}`;

  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const chair = () => (window.ChairoCTA && window.ChairoCTA.chairSvg ? window.ChairoCTA.chairSvg(30, "#F2EFE6", 52) : "");

  function inject() {
    if (document.getElementById("cn-style")) return;
    const st = document.createElement("style");
    st.id = "cn-style";
    st.textContent = css;
    document.head.appendChild(st);
  }

  function html({ title, body, time = "sada", id, top = 268, icon = true, ic = null, icBg = null } = {}) {
    /* evo-me-za-pet: ic = another app's icon (the generic messenger), icBg = its tile colour */
    return `<div class="cn"${id ? ` id="${id}"` : ""} style="top:${top}px">${icon ? `<span class="cn-ic"${icBg ? ` style="background:${icBg};box-shadow:none"` : ""}>${ic || chair()}</span>` : ""}<div class="cn-tx"><div class="cn-h"><span class="cn-tt">${esc(title)}</span><span class="cn-tm">${esc(time)}</span></div><div class="cn-bd">${esc(body)}</div></div></div>`;
  }

  function arrive(tl, sel, t, { shake, from = -90, dur = 0.45, buzz = 0.1 } = {}) {
    const IR = { immediateRender: false };
    gsap.set(sel, { opacity: 0, y: from, scale: 0.96 });
    tl.fromTo(sel, { opacity: 0, y: from, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: dur, ease: "back.out(1.4)", ...IR }, t);
    if (shake) {
      tl.fromTo(shake, { x: 0 }, { x: 5, duration: 0.045, repeat: 7, yoyo: true, ease: "sine.inOut", ...IR }, t + buzz);
      tl.set(shake, { x: 0 }, t + buzz + 0.37);
    }
  }

  window.ChairoNotif = { css, inject, html, arrive };
})();
