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
import { GTAOPass } from "three/addons/postprocessing/GTAOPass.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RectAreaLightUniformsLib } from "three/addons/lights/RectAreaLightUniformsLib.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const Z = window.Z, c = Z.T.cues, DUR = Z.T.total;
const W = 1080, H = 1920, PR = 1.6;   // v4: sharper (was 1.2)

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
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.22;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
RectAreaLightUniformsLib.init();
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x07090b);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.42;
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
  teal: canvasTex(512, 512, (g, w, h) => { noiseFill(g, w, h, 31, "#2c6262", 0.06, 22000, 2); }, { repeat: [5, 2] }),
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
  skin: new THREE.MeshPhysicalMaterial({ color: 0xd2a678, roughness: 0.9 }),
  hair: new THREE.MeshStandardMaterial({ color: 0x2b1d14, roughness: 0.7 }),
  beard: new THREE.MeshStandardMaterial({ color: 0x3a2a1e, roughness: 0.9 }),
  eye: new THREE.MeshPhysicalMaterial({ color: 0x2a1a10, roughness: 0.1, clearcoat: 1 }),
  sclera: new THREE.MeshPhysicalMaterial({ color: 0xf4efe8, roughness: 0.25, clearcoat: 0.6 }),
  glint: new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }),
  mouth: new THREE.MeshStandardMaterial({ color: 0x3a1410, roughness: 0.8 }),
  shirt: new THREE.MeshStandardMaterial({ map: T.shirt, roughness: 0.95 }),
  apron: new THREE.MeshPhysicalMaterial({ map: T.apron, roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.5 }),
  trousers: new THREE.MeshStandardMaterial({ map: T.trousers, roughness: 0.9 }),
  shoe: new THREE.MeshPhysicalMaterial({ color: 0x2a1a10, roughness: 0.35, clearcoat: 0.7 }),
  frame: new THREE.MeshStandardMaterial({ color: 0xede5d6, roughness: 0.6 }),
  black: new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.5 }),
  comb: new THREE.MeshPhysicalMaterial({ color: 0x141414, roughness: 0.3, clearcoat: 0.8 }),
};

/* v5: fine surface detail (bump maps): hair strands, the cape's weave, the leather's grain */
{
  const strands = canvasTex(256, 256, (g, w, h) => { const r = rng(61); g.fillStyle = "#808080"; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const x = r() * w, y = r() * h; g.strokeStyle = r() > 0.5 ? "rgba(255,255,255,.35)" : "rgba(0,0,0,.35)"; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 6, y + 10, x + 2 + r() * 6, y + 22); g.stroke(); } }, { linear: true, repeat: [4, 4] });
  const weave = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#808080"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 4) for (let x = 0; x < w; x += 4) { g.fillStyle = ((x + y) / 4) % 2 ? "rgba(255,255,255,.22)" : "rgba(0,0,0,.22)"; g.fillRect(x, y, 4, 2); } }, { linear: true, repeat: [10, 10] });
  const grain = canvasTex(256, 256, (g, w, h) => noiseFill(g, w, h, 71, "#808080", 0.35, 14000, 2), { linear: true, repeat: [3, 3] });
  [M.hair, M.beard].forEach((m) => { m.bumpMap = strands; m.bumpScale = 1.2; m.needsUpdate = true; });
  M.leather.bumpMap = grain; M.leather.bumpScale = 0.6; M.leather.needsUpdate = true;
  window.__capeWeave = weave;
  // v8: the buzz cut's short-hair texture: a dense field of tiny dots (stubble), no strands
  window.__fuzz = canvasTex(256, 256, (g, w, h) => noiseFill(g, w, h, 63, "#808080", 0.55, 30000, 1), { linear: true, repeat: [7, 7] });
}
const buzzMat = () => new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.92, bumpMap: window.__fuzz, bumpScale: 0.9 });
const glow = (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
const MS_clipGrip = new THREE.MeshStandardMaterial({ color: 0x2b2d31, roughness: 0.95 });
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
    const geo = new THREE.ConeGeometry(rad, th, 18, 2, true);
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
const MOUTH_OPEN = new THREE.MeshStandardMaterial({ map: canvasTex(128, 128, (g, w, h) => {
  const gr = g.createRadialGradient(w / 2, h * 0.44, 3, w / 2, h / 2, w / 2);
  gr.addColorStop(0, "#080202"); gr.addColorStop(0.6, "#1a0605"); gr.addColorStop(0.82, "#2a100d"); gr.addColorStop(0.94, "#4a2a22"); gr.addColorStop(1, "rgba(74,42,34,0)");
  g.fillStyle = gr; g.beginPath(); g.arc(w / 2, h / 2, w / 2, 0, Math.PI * 2); g.fill(); }), transparent: true, roughness: 0.95, metalness: 0,
  polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, depthWrite: false });
// v11: the eyelids = the skin a touch darker, matte, no sheen (the sheen caught the light: a pale crescent over the eyes in the close-up)
const _lidMats = new Map();
const lidMat = (SK) => { if (!_lidMats.has(SK)) _lidMats.set(SK, new THREE.MeshStandardMaterial({ color: SK.color.clone().multiplyScalar(0.9), roughness: 0.8 })); return _lidMats.get(SK); };
function makeHead(parent, o = {}) {
  const SK = o.skin || M.skin, HR = o.hair || M.hair, BD = o.beard === false ? null : M.beard;
  const HD = new THREE.Group(); parent.add(HD);
  // v9: ONE head mesh (the skull and the jaw were two spheres: a visible seam line across the face) — a smooth union of the two
  // ellipsoids, sampled along rays from the skull's centre, so the cheeks flow into the jaw with no crease
  {
    const O = v3(0, 0.11, 0), RA = v3(0.105 * 0.92, 0.105 * 1.08, 0.105), CB = v3(0, 0.055, 0.02), RB = v3(0.085 * 0.95, 0.085 * 0.8, 0.085 * 0.95);
    const g = new THREE.SphereGeometry(1, 20, 14), Pp = g.attributes.position, d = new THREE.Vector3(), oc = new THREE.Vector3().subVectors(O, CB);
    for (let i = 0; i < Pp.count; i++) {
      d.set(Pp.getX(i), Pp.getY(i), Pp.getZ(i)).normalize();
      const tA = 1 / Math.sqrt((d.x / RA.x) ** 2 + (d.y / RA.y) ** 2 + (d.z / RA.z) ** 2);
      const a = (d.x / RB.x) ** 2 + (d.y / RB.y) ** 2 + (d.z / RB.z) ** 2, b = 2 * (oc.x * d.x / RB.x ** 2 + oc.y * d.y / RB.y ** 2 + oc.z * d.z / RB.z ** 2);
      const cc = (oc.x / RB.x) ** 2 + (oc.y / RB.y) ** 2 + (oc.z / RB.z) ** 2 - 1, disc = b * b - 4 * a * cc;
      const tB = disc > 0 ? (-b + Math.sqrt(disc)) / (2 * a) : 0, k = 0.014;
      const r = (tA + tB + Math.sqrt((tA - tB) ** 2 + k * k)) / 2;   // a smooth max (no crease)
      Pp.setXYZ(i, d.x * r, d.y * r, d.z * r);
    }
    g.computeVertexNormals();
    mesh(g, SK, O.x, O.y, O.z, HD);
  }
  if (BD) {
    const beard = mesh(new THREE.SphereGeometry(0.089, 16, 7, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), BD, 0, 0.06, 0.02, HD); beard.scale.set(0.96, 0.85, 0.98);
    const mo = mesh(new THREE.CapsuleGeometry(0.009, 0.05, 4, 12), BD, 0, 0.082, 0.1055, HD); mo.rotation.z = Math.PI / 2; mo.scale.set(1, 1, 0.8);
  }
  // v8 (user: "the hair has a few different layers… make it ONE layer, like a buzz cut"): one smooth shell that hugs the skull
  // (same centre + ellipsoid as the skull, 3.5 mm proud), the hairline high at the front, lower over the ears and the nape (a sphere
  // cap tilted back BEFORE the skull's scale, so it stays concentric); the colour softens toward the skin at the edge (a natural
  // hairline), a fine short-hair texture (bump). No quiff, no side pieces.
  {
    const R = 0.1066, TE = 1.37, TILT = -0.394;   /* v11: the shell ENDS at the hairline (its skin-coloured fringe rendered without the skin's sheen: an orange band) */   // cap edge angle + tilt: front edge y' ≈ 0.51 R (above the brows), nape ≈ −0.25 R
    const g = new THREE.SphereGeometry(R + 0.0018, 28, 12, 0, Math.PI * 2, 0, TE);
    const P = g.attributes.position, col = [], base = new THREE.Color(o.buzz || 0x150e09), sk = SK.color.clone();
    for (let i = 0; i < P.count; i++) { const yn = P.getY(i) / R, edge = clamp((0.3 - yn) / 0.1); const cc = base.clone().lerp(sk, 0.0 * edge); /* v11: a crisp, narrow hairline (the wide fade read as a pale band) */ col.push(cc.r, cc.g, cc.b); }   // v9: the hairline fades INTO the skin (no hard cap edge)
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    g.rotateX(TILT);
    const hair = mesh(g, buzzMat(), 0, 0.11, 0, HD); hair.scale.set(0.92, 1.08, 1.0);
  }
  [-1, 1].forEach((s) => { const ear = mesh(new THREE.SphereGeometry(0.022, 16, 12), SK, s * 0.098, 0.1, -0.005, HD); ear.scale.set(0.45, 1, 0.8); });
  const nose = mesh(new THREE.SphereGeometry(0.02, 16, 12), SK, 0, 0.098, 0.103, HD); nose.scale.set(0.8, 1.1, 1.0);
  // eyes: dark glossy dots that squash shut (scale.y = openness); the upper lid = a skin lid that slides down over each eye;
  // brows that sink as he gets sleepy and jump when he jolts awake
  const eyes = [], lids = [], brows = [];
  [-1, 1].forEach((s) => {
    { const E = new THREE.Group(); E.position.set(s * 0.034, 0.122, 0.094); HD.add(E);   // v5: real eyes (white + iris + a catchlight)
      mesh(new THREE.SphereGeometry(0.0125, 20, 14), M.sclera, 0, 0, 0, E, false).scale.set(1, 0.8, 0.5);
      mesh(new THREE.SphereGeometry(0.0074, 18, 12), M.eye, 0, -0.0005, 0.0056, E, false).scale.set(1, 1, 0.45);
      mesh(new THREE.SphereGeometry(0.0019, 8, 6), M.glint, 0.0026, 0.0026, 0.0092, E, false);
      eyes.push(E); }
    const lid = mesh(new THREE.SphereGeometry(0.0135, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), lidMat(SK), s * 0.034, 0.122, 0.092, HD, false);
    lid.rotation.x = -Math.PI / 2; lid.userData.s = s; lids.push(lid);
    const br = mesh(rbox(0.032, 0.008, 0.01, 0.003), o.brow || M.beard, s * 0.036, 0.145, 0.096, HD, false); br.rotation.z = s * -0.12; br.userData.s = s; brows.push(br);
  });
  // the mouth: a soft smile (a torus arc) and an open mouth (a dark oval: the yawn / the snore)
  // v9 (user: "the barber's mouth can be seen through the beard"): the mouth sits IN FRONT of the beard (a few mm proud of its
  // surface, below the moustache, flattened like a decal) — the beard never cuts through it, the moustache stays in front of it
  const MY = BD ? 0.064 : 0.069, MZ = BD ? 0.1095 : 0.1063;   // v10: the client's mouth sat 2.5 mm INSIDE his face (only the smile's ends showed: "fangs")
  const smile = mesh(new THREE.TorusGeometry(0.016, 0.0034, 8, 24, Math.PI), M.mouth, 0, MY + 0.006, MZ, HD, false); smile.rotation.z = Math.PI; smile.scale.z = 0.35;
  // v10 (user: the open mouth read as a RED BALL sticking out of the beard): a flat, recessed-looking opening — a dark oval decal
  // (black-brown core → a soft lip edge) lying on the beard's surface, no volume, drawn over the beard (polygon offset, no z-fight)
  const open = mesh(new THREE.CircleGeometry(0.0145, 40), MOUTH_OPEN, 0, MY - 0.002, BD ? 0.1083 : 0.1057, HD, false); open.scale.set(1, 0.2, 1); open.renderOrder = 2;
  // v5: a neutral mouth (a soft line) when he is neither smiling nor yawning
  const neutral = mesh(new THREE.CapsuleGeometry(0.0028, 0.02, 4, 10), M.mouth, 0, MY, MZ, HD, false); neutral.rotation.z = Math.PI / 2; neutral.scale.set(1, 1, 0.55);
  eyes.forEach((e) => (e.userData.p = e.position.clone()));
  return { HD, eyes, lids, brows, smile, open, neutral };
}
/* v9 (user: "the hand holding the clippers looks bad; on the other hand the thumb doesn't look good"): a real hand. A palm, four
   fingers with three bones each (index → pinky, the index next to the thumb), a two-bone thumb that OPPOSES on the palm side.
   (v8 bug: the thumb sat on the pinky side — mirrored.) Local frame: +z = the fingers, +y = the back of the hand, the thumb on
   −side·x (side −1 = his right hand). grip: 0 = an open, relaxed hand (the thumb alongside the index) … 1 = a power grip around a
   tool lying across the palm (the fingers wrap it, the thumb presses from the other side, pointing along it). */
function makeHand(parent, side, sc = 1) {
  const Hd = new THREE.Group(); parent.add(Hd);
  const IN = new THREE.Group(); IN.scale.setScalar(sc); Hd.add(IN);
  const palm = mesh(rbox(0.074, 0.03, 0.088, 0.013, 5), M.skin, 0, 0, 0.044, IN); palm.scale.set(1, 1, 1);
  mesh(new THREE.SphereGeometry(0.03, 20, 14), M.skin, -side * 0.02, -0.004, 0.022, IN).scale.set(0.75, 0.55, 1.05);   // the thumb's ball (thenar)
  const fingers = [];
  [[-0.026, 0.038], [-0.009, 0.043], [0.008, 0.041], [0.025, 0.033]].forEach(([x, len], i) => {
    const r = [0.0088, 0.009, 0.0086, 0.0078][i];
    const K1 = new THREE.Group(); K1.position.set(x * side, -0.001, 0.084 - (i === 3 ? 0.006 : 0)); IN.add(K1);
    const seg = (G, l, rr) => { const m = mesh(new THREE.CapsuleGeometry(rr, l, 5, 12), M.skin, 0, 0, l / 2, G); m.rotation.x = Math.PI / 2; };
    const l1 = len * 0.45, l2 = len * 0.31, l3 = len * 0.24;
    seg(K1, l1, r);
    const K2 = new THREE.Group(); K2.position.z = l1; K1.add(K2); seg(K2, l2, r * 0.94);
    const K3 = new THREE.Group(); K3.position.z = l2; K2.add(K3); seg(K3, l3, r * 0.88);
    fingers.push({ K: K1, K2, K3, i });
  });
  const TH = new THREE.Group(); TH.position.set(-side * 0.03, -0.008, 0.02); IN.add(TH);
  { const m = mesh(new THREE.CapsuleGeometry(0.0105, 0.026, 5, 12), M.skin, 0, 0, 0.016, TH); m.rotation.x = Math.PI / 2; }
  const T2 = new THREE.Group(); T2.position.z = 0.03; TH.add(T2);
  { const m = mesh(new THREE.CapsuleGeometry(0.0098, 0.018, 5, 12), M.skin, 0, 0, 0.012, T2); m.rotation.x = Math.PI / 2; }
  return { Hd, IN, fingers, TH, T2, side };
}
const _tq = new THREE.Quaternion(), _tz = new THREE.Vector3(0, 0, 1);
function orientHand(H, wr, dirZ, upY, curl, grip = 0) {
  const z = dirZ.clone().normalize(), x = new THREE.Vector3().crossVectors(upY, z).normalize(), y = new THREE.Vector3().crossVectors(z, x).normalize();
  H.Hd.position.copy(wr); H.Hd.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
  // the fingers: an open hand is slightly cupped, the pinky curls a bit more; the grip wraps them round the tool
  H.fingers.forEach((f) => { const k = 1 + 0.08 * f.i; f.K.rotation.set(curl * k, 0, 0); f.K2.rotation.x = curl * 1.15 * k; f.K3.rotation.x = curl * 0.75 * k;
    f.K.rotation.y = (1 - grip) * (f.i - 1.5) * 0.03 * H.side; });
  // the thumb: open = alongside the index (forward, a little out, toward the palm); grip = across the palm side, along the tool
  const s = H.side, open = new THREE.Vector3(-s * 0.3, -0.28, 0.91), hold = new THREE.Vector3(-s * 0.86, -0.42, 0.28);
  H.TH.quaternion.setFromUnitVectors(_tz, open.lerp(hold, grip).normalize());
  H.T2.rotation.set(0.25 + 0.35 * grip, 0, 0);
}

/* ================= THE SHOP =================
   v4 (user): modern, clean, minimal — ONE clean floor colour (microcement), warm white plaster walls, an oak slat panel behind the
   chair; no hanging lamps (the light comes from recessed fittings out of frame), no clock, no string lights, no neon, no pole;
   a detailed black steel window onto the snowy street; floating oak shelves with LED under-glow and one tidy product line. */
const SHOP = new THREE.Group(); scene.add(SHOP);
const CZ = -1.25;   // the barber chair (faces +z, toward the camera = the mirror)
const BZ = -3.0;
const MS = {
  floor: new THREE.MeshPhysicalMaterial({ color: 0x8b8580, roughness: 0.48, clearcoat: 0.3, clearcoatRoughness: 0.45 }),
  plaster: new THREE.MeshStandardMaterial({ map: canvasTex(512, 512, (g, w, h) => noiseFill(g, w, h, 33, "#e8e2d8", 0.025, 26000, 2), { repeat: [6, 3] }), roughness: 0.95 }),
  oak: new THREE.MeshPhysicalMaterial({ map: canvasTex(512, 1024, woodDraw("#b9895c", "235,190,140", "90,50,20", 23)), roughness: 0.55, clearcoat: 0.15 }),
  oakDark: new THREE.MeshStandardMaterial({ color: 0x2a2420, roughness: 0.9 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x18191b, roughness: 0.45, metalness: 0.7 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transmission: 0.9, thickness: 0.01, transparent: true, opacity: 0.12, depthWrite: false }),
  matteBlack: new THREE.MeshPhysicalMaterial({ color: 0x1d1d1f, roughness: 0.55, clearcoat: 0.3 }),
  matteWhite: new THREE.MeshPhysicalMaterial({ color: 0xf1eee8, roughness: 0.5, clearcoat: 0.3 }),
  amber: new THREE.MeshPhysicalMaterial({ color: 0x8a4a14, roughness: 0.12, transmission: 0.35, thickness: 0.05, clearcoat: 1 }),
  gold: new THREE.MeshStandardMaterial({ color: 0xc9a15a, roughness: 0.3, metalness: 0.9 }),
  towel: new THREE.MeshStandardMaterial({ color: 0xe9e5dd, roughness: 1 }),
  towel2: new THREE.MeshStandardMaterial({ color: 0x6f6a64, roughness: 1 }),
  pot: new THREE.MeshPhysicalMaterial({ color: 0xd8d2c8, roughness: 0.7 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x3f6b3a, roughness: 0.7, side: THREE.DoubleSide }),
  led: new THREE.MeshBasicMaterial({ color: 0xffd9a8, toneMapped: false }),
};
// the floor: one clean colour
mesh(new THREE.PlaneGeometry(14, 14), MS.floor, 0, 0, 0, SHOP, false).rotation.x = -Math.PI / 2;
// the walls: warm white plaster, a thin shadow-gap skirting
// the back wall, built AROUND the window opening so the street shows through.
// v9 (user): the shelves go to the CENTRE behind the barber (side by side), the oak slats all the way to the RIGHT; the window stays
// left, a little closer to the chair, so the two-shots show the sky (the day passing) next to them. The wall CASTS shadows now:
// the sun only gets in through the window (its light + the frame's shadow move across the room as the day passes).
const WIN = { x: -0.98, y: 1.56, w: 0.92, h: 1.36 };
{
  const WX0 = WIN.x - WIN.w / 2, WX1 = WIN.x + WIN.w / 2, WY0 = WIN.y - WIN.h / 2, WY1 = WIN.y + WIN.h / 2, X0 = -5, X1 = 5, HT = 6;
  const part = (x0, x1, y0, y1) => mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), MS.plaster, (x0 + x1) / 2, (y0 + y1) / 2, BZ, SHOP, true);
  part(X0, WX0, 0, HT); part(WX1, X1, 0, HT); part(WX0, WX1, WY1, HT); part(WX0, WX1, 0, WY0);
  // the same wall from behind (a plane casts shadows from its front face only in some drivers: a thin box behind it to be sure)
  const blk = (x0, x1, y0, y1) => { const m = mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, 0.05), MS.plaster, (x0 + x1) / 2, (y0 + y1) / 2, BZ - 0.05, SHOP, true); m.receiveShadow = false; };
  blk(X0, WX0, 0, HT); blk(WX1, X1, 0, HT); blk(WX0, WX1, WY1, HT); blk(WX0, WX1, 0, WY0);
}
[-1, 1].forEach((sd) => { const wl = mesh(new THREE.PlaneGeometry(8, 6), MS.plaster, sd * 3.0, 3.0, 0, SHOP, false); wl.rotation.y = -sd * Math.PI / 2; });
mesh(new THREE.BoxGeometry(10, 0.012, 0.01), MS.oakDark, 0, 0.006, BZ + 0.005, SHOP, false);
// the oak slat panel: all the way on the RIGHT (vertical slats on a dark backing, a warm LED wash from the top)
{
  const X0 = 0.84, X1 = 1.9, Hh = 3.0;
  mesh(new THREE.BoxGeometry(X1 - X0 + 0.04, Hh, 0.012), MS.oakDark, (X0 + X1) / 2, Hh / 2, BZ + 0.006, SHOP, false);
  for (let x = X0; x <= X1 + 1e-6; x += 0.058) mesh(new THREE.BoxGeometry(0.04, Hh, 0.03), MS.oak, x, Hh / 2, BZ + 0.027, SHOP);
  const wash = new THREE.RectAreaLight(0xffd2a0, 1.6, X1 - X0, 0.06); wash.position.set((X0 + X1) / 2, 2.9, BZ + 0.18); wash.lookAt((X0 + X1) / 2, 0, BZ + 0.05); SHOP.add(wash);
}
// the window (left): a black steel frame with a grid, a deep white reveal, an oak sill with a plant; the snowy street outside
/* v8 (user: "the snow just fills white, you can't tell it means time passing — show the sun rise and set"): the view outside is
   layered: a SKY shader (a gradient that goes night → dawn → day → dusk → night, stars, the sun's glow), the SUN (sprites) that arcs
   across behind the street, the street (buildings, snowy roofs + road: tinted by the light of the hour), the lit windows + the street
   lamp (additive, only at night). setDay(u) drives it: u = 0 (night, the film's 17:52) … the insert's time-lapse … 1 (night again). */
