/* lib/shop3d.js — "Glasovna poruka": the barbershop in real 3D (Three.js, the 147-poruka look: sculpted primitives, PBR, soft
   shadows, depth of field, bloom, a film grade). renderAt(t) poses everything from the clock and renders #gl (1080×1920) behind the
   DOM overlays (the voice-message cards, the freeze headline, the app phone, the push, the end card).
     THE SHOP   an evening in December: black/cream checker floor, dark teal walls over a walnut wainscot, a big window with
                falling snow, a garland, the Christmas tree (twinkling), a turning barber pole, a wall clock that TICKS (boredom),
                shelves of products, two pendant lamps (shadows)
     KENAN      (the series' barber: mustard shirt + brown leather apron) sits in his own barber chair between clients; his phone
                lies on the station (the foreground) and plays Mirza's endless voice message on speaker
     ACTING     looks at the phone → bored: chin on his fist, heavy eyelids → his head SLIPS off the fist → jolts awake → dozes off:
                eyes shut, head back on the headrest, mouth open (snoring) → [grey freeze] → payoff: awake, upright, a smile
   Camera = the mirror: we look at him from the station. Shots: the hook/doze (one slow push-in) · the bokeh behind the client's
   phone (the tree, way out of focus) · the payoff (a slow drift). Everything is a pure function of t (seeded randomness only). */
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { BokehPass } from "three/addons/postprocessing/BokehPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RectAreaLightUniformsLib } from "three/addons/lights/RectAreaLightUniformsLib.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const Z = window.Z, c = Z.T.cues, DUR = Z.T.total;
const W = 1080, H = 1920, PR = 1.2;

/* ================= helpers ================= */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, p) => a + (b - a) * p;
const smooth = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const easeIO = (x) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x));
const bump = (a, b, t) => Math.sin(Math.PI * clamp((t - a) / (b - a)));   // 0 → 1 → 0 over [a, b]
function rng(seed) { let s = seed | 0; return () => { s = (s + 0x6d2b79f5) | 0; let q = Math.imul(s ^ (s >>> 15), 1 | s); q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296; }; }
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
function canvasTex(w, h, draw, opts = {}) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const g = cv.getContext("2d"); draw(g, w, h);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = opts.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace; tex.anisotropy = 8;
  if (opts.repeat) { tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(opts.repeat[0], opts.repeat[1]); }
  return tex;
}
function noiseFill(g, w, h, seed, base, amp, n = 40000, size = 2) {
  const r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { const v = (r() - 0.5) * amp; g.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`; g.fillRect(r() * w, r() * h, size, size); }
}

/* ================= renderer, scene, camera ================= */
const canvas = document.getElementById("gl");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: true });
renderer.setPixelRatio(PR); renderer.setSize(W, H, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
RectAreaLightUniformsLib.init();
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x07090b);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.16;
const camera = new THREE.PerspectiveCamera(44, W / H, 0.02, 60);

/* ================= textures ================= */
const woodDraw = (base, light, dark, seed) => (g, w, h) => {
  const r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    const y = r() * h, a = 0.03 + r() * 0.1, amp = 3 + r() * 14, f = 0.002 + r() * 0.006;
    g.strokeStyle = r() > 0.45 ? `rgba(${dark},${a})` : `rgba(${light},${a * 0.8})`; g.lineWidth = 0.8 + r() * 3;
    g.beginPath(); for (let x = 0; x <= w; x += 12) g.lineTo(x, y + Math.sin(x * f + i) * amp); g.stroke();
  }
};
const T = {
  walnut: canvasTex(1024, 512, woodDraw("#4a2c1a", "170,110,60", "20,8,4", 11)),
  panel: canvasTex(1024, 512, (g, w, h) => {
    woodDraw("#3e2516", "160,100,55", "18,7,3", 17)(g, w, h);
    g.strokeStyle = "rgba(10,4,0,.55)"; g.lineWidth = 6; for (let x = 0; x < w; x += 256) { g.strokeRect(x + 22, 40, 212, h - 80); }
    g.strokeStyle = "rgba(255,200,140,.08)"; g.lineWidth = 2; for (let x = 0; x < w; x += 256) { g.strokeRect(x + 28, 46, 200, h - 92); }
  }, { repeat: [3, 1] }),
  checker: canvasTex(1024, 1024, (g, w, h) => {
    const n = 8, s = w / n, r = rng(3);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const k = (i + j) % 2; g.fillStyle = k ? "#e9e2d2" : "#17181b"; g.fillRect(i * s, j * s, s, s);
      for (let q = 0; q < 220; q++) { g.fillStyle = k ? `rgba(120,100,70,${r() * 0.07})` : `rgba(255,255,255,${r() * 0.035})`; g.fillRect(i * s + r() * s, j * s + r() * s, 2, 2); }
      g.strokeStyle = "rgba(60,55,50,.5)"; g.lineWidth = 3; g.strokeRect(i * s, j * s, s, s);
    }
  }, { repeat: [6, 6] }),
  teal: canvasTex(512, 512, (g, w, h) => { noiseFill(g, w, h, 31, "#173a3c", 0.06, 22000, 2); }, { repeat: [5, 2] }),
  leather: canvasTex(256, 256, (g, w, h) => noiseFill(g, w, h, 41, "#6a1418", 0.12, 9000, 1), { repeat: [2, 2] }),
  apron: canvasTex(256, 256, (g, w, h) => { noiseFill(g, w, h, 43, "#6b3e22", 0.14, 9000, 1); g.strokeStyle = "rgba(240,210,170,.35)"; g.setLineDash([8, 7]); g.lineWidth = 3; g.strokeRect(10, 10, w - 20, h - 20); }),
  shirt: canvasTex(256, 256, (g, w, h) => { noiseFill(g, w, h, 47, "#c9962e", 0.08, 8000, 1); g.strokeStyle = "rgba(0,0,0,.07)"; g.lineWidth = 2; for (let x = 0; x < w; x += 8) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } }, { repeat: [3, 3] }),
  trousers: canvasTex(256, 256, (g, w, h) => noiseFill(g, w, h, 53, "#26282e", 0.1, 8000, 1), { repeat: [2, 2] }),
  night: canvasTex(512, 640, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, "#050b22"); sky.addColorStop(0.7, "#1b2a55"); sky.addColorStop(1, "#33406e"); g.fillStyle = sky; g.fillRect(0, 0, w, h);
    const r = rng(81); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${0.4 + r() * 0.5})`; g.fillRect(r() * w, r() * h * 0.6, 2, 2); }
    for (let i = 0; i < 9; i++) { const x = i * 64 - 10, hh = 120 + r() * 160; g.fillStyle = "#0b1226"; g.fillRect(x, h - hh - 80, 58, hh + 80); for (let k = 0; k < 10; k++) if (r() > 0.4) { g.fillStyle = "rgba(255,200,120,.85)"; g.fillRect(x + 8 + (k % 3) * 16, h - hh - 60 + Math.floor(k / 3) * 30, 8, 12); } }
    g.fillStyle = "#e9eef8"; g.beginPath(); g.moveTo(0, h - 70); for (let x = 0; x <= w; x += 32) g.lineTo(x, h - 70 - 14 * Math.sin(x * 0.02)); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  }),
  dot: canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }),
  pole: canvasTex(256, 512, (g, w, h) => {
    g.fillStyle = "#f4efe6"; g.fillRect(0, 0, w, h);
    const band = 64; for (let k = -8; k < 16; k++) { g.fillStyle = k % 2 ? "#c8202a" : "#1f4fa8"; if (k % 3 === 2) continue; g.beginPath(); const y = k * band; g.moveTo(0, y); g.lineTo(w, y + band * 1.4); g.lineTo(w, y + band * 1.4 + band * 0.75); g.lineTo(0, y + band * 0.75); g.fill(); }
  }),
  clock: canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = "#f3ede0"; g.beginPath(); g.arc(256, 256, 250, 0, 7); g.fill();
    g.fillStyle = "#141414"; for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, r0 = i % 5 ? 222 : 200; g.save(); g.translate(256, 256); g.rotate(a); g.fillRect(-(i % 5 ? 3 : 7), -238, i % 5 ? 6 : 14, 238 - r0); g.restore(); }
    g.font = "700 64px Inter, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    [12, 3, 6, 9].forEach((n, i) => { const a = i * Math.PI / 2; g.fillText(String(n), 256 + Math.sin(a) * 160, 256 - Math.cos(a) * 160); });
  }),
  neon: canvasTex(1024, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.font = "italic 800 170px 'Plus Jakarta Sans', Inter, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    g.shadowColor = "rgba(255,120,90,1)"; g.shadowBlur = 40; g.fillStyle = "#ffd7c8"; g.fillText("BARBER", w / 2, h / 2 + 6);
    g.shadowBlur = 12; g.fillText("BARBER", w / 2, h / 2 + 6);
  }),
};
// the phone on the station: Mirza's voice message, playing
const phoneTex = canvasTex(256, 520, (g, w, h) => {
  const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#1a1d22"); bg.addColorStop(1, "#0e1013"); g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.fillStyle = "#2b2f36"; g.fillRect(0, 0, w, 70); g.fillStyle = "#e7e9ee"; g.font = "700 26px Inter, sans-serif"; g.fillText("Mirza", 70, 46);
  g.fillStyle = "#8a93a3"; g.beginPath(); g.arc(38, 38, 20, 0, 7); g.fill();
  [[140, "4:37"], [250, "6:03"], [360, "2:51"]].forEach(([y, d]) => {
    g.fillStyle = "#e9ecf1"; g.beginPath(); g.roundRect(16, y, 206, 70, 22); g.fill();
    g.fillStyle = "#F0502E"; g.beginPath(); g.arc(50, y + 35, 18, 0, 7); g.fill();
    g.fillStyle = "#606874"; for (let k = 0; k < 18; k++) { const hh = 6 + 22 * Math.abs(Math.sin(k * 1.7 + y)); g.fillRect(78 + k * 7, y + 35 - hh / 2, 4, hh); }
    g.fillStyle = "#606874"; g.font = "600 16px Inter, sans-serif"; g.fillText(d, 184, y + 62);
  });
});

