/* lib/hud/hud.js: the "Vrati reket" series HUD (DOM over the world, on the film's ONE paused timeline). Flat matte sticker look
   (cream, a 6 px ink border, a hard ink shadow), Plus Jakarta Sans 800. Inside the safe zone (x 108–972, y 192–1728).
     HUD.mount()                                   inject the CSS + the elements (call once)
     HUD.bar(tl, t, cells, o)                      the debt counter slams on: cells = [["day", "DAN 1/14"], ["debt", "DUG 5.000 KM"], ["earned", "ZARADIO 0 KM"]]
     HUD.barSwap(tl, t, cells)                     the same bar, other cells (a quick squash, no slide)
     HUD.barOut(tl, t)                             it lifts away
     HUD.count(tl, t, key, from, to, d, label)     a number in a cell counts (e.g. DUG 5.000 → 5.500 KM in later episodes)
     HUD.vote(tl, t, v)                            the glass A/B vote card over the still-playing scene, all at once, centred
                                                   v = { kicker, a: { tag, main, sub }, b: {…}, label?, foot, follow, litA?, litB? }  (r6: label above foot; litA/B = option pops as spoken)
     HUD.recap(tl, t0, t1, r)                      ep2+: "Prošli put…" strip + the result stamp ("Pobijedilo B · 63%")   (stub, styled)
   Seek-safe: tweens only (immediateRender: false), no timers. */
