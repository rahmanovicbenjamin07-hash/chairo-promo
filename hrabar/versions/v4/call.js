/* lib/call.js: the two other pictures of the phone in "Hrabar": somebody calls, and the dark lock screen. Our own look, no copied call app. 390 x 844 pt, like lib/offer.js.
   Only a name: no photo, no number, no club.   Call.html(id, name) → markup;  Call.pose(id, t, { ring, dec, dark, ringAt }) */
(function () {
  const st = document.createElement("style"); st.textContent = `
  .cll,.lck{position:absolute;left:0;top:0;width:390px;height:844px;overflow:hidden;font-family:"Plus Jakarta Sans",sans-serif;color:#fff;text-align:center;-webkit-font-smoothing:antialiased}
  .cll{background:linear-gradient(#262C3A,#12151C 62%)}.lck{background:linear-gradient(#0D0F14,#07080B)}
  .cll div,.lck div{position:absolute;left:0;right:0;white-space:nowrap}
  .cll .k{top:214px;font-weight:600;font-size:25px;line-height:30px;color:rgba(255,255,255,.74)}
  .cll .n{top:246px;font-weight:800;font-size:91px;line-height:112px;letter-spacing:-4px}
  .cll svg{position:absolute;left:0;top:0}
  .lck .c{top:196px;font-weight:700;font-size:104px;line-height:112px;letter-spacing:-4px;color:rgba(255,255,255,.86)}.lck .d{top:172px;font-weight:600;font-size:20px;line-height:26px;color:rgba(255,255,255,.6)}`;
  document.head.appendChild(st);
  const REC = "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z";
  const NO = [97, 676], YES = [293, 676], R = 47;
  const btn = (id, [x, y], col, rot) => `<g transform="translate(${x} ${y})"><circle id="${id}h" r="${R}" fill="${col}" opacity="0"/><g id="${id}"><circle r="${R}" fill="${col}"/><path d="${REC}" fill="#fff" transform="rotate(${rot}) scale(1.85) translate(-12 -12)"/></g></g>`;
  const html = (p, name) => `<div class="lck" id="${p}L" style="opacity:0"><div class="d">Ponedjeljak, 11. januar</div><div class="c">8:01</div></div>
    <div class="cll" id="${p}C"><div class="k">dolazni poziv</div><div class="n">${name}</div><svg width="390" height="844">${btn(p + "N", NO, "#E5484D", 135)}${btn(p + "Y", YES, "#2FAE63", 0)}</svg></div>`;
  const cl = (v) => Math.max(0, Math.min(1, v)), set = (e, k, v) => { if (e.getAttribute(k) !== v) e.setAttribute(k, v); }, $ = (i) => document.getElementById(i);
  function pose(p, t, c) {
    const on = t < c.dark, C = $(p + "C"), L = $(p + "L"); if (C.__v !== on) { C.style.opacity = on ? 1 : 0; C.__v = on; } if (L.__v !== !on) { L.style.opacity = on ? 0 : 1; L.__v = !on; } if (!on) return;
    /* the green one breathes with every ring, a soft ring runs out from it; the red one goes down under the finger */
    const q = c.wave(t), u = q < 0 ? 0 : Math.sin(Math.PI * q); set($(p + "Y"), "transform", `scale(${(1 + 0.055 * u).toFixed(4)})`); set($(p + "Yh"), "opacity", (q < 0 ? 0 : 0.34 * (1 - q)).toFixed(3)); set($(p + "Yh"), "transform", `scale(${(1 + 0.5 * Math.max(0, q)).toFixed(4)})`);
    const d = cl((t - c.dec + 0.04) / 0.05); set($(p + "N"), "transform", `scale(${(1 - 0.12 * d).toFixed(4)})`); set($(p + "N"), "opacity", (1 - 0.25 * d).toFixed(3));
  }
  window.Call = { html, pose, NO, YES, R };
})();