/* ================= materials ================= */
const M = {
  floor: new THREE.MeshPhysicalMaterial({ map: T.checker, roughness: 0.35, clearcoat: 0.35, clearcoatRoughness: 0.4 }),
  teal: new THREE.MeshStandardMaterial({ map: T.teal, roughness: 0.95 }),
  panel: new THREE.MeshStandardMaterial({ map: T.panel, roughness: 0.6 }),
  walnut: new THREE.MeshPhysicalMaterial({ map: T.walnut, roughness: 0.45, clearcoat: 0.25, clearcoatRoughness: 0.4 }),
  station: new THREE.MeshPhysicalMaterial({ color: 0xf1ebe0, roughness: 0.25, clearcoat: 0.8, clearcoatRoughness: 0.2 }),
  chrome: new THREE.MeshStandardMaterial({ color: 0xdfe3e8, roughness: 0.12, metalness: 1 }),
  leather: new THREE.MeshPhysicalMaterial({ map: T.leather, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.35 }),
  metalDark: new THREE.MeshStandardMaterial({ color: 0x1a1a1e, roughness: 0.35, metalness: 0.8 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xc9a15a, roughness: 0.3, metalness: 0.9 }),
  ceramic: new THREE.MeshPhysicalMaterial({ color: 0xf6f1e8, roughness: 0.25, clearcoat: 0.6 }),
  ceramicRed: new THREE.MeshPhysicalMaterial({ color: 0xb8322c, roughness: 0.3, clearcoat: 0.6 }),
  coffee: new THREE.MeshPhysicalMaterial({ color: 0x2a140a, roughness: 0.08, clearcoat: 1 }),
  phone: new THREE.MeshPhysicalMaterial({ color: 0x1b1b1f, roughness: 0.25, metalness: 0.6, clearcoat: 1 }),
  needle: new THREE.MeshStandardMaterial({ color: 0x1e5a3a, roughness: 0.8, flatShading: true }),
  needle2: new THREE.MeshStandardMaterial({ color: 0x174a30, roughness: 0.8, flatShading: true }),
  trunk: new THREE.MeshStandardMaterial({ color: 0x3a2416, roughness: 0.9 }),
  skin: new THREE.MeshPhysicalMaterial({ color: 0xc99a80, roughness: 0.55, sheen: 0.3, sheenColor: new THREE.Color(0xffd0b8) }),
  hair: new THREE.MeshStandardMaterial({ color: 0x2b1d14, roughness: 0.7 }),
  beard: new THREE.MeshStandardMaterial({ color: 0x3a2a1e, roughness: 0.9 }),
  eye: new THREE.MeshPhysicalMaterial({ color: 0x1a120c, roughness: 0.1, clearcoat: 1 }),
  mouth: new THREE.MeshStandardMaterial({ color: 0x3a1410, roughness: 0.8 }),
  shirt: new THREE.MeshStandardMaterial({ map: T.shirt, roughness: 0.95 }),
  apron: new THREE.MeshPhysicalMaterial({ map: T.apron, roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.5 }),
  trousers: new THREE.MeshStandardMaterial({ map: T.trousers, roughness: 0.9 }),
  shoe: new THREE.MeshPhysicalMaterial({ color: 0x2a1a10, roughness: 0.35, clearcoat: 0.7 }),
  frame: new THREE.MeshStandardMaterial({ color: 0xede5d6, roughness: 0.6 }),
  black: new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.5 }),
  comb: new THREE.MeshPhysicalMaterial({ color: 0x141414, roughness: 0.3, clearcoat: 0.8 }),
};
const glow = (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
function mesh(geo, mat, x = 0, y = 0, z = 0, parent = scene, shadow = true) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m; }
const rbox = (w, h, d, r = 0.03, seg = 4) => new RoundedBoxGeometry(w, h, d, seg, r);
const sprite = (map, color, size, parent, x, y, z, additive = true) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, color, transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: false })); s.scale.set(size, size, size); s.position.set(x, y, z); parent.add(s); return s; };

