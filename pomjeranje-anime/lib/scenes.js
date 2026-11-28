/* "Pomjeranje" — the whole film on one paused root timeline ("main").
   Every time comes from timing.js (voice-driven cues, see config.js → cues).
   Scenes: the clock on the shop wall → split screen (Kenan writes / Dino doesn't see) → the closed glass door in the rain
   → a circle opens onto a rewinding clock (the turn) → both phones on a stage, the camera travels between them
   → the same door the next day, open, Dino in the chair → end card. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, A = Z.app;
  const $ = (s) => document.querySelector(s);
  const lerp = (a, b, p) => a + (b - a) * p;
  const ease = (name) => gsap.parseEase(name);
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const TOTAL = T.total;

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);

  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || 30)));
    const dt = (t1 - t0) / n;
    tl.set(target, fn(t0), t0);
    const kf = [];
    for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
    tl.to(target, { keyframes: kf, ease: "none" }, t0);
  }
  function driver(keys) {
    const ks = keys.map(([t, v, e]) => [t, v, e ? ease(e) : (p) => p]);
    return (t) => {
      if (t <= ks[0][0]) return ks[0][1];
      for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) { const p = (t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]); return lerp(ks[i - 1][1], ks[i][1], ks[i][2](p)); }
      return ks[ks.length - 1][1];
    };
  }
  function flip(target, prop, from, to, t) { tl.fromTo(target, { [prop]: from }, { [prop]: to, duration: 0, immediateRender: false }, t); }
  function win(sel, a, b) { tl.fromTo(sel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0, immediateRender: false }, a); tl.fromTo(sel, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0, immediateRender: false }, b); }
  function fadeIn(sel, t, d, y) { tl.fromTo(sel, { opacity: 0, y: y ?? 24 }, { opacity: 1, y: 0, duration: d || 0.45, ease: "power3.out", immediateRender: false }, t); }
  function fadeOut(sel, t, d) { tl.to(sel, { opacity: 0, duration: d || 0.3, ease: "power2.in" }, t); }
  const blink = (sel, times) => times.forEach((t) => tl.to(sel, { scaleY: 0.1, transformOrigin: "50% 50%", duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut" }, t));
  const quad = (p0, p1, p2, u) => [(1 - u) ** 2 * p0[0] + 2 * (1 - u) * u * p1[0] + u * u * p2[0], (1 - u) ** 2 * p0[1] + 2 * (1 - u) * u * p1[1] + u * u * p2[1]];

  /* ================= people ================= */
  const DINO = { skin: ["#F0CFB4", "#D3A487"], hair: "quiff", hairColor: ["#7A5638", "#3B2718"], iris: "#5A4030" };
  const KENAN = { skin: ["#E3BE9E", "#BF9373"], hair: "crop", hairColor: ["#4A3628", "#21170F"], iris: "#3E2C20", beard: true };
  const SKIN_BR = KENAN.skin;
  const dinoHead = (id, mouth) => People.face(Object.assign({ id, cx: 540, cy: 852, s: 1, mouth, neck: 125 }, DINO));
  function barberBody() {
    return `<g id="barber">
      <defs>
        <linearGradient id="shirtG" x1="0" y1="0" x2="1" y2="0.2"><stop offset="0" stop-color="#D6A94A"/><stop offset="1" stop-color="#A87A25"/></linearGradient>
        <linearGradient id="apronG" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stop-color="#5A4434"/><stop offset="1" stop-color="#33271E"/></linearGradient>
      </defs>
      <path d="M884 850 C912 920 922 1000 914 1062" stroke="#A87A25" stroke-width="56" stroke-linecap="round" fill="none"/>
      <path d="M886 1030 L918 1080" stroke="#D6A94A" stroke-width="60" stroke-linecap="butt"/>
      <path d="M912 1074 C908 1130 898 1176 886 1210" stroke="${SKIN_BR[1]}" stroke-width="38" stroke-linecap="round" fill="none"/>
      <rect x="846" y="1196" width="16" height="92" rx="4" fill="#141414" transform="rotate(-18 854 1242)"/>
      <ellipse cx="884" cy="1224" rx="24" ry="28" fill="${SKIN_BR[0]}"/>
      <path d="M694 848 C700 806 744 790 792 788 C840 790 884 806 890 848 L912 1560 L672 1560 Z" fill="url(#shirtG)"/>
      <path d="M766 790 L792 836 L776 786 Z M818 790 L792 836 L808 786 Z" fill="#8C6420"/>
      <path d="M720 886 L864 886 L886 1560 L698 1560 Z" fill="url(#apronG)"/>
      <path d="M732 900 L852 900 L872 1550 L712 1550 Z" fill="none" stroke="#8A6E58" stroke-width="2.5" stroke-dasharray="7 6" opacity=".7"/>
      <path d="M730 890 C736 852 748 816 762 796 M854 890 C848 852 836 816 822 796" stroke="#2A2019" stroke-width="13" fill="none" stroke-linecap="round"/>
      ${People.face(Object.assign({ id: "br", cx: 792, cy: 660, s: 0.88, mouth: "smile", neck: 150 }, KENAN))}
    </g>`;
  }
  function barberArm() {
    return `<g id="br-arm">
      <defs><linearGradient id="clipG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3A3A3A"/><stop offset=".45" stop-color="#1C1C1C"/><stop offset="1" stop-color="#0E0E0E"/></linearGradient></defs>
      <path d="M716 846 L668 992" stroke="#C8963A" stroke-width="58" stroke-linecap="round"/>
      <path d="M676 970 L662 1010" stroke="#D6A94A" stroke-width="64" stroke-linecap="butt"/>
      <path d="M664 992 L634 902" stroke="${SKIN_BR[0]}" stroke-width="40" stroke-linecap="round"/>
      <g transform="translate(612 846) rotate(-38)"><g id="clipper">
        <rect x="-22" y="-78" width="44" height="132" rx="18" fill="url(#clipG)"/>
        <rect x="-20" y="-96" width="40" height="22" rx="4" fill="#CFCFCF"/>
        <circle cx="0" cy="-12" r="3" fill="#6FD08C"/>
      </g></g>
      <path d="M612 864 C606 884 616 906 636 908 C656 908 664 890 660 870 C656 852 624 846 612 864 Z" fill="${SKIN_BR[0]}"/>
    </g>`;
  }
  function client(gid, head) {
    return `<g id="${gid}">
        <defs><linearGradient id="${gid}-capeG" x1="0" y1="0" x2="1" y2="0.25"><stop offset="0" stop-color="#BCC6CA"/><stop offset="1" stop-color="#8E9BA0"/></linearGradient></defs>
        ${head}
        <path d="M540 948 C420 958 356 1086 328 1446 L752 1446 C724 1086 660 958 540 948 Z" fill="url(#${gid}-capeG)" stroke="#16101c" stroke-width="6" stroke-linejoin="round"/>
        <path d="M476 1012 C446 1150 426 1300 414 1446 M604 1012 C634 1150 654 1300 666 1446" stroke="#7F8C91" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
        <path d="M478 962 C500 978 580 978 602 962 L606 980 C580 998 500 998 474 980 Z" fill="#F7F4EC"/>
      </g>`;
  }
  // a torso under a face: neck line at y0, shoulders ±w, down past the bottom of the frame (a counter or desk covers the rest)
  const torso = (cx, y0, w, fill) => `<path d="M${cx - w * 0.34} ${y0} C${cx - w * 0.62} ${y0 + 8} ${cx - w * 0.9} ${y0 + 30} ${cx - w * 0.97} ${y0 + 95} C${cx - w} ${y0 + 140} ${cx - w * 1.02} ${y0 + 260} ${cx - w * 1.04} 1940 L${cx + w * 1.04} 1940 C${cx + w * 1.02} ${y0 + 260} ${cx + w} ${y0 + 140} ${cx + w * 0.97} ${y0 + 95} C${cx + w * 0.9} ${y0 + 30} ${cx + w * 0.62} ${y0 + 8} ${cx + w * 0.34} ${y0} Z" fill="${fill}" stroke="#16101c" stroke-width="5" stroke-linejoin="round"/>`;
  // the shop wall: cream subway tiles with a warm light from above
  function tiles(x0, x1, id) {
    let s = `<rect x="${x0}" y="0" width="${x1 - x0}" height="1920" fill="#EFE7D8"/>`;
    for (let r = 0; r * 64 < 1920; r++) {
      const y = r * 64;
      s += `<path d="M${x0} ${y} H${x1}" stroke="#DACFBC" stroke-width="4"/>`;
      for (let x = x0 + (r % 2 ? 64 : 0); x < x1; x += 128) s += `<path d="M${x} ${y} V${y + 64}" stroke="#DACFBC" stroke-width="4"/>`;
    }
    return s + `<radialGradient id="${id}-wl" cx="50%" cy="10%" r="75%"><stop offset="0" stop-color="#FFF6E2" stop-opacity=".8"/><stop offset="1" stop-color="#FFF6E2" stop-opacity="0"/></radialGradient>
      <rect x="${x0}" y="0" width="${x1 - x0}" height="1920" fill="url(#${id}-wl)"/>
      <rect x="${x0}" y="1120" width="${x1 - x0}" height="26" fill="#2E6461"/><rect x="${x0}" y="1146" width="${x1 - x0}" height="8" fill="#C9A15A"/>`;
  }
  // a wooden counter / desk: top slab at `top`, front down to the bottom of the frame
  const counter = (x0, x1, top, col) => `<rect x="${x0}" y="${top}" width="${x1 - x0}" height="30" fill="${col[0]}" stroke="#16101c" stroke-width="5"/><rect x="${x0}" y="${top + 30}" width="${x1 - x0}" height="${1940 - top}" fill="${col[1]}"/>
    <rect x="${x0}" y="${top}" width="${x1 - x0}" height="6" fill="#fff" opacity=".18"/><rect x="${x0}" y="${top + 30}" width="${x1 - x0}" height="14" fill="#000" opacity=".18"/>`;
  // Kenan: always the mustard shirt and the leather apron. pose "rest" = hands on the counter, "phone" = typing at his chest
  function kenanBust(id, cx, cy, s, top, pose) {
    const y0 = cy + 112 * s, w = 182 * s, sk = SKIN_BR, sl = "#B98A2E", SL = 68 * s;
    const head = People.face(Object.assign({ id, cx, cy, s, mouth: "neutral", neck: 135 }, KENAN));
    let arms = "";
    if (pose === "phone") {
      const ex = 0.98 * w, ey = y0 + 300 * s, hx = cx + 105 * s, hy = y0 + 72 * s;
      [-1, 1].forEach((k) => {
        arms += `<path d="M${cx + k * w * 0.86} ${y0 + 70 * s} C${cx + k * w * 1.02} ${y0 + 170 * s} ${cx + k * ex} ${ey - 50 * s} ${cx + k * (ex - 14 * s)} ${ey}" stroke="${sl}" stroke-width="${SL}" fill="none" stroke-linecap="round"/>`;
      });
      // one hand holds the phone up at his shoulder
      arms += `<path d="M${cx + ex - 14 * s} ${ey} L${hx + 10 * s} ${hy + 46 * s}" stroke="${sk[1]}" stroke-width="${44 * s}" stroke-linecap="round"/>
        <g transform="rotate(-8 ${hx} ${hy})"><rect x="${hx - 46 * s}" y="${hy - 84 * s}" width="${92 * s}" height="${164 * s}" rx="${17 * s}" fill="#141414"/><circle cx="${hx - 26 * s}" cy="${hy - 62 * s}" r="${7 * s}" fill="#3A3A3A"/></g>
        <ellipse cx="${hx + 6 * s}" cy="${hy + 34 * s}" rx="${34 * s}" ry="${38 * s}" fill="${sk[0]}"/><path d="M${hx - 40 * s} ${hy - 10 * s} q-6 18 6 30" stroke="${sk[0]}" stroke-width="${14 * s}" stroke-linecap="round" fill="none"/>`;
    } else {
      [-1, 1].forEach((k) => {
        const ex = cx + k * w * 1.0, ey = top - 150 * s, hx = cx + k * w * 0.62;
        arms += `<path d="M${cx + k * w * 0.86} ${y0 + 70 * s} C${cx + k * w * 1.04} ${y0 + 170 * s} ${ex} ${ey - 80 * s} ${ex} ${ey}" stroke="${sl}" stroke-width="${SL}" fill="none" stroke-linecap="round"/>
          <path d="M${ex} ${ey} L${hx} ${top - 4}" stroke="${sk[1]}" stroke-width="${44 * s}" stroke-linecap="round"/>
          <ellipse cx="${hx - k * 6 * s}" cy="${top + 2}" rx="${38 * s}" ry="${22 * s}" fill="${sk[0]}"/>`;
      });
    }
    return `<defs><linearGradient id="${id}-shirt" x1="0" y1="0" x2="1" y2="0.2"><stop offset="0" stop-color="#D6A94A"/><stop offset="1" stop-color="#A87A25"/></linearGradient>
        <linearGradient id="${id}-apron" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stop-color="#5A4434"/><stop offset="1" stop-color="#33271E"/></linearGradient></defs>
      ${torso(cx, y0, w, `url(#${id}-shirt)`)}
      <path d="M${cx - 0.6 * w} ${y0 + 105 * s} L${cx + 0.6 * w} ${y0 + 105 * s} L${cx + 0.72 * w} 1940 L${cx - 0.72 * w} 1940 Z" fill="url(#${id}-apron)" stroke="#16101c" stroke-width="5" stroke-linejoin="round"/>
      <path d="M${cx - 0.54 * w} ${y0 + 116 * s} L${cx + 0.54 * w} ${y0 + 116 * s} L${cx + 0.65 * w} 1930 L${cx - 0.65 * w} 1930 Z" fill="none" stroke="#8A6E58" stroke-width="${3 * s}" stroke-dasharray="${9 * s} ${7 * s}" opacity=".7"/>
      <path d="M${cx - 0.55 * w} ${y0 + 110 * s} C${cx - 0.5 * w} ${y0 + 60 * s} ${cx - 0.36 * w} ${y0 + 20 * s} ${cx - 0.26 * w} ${y0 + 6 * s} M${cx + 0.55 * w} ${y0 + 110 * s} C${cx + 0.5 * w} ${y0 + 60 * s} ${cx + 0.36 * w} ${y0 + 20 * s} ${cx + 0.26 * w} ${y0 + 6 * s}" stroke="#2A2019" stroke-width="${14 * s}" fill="none" stroke-linecap="round"/>
      <path d="M${cx - 36 * s} ${y0} L${cx} ${y0 + 60 * s} L${cx + 36 * s} ${y0} Z" fill="#8C6420"/>
      ${pose === "rest" ? `<rect x="${cx - 52 * s}" y="${y0 + 210 * s}" width="${104 * s}" height="${74 * s}" rx="${8 * s}" fill="#2E231B"/><path d="M${cx - 30 * s} ${y0 + 214 * s} L${cx - 26 * s} ${y0 + 172 * s} M${cx - 16 * s} ${y0 + 214 * s} L${cx - 12 * s} ${y0 + 174 * s} M${cx - 2 * s} ${y0 + 214 * s} L${cx + 2 * s} ${y0 + 176 * s}" stroke="#141414" stroke-width="${4 * s}" stroke-linecap="round"/><g fill="none" stroke="#C9C9C9" stroke-width="${5 * s}"><circle cx="${cx + 22 * s}" cy="${y0 + 194 * s}" r="${10 * s}"/><circle cx="${cx + 42 * s}" cy="${y0 + 194 * s}" r="${10 * s}"/></g>` : ""}
      ${head}${inkify(arms)}`;
  }
  // anime ink: every round-capped stroke gets a darker, wider copy underneath; ellipses get an outline
  function inkify(svg) {
    return svg.replace(/<path d="([^"]+)" stroke="([^"]+)" stroke-width="([\d.]+)"([^>]*?)stroke-linecap="round"\/>/g, (m, d, c, w) => `<path d="${d}" stroke="#16101c" stroke-width="${(+w + 9).toFixed(1)}" fill="none" stroke-linecap="round"/>${m}`)
      .replace(/<ellipse ([^>]*?)fill="([^"]+)"\/>/g, '<ellipse $1fill="$2" stroke="#16101c" stroke-width="4"/>');
  }
  // Dino's face with headphones (split screen)
  function dinoPhones(id, cx, cy, s) {
    return `${People.face(Object.assign({ id, cx, cy, s, mouth: "neutral", neck: 135 }, DINO))}
      <path d="M${cx - 95 * s} ${cy} C${cx - 102 * s} ${cy - 146 * s} ${cx + 102 * s} ${cy - 146 * s} ${cx + 95 * s} ${cy}" stroke="#1A1A1A" stroke-width="${18 * s}" fill="none" stroke-linecap="round"/>
      <rect x="${cx - 115 * s}" y="${cy - 40 * s}" width="${40 * s}" height="${92 * s}" rx="${16 * s}" fill="#222"/><rect x="${cx + 75 * s}" y="${cy - 40 * s}" width="${40 * s}" height="${92 * s}" rx="${16 * s}" fill="#222"/>
      <rect x="${cx - 108 * s}" y="${cy - 26 * s}" width="${9 * s}" height="${64 * s}" rx="${4 * s}" fill="#E8C46A"/><rect x="${cx + 99 * s}" y="${cy - 26 * s}" width="${9 * s}" height="${64 * s}" rx="${4 * s}" fill="#E8C46A"/>`;
  }

  /* ================= scene windows ================= */
  win("#s-clock", 0, c.splitIn + 0.5);
  win("#s-split", c.splitIn, c.doorIn);
  win("#s-door", c.doorIn, c.demoIn + 0.45);
  win("#s-turn", c.turn, c.demoIn + 0.45);
  win("#s-demo", c.demoIn, c.shopAgain);
  win("#s-open", c.shopAgain, c.endIn);
  win("#s-end", c.endIn, TOTAL + 1);

  /* ================= 1. the clock on the shop wall ================= */
  {
    const CX = 540, CY = 370, R = 200, TOP = 1430;
    const P = (r, a) => [CX + r * Math.sin(a * Math.PI / 180), CY - r * Math.cos(a * Math.PI / 180)];
    let ticks = "";
    for (let i = 0; i < 60; i++) { const big = i % 5 === 0, [x0, y0] = P(R - 38, i * 6), [x1, y1] = P(big ? R - 60 : R - 48, i * 6); ticks += `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="#141414" stroke-width="${big ? 6 : 2.5}" stroke-linecap="round"/>`; }
    const nums = [[12, 0], [3, 90], [6, 180], [9, 270]].map(([n, a]) => { const [x, y] = P(R - 94, a); return `<text x="${x}" y="${y + 17}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="50" fill="#141414">${n}</text>`; }).join("");
    const [a0x, a0y] = P(R - 12, 165), [a1x, a1y] = P(R - 12, 187.5), [rx, ry] = P(R, 177);
    const bottle = (x, col, h) => `<rect x="${x}" y="${TOP - h}" width="44" height="${h}" rx="10" fill="${col}"/><rect x="${x + 14}" y="${TOP - h - 26}" width="16" height="28" rx="4" fill="${col}"/><rect x="${x + 11}" y="${TOP - h - 36}" width="22" height="12" rx="4" fill="#2A2A2A"/><rect x="${x + 6}" y="${TOP - h * 0.62}" width="32" height="${h * 0.3}" rx="4" fill="#F2EFE6" opacity=".85"/>`;
    $("#clock-svg").innerHTML = `${tiles(0, 1080, "c1")}
      <circle cx="${CX + 10}" cy="${CY + 16}" r="${R}" fill="#000" opacity=".12"/>
      <circle cx="${CX}" cy="${CY}" r="${R}" fill="#1F4A48" stroke="#16101c" stroke-width="7"/><circle cx="${CX}" cy="${CY}" r="${R - 22}" fill="#FBF8F1"/>
      ${ticks}${nums}
      <path id="k1-arc" d="M${a0x.toFixed(1)} ${a0y.toFixed(1)} A${R - 12} ${R - 12} 0 0 1 ${a1x.toFixed(1)} ${a1y.toFixed(1)}" fill="none" stroke="#E8C46A" stroke-width="20" stroke-linecap="round"/>
      <path id="k1-hh" d="M${CX} ${CY + 20} V${CY - 105}" stroke="#141414" stroke-width="15" stroke-linecap="round"/>
      <path id="k1-mh" d="M${CX} ${CY + 26} V${CY - 152}" stroke="#141414" stroke-width="9" stroke-linecap="round"/>
      <path id="k1-sh" d="M${CX} ${CY + 34} V${CY - 168}" stroke="#C8402F" stroke-width="4" stroke-linecap="round"/>
      <circle cx="${CX}" cy="${CY}" r="12" fill="#C8402F"/>
      <g id="k1-pin"><path d="M${rx} ${ry} L${rx} ${ry + 34}" stroke="#141414" stroke-width="5"/>
        <rect x="372" y="${ry + 28}" width="364" height="84" rx="42" fill="#141414"/>
        <circle cx="416" cy="${ry + 70}" r="30" fill="#E8C46A"/><text x="416" y="${ry + 84}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="36" fill="#141414">${Z.ticket.name[0]}</text>
        <text x="460" y="${ry + 85}" font-family="Plus Jakarta Sans" font-weight="800" font-size="40" fill="#F2EFE6" letter-spacing="-1">${Z.ticket.time} · ${Z.ticket.name}</text></g>
      <g id="k1-body">${kenanBust("k1", 540, 840, 1.35, TOP, "rest")}</g>
      ${counter(0, 1080, TOP, ["#9A6844", "#5E3A26"])}
      ${bottle(70, "#2F6FA8", 120)}${bottle(130, "#C8402F", 90)}
      <rect x="860" y="${TOP - 150}" width="110" height="150" rx="14" fill="#6FB3C9" opacity=".75"/><rect x="860" y="${TOP - 150}" width="110" height="150" rx="14" fill="none" stroke="#141414" stroke-width="6"/>
      <path d="M884 ${TOP - 140} L876 ${TOP - 210} M904 ${TOP - 140} L906 ${TOP - 218} M926 ${TOP - 140} L936 ${TOP - 206} M946 ${TOP - 140} L960 ${TOP - 196}" stroke="#141414" stroke-width="7" stroke-linecap="round"/>
      <rect x="260" y="${TOP - 18}" width="150" height="16" rx="6" fill="#141414"/><path d="M270 ${TOP - 18} v-14 M282 ${TOP - 18} v-14 M294 ${TOP - 18} v-14 M306 ${TOP - 18} v-14 M318 ${TOP - 18} v-14 M330 ${TOP - 18} v-14 M342 ${TOP - 18} v-14 M354 ${TOP - 18} v-14 M366 ${TOP - 18} v-14" stroke="#141414" stroke-width="4"/>`;
    $("#call-nm").textContent = Z.call.name; $("#call-sb").textContent = Z.call.sub;
    // the clock runs: 16:52:10 → in real time
    const SEC0 = 10, MIN0 = 52, span = Math.ceil(c.splitIn + 1);
    ["#k1-hh", "#k1-mh", "#k1-sh"].forEach((q) => gsap.set(q, { svgOrigin: `${CX} ${CY}` }));
    tl.fromTo("#k1-sh", { rotation: SEC0 * 6 }, { rotation: (SEC0 + span) * 6, duration: span, ease: `steps(${span})` }, 0);
    tl.fromTo("#k1-mh", { rotation: (MIN0 + SEC0 / 60) * 6 }, { rotation: (MIN0 + (SEC0 + span) / 60) * 6, duration: span, ease: "none" }, 0);
    gsap.set("#k1-hh", { rotation: (4 + MIN0 / 60) * 30 });
    // the appointment: a yellow arc grows on the rim (17:30–18:15), a pin pops out
    const arc = $("#k1-arc"), len = arc.getTotalLength();
    gsap.set(arc, { strokeDasharray: len + 2, strokeDashoffset: len + 2 });
    tl.to(arc, { strokeDashoffset: 0, duration: 0.5, ease: "power2.out" }, c.ticket);
    gsap.set("#k1-pin", { svgOrigin: `${rx} ${ry}`, scale: 0, opacity: 0 });
    tl.to("#k1-pin", { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }, c.ticket + 0.1);
    // Kenan: calm, glances at the clock, then the call
    gsap.set("#k1-head", { svgOrigin: "540 1020" });
    blink("#k1-eyes", [1.3, 3.6, c.callIn + 1.4]);
    tl.to(".k1-iris", { x: 2, y: -6, duration: 0.3, ease: "power2.out" }, c.ticket + 0.15);
    tl.to("#k1-head", { rotation: 2, duration: 0.5, ease: "sine.inOut" }, c.ticket + 0.15);
    tl.to("#k1-brows", { y: -9, duration: 0.2 }, c.callIn + 0.15);
    tl.to(".k1-iris", { x: -2, y: -7, duration: 0.2 }, c.callIn + 0.15);
    tl.to("#k1-head", { rotation: -3, duration: 0.4, ease: "power2.out" }, c.callIn + 0.15);
    // the incoming call: the kindergarten
    tl.fromTo("#call", { opacity: 0, y: -70, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.5)", immediateRender: false }, c.callIn);
    [0, 0.6, 1.2].forEach((d) => tl.to("#call", { keyframes: { rotation: [0, -1.6, 1.6, -1.2, 1.2, 0] }, duration: 0.42, ease: "none" }, c.callIn + d));
    tl.fromTo("#call-yes", { scale: 1 }, { scale: 1.12, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 5, immediateRender: false }, c.callIn + 0.2);
    tl.fromTo("#clock-cam", { scale: 1 }, { scale: 1.05, duration: c.splitIn + 0.5, ease: "sine.inOut" }, 0);
    // anime: a speed-line burst, a "!" and a sweat drop when the kindergarten calls
    {
      let wed = "";
      for (let i = 0; i < 72; i++) { const a = (i / 72) * Math.PI * 2, a2 = a + 0.018 + 0.02 * hash(i), r0 = 300 + 140 * hash(i + 3); wed += `<path d="M${(540 + Math.cos(a) * r0).toFixed(1)} ${(860 + Math.sin(a) * r0).toFixed(1)} L${(540 + Math.cos(a) * 1500).toFixed(1)} ${(860 + Math.sin(a) * 1500).toFixed(1)} L${(540 + Math.cos(a2) * 1500).toFixed(1)} ${(860 + Math.sin(a2) * 1500).toFixed(1)} Z" fill="#16101c"/>`; }
      $("#k1-body").insertAdjacentHTML("beforebegin", `<g id="fx-burst" opacity="0"><rect width="1080" height="1920" fill="#fbf6ea"/>${wed}</g>`);
      $("#clock-svg").insertAdjacentHTML("beforeend", `<g id="fx-bang" opacity="0"><path d="M796 548 L866 536 L842 694 L804 698 Z" fill="#ffd640" stroke="#16101c" stroke-width="8" stroke-linejoin="round"/><circle cx="820" cy="736" r="22" fill="#ffd640" stroke="#16101c" stroke-width="8"/></g>`);
      tl.fromTo("#fx-burst", { opacity: 0 }, { opacity: 1, duration: 0.06, immediateRender: false }, c.callIn);
      tl.to("#fx-burst", { opacity: 0, duration: 0.5, ease: "power2.in" }, c.callIn + 0.9);
      gsap.set("#fx-bang", { svgOrigin: "830 700" });
      tl.fromTo("#fx-bang", { opacity: 0, scale: 0.2, rotation: -20 }, { opacity: 1, scale: 1, rotation: 8, duration: 0.3, ease: "back.out(3)", immediateRender: false }, c.callIn + 0.05);
      tl.to("#fx-bang", { opacity: 0, duration: 0.3 }, c.splitIn - 0.1);
      tl.set("#k1-mouth", { opacity: 0 }, c.callIn + 0.12); tl.set("#k1-oh", { opacity: 1 }, c.callIn + 0.12);
      tl.fromTo("#k1-sweat", { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.3, immediateRender: false }, c.callIn + 0.4);
      tl.to("#clock-cam", { keyframes: { x: [0, -14, 12, -10, 8, -5, 0], y: [0, 6, -6, 4, -3, 2, 0] }, duration: 0.45, ease: "none" }, c.callIn);
    }
  }

  /* ================= 2. split screen: Kenan writes, Dino doesn't see ================= */
  {
    const CH = Z.chat, TOP = 1380;
    const rightBg = `<rect x="600" y="230" width="290" height="400" rx="10" fill="#4A6290"/><path d="M745 230 V630 M600 430 H890" stroke="#34466A" stroke-width="12"/>
      <circle cx="675" cy="320" r="30" fill="#F2EFE6" opacity=".55"/>
      <path d="M1030 ${TOP} L1030 1000 L975 960" stroke="#1E2A3F" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M925 920 L1025 970 L995 1020 Z" fill="#E8C46A"/><ellipse cx="965" cy="1000" rx="60" ry="22" fill="#FFE7A8" opacity=".25"/>
      <rect x="1000" y="${TOP - 14}" width="60" height="14" rx="6" fill="#1E2A3F"/>`;
    $("#split-svg").innerHTML = `<defs>
        <linearGradient id="dk-hd" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stop-color="#5A8BC0"/><stop offset="1" stop-color="#2E5482"/></linearGradient>
        <radialGradient id="dk-glow"><stop offset="0" stop-color="#F2EFE6" stop-opacity=".9"/><stop offset="1" stop-color="#F2EFE6" stop-opacity="0"/></radialGradient>
        <clipPath id="sp-lc"><rect width="540" height="1920"/></clipPath><clipPath id="sp-rc"><rect x="540" width="540" height="1920"/></clipPath>
      </defs>
      <g id="sp-l"><g clip-path="url(#sp-lc)">${tiles(0, 540, "c2")}
        ${kenanBust("k2", 270, 640, 1.75, TOP, "phone")}
        ${counter(0, 540, TOP, ["#9A6844", "#5E3A26"])}
        </g></g>
      <g id="sp-r"><g clip-path="url(#sp-rc)"><rect x="540" width="540" height="1920" fill="#34466A"/>${rightBg}
        ${torso(810, 660 + 112 * 1.75, 318, "url(#dk-hd)")}
        <path d="M778 872 L772 1080 M842 872 L848 1080" stroke="#E9E4D6" stroke-width="8" stroke-linecap="round"/>
        <g id="dk-all">${dinoPhones("dk", 810, 660, 1.75)}</g>
        ${counter(540, 1080, TOP, ["#8A5A3C", "#6B4129"])}
        <rect x="660" y="${TOP - 200}" width="320" height="194" rx="14" fill="#B8BDC4" stroke="#16101c" stroke-width="5"/><circle cx="820" cy="${TOP - 104}" r="14" fill="#D6DADF"/><rect x="648" y="${TOP - 10}" width="344" height="12" rx="6" fill="#9AA0A8"/>
        <ellipse id="dk-glow1" cx="598" cy="${TOP + 4}" rx="70" ry="18" fill="url(#dk-glow)" opacity="0"/>
        <g id="dk-phone"><rect x="556" y="${TOP - 22}" width="92" height="22" rx="7" fill="#1A1A1A"/><rect x="562" y="${TOP - 20}" width="80" height="4" rx="2" fill="#3A3A3A"/></g>
        <g id="dk-buzz" opacity="0" stroke="#F2EFE6" stroke-width="5" fill="none" stroke-linecap="round"><path d="M664 ${TOP - 30} q10 10 0 20"/><path d="M678 ${TOP - 36} q16 16 0 32"/></g></g></g>
      <rect x="530" width="20" height="1920" fill="#F2EFE6"/><rect x="524" width="6" height="1920" fill="#16101c"/><rect x="550" width="6" height="1920" fill="#16101c"/>`;
    // the two halves slide in over the clock
    tl.fromTo("#sp-l", { x: -560 }, { x: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, c.splitIn);
    tl.fromTo("#sp-r", { x: 560 }, { x: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, c.splitIn + 0.06);
    // Kenan types, eyes on the phone
    gsap.set(".k2-iris", { x: 6, y: 5 });
    blink("#k2-eyes", [c.splitIn + 1.2, c.sent + 0.9]);
    tl.to("#k2-brows", { y: 4, duration: 0.3 }, c.sent + 0.4);
    // the message is typed into a bubble above him
    const host = $("#bub-tx"), txt = CH.text, a = c.typeAt, b = c.sent - 0.2;
    fadeIn("#bub", a - 0.2, 0.3, 16);
    for (let i = 1; i <= txt.length; i++) {
      const s = document.createElement("span"); s.textContent = txt.slice(0, i); host.appendChild(s);
      flip(s, "visibility", "hidden", "inherit", a + (b - a) * (i - 0.5) / txt.length);
      if (i < txt.length) flip(s, "visibility", "inherit", "hidden", a + (b - a) * (i + 0.5) / txt.length);
    }
    tl.to("#bub", { keyframes: { scale: [1, 1.04, 1] }, duration: 0.3, ease: "power2.out" }, c.sent);
    $("#sent").innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F2EFE6" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-5px;margin-right:8px"><path d="M5 12.5 L10 17.5 L19 7"/></svg>${CH.sentLabel}`;
    fadeIn("#sent", c.sent + 0.3, 0.3, 8);
    // an envelope flies over the divider and lands on Dino's face-down phone
    const p0 = [440, 380], p1 = [700, 250], p2 = [602, TOP - 14];
    bake("#env", c.sent, c.land, (t) => { const u = ease("power1.inOut")(Math.min(1, Math.max(0, (t - c.sent) / (c.land - c.sent)))); const [x, y] = quad(p0, p1, p2, u); return { x: x - 43, y: y - 31, scale: lerp(1, 0.5, u), rotation: lerp(-8, 10, u), opacity: u > 0.92 ? (1 - u) / 0.08 : 1 }; }, 30);
    tl.set("#env", { opacity: 0 }, c.land + 0.01);
    [0, 0.55].forEach((d) => { tl.to("#dk-phone", { keyframes: { x: [0, -4, 4, -3, 3, 0] }, duration: 0.4, ease: "none" }, c.land + d); tl.fromTo("#dk-buzz", { opacity: 0 }, { opacity: 0.9, duration: 0.06, yoyo: true, repeat: 3, immediateRender: false }, c.land + d); });
    tl.fromTo("#dk-glow1", { opacity: 0 }, { opacity: 0.7, duration: 0.2, yoyo: true, repeat: 1, immediateRender: false }, c.land);
    // Dino nods to his music, eyes on the laptop — never on the phone
    gsap.set(".dk-iris", { x: 0, y: 6 });
    gsap.set("#dk-all", { svgOrigin: "810 880" });
    tl.fromTo("#dk-all", { rotation: -2 }, { rotation: 2, duration: 0.33, ease: "sine.inOut", yoyo: true, repeat: Math.ceil((c.doorIn - c.splitIn) / 0.33), immediateRender: false }, c.splitIn);
    blink("#dk-eyes", [c.splitIn + 0.8, c.land + 0.9]);
    // the clock pill on his side: time passes, nothing happens
    const [h0, m0] = CH.clock[0].split(":").map(Number), [h1, m1] = CH.clock[1].split(":").map(Number);
    const from = h0 * 60 + m0, to = h1 * 60 + m1, t0 = c.land + 0.3, t1 = c.doorIn - 0.15, steps = 8, tv = $("#pill-tv");
    $("#pill").style.left = "760px";
    for (let k = 0; k <= steps; k++) {
      const v = Math.round(from + (to - from) * k / steps), sp = document.createElement("span");
      sp.textContent = `${Math.floor(v / 60)}:${String(v % 60).padStart(2, "0")}`; tv.appendChild(sp);
      if (k === 0) gsap.set(sp, { visibility: "inherit" }); else flip(sp, "visibility", "hidden", "inherit", t0 + (t1 - t0) * k / steps);
      if (k < steps) flip(sp, "visibility", "inherit", "hidden", t0 + (t1 - t0) * (k + 1) / steps);
    }
    fadeIn("#pill", c.land + 0.1, 0.35, -16);
    // anime: music notes drift off Dino's headphones; Kenan breaks a sweat
    {
      const note = (x, y, i) => `<g id="fx-note${i}"><ellipse cx="${x}" cy="${y}" rx="16" ry="12" transform="rotate(-20 ${x} ${y})" fill="#ffd640" stroke="#16101c" stroke-width="5"/><path d="M${x + 13} ${y - 4} V${y - 64} Q${x + 32} ${y - 52} ${x + 36} ${y - 34}" fill="none" stroke="#16101c" stroke-width="6" stroke-linecap="round"/></g>`;
      $("#sp-r").insertAdjacentHTML("beforeend", `<g clip-path="url(#sp-rc)">${note(975, 520, 0)}${note(650, 470, 1)}${note(1000, 680, 2)}</g>`);
      [0, 1, 2].forEach((i) => bake(`#fx-note${i}`, c.splitIn, c.doorIn, (t) => { const p = ((t - c.splitIn) * 0.55 + i / 3) % 1; return { y: -p * 170, x: Math.sin(t * 3 + i) * 12, opacity: Math.sin(Math.PI * p) }; }, 15));
      tl.fromTo("#k2-sweat", { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.3, immediateRender: false }, c.sent + 0.5);
    }
  }

  /* ================= 3. + 6. the glass door ================= */
  function door(p, open) {
    let bricks = "";
    for (let r = 0; r < 54; r++) {
      const y = r * 36;
      bricks += `<path d="M0 ${y} H1080" stroke="#5E3226" stroke-width="3" opacity=".6"/>`;
      for (let k = 0; k < 13; k++) { const x = k * 90 + (r % 2 ? 45 : 0); bricks += `<path d="M${x} ${y} V${y + 36}" stroke="#5E3226" stroke-width="3" opacity=".6"/>`; if (hash(r * 13 + k + (open ? 7 : 0)) > 0.84) bricks += `<rect x="${x + 2}" y="${y + 2}" width="86" height="32" fill="#93533F" opacity=".5"/>`; }
    }
    const SIGN = open ? Z.door.open : Z.door.closed, DOT = open ? "#3FA35C" : "#D04A3A";
    const inside = open ? `<g clip-path="url(#${p}-glass)">
        <rect x="260" y="170" width="560" height="1140" fill="url(#${p}-warm)"/>
        ${Array.from({ length: 9 }, (_, i) => `<rect x="${260 + i * 64}" y="170" width="32" height="1140" fill="#357370" opacity=".22"/>`).join("")}
        <rect x="260" y="1150" width="560" height="160" fill="#EDE1C8" opacity=".75"/>
        <svg x="53" y="-17" width="842.4" height="1497.6" viewBox="0 0 1080 1920" overflow="visible">
          <path d="M300 1090 V540 A240 240 0 0 1 780 540 V1090 Z" fill="#D8E9E4" stroke="#C9A15A" stroke-width="18" opacity=".9"/>
          ${barberBody()}
          <rect x="395" y="880" width="290" height="520" rx="44" fill="#7E2E27"/>
          <rect x="515" y="1440" width="50" height="100" fill="#C9C9C9"/><ellipse cx="540" cy="1552" rx="130" ry="14" fill="#C9C9C9"/>
          ${client("client-b", dinoHead("cb", "smile"))}
          ${inkify(barberArm())}
        </svg>
        <rect x="260" y="170" width="560" height="1140" fill="#FFE7B0" opacity=".12"/></g>`
      : `<rect x="260" y="170" width="560" height="1140" fill="url(#${p}-dark)"/>
        <g clip-path="url(#${p}-glass)" fill="#0B1119" opacity=".6"><path d="M380 1310 V720 A160 160 0 0 1 700 720 V1310 Z"/><rect x="460" y="1000" width="160" height="240" rx="30"/></g>`;
    return `<defs>
        <linearGradient id="${p}-dark" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#34445A"/><stop offset="1" stop-color="#121A25"/></linearGradient>
        <linearGradient id="${p}-warm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E8580"/><stop offset="1" stop-color="#2E6461"/></linearGradient>
        <radialGradient id="${p}-lamp" cx="10%" cy="5%" r="70%"><stop offset="0" stop-color="#FFD9A0" stop-opacity="${open ? 0.35 : 0.3}"/><stop offset="1" stop-color="#FFD9A0" stop-opacity="0"/></radialGradient>
        <clipPath id="${p}-glass"><rect x="260" y="170" width="560" height="1140" rx="8"/></clipPath>
      </defs>
      <rect width="1080" height="1920" fill="#7A4434"/>${bricks}
      <rect x="190" y="90" width="700" height="1860" rx="10" fill="#1F3B3A"/><rect x="204" y="104" width="672" height="1832" rx="6" fill="none" stroke="#2C5250" stroke-width="6"/>
      ${inside}
      <path d="M300 170 L420 170 L270 900 L260 900 L260 360 Z" fill="#fff" opacity="${open ? 0.1 : 0.07}"/><path d="M640 170 L700 170 L470 1310 L420 1310 Z" fill="#fff" opacity="${open ? 0.07 : 0.05}"/>
      <rect x="260" y="170" width="560" height="1140" rx="8" fill="none" stroke="#C9A15A" stroke-width="6"/>
      <text x="540" y="1270" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="34" fill="#E8C46A" letter-spacing="6" opacity=".9">BRKO BARBER</text>
      <rect x="260" y="1340" width="560" height="620" fill="#24504D"/><rect x="300" y="1380" width="480" height="540" rx="8" fill="none" stroke="#1A3A38" stroke-width="10"/>
      <g id="${p}-handle"><rect x="740" y="900" width="44" height="20" rx="6" fill="#9C7A3C"/><rect x="740" y="1120" width="44" height="20" rx="6" fill="#9C7A3C"/><rect x="752" y="840" width="22" height="340" rx="11" fill="#C9A15A"/></g>
      <circle cx="540" cy="200" r="10" fill="#C9A15A"/>
      <g id="${p}-sign"><path d="M540 200 L400 252 M540 200 L680 252" stroke="#C9A15A" stroke-width="4"/>
        <rect x="324" y="248" width="432" height="124" rx="18" fill="#F2EFE6"/><rect x="336" y="260" width="408" height="100" rx="12" fill="none" stroke="#141414" stroke-opacity=".12" stroke-width="3"/>
        <circle cx="370" cy="310" r="15" fill="${DOT}"/><text x="560" y="328" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="52" fill="#141414" letter-spacing="1">${SIGN}</text></g>
      <rect width="1080" height="1920" fill="url(#${p}-lamp)"/>`;
  }
  // ---- 3. closed: Dino, seen from behind, hands on the glass, peeking in ----
  {
    const HX = 520, HY = 790, J = "#2E5482", SK = "#E9C3A5";
    let rain = "";
    for (let band = -1; band < 5; band++) for (let i = 0; i < 46; i++) {
      const x = -60 + 1200 * hash(i + 11), y = band * 480 + 480 * hash(i + 77), l = 40 + 40 * hash(i + 5);
      rain += `<path d="M${x.toFixed(0)} ${y.toFixed(0)} l-10 ${l.toFixed(0)}" stroke="#CFE0F0" stroke-width="3" stroke-linecap="round" opacity="${(0.35 + 0.4 * hash(i + 3)).toFixed(2)}"/>`;
    }
    // arms up: elbows out, hands flat on the glass on both sides of his face
    const armUp = (k) => `<path d="M${HX + k * 175} 1000 C${HX + k * 260} 960 ${HX + k * 250} 880 ${HX + k * 128} 812" stroke="${J}" stroke-width="64" fill="none" stroke-linecap="round"/>
      <ellipse cx="${HX + k * 112}" cy="790" rx="32" ry="42" fill="${SK}"/><path d="M${HX + k * 100} 754 v-12 M${HX + k * 114} 750 v-14 M${HX + k * 127} 755 v-11" stroke="${SK}" stroke-width="13" stroke-linecap="round"/>`;
    const armDown = (k) => `<path d="M${HX + k * 190} 1010 C${HX + k * 212} 1150 ${HX + k * 218} 1300 ${HX + k * 210} 1460" stroke="${J}" stroke-width="66" fill="none" stroke-linecap="round"/>`;
    $("#door-svg").innerHTML = door("d", false) + `
      <defs><linearGradient id="dn-jk" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stop-color="#5A8BC0"/><stop offset="1" stop-color="#2E5482"/></linearGradient>
        <linearGradient id="dn-hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A5638"/><stop offset=".62" stop-color="#4A3220"/><stop offset=".84" stop-color="#3B2718" stop-opacity=".9"/><stop offset="1" stop-color="#3B2718" stop-opacity="0"/></linearGradient>
        <radialGradient id="dn-skin" cx="45%" cy="40%" r="70%"><stop offset="0" stop-color="#F0CFB4"/><stop offset="1" stop-color="#D3A487"/></radialGradient>
        <clipPath id="dn-headClip"><ellipse cx="${HX}" cy="${HY}" rx="86" ry="98"/></clipPath></defs>
      <g id="dino">
        <g id="dn-up">${inkify(armUp(-1) + armUp(1))}</g>
        <g id="dn-down" opacity="0">${inkify(armDown(-1) + armDown(1))}</g>
        ${torso(HX, 906, 215, "url(#dn-jk)")}
        <path d="M${HX} 960 V1940" stroke="#000" stroke-opacity=".15" stroke-width="5"/>
        <g id="dn-head"><rect x="${HX - 40}" y="850" width="80" height="80" fill="#D3A487"/>
          <path d="M${HX - 70} 906 C${HX - 40} 932 ${HX + 40} 932 ${HX + 70} 906 L${HX + 76} 936 C${HX + 40} 960 ${HX - 40} 960 ${HX - 76} 936 Z" fill="#2A4C74"/>
          <ellipse cx="${HX - 86}" cy="${HY + 6}" rx="15" ry="25" fill="#D3A487" stroke="#16101c" stroke-width="5"/><ellipse cx="${HX + 86}" cy="${HY + 6}" rx="15" ry="25" fill="#D3A487" stroke="#16101c" stroke-width="5"/>
          <ellipse cx="${HX}" cy="${HY}" rx="86" ry="98" fill="#E8BE9C" stroke="#16101c" stroke-width="5"/>
          ${(() => { const pts = []; for (let i = 0; i <= 26; i++) { const u = i / 26, a = Math.PI * (0.95 + 1.1 * u), tip = i % 2 === 1, r = tip ? 124 + 8 * Math.sin(i * 1.3) : 96; pts.push([HX + Math.cos(a) * r * 0.95, HY - 14 + Math.sin(a) * r]); }
            for (let i = 0; i <= 10; i++) { const u = i / 10, x = HX + 84 - 168 * u, tip = i % 2 === 1; pts.push([x + (tip ? (u - 0.5) * 10 : 0), HY + (tip ? 70 : 42) - 10 * Math.abs(u - 0.5)]); }
            return `<path d="${Anime.poly(pts)}" fill="#5a3b26" stroke="#16101c" stroke-width="5" stroke-linejoin="round"/><path d="M${HX - 40} ${HY - 96} L${HX - 4} ${HY - 116} L${HX + 34} ${HY - 108} L${HX + 2} ${HY - 98} Z" fill="#8a6040"/>`; })()}</g>
        <ellipse cx="${HX - 136}" cy="752" rx="40" ry="50" fill="#fff" opacity="0" id="dn-fogL"/><ellipse cx="${HX + 136}" cy="752" rx="40" ry="50" fill="#fff" opacity="0" id="dn-fogR"/></g>
      <rect id="d-cool" width="1080" height="1920" fill="#1B2A48" opacity="0"/>
      <g id="rain" opacity="0">${rain}</g>`;
    $("#say").textContent = Z.door.say;
    const FZ = c.turn; // everything freezes here
    tl.fromTo("#door-cam", { scale: 1.07 }, { scale: 1, duration: FZ - c.doorIn, ease: "sine.out", immediateRender: false }, c.doorIn);
    fadeIn("#say", c.bubble, 0.35, 14);
    gsap.set("#d-sign", { svgOrigin: "540 200" });
    tl.fromTo("#d-sign", { rotation: 1.5 }, { rotation: -1.5, duration: 1.1, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, c.doorIn);
    // he leans in, looks left and right through the glass
    gsap.set("#dn-head", { svgOrigin: `${HX} 930` });
    tl.fromTo("#dn-head", { y: 0, scale: 1 }, { y: -10, scale: 0.97, duration: 0.5, ease: "power2.out", immediateRender: false }, c.doorIn + 0.1);
    tl.to("#dn-head", { keyframes: { rotation: [0, -4, -4, 4, 4, 0] }, duration: 1.4, ease: "sine.inOut" }, c.bubble + 0.4);
    // a knock on the glass: the right hand taps, the sign swings
    tl.to("#dn-up", { keyframes: { y: [0, -5, 0, -5, 0, -5, 0] }, duration: 0.5, ease: "none" }, c.rattle);
    tl.to("#d-sign", { keyframes: { rotation: [0, 4, -3, 2, -1, 0] }, duration: 1.4, ease: "none" }, c.rattle + 0.05);
    // he gives up: hands off the glass, head down, and walks off into the rain
    tl.to("#dn-up", { opacity: 0, duration: 0.2 }, c.headDown);
    tl.to("#dn-down", { opacity: 1, duration: 0.2 }, c.headDown);
    tl.to("#dn-head", { rotation: 3, y: 10, scale: 1, duration: 0.5, ease: "power2.inOut" }, c.headDown);
    fadeOut("#say", c.headDown, 0.25);
    const walk = FZ - c.leave;
    tl.to("#dino", { x: -330, duration: walk, ease: "power1.in" }, c.leave);
    tl.to("#dino", { keyframes: { y: [0, -16, 0, -16, 0, -16, 0] }, duration: walk, ease: "none" }, c.leave);
    tl.to("#rain", { opacity: 1, duration: 0.8 }, c.rainIn);
    tl.to("#d-cool", { opacity: 0.35, duration: 1.2 }, c.rainIn);
    const loops = Math.max(1, Math.floor((FZ - c.rainIn) / 0.45));
    tl.fromTo("#rain", { y: 0, x: 0 }, { y: 480, x: -100, duration: (FZ - c.rainIn) / loops, ease: "none", repeat: loops - 1, immediateRender: false }, c.rainIn);
    tl.set("#rain", { y: 160, x: -33 }, FZ); // the frozen frame: rain hangs in the air
    // anime: knock marks by his hand, gloom lines over his head when he gives up
    {
      const kx = HX + 168, ky = 770;
      const knock = [0, 1, 2].map((i) => { const a = -0.9 + i * 0.6; return `<path d="M${(kx + Math.cos(a) * 32).toFixed(1)} ${(ky + Math.sin(a) * 32).toFixed(1)} L${(kx + Math.cos(a) * 66).toFixed(1)} ${(ky + Math.sin(a) * 66).toFixed(1)}" stroke="#16101c" stroke-width="8" stroke-linecap="round"/>`; }).join("");
      let gloom = ""; for (let i = 0; i < 6; i++) { const x = HX - 75 + i * 30; gloom += `<path d="M${x} ${560 + (i % 2) * 20} q-9 18 0 36 q9 18 0 36" fill="none" stroke="#c9c2f0" stroke-width="7" stroke-linecap="round"/>`; }
      $("#dino").insertAdjacentHTML("beforeend", `<g id="fx-knock" opacity="0">${knock}</g><g id="fx-gloom" opacity="0">${gloom}</g>`);
      gsap.set("#fx-knock", { svgOrigin: `${kx} ${ky}` });
      [0, 0.17, 0.34].forEach((d) => tl.fromTo("#fx-knock", { opacity: 1, scale: 0.85 }, { opacity: 0, scale: 1.2, duration: 0.15, immediateRender: false }, c.rattle + d));
      tl.fromTo("#fx-gloom", { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.5, immediateRender: false }, c.headDown + 0.2);
    }
  }

  /* ================= 4. the turn: the moment freezes, goes grey, blurs — and the line comes in ================= */
  {
    const FZ = c.turn;
    tl.fromTo("#door-cam", { filter: "grayscale(0) blur(0px) brightness(1)" }, { filter: "grayscale(1) blur(0px) brightness(0.9)", duration: 0.45, ease: "power2.out", immediateRender: false }, FZ);
    tl.to("#door-cam", { scale: 1.03, duration: 0.35, ease: "power2.out" }, FZ);
    tl.to("#door-cam", { filter: "grayscale(1) blur(14px) brightness(0.8)", duration: 0.7, ease: "power2.inOut" }, FZ + 0.55);
    tl.fromTo("#tveil", { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "power2.inOut", immediateRender: false }, FZ + 0.55);
    $("#t1-in").textContent = T.lines.v07.text;
    const l2 = T.lines.v08.text, cut = l2.lastIndexOf(" "), last = l2.slice(cut + 1).replace(/\.$/, "");
    $("#t2-in").innerHTML = `${l2.slice(0, cut + 1)}<span style="position:relative;display:inline-block;isolation:isolate">${last}<span class="mk" id="t2-mk" style="left:-8px;right:-8px"></span></span>.`;
    gsap.set(["#t1-in", "#t2-in"], { yPercent: 110 });
    tl.fromTo("#t1-in", { yPercent: 110 }, { yPercent: 0, duration: 0.55, ease: "power3.out", immediateRender: false }, T.lines.v07.start - 0.1);
    tl.fromTo("#t2-in", { yPercent: 110 }, { yPercent: 0, duration: 0.55, ease: "power3.out", immediateRender: false }, c.turnLine2 - 0.1);
    tl.fromTo("#t2-mk", { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power3.inOut", immediateRender: false }, T.lines.v08.end - 0.25);
    tl.to(["#t1-in", "#t2-in"], { yPercent: -115, duration: 0.4, ease: "power2.in" }, c.demoIn - 0.4);
  }

  /* ================= 5. the app: both phones, the camera travels between them ================= */
  Screens.injectCss();
  const CREAM = "#F2EFE6";
  const svg = (d, s, col, w) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${col || CREAM}" stroke-width="${w || 2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const BELL = svg('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>', 20);
  const CAL = (s, col) => svg('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10 H20.5 M8 3 V7 M16 3 V7"/>', s, col);
  const XI = (s, col) => svg('<path d="M6 6 L18 18 M18 6 L6 18"/>', s, col, 2.4);
  const PIN = svg('<path d="M12 21 C7 15.5 5.5 12.5 5.5 9.8 C5.5 6 8.4 3.5 12 3.5 C15.6 3.5 18.5 6 18.5 9.8 C18.5 12.5 17 15.5 12 21 Z"/><circle cx="12" cy="9.8" r="2.3"/>', 16);
  const USER = svg('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', 14, "rgba(242,239,230,.6)");
  const INFO = svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>', 14, "rgba(242,239,230,.6)");
  const OK = svg('<path d="M5 12.5 L10 17.5 L19 7"/>', 16, "#141414", 2.8);
  const ARROW = svg('<path d="M5 12h14M13 6l6 6-6 6"/>', 18, "rgba(242,239,230,.7)");
  const logoSvg = (w, h) => $("#nd .ic svg").outerHTML.replace(/width="\d+" height="\d+"/, `width="${w}" height="${h}"`);
  const logo = logoSvg(22, 20);
  const COLS = ["#E8C46A", "#9FC2B8", "#E39A6E", "#B9A8D6", "#C9C4B8", "#F2EFE6", "#A7C7E7"];
  const TABICO = (d, on) => `<span style="height:44px;${on ? "padding:0 16px;border-radius:22px;background:#515151;gap:6px;" : "width:44px;"}display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;color:#fff">${svg(d, 18, on ? "#fff" : "rgba(242,239,230,.6)")}${on || ""}</span>`;
  const T_HOME = '<path d="M3 11 12 4l9 7v9H3z"/>', T_CAL = '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10 H20.5 M8 3 V7 M16 3 V7"/>', T_CHART = '<path d="M5 20V10M12 20V4M19 20v-7"/>', T_USER = '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>';
  const push = (id, title, body) => `<div class="push" id="${id}"><span class="pi">${logo}</span><div style="flex:1;min-width:0"><div class="r" style="gap:0"><span class="pt">${title}</span><span class="pw">${A.push.when}</span></div><div class="pb">${body}</div></div></div>`;
  const rows = (p, day) => day.rows.map(([tm, n, sv, pr], i) => `<div class="row" id="${p}${i}"><span class="tm">${tm}</span><div class="cd"><span class="hl"></span><span class="ring"></span><span class="av" style="background:${COLS[(i + n.length) % COLS.length]}">${n[0]}</span><div><div class="nm">${n}</div><div class="sv">${sv}</div></div><span class="pr"><span class="pv">${pr}</span>${p === "ra" && i === day.pick ? `<span class="wt">${A.waiting}</span>` : ""}</span></div></div>`).join("");

  const SH = A.sheet, PR = A.propose;
  const barberHTML = `<div class="ap" id="bA">
    <div class="r sp" style="position:absolute;left:18px;right:18px;top:58px;height:44px"><span style="font-size:28px;font-weight:700;letter-spacing:-.8px">Raspored</span><span class="bell">${BELL}<span class="badge">3</span></span></div>
    <div class="wk">${A.week.map(([k, n], i) => `<div class="wd" id="wd${i}"><span class="on" id="wdo${i}"></span><span class="k">${k}</span><span class="n">${n}</span></div>`).join("")}</div>
    <div class="dl r sp" id="dlA"><span style="font-size:15px;font-weight:700">${A.today.label}</span><span class="dim2 t" style="font-size:13px">${A.today.meta}</span></div>
    <div class="dl r sp" id="dlB" style="opacity:0"><span style="font-size:15px;font-weight:700">${A.tomorrow.label}</span><span class="dim2 t" style="font-size:13px">${A.tomorrow.meta}</span></div>
    <div class="rows" id="rowsA">${rows("ra", A.today)}</div>
    <div class="rows" id="rowsB" style="opacity:0">${rows("rb", A.tomorrow)}</div>
    <div class="tabs">${TABICO(T_HOME)}${TABICO(T_CAL, "Raspored")}${TABICO(T_CHART)}${TABICO(T_USER)}</div>
    <div class="toast" id="toast">${OK}${A.sentToast}</div>
    <div class="dim" id="dimB"></div>
    <div class="sheet" id="shA"><div class="grab"></div><div class="kick">${SH.kicker}</div>
      <div class="r" style="gap:12px;margin:12px 0 14px"><span class="av" style="width:52px;height:52px;font-size:22px;background:#E8C46A">D</span><div><div style="font-size:22px;font-weight:700;letter-spacing:-.4px">${SH.name}</div><div class="dim2" style="font-size:13px">${SH.since}</div></div></div>
      <div class="box">${SH.rows.map(([k, v]) => `<div class="ln"><span class="dim2">${k}</span><b class="t">${v}</b></div>`).join("")}</div>
      <div class="r" style="gap:10px;margin-top:14px"><span class="bt" id="shA-move">${CAL(18)}${SH.move}</span><span class="bt" style="color:#FF8A80">${XI(16, "#FF8A80")}${SH.cancel}</span></div>
      <div style="text-align:center;font-size:14px;font-weight:700;opacity:.75;margin-top:16px">${SH.noShow}</div></div>
    <div class="sheet" id="shB"><div class="grab"></div><div class="kick">${PR.kicker}</div><div class="h1">${PR.title}</div>
      <div class="r" style="gap:8px;margin-top:14px">${PR.chips.map((ch, i) => `<span class="chip" id="chp${i}"><span class="on"></span>${i === 3 ? `<span class="r" style="gap:6px">${CAL(14)}${ch}</span>` : ch}<span class="tx2">${ch}</span></span>`).join("")}</div>
      <div class="wheel" id="wheel"><div class="sel"></div>
        <div id="wa">${PR.timesToday.map((h, i) => `<div class="it" id="wa${i}">${h}</div>`).join("")}</div>
        <div id="wb" style="opacity:0">${PR.timesTomorrow.map((h, i) => `<div class="it" id="wb${i}">${h}</div>`).join("")}</div></div>
      <div style="position:relative;height:18px;margin-top:8px;font-size:13px;text-align:center" class="dim2"><span id="fn0" style="position:absolute;left:0;right:0">Samo slobodna vremena</span><span id="fn1" style="position:absolute;left:0;right:0;opacity:0">${PR.freeNote}</span></div>
      <div class="r dim2" style="gap:8px;margin-top:10px;font-size:13px">${USER}${PR.note}</div>
      <div class="bt main" id="shB-send" style="margin-top:14px">${PR.send}</div></div>
    ${push("pushB", A.pushB.title, A.pushB.body)}
    <div class="hi"></div></div>`;

  const HM = A.home, CHG = A.change;
  const tcard = (k, cls) => `<div class="tc ${cls}"><div class="k">${k[0]}</div><div class="v">${k[1]}</div><div class="d">${k[2]}</div></div>`;
  const clientHTML = `<div class="ap" id="cA"><div id="cHome">
    <div class="r sp" style="position:absolute;left:18px;right:18px;top:58px;height:42px">
      <span class="r" style="gap:8px;font-weight:700;font-size:16px"><span style="width:30px;height:30px;border-radius:8px;background:#F2EFE6;color:#141414;font-size:9px;font-weight:800;display:flex;align-items:center;justify-content:center;letter-spacing:.5px">BRKO</span>${A.shop}</span>
      <span class="bell">${BELL}<span class="badge">1</span></span></div>
    <div style="position:absolute;left:18px;top:112px;font-size:24px;font-weight:700;letter-spacing:-.6px">${HM.hello}</div>
    <div style="position:absolute;left:18px;right:18px;top:156px;height:340px;border-radius:30px;overflow:hidden">${Screens.portrait("kenan", 354, 340)}
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05) 20%,#0b0b0b 100%)"></div>
      <span class="chip" style="position:absolute;left:14px;top:14px;background:rgba(0,0,0,.45);font-size:12px">${HM.day}</span>
      <span class="chip" style="position:absolute;right:14px;top:14px;background:rgba(0,0,0,.45);font-size:12px">${HM.left}</span>
      <div style="position:absolute;left:18px;bottom:18px"><div class="t" style="font-size:64px;font-weight:800;letter-spacing:-2.5px;line-height:1">${HM.time}</div><div style="font-size:14px;opacity:.75;margin-top:4px">${HM.line}</div></div></div>
    <div class="r" style="position:absolute;left:18px;right:18px;top:510px;gap:8px">${[[CAL(16), HM.buttons[0]], [PIN, HM.buttons[1]], [XI(15), HM.buttons[2]]].map(([ic, l]) => `<span class="bt" style="height:48px;font-size:14px">${ic}${l}</span>`).join("")}</div>
    <div class="tabs">${TABICO(T_HOME, "Početna")}${TABICO(T_CAL)}${TABICO(T_USER)}</div></div>
    <div class="dim" id="dimC"></div>
    <div class="sheet" id="shC"><div class="grab"></div><div class="kick">${CHG.kicker}</div><div class="h1">${CHG.title}</div>
      <div class="r" style="gap:8px;margin-top:14px">${tcard(CHG.now, "")}${ARROW}${tcard(CHG.next, "nw")}</div>
      <div class="r dim2" style="gap:8px;margin-top:14px;font-size:13px">${INFO}${CHG.note}</div>
      <div class="r" style="gap:10px;margin-top:14px"><span class="bt">${CHG.decline}</span><span class="bt main" id="shC-ok">${CHG.accept}</span></div></div>
    ${Screens.done()}
    ${push("pushC", A.push.title, A.push.body)}
    <div class="hi"></div></div>`;

  const pb = IPhone.create($("#hostB"), { id: "pb", time: "16:44", battery: 58 });
  const pc = IPhone.create($("#hostC"), { id: "pc", time: "16:46", battery: 72 });
  [pb, pc].forEach((p) => { p.home.style.display = "none"; });
  pb.content.innerHTML = barberHTML;
  pc.content.innerHTML = clientHTML;
  const fingers = {};
  [[pb, "b"], [pc, "c"]].forEach(([p, k]) => {
    const t = document.createElement("div"); t.className = "touch"; t.id = `touch-${k}`;
    const r = document.createElement("div"); r.className = "ripple"; r.id = `ripple-${k}`;
    p.screen.append(t, r); gsap.set([t, r], { xPercent: -50, yPercent: -50 });
    fingers[k] = { t, r, ap: p.content.querySelector(".ap") };
  });
  function at(sel, k) {
    const el = $(sel), ap = fingers[k].ap;
    let x = 0, y = 0, e = el;
    while (e && e !== ap) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; }
    return [x + el.offsetWidth / 2, y + el.offsetHeight / 2];
  }
  function tap(k, t, sel, btn) {
    const { t: touch, r: ripple } = fingers[k], [x, y] = at(sel, k);
    tl.set(touch, { x, y }, t - 0.24);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.16, ease: "power2.out", immediateRender: false }, t - 0.24);
    tl.to(touch, { scale: 0.82, duration: 0.08, ease: "power2.out" }, t - 0.06);
    if (btn) tl.to(btn, { scale: 0.965, duration: 0.08, ease: "power2.out" }, t - 0.06);
    tl.to(touch, { scale: 1.1, opacity: 0, duration: 0.24, ease: "power2.out" }, t + 0.06);
    tl.set(ripple, { x, y }, t + 0.04);
    tl.fromTo(ripple, { opacity: 0.7, scale: 1 }, { opacity: 0, scale: 2.4, duration: 0.4, ease: "power2.out", immediateRender: false }, t + 0.04);
    if (btn) tl.to(btn, { scale: 1, duration: 0.3, ease: "back.out(2)" }, t + 0.06);
  }
  function drag(k, t, dur, x0, y0, x1, y1) {
    const touch = fingers[k].t;
    tl.set(touch, { x: x0, y: y0 }, t - 0.16);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 0.9, duration: 0.14, ease: "power2.out", immediateRender: false }, t - 0.16);
    tl.to(touch, { x: x1, y: y1, duration: dur, ease: "power1.inOut" }, t);
    tl.to(touch, { opacity: 0, scale: 1.15, duration: 0.18, ease: "power2.out" }, t + dur);
  }

  // phones inside their hosts: big, lower while the top of the screen matters, higher while a bottom sheet is open
  const PS = 1.5, PY = -205, PY_UP = PY;
  const pan = () => {}; // the phones never move inside their frame
  gsap.set([pb.root, pc.root], { scale: PS, y: PY, x: 0 });
  // the camera over the stage: overview (both phones) / close on Kenan / close on Dino
  const OV = 0.46, CAM = { ov: { x: 540 - 1080 * OV, y: 840 - (960 + PY) * OV, scale: OV }, b: { x: 0, y: 0, scale: 1 }, c: { x: -1080, y: 0, scale: 1 } };
  const cam = (t, to, d, e) => tl.to("#stage", Object.assign({ duration: d, ease: e || "power3.inOut" }, CAM[to]), t);
  gsap.set("#stage", CAM.ov);
  tl.fromTo("#stage", { x: 540 - 1080 * 1.25, y: 960 - (960 + PY) * 1.25 + 40, scale: 1.25 }, Object.assign({ duration: 0.7, ease: "power3.out", immediateRender: false }, CAM.ov), c.demoIn);
  tl.fromTo(["#demo-bg", "#grid"], { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.inOut", immediateRender: false }, c.demoIn);
  const faceIcon = (id, look, col) => `<svg viewBox="12 8 176 176" width="100" height="100" aria-hidden="true"><circle cx="100" cy="96" r="88" fill="${col}"/>${People.face(Object.assign({ id, cx: 100, cy: 104, s: 0.74, mouth: "smile", neck: 135 }, look))}</svg>`;
  const tag = (sel, [, name, role], icon) => { $(sel).innerHTML = `<div class="p"><span class="a" style="overflow:hidden;background:none">${icon}</span><span class="n">${name}</span><span class="r">· ${role}</span></div>`; };
  tag("#tagB", Z.tags.barber, faceIcon("tgk", KENAN, "#D6A94A")); tag("#tagC", Z.tags.client, faceIcon("tgd", DINO, "#9FC2B8"));
  fadeIn(["#tagB", "#tagC"], c.demoIn + 0.4, 0.4, 40);
  fadeOut(["#tagB", "#tagC"], c.zoomB, 0.25);
  cam(c.zoomB, "b", 0.75);

  // ---- Kenan: Raspored → Dino → Pomjeri → tomorrow 17:30 → send ----
  gsap.set("#wdo2", { opacity: 1 });
  gsap.set(["#shA", "#shB"], { y: 620 });
  gsap.set(["#pushB", "#pushC"], { y: -150 });
  gsap.set("#chp0 .on", { opacity: 1 }); gsap.set("#chp0 .tx2", { opacity: 1 });
  tl.fromTo(`#ra${A.today.pick} .ring`, { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, c.rowTap - 0.05);
  tap("b", c.rowTap, `#ra${A.today.pick} .cd`, `#ra${A.today.pick} .cd`);
  tl.to("#dimB", { opacity: 0.55, duration: 0.3 }, c.rowTap + 0.1);
  tl.to("#shA", { y: 0, duration: 0.5, ease: "power3.out" }, c.rowTap + 0.1);
  pan(pb.root, c.rowTap + 0.1, PY_UP);
  tap("b", c.moveTap, "#shA-move", "#shA-move");
  tl.to("#shA", { opacity: 0, duration: 0.18 }, c.moveTap + 0.12);
  tl.fromTo("#shB", { y: 140, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power3.out", immediateRender: false }, c.moveTap + 0.15);
  const ROW = 44;
  const pose = (i, pos) => { const d = Math.abs(i - pos); return { y: 78 + (i - pos) * ROW, scale: d < 1 ? lerp(1.3, 0.95, d) : d < 2 ? lerp(0.95, 0.8, d - 1) : 0.78, opacity: d < 1 ? lerp(1, 0.55, d) : d < 2 ? lerp(0.55, 0.25, d - 1) : Math.max(0, 0.25 - (d - 2) * 0.25) }; };
  PR.timesToday.forEach((_, i) => gsap.set(`#wa${i}`, pose(i, 2)));
  PR.timesTomorrow.forEach((_, i) => gsap.set(`#wb${i}`, pose(i, 1)));
  tap("b", c.dayTap, "#chp1", "#chp1");
  [["#chp0", 0], ["#chp1", 1]].forEach(([q, on]) => { tl.to(`${q} .on`, { opacity: on, duration: 0.18 }, c.dayTap + 0.04); tl.to(`${q} .tx2`, { opacity: on, duration: 0.18 }, c.dayTap + 0.04); });
  tl.to("#wa", { opacity: 0, duration: 0.15 }, c.dayTap + 0.05);
  tl.to("#wb", { opacity: 1, duration: 0.2 }, c.dayTap + 0.12);
  const wy = at("#wheel", "b")[1];
  drag("b", c.timeFlick, 0.4, 195, wy + 60, 195, wy - 40);
  const wpos = driver([[c.timeFlick, 1], [c.timeFlick + 0.4, 2.4, "power1.in"], [c.timeFlick + 1.2, PR.pick, "power3.out"]]);
  PR.timesTomorrow.forEach((_, i) => bake(`#wb${i}`, c.timeFlick, c.timeFlick + 1.2, (t) => pose(i, wpos(t)), 60));
  flip("#fn0", "opacity", 1, 0, c.timeFlick + 1.25); flip("#fn1", "opacity", 0, 1, c.timeFlick + 1.25);
  tap("b", c.sendTap, "#shB-send", "#shB-send");
  tl.to("#shB", { y: 620, duration: 0.35, ease: "power3.in" }, c.sendTap + 0.15);
  tl.to("#dimB", { opacity: 0, duration: 0.3 }, c.sendTap + 0.2);
  pan(pb.root, c.sendTap + 0.15, PY);
  tl.fromTo("#toast", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out", immediateRender: false }, c.sendTap + 0.45);
  tl.to("#toast", { opacity: 0, duration: 0.25 }, c.flyBack + 0.6);
  tl.to(`#ra${A.today.pick} .pv`, { opacity: 0, duration: 0.15 }, c.sendTap + 0.55);
  tl.fromTo(`#ra${A.today.pick} .wt`, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: false }, c.sendTap + 0.6);
  tl.to(`#ra${A.today.pick} .ring`, { opacity: 0, duration: 0.3 }, c.sendTap + 0.6);

  // ---- the proposal flies over to Dino's phone, the camera follows ----
  const F = Z.fly;
  $("#flyA").innerHTML = `<span class="ic">${logoSvg(64, 58)}</span><div><div class="k">${F.ask}</div><div class="v">${F.askWhen}</div></div>`;
  $("#flyB").innerHTML = `<span class="ic">${svg('<path d="M5 12.5 L10 17.5 L19 7"/>', 60, "#2F6B52", 3)}</span><div><div class="k">${F.ok}</div><div class="v">${F.okWhen}</div></div>`;
  function flight(sel, t, from, ctrl, to) {
    const d = 1.0;
    bake(sel, t, t + d, (tt) => { const u = ease("power2.inOut")(Math.min(1, Math.max(0, (tt - t) / d))); const [x, y] = quad(from, ctrl, to, u); return { x, y, scale: u < 0.5 ? lerp(0.55, 1.05, u * 2) : lerp(1.05, 0.7, (u - 0.5) * 2), rotation: lerp(-6, 4, u), opacity: u < 0.08 ? u / 0.08 : u > 0.9 ? (1 - u) / 0.1 : 1 }; }, 30);
    tl.set(sel, { opacity: 0 }, t + d + 0.01);
  }
  flight("#flyA", c.fly, [540, 1160], [1080, 60], [1620, 330]);
  cam(c.fly, "c", 1.0, "power2.inOut");
  tl.fromTo("#pushC", { y: -150, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "expo.out", immediateRender: false }, c.banner);
  tap("c", c.bannerTap, "#pushC", "#pushC");
  tl.to("#pushC", { y: -170, opacity: 0, duration: 0.3, ease: "power3.in" }, c.bannerTap + 0.12);
  tl.to("#dimC", { opacity: 0.55, duration: 0.3 }, c.bannerTap + 0.15);
  gsap.set("#shC", { y: 460 });
  tl.to("#shC", { y: 0, duration: 0.5, ease: "power3.out" }, c.bannerTap + 0.15);
  pan(pc.root, c.bannerTap + 0.15, PY_UP);
  tap("c", c.acceptTap, "#shC-ok", "#shC-ok");
  tl.to("#shC", { y: 460, duration: 0.3, ease: "power3.in" }, c.acceptTap + 0.15);
  tl.to(["#cHome", "#dimC"], { opacity: 0, duration: 0.25 }, c.acceptTap + 0.25);
  pan(pc.root, c.acceptTap + 0.2, PY);
  {
    const tb = c.acceptTap + 0.3, q = (s) => `#done ${s}`;
    tl.fromTo("#done", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, immediateRender: false }, tb);
    [[".rise", 0.1], [".rise2", 0.16], [".rise3", 0.24], [".rise4", 0.32]].forEach(([s, d]) => tl.fromTo(q(s), { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out", immediateRender: false }, tb + d));
    const tick = $("#dn-tick"), len = tick.getTotalLength();
    gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    tl.to(tick, { strokeDashoffset: 0, duration: 0.32, ease: "power2.inOut" }, tb + 0.24);
  }
  // ---- "Prihvaćeno" flies back to Kenan ----
  flight("#flyB", c.flyBack, [1620, 1160], [1080, 60], [540, 330]);
  cam(c.flyBack, "b", 1.0, "power2.inOut");
  tl.fromTo("#pushB", { y: -150, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "expo.out", immediateRender: false }, c.bannerB);
  tl.to("#pushB", { y: -170, opacity: 0, duration: 0.3, ease: "power3.in" }, c.dayB - 0.3);
  tap("b", c.dayB, "#wd3", "#wd3");
  tl.to("#wdo2", { opacity: 0, duration: 0.2 }, c.dayB + 0.05); tl.to("#wdo3", { opacity: 1, duration: 0.2 }, c.dayB + 0.05);
  tl.to("#dlA", { opacity: 0, duration: 0.15 }, c.dayB + 0.05); tl.to("#dlB", { opacity: 1, duration: 0.2 }, c.dayB + 0.15);
  tl.to("#rowsA", { opacity: 0, x: -24, duration: 0.18, ease: "power2.in" }, c.dayB + 0.05);
  tl.fromTo("#rowsB", { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, c.dayB + 0.2);
  const nr = `#rb${A.tomorrow.pick}`;
  tl.fromTo(`${nr} .hl`, { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, c.dayB + 0.45);
  tl.fromTo(`${nr} .ring`, { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, c.dayB + 0.45);
  tl.fromTo(`${nr} .cd`, { scale: 1 }, { scale: 1.04, duration: 0.25, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, c.dayB + 0.45);
  // ---- pull back: both phones, both on Thursday 17:30, joined ----
  cam(c.twoUp, "ov", 0.75, "power3.inOut");
  fadeIn(["#tagB", "#tagC"], c.twoUp + 0.45, 0.35, 30);
  $("#lb").innerHTML = `<div class="p"><span class="ok">${svg('<path d="M5 12.5 L10 17.5 L19 7"/>', 56, "#E8C46A", 3)}</span>${Z.tags.link}</div>`;
  const lp = $("#link-path");
  gsap.set(lp, { opacity: 0 });
  tl.fromTo(lp, { opacity: 0, strokeDashoffset: 0 }, { opacity: 1, strokeDashoffset: -60, duration: 0.5, ease: "none", immediateRender: false }, c.twoUp + 0.6);
  tl.to(lp, { strokeDashoffset: -240, duration: 2, ease: "none" }, c.twoUp + 1.1);
  tl.fromTo("#lb", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.8)", immediateRender: false }, c.twoUp + 0.7);
  // anime: speed lines behind the flying cards, a burst of stars when Dino accepts
  {
    let sl = "";
    for (let i = 0; i < 64; i++) { const a = (i / 64) * Math.PI * 2, a2 = a + 0.02, r0 = 420 + 200 * hash(i + 1); sl += `<path d="M${(540 + Math.cos(a) * r0).toFixed(1)} ${(900 + Math.sin(a) * r0).toFixed(1)} L${(540 + Math.cos(a) * 1600).toFixed(1)} ${(900 + Math.sin(a) * 1600).toFixed(1)} L${(540 + Math.cos(a2) * 1600).toFixed(1)} ${(900 + Math.sin(a2) * 1600).toFixed(1)} Z" fill="#F2EFE6"/>`; }
    $("#demo-bg").insertAdjacentHTML("afterend", `<svg id="fx-speed" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0" aria-hidden="true">${sl}</svg>`);
    [c.fly, c.flyBack].forEach((f) => { tl.fromTo("#fx-speed", { opacity: 0 }, { opacity: 0.2, duration: 0.2, immediateRender: false }, f + 0.05); tl.to("#fx-speed", { opacity: 0, duration: 0.3 }, f + 0.8); });
    const star = (x, y, r) => `<path d="M${x} ${y - r} L${x + r * 0.25} ${y - r * 0.25} L${x + r} ${y} L${x + r * 0.25} ${y + r * 0.25} L${x} ${y + r} L${x - r * 0.25} ${y + r * 0.25} L${x - r} ${y} L${x - r * 0.25} ${y - r * 0.25} Z" fill="#ffd640" stroke="#16101c" stroke-width="8" stroke-linejoin="round"/>`;
    $("#hostC").insertAdjacentHTML("afterend", `<svg viewBox="0 0 2160 1920" style="position:absolute;left:0;top:0;width:2160px;height:1920px;overflow:visible" aria-hidden="true"><g id="fx-stars" opacity="0">${[[1290, 520, 62], [1950, 600, 70], [1350, 1180, 52], [1910, 1130, 58], [1620, 150, 48]].map(([x, y, r]) => star(x, y, r)).join("")}</g></svg>`);
    gsap.set("#fx-stars", { svgOrigin: "1620 760" });
    tl.fromTo("#fx-stars", { opacity: 0, scale: 0.5, rotation: -15 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.35, ease: "back.out(2.5)", immediateRender: false }, c.acceptTap + 0.2);
    tl.to("#fx-stars", { opacity: 0, scale: 1.15, duration: 0.35 }, c.acceptTap + 1.0);
  }

  /* ================= 6. the next day: the same door, open, Dino in the chair ================= */
  {
    $("#open-svg").innerHTML = door("o", true);
    tl.fromTo("#open-cam", { scale: 1 }, { scale: 1.07, duration: c.endIn - c.shopAgain, ease: "sine.inOut", immediateRender: false }, c.shopAgain);
    gsap.set("#o-sign", { svgOrigin: "540 200" });
    tl.fromTo("#o-sign", { rotation: -2 }, { rotation: 2, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: Math.ceil((c.endIn - c.shopAgain) / 1.2), immediateRender: false }, c.shopAgain);
    const a = c.shopAgain, b = c.endIn;
    bake("#br-arm", a, b, (t) => ({ rotation: 4 * Math.sin(2 * Math.PI * t / 1.3) + 1.4 * Math.sin(2 * Math.PI * t / 0.37), svgOrigin: "716 846" }));
    bake("#clipper", a, b, (t) => ({ x: (hash(Math.floor(t * 24)) - 0.5) * 3, y: (hash(Math.floor(t * 24) + 9) - 0.5) * 3 }), 24);
    gsap.set(".br-iris", { x: -4, y: 3 });
    blink("#br-eyes", [a + 0.9, a + 2.8]);
    blink("#cb-eyes", [a + 1.6, a + 3.3]);
    tl.to(".cb-iris", { x: 2, y: -1, duration: 0.3 }, a + 0.7);
    const N = Z.nextDay;
    $("#nd-a").textContent = N.day.split(" · ")[0]; $("#nd-b").textContent = N.day.split(" · ")[1]; $("#nd-c").textContent = `${N.name} · ${N.what}`; $("#nd-tag").textContent = N.tag;
    tl.fromTo("#nd", { opacity: 0, y: 40, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.6)", immediateRender: false }, c.happy - 0.2);
    // anime sparkles around a happy Dino
    {
      const SP = [[380, 560, 28], [585, 520, 22], [360, 730, 20], [600, 690, 26]];
      const sp = (x, y, r) => `<path d="M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r} Z" fill="#fff6c4" stroke="#16101c" stroke-width="4" stroke-linejoin="round"/>`;
      $("#open-svg").insertAdjacentHTML("beforeend", `<g>${SP.map(([x, y, r], i) => `<g id="fx-sp${i}">${sp(x, y, r)}</g>`).join("")}</g>`);
      SP.forEach(([x, y], i) => { gsap.set(`#fx-sp${i}`, { svgOrigin: `${x} ${y}`, scale: 0 }); tl.fromTo(`#fx-sp${i}`, { scale: 0, rotation: 0 }, { keyframes: { scale: [0, 1.2, 0.8, 1.1, 0], rotation: [0, 45, 90, 135, 180] }, duration: 1.4, ease: "none", repeat: 1, immediateRender: false }, c.happy - 0.4 + i * 0.25); });
    }
  }

  /* ================= 7. end card ================= */
  {
    const X = Z.endCard;
    $("#e-word").textContent = X.word; $("#e-l0").textContent = X.lines[0]; $("#e-l1").textContent = X.lines[1]; $("#e-url").textContent = X.url;
    const strokes = [...document.querySelectorAll("#e-logo path")];
    const lens = strokes.map((p) => p.getTotalLength()), maxLen = Math.max(...lens);
    const t0 = c.endLogo, span = X.drawDuration - X.drawStagger * (strokes.length - 1);
    strokes.forEach((p, i) => {
      gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 50}`, strokeDashoffset: lens[i], opacity: 0 });
      tl.set(p, { opacity: 1 }, t0 + i * X.drawStagger);
      tl.to(p, { strokeDashoffset: 0, duration: span * (0.55 + 0.45 * lens[i] / maxLen), ease: "power3.inOut" }, t0 + i * X.drawStagger);
    });
    tl.fromTo("#e-logo", { scale: 0.86, y: 14 }, { scale: 1, y: 0, duration: X.drawDuration + 0.35, ease: "expo.out", immediateRender: false }, t0);
    fadeIn("#e-word", t0 + 0.7, 0.5, 28);
    fadeIn("#e-l0", c.endLines - 0.05, 0.45, 28);
    fadeIn("#e-l1", c.endLine2, 0.45, 28);
    fadeIn("#e-url", c.endUrl, 0.5, 20);
    [[120, -80, 4.2], [-140, 90, 5.1], [90, 120, 3.7]].forEach(([dx, dy, d], k) => {
      tl.fromTo(`#eglow${k}`, { x: 0, y: 0, scale: 1 }, { x: dx, y: dy, scale: 1.15, duration: d, ease: "sine.inOut", yoyo: true, repeat: Math.ceil((TOTAL - c.endIn) / d), immediateRender: false }, c.endIn);
    });
  }

  /* ================= subtitles: solid box, just below the centre ================= */
  {
    const host = $("#caps");
    T.caps.forEach(([a, b, text], i) => {
      const w = document.createElement("div");
      w.className = "capw"; w.id = `cap${i}`;
      w.innerHTML = `<div class="cap">${text}</div>`;
      host.appendChild(w);
      tl.fromTo(w, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12, ease: "power1.out", immediateRender: false }, a);
      tl.to(w, { autoAlpha: 0, duration: 0.12, ease: "power1.in" }, Math.max(a + 0.2, b - 0.12));
    });
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
