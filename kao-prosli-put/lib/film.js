/* lib/film.js: in front of the drawn world, on one paused root timeline: the held phone (lib/handphone.js, the proven grip, unchanged), the red cape wipe, the glass outro. Pure functions of t. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, { E, e3, eo, lin, lerp, clamp, inW, LS } = W2, $ = (s) => document.querySelector(s);
  const tl = gsap.timeline(); tl.to({}, { duration: T.total }, 0);   /* story time; the root below plays it T.speed times faster */
  const set = (e, k, v) => { if (typeof e === "string") e = $(e); const q = "__" + k; if (e[q] !== v) { e.style[k] = v; e[q] = v; } };
  const st = document.createElement("style"); st.textContent = ChairoApp.css + `.ch,.ch *{font-family:"Inter",sans-serif}`; document.head.appendChild(st);
  const PH = { s: 1.44, y: 1000 };
  const phone = (id, time) => { const R = HandPhone.create({ skin: ["#E4AE84", "#CB9268"], sleeve: ["#DDA67B", "#DDA67B"] }); R.el.style.visibility = "inherit"; $("#hK").appendChild(R.el); const ph = IPhone.create(R.screenHost, { id, time, battery: 72, glare: false }); return { R, ph }; };
  const A = phone("pa", "17:36"), D = phone("pd", "17:02");
  A.ph.content.innerHTML = AppB.html("a", { days: [["NED", 20], ["PON", 21], ["UTO", 22], ["SRI", 23], ["ČET", 24], ["PET", 25], ["SUB", 26]], mon: "Decembar 2026", code: "KT7RM4", time: "Uto 22.12. · 17:00 – 17:40" });
  D.ph.content.innerHTML = AppB.html("d", { days: [["NED", 10], ["PON", 11], ["UTO", 12], ["SRI", 13], ["ČET", 14], ["PET", 15], ["SUB", 16]], mon: "Januar 2027", code: "WPQ3HD", time: "Uto 12.1. · 17:00 – 17:40", note: 1 });
  set("#dEm", "display", "none"); set("#dCp", "transform", "translateY(646px)");
  { const s = document.createElement("span"); s.className = "sweep2"; s.id = "dSw"; s.style.width = "110px"; s.style.setProperty("--wo", 0.3); $("#dNc").appendChild(s); }
  const tap = (id, taps, t) => { const q = taps.find(([a]) => t > a - 0.12 && t < a + 0.16); set(id, "opacity", q ? (E(q[0] - 0.12, q[0] - 0.04, t, lin) * (1 - E(q[0] + 0.06, q[0] + 0.16, t, lin))).toFixed(2) : "0"); if (q) set(id, "transform", `translate(${q[1][0]}px,${q[1][1]}px) scale(${(1.25 - 0.35 * E(q[0] - 0.12, q[0], t, eo)).toFixed(3)})`); };
  const press = (sel, a, t) => set(sel, "transform", `scale(${(1 - 0.05 * (t > a - 0.06 && t < a + 0.1 ? Math.sin((t - a + 0.06) / 0.16 * Math.PI) : 0)).toFixed(3)})`);
  /* the note is typed letter by letter at one even pace, ahead of the voice (round 4) */
  const N = Z.note.a;
  function appA(t) {
    const sh = E(c.tapAdd + 0.02, c.tapAdd + 0.26, t, eo) * (1 - E(c.tapSave + 0.03, c.tapSave + 0.24, t, e3)), sv = t >= c.tapSave + 0.03;
    set("#aSh", "transform", `translateY(${(540 * (1 - sh)).toFixed(1)}px)`); set("#aSh", "visibility", sh > 0.001 ? "inherit" : "hidden"); set("#aDm", "opacity", (0.6 * sh).toFixed(2));
    const n = clamp(Math.floor((t - c.type) / (c.typeE - c.type) * N.length) + 1, 0, N.length), s = N.slice(0, n), e = $("#aTy"); if (e.textContent !== s) { e.textContent = s; $("#aCn").textContent = `${s.length}/1000`; } set("#aPh", "visibility", n ? "hidden" : "inherit"); set("#aSv", "opacity", n ? "1" : "0.45"); set("#aCa", "opacity", (t - c.tapAdd) % 1 < 0.6 || n < N.length ? "1" : "0");
    set("#aEm", "display", sv ? "none" : "block"); set("#aNt", "display", sv ? "block" : "none"); set("#aNc", "height", sv ? "104px" : "62px"); set("#aCp", "transform", `translateY(${sv ? 646 : 604}px)`);
    press("#aAd", c.tapAdd, t); press("#aSv", c.tapSave, t); tap("#aTp", [[c.tapAdd, AppB.at.add], [c.tapSave, AppB.at.save]], t);
  }
  const put = (o, y, rot, f, t) => set(o.R.el, "transform", `translate(540px,${(y).toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${(PH.s * f).toFixed(4)})`);
  /* the red cape whipped across the frame: it covers everything at c.day2 */
  { let f = ""; for (let i = 0; i < 7; i++) f += `<path d="M${180 + i * 250} -100 Q${120 + i * 250} 700 ${230 + i * 250} 1100 T${170 + i * 250} 2050" stroke="rgba(0,0,0,.11)" stroke-width="${46 - (i % 3) * 12}" fill="none"/><path d="M${260 + i * 250} -100 Q${200 + i * 250} 700 ${310 + i * 250} 1100 T${250 + i * 250} 2050" stroke="rgba(255,255,255,.10)" stroke-width="22" fill="none"/>`;
    $("#wipe").innerHTML = `<svg id="wpS" width="1900" height="1920" viewBox="0 0 1900 1920" style="position:absolute;left:0;top:0;overflow:visible"><path d="M120 -60 Q0 300 90 620 Q170 960 30 1260 Q-60 1600 130 1990 H1790 Q1900 1640 1770 1300 Q1690 980 1830 640 Q1910 300 1760 -60Z" fill="#C8343B"/>${f}</svg>`; }
  (window.__frameHooks = window.__frameHooks || []).push((t) => {
    const wq = (t - c.capeW) / 0.6, wOn = wq > 0 && wq < 1; set("#wipe", "visibility", wOn ? "visible" : "hidden"); if (wOn) set("#wpS", "transform", `translateX(${lerp(-1900, 1080, wq).toFixed(1)}px) skewX(${(-6 + 5 * Math.sin(wq * 9)).toFixed(2)}deg)`);
    const aOn = t >= c.phUp && t < c.day2, dOn = t >= c.ph2 && t < c.ph2D + 0.3; set("#hK", "visibility", aOn || dOn ? "visible" : "hidden"); set(A.R.el, "display", aOn ? "block" : "none"); set(D.R.el, "display", dOn ? "block" : "none");
    if (aOn) { const q = E(c.phUp, c.phUp + 0.34, t, eo), z = E(c.tapAdd + 0.1, c.tapAdd + 0.6, t, e3), dn = E(c.capeW - 0.02, c.day2, t, (x) => x * x); put(A, PH.y + 1300 * (1 - q) + 90 * z + 300 * dn, -5 * (1 - q), lerp(1, 1.3, z), t); appA(t); }
    if (dOn) { const q = E(c.ph2, c.ph2 + 0.3, t, eo) * (1 - E(c.ph2D, c.ph2D + 0.28, t, (x) => x * x)), z = E(c.ph2 + 0.24, c.ph2 + 0.7, t, e3) * (1 - E(c.ph2D - 0.1, c.ph2D + 0.2, t, e3)); put(D, PH.y + 1450 * (1 - q) + 90 * z, -5 * (1 - q), lerp(1, 1.3, z) + 0.04 * E(c.ph2 + 0.5, c.ph2D, t, lin), t); const s = E(c.sweep, c.sweep + 0.9, t, lin); set("#dSw", "opacity", s > 0 && s < 1 ? Math.sin(s * Math.PI).toFixed(2) : "0"); set("#dSw", "transform", `translateX(${lerp(-110, 370, s).toFixed(1)}px) skewX(-18deg)`); }
  });
  { const X = Z.endCta; $("#eq0").textContent = X.lines[0]; $("#eq1").textContent = X.lines[1]; $("#eq2").innerHTML = X.lines[2].replace("”.", `<span style="letter-spacing:-0.16em">”</span>.`); $("#eq5").textContent = X.barber;
    tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", immediateRender: false }, c.cta); tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", immediateRender: false }, c.cta + 0.1); }
  window.__timelines = window.__timelines || {}; { const root = gsap.timeline({ paused: true }); tl.timeScale(T.speed || 1); root.add(tl, 0); window.__story = tl; window.__timelines.main = root; }
})();