/* ================= reusable pieces (from 147 poruka) ================= */
function makeTree(parent, x, z, h, seed) {
  const G = new THREE.Group(); G.position.set(x, 0, z); parent.add(G);
  const r = rng(seed);
  mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.35, 12), M.trunk, 0, 0.17, 0, G);
  mesh(new THREE.CylinderGeometry(0.26, 0.22, 0.2, 24), M.ceramicRed, 0, 0.1, 0, G);
  const tiers = 7;
  for (let k = 0; k < tiers; k++) {
    const rad = lerp(0.85, 0.18, k / (tiers - 1)) * h / 2.3, th = h * 0.26, y = 0.3 + k * (h - 0.45) / tiers + th / 2;
    const geo = new THREE.ConeGeometry(rad, th, 40, 3, true);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const px = p.getX(i), py = p.getY(i), pz = p.getZ(i), a = Math.atan2(pz, px), j = 1 + 0.08 * Math.sin(a * 9 + k) + (py < -th * 0.4 ? 0.06 * Math.sin(a * 23) : 0); p.setXYZ(i, px * j, py, pz * j); }
    geo.computeVertexNormals();
    mesh(geo, k % 2 ? M.needle : M.needle2, 0, y, 0, G).rotation.y = k * 0.7;
  }
  const OC = [0xd6403a, 0xe9b23a, 0x3d7fd9, 0xc0392b, 0xf2efe6, 0x8e3fb8];
  for (let i = 0; i < 36; i++) {
    const v = 0.08 + 0.82 * r(), y = 0.35 + v * (h - 0.6), rad = lerp(0.85, 0.2, v) * h / 2.3 * 0.86, a = r() * Math.PI * 2;
    const om = new THREE.MeshPhysicalMaterial({ color: OC[i % OC.length], roughness: 0.15, metalness: 0.5, clearcoat: 1 });
    mesh(new THREE.SphereGeometry(0.035 + r() * 0.02, 20, 14), om, Math.cos(a) * rad, y, Math.sin(a) * rad, G);
  }
  const N = 190, LC = [0xffe6a8, 0xff5a4e, 0x5ad1ff, 0xffd24a, 0x7dff8a, 0xff8ad8];
  const inst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.012, 8, 6), new THREE.MeshBasicMaterial({ toneMapped: false }), N);
  const base = [], m4 = new THREE.Matrix4();
  for (let i = 0; i < N; i++) {
    const u = i / N, y = 0.35 + u * (h - 0.55), rad = lerp(0.85, 0.16, u) * h / 2.3 * 0.95, a = u * Math.PI * 2 * 7 + r() * 0.3;
    m4.makeTranslation(Math.cos(a) * rad, y, Math.sin(a) * rad); inst.setMatrixAt(i, m4);
    base.push({ col: new THREE.Color(LC[i % LC.length]), ph: r() * 6.28 });
  }
  inst.setColorAt(0, new THREE.Color()); G.add(inst);
  const shape = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 0.045 : 0.11; const px = Math.cos(a) * rr, py = -Math.sin(a) * rr; i ? shape.lineTo(px, py) : shape.moveTo(px, py); }
  mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.025, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 }), glow(0xffd24a), 0, h + 0.05, 0, G, false);
  const starGlow = sprite(T.dot, 0xffcf70, 0.32, G, 0, h + 0.06, 0.02);
  const light = new THREE.PointLight(0xffb86a, 2.0, 4.5, 2); light.position.set(0, h * 0.55, 0.4); G.add(light);
  return { G, inst, base, starGlow, light };
}
function makeGarland(parent, x0, x1, y, z, n, seed) {
  const r = rng(seed), inst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.018, 8, 6), new THREE.MeshBasicMaterial({ toneMapped: false }), n), m4 = new THREE.Matrix4(), base = [];
  for (let i = 0; i < n; i++) { const u = i / (n - 1), seg = (u * 4) % 1; m4.makeTranslation(lerp(x0, x1, u), y - 0.14 * Math.sin(Math.PI * seg), z); inst.setMatrixAt(i, m4); base.push({ col: new THREE.Color(0xffd89a), ph: r() * 6.28 }); }
  inst.setColorAt(0, new THREE.Color()); parent.add(inst);
  return { inst, base };
}
function makeWindow(parent, x, y, z, w, h, tex) {
  const G = new THREE.Group(); G.position.set(x, y, z); parent.add(G);
  mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, color: new THREE.Color(0.8, 0.8, 0.85) }), 0, 0, 0, G, false);
  [[0, h / 2, w + 0.1, 0.06], [0, -h / 2, w + 0.1, 0.06], [-w / 2, 0, 0.06, h], [w / 2, 0, 0.06, h], [0, 0, 0.04, h], [0, 0.05, w, 0.04]].forEach(([px, py, lw, lh]) => mesh(new THREE.BoxGeometry(lw, lh, 0.06), M.frame, px, py, 0.03, G));
  mesh(new THREE.BoxGeometry(w + 0.2, 0.04, 0.16), M.frame, 0, -h / 2 - 0.02, 0.08, G);
  const r = rng(Math.round(x * 13 + y * 7)), flakes = [];
  const fm = new THREE.SpriteMaterial({ map: T.dot, color: 0xffffff, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.85 });
  for (let i = 0; i < 80; i++) { const s = new THREE.Sprite(fm); const sz = 0.012 + r() * 0.022; s.scale.set(sz, sz, sz); s.position.set((r() - 0.5) * w * 0.95, (r() - 0.5) * h, 0.01); s.userData = { y0: s.position.y, sp: 0.12 + r() * 0.2, ph: r() * 6 }; G.add(s); flakes.push(s); }
  return { G, flakes, w, h };
}
const tickTwinkle = (gar, t, speed = 2.6, floor = 0.35) => { const col = new THREE.Color(); gar.base.forEach((b, i) => { col.copy(b.col).multiplyScalar(1.25 * (floor + (1 - floor) * (0.5 + 0.5 * Math.sin(t * speed + b.ph)))); gar.inst.setColorAt(i, col); }); gar.inst.instanceColor.needsUpdate = true; };
const tickSnow = (win, t) => win.flakes.forEach((s) => { const d = s.userData, hh = win.h; s.position.y = ((d.y0 - t * d.sp + hh / 2) % hh + hh) % hh - hh / 2; s.position.x += 0.0004 * Math.sin(t * 1.3 + d.ph); });

