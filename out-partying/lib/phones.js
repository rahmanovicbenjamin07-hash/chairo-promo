/* lib/phones.js — Kenan's phone screen: the board's dark Raspored (lib/dz.js, verbatim from dizajn.html) with the Friday
   before-state edits from SPEC → OBJECTS, and the board's "Kome zakazuješ?" sheet. Three bookings, three taps each:
   "Zakaži" on the next free row → the sheet slides up → the name under "Nedavni klijenti" → "Dalje · usluga i vrijeme" →
   the sheet slides down, the free row fades out and the booked row staggers in element by element (never a full frame
   first), the header count changes, a thin white pass runs over the new row.
   The screen runs on its own paused film-time timeline; tools/capture-screens.mjs renders it to JPG frames that
   lib/world.js maps onto the rounded 3D iPhone (one object from the wide shot to the POV).
     Phones.build(host, tl)  → builds the screen into host, adds its animation to tl (film time)
     Phones.targets()        → { zakazi[3], name[3], dalje } tap points in screen points (390 × 844), measured on a
                               temporary copy (world.js moves Kenan's thumb to them) */
(function () {
  const FPS = 30;
  const fr = (x) => Math.floor(x * FPS) / FPS;
  function segments(c) { const t0 = fr(c.screenFrom); return [{ id: "R", t0, n: Math.ceil((c.screenTo - t0) * FPS) + 1 }]; }

  const CSS = `
  .pl-isl{position:absolute;left:50%;top:11px;width:126px;height:37px;margin-left:-63px;border-radius:19px;background:#000;z-index:50}
  #kome{position:absolute;inset:0;z-index:30}
  .hl{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:0;z-index:5}
  .hl .sheen{position:absolute;top:-30%;bottom:-30%;left:0;background:linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.07) 28%,rgba(255,255,255,.26) 50%,rgba(255,255,255,.07) 72%,rgba(255,255,255,0) 100%)}`;

  /* the DOM: Raspored (Friday) + the sheet. Returns handles. */
  function dom(host) {
    const Z = window.Z, R = Z.raspored, DZ = window.DZ;
    if (!document.getElementById("pl-css")) { const st = document.createElement("style"); st.id = "pl-css"; st.textContent = DZ.css + CSS; document.head.appendChild(st); }
    const ph = IPhone.create(host, { id: "rph", time: Z.statusTime, battery: 41, glare: false, bare: true });
    ph.content.innerHTML = `<div id="rp">${DZ.raspored}</div><div id="kome">${DZ.kome}</div>`;
    ph.screen.insertAdjacentHTML("beforeend", `<div class="pl-isl"></div>`);
    const q = (s, el = ph.content) => el.querySelector(s), qa = (s, el = ph.content) => [...el.querySelectorAll(s)];
    const rp = q("#rp");
    // week strip: Pet 9 selected (the board's selected style moves from Sri to Pet)
    const days = qa("div", rp).filter((d) => d.style.flex.startsWith("1") && d.style.textAlign === "center");
    const selSt = days.find((d) => d.textContent.trim().startsWith("Sri")).getAttribute("style"), offSt = days.find((d) => d.textContent.trim().startsWith("Pon")).getAttribute("style");
    days.forEach((d) => d.setAttribute("style", d.textContent.trim().startsWith(R.sel) ? selSt : offSt));
    // no now-line on a future day
    qa("div", rp).filter((d) => d.style.top === "431px" && d.style.position === "absolute").forEach((d) => d.remove());
    q("#dz-date").textContent = R.date;
    q("#dz-count").innerHTML = R.counts.map((s, i) => `<span id="cn${i}"${i ? ' style="position:absolute;right:0;top:0;opacity:0"' : ""}>${s}</span>`).join("");
    // templates from the board's rows
    const tplBooked = q("#dz-mirza").parentElement, list = tplBooked.parentElement;
    const rows0 = [...list.children];
    const tplPause = rows0.find((r) => r.textContent.includes("Pauza"));
    const tplFree = rows0.find((r) => !r.id && r.textContent.includes("Slobodno"));
    const portraits = {};
    rows0.forEach((r) => { const card = r.children[1]; if (!card) return; const nm = card.children[1] && card.children[1].firstElementChild; const av = card.firstElementChild;
      if (nm && av && av.tagName === "SPAN" && av.querySelector("svg")) portraits[nm.textContent.trim()] = av; });
    const kome = q("#kome"), recent = qa("div", kome).find((d) => d.textContent.trim() === "Nedavni klijenti").nextElementSibling;
    const clean = (el) => { el.removeAttribute("id"); qa("[id]", el).forEach((x) => x.removeAttribute("id")); return el; };
    const avatar = (name) => {
      if (portraits[name]) return clean(portraits[name].cloneNode(true));
      // no portrait on the board for this name: the board's letter avatar (the gost row's), with the initial
      const s = document.createElement("span"); s.setAttribute("style", "width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0"); s.textContent = name[0]; return s;
    };
    const booked = (tm, name, svc, until, price, id) => {
      const r = clean(tplBooked.cloneNode(true)), card = r.children[1];
      r.querySelector(".t").textContent = tm;
      card.replaceChild(avatar(name), card.firstElementChild);
      const tx = card.children[1].children; tx[0].textContent = name; tx[1].textContent = `${svc} · do ${until}`;
      card.querySelector(":scope > .t").textContent = price;
      if (id) { card.id = id; card.firstElementChild.id = id + "-av"; tx[0].id = id + "-nm"; tx[1].id = id + "-sv"; card.querySelector(":scope > .t").id = id + "-pr"; r.querySelector(".t").id = id + "-tm"; }
      return r;
    };
    list.innerHTML = "";
    R.rows.forEach(([tm, a, b, c, d]) => {
      if (a === "pause") { const r = clean(tplPause.cloneNode(true)); r.querySelector(".t").textContent = tm; list.appendChild(r); return; }
      if (a !== "free") { list.appendChild(booked(tm, a, b, c, d)); return; }
      const i = b, bk = R.booked[i], slot = document.createElement("div");
      slot.id = `sl${i}`; slot.style.position = "relative";
      const af = booked(tm, bk[0], bk[1], bk[2], bk[3], `nw${i}`); af.id = `af${i}`;
      const bf = clean(tplFree.cloneNode(true)); bf.id = `bf${i}`; Object.assign(bf.style, { position: "absolute", left: "0", right: "0", top: "0" });
      bf.querySelector(".t").textContent = tm; bf.querySelector(".t").id = `bt${i}`;
      bf.children[1].id = `fr${i}`; bf.children[1].style.position = "relative"; bf.children[1].lastElementChild.id = `zk${i}`; bf.children[1].firstElementChild.id = `ft${i}`;
      slot.append(af, bf); list.appendChild(slot);
    });
    // the sheet: every recent client gets the board's check (only the selected one shows it)
    const rec = {}; [...recent.children].forEach((r) => { rec[r.children[1].firstElementChild.textContent.trim()] = r; });
    const chk = q("#dz-recent0-chk"), selRow = q("#dz-recent0").getAttribute("style"), offRow = rec.Mirza.getAttribute("style");
    Object.entries(rec).forEach(([n, r]) => { r.id = `rc-${n}`; if (!r.querySelector("#dz-recent0-chk")) { const k = clean(chk.cloneNode(true)); k.id = `rc-${n}-chk`; k.style.opacity = "0"; r.appendChild(k); } else chk.id = `rc-${n}-chk`; });
    return { ph, q, qa, rec, selRow, offRow };
  }

  function rel(el, base) { const r = el.getBoundingClientRect(), b = base.getBoundingClientRect(); return { x: r.left - b.left + r.width / 2, y: r.top - b.top + r.height / 2, w: r.width, h: r.height }; }

  /* tap points (screen points), measured on a temporary copy of the screen */
  function targets() {
    const host = document.createElement("div");
    host.setAttribute("style", "position:absolute;left:0;top:0;width:390px;height:844px;visibility:hidden;pointer-events:none");
    document.body.appendChild(host);
    const D = dom(host), base = D.ph.content, B = window.Z.raspored.booked;
    const out = { zakazi: [0, 1, 2].map((i) => rel(D.q(`#zk${i}`), base)), name: B.map((b) => rel(D.rec[b[0]], base)),
      nameText: B.map((b) => { const rg = document.createRange(); rg.selectNodeContents(D.rec[b[0]].children[1].firstElementChild); return rel(rg, base); }),   // v8: the name's glyph box (a Range: the div is full-width); the thumb lands just right of it
      dalje: rel(D.q("#dz-dalje"), base),
      row: [0, 1, 2].map((i) => rel(D.q(`#fr${i}`), base)) };
    host.remove();
    return out;
  }

  function build(host, tl) {
    const Z = window.Z, c = Z.T.cues, D = dom(host), { q, rec } = D;
    tl.to({}, { duration: Z.T.total }, 0);
    const fromTo = (t, a, b, at) => tl.fromTo(t, a, Object.assign({ immediateRender: false }, b), at);
    const kome = q("#kome");
    gsap.set(kome, { y: 844 });
    const hFree = q("#bf0").offsetHeight, hAfter = q("#af0").offsetHeight;
    [0, 1, 2].forEach((i) => {
      gsap.set(`#sl${i}`, { height: hFree });
      gsap.set([`#nw${i}`, `#nw${i}-av`, `#nw${i}-nm`, `#nw${i}-sv`, `#nw${i}-pr`, `#nw${i}-tm`], { opacity: 0 });
    });
    // v2: "Zakaži" gets a visible press state (a soft cream pill behind the label, same layout: padding offset by margin)
    [0, 1, 2].forEach((i) => Object.assign(q(`#zk${i}`).style, { padding: "5px 9px", margin: "-5px -9px", borderRadius: "14px", backgroundColor: "rgba(242,239,230,0)" }));
    const press = (el, t, s = 0.94) => { gsap.set(el, { transformOrigin: "50% 50%" }); tl.to(el, { scale: s, duration: 0.06, ease: "power2.out" }, t - 0.02); tl.to(el, { scale: 1, duration: 0.2, ease: "power2.out" }, t + 0.05); };
    const select = (name, t, d = 0.1) => {
      Object.entries(rec).forEach(([n, r]) => {
        const on = n === name;
        tl.to(r, { backgroundColor: on ? "#F2EFE6" : "rgba(242,239,230,0)", color: on ? "#141414" : "#F2EFE6", duration: d, ease: "power1.out" }, t);
        tl.to(`#rc-${n}-chk`, { opacity: on ? 1 : 0, duration: d, ease: "power1.out" }, t);
      });
    };
    gsap.set(rec.Dino, { backgroundColor: "#F2EFE6", color: "#141414" });
    Object.keys(rec).forEach((n) => { if (n !== "Dino") gsap.set(rec[n], { backgroundColor: "rgba(242,239,230,0)", color: "#F2EFE6" }); });
    c.books.forEach((b, i) => {
      const [t1, t2, t3] = b.tap, name = Z.raspored.booked[i][0];
      press(`#zk${i}`, t1, 0.9);
      tl.to(`#zk${i}`, { backgroundColor: "rgba(242,239,230,0.24)", duration: 0.05, ease: "power1.out" }, t1 - 0.02);
      tl.to(`#zk${i}`, { backgroundColor: "rgba(242,239,230,0)", duration: 0.25, ease: "power1.in" }, t1 + 0.12);
      fromTo(kome, { y: 844 }, { y: 0, duration: b.sheetUpD, ease: "power3.out" }, b.sheetUp);
      // for whom: a white pass over the client's row in "Nedavni klijenti" (on the dark row, before the tap), then he is selected
      if (b.nameStripe >= b.sheetUp + b.sheetUpD - 0.02) sweep(tl, `#rc-${name}`, b.nameStripe, { r: 14, dur: b.nameStripeD ?? 0.34 });
      select(name, t2 - 0.02);
      press("#dz-dalje", t3, 0.97);
      fromTo(kome, { y: 0 }, { y: 844, duration: 0.16, ease: "power2.in" }, b.sheetDown);
      // the sheet resets to the board state while it is off screen (Dino selected)
      if (i < 2) select("Dino", b.sheetDown + 0.3, 0.01);
      // the free row's contents fade out under the sheet, the booked row staggers in (card → avatar → name → service → price)
      tl.to([`#ft${i}`, `#zk${i}`], { opacity: 0, duration: 0.08, ease: "power1.in" }, b.land - 0.08);
      tl.to(`#fr${i}`, { borderColor: "rgba(255,255,255,0)", duration: 0.12, ease: "power1.in" }, b.land - 0.08);
      tl.to(`#bt${i}`, { opacity: 0, duration: 0.12 }, b.land);
      tl.to(`#sl${i}`, { height: hAfter, duration: 0.3, ease: "power2.out" }, b.land);
      [[`#nw${i}`, 0], [`#nw${i}-tm`, 0], [`#nw${i}-av`, 0.04], [`#nw${i}-nm`, 0.08], [`#nw${i}-sv`, 0.12], [`#nw${i}-pr`, 0.16]].forEach(([el, d]) =>
        fromTo(el, { opacity: 0, y: 6 }, { opacity: el.endsWith("-sv") ? 0.6 : 1, y: 0, duration: 0.16, ease: "power3.out" }, b.land + d));
      tl.to(`#cn${i}`, { opacity: 0, duration: 0.14, ease: "power1.in" }, b.count);
      fromTo(`#cn${i + 1}`, { opacity: 0 }, { opacity: 1, duration: 0.18, ease: "power1.out" }, b.count + 0.06);
      sweep(tl, `#nw${i}`, b.stripe, { r: 16, dur: 0.34 });
    });
    // what: before booking 1, a white pass over the 16:00 "Slobodno · 30 min" row
    sweep(tl, "#fr0", c.freeLook, { r: 16, dur: 0.34 });

    /* the thin white pass: a soft slanted sheen left → right once, clipped to the row's radius (memory, koliko-je-fade) */
    function sweep(tl, sel, t, o = {}) {
      const el = q(sel), w = document.createElement("span");
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      w.className = "hl"; w.style.borderRadius = `${o.r ?? 12}px`; el.appendChild(w);
      const sh = document.createElement("span"); sh.className = "sheen"; w.appendChild(sh);
      const Wd = el.offsetWidth, BW = Math.round(Wd * 0.5); sh.style.width = `${BW}px`;
      gsap.set(sh, { skewX: -20 });
      tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.04, immediateRender: false }, t);
      tl.fromTo(sh, { x: -BW - 40 }, { x: Wd + 40, duration: o.dur ?? 0.4, ease: "power2.inOut", immediateRender: false }, t);
      tl.to(w, { opacity: 0, duration: 0.04 }, t + (o.dur ?? 0.4) - 0.04);
    }
  }

  window.Phones = { segments, build, targets, FPS };
})();
