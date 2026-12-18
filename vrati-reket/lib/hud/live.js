/* lib/hud/live.js: a GENERIC live-stream overlay (ep4+; no TikTok / Instagram look or branding). Screen-fixed DOM over the film,
   under the counter HUD (z 72) and the speech bubbles (z 54): z 53.
     top-left (under the PLAĆENO strip)  the red LIVE pill + the viewer count (an eye) + the tip ticker (BAKŠIŠ +n KM)
     bottom-left (y ~1230–1600)            the chat: clean initial avatars, a username, a short comment; tips are gold rows
     right (x ~850–1000)                   floating hearts
   Everything is a pure function of t (seek-safe): LiveHUD.mount(cfg) builds the DOM and registers a frame hook (window.__frameHooks).
   cfg = {
     on: [t0, t1]                    the overlay shows from t0 (slams on) to t1
     viewers: [[t, n], …]            keyframes (linear between), the count is printed with HUD-style "8.400" (tight separator)
     tips: [[t, n], …]               the BAKŠIŠ ticker total (KM)
     hearts: [[t, perSecond], …]     the heart rate (step function)
     msgs: [{ t, u, m, c, tip, spam, mama }, …]   one chat row each (u = username, m = comment, c = avatar colour, tip = "+20 KM")
     block: t                        every spam row is wiped out of the chat at t (one wipe, 0.25 s); later spam rows never show
     pulse: [t, …]                   the viewer pill pops (a jump)
     dim: [[t0, t1], …]              the overlay drops to 0.35 opacity (a quiet beat, a close-up)
     hide: [[t0, t1], …]             the overlay is gone (an end card, a recap)
   } */
