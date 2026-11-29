/* "Sletiš s mora" — the whole film on ONE paused root timeline ("main"). Every time comes from timing.js (config.cues).
   Scenes (all flat illustration, the poziv/ people.js style):
     R  relaxed Kenan on the beach, phone buzzing on the towel      S  stressed Kenan, phone at his ear, calls + messages piling up
     split frame (R on top, S below) → R grows to full frame and pushes into the towel phone (Novi termin pushes stack)
     M  three strips: clients booking on their own phones           SH Kenan walks into the shop, tanned      RP full Raspored, week full
     CTA + brand close copied from poziv/.
   Seek-safe: no Math.random / Date.now; hash(n) for "random"; only finite repeats. */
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
  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || 30))), dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kf = [];
    for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }
  const wordT = (id, w) => { const ln = T.lines[id]; return ln.times[Math.max(0, ln.text.indexOf(w))]; };
  const loop = (sel, vars, per, t0, t1, delay) => { const n = Math.max(1, Math.floor((t1 - t0) / per / 2)); tl.fromTo(sel, vars[0], Object.assign({}, vars[1], { duration: per, repeat: n * 2 - 1, yoyo: true, ease: "sine.inOut", immediateRender: false }), t0 + (delay || 0)); };
  // a clip-path wipe that reveals a scene (dir: from "r" right / "b" bottom / "t" top)
  function wipeIn(sel, t, d, dir) {
    const from = { r: "inset(0px 0px 0px 1080px)", b: "inset(1920px 0px 0px 0px)", t: "inset(0px 0px 1920px 0px)" }[dir];
    tl.fromTo(sel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0, immediateRender: false }, t);
    tl.fromTo(sel, { clipPath: from }, { clipPath: "inset(0px 0px 0px 0px)", duration: d, ease: "power3.inOut", immediateRender: false }, t);
  }

  /* ---------------- looks ---------------- */
  const KEN = { skin: ["#DDA982", "#B9825D"], hair: "quiff", hairColor: ["#3A2B22", "#1A120D"], iris: "#3E2C20", beard: true };
  const KEN_TAN = Object.assign({}, KEN, { skin: ["#CF9568", "#A56F48"] });
  const faceX = (o, extra) => { const f = People.face(o); return f.slice(0, f.lastIndexOf("</g>")) + `<g transform="translate(${o.cx} ${o.cy}) scale(${o.s})">${extra || ""}</g></g>`; };
  const capsule = (x1, y1, x2, y2, w, col, extra = "") => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none" ${extra}/>`;

  /* ================= the beach (shared by R and S) ================= */
  function beach(p, umbX) {
    let s = `<defs><linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5DB8E8"/><stop offset="1" stop-color="#D3EDF4"/></linearGradient>
      <linearGradient id="${p}sset" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9707A"/><stop offset=".55" stop-color="#FFA66E"/><stop offset="1" stop-color="#FFDFA0"/></linearGradient>
      <linearGradient id="${p}sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3FAAD3"/><stop offset="1" stop-color="#1D80AE"/></linearGradient>
      <linearGradient id="${p}seaS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0925E"/><stop offset="1" stop-color="#A25A6A"/></linearGradient>
      <clipPath id="${p}cano"><path d="M${umbX - 330} 820 C${umbX - 330} 690 ${umbX - 170} 610 ${umbX} 600 C${umbX + 170} 610 ${umbX + 330} 690 ${umbX + 330} 820 Q${umbX + 275} 790 ${umbX + 220} 820 Q${umbX + 165} 790 ${umbX + 110} 820 Q${umbX + 55} 790 ${umbX} 820 Q${umbX - 55} 790 ${umbX - 110} 820 Q${umbX - 165} 790 ${umbX - 220} 820 Q${umbX - 275} 790 ${umbX - 330} 820 Z"/></clipPath></defs>
      <rect width="1080" height="720" fill="url(#${p}sky)"/><rect id="${p}ssk" width="1080" height="720" fill="url(#${p}sset)" opacity="0"/>
      <g id="${p}sunD"><circle cx="860" cy="300" r="140" fill="#fff" opacity=".22"/><circle cx="860" cy="300" r="92" fill="#FFE07A"/></g>
      <g id="${p}sunS" opacity="0"><circle cx="780" cy="690" r="150" fill="#FFF1C2" opacity=".35"/><circle cx="780" cy="690" r="96" fill="#FFF3B8"/></g>
      <g class="cl"><rect x="90" y="150" width="250" height="52" rx="26" fill="#fff" opacity=".92"/><rect x="150" y="116" width="130" height="62" rx="31" fill="#fff" opacity=".92"/></g>
      <g class="cl2"><rect x="560" y="330" width="210" height="44" rx="22" fill="#fff" opacity=".85"/><rect x="610" y="300" width="100" height="52" rx="26" fill="#fff" opacity=".85"/></g>
      <g class="cl"><rect x="20" y="470" width="190" height="40" rx="20" fill="#fff" opacity=".8"/></g>
      <rect y="700" width="1080" height="190" fill="url(#${p}sea)"/><rect id="${p}seaS" y="700" width="1080" height="190" fill="url(#${p}seaS)" opacity="0"/>
      <g class="wv" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linecap="round" fill="none"><path d="M60 740 q40 -14 80 0 M300 770 q40 -14 80 0 M560 735 q40 -14 80 0 M820 765 q40 -14 80 0 M180 820 q40 -14 80 0 M700 830 q40 -14 80 0 M930 726 q40 -14 80 0"/></g>
      <g class="wv2"><path d="M390 706 L390 640 L450 700 Z" fill="#fff"/><path d="M386 706 L470 706 L452 724 L400 724 Z" fill="#B7432F"/></g>
      <path d="M0 892 Q135 868 270 892 T540 892 T810 892 T1080 892 L1080 1920 L0 1920 Z" fill="#F7E6BC"/>
      <path d="M0 892 Q135 868 270 892 T540 892 T810 892 T1080 892" stroke="#fff" stroke-width="12" stroke-opacity=".85" fill="none"/>
      <path d="M0 1440 Q270 1410 540 1440 T1080 1440 L1080 1920 L0 1920 Z" fill="#EFD7A0"/>
      <path d="M0 935 Q135 915 270 935 T540 935 T810 935 T1080 935 L1080 960 L0 960 Z" fill="#EBD3A0" opacity=".6"/>`;
    return s;
  }
  function umbrella(p, x, rot) {
    let st = "";
    for (let i = 0; i < 6; i++) {
      const a = x - 330 + i * 110, b = a + 110;
      st += `<path d="M${x} 590 L${a} 840 L${b} 840 Z" fill="${i % 2 ? "#F5EEDD" : "#E04B52"}"/>`;
    }
    return `<g class="umb" transform-origin="${x} 820"><rect x="${x - 7}" y="800" width="14" height="560" fill="#8A5A38"/><rect x="${x - 7}" y="800" width="5" height="560" fill="#fff" opacity=".2"/>
      <g clip-path="url(#${p}cano)">${st}<path d="M${x - 330} 790 C${x - 200} 760 ${x + 200} 760 ${x + 330} 790 L${x + 330} 840 L${x - 330} 840 Z" fill="#000" opacity=".08"/></g>
      <circle cx="${x}" cy="598" r="12" fill="#8A5A38"/></g>`;
  }

  /* ---------- R: the relaxed side ---------- */
  {
    let s = beach("r", 340) + umbrella("r", 340);
    // shadow under the umbrella
    s += `<ellipse cx="400" cy="1330" rx="380" ry="40" fill="#000" opacity=".1"/>`;
    // lounger: wooden legs, frame, striped cushions (backrest raised on the left)
    s += `<path d="M300 1285 L270 1350 M700 1285 L730 1350 M470 1285 L470 1350" stroke="#7A5236" stroke-width="14" stroke-linecap="round"/>
      <path d="M330 1250 L150 1010" stroke="#7A5236" stroke-width="22" stroke-linecap="round"/>
      <path d="M330 1250 L150 1010" stroke="#2FA3B4" stroke-width="124" stroke-linecap="round" opacity=".95"/>
      <path d="M330 1250 L150 1010" stroke="#fff" stroke-width="124" stroke-linecap="butt" stroke-dasharray="26 54" stroke-dashoffset="-10" opacity=".35"/>
      <rect x="290" y="1255" width="470" height="44" rx="20" fill="#2FA3B4"/><rect x="290" y="1255" width="470" height="12" rx="6" fill="#fff" opacity=".28"/>`;
    // Kenan: arms behind the head (elbows out), torso on the backrest, shorts, legs out along the seat, bare feet
    const [sl, sd] = KEN.skin;
    s += `<g id="kr-chest">
      ${capsule(238, 1066, 258, 976, 54, sd)}${capsule(258, 976, 214, 934, 46, sd)}${capsule(116, 1090, 86, 996, 54, sd)}${capsule(86, 996, 126, 940, 46, sd)}
      ${capsule(190, 1050, 316, 1214, 142, sl)}${capsule(190, 1050, 316, 1214, 142, "#000", 'stroke-opacity=".08" transform="translate(20 12)"')}
      <path d="M170 1086 Q210 1100 240 1090" stroke="#000" stroke-opacity=".16" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="198" cy="1112" r="5" fill="#000" opacity=".2"/><circle cx="244" cy="1136" r="5" fill="#000" opacity=".2"/>
      ${capsule(330, 1232, 430, 1262, 128, "#E8604C")}${capsule(330, 1232, 430, 1262, 128, "#fff", 'stroke-dasharray="14 40" stroke-opacity=".5" stroke-width="30"')}
      ${capsule(450, 1250, 700, 1262, 64, sl)}${capsule(450, 1244, 690, 1238, 58, sd)}
      <ellipse cx="716" cy="1262" rx="34" ry="22" fill="${sl}"/><ellipse cx="704" cy="1238" rx="30" ry="20" fill="${sd}"/>
      <path d="M740 1256 q12 4 14 14 M730 1246 q10 2 12 10" stroke="#000" stroke-opacity=".18" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
    // head tilted back with sunglasses + a relaxed smile
    const glasses = `<g id="kr-gl"><rect x="-52" y="-12" width="44" height="30" rx="13" fill="#141414"/><rect x="8" y="-12" width="44" height="30" rx="13" fill="#141414"/>
      <path d="M-8 -2 Q0 -8 8 -2 M-52 -2 L-74 -10 M52 -2 L74 -10" stroke="#141414" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-44 -6 l14 -4 M16 -6 l14 -4" stroke="#fff" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/></g>`;
    s += `<g id="kr-hg">${faceX(Object.assign({ id: "kr", cx: 168, cy: 972, s: 0.98, mouth: "smile", neck: 120 }, KEN), glasses)}</g>`;
    // sleeping hat (drops over the face later)
    s += `<g id="kr-hat" opacity="0"><g transform="translate(168 940) rotate(-24)"><ellipse cx="0" cy="40" rx="150" ry="34" fill="#E9D08C"/><path d="M-84 36 C-84 -40 84 -40 84 36 Z" fill="#F0DA9C"/><path d="M-86 30 Q0 50 86 30 L86 14 Q0 34 -86 14 Z" fill="#D8483F"/><ellipse cx="-30" cy="-6" rx="24" ry="9" fill="#fff" opacity=".25"/></g></g>`;
    // towel + the phone's soft shadow
    s += `<g transform="rotate(4 805 1230)"><rect x="632" y="1058" width="346" height="346" rx="16" fill="#F5EEDD"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="632" y="${1058 + i * 58}" width="346" height="29" fill="${i % 2 ? "#F5EEDD" : "#E9525C"}"/>`).join("")}<rect x="632" y="1058" width="346" height="346" rx="16" fill="none" stroke="#000" stroke-opacity=".08" stroke-width="3"/>
      <ellipse cx="814" cy="1250" rx="92" ry="190" fill="#000" opacity=".22"/></g>`;
    // vibration arcs around the phone
    s += `<g id="r-vib" opacity="0" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"><path d="M690 1170 q-26 60 0 120 M662 1150 q-44 80 0 160 M920 1170 q26 60 0 120 M948 1150 q44 80 0 160"/></g>`;
    s += `<g id="r-zzz" opacity="0" fill="#fff" stroke="#141414" stroke-opacity=".35" stroke-width="3" font-family="Plus Jakarta Sans" font-weight="800"><text x="236" y="900" font-size="64">z</text><text x="290" y="840" font-size="50">z</text><text x="330" y="790" font-size="38">z</text></g>`;
    $("#r-svg").innerHTML = s;
  }

  /* ---------- S: the stressed side ---------- */
  {
    let s = beach("s", 200) + umbrella("s", 200);
    s += `<rect id="s-warm" width="1080" height="1920" fill="#FF8A3D" opacity="0"/>`;
    s += `<ellipse cx="540" cy="1400" rx="460" ry="40" fill="#000" opacity=".1"/>`;
    // lounger seen from the side: he sits on its seat, backrest behind him
    s += `<path d="M300 1340 L270 1420 M820 1340 L850 1420" stroke="#7A5236" stroke-width="14" stroke-linecap="round"/>
      <path d="M740 1290 L880 1000" stroke="#2FA3B4" stroke-width="120" stroke-linecap="round" opacity=".95"/><path d="M740 1290 L880 1000" stroke="#fff" stroke-width="120" stroke-dasharray="26 54" stroke-opacity=".35"/>
      <rect x="200" y="1300" width="640" height="46" rx="22" fill="#2FA3B4"/><rect x="200" y="1300" width="640" height="12" rx="6" fill="#fff" opacity=".28"/>`;
    const [sl, sd] = KEN.skin, cx = 540, hy = 930;
    // legs (sitting, knees toward us), sandals
    s += `<g>${capsule(480, 1290, 470, 1380, 96, sl)}${capsule(600, 1290, 610, 1380, 96, sl)}${capsule(470, 1380, 462, 1470, 74, sd)}${capsule(610, 1380, 618, 1470, 74, sd)}
      <ellipse cx="456" cy="1486" rx="50" ry="20" fill="#7A5236"/><ellipse cx="624" cy="1486" rx="50" ry="20" fill="#7A5236"/></g>`;
    // torso + shorts
    s += `<path d="M400 1088 C400 1052 460 1042 540 1042 C620 1042 680 1052 680 1088 L664 1250 L416 1250 Z" fill="${sl}"/>
      <path d="M640 1070 C664 1130 668 1190 660 1250 L680 1250 L680 1088 Z" fill="#000" opacity=".1"/>
      <path d="M470 1120 Q540 1136 610 1120" stroke="#000" stroke-opacity=".14" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M414 1230 L666 1230 L690 1330 L390 1330 Z" fill="#E8604C"/><path d="M414 1230 L666 1230 L668 1252 L412 1252 Z" fill="#B9392B"/>
      <g id="ks-sweat" fill="#CFEBFA" stroke="#8CC3E0" stroke-width="2"><path d="M410 1120 q12 20 0 30 q-12 -10 0 -30 Z"/><path d="M670 1150 q12 20 0 30 q-12 -10 0 -30 Z"/></g>`;
    // arms: right arm (viewer's left) up to the phone at his ear; left arm (viewer's right) up, hand on the forehead
    s += `${capsule(422, 1090, 338, 1218, 66, sl)}${capsule(338, 1218, 398, 1010, 56, sl)}
      ${capsule(658, 1090, 744, 1170, 66, sl)}${capsule(744, 1170, 652, 944, 54, sl)}`;
    // head group: face (frown + a talking mouth), phone at the right ear, hand over the forehead — all rotate together
    const talk = `<ellipse id="ks-mo" cx="0" cy="68" rx="15" ry="11" fill="#5A2A22" opacity="0"/>`;
    const face = faceX(Object.assign({ id: "ks", cx, cy: hy, s: 1.15, mouth: "frown", neck: 120 }, KEN), talk);
    const phoneEar = `<g id="ks-ph"><rect x="400" y="866" width="52" height="188" rx="16" fill="#202022" transform="rotate(5 426 960)"/><rect x="404" y="872" width="9" height="170" rx="4" fill="#fff" opacity=".12" transform="rotate(5 426 960)"/>
      <path d="M364 1010 C360 986 372 966 394 962 L460 958 C474 962 478 986 462 1000 L420 1028 C396 1040 368 1034 364 1010 Z" fill="${sd}"/>
      ${[0, 1, 2, 3].map((i) => `<rect x="${396 - i * 1}" y="${888 + i * 32}" width="74" height="28" rx="14" fill="${sl}" transform="rotate(5 426 960)"/><path d="M${402 - i} ${912 + i * 32} h58" stroke="#000" stroke-opacity=".12" stroke-width="3" stroke-linecap="round" transform="rotate(5 426 960)"/>`).join("")}</g>`;
    const handFh = `<g id="ks-fh">${[0, 1, 2, 3].map((i) => `<rect x="${500 - i * 3}" y="${838 + i * 17}" width="150" height="19" rx="9.5" fill="${sl}"/>`).join("")}
      <path d="M628 824 C676 826 686 890 668 940 C650 962 628 940 632 912 Z" fill="${sd}"/><rect x="628" y="880" width="30" height="68" rx="15" fill="${sl}" transform="rotate(8 640 910)"/></g>`;
    s += `<g id="ks-hg">${face}${phoneEar}${handFh}</g>`;
    $("#s-svg").innerHTML = s;
    gsap.set("#ks-hg", { svgOrigin: "540 1060" });
    gsap.set("#ks-mo", { svgOrigin: "540 1005", scaleY: 0.2, transformOrigin: "50% 0%" });
  }

  /* ---------- the towel phone: lock screen with Novi termin pushes (+ a generic incoming call for the hook) ---------- */
  const st = document.createElement("style"); st.textContent = DZ.css; document.head.appendChild(st);
  const CHAIR = [...document.querySelectorAll("#e-logo path")].map((p) => p.getAttribute("d"));
  const chairSvg = (size, color, sw) => `<svg width="${size}" height="${size * 0.893}" viewBox="232 262 560 500" fill="none" stroke="${color}" stroke-width="${sw || 45}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CHAIR.map((d) => `<path d="${d}"/>`).join("")}</svg>`;
  const ph = IPhone.create($("#rph-host"), { id: "ph", time: "15:20", battery: 64 });
  ph.root.style.left = "0"; ph.root.style.top = "0"; ph.root.style.margin = "0";
  const PUSH = Z.pushes;
  {
    const cards = PUSH.map(([n, b], i) => `<div class="nf" id="nf${i}"><span class="ic">${chairSvg(30, "#F2EFE6", 52)}</span><div style="flex:1;min-width:0"><div class="tt">${Z.push.title}</div><div class="bd">${n}: ${b}</div></div></div>`).join("");
    const lock = `<div class="lay" id="L-lock" style="opacity:0"><div class="ph" style="background:#0b0b0b;color:#F2EFE6;font-family:Inter,system-ui,sans-serif"><div style="position:absolute;inset:0;background:radial-gradient(70% 40% at 50% 0%,#2a2a2e,transparent 70%),linear-gradient(180deg,#141414,#0b0b0b)"></div>
      <div style="position:absolute;left:0;right:0;top:92px;text-align:center;font-size:20px;font-weight:600;opacity:.8">petak, 23. oktobar</div>
      <div style="position:absolute;left:0;right:0;top:112px;text-align:center;font-size:92px;font-weight:700;letter-spacing:-2px;color:rgba(242,239,230,.92);font-feature-settings:'tnum'">15:20</div>${cards}<div class="hi" style="background:#F2EFE6"></div></div></div>`;
    const call = `<div class="lay" id="L-call"><div class="ph" style="background:#1C1C1E;color:#fff;font-family:-apple-system,Inter,system-ui,sans-serif"><div style="position:absolute;inset:0;background:linear-gradient(180deg,#3A3A3C,#1C1C1E)"></div>
      <div style="position:absolute;left:0;right:0;top:210px;text-align:center"><div style="width:130px;height:130px;border-radius:50%;background:#8E8E93;margin:0 auto 22px;display:flex;align-items:center;justify-content:center;font-size:62px;font-weight:600">M</div><div style="font-size:44px;font-weight:600">Mirza</div></div>
      <div style="position:absolute;left:46px;right:46px;bottom:150px;display:flex;justify-content:space-between"><span style="width:84px;height:84px;border-radius:50%;background:#FF3B30"></span><span style="width:84px;height:84px;border-radius:50%;background:#34C759"></span></div></div></div>`;
    ph.content.innerHTML = call + lock;
    $("#rfloat").innerHTML = [0, 1].map((i) => `<div class="ff" id="ff${i}"><span class="ic">${chairSvg(30, "#F2EFE6", 52)}</span><div style="flex:1;min-width:0"><div class="tt">${Z.push.title}</div><div class="bd">${PUSH[i][0]}: ${PUSH[i][1]}</div></div></div>`).join("");
  }
  gsap.set("#rphone", { scale: 0.385, rotation: 8 });
  PUSH.forEach((_, i) => gsap.set(`#nf${i}`, { y: 0 }));

  /* ---------- the stress bubbles (calls + messages), around Kenan ---------- */
  const BPOS = [[60, 520], [560, 640], [40, 740], [600, 1120], [30, 1290]];
  {
    const phoneSvg = (rot, col) => `<svg width="34" height="34" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path ${rot ? 'transform="rotate(135 12 12)"' : ""} d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>`;
    $("#s-bub").innerHTML = Z.bubbles.map((b, i) => {
      const [x, y] = BPOS[i];
      if (b[0] === "call") return `<div class="bub call" id="bb${i}" style="left:${x}px;top:${y}px"><span class="av">${b[1][0]}</span><span class="nm">${b[1]}</span><span class="bt" style="background:#FF3B30">${phoneSvg(true)}</span><span class="bt" style="background:#34C759">${phoneSvg(false)}</span></div>`;
      return `<div class="bub msg" id="bb${i}" style="left:${x}px;top:${y}px"><div class="who">${b[1]}</div><div class="tx">${b[2]}</div></div>`;
    }).join("");
  }

  /* ---------- M: montage strips (clients booking on their own phones) ---------- */
  function bust(id, x, y, o) {
    const [sl, sd] = o.skin;
    const hs = 1.12, w = 190;
    let s = `<path d="M${x - w} ${y + 700} C${x - w - 10} ${y + 250} ${x - 120} ${y + 150} ${x} ${y + 140} C${x + 120} ${y + 150} ${x + w + 10} ${y + 250} ${x + w} ${y + 700} Z" fill="${o.shirt}"/>
      <path d="M${x + 90} ${y + 170} C${x + 150} ${y + 230} ${x + 190} ${y + 330} ${x + w} ${y + 700} L${x + w + 40} ${y + 700} L${x + 120} ${y + 150} Z" fill="#000" opacity=".1"/>`;
    s += `<g id="${id}-bob">${People.face(Object.assign({ id, cx: x, cy: y, s: hs, mouth: "smile", neck: 125 }, o))}</g>`;
    // right arm (viewer's left): upper arm out + down, forearm in to the phone held at the chest, its BACK toward us (palm + fingers across the back)
    const px = x - 6, py = y + 330;
    s += `<g id="${id}-ph">${capsule(x - 140, y + 250, x - 220, y + 440, 72, o.shirt)}${capsule(x - 220, y + 440, x - 90, y + 436, 62, o.shirt)}
      <rect x="${px - 64}" y="${py - 120}" width="128" height="240" rx="22" fill="#26262A"/><rect x="${px - 58}" y="${py - 114}" width="10" height="228" rx="5" fill="#fff" opacity=".1"/>
      <circle cx="${px - 34}" cy="${py - 86}" r="13" fill="#0E0E10"/><circle cx="${px - 34}" cy="${py - 86}" r="6" fill="#3A4452"/>
      <path d="M${px - 84} ${py + 62} C${px - 100} ${py + 20} ${px - 60} ${py + 6} ${px - 42} ${py + 30} L${px - 40} ${py + 120} C${px - 70} ${py + 132} ${px - 96} ${py + 110} ${px - 84} ${py + 62} Z" fill="${sd}"/>
      ${[0, 1, 2, 3].map((i) => `<rect x="${px - 54 + i}" y="${py + 28 + i * 24}" width="${122 - i * 2}" height="21" rx="10.5" fill="${sl}"/><path d="M${px - 44 + i} ${py + 46 + i * 24} h80" stroke="#000" stroke-opacity=".12" stroke-width="3" stroke-linecap="round"/>`).join("")}
      <rect x="${px - 74}" y="${py - 34}" width="26" height="62" rx="13" fill="${sl}" transform="rotate(-8 ${px - 60} ${py})"/></g>`;
    return s;
  }
  const zk = (id, x, y, row) => `<div class="zk" id="${id}" style="left:${x}px;top:${y}px"><span class="ck"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><div><div class="a">Zakazano</div><div class="b">${row}</div></div></div>`;
  {
    // 0 · café: Mirza at a table
    let s = `<rect width="1080" height="640" fill="#E8D4AE"/>`;
    for (let x = 0; x < 1080; x += 90) s += `<rect x="${x}" y="0" width="45" height="640" fill="#fff" opacity=".07"/>`;
    s += `<rect x="650" y="50" width="330" height="360" rx="10" fill="#7A5236"/><rect x="668" y="68" width="294" height="324" fill="#CFE3EA"/><rect x="809" y="68" width="12" height="324" fill="#7A5236"/><path d="M690 120 L760 90 M690 190 L800 140" stroke="#fff" stroke-opacity=".5" stroke-width="10" stroke-linecap="round"/>
      <path d="M668 392 L668 300 L720 300 L720 392 M730 392 L730 250 L790 250 L790 392 M830 392 L830 330 L900 330 L900 392" fill="#9DB3A0" stroke="none"/>`;
    s += bust("mz", 330, 150, { skin: ["#EBC7A8", "#C99B7A"], hair: "crop", hairColor: ["#3A2B22", "#1A120D"], iris: "#3E2C20", beard: true, shirt: "#6F8461" });
    s += `<rect x="40" y="500" width="1000" height="140" fill="#9A6B45"/><rect x="40" y="500" width="1000" height="14" fill="#fff" opacity=".18"/>
      <ellipse cx="760" cy="520" rx="86" ry="20" fill="#F5EEDD"/><path d="M706 460 h108 l-12 58 h-84 Z" fill="#fff"/><path d="M706 460 h108 l-3 14 h-102 Z" fill="#6A4A33"/><path d="M814 470 q36 6 0 32" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>`;
    $("#m0").innerHTML = `<svg width="1080" height="640" viewBox="0 0 1080 640">${s}</svg>` + zk("zk0", 620, 400, "Fade, pet 23.10. u 17:00");
    // 1 · bus: Adnan holding the pole
    s = `<rect width="1080" height="640" fill="#C9D4DC"/><rect x="40" y="60" width="440" height="300" rx="16" fill="#9FC2D3"/><rect x="600" y="60" width="440" height="300" rx="16" fill="#9FC2D3"/>
      <path d="M60 340 L60 250 L130 250 L130 340 M150 340 L150 190 L240 190 L240 340 M260 340 L260 280 L330 280 L330 340 M620 340 L620 230 L700 230 L700 340 M720 340 L720 160 L810 160 L810 340 M830 340 L830 270 L930 270 L930 340" fill="#7C98A8"/>
      <rect x="0" y="470" width="1080" height="170" fill="#4A5560"/><rect x="0" y="470" width="1080" height="12" fill="#fff" opacity=".12"/>`;
    s += bust("ad", 330, 150, { skin: ["#E3BE9E", "#BF9373"], hair: "quiff", hairColor: ["#6B4A32", "#3A2616"], iris: "#4A3426", beard: false, shirt: "#B25C48" });
    // left arm (viewer's right) up to the yellow pole
    s += `<rect x="640" y="0" width="22" height="640" fill="#E8B93A"/><rect x="640" y="0" width="7" height="640" fill="#fff" opacity=".3"/>${capsule(480, 410, 600, 200, 70, "#B25C48")}${capsule(600, 200, 646, 130, 56, "#B25C48")}<rect x="618" y="84" width="76" height="76" rx="30" fill="#BF9373"/>`;
    $("#m1").innerHTML = `<svg width="1080" height="640" viewBox="0 0 1080 640">${s}</svg>` + zk("zk1", 690, 330, "Fade + brada, sub 24.10. u 10:30");
    // 2 · home: Dino on the sofa
    s = `<rect width="1080" height="640" fill="#EBDDBD"/><rect x="70" y="60" width="230" height="180" rx="6" fill="#7A5236"/><rect x="86" y="76" width="198" height="148" fill="#DCE6D6"/><path d="M86 190 C130 140 170 150 210 180 C240 154 262 146 284 160 L284 224 L86 224 Z" fill="#AFC4A3"/>
      <path d="M0 420 C0 380 40 360 100 360 L980 360 C1040 360 1080 380 1080 420 L1080 640 L0 640 Z" fill="#B86A4B"/><path d="M540 370 L540 640" stroke="#000" stroke-opacity=".12" stroke-width="6"/>
      <rect x="800" y="150" width="190" height="210" rx="10" fill="#7C6A4E"/><path d="M870 150 q30 -60 40 -100 q-10 60 -60 100 Z" fill="#6E8F58"/><path d="M900 150 q-40 -50 -34 -96 q24 52 56 96 Z" fill="#7FA365"/>`;
    s += bust("dn", 330, 150, { skin: ["#D9B79A", "#B58D6E"], hair: "curly", hairColor: ["#3B2A20", "#1C130E"], iris: "#3E2C20", beard: false, shirt: "#7C93A8" });
    $("#m2").innerHTML = `<svg width="1080" height="640" viewBox="0 0 1080 640">${s}</svg>` + zk("zk2", 640, 390, "Fade, sub 24.10. u 11:30");
  }

  /* ---------- SH: the shop, Kenan walks in tanned ---------- */
  {
    const bottle = (x, top, col, h) => `<rect x="${x}" y="${top - h}" width="44" height="${h}" rx="10" fill="${col}"/><rect x="${x + 14}" y="${top - h - 26}" width="16" height="28" rx="4" fill="${col}"/><rect x="${x + 11}" y="${top - h - 36}" width="22" height="12" rx="4" fill="#2A2A2A"/><rect x="${x + 6}" y="${top - h * 0.62}" width="32" height="${h * 0.3}" rx="4" fill="#F2EFE6" opacity=".85"/>`;
    let s = `<rect width="1080" height="1920" fill="#AFC4A3"/>`;
    for (let x = 0; x < 1080; x += 120) s += `<rect x="${x}" y="0" width="60" height="1920" fill="#fff" opacity=".045"/>`;
    s += `<rect x="360" y="190" width="560" height="940" rx="280" fill="#7A5236"/><rect x="378" y="208" width="524" height="904" rx="262" fill="#C9D6CC"/><path d="M470 340 L640 220 M470 440 L740 250" stroke="#fff" stroke-opacity=".35" stroke-width="14" stroke-linecap="round"/>
      <rect x="780" y="380" width="300" height="18" rx="4" fill="#7A5236"/>${bottle(810, 380, "#2F6FA8", 110)}${bottle(870, 380, "#C8402F", 84)}${bottle(990, 380, "#E8C46A", 96)}
      <rect x="0" y="1440" width="1080" height="480" fill="#A67B55"/><rect x="0" y="1430" width="1080" height="20" fill="#7A5236"/>
      <rect x="0" y="1150" width="300" height="290" fill="#C49A6C"/><rect x="0" y="1150" width="300" height="10" fill="#fff" opacity=".18"/><rect x="0" y="1300" width="300" height="140" fill="#9A6B45"/>
      <ellipse cx="560" cy="1450" rx="240" ry="26" fill="#000" opacity=".16"/>`;
    s += `<g id="kn-g">` + People.standing(Object.assign({ id: "kn", x: 560, y: 600, cx: 560, cy: 600, s: 1, mouth: "smile", coat: ["#C99A3A", "#B98A2E"], pants: "#2A2F3A", shoes: "#1E1E1E" }, KEN_TAN)) + `</g>`;
    $("#sh-svg").innerHTML = s;
  }

  /* ---------- RP: the full Raspored (header + week strip + 8 booked rows) ---------- */
  {
    const t = document.createElement("div"); t.innerHTML = DZ.raspored;
    const rowsBox = [...t.querySelectorAll("div")].find((d) => d.style.flexDirection === "column" && d.style.display === "flex");
    const avas = [...rowsBox.querySelectorAll("span")].filter((sp) => sp.style.width === "32px" && sp.style.borderRadius === "50%").map((sp) => sp.outerHTML);
    const tmplRow = rowsBox.querySelector("#dz-adnan").parentElement;
    const ROWS = [["09:00", "Haris", "Fade", "09:30", 15], ["09:30", "Emir", "Klasično", "10:00", 12], ["10:00", "Tarik", "Fade + brada", "10:45", 20], ["11:00", "Faruk", "Fade", "11:30", 15],
      ["13:00", "Mirza", "Fade + brada", "13:45", 20], ["14:00", "Senad", "Klasično", "14:30", 12], ["15:00", "Dino", "Fade", "15:30", 15], ["16:00", "Adnan", "Fade + brada", "16:45", 20]];
    rowsBox.innerHTML = ROWS.map((r, i) => {
      const e = tmplRow.cloneNode(true); e.querySelectorAll("[id]").forEach((x) => x.removeAttribute("id")); e.id = `rr${i}`;
      e.querySelector(".t").textContent = r[0];
      const av = e.querySelector("span[style*='width:32px']"); av.outerHTML = avas[i % avas.length];
      const txt = e.querySelectorAll("div[style*='flex:1'] > div"); txt[0].textContent = r[1]; txt[1].textContent = `${r[2]} · do ${r[3]}`;
      const pr = [...e.querySelectorAll("span.t")].pop(); pr.textContent = `${r[4]} KM`;
      return e.outerHTML;
    }).join("");
    const tot = ROWS.reduce((a, r) => a + r[4], 0);
    t.querySelector("#dz-c0").textContent = `${ROWS.length} termina · ${tot} KM`;
    // the week strip: Pon 19 … Sub 24 (the pushes' dates sit in this week)
    const chips = [...t.querySelectorAll("div")].filter((d) => d.style.flex === "1 1 0%" && d.style.textAlign === "center" || (d.getAttribute("style") || "").includes("text-align:center;padding:8px 0"));
    chips.forEach((ch, i) => { ch.id = `chip${i}`; ch.querySelector(".t").textContent = 19 + i; });
    t.querySelector("#dz-date").textContent = "Ponedjeljak, 19. oktobar";
    const nowLine = [...t.querySelectorAll("div")].find((d) => (d.getAttribute("style") || "").includes("top:431px")); if (nowLine) nowLine.remove();
    const phR = IPhone.create($("#rp-host"), { id: "pr", time: "09:15", battery: 71 });
    phR.root.style.left = "0"; phR.root.style.top = "0"; phR.root.style.margin = "0";
    phR.content.innerHTML = t.innerHTML;
    gsap.set("#rpwrap", { scale: 1.9 });
  }

  /* ================= timeline ================= */
  tl.set("#S", { clipPath: "inset(0px 0px 0px 0px)" }, 0);
  const PX = 805, PY = 1230, ZS = 2.6; // towel phone centre, push-in scale
  const ZX = 540 - ZS * PX, ZY = 940 - ZS * PY;

  /* ---- 0. hook on frame 0: relaxed Kenan, the phone buzzes on the towel ---- */
  {
    const lines = Z.hook.lines; let k = 0;
    $("#hook-bx").innerHTML = lines.map((ln) => `<div class="ln">${ln.split(" ").map((w) => `<span class="w" id="hw${k++}">${w}</span>`).join(" ")}</div>`).join("");
    const wl = []; lines.forEach((ln) => ln.split(" ").forEach((w) => wl.push(w)));
    let cursor = 0;
    const ln0 = T.lines.v01.text;
    wl.forEach((w, i) => { const j = ln0.indexOf(w, cursor); const t = j < 0 ? 0 : T.lines.v01.times[j]; cursor = Math.max(cursor, j + 1); if (i < 2) tl.set(`#hw${i}`, { opacity: 1 }, 0); else fadeIn(`#hw${i}`, Math.max(0.2, t - 0.05), 0.25, 14); });
    [[1, 3], [2, 6]].forEach(([li, wi]) => { $("#hook-bx").children[li].style.display = "none"; at($("#hook-bx").children[li], { display: "block" }, Math.max(0.2, T.lines.v01.times[T.lines.v01.text.indexOf(wl[wi])] - 0.06)); });
    tl.to("#hookbox", { opacity: 0, duration: 0.15, ease: "power1.out" }, c.stress - 0.2);
    // the call on the towel phone; buzz = the phone shakes + vibration arcs
    c.buzz.forEach((t, i) => {
      bake("#rphone", t, t + 0.4, (tt) => { const q = tt - t, d = Math.exp(-q * 5); return { x: Math.sin(q * 130) * 5 * d, rotation: 8 + Math.sin(q * 110) * 2.2 * d }; }, 30);
      tl.fromTo("#r-vib", { opacity: 0 }, { opacity: 1, duration: 0.1, yoyo: true, repeat: 1, ease: "power1.out", immediateRender: false }, t);
    });
    // life: umbrella sways, sea moves, clouds drift, chest breathes (finite loops)
    loop(".wv", [{ x: -14 }, { x: 14 }], 1.8, 0, TOTAL);
    loop(".wv2", [{ x: -26 }, { x: 26 }], 3.4, 0, TOTAL);
    loop(".cl", [{ x: -20 }, { x: 40 }], 6, 0, TOTAL);
    loop(".cl2", [{ x: 30 }, { x: -30 }], 5, 0, TOTAL);
    loop(".umb", [{ rotation: -0.8 }, { rotation: 0.8 }], 2.4, 0, TOTAL);
    loop("#kr-chest", [{ y: 0 }, { y: 4 }], 1.5, 0, c.stress);
    loop("#kr-hg", [{ rotation: -0.8, svgOrigin: "200 1060" }, { rotation: 0.9, svgOrigin: "200 1060" }], 1.5, 0, c.stress);
    tl.set("#L-lock", { opacity: 1 }, c.stress); tl.set("#L-call", { opacity: 0 }, c.stress);
    // the call screen: accept button breathes
  }

  /* ---- 1. the pile-up: cut to stressed Kenan; each client voice pops a call / message ---- */
  {
    show("#S", c.stress);
    tl.fromTo("#S", { scale: 1.07 }, { scale: 1, duration: 0.35, ease: "power3.out", immediateRender: false }, c.stress);
    at("#R", { autoAlpha: 0 }, c.stress + 0.05);
    c.qs.forEach((t, i) => {
      const el = `#bb${i}`;
      tl.fromTo(el, { opacity: 0, scale: 0.55, y: 40 }, { opacity: 1, scale: 1, y: 0, duration: 0.38, ease: "back.out(1.6)", immediateRender: false }, t);
      tl.fromTo(el, { rotation: -1.4 }, { rotation: 1.4, duration: 0.5 + 0.05 * i, repeat: 9, yoyo: true, ease: "sine.inOut", immediateRender: false }, t + 0.4);
    });
    // Kenan: talking mouth, head jitter, sweat
    tl.fromTo("#ks-mo", { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: false }, c.stress);
    tl.fromTo("#ks-mo", { scaleY: 0.2 }, { scaleY: 1, duration: 0.16, repeat: Math.floor((c.splitIn - c.stress) / 0.16) - 1, yoyo: true, ease: "sine.inOut", immediateRender: false }, c.stress);
    tl.fromTo("#ks-hg", { rotation: -2.2 }, { rotation: 2.2, duration: 0.22, repeat: Math.floor((c.splitIn - c.stress) / 0.22) - 1, yoyo: true, ease: "sine.inOut", immediateRender: false }, c.stress);
    tl.fromTo("#ks-sweat", { y: 0, opacity: 1 }, { y: 18, opacity: 0.35, duration: 0.7, repeat: 9, yoyo: true, ease: "sine.inOut", immediateRender: false }, c.stress);
    // the day passes: sunset
    const D = c.sunsetD;
    tl.to("#s-ssk", { opacity: 1, duration: D, ease: "sine.inOut" }, c.sunset);
    tl.to("#s-seaS", { opacity: 1, duration: D, ease: "sine.inOut" }, c.sunset);
    tl.to("#s-sunD", { opacity: 0, duration: D * 0.6, ease: "sine.inOut" }, c.sunset);
    tl.to("#s-sunS", { opacity: 1, duration: D, ease: "sine.inOut" }, c.sunset);
    tl.to("#s-warm", { opacity: 0.2, duration: D, ease: "sine.inOut" }, c.sunset);
  }

  /* ---- 2. the whip to the split frame: R on top (relaxed + Chairo pushes), S below (stressed) ---- */
  {
    const t0 = c.splitIn, d = c.splitD, ez = "power3.inOut";
    tl.set("#R", { y: -960, clipPath: "inset(0px 0px 960px 0px)", autoAlpha: 1 }, t0);
    tl.set("#Rs", { y: -480 }, t0);
    tl.set("#kr-chest", { y: 0 }, t0);
    tl.to("#R", { y: 0, duration: d, ease: ez }, t0);
    tl.to("#S", { y: 960, clipPath: "inset(0px 0px 960px 0px)", duration: d, ease: ez }, t0);
    tl.to("#Ss", { y: -480, duration: d, ease: ez }, t0);
    tl.fromTo("#seam", { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, t0 + d - 0.1);
    // the pushes stack by themselves (floats above the towel phone, the same cards sit on its lock screen)
    c.pushA.forEach((t, i) => {
      tl.fromTo(`#ff${i}`, { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, t);
      if (i) tl.to("#ff0", { y: 90, duration: 0.4, ease: "power3.out" }, t);
      tl.fromTo(`#nf${i}`, { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, t);
      if (i) tl.to("#nf0", { y: 92, duration: 0.4, ease: "power3.out" }, t);
    });
    tl.fromTo("#rphone", { rotation: 8 }, { rotation: 8, duration: 0 , immediateRender: false}, t0);
    // stressed Kenan keeps going in the bottom half
    // grow: the top half takes the frame and pushes into the phone
    const g = c.grow, gd = c.growD;
    tl.to("#R", { clipPath: "inset(0px 0px 0px 0px)", duration: gd, ease: "power2.inOut" }, g);
    tl.to("#Rs", { y: ZY, x: ZX, scale: ZS, duration: gd, ease: "power2.inOut" }, g);
    tl.to("#rphone", { rotation: 0, duration: gd, ease: "power2.inOut" }, g);
    tl.to("#S", { y: 1920, duration: gd, ease: "power2.inOut" }, g);
    tl.to("#seam", { opacity: 0, duration: 0.2 }, g);
    tl.to(".ff", { opacity: 0, duration: 0.25, ease: "power1.out" }, g);
    // phone pushes v04: one "Novi termin" per sentence (older cards slide down)
    c.pushes.forEach((t, k) => {
      const i = k + 2;
      tl.fromTo(`#nf${i}`, { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.42, ease: "power3.out", immediateRender: false }, t);
      for (let j = 0; j < i; j++) tl.to(`#nf${j}`, { y: `+=92`, duration: 0.42, ease: "power3.out" }, t);
      tl.fromTo("#rphone", { scale: ZS * 0.385 * 0 + 0.385 }, { scale: 0.385, duration: 0, immediateRender: false }, t);
    });
    // after each push the phone gives a tiny buzz
    c.pushes.forEach((t) => bake("#rphone", t, t + 0.3, (tt) => { const q = tt - t, dd = Math.exp(-q * 7); return { x: Math.sin(q * 120) * 3 * dd }; }, 30));
  }

  /* ---- 3. montage: clients go on with their lives (three strips), Kenan sleeps ---- */
  {
    show("#M", c.strips[0] - 0.02);
    ["#m0", "#m1", "#m2"].forEach((s, i) => {
      tl.fromTo(s, { x: 1080 }, { x: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, c.strips[i]);
      const t = c.ticks[i];
      tl.fromTo(`#zk${i}`, { opacity: 0, scale: 0.6, y: 24 }, { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "back.out(1.5)", immediateRender: false }, t);
      const id = ["mz", "ad", "dn"][i];
      tl.fromTo(`#${id}-bob`, { y: 0 }, { y: 7, duration: 0.5, repeat: 5, yoyo: true, ease: "sine.inOut", immediateRender: false }, c.strips[i]);
      tl.fromTo(`#${id}-ph`, { y: 0 }, { y: -6, duration: 0.5, repeat: 5, yoyo: true, ease: "sine.inOut", immediateRender: false }, c.strips[i] + 0.1);
      tl.fromTo(`.${id}-iris`, { x: -5 }, { x: 4, duration: 0.3, repeat: 7, yoyo: true, ease: "sine.inOut", immediateRender: false }, c.strips[i]);
    });
    // back to the beach, wide: the montage wipes up, Kenan is asleep and the phone buzzes unanswered
    at("#Rs", { x: 0, y: 0, scale: 1 }, c.sleep - 0.05);
    at("#R", { y: 0, clipPath: "inset(0px 0px 0px 0px)" }, c.sleep - 0.05);
    at("#rphone", { rotation: 8 }, c.sleep - 0.05);
    tl.set("#Rs", { transformOrigin: "0 0" }, c.sleep - 0.05);
    tl.to("#M", { clipPath: "inset(0px 0px 1920px 0px)", duration: 0.42, ease: "power3.inOut" }, c.sleep);
    at("#M", { autoAlpha: 0 }, c.sleep + 0.45);
    tl.fromTo("#Rs", { scale: 1.0, x: 0, y: 0 }, { scale: 1.1, x: 540 * (1 - 1.1), y: 1150 * (1 - 1.1), duration: 5, ease: "sine.inOut", immediateRender: false }, c.sleep);
    tl.fromTo("#kr-hat", { opacity: 0, y: -160, rotation: -10 }, { opacity: 1, y: 0, rotation: 0, duration: 0.5, ease: "power3.in", immediateRender: false }, c.hat);
    tl.to("#kr-gl", { opacity: 0, duration: 0.05 }, c.hat + 0.46);
    tl.fromTo("#r-zzz", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", immediateRender: false }, c.hat + 0.45);
    tl.to("#r-zzz", { y: -26, duration: 1.4, ease: "sine.inOut" }, c.hat + 0.7);
    // the phone keeps lighting up on the towel (unanswered): soft buzz twice
    [c.hat + 0.35, c.hat + 1.15].forEach((t) => {
      bake("#rphone", t, t + 0.35, (tt) => { const q = tt - t, d = Math.exp(-q * 6); return { x: Math.sin(q * 120) * 4 * d, rotation: 8 + Math.sin(q * 100) * 2 * d }; }, 30);
      tl.fromTo("#r-vib", { opacity: 0 }, { opacity: 1, duration: 0.1, yoyo: true, repeat: 1, immediateRender: false }, t);
    });
  }

  /* ---- 4. the shop: Kenan walks in, tanned ---- */
  {
    wipeIn("#SH", c.shop - 0.05, 0.4, "r");
    at("#R", { autoAlpha: 0 }, c.shop + 0.5);
    tl.fromTo("#kn-g", { x: -520 }, { x: 0, duration: 1.1, ease: "power2.out", immediateRender: false }, c.shop);
    bake("#kn-g", c.shop, c.shop + 1.0, (tt) => { const q = (tt - c.shop) / 1.0; return { y: -Math.abs(Math.sin(q * Math.PI * 4.5)) * 12 * (1 - q * 0.6), rotation: Math.sin(q * Math.PI * 4.5) * 1.2 * (1 - q), svgOrigin: "560 1400" }; }, 30);
    tl.fromTo("#kn-head", { rotation: 0 }, { rotation: -4, svgOrigin: "560 720", duration: 0.6, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, c.shop + 1.0);
  }

  /* ---- 5. Raspored: the week is full ---- */
  {
    wipeIn("#RP", c.rasp, 0.4, "b");
    at("#SH", { autoAlpha: 0 }, c.rasp + 0.5);
    tl.fromTo("#rpwrap", { y: 40 }, { y: 0, duration: 0.7, ease: "power3.out", immediateRender: false }, c.rasp);
    for (let i = 0; i < 8; i++) {
      tl.fromTo(`#rr${i}`, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, c.rasp + 0.3 + i * 0.05);
      const el = $(`#rr${i}`).querySelector("div[style*='flex:1']"); if (!el) continue;
      const w = document.createElement("span"); w.className = "wave"; el.style.isolation = "isolate"; el.appendChild(w);
      const W = el.offsetWidth || 300;
      tl.fromTo(w, { opacity: 0, x: -140 }, { opacity: 1, duration: 0.12, immediateRender: false }, c.stripe + i * 0.07);
      tl.to(w, { x: W, duration: 0.55, ease: "sine.inOut" }, c.stripe + i * 0.07);
      tl.to(w, { opacity: 0, duration: 0.15 }, c.stripe + i * 0.07 + 0.45);
    }
    const names = ["Ponedjeljak, 19.", "Utorak, 20.", "Srijeda, 21.", "Četvrtak, 22.", "Petak, 23.", "Subota, 24."];
    c.days.forEach((t, i) => {
      const prev = `#chip${i}`, cur = `#chip${i + 1}`;
      tl.set(prev, { backgroundColor: "rgba(255,255,255,.08)", color: "#F2EFE6" }, t);
      tl.set(cur, { backgroundColor: "#F2EFE6", color: "#141414" }, t);
      tl.fromTo(cur, { scale: 0.92 }, { scale: 1, duration: 0.25, ease: "power3.out", immediateRender: false }, t);
      tl.call(() => { $("#dz-date").textContent = `${names[i + 1]} oktobar`; }, null, t);
    });
    tl.set("#chip0", { backgroundColor: "#F2EFE6", color: "#141414" }, 0);
    tl.set("#chip2", { backgroundColor: "rgba(255,255,255,.08)", color: "#F2EFE6" }, 0);
  }

  /* ---- 6. dark ground, CTA, brand close (copied from poziv/) ---- */
  tl.fromTo("#dark", { opacity: 0 }, { opacity: 1, duration: c.free - c.cta - 0.05, ease: "power1.inOut", immediateRender: false }, c.cta);
  {
    const E = Z.endCard;
    show("#brand", c.brand);
    $("#e-word").textContent = E.word; $("#e-l0").textContent = E.lines[0]; $("#e-l1").textContent = E.lines[1]; $("#e-url").textContent = E.url;
    const strokes = [...document.querySelectorAll("#e-logo path")];
    const lens = strokes.map((p) => p.getTotalLength()), maxLen = Math.max(...lens);
    const t0 = c.logoDraw, span = E.drawDuration - E.drawStagger * (strokes.length - 1);
    const ease = gsap.parseEase("power3.inOut");
    strokes.forEach((p, i) => {
      const d = span * (0.55 + 0.45 * lens[i] / maxLen), ts = t0 + i * E.drawStagger;
      let u = 0; while (u < 1 && lens[i] * ease(u) < 60) u += 0.005;
      gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 50}`, strokeDashoffset: lens[i], opacity: 0 });
      tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.07, ease: "none", immediateRender: false }, ts + u * d);
      tl.to(p, { strokeDashoffset: 0, duration: d, ease: "power3.inOut" }, ts);
    });
    tl.fromTo("#e-logo", { scale: 0.86, y: 14 }, { scale: 1, y: 0, duration: E.drawDuration + 0.35, ease: "expo.out", immediateRender: false }, t0);
    fadeIn("#e-word", c.endWord, 0.45, 28); fadeIn("#e-l0", c.endLines, 0.45, 28); fadeIn("#e-l1", c.endLine2, 0.45, 28); fadeIn("#e-url", c.endUrl, 0.45, 20);
  }
  {
    const S = {
      chair: (size, color, sw) => chairSvg(size, color, sw),
      av: (l, col, s) => `<span class="av" style="width:${s}px;height:${s}px;background:${col};font-size:${Math.round(s * 0.42)}px">${l}</span>`,
    };
    show("#cta", c.cta + 0.1);
    gsap.set("#k-free", { transformPerspective: 1200, transformOrigin: "50% 100%" });
    tl.fromTo("#k-free", { opacity: 0, rotationX: -80, scale: 0.7 }, { opacity: 1, rotationX: 0, scale: 1, duration: 0.6, ease: "back.out(1.6)", immediateRender: false }, c.free);
    $("#pill-av").innerHTML = S.chair(46, "#141414", 52);
    $("#pill-go").innerHTML = `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
    $("#pill-tx").innerHTML = "FRIZER".split("").map((ch, i) => `<span id="pk${i}" style="display:none">${ch}</span>`).join("");
    tl.fromTo("#pill", { opacity: 0, y: 80, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.5)", immediateRender: false }, c.pill);
    tl.fromTo("#pill-car", { opacity: 1 }, { opacity: 0, duration: 0.28, yoyo: true, repeat: 3, ease: "steps(1)", immediateRender: false }, c.pill + 0.2);
    at("#pill-ph", { opacity: 0 }, c.keys[0]);
    c.keys.forEach((t, i) => { at(`#pk${i}`, { display: "inline-block" }, t); tl.fromTo(`#pk${i}`, { y: 8 }, { y: 0, duration: 0.12, ease: "power2.out", immediateRender: false }, t); });
    tl.fromTo("#pill-go", { scale: 1 }, { scale: 0.86, duration: 0.08, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, c.post - 0.05);
    tl.to("#pill", { y: -260, scale: 0.8, duration: 0.45, ease: "power3.in" }, c.post + 0.05);
    tl.to("#pill", { opacity: 0, duration: 0.3, ease: "none" }, c.final - 0.3);
    tl.to("#k-free", { y: -70, opacity: 0, duration: 0.3, ease: "power2.in" }, c.post - 0.05);
    {
      const N = 16; let h = "";
      for (let k = N; k >= 0; k--) { const p = k / N, col = k ? `rgb(${Math.round(lerp(220, 92, p))},${Math.round(lerp(168, 58, p))},${Math.round(lerp(78, 24, p))})` : "#F2EFE6"; h += `<div class="L" style="color:${col};transform:translateZ(${-k * 3}px)">FRIZER</div>`; }
      $("#big").innerHTML = h;
      gsap.set("#bigw", { opacity: 0 });
      tl.fromTo("#bigw", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power2.out", immediateRender: false }, c.final);
      tl.fromTo("#big", { rotationX: -75, scale: 0.6 }, { rotationX: 0, scale: 1, duration: 0.65, ease: "back.out(1.5)", immediateRender: false }, c.final);
      bake("#big", c.final + 0.65, c.brand + 0.5, (t) => ({ rotationY: 13 * Math.sin((t - c.final - 0.65) * 2.1), rotationX: 5 * Math.sin((t - c.final) * 1.3) }), 30);
      [["#k-nap", c.final + 0.05], ["#k-kom", c.final + 0.18], ["#k-chip", c.chip]].forEach(([q, t]) => tl.fromTo(q, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, t));
      tl.fromTo("#k-chip span", { scale: 1 }, { scale: 1.06, duration: 0.45, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, c.chip + 0.15);
      tl.to(["#big", "#k-nap", "#k-kom", "#k-chip"], { y: -110, duration: 0.45, ease: "power3.in" }, c.brand - 0.05);
      tl.to(["#bigw", "#k-nap", "#k-kom", "#k-chip"], { opacity: 0, duration: 0.45, ease: "power1.out" }, c.brand - 0.05);
      tl.to("#stream", { opacity: 0, duration: 0.4, ease: "power1.out" }, c.brand - 0.05);
    }
    {
      const NAMES = ["Brko Barber", "salon.ena", "Studio Amar", "barber_mirza", "salon.lejla", "Kod Sende", "fade.house", "Damir Barber", "salon_hana", "frizer.edo", "barbershop.tz", "Beauty Ajla", "kenan.cuts", "Salon Lana"];
      const COLS = ["#E8C46A", "#9FC2B8", "#E39A6E", "#B9A8D6", "#8FB3E0", "#F2EFE6", "#C89B6D"];
      const WORDS = ["FRIZER", "FRIZER", "FRIZER!", "frizer", "FRIZER"];
      let h = "";
      NAMES.forEach((n, i) => { h += `<div class="cm" id="cm${i}" data-layout-ignore>${S.av(n[0].toUpperCase(), COLS[i % COLS.length], 58)}<div><div class="n">${n}</div><div class="w">${WORDS[i % WORDS.length]}</div></div></div>`; });
      $("#stream").innerHTML = h;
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

  /* ---- subtitles: dark box. Over the beach scenes they sit in the sky (y 330); on the seam while split ---- */
  {
    const host = $("#caps");
    T.caps.forEach(([a0, b, text, id], i) => {
      const w = document.createElement("div");
      w.className = "capw"; w.id = `cap${i}`;
      w.innerHTML = `<div class="cap">${text}</div>`;
      host.appendChild(w);
      if (id === "v02") { w.style.top = `${330 - 1070}px`; w.setAttribute("data-layout-allow-overflow", ""); }
      if (id === "v03") { w.style.top = `${250 - 1070 - w.offsetHeight / 2}px`; w.setAttribute("data-layout-allow-overflow", ""); }
      let a = a0; if (id === "v03") a = Math.max(a, c.cap03);
      tl.fromTo(w, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12, ease: "power1.out", immediateRender: false }, a);
      tl.to(w, { autoAlpha: 0, duration: 0.12, ease: "power1.in" }, Math.max(a + 0.2, b - 0.12));
    });
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
