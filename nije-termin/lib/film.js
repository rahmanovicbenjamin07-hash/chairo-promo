/* "Nije bio termin": the DOM layer over the drawn world (lib/termin2d.js), on ONE paused root timeline ("main"). From jesi-budan
   lib/film.js (the held phone with forearms, the generic messenger, true-size lock-screen banners, the glass CTA):
     K   Kenan's phone, held LOW in his free (right) hand while the trimmer runs: Amra's DM banner → the chat (her hearts, her
         selfie: he never looks) → "Jesam, dođi u 8."; Monday: one quiet Chairo "Novi termin", Amra's DM again → "Zakaži se u Chairu."
         → ★ "Ne za šišanje, budalo."
     G   Amra's phone, her hands from under the cape: the friends' group chat
     B   Kenan's phone at night (both hands): his profile bio "DM za termin" → "Zakaži se ovdje ↓" + chairo.app
   Every time is a named cue (timing.js). Seek-safe: no Math.random / Date.now / setTimeout. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const TOTAL = T.total;
  const IR = { immediateRender: false };

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);

  /* ---------------- helpers ---------------- */
  const show = (sel, a) => tl.set(sel, { autoAlpha: 1 }, a);
  const hide = (sel, a) => tl.set(sel, { autoAlpha: 0 }, a);
  let nSweep = 0;
  function stripe(el, t, d, o = {}) {
    if (typeof el === "string") el = $(el);
    const w = document.createElement("span"), BW = o.w || 120;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.style.isolation = "isolate"; el.style.overflow = "hidden";
    w.className = "sweep"; w.id = `sweep${nSweep++}`; w.style.width = `${BW}px`; if (o.wo) w.style.setProperty("--wo", o.wo); el.appendChild(w);
    const W = o.width || parseFloat(el.style.width) || 300, x0 = -BW, x1 = W + BW / 2;
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "power1.out", ...IR }, t);
    tl.fromTo(w, { x: x0 }, { x: x1, duration: d, ease: "sine.inOut", ...IR }, t);
    tl.to(w, { opacity: 0, duration: 0.15, ease: "power1.in" }, t + d * 0.8);
  }
  const LOGO_IN = $("#logo-src").innerHTML;
  const logoSvg = (w, h, sw = 52, col = "#F2EFE6") => `<svg width="${w}" height="${h}" viewBox="232 262 560 500" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LOGO_IN}</svg>`;
  const ico = (d, sz, col, sw = 2) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
  const HEART = (sz, col = "#F0435A") => `<svg viewBox="-11 -16 22 23" width="${sz}" height="${sz}" style="display:inline-block;vertical-align:-2px" aria-hidden="true"><path d="M0 6 C-2 2 -10 -2 -10 -8 C-10 -13 -5 -15 0 -10 C5 -15 10 -13 10 -8 C10 -2 2 2 0 6Z" fill="${col}"/></svg>`;
  function touchOf(ph) { const t = document.createElement("div"); t.className = "touch"; ph.screen.append(t); return t; }
  const mkTap = (touch) => (p, t) => {
    tl.set(touch, { x: p.x, y: p.y }, t - 0.14);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.1, ease: "power2.out", ...IR }, t - 0.14);
    tl.to(touch, { scale: 0.8, duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut" }, t - 0.02);
    tl.to(touch, { opacity: 0, duration: 0.08, ease: "power1.in" }, t + 0.06);
  };
  const PX = Z.phone.x;
  const frameAt = (px, py, sx, sy, s) => ({ x: sx - 540 - (px - 195) * s, y: sy - 960 - (py - 422) * s, scale: s });
  /* the hands holding a phone (flat matte, no outlines; the proven jesi-budan grip): the forearms come up from below the frame, the thumbs
     over the edges. handsR = the same right hand alone (his other hand is on the trimmer). */
  const handsSvg = (skin, sleeve) => `<svg class="hands" width="720" height="2060" viewBox="-360 -560 720 2060" aria-hidden="true">
      <path d="M-325 1500 L-228 330 Q-224 280 -184 286 L-150 300 L-245 1500Z" fill="${sleeve}"/><path d="M325 1500 L228 330 Q224 280 184 286 L150 300 L245 1500Z" fill="${sleeve}"/>
      <path d="M-236 330 Q-252 170 -214 120 Q-196 100 -188 132 L-182 360 Q-206 380 -236 330Z" fill="${skin}"/><path d="M236 330 Q252 170 214 120 Q196 100 188 132 L182 360 Q206 380 236 330Z" fill="${skin}"/>
      <path d="M-214 260 Q-170 224 -150 196 Q-136 182 -126 196 Q-134 232 -184 292Z" fill="${skin}"/><path d="M214 260 Q170 224 150 196 Q136 182 126 196 Q134 232 184 292Z" fill="${skin}"/>
      <path d="M-196 170 Q-214 200 -206 250" stroke="rgba(0,0,0,.12)" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M196 170 Q214 200 206 250" stroke="rgba(0,0,0,.12)" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
  const handsR = (skin, sleeve) => `<svg class="hands" width="720" height="2060" viewBox="-360 -560 720 2060" aria-hidden="true">
      <path d="M325 1500 L228 330 Q224 280 184 286 L150 300 L245 1500Z" fill="${sleeve}"/>
      <path d="M236 330 Q252 170 214 120 Q196 100 188 132 L182 360 Q206 380 236 330Z" fill="${skin}"/>
      <path d="M214 260 Q170 224 150 196 Q136 182 126 196 Q134 232 184 292Z" fill="${skin}"/>
      <path d="M196 170 Q214 200 206 250" stroke="rgba(0,0,0,.12)" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
  const SKIN = P2.SKIN;
  const flip = (sel, prop, a, b, t) => tl.fromTo(sel, { [prop]: a }, { [prop]: b, duration: 0, ...IR }, t);
  const ab = (x, y, w, h, cls, html, st = "", idd = "") => `<div class="ab ${cls}"${idd ? ` id="${idd}"` : ""} style="left:${x}px;top:${y}px;${w != null ? `width:${w}px;` : ""}${h != null ? `height:${h}px;` : ""}${st}">${html}</div>`;
  const CHEV_L = '<path d="m15 18-6-6 6-6"/>', MIC = '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4"/>';
  const CHAT_IC = '<path d="M4 5h16v11H9l-5 4z"/>';
  const layer = (ph, idd, html, vis) => { ph.content.insertAdjacentHTML("beforeend", `<div class="lay" id="${idd}" style="visibility:${vis ? "visible" : "hidden"}">${html}</div>`); };
  const showL = (idd, t) => flip(`#${idd}`, "visibility", "hidden", "inherit", t), hideL = (idd, t) => flip(`#${idd}`, "visibility", "inherit", "hidden", t);
  const RS = {};
  function rigIn(rig, st, t) { const f = { x: st.x, y: st.y + 620, scale: st.scale, rotation: -5 };
    tl.set(rig, { x: f.x, y: f.y, scale: f.scale, rotation: f.rotation, opacity: 1 }, t); show(rig, t);
    tl.fromTo(rig, { x: f.x, y: f.y, rotation: f.rotation, scale: f.scale }, { x: st.x, y: st.y, rotation: 0, scale: st.scale, duration: 0.3, ease: "power3.out", ...IR }, t); RS[rig] = st; }
  function rigTo(rig, st, t, d = 0.34, ease = "power2.inOut") { const s = RS[rig]; tl.fromTo(rig, { x: s.x, y: s.y, scale: s.scale }, { x: st.x, y: st.y, scale: st.scale, duration: d, ease, ...IR }, t); RS[rig] = st; }
  function rigOut(rig, t, d = 0.2) { const s = RS[rig]; tl.fromTo(rig, { y: s.y, rotation: 0 }, { y: s.y + 1100, rotation: 6, duration: d, ease: "power2.in", ...IR }, t); hide(rig, t + d); }
  gsap.set(["#rigK", "#rigG", "#rigB"], { autoAlpha: 0 });
  /* a low-held phone: its top edge at screen y `top` (the faces stay readable above it), scale s */
  const LOW = (s, top = 800) => frameAt(195, 422, PX, top + 422 * s, s);
  /* type a string letter by letter (seek-safe: one span per letter, its visibility flipped at its time) */
  const typed = (idd, str) => `<span id="${idd}">${[...str].map((ch, i) => `<span class="ty" id="${idd}-${i}" style="visibility:hidden">${ch === " " ? "&nbsp;" : esc(ch)}</span>`).join("")}</span>`;
  const typeOut = (idd, str, t0, dur) => { const n = [...str].length; for (let i = 0; i < n; i++) flip(`#${idd}-${i}`, "visibility", "hidden", "inherit", t0 + dur * i / n); };

  Screens.injectCss();
  const lockHTML = (date, time, note) => Screens.lock().replace(/<div class="ldate">[^<]*<\/div>/, `<div class="ldate">${esc(date)}</div>`).replace(/<div class="ltime">[^<]*<\/div>/, `<div class="ltime">${esc(time)}</div>`).replace('<div class="nl" id="lk-nl"></div>', `<div class="nl">${note}</div>`).replace(/id="lk[^"]*"/g, "");
  const note = (top, icon, iconBg, head, ago, msg, idd, h) => `<div class="nb" id="${idd}" style="top:${top}px${h ? `;height:${h}px` : ""}"><div class="ai" style="background:${iconBg}">${icon}</div><div class="tx"><div class="h"><span>${esc(head)}</span><span>${esc(ago)}</span></div><div class="m">${msg}</div></div></div>`;
  const chatIcon = ico(CHAT_IC, 24, "#fff", 2.2);
  const chairIcon = logoSvg(30, 27, 56);
  const D = Z.dm;
  const avatarA = (sz) => `<div class="av" style="width:${sz}px;height:${sz}px;background:#F4C6D2"><img data-p="amra" style="width:100%;height:100%;object-fit:cover;object-position:50% 22%"/></div>`;
  const msHead = () => `<div class="hd">${ab(14, 66, 26, 30, "", ico(CHEV_L, 26, "#F5F5F7", 2.4))}${avatarA(46).replace('style="', 'style="position:absolute;left:42px;top:58px;')}<div class="nm" style="left:100px;top:60px">${esc(D.name)} ${HEART(15)}</div><div class="sb" style="left:100px;top:82px">${esc(D.sub)}</div></div>`;
  const msFoot = () => `<div class="ft"><div class="in">Poruka…</div>${ab(342, 20, 26, 26, "", ico(MIC, 24, "#F5F5F7", 2))}</div>`;

  /* ================= rig K: Kenan's phone in his free hand (held low; his face + the client above it) ================= */
  const phK = IPhone.create($("#phK"), { id: "pk", time: Z.lock.time, battery: 61, glare: false });
  $("#rigK").insertAdjacentHTML("beforeend", handsR(SKIN.b, "#D9A53A"));
  const tapK = mkTap(touchOf(phK));
  /* Tue: the banner (already there at frame 0) */
  layer(phK, "K-lock", lockHTML(Z.lock.date, Z.lock.time, note(232, chatIcon, "#4C5BD4", D.name, D.ago, esc(D.msg), "nbA")), true);
  /* the chat: what HE never looks at: her story heart, a compliment with hearts, her dressed-up selfie in the header */
  layer(phK, "K-chat", `<div class="ms">${msHead()}
      <div class="dv" style="top:128px">Ned, 13. dec</div>
      <div class="rx" id="kStory" style="top:152px"><div class="th">${avatarA(58).replace('class="av"', 'class="av sq"')}</div><div class="tt">${esc(D.story)}</div><div class="hb">${HEART(30)}</div></div>
      <div class="bb th" id="kNice" style="top:244px">${esc(D.nice)} ${HEART(16)}${HEART(16)}</div>
      <div class="dv" style="top:318px">Danas</div>
      <div class="bb th" id="kMsg" style="top:342px">${esc(D.msg)}</div>
      <div class="bb me" id="kRep" style="top:390px;visibility:hidden">${esc(D.reply)}</div>
      ${msFoot()}</div>`, false);
  /* Mon: one quiet Chairo push; then Amra's DM on top of it */
  layer(phK, "K-lock2", lockHTML(Z.lock.date2, Z.lock.time2, note(232, chairIcon, "#000", Z.push.app, Z.push.when, `<b>${esc(Z.push.title)}</b><br>${esc(Z.push.body)}`, "nbC", 92) + note(232, chatIcon, "#4C5BD4", D.name, D.ago, esc(D.msg), "nbA2")), false);
  layer(phK, "K-chat2", `<div class="ms">${msHead()}
      <div class="dv" style="top:128px">Uto, 15. dec</div>
      <div class="bb th" style="top:152px">${esc(D.msg)}</div>
      <div class="bb me" style="top:199px">${esc(D.reply)}</div>
      <div class="dv" style="top:256px">Danas</div>
      <div class="bb th" style="top:280px">${esc(D.msg)}</div>
      <div class="bb me" id="kRep2" style="top:327px;visibility:hidden">${esc(D.reply2)}</div>
      <div class="bb th" id="kStar" style="top:374px;visibility:hidden">${esc(D.star)}</div>
      ${msFoot()}</div>`, false);
  {
    const S0 = LOW(1.85, 800), S1 = LOW(1.95, 790);
    gsap.set("#rigK", { x: S0.x, y: S0.y, scale: S0.scale, rotation: 0, autoAlpha: 1 }); RS["#rigK"] = S0;
    rigTo("#rigK", S1, 0.05, c.open - 0.1, "sine.out");
    /* his thumb on the banner → the chat comes up (he keeps his eyes on the fade) */
    tapK({ x: 195, y: 269 }, c.open);
    showL("K-chat", c.open + 0.03); hideL("K-lock", c.open + 0.25);
    tl.fromTo("#K-chat", { y: 844 }, { y: 0, duration: 0.22, ease: "power3.out", ...IR }, c.open + 0.03);
    rigTo("#rigK", LOW(2.0, 790), c.open + 0.05, 0.3);
    stripe("#kStory", c.hearts, 0.45, { w: 80, width: 300 }); stripe("#kNice", c.hearts + 0.3, 0.45, { w: 80, width: 270 });
    /* "Jesam, dođi u 8." is sent (the keyboard is below the frame; the key clicks run while he says it) */
    flip("#kRep", "visibility", "hidden", "inherit", c.send);
    tl.fromTo("#kRep", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.18, ease: "power3.out", ...IR }, c.send);
    rigOut("#rigK", c.aroom - 0.12, 0.16);
    /* Monday */
    hideL("K-chat", c.day); showL("K-lock2", c.day);
    gsap.set(["#nbC", "#nbA2"], { opacity: 0 });
    { const tm = $("#phK .iph-stb .tm"); if (tm) { tm.innerHTML = `<span id="tmA">${esc(Z.lock.time)}</span><span id="tmB" style="display:none">${esc(Z.lock.time2)}</span>`; flip("#tmA", "display", "inline", "none", c.day); flip("#tmB", "display", "none", "inline", c.day); } }
    rigIn("#rigK", LOW(1.85, 800), c.day + 0.06);
    tl.fromTo("#nbC", { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.26, ease: "power3.out", ...IR }, c.push);
    stripe("#nbC", c.push + 0.3, 0.5, { w: 80, width: 372 });
    rigTo("#rigK", LOW(1.95, 790), c.push + 0.3, Math.max(0.3, c.b2 - c.push - 0.3), "sine.inOut");
    /* her DM lands on top; the Chairo push slides down under it */
    tl.fromTo("#nbC", { y: 0 }, { y: 82, duration: 0.24, ease: "power3.out", ...IR }, c.b2);
    tl.fromTo("#nbA2", { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.26, ease: "power3.out", ...IR }, c.b2 + 0.02);
    tapK({ x: 195, y: 269 }, c.open2);
    showL("K-chat2", c.open2 + 0.03); hideL("K-lock2", c.open2 + 0.25);
    tl.fromTo("#K-chat2", { y: 844 }, { y: 0, duration: 0.22, ease: "power3.out", ...IR }, c.open2 + 0.03);
    flip("#kRep2", "visibility", "hidden", "inherit", c.send2);
    tl.fromTo("#kRep2", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.18, ease: "power3.out", ...IR }, c.send2);
    /* ★ her reply: the phone comes closer, a stripe on it */
    flip("#kStar", "visibility", "hidden", "inherit", c.rep);
    tl.fromTo("#kStar", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.18, ease: "power3.out", ...IR }, c.rep);
    rigTo("#rigK", LOW(2.25, 760), c.rep, 0.34, "power3.out");
    stripe("#kStar", c.rep + 0.35, 0.5, { w: 80, width: 230 });
    rigOut("#rigK", c.cta - 0.05, 0.22);
  }

  /* ================= rig G: Amra's phone, her hands from under the cape: the friends' group chat ================= */
  {
    const G = Z.group;
    const phG = IPhone.create($("#phG"), { id: "pg", time: "20:01", battery: 44, glare: false });
    const nm = (n, col) => `<div class="gn" style="color:${col}">${esc(n)}</div>`;
    const grpAv = `<div style="position:absolute;left:42px;top:58px;width:46px;height:46px">${["#E8C46A", "#7FC4A6", "#F4C6D2"].map((col, i) => `<span class="av" style="position:absolute;left:${[0, 18, 9][i]}px;top:${[0, 2, 18][i]}px;width:28px;height:28px;background:${col};font-size:12px;color:#141414;box-shadow:0 0 0 2px #141417">${"LAA"[i]}</span>`).join("")}</div>`;
    phG.content.innerHTML = `<div class="lay" style="visibility:visible"><div class="ms"><div class="hd">${ab(14, 66, 26, 30, "", ico(CHEV_L, 26, "#F5F5F7", 2.4))}${grpAv}<div class="nm" style="left:100px;top:60px">${esc(G.name)}</div><div class="sb" style="left:100px;top:82px">${esc(G.sub)}</div></div>
      <div class="dv" style="top:124px">Danas</div>
      <div class="bb me" style="top:148px">${esc(G.old)} ${HEART(15, "#fff")}</div>
      <div style="position:absolute;left:14px;top:196px">${nm(G.f1[0], G.f1[2])}</div><div class="bb th" style="top:214px">${esc(G.oldA)}</div>
      <div style="position:absolute;left:14px;top:262px">${nm(G.f2[0], G.f2[2])}</div><div class="bb th" style="top:280px">${esc(G.oldB)}</div>
      <div class="bb me" style="top:328px">${esc(G.me)}</div>
      <div id="gF1"><div style="position:absolute;left:14px;top:376px">${nm(G.f1[0], G.f1[2])}</div><div class="bb th big" id="gB1" style="top:394px">${esc(G.f1[1])}</div></div>
      <div id="gF2"><div style="position:absolute;left:14px;top:446px">${nm(G.f2[0], G.f2[2])}</div><div class="bb th big" id="gB2" style="top:464px">${esc(G.f2[1])}</div></div>
      ${msFoot()}</div></div>`;
    $("#rigG").insertAdjacentHTML("beforeend", handsSvg(SKIN.a, "#3A3F47"));
    gsap.set(["#gF1", "#gF2"], { opacity: 0 });
    rigIn("#rigG", LOW(1.85, 820), c.gc);
    tl.fromTo("#gF1", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.18, ease: "power3.out", ...IR }, c.g1);
    tl.fromTo("#gF2", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.18, ease: "power3.out", ...IR }, c.g2);
    rigTo("#rigG", LOW(1.92, 790), c.g1, Math.max(0.3, c.turn - c.g1 - 0.2), "sine.inOut");
    rigOut("#rigG", c.turn - 0.14, 0.16);
  }

  /* ================= rig B: that night, Kenan in his own chair: the profile bio moves the bookings out of the DMs ================= */
  {
    const B = Z.bio;
    const phB = IPhone.create($("#phB"), { id: "pb", time: "22:40", battery: 18, glare: false });
    const row = (y, lab, val, idd) => `<div class="pr" style="top:${y}px"><span class="pl">${esc(lab)}</span><span class="pv"${idd ? ` id="${idd}"` : ""}>${val}</span></div>`;
    const edit = `<div class="pg" id="bEdit">
        <div class="ph"><span style="left:16px">${esc(B.cancel)}</span><b>${esc(B.title)}</b><span id="bDone" style="right:16px;color:#5B8CFF;font-weight:700">${esc(B.done)}</span></div>
        <div style="position:absolute;left:152px;top:112px;width:86px;height:86px;border-radius:50%;overflow:hidden;background:#F4E2BE"><img data-p="kenan" style="width:100%;height:100%;object-fit:cover;object-position:50% 20%"/></div>
        <div style="position:absolute;left:0;right:0;top:206px;text-align:center;font-size:14px;font-weight:600;color:#5B8CFF">${esc(B.photo)}</div>
        ${row(240, "Ime", esc(B.name))}${row(292, "Korisničko ime", esc(B.user))}
        ${row(344, "Bio", `<span id="bOld">${esc(B.oldBio)}</span>${typed("bNew", B.newBio)}<span class="caret" id="bCar1"></span>`, "bBio")}
        ${row(396, "Link", `<span id="bLinkPh" style="color:rgba(245,245,247,.35)">Dodaj link</span>${typed("bLink", B.link)}<span class="caret" id="bCar2"></span>`, "bLinkV")}</div>`;
    const prof = `<div class="pg" id="bProf" style="visibility:hidden">
        <div class="ph"><b class="rise">${esc(B.user)}</b></div>
        <div class="rise" style="position:absolute;left:16px;top:108px;width:82px;height:82px;border-radius:50%;overflow:hidden;background:#F4E2BE;box-shadow:0 0 0 2px #0b0b0d,0 0 0 4px #5B8CFF"><img data-p="kenan" style="width:100%;height:100%;object-fit:cover;object-position:50% 20%"/></div>
        <div class="rise" style="position:absolute;left:120px;right:16px;top:124px;display:flex;justify-content:space-around;text-align:center">${[[B.posts, "objave"], [B.followers, "pratilaca"], [B.following, "prati"]].map(([n, l]) => `<div><div style="font-size:18px;font-weight:700">${n}</div><div style="font-size:12.5px;color:rgba(245,245,247,.6)">${l}</div></div>`).join("")}</div>
        <div class="rise2" style="position:absolute;left:16px;top:204px;font-size:15px;font-weight:700">${esc(B.name)} · frizer</div>
        <div class="rise3" id="bProfBio" style="position:absolute;left:16px;top:228px;width:300px;font-size:15px;line-height:21px">${esc(B.newBio)}<br><span style="color:#8FB0FF;font-weight:600">🔗&#xFE0E;</span></div>
        <div class="rise4" style="position:absolute;left:16px;right:16px;top:290px;height:36px;border-radius:10px;background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700">Uredi profil</div></div>`;
    phB.content.innerHTML = `<div class="lay" style="visibility:visible"><div class="ms sp">${edit}${prof}</div></div>`;
    /* the link line in the profile: a drawn link icon + chairo.app (no emoji glyph) */
    $("#bProfBio").innerHTML = `${esc(B.newBio)}<br><span style="display:inline-flex;align-items:center;gap:5px;color:#8FB0FF;font-weight:600">${ico('<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>', 15, "#8FB0FF", 2.4)}${esc(B.link)}</span>`;
    $("#rigB").insertAdjacentHTML("beforeend", handsSvg(SKIN.b, "#D9A53A"));
    const tapB = mkTap(touchOf(phB));
    gsap.set(["#bCar1", "#bCar2"], { opacity: 0 });
    rigIn("#rigB", LOW(1.85, 800), c.turn + 0.08);
    rigTo("#rigB", LOW(2.0, 785), c.turn + 0.4, Math.max(0.3, c.save - c.turn - 0.4), "sine.inOut");
    /* "DM za termin" is selected (the iOS blue) and deleted, then the new bio types in, then the link */
    tapB({ x: 250, y: 370 }, c.del);
    tl.fromTo("#bOld", { backgroundColor: "rgba(91,140,255,0)" }, { backgroundColor: "rgba(91,140,255,.45)", duration: 0.08, ...IR }, c.del + 0.02);
    flip("#bOld", "display", "inline", "none", c.del + 0.28);
    flip("#bCar1", "opacity", 0, 1, c.del + 0.28);
    typeOut("bNew", B.newBio, c.bio, 0.72);
    flip("#bCar1", "opacity", 1, 0, c.link - 0.02);
    flip("#bLinkPh", "display", "inline", "none", c.link - 0.02); flip("#bCar2", "opacity", 0, 1, c.link - 0.02);
    typeOut("bLink", B.link, c.link, 0.42);
    flip("#bCar2", "opacity", 1, 0, c.save - 0.05);
    stripe("#bBio", c.link - 0.2, 0.45, { w: 70, width: 230 });
    tapB({ x: 340, y: 84 }, c.save);
    tl.fromTo("#bDone", { scale: 1 }, { scale: 0.9, duration: 0.06, yoyo: true, repeat: 1, ...IR }, c.save - 0.03);
    flip("#bEdit", "visibility", "inherit", "hidden", c.prof);
    Screens.reveal(tl, "#bProf", c.prof, { y: -14, dur: 0.2, items: [[".rise", 0], [".rise2", 0.03], [".rise3", 0.06], [".rise4", 0.09]] });
    flip("#bProf", "visibility", "hidden", "inherit", c.prof);
    stripe("#bProfBio", c.prof + 0.25, 0.45, { w: 70, width: 300 });
    rigOut("#rigB", c.day - 0.14, 0.16);
  }

  /* ================= the END: the glass quick CTA over the still-playing shop (all at once; no logo, no counter) ================= */
  {
    const E = Z.endCta;
    const big = ["Koliko tebi", "dnevno stigne", "„jesi slobodan”?"], s2 = ["Pošalji ovo frizeru", "kojem treba aplikacija."];
    ["#eq0", "#eq1", "#eq1b"].forEach((q, i) => ($(q).textContent = big[i]));
    $("#eq2").textContent = s2[0]; $("#eq3").textContent = s2[1];
    $("#eq4").textContent = `${E.ask} ↓`; $("#eq5").textContent = E.barber;
    if (big.join(" ") !== E.lines[0] || s2.join(" ") !== E.lines[1]) console.warn("endCta copy changed: update the line split in film.js");
    tl.fromTo("#endg", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", ...IR }, c.cta);
    tl.fromTo("#endq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", ...IR }, c.cta + 0.3);
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