const WT_W = 768, WT_H = 1075;
const WLAY = (() => {
  const r = rng(77), far = [], near = [];
  let x = -10; while (x < WT_W) { const bw = 46 + r() * 70, top = 760 - r() * 70; far.push([x, top, bw - 4]); x += bw; }
  x = -20;
  while (x < WT_W) {
    const bw = 120 + r() * 90, bh = 130 + r() * 150, top = 860 - bh, wins = [];
    for (let yy = top + 30; yy < 836; yy += 46) for (let xx = x + 14; xx < x + bw - 30; xx += 34) wins.push([xx, yy, r() > 0.35, r() > 0.86]);
    near.push({ x, top, bw, bh, col: ["#6d7488", "#7c8296", "#646b7f", "#857f7a"][Math.floor(r() * 4)], wins });
    x += bw;
  }
  return { far, near };
})();
const T_bld = canvasTex(WT_W, WT_H, (g, w, h) => {
  g.clearRect(0, 0, w, h);
  g.fillStyle = "#9aa3bb"; WLAY.far.forEach(([x, top, bw]) => g.fillRect(x, top, bw, 880 - top));
  g.fillStyle = "#eef2f8"; WLAY.far.forEach(([x, top, bw]) => g.fillRect(x - 2, top - 5, bw + 4, 7));
  WLAY.near.forEach((b) => {
    g.fillStyle = b.col; g.fillRect(b.x, b.top, b.bw - 8, b.bh + 30);
    g.fillStyle = "rgba(0,0,0,.12)"; g.fillRect(b.x + b.bw - 22, b.top, 14, b.bh + 30);
    g.fillStyle = "#f4f6fa"; g.fillRect(b.x - 4, b.top - 12, b.bw, 16);
    b.wins.forEach(([xx, yy]) => { g.fillStyle = "#2c3448"; g.fillRect(xx, yy, 18, 26); g.fillStyle = "rgba(255,255,255,.18)"; g.fillRect(xx, yy, 18, 3); });
  });
  g.fillStyle = "#e4e9f1"; g.fillRect(0, 860, w, h - 860);
  const r = rng(12); g.fillStyle = "rgba(110,120,150,.3)"; for (let i = 0; i < 34; i++) g.fillRect(r() * w, 890 + r() * 170, 30 + r() * 60, 3);
  g.fillStyle = "#1a1d26"; g.fillRect(166, 700, 8, 200); g.fillRect(150, 692, 40, 12); g.fillStyle = "#cfc8b4"; g.fillRect(156, 704, 28, 10);
});
const T_lit = canvasTex(WT_W, WT_H, (g, w, h) => {
  g.clearRect(0, 0, w, h);
  WLAY.near.forEach((b) => b.wins.forEach(([xx, yy, lit, xmas]) => {
    if (!lit) return; g.fillStyle = "rgba(255,206,130,.95)"; g.fillRect(xx, yy, 18, 26);
    if (xmas) ["#ff5a4e", "#ffd24a", "#5ad1ff", "#7dff8a"].forEach((cc, k) => { g.fillStyle = cc; g.fillRect(xx - 2 + k * 6, yy - 6, 3, 3); });
  }));
  const lg = g.createRadialGradient(170, 710, 4, 170, 710, 80); lg.addColorStop(0, "rgba(255,214,150,.7)"); lg.addColorStop(1, "rgba(255,214,150,0)"); g.fillStyle = lg; g.fillRect(0, 500, 420, 520);
  g.fillStyle = "#fff2d0"; g.fillRect(156, 704, 28, 10);
});
const skyMat = new THREE.ShaderMaterial({
  uniforms: { uTop: { value: new THREE.Color() }, uBot: { value: new THREE.Color() }, uSun: { value: new THREE.Vector2(0.5, 0) }, uSunCol: { value: new THREE.Color() },
    uSunA: { value: 0 }, uStars: { value: 1 }, uAspect: { value: 1.6 / 1.8 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `uniform vec3 uTop, uBot, uSunCol; uniform vec2 uSun; uniform float uSunA, uStars, uAspect; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
    void main(){
      float yb = floor(smoothstep(0.25, 0.95, vUv.y) * 7.0 + 0.5) / 7.0; vec3 col = mix(uBot, uTop, yb);   // KARTON: paper bands
      vec2 d = (vUv - uSun) * vec2(uAspect, 1.0); float r = length(d);
      col += uSunCol * uSunA * floor((0.55 * exp(-r * 9.0) + 0.22 * exp(-r * 3.0)) * 6.0) / 6.0;
      col *= 0.96 + 0.06 * hash(floor(vUv * vec2(420.0, 760.0)));
      vec2 cell = floor(vUv * vec2(110.0, 150.0)); float s = hash(cell);
      vec2 f = fract(vUv * vec2(110.0, 150.0)) - 0.5; float st = step(0.985, s) * smoothstep(0.22, 0.0, length(f)) * smoothstep(0.45, 0.7, vUv.y);
      col += vec3(0.9, 0.93, 1.0) * st * uStars * (0.5 + 0.5 * hash(cell + 7.0));
      gl_FragColor = vec4(col, 1.0); }`,
  toneMapped: false,
});
function makeModernWindow(parent, x, y, z, w, h) {
  const G = new THREE.Group(); G.position.set(x, y, z); parent.add(G);
  mesh(new THREE.PlaneGeometry(w + 0.6, h + 0.4), skyMat, 0, 0.1, -0.26, G, false);
  // v9: a CRISP sun disc (hard edge) + a separate soft halo; the moon (a crescent) for the night; clouds, birds and a plane
  const T_sun = canvasTex(256, 256, (g) => { g.fillStyle = "#fff"; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); });
  const sunGlow = sprite(T.dot, 0xffd9a0, 0.5, G, 0, 0, -0.236), sunDisc = sprite(T_sun, 0xfff4dc, 0.105, G, 0, 0, -0.234, false);
  const T_moon = canvasTex(256, 256, (g) => { g.fillStyle = "#fff"; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.fill(); g.globalCompositeOperation = "destination-out"; g.beginPath(); g.arc(170, 104, 104, 0, 7); g.fill(); });
  const moon = sprite(T_moon, 0xf2f0e6, 0.075, G, 0, 0, -0.234, false), moonGlow = sprite(T.dot, 0x9fb4ff, 0.32, G, 0, 0, -0.236);
  const T_cloud = canvasTex(512, 256, (g, w, h) => {   // KARTON: a paper cut-out cloud (hard edge, its shadow on the sky card)
    const r = rng(17), B = []; g.clearRect(0, 0, w, h);
    for (let i = 0; i < 9; i++) { const x = 110 + i * 36 + (r() - 0.5) * 20, rad = 34 + r() * 30 + 22 * Math.sin(i / 8 * Math.PI); B.push([x, 170 - rad * 0.7, rad]); }
    const blob = () => { g.beginPath(); B.forEach(([x, y, rad]) => { g.moveTo(x + rad, y); g.arc(x, y, rad, 0, 7); }); g.rect(110, 120, 290, 56); g.fill(); };
    g.save(); g.translate(7, 9); g.fillStyle = "rgba(20,30,60,.22)"; blob(); g.restore();
    g.fillStyle = "#ffffff"; blob();
    g.globalCompositeOperation = "source-atop"; const rr = rng(3); for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(120,100,80,${rr() * 0.08})`; g.fillRect(rr() * w, rr() * h, 2, 2); }
  });
  const clouds = []; { const r = rng(23); for (let i = 0; i < 5; i++) {
    const m = new THREE.MeshBasicMaterial({ map: T_cloud, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.9 });
    const cm = mesh(new THREE.PlaneGeometry(0.62 + r() * 0.3, 0.26 + r() * 0.08), m, 0, 0, -0.226 + i * 0.001, G, false); cm.renderOrder = -1;   // (drawn before the sun: the transparent sort by distance put the sun behind them)
    clouds.push({ m: cm, x0: r() * 2.4, y: 0.05 + r() * 0.5, sp: 1.6 + r() * 1.2, flip: r() > 0.5 }); if (clouds[i].flip) cm.scale.x = -1; } }
  // birds: a small flock (thin V's that flap), crossing in the morning
  const birds = new THREE.Group(); G.add(birds); birds.position.z = -0.214;
  const birdMat = new THREE.MeshBasicMaterial({ color: 0x1c1f28, toneMapped: false, transparent: true });
  const BIRD = []; [[0, 0], [0.05, -0.025], [0.1, 0.01], [-0.06, -0.03], [0.16, -0.02]].forEach(([bx, by], i) => {
    const B = new THREE.Group(); B.position.set(bx, by, 0); birds.add(B);
    const wl = mesh(new THREE.BoxGeometry(0.022, 0.0035, 0.001), birdMat, -0.01, 0, 0, B, false), wr = mesh(new THREE.BoxGeometry(0.022, 0.0035, 0.001), birdMat, 0.01, 0, 0, B, false);
    BIRD.push({ B, wl, wr, ph: i * 1.3 }); });
  // a plane in the afternoon: a white dot + its blinking light + a contrail that grows behind it
  const plane = sprite(T.dot, 0xffffff, 0.02, G, 0, 0, -0.215, false), planeBlink = sprite(T.dot, 0xff4040, 0.016, G, 0, 0, -0.214);
  const trailMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const trail = mesh(new THREE.PlaneGeometry(1, 0.006), trailMat, 0, 0, -0.2155, G, false);
  const bldMat = new THREE.MeshBasicMaterial({ map: T_bld, transparent: true, toneMapped: false, depthWrite: false, color: new THREE.Color(1, 1, 1) });
  mesh(new THREE.PlaneGeometry(w + 0.04, h + 0.056), bldMat, 0, 0, -0.2, G, false).renderOrder = 1;
  const litMat = new THREE.MeshBasicMaterial({ map: T_lit, transparent: true, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending });
  mesh(new THREE.PlaneGeometry(w + 0.04, h + 0.056), litMat, 0, 0, -0.199, G, false).renderOrder = 2;
  // the deep white reveal (top, bottom, sides) — a 0.2 m deep wall
  [[0, h / 2 + 0.01, w + 0.04, 0.02], [0, -h / 2 - 0.01, w + 0.04, 0.02]].forEach(([px, py, lw, lh]) => mesh(new THREE.BoxGeometry(lw, lh, 0.2), MS.plaster, px, py, -0.1, G));
  [-1, 1].forEach((sd) => mesh(new THREE.BoxGeometry(0.02, h, 0.2), MS.plaster, sd * (w / 2 + 0.01), 0, -0.1, G));
  // the black steel frame: an outer frame + a 3 × 3 grid of slim bars
  const F = 0.035, B = 0.014;
  [[0, h / 2, w, F], [0, -h / 2, w, F], [-w / 2, 0, F, h], [w / 2, 0, F, h]].forEach(([px, py, lw, lh]) => mesh(new THREE.BoxGeometry(lw, lh, 0.04), MS.steel, px, py, -0.12, G));
  [-1, 1].forEach((k) => { mesh(new THREE.BoxGeometry(B, h, 0.03), MS.steel, k * w / 6, 0, -0.12, G); mesh(new THREE.BoxGeometry(w, B, 0.03), MS.steel, 0, k * h / 6, -0.12, G); });
  mesh(new THREE.PlaneGeometry(w, h), MS.glass, 0, 0, -0.1, G, false);
  // the oak sill + a plant in a ceramic pot
  mesh(rbox(w + 0.14, 0.035, 0.26, 0.008), MS.oak, 0, -h / 2 - 0.035, -0.03, G);
  const P = new THREE.Group(); P.position.set(w / 2 - 0.16, -h / 2 - 0.018, 0.0); G.add(P);
  const PL = new THREE.Group(); PL.position.y = 0.11; P.add(PL);   // the leaves (they droop while the message drags on)
  mesh(new THREE.CylinderGeometry(0.06, 0.045, 0.12, 24), MS.pot, 0, 0.06, 0, P);
  const r = rng(5);
  for (let i = 0; i < 9; i++) { const lf = mesh(new THREE.SphereGeometry(0.05, 12, 8), MS.leaf, (r() - 0.5) * 0.08, 0.04 + r() * 0.12, (r() - 0.5) * 0.06, PL); lf.scale.set(0.35, 1, 0.12); lf.rotation.set((r() - 0.5) * 0.8, r() * 3, (r() - 0.5) * 1.2); }
  // a light snowfall outside (between the view and the glass)
  const fm = new THREE.SpriteMaterial({ map: T.dot, color: 0xffffff, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.8 }), flakes = [];
  for (let i = 0; i < 60; i++) { const sp = new THREE.Sprite(fm); const sz = 0.01 + r() * 0.018; sp.scale.set(sz, sz, sz); sp.position.set((r() - 0.5) * w * 0.95, (r() - 0.5) * h, -0.16); sp.userData = { y0: sp.position.y, sp: 0.12 + r() * 0.2, ph: r() * 6 }; G.add(sp); flakes.push(sp); }
  return { G, flakes, w, h, PL, sunGlow, sunDisc, bldMat, litMat, fm, moon, moonGlow, clouds, birds, BIRD, birdMat, plane, planeBlink, trail, trailMat };
}
const win = makeModernWindow(SHOP, WIN.x, WIN.y, BZ + 0.001, WIN.w, WIN.h);
const winLight = new THREE.RectAreaLight(0x9fb2ff, 1.4, WIN.w + 0.2, WIN.h + 0.1); winLight.position.set(WIN.x, WIN.y, BZ + 0.1); winLight.lookAt(WIN.x + 0.45, 1.0, 0); SHOP.add(winLight);
// v9: the SUN shines into the room through the window all day (the wall blocks it elsewhere): a warm patch with the frame's grid
// in it travels across the people, the chair and the floor as the day passes; at sunset it turns orange and climbs, then it's gone
const sunL = new THREE.DirectionalLight(0xffe2b0, 0); sunL.castShadow = true; sunL.shadow.mapSize.set(2048, 2048); sunL.shadow.bias = -0.0006; sunL.shadow.normalBias = 0.01; sunL.shadow.radius = 3;
Object.assign(sunL.shadow.camera, { left: -2.6, right: 2.6, top: 2.6, bottom: -2.6, near: 0.5, far: 16 }); sunL.shadow.camera.updateProjectionMatrix();
sunL.target.position.set(-0.2, 0.9, CZ); SHOP.add(sunL, sunL.target);
// dust motes floating in the sunbeam (they only show while the sun is in)
const DUST = []; { const r = rng(91), dm = new THREE.SpriteMaterial({ map: T.dot, color: 0xffe8c0, transparent: true, depthWrite: false, toneMapped: false, opacity: 0, blending: THREE.AdditiveBlending });
  for (let i = 0; i < 0; i++) {   // v9: off — the AO pass drew the sprites as dark squares
  const s = new THREE.Sprite(dm); const sz = 0.006 + r() * 0.01; s.scale.set(sz, sz, sz); SHOP.add(s); DUST.push({ s, x: r(), y: r(), z: r(), ph: r() * 6.28, sp: 0.3 + r() * 0.6 }); }
  DUST.mat = dm; }
const C3 = (h) => new THREE.Color(h);
const SKY = { nightT: C3(0x081130), nightB: C3(0x26365f), dawnT: C3(0x3b4c8c), dawnB: C3(0xf2a17f), dayT: C3(0x2468d2), dayB: C3(0x86bdf0), duskT: C3(0x34407e), duskB: C3(0xff8a45) };
const TINT = { night: C3(0x4a5478), dawn: C3(0xffc8b8), day: C3(0xffffff), dusk: C3(0xffb48a) };
const lerpC = (a, b, k) => a.clone().lerp(b, clamp(k));
/* u: 0 = night (as in the film) → 0.1 dawn (sun on the horizon, left) → 0.5 noon (high) → 0.9 dusk (right) → 1 night */
function setDay(u) {
  const s = clamp((u - 0.1) / 0.8), e = u <= 0.1 || u >= 0.9 ? 0 : Math.sin(Math.PI * s);
  let top, bot, tint;
  if (u <= 0.1) { const k = u / 0.1; top = lerpC(SKY.nightT, SKY.dawnT, k); bot = lerpC(SKY.nightB, SKY.dawnB, k); tint = lerpC(TINT.night, TINT.dawn, k); }
  else if (u >= 0.9) { const k = (u - 0.9) / 0.1; top = lerpC(SKY.duskT, SKY.nightT, k); bot = lerpC(SKY.duskB, SKY.nightB, k); tint = lerpC(TINT.dusk, TINT.night, k); }
  else { const tw = s < 0.5 ? "dawn" : "dusk", k = smooth(0, 0.5, e); top = lerpC(SKY[tw + "T"], SKY.dayT, k); bot = lerpC(SKY[tw + "B"], SKY.dayB, k); tint = lerpC(TINT[tw], TINT.day, k); }
  skyMat.uniforms.uTop.value.copy(top); skyMat.uniforms.uBot.value.copy(bot);
  const night = 1 - smooth(0.02, 0.12, u) * (1 - smooth(0.88, 0.98, u));
  skyMat.uniforms.uStars.value = night;
  // the sun: rises left behind the street, arcs high, sets right
  const sx = lerp(-0.36, 0.36, s), sy = -0.24 + 0.46 * e;
  const sunCol = lerpC(C3(0xff7a28), C3(0xffd65a), smooth(0.05, 0.55, e)), vis = u > 0.04 && u < 0.96 ? 1 : 0;
  win.sunDisc.position.set(sx, sy, -0.2215); win.sunGlow.position.set(sx, sy, -0.222);   // (in front of the clouds: the sun always reads)
  // the disc stays a crisp disc (no bloom blow-out at noon: it is just under the bloom threshold); the halo is wide + warm low down
  win.sunDisc.material.color.copy(sunCol).multiplyScalar(1.08 * vis);
  win.sunGlow.material.color.copy(sunCol).multiplyScalar((0.8 - 0.5 * e) * vis); win.sunGlow.scale.setScalar(0.5 + 0.25 * (1 - e));
  skyMat.uniforms.uSun.value.set((sx + 0.8) / 1.6, (sy - 0.1 + 0.9) / 1.8); skyMat.uniforms.uSunCol.value.copy(sunCol); skyMat.uniforms.uSunA.value = vis * (0.5 - 0.36 * e);
  win.bldMat.color.copy(tint); win.litMat.opacity = night; win.fm.opacity = 0.45 + 0.35 * night;
  // the moon: rises bottom-left after sunset (u 0.9 → 1), and in the pre-dawn (u < 0.08) it is still up on the right, fading
  const mUp = smooth(0.9, 1.0, u), mPre = 1 - smooth(0.0, 0.08, u);
  const mx = mUp > 0 ? lerp(-0.3, -0.18, mUp) : 0.24, my = mUp > 0 ? lerp(-0.12, 0.3, mUp) : 0.34;
  const mA = Math.max(mUp, mPre * 0.9);
  win.moon.position.set(mx, my, -0.234); win.moonGlow.position.set(mx, my, -0.236);
  win.moon.material.color.setRGB(0.95 * mA, 0.94 * mA, 0.88 * mA); win.moon.material.opacity = mA; win.moonGlow.material.color.setRGB(0.25 * mA, 0.3 * mA, 0.45 * mA);
  // the clouds drift across fast (it is a time-lapse) and take the colour of the hour: pink at dawn, white by day, orange at sunset,
  // a dark blue-grey at night
  const cCol = u < 0.1 || u > 0.9 ? lerpC(C3(0x3a4668), u < 0.5 ? C3(0xf4b6b0) : C3(0xffa070), u < 0.5 ? u / 0.1 : (1 - u) / 0.1)
    : lerpC(s < 0.5 ? C3(0xffc6b4) : C3(0xffb07a), C3(0xffffff), smooth(0, 0.6, e));
  win.clouds.forEach((cl, i) => {
    const span = win.w + 0.9, x = ((cl.x0 + u * cl.sp) % 2.4) / 2.4 * span - span / 2;
    cl.m.position.set(x, cl.y, cl.m.position.z); cl.m.material.color.copy(cCol); cl.m.material.opacity = 0.55 + 0.35 * (1 - night);
  });
  // the birds: a flock crosses in the morning (left → right), flapping
  { const k = clamp((u - 0.24) / 0.16), on = k > 0 && k < 1;
    win.birds.visible = on; win.birds.position.set(lerp(-0.62, 0.62, k), 0.12 + 0.08 * Math.sin(k * 3.1), -0.214);
    win.BIRD.forEach((b) => { const f = Math.sin(u * 900 + b.ph); b.wl.rotation.z = 0.5 * f + 0.2; b.wr.rotation.z = -0.5 * f - 0.2; }); }
  // the plane: crosses high in the afternoon (right → left), a contrail grows behind it and fades
  { const k = clamp((u - 0.55) / 0.2), on = k > 0 && k < 1, px = lerp(0.6, -0.6, k), py = 0.44 - 0.1 * k;
    win.plane.visible = win.planeBlink.visible = on; win.plane.position.set(px, py, -0.215); win.planeBlink.position.set(px + 0.004, py - 0.002, -0.214);
    win.planeBlink.material.opacity = (Math.sin(u * 1400) > 0.4 ? 1 : 0.15);
    const len = Math.max(0.001, 0.6 - px), ang = Math.atan2(0.1, 1.2);
    win.trail.scale.x = len; win.trail.position.set(px + len / 2 * Math.cos(ang), py + len / 2 * Math.sin(ang), -0.2155); win.trail.rotation.z = ang;
    win.trailMat.opacity = on ? 0.55 : Math.max(0, 0.55 * (1 - (u - 0.75) / 0.12)) * (u > 0.75 ? 1 : 0); win.trail.visible = u > 0.55 && u < 0.87; }
  // the room: the window's light follows the hour; the SUN shines in through the window (its patch + the frame's shadow travel)
  winLight.color.copy(lerpC(C3(0x9fb2ff), sunCol, 1 - night)); winLight.intensity = 1.4 + 2.2 * e + 1.2 * (1 - night) * (1 - e);
  const low = 1 - e;   // a low sun is warmer and reaches deeper into the room
  sunL.intensity = vis * (2.2 + 2.0 * e) * smooth(0.06, 0.16, u) * (1 - smooth(0.86, 0.94, u)); sunL.color.copy(sunCol);
  // the sun's direction: from behind the back wall, through the window; morning = from the far left (the beam lands on the people
  // and the chair), noon = high (a patch on the floor by the window), evening = from the right (the beam climbs the left wall)
  const az = lerp(-1.1, 0.9, s), el = 0.18 + 0.75 * e;
  sunL.position.set(sunL.target.position.x + Math.sin(az) * 8 * Math.cos(el), sunL.target.position.y + 8 * Math.sin(el), sunL.target.position.z - 8 * Math.cos(az) * Math.cos(el));
  hemi.color.copy(lerpC(C3(0xb9c4e6), C3(0xf0ece6), 1 - night)); hemi.intensity = 0.85 + 0.25 * (1 - night);
  DUST.mat.opacity = 0.5 * clamp(sunL.intensity / 3) * low * 0.8 + 0.12 * clamp(sunL.intensity / 3);
}
// the floating oak shelves: v9 (user) at the CENTRE behind the barber, two side by side (a gap between them where his head is),
// in two rows; a warm LED strip under each, one tidy product line, rolled towels, a plant
for (const [SX, SW, rows] of [[-0.12, 0.56, [[1.36, 0], [1.98, 1]]], [0.5, 0.56, [[1.36, 1], [1.98, 0]]]]) {
  rows.forEach(([y, k]) => {
    mesh(rbox(SW, 0.045, 0.24, 0.008), MS.oak, SX, y, BZ + 0.12, SHOP);
    mesh(new THREE.BoxGeometry(SW - 0.06, 0.006, 0.01), MS.led, SX, y - 0.026, BZ + 0.2, SHOP, false);
    const L = new THREE.RectAreaLight(0xffd9a8, 2.2, SW - 0.06, 0.05); L.position.set(SX, y - 0.03, BZ + 0.14); L.lookAt(SX, 0, BZ + 0.14); SHOP.add(L);
    const top = y + 0.0225;
    if (k === 0) {
      // the product line: matte black jars (pomade), white bottles (shampoo), amber glass bottles (beard oil)
      [[-0.22, "jar"], [-0.125, "jar"], [-0.04, "white"], [0.03, "white"], [0.1, "amber"], [0.155, "amber"]].forEach(([dx, kind]) => {
        const x = SX + dx, z = BZ + 0.12;
        if (kind === "jar") { mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 28), MS.matteBlack, x, top + 0.025, z, SHOP); mesh(new THREE.CylinderGeometry(0.041, 0.041, 0.018, 28), MS.gold, x, top + 0.059, z, SHOP); }
        if (kind === "white") { mesh(rbox(0.06, 0.17, 0.045, 0.012), MS.matteWhite, x, top + 0.085, z, SHOP); mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.04, 16), MS.matteBlack, x, top + 0.19, z, SHOP); }
        if (kind === "amber") { mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.09, 20), MS.amber, x, top + 0.045, z, SHOP); mesh(new THREE.CylinderGeometry(0.011, 0.014, 0.035, 14), MS.matteBlack, x, top + 0.107, z, SHOP); }
      });
      mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.1, 24), MS.pot, SX + 0.225, top + 0.05, BZ + 0.12, SHOP);
      const r = rng(9); for (let i = 0; i < 8; i++) { const lf = mesh(new THREE.SphereGeometry(0.045, 12, 8), MS.leaf, SX + 0.225 + (r() - 0.5) * 0.07, top + 0.13 + r() * 0.1, BZ + 0.12 + (r() - 0.5) * 0.05, SHOP); lf.scale.set(0.35, 1, 0.12); lf.rotation.set((r() - 0.5) * 0.8, r() * 3, (r() - 0.5) * 1.2); }
    } else {
      // rolled towels (a little pyramid) + two black jars + a pair of scissors lying flat
      [[0, 0], [0.105, 0], [0.0525, 0.085]].forEach(([dx, dy], i) => { const tw = mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.2, 24), i === 2 ? MS.towel2 : MS.towel, SX - 0.2 + dx, top + 0.045 + dy, BZ + 0.12, SHOP); tw.rotation.x = Math.PI / 2; });
      [[0.0], [0.09]].forEach(([dx]) => { mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 28), MS.matteBlack, SX + dx, top + 0.025, BZ + 0.12, SHOP); mesh(new THREE.CylinderGeometry(0.041, 0.041, 0.018, 28), MS.gold, SX + dx, top + 0.059, BZ + 0.12, SHOP); });
      mesh(rbox(0.16, 0.006, 0.03, 0.003), M.chrome, SX + 0.19, top + 0.004, BZ + 0.12, SHOP).rotation.y = 0.3;
    }
  });
}
// the Christmas tree (back right corner)
const tree = makeTree(SHOP, 2.0, BZ + 0.65, 2.0, 7);
// a waiting bench along the left wall (behind, out of focus)
mesh(rbox(0.45, 0.08, 1.5, 0.02), M.leather, -2.6, 0.46, -1.6, SHOP); mesh(rbox(0.1, 0.5, 1.5, 0.03), M.leather, -2.82, 0.75, -1.6, SHOP);
[-2.2, -1.0].forEach((z) => mesh(new THREE.BoxGeometry(0.05, 0.42, 0.05), M.chrome, -2.6, 0.21, z, SHOP));
// lights: recessed (no fittings in frame): a warm overhead panel, two downlight spots on the chair (shadows), a fill, a cool rim
const hemi = new THREE.HemisphereLight(0xe6e8ea, 0x4a3a2c, 1.0); SHOP.add(hemi);
const ceil = new THREE.RectAreaLight(0xffe6c8, 2.4, 3.2, 2.2); ceil.position.set(0.1, 2.95, -0.6); ceil.lookAt(0.1, 0, -0.6); SHOP.add(ceil);
[[-0.35, -0.55, 15], [0.55, -1.55, 13]].forEach(([x, z, I]) => {
  const sp = new THREE.SpotLight(0xffc488, I, 6, 0.9, 0.7, 2); sp.position.set(x, 3.0, z); sp.target.position.set(x * 0.3, 0.6, CZ + 0.1); SHOP.add(sp, sp.target);
  sp.castShadow = true; sp.shadow.mapSize.set(2048, 2048); sp.shadow.bias = -0.0005; sp.shadow.radius = 4;
});
const fill = new THREE.PointLight(0xffc48a, 2.4, 5, 2); fill.position.set(0.9, 1.4, 0.6); SHOP.add(fill);
const rim = new THREE.PointLight(0x8fb0ff, 0.8, 3.2, 2); rim.position.set(-1.2, 1.9, -2.2); SHOP.add(rim);

/* ---- the barber chair ---- */
const CH = new THREE.Group(); CH.position.set(0, 0, CZ); SHOP.add(CH);
mesh(new THREE.CylinderGeometry(0.34, 0.36, 0.05, 48), M.chrome, 0, 0.025, 0, CH);
mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.36, 24), M.chrome, 0, 0.23, 0, CH);
mesh(rbox(0.62, 0.06, 0.6, 0.02), M.chrome, 0, 0.43, 0, CH);
mesh(rbox(0.62, 0.15, 0.6, 0.06), M.leather, 0, 0.53, 0.0, CH);
// v9 (user: "through the cape you can see the lines + the shadow of the chair"): the parts of the chair the client + the cape cover
// cast NO shadow (the backrest's shadow fell on the cape and drew the chair's outline on it); the armrests are shorter + tucked in
// so the cape covers them completely (their red ends poked out at the knees)
// v10 (user: the hands CLIP THROUGH THE CHAIR): the backrest ends below the client's shoulders and the headrest is a narrow pad on
// a post, so Kenan's forearms pass over/beside it (they went through the old tall back + the wide headrest)
const back = mesh(rbox(0.6, 0.6, 0.14, 0.06), M.leather, 0, 0.88, -0.3, CH); back.rotation.x = -0.12; back.castShadow = false;
{ const hr = mesh(rbox(0.18, 0.13, 0.08, 0.04), M.leather, 0, 1.45, -0.275, CH); hr.rotation.x = -0.12; hr.castShadow = false; }   // right behind his head (out of Kenan's arms' way)
mesh(new THREE.BoxGeometry(0.03, 0.26, 0.03), M.chrome, 0, 1.27, -0.305, CH);
[-1, 1].forEach((s) => {
  mesh(rbox(0.09, 0.05, 0.36, 0.022), M.leather, s * 0.335, 0.815, -0.05, CH).castShadow = false;
  mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.3, 12), M.chrome, s * 0.335, 0.66, 0.08, CH);
  mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.3, 12), M.chrome, s * 0.335, 0.66, -0.17, CH);
});
mesh(rbox(0.48, 0.03, 0.2, 0.01), M.chrome, 0, 0.2, 0.55, CH);
mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.36, 12), M.chrome, 0, 0.36, 0.42, CH).rotation.x = 0.7;

/* ---- v3: the CLIENT in the chair (a black cape, a fresh fade on top) and KENAN standing behind him, cutting ----
   (user, round 3: "you need to show that he's getting interrupted": the message lands while he is cutting; the clipper stops) */
const M2 = {
  skin: new THREE.MeshPhysicalMaterial({ color: 0xbf8f60, roughness: 0.9 }),
  hair: Object.assign(new THREE.MeshStandardMaterial({ color: 0x15110e, roughness: 0.75 }), { bumpMap: M.hair.bumpMap, bumpScale: 1.2 }),
  cape: new THREE.MeshPhysicalMaterial({ color: 0x33363d, roughness: 0.86, sheen: 0.22, sheenColor: new THREE.Color(0x7a8090), sheenRoughness: 0.7, side: THREE.DoubleSide, bumpMap: window.__capeWeave, bumpScale: 0.3 }),   // v8: a matte nylon cape (no plastic sheen)
  jeans: new THREE.MeshStandardMaterial({ color: 0x31435f, roughness: 0.85 }),
  white: new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.8 }),
  sneaker: new THREE.MeshStandardMaterial({ color: 0xeeeeea, roughness: 0.6 }),
};
// the Chairo logo (index.html #e-logo, viewBox 232 262 560 500, stroke 45, round caps) for the cape print
const LOGO_D = ["M337 462V362C337 342.109 344.902 323.032 358.967 308.967C373.032 294.902 392.109 287 412 287H612C631.891 287 650.968 294.902 665.033 308.967C679.098 323.032 687 342.109 687 362V462",
  "M612 587V537C612 522.166 616.399 507.666 624.64 495.332C632.881 482.999 644.594 473.386 658.299 467.709C672.003 462.032 687.083 460.547 701.632 463.441C716.18 466.335 729.544 473.478 740.033 483.967C750.522 494.456 757.665 507.82 760.559 522.368C763.453 536.917 761.968 551.997 756.291 565.701C750.614 579.406 741.001 591.119 728.668 599.36C716.334 607.601 701.834 612 687 612V687H337V612C322.166 612 307.666 607.601 295.332 599.36C282.999 591.119 273.386 579.406 267.709 565.701C262.032 551.997 260.547 536.917 263.441 522.368C266.335 507.82 273.478 494.456 283.967 483.967C294.456 473.478 307.82 466.335 322.368 463.441C336.917 460.547 351.997 462.032 365.701 467.709C379.406 473.386 391.119 482.999 399.36 495.332C407.601 507.666 412 522.166 412 537V587",
  "M412 512H612", "M387 687V737", "M637 687V737"];
const CL = new THREE.Group(); CL.position.set(0, 0, CZ); SHOP.add(CL);
mesh(rbox(0.38, 0.18, 0.36, 0.08), M2.jeans, 0, 0.68, -0.06, CL);
[-1, 1].forEach((s) => {
  const hip = v3(s * 0.1, 0.68, -0.02), knee = v3(s * 0.12, 0.68, 0.38), ank = v3(s * 0.13, 0.26, 0.5);
  capsuleBetween(hip, knee, 0.076, M2.jeans, CL); capsuleBetween(knee, ank, 0.063, M2.jeans, CL);
  mesh(rbox(0.11, 0.085, 0.27, 0.035), M2.sneaker, ank.x, 0.26, ank.z + 0.06, CL);
});
{ // v8 (user: "the client's body is a bit strange"): ONE clean barber cape, no arm bulges, no block hands. A smooth cloth from a neat
  // neckline over rounded shoulders; at the armrests it tents out OVER them (his arms + hands are under it, like a real caped client),
  // in front it lies over the lap and falls past the knees (the front hem lower); a few soft folds toward the hem; shins + shoes below.
  const pts = [[0.05, 1.318], [0.085, 1.302], [0.15, 1.272], [0.198, 1.236], [0.224, 1.19], [0.236, 1.12], [0.246, 1.04], [0.268, 0.965],
    [0.33, 0.918], [0.42, 0.874], [0.468, 0.83], [0.482, 0.76], [0.488, 0.66], [0.49, 0.575]].map(([x, y]) => new THREE.Vector2(x, y));
  // v9 (user: "through the cape you can see the lines of the chair"): the profile ran top → bottom, which turns a lathe's triangles
  // INSIDE OUT — the AO pass (it renders normals + depth with front faces only) looked straight through the cape at the chair
  // behind it and drew its outline on the cloth. Bottom → top = the outside faces the camera.
  const prof = new THREE.SplineCurve(pts).getPoints(22).reverse();
  const geo = new THREE.LatheGeometry(prof, 44), P = geo.attributes.position;
  for (let i = 0; i < P.count; i++) {
    let x = P.getX(i), y = P.getY(i), z = P.getZ(i);
    const ang = Math.atan2(x, z), front = Math.pow(Math.max(0, Math.cos(ang)), 1.5);
    const low = smooth(1.0, 0.62, y);                                 // folds only below the shoulders, growing toward the hem
    const fold = 1 + 0.016 * low * Math.sin(ang * 9 + 0.6) + 0.008 * low * Math.sin(ang * 17 + 1.3);
    x *= fold; z *= fold;
    if (z > 0) {
      const lap = smooth(1.02, 0.82, y);                               // over the thighs: the cloth goes forward…
      z = z * (1 - 0.32 * front * lap) + front * 0.27 * lap;
      y -= front * front * 0.15 * smooth(0.8, 0.6, y);                 // …and the front hem hangs lower (past the knees)
    } else z *= 0.72;                                                  // the back is tucked against the backrest
    P.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  /* v10 (user: personalise the cape — a logo in the middle): the Chairo chair-logo PRINTED on the chest, in the cape's own texture
     (so it follows the cloth, shades + breathes with it). Lathe UVs: u = the angle (0 = the front, which is also the seam → the
     texture is shifted by half a turn), v = the profile index (bottom → top), so the logo's box is measured on the profile. */
  {
    const LY = 1.1, LH = 0.115;                                     // the logo's centre height + its height on the cloth (m)
    let j = 0; while (j < prof.length - 2 && prof[j + 1].y < LY) j++;
    const seg = prof[j + 1].distanceTo(prof[j]), vC = (j + (LY - prof[j].y) / Math.max(1e-6, prof[j + 1].y - prof[j].y)) / (prof.length - 1);
    const dv = LH / seg / (prof.length - 1), r = prof[j].x, du = (LH * 1.12) / (2 * Math.PI * r);
    const TW = 2048, TH = 2048;
    const tex = canvasTex(TW, TH, (g) => {
      g.fillStyle = "#33363d"; g.fillRect(0, 0, TW, TH);
      const wpx = du * TW, hpx = dv * TH, cx = 0.5 * TW, cy = (1 - vC) * TH;
      g.save(); g.translate(cx - wpx / 2, cy - hpx / 2); g.scale(wpx / 560, hpx / 500); g.translate(-232, -262);
      g.strokeStyle = "#a9a497"; g.lineWidth = 45; g.lineCap = "round"; g.lineJoin = "round";
      LOGO_D.forEach((d) => g.stroke(new Path2D(d)));
      g.restore();
    });
    tex.wrapS = THREE.RepeatWrapping; tex.offset.x = 0.5;
    M2.cape.map = tex; M2.cape.color.set(0xffffff); M2.cape.needsUpdate = true;
  }
  window.__cape = mesh(geo, M2.cape, 0, 0, -0.1, CL);
  mesh(new THREE.TorusGeometry(0.054, 0.012, 10, 28), M2.white, 0, 1.31, -0.1, CL).rotation.x = Math.PI / 2;   // the neck strip
  mesh(new THREE.CylinderGeometry(0.046, 0.05, 0.08, 20), M2.skin, 0, 1.335, -0.1, CL);
}
const CHP = new THREE.Group(); CHP.position.set(0, 1.34, -0.1); CL.add(CHP);
const chead = makeHead(CHP, { skin: M2.skin, buzz: 0x17120e, brow: M2.hair, beard: false });
const BITS = []; { const r = rng(44); for (let i = 0; i < 28; i++) { const m = mesh(new THREE.CapsuleGeometry(0.0022, 0.008, 2, 4), M2.hair, 0, -5, 0, SHOP, false); BITS.push({ m, ph: r(), dx: r() - 0.5, dz: r() - 0.5, sp: 0.8 + r() * 0.5, rot: r() * 6 }); } }

// KENAN: standing behind the chair, to the right (camera view), turned a little toward the client
// v8 (user: "the hands stand at an angle of 90 degrees"): a bit taller (×1.06) and closer behind the chair, so his hands reach the
// client's head with the ELBOWS DOWN (upper arms ~40° from the body), not stuck out level with the shoulders
const KX = 0.17, KZ = CZ - 0.56, KS = 1.06;   // directly BEHIND the client (the classic mirror shot: his face above the client's head)
const KEN = new THREE.Group(); KEN.position.set(KX, 0, KZ); KEN.rotation.y = 0; KEN.scale.setScalar(KS); SHOP.add(KEN);
[-1, 1].forEach((s) => {
  const hip = v3(s * 0.1, 0.92, 0), knee = v3(s * 0.105, 0.5, 0.03), ank = v3(s * 0.11, 0.1, 0);
  capsuleBetween(hip, knee, 0.075, M.trousers, KEN); capsuleBetween(knee, ank, 0.062, M.trousers, KEN);
  mesh(rbox(0.11, 0.085, 0.27, 0.035), M.shoe, ank.x, 0.045, 0.06, KEN);
});
mesh(rbox(0.37, 0.2, 0.26, 0.08), M.trousers, 0, 0.95, 0, KEN);
// v10 (user: "something brown with lines behind the chair" = the leather apron + its stitching, seen past the backrest): no apron
const TOR = new THREE.Group(); TOR.position.set(0, 0.98, 0); KEN.add(TOR);
const body = mesh(new THREE.CapsuleGeometry(0.165, 0.3, 10, 24), M.shirt, 0, 0.27, 0, TOR); body.scale.set(1.12, 1, 0.78);
// the apron bib + its neck strap

mesh(new THREE.TorusGeometry(0.06, 0.018, 10, 24), M.shirt, 0, 0.53, 0.01, TOR).rotation.x = Math.PI / 2;
[-1, 1].forEach((sd) => { const cl = mesh(rbox(0.06, 0.045, 0.01, 0.004), M.shirt, sd * 0.04, 0.52, 0.07, TOR); cl.rotation.set(-0.55, 0, sd * 0.55); });   // v5: a collar
mesh(new THREE.CylinderGeometry(0.048, 0.052, 0.09, 20), M.skin, 0, 0.56, 0.01, TOR);
const HP = new THREE.Group(); HP.position.set(0, 0.6, 0.01); TOR.add(HP);
const head = makeHead(HP);
const L0 = 0.2, LUP = 0.29, LFO = 0.27;
// arms[0] = his RIGHT arm (−x in his own space: he faces +z) holds the clippers; arms[1] = his LEFT arm
const arms = [-1, 1].map((s) => ({ s, up: mesh(new THREE.CapsuleGeometry(0.052, L0, 8, 16), M.shirt, 0, 0, 0, TOR), fo: mesh(new THREE.CapsuleGeometry(0.04, L0, 8, 16), M.skin, 0, 0, 0, TOR), cuff: mesh(new THREE.CylinderGeometry(0.055, 0.052, 0.08, 16), M.shirt, 0, 0, 0, TOR), hand: makeHand(TOR, s, 1.12) }));
// v9: the clippers lie ACROSS his right palm (a power grip): the fingers wrap the body, the thumb presses along it toward the blade,
// the blade sticks out on the thumb side (−side·x). CLIP = the group (it buzzes while he cuts).
const CLIP = new THREE.Group(); arms[0].hand.IN.add(CLIP);
{
  const sd = arms[0].s, bx = -sd * 0.02;
  mesh(rbox(0.15, 0.042, 0.04, 0.019, 5), M.black, bx, -0.037, 0.06, CLIP);                                   // the body
  mesh(rbox(0.04, 0.044, 0.042, 0.01, 3), MS_clipGrip, bx + sd * 0.045, -0.037, 0.06, CLIP);                 // the rubber grip band
  mesh(rbox(0.014, 0.046, 0.044, 0.004, 2), M.chrome, -sd * 0.101, -0.037, 0.06, CLIP);                      // the blade
  for (let k = 0; k < 9; k++) mesh(new THREE.BoxGeometry(0.006, 0.0025, 0.04), M.chrome, -sd * 0.11, -0.054 + k * 0.0042, 0.06, CLIP, false);   // the teeth
  mesh(rbox(0.018, 0.008, 0.014, 0.003, 2), M.brass, bx - sd * 0.035, -0.037, 0.0815, CLIP);                 // the switch
}
// two-bone IK: the elbow from the shoulder, the wrist and a pole (where the elbow should point); the bone lengths stay true
function ik(sh, wr, pole) {
  const D = new THREE.Vector3().subVectors(wr, sh), d = Math.min(D.length(), LUP + LFO - 0.002), dir = D.normalize();
  const a = (LUP * LUP - LFO * LFO + d * d) / (2 * d), h = Math.sqrt(Math.max(0, LUP * LUP - a * a));
  const pd = new THREE.Vector3().subVectors(pole, sh); pd.addScaledVector(dir, -pd.dot(dir)).normalize();
  return { el: sh.clone().addScaledVector(dir, a).addScaledVector(pd, h), wr: sh.clone().addScaledVector(dir, d) };
}
const toTor = (x, y, z) => TOR.worldToLocal(v3(x, y, z));
// one arm from WORLD targets: wrist, pole (the elbow's direction), the hand's forward (fingers) + up (back of the hand), the curl
function armTo(A, W) {
  const sh = v3(A.s * 0.19, 0.45, 0.0), wr = toTor(...W.wr), pole = toTor(...W.pole);
  const S = ik(sh, wr, pole);
  setLimb(A.up, sh, S.el, L0); setLimb(A.fo, S.el, S.wr, L0); A.last = { sh, el: S.el, wr: S.wr };
  const d = new THREE.Vector3().subVectors(S.wr, S.el).normalize();
  A.cuff.position.copy(S.el).addScaledVector(d, 0.04); A.cuff.quaternion.setFromUnitVectors(v3(0, 1, 0), d);
  A.fo.position.addScaledVector(d, 0.02);
  const q = TOR.getWorldQuaternion(new THREE.Quaternion()).invert();
  // v10 (user: the hands look "broken"): the hand can FOLLOW the forearm (follow 0…1) so the wrist never snaps 90° sideways
  let fwd = v3(...W.fwd).normalize().applyQuaternion(q);
  if (W.follow) fwd = fwd.lerp(d.clone(), W.follow).normalize();
  orientHand(A.hand, S.wr, fwd, v3(...W.up).applyQuaternion(q).normalize(), W.curl, W.grip ?? 0);
}
const mixW = (P, Q, k) => ({ wr: P.wr.map((v, i) => lerp(v, Q.wr[i], k)), pole: P.pole.map((v, i) => lerp(v, Q.pole[i], k)), fwd: P.fwd.map((v, i) => lerp(v, Q.fwd[i], k)), up: P.up.map((v, i) => lerp(v, Q.up[i], k)), curl: lerp(P.curl, Q.curl, k), grip: lerp(P.grip ?? 0, Q.grip ?? 0, k), follow: lerp(P.follow ?? 0, Q.follow ?? 0, k) });
// world poses (the client's head centre ≈ (0, 1.45, CZ − 0.1)): the right hand cuts up the side of his head (u = the stroke),
// or hangs down with the clippers; the left hand holds the top of the head, or rests on the backrest
// v8: the poles point DOWN + out (the elbows hang); the right hand runs the clippers up the side of the head, the left hand rests
// lightly on the other side of the head (palm on the temple, fingers up over it)
/* v9 (user: the clipper hand looked bad): the right hand holds the clippers like a barber does on the side of the head — a fist,
   knuckles forward, the thumb up along the clippers, the blade on top against the side of the head (u = the stroke, upward);
   when he stops, the arm hangs, the clippers still in the fist. The left hand rests on the other side of the head: palm on the
   temple, the fingers together laid up over the head, the thumb alongside (open hand), or hangs relaxed. */
const RPOSE = {
  cut: (u) => ({ wr: [-0.183, 1.3 + 0.07 * u, CZ - 0.2],   /* v11: 1.7 cm in → the blade touches the side of the head */ pole: [-0.5, 0.85, CZ - 0.55], fwd: [0.3, 0.12, 1], up: [-1, 0.05, -0.25], curl: 1.32, grip: 1 }),
  down: { wr: [-0.21, 0.98, CZ - 0.61], pole: [-0.45, 1.3, CZ - 0.9], fwd: [0.1, -0.25, 1], up: [-1, 0.2, 0], curl: 1.32, grip: 1 },
};
const LPOSE = {
  // v9: on top of the head lifted his elbow to shoulder height (the 90° the user rejected) → the hand rests on the client's SHOULDER
  // (palm down on the cape, fingers together over the shoulder, the thumb along them), the elbow hangs
  // v10: the palm LIES on the cape's shoulder (it hovered 3 cm above it), the fingers continue the forearm's line forward over the
  // shoulder (the wrist straight), only lightly curved
  head: { wr: [0.215, 1.272, CZ - 0.22], pole: [0.6, 0.85, CZ - 0.6], fwd: [-0.25, -0.35, 1], up: [0.05, 1, 0.2], curl: 0.22, grip: 0, follow: 0.45 },
  back: { wr: [0.36, 0.98, CZ - 0.52], pole: [0.6, 1.25, CZ - 0.85], fwd: [0.05, -0.35, 1], up: [0.3, 1, 0], curl: 0.55, grip: 0 },   // hangs (no touching the chair)
};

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

/* ================= KARTON: the cardboard-diorama pass =================
   The same shop, rebuilt as a hand-made cardboard model: every surface is painted card (fibre texture, matte), metal is foil over
   card, the people are kraft puppets, thin boards show the cut edge of corrugated board (two liners + the wavy flute), big surfaces
   show the flutes through the paint, everything is folded into facets (flat shading, fewer segments). renderAt adds stop-motion
   (15 fps steps, a little "boil" each step) and a strong tilt-shift (miniature) depth of field. */
const KT = (() => {
  const fibre = (seed, base) => (g, w, h) => {
    const r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 7000; i++) { const x = r() * w, y = r() * h, a = r() * Math.PI, l = 2 + r() * 8;
      g.strokeStyle = r() > 0.5 ? `rgba(255,255,255,${0.05 + r() * 0.12})` : `rgba(70,45,20,${0.04 + r() * 0.1})`; g.lineWidth = 0.6 + r() * 0.8;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(70,45,20,${r() * 0.28})`; g.fillRect(r() * w, r() * h, 1 + r() * 1.5, 1 + r() * 1.5); }
  };
  const ribsDraw = (g, w, h, light) => { for (let x = 0; x < w; x += 16) { const gr = g.createLinearGradient(x, 0, x + 16, 0);
    gr.addColorStop(0, light ? "rgba(60,35,10,.15)" : "#4a4a4a"); gr.addColorStop(0.5, light ? "rgba(255,255,255,.12)" : "#a6a6a6"); gr.addColorStop(1, light ? "rgba(60,35,10,.15)" : "#4a4a4a"); g.fillStyle = gr; g.fillRect(x, 0, 16, h); } };
  const paper = canvasTex(512, 512, fibre(5, "#ededed"), { repeat: [2, 2] });
  const ribs = canvasTex(512, 512, (g, w, h) => { fibre(6, "#ededed")(g, w, h); ribsDraw(g, w, h, true); });
  const ribsBump = canvasTex(512, 512, (g, w, h) => { g.fillStyle = "#808080"; g.fillRect(0, 0, w, h); ribsDraw(g, w, h, false); }, { linear: true });
  const fibreBump = canvasTex(256, 256, (g, w, h) => noiseFill(g, w, h, 8, "#808080", 0.5, 12000, 1), { linear: true, repeat: [3, 3] });
  const foilBump = canvasTex(256, 256, (g, w, h) => { const r = rng(4); g.fillStyle = "#808080"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { const x = r() * w, y = r() * h, v = Math.floor(90 + r() * 80); g.fillStyle = `rgb(${v},${v},${v})`; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) g.lineTo(x + (r() - 0.5) * 60, y + (r() - 0.5) * 60); g.fill(); } }, { linear: true, repeat: [2, 2] });
  // the cut edge of corrugated board: liners top + bottom, the flute waving between them (the hollows dark)
  const edgeDraw = (g, w, h) => {
    g.fillStyle = "#3a2614"; g.fillRect(0, 0, w, h);
    const n = 16, L = 7, A = h / 2 - L - 3, P = w / n, wave = (x) => h / 2 - A * Math.cos((x / P) * Math.PI * 2);
    g.fillStyle = "#a77b4b"; for (let k = 0; k < n; k++) { const x0 = k * P; g.beginPath(); g.moveTo(x0, L); for (let x = 0; x <= P; x += 2) g.lineTo(x0 + x, wave(x)); g.lineTo(x0 + P, L); g.fill(); }
    g.fillStyle = "#6b4a2b"; for (let k = 0; k < n; k++) { const x0 = k * P; g.beginPath(); g.moveTo(x0, h - L); for (let x = 0; x <= P; x += 2) g.lineTo(x0 + x, wave(x)); g.lineTo(x0 + P, h - L); g.fill(); }
    g.strokeStyle = "#c49766"; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= w; x += 2) g.lineTo(x, wave(x % P)); g.stroke();
    g.fillStyle = "#d2a776"; g.fillRect(0, 0, w, L); g.fillRect(0, h - L, w, L);
  };
  const edgeH = canvasTex(512, 64, edgeDraw);
  const edgeV = canvasTex(64, 512, (g, w, h) => { g.translate(w, 0); g.rotate(Math.PI / 2); edgeDraw(g, h, w); });
  const disc = canvasTex(64, 64, (g) => { g.fillStyle = "#fff"; g.beginPath(); g.arc(32, 32, 28, 0, 7); g.fill(); });
  return { paper, ribs, ribsBump, fibreBump, foilBump, edgeH, edgeV, disc };
})();
const _avg = new Map();
function texAvg(tex) {
  if (_avg.has(tex)) return _avg.get(tex);
  const im = tex.image, out = new THREE.Color(1, 1, 1);
  if (im && im.getContext) { const cv = document.createElement("canvas"); cv.width = cv.height = 16; const g = cv.getContext("2d"); g.drawImage(im, 0, 0, 16, 16);
    const d = g.getImageData(0, 0, 16, 16).data; let r = 0, gg = 0, b = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; }
    const n = d.length / 4; out.setRGB(r / n / 255, gg / n / 255, b / n / 255, THREE.SRGBColorSpace); }
  _avg.set(tex, out); return out;
}
const KEEP = new Set([MOUTH_OPEN, MS.glass]);
const KEEPMAP = new Set([M2.cape]);
const _card = new Map();
function cardOf(m) {
  if (!m || !m.isMeshStandardMaterial || KEEP.has(m)) return m;
  if (_card.has(m)) return _card.get(m);
  const col = m.color.clone(); if (m.map && !KEEPMAP.has(m)) col.multiply(texAvg(m.map));
  const hsl = {}; col.getHSL(hsl); col.setHSL(hsl.h, hsl.s * 0.82, Math.max(hsl.l, 0.03));
  const foil = m.metalness > 0.5;
  const out = new THREE.MeshStandardMaterial({ color: col, map: KEEPMAP.has(m) ? m.map : KT.paper, roughness: foil ? 0.38 : 0.95, metalness: foil ? 0.8 : 0,
    bumpMap: foil ? KT.foilBump : KT.fibreBump, bumpScale: foil ? 3 : 1.1, flatShading: true, side: m.side, vertexColors: m.vertexColors,
    transparent: m.transparent, opacity: m.opacity, depthWrite: m.depthWrite, polygonOffset: m.polygonOffset, polygonOffsetFactor: m.polygonOffsetFactor, polygonOffsetUnits: m.polygonOffsetUnits });
  if (foil) out.color.lerp(new THREE.Color(0.75, 0.75, 0.76), 0.5);
  _card.set(m, out); return out;
}
// fewer segments = folded card (only geometries nobody reshaped after building them)
const LOW = { SphereGeometry: (p) => [p.radius, Math.min(p.widthSegments, 14), Math.min(p.heightSegments, 9), p.phiStart, p.phiLength, p.thetaStart, p.thetaLength],
  CylinderGeometry: (p) => [p.radiusTop, p.radiusBottom, p.height, Math.min(p.radialSegments, 12), 1, p.openEnded, p.thetaStart, p.thetaLength],
  CapsuleGeometry: (p) => [p.radius, p.height ?? p.length, Math.min(p.capSegments, 2), Math.min(p.radialSegments, 8), 1],
  TorusGeometry: (p) => [p.radius, p.tube, Math.min(p.radialSegments, 5), Math.min(p.tubularSegments, 14), p.arc],
  CircleGeometry: (p) => [p.radius, Math.min(p.segments, 14), p.thetaStart, p.thetaLength] };