/* ================= KENAN (sculpted from primitives; the series' outfit: mustard shirt + brown leather apron) ================= */
function setLimb(m, a, b, len0) { const d = new THREE.Vector3().subVectors(b, a), len = d.length(); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); m.scale.set(1, len / len0, 1); }
function capsuleBetween(a, b, r, mat, parent) {
  const d = new THREE.Vector3().subVectors(b, a), len = d.length();
  const m = mesh(new THREE.CapsuleGeometry(r, Math.max(0.001, len), 8, 16), mat, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, parent);
  m.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); return m;
}
function makeHead(parent) {
  const HD = new THREE.Group(); parent.add(HD);
  const skull = mesh(new THREE.SphereGeometry(0.105, 40, 32), M.skin, 0, 0.11, 0, HD); skull.scale.set(0.92, 1.08, 1.0);
  const jaw = mesh(new THREE.SphereGeometry(0.085, 32, 24), M.skin, 0, 0.055, 0.02, HD); jaw.scale.set(0.95, 0.8, 0.95);
  const beard = mesh(new THREE.SphereGeometry(0.089, 32, 24, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), M.beard, 0, 0.06, 0.02, HD); beard.scale.set(0.96, 0.85, 0.98);
  // a moustache over the mouth
  const mo = mesh(new THREE.CapsuleGeometry(0.009, 0.05, 4, 12), M.beard, 0, 0.081, 0.1, HD); mo.rotation.z = Math.PI / 2; mo.scale.set(1, 1, 0.8);
  const hair = mesh(new THREE.SphereGeometry(0.111, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.42), M.hair, 0, 0.125, -0.006, HD); hair.scale.set(0.95, 1.08, 1.04);
  mesh(new THREE.SphereGeometry(0.06, 20, 16), M.hair, 0, 0.19, 0.03, HD).scale.set(1.3, 0.55, 1.0);
  [-1, 1].forEach((s) => { const ear = mesh(new THREE.SphereGeometry(0.022, 16, 12), M.skin, s * 0.098, 0.1, -0.005, HD); ear.scale.set(0.45, 1, 0.8); });
  const nose = mesh(new THREE.SphereGeometry(0.02, 16, 12), M.skin, 0, 0.098, 0.103, HD); nose.scale.set(0.8, 1.1, 1.0);
  // eyes: dark glossy dots that squash shut (scale.y = openness); the upper lid = a skin lid that slides down over each eye;
  // brows that sink as he gets sleepy and jump when he jolts awake
  const eyes = [], lids = [], brows = [];
  [-1, 1].forEach((s) => {
    eyes.push(mesh(new THREE.SphereGeometry(0.011, 14, 10), M.eye, s * 0.034, 0.122, 0.094, HD, false));
    const lid = mesh(new THREE.SphereGeometry(0.0135, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), M.skin, s * 0.034, 0.122, 0.092, HD, false);
    lid.rotation.x = -Math.PI / 2; lid.userData.s = s; lids.push(lid);
    const br = mesh(rbox(0.032, 0.008, 0.01, 0.003), M.hair, s * 0.036, 0.145, 0.096, HD, false); br.rotation.z = s * -0.12; br.userData.s = s; brows.push(br);
  });
  // the mouth: a soft smile (a torus arc) and an open mouth (a dark oval: the yawn / the snore)
  const smile = mesh(new THREE.TorusGeometry(0.018, 0.0035, 8, 20, Math.PI), M.mouth, 0, 0.074, 0.103, HD, false); smile.rotation.z = Math.PI;
  const open = mesh(new THREE.SphereGeometry(0.014, 16, 12), M.mouth, 0, 0.068, 0.1, HD, false); open.scale.set(1, 0.2, 0.5);
  return { HD, eyes, lids, brows, smile, open };
}
function makeHand(parent, side) {
  const Hd = new THREE.Group(); parent.add(Hd);
  mesh(rbox(0.07, 0.028, 0.08, 0.012), M.skin, 0, 0, 0.045, Hd);
  const fingers = [];
  [-0.026, -0.009, 0.008, 0.025].forEach((x, i) => {
    const K = new THREE.Group(); K.position.set(x * side, -0.002, 0.083); Hd.add(K);
    const len = [0.036, 0.042, 0.04, 0.032][i];
    const f1 = mesh(new THREE.CapsuleGeometry(0.0085, len * 0.55, 4, 10), M.skin, 0, 0, len * 0.3, K); f1.rotation.x = Math.PI / 2;
    const K2 = new THREE.Group(); K2.position.set(0, 0, len * 0.62); K.add(K2);
    const f2 = mesh(new THREE.CapsuleGeometry(0.008, len * 0.4, 4, 10), M.skin, 0, 0, len * 0.22, K2); f2.rotation.x = Math.PI / 2;
    fingers.push({ K, K2 });
  });
  const TH = new THREE.Group(); TH.position.set(0.036 * side, -0.006, 0.03); Hd.add(TH);
  const th = mesh(new THREE.CapsuleGeometry(0.01, 0.035, 4, 10), M.skin, 0, 0, 0.022, TH); th.rotation.x = Math.PI / 2;
  return { Hd, fingers, TH, side };
}
function orientHand(H, wr, dirZ, upY, curl, thumb) {
  const z = dirZ.clone().normalize(), x = new THREE.Vector3().crossVectors(upY, z).normalize(), y = new THREE.Vector3().crossVectors(z, x).normalize();
  H.Hd.position.copy(wr); H.Hd.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
  H.fingers.forEach((f) => { f.K.rotation.x = curl; f.K2.rotation.x = curl * 0.9; });
  H.TH.rotation.set(thumb * 0.6, -0.5 * H.side, 0);
}

