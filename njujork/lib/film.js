/* "Njujork" — the whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues).
     1. hook         Times Square at night, snow, billboards switching, cabs, steam; "NJUJORK" slams in letter by letter
     2. calm         whip-pan → the bridge + the skyline ("Opuštaš se… i onda:")
     3. interrupted  three chat cycles, each in a different place (bridge → tree plaza → Times Square): *ting*, the phone shoots up,
                     the message is there, the reply types itself (keys flash), sent, the phone drops, whip-pan; then a notification storm
     4. the turn     grey + silence: "Da to izbjegneš," — the banners and the phone drop away, the logo draws, "Chairo"
     5. the fix      colour whips back on the tree plaza; the phone rises on silent, Raspored fills by itself
     6. the CTA      dark end card, "Pošalji mi u DM:", the DM box types ODMOR, DM bubbles stream behind — every line stays
   Camera ownership (no two tweens ever fight over one property): #roomfocus = the per-shot camera move (x/y/scale) + the focus blur
   (filter); #roomcam = the whip-pans (x + motion blur); #sc-room = the grey freeze (filter); #rig/#yaw = the phone.

   Seek-safe rules: no Math.random / Date.now, no setTimeout; everything continuous is baked from the clock, the rest is fromTo tweens. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, DZ = window.DZ, NY = window.NYC;
  const $ = (s) => document.querySelector(s);
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const lerp = (a, b, p) => a + (b - a) * p;
  const cl01 = (v) => Math.max(0, Math.min(1, v));
  const TOTAL = T.total, FPS = 30;

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);

  /* ---------------- helpers ---------------- */
  const show = (sel, a) => tl.fromTo(sel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0, immediateRender: false }, a);
  function fadeIn(sel, t, d, y) { tl.fromTo(sel, { opacity: 0, y: y ?? 24 }, { opacity: 1, y: 0, duration: d || 0.45, ease: "power3.out", immediateRender: false }, t); }
  function move(sel, from, to, t, d, ease) { tl.fromTo(sel, from, Object.assign({}, to, { duration: d, ease: ease || "sine.inOut", immediateRender: false }), t); }
  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || FPS))), dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kf = [];
    for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }
  function drawLogo(svg, t0, E) {
    const strokes = [...svg.querySelectorAll("path")];
    const lens = strokes.map((p) => p.getTotalLength()), maxLen = Math.max(...lens);
    const span = E.drawDuration - E.drawStagger * (strokes.length - 1), ease = gsap.parseEase("power3.inOut");
    strokes.forEach((p, i) => {
      const d = span * (0.55 + 0.45 * lens[i] / maxLen), ts = t0 + i * E.drawStagger;
      let u = 0; while (u < 1 && lens[i] * ease(u) < 60) u += 0.005;
      gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 50}`, strokeDashoffset: lens[i], opacity: 0 });
      tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.07, ease: "none", immediateRender: false }, ts + u * d);
      tl.to(p, { strokeDashoffset: 0, duration: d, ease: "power3.inOut" }, ts);
    });
    tl.fromTo(svg, { scale: 0.86, y: 14 }, { scale: 1, y: 0, duration: E.drawDuration + 0.35, ease: "expo.out", immediateRender: false }, t0);
  }

  /* ================= New York: three scenes in one svg + snow ================= */
  $("#room-svg").innerHTML = NY.svg;
  $("#world").setAttribute("data-layout-allow-overflow", "");
  Object.assign($("#world").style, { perspective: "2400px", perspectiveOrigin: "580px 1000px" });
  gsap.set("#roomfocus", { transformOrigin: "540px 960px" });
  gsap.set("#roomcam", { transformOrigin: "540px 960px" });
  const AMB = c.endIn + 0.05;

  // which place is on screen: A (Times Square) → B (bridge) → C (tree plaza) → A → [freeze] → C
  const SHOTS = [["#scA", 0, c.cutB], ["#scB", c.cutB, c.cutC], ["#scC", c.cutC, c.cutA], ["#scA", c.cutA, c.color], ["#scC", c.color, TOTAL + 1]];
  gsap.set(["#scB", "#scC"], { autoAlpha: 0 });
  SHOTS.forEach(([q, a, b], i) => { if (i) tl.set(q, { autoAlpha: 1 }, a); tl.set(q, { autoAlpha: 0 }, b); });
  // the per-shot camera (one continuous move each, on #roomfocus)
  move("#roomfocus", { x: 0, y: 0, scale: 1.0 }, { x: 0, y: -24, scale: 1.08 }, 0, c.cutB, "sine.out");
  move("#roomfocus", { x: 40, y: 0, scale: 1.05 }, { x: -40, y: 0, scale: 1.06 }, c.cutB, c.cutC - c.cutB, "none");
  move("#roomfocus", { x: 0, y: 10, scale: 1.02 }, { x: 0, y: -10, scale: 1.08 }, c.cutC, c.cutA - c.cutC, "none");
  move("#roomfocus", { x: -20, y: 0, scale: 1.06 }, { x: 10, y: -10, scale: 1.1 }, c.cutA, c.freeze - c.cutA, "none");
  move("#roomfocus", { x: 10, y: -10, scale: 1.1 }, { x: 10, y: -10, scale: 1.14 }, c.freeze, 0.25, "power3.out");
  move("#roomfocus", { x: 0, y: 0, scale: 1.0 }, { x: 0, y: -16, scale: 1.06 }, c.color, c.endIn - c.color, "sine.out");
  // whip-pans: out with motion blur, the cut, in from the other side
  const whip = (t, dir) => {
    tl.fromTo("#roomcam", { x: 0, filter: "blur(0px)" }, { x: -dir * 260, filter: "blur(16px)", duration: 0.13, ease: "power2.in", immediateRender: false }, t - 0.13);
    tl.fromTo("#roomcam", { x: dir * 260, filter: "blur(16px)" }, { x: 0, filter: "blur(0px)", duration: 0.2, ease: "power2.out", immediateRender: false }, t);
  };
  whip(c.cutB, 1); whip(c.cutC, -1); whip(c.cutA, 1); whip(c.color, -1);

  // A — billboards switch ads, chase lights run, cabs cross, traffic flows, the vent steams
  NY.alts.forEach((id, i) => bake(`#${id}`, 0, AMB, (t) => { const p = (t + i * 0.41) % 3.2; return { opacity: p < 1.6 ? 0 : p < 1.72 ? (p - 1.6) / 0.12 : p < 3.08 ? 1 : 1 - (p - 3.08) / 0.12 }; }));
  for (let k = 0; k < 4; k++) {
    bake(`#a-chase${k}`, 0, AMB, (t) => ({ opacity: Math.floor(t * 9) % 4 === k ? 1 : 0.2 }));
    bake(`#a-chaseL${k}`, 0, AMB, (t) => ({ opacity: Math.floor(t * 7 + 2) % 4 === k ? 1 : 0.2 }));
  }
  [["#a-cab0", 1, 1530, 1, 0.2], ["#a-cab1", -1, 1440, 0.78, 1.5]].forEach(([q, dir, y, s, off]) => {
    gsap.set(q, { opacity: 1 });
    bake(q, 0, AMB, (t) => { const p = (t + off) % 2.7, u = p / 1.0; const x = u < 1 ? (dir > 0 ? lerp(-760, 1840, u) : lerp(1840, -760, u)) : -2000; return { x, y, scale: s }; });
  });
  for (let k = 0; k < 4; k++) {
    bake(`#a-hl${k}`, 0, AMB, (t) => { const p = ((t + k * 0.72) % 2.9) / 2.9, e = p * p; return { x: lerp(522, 230, e), y: lerp(888, 2060, e), scale: lerp(0.1, 2.6, e), opacity: cl01(p / 0.06) }; });
    bake(`#a-tl${k}`, 0, AMB, (t) => { const p = ((t + k * 0.8) % 3.2) / 3.2, e = Math.sqrt(p); return { x: lerp(820, 562, e), y: lerp(2060, 890, e), scale: lerp(2.3, 0.1, e), opacity: 1 - cl01((p - 0.9) / 0.1) }; });
  }
  for (let k = 0; k < 6; k++) bake(`#a-st${k}`, 0, AMB, (t) => { const p = (t * 0.5 + k / 6) % 1; return { x: 900 + 40 * Math.sin(p * 3 + k) + p * 70, y: 1470 - p * 560, scale: 0.6 + p * 2.4, opacity: 0.6 * cl01(p * 5) * (1 - p) }; });
  // B — windows twinkle, the river shimmers, a ferry slides by, the cable lights breathe
  for (let k = 0; k < 3; k++) bake(`#b-win${k}`, 0, AMB, (t) => ({ opacity: 0.7 + 0.3 * Math.sin(t * 2.4 + k * 2.1) }));
  bake("#b-refl", 0, AMB, (t) => ({ x: 6 * Math.sin(t * 1.7), opacity: 0.75 + 0.25 * Math.sin(t * 2.3) }));
  bake("#b-boat", 0, AMB, (t) => ({ x: 1000 - (t - c.cutB) * 70, y: 1250 + 3 * Math.sin(t * 2) }));
  bake("#b-cl", 0, AMB, (t) => ({ opacity: 0.75 + 0.25 * Math.sin(t * 3) }));
  // C — the tree twinkles (four groups), the star pulses, the flags wave, the garlands twinkle
  for (let k = 0; k < 4; k++) bake(`#c-tl${k}`, 0, AMB, (t) => ({ opacity: 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 3.4 + k * Math.PI / 2)) }));
  bake("#c-star", 0, AMB, (t) => ({ opacity: 0.45 + 0.25 * Math.sin(t * 2.6) }));
  for (let k = 0; k < 16; k++) { gsap.set(`#c-flag${k}`, { transformOrigin: "0% 50%" }); bake(`#c-flag${k}`, 0, AMB, (t) => ({ skewY: 7 * Math.sin(t * 4.2 + k * 0.7), scaleX: 0.92 + 0.08 * Math.sin(t * 4.2 + k * 0.7 + 1) })); }
  for (let k = 0; k < 3; k++) bake(`#c-gar${k}`, 0, AMB, (t) => ({ opacity: 0.6 + 0.4 * Math.sin(t * 2.8 + k * 2.1) }));
  // the snow (over every scene)
  [[50, 0], [84, 1], [136, 2]].forEach(([v, L]) => bake(`#snow${L}`, 0, AMB, (t) => ({ y: (v * t) % NY.TILE, x: (8 + L * 6) * Math.sin(t * 0.6 + L * 1.7) })));

  /* ================= 1. the hook title: NJUJORK slams in, letter by letter ================= */
  {
    const word = Z.title;
    $("#title").innerHTML = [...word].map((ch, i) => `<span class="tl" id="tl${i}">${ch}</span>`).join("");
    [...word].forEach((_, i) => tl.fromTo(`#tl${i}`, { y: -160, opacity: 0, scale: 1.6 }, { y: 0, opacity: 1, scale: 1, duration: 0.34, ease: "back.out(2.2)", immediateRender: false }, c.title + i * 0.055));
    tl.fromTo("#title", { x: 0, opacity: 1 }, { x: -320, opacity: 0, duration: 0.15, ease: "power2.in", immediateRender: false }, c.cutB - 0.14);
  }

  /* ================= the phone: chats (part 1) and Raspored (the fix) ================= */
  const st = document.createElement("style"); st.textContent = DZ.css; document.head.appendChild(st);
  const ph = IPhone.create($("#face"), { id: "ph", time: Z.app.clock, battery: 64 });
  const ROWS = ["QWERTZUIOP", "ASDFGHJKL", "YXCVBNM"];
  const keyOf = (ch) => { const u = ch.toUpperCase().replace("Ž", "Z").replace("Š", "S").replace("Č", "C").replace("Ć", "C").replace("Đ", "D"); if (u === " ") return "SP"; if (/[A-Z]/.test(u)) return u; return "NUM"; };
  const chatHTML = (n) => {
    const C = Z.chats[n], R = Z.replies[n];
    const kb = ROWS.map((r, ri) => `<div class="kr">${ri === 2 ? `<div class="k w">⇧</div>` : ""}${[...r].map((k) => `<div class="k" id="k${n}_${k}">${k}</div>`).join("")}${ri === 2 ? `<div class="k w">⌫</div>` : ""}</div>`).join("")
      + `<div class="kr"><div class="k w" id="k${n}_NUM">123</div><div class="k sp" id="k${n}_SP">razmak</div><div class="k w">↵</div></div>`;
    return `<div class="chat" id="chat${n}"><div class="top"><svg width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="#3797F0" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2 L2 10 L10 18"/></svg>
        <div class="av" style="background:${C.col}">${C.who[0]}</div><div><div class="nm">${C.who}</div><div class="on">na mreži</div></div></div>
      <div class="day">Danas</div><div class="bin" id="bin${n}">${C.msg}</div><div class="bout" id="bout${n}">${R}</div>
      <div class="inp"><span class="tx" id="itx${n}">${[...R].map((ch, i) => `<span id="r${n}_${i}" style="display:none">${ch === " " ? "&nbsp;" : ch}</span>`).join("")}<span class="car" id="car${n}"></span></span>
        <div class="go" id="go${n}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></div></div>
      <div class="kb">${kb}</div></div>`;
  };
  ph.content.innerHTML = [0, 1, 2].map(chatHTML).join("") + `<div id="rasp" style="position:absolute;inset:0;visibility:hidden">${DZ.rasp}</div>`;
  $("#ph-isl").insertAdjacentHTML("beforeend", `<svg id="sil" viewBox="0 0 24 24" fill="none" stroke="#FF453A" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.7 3.6A6 6 0 0 1 18 8.5c0 5 1.2 7.4 2.2 8.5"/><path d="M6.2 6.6C6.1 7.2 6 7.8 6 8.5c0 5.6-2.5 8.5-2.5 8.5h13.5"/><path d="M10.3 20.5a2 2 0 0 0 3.4 0"/><path d="M3 3l18 18"/></svg>`);
  document.querySelectorAll(".edge").forEach((e) => { e.style.display = "none"; });
  {
    const yaw = $("#yaw"), face = $("#face");
    for (let k = 0; k < 11; k++) {
      const s = document.createElement("div");
      Object.assign(s.style, { position: "absolute", left: "-206px", top: "-433px", width: "412px", height: "866px", borderRadius: "66px", background: k === 0 || k === 10 ? "#5a5a5f" : "#2f2f33", transform: `translateZ(${-15 + k * 3}px)` });
      yaw.insertBefore(s, face);
    }
  }
  let cntBox;
  {
    const cnt = $("#dz-count"), hdr = cnt.parentElement, hr = hdr.getBoundingClientRect(), cr = cnt.getBoundingClientRect(), k = hdr.offsetWidth / (hr.width || 1);
    cntBox = { hdr, from: (cr.left - hr.left) * k - 40, to: (cr.right - hr.left) * k + 40 };
  }
  const REST = { x: 130, y: 1520, rotationX: 50, rotationY: 8, scale: 1.25 }, YAW0 = -10;
  const UP = { x: 0, y: 40, rotationX: 0, rotationY: -6, scale: 1.56 };
  const FLOAT2 = { x: 0, y: 30, rotationX: 2, rotationY: -2, scale: 1.64 };
  gsap.set("#rig", REST); gsap.set("#yaw", { rotation: YAW0 });
  const rise = (t, d) => {
    move("#rig", REST, UP, t, d, "power3.out");
    move("#yaw", { rotation: YAW0 }, { rotation: 0 }, t, d, "power3.out");
    move("#fshadow", { opacity: 0 }, { opacity: 0.5 }, t + d * 0.5, 0.3, "none");
    move("#glare", { opacity: 0 }, { opacity: 1 }, t + d * 0.5, 0.3, "none");
  };
  const drop = (t, d) => {
    move("#rig", UP, REST, t, d, "power2.in");
    move("#yaw", { rotation: 0 }, { rotation: YAW0 }, t, d, "power2.in");
    tl.fromTo(["#fshadow", "#glare"], { opacity: 0.5 }, { opacity: 0, duration: 0.12, immediateRender: false }, t);
  };
  const FOCUS = "blur(7px) brightness(0.78)", SHARP = "blur(0px) brightness(1)";

  /* ================= 2–3. the chat cycles: *ting*, up, the message, the reply types, sent, down ================= */
  c.chatT.forEach((Tn, n) => {
    const R = Z.replies[n], cy = { keys: c[`chatK${n}`], send: c.sends[n], drop: c.drops[n] };
    tl.set(`#chat${n}`, { visibility: "visible" }, Tn - 0.05);
    if (n < 2) tl.set(`#chat${n}`, { visibility: "hidden" }, cy.drop + 0.3);
    rise(Tn, 0.32);
    tl.fromTo("#roomfocus", { filter: SHARP }, { filter: FOCUS, duration: 0.3, ease: "power2.out", immediateRender: false }, Tn);
    tl.fromTo(`#bin${n}`, { opacity: 0, scale: 0.6, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.28, ease: "back.out(2)", immediateRender: false }, Tn + 0.16);
    gsap.set(`#bin${n}`, { transformOrigin: "0% 100%" }); gsap.set(`#bout${n}`, { transformOrigin: "100% 100%" });
    cy.keys.forEach((t, i) => {
      tl.set(`#r${n}_${i}`, { display: "inline" }, t);
      tl.fromTo(`#k${n}_${keyOf(R[i])}`, { backgroundColor: "#8A8A92" }, { backgroundColor: "#3A3A3E", duration: 0.14, ease: "power1.out", immediateRender: false }, t);
    });
    tl.fromTo(`#go${n}`, { scale: 1 }, { scale: 0.82, duration: 0.07, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, cy.send - 0.05);
    tl.set(`#itx${n}`, { opacity: 0 }, cy.send);
    tl.fromTo(`#bout${n}`, { opacity: 0, scale: 0.6, y: 60 }, { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: false }, cy.send);
    if (n < 2) {
      drop(cy.drop, 0.24);
      tl.fromTo("#roomfocus", { filter: FOCUS }, { filter: SHARP, duration: 0.24, ease: "power2.in", immediateRender: false }, cy.drop);
    }
  });

  /* the storm: banners pop fast, one below another, the list scrolls (over the phone, no shaking) */
  const ICON = {
    msg: `<svg width="50" height="50" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 3.5c-5 0-9 3.3-9 7.4 0 2.3 1.3 4.4 3.3 5.7-.2 1.3-.8 2.6-1.8 3.6 2 0 3.8-.7 5-1.8.8.2 1.6.3 2.5.3 5 0 9-3.3 9-7.4S17 3.5 12 3.5z"/></svg>`,
    call: `<svg width="48" height="48" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>`,
  };
  {
    const S = c.storm, cards = Z.cards.slice(3, 3 + S.length), NS = cards.length;
    $("#banners").innerHTML = cards.map((k, i) => `<div class="bn ${k.kind}" id="bn${i}"><div class="ic ${k.kind}">${ICON[k.kind]}</div><div class="tx"><div class="h"><b>${k.who}</b><span>sada</span></div><div class="m">${k.text}</div></div></div>`).join("");
    const Y0 = 190, STEP = 162, VIS = 9;
    cards.forEach((_, i) => {
      const y = Y0 + i * STEP;
      gsap.set(`#bn${i}`, { y, opacity: 0, scale: 0.9 });
      tl.fromTo(`#bn${i}`, { y: y + 26, scale: 0.9 }, { y, scale: 1, duration: 0.12, ease: "power3.out", immediateRender: false }, S[i]);
      tl.fromTo(`#bn${i}`, { opacity: 0 }, { opacity: 1, duration: 0.03, ease: "none", immediateRender: false }, S[i]);   // solid at once (nothing shows through)
      if (i >= VIS) tl.fromTo("#banners", { y: -(i - VIS) * STEP }, { y: -(i - VIS + 1) * STEP, duration: 0.14, ease: "power2.out", immediateRender: false }, S[i] - 0.02);
      tl.to(`#bn${i}`, { y: y + 1150, rotation: (hash(i + 53) * 2 - 1) * 18, duration: 0.45, ease: "power2.in" }, c.brandIn + (NS - 1 - i) * 0.015);
      tl.to(`#bn${i}`, { opacity: 0, duration: 0.18, ease: "power1.in" }, c.brandIn + 0.28 + (NS - 1 - i) * 0.015);
    });
  }

  /* ================= 4. the turn: grey + silence, "Da to izbjegneš,", the logo ================= */
  {
    const GREY = "grayscale(1) brightness(0.45) contrast(1.05)", LIVE = "grayscale(0) brightness(1) contrast(1)";
    tl.fromTo("#sc-room", { filter: LIVE }, { filter: GREY, duration: 0.2, ease: "power2.out", immediateRender: false }, c.freeze);
    tl.fromTo("#sc-room", { filter: GREY }, { filter: LIVE, duration: 0.45, ease: "power2.out", immediateRender: false }, c.color);
    tl.fromTo("#banners", { filter: "grayscale(0) brightness(1) blur(0px)" }, { filter: "grayscale(1) brightness(0.3) blur(8px)", duration: 0.3, ease: "power2.out", immediateRender: false }, c.freeze);
    // the phone (the last chat) drops away with the banners; out of sight its screen becomes Raspored
    drop(c.brandIn, 0.3);
    tl.fromTo("#roomfocus", { filter: FOCUS }, { filter: SHARP, duration: 0.3, ease: "power2.in", immediateRender: false }, c.brandIn);
    tl.set("#chat2", { visibility: "hidden" }, c.brandIn + 0.45);
    tl.set("#rasp", { visibility: "visible" }, c.brandIn + 0.45);
    $("#hl0").textContent = Z.headline[0]; $("#hl1").textContent = Z.headline[1] || "";
    tl.fromTo("#hl0", { opacity: 0, y: 40, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power3.out", immediateRender: false }, c.cap1);
    $("#mb-logo").innerHTML = $("#e-logo").innerHTML;
    $("#mb-word").textContent = Z.endCard.word;
    $("#mb-sub").textContent = Z.turnLine || "";
    drawLogo($("#mb-logo"), c.brandIn + 0.1, Z.endCard);
    tl.fromTo("#mb-word", { opacity: 0, y: 26, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.38, ease: "back.out(1.6)", immediateRender: false }, c.wordIn);
    tl.to(["#headline", "#midbrand"], { y: -120, opacity: 0, duration: 0.2, ease: "power2.in" }, c.color - 0.24);
  }

  /* ================= 5. the fix: colour back on the tree plaza, the phone rises on silent, Raspored fills ================= */
  rise(c.up, c.upD);
  move("#rig", UP, FLOAT2, c.up + c.upD, c.endIn - c.up - c.upD, "sine.inOut");
  tl.fromTo("#roomfocus", { filter: SHARP }, { filter: "blur(16px) brightness(0.8)", duration: 0.7, ease: "power2.inOut", immediateRender: false }, c.focus);
  move("#ph-isl", { width: 126, marginLeft: -63 }, { width: 176, marginLeft: -88 }, c.silent, 0.4, "back.out(1.6)");
  move("#sil", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1 }, c.silent + 0.12, 0.3, "back.out(2)");
  let nWave = 0;
  function stripe(el, t, d, o = {}) {
    const w = document.createElement("span"), BW = o.w || 140;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.style.isolation = "isolate"; el.style.overflow = "hidden";
    w.className = "wave"; w.id = `wave${nWave++}`; w.style.width = `${BW}px`; el.appendChild(w);
    const W = el.offsetWidth, x0 = (o.from ?? -BW / 2) - BW / 2, x1 = (o.to ?? W + BW / 2) - BW / 2, hold = o.hold || 0;
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "power1.out", immediateRender: false }, t);
    tl.fromTo(w, { x: x0 }, { x: x1, duration: d, ease: o.ease || "sine.inOut", immediateRender: false }, t);
    tl.to(w, { opacity: 0, duration: 0.22, ease: "power1.in" }, t + d + hold - 0.22);
  }
  {
    const ORDER = ["dino", "faruk", "emir", "tarik", "edin"];
    ORDER.forEach((id, k) => {
      const t = c.lands[k];
      tl.to(`#dz-fr-${id}`, { opacity: 0, duration: 0.12, ease: "power1.in" }, t - 0.12);
      move(`#dz-bk-${id}`, { opacity: 0, y: -14 }, { opacity: 1, y: 0 }, t, 0.3, "power3.out");
      move(`#dz-tf-${id}`, { opacity: 0.5 }, { opacity: 1 }, t, 0.2, "none");
      tl.to(`#dz-cn${k}`, { opacity: 0, y: -10, duration: 0.18, ease: "power1.in" }, t + 0.08);
      move(`#dz-cn${k + 1}`, { opacity: 0, y: 10 }, { opacity: 1, y: 0 }, t + 0.12, 0.22, "power2.out");
      if (k === 0) move("#dz-badge", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1 }, t + 0.05, 0.3, "back.out(2)");
      else { tl.to(`#dz-bn${k}`, { opacity: 0, y: -8, duration: 0.15 }, t + 0.05); move(`#dz-bn${k + 1}`, { opacity: 0, y: 8 }, { opacity: 1, y: 0 }, t + 0.08, 0.2, "power2.out"); }
    });
    stripe(cntBox.hdr, c.stripe, 0.6, { w: 120, from: cntBox.from, to: cntBox.to });
  }

  /* ================= 6. the CTA end card (every line stays) + DM bubbles streaming behind ================= */
  {
    const E = Z.endCard;
    show("#sc-end", c.endIn);
    $("#e-word").textContent = E.word; $("#e-l0").textContent = E.lines[0]; $("#e-l1").textContent = E.lines[1]; $("#e-url").textContent = E.url;
    drawLogo($("#e-logo"), c.logoDraw, E);
    fadeIn("#e-word", c.endWord, 0.45, 28);
    fadeIn("#e-l0", c.ctaL0, 0.4, 24);
    $("#dm .cam").innerHTML = `<svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.6"/></svg>`;
    $("#dm .go").innerHTML = `<svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
    $("#dm-ph").textContent = E.dmPlaceholder;
    $("#dm-tx").innerHTML = [...E.dmWord].map((ch, i) => `<span id="dk${i}" style="display:none">${ch}</span>`).join("");
    tl.fromTo("#dm", { opacity: 0, y: 50, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.5)", immediateRender: false }, c.pill);
    tl.fromTo("#dm-car", { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "steps(1)", yoyo: true, repeat: 3, immediateRender: false }, c.pill + 0.2);
    tl.set("#dm-ph", { opacity: 0 }, c.keys[0]);
    c.keys.forEach((t, i) => { tl.set(`#dk${i}`, { display: "inline-block" }, t); tl.fromTo(`#dk${i}`, { y: 10 }, { y: 0, duration: 0.12, ease: "power2.out", immediateRender: false }, t); });
    tl.set("#dm-car", { opacity: 1 }, c.keys[0]);
    tl.fromTo("#dm-car", { opacity: 1 }, { opacity: 0, duration: 0.28, ease: "steps(1)", yoyo: true, repeat: 9, immediateRender: false }, c.send);
    tl.fromTo("#dm .go", { scale: 1 }, { scale: 1.12, duration: 0.32, ease: "sine.inOut", yoyo: true, repeat: 5, immediateRender: false }, c.send);
    fadeIn("#e-l1", c.ctaL1, 0.45, 24);
    fadeIn("#e-url", c.endUrl, 0.45, 20);
  }
  {
    const NAMES = ["salon.ena", "Brko Barber", "Studio Amar", "barber_mirza", "kenan.cuts", "fade.house", "Kod Sende", "frizer.edo", "Beauty Ajla", "Damir Barber", "salon_hana", "barbershop.tz", "Salon Lana", "mirza.fade", "adnan_cuts", "Salon Nera"];
    const COLS = ["#E8C46A", "#9FC2B8", "#E39A6E", "#B9A8D6", "#8FB3E0", "#F2EFE6", "#C89B6D"];
    const LANES = [{ x: 10, op: 0.75, off: 0 }, { x: 866, op: 0.75, off: 0.45 }, { x: 330, op: 0.1, off: 0.2 }, { x: 560, op: 0.1, off: 0.7 }];
    const RISE = 4.2, Y0 = 1980, Y1 = -180, GAP = 0.9, start = c.ctaL0 - 0.3, end = c.filmEnd;
    let k = 0, h = "";
    const plan = [];
    for (let n = 0; n < 12; n++) for (const L of LANES) { const t0 = start + L.off + n * GAP; if (t0 < end - 0.3) plan.push([t0, L, k++]); }
    plan.forEach(([, , i]) => { const nm = NAMES[i % NAMES.length]; h += `<div class="dmb" id="dmb${i}"><span class="av" style="background:${COLS[i % COLS.length]}">${nm[0].toUpperCase()}</span><div><div class="n">${nm}</div><span class="w">${Z.endCard.dmWord}</span></div></div>`; });
    $("#stream").innerHTML = h;
    // they fade out while they pass the text block (y 780–1300), so nothing ever peeks out beside the DM box or the lines
    const band = (y) => { const a = 780, b = 1300, e = 70; return y < a - e || y > b + e ? 1 : y < a ? (a - y) / e : y > b ? (y - b) / e : 0; };
    plan.forEach(([t0, L, i]) => {
      const el = `#dmb${i}`, x = L.x + (hash(i + 3) * 2 - 1) * 6;
      gsap.set(el, { x, y: Y0, opacity: 0 });
      bake(el, t0, Math.min(t0 + RISE, TOTAL), (t) => { const u = (t - t0) / RISE, y = lerp(Y0, Y1, u); return { y, opacity: L.op * cl01((t - t0) / 0.3) * band(y + 30) }; }, 30);
    });
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