function untouched(geo) {
  const fresh = new THREE[geo.type](...Object.values(geo.parameters)), a = fresh.attributes.position.array, b = geo.attributes.position.array;
  let ok = a.length === b.length; for (let i = 0; ok && i < a.length; i += 7) ok = Math.abs(a[i] - b[i]) < 1e-6;
  fresh.dispose(); return ok && !geo.attributes.color;
}
// a thin board (box/rounded box): sharp corners, painted faces, the corrugated cut edge on its rim
function boardOf(m) {
  const g = m.geometry, t = g.type; if (t !== "BoxGeometry" && t !== "RoundedBoxGeometry") return false;
  if (Array.isArray(m.material) || !m.material.isMeshStandardMaterial || KEEP.has(m.material)) return false;
  g.computeBoundingBox(); const s = new THREE.Vector3(); g.boundingBox.getSize(s);
  const d = [s.x, s.y, s.z], th = d.indexOf(Math.min(...d)), o = d.filter((_, i) => i !== th);
  if (d[th] > 0.07 || Math.min(...o) < 2.2 * d[th] || d[th] < 0.004) return false;
  const face = cardOf(m.material);
  // BoxGeometry face order: +x −x +y −y +z −z; each face's (u, v) axes
  const UV = [[2, 1], [2, 1], [0, 2], [0, 2], [0, 1], [0, 1]], mats = [];
  for (let f = 0; f < 6; f++) {
    const n = f >> 1; if (n === th) { mats.push(face); continue; }
    const [ua, va] = UV[f], vertical = ua === th;   // the board's thickness runs along u → the flute texture turned
    const tex = (vertical ? KT.edgeV : KT.edgeH).clone(); tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    const long = vertical ? d[va] : d[ua]; if (vertical) tex.repeat.set(1, Math.max(1, long / 0.35)); else tex.repeat.set(Math.max(1, long / 0.35), 1);
    mats.push(new THREE.MeshStandardMaterial({ map: tex, roughness: 1, flatShading: true }));
  }
  const ctr = g.boundingBox.getCenter(new THREE.Vector3());
  m.geometry = new THREE.BoxGeometry(s.x, s.y, s.z); m.geometry.translate(ctr.x, ctr.y, ctr.z);
  m.material = mats; return true;
}
{
  const big = [];
  scene.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh) return;
    if (boardOf(o)) return;
    if (LOW[o.geometry.type] && untouched(o.geometry)) o.geometry = new THREE[o.geometry.type](...LOW[o.geometry.type](o.geometry.parameters));
    else if (o.geometry.type === "RoundedBoxGeometry") { const p = o.geometry.parameters; o.geometry = new RoundedBoxGeometry(p.width, p.height, p.depth, 1, Math.min(p.radius, 0.6 * Math.min(p.width, p.height, p.depth) / 2)); }
    o.material = Array.isArray(o.material) ? o.material.map(cardOf) : cardOf(o.material);
    if (o.geometry.type === "PlaneGeometry" && !Array.isArray(o.material) && o.material.isMeshStandardMaterial && o.geometry.parameters.width * o.geometry.parameters.height > 0.25) big.push(o);
  });
  // the floor + the walls: the flutes show through the paint (soft ribs), sized to each panel
  big.forEach((o) => { const p = o.geometry.parameters, m = o.material.clone();
    m.map = KT.ribs.clone(); m.bumpMap = KT.ribsBump.clone(); m.bumpScale = 1.2; [m.map, m.bumpMap].forEach((tx) => { tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(p.width / 0.8, p.height / 0.8); });
    o.material = m; });
}
// the floor: raw kraft board
{ const fl = SHOP.children.find((o) => o.isMesh && o.geometry.type === "PlaneGeometry" && o.geometry.parameters.width === 14); if (fl) fl.material.color.setRGB(0.62, 0.43, 0.25, THREE.SRGBColorSpace); }
// the window's deep reveal = the cut through the board wall: the corrugated edge, big
win.G.children.forEach((o) => { if (!o.isMesh || o.geometry.type !== "BoxGeometry" || Array.isArray(o.material)) return; const p = o.geometry.parameters;
  if (Math.abs(p.depth - 0.2) > 1e-6) return;
  const horiz = p.width > p.height, tex = KT.edgeH.clone(); tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  // the inner faces: top/bottom faces have u along x, v along z → the flute waves along u; the side faces have u along z → turned
  if (horiz) tex.repeat.set(p.width / 0.3, 1); else { tex.rotation = Math.PI / 2; tex.center.set(0.5, 0.5); tex.repeat.set(p.height / 0.3, 1); }
  const em = new THREE.MeshStandardMaterial({ map: tex, roughness: 1 }), face = o.material;
  o.material = horiz ? [face, face, em, em, face, face] : [em, em, face, face, face, face]; });