/* ================= THE SHOP ================= */
const SHOP = new THREE.Group(); scene.add(SHOP);
const CZ = -1.25;   // the barber chair (faces +z, toward the camera = the mirror)
mesh(new THREE.PlaneGeometry(14, 14), M.floor, 0, 0, 0, SHOP, false).rotation.x = -Math.PI / 2;
// back wall: teal plaster over a walnut wainscot, a skirting board; side walls the same
const BZ = -3.0;
mesh(new THREE.PlaneGeometry(10, 2.3), M.teal, 0, 2.15, BZ, SHOP, false);
mesh(new THREE.PlaneGeometry(10, 1.0), M.panel, 0, 0.5, BZ + 0.005, SHOP, false);
mesh(new THREE.BoxGeometry(10, 0.05, 0.05), M.walnut, 0, 1.02, BZ + 0.03, SHOP);
[-1, 1].forEach((s) => {
  const wl = mesh(new THREE.PlaneGeometry(8, 2.3), M.teal, s * 3.0, 2.15, 0, SHOP, false); wl.rotation.y = -s * Math.PI / 2;
  const wp = mesh(new THREE.PlaneGeometry(8, 1.0), M.panel, s * 2.995, 0.5, 0, SHOP, false); wp.rotation.y = -s * Math.PI / 2;
});
// the window (left of him) with the snowy night, a garland over it
const win = makeWindow(SHOP, -1.35, 1.75, BZ + 0.02, 1.3, 1.25, T.night);
const winLight = new THREE.RectAreaLight(0x7f95ff, 1.6, 1.3, 1.25); winLight.position.set(-1.35, 1.75, BZ + 0.1); winLight.lookAt(-0.6, 1.0, 0); SHOP.add(winLight);
const gar = makeGarland(SHOP, -3, 3, 2.85, BZ + 0.04, 70, 3);
// the neon sign (right, above the shelves)
const neon = mesh(new THREE.PlaneGeometry(1.1, 0.275), new THREE.MeshBasicMaterial({ map: T.neon, transparent: true, toneMapped: false, depthWrite: false }), 0.98, 2.5, BZ + 0.02, SHOP, false);
const neonL = new THREE.PointLight(0xff8a6a, 0.6, 2.6, 2); neonL.position.set(0.98, 2.45, BZ + 0.4); SHOP.add(neonL);
// shelves with products (right)
[1.55, 1.95].forEach((y, k) => {
  mesh(rbox(1.3, 0.035, 0.22, 0.01), M.walnut, 1.3, y, BZ + 0.11, SHOP);
  const r = rng(90 + k), cols = [0x2d6a4f, 0xe9b23a, 0x1f4fa8, 0xf2efe6, 0x9b2226, 0x141414, 0xc89b6d];
  for (let i = 0; i < 9; i++) {
    const h = 0.12 + r() * 0.12, rad = 0.028 + r() * 0.02, x = 0.75 + i * 0.135 + (r() - 0.5) * 0.02;
    const mat = new THREE.MeshPhysicalMaterial({ color: cols[Math.floor(r() * cols.length)], roughness: 0.2, clearcoat: 1, metalness: r() > 0.7 ? 0.5 : 0 });
    mesh(r() > 0.5 ? new THREE.CylinderGeometry(rad, rad, h, 20) : rbox(rad * 2, h, rad * 1.6, 0.01), mat, x, y + 0.018 + h / 2, BZ + 0.11, SHOP);
    mesh(new THREE.CylinderGeometry(rad * 0.5, rad * 0.5, 0.03, 12), M.black, x, y + 0.018 + h + 0.015, BZ + 0.11, SHOP);
  }
});
// the wall clock (above, between the window and the shelves): ticks every second
const CLK = new THREE.Group(); CLK.position.set(0.15, 2.3, BZ + 0.03); SHOP.add(CLK);
mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.04, 48), M.black, 0, 0, 0, CLK).rotation.x = Math.PI / 2;
mesh(new THREE.CircleGeometry(0.215, 48), new THREE.MeshStandardMaterial({ map: T.clock, roughness: 0.6 }), 0, 0, 0.022, CLK, false);
const hand = (len, w, mat) => { const P = new THREE.Group(); P.position.z = 0.026; CLK.add(P); mesh(new THREE.BoxGeometry(w, len, 0.004), mat, 0, len / 2 - 0.02, 0, P, false); return P; };
const hHr = hand(0.11, 0.014, M.black), hMin = hand(0.16, 0.01, M.black), hSec = hand(0.18, 0.004, new THREE.MeshStandardMaterial({ color: 0xc8202a }));
// the barber pole (left wall, near the window): the stripes scroll
const POLE = new THREE.Group(); POLE.position.set(-2.45, 1.5, BZ + 0.22); SHOP.add(POLE);
const poleMat = new THREE.MeshPhysicalMaterial({ map: T.pole, roughness: 0.2, clearcoat: 1, emissive: 0xffffff, emissiveMap: T.pole, emissiveIntensity: 0.25 });
T.pole.wrapS = T.pole.wrapT = THREE.RepeatWrapping;
mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.6, 32), poleMat, 0, 0, 0, POLE);
mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.62, 32, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, transmission: 1, thickness: 0.01, transparent: true, opacity: 0.25 }), 0, 0, 0, POLE, false);
[-1, 1].forEach((s) => { mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.06, 32), M.chrome, 0, s * 0.33, 0, POLE); mesh(new THREE.SphereGeometry(0.075, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.chrome, 0, s * 0.36, 0, POLE).rotation.x = s > 0 ? 0 : Math.PI; });
mesh(new THREE.BoxGeometry(0.05, 0.05, 0.2), M.chrome, 0, 0, -0.12, POLE);
// the Christmas tree (back right corner)
const tree = makeTree(SHOP, 2.2, BZ + 0.6, 2.05, 7);
// a waiting bench along the left wall (behind, out of focus)
mesh(rbox(0.45, 0.08, 1.5, 0.02), M.leather, -2.6, 0.46, -1.6, SHOP); mesh(rbox(0.1, 0.5, 1.5, 0.03), M.leather, -2.82, 0.75, -1.6, SHOP);
[-2.2, -1.0].forEach((z) => mesh(new THREE.BoxGeometry(0.05, 0.42, 0.05), M.chrome, -2.6, 0.21, z, SHOP));
// lights: two pendant lamps over the chair (shadows), the window's blue, a warm fill
SHOP.add(new THREE.HemisphereLight(0x5a6a7a, 0x1a0f08, 0.42));
const lamps = [];
[[-0.35, -0.55], [0.55, -1.55]].forEach(([x, z], i) => {
  mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.9, 6), M.black, x, 2.75, z, SHOP, false);
  mesh(new THREE.CylinderGeometry(0.07, 0.2, 0.18, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.4, metalness: 0.6, side: THREE.DoubleSide }), x, 2.25, z, SHOP);
  const bulb = mesh(new THREE.SphereGeometry(0.045, 16, 12), glow(0xffe2b0), x, 2.18, z, SHOP, false);
  const sp = new THREE.SpotLight(0xffc488, i ? 10 : 16, 6, 0.85, 0.7, 2); sp.position.set(x, 2.15, z); sp.target.position.set(x * 0.3, 0.6, CZ + 0.1); SHOP.add(sp, sp.target);
  sp.castShadow = true; sp.shadow.mapSize.set(2048, 2048); sp.shadow.bias = -0.0005; sp.shadow.radius = 4;
  lamps.push({ bulb, sp });
});
const fill = new THREE.PointLight(0xffb36b, 1.4, 4.5, 2); fill.position.set(0.9, 1.4, 0.6); SHOP.add(fill);
const rim = new THREE.PointLight(0x8fb0ff, 0.9, 3.2, 2); rim.position.set(-1.2, 1.9, -2.2); SHOP.add(rim);

/* ---- the barber chair ---- */
const CH = new THREE.Group(); CH.position.set(0, 0, CZ); SHOP.add(CH);
mesh(new THREE.CylinderGeometry(0.34, 0.36, 0.05, 48), M.chrome, 0, 0.025, 0, CH);
mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.36, 24), M.chrome, 0, 0.23, 0, CH);
mesh(rbox(0.62, 0.06, 0.6, 0.02), M.chrome, 0, 0.43, 0, CH);
mesh(rbox(0.62, 0.15, 0.6, 0.06), M.leather, 0, 0.53, 0.0, CH);
const back = mesh(rbox(0.6, 0.78, 0.14, 0.06), M.leather, 0, 0.98, -0.31, CH); back.rotation.x = -0.12;
mesh(rbox(0.3, 0.17, 0.12, 0.05), M.leather, 0, 1.46, -0.4, CH).rotation.x = -0.2;
mesh(new THREE.BoxGeometry(0.04, 0.2, 0.04), M.chrome, 0, 1.34, -0.4, CH);
[-1, 1].forEach((s) => {
  mesh(rbox(0.1, 0.055, 0.5, 0.025), M.leather, s * 0.37, 0.83, 0.02, CH);
  mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.3, 12), M.chrome, s * 0.37, 0.67, 0.2, CH);
  mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.3, 12), M.chrome, s * 0.37, 0.67, -0.18, CH);
});
mesh(rbox(0.48, 0.03, 0.2, 0.01), M.chrome, 0, 0.2, 0.55, CH);
mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.36, 12), M.chrome, 0, 0.36, 0.42, CH).rotation.x = 0.7;

