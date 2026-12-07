/* Scene 1 (v3, 2026-11-28): a fast camera flight through a small 3D barbershop — the same CSS-3D world as
   the phones (#salon has the same perspective and origin as #stage). The camera ends at the counter, where
   the real phone (#P, on #stage) stands; scenes.js wakes its screen and lifts it into its start pose.

   Room coordinates: origin = stage origin (540, 1000), x right, y down, z toward the camera.
   Floor y = 900, counter top y = 150, back wall z = −1500. The camera is the #room transform:
   Salon.cam(t) → { x, y, z, ry } — the room moves, the camera stays. Salon.world(local, t) maps a point
   standing in the room to stage coordinates (used to keep #P on the counter during the flight). */
(function () {
  const $ = (s) => document.querySelector(s);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (p) => p * p * (3 - 2 * p);
  const rad = (d) => (d * Math.PI) / 180;

  /* ---------- art (flat-shaded, lit from the warm mirror bulbs) ---------- */
  const chairSVG = (id) => `<svg viewBox="0 0 520 760" width="520" height="760" aria-hidden="true"><defs>
    <linearGradient id="${id}c" x1="0" x2="1"><stop offset="0" stop-color="#5b5e66"/><stop offset=".35" stop-color="#e9ebef"/><stop offset=".55" stop-color="#9a9ea8"/><stop offset="1" stop-color="#3d4047"/></linearGradient>
    <linearGradient id="${id}l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a3352c"/><stop offset=".55" stop-color="#6e1d18"/><stop offset="1" stop-color="#3e0e0b"/></linearGradient>
    <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b5433a"/><stop offset="1" stop-color="#5a1712"/></linearGradient>
    <radialGradient id="${id}h" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="260" cy="728" rx="230" ry="36" fill="url(#${id}h)"/>
    <ellipse cx="260" cy="706" rx="176" ry="34" fill="#2b2d33"/><ellipse cx="260" cy="698" rx="176" ry="34" fill="url(#${id}c)"/>
    <rect x="236" y="480" width="48" height="216" rx="10" fill="url(#${id}c)"/>
    <path d="M150 600 L370 600 L392 628 L128 628 Z" fill="url(#${id}c)"/><rect x="246" y="560" width="28" height="48" fill="#6f727b"/>
    <rect x="96" y="408" width="328" height="104" rx="34" fill="url(#${id}l)"/><rect x="108" y="412" width="304" height="26" rx="13" fill="#c2564b" opacity=".45"/>
    <rect x="86" y="356" width="18" height="118" rx="9" fill="url(#${id}c)"/><rect x="416" y="356" width="18" height="118" rx="9" fill="url(#${id}c)"/>
    <rect x="48" y="330" width="96" height="36" rx="18" fill="url(#${id}s)"/><rect x="376" y="330" width="96" height="36" rx="18" fill="url(#${id}s)"/>
    <rect x="124" y="116" width="272" height="306" rx="56" fill="url(#${id}l)"/>
    ${[176, 228, 280, 332].map((x) => `<path d="M${x} 140 V400" stroke="#3e0e0b" stroke-width="5" opacity=".55" stroke-linecap="round"/>`).join("")}
    <rect x="136" y="124" width="248" height="40" rx="20" fill="#c2564b" opacity=".35"/>
    <rect x="248" y="82" width="24" height="44" fill="url(#${id}c)"/>
    <rect x="180" y="34" width="160" height="64" rx="30" fill="url(#${id}s)"/><rect x="192" y="40" width="136" height="16" rx="8" fill="#d0675c" opacity=".5"/></svg>`;

  const lampSVG = `<svg viewBox="0 0 300 820" width="300" height="820" aria-hidden="true"><defs>
    <radialGradient id="lmg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE3A6" stop-opacity=".95"/><stop offset=".35" stop-color="#FFC56B" stop-opacity=".45"/><stop offset="1" stop-color="#FFB050" stop-opacity="0"/></radialGradient>
    <linearGradient id="lmc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD58A" stop-opacity=".22"/><stop offset="1" stop-color="#FFD58A" stop-opacity="0"/></linearGradient></defs>
    <path d="M150 0 V560" stroke="#0d0b0a" stroke-width="5"/><path d="M60 700 L240 700 L300 820 L0 820 Z" fill="url(#lmc)"/>
    <circle cx="150" cy="650" r="140" fill="url(#lmg)"/>
    <path d="M78 640 Q150 548 222 640 Z" fill="#1a1715"/><path d="M78 640 Q150 548 222 640" fill="none" stroke="#C9A14A" stroke-width="5"/>
    <ellipse cx="150" cy="644" rx="40" ry="16" fill="#FFF3D6"/></svg>`;

  const cupSVG = `<svg viewBox="0 0 200 340" width="200" height="340" aria-hidden="true">
    <path d="M70 30 L84 210" stroke="#1d1d1f" stroke-width="10" stroke-linecap="round"/><circle cx="66" cy="24" r="18" fill="none" stroke="#1d1d1f" stroke-width="8"/>
    <path d="M118 36 L108 210" stroke="#cfd2d8" stroke-width="9" stroke-linecap="round"/><path d="M130 20 L114 210" stroke="#9ea2ab" stroke-width="9" stroke-linecap="round"/>
    <circle cx="124" cy="22" r="14" fill="none" stroke="#C9A14A" stroke-width="7"/><circle cx="140" cy="34" r="14" fill="none" stroke="#C9A14A" stroke-width="7"/>
    <rect x="90" y="60" width="16" height="150" rx="4" fill="#2a6f8f"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => `<rect x="100" y="${70 + k * 15}" width="12" height="4" fill="#1d4f66"/>`).join("")}
    <path d="M36 170 L164 170 L152 330 L48 330 Z" fill="#2b2522"/><path d="M36 170 L164 170 L161 196 L39 196 Z" fill="#C9A14A"/><path d="M60 200 L72 320" stroke="#fff" stroke-opacity=".08" stroke-width="10"/></svg>`;

  const spraySVG = `<svg viewBox="0 0 140 360" width="140" height="360" aria-hidden="true"><defs><linearGradient id="spg" x1="0" x2="1"><stop offset="0" stop-color="#1f3b49"/><stop offset=".4" stop-color="#4f8fa8"/><stop offset="1" stop-color="#16303c"/></linearGradient></defs>
    <path d="M52 20 L104 20 L104 40 L120 46 L118 58 L96 58 L94 78 L60 78 L60 40 Z" fill="#1b1b1d"/><path d="M58 78 L96 78 L96 120 L58 120 Z" fill="#2a2a2d"/>
    <rect x="26" y="118" width="98" height="236" rx="30" fill="url(#spg)" opacity=".9"/><rect x="40" y="140" width="16" height="190" rx="8" fill="#fff" opacity=".18"/></svg>`;

  const clipperSVG = `<svg viewBox="0 0 220 120" width="220" height="120" aria-hidden="true"><defs><linearGradient id="clg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a3e"/><stop offset="1" stop-color="#121214"/></linearGradient></defs>
    <ellipse cx="110" cy="108" rx="100" ry="10" fill="#000" opacity=".4"/><rect x="10" y="40" width="170" height="64" rx="30" fill="url(#clg)"/><rect x="170" y="44" width="40" height="56" rx="6" fill="#bfc3ca"/>
    ${[0, 1, 2, 3, 4, 5].map((k) => `<rect x="${206}" y="${48 + k * 9}" width="8" height="5" fill="#8a8e96"/>`).join("")}<rect x="40" y="52" width="90" height="10" rx="5" fill="#C9A14A"/></svg>`;

  const towelsSVG = `<svg viewBox="0 0 280 220" width="280" height="220" aria-hidden="true">
    ${[[40, 168], [140, 168], [240, 168], [90, 110], [190, 110], [140, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="50" fill="#EDE6D6"/><circle cx="${x}" cy="${y}" r="34" fill="none" stroke="#c9bfa9" stroke-width="5"/><circle cx="${x}" cy="${y}" r="16" fill="none" stroke="#b5ab95" stroke-width="5"/>`).join("")}</svg>`;

  const shelfSVG = `<svg viewBox="0 0 620 440" width="620" height="440" aria-hidden="true">
    ${[[150, "#C9A14A"], [400, "#C9A14A"]].map(([y, c]) => `<rect x="0" y="${y}" width="620" height="18" fill="#3b2618"/><rect x="0" y="${y}" width="620" height="5" fill="${c}"/>`).join("")}
    ${[[40, "#B5652B", 120], [110, "#2F6E5A", 96], [175, "#8A3B2E", 128], [250, "#D9A441", 88], [320, "#3E5C8A", 116], [395, "#B5652B", 100], [470, "#ECE4D2", 124], [545, "#2F6E5A", 92]].map(([x, c, h]) => `<rect x="${x}" y="${150 - h}" width="52" height="${h}" rx="12" fill="${c}"/><rect x="${x + 16}" y="${150 - h - 18}" width="20" height="22" rx="4" fill="#1b1b1d"/><rect x="${x + 8}" y="${150 - h + 18}" width="10" height="${h - 34}" rx="5" fill="#fff" opacity=".18"/>`).join("")}
    ${[[30, "#ECE4D2", 140], [140, "#1b1b1d", 110], [240, "#C9A14A", 96], [350, "#8A3B2E", 136], [470, "#ECE4D2", 118]].map(([x, c, h]) => `<rect x="${x}" y="${400 - h}" width="84" height="${h}" rx="18" fill="${c}"/><rect x="${x + 12}" y="${400 - h + 20}" width="12" height="${h - 40}" rx="6" fill="#fff" opacity=".16"/>`).join("")}</svg>`;

  const plantSVG = `<svg viewBox="0 0 360 700" width="360" height="700" aria-hidden="true">
    ${[[180, 420, -40, "#2E6B4A"], [180, 420, 30, "#3C7F58"], [180, 420, -75, "#24573C"], [180, 420, 70, "#2E6B4A"], [180, 420, 0, "#4A9168"]].map(([x, y, r, c]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0 C-60 -120 -50 -260 0 -330 C50 -260 60 -120 0 0 Z" fill="${c}"/><path d="M0 0 V-320" stroke="#173b29" stroke-width="5"/></g>`).join("")}
    <path d="M90 440 L270 440 L250 690 L110 690 Z" fill="#B8613A"/><rect x="80" y="430" width="200" height="34" rx="8" fill="#9C4F2E"/></svg>`;

  /* ---------- the room ---------- */
  const items = []; // { el, near } — near = the z closest to the camera, for hiding before it passes the lens
  function put(html, o) {
    const el = document.createElement("div");
    el.className = "rm" + (o.cls ? " " + o.cls : "");
    if (o.id) el.id = o.id;
    el.style.width = `${o.w}px`; el.style.height = `${o.h}px`;
    el.style.left = `${-o.w / 2}px`; el.style.top = `${-o.h / 2}px`;
    el.style.transform = `translate3d(${o.x}px,${o.y}px,${o.z}px)${o.rx ? ` rotateX(${o.rx}deg)` : ""}${o.ry ? ` rotateY(${o.ry}deg)` : ""}${o.sx ? ` scaleX(${o.sx})` : ""}`;
    if (o.css) el.style.cssText += o.css;
    el.innerHTML = html || "";
    $("#room").appendChild(el);
    items.push({ el, near: o.near !== undefined ? o.near : o.z });
    return el;
  }

  function build() {
    const W = 7400;
    // back wall: dark tiles up top fading into the ceiling's darkness, walnut panelling below
    put("", { x: 0, y: -900, z: -1500, w: W, h: 5600, cls: "wall" });
    put("", { x: 0, y: 650, z: -1496, w: W, h: 500, cls: "wains" });
    put("", { x: 0, y: 398, z: -1494, w: W, h: 14, css: "background:#C9A14A;opacity:.7" });
    // checkered floor in strips (so the strips nearest the lens can be hidden before they pass it)
    for (let zc = -1250; zc <= 4250; zc += 500) {
      const el = put("", { x: 0, y: 900, z: zc, w: W, h: 500, rx: 90, cls: "floor", near: zc + 250 });
      el.style.backgroundPosition = `0px ${-(zc - 250)}px, 0 0`;
    }
    // mirrors with bulbs: the big one behind the counter, two smaller ones further along the wall
    const mirror = (x, y, w, h, id, n) => {
      put(`<div class="glass"></div>`, { x, y, z: -1484, w, h, cls: "mirror" });
      const R = w / 2 + 34, cy = y - h / 2 + w / 2;
      for (let k = 0; k < n; k++) {
        const a = Math.PI + (Math.PI * k) / (n - 1), bx = x + R * Math.cos(a), by = cy + R * Math.sin(a) * 1.0;
        const yy = k === 0 || k === n - 1 ? by : by;
        put(`<div class="bon" ${id ? `id="${id}${k}"` : ""}></div>`, { x: bx, y: yy, z: -1480, w: 38, h: 38, cls: "bulb" });
      }
      for (const s of [-1, 1]) for (let k = 1; k <= 3; k++) put(`<div class="bon" ${id ? `id="${id}s${s > 0 ? "r" : "l"}${k}"` : ""}></div>`, { x: x + s * R, y: cy + k * ((h - w / 2) / 3.4), z: -1480, w: 38, h: 38, cls: "bulb" });
    };
    mirror(0, -720, 760, 940, "mb", 9);
    mirror(-1560, -700, 600, 800, "", 7);
    mirror(1560, -700, 600, 800, "", 7);
    put(`<div class="neon">salon</div>`, { x: -1560, y: -1330, z: -1488, w: 560, h: 200 });
    put(shelfSVG, { x: 1560, y: -50, z: -1488, w: 620, h: 440 });
    put(plantSVG, { x: -2350, y: 550, z: -1300, w: 360, h: 700 });
    // the counter: walnut front, brass edge, pale stone top
    put("", { x: 0, y: 525, z: -900, w: 2000, h: 750, cls: "cfront" });
    put("", { x: 0, y: 160, z: -899, w: 2000, h: 22, css: "background:linear-gradient(180deg,#F2D58A,#A8822F)" });
    put("", { x: 0, y: 150, z: -1150, w: 2000, h: 500, rx: 90, cls: "ctop" });
    put("", { x: 0, y: 149, z: -1060, w: 420, h: 150, rx: 90, css: "background:radial-gradient(closest-side,rgba(0,0,0,.55),rgba(0,0,0,0));" });
    put("", { x: 0, y: 100, z: -1085, w: 150, h: 110, rx: -20, css: "background:linear-gradient(180deg,#2a2624,#121010);border-radius:12px 12px 4px 4px" });
    put(cupSVG, { x: -470, y: -20, z: -1120, w: 200, h: 340 });
    put(towelsSVG, { x: -780, y: 40, z: -1220, w: 280, h: 220 });
    put(spraySVG, { x: 470, y: -30, z: -1160, w: 140, h: 360 });
    put(clipperSVG, { x: 700, y: 92, z: -1010, w: 220, h: 120 });
    // chairs: one beside the counter, two the camera flies past
    put(chairSVG("chA"), { x: -900, y: 520, z: -560, w: 520, h: 760 });
    put(chairSVG("chB"), { x: 820, y: 520, z: 380, w: 520, h: 760, sx: -1 });
    put(chairSVG("chC"), { x: -860, y: 520, z: 1350, w: 520, h: 760 });
    // barber pole on the right
    put(`<div class="stripes" id="pole-s"></div><div class="shade"></div>`, { x: 1220, y: -260, z: -700, w: 110, h: 640, cls: "pole" });
    put("", { x: 1220, y: -600, z: -700, w: 150, h: 50, cls: "cap" });
    put("", { x: 1220, y: 80, z: -700, w: 150, h: 50, cls: "cap" });
    // pendant lamps hanging into the frame
    put(lampSVG, { x: 380, y: -1180, z: -300, w: 300, h: 820 });
    put(lampSVG, { x: -420, y: -1150, z: 700, w: 300, h: 820 });
    put(lampSVG, { x: 300, y: -1200, z: 1800, w: 300, h: 820 });
  }

  /* ---------- the camera ---------- */
  let C = null;
  function cam(t) {
    const u = clamp(t / C.flyEnd, 0, 1), p = 1 - Math.pow(1 - u, 2.4);
    const q = smooth(clamp((t - C.flyEnd) / (C.real + 0.8 - C.flyEnd), 0, 1));
    const bob = 7 * Math.sin(t * 6.3) * (1 - u);
    return { x: lerp(260, 0, p), y: lerp(-70, 0, p) + 30 * q + bob, z: lerp(-2700, 350, p) + 280 * q, ry: lerp(9, 0, p) };
  }
  // a point standing in the room → stage coordinates (room = translate3d(x,y,z) rotateY(ry))
  function world(l, t) {
    const k = cam(t), a = rad(k.ry);
    return { x: k.x + l.x * Math.cos(a) + l.z * Math.sin(a), y: k.y + l.y, z: k.z - l.x * Math.sin(a) + l.z * Math.cos(a), ry: k.ry };
  }

  function animate(tl, c, bake) {
    C = c;
    const end = c.real + 0.85;
    bake("#room", 0, end, (t) => { const k = cam(t); return { x: k.x, y: k.y, z: k.z, rotationY: k.ry }; }, 30);
    // hide anything before it gets within 600 px of the lens
    items.forEach(({ el, near }) => {
      for (let t = 0; t <= end; t += 1 / 60) if (near + cam(t).z > 2000) { tl.set(el, { autoAlpha: 0 }, t); break; }
    });
    // the big mirror's bulbs light up one by one as the camera arrives (build.mjs ticks at the same times)
    const ids = [...document.querySelectorAll("#room .bon[id^='mb']")];
    ids.forEach((b, k) => tl.fromTo(b, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "power2.out", immediateRender: false }, c.flyEnd - 0.9 + Math.min(k, 11) * 0.07));
    // the other bulbs glow already, flickering a little
    document.querySelectorAll("#room .bon:not([id^='mb'])").forEach((b, k) => tl.fromTo(b, { opacity: 0.75 }, { opacity: 1, duration: 0.18 + (k % 4) * 0.05, yoyo: true, repeat: 7, ease: "sine.inOut", immediateRender: false }, (k % 5) * 0.07));
    tl.fromTo(".neon", { opacity: 0.2 }, { keyframes: [{ opacity: 1, duration: 0.06 }, { opacity: 0.35, duration: 0.05 }, { opacity: 1, duration: 0.08 }], immediateRender: false }, 0.35);
    tl.fromTo("#pole-s", { backgroundPositionY: "0px" }, { backgroundPositionY: "-1040px", duration: end, ease: "none", immediateRender: false }, 0);
    // as the phone lifts off, the room falls into shadow
    tl.fromTo("#salon-dim", { opacity: 0 }, { opacity: 0.6, duration: c.real - c.up, ease: "power1.in", immediateRender: false }, c.up);
  }

  window.Salon = { build, animate, cam, world };
})();
