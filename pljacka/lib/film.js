/* lib/film.js — the DOM layer on ONE paused GSAP timeline ("main"): v2: the three heist lines as big type („OVO JE PLJAČKA." ·
   „NEĆEMO PARE." · „HOĆEMO FADE."), each word slamming in on its own spoken word (times from the voice, timing.js), each block
   replacing the one before, gone before the first mask; then the CTA + brand close (lib/cta.js comment mode with the ask line,
   over the continuing scene: dark glass + blur, then the deep ground for the logo). The 3D picture is lib/world.js. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: T.total }, 0);

  // the spoken start of each word of a line (the first letter of the word in the voice's letter times)
  const wordTimes = (id) => { const L = T.lines[id], out = []; let prev = " ";
    for (let k = 0; k < L.text.length; k++) { const ch = L.text[k]; if (/\S/.test(ch) && /\s/.test(prev)) out.push(L.times[k]); prev = ch; } return out; };
  const blocks = Z.hook.lines.map(([id, ...lines], b) => {
    const el = document.createElement("div"); el.className = "blk"; el.id = `hk${b}`;
    el.innerHTML = lines.map((ln) => `<span class="ln">${ln.split(" ").map((w) => `<span class="w">${w}</span>`).join("")}</span>`).join("");
    $("#hook").appendChild(el);
    return { el, id, words: [...el.querySelectorAll(".w")], at: wordTimes(id) };
  });
  // v3 (critique: a block carried across the cut onto the next shot's face): each block lives inside its own shot. It comes in
  // at max(its line, its shot's first frame) and is gone by min(the next line, the next shot's first frame).
  const cut = [c.type1, c.type2, c.type3, c.typeOut], shot = [0, c.counterCut, c.crewCut, c.masks[0]];
  const inAt = (b) => Math.max(cut[b] - 0.02, shot[b]), outAt = (b) => Math.min(cut[b + 1], shot[b + 1]);
  blocks.forEach((B, b) => {
    tl.fromTo(B.el, { opacity: 0 }, { opacity: 1, duration: 0.01, immediateRender: false }, inAt(b));
    B.words.forEach((w, k) => tl.fromTo(w, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.12, ease: "power3.out", immediateRender: false }, (B.at[k] ?? B.at[B.at.length - 1]) - 0.03));
    const end = outAt(b);
    if (b < blocks.length - 1) tl.to(B.el, { opacity: 0, duration: 0.08, ease: "power1.in" }, end - 0.1);
    else tl.to(B.el, { opacity: 0, y: -40, duration: 0.18, ease: "power2.in" }, end - 0.2);
  });

  ChairoCTA.mount($("#root"), Z.cta);
  // the glass: the dark comes over the still-playing scene (memory: CTA over the continuing scene), then goes deep for the logo
  const gr = $("#cc-ground");
  if (gr) { gr.style.background = "rgba(11,11,11,0.55)"; gr.style.backdropFilter = gr.style.webkitBackdropFilter = "blur(14px) saturate(.85)";
    tl.fromTo(gr, { backgroundColor: "rgba(11,11,11,0.55)" }, { backgroundColor: "rgba(11,11,11,1)", duration: 0.35, ease: "power1.inOut", immediateRender: false }, c.brand - 0.2); }
  ChairoCTA.animate(tl, c, Z.cta);

  /* v11 (owner's pick, Round 11): the closer. ctaL1 „Znaš frizera koji te drži na seenu?" big on the dark glass, word by word with
     the voice → on ctaL2 „Pošalji mu ovaj video." (v13) a phone rises: the film playing + a generic dark share sheet → the tap on „Moj frizer 💈"
     → the chat: the film goes out as a video bubble (its hook frame) → a beat → a small grey „Seen" (the camera pushes in on it:
     the image of the joke) → the phone pulls back up and ctaL3 „Klijenti se mogu i sami zakazati." (v17; v13: no „Frizeru,") comes in big below it →
     both lift away into lib/cta.js's logo close. No FRIZER keyword: lib/cta.js's comment pill / FRIZER / chip / stream stay hidden. */
  { const cc = $("#cc"), st = document.createElement("style"), S = Z.share;
    st.textContent = `#cc-free,#cc-pill,#cc-l1,#cc-l2,#cc-bigw,#cc-chip,#cc-stream{display:none!important}
      #cc .cc-say{position:absolute;left:100px;right:100px;top:0;bottom:0;display:grid;place-items:center;z-index:3;pointer-events:none}
      #cc .cc-say.low{top:1130px;bottom:400px;align-items:start}
      #cc .cc-ln{grid-area:1/1;width:100%;text-align:center;font-weight:800;font-size:92px;line-height:1.12;letter-spacing:-2.6px;color:#F2EFE6;text-wrap:balance;opacity:0}
      #cc .cc-say.low .cc-ln{font-size:84px;letter-spacing:-2.2px}
      #cc .cc-ln .w{display:inline-block;opacity:0;white-space:nowrap}
      #shr{position:absolute;inset:0;z-index:2;pointer-events:none}
      #shr .sx{position:absolute;inset:0;font-family:Inter,-apple-system,system-ui,sans-serif;color:#F2EFE6;overflow:hidden}
      #shr .vid{position:absolute;inset:0;background:#000}
      #shr .vid img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.9}
      #shr .sheet{position:absolute;left:0;right:0;bottom:0;height:372px;border-radius:16px 16px 0 0;background:#1c1c1e;padding:14px 0 0}
      #shr .grab{width:36px;height:5px;border-radius:3px;background:rgba(242,239,230,.3);margin:0 auto 14px}
      #shr .sh-t{text-align:center;font-size:17px;font-weight:600;letter-spacing:-.2px}
      #shr .srch{margin:14px 16px 4px;height:36px;border-radius:10px;background:#2c2c2e;display:flex;align-items:center;gap:8px;padding:0 10px;font-size:16px;color:rgba(242,239,230,.45)}
      #shr .ppl{display:grid;grid-template-columns:repeat(4,1fr);row-gap:16px;padding:16px 10px 0}
      #shr .pp{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:12px;color:rgba(242,239,230,.85);text-align:center;line-height:1.2}
      #shr .pp .av{width:62px;height:62px;border-radius:50%;overflow:hidden;display:block}
      #shr .chat{position:absolute;inset:0;background:#000}
      #shr .hd{position:absolute;left:0;right:0;top:54px;height:60px;display:flex;align-items:center;gap:10px;padding:0 14px;border-bottom:1px solid rgba(242,239,230,.09)}
      #shr .hd .av{width:36px;height:36px;border-radius:50%;overflow:hidden;display:block;flex:none}
      #shr .hd .tt{font-size:16px;font-weight:700;letter-spacing:-.2px;white-space:nowrap}
      #shr .hd .su{font-size:12.5px;color:rgba(242,239,230,.5);margin-top:1px}
      #shr .vb{position:absolute;right:14px;top:212px;width:190px;height:338px;border-radius:18px;overflow:hidden;background:#111;transform-origin:100% 100%}
      #shr .vb img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
      #shr .vb .pl{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center}
      #shr .vb .du{position:absolute;left:10px;bottom:9px;font-size:12.5px;font-weight:600;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.6)}
      #shr .seen{position:absolute;right:16px;top:556px;font-size:12.5px;font-weight:500;color:rgba(242,239,230,.5);opacity:0}
      #shr .cp{position:absolute;left:12px;right:12px;bottom:34px;height:46px;border-radius:23px;background:#1c1c1e;display:flex;align-items:center;gap:10px;padding:0 6px}
      #shr .cp .cm{width:34px;height:34px;border-radius:50%;background:#515151;display:flex;align-items:center;justify-content:center}
      #shr .cp .ph{flex:1;font-size:16px;color:rgba(242,239,230,.45)}`;
    document.head.appendChild(st);
    const box = document.createElement("div"); box.className = "cc-say"; box.id = "cc-say"; cc.insertBefore(box, $("#cc-brand"));
    const low = document.createElement("div"); low.className = "cc-say low"; low.id = "cc-say2"; cc.insertBefore(low, $("#cc-brand"));
    // the phone (lib/iphone.js): the film + the share sheet, then the chat
    const host = document.createElement("div"); host.id = "shr"; host.setAttribute("data-layout-allow-safe-zone", ""); cc.insertBefore(host, box);
    const ph = IPhone.create(host, { id: "sph", time: S.time, battery: 64 });
    const av = (look, sz) => `<span class="av" style="width:${sz}px;height:${sz}px">${Screens.portrait(look, sz, sz)}</span>`;
    const play = `<svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true"><path d="M3 2l13 8-13 8z" fill="#fff"/></svg>`;
    const back = `<svg width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="#F2EFE6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2 L2 10 L10 18"/></svg>`;
    const mag = `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="rgba(242,239,230,.5)" stroke-width="2" aria-hidden="true"><circle cx="7" cy="7" r="5"/><path d="M11 11l4 4"/></svg>`;
    const camI = `<svg width="18" height="16" viewBox="0 0 24 20" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M2 6h4l2-3h8l2 3h4v12H2z"/><circle cx="12" cy="11.5" r="3.8"/></svg>`;
    ph.content.innerHTML = `<div class="sx"><div class="vid"><img src="${S.thumb}" alt=""></div>
      <div class="sheet" id="sh-sheet"><div class="grab"></div><div class="sh-t">${S.title}</div><div class="srch">${mag}<span>Traži</span></div>
        <div class="ppl">${S.contacts.map(([n, look], i) => `<div class="pp" id="sh-p${i}">${av(look, 62)}<span>${n}</span></div>`).join("")}</div></div>
      <div class="chat" id="sh-chat"><div class="hd">${back}${av(S.contacts[0][1], 36)}<div><div class="tt">${S.chat}</div><div class="su">${S.chatSub}</div></div></div>
        <div class="vb" id="sh-vb"><img src="${S.thumb}" alt=""><span class="pl">${play}</span><span class="du">${S.dur}</span></div>
        <div class="seen" id="sh-seen">${S.seen}</div>
        <div class="cp"><span class="cm">${camI}</span><span class="ph">${S.place}</span></div></div></div>`;
    /* v17 (owner, Round 17 item 1: the closer sat too high, under TikTok/Reels' top UI): every phone pose now sits inside the 9:16 safe
       zone (top ≥ 260 px, bottom ≤ 1520 px at 1080×1920). The phone is 412×866 pt with its rim, centred on (540, 960):
       share sheet SC0 1.38 at Y0 −40 → 322–1518 px (was 1.5 at 0 → 311–1610); line 3: SC3 0.92 at Y3 −282 → 279–1077 px
       (was 1.02 at −420 → 98–981); ctaL3's type now starts at 1130 (was 1060). */
    const R = ph.root, SC0 = 1.38, SC1 = 2.15, Y0 = -40, SC3 = 0.92, Y3 = -282;
    gsap.set(R, { scale: SC0, opacity: 0, y: 980 });
    tl.fromTo(R, { y: 980, opacity: 0 }, { y: Y0, opacity: 1, duration: 0.5, ease: "power3.out", immediateRender: false }, c.shareIn);
    tl.fromTo("#sh-sheet", { y: 380 }, { y: 0, duration: 0.38, ease: "power3.out", immediateRender: false }, c.shareIn + 0.28);
    gsap.set("#sh-sheet", { y: 380 });
    tl.to("#sh-p0", { scale: 0.9, duration: 0.07, ease: "power2.out" }, c.shareTap - 0.05);
    tl.to("#sh-p0", { scale: 1, duration: 0.25, ease: "back.out(2)" }, c.shareTap + 0.05);
    gsap.set("#sh-chat", { x: 390 });
    tl.fromTo("#sh-chat", { x: 390 }, { x: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, c.chatIn);
    gsap.set("#sh-vb", { opacity: 0 });
    tl.fromTo("#sh-vb", { opacity: 0, y: 60, scale: 0.8 }, { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: "back.out(1.4)", immediateRender: false }, c.sent);
    // the beat: a slow push in on the bubble's lower half + where „Seen" will be (the phone scales about the screen centre)
    const FX = 290 - 195, FY = 520 - 422;   // the point to centre (pt, from the screen centre)
    tl.fromTo(R, { scale: SC0, x: 0, y: Y0 }, { scale: SC1, x: -FX * SC1 + FX * 0.25, y: Y0 - FY * SC1, duration: c.seen - c.sent - 0.1, ease: "power2.inOut", immediateRender: false }, c.sent + 0.15);
    tl.fromTo("#sh-seen", { opacity: 0, y: 4 }, { opacity: 1, y: 0, duration: 0.18, ease: "power2.out", immediateRender: false }, c.seen);
    // ctaL3: the phone pulls back up to the top half, then the line rises in below it
    const pullAt = c.ctaLines[1] - 0.2;
    tl.to(R, { scale: SC3, x: 0, y: Y3, duration: 0.45, ease: "power3.inOut" }, pullAt);
    tl.to(R, { y: Y3 - 140, opacity: 0, duration: 0.4, ease: "power3.in" }, c.brand - 0.05);

    // the two big lines
    const ends = [c.shareIn - 0.05, c.brand - 0.05];
    Z.ctaLines.forEach(([id, text], k) => {
      const ln = document.createElement("div"); ln.className = "cc-ln"; ln.id = `cc-ln${k}`; ln.setAttribute("data-layout-allow-safe-zone", "");   /* v13: check flags the centred ctaL3 line mid word-rise at 25.84 (right/bottom); on stills it sits well inside (snaps/r13d) */
      ln.innerHTML = text.split(" ").map((w) => `<span class="w">${w}</span>`).join(" ");
      (k ? low : box).appendChild(ln);
      const at = wordTimes(id), spans = [...ln.querySelectorAll(".w")];
      tl.fromTo(ln, { opacity: 0 }, { opacity: 1, duration: 0.01, immediateRender: false }, c.ctaLines[k] - 0.02);
      spans.forEach((w, j) => tl.fromTo(w, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.32, ease: "power3.out", immediateRender: false }, Math.max(c.ctaLines[k], (at[j] ?? at[at.length - 1]) - 0.06)));
      if (k === 0) tl.to(ln, { opacity: 0, y: -40, duration: 0.25, ease: "power2.in" }, ends[k] - 0.2);
      else { tl.to(ln, { y: -110, duration: 0.45, ease: "power3.in" }, ends[k]); tl.to(ln, { opacity: 0, duration: 0.4, ease: "power1.out" }, ends[k]); }
    });
  }

  T.caps.forEach(([a, b, text], i) => {
    const w = document.createElement("div"); w.className = "capw"; w.id = `cap${i}`;
    w.innerHTML = `<div class="cap">${text}</div>`; $("#caps").appendChild(w);
    tl.fromTo(w, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.14, ease: "power2.out", immediateRender: false }, a);
    tl.to(w, { opacity: 0, duration: 0.14, ease: "power1.in" }, Math.max(a + 0.2, b - 0.06));
  });

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