/* ---- KENAN, sitting ---- */
const MAN = new THREE.Group(); MAN.position.set(0, 0, CZ); SHOP.add(MAN);
mesh(rbox(0.38, 0.18, 0.36, 0.08), M.trousers, 0, 0.68, -0.06, MAN);
[-1, 1].forEach((s) => {
  const hip = v3(s * 0.1, 0.68, -0.02), knee = v3(s * 0.12, 0.68, 0.38), ank = v3(s * 0.13, 0.26, 0.5);
  capsuleBetween(hip, knee, 0.076, M.trousers, MAN); capsuleBetween(knee, ank, 0.063, M.trousers, MAN);
  mesh(rbox(0.11, 0.085, 0.27, 0.035), M.shoe, ank.x, 0.26, ank.z + 0.06, MAN);
});
// the apron over the lap
mesh(rbox(0.34, 0.014, 0.36, 0.007), M.apron, 0, 0.762, 0.16, MAN).rotation.x = 0.02;
mesh(rbox(0.34, 0.14, 0.014, 0.007), M.apron, 0, 0.7, 0.345, MAN).rotation.x = 0.15;
const TOR = new THREE.Group(); TOR.position.set(0, 0.72, -0.1); MAN.add(TOR);
const body = mesh(new THREE.CapsuleGeometry(0.165, 0.3, 10, 24), M.shirt, 0, 0.27, 0, TOR); body.scale.set(1.12, 1, 0.78);
// the apron bib + its neck strap
mesh(rbox(0.27, 0.36, 0.018, 0.01), M.apron, 0, 0.19, 0.128, TOR);
[-1, 1].forEach((s) => { const st = mesh(rbox(0.022, 0.2, 0.012, 0.004), M.apron, s * 0.1, 0.47, 0.09, TOR); st.rotation.z = s * 0.35; st.rotation.x = -0.4; });
mesh(new THREE.TorusGeometry(0.06, 0.018, 10, 24), M.shirt, 0, 0.53, 0.01, TOR).rotation.x = Math.PI / 2;
mesh(new THREE.CylinderGeometry(0.048, 0.052, 0.09, 20), M.skin, 0, 0.56, 0.01, TOR);
const HP = new THREE.Group(); HP.position.set(0, 0.6, 0.01); TOR.add(HP);
const head = makeHead(HP);
const L0 = 0.2;
const arms = [-1, 1].map((s) => ({ s, up: mesh(new THREE.CapsuleGeometry(0.052, L0, 8, 16), M.shirt, 0, 0, 0, TOR), fo: mesh(new THREE.CapsuleGeometry(0.04, L0, 8, 16), M.skin, 0, 0, 0, TOR), cuff: mesh(new THREE.CylinderGeometry(0.055, 0.052, 0.08, 16), M.shirt, 0, 0, 0, TOR), hand: makeHand(TOR, s) }));
// TOR space poses (TOR origin = world (0, 0.72, CZ − 0.1)); the armrests' pads sit at TOR (±0.37, 0.14, 0.12)
const POSE = {
  // forearms along the armrests, the hands curled over their front ends (the elbows close to the body, not splayed)
  rest: (s) => ({ sh: v3(s * 0.19, 0.45, 0.0), el: v3(s * 0.27, 0.2, 0.02), wr: v3(s * 0.33, 0.15, 0.3), dir: v3(s * 0.1, -0.2, 1), up: v3(0, 1, 0), curl: 0.7 }),
  // the chin on his right fist: the elbow just over the right armrest, the forearm angled in and up, the fist under the chin
  chin: (s) => ({ sh: v3(s * 0.19, 0.45, 0.0), el: v3(s * 0.27, 0.2, 0.17), wr: v3(s * 0.05, 0.47, 0.21), dir: v3(-s * 0.3, 1, 0.1), up: v3(0, 0, 1), curl: 1.35 }),
};
function poseArm(A, P0, P1, k) {
  const sh = P0.sh.clone().lerp(P1.sh, k), el = P0.el.clone().lerp(P1.el, k), wr = P0.wr.clone().lerp(P1.wr, k);
  // the elbow moves on an arc (lifted a little mid-way) so the arm never cuts through the armrest
  el.y += 0.05 * Math.sin(Math.PI * k);
  setLimb(A.up, sh, el, L0); setLimb(A.fo, el, wr, L0);
  const d = new THREE.Vector3().subVectors(wr, el).normalize();
  A.cuff.position.copy(el).addScaledVector(d, 0.04); A.cuff.quaternion.setFromUnitVectors(v3(0, 1, 0), d);
  A.fo.position.addScaledVector(d, 0.02);
  orientHand(A.hand, wr, P0.dir.clone().lerp(P1.dir, k), P0.up.clone().lerp(P1.up, k).normalize(), lerp(P0.curl, P1.curl, k), 1);
}

/* ---- the station (the foreground): the counter top, his phone, clippers, a comb, a spray bottle, a coffee cup ---- */
const ST = new THREE.Group(); ST.position.set(0, 0, 0.55); SHOP.add(ST);
const TOPY = 0.92;
mesh(rbox(2.4, 0.06, 0.5, 0.02), M.station, 0, TOPY - 0.03, 0, ST);
mesh(rbox(2.4, 0.9, 0.04, 0.01), M.walnut, 0, 0.45, 0.24, ST);
const PH = new THREE.Group(); PH.position.set(-0.1, TOPY, -0.04); PH.rotation.y = 0.18; ST.add(PH);
mesh(rbox(0.075, 0.008, 0.155, 0.004), M.phone, 0, 0.004, 0, PH);
const scrMat = new THREE.MeshBasicMaterial({ map: phoneTex, toneMapped: false, color: new THREE.Color(0, 0, 0) });
const scr = mesh(new THREE.PlaneGeometry(0.068, 0.146), scrMat, 0, 0.0085, 0, PH, false); scr.rotation.x = -Math.PI / 2;
const phL = new THREE.PointLight(0xbfd8ff, 0, 1.2, 2); phL.position.set(0, 0.08, 0); PH.add(phL);
{ // clippers
  const C = new THREE.Group(); C.position.set(0.38, TOPY, 0.02); C.rotation.y = -0.5; ST.add(C);
  mesh(rbox(0.06, 0.045, 0.17, 0.02), M.black, 0, 0.023, 0, C); mesh(rbox(0.058, 0.012, 0.03, 0.004), M.chrome, 0, 0.03, 0.095, C);
  mesh(new THREE.TorusGeometry(0.02, 0.004, 6, 16), M.brass, 0, 0.046, -0.02, C).rotation.x = Math.PI / 2;
}
{ // a comb
  const Cm = new THREE.Group(); Cm.position.set(0.18, TOPY + 0.004, 0.1); Cm.rotation.y = 0.3; ST.add(Cm);
  mesh(new THREE.BoxGeometry(0.16, 0.006, 0.012), M.comb, 0, 0, 0, Cm);
  for (let i = 0; i < 20; i++) mesh(new THREE.BoxGeometry(0.0025, 0.005, 0.02), M.comb, -0.075 + i * 0.0075, 0, -0.014, Cm, false);
}
{ // a spray bottle
  const S = new THREE.Group(); S.position.set(-0.55, TOPY, -0.06); ST.add(S);
  mesh(new THREE.CylinderGeometry(0.035, 0.038, 0.17, 24), new THREE.MeshPhysicalMaterial({ color: 0x9fd0e8, roughness: 0.1, transmission: 0.6, thickness: 0.04 }), 0, 0.085, 0, S);
  mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.05, 16), M.black, 0, 0.195, 0, S); mesh(rbox(0.05, 0.022, 0.02, 0.006), M.black, 0.015, 0.215, 0, S);
}
// the coffee (steam)
const CUP = new THREE.Group(); CUP.position.set(0.66, TOPY, -0.1); ST.add(CUP);
mesh(new THREE.CylinderGeometry(0.04, 0.034, 0.075, 32), M.ceramic, 0, 0.0375, 0, CUP);
mesh(new THREE.CircleGeometry(0.036, 32), M.coffee, 0, 0.068, 0, CUP, false).rotation.x = -Math.PI / 2;
mesh(new THREE.TorusGeometry(0.022, 0.007, 10, 20, Math.PI * 1.2), M.ceramic, 0.043, 0.04, 0, CUP).rotation.z = -Math.PI * 0.6;
mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.006, 32), M.ceramic, 0, 0.003, 0, CUP);
const steam = []; for (let i = 0; i < 6; i++) steam.push(sprite(T.dot, 0xffffff, 0.05, CUP, 0, 0.1, 0, false));

