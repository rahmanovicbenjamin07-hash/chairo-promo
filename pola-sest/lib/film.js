/* lib/film.js: the DOM layer over the drawn world, every frame a pure function of t (window.__frameHooks), + the glass outro (outro A).
     E  Emir's phone, the proven hand rig: Wednesday (home → Chairo → the full day → Obavijesti me → Na listi čekanja), Friday (the push on his lock screen)
     S  Kenan's phone on its stand on the counter, in the world (W2.KPH): Termin otkazan, Novi termin
     the ◀◀ rewind (twice) */
(function () {
  const Z = window.Z, c = Z.T.cues, W2 = window.W2, { clamp, lerp, eo, E, proj } = W2, $ = (s) => document.querySelector(s), IR = { immediateRender: false };
  const tl = gsap.timeline({ paused: true }); tl.to({}, { duration: Z.T.total }, 0);
  const hooks = (window.__frameHooks = window.__frameHooks || []), host = $("#phones"), S = P2.SKIN;
  { const st = document.createElement("style"); st.textContent = App.css; document.head.appendChild(st); } Screens.injectCss();
  const css = (id, k, v) => { const e = document.getElementById(id); if (e && e.style[k] !== v) e.style[k] = v; };
  const vis = (el, on) => { const v = on ? "visible" : "hidden"; if (el.style.visibility !== v) el.style.visibility = v; };
  const place = (el, x, y, s, r) => { el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(4)})`; };
  /* Emir's hand: his blue puffer sleeve */
  const mk = (pid, time, html) => { const R = HandPhone.create({ skin: [S.a, "#E0AE86"], sleeve: ["#2E6F8E", "#235871"] }), ph = IPhone.create(R.screenHost, { id: pid, time, battery: 64 }); ph.content.innerHTML = html; host.appendChild(R.el);
    const d = document.createElement("div"); d.className = "touch"; ph.screen.append(d); return { el: R.el, dot: d }; };
  const rW = mk("pw", "11:20", App.home("w") + App.step3("w") + App.splash("w")), rP = mk("pp", "", App.lock("q") + App.cn("qfree", Z.push.free));
  const dot = (d, x, y, t, at) => { const a = t - (at - 0.14), on = a >= 0 && a < 0.3; d.style.opacity = on ? Math.min(1, a / 0.08, (0.3 - a) / 0.08).toFixed(2) : "0"; if (on) d.style.transform = `translate(${x}px,${y}px) scale(${(t < at ? lerp(1.3, 1, clamp(a / 0.1)) : 0.82).toFixed(3)})`; };
  hooks.push((t) => {
    /* Wednesday */
    const on = t >= c.phUp && t < c.phDown + 0.25; vis(rW.el, on);
    if (on) { const u = eo(clamp((t - c.phUp) / 0.3)), dn = E(c.phDown, c.phDown + 0.24, t, (x) => x * x), z = E(c.zoom, c.zoom + 0.42, t);
      const sc = lerp(1.62, 1.8, z), px = lerp(600, 560, z), py = lerp(1330, 850, z);
      place(rW.el, px + 40 * (1 - u), py + 900 * (1 - u) + 1300 * dn, sc, lerp(6 * (1 - u) + 1.5, 0, z));
      css("wic", "opacity", t >= c.tapI - 0.04 && t < c.tapI + 0.1 ? "0.6" : "1"); dot(rW.dot, t < c.launch + 0.3 ? App.ICON.x : 195, t < c.launch + 0.3 ? App.ICON.y : 658, t, t < c.launch + 0.3 ? c.tapI : c.tapW);
      const k = E(c.launch, c.launch + 0.16, t, eo), open = t >= c.open; css("wsp", "visibility", k > 0 && t < c.open + 0.14 ? "inherit" : "hidden"); css("wsp", "transformOrigin", `${App.ICON.x}px ${App.ICON.y}px`); css("wsp", "transform", `scale(${(0.16 + 0.84 * k).toFixed(3)})`); css("wsp", "borderRadius", `${(90 * (1 - k)).toFixed(0)}px`); css("wsp", "opacity", (1 - E(c.open, c.open + 0.14, t)).toFixed(2));
      css("wstep", "visibility", open ? "inherit" : "hidden");
      const j = t >= c.joined, pr = t >= c.tapW - 0.04 && t < c.tapW + 0.08; css("wbell", "visibility", j || !open ? "hidden" : "inherit"); css("wbell", "transform", `translateX(-50%) scale(${pr ? 0.95 : 1})`); css("wjoin", "visibility", j ? "inherit" : "hidden"); css("wjoin", "transform", `scale(${lerp(0.9, 1, E(c.joined, c.joined + 0.16, t, eo)).toFixed(3)})`);
      const q = clamp((t - c.full) / 0.45); css("wswp", "opacity", q > 0 && q < 1 ? "1" : "0"); css("wswp", "transform", `translateX(${(-60 + 330 * q).toFixed(0)}px) skewX(-18deg)`); }
    /* Friday: the push */
    const o2 = t >= c.big + 0.06 && t < c.small + 0.22; vis(rP.el, o2);
    if (o2) { const u = eo(clamp((t - c.big - 0.06) / 0.28)), dn = E(c.small, c.small + 0.2, t, (x) => x * x); place(rP.el, 575, 1385 + 1000 * (1 - u) + 1300 * dn, 1.95, 5 * (1 - u));
      const p = E(c.push, c.push + 0.2, t, eo); css("qfree", "opacity", Math.min(1, p * 1.4).toFixed(2)); css("qfree", "transform", `translateY(${lerp(200, 236, p).toFixed(1)}px) scale(${(lerp(0.92, 1, p) * (t >= c.tapP - 0.03 && t < c.tapP + 0.07 ? 0.96 : 1)).toFixed(3)})`); dot(rP.dot, 200, 285, t, c.tapP); }
  });
  /* Kenan's phone in the world */
  { const el = document.createElement("div"); el.style.cssText = "position:absolute;left:0;top:0;width:0;height:0;visibility:hidden"; el.innerHTML = `<svg width="1" height="1" style="position:absolute;overflow:visible"><path d="M-70 200 H70 L104 470 H-104Z" fill="#23262B"/><rect x="-176" y="448" width="352" height="34" rx="15" fill="#2F333A"/></svg><div id="phS" style="position:absolute;left:-195px;top:-422px;width:390px;height:844px"></div>`; host.appendChild(el);
    const ph = IPhone.create($("#phS"), { id: "ps", time: "17:30", battery: 81 }); ph.content.innerHTML = App.home("s", 3) + App.cn("scan", Z.push.cancel) + App.cn("snov", Z.push.novi);
    hooks.push((t) => { const K = W2.KPH, C = W2.curC, d = K.z - C.z, on = W2.kphOn(t) && d > 20; vis(el, on); if (!on) return;
      const k = 1000 / d, [x, y] = proj(K.z, K.x, K.y, C); place(el, x, y, K.s * k, 0); const st = $("#phS .tm"); if (st) { const v = t >= c.novi - 0.4 ? "17:32" : "17:30"; if (st.textContent !== v) st.textContent = v; }
      const b = (id, a, z) => { const p = E(a, a + 0.22, t, eo), o = E(z, z + 0.18, t); css(id, "opacity", p > 0 && o < 1 ? "1" : "0"); css(id, "transform", `translateY(${lerp(-90, 56, p) - 150 * o}px)`); }; b("scan", c.cancel, c.cancel + 9); b("snov", c.novi, c.novi + 9); if (t >= c.phone2 - 0.1) css("scan", "opacity", "0"); }); }
  /* the ◀◀ rewind: 1 = to Wednesday, 2 = the same device, shorter */
  { let was = ""; hooks.push((t) => { const a = t >= c.rew && t < c.wed + 0.1, b = t >= c.rew2 && t < c.wed2 + 0.08, on = a || b, key = on ? `${t}` : "0"; if (key === was) return; was = key;
      $("#vhs").style.visibility = on ? "visible" : "hidden"; $("#vhs").style.opacity = on ? "1" : "0"; $("#vhsA").parentNode.style.opacity = (a && t >= c.wed) || (b && t >= c.wed2) ? "0" : "1";
      const u = t - (a ? c.rew : c.rew2); $("#vhsBars").style.transform = `translateY(${((u * 2400) % 380 - 380).toFixed(1)}px)`; $("#stage").style.transform = on ? `translateX(${(Math.sin(t * 90) * 6).toFixed(2)}px) skewX(${(Math.sin(t * 47) * 1.2).toFixed(2)}deg) scale(1.035)` : "none"; }); }
  { const f = $("#flash"); hooks.push((t) => { const q = t - c.shot; f.style.opacity = q >= 0 && q < 0.16 ? (0.75 * (1 - q / 0.16)).toFixed(2) : "0"; }); }
  /* the end: glass over the still-playing shop */
  { const L = Z.endCta.lines, q = $("#endq"); q.innerHTML = L.map((l, i) => `<div class="ln big" id="eq${i}" style="top:${[560, 660, 850, 950, 1050][i]}px">${l.replace(/(\S)([.?])$/, '<span style="letter-spacing:-0.1em">$1</span>$2')}</div>`).join("");
    tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, c.cta);
    tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", ...IR }, c.cta + 0.1); }
  window.__timelines = window.__timelines || {}; window.__timelines["main"] = tl;
})();
