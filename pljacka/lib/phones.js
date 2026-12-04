/* lib/phones.js — pljacka v4 (script v3): the phone SCREENS (390 × 844 pt), real DOM on their own film-time GSAP timelines.
     D  Kenan's phone: the unanswered DM pile. A plain dark Instagram-style group thread (header with the four, date stamps, grey
        incoming bubbles with a small avatar + name, the „Poruka…" composer). NOT WhatsApp/Viber/iMessage: no green/blue bubbles,
        no ticks, no wallpaper. Nothing from Kenan: none answered. Each message staggers in (stamp → avatar + name → bubble);
        „Dolazimo." (Haris, yesterday) lands last on the music hit, then the white stripe passes over it.
     Z  v5: SENAD's phone: the real Chairo „Zakazano" screen (lib/screens.js done(), the design board's copy: Fade · 15 KM,
        Petak, 23. oktobar, 19:30 – 20:00, U salonu, Brko Barber, Ferhadija 12), staggered in element by element, then the stripe
        over „u petak u 19:30.".
     F  v6: HARIS's phone: the WHOLE client booking flow (lib/screens.js flow() + done(), the design board's screens; Z.bookingFlow):
        „Kod koga ćeš?" Kenan → Nastavi → „Kenan mi radi fade, u petak u 20:00" (Petak · 20:00) → Zakaži · 15 KM → „Zakazano"
        (20:00 – 20:30). Every step staggers in element by element; each of his thumb taps (lib/world.js) presses the row under it.
   tools/capture-screens.mjs renders Phones.segments(c) to JPG frames; lib/world.js maps them onto the rounded 3D iPhones. */
