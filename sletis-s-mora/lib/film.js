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
    // v4: two layers: the beach (r-svg), then the towel spread on the sand (#rtw, DOM, 3D-tilted with the phone's plane),
    // then the umbrella, lounger and Kenan (r-svg2) standing ON the towel, then the flat phone lying on the towel by the lounger's foot end
    $("#r-svg").innerHTML = beach("r", 340);
    // v7: everything but the umbrella lives in #r-fig, so the hook swap can fade the character out while the beach stays solid
    let s = umbrella("r", 340) + `<g id="r-fig"><ellipse cx="420" cy="1335" rx="360" ry="34" fill="#3C140A" opacity=".1"/>`;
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
    // v5 sleeping hat (owner: "the hat is glitching through the guy's head"; v4 faded in semi-transparent while it slid down, then sat as a thin disc
    // across the middle of the face with the hair sticking out above it, so it read as passing THROUGH the head). Now it lives INSIDE the head group
    // (head-local coords: hair top -124, ears ±96, eyes y 4), is opaque before it reaches the head, and is pulled down over the eyes:
    // the crown is wider + taller than the quiff (covers all the hair), the brim covers the eyes, glasses and ears; nose, smile and beard stay visible.
    const hat = `<g id="kr-hat" opacity="0"><g id="kr-hat-i"><ellipse cx="0" cy="8" rx="164" ry="32" fill="#E2C47E"/><ellipse cx="0" cy="2" rx="160" ry="28" fill="#EDD496"/>
      <path d="M-96 6 C-100 -178 100 -178 96 6 Z" fill="#F0DA9C"/><path d="M-60 -20 C-58 -110 -20 -128 0 -130" stroke="#fff" stroke-opacity=".28" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M-97 -8 Q0 14 97 -8 L96 -34 Q0 -12 -95 -34 Z" fill="#D8483F"/><path d="M-60 14 Q0 22 60 14" stroke="#000" stroke-opacity=".08" stroke-width="6" fill="none" stroke-linecap="round"/></g></g>`;
    s += `<g id="kr-hg">${faceX(Object.assign({ id: "kr", cx: 168, cy: 972, s: 0.98, mouth: "smile", neck: 120 }, KEN), glasses + hat)}</g>`;
    // vibration arcs around the phone
    s += `<g id="r-vib" opacity="0" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"><path d="M780 1226 q-12 24 0 48 M760 1214 q-22 36 0 72 M940 1226 q12 24 0 48 M960 1214 q22 36 0 72"/></g>`;
    s += `<g id="r-zzz" opacity="0" fill="#fff" stroke="#141414" stroke-opacity=".35" stroke-width="3" font-family="Plus Jakarta Sans" font-weight="800"><text x="236" y="900" font-size="64">z</text><text x="290" y="840" font-size="50">z</text><text x="330" y="790" font-size="38">z</text></g>`;
    $("#r-svg2").innerHTML = s + `</g>`;
  }

  /* ---------- S: the stressed side ---------- */
  {
    let s = beach("s", 340) + umbrella("s", 340);   // v6: same umbrella spot as R, so the dissolve R → S keeps the same beach
    s += `<rect id="s-warm" width="1080" height="1920" fill="#FF8A3D" opacity="0"/><g id="s-fig">`;   // v7: the character layer (swapped in on the hook)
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
    // v3: the talking mouth sits ON the frown (local head coords) and only opens/closes with scaleY about its own centre (0, 68);
    // it lives inside the head group, so it moves as one with the head (v2 bug: svgOrigin was in scene coords → the mouth jumped to the chest)
    const talk = `<ellipse id="ks-mo" cx="0" cy="68" rx="13" ry="8" fill="#5A2A22" opacity="0"/>`;
    const face = faceX(Object.assign({ id: "ks", cx, cy: hy, s: 1.15, mouth: "frown", neck: 120 }, KEN), talk);
    // v2 hands. RIGHT hand (viewer's left) holds the phone at the right ear: palm on the cheek side, the four fingers curl round the
    // phone's back toward the face (tips point right, index on top, pinky shortest), forearm down-left to the elbow.
    // LEFT hand (viewer's right) on the forehead: palm at the right temple, fingers point across the forehead (to his right), thumb down the temple.
    const fing = (x1, y1, x2, y2, w) => capsule(x1, y1, x2, y2, w, sl) + capsule(x1 + (x2 - x1) * 0.62, y1 + (y2 - y1) * 0.62, x2, y2, w * 0.5, "#fff", 'stroke-opacity=".12"');
    const phoneEar = `<g id="ks-ph"><path d="M352 1046 C350 1000 372 968 404 962 L452 966 C470 982 468 1030 448 1046 L410 1072 C384 1084 356 1074 352 1046 Z" fill="${sd}"/>
      <rect x="404" y="858" width="54" height="192" rx="17" fill="#202022" transform="rotate(6 430 954)"/><rect x="409" y="864" width="9" height="174" rx="4" fill="#fff" opacity=".12" transform="rotate(6 430 954)"/>
      ${fing(392, 902, 452, 900, 27)}${fing(388, 930, 458, 930, 28)}${fing(388, 958, 456, 960, 27)}${fing(392, 984, 446, 988, 24)}
      <path d="M404 914 v-10 M402 944 v-10 M402 972 v-10" stroke="#000" stroke-opacity=".14" stroke-width="3" stroke-linecap="round"/></g>`;
    const handFh = `<g id="ks-fh"><path d="M640 834 C690 834 704 896 690 944 C676 970 640 964 626 936 L618 862 C620 846 628 836 640 834 Z" fill="${sd}"/>
      ${fing(640, 846, 548, 840, 23)}${fing(642, 868, 540, 866, 24)}${fing(642, 890, 546, 892, 23)}${fing(640, 910, 566, 914, 20)}
      ${capsule(650, 912, 632, 962, 26, sl)}</g>`;
    s += `<g id="ks-hg">${face}${phoneEar}${handFh}</g></g>`;
    $("#s-svg").innerHTML = s;
    gsap.set("#ks-hg", { svgOrigin: "540 1060" });
    gsap.set("#ks-mo", { svgOrigin: "0 68", scaleY: 0.3 });
  }

  /* ---------- the towel phone: lock screen with Novi termin pushes (+ a generic incoming call for the hook) ---------- */
  const st = document.createElement("style"); st.textContent = DZ.css; document.head.appendChild(st);
  const CHAIR = [...document.querySelectorAll("#e-logo path")].map((p) => p.getAttribute("d"));
  const chairSvg = (size, color, sw) => `<svg width="${size}" height="${size * 0.893}" viewBox="232 262 560 500" fill="none" stroke="${color}" stroke-width="${sw || 45}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CHAIR.map((d) => `<path d="${d}"/>`).join("")}</svg>`;
  // v4 (owner, round 3: "a real bad image pasted onto the canvas"): the towel phone is drawn in the flat illustrated style:
  // one dark body + a lighter rim tone + one soft highlight strip (like stressed Kenan's phone), a flat island; no titanium, bevel, glare or drop shadow.
  $("#rph-host").innerHTML = `<div class="fbody"></div>`;
  const ph = IPhone.create($("#rph-host"), { id: "ph", time: "15:20", battery: 64, bare: true, glare: false });
  ph.root.style.left = "0"; ph.root.style.top = "0"; ph.root.style.margin = "0";
  ph.screen.insertAdjacentHTML("beforeend", `<div class="fisl"></div>`);
  const PUSH = Z.pushes;
  {
    const cards = PUSH.map(([n, b], i) => `<div class="nf" id="nf${i}"><span class="ic">${chairSvg(30, "#F2EFE6", 52)}</span><div style="flex:1;min-width:0"><div class="tt">${Z.push.title}</div><div class="bd">${n}: ${b}</div></div></div>`).join("");
    const lock = `<div class="lay" id="L-lock" style="opacity:0"><div class="ph" style="background:#0b0b0b;color:#F2EFE6;font-family:Inter,system-ui,sans-serif"><div style="position:absolute;inset:0;background:radial-gradient(70% 40% at 50% 0%,#2a2a2e,transparent 70%),linear-gradient(180deg,#141414,#0b0b0b)"></div>
      <div style="position:absolute;left:0;right:0;top:92px;text-align:center;font-size:20px;font-weight:600;opacity:.8">petak, 23. oktobar</div>
      <div style="position:absolute;left:0;right:0;top:112px;text-align:center;font-size:92px;font-weight:700;letter-spacing:-2px;color:rgba(242,239,230,.92);font-feature-settings:'tnum'">15:20</div>${cards}<div class="hi" style="background:#F2EFE6"></div></div></div>`;
    const call = `<div class="lay" id="L-call"><div class="ph" style="background:#1C1C1E;color:#fff;font-family:-apple-system,Inter,system-ui,sans-serif"><div style="position:absolute;inset:0;background:linear-gradient(180deg,#3A3A3C,#1C1C1E)"></div>
      <div style="position:absolute;left:0;right:0;top:210px;text-align:center"><div style="width:130px;height:130px;border-radius:50%;background:#8E8E93;margin:0 auto 22px;display:flex;align-items:center;justify-content:center;font-size:62px;font-weight:600">M</div><div style="font-size:44px;font-weight:600">Mirza</div></div>
      <div style="position:absolute;left:46px;right:46px;bottom:150px;display:flex;justify-content:space-between"><span style="width:84px;height:84px;border-radius:50%;background:#FF3B30"></span><span style="width:84px;height:84px;border-radius:50%;background:#34C759"></span></div></div></div>`;
    const off = `<div class="lay" id="L-off" style="z-index:60;background:#030303"></div>`;
    ph.content.innerHTML = call + lock + off;
    $("#rfloat").innerHTML = [0, 1].map((i) => `<div class="ff" id="ff${i}"><span class="ic">${chairSvg(30, "#F2EFE6", 52)}</span><div style="flex:1;min-width:0"><div class="tt">${Z.push.title}</div><div class="bd">${PUSH[i][0]}: ${PUSH[i][1]}</div></div></div>`).join("");
  }
  // v2: the phone LIES FLAT on the towel. Towel, shadow and phone each tilt back (rotationX) around the same point;
  // the yaw (turn on the towel) lives on an inner element so it happens in the towel's plane.
  // v4: smaller (a phone next to a man, not a slab), a flatter ground (tilt 63°, like the scene's low eye line), gentler perspective;
  // the towel is big and lies under the lounger (it reaches left under the umbrella + lounger and a bit past the phone on the right)
  // v5 (owner, round 4: "phone on towel still looks stretched … make it smaller or something simpler"): the phone is NO LONGER in the 3D tilt.
  // It is a plain flat 2D phone (correct 390:844 proportions, never skewed or squashed), smaller (PH 0.3 → 0.14: ~125 x 60 px, about the width of
  // Kenan's head), lying ACROSS the towel (YAW −78°, landscape), the flat-illustration way of drawing a phone lying down. Only the towel and the
  // screen glow lie in the tilted ground plane. v6: for the close-up the phone itself lifts, turns upright and grows (no camera roll; see 2.).
  const TILT = 63, YAW = -78, TYAW = -4, PERSP = 4200, TW = 0.3, PH = 0.14;
  gsap.set("#rtw", { scale: TW }); gsap.set("#rphone", { scale: PH });
  gsap.set("#rtowel", { transformPerspective: PERSP, rotationX: TILT });
  gsap.set("#rpshadow", { transformPerspective: PERSP * TW / PH, rotationX: TILT });   // the glow's ground plane = the towel's (same perspective in R px)
  gsap.set("#rptilt", { rotationX: 0 });
  { const u0 = -775 / TW, u1 = 175 / TW, v0 = -270 / TW, v1 = 310 / TW;   // towel rectangle in the towel plane (R px / TW), phone at (0, 0)
    gsap.set("#towel", { left: u0, top: v0, width: u1 - u0, height: v1 - v0, rotation: TYAW, transformOrigin: `${-u0}px ${-v0}px` }); }
  gsap.set("#rph-host", { rotation: YAW }); gsap.set(["#rpsh", "#rpglow"], { rotation: YAW }); gsap.set("#rpsh", { x: 0, y: 46 });
  PUSH.forEach((_, i) => gsap.set(`#nf${i}`, { y: 0 }));

  /* ---------- the stress bubbles (calls + messages), around Kenan ---------- */
  const BPOS = [[120, 300], [470, 440], [120, 590], [470, 1270], [120, 1390]]; // v2: clear of the subtitle band (≈1080–1230); v6: in from the edges for the 1.1 push
  {
    const phoneSvg = (rot, col) => `<svg width="34" height="34" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path ${rot ? 'transform="rotate(135 12 12)"' : ""} d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>`;
    $("#s-bub").innerHTML = Z.bubbles.map((b, i) => {
      const [x, y] = BPOS[i];
      if (b[0] === "call") return `<div class="bub call" id="bb${i}" style="left:${x}px;top:${y}px"><span class="av">${b[1][0]}</span><span class="nm">${b[1]}</span><span class="bt" style="background:#FF3B30">${phoneSvg(true)}</span><span class="bt" style="background:#34C759">${phoneSvg(false)}</span></div>`;
      return `<div class="bub msg" id="bb${i}" style="left:${x}px;top:${y}px"><div class="who">${b[1]}</div><div class="tx">${b[2]}</div></div>`;
    }).join("");
  }

  /* ---------- M (v4, owner mockup source/photo-143.jpg): a VERTICAL 3-PANEL SPLIT. Three 1080x640 scenes stacked one under the other:
     top Mirza at the café table, middle Adnan standing on the bus (left hand on the yellow pole), bottom Dino on the couch at home.
     Each holds his phone in ONE hand, screen toward himself, back of the phone toward us: his RIGHT hand (viewer's left) cups the
     phone's edge on our left (heel of the palm + thenar), the four fingers lie across the back with the tips at our right edge
     (index on top, pinky lowest + shortest), the wrist + forearm go down and in toward the body. The thumb is on the screen (hidden).
     A dark "Zakazano" card pops next to each client when his booking is confirmed. ---------- */
  const MP = 640;   // panel height
  function mBody(id, o, x, hy, hs) {
    let s = `<path d="M${x - 190} ${MP + 40} C${x - 196} ${hy + 250} ${x - 120} ${hy + 160} ${x} ${hy + 150} C${x + 120} ${hy + 160} ${x + 196} ${hy + 250} ${x + 190} ${MP + 40} Z" fill="${o.shirt}"/>`;
    s += `<path d="M${x + 120} ${hy + 180} C${x + 170} ${hy + 240} ${x + 186} ${hy + 330} ${x + 186} ${MP + 40} L${x + 190} ${MP + 40} C${x + 196} ${hy + 250} ${x + 150} ${hy + 175} ${x + 120} ${hy + 165} Z" fill="#000" opacity=".1"/>`;
    s += People.face(Object.assign({ id, cx: x, cy: hy, s: hs, mouth: "smile", neck: 132 }, o));
    s += `<path d="M${x - 46} ${hy + 152} Q${x} ${hy + 176} ${x + 46} ${hy + 152}" stroke="#000" stroke-opacity=".14" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    return s;
  }
  // phone (back toward us) + the right hand holding it. px/py = phone top-left; 124x244; elbow = where the forearm comes from
  function mPhone(i, o, px, py, elbow) {
    const [sl, sd] = o.skin, W = 124, H = 244;
    const wx = px - 4, wy = py + H - 40;   // the wrist, below the heel of the palm on our left
    let s = `<g id="mh${i}">`;
    s += capsule(elbow[0], elbow[1], wx - 6, wy + 34, 76, o.shirt) + capsule(elbow[0] + 8, elbow[1], wx + 2, wy + 40, 20, "#000", 'stroke-opacity=".08"');
    s += capsule(wx - 6, wy + 30, wx + 2, wy - 6, 50, sd);                                         // wrist
    s += `<rect x="${px}" y="${py}" width="${W}" height="${H}" rx="24" fill="#26262B"/><rect x="${px + 3}" y="${py + 3}" width="${W - 6}" height="${H - 6}" rx="21" fill="none" stroke="#3A3A41" stroke-width="4"/>
      <rect x="${px + 9}" y="${py + 30}" width="7" height="${H - 90}" rx="3.5" fill="#fff" opacity=".12"/>
      <rect x="${px + 14}" y="${py + 14}" width="46" height="46" rx="14" fill="#34343B"/><circle cx="${px + 28}" cy="${py + 28}" r="8" fill="#141416"/><circle cx="${px + 46}" cy="${py + 46}" r="8" fill="#141416"/><circle cx="${px + 46}" cy="${py + 28}" r="3.5" fill="#5A5A62"/>`;
    s += `<path d="M${px - 30} ${py + 120} C${px - 34} ${py + 92} ${px - 8} ${py + 84} ${px + 12} ${py + 96} L${px + 22} ${py + 214} C${px + 10} ${py + 236} ${px - 24} ${py + 232} ${px - 30} ${py + 200} Z" fill="${sd}"/>`; // heel of the palm + thenar on our-left edge
    const fing = (y, len, w) => capsule(px + 8, y, px + len, y + 2, w, sl) + `<path d="M${px + len - 12} ${y - w / 2 + 6} q8 ${w / 2 - 6} 0 ${w - 12}" stroke="#000" stroke-opacity=".12" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    s += fing(py + 116, W + 4, 28) + fing(py + 146, W + 6, 28) + fing(py + 175, W + 2, 27) + fing(py + 202, W - 12, 24);    // index … pinky, tips at our right edge
    s += `<path d="M${px + 12} ${py + 130} v-12 M${px + 12} ${py + 160} v-12 M${px + 12} ${py + 189} v-12" stroke="#000" stroke-opacity=".14" stroke-width="3" stroke-linecap="round"/>`;
    return s + `</g>`;
  }
  const M_LOOK = [
    { skin: ["#EBC7A8", "#C99B7A"], hair: "crop", hairColor: ["#3A2B22", "#1A120D"], iris: "#3E2C20", beard: true, shirt: "#6F8461" },
    { skin: ["#E3BE9E", "#BF9373"], hair: "quiff", hairColor: ["#6B4A32", "#3A2616"], iris: "#4A3426", beard: false, shirt: "#B25C48" },
    { skin: ["#D9B79A", "#B58D6E"], hair: "curly", hairColor: ["#3B2A20", "#1C130E"], iris: "#3E2C20", beard: false, shirt: "#7C93A8" },
  ];
  const M_ART = [
    // 0 · café: striped warm wall, a window on the city, a pendant lamp; the table in front (his elbow on it), a cup by his left hand
    (o) => { let s = `<rect width="1080" height="${MP}" fill="#E8D4AE"/>`;
      for (let x = 0; x < 1080; x += 120) s += `<rect x="${x}" y="0" width="60" height="${MP}" fill="#fff" opacity=".08"/>`;
      s += `<rect x="650" y="40" width="380" height="430" rx="10" fill="#7A5236"/><rect x="668" y="58" width="344" height="394" fill="#CFE3EA"/><rect x="832" y="58" width="16" height="394" fill="#7A5236"/>
        <path d="M668 452 L668 330 L730 330 L730 452 M748 452 L748 260 L812 260 L812 452 M860 452 L860 300 L930 300 L930 452 M948 452 L948 360 L1012 360 L1012 452" fill="#9DB3A0"/>
        <path d="M700 130 L780 92 M700 196 L812 140" stroke="#fff" stroke-opacity=".5" stroke-width="10" stroke-linecap="round"/>
        <path d="M80 0 V60" stroke="#2A2A2A" stroke-width="5"/><path d="M20 120 C20 80 50 60 80 60 C110 60 140 80 140 120 Z" fill="#141414"/><ellipse cx="80" cy="121" rx="34" ry="10" fill="#FFE7A8"/>`;
      s += mBody("mz", o, 330, 190, 1.2);
      s += `<rect x="0" y="540" width="1080" height="100" fill="#9A6B45"/><rect x="0" y="528" width="1080" height="22" rx="6" fill="#B07D52"/><rect x="0" y="528" width="1080" height="6" fill="#fff" opacity=".18"/>`;
      // his left arm resting on the table, hand by the cup
      s += capsule(486, 400, 500, 540, 70, o.shirt) + capsule(500, 540, 600, 536, 62, o.shirt) + `<ellipse cx="628" cy="534" rx="34" ry="26" fill="${o.skin[1]}"/>`;
      s += `<ellipse cx="760" cy="532" rx="74" ry="14" fill="#F5EEDD"/><path d="M714 470 h92 l-10 58 h-72 Z" fill="#fff"/><path d="M714 470 h92 l-3 12 h-86 Z" fill="#6A4A33"/><path d="M804 482 q34 6 0 32" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>`;
      return s + mPhone(0, o, 248, 300, [196, 580]); },
    // 1 · bus: two windows on the city, hand straps, the yellow pole his left hand holds, the seat backs below
    (o) => { let s = `<rect width="1080" height="${MP}" fill="#C9D4DC"/><rect x="0" y="0" width="1080" height="40" fill="#9FB0BC"/>`;
      s += `<rect x="30" y="70" width="440" height="380" rx="22" fill="#9FC2D3"/><rect x="560" y="70" width="490" height="380" rx="22" fill="#9FC2D3"/>
        <path d="M50 450 L50 330 L130 330 L130 450 M150 450 L150 250 L240 250 L240 450 M260 450 L260 360 L340 360 L340 450 M360 450 L360 290 L450 290 L450 450 M580 450 L580 320 L670 320 L670 450 M760 450 L760 230 L860 230 L860 450 M880 450 L880 340 L970 340 L970 450 M990 450 L990 280 L1040 280 L1040 450" fill="#7C98A8"/>
        <path d="M70 150 L170 110 M600 150 L700 110" stroke="#fff" stroke-opacity=".45" stroke-width="10" stroke-linecap="round"/>
        <rect x="0" y="40" width="1080" height="10" fill="#7E8C96"/>${[860, 990].map((x) => `<path d="M${x} 50 V110" stroke="#3A3F44" stroke-width="5"/><rect x="${x - 20}" y="106" width="40" height="50" rx="18" fill="none" stroke="#3A3F44" stroke-width="8"/>`).join("")}
        <rect x="0" y="500" width="1080" height="140" fill="#4A5560"/><rect x="0" y="500" width="1080" height="10" fill="#fff" opacity=".12"/>
        <rect x="636" y="0" width="28" height="${MP}" fill="#E8B93A"/><rect x="636" y="0" width="8" height="${MP}" fill="#fff" opacity=".3"/>`;
      s += mBody("ad", o, 330, 170, 1.15);
      // his LEFT arm (our right) up to the pole: upper arm out + up, forearm up, the fist wraps the pole (fingers across its front, thumb over the top)
      const [sl, sd] = o.skin;
      s += capsule(470, 360, 560, 250, 70, o.shirt) + capsule(560, 250, 640, 150, 60, o.shirt) + capsule(560, 250, 640, 150, 16, "#000", 'stroke-opacity=".07"');
      s += `<rect x="622" y="96" width="58" height="76" rx="24" fill="${sd}"/>` + [110, 128, 146, 162].map((y, k) => capsule(630, y, 672, y, 17 - (k === 3 ? 2 : 0), sl)).join("") +
        capsule(636, 98, 660, 90, 18, sd) + `<path d="M664 104 v62" stroke="#000" stroke-opacity=".12" stroke-width="3" stroke-linecap="round"/>`;
      return s + mPhone(1, o, 248, 270, [190, 560]); },
    // 2 · home: the couch behind him, a framed picture, a plant on a box, the floor lamp
    (o) => { let s = `<rect width="1080" height="${MP}" fill="#EBDDBD"/>`;
      s += `<rect x="60" y="60" width="240" height="180" rx="8" fill="#7A5236"/><rect x="76" y="76" width="208" height="148" fill="#DCE6D6"/><path d="M76 190 C130 130 170 140 210 168 C238 146 262 140 284 152 L284 224 L76 224 Z" fill="#AFC4A3"/>
        <rect x="770" y="150" width="190" height="200" rx="10" fill="#7A6A4E"/><path d="M865 150 C850 90 820 60 800 40 M865 150 C870 100 890 70 915 50 M865 150 C860 110 860 80 868 40" stroke="#6E8F58" stroke-width="12" fill="none" stroke-linecap="round"/>
        <path d="M0 400 C0 350 40 330 100 330 L980 330 C1040 330 1080 350 1080 400 L1080 ${MP} L0 ${MP} Z" fill="#B86A4B"/><path d="M0 400 C0 350 40 330 100 330 L980 330 C1040 330 1080 350 1080 400" stroke="#fff" stroke-opacity=".12" stroke-width="10" fill="none"/>
        <path d="M640 345 V${MP}" stroke="#000" stroke-opacity=".1" stroke-width="5"/><rect x="0" y="560" width="1080" height="80" fill="#A65D41"/>
        <rect x="830" y="400" width="130" height="120" rx="34" fill="#E9C46A" transform="rotate(8 895 460)"/>`;
      s += mBody("dn", o, 330, 190, 1.2);
      s += capsule(488, 400, 516, MP + 20, 70, o.shirt);
      return s + mPhone(2, o, 248, 300, [196, 600]); },
  ];
  {
    const ckSvg = `<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
    const ZPOS = [[56, 372], [50, 300], [56, 400]];   // [right inset, top] per panel: right-aligned next to the client, clear of his face + phone
    Z.cards.forEach(([name, line], i) => {
      const id = ["mz", "ad", "dn"][i];
      $(`#m${i}`).innerHTML = `<svg width="1080" height="${MP}" viewBox="0 0 1080 ${MP}">${M_ART[i](M_LOOK[i])}</svg>
        <div class="zn" id="zn${i}" style="right:${ZPOS[i][0]}px;top:${ZPOS[i][1]}px"><span class="zi">${ckSvg}</span><div><div class="zt">Zakazano</div><div class="zb">${line}</div></div></div>`;
    });
    $("#mcap .cap").textContent = Z.vo.find((v) => v.id === "v05a").say;
  }

  /* ---------- SH (v2): the shop at poziv's level (arch mirror + counter, barber chair, shelf, poster, lamps, plank floor, open door);
     Kenan walks in through the door TOWARD us with a real walk cycle (legs + arms on their own groups, no sliding figure) ---------- */
  // walker(o): People.standing split into parts so the legs and arms can move. Same drawing as people.js standing().
  function walker(o) {
    const id = o.id, x = o.x, y = o.y, [cl, cd] = o.coat, sh = y + 84;
    const mir = (k, inner) => `<g transform="translate(${x} 0) scale(${k} 1) translate(${-x} 0)">${inner}</g>`;
    const arm = `<path d="M${x - 106} ${sh + 40} C${x - 128} ${sh + 110} ${x - 136} ${sh + 250} ${x - 126} ${sh + 368} L${x - 92} ${sh + 368} C${x - 94} ${sh + 270} ${x - 90} ${sh + 170} ${x - 80} ${sh + 110} Z" fill="url(#${id}-coatG)"/>
      <path d="M${x - 96} ${sh + 120} C${x - 102} ${sh + 220} ${x - 102} ${sh + 300} ${x - 98} ${sh + 366}" fill="none" stroke="#000" stroke-opacity=".14" stroke-width="5"/>
      <rect x="${x - 128}" y="${sh + 350}" width="38" height="22" rx="6" fill="${cd}"/>
      <path d="M${x - 124} ${sh + 370} C${x - 132} ${sh + 400} ${x - 120} ${sh + 428} ${x - 106} ${sh + 426} C${x - 92} ${sh + 424} ${x - 88} ${sh + 398} ${x - 92} ${sh + 370} Z" fill="${o.skin[1]}"/>`;
    const leg = `<path d="M${x - 58} ${sh + 370} L${x - 4} ${sh + 370} L${x - 12} ${sh + 690} L${x - 54} ${sh + 690} Z" fill="${o.pants}"/>
      <path d="M${x - 30} ${sh + 400} L${x - 32} ${sh + 680}" stroke="#000" stroke-opacity=".15" stroke-width="4"/>
      <path d="M${x - 60} ${sh + 686} L${x - 8} ${sh + 686} C${x - 4} ${sh + 702} ${x - 8} ${sh + 716} ${x - 20} ${sh + 716} L${x - 74} ${sh + 716} C${x - 82} ${sh + 716} ${x - 80} ${sh + 698} ${x - 60} ${sh + 686} Z" fill="${o.shoes}"/>
      <rect x="${x - 76}" y="${sh + 710}" width="70" height="7" rx="3" fill="#fff" opacity=".7"/>`;
    const detail = `<path d="M${x} ${sh + 20} L${x} ${sh + 380}" stroke="#000" stroke-opacity=".3" stroke-width="4"/>
      <path d="M${x - 46} ${sh - 2} C${x - 30} ${sh + 22} ${x + 30} ${sh + 22} ${x + 46} ${sh - 2} L${x + 50} ${sh + 16} C${x + 30} ${sh + 40} ${x - 30} ${sh + 40} ${x - 50} ${sh + 16} Z" fill="${cd}"/>
      <rect x="${x - 98}" y="${sh + 356}" width="196" height="30" rx="8" fill="${cd}"/>
      <path d="M${x - 70} ${sh + 200} L${x - 30} ${sh + 200} M${x + 30} ${sh + 200} L${x + 70} ${sh + 200}" stroke="#000" stroke-opacity=".25" stroke-width="4" stroke-linecap="round"/>`;
    // sunglasses pushed up on the hair (back from the sea)
    const shades = `<g transform="translate(0 -70)"><rect x="-50" y="-12" width="42" height="26" rx="12" fill="#141414"/><rect x="8" y="-12" width="42" height="26" rx="12" fill="#141414"/><path d="M-8 -2 Q0 -8 8 -2" stroke="#141414" stroke-width="5" fill="none"/><path d="M-42 -6 l12 -4 M16 -6 l12 -4" stroke="#fff" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/></g>`;
    return `<defs><linearGradient id="${id}-coatG" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stop-color="${cl}"/><stop offset="1" stop-color="${cd}"/></linearGradient></defs>
      <g id="${id}-legR">${mir(1, leg)}</g><g id="${id}-legL">${mir(-1, leg)}</g>
      <g id="${id}-armR">${mir(1, arm)}</g><g id="${id}-armL">${mir(-1, arm)}</g>
      <path d="M${x - 108} ${sh + 40} C${x - 104} ${sh + 6} ${x - 70} ${sh - 6} ${x} ${sh - 8} C${x + 70} ${sh - 6} ${x + 104} ${sh + 6} ${x + 108} ${sh + 40} L${x + 98} ${sh + 384} L${x - 98} ${sh + 384} Z" fill="url(#${id}-coatG)"/>
      <path d="M${x + 60} ${sh + 30} C${x + 84} ${sh + 120} ${x + 88} ${sh + 260} ${x + 80} ${sh + 380} L${x + 98} ${sh + 384} L${x + 108} ${sh + 40} Z" fill="#000" opacity=".1"/>
      ${detail}${faceX(Object.assign({}, o, { cx: x, cy: y, neck: 136 }), shades)}`;
  }
  const KX = 540, KY = 700, KSH = KY + 84, KFEET = KY + 84 + 716; // Kenan drawn at full size; the group scales about his feet
  {
    const bottle = (x, top, col, h) => `<rect x="${x}" y="${top - h}" width="44" height="${h}" rx="10" fill="${col}"/><rect x="${x + 14}" y="${top - h - 26}" width="16" height="28" rx="4" fill="${col}"/><rect x="${x + 11}" y="${top - h - 36}" width="22" height="12" rx="4" fill="#2A2A2A"/><rect x="${x + 6}" y="${top - h * 0.62}" width="32" height="${h * 0.3}" rx="4" fill="#F2EFE6" opacity=".85"/>`;
    const FL = 1290; // floor line
    let s = `<rect width="1080" height="1920" fill="#AFC4A3"/>`;
    for (let x = 0; x < 1080; x += 120) s += `<rect x="${x}" y="0" width="60" height="${FL}" fill="#fff" opacity=".045"/>`;
    // plank floor in perspective (vanishing point behind the door)
    s += `<rect x="0" y="${FL}" width="1080" height="${1920 - FL}" fill="#A67B55"/>`;
    for (let i = -9; i <= 9; i++) s += `<path d="M${540 + i * 70} ${FL} L${540 + i * 300} 1920" stroke="#000" stroke-opacity=".09" stroke-width="4"/>`;
    [1360, 1470, 1640, 1880].forEach((yy) => { s += `<path d="M0 ${yy} H1080" stroke="#000" stroke-opacity=".05" stroke-width="3"/>`; });
    s += `<rect x="0" y="${FL - 18}" width="1080" height="22" fill="#7A5236"/>`;
    // the door at the back, open: warm street light, the door leaf swung in on the left
    s += `<rect x="388" y="560" width="304" height="${FL - 560}" fill="#7A5236"/><rect x="408" y="580" width="264" height="${FL - 580}" fill="#F7E3B4"/>
      <rect x="408" y="${FL - 160}" width="264" height="160" fill="#E6CB92"/><rect x="408" y="${FL - 166}" width="264" height="10" fill="#fff" opacity=".4"/>
      <path d="M408 580 L360 610 L360 ${FL + 26} L408 ${FL}" fill="#8A5E3E"/><circle cx="374" cy="${FL - 330}" r="8" fill="#E8C46A"/>
      <rect x="350" y="430" width="380" height="96" rx="18" fill="#141414"/><text data-layout-ignore x="540" y="493" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="42" letter-spacing="1" fill="#F2EFE6">BRKO BARBER</text>`;
    // barber pole by the door
    s += `<rect x="720" y="600" width="38" height="300" rx="19" fill="#F5EEDD"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M720 ${640 + i * 56} L758 ${610 + i * 56} L758 ${634 + i * 56} L720 ${664 + i * 56} Z" fill="${i % 2 ? "#2F6FA8" : "#D8483F"}"/>`).join("")}<rect x="714" y="586" width="50" height="20" rx="8" fill="#C9C9C9"/><rect x="714" y="894" width="50" height="20" rx="8" fill="#C9C9C9"/>`;
    // left wall: arch mirror over a counter (clippers, comb, spray)
    s += `<rect x="40" y="250" width="300" height="760" rx="150" fill="#7A5236"/><rect x="56" y="266" width="268" height="728" rx="134" fill="#C9D6CC"/>
      <path d="M100 420 L230 320 M100 520 L300 360" stroke="#fff" stroke-opacity=".35" stroke-width="14" stroke-linecap="round"/>
      <rect x="0" y="1010" width="380" height="30" rx="6" fill="#C49A6C"/><rect x="0" y="1040" width="360" height="70" fill="#9A6B45"/>
      <rect x="70" y="950" width="30" height="62" rx="10" fill="#1E1E1E"/><rect x="66" y="940" width="38" height="16" rx="5" fill="#C9C9C9"/>
      <rect x="140" y="986" width="110" height="14" rx="7" fill="#2A2A2A"/><path d="M146 1000 v12 M160 1000 v12 M174 1000 v12 M188 1000 v12 M202 1000 v12 M216 1000 v12 M230 1000 v12" stroke="#2A2A2A" stroke-width="4"/>
      ${bottle(280, 1010, "#2F6FA8", 70)}`;
    // the barber chair (front left): black seat + backrest, chrome column and base, footrest
    s += `<ellipse cx="190" cy="1620" rx="190" ry="26" fill="#000" opacity=".16"/>
      <rect x="70" y="1100" width="240" height="230" rx="36" fill="#1E1E1E"/><rect x="84" y="1112" width="40" height="200" rx="18" fill="#fff" opacity=".06"/>
      <rect x="40" y="1310" width="300" height="90" rx="30" fill="#262626"/><rect x="30" y="1290" width="60" height="120" rx="22" fill="#141414"/><rect x="290" y="1290" width="60" height="120" rx="22" fill="#141414"/>
      <rect x="168" y="1400" width="44" height="170" fill="#BDBDBD"/><rect x="176" y="1400" width="12" height="170" fill="#fff" opacity=".4"/>
      <ellipse cx="190" cy="1590" rx="150" ry="34" fill="#A8A8A8"/><ellipse cx="190" cy="1582" rx="150" ry="30" fill="#CFCFCF"/>
      <rect x="230" y="1450" width="140" height="18" rx="9" fill="#BDBDBD"/>`;
    // right wall: shelf with bottles, a poster (fade cut), a plant
    s += `<rect x="790" y="520" width="290" height="18" rx="4" fill="#7A5236"/><rect x="790" y="538" width="290" height="8" fill="#000" opacity=".15"/>${bottle(820, 520, "#2F6FA8", 110)}${bottle(880, 520, "#C8402F", 84)}${bottle(940, 520, "#F2EFE6", 96)}${bottle(1000, 520, "#E8C46A", 96)}
      <rect x="820" y="640" width="210" height="280" rx="8" fill="#141414"/><rect x="836" y="656" width="178" height="248" fill="#E9D9B4"/>
      <path d="M925 720 C890 720 875 750 878 790 C880 820 900 850 925 856 C950 850 970 820 972 790 C975 750 960 720 925 720 Z" fill="#C49A6C"/><path d="M878 780 C878 730 972 730 972 780 C960 760 890 760 878 780 Z" fill="#1A120D"/>
      <path d="M876 790 C874 770 880 760 884 756 L884 800 Z M974 790 C976 770 970 760 966 756 L966 800 Z" fill="#1A120D" opacity=".45"/><rect x="866" y="868" width="118" height="16" rx="8" fill="#141414"/>
      <ellipse cx="960" cy="1590" rx="110" ry="18" fill="#000" opacity=".14"/><path d="M900 1450 L1020 1450 L1004 1590 L916 1590 Z" fill="#C8402F"/><rect x="892" y="1440" width="136" height="22" rx="8" fill="#A8352A"/>
      <path d="M960 1440 C930 1360 880 1330 850 1300 C900 1310 940 1340 962 1400 Z" fill="#6E8F58"/><path d="M960 1440 C980 1350 1030 1310 1066 1290 C1040 1340 1000 1380 970 1440 Z" fill="#7FA365"/><path d="M958 1440 C950 1350 960 1290 980 1250 C984 1310 976 1380 966 1440 Z" fill="#5E7E4A"/>`;
    // two pendant lamps
    [270, 810].forEach((lx) => { s += `<path d="M${lx} 0 V170" stroke="#2A2A2A" stroke-width="5"/><path d="M${lx - 70} 240 C${lx - 70} 186 ${lx - 40} 166 ${lx} 166 C${lx + 40} 166 ${lx + 70} 186 ${lx + 70} 240 Z" fill="#141414"/><ellipse cx="${lx}" cy="242" rx="34" ry="12" fill="#FFE7A8"/>`; });
    // Kenan: shadow + walker (inside one group that scales about his feet)
    s += `<g id="kn-g"><ellipse cx="${KX}" cy="${KFEET}" rx="170" ry="26" fill="#000" opacity=".2"/><g id="kn-bob">` + walker(Object.assign({ id: "kn", x: KX, y: KY, s: 1, mouth: "smile", coat: ["#C99A3A", "#B98A2E"], pants: "#2A2F3A", shoes: "#1E1E1E" }, KEN_TAN)) + `</g></g>`;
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
    // v8: the same single-bezel phone as the towel phone (one dark bezel + subtle edge; no stacked rims)
    $("#rp-host").innerHTML = `<div class="fbody"></div>`;
    const phR = IPhone.create($("#rp-host"), { id: "pr", time: "09:15", battery: 71, bare: true, glare: false });
    phR.root.style.left = "0"; phR.root.style.top = "0"; phR.root.style.margin = "0";
    phR.screen.insertAdjacentHTML("beforeend", `<div class="fisl"></div>`);
    phR.content.innerHTML = t.innerHTML;
    gsap.set("#rpwrap", { scale: 1.9 });
  }

  /* ================= timeline ================= */
  tl.set("#S", { clipPath: "inset(0px 0px 0px 0px)" }, 0);
  const PX = 860, PY = 1250;   // towel phone centre (R coords); its scale inside R is PH (see the towel phone)
  // v6 (owner: the v5 push-into-the-phone with a 78° camera roll was disorienting): no camera rolls, no zoom-through anywhere.
  // The close-up phone is the towel phone itself lifting off the towel and growing upright to the centre (an object move; the beach stays put).
  const BIG = 1.9, BX = 540, BY = 1000;   // the top-down phone: 1.9× on screen (full phone, margin, readable pushes), centred at (BX, BY)
  const ZS = BIG / PH, ZX = BX - ZS * PX, ZY = BY - ZS * PY;   // v8: the camera (#Rs, origin 0 0) that puts the towel phone there
  const PUSH_K = 1.1, PUSH_O = "420px 1100px";   // the gentle hook push toward Kenan (shared by R and S so the dissolve lines up)

  /* ---- 0. hook on frame 0: beach, relaxed Kenan, the phone flat on the towel, "FRIZER NA MORU." already up ---- */
  {
    const P = Z.hook.punches, ids = [[], []]; let k = 0;
    $("#hook").innerHTML = P.map((lines, pi) => lines.map((l) => { ids[pi].push(`#hl${k}`); return `<div class="hl" id="hl${k++}"><span>${l}</span></div>`; }).join("")).join("");
    tl.fromTo(ids[0], { opacity: 1, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }, 0);
    // punch 2: "A KLIJENTI" on its words, "OPET ZOVU." on "opet"; each slams (scale 1.8 → 1, opaque in 2 frames) + a small frame shake
    [c.punch2, c.punch3].forEach((t, i) => {
      const el = ids[1][i];
      tl.fromTo(el, { scale: 1.8 }, { scale: 1, duration: 0.24, ease: "power4.out", immediateRender: false }, t);
      tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none", immediateRender: false }, t);
      bake("#R", t + 0.1, t + 0.32, (tt) => { const q = tt - t - 0.1; return { x: Math.sin(q * 95) * 7 * Math.exp(-q * 14) }; }, 30);
    });
    tl.to("#hook", { opacity: 0, y: -50, duration: 0.2, ease: "power2.in" }, c.hookOut);
    // the phone lights up with the call on punch 2, then buzzes on the towel (yaw jitter in the towel plane + arcs)
    tl.to("#L-off", { opacity: 0, duration: 0.12, ease: "power1.out" }, c.punch2);
    tl.to("#rpglow", { opacity: 0.5, duration: 0.15, ease: "power1.out" }, c.punch2);   // v4: a soft clean glow on the towel while the screen is lit
    c.buzz.forEach((t) => {
      tl.fromTo("#rpglow", { opacity: 0.5 }, { opacity: 0.9, duration: 0.12, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, t);
      bake("#rph-host", t, t + 0.4, (tt) => { const q = tt - t, d = Math.exp(-q * 5); return { rotation: YAW + Math.sin(q * 110) * 3 * d, x: Math.sin(q * 130) * 30 * d }; }, 30);
      tl.fromTo("#r-vib", { opacity: 0 }, { opacity: 1, duration: 0.1, yoyo: true, repeat: 1, ease: "power1.out", immediateRender: false }, t);
    });
    // life: umbrella sways, sea moves, clouds drift, chest breathes (finite loops)
    loop(".wv", [{ x: -14 }, { x: 14 }], 1.8, 0, TOTAL);
    loop(".wv2", [{ x: -26 }, { x: 26 }], 3.4, 0, TOTAL);
    loop(".cl", [{ x: -20 }, { x: 40 }], 6, 0, TOTAL);
    loop(".cl2", [{ x: 30 }, { x: -30 }], 5, 0, TOTAL);
    loop(".umb", [{ rotation: -0.8 }, { rotation: 0.8 }], 2.4, 0, TOTAL);
    loop("#kr-chest", [{ y: 0 }, { y: 4 }], 1.5, 0, c.wake);
    loop("#kr-hg", [{ rotation: -0.8, svgOrigin: "200 1060" }, { rotation: 0.9, svgOrigin: "200 1060" }], 1.5, 0, c.wake);
    // v6: the hook has finished → no cut, no roll. One slow eased push toward Kenan (R and S share it, so the beach lines up through the dissolve);
    // the phone keeps ringing, he lifts his head and pushes the sunglasses up, and the beach dissolves into him sitting up with the phone at his ear
    gsap.set(["#R", "#S"], { transformOrigin: PUSH_O });
    tl.fromTo(["#R", "#S"], { scale: 1 }, { scale: PUSH_K, duration: c.camD, ease: "sine.inOut", immediateRender: false }, c.camIn);
    tl.to("#kr-hg", { rotation: 6, svgOrigin: "200 1060", duration: 0.5, ease: "power2.out" }, c.wake);
    tl.to("#kr-gl", { y: -44, opacity: 0, duration: 0.4, ease: "power2.out" }, c.wake + 0.05);
    // v7 (no double exposure): the beach never fades. Only the character layer swaps, one after the other: relaxed Kenan + lounger + towel + phone
    // fade out with a tiny sink, then (S's beach is identical, so R → S is invisible) stressed Kenan pops in from 0.96 (section 1)
    tl.to(["#r-fig", "#rtw", "#rphone"], { opacity: 0, y: 14, duration: c.outD, ease: "power2.in" }, c.xfade);
    at("#R", { autoAlpha: 0 }, c.xfade + c.outD);
    // reset R (hidden) for the split: relaxed again, phone flat on the towel, lock screen
    const r0 = c.xfade + c.outD + 0.04;
    at(["#r-fig", "#rtw", "#rphone"], { opacity: 1, y: 0 }, r0);
    at("#rph-host", { rotation: YAW, x: 0 }, r0); at("#rpglow", { opacity: 0.45 }, r0);
    at("#kr-hg", { rotation: 0, svgOrigin: "200 1060" }, r0); at("#kr-gl", { y: 0, opacity: 1 }, r0);
    at("#L-lock", { opacity: 1 }, r0); at("#L-call", { opacity: 0 }, r0);
  }

  /* ---- 1. the pile-up: stressed Kenan answering; each client voice pops a call / message ---- */
  {
    // v6: a soft dissolve over the same beach (S has R's umbrella spot); the shared push (section 0) keeps drifting in through it
    at("#S", { autoAlpha: 1 }, c.xfade + c.outD);   // v7: S's beach = R's beach (same drawing, same push): an invisible swap; only the figure fades in
    gsap.set("#s-fig", { svgOrigin: "540 1420" });
    tl.fromTo("#s-fig", { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: c.inD, ease: "power2.out", immediateRender: false }, c.xfade + c.outD);
    c.qs.forEach((t, i) => {
      const el = `#bb${i}`;
      tl.fromTo(el, { opacity: 0, scale: 0.55, y: 40 }, { opacity: 1, scale: 1, y: 0, duration: 0.38, ease: "back.out(1.6)", immediateRender: false }, t);
      tl.fromTo(el, { rotation: -1.4 }, { rotation: 1.4, duration: 0.5 + 0.05 * i, repeat: 9, yoyo: true, ease: "sine.inOut", immediateRender: false }, t + 0.4);
    });
    // Kenan: talking mouth, head jitter, sweat
    tl.fromTo("#ks-mo", { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: false }, c.stress);
    tl.fromTo("#ks-mo", { scaleY: 0.3, svgOrigin: "0 68" }, { scaleY: 1, svgOrigin: "0 68", duration: 0.16, repeat: Math.floor((c.splitIn - c.stress) / 0.16) - 1, yoyo: true, ease: "sine.inOut", immediateRender: false }, c.stress);
    tl.fromTo("#ks-hg", { rotation: -2.2 }, { rotation: 2.2, duration: 0.22, repeat: Math.floor((c.splitIn - c.stress) / 0.22) - 1, yoyo: true, ease: "sine.inOut", immediateRender: false }, c.stress);
    tl.fromTo("#ks-sweat", { y: 0, opacity: 1 }, { y: 18, opacity: 0.35, duration: 0.7, repeat: 9, yoyo: true, ease: "sine.inOut", immediateRender: false }, c.stress);
    // the day passes: sunset
    const D = c.sunsetD;
    tl.to("#sssk", { opacity: 1, duration: D, ease: "sine.inOut" }, c.sunset);
    tl.to("#sseaS", { opacity: 1, duration: D, ease: "sine.inOut" }, c.sunset);
    tl.to("#ssunD", { opacity: 0, duration: D * 0.6, ease: "sine.inOut" }, c.sunset);
    tl.to("#ssunS", { opacity: 1, duration: D, ease: "sine.inOut" }, c.sunset);
    tl.to("#s-warm", { opacity: 0.2, duration: D, ease: "sine.inOut" }, c.sunset);
  }

  /* ---- 2. the split frame: R on top (relaxed + Chairo pushes), S below (stressed); no labels ---- */
  {
    const t0 = c.splitIn, d = c.splitD, ez = "power3.inOut";
    tl.set("#R", { y: -960, clipPath: "inset(0px 0px 960px 0px)", autoAlpha: 1 }, t0);
    tl.set("#Rs", { y: -480 }, t0); tl.set("#R", { scale: 1 }, t0);
    tl.to("#S", { scale: 1, duration: d, ease: ez }, t0);   // v6: the hook push (1.1) eases back out inside the split move
    tl.set("#kr-chest", { y: 0 }, t0);
    tl.to("#R", { y: 0, duration: d, ease: ez }, t0);
    tl.to("#S", { y: 960, clipPath: "inset(0px 0px 960px 0px)", duration: d, ease: ez }, t0);
    tl.to("#Ss", { y: -480, duration: d, ease: ez }, t0);
    tl.fromTo("#seam", { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, t0 + d - 0.1);
    tl.to(["#bb0", "#bb1", "#bb2"], { opacity: 0, duration: 0.25, ease: "power1.out" }, t0); // the top bubbles would be cut by the seam / sit under the subtitle
    // the pushes stack by themselves (big readable copies float above the towel phone; the same cards land on its lock screen)
    c.pushA.forEach((t, i) => {
      tl.fromTo(`#ff${i}`, { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, t);
      if (i) tl.to("#ff0", { y: 138, duration: 0.4, ease: "power3.out" }, t);
      tl.fromTo(`#nf${i}`, { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, t);
      if (i) tl.to("#nf0", { y: 96, duration: 0.4, ease: "power3.out" }, t);
      bake("#rph-host", t, t + 0.3, (tt) => { const q = tt - t, dd = Math.exp(-q * 7); return { rotation: YAW + Math.sin(q * 110) * 1.6 * dd }; }, 30);
    });
    // v8 (owner on v7: "i liked the zoom into phone to see notifications coming in and towel in bg, we dont need it popping out"): the v4 crane
    // is back, without a roll. One eased camera move: the top half takes the frame while the camera pushes down over the towel (#Rs, scale ZS
    // about the phone); the towel's ground plane flattens to the lens (rotationX 63 → 0) so it ends top-down, the stripes standing straight
    // around the phone. The phone stays the same flat drawing the whole way (never skewed); it straightens on the towel (YAW → 0, a small
    // turn in the towel's plane like v4, not the camera). The lounger + Kenan slide out to the left (they stand above the ground plane).
    const g = c.grow, gd = c.growD, e2 = "power2.inOut";
    tl.to("#R", { clipPath: "inset(0px 0px 0px 0px)", duration: gd, ease: e2 }, g);
    tl.to("#Rs", { x: ZX, y: ZY, scale: ZS, duration: gd, ease: e2 }, g);
    tl.to(["#rtowel", "#rpshadow"], { rotationX: 0, duration: gd, ease: e2 }, g);
    tl.to("#towel", { rotation: 0, duration: gd, ease: e2 }, g);
    // the straightening is done in the first ~2/3 while the phone is still small on screen, so the close part of the push is a plain push
    tl.to(["#rph-host", "#rpsh", "#rpglow"], { rotation: 0, duration: gd * 0.65, ease: "sine.inOut" }, g);
    tl.to("#rph-host", { x: 0, duration: gd * 0.65, ease: "sine.inOut" }, g);
    tl.to("#rpsh", { y: 16, opacity: 0.55, duration: gd, ease: e2 }, g);   // a soft flat contact shadow right under it (no drop shadow)
    tl.to("#rpglow", { opacity: 0.2, duration: gd, ease: e2 }, g);
    tl.to("#r-svg2", { x: -300, duration: gd, ease: e2 }, g);
    tl.to("#S", { y: 1920, duration: gd, ease: e2 }, g);
    tl.to("#seam", { opacity: 0, duration: 0.2 }, g);
    at("#S", { autoAlpha: 0 }, g + gd + 0.02);
    tl.to(".ff", { opacity: 0, duration: 0.25, ease: "power1.out" }, g);
    // v04: "Novi termin." "I opet." "I opet." — one push per cue, the stack keeps growing; the device (not its content) bumps
    c.pushes.forEach((t, k) => {
      const i = k + 2;
      tl.fromTo(`#nf${i}`, { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.42, ease: "power3.out", immediateRender: false }, t);
      for (let j = 0; j < i; j++) tl.to(`#nf${j}`, { y: `+=96`, duration: 0.42, ease: "power3.out" }, t);
      tl.fromTo("#rptilt", { scale: 1.035 }, { scale: 1, duration: 0.4, ease: "power2.out", immediateRender: false }, t);
    });
    // v6: no dive: the phone drifts a touch closer while the black fades up over it (see 3.)
    { const k = ZS * 1.05; tl.to("#Rs", { x: BX - k * PX, y: BY - k * PY, scale: k, duration: c.diveD + 0.2, ease: "sine.inOut" }, c.dive); }
  }

  /* ---- 3. black: clients slide in one by one, each books on their own phone; then Kenan asleep ---- */
  {
    tl.fromTo("#M", { autoAlpha: 0 }, { autoAlpha: 1, duration: c.diveD, ease: "sine.inOut", immediateRender: false }, c.dive);
    // v4: the three panels slide into their slots one after another (top from the right, middle from the left, bottom from the right),
    // one eased move each; a "Zakazano" card pops next to each client once his panel has landed; all three hold together until the wipe
    const PD = c.panelD;
    c.cards.forEach((t, i) => {
      const id = ["mz", "ad", "dn"][i], tk = c.ticks[i], dir = i % 2 ? -1 : 1;
      gsap.set(`#m${i}`, { x: 1080 * dir });
      tl.fromTo(`#m${i}`, { x: 1080 * dir }, { x: 0, duration: PD, ease: "power4.out", immediateRender: false }, t);   // v10: short, punchy ease-out (panelD 0.32)
      if (i) tl.fromTo(`#ms${i - 1}`, { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: false }, t + PD - 0.12);
      // the phone hand gives a small nudge as he confirms (hand + phone move as one group)
      tl.fromTo(`#mh${i}`, { y: 0 }, { y: -8, duration: 0.12, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, tk - 0.14);
      tl.fromTo(`#zn${i}`, { opacity: 0, scale: 0.7, y: 18 }, { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(1.7)", immediateRender: false }, tk);
      // life: the head tilts a touch about the neck (the whole head group, face parts move with it)
      const hy = i === 1 ? 170 : 190;
      const reps = Math.ceil((c.sleep + c.sleepD - t) / 0.55);   // keeps tilting until the wipe is done
      tl.fromTo(`#${id}-head`, { rotation: -1.5, svgOrigin: `330 ${hy + 140}` }, { rotation: 1.5, svgOrigin: `330 ${hy + 140}`, duration: 0.55, repeat: reps, yoyo: true, ease: "sine.inOut", immediateRender: false }, t);
    });
    // the whole 3-panel frame drifts gently closer from the first slide until the wipe (one eased move, never static; v10: no hold)
    tl.fromTo("#M", { scale: 1 }, { scale: 1.035, transformOrigin: "50% 50%", duration: c.sleep + c.sleepD - c.cards[0], ease: "sine.inOut", immediateRender: false }, c.cards[0]);
    tl.fromTo("#mcap", { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "power1.out", immediateRender: false }, c.mcap);
    // back to the beach, wide: the black wipes up, Kenan is asleep and the phone lights up unanswered on the towel
    const s0 = c.sleep - 0.05;
    at("#Rs", { x: 0, y: 0, scale: 1, rotation: 0 }, s0); at("#R", { y: 0, clipPath: "inset(0px 0px 0px 0px)" }, s0);
    at("#rph-host", { rotation: YAW, x: 0 }, s0); at("#rphone", { x: 0, y: 0, scale: PH }, s0); at("#rpsh", { opacity: 1 }, s0); at("#rpglow", { opacity: 0.45 }, s0);
    at(["#rtowel", "#rpshadow"], { rotationX: TILT }, s0); at("#towel", { rotation: TYAW }, s0); at(["#rpsh", "#rpglow"], { rotation: YAW }, s0);
    at("#rpsh", { y: 46 }, s0); at("#r-svg2", { x: 0 }, s0);
    // v10: the wipe starts as soon as she finishes the line (sleepD 0.4, sine.inOut: quick but smooth)
    tl.to("#M", { clipPath: "inset(0px 0px 1920px 0px)", duration: c.sleepD, ease: "sine.inOut" }, c.sleep);
    at("#M", { autoAlpha: 0 }, c.sleep + c.sleepD + 0.03);
    tl.fromTo("#Rs", { scale: 1.0, x: 0, y: 0 }, { scale: 1.1, x: 540 * (1 - 1.1), y: 1150 * (1 - 1.1), duration: 5, ease: "sine.inOut", immediateRender: false }, c.sleep);
    // v5 hat: opaque within 0.1 s while it is still well ABOVE the head (its brim starts 200 px over the quiff), then drops onto the face in one eased
    // move (head-local coords, so it can't drift off the head) and settles with a small squash; it is in front of every face part the whole way
    gsap.set("#kr-hat-i", { svgOrigin: "0 8" });
    tl.fromTo("#kr-hat", { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "power1.out", immediateRender: false }, c.hat);
    tl.fromTo("#kr-hat-i", { y: -360, rotation: -14 }, { y: 0, rotation: -5, duration: 0.46, ease: "power2.in", immediateRender: false }, c.hat);
    tl.fromTo("#kr-hat-i", { scaleY: 0.9, scaleX: 1.04 }, { scaleY: 1, scaleX: 1, duration: 0.3, ease: "back.out(2.2)", immediateRender: false }, c.hat + 0.46);
    tl.to("#kr-gl", { opacity: 0, duration: 0.05 }, c.hat + 0.46);
    tl.fromTo("#r-zzz", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", immediateRender: false }, c.hat + 0.45);
    tl.to("#r-zzz", { y: -26, duration: 1.4, ease: "sine.inOut" }, c.hat + 0.7);
    c.zzz.forEach((t) => {
      bake("#rph-host", t, t + 0.35, (tt) => { const q = tt - t, d = Math.exp(-q * 6); return { rotation: YAW + Math.sin(q * 100) * 2.2 * d, x: Math.sin(q * 120) * 12 * d }; }, 30);
      tl.fromTo("#r-vib", { opacity: 0 }, { opacity: 1, duration: 0.1, yoyo: true, repeat: 1, immediateRender: false }, t);
      tl.fromTo("#rpglow", { opacity: 0.45 }, { opacity: 0.9, duration: 0.12, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, t);
    });
  }

  /* ---- 4. the shop: Kenan walks in through the door toward us (front walk cycle), stops, smiles ---- */
  {
    wipeIn("#SH", c.shop - 0.05, 0.4, "r");
    at("#R", { autoAlpha: 0 }, c.shop + 0.5);
    const T0 = c.shop - 0.05, WD = Math.max(0.9, Math.min(1.3, c.rasp - T0 - 0.3)), N = 4, STEP = WD / N;
    const F0 = [540, 1296], F1 = [560, 1660], S0 = 0.46, S1 = 0.96;
    gsap.set("#kn-g", { svgOrigin: "0 0" });
    const pos = (tt) => { const p = Math.min(1, Math.max(0, (tt - T0) / WD)), e = 1 - Math.pow(1 - p, 1.7), sc = lerp(S0, S1, e);
      return { scale: sc, x: lerp(F0[0], F1[0], e) - sc * KX, y: lerp(F0[1], F1[1], e) - sc * KFEET }; };
    bake("#kn-g", T0, T0 + WD, pos, 30);
    const phase = (tt) => { const q = Math.max(0, tt - T0) / STEP; const n = Math.floor(q), u = q - n; const fade = Math.min(1, Math.max(0, (T0 + WD - tt) / (STEP * 0.6))); return { n, u, a: Math.sin(Math.PI * u) * fade, sw: Math.sin(Math.PI * q) * fade }; };
    bake("#kn-legL", T0, T0 + WD, (tt) => { const { n, a } = phase(tt); return { scaleY: 1 - 0.13 * (n % 2 === 0 ? a : 0), svgOrigin: `${KX + 31} ${KSH + 372}` }; }, 30);
    bake("#kn-legR", T0, T0 + WD, (tt) => { const { n, a } = phase(tt); return { scaleY: 1 - 0.13 * (n % 2 === 1 ? a : 0), svgOrigin: `${KX - 31} ${KSH + 372}` }; }, 30);
    bake("#kn-armR", T0, T0 + WD, (tt) => { const { sw } = phase(tt); return { rotation: -5 * sw, scaleY: 1 - 0.05 * Math.max(0, sw), svgOrigin: `${KX - 100} ${KSH + 40}` }; }, 30);
    bake("#kn-armL", T0, T0 + WD, (tt) => { const { sw } = phase(tt); return { rotation: -5 * sw, scaleY: 1 - 0.05 * Math.max(0, -sw), svgOrigin: `${KX + 100} ${KSH + 40}` }; }, 30);
    bake("#kn-bob", T0, T0 + WD, (tt) => { const { n, a } = phase(tt); return { y: -9 * a, rotation: (n % 2 ? 1 : -1) * 0.9 * a, svgOrigin: `${KX} ${KFEET}` }; }, 30);
    tl.fromTo("#kn-head", { rotation: 0 }, { rotation: -4, svgOrigin: `${KX} ${KY + 80}`, duration: 0.45, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, T0 + WD);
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
      const ln = Z.vo.find((v) => v.id === id); if (ln && ln.capY) { w.style.top = `${ln.capY - 1080}px`; w.setAttribute("data-layout-allow-overflow", ""); }
      host.appendChild(w);
      let a = a0; if (id === "v03") a = Math.max(a, c.cap03);
      if (ln && ln.capAt) a = Math.max(a, c[ln.capAt]);
      tl.fromTo(w, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12, ease: "power1.out", immediateRender: false }, a);
      tl.to(w, { autoAlpha: 0, duration: 0.12, ease: "power1.in" }, Math.max(a + 0.2, b - 0.12));
    });
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
