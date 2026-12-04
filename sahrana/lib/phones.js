/* lib/phones.js — sahrana: the phone SCREENS (390 × 844 pt), real DOM on their own film-time GSAP timeline.
     L  Edin's LOCK SCREEN (subota, 17:42) under the rival's cape: the lapsed-client push lands as a real iOS banner at TRUE scale
        (358 pt wide, 16 pt side margins, 22 pt radius, the Chairo chair icon on the dark rounded square = the established
        sletis-s-mora look): „Dugo se nismo vidjeli" / „Brko Barber te čeka, zakaži termin kad ti odgovara." (app truth), then the
        white stripe passes over the body line.
   tools/capture-screens.mjs renders Phones.segments(c) to JPG frames; lib/world.js maps them onto the rounded 3D iPhone. */
(function () {
  const FPS = 30;
  const fr = (x) => Math.floor(x * FPS) / FPS;
  function segments(c) {
    const seg = (id, a, b) => { const t0 = fr(a); return { id, t0, n: Math.ceil((b - t0) * FPS) + 1 }; };
    return [seg("L", c.across - 0.1, c.walkOut1 + 0.1)];
  }
  const CSS = `
  .lk{position:absolute;inset:0;overflow:hidden;background:radial-gradient(120% 70% at 50% 0%,#2a3550 0%,#101626 55%,#05070c 100%);color:#fff;font-family:Inter,-apple-system,system-ui,sans-serif}
  .lk .isl{position:absolute;left:50%;top:11px;width:126px;height:37px;margin-left:-63px;border-radius:19px;background:#000}
  .lk .sbr{position:absolute;right:30px;top:20px;display:flex;gap:6px;align-items:center}
  .lk .dt{position:absolute;left:0;right:0;top:86px;text-align:center;font-size:19px;font-weight:600;color:rgba(255,255,255,.86);letter-spacing:-.2px}
  .lk .tm{position:absolute;left:0;right:0;top:108px;text-align:center;font-size:96px;font-weight:700;letter-spacing:-3px;line-height:1;color:rgba(255,255,255,.93);font-feature-settings:'tnum'}
  .lk .nb{position:absolute;left:16px;right:16px;top:300px;border-radius:22px;background:rgba(58,60,70,.82);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.1);display:flex;align-items:flex-start;gap:11px;padding:12px 14px 13px;opacity:0;transform-origin:50% 0}
  .lk .nb .ic{width:38px;height:38px;border-radius:9px;background:#141414;box-shadow:inset 0 0 0 1px rgba(242,239,230,.2);display:flex;align-items:center;justify-content:center;flex:none;margin-top:1px}
  .lk .nb .tx{flex:1;min-width:0}
  .lk .nb .r1{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
  .lk .nb .nm{font-size:15px;font-weight:600;letter-spacing:-.2px;color:#fff}
  .lk .nb .wh{font-size:13px;color:rgba(255,255,255,.55);white-space:nowrap}
  .lk .nb .bo{position:relative;font-size:15px;line-height:1.3;color:rgba(255,255,255,.94);letter-spacing:-.1px;margin-top:1px}
  .lk .bt{position:absolute;bottom:48px;width:50px;height:50px;border-radius:25px;background:rgba(255,255,255,.12)}
  .lk .hi{position:absolute;left:50%;bottom:8px;width:134px;height:5px;margin-left:-67px;border-radius:3px;background:#fff;opacity:.85}
  .hl{position:absolute;inset:-2px -4px;overflow:hidden;pointer-events:none;opacity:0;border-radius:6px}
  .hl .sheen{position:absolute;top:-30%;bottom:-30%;left:0;background:linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.12) 30%,rgba(255,255,255,.6) 50%,rgba(255,255,255,.12) 70%,rgba(255,255,255,0) 100%)}`;

  function build(hosts, tls) {
    const Z = window.Z, c = Z.T.cues, P = Z.push;
    const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    const bat = `<svg width="26" height="12" viewBox="0 0 26 12" aria-hidden="true"><rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="#fff" stroke-opacity=".5"/><rect x="2" y="2" width="15" height="8" rx="1.6" fill="#fff"/><rect x="23.5" y="4" width="1.6" height="4" rx=".8" fill="#fff" fill-opacity=".5"/></svg>`;
    const chair = window.ChairoCTA ? window.ChairoCTA.chairSvg(26, "#F2EFE6", 52) : "";
    const tl = tls.L; tl.to({}, { duration: Z.T.total }, 0);
    hosts.L.innerHTML = `<div class="lk"><div class="isl"></div><div class="sbr">${bat}</div>
      <div class="dt">${Z.lock.date}</div><div class="tm">${Z.lock.time}</div>
      <div class="nb" id="L-nb"><span class="ic">${chair}</span><div class="tx"><div class="r1"><span class="nm">${P.title}</span><span class="wh">${P.when}</span></div>
        <div class="bo" id="L-bo">${P.body}</div></div></div>
      <span class="bt" style="left:46px"></span><span class="bt" style="right:46px"></span><div class="hi"></div></div>`;
    const nb = hosts.L.querySelector("#L-nb");
    tl.fromTo(nb, { opacity: 0, y: -24, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.32, ease: "power3.out", immediateRender: false }, c.push);
    // the white stripe over the body line (the text keeps its colour)
    const bo = hosts.L.querySelector("#L-bo"), w = document.createElement("span"); w.className = "hl"; bo.appendChild(w);
    const sh = document.createElement("span"); sh.className = "sheen"; w.appendChild(sh);
    const Wd = 280, BW = 90; sh.style.width = `${BW}px`; gsap.set(sh, { skewX: -20 });
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0, immediateRender: false }, c.pushStripe);
    tl.fromTo(sh, { x: -BW - 40 }, { x: Wd + 40, duration: 0.7, ease: "power2.inOut", immediateRender: false }, c.pushStripe);
    tl.fromTo(w, { opacity: 1 }, { opacity: 0, duration: 0, immediateRender: false }, c.pushStripe + 0.7);
  }
  window.Phones = { segments, build, FPS };
})();