(function () {
  const FPS = 30;
  const fr = (x) => Math.floor(x * FPS) / FPS;
  function segments(c) {
    const seg = (id, a, b) => { const t0 = fr(a); return { id, t0, n: Math.ceil((b - t0) * FPS) + 1 }; };
    return [seg("D", c.dmCut - 0.1, c.gulpCut + 0.2), seg("F", c.phonesOut - 0.1, c.backCut + 0.4)];   // v11: no Z (Senad's own „Zakazano" is cut)
  }
  const CSS = `
  .pl-isl{position:absolute;left:50%;top:11px;width:126px;height:37px;margin-left:-63px;border-radius:19px;background:#000;z-index:50}
  .pl-hi{position:absolute;left:50%;bottom:8px;width:134px;height:5px;margin-left:-67px;border-radius:3px;background:#fff;opacity:.85;z-index:50}
  .dm{position:absolute;inset:0;overflow:hidden;background:#000;color:#F2EFE6;font-family:Inter,-apple-system,system-ui,sans-serif}
  .dm .sb{position:absolute;left:34px;top:17px;font-size:16px;font-weight:600;color:#fff;font-feature-settings:'tnum'}
  .dm .sbr{position:absolute;right:30px;top:20px;display:flex;gap:6px;align-items:center}
  .dm .hd{position:absolute;left:0;right:0;top:56px;height:62px;display:flex;align-items:center;gap:10px;padding:0 14px;border-bottom:1px solid rgba(242,239,230,.09)}
  .dm .av{border-radius:50%;overflow:hidden;flex:none;box-shadow:0 0 0 2px #000}
  .dm .gav{position:relative;width:46px;height:40px;flex:none}
  .dm .gav .av{position:absolute}
  .dm .hd .tt{font-size:16px;font-weight:700;white-space:nowrap;letter-spacing:-.2px}
  .dm .hd .st{font-size:12.5px;color:rgba(242,239,230,.5);margin-top:1px}
  .dm .ms{position:absolute;left:12px;right:12px;top:128px;display:flex;flex-direction:column}
  .dm .ts{text-align:center;font-size:12.5px;font-weight:600;color:rgba(242,239,230,.45);margin:12px 0 6px;opacity:0}
  .dm .rw{display:flex;align-items:flex-end;gap:8px;opacity:0}
  .dm .cl{display:flex;flex-direction:column;align-items:flex-start;min-width:0}
  .dm .nm{font-size:12.5px;color:rgba(242,239,230,.55);margin:0 0 3px 13px}
  .dm .bb{position:relative;background:#262628;border-radius:20px;padding:9px 15px 10px;font-size:18px;line-height:1.25;color:#F2EFE6;white-space:nowrap;transform-origin:0 100%}
  .dm .cp{position:absolute;left:12px;right:12px;bottom:34px;height:46px;border-radius:23px;background:#1c1c1e;display:flex;align-items:center;gap:10px;padding:0 6px}
  .dm .cp .cam{width:34px;height:34px;border-radius:50%;background:#515151;display:flex;align-items:center;justify-content:center}
  .dm .cp .ph{flex:1;font-size:16px;color:rgba(242,239,230,.45)}
  /* v11: Kenan's LOCK SCREEN at night + iOS notification banners at true scale (358 × ~70 pt on the 390 pt screen, 16 pt side
     margins, 22 pt radius, 8 pt between them; avatar 38 pt + a small generic dark DM-app badge; name 15 pt semibold, text 15 pt,
     time 13 pt): the real proportions, never scaled up (memory Never do) */
  .lk{position:absolute;inset:0;overflow:hidden;background:radial-gradient(120% 70% at 50% 0%,#1a2236 0%,#0b0f19 55%,#040509 100%);color:#fff;font-family:Inter,-apple-system,system-ui,sans-serif}
  .lk .sbr{position:absolute;right:30px;top:20px;display:flex;gap:6px;align-items:center}
  .lk .lock{position:absolute;left:0;right:0;top:58px;display:flex;justify-content:center}
  .lk .dt{position:absolute;left:0;right:0;top:86px;text-align:center;font-size:19px;font-weight:600;color:rgba(255,255,255,.86);letter-spacing:-.2px}
  .lk .tm{position:absolute;left:0;right:0;top:104px;text-align:center;font-size:96px;font-weight:700;letter-spacing:-3px;line-height:1;color:rgba(255,255,255,.93);font-feature-settings:'tnum'}
  .lk .nb{position:absolute;left:16px;right:16px;top:236px;height:70px;border-radius:22px;background:rgba(48,50,58,.78);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.08);display:flex;align-items:center;gap:11px;padding:0 14px;opacity:0;transform-origin:50% 0}
  .lk .nb .ic{position:relative;width:38px;height:38px;flex:none}
  .lk .nb .ic .av{width:38px;height:38px;border-radius:50%;overflow:hidden}
  .lk .nb .ic .bd{position:absolute;right:-3px;bottom:-3px;width:17px;height:17px;border-radius:5px;background:#1c1c1f;box-shadow:0 0 0 1.5px rgba(48,50,58,1);display:flex;align-items:center;justify-content:center}
  .lk .nb .tx{flex:1;min-width:0}
  .lk .nb .r1{display:flex;justify-content:space-between;align-items:baseline;gap:8px;padding-right:22px}
  .lk .nb .nm{font-size:15px;font-weight:600;letter-spacing:-.2px;color:#fff}
  .lk .nb .wh{font-size:13px;color:rgba(255,255,255,.55);white-space:nowrap}
  .lk .nb .bo{position:relative;display:inline-block;font-size:15px;line-height:1.3;color:rgba(255,255,255,.94);white-space:nowrap;letter-spacing:-.1px;margin-top:1px}
  /* v14 (orchestrator QA on v13: the overflowing stack ran over the flashlight/camera buttons and the home bar): the stack lives in a
     clip that ends above the buttons and fades out over its last 44 pt (as iOS lets the list run off under them) */
  .lk .nst{position:absolute;left:0;right:0;top:0;bottom:112px;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,#000 0,#000 calc(100% - 44px),transparent 100%);mask-image:linear-gradient(180deg,#000 0,#000 calc(100% - 44px),transparent 100%)}
  .lk .bt{position:absolute;z-index:3;bottom:48px;width:50px;height:50px;border-radius:25px;background:rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center}
  /* v15: Haris's chat with Kenan (the closer's generic dark DM look: lib/film.js #shr) */
  .ch{position:absolute;inset:0;overflow:hidden;background:#000;color:#F2EFE6;font-family:Inter,-apple-system,system-ui,sans-serif}
  .ch .sb{position:absolute;left:34px;top:17px;font-size:16px;font-weight:600;color:#fff;font-feature-settings:'tnum'}
  .ch .sbr{position:absolute;right:30px;top:20px;display:flex;gap:6px;align-items:center}
  .ch .hd{position:absolute;left:0;right:0;top:54px;height:60px;display:flex;align-items:center;gap:10px;padding:0 14px;border-bottom:1px solid rgba(242,239,230,.09);background:#000;z-index:2}
  .ch .hd .av{border-radius:50%;overflow:hidden;flex:none}
  .ch .hd .tt{font-size:16px;font-weight:700;letter-spacing:-.2px;white-space:nowrap}
  .ch .hd .su{font-size:12.5px;color:rgba(242,239,230,.5);margin-top:1px}
  .ch .vw{position:absolute;left:0;right:0;top:116px;height:644px;overflow:hidden}
  .ch .ls{position:absolute;left:0;right:0;top:0}
  .ch .cs{position:absolute;left:0;right:0;height:16px;margin-top:34px;text-align:center;font-size:12.5px;line-height:16px;font-weight:600;color:rgba(242,239,230,.45);white-space:nowrap}
  .ch .cb{position:absolute;right:14px;height:41px;border-radius:20px;padding:0 15px;font-size:17px;line-height:41px;background:#F2EFE6;color:#141414;white-space:nowrap;letter-spacing:-.1px}
  .ch .seen{position:absolute;right:16px;height:18px;line-height:18px;font-size:12.5px;font-weight:500;color:rgba(242,239,230,.5);white-space:nowrap}
  .ch .cp{position:absolute;left:12px;right:12px;bottom:34px;height:46px;border-radius:23px;background:#1c1c1e;display:flex;align-items:center;gap:10px;padding:0 6px}
  .ch .cp .cm{width:34px;height:34px;border-radius:50%;background:#515151;display:flex;align-items:center;justify-content:center}
  .ch .cp .ph{flex:1;font-size:16px;color:rgba(242,239,230,.45)}
  .hl{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:0;z-index:5}
  .hl .sheen{position:absolute;top:-30%;bottom:-30%;left:0;background:linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.12) 30%,rgba(255,255,255,.6) 50%,rgba(255,255,255,.12) 70%,rgba(255,255,255,0) 100%)}`;

  function build(hosts, tls) {
    const Z = window.Z, c = Z.T.cues, D = Z.dm;
    const $ = (s) => document.querySelector(s);
    const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    Screens.injectCss();
    const fromTo = (tl, t, a, b, at) => tl.fromTo(t, a, Object.assign({ immediateRender: false }, b), at);
    const av = (who, s) => `<span class="av" style="display:block;width:${s}px;height:${s}px">${Screens.portrait(D.looks[who], s, s)}</span>`;

    /* ---- D: v15 (owner, Round 15 item 3): HARIS's phone, shoved at Kenan: his chat with „Kenan Barber 💈" (the closer's generic dark
       DM look: header with the avatar, date stamps, the composer). A month of HIS OWN messages, outgoing (right side), none answered.
       It opens at the top (1. okt); his thumb flicks it down to the last one (a fast smooth scroll with a vertical motion blur, a
       small rubber-band settle at the bottom); then the small grey „Seen 23:47" under the last bubble (the hit). Real sizes (17 pt
       bubbles, 12.5 pt stamps and „Seen" = the closer's „Seen"), never scaled up. Fixed row heights, so the scroll distance does not
       depend on font loading. ---- */
    { const tl = tls.D; tl.to({}, { duration: Z.T.total }, 0);
      const bat = `<svg width="26" height="12" viewBox="0 0 26 12" aria-hidden="true"><rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="#fff" stroke-opacity=".5"/><rect x="2" y="2" width="15" height="8" rx="1.6" fill="#fff"/><rect x="23.5" y="4" width="1.6" height="4" rx=".8" fill="#fff" fill-opacity=".5"/></svg>`;
      const back = `<svg width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="#F2EFE6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2 L2 10 L10 18"/></svg>`;
      const camI = `<svg width="18" height="16" viewBox="0 0 24 20" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M2 6h4l2-3h8l2 3h4v12H2z"/><circle cx="12" cy="11.5" r="3.8"/></svg>`;
      const STAMP = 58, BUB = 45, TOP = 6, VIEW0 = 116, VIEW1 = 760;   // pt: a stamp row (34 air + 16 text + 8), a bubble row (41 + 4), the list window
      let y = TOP; const rows = [];
      D.msgs.forEach(([stamp, bubs], g) => { rows.push(`<div class="cs" style="top:${y}px">${stamp}</div>`); y += STAMP;
        bubs.forEach((txt, k) => { const last = g === D.msgs.length - 1 && k === bubs.length - 1;
          rows.push(`<div class="cb"${last ? ' id="cbL"' : ""} style="top:${y}px">${txt}</div>`); y += BUB; }); });
      const seenY = y; y += 18 + 14;   // „Seen" under the last bubble + the bottom air
      const H = y, DIST = Math.max(0, H - (VIEW1 - VIEW0));
      hosts.D.innerHTML = `<div class="ch"><div class="sb">${D.time}</div><div class="sbr">${bat}</div>
        <div class="hd">${back}<span class="av" style="display:block;width:36px;height:36px">${Screens.portrait(D.look, 36, 36)}</span><div><div class="tt">${D.chat}</div><div class="su">${D.sub}</div></div></div>
        <div class="vw"><div class="ls" id="dmL" style="height:${H}px">${rows.join("")}<div class="seen" id="dmSeen" style="top:${seenY}px">${D.seen}</div></div></div>
        <div class="cp"><span class="cm">${camI}</span><span class="ph">${D.place}</span></div>
        <div class="pl-hi"></div></div><div class="pl-isl"></div>
        <svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="dmVB" x="-5%" y="-10%" width="110%" height="120%"><feGaussianBlur id="dmVBg" stdDeviation="0 0"/></filter></svg>`;
      // the flick: a short push (accelerating), the long fast glide (decelerating) a little past the end, the rubber-band back
      const a = c.scrollA, d = c.scrollB - c.scrollA, P1 = DIST * 0.12, OV = 16;
      gsap.set("#dmL", { y: 0 });
      fromTo(tl, "#dmL", { y: 0 }, { y: -P1, duration: d * 0.16, ease: "power2.in" }, a);
      fromTo(tl, "#dmL", { y: -P1 }, { y: -DIST - OV, duration: d * 0.6, ease: "power3.out" }, a + d * 0.16);
      fromTo(tl, "#dmL", { y: -DIST - OV }, { y: -DIST, duration: d * 0.24, ease: "power2.out" }, a + d * 0.76);
      // the vertical motion blur rides the speed (0 → 3.5 pt → 0), an SVG blur in y only (the dates streak, never smear sideways)
      const vb = { s: 0 }, gb = document.getElementById("dmVBg"), setB = () => { gb.setAttribute("stdDeviation", `0 ${vb.s.toFixed(2)}`); document.getElementById("dmL").style.filter = vb.s > 0.05 ? "url(#dmVB)" : "none"; };
      setB();
      fromTo(tl, vb, { s: 0 }, { s: 3.5, duration: d * 0.2, ease: "power2.in", onUpdate: setB }, a + d * 0.06);
      fromTo(tl, vb, { s: 3.5 }, { s: 0, duration: d * 0.45, ease: "power2.out", onUpdate: setB }, a + d * 0.26);
      // „Seen 23:47" (the hit): fades up as the list settles
      gsap.set("#dmSeen", { opacity: 0 });
      fromTo(tl, "#dmSeen", { opacity: 0, y: 3 }, { opacity: 1, y: 0, duration: 0.15, ease: "power2.out" }, c.seenHit);
    }

    /* ---- Z: Senad's „Zakazano" — lib/screens.js done(): the board's screen, nothing invented ---- */
    const zak = (id, host, tl) => {
      tl.to({}, { duration: Z.T.total }, 0);
      const C = window.CHAIRO, B0 = C.booking;
      let html = Screens.done();
      C.booking = B0;
      const P = id === "Z" ? "" : "z2-";   // unique ids per pane
      if (P) html = html.replace(/id="(done|dn-check|dn-tick)"/g, `id="${P}$1"`);
      host.innerHTML = html + `<div class="pl-isl"></div>`;
      const root = host.querySelector("#" + P + "done"), q = (sel) => root.querySelectorAll(sel);
      gsap.set(root, { opacity: 1, visibility: "inherit" });   // inherit: the capture page hides the panes outside their windows
      [".rise", ".rise3", ".rise4"].forEach((sel) => gsap.set(q(sel), { opacity: 0 }));
      fromTo(tl, host.querySelector("#" + P + "dn-check"), { scale: 0.6 }, { scale: 1, duration: 0.3, ease: "back.out(2)" }, c.zakIn);
      fromTo(tl, q(".rise"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.28, ease: "power3.out" }, c.zakIn);
      fromTo(tl, q(".rise3"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, c.zakIn + 0.22);
      fromTo(tl, q(".rise4"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, c.zakIn + 0.4);
      const ttl = q(".rise2 > div");   // the two title lines: „Vidimo se" / „u petak u 19:30."
      sweep(tl, ttl[ttl.length - 1], c.zakStripe, { r: 8, dur: 0.7 });
    };
    zak("Z", hosts.Z, tls.Z);

    /* ---- F: Haris's booking flow (from ovako-zaradjujes-b's S, the owner-approved build; v6: his thumb taps instead of the sweep) ---- */
    if (hosts.F) {
      const tl = tls.F, host = hosts.F, K = window.CHAIRO.colors, C = window.CHAIRO, B0 = C.booking, BF = Z.bookingFlow;
      tl.to({}, { duration: Z.T.total }, 0);
      const B = Object.assign({}, B0, BF, { done: Object.assign({}, B0.done, { rows: B0.done.rows.map((r) => (r[0] === BF.doneRow[0] ? BF.doneRow : r)) }) });
      C.booking = B;
      let html = Screens.flow() + Screens.done();
      C.booking = B0;
      host.innerHTML = html.replace(/id="(done|dn-check|dn-tick)"/g, 'id="f-$1"') + `<div class="pl-isl"></div>`;
      const $f = (sel) => host.querySelector(sel), $$f = (sel) => Array.from(host.querySelectorAll(sel));
      const flip = (target, prop, from, to, t) => tl.fromTo(target, { [prop]: from }, { [prop]: to, duration: 0, immediateRender: false }, t);
      const press = (t, el, k = 0.955) => { tl.to(el, { scale: k, duration: 0.08, ease: "power2.out" }, t - 0.05); tl.to(el, { scale: 1, duration: 0.3, ease: "back.out(2)" }, t + 0.07); };
      const title = (elSel, parts) => { const d = document.createElement("div"); d.style.cssText = "position:absolute;left:0;top:0;visibility:hidden"; d.innerHTML = Screens.titleHTML(parts, 28); $f(elSel).appendChild(d); return d; };
      // step 1: one card (Kenan), his name, the dots, „Nastavi"
      gsap.set("#bc0", { borderRadius: 30, transformPerspective: 700 }); gsap.set("#bi0", { opacity: 1 }); gsap.set("#bd0", { width: 18, opacity: 1 });
      const tA = title("#tl0", [B.who]); gsap.set(tA, { visibility: "inherit" });
      const name = B.barbers[B.barberPick].name, d1 = B.days[B.dayPick], tm1 = B.timesPick[B.timePick];
      const tB = title("#tl0", [{ mark: name }, " " + B.does]), tC = title("#tl1", [{ mark: B.serviceTitle }, ","]);
      const tE = title("#tl2", [d1.phrase[0], { mark: d1.phrase[1] }, " u ", { mark: tm1 }]);
      /* v13 (owner, Round 13 item 5: „both clicks on the time do nothing"): the time drum comes in on the NEXT slot (20:30) and his one
         tap on „20:00" rolls it there; the title and the summary say 20:30 until the tap. No tap on the already-picked „Petak". */
      const PRE = Math.min(1, B.timesPick.length - 1), tmPre = B.timesPick[PRE];
      const tE0 = title("#tl2", [d1.phrase[0], { mark: d1.phrase[1] }, " u ", { mark: tmPre }]), SWAP = c.fTapT + 0.1;
      // the first step staggers in from 0 (header, title, the card, the name, the button), never a full frame first
      const st1 = [["#flow .back", 0], ["#cnt1", 0.02], ["#bar1", 0.02], ["#bar2", 0.04], ["#bar3", 0.06], ["#tl0", 0.06], ["#bc0", 0.12], ["#bi0", 0.2], ["#bd0", 0.24], ["#cta", 0.28]];
      st1.forEach(([el]) => gsap.set($f(el), { opacity: 0, y: 12 }));
      st1.forEach(([el, d]) => tl.to($f(el), { opacity: el === "#cnt1" ? 0.55 : 1, y: 0, duration: 0.26, ease: "power3.out" }, c.flowIn + d));
      // thumb on Kenan's card, then „Nastavi"
      press(c.fTapK, "#bc0", 0.965); press(c.fTapN, "#cta");
      /* v7 (orchestrator: „the black blank screen between booking steps"): v6 faded the whole step view (title + card) out and only
         then staggered the new one in from 0, so for ~0.2 s the screen was black. Now the screen stays live: the header (back,
         counter, the bars) and the button stay; only the old title and the card go (0.1 s, up), and the new title, the day/time
         drums and the button label stagger in right behind them. */
      const OUT = 0.1, IN = 0.26, T0 = c.fTapN + 0.06, S2 = T0 + 0.08, RISE = 10;   // the new title rises as the old one is gone (the card still leaving: never an empty screen)
      tl.to(tA, { opacity: 0, y: -8, duration: 0.08, ease: "power2.in" }, T0);
      tl.to("#b-barber", { opacity: 0, y: -8, duration: 0.12, ease: "power2.in" }, T0);
      tl.to("#cta0", { opacity: 0, duration: OUT, ease: "power2.in" }, T0);
      flip("#b-barber", "visibility", "inherit", "hidden", T0 + 0.12); flip("#b-time", "visibility", "hidden", "inherit", S2);
      tl.to("#cnt1", { opacity: 0, duration: OUT, ease: "power2.in" }, T0);
      tl.to(["#bar2", "#bar3"], { backgroundColor: K.cream, duration: 0.28, ease: "power2.out" }, S2);
      flip(tA, "visibility", "inherit", "hidden", T0 + 0.08); [tB, tC, tE0].forEach((e) => flip(e, "visibility", "hidden", "inherit", S2));
      flip(tE0, "visibility", "inherit", "hidden", SWAP); flip(tE, "visibility", "hidden", "inherit", SWAP);
      const stag = [[tB, 0], ["#tl1", 0.05], ["#tl2", 0.1]].concat(Array.from($f("#b-time").children).map((el, i) => [el, 0.06 + 0.035 * i]));
      stag.push(["#cnt3", 0.06], ["#cta1", 0.06 + 0.035 * $f("#b-time").children.length + 0.04]);
      stag.forEach(([el]) => tl.set(typeof el === "string" ? $f(el) : el, { opacity: 0, y: RISE }, S2));
      stag.forEach(([el, d]) => tl.to(typeof el === "string" ? $f(el) : el, { opacity: el === "#cnt3" ? 0.55 : 1, y: 0, duration: IN, ease: "power3.out" }, S2 + 0.01 + d));
      // the drums sit on Petak / 20:00 (the first free slot after Senad's): the picked rows full, the others falling away
      const AWAY = [0, 1, 2, 3], TILT = [0, 26, 52, 78], SQUASH = [1, 0.9, 0.62, 0.21], FADE = [1, 0.42, 0.16, 0.06];
      const lerp = (a, b, p) => a + (b - a) * p;
      const interp = (x, xs, ys) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };
      const rowPose = (row, pos, h) => { const off = pos - row, away = Math.abs(off), side = off > 0 ? 1 : -1, pull = interp(away, AWAY, [0, 0, h * 0.14, h * 0.7]);
        return { row: { y: -off * h + side * pull, rotationX: side * interp(away, AWAY, TILT), scaleY: interp(away, AWAY, SQUASH), opacity: interp(away, AWAY, FADE), transformPerspective: 500 }, label: { scale: interp(away, [0, 1], [1, 0.8]) } }; };
      const G = Screens.GEO;
      [["dw", B.days.length, B.dayPick, G.day.row], ["tb", B.timesPick.length, PRE, G.time.row]].forEach(([id, n, pick, h]) => {
        for (let i = 0; i < n; i++) { const p0 = rowPose(i, pick, h); gsap.set(`#${id}${i}`, p0.row); gsap.set(`#${id}${i}l`, p0.label); } });
      // v13: the thumb on „20:00" (one row above the centre): the row gives under it, then the drum rolls it to the centre (0.28 s)
      press(c.fTapT, `#tb${B.timePick}l`, 0.93);
      for (let i = 0; i < B.timesPick.length; i++) { const a = rowPose(i, PRE, G.time.row), b = rowPose(i, B.timePick, G.time.row);
        tl.fromTo(`#tb${i}`, a.row, Object.assign({}, b.row, { duration: 0.28, ease: "power3.out", immediateRender: false }), c.fTapT + 0.04);
        tl.fromTo(`#tb${i}l`, a.label, Object.assign({}, b.label, { duration: 0.28, ease: "power3.out", immediateRender: false }), c.fTapT + 0.04); }
      const plus = (hm, m) => { const [h, mm] = hm.split(":").map(Number); const v = h * 60 + mm + m; return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`; };
      $f("#fn1").textContent = `${d1.long} · ${tm1} – ${plus(tm1, B.durationMin)}`;
      $f("#fn2").textContent = `${d1.long} · ${tmPre} – ${plus(tmPre, B.durationMin)}`;   // v13: the summary before his tap
      gsap.set(["#fn1", "#fn2"], { opacity: 0 });
      tl.fromTo("#fn2", { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.24, ease: "power3.out", immediateRender: false }, S2 + 0.3);
      tl.fromTo("#fn2", { opacity: 1 }, { opacity: 0, duration: 0.01, immediateRender: false }, SWAP);
      tl.fromTo("#fn1", { opacity: 0 }, { opacity: 1, duration: 0.01, immediateRender: false }, SWAP);
      sweep(tl, $f("#fn1"), c.fNote, { r: 6, dur: 0.42 });   // „Petak, 23. oktobar · 20:00 – 20:30"
      // „Zakaži · 15 KM" → Zakazano (the flow fades out first, then the parts stagger in: header, title, the card's rows, the buttons)
      press(c.fTapZ, "#cta");
      const D0 = c.done + 0.05, dn = $f("#f-done"), parts = [$f("#f-dn-check"), dn.querySelector(".rise2"), dn.querySelector(".rise3")];
      const rows = Array.from(dn.querySelector(".rise3").children), btns = Array.from(dn.querySelector(".rise4").children);
      const seq = [[parts[0], 0], [parts[1], 0.06], [parts[2], 0.13]].concat(rows.map((r, i) => [r, 0.17 + 0.05 * i]), btns.map((b, i) => [b, 0.2 + 0.05 * rows.length + 0.06 * i]));
      seq.forEach(([el]) => gsap.set(el, { opacity: 0, y: 14 }));
      /* v7: no black frame between „Zakaži" and „Zakazano" (v6: the whole flow faded to black, then the done screen, opaque, popped
         on empty and staggered in). The flow's background stays; its parts leave top → bottom (header + title, the drums + the
         summary, the button) while the done screen (its own background off: the flow's shows through) staggers in on top. */
      gsap.set(dn, { background: "transparent" }); dn.querySelectorAll(":scope > .grad").forEach((g) => gsap.set(g, { opacity: 0 }));
      tl.to(["#flow .back", "#cnt3", "#bar1", "#bar2", "#bar3", "#title"], { opacity: 0, y: -6, duration: 0.08, ease: "power2.in" }, c.done);
      tl.to(["#b-time", "#fn1"], { opacity: 0, y: -8, duration: 0.1, ease: "power2.in" }, c.done + 0.1);
      tl.to("#flow .cta", { opacity: 0, duration: 0.1, ease: "power2.in" }, c.done + 0.16);
      tl.fromTo(dn, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, immediateRender: false }, c.done + 0.02);
      seq.forEach(([el, d]) => tl.to(el, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, D0 + 0.01 + d));
      const tick = $f("#f-dn-tick"), len = tick.getTotalLength();
      gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
      tl.to(tick, { strokeDashoffset: 0, duration: 0.32, ease: "power2.inOut" }, D0 + 0.12);
      const ttl = dn.querySelectorAll(".rise2 > div");   // „u petak u 20:00."
      sweep(tl, ttl[ttl.length - 1], c.doneStripe, { r: 8, dur: 0.6 });
    }

    function sweep(tl, sel, t, o = {}) {
      const el = typeof sel === "string" ? $(sel) : sel, w = document.createElement("span");
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      w.className = "hl"; w.style.borderRadius = `${o.r ?? 12}px`; el.appendChild(w);
      const sh = document.createElement("span"); sh.className = "sheen"; w.appendChild(sh);
      const Wd = el.offsetWidth || 300, BW = Math.max(40, Math.round(Wd * 0.32));
      sh.style.width = `${BW}px`; gsap.set(sh, { skewX: -20 });
      tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0, immediateRender: false }, t);
      tl.fromTo(sh, { x: -BW - 40 }, { x: Wd + 40, duration: o.dur ?? 0.7, ease: "power2.inOut", immediateRender: false }, t);
      tl.fromTo(w, { opacity: 1 }, { opacity: 0, duration: 0, immediateRender: false }, t + (o.dur ?? 0.7));
    }
  }
  window.Phones = { segments, build, FPS };
})();
