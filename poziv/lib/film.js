/* "Poziv" — the whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues).
   One continuous camera: the shop (Kenan mid-cut on Mirza, the sveska open on the counter, the phone in his left hand)
   → the call (v2: split screen, Senad at home on top) → push into Raspored → book Senad as a gost at 14:00 → pull back,
   the shop dims, the sveska + pen come to the centre and get struck through → FRIZER CTA → brand close (logo draws) last.

   Seek-safe rules (HyperFrames renders frames out of order): no Math.random / Date.now, no setTimeout,
   nothing that depends on the previous frame. Use hash(n) for "random" and tl.* for everything that moves. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, DZ = window.DZ;
  const $ = (s) => document.querySelector(s);
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const lerp = (a, b, p) => a + (b - a) * p;
  const TOTAL = T.total;

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);

  /* ---------------- helpers ---------------- */
  const show = (sel, a, b) => { tl.fromTo(sel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0, immediateRender: false }, a); if (b !== undefined) tl.fromTo(sel, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0, immediateRender: false }, b); };
  const at = (sel, vars, t) => tl.set(sel, vars, t);
  function fadeIn(sel, t, d, y) { tl.fromTo(sel, { opacity: 0, y: y ?? 24 }, { opacity: 1, y: 0, duration: d || 0.45, ease: "power3.out", immediateRender: false }, t); }
  function move(sel, from, to, t, d, ease) { tl.fromTo(sel, from, Object.assign({}, to, { duration: d, ease: ease || "sine.inOut", immediateRender: false }), t); }
  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || 30))), dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kf = [];
    for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }

  /* v7: ONE sveska render (blue cover, spiral, squiggles only — no readable text, pen across the right page), 760×540 user units.
     The counter copy in the shop is this markup scaled by SVS around SVC; #svbig is the same markup in its own svg, placed at exactly
     that spot/scale until it rises — so the counter → centre move never changes the look (v6 swapped to a different big drawing). */
  const PW = 330, PH = 420, X0 = 50, Y0 = 50;
  const scrib = (x0, k) => {
    let p = "";
    for (let i = 0; i < 12; i++) {
      const y = Y0 + 46 + i * 29, w = 170 + hash(k * 9 + i) * 110;
      let d = `M${x0 + 30} ${y}`;
      for (let j = 1; j <= 8; j++) d += ` Q${x0 + 30 + w * (j - 0.5) / 8} ${y + (j % 2 ? -7 : 7)} ${x0 + 30 + w * j / 8} ${y}`;
      p += `<path d="${d}" stroke="#2F3A55" stroke-opacity=".72" stroke-width="4" fill="none" stroke-linecap="round"/>`;
      if (hash(k * 5 + i) > 0.62) p += `<path d="M${x0 + 24} ${y + 2} L${x0 + 40 + w} ${y - 4}" stroke="#2F3A55" stroke-width="4.5" stroke-linecap="round"/>`;
    }
    return p;
  };
  const SVNB = `<rect x="${X0 - 6}" y="${Y0 + 14}" width="${PW * 2 + 12}" height="${PH}" rx="16" fill="#000" opacity=".28"/>
    <rect x="${X0 - 10}" y="${Y0 - 10}" width="${PW * 2 + 20}" height="${PH + 20}" rx="16" fill="#3E5C7A"/>
    <rect x="${X0}" y="${Y0}" width="${PW}" height="${PH}" rx="6" fill="#FAF7EF"/><rect x="${X0 + PW}" y="${Y0}" width="${PW}" height="${PH}" rx="6" fill="#FAF7EF"/>
    <path d="M${X0 + PW - 16} ${Y0} L${X0 + PW - 16} ${Y0 + PH}" stroke="#000" stroke-opacity=".06" stroke-width="22"/>
    ${Array.from({ length: 13 }, (_, i) => `<path d="M${X0} ${Y0 + 46 + i * 29 + 14} L${X0 + PW * 2} ${Y0 + 46 + i * 29 + 14}" stroke="#9FB6CC" stroke-opacity=".35" stroke-width="2"/>`).join("")}
    ${scrib(X0, 1)}${scrib(X0 + PW, 2)}
    ${Array.from({ length: 14 }, (_, i) => `<rect x="${X0 + PW - 16}" y="${Y0 + 16 + i * 29}" width="32" height="12" rx="6" fill="#9AA3AE"/>`).join("")}
    <g transform="translate(${X0 + PW + 40} ${Y0 + PH - 40}) rotate(-28)"><rect x="0" y="-13" width="330" height="26" rx="13" fill="#E8C46A"/>
      <rect x="0" y="-13" width="330" height="8" rx="4" fill="#fff" opacity=".25"/><path d="M330 -13 L372 0 L330 13 Z" fill="#E3BE9E"/><path d="M360 -4 L372 0 L360 4 Z" fill="#2A2A2A"/>
      <rect x="-6" y="-13" width="46" height="26" rx="8" fill="#C8402F"/><rect x="60" y="-20" width="90" height="9" rx="4" fill="#9AA3AE"/></g>`;
  const SVC = { x: 964, y: 1248 }, SVS = 0.26; // the counter sveska on screen (cam is identity once the pull-back has settled)

  /* ================= the shop (flat illustration, direction A) ================= */
  const KEN = { skin: ["#E3BE9E", "#BF9373"] };
  const MIRZA = { skin: ["#EBC7A8", "#C99B7A"], hair: "crop", hairColor: ["#3A2B22", "#1A120D"], iris: "#3E2C20", beard: true };
  {
    const bottle = (x, top, col, h) => `<rect x="${x}" y="${top - h}" width="44" height="${h}" rx="10" fill="${col}"/><rect x="${x + 14}" y="${top - h - 26}" width="16" height="28" rx="4" fill="${col}"/><rect x="${x + 11}" y="${top - h - 36}" width="22" height="12" rx="4" fill="#2A2A2A"/><rect x="${x + 6}" y="${top - h * 0.62}" width="32" height="${h * 0.3}" rx="4" fill="#F2EFE6" opacity=".85"/>`;
    let s = `<rect width="1080" height="1920" fill="#AFC4A3"/>`;
    for (let x = 0; x < 1080; x += 120) s += `<rect x="${x}" y="0" width="60" height="1920" fill="#fff" opacity=".045"/>`;
    s += `<rect x="150" y="90" width="580" height="980" rx="290" fill="#7A5236"/><rect x="168" y="108" width="544" height="944" rx="272" fill="#C9D6CC"/>
      <path d="M250 260 L420 140 M250 360 L520 170" stroke="#fff" stroke-opacity=".35" stroke-width="14" stroke-linecap="round"/>
      <rect x="780" y="380" width="300" height="18" rx="4" fill="#7A5236"/><rect x="780" y="398" width="300" height="8" fill="#000" opacity=".15"/>
      ${bottle(810, 380, "#2F6FA8", 110)}${bottle(870, 380, "#C8402F", 84)}${bottle(990, 380, "#E8C46A", 96)}`;
    // the counter on the right (wood), the sveska lies open on it with a pen
    s += `<rect x="820" y="1180" width="300" height="130" fill="#C49A6C"/><rect x="820" y="1180" width="300" height="10" fill="#fff" opacity=".18"/>
      <rect x="820" y="1310" width="300" height="22" fill="#7A5236"/><rect x="820" y="1332" width="300" height="600" fill="#9A6B45"/><rect x="820" y="1332" width="300" height="14" fill="#000" opacity=".15"/>`;
    // the sveska on the counter: the shared render (SVNB), scaled down onto the counter
    s += `<g id="sveska"><g transform="translate(${SVC.x - 380 * SVS} ${SVC.y - 270 * SVS}) scale(${SVS})">${SVNB}</g></g>`;
    // the chair + Mirza under the cape, white neck strip, head mid-fade
    s += `<rect x="190" y="980" width="500" height="64" rx="32" fill="#2A2A2A"/><rect x="190" y="980" width="500" height="14" rx="7" fill="#fff" opacity=".12"/>
      <rect x="150" y="1060" width="120" height="40" rx="20" fill="#B9B9B9"/><rect x="610" y="1060" width="120" height="40" rx="20" fill="#B9B9B9"/>`;
    const HX = 440, HY = 470, HS = 1.45;
    s += `<path d="M${HX - 70} ${HY + 165} C${HX - 230} ${HY + 200} ${HX - 330} ${HY + 330} ${HX - 360} ${HY + 1500} L${HX + 360} ${HY + 1500} C${HX + 330} ${HY + 330} ${HX + 230} ${HY + 200} ${HX + 70} ${HY + 165} Z" fill="#141414"/>
      <path d="M${HX - 150} ${HY + 260} C${HX - 190} ${HY + 500} ${HX - 200} ${HY + 700} ${HX - 210} ${HY + 1400} M${HX + 120} ${HY + 280} C${HX + 150} ${HY + 520} ${HX + 170} ${HY + 760} ${HX + 190} ${HY + 1400} M${HX - 20} ${HY + 300} C${HX - 30} ${HY + 600} ${HX - 20} ${HY + 900} ${HX - 10} ${HY + 1400}" stroke="#000" stroke-opacity=".5" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M${HX - 260} ${HY + 260} C${HX - 300} ${HY + 380} ${HX - 320} ${HY + 600} ${HX - 330} ${HY + 1400}" stroke="#fff" stroke-opacity=".08" stroke-width="24" fill="none"/>`;
    s += People.face(Object.assign({ id: "mz", cx: HX, cy: HY, s: HS, mouth: "neutral", neck: 120 }, MIRZA));
    s += `<path d="M${HX - 74} ${HY + 150} Q${HX} ${HY + 190} ${HX + 74} ${HY + 150} L${HX + 78} ${HY + 178} Q${HX} ${HY + 222} ${HX - 78} ${HY + 178} Z" fill="#F7F4EC"/>`;
    // Kenan's right arm with the clippers at Mirza's temple (mustard shirt)
    s += `<g id="clip-arm">
        <path d="M1130 700 C1000 660 860 600 760 530" stroke="#B98A2E" stroke-width="100" fill="none" stroke-linecap="round"/>
        <path d="M1130 735 C1000 695 870 640 780 575" stroke="#000" stroke-opacity=".12" stroke-width="18" fill="none" stroke-linecap="round"/>
        <g transform="translate(640 440) rotate(-52)">
          <rect x="-34" y="-104" width="68" height="196" rx="30" fill="#1E1E1E"/><rect x="-24" y="-96" width="14" height="176" rx="7" fill="#fff" opacity=".13"/>
          <rect x="-38" y="-128" width="76" height="30" rx="8" fill="#C9C9C9"/><path d="M-30 -128 V-138 M-18 -128 V-138 M-6 -128 V-138 M6 -128 V-138 M18 -128 V-138 M30 -128 V-138" stroke="#9A9A9A" stroke-width="5"/>
        </g>
        <path d="M770 470 C730 450 690 470 680 500 C670 540 700 580 750 590 C790 598 820 570 820 535 C820 500 800 480 770 470 Z" fill="${KEN.skin[1]}"/>
        <path d="M700 470 C670 470 652 492 662 512" stroke="${KEN.skin[0]}" stroke-width="28" fill="none" stroke-linecap="round"/>
        <path d="M688 500 C662 506 652 530 668 548" stroke="${KEN.skin[0]}" stroke-width="28" fill="none" stroke-linecap="round"/>
        <path d="M700 532 C680 544 678 566 698 578" stroke="${KEN.skin[0]}" stroke-width="26" fill="none" stroke-linecap="round"/>
        <path d="M748 474 C720 440 690 424 664 426" stroke="${KEN.skin[0]}" stroke-width="30" fill="none" stroke-linecap="round"/></g>`;
    $("#shop-svg").innerHTML = s;
  }

  /* ================= Senad at home (top half of the split): flat, people.js style, older, old phone at his ear ================= */
  const SEN = { skin: ["#E8C3A4", "#C4967A"], hair: "none", hairColor: ["#E2DFD8", "#A8A49B"], iris: "#4F5D68" };
  const SX = 575, SY = 352, SS = 1.6; // head centre + scale in the panel
  {
    let h = `<rect width="1080" height="860" fill="#E6D3B3"/>`;
    for (let x = 0; x < 1080; x += 90) h += `<rect x="${x}" y="0" width="45" height="860" fill="#fff" opacity=".07"/>`;
    // window (right): wood frame, pale sky, a mustard curtain each side
    h += `<rect x="760" y="70" width="270" height="420" rx="10" fill="#7A5236"/><rect x="778" y="88" width="234" height="384" rx="4" fill="#CFE0E3"/>
      <rect x="889" y="88" width="12" height="384" fill="#7A5236"/><rect x="778" y="272" width="234" height="12" fill="#7A5236"/>
      <path d="M800 130 L860 104 M800 190 L900 146" stroke="#fff" stroke-opacity=".5" stroke-width="10" stroke-linecap="round"/>
      <rect x="740" y="56" width="310" height="16" rx="8" fill="#5E3E28"/>
      <path d="M742 64 C760 200 750 380 772 520 L728 520 C716 380 730 200 742 64 Z" fill="#B98A2E"/><path d="M1048 64 C1030 200 1040 380 1018 520 L1062 520 C1074 380 1060 200 1048 64 Z" fill="#B98A2E"/>
      <path d="M748 90 C756 220 752 380 762 510" stroke="#000" stroke-opacity=".12" stroke-width="8" fill="none"/>`;
    // a framed picture (left): sage hills
    h += `<rect x="70" y="120" width="230" height="180" rx="6" fill="#7A5236"/><rect x="86" y="136" width="198" height="148" fill="#DCE6D6"/>
      <path d="M86 250 C130 200 170 210 210 240 C240 214 262 206 284 220 L284 284 L86 284 Z" fill="#AFC4A3"/><circle cx="240" cy="176" r="16" fill="#E8C46A"/>`;
    // the sofa he sits on (terracotta, flat)
    h += `<path d="M40 600 C40 540 80 520 140 520 L940 520 C1000 520 1040 540 1040 600 L1040 860 L40 860 Z" fill="#B86A4B"/>
      <path d="M40 600 C40 540 80 520 140 520 L940 520 C1000 520 1040 540 1040 600" stroke="#fff" stroke-opacity=".14" stroke-width="10" fill="none"/>
      <path d="M540 530 L540 860" stroke="#000" stroke-opacity=".12" stroke-width="6"/>`;
    // torso: olive-brown cardigan over a pale shirt
    h += `<path d="M325 640 C335 585 420 560 ${SX} 556 C730 560 815 585 825 640 L860 860 L290 860 Z" fill="#7C6A4E"/>
      <path d="M740 600 C780 660 800 760 806 860 L860 860 L825 640 C820 615 800 600 780 590 Z" fill="#000" opacity=".12"/>
      <path d="M${SX - 62} 556 L${SX} 676 L${SX + 62} 556 Z" fill="#DCE4E8"/><path d="M${SX - 30} 556 L${SX} 610 L${SX + 30} 556 Z" fill="${SEN.skin[1]}"/>
      <path d="M${SX - 62} 556 L${SX} 676 L${SX + 62} 556" stroke="#5E4F38" stroke-width="10" fill="none" stroke-linejoin="round"/>
      ${[712, 772, 832].map((y) => `<circle cx="${SX + 6}" cy="${y}" r="7" fill="#4A3D2B"/>`).join("")}
      <path d="M${SX} 676 L${SX} 860" stroke="#5E4F38" stroke-width="6"/>`;
    // v7: every head feature (eyes, brows, ears, side hair, glasses, moustache, mouth) lives INSIDE #sn-head, so it all moves as one
    const snFace = People.face(Object.assign({ id: "sn", cx: SX, cy: SY, s: SS, mouth: "neutral", neck: 128 }, SEN));
    // older: grey side hair, thin top, forehead lines, crow's feet, glasses, a grey moustache, the mouth that opens when he talks
    h += snFace.slice(0, snFace.lastIndexOf("</g>")) + `<g transform="translate(${SX} ${SY}) scale(${SS})">
      <path d="M-78 -4 C-81 -30 -76 -48 -62 -58 L-55 -48 C-66 -38 -70 -24 -70 -6 Z" fill="${SEN.hairColor[0]}"/><path d="M78 -4 C81 -30 76 -48 62 -58 L55 -48 C66 -38 70 -24 70 -6 Z" fill="${SEN.hairColor[0]}"/>
      <path d="M-75 -8 C-78 -28 -73 -44 -62 -54" stroke="${SEN.hairColor[1]}" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M75 -8 C78 -28 73 -44 62 -54" stroke="${SEN.hairColor[1]}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M-40 -60 C-20 -69 20 -69 40 -60 C20 -64 -20 -64 -40 -60 Z" fill="${SEN.hairColor[0]}" opacity=".75"/>
      <ellipse cx="-14" cy="-62" rx="20" ry="7" fill="#fff" opacity=".2"/>
      <path d="M-32 -46 Q0 -53 32 -46 M-26 -37 Q0 -43 26 -37" stroke="#000" stroke-opacity=".13" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M-50 -2 l-8 -4 M-50 6 l-9 1 M-49 13 l-8 5 M50 -2 l8 -4 M50 6 l9 1 M49 13 l8 5" stroke="#000" stroke-opacity=".14" stroke-width="2" stroke-linecap="round"/>
      <path d="M-24 30 Q-34 46 -28 62 M24 30 Q34 46 28 62" stroke="#000" stroke-opacity=".13" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <ellipse id="sn-mo" cx="0" cy="67" rx="11" ry="7" fill="#5A2A22"/>
      <path d="M-31 60 C-20 47 20 47 31 60 C20 56 9 61 0 58 C-9 61 -20 56 -31 60 Z" fill="#D6D2C9" stroke="#A8A49B" stroke-width="1.6"/>
      <g fill="#fff" fill-opacity=".1" stroke="#4A3A2E" stroke-width="3.2"><rect x="-47" y="-12" width="42" height="30" rx="11"/><rect x="5" y="-12" width="42" height="30" rx="11"/></g>
      <path d="M-5 0 Q0 -4 5 0 M-47 -2 L-72 -8 M47 -2 L72 -8" stroke="#4A3A2E" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g></g>`;
    // his right arm up, an old bar phone at his ear (viewer's left), the hand around it
    const [sl, sd] = SEN.skin;
    h += `<path d="M380 610 L322 800" stroke="#7C6A4E" stroke-width="96" stroke-linecap="round"/>
      <path d="M322 800 L432 500" stroke="#7C6A4E" stroke-width="84" stroke-linecap="round"/><path d="M300 790 L408 500" stroke="#000" stroke-opacity=".12" stroke-width="12" stroke-linecap="round"/>
      <rect x="418" y="474" width="40" height="40" rx="12" fill="#DCE4E8" transform="rotate(20 438 494)"/>
      <g transform="rotate(-14 462 360)"><rect x="436" y="262" width="54" height="170" rx="16" fill="#33373C"/><rect x="442" y="268" width="10" height="158" rx="5" fill="#fff" opacity=".1"/>
        <rect x="446" y="284" width="34" height="38" rx="5" fill="#9DB3A0"/><rect x="452" y="336" width="22" height="7" rx="3" fill="#5C6167"/></g>
      <path d="M408 470 C396 430 404 392 430 380 C452 370 482 380 488 404 C496 432 486 470 462 484 C442 494 416 492 408 470 Z" fill="${sd}"/>
      ${[[0, 0], [1, 22], [2, 42]].map(([i, dy]) => `<path d="M${470 - i * 3} ${392 + dy} C${490 - i * 2} ${394 + dy} ${492 - i * 2} ${410 + dy} ${474 - i * 3} ${414 + dy}" stroke="${sl}" stroke-width="20" fill="none" stroke-linecap="round"/>`).join("")}
      <path d="M422 392 C424 372 440 360 456 364" stroke="${sl}" stroke-width="22" fill="none" stroke-linecap="round"/>`;
    h += `<rect x="0" y="852" width="1080" height="8" fill="#141414"/>`;
    $("#senad-svg").innerHTML = h;
    gsap.set("#sn-mo", { scaleY: 0.08, transformOrigin: "50% 30%" });
  }

  /* ================= the phone in Kenan's left hand ================= */
  const st = document.createElement("style"); st.textContent = DZ.css; document.head.appendChild(st);
  const ph = IPhone.create($("#ph-host"), { id: "ph", time: Z.app.clock, battery: 64 });
  ph.root.style.left = "0"; ph.root.style.top = "0"; ph.root.style.margin = "0";
  ph.content.innerHTML = `${DZ.raspored}<div id="kome">${DZ.kome}</div>
    <div id="callclip"><div id="callb"><span class="av">S</span><span class="nm">Senad</span>
      <span class="bt" id="cb-no" style="background:#FF3B30"><svg width="28" height="28" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path transform="rotate(135 12 12)" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg></span>
      <span class="bt" id="cb-yes" style="background:#34C759"><svg width="28" height="28" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg></span></div></div>`;
  ph.status.querySelector(".tm").innerHTML = `<span style="position:relative;display:inline-block"><span id="tm-plain">${Z.app.clock}</span><span class="callpill" id="tm-call" style="position:absolute;left:50%;top:-1px;transform:translateX(-50%);opacity:0">${Z.app.clock}</span></span>`;
  const touch = document.createElement("div"); touch.className = "touch"; ph.screen.append(touch);
  {
    const [sl, sd] = KEN.skin;
    /* v11 (user v10 note): the phone is in Kenan's LEFT hand, seen over his shoulder (his right arm holds the clippers, top right).
       Rig units (phone screen x ±195, y ±422, outer rim ±206 / ±433). Back layer (under the phone): mustard sleeve + forearm from the
       bottom LEFT → wrist under the phone's lower-left → palm behind the phone (thenar bulge left of the phone, heel below it, ulnar
       edge running up to the finger bases behind the right edge). Front layer (over the bezel): the thumb up the LEFT edge, tip on the
       bezel; four fingertips curled over the RIGHT edge, knuckles getting smaller down to the little finger near the bottom. */
    const W = { x: -110, y: 510 }, D = { x: -0.62, y: 0.785 }, N = { x: 0.785, y: 0.62 }; // wrist, forearm direction (down-left), normal
    const pt = (k, n = 0) => `${(W.x + D.x * k + N.x * n).toFixed(1)} ${(W.y + D.y * k + N.y * n).toFixed(1)}`;
    $("#hand-back").innerHTML = `<defs><linearGradient id="hb-sk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient>
        <clipPath id="hb-palm"><path id="hb-palm-p" d="M-196 540 C-232 512 -264 474 -272 424 C-278 380 -268 350 -244 330 C-200 270 -120 160 -20 96 C60 52 140 40 206 60 L214 360 C186 402 120 470 60 530 C20 568 -20 590 -60 598 C-120 606 -168 576 -196 540 Z"/></clipPath></defs>
      <path d="M${pt(-30)} L${pt(90)}" stroke="${sd}" stroke-width="170" fill="none" stroke-linecap="round"/>
      <path d="M${pt(80, -122)} L${pt(1500, -122)} L${pt(1500, 122)} L${pt(80, 122)} Z" fill="#B98A2E"/>
      <path d="M${pt(100, 98)} L${pt(1500, 98)}" stroke="#000" stroke-opacity=".12" stroke-width="22" fill="none"/>
      <path d="M${pt(80, -122)} L${pt(80, 122)}" stroke="#8E6A22" stroke-width="12" fill="none" stroke-linecap="round"/>
      <use href="#hb-palm-p" fill="url(#hb-sk)"/>
      <g clip-path="url(#hb-palm)"><path d="M-300 446 L260 446" stroke="#000" stroke-opacity=".16" stroke-width="34"/></g>`;
    // fingers: [centre y, thickness, reach] — index → little, each a little smaller, the little finger low on the edge
    const F = [[118, 68, 60], [190, 68, 58], [258, 62, 54], [320, 52, 46]];
    $("#hand-front").innerHTML = `<defs><linearGradient id="hf-sk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sl}"/><stop offset=".7" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient></defs>
      <path d="M-254 506 C-258 470 -256 432 -246 404" stroke="${sl}" stroke-width="70" fill="none" stroke-linecap="round"/>
      <path d="M-246 404 C-238 370 -226 344 -212 322" stroke="${sl}" stroke-width="54" fill="none" stroke-linecap="round"/>
      <path d="M-284 496 C-290 456 -286 420 -276 394" stroke="#000" stroke-opacity=".1" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M-270 404 C-256 396 -240 396 -226 404" stroke="#000" stroke-opacity=".14" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M-222 312 C-214 304 -204 306 -199 316" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="200" y="${F[0][0] - 20}" width="40" height="${F[3][0] - F[0][0] + 40}" rx="20" fill="${sd}"/>
      ${F.map(([y, h, w], i) => `<rect x="${182 + i * 1.5}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="url(#hf-sk)"/><path d="M${190 + i} ${y - h / 2 + 10} C${184 + i} ${y - 6} ${184 + i} ${y + 6} ${190 + i} ${y + h / 2 - 10}" stroke="#fff" stroke-opacity=".28" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${200 + i} ${y + h / 2 - 2} L${178 + w - i * 2} ${y + h / 2 - 2}" stroke="#000" stroke-opacity=".14" stroke-width="4" stroke-linecap="round"/>`).join("")}`;
  }

  // positions inside the screen (phone points), measured before anything is transformed
  const C0 = ph.content.getBoundingClientRect();
  const P = (sel) => { const r = $(sel).getBoundingClientRect(); return { x: r.left - C0.left + r.width / 2, y: r.top - C0.top + r.height / 2, w: r.width, h: r.height }; };
  const pZakazi = P("#dz-zakazi"), pGost = P("#dz-seg-gost"), pDalje = P("#dz-dalje"), pYes = P("#cb-yes");
  const hFree = $("#dz-before").offsetHeight, hAfter = $("#dz-after").offsetHeight;
  gsap.set("#kome", { y: 844 });
  gsap.set("#dz-slot", { height: hFree });
  // v3 landing: the after-row stays in place but its card + time label are hidden; only the card animates (one 14:00 label)
  const lblB = $("#dz-before .t"), lblA = $("#dz-after .t");
  gsap.set("#dz-new", { opacity: 0 }); gsap.set(lblA, { opacity: 0 });

  function tap(p, t, lead, fast) {
    if (lead) { // v3: the thumb glides in from below-right first, so the eye is led to the target before the tap
      tl.fromTo(touch, { x: p.x + 60, y: p.y + 150 }, { x: p.x, y: p.y, duration: lead - 0.1, ease: "power2.inOut", immediateRender: false }, t - lead);
      tl.fromTo(touch, { opacity: 0, scale: 1.2 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out", immediateRender: false }, t - lead);
    } else {
      tl.set(touch, { x: p.x, y: p.y }, t - 0.26);
      tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.16, ease: "power2.out", immediateRender: false }, t - 0.26);
    }
    tl.to(touch, { scale: 0.8, duration: 0.08, yoyo: true, repeat: 1, ease: "power1.inOut" }, t);
    if (fast) tl.to(touch, { opacity: 0, duration: 0.08, ease: "power1.out" }, t + 0.08); // v8 accept: gone before the banner leaves
    else tl.to(touch, { opacity: 0, duration: 0.14, ease: "power1.in" }, t + 0.14); // v7: gone before the next screen (sheet) moves in
  }
  /* the white stripe (v3): a clearly visible soft-edged white band, full row height, ≈ 140 phone px (≈ 280 px on screen at 2×),
     BEHIND the text (z −1 inside an isolated card), so the text keeps its colour. o.from / o.to: band-centre x range in the card;
     o.hold: seconds it rests at the end before it dissolves; o.ease. */
  let nWave = 0;
  function stripe(sel, t, d, o = {}) {
    const el = typeof sel === "string" ? $(sel) : sel, w = document.createElement("span"), BW = o.w || 140;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.style.isolation = "isolate"; el.style.overflow = "hidden";
    w.className = "wave"; w.id = `wave${nWave++}`; w.style.width = `${BW}px`; el.appendChild(w);
    const W = el.offsetWidth, x0 = (o.from ?? -BW / 2) - BW / 2, x1 = (o.to ?? W + BW / 2) - BW / 2, hold = o.hold || 0;
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "power1.out", immediateRender: false }, t);
    tl.fromTo(w, { x: x0 }, { x: x1, duration: d, ease: o.ease || "sine.inOut", immediateRender: false }, t);
    tl.to(w, { opacity: 0, duration: 0.22, ease: "power1.in" }, t + d + hold - 0.22);
  }

  /* ================= camera: ONE continuous move ================= */
  /* v2: during the call the frame splits — #senad slides down over the top 860 px while the shop (#cam) slides down by the same
     move so Mirza's head sits just under the seam and the phone (in-call pill) is lower right. At the push the panel leaves upward
     in the same move that takes the phone to full frame. FULL is framed so the status bar is whole at the top and the 16:00 / 17:30
     rows sit above the platforms' bottom band (v10: phone ≈ 1.76 → 1.78× on screen, whole phone in frame, top ≥ ~90 px; 13:00 / 14:00 rows ≈ y 950 / 1045). */
  const MED0 = { x: 40, y: 470, rotation: -2, scale: 1.22 }, MED1 = { x: 36, y: 456, rotation: -2.3, scale: 1.25 },
    RING = { x: 26, y: 420, rotation: -2.8, scale: 1.36 }, SPL = { x: 205, y: 112, rotation: -3, scale: 1.02 }, SPL2 = { x: 200, y: 104, rotation: -3.3, scale: 1.04 },
    // v10 (user v9 note): FULL was ≈ 2.0× on screen (rig 1.786–1.8 × cam 1.12) with the phone top cut off by the frame edge and the
    // eye drawn to the top. Now ≈ 1.76× → 1.78× on screen: the WHOLE phone in frame (top bezel ≥ ~70 px below the frame top), the
    // 13:00–14:00 rows (Mirza / Slobodno · Zakaži / Senad) at ≈ y 950–1050, the frame centre. Slow drift kept tiny (≈ 4 px up).
    FULL = { x: -27, y: -86, rotation: -3.2, scale: 1.571 }, FULL2 = { x: -27, y: -89, rotation: -3.7, scale: 1.589 },
    PULL = { x: 70, y: 470, rotation: -4.6, scale: 1.12 }, PULL2 = { x: 64, y: 456, rotation: -4.2, scale: 1.15 };
  const CAM_SPLIT = { scale: 1.03, y: 603 }, CAM_SPLIT2 = { scale: 1.035, y: 596 };
  const pushD = c.pushD, pullD = c.pullD;
  move("#rig", MED0, MED1, 0, c.ring);
  move("#rig", MED1, RING, c.ring, c.split - c.ring);
  move("#rig", RING, SPL, c.split, c.splitDur, "power2.inOut");
  move("#rig", SPL, SPL2, c.split + c.splitDur, c.phoneIn - c.split - c.splitDur);
  move("#rig", SPL2, FULL, c.phoneIn, pushD, "power2.inOut");
  move("#rig", FULL, FULL2, c.phoneIn + pushD, c.pullBack - c.phoneIn - pushD);
  move("#rig", FULL2, PULL, c.pullBack, pullD, "power2.inOut");
  move("#rig", PULL, PULL2, c.pullBack + pullD, c.cta - c.pullBack - pullD);
  move("#cam", { scale: 1, y: 0 }, { scale: 1.03, y: 0 }, 0, c.split);
  move("#cam", { scale: 1.03, y: 0 }, CAM_SPLIT, c.split, c.splitDur, "power2.inOut");
  move("#cam", CAM_SPLIT, CAM_SPLIT2, c.split + c.splitDur, c.phoneIn - c.split - c.splitDur);
  move("#cam", CAM_SPLIT2, { scale: 1.12, y: 0 }, c.phoneIn, pushD, "power2.inOut");
  // v10: the v3 sheet raise (−60 px, so "Dalje" cleared the bottom caption band) is gone: at the v10 FULL framing Dalje already
  // sits ≈ y 1470 and raising the frame pushed the phone top out of frame again. The sheet uses the same framing as the rest.
  move("#cam", { scale: 1.12, y: 0 }, { scale: 1.0, y: 0 }, c.pullBack, pullD, "power2.inOut");
  // the Senad half: in with the split, out (upward) in the push
  move("#senad", { y: -900 }, { y: 0 }, c.split, c.splitDur, "power2.inOut");
  move("#senad", { y: 0 }, { y: -900 }, c.phoneIn, pushD * 0.85, "power2.inOut");
  {
    // Senad talks (mouth from his own letter timing, pauses closed), nods a little, blinks
    const lns = [T.lines.v04a, T.lines.v04b], ln = { start: lns[0].start, end: lns[1].end };
    const talking = (t) => lns.some((l) => { const tt = l.times; if (t < l.start || t > l.end - 0.15) return false; for (let i = 1; i < tt.length; i++) if (t >= tt[i - 1] && t < tt[i]) return tt[i] - tt[i - 1] < 0.35; return t < tt[tt.length - 1] + 0.12; });
    bake("#sn-mo", c.split, c.phoneIn, (t) => ({ scaleY: talking(t) ? 0.35 + 0.65 * Math.abs(Math.sin((t - ln.start) * 13.5)) : 0.08 }), 30);
    gsap.set("#sn-head", { svgOrigin: `${SX} ${SY + 190}` });
    // v7: a smooth nod (30 fps bake, no 15 fps steps); the amplitude eases between idle and talking instead of jumping
    const talkAmt = (t) => { let k = 0; for (let d = -0.2; d <= 0.2001; d += 0.05) k += talking(t + d) ? 1 : 0; return k / 9; };
    bake("#sn-head", c.split, c.phoneIn, (t) => ({ rotation: (0.6 + 1.0 * talkAmt(t)) * Math.sin((t - c.split) * 2.3) }), 30);
    // v7 blink: the eyes group is in the head's LOCAL space (eye centres at y 4), so the origin is 0 4 there — a pure scaleY,
    // no drift (v6 used the panel coordinates, which made the eyes "fall" on every blink). Two clean blinks, ~3 s apart.
    gsap.set("#sn-eyes", { svgOrigin: "0 4" });
    [c.split + 1.2, (ln.start + ln.end) / 2 + 0.6].forEach((t) => { tl.fromTo("#sn-eyes", { scaleY: 1 }, { scaleY: 0.08, duration: 0.067, ease: "power1.in", immediateRender: false }, t); tl.fromTo("#sn-eyes", { scaleY: 0.08 }, { scaleY: 1, duration: 0.1, ease: "power1.out", immediateRender: false }, t + 0.1); });
  }

  // the clippers keep working (mid-cut): through the hook and the call, again after the pull-back
  const buzz = (a, b) => { const n = Math.max(1, Math.floor((b - a) / 0.26)); tl.fromTo("#clip-arm", { x: 0, y: 0 }, { x: -6, y: 10, duration: (b - a) / n, ease: "sine.inOut", yoyo: true, repeat: n - 1, immediateRender: false }, a); };
  buzz(0, c.phoneIn + 0.5); buzz(c.pullBack + 0.3, c.cta + 0.4);
  // Mirza's eyes: to the sveska on "telefon", then to the phone while Senad talks, then back
  move(".mz-iris", { x: 0, y: 0 }, { x: 5, y: 3 }, c.notebook - 0.1, 0.22, "power2.out");
  move(".mz-iris", { x: 5, y: 3 }, { x: 2, y: 5 }, c.glance, 0.3, "power2.inOut");
  move(".mz-iris", { x: 2, y: 5 }, { x: 0, y: 0 }, c.glanceBack, 0.3, "power2.inOut");

  /* ================= 1. hook box ================= */
  {
    const lines = Z.hook.lines; let k = 0;
    $("#hook-bx").innerHTML = lines.map((ln) => `<div class="ln">${ln.split(" ").map((w) => `<span class="w" id="hw${k++}">${w}</span>`).join(" ")}</div>`).join("");
    for (let i = 0; i < k; i++) (i ? fadeIn(`#hw${i}`, c.hookWords[Math.min(i, c.hookWords.length - 1)], 0.3, 18) : tl.set("#hw0", { opacity: 1 }, 0));
    tl.to("#hookbox", { opacity: 0, duration: 0.12, ease: "power1.out" }, c.hookOut); // v9: c.hookOut = c.ring − 0.13 (config) // v8: fully gone before the banner's first frame (was c.hookOut = c.ring) // v7: gone before the v02 subtitle (same spot) fades in — no double exposure
  }

  /* ================= 2. the call ================= */
  // v8: opaque from its first frame; it slides down out from under the status bar (the #callclip edge at y 54), never under the clock
  gsap.set("#callb", { y: -100 });
  move("#callb", { y: -100 }, { y: 0 }, c.ring, 0.5, "power3.out");
  // the green button breathes with each ring (no glow, just scale)
  c.rings.forEach((t) => tl.fromTo("#cb-yes", { scale: 1 }, { scale: 1.08, duration: 0.24, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, t));
  tap(pYes, c.accept, 0, true);
  // accepted: the banner shrinks up-left into the status clock, where the green in-call pill appears
  // v4: no ghosting — the banner's content (avatar, "Senad", buttons) is fully gone in 0.1 s, before the body moves at all;
  // then only the empty dark body shrinks into the clock while it fades (opacity leads the shrink, so nothing lingers over the title)
  // v8: no see-through crossfade — the whole opaque banner slides back up under the status bar
  tl.to("#callb", { y: -100, duration: 0.24, ease: "power2.in" }, c.accept + 0.1);
  tl.to("#tm-plain", { opacity: 0, duration: 0.2 }, c.accept + 0.15);
  tl.fromTo("#tm-call", { opacity: 0 }, { opacity: 1, duration: 0.25, immediateRender: false }, c.accept + 0.15);
  // v8: the call ends after "Evo, upisujem te.": the green pill eases back into the plain clock (same text, same place)
  tl.to("#tm-call", { opacity: 0, duration: 0.3, ease: "sine.inOut" }, c.callEnd);
  tl.to("#tm-plain", { opacity: 1, duration: 0.3, ease: "sine.inOut" }, c.callEnd);

  /* ================= 3. Raspored: 14:00 free → book Senad as a gost ================= */
  stripe("#dz-free", c.freeStripe, 0.85);
  // the sheet title gets a band as it settles; the recent-clients list fades back once "Gost" is picked (only the name field is live)
  const komeTitle = [...$("#kome").querySelectorAll("div")].find((d) => d.style.fontSize === "28px" && d.textContent.trim().startsWith("Kome"));
  stripe(komeTitle, c.titleStripe, 0.65, { w: 150 });
  const recentLbl = [...$("#kome").querySelectorAll("div")].find((d) => d.textContent.trim() === "Nedavni klijenti");
  tl.to([recentLbl, recentLbl.nextElementSibling], { opacity: 0.15, duration: 0.25, ease: "power1.inOut" }, c.gost + 0.1);
  tap(pZakazi, c.tap);
  move("#kome", { y: 844 }, { y: 0 }, c.sheet, 0.5, "power3.out");
  tap(pGost, c.gost, 0.45);
  // v8: a real segmented control — ONE cream thumb slides from "Iz aplikacije" to "Gost"; each label switches colour as the thumb passes
  {
    const sApp = $("#dz-seg-app"), sGost = $("#dz-seg-gost"), seg = sApp.parentElement;
    seg.style.position = "relative"; seg.style.isolation = "isolate";
    const thumb = document.createElement("span"); thumb.id = "dz-seg-thumb";
    Object.assign(thumb.style, { position: "absolute", left: `${sApp.offsetLeft}px`, top: `${sApp.offsetTop}px`, width: `${sApp.offsetWidth}px`, height: `${sApp.offsetHeight}px`, borderRadius: "999px", background: "#F2EFE6", zIndex: "-1" });
    seg.prepend(thumb);
    Object.assign(sApp.style, { background: "none", fontWeight: "700" }); Object.assign(sGost.style, { fontWeight: "700", opacity: "1", color: "rgba(242,239,230,.75)" });
    const D = 0.26, t0 = c.gost + 0.04;
    tl.fromTo(thumb, { x: 0 }, { x: sGost.offsetLeft - sApp.offsetLeft, duration: D, ease: "power2.inOut", immediateRender: false }, t0);
    tl.fromTo(sApp, { color: "#141414" }, { color: "rgba(242,239,230,.75)", duration: 0.12, ease: "none", immediateRender: false }, t0 + D * 0.4);
    tl.fromTo(sGost, { color: "rgba(242,239,230,.75)" }, { color: "#141414", duration: 0.12, ease: "none", immediateRender: false }, t0 + D * 0.48);
  }
  tl.to("#dz-recent0-chk", { opacity: 0, duration: 0.15 }, c.gost + 0.04);
  tl.to("#dz-recent0", { backgroundColor: "rgba(242,239,230,0)", color: "#F2EFE6", duration: 0.18 }, c.gost + 0.04);
  {
    const name = "Senad";
    $("#dz-field-tx").innerHTML = name.split("").map((ch, i) => `<span id="nk${i}" style="display:none">${ch}</span>`).join("") + `<span class="dz-caret" id="dz-car"></span>`;
    at("#dz-field-ph", { opacity: 0 }, c.typeName); // v7: same frame as the first letter (v6 left one empty-field frame)
    name.split("").forEach((_, i) => at(`#nk${i}`, { display: "inline" }, c.typeName + i * 0.16));
    // the caret: in the field from the Gost tap, blinks while idle, solid while typing, gone when the sheet leaves
    tl.fromTo("#dz-car", { opacity: 0 }, { opacity: 1, duration: 0.01, immediateRender: false }, c.gost + 0.12);
    tl.to("#dz-car", { opacity: 0, duration: 0.25, ease: "steps(1)", yoyo: true, repeat: 1 }, c.gost + 0.12 + 0.01);
    tl.to("#dz-car", { opacity: 0, duration: 0.25, ease: "steps(1)", yoyo: true, repeat: 1 }, c.typeName + 0.85);
    at("#dz-car", { opacity: 0 }, c.sheetDown + 0.2);
  }
  tap(pDalje, c.dalje);
  tl.to("#dz-dalje", { scale: 0.97, duration: 0.08, yoyo: true, repeat: 1 }, c.dalje);
  tl.to("#kome", { y: 844, duration: 0.45, ease: "power3.in" }, c.sheetDown);
  // v8: the home indicator steps aside while the sheet (and its Dalje label) slides down through it, then comes back
  tl.to(ph.home, { opacity: 0, duration: 0.1, ease: "power1.out" }, c.sheetDown - 0.1);
  tl.to(ph.home, { opacity: 1, duration: 0.15, ease: "power1.out" }, c.sheetDown + 0.45);
  // v3 landing: the free card fades out first (0.12 s), then the Senad card lands from y −14 (0.3 s power3.out); one 14:00 label
  tl.to("#dz-free", { opacity: 0, duration: 0.12, ease: "power1.in" }, c.rowIn - 0.12);
  move("#dz-new", { opacity: 0, y: -14 }, { opacity: 1, y: 0 }, c.rowIn, 0.3, "power3.out");
  tl.to(lblB, { opacity: 0, duration: 0.15 }, c.rowIn);
  move(lblA, { opacity: 0 }, { opacity: 1 }, c.rowIn, 0.15, "none");
  move("#dz-slot", { height: hFree }, { height: hAfter }, c.rowIn, 0.4, "power2.out");
  // the header count ticks 6 → 7 termina, 96 → 108 KM a beat after the landing, with a band passing over it
  {
    const cnt = $("#dz-count"), hdr = cnt.parentElement, hr = hdr.getBoundingClientRect(), cr = cnt.getBoundingClientRect();
    stripe(hdr, c.count - 0.1, 0.55, { w: 110, from: cr.left - hr.left - 40, to: cr.right - hr.left + 40 });
  }
  tl.to("#dz-c0", { opacity: 0, duration: 0.2 }, c.count);
  tl.fromTo("#dz-c1", { opacity: 0 }, { opacity: 1, duration: 0.25, immediateRender: false }, c.count);
  // "Neko zove": the band runs over the G avatar and slows to rest on "gost"
  {
    const sub = [...$("#dz-new").querySelectorAll("div")].find((d) => d.textContent.trim() === "Klasično · gost · do 14:30");
    sub.innerHTML = sub.textContent.replace("gost", '<span id="dz-gost">gost</span>');
    const nr = $("#dz-new").getBoundingClientRect(), gr = $("#dz-gost").getBoundingClientRect();
    stripe("#dz-new", c.senadStripe, c.senadStripeD, { from: -70, to: gr.left - nr.left + gr.width / 2, ease: "power2.out", hold: 0.15 });
  }
  // "zakaže u aplikaciji": one chained band over the photo avatars of Mirza (13:00), Adnan (16:00), Dino (17:30), booked in the app
  ["#dz-mirza", "#dz-adnan", "#dz-dino"].forEach((q, i) => stripe(q, c.proof + i * c.proofEach, c.proofEach, { from: -70, to: 150, ease: "none", hold: i === 2 ? 0.15 : 0 }));

  /* ================= 4. payoff: the shop dims, the sveska + pen to the centre, struck through on "sveske … olovke" ================= */
  {
    let h = SVNB; // v7: the SAME notebook markup as the one on the counter (one render, scaled), so the handoff is invisible
    // the strike: one hand-drawn line through sveska AND pen (cream edge so it reads on the dark, ink core so it reads on the page)
    // v3: a tapered, slightly bowed hand stroke from the top-left of the pages to the bottom-right, crossing the pen, ending inside
    // the notebook. Filled outline (cream edge + ink core), revealed along its centre line by a stroked mask (dash draw).
    const B4 = [[95, 118], [290, 166], [500, 300], [700, 424]];
    const bz = (t) => { const u = 1 - t; return [0, 1].map((k) => u * u * u * B4[0][k] + 3 * u * u * t * B4[1][k] + 3 * u * t * t * B4[2][k] + t * t * t * B4[3][k]); };
    const width = (t) => 5 + 21 * Math.pow(Math.sin(Math.PI * (0.06 + 0.9 * t)), 0.6) * (1 - 0.3 * t);
    const outline = (extra) => {
      const L = [], R = [], NS = 64;
      for (let i = 0; i <= NS; i++) {
        const t = i / NS, [x, y] = bz(t), [x2, y2] = bz(Math.min(1, t + 0.01)), [x1, y1] = bz(Math.max(0, t - 0.01));
        let nx = -(y2 - y1), ny = x2 - x1; const nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl;
        const w = width(t) / 2 + extra; L.push(`${(x + nx * w).toFixed(1)} ${(y + ny * w).toFixed(1)}`); R.push(`${(x - nx * w).toFixed(1)} ${(y - ny * w).toFixed(1)}`);
      }
      return `M${L.join(" L")} L${R.reverse().join(" L")} Z`;
    };
    const CL = `M${B4[0].join(" ")} C${B4[1].join(" ")} ${B4[2].join(" ")} ${B4[3].join(" ")}`;
    h += `<defs><mask id="sv-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="760" height="540"><path id="sv-mpath" d="${CL}" stroke="#fff" stroke-width="70" fill="none" stroke-linecap="round"/></mask></defs>
      <g id="sv-st" mask="url(#sv-mask)" opacity="0"><path d="${outline(5)}" fill="#F2EFE6" stroke="#F2EFE6" stroke-width="2" stroke-linejoin="round"/><path d="${outline(0)}" fill="#141414"/></g>`;
    // v8: the notebook is an SVG <g> in a full-frame svg (like the counter copy inside the shop svg), transformed by GSAP's SVG
    // transforms about the frame centre (540, 960): at the handoff its matrix is exactly the counter copy's translate + scale(SVS)
    $("#svbig-svg").innerHTML = `<g id="svnb"><g transform="translate(160 690)">${h}</g></g>`;
    {
      const mp = $("#sv-mpath"), len = mp.getTotalLength();
      gsap.set(mp, { strokeDasharray: `${len} ${len + 120}`, strokeDashoffset: len + 40 });
      tl.set("#sv-st", { opacity: 1 }, c.strike);
      tl.to(mp, { strokeDashoffset: 0, duration: c.strikeEnd - c.strike, ease: "power2.inOut" }, c.strike);
    }
    // the shop dims (muted, the shop still shows through) — the counter sveska hands over to the big one (never two copies)
    tl.fromTo("#dim", { opacity: 0 }, { opacity: 0.74, duration: 0.6, ease: "power1.inOut", immediateRender: false }, c.dim);
    // v7: invisible handoff 0.1 s BEFORE the dim starts (camera already settled at identity, nothing dimmed yet): the counter copy
    // hides and #svbig (identical markup, identical spot + scale) shows on the same frame; then it rises from exactly there.
    const C = SVC, hand = c.dim - 0.1, AT = { x: C.x - 540, y: C.y - 960, scale: SVS, rotation: 0 };
    gsap.set("#svnb", Object.assign({ svgOrigin: "540 960" }, AT));
    // v8: the counter copy sits under the phone's soft drop shadow, #svbig (z 61) above it does not — so instead of a one-frame swap
    // (v7: ~5k px shading jump at f740→741) #svbig eases in over 0.15 s on top of the identical counter copy (same geometry, only the
    // shadow fades away, ≤ 10/255 per frame), then the counter copy hides underneath it — all before the rise (c.svIn)
    tl.set("#svnb", AT, hand);
    tl.fromTo("#svbig", { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none", immediateRender: false }, hand);
    tl.set("#sveska", { opacity: 0 }, hand + 0.16);
    tl.fromTo("#svnb", AT, { x: 0, y: 0, scale: 1, rotation: -3, duration: 0.85, ease: "power3.inOut", immediateRender: false }, c.svIn);
    tl.to("#svnb", { rotation: -2, duration: c.cta - c.svIn - 0.85, ease: "sine.inOut" }, c.svIn + 0.85);
    // into the CTA (v8): the sveska is tossed up out of the frame as a SOLID object (no see-through fade) and is gone before the
    // "Besplatno" kicker; the shop goes fully dark before it too
    tl.to("#svnb", { y: -1500, rotation: -9, duration: c.free - c.cta, ease: "power2.in" }, c.cta);
    tl.set("#svbig", { opacity: 0 }, c.free);
  }

  /* ================= 5. the dark ground for the CTA (straight after the payoff) ================= */
  tl.fromTo("#dark", { opacity: 0 }, { opacity: 1, duration: c.free - c.cta - 0.05, ease: "power1.inOut", immediateRender: false }, c.cta); // v8: fully dark before "Besplatno"

  /* ================= 7. brand close, LAST: the chair draws itself, "Chairo", two lines, chairo.app ================= */
  {
    const E = Z.endCard;
    show("#brand", c.brand);
    $("#e-word").textContent = E.word; $("#e-l0").textContent = E.lines[0]; $("#e-l1").textContent = E.lines[1]; $("#e-url").textContent = E.url;
    const strokes = [...document.querySelectorAll("#e-logo path")];
    const lens = strokes.map((p) => p.getTotalLength()), maxLen = Math.max(...lens);
    const t0 = c.logoDraw, span = E.drawDuration - E.drawStagger * (strokes.length - 1);
    // v8: a zero-length dash with round caps shows as a dot, so each stroke stays invisible until its dash is ≥ 60 units long
    // (then a quick 0.07 s fade-in): the first visible frame is already a short stroke, never a loose dot
    const ease = gsap.parseEase("power3.inOut");
    strokes.forEach((p, i) => {
      const d = span * (0.55 + 0.45 * lens[i] / maxLen), ts = t0 + i * E.drawStagger;
      let u = 0; while (u < 1 && lens[i] * ease(u) < 60) u += 0.005;
      gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 50}`, strokeDashoffset: lens[i], opacity: 0 });
      tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.07, ease: "none", immediateRender: false }, ts + u * d);
      tl.to(p, { strokeDashoffset: 0, duration: d, ease: "power3.inOut" }, ts);
    });
    tl.fromTo("#e-logo", { scale: 0.86, y: 14 }, { scale: 1, y: 0, duration: E.drawDuration + 0.35, ease: "expo.out", immediateRender: false }, t0);
    fadeIn("#e-word", c.endWord, 0.45, 28);
    fadeIn("#e-l0", c.endLines, 0.45, 28);
    fadeIn("#e-l1", c.endLine2, 0.45, 28);
    fadeIn("#e-url", c.endUrl, 0.45, 20);
  }

  /* ================= 6. the call to action (copied from komentar/lib/scenes.js §10) ================= */
  {
    const CHAIR = [...document.querySelectorAll("#e-logo path")].map((p) => p.getAttribute("d"));
    const S = {
      chair: (size, color, sw) => `<svg width="${size}" height="${size * 0.893}" viewBox="232 262 560 500" fill="none" stroke="${color}" stroke-width="${sw || 45}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CHAIR.map((d) => `<path d="${d}"/>`).join("")}</svg>`,
      av: (l, col, s) => `<span class="av" style="width:${s}px;height:${s}px;background:${col};font-size:${Math.round(s * 0.42)}px">${l}</span>`,
    };
    show("#cta", c.cta + 0.1);
    gsap.set("#k-free", { transformPerspective: 1200, transformOrigin: "50% 100%" });
    tl.fromTo("#k-free", { opacity: 0, rotationX: -80, scale: 0.7 }, { opacity: 1, rotationX: 0, scale: 1, duration: 0.6, ease: "back.out(1.6)", immediateRender: false }, c.free);
    $("#pill-av").innerHTML = S.chair(46, "#141414", 52);
    $("#pill-go").innerHTML = `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
    // v3: untyped letters take no room (display:none), so the caret travels with the typing
    $("#pill-tx").innerHTML = "FRIZER".split("").map((ch, i) => `<span id="pk${i}" style="display:none">${ch}</span>`).join("");
    tl.fromTo("#pill", { opacity: 0, y: 80, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.5)", immediateRender: false }, c.pill);
    tl.fromTo("#pill-car", { opacity: 1 }, { opacity: 0, duration: 0.28, yoyo: true, repeat: 3, ease: "steps(1)", immediateRender: false }, c.pill + 0.2);
    at("#pill-ph", { opacity: 0 }, c.keys[0]); // v7: same frame as the "F"
    c.keys.forEach((t, i) => { at(`#pk${i}`, { display: "inline-block" }, t); tl.fromTo(`#pk${i}`, { y: 8 }, { y: 0, duration: 0.12, ease: "power2.out", immediateRender: false }, t); });
    tl.fromTo("#pill-go", { scale: 1 }, { scale: 0.86, duration: 0.08, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, c.post - 0.05);
    tl.to("#pill", { y: -260, scale: 0.8, duration: 0.45, ease: "power3.in" }, c.post + 0.05);
    tl.to("#pill", { opacity: 0, duration: 0.3, ease: "none" }, c.final - 0.3); // v8: reaches 0 exactly as the big FRIZER starts (c.final): no dead gap, no double exposure
    tl.to("#k-free", { y: -70, opacity: 0, duration: 0.3, ease: "power2.in" }, c.post - 0.05); // fully gone before "Napiši"
    // the big FRIZER: a 3D block of letters
    {
      const N = 16; let h = "";
      for (let k = N; k >= 0; k--) { const p = k / N, col = k ? `rgb(${Math.round(lerp(220, 92, p))},${Math.round(lerp(168, 58, p))},${Math.round(lerp(78, 24, p))})` : "#F2EFE6"; h += `<div class="L" style="color:${col};transform:translateZ(${-k * 3}px)">FRIZER</div>`; }
      $("#big").innerHTML = h;
      // v8: opacity on the flat wrapper #bigw — opacity < 1 on the preserve-3d #big itself flattened the extrusion (v7 snap at the fade)
      gsap.set("#bigw", { opacity: 0 });
      tl.fromTo("#bigw", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power2.out", immediateRender: false }, c.final);
      tl.fromTo("#big", { rotationX: -75, scale: 0.6 }, { rotationX: 0, scale: 1, duration: 0.65, ease: "back.out(1.5)", immediateRender: false }, c.final);
      bake("#big", c.final + 0.65, c.brand + 0.5, (t) => ({ rotationY: 13 * Math.sin((t - c.final - 0.65) * 2.1), rotationX: 5 * Math.sin((t - c.final) * 1.3) }), 30);
      [["#k-nap", c.final + 0.05], ["#k-kom", c.final + 0.18], ["#k-chip", c.chip]].forEach(([q, t]) => tl.fromTo(q, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, t));
      tl.fromTo("#k-chip span", { scale: 1 }, { scale: 1.06, duration: 0.45, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, c.chip + 0.15);
      // the CTA hands over to the brand close: everything lifts away together (dissolve, never a pop)
      // v8: the move keeps its ease-in, but the opacity eases OUT so it really reaches 0 (an ease-in fade left ~25 % on its last frame)
      tl.to(["#big", "#k-nap", "#k-kom", "#k-chip"], { y: -110, duration: 0.45, ease: "power3.in" }, c.brand - 0.05);
      tl.to(["#bigw", "#k-nap", "#k-kom", "#k-chip"], { opacity: 0, duration: 0.45, ease: "power1.out" }, c.brand - 0.05);
      tl.to("#stream", { opacity: 0, duration: 0.4, ease: "power1.out" }, c.brand - 0.05);
    }
    // a stream of FRIZER comments rising behind
    {
      const NAMES = ["Brko Barber", "salon.ena", "Studio Amar", "barber_mirza", "salon.lejla", "Kod Sende", "fade.house", "Damir Barber", "salon_hana", "frizer.edo", "barbershop.tz", "Beauty Ajla", "kenan.cuts", "Salon Lana"];
      const COLS = ["#E8C46A", "#9FC2B8", "#E39A6E", "#B9A8D6", "#8FB3E0", "#F2EFE6", "#C89B6D"];
      const WORDS = ["FRIZER", "FRIZER", "FRIZER!", "frizer", "FRIZER"];
      let h = "";
      NAMES.forEach((n, i) => { h += `<div class="cm" id="cm${i}" data-layout-ignore>${S.av(n[0].toUpperCase(), COLS[i % COLS.length], 58)}<div><div class="n">${n}</div><div class="w">${WORDS[i % WORDS.length]}</div></div></div>`; });
      $("#stream").innerHTML = h;
      /* v3: three fixed lanes across the full width (left-aligned, centred, right-aligned), each card ≤ 290 px wide so lanes never
         touch; in a lane a card starts every 0.9 s (≥ 120 px clear between cards); the lanes are offset in time. The stream rises
         only BELOW the chip (y 1960 → 1300), at full opacity until it dissolves near the top of its run. */
      const RISE = 2.4, Y0 = 1960, Y1 = 1300, GAPT = 0.9, OFF = [0, 0.3, 0.6];
      let k = 0;
      for (let n = 0; n < 6 && k < NAMES.length; n++) for (let lane = 0; lane < 3 && k < NAMES.length; lane++) {
        const t0 = c.post + 0.1 + OFF[lane] + n * GAPT;
        if (t0 > c.brand - 0.5) continue;
        const el = $(`#cm${k}`), w = el.offsetWidth, x = lane === 0 ? 40 : lane === 1 ? 540 - w / 2 : 1040 - w;
        gsap.set(el, { x, y: Y0 });
        tl.to(el, { y: Y1, duration: RISE, ease: "none" }, t0);
        tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.25, immediateRender: false }, t0);
        tl.to(el, { opacity: 0, duration: 0.5 }, t0 + RISE - 0.55);
        k++;
      }
    }
  }

  /* ================= subtitles (from timing.js; lines with noCap have none) ================= */
  {
    const host = $("#caps"), V10TOP = 590;
    T.caps.forEach(([a0, b, text], i) => {
      let a = a0;
      const w = document.createElement("div");
      w.className = "capw"; w.id = `cap${i}`;
      w.innerHTML = `<div class="cap">${text}</div>`;
      host.appendChild(w);
      const id = T.caps[i][3];
      // v2: while the frame is split, the box sits ON the seam (y 860): clear of Senad's face above and Mirza + the phone below
      if (a >= c.split - 0.3 && a < c.phoneIn) { w.style.top = `${860 - 1070 - w.offsetHeight / 2}px`; w.setAttribute("data-layout-allow-overflow", ""); }
      // v3: v02 sits on the cape between Mirza's chin and the phone top (off the screen + banner); v10 under the centred sveska
      if (id === "v02") { w.style.top = `${648 - 1070}px`; w.setAttribute("data-layout-allow-overflow", ""); }
      // v8: v10a/v10b sit ABOVE the centred sveska, on the cape over the phone's top edge — never on the phone's screen text
      if (id === "v10a" || id === "v10b") { w.firstChild.style.maxWidth = "1000px"; w.style.top = `${V10TOP - 1070}px`; w.setAttribute("data-layout-allow-overflow", ""); }
      if (id === "v02" && i === 0) a = Math.max(a, c.hookOut + 0.12); // v7: after the hook box has gone (same spot)
      if (id === "v03") a = Math.max(a, c.capV03);      // wait for the seam to settle
      if (id === "v10a") a = Math.max(a, c.capV10a);    // wait for the pull-back to settle
      tl.fromTo(w, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12, ease: "power1.out", immediateRender: false }, a);
      tl.to(w, { autoAlpha: 0, duration: 0.12, ease: "power1.in" }, Math.max(a + 0.2, b - 0.12));
    });
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