/* ================= post ================= */
const composer = new EffectComposer(renderer);
composer.setPixelRatio(PR); composer.setSize(W, H);
composer.addPass(new RenderPass(scene, camera));
const bokeh = new BokehPass(scene, camera, { focus: 2.0, aperture: 0.003, maxblur: 0.012 });
composer.addPass(bokeh);
const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.22, 0.3, 0.92);
composer.addPass(bloom);
composer.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uVig: { value: 0.3 }, uGrain: { value: 0.025 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uVig, uGrain; varying vec2 vUv;
    void main(){ vec3 col = texture2D(tDiffuse, vUv).rgb; vec2 d = vUv - 0.5;
      col = mix(col, col * col * (3.0 - 2.0 * col), 0.18);
      float l = dot(col, vec3(0.299, 0.587, 0.114)); col = mix(vec3(l), col, 1.25); col = clamp(col, 0.0, 1.0);
      float v = smoothstep(0.95, 0.25, length(d * vec2(1.0, 0.7))); col *= mix(1.0 - uVig, 1.0, v);
      float n = fract(sin(dot(vUv * vec2(1080.0, 1920.0) + uTime * 91.7, vec2(12.9898, 78.233))) * 43758.5453); col += (n - 0.5) * uGrain;
      gl_FragColor = vec4(col, 1.0); }`,
});
composer.addPass(grade);

/* ================= shots ================= */
const FACE = v3(0, 0.72 + 0.6 + 0.11, CZ - 0.09);   // his face (world), the focus target
function shot(t) {
  // 1. the hook + the doze: ONE slow push-in from the station (the mirror's view) to his face, ending on the freeze
  // (the target sits ABOVE his head, so his face lands in the lower-middle of the frame, under the voice cards)
  if (t < c.color) {
    const u = easeIO(clamp(t / c.freeze)), u2 = smooth(c.doze, c.freeze, t);
    return { pos: v3(lerp(0.24, 0.05, u), lerp(1.3, 1.34, u) - 0.03 * u2, lerp(2.15, 0.75, u)), tgt: v3(lerp(0.03, 0.0, u), lerp(1.56, 1.66, u), CZ), fov: 40, ap: lerp(0.0008, 0.0015, u), focus: FACE };
  }
  // 2. behind the client's phone: the tree + the window lights, way out of focus (warm bokeh)
  if (t < c.pay) {
    const u = (t - c.color) / Math.max(0.1, c.pay - c.color);
    return { pos: v3(lerp(1.2, 1.05, u), lerp(1.45, 1.5, u), lerp(-0.2, -0.35, u)), tgt: v3(2.2, 1.25, BZ + 0.6), fov: 48, ap: 0.03, focus: v3(1.4, 1.3, -1.0), blur: 0.03 };
  }
  // 3. the payoff: a medium shot, a slow drift in; he is awake and relaxed
  const u = easeIO((t - c.pay) / Math.max(0.1, DUR - c.pay));
  return { pos: v3(lerp(-0.28, -0.14, u), lerp(1.3, 1.32, u), lerp(1.9, 1.5, u)), tgt: v3(0.0, lerp(1.56, 1.6, u), CZ), fov: 40, ap: 0.001, focus: FACE };
}

/* ================= his acting (a pure function of t) =================
   look   0 = at the phone on the station (head down), 1 = straight ahead
   chin   0 = hands on the armrests, 1 = the chin on his right fist
   lid    1 = eyes open, 0 = shut      drop   the head slipping off the fist (0 → 1 → snap back)
   back   0 = upright, 1 = head back on the headrest (asleep)      mouth  0 = closed, 1 = wide open (yawn / snore)
   smile  the payoff */
function acting(t) {
  const A = { look: 0, chin: 0, lid: 1, drop: 0, back: 0, mouth: 0, smile: 0, brow: 0, startle: 0, tilt: 0 };
  if (t >= c.pay) {
    const k = smooth(c.pay, c.pay + 0.6, t);
    A.look = 0.75 + 0.1 * Math.sin(t * 0.9); A.smile = k; A.brow = 0.25 * k; A.tilt = -0.06 + 0.03 * Math.sin(t * 1.1);
    A.lid = 1 - ([c.pay + 1.6, c.pay + 3.9].some((b) => Math.abs(t - b) < 0.07) ? 0.9 : 0);
    return A;
  }
  const tt = Math.min(t, c.freeze);   // (the freeze holds his pose)
  // the message arrives: he looks down at the phone
  A.look = 1 - smooth(c.msgIn - 0.2, c.msgIn + 0.35, tt);
  // bored: the chin goes onto the fist; the head lifts a little toward the camera as it settles on the hand
  // v2 (user: the slip + jolt was "too dramatic, not natural"): a slow, real drift into sleep — no snap, no startle anywhere
  A.chin = smooth(c.chin, c.chin + 0.9, tt) * (1 - smooth(c.doze + 0.2, c.doze + 1.8, tt));
  A.look = lerp(A.look, 0.55, smooth(c.chin, c.chin + 0.9, tt));
  // a yawn while the first message drags on
  A.mouth = 0.85 * bump(c.yawn, c.yawn + 1.3, tt);
  // two NODS: the head dips slowly (≈1 s), stays a beat, drifts back up most of the way (≈1 s); the second one is deeper and he
  // never quite comes back from it — it rolls into the head sinking back onto the headrest
  const nod1 = 0.22 * smooth(c.nod1, c.nod1 + 0.95, tt) * (1 - 0.85 * smooth(c.nod1 + 1.05, c.nod1 + 1.95, tt));
  const nod2 = 0.32 * smooth(c.nod2, c.nod2 + 1.0, tt) * (1 - smooth(c.doze + 0.3, c.doze + 1.9, tt));
  A.drop = nod1 + nod2;
  // the eyelids: heavy after the yawn; they sink with each nod and open only halfway as the head drifts back up; shut for good
  let lid = 1 - 0.4 * smooth(c.chin + 0.4, c.chin + 1.8, tt);
  lid -= 1.6 * A.drop;
  lid *= 1 - smooth(c.nod2 + 0.6, c.doze + 1.0, tt);
  A.lid = clamp(lid, 0, 1);
  A.brow = -0.5 * (1 - A.lid);
  // asleep: the head sinks slowly back onto the headrest, tilting to the side; the mouth drops open; slow sleepy breathing
  A.back = smooth(c.doze + 0.3, c.doze + 2.1, tt);
  A.tilt = 0.26 * A.back;
  A.mouth = Math.max(A.mouth, A.back * (0.5 + 0.25 * Math.max(0, Math.sin((tt - c.doze) * 2.2))));
  return A;
}

/* ================= one frame ================= */
function renderAt(tIn) {
  // the loop: the end card dissolves into the very first frame (the film's last 0.35 s render frame 0)
  const t0 = clamp(tIn, 0, DUR - 1 / 60), t = t0 >= c.loop0 ? 0 : t0;
  const S = shot(t);
  // the world clock freezes with the freeze (only the lights keep breathing under the grey)
  const wt = t >= c.freeze && t < c.color ? c.freeze : t;
  tickTwinkle({ inst: tree.inst, base: tree.base }, wt, 3.0, 0.3); tickTwinkle(gar, wt, 2.4, 0.4);
  tree.light.intensity = 1.8 + 0.4 * Math.sin(wt * 3.2); tree.starGlow.material.opacity = 0.35 + 0.1 * Math.sin(wt * 2.6);
  tickSnow(win, wt);
  T.pole.offset.y = -wt * 0.35;
  neon.material.opacity = 0.92 + 0.08 * Math.sin(wt * 17) * Math.sin(wt * 3.1);
  { // the clock: 17:46 + the film seconds; the second hand TICKS (whole seconds)
    const s = 46 * 60 + 12 + Math.floor(wt), sec = s % 60;
    hSec.rotation.z = -sec / 60 * Math.PI * 2; hMin.rotation.z = -(Math.floor(s / 60) % 60) / 60 * Math.PI * 2; hHr.rotation.z = -((17 % 12) + (s / 3600)) / 12 * Math.PI * 2;
  }
  steam.forEach((sp, i) => { const p = (wt * 0.3 + i / steam.length) % 1; sp.position.set(0.012 * Math.sin(wt * 1.4 + i * 2.1) * (0.3 + p), 0.09 + p * 0.2, 0.01 * Math.cos(wt * 1.1 + i)); const sc = 0.025 + 0.08 * p; sp.scale.set(sc, sc, sc); sp.material.opacity = 0.12 * Math.sin(Math.PI * p); });
  // the phone on the station: lit while the message plays; a buzz on each new message
  {
    const on = t < c.color ? smooth(c.msgIn - 0.05, c.msgIn + 0.1, wt) : t >= c.pay ? 1 : 0;
    scrMat.color.setScalar(0.85 * on); phL.intensity = 0.25 * on;
    let bz = 0; for (const b of [c.msgIn, ...c.tings, c.push]) { const u = wt - b; if (u > 0 && u < 0.4) bz = Math.max(bz, 1 - u / 0.4); }
    PH.position.x = -0.1 + 0.003 * bz * Math.sin(wt * 160); PH.position.z = -0.04 + 0.002 * bz * Math.cos(wt * 140);
  }
  // Kenan
  {
    const A = acting(t);
    const br = Math.sin(wt * (A.back > 0.5 ? 1.3 : 1.7));
    body.scale.set(1.12 * (1 + 0.012 * br), 1 + 0.01 * br, 0.78 * (1 + 0.016 * br));
    // the torso slumps when bored / asleep, sits up for the payoff
    TOR.rotation.x = lerp(0.06, 0.12, A.chin) - 0.16 * A.back + 0.1 * A.drop;
    TOR.rotation.z = -0.05 * A.chin + 0.04 * A.back;
    TOR.position.y = 0.72 - 0.03 * A.back;
    // the head: down at the phone ↔ ahead; resting on the fist; slipping; back on the headrest
    const lookDown = (1 - A.look) * 0.42;
    HP.rotation.x = lookDown + 0.95 * A.drop - 0.5 * A.back + 0.02 * Math.sin(wt * 0.7);
    HP.rotation.z = -0.16 * A.chin + A.tilt;
    HP.rotation.y = 0.05 * Math.sin(wt * 0.5) * (1 - A.back);
    HP.position.set(0.0, 0.6 + 0.012 * A.chin - 0.04 * A.drop, 0.01 + 0.03 * A.drop);
    // arms: the left on its armrest; the right goes from the armrest to under the chin (and slides back down as he dozes)
    poseArm(arms[0], POSE.rest(-1), POSE.rest(-1), 0);
    poseArm(arms[1], POSE.rest(1), POSE.chin(1), easeIO(A.chin));
    // the face
    head.eyes.forEach((e) => (e.scale.y = Math.max(0.12, Math.min(1.15, A.lid))));
    head.lids.forEach((l) => { l.rotation.x = -Math.PI / 2 + (1 - Math.min(1, A.lid)) * 1.45; });
    head.brows.forEach((b) => { b.position.y = 0.145 + 0.008 * A.brow; b.rotation.z = b.userData.s * (-0.12 + 0.25 * Math.min(0, A.brow) * -1); });
    head.open.scale.set(1 - 0.2 * A.mouth, 0.15 + 1.15 * A.mouth, 0.5); head.open.visible = A.mouth > 0.04;
    head.smile.visible = A.smile > 0.05; head.smile.scale.set(0.8 + 0.2 * A.smile, A.smile, 1);
  }
  // camera + depth of field
  camera.position.copy(S.pos); camera.fov = S.fov; camera.updateProjectionMatrix(); camera.lookAt(S.tgt);
  camera.rotation.z += 0.003 * Math.sin(wt * 0.8); camera.position.y += 0.002 * Math.sin(wt * 1.2);
  bokeh.uniforms.focus.value = camera.position.distanceTo(S.focus); bokeh.uniforms.aperture.value = S.ap; bokeh.uniforms.maxblur.value = S.blur || 0.012;
  grade.uniforms.uTime.value = Math.floor(t0 * 30);
  composer.render();
}

/* the DOM overlays need his face on screen (the sleep "z"s): project it once per frame into window.__face */
const _p = new THREE.Vector3();
function faceOnScreen() { HP.updateWorldMatrix(true, false); _p.set(0, 0.13, 0.08).applyMatrix4(HP.matrixWorld).project(camera); return { x: (_p.x * 0.5 + 0.5) * W, y: (-_p.y * 0.5 + 0.5) * H }; }
window.__shop = { info: () => ({ face: faceOnScreen() }) };
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
document.fonts.ready.then(() => { renderAt(window.__hfThreeTime || 0); if (window.__worldReady) window.__worldReady(); });