(function () {
  const IR = { immediateRender: false };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const css = `
  #hudbar { position: absolute; left: 540px; top: 214px; z-index: 72; transform: translateX(-50%); display: flex; align-items: stretch; pointer-events: none;
    background: #FBF8F0; border: 6px solid #141414; border-radius: 26px; box-shadow: 8px 8px 0 #141414; opacity: 0; white-space: nowrap;
    font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; color: #141414; transform-origin: 50% 50%; }
  #hudbar .cl { display: none; padding: 14px 26px 12px; font-size: 44px; letter-spacing: -0.5px; line-height: 1; }
  #hudbar .cl + .cl { border-left: 5px solid #141414; }
  #hudbar .cl b { font-weight: 800; }
  #hudbar .nd, #vote .nd, #recap .nd { letter-spacing: -0.1em; }
  #hudbar .cl.debt b { color: #C8343B; } #hudbar .cl.earned b { color: #2F8A4E; } #hudbar .cl.day b { color: #141414; }
  #hudbar .cl i { font-style: normal; font-size: 30px; letter-spacing: 1.5px; color: rgba(20,20,20,.62); margin-right: 12px; position: relative; top: -4px; }
  #voteg { position: absolute; inset: 0; z-index: 70; opacity: 0; pointer-events: none; background: rgba(11,11,11,.5);
    -webkit-backdrop-filter: blur(22px) saturate(.85); backdrop-filter: blur(22px) saturate(.85); }
  #vote { position: absolute; left: 0; right: 0; top: 0; height: 1920px; z-index: 71; opacity: 0; pointer-events: none; text-align: center; color: #F2EFE6; font-family: 'Plus Jakarta Sans', sans-serif; }
  #vote .kk { position: absolute; left: 0; right: 0; top: 404px; font: 800 52px/1 'Plus Jakarta Sans', sans-serif; letter-spacing: 3px; color: #E7C266; text-shadow: 0 4px 20px rgba(0,0,0,.5); }
  #vote .op { position: absolute; left: 118px; width: 844px; height: 226px; border-radius: 34px; background: #FBF8F0; color: #141414; border: 6px solid #141414; box-shadow: 10px 10px 0 #141414;
    display: flex; align-items: center; gap: 30px; padding: 0 30px; text-align: left; box-sizing: border-box; }
  #vote .op .tg { flex: none; width: 140px; height: 140px; border-radius: 50%; background: #141414; color: #FBF8F0; font: 800 96px/140px 'Plus Jakarta Sans', sans-serif; text-align: center; letter-spacing: -2px; }
  #vote .op.b .tg { background: #C8343B; }
  #vote .op .mn { font: 800 50px/1.08 'Plus Jakarta Sans', sans-serif; letter-spacing: -1.5px; }
  #vote .op .sb { margin-top: 10px; font: 700 40px/1.1 'Plus Jakarta Sans', sans-serif; letter-spacing: -0.8px; color: #6A6A6A; }
  #vote .op.a .sb { color: #C8343B; } #vote .op.b .sb { color: #2F6E9E; }
  #vote .lb { position: absolute; left: 108px; right: 108px; top: 1060px; font: 700 40px/1.18 'Plus Jakarta Sans', sans-serif; letter-spacing: -.6px; color: #E7C266; text-wrap: balance; text-shadow: 0 2px 3px rgba(0,0,0,.35), 0 6px 30px rgba(0,0,0,.6); }
  #vote .ft { position: absolute; left: 0; right: 0; top: 1124px; font: 800 50px/1.15 'Plus Jakarta Sans', sans-serif; letter-spacing: -1px; text-shadow: 0 2px 3px rgba(0,0,0,.35), 0 6px 30px rgba(0,0,0,.6); }
  #vote .fl { position: absolute; left: 0; right: 0; top: 1236px; }
  #vote .fl span { display: inline-flex; align-items: center; height: 84px; padding: 0 40px; border-radius: 42px; background: #F2EFE6; color: #141414; font: 800 40px/1 'Plus Jakarta Sans', sans-serif; letter-spacing: -.5px; box-shadow: 0 14px 40px rgba(0,0,0,.45); }
  #recap { position: absolute; left: 540px; top: 330px; z-index: 72; transform: translateX(-50%); opacity: 0; pointer-events: none; text-align: center; font-family: 'Plus Jakarta Sans', sans-serif; }
  #recap .rk { display: inline-block; padding: 12px 26px; border-radius: 20px; background: #141414; color: #E7C266; font: 800 38px/1 'Plus Jakarta Sans', sans-serif; letter-spacing: 2px; }
  #recap .rs { display: inline-block; margin-top: 18px; padding: 14px 30px; border: 6px solid #2F8A4E; border-radius: 18px; color: #2F8A4E; background: #FBF8F0; font: 800 56px/1 'Plus Jakarta Sans', sans-serif; letter-spacing: -1px; transform: rotate(-4deg); }
  `;
  let mounted = false;
  function mount() {
    if (mounted) return; mounted = true;
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    const root = document.getElementById("root");
    root.insertAdjacentHTML("beforeend", `<div id="hudbar" data-layout-ignore>${["day", "debt", "earned"].map((k) => `<div class="cl ${k}" id="hc-${k}"></div>`).join("")}</div>
      <div id="voteg" data-layout-ignore></div><div id="vote" data-layout-ignore></div><div id="recap" data-layout-ignore><div class="rk" id="rcK"></div><br><div class="rs" id="rcS"></div></div>`);
  }
  /* r12 (owner: "5.000" looked spaced out): the font's "." / "," have wide sidebearings; between digits the digit + separator get
     letter-spacing −0.1 em (span.nd), so "5.000" reads as one number. Used by every cell (also count()'s updates) and the vote card. */
  const tight = (html) => html.replace(/(\d)([.,])(?=\d)/g, '<span class="nd">$1$2</span>');
  const cellHTML = (label, val) => `<i>${esc(label)}</i><b>${tight(esc(val))}</b>`;
  /* cells: [[key, label, value], …]; only the listed cells show */
  function setCells(tl, t, cells) {
    ["day", "debt", "earned"].forEach((k) => {
      const c = cells.find((q) => q[0] === k), el = document.getElementById(`hc-${k}`);
      tl.set(el, { display: c ? "block" : "none" }, t);
      if (c) el.innerHTML = cellHTML(c[1], c[2]);   // a cell's text is set once; later changes go through count() (a seek-safe tween)
    });
  }
  function bar(tl, t, cells) {
    setCells(tl, t, cells);
    tl.fromTo("#hudbar", { opacity: 0, scale: 1.45, rotation: -4 }, { opacity: 1, duration: 0.06, ...IR }, t);
    tl.fromTo("#hudbar", { scale: 1.45, rotation: -4 }, { scale: 1, rotation: 0, duration: 0.24, ease: "back.out(2.2)", ...IR }, t);
  }
  function barSwap(tl, t, cells) {
    tl.fromTo("#hudbar", { scale: 1 }, { scale: 1.14, duration: 0.07, ease: "power2.out", ...IR }, t);
    setCells(tl, t + 0.07, cells);
    tl.fromTo("#hudbar", { scale: 1.14 }, { scale: 1, duration: 0.2, ease: "back.out(2.4)", ...IR }, t + 0.07);
  }
  function barOut(tl, t) { tl.fromTo("#hudbar", { opacity: 1, y: 0 }, { opacity: 0, y: -40, duration: 0.2, ease: "power2.in", ...IR }, t); tl.set("#hudbar", { y: 0 }, t + 0.21); }
  const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  function count(tl, t, key, from, to, d, label, unit = " KM") {
    const el = document.getElementById(`hc-${key}`), o = { v: from };
    tl.fromTo(o, { v: from }, { v: to, duration: d, ease: "power2.out", ...IR, onUpdate: () => { el.innerHTML = cellHTML(label, fmt(o.v) + unit); } }, t);
  }
  function vote(tl, t, v) {
    const el = document.getElementById("vote");
    const op = (cls, o, top) => `<div class="op ${cls}" style="top:${top}px"><div class="tg">${esc(o.tag)}</div><div><div class="mn">${tight(esc(o.main))}</div><div class="sb">${tight(esc(o.sub))}</div></div></div>`;
    el.innerHTML = `<div class="kk">${esc(v.kicker)}</div>${op("a", v.a, 500)}${op("b", v.b, 790)}${v.label ? `<div class="lb">${esc(v.label)}</div>` : ""}<div class="ft"${v.label ? ' style="top:1178px"' : ""}>${esc(v.foot)}</div><div class="fl"${v.label ? ' style="top:1290px"' : ""}><span>${esc(v.follow)} →</span></div>`;
    if (v.hard) {   /* vrati-reket r10: a HARD entrance (it cuts a line off): the glass slams on in 2 frames, the card swipes up into place */
      tl.fromTo("#voteg", { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none", ...IR }, t);
      tl.fromTo("#vote", { opacity: 0, y: 420 }, { opacity: 1, y: 0, duration: 0.26, ease: "power4.out", ...IR }, t);
    } else {
      tl.fromTo("#voteg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, t);
      tl.fromTo("#vote", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", ...IR }, t + 0.2);
    }
    /* r6: an option lights up as the narrator says it (a quick pop + a warm flash, back to rest) */
    [["#vote .op.a", v.litA], ["#vote .op.b", v.litB]].forEach(([sel, at]) => {
      if (at == null) return;
      tl.fromTo(sel, { scale: 1, backgroundColor: "#FBF8F0" }, { scale: 1.02, backgroundColor: "#FFE9A8", duration: 0.12, ease: "power2.out", ...IR }, at);
      tl.fromTo(sel, { scale: 1.02, backgroundColor: "#FFE9A8" }, { scale: 1, backgroundColor: "#FBF8F0", duration: 0.45, ease: "power2.inOut", ...IR }, at + 0.5);
    });
  }
  function recap(tl, t0, t1, r) {
    document.getElementById("rcK").textContent = r.kicker || "PROŠLI PUT…";
    document.getElementById("rcS").textContent = r.result || "";
    tl.fromTo("#recap", { opacity: 0, scale: 1.3 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)", ...IR }, t0);
    tl.fromTo("#recap", { opacity: 1 }, { opacity: 0, duration: 0.2, ...IR }, t1);
  }
  window.HUD = { mount, bar, barSwap, barOut, count, vote, recap, fmt };
})();