// the sun + the moon on wire sticks (a stop-motion sky), paper-confetti snow
const STK = new THREE.MeshBasicMaterial({ color: 0x2a221c, toneMapped: false, transparent: true });
const sunStick = mesh(new THREE.PlaneGeometry(0.0045, 1.2), STK, 0, 0, -0.2219, win.G, false), moonStick = mesh(new THREE.PlaneGeometry(0.0045, 1.2), STK.clone(), 0, 0, -0.2349, win.G, false);
win.fm.map = KT.disc; win.fm.needsUpdate = true;
function kartonSky() {
  const sp = win.sunDisc.position, mp = win.moon.position;
  sunStick.visible = win.sunDisc.material.color.r > 0.01; sunStick.position.set(sp.x, sp.y - 0.64, -0.2219);
  moonStick.visible = win.moon.material.opacity > 0.03; moonStick.material.opacity = win.moon.material.opacity; moonStick.position.set(mp.x, mp.y - 0.63, -0.2349);
}
scene.environmentIntensity = 0.25;

/* ================= post ================= */
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W * PR, H * PR, { samples: 4, type: THREE.HalfFloatType }));   // v4: MSAA
composer.setPixelRatio(PR); composer.setSize(W, H);
composer.addPass(new RenderPass(scene, camera));
// v5: ambient occlusion — soft contact shadows (the cape's folds, the chair's seams, under the chins, where things meet the wall)
const gtao = new GTAOPass(scene, camera, W, H); gtao.output = GTAOPass.OUTPUT.Default; gtao.blendIntensity = 0.9;
gtao.updateGtaoMaterial({ radius: 0.2, distanceExponent: 1.4, thickness: 1.0, scale: 1.25, samples: 16, distanceFallOff: 1.0 });
gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 });
composer.addPass(gtao);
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
      col = mix(col, col * col * (3.0 - 2.0 * col), 0.14); col *= vec3(1.035, 1.0, 0.94); col = col * 0.96 + 0.025;   // KARTON: warm, soft blacks (a lamp-lit model)
      float l = dot(col, vec3(0.299, 0.587, 0.114)); col = mix(vec3(l), col, 1.25); col = clamp(col, 0.0, 1.0);
      float v = smoothstep(0.95, 0.25, length(d * vec2(1.0, 0.7))); col *= mix(1.0 - uVig, 1.0, v);
      float n = fract(sin(dot(vUv * vec2(1080.0, 1920.0) + uTime * 91.7, vec2(12.9898, 78.233))) * 43758.5453); col += (n - 0.5) * uGrain;
      gl_FragColor = vec4(col, 1.0); }`,
});
composer.addPass(grade);

/* ================= shots ================= */
// two people: the client's face (in the chair, ≈ y 1.45) and Kenan's (standing behind, ≈ y 1.79); the focus sits between them.
// v8: a tighter lens (32°) aimed at the faces, so the cape no longer fills the lower half of the frame
const FACE = v3(0.08, 1.62, CZ - 0.32), KFACE = v3(0.17, 1.8, CZ - 0.47), KTGT = v3(0.16, 1.79, CZ - 0.56);
function shot(t) {
  // 1. the hook + the drift into sleep (four shots)
  if (t < c.color) {
    if (t < c.hookOut) {      // a — the hook (under the card, blurred): he is cutting
      return { pos: v3(0.02, 1.8, 2.15), tgt: v3(0.08, 1.63, CZ - 0.3), fov: 32, ap: 0.0007, focus: FACE };
    }
    if (t < c.reactEnd) {     // b — the REACTION: a close-up of Kenan's face as he sees 4:37 (the eyes close, a long exhale)
      const u = (t - c.react) / (c.reactEnd - c.react);
      return { pos: v3(0.07, 1.88, lerp(-0.78, -0.86, u)), tgt: KTGT, fov: 31, ap: 0.0016, focus: KFACE };
    }
    if (t < c.shIns) {        // c — v9: the wide two-shot WITH the window beside them: the message plays, the morning sun comes in
      const u = easeIO(clamp((t - c.reactEnd) / (c.shIns - c.reactEnd)));
      return { pos: v3(lerp(-0.26, -0.34, u), 1.78, lerp(1.95, 1.7, u)), tgt: v3(-0.24, 1.6, CZ - 0.4), fov: 39, ap: 0.0007, focus: FACE };
    }
    if (t < c.shInsEnd) {     // d — INSERT: the window, morning → noon in the fast-forward (the sun climbs, clouds race, birds)
      const u = (t - c.shIns) / (c.shInsEnd - c.shIns);
      return { pos: v3(lerp(WIN.x + 0.04, WIN.x - 0.02, u), 1.42, lerp(BZ + 2.25, BZ + 2.1, u)), tgt: v3(WIN.x, 1.66, BZ), fov: 46, ap: 0.0008, focus: v3(WIN.x, 1.6, BZ) };
    }
    if (t < c.shTwo) {        // e — CLOSE-UP: Kenan's eyelids, the yawn, the nods
      const u = (t - c.shCU) / (c.shTwo - c.shCU);
      return { pos: v3(lerp(0.06, 0.08, u), 1.88, lerp(-0.82, -0.9, u)), tgt: KTGT, fov: 31, ap: 0.0016, focus: KFACE };
    }
    // f — a lower two-shot: both of them asleep (the freeze holds this frame)
    const u = easeIO(clamp((Math.min(t, c.freeze) - c.shTwo) / Math.max(0.1, c.freeze - c.shTwo)));
    // v9: wider, the window beside them: the sunset → night happens next to the two sleepers
    return { pos: v3(lerp(-0.4, -0.32, u), 1.72, lerp(1.45, 1.25, u)), tgt: v3(-0.26, 1.58, CZ - 0.4), fov: 40, ap: 0.0009, focus: FACE };
  }
  // 2. behind the client's phone (v8: the phone is centred; this shop is blurred + dimmed behind it in film.js)
  if (t < c.pay) {
    const u = (t - c.color) / Math.max(0.1, c.pay - c.color);
    return { pos: v3(0.0, 1.76, lerp(1.4, 1.25, u)), tgt: v3(0.06, 1.63, CZ - 0.3), fov: 34, ap: 0.0012, focus: FACE };
  }
  // 3. the payoff: he cuts in peace; a slow drift in
  const u = easeIO((t - c.pay) / Math.max(0.1, DUR - c.pay));
  return { pos: v3(lerp(-0.12, -0.06, u), 1.8, lerp(1.95, 1.5, u)), tgt: v3(0.08, lerp(1.63, 1.66, u), CZ - 0.3), fov: 32, ap: 0.0009, focus: FACE };
}

/* ================= the acting (pure functions of t) =================
   v2 (user): no snap, no startle — a slow, natural drift into sleep. v3 (user): show the INTERRUPTION: he is cutting when the
   message lands; he stops, the clippers come down, he listens… and drifts off STANDING (nods, then the head hangs, a slow sway).
   KENAN  cut 1 = cutting (stroke u), look 0 = at the client's head / 1 = down at the phone, lid, drop (nod dip), sleep, mouth, smile
   CLIENT look up at Kenan ("seriously?"), lid, mouth, smile */
function kenanAct(t) {
  const K = { cut: 0, u: 0, look: 0, lid: 1, drop: 0, sleep: 0, mouth: 0, smile: 0, brow: 0, tilt: 0, sway: 0 };
  if (t >= c.color) {
    K.cut = 1; K.u = 0.5 + 0.5 * Math.sin((t - c.color) * 7.0); K.smile = smooth(c.color, c.color + 0.6, t) * (1 + 0.6 * bump(c.mama + 0.2, c.mamaOut, t)); K.brow = 0.2 * K.smile;
    K.tilt += 0.1 * bump(c.mama + 0.2, c.mamaOut, t);
    K.lid = 1 - ([c.pay + 1.7, c.pay + 4.1].some((b) => Math.abs(t - b) < 0.07) ? 0.9 : 0); K.tilt = 0.03 * Math.sin(t * 1.3);
    return K;
  }
  const tt = Math.min(t, c.freeze);
  // cutting until the message lands, then he stops (the stroke settles) and the clippers come down
  K.cut = 1 - smooth(c.msgIn + 0.05, c.msgIn + 0.55, tt); K.u = 0.5 + 0.5 * Math.sin(tt * 7.0);
  K.look = smooth(c.msgIn, c.msgIn + 0.45, tt);
  // bored: the head tilts, heavy lids, a yawn
  const bored = smooth(c.chin, c.chin + 1.2, tt);
  K.tilt = 0.12 * bored; K.mouth = 0.85 * bump(c.yawn, c.yawn + 1.3, tt);
  // two slow NODS (dip ≈1 s, drift back most of the way), the second one never comes back: the head hangs, he sways a little
  const nod1 = 0.22 * smooth(c.nod1, c.nod1 + 0.95, tt) * (1 - 0.85 * smooth(c.nod1 + 1.05, c.nod1 + 1.95, tt));
  const nod2 = 0.3 * smooth(c.nod2, c.nod2 + 1.0, tt);
  K.drop = nod1 + nod2 + 0.12 * bump(c.react, c.reactEnd, tt);   // (#1) the exhale: the head sinks a little
  K.sleep = smooth(c.doze, c.doze + 1.8, tt);
  K.sway = K.sleep * Math.sin((tt - c.doze) * 1.4);
  let lid = 1 - 0.4 * smooth(c.chin + 0.4, c.chin + 1.8, tt) - 0.8 * bump(c.react + 0.05, c.reactEnd, tt);   // (#1) the slow eye-close
  lid -= 1.6 * K.drop;
  lid *= 1 - smooth(c.nod2 + 0.6, c.doze + 1.0, tt);
  K.lid = clamp(lid, 0, 1); K.brow = -0.5 * (1 - K.lid);
  K.mouth = Math.max(K.mouth, 0.35 * bump(c.react + 0.15, c.reactEnd - 0.05, tt), K.sleep * (0.45 + 0.2 * Math.max(0, Math.sin((tt - c.doze) * 2.2))));
  return K;
}
function clientAct(t) {
  const C = { up: 0, side: 0, lid: 1, mouth: 0, smile: 0, down: 0 };
  if (t >= c.color) { const roll = smooth(c.mama, c.mama + 0.3, t) * (1 - smooth(c.mamaOut - 0.3, c.mamaOut, t)); C.up = roll; C.smile = smooth(c.color + 0.3, c.color + 0.9, t) * (1 - roll); C.lid = 1 - (Math.abs(t - (c.pay + 3.4)) < 0.07 ? 0.9 : 0); return C; }
  const tt = Math.min(t, c.freeze);
  C.down = 0.6 * smooth(c.msgIn, c.msgIn + 0.4, tt) * (1 - smooth(c.chin, c.chin + 0.4, tt));   // glances at the phone
  // "seriously?": he looks up at Kenan, holds it, looks back ahead
  C.up = smooth(c.chin + 0.1, c.chin + 0.5, tt) * (1 - smooth(c.chin + 1.9, c.chin + 2.4, tt));
  C.lid = 1 - 0.35 * smooth(c.nod1, c.nod1 + 1.5, tt) - 0.45 * smooth(c.doze + 0.6, c.doze + 1.8, tt);
  C.lid -= 0.85 * bump(c.nod2 - 0.3, c.nod2 + 0.5, tt);   // one slow, bored blink
  C.lid = clamp(C.lid, 0.12, 1);
  return C;
}
function faceSet(H, lid, brow, mouth, smile, eyeDX = 0, eyeDY = 0) {
  H.eyes.forEach((e) => { e.scale.y = Math.max(0.12, Math.min(1.15, lid)); e.position.set(e.userData.p.x + eyeDX * 0.006, e.userData.p.y + eyeDY * 0.005, e.userData.p.z); });
  H.lids.forEach((l) => { l.rotation.x = -Math.PI / 2 + (1 - Math.min(1, lid)) * 1.45; });
  H.brows.forEach((b) => { b.position.y = 0.145 + 0.008 * brow; b.rotation.z = b.userData.s * (-0.12 + 0.25 * Math.min(0, brow) * -1); });
  H.open.scale.set(1 - 0.2 * mouth, 0.15 + 1.15 * mouth, 0.42); H.open.visible = mouth > 0.04;
  H.smile.visible = smile > 0.05; H.smile.scale.set(0.8 + 0.2 * smile, smile, 0.55);
  H.neutral.visible = smile <= 0.05 && mouth <= 0.04;
}

/* ================= one frame ================= */
function renderAt(tIn) {
  // the loop: the end card dissolves into the very first frame (the film's last 0.35 s render frame 0)
  const STEP = Math.floor(tIn * 15 + 1e-6), tS = STEP / 15;   // KARTON: stop-motion (15 fps)
  const t0 = clamp(tS, 0, DUR - 1 / 60), t = t0 >= c.loop0 ? 0 : t0;
  const S = window.__camOverride ? Object.assign({ ap: 0.0006, fov: 40 }, window.__camOverride, { pos: v3(...window.__camOverride.pos), tgt: v3(...window.__camOverride.tgt), focus: v3(...(window.__camOverride.focus || window.__camOverride.tgt)) }) : shot(t);   // (QA: CAM=… in tools/qa-snap.sh)
  // the world clock freezes with the freeze (only the lights keep breathing under the grey)
  const wt = t >= c.freeze && t < c.color ? c.freeze : t;
  tickTwinkle({ inst: tree.inst, base: tree.base }, wt, 3.0, 0.3);
  tree.light.intensity = 1.8 + 0.4 * Math.sin(wt * 3.2); tree.starGlow.material.opacity = 0.35 + 0.1 * Math.sin(wt * 2.6);
  // v9 (user: "the sun rises and sets WHILE he is talking"): ONE clock — the hour (Z.dayU) runs with the message's timer (Z.msgSecs):
  // morning during the hook, then the fast-forward: a whole day by the freeze (night); the app + the payoff are in the evening
  const dayU = Z.dayU(wt, c), ffK = t < c.color ? clamp((wt - c.ff0) / (c.freeze - c.ff0)) : 0;
  tickSnow(win, wt + 9 * ffK * ffK);   // (the snow races with the time-lapse)
  {
    setDay(dayU); kartonSky();
    const wilt = 0.85 * ffK; win.PL.rotation.z = 0.5 * wilt; win.PL.scale.y = 1 - 0.3 * wilt; win.PL.rotation.x = 0.22 * wilt;
  }
  // the dust motes drift in the beam between the window and the chair
  DUST.forEach((d, i) => { const tt = wt * d.sp * (1 + 6 * ffK) + d.ph;
    d.s.position.set(lerp(WIN.x - 0.3, 0.6, d.x) + 0.05 * Math.sin(tt * 0.7), 0.7 + 1.5 * ((d.y + 0.03 * tt) % 1), lerp(BZ + 0.3, CZ + 0.5, d.z) + 0.04 * Math.cos(tt * 0.5)); });
  { // v7 (#4) hair bits fall from under the clippers onto the cape — only while he is cutting
    const cutting = (x) => x >= 0 && (x < c.msgIn + 0.1 || x >= c.color + 0.25);
    BITS.forEach((b) => {
      const P = 0.85 / b.sp, u = ((wt / P) + b.ph) % 1, t0 = wt - u * P;
      if (!cutting(t0)) { b.m.visible = false; return; }
      b.m.visible = false; return;   // v8: off (with a buzz cut they read as floating black dashes)
      const y = Math.max(1.255 + 0.02 * b.dz, 1.44 + 0.05 * b.dx - 0.55 * u * u);   // they land on the cape shoulder
      b.m.position.set(-0.15 + 0.04 * b.dx - 0.04 * u, y, CZ - 0.08 + 0.06 * b.dz + 0.06 * u);
      b.m.rotation.set(b.rot + u * 5, b.rot, b.rot * 0.5 + u * 3);
    });
  }
  steam.forEach((sp, i) => { const p = (wt * 0.3 + i / steam.length) % 1; sp.position.set(0.012 * Math.sin(wt * 1.4 + i * 2.1) * (0.3 + p), 0.09 + p * 0.2, 0.01 * Math.cos(wt * 1.1 + i)); const sc = 0.025 + 0.08 * p; sp.scale.set(sc, sc, sc); sp.material.opacity = 0.12 * Math.sin(Math.PI * p); });
  // the phone on the station: lit while the message plays; in the payoff it lights (SILENTLY) on each new booking
  {
    const pushes = c.pushes || [];
    const on = t < c.color ? smooth(c.msgIn - 0.05, c.msgIn + 0.1, wt) : t >= c.pay ? Math.max(0, ...pushes.map((p) => smooth(p - 0.05, p + 0.1, t) * (1 - smooth(p + 1.4, p + 1.8, t)))) : 0;
    scrMat.color.setScalar(0.85 * on); phL.intensity = 0.25 * on;
    let bz = 0; { const u = wt - c.msgIn; if (t < c.color && u > 0 && u < 0.4) bz = 1 - u / 0.4; }
    PH.position.x = -0.1 + 0.003 * bz * Math.sin(wt * 160); PH.position.z = -0.04 + 0.002 * bz * Math.cos(wt * 140);
  }
  // KENAN (standing)
  {
    const K = kenanAct(t);
    const br = Math.sin(wt * (K.sleep > 0.5 ? 1.3 : 1.7));
    body.scale.set(1.12 * (1 + 0.012 * br), 1 + 0.01 * br, 0.78 * (1 + 0.016 * br));
    KEN.rotation.z = 0.012 * K.sway;
    TOR.rotation.x = 0.16 * K.cut + 0.05 * K.look + 0.04 * K.drop + 0.03 * K.sleep;
    TOR.rotation.z = 0.04 * K.tilt + 0.02 * K.sway;
    TOR.rotation.y = 0.1 * (1 - K.cut);
    // the head: down on the client's head while cutting; down at the phone; the nods; hanging when asleep
    HP.rotation.x = 0.42 * K.cut + 0.28 * K.look * (1 - K.cut) + 0.7 * K.drop + 0.08 * K.sleep + 0.02 * Math.sin(wt * 0.7);
    HP.rotation.y = -0.08 * K.cut + 0.05 * Math.sin(wt * 0.5) * (1 - K.sleep);
    HP.rotation.z = K.tilt + 0.06 * K.sway;
    HP.position.set(0, 0.6 - 0.03 * K.drop, 0.01 + 0.025 * K.drop);
    // arms (world targets → IK): the right one cuts, then hangs with the clippers; the left rests on the backrest
    KEN.updateMatrixWorld(true);
    // v10 (user: the hands clip through the chair): between the head and the hanging pose the hands swing OUT around the chair's
    // sides (an arc), instead of a straight line through the backrest
    const around = (W, k, sd) => { const b = 4 * k * (1 - k); W.wr = [W.wr[0] + sd * 0.24 * b, W.wr[1] + 0.04 * b, W.wr[2]]; W.pole = [W.pole[0] + sd * 0.2 * b, W.pole[1], W.pole[2]]; return W; };
    armTo(arms[0], around(mixW(RPOSE.down, RPOSE.cut(K.u), K.cut), K.cut, -1));
    armTo(arms[1], around(mixW(LPOSE.back, LPOSE.head, K.cut), K.cut, 1));
    // v9 detail: the clippers buzz (a fine vibration) while they run: until the message lands, and again in the payoff
    { const on = (t < c.color ? (wt < c.msgIn ? 1 : 0) : t >= c.color + 0.25 ? 1 : 0) * K.cut; CLIP.position.set(0.0012 * on * Math.sin(wt * 377), 0.0009 * on * Math.sin(wt * 311 + 1), 0); }
    faceSet(head, K.lid, K.brow, K.mouth, K.smile);
  }
  // the CLIENT (in the chair)
  {
    const C = clientAct(t);
    { const br = Math.sin(wt * 1.5 + 1); window.__cape.scale.set(1 + 0.006 * br, 1, 1 + 0.008 * br); }   // he breathes under the cape
    CHP.rotation.x = 0.18 * C.down - 0.12 * C.up;
    CHP.rotation.y = 0.12 * C.up + 0.02 * Math.sin(wt * 0.6);
    CHP.rotation.z = -0.04 * C.up;
    faceSet(chead, C.lid, 0.6 * C.up, C.mouth, C.smile, 1.4 * C.up, 1.0 * C.up - 0.6 * C.down);
  }
  // camera + depth of field
  camera.position.copy(S.pos); camera.fov = S.fov; camera.updateProjectionMatrix(); camera.lookAt(S.tgt);
  camera.rotation.z += 0.003 * Math.sin(wt * 0.8); camera.position.y += 0.002 * Math.sin(wt * 1.2);
  { const h = (k) => { const x = Math.sin(STEP * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x) - 0.5; };   // the boil: each stop-motion step sits a hair differently
    camera.position.x += 0.0016 * h(1); camera.position.y += 0.0012 * h(2); camera.rotation.z += 0.0007 * h(3); }
  bokeh.uniforms.focus.value = camera.position.distanceTo(S.focus); bokeh.uniforms.aperture.value = S.ap * 2.6; bokeh.uniforms.maxblur.value = S.blur || 0.02;   // KARTON: tilt-shift (a miniature)
  gtao.enabled = !(window.__camOverride && window.__camOverride.noao); if (window.__camOverride && window.__camOverride.hide) window.__camOverride.hide.forEach((n) => { const o = eval(n); if (o) o.visible = false; });   // (QA)
  grade.uniforms.uTime.value = Math.floor(t0 * 30);
  composer.render();
}

/* the DOM overlays need his face on screen (the sleep "z"s): project it once per frame into window.__face */
const _p = new THREE.Vector3();
function faceOnScreen() { HP.updateWorldMatrix(true, false); _p.set(0, 0.13, 0.08).applyMatrix4(HP.matrixWorld).project(camera); return { x: (_p.x * 0.5 + 0.5) * W, y: (-_p.y * 0.5 + 0.5) * H }; }
// v10 QA: the arms' clearance from the chair (m; < 0 = a part of the arm/hand is INSIDE a chair part) + the client's face on screen
function armClear() {
  const pts = [];
  arms.forEach((A) => {
    if (!A.last) return;
    const P = (v) => TOR.localToWorld(v.clone());
    const sh = P(A.last.sh), el = P(A.last.el), wr = P(A.last.wr);
    for (let k = 0; k <= 8; k++) { pts.push([sh.clone().lerp(el, k / 8), 0.052 * KS, "up" + A.s]); pts.push([el.clone().lerp(wr, k / 8), 0.042 * KS, "fo" + A.s]); }
    [[0, 0, 0.03], [0, 0, 0.07], [0, 0, 0.11], [0.03, 0, 0.07], [-0.03, 0, 0.07]].forEach((q) => pts.push([A.hand.IN.localToWorld(v3(...q)), 0.022, "hand" + A.s]));
  });
  let worst = { d: 9 };
  CH.children.forEach((m, mi) => { if (!m.geometry) return; m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox;
    pts.forEach(([p, r, nm]) => { const l = m.worldToLocal(p.clone()); const q = v3(Math.max(bb.min.x - l.x, 0, l.x - bb.max.x), Math.max(bb.min.y - l.y, 0, l.y - bb.max.y), Math.max(bb.min.z - l.z, 0, l.z - bb.max.z));
      let d = q.length(); if (d === 0) d = -Math.min(l.x - bb.min.x, bb.max.x - l.x, l.y - bb.min.y, bb.max.y - l.y, l.z - bb.min.z, bb.max.z - l.z);
      d -= r; if (d < worst.d) worst = { d: +d.toFixed(3), part: nm, chair: mi }; }); });
  return worst;
}
function cfaceOnScreen() { CHP.updateWorldMatrix(true, false); _p.set(0, 0.2, 0.0).applyMatrix4(CHP.matrixWorld).project(camera); return { x: Math.round((_p.x * 0.5 + 0.5) * W), y: Math.round((-_p.y * 0.5 + 0.5) * H) }; }
function kheadOnScreen() { HP.updateWorldMatrix(true, false); _p.set(0, 0.22, 0.0).applyMatrix4(HP.matrixWorld).project(camera); return { x: Math.round((_p.x * 0.5 + 0.5) * W), y: Math.round((-_p.y * 0.5 + 0.5) * H) }; }
window.__shop = { info: () => ({ face: faceOnScreen(), khead: kheadOnScreen(), chead: cfaceOnScreen(), clear: armClear() }) };
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
document.fonts.ready.then(() => { renderAt(window.__hfThreeTime || 0); if (window.__worldReady) window.__worldReady(); });
