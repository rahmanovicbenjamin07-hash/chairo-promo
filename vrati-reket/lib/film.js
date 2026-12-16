/* lib/film.js: the DOM layer over the drawn world (lib/engine2d.js), on ONE paused root timeline ("main"). Generic for the series;
   the episode's own DOM beats are Z.film(tl, F) in episodes/<ep>.js. From jesi-budan/lib/film.js: the held phone with forearms (no
   .hshadow box), the tap dot, the stripe. New: F.groupChat (a generic messenger group chat: no WhatsApp/Viber/iMessage look).
   Every time is a named cue (timing.js). Seek-safe: no Math.random / Date.now / setTimeout. */
(function () {
  const Z = window.Z, T = Z.T;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const TOTAL = T.total, IR = { immediateRender: false };
  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);
  const show = (sel, a) => tl.set(sel, { autoAlpha: 1 }, a), hide = (sel, a) => tl.set(sel, { autoAlpha: 0 }, a);
  const flip = (sel, prop, a, b, t) => tl.fromTo(sel, { [prop]: a }, { [prop]: b, duration: 0, ...IR }, t);
  const ico = (d, sz, col, sw = 2) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
  const CHEV_L = '<path d="m15 18-6-6 6-6"/>', MIC = '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4"/>';
  const PX = Z.phone.x;
  const frameAt = (px, py, sx, sy, s) => ({ x: sx - 540 - (px - 195) * s, y: sy - 960 - (py - 422) * s, scale: s });
  /* a low-held phone: its top edge at screen y `top` (the scene stays readable above it), scale s */
  const LOW = (s, top = 800) => frameAt(195, 422, PX, top + 422 * s, s);
  const RS = {};
  function rigIn(rig, st, t) { const f = { x: st.x, y: st.y + 620, scale: st.scale, rotation: -5 };
    tl.set(rig, { x: f.x, y: f.y, scale: f.scale, rotation: f.rotation, opacity: 1 }, t); show(rig, t);
    tl.fromTo(rig, { x: f.x, y: f.y, rotation: f.rotation, scale: f.scale }, { x: st.x, y: st.y, rotation: 0, scale: st.scale, duration: 0.3, ease: "power3.out", ...IR }, t); RS[rig] = st; }
  function rigTo(rig, st, t, d = 0.34, ease = "power2.inOut") { const s = RS[rig]; tl.fromTo(rig, { x: s.x, y: s.y, scale: s.scale }, { x: st.x, y: st.y, scale: st.scale, duration: d, ease, ...IR }, t); RS[rig] = st; }
  function rigOut(rig, t, d = 0.2) { const s = RS[rig]; tl.fromTo(rig, { y: s.y, rotation: 0 }, { y: s.y + 1100, rotation: 6, duration: d, ease: "power2.in", ...IR }, t); hide(rig, t + d); }
  /* the hands holding a phone (flat matte, no outlines): the forearms come up from below (sleeves run past the frame edge), thumbs over the edges */
  const handsSvg = (skin, sleeve) => `<svg class="hands" width="720" height="2060" viewBox="-360 -560 720 2060" aria-hidden="true">
      <path d="M-325 1500 L-228 330 Q-224 280 -184 286 L-150 300 L-245 1500Z" fill="${sleeve}"/><path d="M325 1500 L228 330 Q224 280 184 286 L150 300 L245 1500Z" fill="${sleeve}"/>
      <path d="M-236 330 Q-252 170 -214 120 Q-196 100 -188 132 L-182 360 Q-206 380 -236 330Z" fill="${skin}"/><path d="M236 330 Q252 170 214 120 Q196 100 188 132 L182 360 Q206 380 236 330Z" fill="${skin}"/>
      <path d="M-214 260 Q-170 224 -150 196 Q-136 182 -126 196 Q-134 232 -184 292Z" fill="${skin}"/><path d="M214 260 Q170 224 150 196 Q136 182 126 196 Q134 232 184 292Z" fill="${skin}"/>
      <path d="M-196 170 Q-214 200 -206 250" stroke="rgba(0,0,0,.12)" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M196 170 Q214 200 206 250" stroke="rgba(0,0,0,.12)" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
  function touchOf(ph) { const t = document.createElement("div"); t.className = "touch"; ph.screen.append(t); return t; }
  const mkTap = (touch) => (p, t) => {
    tl.set(touch, { x: p.x, y: p.y }, t - 0.14);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.1, ease: "power2.out", ...IR }, t - 0.14);
    tl.to(touch, { scale: 0.8, duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut" }, t - 0.02);
    tl.to(touch, { opacity: 0, duration: 0.08, ease: "power1.in" }, t + 0.06);
  };

  /* ================= F.groupChat: a group chat on the held phone. Two own messages (the second one gets the replies) =================
     o = { rig, ph, chat: { name, members, m1, m2, replies: [[name, text, colour], …] }, inT, msg1, msg2, replies: [t…], out, sleeve, skin, time } */
  function groupChat(o) {
    const C = Object.assign({ replies: [] }, o.chat); o.replies = o.replies || [];   // vrati-reket r4: m2 + replies are optional (ep1 = one message, no replies)
    const ph = IPhone.create($(o.ph), { id: "gc", time: o.time || "14:12", battery: 64, glare: false });
    $(o.rig).insertAdjacentHTML("beforeend", handsSvg(o.skin, o.sleeve));
    const RH = 64, base = 200;                                             // the newest message sits at phone y ≈ base (the visible top of a low phone)
    let h = `<div class="gc"><div id="gcL" class="gcl">`;
    h += `<div class="day" style="top:${base - 280}px">Danas</div>`;
    h += `<div class="row" style="top:${base - 250}px"><div class="av" style="background:#E39A6E">H</div><div class="msg"><div class="nm" style="color:#C9703E">Haris</div><div class="tx">ko igra fifu večeras</div></div></div>`;
    h += `<div class="me" id="gm1" style="top:${base - 150}px"><div class="tx">${esc(C.m1)}</div><div class="tk">✓✓</div></div><div class="seen" id="gs1" style="top:${base - 102}px">Vidjelo 14</div>`;
    if (C.m2) h += `<div class="me" id="gm2" style="top:${base - 60}px"><div class="tx">${esc(C.m2)}</div><div class="tk">✓✓</div></div>`;
    C.replies.forEach(([n, tx, col], i) => { h += `<div class="row rp" id="gr${i}" style="top:${base + 8 + i * RH}px"><div class="av" style="background:${col}">${esc(n[0])}</div><div class="msg"><div class="nm" style="color:${col}">${esc(n)}</div><div class="tx">${esc(tx)}</div></div></div>`; });
    h += `</div><div class="hd"><div class="bk">${ico(CHEV_L, 24, "#2A6FDB", 2.6)}</div><div class="gav">R</div><div class="gn">${esc(C.name)}</div><div class="gs">${esc(C.members)}</div></div>
      <div class="ft"><div class="in">Poruka…</div><div class="mic">${ico(MIC, 22, "#6B7280", 2)}</div></div></div>`;
    ph.content.innerHTML = `<div class="lay" style="visibility:visible">${h}</div>`;
    /* the rig: in from below, a slow push; out before the cut to the chair */
    rigIn(o.rig, LOW(1.62, 770), o.inT);
    rigTo(o.rig, LOW(1.72, 740), o.inT + 0.3, Math.max(0.3, o.out - o.inT - 0.35), "sine.inOut");
    rigOut(o.rig, o.out, 0.2);
    /* the list: before m1 the old message sits at the bottom; each new item scrolls the list up so the newest stays at `base` */
    const sendIn = (sel, t) => tl.fromTo(sel, { opacity: 0, y: 30, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.2, ease: "back.out(2)", ...IR }, t);
    gsap.set(["#gm1", "#gs1", ...(C.m2 ? ["#gm2"] : []), ...C.replies.map((_, i) => `#gr${i}`)], { opacity: 0 });
    gsap.set("#gcL", { y: 260 });
    sendIn("#gm1", o.msg1); tl.fromTo("#gcL", { y: 260 }, { y: 200, duration: 0.2, ease: "power2.out", ...IR }, o.msg1);
    tl.fromTo("#gs1", { opacity: 0 }, { opacity: 1, duration: 0.15, ...IR }, o.msg1 + 0.45);
    if (!C.m2) return;
    sendIn("#gm2", o.msg2); tl.fromTo("#gcL", { y: 200 }, { y: 60, duration: 0.2, ease: "power2.out", ...IR }, o.msg2);
    /* the replies land under "+ burek"; the list scrolls only once they reach the bottom of the visible screen (phone y ≈ 680) */
    let y = 60;
    o.replies.forEach((t, i) => { tl.fromTo(`#gr${i}`, { opacity: 0, x: -30, scale: 0.9 }, { opacity: 1, x: 0, scale: 1, duration: 0.14, ease: "back.out(2.2)", ...IR }, t);
      const bottom = base + 8 + i * RH + 58 + y; if (bottom > 680) { const ny = y - (bottom - 680); tl.fromTo("#gcL", { y }, { y: ny, duration: 0.12, ease: "power2.out", ...IR }, t); y = ny; } });
  }

  const F = { $, esc, tl, IR, show, hide, flip, frameAt, LOW, rigIn, rigTo, rigOut, handsSvg, touchOf, mkTap, groupChat };
  gsap.set(["#rigA"], { autoAlpha: 0 });
  if (Z.film) Z.film(tl, F);

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
