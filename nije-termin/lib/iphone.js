/* Reusable iPhone 16 Pro frame.
   Built in points: 390×844 screen, 55pt screen radius. Scale the returned
   root with GSAP (scale / x / y) — never with CSS transforms.

   const ph = IPhone.create(hostEl, { id: "ph1", time: "03:07", battery: 3, carrier: "BH Mobile" });
   ph.content  -> put the screen's HTML here (390×844, under status bar + island)

   { bare: true } gives only the screen (status bar + home indicator): no
   titanium frame, buttons, Dynamic Island, glare or rounded corners.
*/
(function () {
  const CSS = `
  .iph{position:absolute;left:50%;top:50%;width:390px;height:844px;margin:-422px 0 0 -195px}
  .iph *{box-sizing:border-box}
  .iph-btn{position:absolute;width:4px;border-radius:2px;
    background:linear-gradient(90deg,#2a2a2c,#77777b 45%,#3b3b3e 70%,#1d1d1f)}
  .iph-btn.l{left:-13.5px}.iph-btn.r{right:-13.5px}
  .iph-btn.cc{width:3px;right:-12.5px;background:linear-gradient(90deg,#141416,#3a3a3e 50%,#141416);
    box-shadow:inset 0 0 0 .5px rgba(255,255,255,.12)}
  /* the titanium shows only in the outer 4px; the inside is bezel-black, so when Chrome mis-draws the
     bezel's rounded corner on a tilted phone, no gray can show through */
  .iph-rim{position:absolute;inset:-11px;border-radius:66px;padding:4px;
    background:linear-gradient(#030303,#030303) content-box,
      linear-gradient(140deg,#7a7a7e 0%,#38383b 14%,#5c5c60 30%,#2a2a2d 48%,#4d4d51 66%,#262629 82%,#6d6d72 100%) border-box;
    box-shadow:0 0 0 .75px #8b8b90,inset 0 0 0 1px rgba(255,255,255,.22),inset 0 0 0 2.5px #1a1a1c,
      0 6px 14px rgba(0,0,0,.28)}   /* Round 3: was 0 60px 140px .7 + 0 18px 40px .5: inside the 3D rig Chrome clipped that huge blur to a box that travelled with the phone */
  .iph-rim::after{content:"";position:absolute;inset:3px;border-radius:63px;
    box-shadow:inset 0 1px 1px rgba(255,255,255,.35),inset 0 -1px 1px rgba(0,0,0,.6)}
  .iph-bezel{position:absolute;inset:-7px;border-radius:62px;background:#030303;
    box-shadow:inset 0 0 0 1px #0f0f10}
  .iph-scr{position:absolute;inset:0;border-radius:55px;overflow:hidden;background:#000;isolation:isolate}
  .iph-content{position:absolute;inset:0}
  .iph-stb{position:absolute;top:0;left:0;right:0;height:54px;z-index:40;pointer-events:none;
    font-family:-apple-system,system-ui,sans-serif;color:#fff}
  .iph-stb .tm{position:absolute;left:0;width:132px;top:17px;text-align:center;font-weight:600;font-size:17px;
    letter-spacing:-.2px;font-feature-settings:'tnum'}
  .iph-stb .ic{position:absolute;right:0;width:132px;top:20px;display:flex;justify-content:center;align-items:center;gap:6px}
  .iph-isl{position:absolute;top:11px;left:50%;width:126px;height:37px;margin-left:-63px;border-radius:19px;background:#000;z-index:41}
  .iph-isl::after{content:"";position:absolute;right:22px;top:12px;width:13px;height:13px;border-radius:50%;
    background:radial-gradient(circle at 40% 40%,#1d2a3c 0,#0a0e15 55%,#000 70%)}
  .iph-home{position:absolute;bottom:8px;left:50%;width:139px;height:5px;margin-left:-69.5px;border-radius:3px;background:#fff;z-index:40}
  /* clip-path, not only overflow: 3D-transformed children (the barber carousel) make Chrome drop the rounded clip */
  .iph-scr{clip-path:inset(0 round 55px);-webkit-mask-image:-webkit-radial-gradient(white,black);mask-image:radial-gradient(white,black)}
  .iph.bare .iph-scr{border-radius:0;clip-path:none}
  /* the bezel ring drawn again above the screen edge: covers anti-aliasing slivers from 3D layers at the corners */
  .iph-ring{position:absolute;inset:0;border-radius:55px;box-shadow:0 0 0 7px #030303,inset 0 0 0 1.5px #030303;z-index:46;pointer-events:none}
  .iph-glare{position:absolute;inset:0;z-index:45;pointer-events:none;border-radius:55px;
    background:linear-gradient(115deg,rgba(255,255,255,.07) 0%,rgba(255,255,255,0) 28%,rgba(255,255,255,0) 70%,rgba(255,255,255,.03) 100%)}
  `;

  function injectCss() {
    if (document.getElementById("iph-css")) return;
    const s = document.createElement("style");
    s.id = "iph-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function battery(pct, id) {
    const low = pct <= 20;
    const w = Math.max(1.6, 19 * pct / 100);
    return `<svg width="27" height="13" viewBox="0 0 27 13" fill="none" aria-hidden="true">
      <rect x=".5" y=".5" width="23" height="12" rx="3.8" stroke="#fff" stroke-opacity=".38"/>
      <rect id="${id}-bat" x="2.5" y="2.5" width="${w}" height="8" rx="1.8" fill="${low ? "#FF3B30" : "#fff"}"/>
      <path d="M25 4.6v3.8c.75-.3 1.25-1.05 1.25-1.9s-.5-1.6-1.25-1.9z" fill="#fff" fill-opacity=".4"/></svg>`;
  }

  const SIGNAL = `<svg width="18" height="12" viewBox="0 0 18 12" fill="#fff" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx=".9"/><rect x="5" y="5.5" width="3" height="6.5" rx=".9"/><rect x="10" y="3" width="3" height="9" rx=".9"/><rect x="15" y="0" width="3" height="12" rx=".9"/></svg>`;
  const WIFI = `<svg width="16" height="12" viewBox="0 0 16 12" fill="#fff" aria-hidden="true"><path d="M8 2.2c2.4 0 4.6.9 6.2 2.4l1.2-1.2C13.4 1.5 10.8.5 8 .5S2.6 1.5.6 3.4l1.2 1.2C3.4 3.1 5.6 2.2 8 2.2zm0 3.3c1.5 0 2.8.5 3.9 1.4l1.2-1.2C11.7 4.4 9.9 3.8 8 3.8s-3.7.6-5.1 1.9l1.2 1.2c1.1-.9 2.4-1.4 3.9-1.4zm0 3.3c-.7 0-1.3.2-1.8.6L8 11.2l1.8-1.8c-.5-.4-1.1-.6-1.8-.6z"/></svg>`;

  function create(host, opts) {
    injectCss();
    const o = Object.assign({ id: "iph", time: "9:41", battery: 80, carrier: "", homeColor: "#fff", glare: true, bare: false }, opts);
    const el = document.createElement("div");
    el.className = o.bare ? "iph bare" : "iph";
    el.id = o.id;
    // left: Action button, volume up, volume down — right: side button, Camera Control
    const hw = o.bare ? "" : `
      <div class="iph-btn l" style="top:150px;height:32px"></div>
      <div class="iph-btn l" style="top:212px;height:60px"></div>
      <div class="iph-btn l" style="top:284px;height:60px"></div>
      <div class="iph-btn r" style="top:236px;height:94px"></div>
      <div class="iph-btn cc" style="top:500px;height:58px"></div>
      <div class="iph-rim"></div>
      <div class="iph-bezel"></div>`;
    el.innerHTML = `${hw}
      <div class="iph-scr" id="${o.id}-scr">
        <div class="iph-content" id="${o.id}-content"></div>
        <div class="iph-stb" id="${o.id}-stb">
          <div class="tm">${o.carrier ? `<span style="font-size:15px;font-weight:600">${o.carrier}</span>` : o.time}</div>
          <div class="ic">${SIGNAL}${WIFI}${battery(o.battery, o.id)}</div>
        </div>
        ${o.bare ? "" : `<div class="iph-isl" id="${o.id}-isl"></div>`}
        <div class="iph-home" id="${o.id}-home" style="background:${o.homeColor}"></div>
        ${o.glare && !o.bare ? '<div class="iph-glare"></div>' : ""}
      </div>${o.bare ? "" : '<div class="iph-ring"></div>'}`;
    host.appendChild(el);
    return {
      root: el,
      screen: el.querySelector(".iph-scr"),
      content: el.querySelector(".iph-content"),
      status: el.querySelector(".iph-stb"),
      home: el.querySelector(".iph-home"),
    };
  }

  window.IPhone = { create };
})();
