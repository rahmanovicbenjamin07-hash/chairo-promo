/* "Zakazivanje" — the whole film on one paused root timeline ("main").
   Every time comes from timing.js (voice-driven cues, see config.js → cues). */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, K = Z.colors, C = window.CHAIRO, B = C.booking;
  const $ = (s) => document.querySelector(s);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, p) => a + (b - a) * p;
  const ease = (name) => gsap.parseEase(name);
  const W = (id, word) => { const l = T.lines[id], i = l.text.indexOf(word); return l.times[Math.max(0, i)]; };
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const TOTAL = T.total;

  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);

  function bake(target, t0, t1, fn, fps) {
    const n = Math.max(1, Math.ceil((t1 - t0) * (fps || 30)));
    const dt = (t1 - t0) / n;
    const first = fn(t0);
    tl.set(target, first, t0);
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

  /* ================= people (flat, faceless + dot eyes) ================= */
  function clientHead(id) {
    return People.face({ id, cx: 540, cy: 852, s: 1, skin: ["#F0CFB4", "#D3A487"], hair: "quiff", hairColor: ["#7A5638", "#3B2718"], iris: "#5A4030", mouth: "neutral", neck: 125 });
  }
  const SKIN_BR = ["#E3BE9E", "#BF9373"];
  function barberBody() {
    return `<g id="barber">
      <defs>
        <linearGradient id="shirtG" x1="0" y1="0" x2="1" y2="0.2"><stop offset="0" stop-color="#D6A94A"/><stop offset="1" stop-color="#A87A25"/></linearGradient>
        <linearGradient id="apronG" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stop-color="#5A4434"/><stop offset="1" stop-color="#33271E"/></linearGradient>
      </defs>
      <!-- his other arm, down by his side, a comb in the hand -->
      <path d="M884 850 C912 920 922 1000 914 1062" stroke="#A87A25" stroke-width="56" stroke-linecap="round" fill="none"/>
      <path d="M886 1030 L918 1080" stroke="#D6A94A" stroke-width="60" stroke-linecap="butt"/>
      <path d="M912 1074 C908 1130 898 1176 886 1210" stroke="${SKIN_BR[1]}" stroke-width="38" stroke-linecap="round" fill="none"/>
      <rect x="846" y="1196" width="16" height="92" rx="4" fill="#141414" transform="rotate(-18 854 1242)"/>
      <ellipse cx="884" cy="1224" rx="24" ry="28" fill="${SKIN_BR[0]}"/><path d="M866 1214 q18 -6 34 2 M866 1228 q18 -6 34 2" stroke="#000" stroke-opacity=".15" stroke-width="3" fill="none"/>
      <!-- torso, shirt -->
      <path d="M694 848 C700 806 744 790 792 788 C840 790 884 806 890 848 L912 1560 L672 1560 Z" fill="url(#shirtG)"/>
      <path d="M766 790 L792 836 L776 786 Z M818 790 L792 836 L808 786 Z" fill="#8C6420"/>
      <!-- leather apron: straps, stitching, pocket with scissors + comb -->
      <path d="M720 886 L864 886 L886 1560 L698 1560 Z" fill="url(#apronG)"/>
      <path d="M732 900 L852 900 L872 1550 L712 1550 Z" fill="none" stroke="#8A6E58" stroke-width="2.5" stroke-dasharray="7 6" opacity=".7"/>
      <path d="M730 890 C736 852 748 816 762 796 M854 890 C848 852 836 816 822 796" stroke="#2A2019" stroke-width="13" fill="none" stroke-linecap="round"/>
      <circle cx="731" cy="892" r="5" fill="#C9A15A"/><circle cx="853" cy="892" r="5" fill="#C9A15A"/>
      <g fill="none" stroke="#B8B8B8" stroke-width="5"><circle cx="772" cy="996" r="11"/><circle cx="796" cy="996" r="11"/></g>
      <path d="M816 1006 L820 960 M824 1006 L828 962 M832 1006 L836 964 M840 1006 L844 966" stroke="#141414" stroke-width="4" stroke-linecap="round"/>
      <rect x="752" y="1004" width="104" height="76" rx="8" fill="#2E231B"/><path d="M758 1012 L850 1012" stroke="#8A6E58" stroke-width="2" stroke-dasharray="6 5" opacity=".7"/>
      ${People.face({ id: "br", cx: 792, cy: 660, s: 0.88, skin: SKIN_BR, hair: "crop", hairColor: ["#4A3628", "#21170F"], iris: "#3E2C20", beard: true, mouth: "neutral", neck: 150 })}
    </g>`;
  }
  function barberArm() {
    return `<g id="br-arm">
      <defs><linearGradient id="clipG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3A3A3A"/><stop offset=".45" stop-color="#1C1C1C"/><stop offset="1" stop-color="#0E0E0E"/></linearGradient></defs>
      <path d="M716 846 L668 992" stroke="#C8963A" stroke-width="58" stroke-linecap="round"/>
      <path d="M728 852 L684 994" stroke="#A87A25" stroke-width="20" stroke-linecap="round"/>
      <path d="M676 970 L662 1010" stroke="#D6A94A" stroke-width="64" stroke-linecap="butt"/>
      <path d="M664 992 L634 902" stroke="${SKIN_BR[0]}" stroke-width="40" stroke-linecap="round"/>
      <path d="M674 990 L646 904" stroke="${SKIN_BR[1]}" stroke-width="13" stroke-linecap="round"/>
      <g transform="translate(612 846) rotate(-38)"><g id="clipper">
        <rect x="-22" y="-78" width="44" height="132" rx="18" fill="url(#clipG)"/>
        <rect x="-20" y="-96" width="40" height="22" rx="4" fill="#CFCFCF"/>
        <path d="M-18 -96 L18 -96" stroke="#7A7A7A" stroke-width="3" stroke-dasharray="2 3"/>
        <rect x="-8" y="-46" width="16" height="26" rx="5" fill="#5A5A5A"/><circle cx="0" cy="-12" r="3" fill="#6FD08C"/>
        <path d="M0 54 C4 80 -6 100 4 124" stroke="#1A1A1A" stroke-width="6" fill="none"/>
      </g></g>
      <path d="M612 864 C606 884 616 906 636 908 C656 908 664 890 660 870 C656 852 624 846 612 864 Z" fill="${SKIN_BR[0]}"/>
      <path d="M616 872 q10 -4 20 2 M614 884 q11 -4 22 2 M618 896 q10 -3 19 2" stroke="#000" stroke-opacity=".16" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M650 866 C660 852 652 838 640 842" stroke="${SKIN_BR[0]}" stroke-width="14" stroke-linecap="round" fill="none"/>
    </g>`;
  }
  function shopSVG() {
    const tiles = [];
    for (let r = 0; r < 4; r++) for (let k = 0; k < 13; k++) tiles.push(`<rect x="${k * 90 - 40}" y="${1560 + r * 90}" width="90" height="90" fill="${(r + k) % 2 ? "#C4A77A" : "#EDE1C8"}"/>`);
    const stripes = [];
    for (let i = -2; i < 12; i++) stripes.push(`<path d="M80 ${360 + i * 40} L140 ${330 + i * 40} L140 ${350 + i * 40} L80 ${380 + i * 40} Z" fill="${i % 2 ? "#C8402F" : "#2B4A8A"}"/>`);
    const specks = [];
    for (let i = 0; i < 12; i++) specks.push(`<circle class="sp" id="sp${i}" cx="0" cy="0" r="${3 + (i % 3)}" fill="#6B4A2E" opacity="0"/>`);
    // wallpaper: teal stripes with a small gold motif
    let paper = "";
    for (let x = 0; x < 1080; x += 72) {
      paper += `<rect x="${x}" y="0" width="36" height="1180" fill="#357370"/>`;
      for (let y = 40 + ((x / 72) % 2) * 60; y < 1180; y += 120) paper += `<path d="M${x + 54} ${y - 9} L${x + 63} ${y} L${x + 54} ${y + 9} L${x + 45} ${y} Z" fill="#C9A15A" opacity=".55"/>`;
    }
    // wood wainscot panels
    let panels = "";
    for (let x = 20; x < 1080; x += 180) panels += `<rect x="${x}" y="1222" width="150" height="300" rx="6" fill="#7E4F33" stroke="#A9744C" stroke-width="5"/>`;
    // bottles on the side shelf
    const bottle = (x, col, h) => `<rect x="${x}" y="${860 - h}" width="34" height="${h}" rx="8" fill="${col}"/><rect x="${x + 11}" y="${860 - h - 22}" width="12" height="24" rx="3" fill="${col}"/><rect x="${x + 9}" y="${860 - h - 30}" width="16" height="10" rx="3" fill="#2A2A2A"/>
      <rect x="${x + 4}" y="${860 - h * 0.62}" width="26" height="${h * 0.3}" rx="3" fill="#F2EFE6" opacity=".85"/><rect x="${x + 5}" y="${860 - h + 8}" width="7" height="${h - 16}" rx="3" fill="#fff" opacity=".25"/>`;
    const lamp = (x, id) => `<g id="${id}"><path d="M${x} 0 V150" stroke="#1E1E1E" stroke-width="4"/>
      <path d="M${x - 46} 196 L${x - 22} 146 L${x + 22} 146 L${x + 46} 196 Z" fill="#C9A15A"/><path d="M${x - 22} 146 L${x + 22} 146 L${x + 26} 156 L${x - 26} 156 Z" fill="#9C7A3C"/>
      <ellipse cx="${x}" cy="198" rx="18" ry="10" fill="#FFF3C4"/>
      <ellipse cx="${x}" cy="420" rx="210" ry="260" fill="url(#lampGlow)"/></g>`;
    return `<svg id="shop-svg" viewBox="0 0 1080 1920" aria-hidden="true">
      <defs>
        <radialGradient id="lampGlow" cx="50%" cy="8%" r="80%"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".5"/><stop offset="1" stop-color="#FFE7A8" stop-opacity="0"/></radialGradient>
        <linearGradient id="mirG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D8E9E4"/><stop offset="1" stop-color="#9DBDB6"/></linearGradient>
        <radialGradient id="phGlowG"><stop offset="0" stop-color="#FFF3C4" stop-opacity=".9"/><stop offset="1" stop-color="#FFF3C4" stop-opacity="0"/></radialGradient>
        <linearGradient id="chairG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8E3A32"/><stop offset="1" stop-color="#5E1F1A"/></linearGradient>
      </defs>
      <rect width="1080" height="1180" fill="#2E6461"/>${paper}
      <rect y="1180" width="1080" height="380" fill="#6B4129"/>${panels}
      <rect y="1170" width="1080" height="18" fill="#4E2F1E"/><rect y="1546" width="1080" height="16" fill="#3E2416"/>
      <rect y="1560" width="1080" height="360" fill="#EDE1C8"/>${tiles.join("")}
      <!-- barber pole -->
      <circle cx="110" cy="292" r="14" fill="#C9A15A"/>
      <rect x="70" y="300" width="80" height="34" rx="12" fill="#1E2A2A"/>
      <clipPath id="pole-clip"><rect x="85" y="334" width="50" height="380" rx="20"/></clipPath>
      <rect x="85" y="334" width="50" height="380" rx="20" fill="#F7F2E6"/>
      <g clip-path="url(#pole-clip)"><g id="pole-stripes">${stripes.join("")}</g></g>
      <rect x="85" y="334" width="50" height="380" rx="20" fill="none" stroke="#1E2A2A" stroke-width="6"/>
      <rect x="70" y="714" width="80" height="34" rx="12" fill="#1E2A2A"/>
      <!-- side shelf with colourful bottles + a small plant -->
      <rect x="0" y="860" width="250" height="18" rx="4" fill="#4E2F1E"/>
      ${bottle(18, "#C8402F", 70)}${bottle(62, "#D9922B", 92)}${bottle(106, "#2F6FA8", 78)}${bottle(150, "#3F8F5A", 64)}
      <path d="M200 860 L236 860 L232 820 L204 820 Z" fill="#B5603F"/><g id="cactus"><path d="M218 822 C210 790 206 768 218 760 C230 768 226 790 218 822 Z" fill="#4F8A4A"/><path d="M216 800 C204 796 200 784 204 778" stroke="#4F8A4A" stroke-width="8" fill="none" stroke-linecap="round"/></g>
      <!-- vintage poster -->
      <rect x="870" y="400" width="160" height="210" rx="8" fill="#F3E3C2" stroke="#C8402F" stroke-width="8"/>
      <rect x="884" y="414" width="132" height="182" fill="none" stroke="#2B4A8A" stroke-width="3"/>
      <g stroke="#2B4A8A" stroke-width="7" fill="none" stroke-linecap="round"><circle cx="928" cy="520" r="15"/><circle cx="972" cy="520" r="15"/><path d="M937 508 L984 440 M963 508 L916 440"/></g>
      <text x="950" y="574" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="30" fill="#C8402F" letter-spacing="3">FADE</text>
      <!-- wall clock -->
      <circle cx="950" cy="250" r="58" fill="#C9A15A"/><circle cx="950" cy="250" r="50" fill="#F7F2E6"/>
      ${Array.from({ length: 12 }, (_, i) => `<path d="M950 ${206} V${i % 3 ? 212 : 218}" stroke="#1E1E1E" stroke-width="${i % 3 ? 2 : 4}" transform="rotate(${i * 30} 950 250)"/>`).join("")}
      <path id="clock-hour" d="M950 250 V222" stroke="#1E1E1E" stroke-width="6" stroke-linecap="round" transform="rotate(${(4 + 47 / 60) * 30} 950 250)"/>
      <path id="clock-min" d="M950 250 V212" stroke="#1E1E1E" stroke-width="4" stroke-linecap="round"/>
      <path id="clock-sec" d="M950 260 V208" stroke="#C8402F" stroke-width="2.5" stroke-linecap="round"/><circle cx="950" cy="250" r="5" fill="#C8402F"/>
      <!-- mirror -->
      <path d="M300 1090 V540 A240 240 0 0 1 780 540 V1090 Z" fill="url(#mirG)" stroke="#C9A15A" stroke-width="18"/>
      <path d="M300 1090 V540 A240 240 0 0 1 780 540 V1090 Z" fill="none" stroke="#7A5A28" stroke-width="3"/>
      <circle cx="430" cy="430" r="26" fill="#FFF3C4" opacity=".45"/><circle cx="660" cy="430" r="26" fill="#FFF3C4" opacity=".45"/>
      <path d="M640 330 L700 360 L420 1080 L360 1080 Z" fill="#fff" opacity=".3"/>
      <!-- tall plant in the corner, behind the barber -->
      <g id="plant"><path d="M960 1440 L1060 1440 L1046 1560 L974 1560 Z" fill="#B5603F"/><rect x="954" y="1430" width="112" height="18" rx="5" fill="#C8754F"/>
        ${[[-60, -330, -110], [-20, -400, -40], [20, -380, 60], [50, -300, 120], [-40, -250, -130], [10, -280, 10]].map(([dx, h, lean], i) => `<path d="M${1010 + dx * 0.2} 1436 C${1010 + dx} ${1436 + h * 0.5} ${1010 + lean} ${1436 + h} ${1010 + lean * 1.25} ${1436 + h - 30} C${1010 + lean * 0.5} ${1436 + h + 20} ${1010 + dx * 0.5} ${1436 + h * 0.4} ${1010 + dx * 0.2 + 14} 1436 Z" fill="${["#3F7A45", "#4F8F52", "#2F6638"][i % 3]}"/>`).join("")}</g>
      <!-- shelf + things on it -->
      <rect x="250" y="1090" width="580" height="34" rx="6" fill="#5A4632"/><rect x="262" y="1124" width="556" height="10" fill="#3E3022" opacity=".5"/>
      <g id="shelf-phone" transform="translate(297 1040)">
        <circle id="ph-glow" cx="0" cy="-6" r="110" fill="url(#phGlowG)" opacity="0"/>
        <path d="M-22 50 L22 50 L14 30 L-14 30 Z" fill="#3E3022"/>
        <rect x="-29" y="-56" width="58" height="102" rx="11" fill="#141414"/>
        <rect id="ph-screen" x="-24" y="-50" width="48" height="90" rx="7" fill="#2A2A2A"/>
        <g id="ph-lit" opacity="0"><rect x="-24" y="-50" width="48" height="90" rx="7" fill="#F2EFE6"/><rect x="-19" y="-36" width="38" height="16" rx="5" fill="#141414" opacity=".75"/><rect x="-19" y="-14" width="38" height="16" rx="5" fill="#141414" opacity=".4"/></g>
      </g>
      <g><rect x="352" y="1010" width="44" height="80" rx="8" fill="#6E9BB0" opacity=".8"/><rect x="352" y="1010" width="44" height="80" rx="8" fill="none" stroke="#141414" stroke-width="5"/>
        <path d="M362 1012 L358 970 M374 1012 L376 962 M386 1012 L392 974" stroke="#141414" stroke-width="5" stroke-linecap="round"/></g>
      <!-- barber (behind the chair) -->
      ${barberBody()}
      <!-- chair -->
      <rect x="395" y="880" width="290" height="520" rx="44" fill="url(#chairG)"/>
      <path d="M420 920 V1360 M660 920 V1360" stroke="#4A1814" stroke-width="4" opacity=".6"/>
      <rect x="400" y="1396" width="280" height="44" rx="12" fill="#5E1F1A"/><rect x="408" y="1400" width="264" height="8" rx="4" fill="#fff" opacity=".12"/>
      <rect x="515" y="1440" width="50" height="100" fill="#C9C9C9"/><rect x="521" y="1440" width="12" height="100" fill="#fff" opacity=".45"/><rect x="450" y="1498" width="180" height="20" rx="8" fill="#B0B0B0"/>
      <ellipse cx="540" cy="1556" rx="150" ry="22" fill="#9A9A9A"/><ellipse cx="540" cy="1552" rx="130" ry="14" fill="#C9C9C9"/>
      <!-- client -->
      <g id="client">
        <defs><linearGradient id="capeG" x1="0" y1="0" x2="1" y2="0.25"><stop offset="0" stop-color="#BCC6CA"/><stop offset="1" stop-color="#8E9BA0"/></linearGradient></defs>
        ${clientHead("cl")}
        <path d="M540 948 C420 958 356 1086 328 1446 L752 1446 C724 1086 660 958 540 948 Z" fill="url(#capeG)"/>
        <path d="M476 1012 C446 1150 426 1300 414 1446 M604 1012 C634 1150 654 1300 666 1446 M540 1060 C536 1200 534 1330 536 1446" stroke="#7F8C91" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
        <path d="M470 1020 C452 1150 440 1300 432 1446 L414 1446 C426 1300 446 1150 476 1012 Z" fill="#fff" opacity=".18"/>
        <path d="M478 962 C500 978 580 978 602 962 L606 980 C580 998 500 998 474 980 Z" fill="#F7F4EC"/>
        <path d="M478 962 C500 978 580 978 602 962" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="3"/>
        <circle cx="596" cy="976" r="6" fill="#7F8C91"/>
      </g>
      <rect x="345" y="1268" width="78" height="40" rx="18" fill="#5E1F1A"/><rect x="657" y="1268" width="78" height="40" rx="18" fill="#5E1F1A"/>
      <rect x="351" y="1272" width="66" height="10" rx="5" fill="#fff" opacity=".08"/><rect x="663" y="1272" width="66" height="10" rx="5" fill="#fff" opacity=".08"/>
      <!-- barber's arm + clipper, over the client -->
      ${barberArm()}
      <g id="specks">${specks.join("")}</g>
      ${lamp(230, "lampA")}${lamp(850, "lampB")}
      <g id="motes"><circle id="mote0" cx="0" cy="0" r="2.5" fill="#FFF3D0" opacity="0"/><circle id="mote1" cx="0" cy="0" r="3.5" fill="#FFF3D0" opacity="0"/><circle id="mote2" cx="0" cy="0" r="4.5" fill="#FFF3D0" opacity="0"/><circle id="mote3" cx="0" cy="0" r="2.5" fill="#FFF3D0" opacity="0"/><circle id="mote4" cx="0" cy="0" r="3.5" fill="#FFF3D0" opacity="0"/><circle id="mote5" cx="0" cy="0" r="4.5" fill="#FFF3D0" opacity="0"/><circle id="mote6" cx="0" cy="0" r="2.5" fill="#FFF3D0" opacity="0"/><circle id="mote7" cx="0" cy="0" r="3.5" fill="#FFF3D0" opacity="0"/><circle id="mote8" cx="0" cy="0" r="4.5" fill="#FFF3D0" opacity="0"/><circle id="mote9" cx="0" cy="0" r="2.5" fill="#FFF3D0" opacity="0"/><circle id="mote10" cx="0" cy="0" r="3.5" fill="#FFF3D0" opacity="0"/><circle id="mote11" cx="0" cy="0" r="4.5" fill="#FFF3D0" opacity="0"/><circle id="mote12" cx="0" cy="0" r="2.5" fill="#FFF3D0" opacity="0"/><circle id="mote13" cx="0" cy="0" r="3.5" fill="#FFF3D0" opacity="0"/></g>
    </svg>`;
  }

  /* ================= scene windows ================= */
  win("#s-shop", 0, c.chatIn); win("#s-shop", c.shopAgain, c.endIn);
  win("#s-chat", c.chatIn, c.doorIn); win("#s-chat", c.lostIn, c.turn);
  win("#s-door", c.doorIn, c.lostIn);
  win("#s-turn", c.turn, c.demoIn + 0.05);
  win("#s-demo", c.demoIn, c.shopAgain);
  win("#s-end", c.endIn, TOTAL + 1);

  /* ================= 1. the shop ================= */
  $("#shop-cam").innerHTML = shopSVG();
  gsap.set(["#br-eyes", "#cl-eyes"], { transformOrigin: "50% 50%" });
  gsap.set("#br-arm", { svgOrigin: "716 846" });
  gsap.set("#shelf-phone", { svgOrigin: "297 1040" });
  tl.fromTo("#pole-stripes", { y: 0 }, { y: 80, duration: 1.6, ease: "none", repeat: Math.ceil(TOTAL / 1.6) }, 0);
  // life in the shop: the clock ticks, the lamps and the plant sway, dust drifts in the lamp light
  gsap.set("#clock-sec", { svgOrigin: "950 250" }); gsap.set("#clock-min", { svgOrigin: "950 250" });
  tl.fromTo("#clock-sec", { rotation: 0 }, { rotation: 360, duration: 60, ease: "steps(60)", repeat: 1 }, 0);
  tl.fromTo("#clock-min", { rotation: 282 }, { rotation: 290.2, duration: TOTAL, ease: "none" }, 0);
  gsap.set("#lampA", { svgOrigin: "230 0" }); gsap.set("#lampB", { svgOrigin: "850 0" }); gsap.set("#plant", { svgOrigin: "1010 1440" });
  tl.fromTo("#lampA", { rotation: -1.2 }, { rotation: 1.2, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(TOTAL / 2.4) }, 0);
  tl.fromTo("#lampB", { rotation: 1 }, { rotation: -1, duration: 2.9, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(TOTAL / 2.9) }, 0);
  tl.fromTo("#plant", { rotation: -1.2, skewX: 0 }, { rotation: 1.2, duration: 3.1, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(TOTAL / 3.1) }, 0);
  [[0, c.chatIn], [c.shopAgain, c.endIn]].forEach(([a, b]) => {
    for (let i = 0; i < 14; i++) {
      const bx = 120 + 840 * People.hash(i + 50), by = 260 + 760 * People.hash(i + 90), sp = 14 + 10 * People.hash(i + 7);
      bake(`#mote${i}`, a, b, (t) => {
        const yy = by - ((t * sp + i * 37) % 300);
        return { attr: { cx: bx + 18 * Math.sin(t * 0.7 + i), cy: yy }, opacity: 0.18 + 0.3 * (0.5 + 0.5 * Math.sin(t * 1.3 + i * 2)) };
      }, 12);
    }
  });
  const cutting = (t) => (t >= c.clipperOn && t < c.buzz1) || (t >= c.shopAgain + 0.3 && t < c.endIn);
  const armRot = (t) => cutting(t) ? 4 * Math.sin(2 * Math.PI * t / 1.3) + 1.4 * Math.sin(2 * Math.PI * t / 0.37) : (t >= c.buzz1 && t < c.chatIn ? 3 * (1 - Math.exp(-(t - c.buzz1) * 6)) : 0);
  [[0, c.chatIn], [c.shopAgain, c.endIn]].forEach(([a, b]) => {
    bake("#br-arm", a, b, (t) => ({ rotation: armRot(t), svgOrigin: "716 846" }));
    bake("#clipper", a, b, (t) => cutting(t) ? { x: (hash(Math.floor(t * 24)) - 0.5) * 3, y: (hash(Math.floor(t * 24) + 9) - 0.5) * 3 } : { x: 0, y: 0 }, 24);
    for (let i = 0; i < 12; i++) {
      bake(`#sp${i}`, a, b, (t) => {
        const ph = (t * 0.55 + i * 0.137 + hash(i) * 0.3) % 1;
        const on = cutting(t - ph * 1.8);
        const side = i % 2 ? 1 : -1;
        return { attr: { cx: 600 + (i % 3) * 10 + side * ph * 40, cy: 880 + ph * 440 }, opacity: on && ph < 0.92 ? 0.85 : 0 };
      }, 15);
    }
  });
  // looks: the barber watches the clipper; on the buzz both look at the phone
  gsap.set(".br-iris", { x: -4, y: 3 });
  gsap.set("#br-head", { svgOrigin: "792 790" }); gsap.set("#cl-head", { svgOrigin: "540 960" });
  tl.to(".br-iris", { x: -6, y: 4, duration: 0.25, ease: "power2.out" }, c.buzz1 + 0.12);
  tl.to("#br-head", { rotation: -7, duration: 0.45, ease: "power2.inOut" }, c.buzz1 + 0.1);
  tl.to(".cl-iris", { x: -6, y: 2, duration: 0.25, ease: "power2.out" }, c.buzz1 + 0.25);
  tl.to("#cl-head", { rotation: -4, duration: 0.45, ease: "power2.inOut" }, c.buzz1 + 0.3);
  tl.to("#br-brows", { y: -6, duration: 0.2 }, c.buzz1 + 0.12);
  tl.set(".br-iris", { x: -4, y: 3 }, c.shopAgain); tl.set(".cl-iris", { x: 0, y: 0 }, c.shopAgain); tl.set("#br-brows", { y: 0 }, c.shopAgain);
  tl.set(["#br-head", "#cl-head"], { rotation: 0 }, c.shopAgain);
  // second visit: the client smiles at the mirror, the barber glances at the push without stopping
  tl.to(".cl-iris", { x: 2, y: -1, duration: 0.3 }, c.shopAgain + 1.5);
  tl.to(".br-iris", { x: -6, y: 4, duration: 0.2 }, c.push + 0.2);
  tl.to(".br-iris", { x: -4, y: 3, duration: 0.3 }, c.push + 1.1);
  [1.7, 4.4, c.shopAgain + 1.1, c.shopAgain + 3.6].forEach((t) => tl.to("#br-eyes", { scaleY: 0.1, duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut" }, t));
  [2.6, 5.6, c.shopAgain + 2.2, c.shopAgain + 4.6].forEach((t) => tl.to("#cl-eyes", { scaleY: 0.1, duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut" }, t));
  // the phone on the shelf buzzes and lights up
  tl.to("#shelf-phone", { keyframes: { rotation: [0, -7, 7, -6, 6, -4, 4, 0] }, duration: 0.5, ease: "none" }, c.buzz1);
  tl.to("#shelf-phone", { keyframes: { rotation: [0, -6, 6, -4, 4, 0] }, duration: 0.4, ease: "none" }, c.buzz1 + 0.55);
  tl.fromTo("#ph-lit", { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: false }, c.buzz1);
  tl.fromTo("#ph-glow", { opacity: 0 }, { opacity: 0.6, duration: 0.3, immediateRender: false }, c.buzz1);
  tl.set(["#ph-lit", "#ph-glow"], { opacity: 0 }, c.shopAgain);
  // camera: a slow push, then into the phone
  tl.fromTo("#shop-cam", { scale: 1 }, { scale: 1.05, duration: c.buzz1, ease: "sine.inOut" }, 0);
  tl.to("#shop-cam", { scale: 4.2, duration: c.chatIn - c.buzz1 - 0.45, ease: "power3.in" }, c.buzz1 + 0.45);
  tl.set("#shop-cam", { scale: 1.06 }, c.shopAgain);
  tl.to("#shop-cam", { scale: 1, duration: c.endIn - c.shopAgain, ease: "sine.inOut" }, c.shopAgain);

  /* ================= 2. the chat ================= */
  const CHAT = Z.chat;
  const SEND = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
  const BACK = `<svg width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="#141414" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2 2 10l8 8"/></svg>`;
  const BUB_H = (lines) => lines * 22 + 20, GAP = 8, VP_H = 844 - 112 - 86;
  function thread(id, name, items) {
    // items: [kind ("in"|"out"|"stamp"), html, lines]
    let y = 8; const bottoms = [];
    const html = items.map(([k, h, lines], i) => {
      const hgt = k === "stamp" ? 26 : BUB_H(lines); y += hgt; bottoms.push(y); y += GAP;
      return `<div class="${k === "stamp" ? "stamp" : "b " + k}" id="${id}-m${i}" style="${k === "stamp" ? "" : "white-space:nowrap"}">${h}</div>`;
    }).join("");
    return { bottoms, html: `<div class="msgr" id="${id}"><div class="hd">${BACK}<span class="av">${name[0]}</span><div><div class="nm">${name}</div><div class="st">${CHAT.status}</div></div></div>
      <div class="vp"><div class="col" id="${id}-col">${html}</div></div>
      <div class="ib"><div class="field" id="${id}-field"><span class="ph" id="${id}-ph">Poruka</span></div><span class="send">${SEND}</span></div></div>` };
  }
  const items = [["in", "Brate, imaš li danas<br>išta slobodno?", 2], ["out", CHAT.reply, 1], ...CHAT.next.map((m) => ["in", m, 1]), ...CHAT.flood.map((m) => ["in", m, 1])];
  const mirza = thread("mz", CHAT.name, items);
  const lost = thread("ed", CHAT.lost.name, [["stamp", CHAT.lost.askedAt], ["in", CHAT.lost.asked, 1], ["stamp", CHAT.lost.at], ["in", CHAT.lost.text, 1]]);
  const listRows = [...CHAT.list, ...CHAT.list].map(([n, p, tm, u]) => `<div class="row"><span class="av">${n[0]}</span><div class="tx"><div class="n">${n}</div><div class="p">${p}</div></div><div class="rt"><span class="tm">${tm}</span><span class="ub">${u}</span></div></div>`).join("");
  const cp = IPhone.create($("#chat-cam"), { id: "cp", time: "16:47", battery: 41 });
  cp.status.style.color = "#141414";
  cp.home.style.background = "#141414";
  cp.content.innerHTML = mirza.html + `<div class="list" id="clist"><div class="h1">Poruke</div><div class="vp"><div class="rows" id="clist-rows">${listRows}</div></div></div>` + lost.html.replace('class="msgr"', 'class="msgr" style="opacity:0"');
  gsap.set(cp.root, { scale: 1.48, y: 36 });
  tl.fromTo(cp.root, { scale: 1.62, y: 120 }, { scale: 1.48, y: 36, duration: 0.7, ease: "power3.out", immediateRender: false }, c.chatIn);
  // messages arrive: the column slides up so the newest sits on the input bar
  function arrive(prefix, bottoms, i, t, out) {
    tl.fromTo(`#${prefix}-m${i}`, { opacity: 0, scale: 0.86, transformOrigin: out ? "100% 100%" : "0% 100%" }, { opacity: 1, scale: 1, duration: 0.28, ease: "back.out(1.6)", immediateRender: false }, t);
    tl.to(`#${prefix}-col`, { y: VP_H - 10 - bottoms[i], duration: 0.3, ease: "power3.out" }, t);
  }
  gsap.set("#mz-col", { y: VP_H });
  arrive("mz", mirza.bottoms, 0, c.msg1);
  arrive("mz", mirza.bottoms, 1, c.sent, true);
  [c.msg2, c.msg3, c.msg4].forEach((t, k) => arrive("mz", mirza.bottoms, 2 + k, t));
  Z.floodGaps.forEach((g, k) => arrive("mz", mirza.bottoms, 5 + k, c.flood + g));
  // typing the reply
  {
    const field = $("#mz-field"), rep = CHAT.reply, a = c.typeAt, b = c.sent - 0.25;
    gsap.set("#mz-ph", { visibility: "inherit" });
    flip("#mz-ph", "visibility", "inherit", "hidden", a);
    for (let i = 1; i <= rep.length; i++) {
      const s = document.createElement("span"); s.textContent = rep.slice(0, i); field.appendChild(s);
      flip(s, "visibility", "hidden", "inherit", a + (b - a) * (i - 0.5) / rep.length);
      flip(s, "visibility", "inherit", "hidden", i < rep.length ? a + (b - a) * (i + 0.5) / rep.length : c.sent);
    }
    flip("#mz-ph", "visibility", "hidden", "inherit", c.sent);
  }
  // the counter: 5 → 10 messages for one appointment
  {
    $("#cnt-w").textContent = CHAT.counter[1]; $("#cnt-s").textContent = "za " + CHAT.counter[0];
    const host = $("#cnt-n");
    for (let n = 5; n <= 10; n++) { const s = document.createElement("span"); s.textContent = n; s.style.cssText = "position:absolute;right:0;top:0;visibility:hidden"; host.appendChild(s); }
    const spans = [...host.children];
    gsap.set(spans[0], { visibility: "inherit" });
    Z.floodGaps.forEach((g, k) => { flip(spans[k], "visibility", "inherit", "hidden", c.flood + g); flip(spans[k + 1], "visibility", "hidden", "inherit", c.flood + g); });
    fadeIn("#counter", c.flood - 0.15, 0.35, 16);
    const showWait = c.waitStrip < c.eveningIn - 1.2; // only when there is room for it
    fadeOut("#counter", (showWait ? c.waitStrip : c.eveningIn) - 0.25, 0.25);
  }
  // waiting in the chair
  {
    $("#wait-face").innerHTML = `<svg viewBox="440 740 200 200" width="150" height="150" aria-hidden="true"><rect x="440" y="740" width="200" height="200" fill="#A9B4B8"/>${clientHead("wf")}</svg>`;
    $("#wait-lbl").textContent = "Mušterija " + CHAT.wait;
    const clk = $("#wait-clock"), n = 12, a = c.waitStrip, b = c.eveningIn;
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span"); const sec = 245 + i * 5; s.textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`; clk.appendChild(s);
      const t0 = a + (b - a) * i / n;
      if (i === 0) gsap.set(s, { visibility: "inherit" }); else flip(s, "visibility", "hidden", "inherit", t0);
      if (i < n - 1) flip(s, "visibility", "inherit", "hidden", a + (b - a) * (i + 1) / n);
    }
    if (c.waitStrip < c.eveningIn - 1.2) fadeIn("#wait", a, 0.4, 16);
    tl.to(".wf-iris", { x: 6, y: 2, duration: 0.25 }, a + 0.9);
    fadeOut("#wait", c.eveningIn - 0.2, 0.25);
  }
  // evening: the room greys, the chat list scrolls on and on
  tl.fromTo("#chat-dusk", { opacity: 0 }, { opacity: 1, duration: 0.9, ease: "power2.inOut", immediateRender: false }, c.eveningIn);
  tl.to("#bokeh", { opacity: 0.6, duration: 0.9, ease: "power2.inOut" }, c.eveningIn);
  // the blurred shop lights behind the phone drift slowly
  for (let i = 0; i < 9; i++) {
    const dx = 40 * (People.hash(i + 3) - 0.5) * 2, dy = 50 * (People.hash(i + 8) - 0.5) * 2, d = 3.5 + 2.5 * People.hash(i + 11);
    tl.fromTo(`#bk${i}`, { x: -dx, y: -dy }, { x: dx, y: dy, duration: d, ease: "sine.inOut", yoyo: true, repeat: Math.ceil((c.turn - c.chatIn) / d), immediateRender: false }, c.chatIn);
    tl.fromTo(`#bk${i}`, { scale: 0.9 }, { scale: 1.12, duration: d * 0.7, ease: "sine.inOut", yoyo: true, repeat: Math.ceil((c.turn - c.chatIn) / (d * 0.7)), immediateRender: false }, c.chatIn);
  }
  tl.to("#mz", { opacity: 0, duration: 0.3 }, c.eveningIn + 0.1);
  tl.fromTo("#clist", { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, c.eveningIn + 0.1);
  tl.fromTo("#clist-rows", { y: 0 }, { y: -76 * 8, duration: c.doorIn - c.scroll, ease: "power1.inOut", immediateRender: false }, c.scroll);
  $("#unread-n").textContent = "23 nepročitane"; $("#unread-s").textContent = "poruke, a dan je gotov";
  fadeIn("#unread", c.eveningIn + 0.3, 0.45, 16);
  // the one who left
  tl.set("#clist", { opacity: 0 }, c.lostIn);
  tl.set("#ed", { opacity: 1 }, c.lostIn);
  gsap.set("#ed-col", { y: VP_H - 10 - lost.bottoms[1] });
  ["#ed-m0", "#ed-m1"].forEach((q) => gsap.set(q, { opacity: 1 }));
  tl.set(["#ed-m2", "#ed-m3"], { opacity: 0 }, c.lostIn);
  tl.fromTo("#ed-m2", { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, c.lostMsg - 0.2);
  arrive("ed", lost.bottoms, 3, c.lostMsg);
  $("#lost-n").textContent = "8 sati"; $("#lost-s").textContent = "bez odgovora";
  tl.set("#unread", { opacity: 0 }, c.lostIn);
  fadeIn("#lost-top", c.lostIn + 0.2, 0.4, 16);

  /* ================= 3. two at the door ================= */
  {
    const LX = 385, RX = 695; // the two men, close together in front of the door
    const left = People.standing({ id: "dl", x: LX, y: 690, s: 0.74, skin: ["#CFA07F", "#A87656"], hair: "curly", hairColor: ["#3A2A20", "#17100B"], iris: "#2E2018",
      coat: ["#B0563A", "#6E2C1D"], pants: "#2C3442", shoes: "#1E1E1E", style: "hoodie", mouth: "neutral" });
    const right = People.standing({ id: "dr", x: RX, y: 690, s: 0.74, skin: ["#EDCAAE", "#CFA185"], hair: "buzz", hairColor: ["#8A6A4C", "#5B4330"], iris: "#4B6170",
      coat: ["#E0B04A", "#A8761E"], pants: "#3E4A5C", shoes: "#3A2E26", style: "bomber", mouth: "frown" });
    // brick wall: running bond
    let bricks = "";
    for (let r = 0; r < 36; r++) {
      const y = 170 + r * 36;
      bricks += `<path d="M0 ${y} H1080" stroke="#7A3F2E" stroke-width="3" opacity=".55"/>`;
      for (let k = 0; k < 13; k++) { const x = k * 90 + (r % 2 ? 45 : 0); bricks += `<path d="M${x} ${y} V${y + 36}" stroke="#7A3F2E" stroke-width="3" opacity=".55"/>`; if (People.hash(r * 13 + k) > 0.82) bricks += `<rect x="${x + 2}" y="${y + 2}" width="86" height="32" fill="#B86A4E" opacity=".45"/>`; }
    }
    // awning: red/cream stripes with a scalloped edge
    const awning = (x0, x1) => {
      let s = `<path d="M${x0 - 14} 452 L${x1 + 14} 452 L${x1 + 30} 530 L${x0 - 30} 530 Z" fill="#F2EFE6"/>`;
      for (let x = x0 - 14, i = 0; x < x1 + 14; x += 40, i++) if (i % 2 === 0) s += `<path d="M${x} 452 L${Math.min(x + 40, x1 + 14)} 452 L${Math.min(x + 40, x1 + 14) + ((Math.min(x + 40, x1 + 14) - (x0 + x1) / 2) / ((x1 - x0) / 2 + 14)) * 16} 530 L${x + ((x - (x0 + x1) / 2) / ((x1 - x0) / 2 + 14)) * 16} 530 Z" fill="#B5473A"/>`;
      for (let x = x0 - 30; x < x1 + 30; x += 32) s += `<circle cx="${x + 16}" cy="530" r="16" fill="${Math.round((x - x0 + 30) / 32) % 2 ? "#F2EFE6" : "#B5473A"}"/>`;
      return s + `<rect x="${x0 - 14}" y="446" width="${x1 - x0 + 28}" height="10" rx="4" fill="#5A2A20"/>`;
    };
    // a lit shop window, warm, with life inside
    const shopWindow = (x0, x1, inside) => `<rect x="${x0}" y="560" width="${x1 - x0}" height="660" fill="url(#st-winG)"/>
      ${inside}
      <path d="M${x0 + 30} 560 L${x0 + 90} 560 L${x0 + 10} 1220 L${x0} 1220 L${x0} 820 Z" fill="#fff" opacity=".18"/>
      <rect x="${x0}" y="560" width="${x1 - x0}" height="660" fill="none" stroke="#F2EFE6" stroke-width="12"/>
      <rect x="${x0 - 14}" y="1220" width="${x1 - x0 + 28}" height="22" fill="#F2EFE6"/>
      <rect x="${x0}" y="1242" width="${x1 - x0}" height="198" fill="#1B2C3D"/><rect x="${x0 + 18}" y="1262" width="${x1 - x0 - 36}" height="158" fill="none" stroke="#2F4860" stroke-width="6"/>`;
    const inLeft = `<g fill="#8A4F2E" opacity=".5">
        <path d="M140 760 A70 70 0 0 1 280 760 V1000 H140 Z"/><rect x="150" y="1060" width="110" height="120" rx="20"/><rect x="190" y="1180" width="30" height="40"/></g>
      <text x="184" y="630" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="24" fill="#A8742E" letter-spacing="3">ŠIŠANJE</text>`;
    const inRight = `<g fill="#8A4F2E" opacity=".5"><path d="M860 1220 V940 C860 900 940 900 940 940 V1220 Z"/><circle cx="900" cy="880" r="34"/>
        <g id="st-barber-arm"><path d="M868 960 L820 900" stroke="#8A4F2E" stroke-width="24" stroke-linecap="round"/><rect x="800" y="868" width="16" height="44" rx="6" transform="rotate(-35 808 890)"/></g></g>
      <text x="896" y="630" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="24" fill="#A8742E" letter-spacing="3">BRADA</text>`;
    const poleStripes = Array.from({ length: 16 }, (_, i) => `<path d="M1000 ${560 + (i - 2) * 40} L1060 ${530 + (i - 2) * 40} L1060 ${550 + (i - 2) * 40} L1000 ${580 + (i - 2) * 40} Z" fill="${i % 2 ? "#B5473A" : "#2B3A55"}"/>`).join("");
    const plant = (x) => `<path d="M${x - 40} 1340 L${x + 40} 1340 L${x + 30} 1440 L${x - 30} 1440 Z" fill="#6B3A2A"/><rect x="${x - 44}" y="1332" width="88" height="14" rx="4" fill="#8A4F38"/>
      ${[[-30, -60, -50], [0, -90, 0], [30, -60, 50], [-14, -70, -24], [16, -76, 26]].map(([dx, h, lean], i) => `<path d="M${x + dx * 0.3} 1336 C${x + dx} ${1336 + h * 0.5} ${x + lean} ${1336 + h} ${x + lean * 1.2} ${1336 + h - 16} C${x + lean * 0.6} ${1336 + h + 10} ${x + dx * 0.6} ${1336 + h * 0.4} ${x + dx * 0.3 + 8} 1336 Z" fill="${i % 2 ? "#4F7A4A" : "#3C6338"}"/>`).join("")}`;
    let paving = "";
    for (let r = 0; r < 6; r++) { const y = 1470 + r * 80; paving += `<path d="M0 ${y} H1080" stroke="#A39886" stroke-width="3"/>`; for (let k = 0; k < 9; k++) paving += `<path d="M${k * 140 + (r % 2 ? 70 : 0)} ${y} V${y + 80}" stroke="#A39886" stroke-width="3"/>`; }
    $("#door-svg").innerHTML = `<defs>
        <linearGradient id="st-skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B3354"/><stop offset=".55" stop-color="#7A5C7C"/><stop offset="1" stop-color="#E39A6E"/></linearGradient>
        <linearGradient id="st-winG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FCE6B4"/><stop offset="1" stop-color="#E9A464"/></linearGradient>
        <radialGradient id="st-lampG" cx="50%" cy="0%" r="100%"><stop offset="0" stop-color="#FFE3A3" stop-opacity=".75"/><stop offset="1" stop-color="#FFE3A3" stop-opacity="0"/></radialGradient>
        <radialGradient id="st-spillG" cx="50%" cy="0%" r="100%"><stop offset="0" stop-color="#F4B66E" stop-opacity=".45"/><stop offset="1" stop-color="#F4B66E" stop-opacity="0"/></radialGradient>
        <clipPath id="st-poleClip"><rect x="1005" y="600" width="50" height="300" rx="20"/></clipPath>
      </defs>
      <rect width="1080" height="190" fill="url(#st-skyG)"/>
      <circle cx="160" cy="110" r="5" fill="#fff" opacity=".7"/><circle cx="880" cy="70" r="4" fill="#fff" opacity=".6"/><circle cx="620" cy="40" r="3" fill="#fff" opacity=".5"/>
      <rect y="170" width="1080" height="1290" fill="#9C5A43"/>${bricks}
      <rect y="150" width="1080" height="28" fill="#5E3026"/><rect y="176" width="1080" height="8" fill="#000" opacity=".15"/>
      <!-- storefront -->
      <rect x="90" y="270" width="900" height="1170" fill="#22384F"/><rect x="90" y="270" width="900" height="1170" fill="none" stroke="#F2EFE6" stroke-width="10"/>
      <rect x="150" y="290" width="780" height="130" rx="10" fill="#14222F" stroke="#C9A15A" stroke-width="5"/>
      <text x="540" y="374" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="70" fill="#E8C46A" letter-spacing="8">BRKO BARBER</text>
      <text x="540" y="406" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="700" font-size="20" fill="#C9A15A" letter-spacing="6">EST · 2019 · FERHADIJA 12</text>
      ${[300, 780].map((x, i) => `<path d="M${x} 270 C${x} 236 ${x + 30} 226 ${x + 44} 240" stroke="#14222F" stroke-width="7" fill="none"/><path d="M${x + 24} 238 L${x + 64} 238 L${x + 54} 256 L${x + 34} 256 Z" fill="#14222F"/>
        <path id="st-lamp${i}" d="M${x - 70} 256 L${x + 158} 256 L${x + 200} 430 L${x - 112} 430 Z" fill="url(#st-lampG)"/>`).join("")}
      ${awning(120, 410)}${awning(670, 960)}
      ${shopWindow(120, 410, inLeft)}${shopWindow(670, 960, inRight)}
      <!-- the door -->
      <rect x="440" y="470" width="200" height="56" rx="8" fill="#14222F" stroke="#C9A15A" stroke-width="3"/><text x="540" y="510" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="32" fill="#E8C46A">12</text>
      <rect x="440" y="540" width="200" height="900" fill="#F2EFE6"/><rect x="452" y="552" width="176" height="888" fill="#1B2C3D"/>
      <rect x="474" y="580" width="132" height="420" rx="6" fill="url(#st-winG)"/><path d="M560 580 L600 580 L500 1000 L474 1000 Z" fill="#fff" opacity=".2"/>
      <g id="st-open"><path d="M500 590 L540 560 L580 590" stroke="#C9A15A" stroke-width="3" fill="none"/><rect x="462" y="588" width="156" height="44" rx="8" fill="#F2EFE6"/>
        <circle cx="479" cy="610" r="6" fill="#4FAE6A"/><text x="549" y="617" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="18" fill="#141414" letter-spacing="1.5">OTVORENO</text></g>
      <rect x="600" y="1040" width="12" height="70" rx="6" fill="#C9A15A"/><rect x="470" y="1360" width="140" height="60" fill="#C9A15A" opacity=".55"/>
      <!-- barber pole on the brick -->
      <rect x="995" y="580" width="70" height="26" rx="10" fill="#14222F"/>
      <rect x="1005" y="600" width="50" height="300" rx="20" fill="#F2EFE6"/>
      <g clip-path="url(#st-poleClip)"><g id="st-pole">${poleStripes}</g></g>
      <rect x="1005" y="600" width="50" height="300" rx="20" fill="none" stroke="#14222F" stroke-width="5"/><rect x="995" y="894" width="70" height="26" rx="10" fill="#14222F"/>
      <rect x="12" y="620" width="66" height="46" rx="6" fill="#2D5DA8" stroke="#F2EFE6" stroke-width="3"/><text x="45" y="649" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="700" font-size="11" fill="#F2EFE6">Ferhadija</text>
      <!-- pavement + light spilling out of the shop -->
      <rect y="1440" width="1080" height="480" fill="#C9BFAE"/>${paving}
      <rect y="1440" width="1080" height="22" fill="#8E8372"/>
      <ellipse cx="265" cy="1470" rx="230" ry="80" fill="url(#st-spillG)"/><ellipse cx="815" cy="1470" rx="230" ry="80" fill="url(#st-spillG)"/><ellipse cx="540" cy="1470" rx="140" ry="60" fill="url(#st-spillG)"/>
      ${plant(50)}${plant(1030)}
      <ellipse cx="${LX}" cy="1498" rx="140" ry="16" fill="#000" opacity=".18"/><ellipse cx="${RX}" cy="1498" rx="140" ry="16" fill="#000" opacity=".18"/>
      ${left}${right}`;
    $("#say-l").textContent = CHAT.door; $("#say-r").textContent = CHAT.door;
    fadeIn("#say-l", c.doorIn + 0.15, 0.35, 14); fadeIn("#say-r", c.doorIn + 0.45, 0.35, 14);
    // life: the pole turns, the lamps breathe, the OPEN sign sways, the barber inside keeps cutting, the men breathe
    const span = c.lostIn - c.doorIn + 0.5;
    tl.fromTo("#st-pole", { y: 0 }, { y: 80, duration: 1.4, ease: "none", repeat: Math.ceil(span / 1.4), immediateRender: false }, c.doorIn - 0.2);
    ["#st-lamp0", "#st-lamp1"].forEach((q, i) => tl.fromTo(q, { opacity: 0.85 }, { opacity: 1, duration: 0.7 + i * 0.2, ease: "sine.inOut", yoyo: true, repeat: 5, immediateRender: false }, c.doorIn));
    gsap.set("#st-open", { svgOrigin: "540 560" });
    tl.fromTo("#st-open", { rotation: -3 }, { rotation: 3, duration: 1.1, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, c.doorIn - 0.2);
    gsap.set("#st-barber-arm", { svgOrigin: "868 960" });
    tl.fromTo("#st-barber-arm", { rotation: -8 }, { rotation: 10, duration: 0.45, ease: "sine.inOut", yoyo: true, repeat: 7, immediateRender: false }, c.doorIn - 0.2);
    gsap.set("#dl-body", { svgOrigin: `${LX} 1490` }); gsap.set("#dr-body", { svgOrigin: `${RX} 1490` });
    tl.fromTo("#dl-body", { scaleY: 1 }, { scaleY: 1.008, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, c.doorIn);
    tl.fromTo("#dr-body", { scaleY: 1.008 }, { scaleY: 1, duration: 1.0, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, c.doorIn);
    tl.to(".dl-iris", { x: 6, duration: 0.25 }, c.lookEach);
    tl.to(".dr-iris", { x: -6, duration: 0.25 }, c.lookEach + 0.08);
    gsap.set("#dl-head", { svgOrigin: `${LX} 790` }); gsap.set("#dr-head", { svgOrigin: `${RX} 790` });
    tl.to("#dl-head", { rotation: 5, duration: 0.4, ease: "power2.inOut" }, c.lookEach);
    tl.to("#dr-head", { rotation: -5, duration: 0.4, ease: "power2.inOut" }, c.lookEach + 0.08);
    tl.to("#dr-brows", { y: -5, duration: 0.2 }, c.lookEach + 0.2);
    [c.doorIn + 0.6, c.lookEach + 0.7].forEach((t, k) => tl.to(k ? "#dr-eyes" : "#dl-eyes", { scaleY: 0.1, transformOrigin: "50% 50%", duration: 0.06, yoyo: true, repeat: 1 }, t));
    tl.fromTo("#door-svg", { scale: 1.04 }, { scale: 1, duration: c.lostIn - c.doorIn, ease: "sine.out", immediateRender: false }, c.doorIn);
  }

  /* colour glows drifting behind the turn card and the end card */
  [["t", c.turn, c.demoIn + 0.1], ["e", c.endIn, TOTAL]].forEach(([p, a, b]) => {
    [[120, -80, 4.2], [-140, 90, 5.1], [90, 120, 3.7]].forEach(([dx, dy, d], k) => {
      tl.fromTo(`#${p}glow${k}`, { x: 0, y: 0, scale: 1 }, { x: dx, y: dy, scale: 1.15, duration: d, ease: "sine.inOut", yoyo: true, repeat: Math.ceil((b - a) / d), immediateRender: false }, a);
    });
  });

  /* ================= 4. the turn ================= */
  // mark = the word that gets a thin bar BELOW its letters (series rule: under "Chairo", not a highlighter behind it)
  function words(host, id, mark) {
    const l = T.lines[id], text = l.text, parts = text.split(" ");
    let off = 0, markEnd = null;
    host.innerHTML = parts.map((p) => {
      const t = l.times[off]; off += p.length + 1;
      const hit = mark && p.replace(/[.,!?…]/g, "") === mark;
      if (hit) markEnd = l.times[Math.min(off, l.times.length - 1)];
      return `<span class="w" data-t="${t}" style="position:relative">${hit ? '<span class="ul" style="position:absolute;left:4px;right:4px;bottom:-6px;height:7px;border-radius:4px;background:#E8C46A;transform-origin:left center;transform:scaleX(0)"></span>' : ""}${p}</span>`;
    }).join(" ");
    host.querySelectorAll(".w").forEach((w) => fadeIn(w, Number(w.dataset.t) - 0.05, 0.35, 12));
    return markEnd;
  }
  const v12 = Z.vo.find((v) => v.id === "v12");
  words($("#turn-l1"), "v11");
  const markAt = words($("#turn-l2"), "v12", v12.mark);
  tl.fromTo("#turn-l2 .ul", { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power3.inOut", immediateRender: false }, markAt ?? T.lines.v12.end - 0.2);
  tl.to(["#turn-l1", "#turn-l2"], { opacity: 0, y: -30, duration: 0.4, ease: "power2.in" }, c.demoIn - 0.3);

  /* ================= 5. the app ================= */
  Screens.injectCss();
  const H = Z.home;
  const BELL = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F2EFE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`;
  const ARR = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
  const HOMEI = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11 12 4l9 7v9H3z"/></svg>`;
  const ICO = (d) => `<span style="width:44px;height:44px;display:flex;align-items:center;justify-content:center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(242,239,230,.6)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg></span>`;
  const home = `<div class="app home" id="home"><div class="grad"></div>
    <div class="r sp" style="position:absolute;left:18px;right:18px;top:60px;height:42px">
      <span class="r" style="gap:8px;font-weight:700;font-size:16px"><span style="width:30px;height:30px;border-radius:8px;background:#F2EFE6;color:#141414;font-size:9px;font-weight:800;display:flex;align-items:center;justify-content:center;letter-spacing:.5px">BRKO</span>${H.salon}</span>
      <span style="width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center">${BELL}</span></div>
    <div style="position:absolute;left:18px;top:114px;font-size:24px;font-weight:700;letter-spacing:-.6px">${H.hello}</div>
    <div class="card" style="top:158px;height:400px">${Screens.portrait("kenan", 354, 400)}
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.02) 25%,#0b0b0b 100%)"></div>
      <div style="position:absolute;left:18px;right:18px;bottom:84px"><div style="font-size:30px;font-weight:700;letter-spacing:-.8px">${H.salon}</div><div style="font-size:14px;opacity:.75">${H.where}</div></div>
      <div class="btn" id="home-cta" style="position:absolute;left:16px;right:16px;bottom:16px;width:auto">${H.cta}</div></div>
    <div class="glass" id="home-rep" style="position:absolute;left:18px;right:18px;top:576px;border-radius:24px;padding:14px 14px 14px 16px;opacity:0">
      <div class="r" style="gap:12px"><div style="flex:1"><div style="font-size:13px;opacity:.6">${H.repeat.label}</div><div style="font-size:17px;font-weight:600">${H.repeat.what}</div><div style="font-size:13px;opacity:.6">${H.repeat.when}</div></div>
      <span id="home-go" style="width:46px;height:46px;border-radius:50%;background:#515151;display:flex;align-items:center;justify-content:center">${ARR}</span></div></div>
    <div class="tabs"><span class="r" style="gap:6px;padding:0 16px;height:44px;border-radius:22px;background:#515151;color:#fff;font-size:14px;font-weight:700">${HOMEI}Početna</span>${ICO("M4 6h16M4 12h16M4 18h10")}${ICO("M3.5 5h17v15.5h-17zM3.5 10h17M8 3v4M16 3v4")}${ICO("M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0")}</div>
    <div class="hi"></div></div>`;
  // the repeat booking's confirmation: same screen, Saturday 10:00
  const RD = Z.repeatDone, keep = { d: B.dayPick, t: B.timePick, r: B.done.rows };
  B.dayPick = RD.dayPick; B.timePick = RD.timePick; B.done.rows = RD.rows;
  const doneB = Screens.done().replace(/id="([^"]+)"/g, 'id="$1-b"');
  B.dayPick = keep.d; B.timePick = keep.t; B.done.rows = keep.r;

  const ph3 = IPhone.create($("#demo-cam"), { id: "ph3", time: B.statusTime, battery: 64 });
  ph3.home.style.display = "none";
  ph3.content.innerHTML = home + Screens.flow() + Screens.done() + doneB;
  const touch = document.createElement("div"); touch.id = "touch";
  const ripple = document.createElement("div"); ripple.id = "ripple";
  ph3.screen.append(touch, ripple);
  gsap.set([touch, ripple], { xPercent: -50, yPercent: -50 });
  gsap.set("#flow", { autoAlpha: 0 });
  const G = Screens.GEO;
  const PH_Y = -38, PH_S = 1.58; // bigger phone: small app text survives TikTok compression
  gsap.set(ph3.root, { scale: PH_S, y: PH_Y });
  tl.fromTo(ph3.root, { y: 1900, rotation: -10 }, { y: PH_Y, rotation: 0, duration: 1.0, ease: "back.out(1.1)", immediateRender: false }, c.demoIn);
  tl.fromTo("#demo-cam", { y: 14 }, { y: -14, duration: c.shopAgain - c.demoIn, ease: "sine.inOut", immediateRender: false }, c.demoIn);

  function tap(t, x, y, btn, base) {
    tl.set(touch, { x, y }, t - 0.24);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.16, ease: "power2.out", immediateRender: false }, t - 0.24);
    tl.to(touch, { scale: 0.82, duration: 0.08, ease: "power2.out" }, t - 0.06);
    if (btn) tl.to(btn, { scale: 0.965, duration: 0.08, ease: "power2.out" }, t - 0.06);
    tl.to(touch, { scale: 1.1, opacity: 0, duration: 0.24, ease: "power2.out" }, t + 0.06);
    tl.set(ripple, { x, y }, t + 0.04);
    tl.fromTo(ripple, { opacity: 0.7, scale: 1 }, { opacity: 0, scale: 2.4, duration: 0.4, ease: "power2.out", immediateRender: false }, t + 0.04);
    if (btn) tl.to(btn, { scale: 1, duration: 0.3, ease: "back.out(2)" }, t + 0.06);
    void base;
  }
  function drag(t, dur, x0, y0, x1, y1) {
    tl.set(touch, { x: x0, y: y0 }, t - 0.16);
    tl.fromTo(touch, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 0.9, duration: 0.14, ease: "power2.out", immediateRender: false }, t - 0.16);
    tl.to(touch, { x: x1, y: y1, duration: dur, ease: "power1.inOut" }, t);
    tl.to(touch, { opacity: 0, scale: 1.15, duration: 0.18, ease: "power2.out" }, t + dur);
  }

  // home → the flow
  tap(c.homeTap, 195, 517, "#home-cta");
  const t3 = c.homeTap + 0.22;
  tl.to("#home", { autoAlpha: 0, duration: 0.2, ease: "power2.in" }, t3);
  tl.fromTo("#flow", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.26, ease: "power3.out", immediateRender: false }, t3 + 0.12);

  // ---- the step change (as the app: out 140 ms, in 260 ms) ----
  const OUT = 0.14, IN = 0.26, DRIFT = 22;
  function stepChange(t, fromBody, toBody, n) {
    tl.to("#stepview", { opacity: 0, x: -DRIFT, duration: OUT, ease: "power3.in" }, t);
    flip(fromBody, "visibility", "inherit", "hidden", t + OUT);
    flip(toBody, "visibility", "hidden", "inherit", t + OUT);
    flip(`#cnt${n - 1}`, "opacity", 0.55, 0, t + OUT);
    flip(`#cnt${n}`, "opacity", 0, 0.55, t + OUT);
    tl.to(`#bar${n}`, { backgroundColor: C.colors.cream, duration: 0.28, ease: "power2.out" }, t + OUT);
    tl.fromTo("#stepview", { opacity: 0, x: DRIFT }, { opacity: 1, x: 0, duration: IN, ease: "power3.out", immediateRender: false }, t + OUT);
    return t + OUT;
  }
  const flat = (parts) => { let text = "", mask = ""; parts.forEach((p) => { const v = typeof p === "string" ? p : p.mark; text += v; mask += (typeof p === "string" ? "0" : "1").repeat(v.length); }); return { text, mask }; };
  const unflat = (text, mask) => { const parts = []; let s0 = 0; for (let i = 1; i <= text.length; i++) { if (i < text.length && mask[i] === mask[s0]) continue; const v = text.slice(s0, i); parts.push(mask[s0] === "1" ? { mark: v } : v); s0 = i; } return parts; };
  function typeLine(lineEl, events, whole) {
    const typeS = B.typeMs / 1000, eraseS = B.eraseMs / 1000;
    let shown = whole ? flat(events[0][1]) : { text: "", mask: "" };
    let time = events[0][0], k = 0;
    const states = [[time, shown]];
    for (let guard = 0; guard < 2000; guard++) {
      while (k + 1 < events.length && events[k + 1][0] <= time) k++;
      const target = flat(events[k][1]);
      if (shown.text === target.text && shown.mask === target.mask) { if (k + 1 >= events.length) break; time = events[++k][0]; continue; }
      const onTrack = target.text.startsWith(shown.text) && target.mask.startsWith(shown.mask);
      time += onTrack ? typeS : eraseS;
      shown = onTrack ? { text: target.text.slice(0, shown.text.length + 1), mask: target.mask.slice(0, shown.mask.length + 1) } : { text: shown.text.slice(0, -1), mask: shown.mask.slice(0, -1) };
      states.push([time, shown]);
    }
    states.forEach(([st, sv], i) => {
      const el = document.createElement("div");
      el.style.cssText = "position:absolute;left:0;top:0;visibility:hidden";
      el.innerHTML = Screens.titleHTML(unflat(sv.text, sv.mask), 28);
      lineEl.appendChild(el);
      if (i === 0 && whole) gsap.set(el, { visibility: "inherit" });
      else flip(el, "visibility", "hidden", "inherit", st);
      if (i + 1 < states.length) flip(el, "visibility", "inherit", "hidden", states[i + 1][0]);
    });
  }
  const AWAY = [0, 1, 2, 3], TILT = [0, 26, 52, 78], SQUASH = [1, 0.9, 0.62, 0.21], FADE = [1, 0.42, 0.16, 0.06];
  const interp = (x, xs, ys) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };
  function rowPose(row, pos, h) {
    const offset = pos - row, away = Math.abs(offset), side = offset > 0 ? 1 : -1;
    const pull = interp(away, AWAY, [0, 0, h * 0.14, h * 0.7]);
    return { row: { y: -offset * h + side * pull, rotationX: side * interp(away, AWAY, TILT), scaleY: interp(away, AWAY, SQUASH), opacity: interp(away, AWAY, FADE), transformPerspective: 500 }, label: { scale: interp(away, [0, 1], [1, 0.8]) } };
  }
  function poseDrum(id, n, pos, h) { for (let i = 0; i < n; i++) { const p = rowPose(i, pos, h); gsap.set(`#${id}${i}`, p.row); gsap.set(`#${id}${i}l`, p.label); } }
  function rollDrum(id, n, posFn, t0, t1, h) { for (let i = 0; i < n; i++) { bake(`#${id}${i}`, t0, t1, (t) => rowPose(i, posFn(t), h).row, 60); bake(`#${id}${i}l`, t0, t1, (t) => rowPose(i, posFn(t), h).label, 60); } }

  // 1/3 barber carousel
  const sw = { at: c.swipe, duration: 0.32, settle: 0.45 }, swEnd = sw.at + sw.duration;
  const cdir = Math.sign(B.barberStart - B.barberPick);
  const cpos = driver([[sw.at, B.barberStart], [swEnd, B.barberStart - cdir * 0.62, "power1.in"], [swEnd + sw.settle, B.barberPick, "power3.out"]]);
  drag(sw.at, sw.duration, cdir > 0 ? 110 : 280, 400, cdir > 0 ? 260 : 130, 404);
  const cardPose = (i, pos) => { const offset = pos - i, away = Math.min(1, Math.abs(offset)); const s = 1 - (1 - 140 / 196) * away; return { x: -offset * G.card.step, rotationY: clamp(offset, -1, 1) * 36, transformPerspective: 700, scale: s, opacity: 1 - 0.5 * away, zIndex: Math.round((1 - away) * 10), borderRadius: 30 / s }; };
  const infoPose = (i, pos) => ({ opacity: Math.max(0, 1 - Math.abs(i - pos) * 2.2) });
  const dotPose = (i, pos) => { const k = Math.max(0, 1 - Math.abs(i - pos)); return { width: 6 + 12 * k, opacity: 0.22 + 0.78 * k }; };
  B.barbers.forEach((_, i) => {
    gsap.set(`#bc${i}`, cardPose(i, B.barberStart)); gsap.set(`#bi${i}`, infoPose(i, B.barberStart)); gsap.set(`#bd${i}`, dotPose(i, B.barberStart));
    bake(`#bc${i}`, t3, swEnd + sw.settle, (t) => cardPose(i, cpos(t)), 60);
    bake(`#bi${i}`, t3, swEnd + sw.settle, (t) => infoPose(i, cpos(t)), 60);
    bake(`#bd${i}`, t3, swEnd + sw.settle, (t) => dotPose(i, cpos(t)), 60);
  });
  tap(c.tap1, 195, 785, "#cta");
  const S1 = stepChange(c.tap1 + 0.06, "#b-barber", "#b-service", 2);
  // 2/3 service drum
  const sv = { at: c.serviceScroll, duration: 0.3, settle: 0.45 }, svEnd = sv.at + sv.duration;
  const sdir = Math.sign(B.servicePick - B.serviceStart);
  const spos = driver([[sv.at, B.serviceStart], [svEnd, B.serviceStart + sdir * 2.1, "power1.in"], [svEnd + sv.settle, B.servicePick, "power3.out"]]);
  poseDrum("sv", B.services.length, B.serviceStart, G.service.row);
  drag(sv.at, sv.duration, 200, sdir > 0 ? 540 : 400, 200, sdir > 0 ? 390 : 550);
  rollDrum("sv", B.services.length, spos, S1, svEnd + sv.settle, G.service.row); // baked from the moment the step shows: initial poses set once are lost in the render
  tap(c.tap2, 195, 785, "#cta");
  const S2 = stepChange(c.tap2 + 0.06, "#b-service", "#b-time", 3);
  flip("#cta0", "opacity", 1, 0, S2);
  flip("#cta1", "opacity", 0, 1, S2);
  // 3/3 day + time drums
  const SETTLE = 0.11;
  const df = { at: c.dayFlick, duration: 0.25, settle: 0.4 }, dfEnd = df.at + df.duration;
  const dpos = driver([[df.at, B.dayStart], [dfEnd, lerp(B.dayStart, B.dayPick, 0.7), "power1.in"], [dfEnd + df.settle, B.dayPick, "power3.out"]]);
  poseDrum("dw", B.days.length, B.dayStart, G.day.row);
  drag(df.at, df.duration, 95, 500, 95, 430);
  rollDrum("dw", B.days.length, dpos, S2, dfEnd + df.settle, G.day.row);
  const dayAt = dfEnd + df.settle + SETTLE;
  poseDrum("ta", B.timesStart.length, 0, G.time.row);
  poseDrum("tb", B.timesPick.length, 0, G.time.row);
  // one time wheel for both days: two stacked wheels swapped by an instant flip left a ghost of the first one in the render
  gsap.set("#ta", { autoAlpha: 0 }); gsap.set("#tb", { autoAlpha: 1 });
  const tf = { at: c.timeFlick, duration: 0.5, settle: 1.0 }, tfEnd = tf.at + tf.duration;
  const tpos = driver([[tf.at, 0], [tfEnd, 1.3, "power1.in"], [tfEnd + tf.settle, B.timePick, "power2.out"]]);
  drag(tf.at, tf.duration, 285, 560, 285, 380);
  rollDrum("tb", B.timesPick.length, tpos, S2, tfEnd + tf.settle, G.time.row);
  const timeAt = tfEnd + tf.settle + SETTLE;
  const plus = (hm, m) => { const [h, mm] = hm.split(":").map(Number); const v = h * 60 + mm + m; return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`; };
  const note = (d, hm) => `${d.long} · ${hm} – ${plus(hm, B.durationMin)}`;
  const d0 = B.days[B.dayStart], d1 = B.days[B.dayPick];
  $("#fn0").textContent = note(d0, B.timesStart[0]); $("#fn1").textContent = note(d1, B.timesPick[0]); $("#fn2").textContent = note(d1, B.timesPick[B.timePick]);
  gsap.set("#fn0", { opacity: 1 });
  flip("#fn0", "opacity", 1, 0, dayAt); flip("#fn1", "opacity", 0, 1, dayAt);
  flip("#fn1", "opacity", 1, 0, timeAt); flip("#fn2", "opacity", 0, 1, timeAt);
  const name = B.barbers[B.barberPick].name;
  const when = (d, hm) => [d.phrase[0], { mark: d.phrase[1] }, " u ", { mark: hm }].filter((p) => p !== "");
  typeLine($("#tl0"), [[t3, [B.who]], [S1, [{ mark: name }, " " + B.doesWhat]], [S2, [{ mark: name }, " " + B.does]]], true);
  typeLine($("#tl1"), [[S2, [{ mark: B.serviceTitle }, ","]]], false);
  typeLine($("#tl2"), [[S2, when(d0, B.timesStart[0])], [dayAt, when(d1, B.timesPick[0])], [timeAt, when(d1, B.timesPick[B.timePick])]], false);
  tap(c.tap3, 195, 785, "#cta");
  // Zakazano
  function confirm(suffix, tb) {
    const q = (s) => `#done${suffix} ${s}`;
    tl.fromTo(`#done${suffix}`, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, immediateRender: false }, tb);
    [[".rise", 0.16], [".rise2", 0.24], [".rise3", 0.34], [".rise4", 0.44]].forEach(([s, d]) => tl.fromTo(q(s), { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.38, ease: "power3.out", immediateRender: false }, tb + d));
    const tick = $(`#dn-tick${suffix}`), len = tick.getTotalLength();
    gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    tl.to(tick, { strokeDashoffset: 0, duration: 0.36, ease: "power2.inOut" }, tb + 0.34);
    tl.to(ph3.root, { keyframes: { x: [0, -5, 5, -3, 3, 0] }, duration: 0.26, ease: "none" }, tb + 0.36);
  }
  const tb = c.tap3 + 0.25;
  tl.to("#flow", { autoAlpha: 0, duration: 0.2, ease: "power3.out" }, tb);
  confirm("", tb);
  // back home: "Opet isto?" — one tap
  tl.to("#done", { autoAlpha: 0, duration: 0.25, ease: "power2.in" }, c.homeAgain);
  tl.to("#home", { autoAlpha: 1, duration: 0.3, ease: "power3.out" }, c.homeAgain + 0.15);
  tl.fromTo("#home-rep", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, c.homeAgain + 0.35);
  tap(c.repeatTap, 335, 615, "#home-go");
  tl.to("#home", { autoAlpha: 0, duration: 0.2, ease: "power2.in" }, c.repeatTap + 0.2);
  confirm("-b", c.repeatTap + 0.25);
  tl.to(ph3.root, { y: 1900, rotation: 6, duration: 0.5, ease: "power3.in" }, c.shopAgain - 0.5);
  // hints above the phone
  const hint = (sel, text) => { const ws = text.split(" "), last = ws.pop(); $(sel).innerHTML = `${ws.join(" ")} <u><i></i><b>${last}</b></u>`; };
  hint("#hint-price", Z.hints.price); hint("#hint-free", Z.hints.free); hint("#hint-zero", Z.hints.zero);
  [["#hint-price", c.priceHint, c.tap2 + 0.3], ["#hint-free", c.freeHint, c.tap3 + 0.1], ["#hint-zero", c.zeroHint + 0.05, c.homeAgain]].forEach(([s, a, b]) => {
    fadeIn(s, a, 0.4, 18);
    tl.fromTo(`${s} i`, { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power3.inOut", immediateRender: false }, a + 0.25);
    fadeOut(s, b, 0.25);
  });

  /* ================= 6. back in the shop: it just arrives ================= */
  const PU = Z.push;
  $("#push-title").textContent = PU.title; $("#push-when").textContent = PU.when; $("#push-body").textContent = PU.body;
  tl.fromTo("#push", { opacity: 1, y: -420 }, { opacity: 1, y: 0, duration: 0.55, ease: "expo.out", immediateRender: false }, c.push);
  tl.fromTo("#ph-lit", { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: false }, c.push);
  tl.fromTo("#ph-glow", { opacity: 0 }, { opacity: 0.5, duration: 0.3, immediateRender: false }, c.push);
  tl.to("#shelf-phone", { keyframes: { rotation: [0, -5, 5, -3, 3, 0] }, duration: 0.35, ease: "none" }, c.push);
  tl.to("#push", { y: -460, duration: 0.35, ease: "power3.in" }, c.raspored - 0.05);
  const R = Z.raspored;
  $("#rasp-t1").textContent = R.title; $("#rasp-t2").textContent = R.day;
  $("#rasp-rows").innerHTML = R.rows.map(([tm, n, s], i) => `<div class="rr${i === R.newRow ? " new" : ""}" id="rr${i}">${i === R.newRow ? '<span class="hl"></span>' : ""}<span class="tm">${tm}</span><span class="nm">${n}</span><span class="sv">${s}</span></div>`).join("");
  fadeIn("#rasp", c.raspored + 0.15, 0.45, -30);
  tl.fromTo(`#rr${R.newRow}`, { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.45, ease: "back.out(1.4)", immediateRender: false }, c.raspored + 0.5);
  tl.fromTo(`#rr${R.newRow} .hl`, { opacity: 1 }, { opacity: 0.55, duration: 1.2, ease: "power2.out", immediateRender: false }, c.raspored + 0.9);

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
  }

  /* ================= subtitles ================= */
  {
    const host = $("#caps");
    const lightAt = (t) => (t >= c.chatIn && t < c.doorIn) || (t >= c.lostIn && t < c.shopAgain) || t >= c.endIn;
    T.caps.forEach(([a, b, text], i) => {
      const el = document.createElement("div");
      el.className = "cap " + (lightAt(a + 0.1) ? "light" : "dark");
      el.id = `cap${i}`;
      el.textContent = text;
      host.appendChild(el);
      tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12, ease: "power1.out", immediateRender: false }, a);
      tl.to(el, { autoAlpha: 0, duration: 0.12, ease: "power1.in" }, Math.max(a + 0.2, b - 0.12));
    });
  }

  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
})();