(function () {
  const css = `
  #lv { position:absolute; inset:0; z-index:53; pointer-events:none; font-family:'Plus Jakarta Sans',sans-serif; visibility:hidden; }
  #lv .pill { position:absolute; left:30px; height:62px; border-radius:16px; display:flex; align-items:center; gap:12px; padding:0 20px; font-weight:800; font-size:34px; letter-spacing:-.3px; color:#fff; white-space:nowrap; }
  #lvL { top:330px; background:#E5484F; box-shadow:0 6px 18px rgba(0,0,0,.25); letter-spacing:1.5px !important; }
  #lvL i { width:16px; height:16px; border-radius:50%; background:#fff; display:block; }
  #lvV { top:404px; background:rgba(11,11,11,.55); }
  #lvK { top:552px; background:#FFD95E; color:#141414 !important; border:4px solid #141414; box-sizing:border-box; font-variant-numeric:tabular-nums; }
  #lvT { top:478px; background:#FFD95E; color:#141414 !important; border:4px solid #141414; height:62px; box-sizing:border-box; }
  #lv .nd { letter-spacing:-.1em; }
  #lvC { position:absolute; left:30px; top:1296px; width:690px; height:350px; overflow:hidden; }
  #lv .lvrow { position:absolute; left:0; bottom:0; width:690px; display:flex; align-items:flex-start; gap:16px; padding:8px 12px; border-radius:22px; box-sizing:border-box; visibility:hidden; }
  #lv .lvrow .lvav { flex:none; width:58px; height:58px; border-radius:50%; color:#fff; font:800 30px/58px 'Plus Jakarta Sans',sans-serif; text-align:center; box-shadow:inset 0 0 0 3px rgba(255,255,255,.35); }
  #lv .lvrow .lvtx { min-width:0; }
  #lv .lvrow .lvun { font:700 25px/1.1 'Plus Jakarta Sans',sans-serif; color:rgba(255,255,255,.78); letter-spacing:-.2px; text-shadow:0 2px 6px rgba(0,0,0,.55); }
  #lv .lvrow .lvms { font:800 36px/1.12 'Plus Jakarta Sans',sans-serif; color:#fff; letter-spacing:-.6px; text-shadow:0 2px 3px rgba(0,0,0,.5),0 4px 16px rgba(0,0,0,.45); }
  #lv .lvrow.tip { background:rgba(255,217,94,.92); }
  #lv .lvrow.tip .lvun { color:rgba(20,20,20,.7); text-shadow:none; } #lv .lvrow.tip .lvms { color:#141414; text-shadow:none; }
  #lv .lvrow.spam .lvms { color:#FF8A8A; }
  #lv .lvrow.mama { background:rgba(124,94,166,.88); }
  #lv .lvrow.sys .lvav { display:none; } #lv .lvrow.sys .lvun { display:none; } #lv .lvrow.sys .lvms { font:600 italic 28px/1.2 'Plus Jakarta Sans',sans-serif; color:rgba(255,255,255,.72); }   /* ep4 V2: "x je napustio/la lajv" (no avatar, grey) */
  #lv .lvrow.big .lvms { font-size:46px; color:#FFE9A8; }   /* ep4 V2: the chat explodes (caps) */
  #lv .lvrow.mama .lvms { color:#fff; }
  #lvH { position:absolute; left:0; top:0; width:1080px; height:1920px; overflow:visible; }
  `;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const tight = (h) => h.replace(/(\d)([.,])(?=\d)/g, '<span class="nd">$1$2</span>');
  const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const key = (K, t) => { if (!K || !K.length) return 0; if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const [a, va] = K[i - 1], [b, vb] = K[i], q = (t - a) / (b - a); return va + (vb - va) * q * q * (3 - 2 * q); } return K[K.length - 1][1]; };
  const step = (K, t) => { let v = 0; for (const [a, r] of K || []) if (t >= a) v = r; return v; };
  const hsh = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
  const HEART = "M0 30 C-50 -4 -34 -44 -9 -33 Q-2 -30 0 -21 Q2 -30 9 -33 C34 -44 50 -4 0 30Z", HC = ["#E5484F", "#FF6FA0", "#FFB13B", "#E5484F", "#B57BFF"];
  const NH = 26;
  let C, el = {}, RH = 102;
  function mount(cfg) {
    C = cfg; C.msgs = C.msgs || [];
    document.head.appendChild(Object.assign(document.createElement("style"), { textContent: css }));
    const root = document.getElementById("root");
    const eye = `<svg width="34" height="34" viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" fill="none" stroke="#fff" stroke-width="2.4"/><circle cx="12" cy="12" r="3.4" fill="#fff"/></svg>`;
    const rows = C.msgs.map((q, i) => `<div class="lvrow${q.tip ? " tip" : ""}${q.spam ? " spam" : ""}${q.mama ? " mama" : ""}${q.sys ? " sys" : ""}${q.big ? " big" : ""}" id="lvr${i}"><div class="lvav" style="background:${q.c || "#3F7F78"}">${esc((q.u || "?")[0].toUpperCase())}</div><div class="lvtx"><div class="lvun">${esc(q.u)}${q.tip ? ` · <b style="color:#2F8A4E">${tight(esc(q.tip))}</b>` : ""}</div><div class="lvms">${tight(esc(q.m))}</div></div></div>`).join("");
    /* under the speech bubbles: #lv goes into #bub's stacking context, right before it */
    const bub = document.getElementById("bub"); (bub || root).insertAdjacentHTML(bub ? "beforebegin" : "beforeend", `<div id="lv" data-layout-ignore><div class="pill" id="lvL"><i></i>LIVE</div><div class="pill" id="lvV">${eye}<span id="lvVn">0</span></div><div class="pill" id="lvT">BAKŠIŠ +<span id="lvTn">0</span> KM</div><div class="pill" id="lvK"><svg width="30" height="30" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="none" stroke="#141414" stroke-width="2.6"/><path d="M12 7v5.5l3.5 2" fill="none" stroke="#141414" stroke-width="2.6" stroke-linecap="round"/></svg><span id="lvKn"></span></div>
      <div id="lvC">${rows}</div><svg id="lvH" viewBox="0 0 1080 1920">${Array.from({ length: NH }, (_, i) => `<path id="lvh${i}" d="${HEART}" fill="${HC[i % HC.length]}" stroke="#FBF8F0" stroke-width="5" opacity="0"/>`).join("")}</svg></div>`);
    ["lv", "lvL", "lvV", "lvVn", "lvT", "lvTn", "lvC", "lvK", "lvKn"].forEach((k) => { el[k] = document.getElementById(k); });
    el.lvrows = C.msgs.map((_, i) => document.getElementById(`lvr${i}`)); el.hearts = Array.from({ length: NH }, (_, i) => document.getElementById(`lvh${i}`));
    window.__frameHooks = (window.__frameHooks || []).concat([pose]);
  }
  const st = (e, k, v) => { const q = "__" + k; if (e[q] !== v) { e.style[k] = v; e[q] = v; } };
  const html = (e, v) => { if (e.__h !== v) { e.innerHTML = v; e.__h = v; } };
  function pose(t) {
    /* rows wrap to 2 lines when long: measured on the first frame (the fonts are loaded by then) */
    const [t0, t1] = C.on, hidden = (C.hide || []).some(([a, b]) => t >= a && t < b), on = t >= t0 && t < t1 && !hidden;
    /* display, not visibility: the rows set their own visibility:visible, which would show through a hidden parent (ep4 V2 render bug) */
    st(el.lv, "visibility", "visible"); st(el.lv, "display", on ? "block" : "none"); if (!on) return;
    if (!el.h) el.h = el.lvrows.map((r) => Math.max(80, r.offsetHeight || 80) + 10);   // measured on the first shown frame
    const dim = (C.dim || []).some(([a, b]) => t >= a && t < b);
    st(el.lv, "opacity", dim ? "0.35" : "1");
    /* the slam: the LIVE pill big → 1, the others slide in */
    const u = clamp((t - t0) / 0.18), sl = 1.9 - 0.9 * u * u;
    st(el.lvL, "transform", `scale(${sl.toFixed(3)}) rotate(${(-6 * (1 - u)).toFixed(2)}deg)`); st(el.lvL, "transformOrigin", "0 50%");
    const blinkDot = (Math.floor(t * 2) % 2) ? "0.45" : "1"; st(el.lvL.firstChild, "opacity", blinkDot);
    const v2 = clamp((t - t0 - 0.12) / 0.2), v3 = clamp((t - t0 - 0.2) / 0.2);
    st(el.lvV, "transform", `translateX(${(-360 * (1 - v2) * (1 - v2)).toFixed(1)}px)`); st(el.lvT, "transform", `translateX(${(-420 * (1 - v3) * (1 - v3)).toFixed(1)}px)`);
    /* the viewer count (+ a pop on each pulse) */
    let pop = 0; for (const p of C.pulse || []) { const q = (t - p) / 0.3; if (q >= 0 && q < 1) pop = Math.max(pop, Math.sin(Math.PI * q)); }
    html(el.lvVn, tight(fmt(key(C.viewers, t)))); if (pop) st(el.lvV, "transform", `scale(${(1 + 0.14 * pop).toFixed(3)})`);
    /* the live clock pill: the time of day jumps (03:00 …), it pops yellow on each jump */
    let kv = "", kt = -9; for (const [a, v] of C.clock || []) if (t >= a) { kv = v; kt = a; }
    html(el.lvKn, kv); st(el.lvK, "display", kv ? "flex" : "none"); const kp = clamp((t - kt) / 0.3); st(el.lvK, "transformOrigin", "0 50%"); st(el.lvK, "transform", `scale(${(1 + 0.35 * Math.sin(Math.PI * kp)).toFixed(3)})`);
    const tip = key(C.tips, t); html(el.lvTn, tight(fmt(tip)));
    let tp = 0; for (const p of C.tipPops || []) { const q = (t - p) / 0.25; if (q >= 0 && q < 1) tp = Math.max(tp, Math.sin(Math.PI * q)); }
    if (v3 >= 1) st(el.lvT, "transform", `scale(${(1 + 0.12 * tp).toFixed(3)})`); st(el.lvT, "transformOrigin", "0 50%");
    /* the chat: newest at the bottom; a new row pushes the stack up (0.16 s); spam is wiped at C.block */
    const B = C.block ?? Infinity, wipe = clamp((t - B) / 0.25);
    const vis = []; C.msgs.forEach((q, i) => { if (t >= q.t && !(q.spam && (q.t >= B || wipe >= 1))) vis.push(i); });
    const show = new Set(vis.slice(-6));
    let y = 0; const out = [];
    for (let k = vis.length - 1; k >= 0 && k >= vis.length - 6; k--) { const i = vis[k], q = C.msgs[i], a = clamp((t - q.t) / 0.16), h = el.h[i]; out.push([i, y, a]); y += h * (k === vis.length - 1 ? a : 1); }
    /* after the wipe the stack closes the gaps over 0.2 s (the spam rows' heights shrink to 0) */
    el.lvrows.forEach((r, i) => { if (!show.has(i)) st(r, "visibility", "hidden"); });
    const spamV = C.msgs.map((q, i) => (q.spam && q.t < B && t >= q.t && wipe < 1 ? i : -1)).filter((i) => i >= 0);
    let yy = 0;
    for (const [i, , a] of out) {
      const r = el.lvrows[i], q = C.msgs[i], isSpam = spamV.includes(i), h = el.h[i] * (isSpam ? 1 - clamp((t - B - 0.12) / 0.16) : 1) * (i === out[0][0] ? a : 1);
      const newest = i === out[0][0], dy = newest ? (1 - a) * el.h[i] : 0;   /* the newest row rises from below the chat's bottom edge while the stack moves up */
      st(r, "visibility", yy > 350 ? "hidden" : "visible");
      const wx = isSpam && t >= B ? -760 * wipe * wipe : 0, fade = isSpam && t >= B ? 1 - wipe : 1;
      st(r, "transform", `translate(${wx.toFixed(1)}px,${(dy - yy).toFixed(1)}px)`); st(r, "transformOrigin", "0 100%");
      st(r, "opacity", String(+(Math.min(a * 1.5, 1) * fade * (yy > 250 ? clamp(1 - (yy - 250) / 100) : 1)).toFixed(3)));
      yy += h;
    }
    /* the hearts: each slot respawns on its own 1.6 s cycle while the rate is high enough (a pure function of t) */
    const rate = step(C.hearts, t);
    el.hearts.forEach((h, i) => {
      const per = 1.6, ph = hsh(i, 2) * per, cyc = Math.floor((t + ph) / per), q = ((t + ph) % per) / per, live = i < rate * per && cyc * per - ph >= t0;
      if (!live) { if (h.__o !== 0) { h.setAttribute("opacity", 0); h.__o = 0; } return; } h.__o = 1;
      const x = 930 + 70 * (hsh(i, cyc) - 0.5) + 36 * Math.sin(q * 6 + i), yv = 1640 - 560 * q, sc = (0.7 + 0.5 * hsh(cyc, i)) * Math.min(1, q * 6);
      h.setAttribute("transform", `translate(${x.toFixed(1)} ${yv.toFixed(1)}) scale(${sc.toFixed(3)}) rotate(${(14 * Math.sin(q * 5 + i)).toFixed(1)})`); h.setAttribute("opacity", (q < 0.75 ? 1 : (1 - q) / 0.25).toFixed(2));
    });
  }
  window.LiveHUD = { mount, pose, fmt };
})();
