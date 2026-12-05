/* lib/shop3d.js — "Balkanskih 5 minuta": the od-6-do-23 barbershop + Kenan in real 3D (Three.js: sculpted primitives, PBR, soft
   shadows, depth of field, bloom, the šest-klijenata key + rim lighting and grade). renderAt(t) poses everything from the clock
   and renders #gl (1080×1920) behind the DOM overlays (the 2D phones, the brand turn).
     WAIT   Kenan stands by the empty chair, the cape over his arm; the analog wall clock at 17:00
     CUP    the espresso on the counter: its steam stops
     YEAR   a slow orbit: outside the window snow piles up → melts → blossoms → summer sun → autumn leaves (the sky runs through
            the days, the clock hands blur); inside the plant grows and wilts, cobwebs grow, dust; Kenan sits, dozes off, sleeps
     PING   his phone on the trolley lights up; his eyes open
     NOW    after the turn: present day, evening, Kenan cutting a client (behind the blurred phones)
   Everything is a pure function of t (seeded randomness only). */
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
/* the loop: idle motions run whole cycles over the film, so the last frame poses the cards as frame 0 does */
const QW = (w) => 2 * Math.PI * Math.max(1, Math.round(w * c.filmEnd / (2 * Math.PI))) / c.filmEnd;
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
  g.fillStyle = "#e7e9ee"; g.font = "700 30px Inter, sans-serif"; g.fillText("Poruke", 18, 62);
  ["#7E8CA8", "#A98C6E", "#6F9A8B", "#9C7FA8", "#B07F6A", "#6E86A3"].forEach((col, i) => { const y = 96 + i * 68;
    g.fillStyle = col; g.beginPath(); g.arc(42, y + 26, 22, 0, 7); g.fill();
    g.fillStyle = "#e9ecf1"; g.fillRect(76, y + 10, 110 - (i % 3) * 18, 12); g.fillStyle = "#7d8592"; g.fillRect(76, y + 32, 150 - (i % 2) * 30, 9);
    g.fillStyle = "#3d8bfd"; g.beginPath(); g.arc(232, y + 26, 8, 0, 7); g.fill(); });
});

/* ================= materials ================= */
const M = {
  floor: new THREE.MeshPhysicalMaterial({ map: T.checker, roughness: 0.35, clearcoat: 0.35, clearcoatRoughness: 0.4 }),
  teal: new THREE.MeshStandardMaterial({ map: T.teal, roughness: 0.95 }),
  panel: new THREE.MeshStandardMaterial({ map: T.panel, roughness: 0.6 }),
  walnut: new THREE.MeshPhysicalMaterial({ map: T.walnut, roughness: 0.45, clearcoat: 0.25, clearcoatRoughness: 0.4 }),
  station: new THREE.MeshPhysicalMaterial({ color: 0x34312e, roughness: 0.62, clearcoat: 0.12, clearcoatRoughness: 0.6 }),   // v2: dark stone (the phone glows on it; no big pale slab in the night shot)   // od-6-do-23: warm grey stone (the white top blew out at night)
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
const MOUTH_OPEN = new THREE.MeshStandardMaterial({ map: canvasTex(128, 128, (g, w, h) => {
  const gr = g.createRadialGradient(w / 2, h * 0.44, 3, w / 2, h / 2, w / 2);
  gr.addColorStop(0, "#080202"); gr.addColorStop(0.6, "#1a0605"); gr.addColorStop(0.82, "#2a100d"); gr.addColorStop(0.94, "#4a2a22"); gr.addColorStop(1, "rgba(74,42,34,0)");
  g.fillStyle = gr; g.beginPath(); g.arc(w / 2, h / 2, w / 2, 0, Math.PI * 2); g.fill(); }), transparent: true, roughness: 0.95, metalness: 0,
  polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, depthWrite: false });
// v11: the eyelids = the skin a touch darker, matte, no sheen (the sheen caught the light: a pale crescent over the eyes in the close-up)
const _lidMats = new Map();
const lidMat = (SK) => { if (!_lidMats.has(SK)) _lidMats.set(SK, new THREE.MeshStandardMaterial({ color: SK.color.clone().multiplyScalar(0.9), roughness: 0.8 })); return _lidMats.get(SK); };
/* od-6-do-23 v4 (user: "I don't like the round ball nose"): a sculpted nose for Kenan — ONLY the nose changes, the rest of his glasovna
   head stays identical. One smooth piece (a deformed sphere, sunk into the face so it grows out of it): a narrow bridge rising from
   between the brows, widening + coming forward to a rounded, defined tip that tucks under; two soft nostril wings beside the tip. */
function makeNose(HD, SK) {
  const g = new THREE.SphereGeometry(1, 48, 40), P = g.attributes.position;
  const Y0 = 0.148, Y1 = 0.083, ZB = 0.094;   // top of the bridge (between the brows), bottom of the tip, the sunk-in back plane
  for (let i = 0; i < P.count; i++) {
    const ux = P.getX(i), uy = P.getY(i), uz = P.getZ(i);
    const t = (1 - uy) / 2;                                   // 0 = the top of the bridge … 1 = under the tip
    const back = 1 - (uz + 1) / 2;                            // 1 at the back (against the face) … 0 at the front ridge
    const flare = 0.0072 * Math.exp(-(((t - 0.86) / 0.085) ** 2)) * Math.pow(back, 1.4);   // the nostril wings, grown out of the same mesh
    const w = 0.0066 + 0.0066 * Math.pow(t, 1.3) + 0.0022 * Math.exp(-(((t - 0.82) / 0.1) ** 2)) + flare;   // narrow bridge → a rounder tip
    const tip = Math.exp(-(((t - 0.8) / 0.16) ** 2));
    const d = 0.0135 + 0.0135 * Math.pow(t, 1.5) * (t > 0.86 ? 1 - (t - 0.86) / 0.14 * 0.55 : 1) + 0.003 * tip;   // forward depth
    P.setXYZ(i, ux * w, lerp(Y0, Y1, t), ZB + (uz + 1) / 2 * d);
  }
  g.computeVertexNormals();
  mesh(g, SK, 0, 0, 0, HD);
}
/* KENAN's head = the glasovna head, byte for byte (od-6-do-23 v3, user: "our barber must look like he always did"). The v2 one-mesh
   head (below) is for the CLIENTS only. */
function makeHead(parent, o = {}) {
  const SK = o.skin || M.skin, HR = o.hair || M.hair, BD = o.beard === false ? null : M.beard;
  const HD = new THREE.Group(); parent.add(HD);
  // v9: ONE head mesh (the skull and the jaw were two spheres: a visible seam line across the face) — a smooth union of the two
  // ellipsoids, sampled along rays from the skull's centre, so the cheeks flow into the jaw with no crease
  {
    const O = v3(0, 0.11, 0), RA = v3(0.105 * 0.92, 0.105 * 1.08, 0.105), CB = v3(0, 0.055, 0.02), RB = v3(0.085 * 0.95, 0.085 * 0.8, 0.085 * 0.95);
    const g = new THREE.SphereGeometry(1, 72, 54), Pp = g.attributes.position, d = new THREE.Vector3(), oc = new THREE.Vector3().subVectors(O, CB);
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
    const beard = mesh(new THREE.SphereGeometry(0.089, 32, 24, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), BD, 0, 0.06, 0.02, HD); beard.scale.set(0.96, 0.85, 0.98);
    const mo = mesh(new THREE.CapsuleGeometry(0.009, 0.05, 4, 12), BD, 0, 0.082, 0.1055, HD); mo.rotation.z = Math.PI / 2; mo.scale.set(1, 1, 0.8);
  }
  // v8 (user: "the hair has a few different layers… make it ONE layer, like a buzz cut"): one smooth shell that hugs the skull
  // (same centre + ellipsoid as the skull, 3.5 mm proud), the hairline high at the front, lower over the ears and the nape (a sphere
  // cap tilted back BEFORE the skull's scale, so it stays concentric); the colour softens toward the skin at the edge (a natural
  // hairline), a fine short-hair texture (bump). No quiff, no side pieces.
  {
    const R = 0.1066, TE = 1.37, TILT = -0.394;   /* v11: the shell ENDS at the hairline (its skin-coloured fringe rendered without the skin's sheen: an orange band) */   // cap edge angle + tilt: front edge y' ≈ 0.51 R (above the brows), nape ≈ −0.25 R
    const g = new THREE.SphereGeometry(R, 56, 30, 0, Math.PI * 2, 0, TE);
    const P = g.attributes.position, col = [], base = new THREE.Color(o.buzz || 0x150e09), sk = SK.color.clone();
    for (let i = 0; i < P.count; i++) { const yn = P.getY(i) / R, edge = clamp((0.3 - yn) / 0.1); const cc = base.clone().lerp(sk, 0.02 + 0.38 * Math.pow(edge, 1.3)); /* v11: a crisp, narrow hairline (the wide fade read as a pale band) */ col.push(cc.r, cc.g, cc.b); }   // v9: the hairline fades INTO the skin (no hard cap edge)
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    g.rotateX(TILT);
    const hair = mesh(g, buzzMat(), 0, 0.11, 0, HD); hair.scale.set(0.92, 1.08, 1.0);
  }
  [-1, 1].forEach((s) => { const ear = mesh(new THREE.SphereGeometry(0.022, 16, 12), SK, s * 0.098, 0.1, -0.005, HD); ear.scale.set(0.45, 1, 0.8); });
  makeNose(HD, SK);   // v4: the sculpted nose (was a ball: SphereGeometry 0.02 at 0, 0.098, 0.103)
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
    const br = mesh(rbox(0.032, 0.008, 0.01, 0.003), o.brow || M.beard, s * 0.036, 0.145, 0.096, HD, false); br.rotation.z = s * -0.12; br.userData.s = s; br.userData.y0 = 0.145; br.userData.rz0 = 0; brows.push(br);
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
  return { HD, eyes, lids, brows, smile, open, neutral, lidBase: 0 };
}
/* od-6-do-23 v2 (user: "the hair reads as a separate cap on the skull, the nose is a ball, the face looks odd"): the WHOLE head is
   ONE mesh now. The skull + jaw union (as v9), sculpted by displacement along the rays: a real nose (a bridge that grows out of the
   brow, a rounded tip, two nostril wings), shallow eye sockets under a soft brow ridge. The buzz cut + the beard are PAINTED onto that
   same mesh (vertex colours, soft hairline / beard line, a few mm of volume) — no shell, no cap edge, nothing floating. Ears are
   proper ear shapes (rim + a darker bowl), angled back. Eyes sit IN the sockets (placed from the sculpted surface), relaxed lids. */
const SCLERA2 = new THREE.MeshStandardMaterial({ color: 0xece6dc, roughness: 0.38 }), BROW2 = new THREE.MeshStandardMaterial({ color: 0x1c130c, roughness: 0.9 });
function makeHeadClient(parent, o = {}) {
  const SK = o.skin || M.skin, BD = o.beard !== false;
  const HD = new THREE.Group(); parent.add(HD);
  const skinC = SK.color.clone(), hairC = new THREE.Color(o.buzz || 0x120c08), beardC = new THREE.Color(0x1f150e);
  const sst = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
  const gauss = (x, s) => Math.exp(-(x / s) * (x / s));
  const O = v3(0, 0.11, 0), RA = v3(0.105 * 0.92, 0.105 * 1.08, 0.105), CB = v3(0, 0.055, 0.02), RB = v3(0.085 * 0.95, 0.085 * 0.8, 0.085 * 0.95);
  const oc = new THREE.Vector3().subVectors(O, CB);
  const base = (d) => {   // the smooth skull ∪ jaw radius along the unit direction d (from O)
    const tA = 1 / Math.sqrt((d.x / RA.x) ** 2 + (d.y / RA.y) ** 2 + (d.z / RA.z) ** 2);
    const a = (d.x / RB.x) ** 2 + (d.y / RB.y) ** 2 + (d.z / RB.z) ** 2, b = 2 * (oc.x * d.x / RB.x ** 2 + oc.y * d.y / RB.y ** 2 + oc.z * d.z / RB.z ** 2);
    const cc = (oc.x / RB.x) ** 2 + (oc.y / RB.y) ** 2 + (oc.z / RB.z) ** 2 - 1, disc = b * b - 4 * a * cc;
    const tB = disc > 0 ? (-b + Math.sqrt(disc)) / (2 * a) : 0, k = 0.014;
    return (tA + tB + Math.sqrt((tA - tB) ** 2 + k * k)) / 2;
  };
  // the hairline (HD y) as a function of the angle round the head (0 = the face, ±π/2 = over the ears, π = the nape)
  const hairY = (phi, x) => { const a = Math.abs(phi);
    return a < Math.PI / 2 ? lerp(0.163 + 0.012 * (Math.abs(x) / 0.07) ** 2, 0.128, sst(0.35, 1.45, a)) : lerp(0.13, 0.05, sst(Math.PI / 2, Math.PI * 0.86, a)); };
  // the beard line (cheek → sideburn); the beard lives in front of the ears only
  const beardY = (phi) => { const a = Math.abs(phi); return a < 0.3 ? lerp(0.083, 0.078, a / 0.3) : a < 0.62 ? lerp(0.078, 0.071, (a - 0.3) / 0.32) : a < 1.0 ? lerp(0.071, 0.088, (a - 0.62) / 0.38) : lerp(0.088, 0.15, sst(1.0, 1.42, a)); };
  const g = new THREE.SphereGeometry(1, 168, 126), P = g.attributes.position, d = new THREE.Vector3(), col = [];
  for (let i = 0; i < P.count; i++) {
    d.set(P.getX(i), P.getY(i), P.getZ(i)).normalize();
    let r = base(d);
    const x = d.x * r, y = O.y + d.y * r, z = d.z * r, ax = Math.abs(x), phi = Math.atan2(x, z), front = sst(0.35, 0.7, d.z);
    // the nose: a bridge from between the brows (narrow) widening to a rounded tip, the underside tucks back; two nostril wings
    if (front > 0) {
      const w = lerp(0.0075, 0.0125, sst(0.132, 0.096, y));
      const prof = y > 0.134 ? 0 : y > 0.094 ? lerp(0.003, 0.025, Math.pow((0.134 - y) / 0.04, 1.35)) : y > 0.08 ? 0.025 * (1 - sst(0.094, 0.08, y)) : 0;
      let nose = prof * gauss(ax, w);
      nose += 0.011 * gauss(ax - 0.0145, 0.0068) * gauss(y - 0.0865, 0.0062);   // the wings
      // the brow ridge + the eye sockets
      nose += 0.0028 * gauss(y - 0.139, 0.008) * (1 - sst(0.05, 0.075, ax)) - 0.0042 * gauss(ax - 0.034, 0.015) * gauss(y - 0.12, 0.011);
      // the cheekbones (a soft fullness under the eyes, out to the side)
      nose += 0.0025 * gauss(ax - 0.052, 0.018) * gauss(y - 0.098, 0.014);
      r += nose * front;
    }
    // paint: the buzz cut (soft hairline) + the beard (soft line, a little volume, thinner round the mouth)
    const hy = hairY(phi, x);
    let hm = sst(hy - 0.004, hy + 0.009, y);
    // o.bald: an old man's horseshoe: the crown + the receded front are skin, grey hair stays round the sides + the back
    if (o.noHair) hm = 0;
    if (o.bald) hm *= 1 - Math.max(sst(0.6, 0.76, d.y), sst(0.12, 0.45, d.z) * sst(0.32, 0.55, d.y));
    let bm = 0;
    if (BD && Math.abs(phi) < 1.5) {
      const by = beardY(phi);
      bm = (1 - sst(by - 0.006, by + 0.004, y)) * (1 - sst(1.36, 1.5, Math.abs(phi)));
      if (Math.abs(phi) > 1.0) bm = Math.max(bm, (1 - sst(1.36, 1.5, Math.abs(phi))) * sst(0.06, 0.07, y) * (1 - sst(hy - 0.004, hy + 0.004, y)) * sst(1.0, 1.15, Math.abs(phi)));
      // the lips stay clear: a small skin gap round the mouth opening
      const lip = gauss(x, 0.014) * gauss(y - 0.0575, 0.003) * front;
      bm *= 1 - 0.6 * lip;
      r += 0.0042 * bm * (1 - 0.7 * gauss(x, 0.02) * gauss(y - 0.063, 0.008));
    }
    r += 0.0012 * hm;
    P.setXYZ(i, d.x * r, d.y * r, d.z * r);
    const nostril = front * gauss(ax - 0.0085, 0.005) * gauss(y - 0.0815, 0.003);   // the nostrils (a shadowed tuck under the tip)
    const cc = skinC.clone().multiplyScalar(1 - 0.45 * nostril).lerp(hairC, 0.93 * hm).lerp(beardC, 0.95 * bm);
    col.push(cc.r, cc.g, cc.b);
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  const HM = SK.clone(); HM.color.set(0xffffff); HM.vertexColors = true; HM.sheen = 0; HM.roughness = o.shiny ? 0.26 : 0.7; HM.specularIntensity = o.shiny ? 0.9 : 0.3; if (o.shiny) { HM.clearcoat = 0.6; HM.clearcoatRoughness = 0.25; }   // (no sheen: its skin-pink rim light ignored the painted hair and turned the buzz cut tan)
  const skull = mesh(g, HM, O.x, O.y, O.z, HD);
  // the sculpted surface's front z at (x, y) (HD coords): eyes, brows + the mouth are placed ON it
  const surfZ = (sx, sy) => { let best = -1, bd = 1e9; for (let i = 0; i < P.count; i++) { const px = P.getX(i), py = P.getY(i) + O.y, pz = P.getZ(i); if (pz < 0.05) continue; const dd = (px - sx) ** 2 + (py - sy) ** 2; if (dd < bd) { bd = dd; best = pz; } } return best; };
  // the ears: a rim (a flattened, tilted ellipsoid) + a darker bowl, angled back, the lobe a touch lower
  [-1, 1].forEach((s) => {
    const E = new THREE.Group(); E.position.set(s * 0.097, 0.106, -0.014); E.rotation.set(0.12, s * 0.5, s * 0.1); HD.add(E);
    mesh(new THREE.SphereGeometry(0.028, 24, 18), SK, s * 0.008, 0, 0, E).scale.set(0.36, 1.0, 0.64);
    mesh(new THREE.SphereGeometry(0.015, 18, 12), lidMat(SK), s * 0.0125, 0.002, 0.003, E, false).scale.set(0.25, 1.05, 0.68);
  });
  const eyes = [], lids = [], brows = [];
  const EY = 0.118, EX = 0.033, ez = surfZ(EX, EY);
  [-1, 1].forEach((s) => {
    { const E = new THREE.Group(); E.position.set(s * EX, EY, ez - 0.0035); HD.add(E);
      mesh(new THREE.SphereGeometry(0.0122, 20, 14), SCLERA2, 0, 0, 0, E, false).scale.set(1, 0.8, 0.5);
      mesh(new THREE.SphereGeometry(0.0068, 18, 12), M.eye, 0, -0.0006, 0.0061, E, false).scale.set(1, 1, 0.42);
      mesh(new THREE.SphereGeometry(0.0015, 8, 6), M.glint, 0.0022, 0.0018, 0.0093, E, false);
      eyes.push(E); }
    const lid = mesh(new THREE.SphereGeometry(0.0138, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), lidMat(SK), s * EX, EY, ez - 0.0055, HD, false);
    lid.rotation.x = -Math.PI / 2; lid.userData.s = s; lids.push(lid);
    const bz = surfZ(s * 0.035, 0.137);
    const br = mesh(new THREE.CapsuleGeometry(0.0042, 0.022, 4, 10), o.brow || BROW2, s * 0.035, 0.137, bz + 0.001, HD, false); br.rotation.z = Math.PI / 2 + s * -0.12; br.scale.set(1, 1, 0.5); br.userData.s = s; br.userData.y0 = 0.137; br.userData.rz0 = Math.PI / 2; brows.push(br);
  });
  const MY = 0.0625, MZ = surfZ(0, MY) + 0.0012;
  const smile = mesh(new THREE.TorusGeometry(0.015, 0.0031, 8, 24, Math.PI), M.mouth, 0, MY + 0.0055, MZ, HD, false); smile.rotation.z = Math.PI; smile.scale.z = 0.35;
  const open = mesh(new THREE.CircleGeometry(0.0145, 40), MOUTH_OPEN, 0, MY - 0.002, MZ - 0.0008, HD, false); open.scale.set(1, 0.2, 1); open.renderOrder = 2;
  const neutral = mesh(new THREE.CapsuleGeometry(0.0026, 0.019, 4, 10), M.mouth, 0, MY, MZ, HD, false); neutral.rotation.z = Math.PI / 2; neutral.scale.set(1, 1, 0.55);
  eyes.forEach((e) => (e.userData.p = e.position.clone()));
  /* dedo-hamo: an old man's white moustache (a soft chain of flattened ellipsoids ON the sculpted surface, between the nose and the
     mouth, thicker in the middle, drooping at the ends) + a pair of glasses (thin dark rims, a bridge, end-pieces that wrap back,
     temples to the ears). GLS is its own group so the glasses can slide up the nose. */
  if (o.mous) {
    const N = 15;
    for (let k = 0; k < N; k++) {
      const u = k / (N - 1) * 2 - 1, x = u * 0.029, y = 0.0738 - 0.0085 * u * u - 0.003 * Math.pow(Math.abs(u), 3), rr = 0.0062 * (1 - 0.45 * u * u);
      const m = mesh(new THREE.SphereGeometry(rr, 14, 10), o.mous, x, y, surfZ(x, y) + rr * 0.35, HD, false); m.scale.set(1.35, 0.95, 0.62); m.rotation.z = -0.5 * u;
    }
  }
  let GLS = null;
  if (o.glasses) {
    GLS = new THREE.Group(); HD.add(GLS);
    const GZ = ez + 0.0125, nz = surfZ(0, 0.121) + 0.003, rod = (a, b, r = 0.0014) => capsuleBetween(a, b, r, o.glasses, GLS);
    [-1, 1].forEach((s) => {
      const rim = mesh(new THREE.TorusGeometry(0.0175, 0.0017, 8, 48), o.glasses, s * 0.0355, 0.1195, GZ, GLS, false); rim.scale.set(1.18, 0.84, 1);
      rod(v3(s * 0.0565, 0.1215, GZ - 0.001), v3(s * 0.093, 0.123, GZ - 0.04));
      rod(v3(s * 0.093, 0.123, GZ - 0.04), v3(s * 0.1, 0.118, -0.03));
    });
    rod(v3(-0.0145, 0.1225, Math.max(GZ, nz)), v3(0.0145, 0.1225, Math.max(GZ, nz)));
  }
  return { HD, eyes, lids, brows, smile, open, neutral, skull, lidBase: 0.7, ez, GLS };
}
/* v9 (user: "the hand holding the clippers looks bad; on the other hand the thumb doesn't look good"): a real hand. A palm, four
   fingers with three bones each (index → pinky, the index next to the thumb), a two-bone thumb that OPPOSES on the palm side.
   (v8 bug: the thumb sat on the pinky side — mirrored.) Local frame: +z = the fingers, +y = the back of the hand, the thumb on
   −side·x (side −1 = his right hand). grip: 0 = an open, relaxed hand (the thumb alongside the index) … 1 = a power grip around a
   tool lying across the palm (the fingers wrap it, the thumb presses from the other side, pointing along it). */
function makeHand(parent, side, sc = 1, SKM = M.skin) {
  const Hd = new THREE.Group(); parent.add(Hd);
  const IN = new THREE.Group(); IN.scale.setScalar(sc); Hd.add(IN);
  const palm = mesh(rbox(0.074, 0.03, 0.088, 0.013, 5), SKM, 0, 0, 0.044, IN); palm.scale.set(1, 1, 1);
  mesh(new THREE.SphereGeometry(0.03, 20, 14), SKM, -side * 0.02, -0.004, 0.022, IN).scale.set(0.75, 0.55, 1.05);   // the thumb's ball (thenar)
  const fingers = [];
  [[-0.026, 0.038], [-0.009, 0.043], [0.008, 0.041], [0.025, 0.033]].forEach(([x, len], i) => {
    const r = [0.0088, 0.009, 0.0086, 0.0078][i];
    const K1 = new THREE.Group(); K1.position.set(x * side, -0.001, 0.084 - (i === 3 ? 0.006 : 0)); IN.add(K1);
    const seg = (G, l, rr) => { const m = mesh(new THREE.CapsuleGeometry(rr, l, 5, 12), SKM, 0, 0, l / 2, G); m.rotation.x = Math.PI / 2; };
    const l1 = len * 0.45, l2 = len * 0.31, l3 = len * 0.24;
    seg(K1, l1, r);
    const K2 = new THREE.Group(); K2.position.z = l1; K1.add(K2); seg(K2, l2, r * 0.94);
    const K3 = new THREE.Group(); K3.position.z = l2; K2.add(K3); seg(K3, l3, r * 0.88);
    fingers.push({ K: K1, K2, K3, i });
  });
  const TH = new THREE.Group(); TH.position.set(-side * 0.03, -0.008, 0.02); IN.add(TH);
  { const m = mesh(new THREE.CapsuleGeometry(0.0105, 0.026, 5, 12), SKM, 0, 0, 0.016, TH); m.rotation.x = Math.PI / 2; }
  const T2 = new THREE.Group(); T2.position.z = 0.03; TH.add(T2);
  { const m = mesh(new THREE.CapsuleGeometry(0.0098, 0.018, 5, 12), SKM, 0, 0, 0.012, T2); m.rotation.x = Math.PI / 2; }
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
      vec3 col = mix(uBot, uTop, smoothstep(0.25, 0.95, vUv.y));
      vec2 d = (vUv - uSun) * vec2(uAspect, 1.0); float r = length(d);
      col += uSunCol * uSunA * (0.55 * exp(-r * 9.0) + 0.22 * exp(-r * 3.0));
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
  const T_cloud = canvasTex(512, 256, (g, w, h) => {
    const r = rng(17); g.clearRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) { const x = 70 + r() * 370, y = 120 + (r() - 0.5) * 70 - Math.sin((x - 60) / 380 * Math.PI) * 40, rad = 34 + r() * 50;
      const gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, "rgba(255,255,255,.9)"); gr.addColorStop(0.6, "rgba(255,255,255,.55)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
    g.globalCompositeOperation = "destination-out"; const fl = g.createLinearGradient(0, 150, 0, 240); fl.addColorStop(0, "rgba(0,0,0,0)"); fl.addColorStop(1, "rgba(0,0,0,1)"); g.fillStyle = fl; g.fillRect(0, 150, w, 90);   // a flat base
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
// v3 (user: "quality and the look"): a big soft KEY high on the camera-left (it shapes the faces) + a cool RIM from behind on the
// right (it draws the edge of the heads and shoulders off the background)
const keyL = new THREE.RectAreaLight(0xfff0dc, 2.2, 1.3, 1.3); keyL.position.set(-1.05, 2.25, CZ + 1.45); keyL.lookAt(0, 1.5, CZ - 0.2); SHOP.add(keyL);
const rimL = new THREE.RectAreaLight(0xc4d8ff, 7.0, 0.5, 1.5); rimL.position.set(1.05, 1.95, CZ - 1.55); rimL.lookAt(0.05, 1.55, CZ - 0.35); SHOP.add(rimL);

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
  skin: new THREE.MeshPhysicalMaterial({ color: 0xb8876a, roughness: 0.6, sheen: 0.2, sheenColor: new THREE.Color(0xf0c8b0) }),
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
  const prof = new THREE.SplineCurve(pts).getPoints(60).reverse();
  const geo = new THREE.LatheGeometry(prof, 128), P = geo.attributes.position;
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
    const capeTex = (base, ink) => { const tex = canvasTex(TW, TH, (g) => {
      g.fillStyle = base; g.fillRect(0, 0, TW, TH);
      const wpx = du * TW, hpx = dv * TH, cx = 0.5 * TW, cy = (1 - vC) * TH;
      g.save(); g.translate(cx - wpx / 2, cy - hpx / 2); g.scale(wpx / 560, hpx / 500); g.translate(-232, -262);
      g.strokeStyle = ink; g.lineWidth = 45; g.lineCap = "round"; g.lineJoin = "round";
      LOGO_D.forEach((d) => g.stroke(new Path2D(d)));
      g.restore();
    });
    tex.wrapS = THREE.RepeatWrapping; tex.offset.x = 0.5; return tex; };
    M2.cape.map = capeTex("#33363d", "#a9a497"); M2.cape.color.set(0xffffff); M2.cape.needsUpdate = true;
    /* od-6-do-23 v3 (user: "with the same cape the client swaps read wrong"): EVERY client has his own cape colour (the logo stays a
       light print on each): A charcoal (morning), B navy, C deep green, D burgundy (the night), E camel (midday, part 2) */
    window.__capes = [M2.cape].concat([["#1d2943", "#b7b3a8"], ["#1e3a2d", "#b9b6a6"], ["#3c131c", "#c9bcae"], ["#7b5c40", "#efe7d8"], ["#1f4e57", "#e6dfcf"]].map(([b, k]) => { const m = M2.cape.clone(); m.map = capeTex(b, k); return m; }));
  }
  window.__cape = mesh(geo, M2.cape, 0, 0, -0.1, CL);
  mesh(new THREE.TorusGeometry(0.054, 0.012, 10, 28), M2.white, 0, 1.31, -0.1, CL).rotation.x = Math.PI / 2;   // the neck strip
  mesh(new THREE.CylinderGeometry(0.046, 0.05, 0.08, 20), M2.skin, 0, 1.335, -0.1, CL);
}
const CHP = new THREE.Group(); CHP.position.set(0, 1.34, -0.1); CL.add(CHP);
const chead = makeHeadClient(CHP, { skin: M2.skin, buzz: 0x17120e, brow: M2.hair, beard: false });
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
// od-6-do-23 v2 (user): his phone LIES FLAT on the counter, screen up: it lights up with every DM (the DM clouds rise out of it)
// od-6-do-23 v5 (user: "we are looking at the client and the cape is going all over it — place the phone somewhere else"): the phone
// now lies on a small black barber trolley beside the chair (window side, next to his tools), so the night shot is the phone + the
// floating messages + tired Kenan, with the client pushed to the edge
const TROL = { x: -0.95, z: -1.38, top: 0.9 };
const TR = new THREE.Group(); TR.position.set(TROL.x, 0, TROL.z); SHOP.add(TR);
mesh(rbox(0.44, 0.022, 0.34, 0.01), M.station, 0, TROL.top - 0.011, 0, TR);                   // the top tray (dark stone, like the counter)
mesh(rbox(0.44, 0.018, 0.34, 0.01), M.station, 0, 0.42, 0, TR);                               // the lower tray
[[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([a, b]) => mesh(new THREE.CylinderGeometry(0.009, 0.009, TROL.top - 0.03, 12), M.chrome, a * 0.2, (TROL.top - 0.03) / 2 + 0.02, b * 0.15, TR));
[[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([a, b]) => mesh(new THREE.SphereGeometry(0.022, 14, 10), M.phone, a * 0.2, 0.022, b * 0.15, TR));   // castors
{ // his tools on the tray: a clipper lying down, a comb
  const cl = mesh(rbox(0.045, 0.03, 0.15, 0.012), M.phone, -0.13, TROL.top + 0.015, -0.04, TR); cl.rotation.y = -0.4;
  const cb = mesh(rbox(0.025, 0.006, 0.17, 0.003), M.chrome, 0.15, TROL.top + 0.003, -0.07, TR); cb.rotation.y = 0.25;
}
const PHP = { x: 0.03, z: 0.04 };
const PH = new THREE.Group(); PH.position.set(PHP.x, TROL.top + 0.0005, PHP.z); PH.rotation.set(0, 0.32, 0); TR.add(PH);
mesh(rbox(0.075, 0.008, 0.155, 0.004), M.phone, 0, 0.004, 0, PH);
const scrMat = new THREE.MeshBasicMaterial({ map: phoneTex, toneMapped: false, color: new THREE.Color(0, 0, 0) });
const scr = mesh(new THREE.PlaneGeometry(0.068, 0.146), scrMat, 0, 0.0085, 0, PH, false); scr.rotation.x = -Math.PI / 2;
const phL = new THREE.PointLight(0xbfd8ff, 0, 1.2, 2); phL.position.set(0, 0.22, 0); PH.add(phL);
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
// the coffee: an open cup (the espresso + its crema show from above), an off-white glaze (no blown-out white), crisp steam wisps
const CUP = new THREE.Group(); CUP.position.set(0.66, TOPY, -0.1); ST.add(CUP);
const cupMat = M.ceramic; cupMat.color.set(0xa8a198); cupMat.roughness = 0.55; cupMat.clearcoat = 0.2;
mesh(new THREE.CylinderGeometry(0.04, 0.034, 0.075, 40, 1, true), cupMat, 0, 0.0375, 0, CUP);
{ const gi = new THREE.CylinderGeometry(0.0385, 0.0325, 0.073, 40, 1, true); gi.scale(-1, 1, 1); gi.computeVertexNormals(); mesh(gi, cupMat, 0, 0.0375, 0, CUP, false); }
mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.004, 32), cupMat, 0, 0.002, 0, CUP);
mesh(new THREE.TorusGeometry(0.04, 0.0022, 8, 48), cupMat, 0, 0.075, 0, CUP).rotation.x = Math.PI / 2;
const CREMA = canvasTex(256, 256, (g, w, h) => {
  const gr = g.createRadialGradient(118, 122, 6, 128, 128, 128); gr.addColorStop(0, "#8a5a30"); gr.addColorStop(0.5, "#6e4020"); gr.addColorStop(0.82, "#3a1c0a"); gr.addColorStop(1, "#140803");
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const r = rng(12); for (let i = 0; i < 260; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 110; g.fillStyle = `rgba(${r() < 0.5 ? "235,190,130" : "90,45,15"},${(0.12 + r() * 0.25).toFixed(2)})`; g.beginPath(); g.arc(128 + Math.cos(a) * d, 128 + Math.sin(a) * d, 1.5 + r() * 5, 0, 7); g.fill(); }
  g.strokeStyle = "rgba(240,205,150,.35)"; g.lineWidth = 5; g.beginPath(); for (let k = 0; k <= 60; k++) { const a = k / 60 * 9, d = 14 + k * 1.3; k ? g.lineTo(128 + Math.cos(a) * d, 128 + Math.sin(a) * d) : g.moveTo(128, 128); } g.stroke();
});
mesh(new THREE.CircleGeometry(0.0385, 40), new THREE.MeshStandardMaterial({ map: CREMA, roughness: 0.45, color: 0x9a9a9a }), 0, 0.064, 0, CUP, false).rotation.x = -Math.PI / 2;
mesh(new THREE.TorusGeometry(0.022, 0.007, 10, 20, Math.PI * 1.2), cupMat, 0.043, 0.04, 0, CUP).rotation.z = -Math.PI * 0.6;
mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.006, 40), cupMat, 0, 0.003, 0, CUP);
const WISP = canvasTex(64, 256, (g, w, h) => {
  for (let k = 0; k < 3; k++) { g.strokeStyle = `rgba(255,255,255,${[0.9, 0.55, 0.4][k]})`; g.lineWidth = [5, 3, 2][k]; g.lineCap = "round"; g.beginPath();
    for (let i = 0; i <= 40; i++) { const v = i / 40, x = 32 + (10 + 6 * k) * Math.sin(v * 7 + k * 1.7) * v, y = h - 8 - v * (h - 16); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  g.globalCompositeOperation = "destination-in"; const fd = g.createLinearGradient(0, h, 0, 0); fd.addColorStop(0, "rgba(0,0,0,0)"); fd.addColorStop(0.15, "rgba(0,0,0,1)"); fd.addColorStop(0.7, "rgba(0,0,0,.8)"); fd.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = fd; g.fillRect(0, 0, w, h);
});
const steam = []; for (let i = 0; i < 4; i++) { const m = mesh(new THREE.PlaneGeometry(0.045, 0.18), new THREE.MeshBasicMaterial({ map: WISP, transparent: true, depthWrite: false, toneMapped: false, opacity: 0, side: THREE.DoubleSide }), 0, 0.15, 0, CUP, false); m.renderOrder = 9; steam.push(m); }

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
      col = mix(col, col * col * (3.0 - 2.0 * col), 0.18);
      float l = dot(col, vec3(0.299, 0.587, 0.114)); col = mix(vec3(l), col, 1.25); col = clamp(col, 0.0, 1.0);
      col += (1.0 - l) * vec3(-0.006, 0.003, 0.014) + l * vec3(0.016, 0.006, -0.012);   // v3: a slight grade (cool shadows, warm highlights)
      float v = smoothstep(0.95, 0.25, length(d * vec2(1.0, 0.7))); col *= mix(1.0 - uVig, 1.0, v);
      float n = fract(sin(dot(vUv * vec2(1080.0, 1920.0) + uTime * 91.7, vec2(12.9898, 78.233))) * 43758.5453); col += (n - 0.5) * uGrain;
      gl_FragColor = vec4(col, 1.0); }`,
});
composer.addPass(grade);

/* ================= od-6-do-23: the wall clock, the other clients, Kenan sitting with a coffee ================= */
// v2 (user: "a CLASSIC analog wall clock"): a round, modern-minimal wall clock above the window — a slim matte-black rim, a white
// face, bold black hour bars, black hands; ONE time for the whole film (Z.hourAt). The hands are painted into the face texture
// each frame, with a motion-blur fan while they race through the time-lapse (no strobing), and a soft shadow under them.
const CLK = { x: -0.62, y: 2.585, r: 0.235 };
const clkCv = document.createElement("canvas"); clkCv.width = 1024; clkCv.height = 1024;
const clkTex = new THREE.CanvasTexture(clkCv); clkTex.colorSpace = THREE.SRGBColorSpace; clkTex.anisotropy = 8;
const CLKG = new THREE.Group(); CLKG.position.set(CLK.x, CLK.y, BZ + 0.012); SHOP.add(CLKG);
{
  const rim = mesh(new THREE.TorusGeometry(CLK.r + 0.006, 0.014, 18, 96), MS.matteBlack, 0, 0, 0.026, CLKG); rim.scale.z = 1.6;
  mesh(new THREE.CylinderGeometry(CLK.r + 0.01, CLK.r + 0.01, 0.03, 96), MS.matteBlack, 0, 0, 0.012, CLKG).rotation.x = Math.PI / 2;
  const face = mesh(new THREE.CircleGeometry(CLK.r, 96), new THREE.MeshStandardMaterial({ map: clkTex, roughness: 0.55, emissive: 0xffffff, emissiveMap: clkTex, emissiveIntensity: 0.12 }), 0, 0, 0.0285, CLKG, false);
  mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.012, 24), MS.matteBlack, 0, 0, 0.034, CLKG, false).rotation.x = Math.PI / 2;   // the centre cap
}
const clkGlow = { intensity: 0 };   // (v1 had a glow light on the digital clock; kept as a dummy so the lights list stays the same)
let clkLast = "";
function drawClock(hh, hPrev) {
  const key = hh.toFixed(4) + "|" + hPrev.toFixed(4); if (key === clkLast) return; clkLast = key;
  const g = clkCv.getContext("2d"), S = 1024, C = S / 2;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, S, S);
  const bg = g.createRadialGradient(C, C * 0.9, 50, C, C, C); bg.addColorStop(0, "#fbfaf7"); bg.addColorStop(1, "#ebe8e2"); g.fillStyle = bg; g.fillRect(0, 0, S, S);
  // hour bars (12/3/6/9 longer) + fine minute ticks
  g.fillStyle = "#151515";
  for (let i = 0; i < 60; i++) {
    g.save(); g.translate(C, C); g.rotate(i / 60 * Math.PI * 2);
    if (i % 5 === 0) { const L = i % 15 === 0 ? 92 : 72, Wd = i % 15 === 0 ? 30 : 22; g.fillRect(-Wd / 2, -C + 34, Wd, L); }
    else g.fillRect(-3.5, -C + 34, 7, 24);
    g.restore();
  }
  const hand = (ang, len, wid, tail, alpha, shadow) => {
    g.save(); g.translate(C + (shadow ? 9 : 0), C + (shadow ? 12 : 0)); g.rotate(ang); g.globalAlpha = alpha;
    g.fillStyle = shadow ? "rgba(0,0,0,0.22)" : "#111";
    if (shadow) g.filter = "blur(6px)";
    g.beginPath(); g.moveTo(-wid / 2, tail); g.lineTo(-wid * 0.42, -len); g.lineTo(wid * 0.42, -len); g.lineTo(wid / 2, tail); g.closePath(); g.fill();
    g.restore(); g.filter = "none";
  };
  const angH = (h) => ((h % 12) / 12) * Math.PI * 2, angM = (h) => (((h * 60) % 60) / 60) * Math.PI * 2;
  // the minute hand's sweep since the last frame (deg): more than ~6° → a fan of ghosts (motion blur)
  const dh = Math.max(0, hh - hPrev), sweepM = dh * 360, n = sweepM > 6 ? Math.min(28, Math.ceil(sweepM / 6)) : 1;
  for (const sh of [true, false]) {
    for (let k = 0; k < n; k++) {
      const h = n === 1 ? hh : hPrev + (dh * (k + 1)) / n, a = n === 1 ? 1 : 0.12 + 0.88 * ((k + 1) / n) ** 3;
      hand(angH(h), 250, 40, 60, sh ? a * 0.9 : a, sh);
      hand(angM(h), 395, 28, 70, sh ? a * 0.9 : a, sh);
    }
  }
  g.fillStyle = "#111"; g.beginPath(); g.arc(C, C, 26, 0, Math.PI * 2); g.fill();
  clkTex.needsUpdate = true;
}
/* ================= PET MINUTA: Kenan waits (cape over his arm), the espresso, a year outside the window, the plant, the cobwebs ================= */
const SITL = new THREE.Group(); KEN.add(SITL); SITL.visible = false;
const TAPF = new THREE.Group();
const STAND = KEN.children.filter((m) => m.isMesh && m.position.y < 0.9);
[-1, 1].forEach((s) => {
  const hip = v3(s * 0.1, 0.92, 0.02), knee = v3(s * 0.13, 0.9, 0.46), ank = v3(s * 0.145, 0.43, 0.52);
  capsuleBetween(hip, knee, 0.075, M.trousers, SITL); capsuleBetween(knee, ank, 0.062, M.trousers, SITL);
  if (s < 0) { mesh(rbox(0.11, 0.085, 0.27, 0.035), M.shoe, ank.x, 0.37, ank.z + 0.07, SITL); return; }
  TAPF.position.set(ank.x, 0.33, ank.z - 0.05); SITL.add(TAPF);
  mesh(rbox(0.11, 0.085, 0.27, 0.035), M.shoe, 0, 0.04, 0.12, TAPF);
});

/* the cape folded over his forearm: one cloth, over the arm and hanging down both sides (soft folds, an uneven hem) */
const CAPE = new THREE.Group(); SHOP.add(CAPE);
const capeMat = new THREE.MeshPhysicalMaterial({ color: 0x46566e, roughness: 0.86, sheen: 0.25, sheenColor: new THREE.Color(0x7a8090), sheenRoughness: 0.7, side: THREE.DoubleSide, bumpMap: window.__capeWeave, bumpScale: 0.3 });
{
  const Wd = 0.34, r = 0.05, Lb = 0.4, Lf = 0.33, NX = 18, NS = 56, tot = Lb + Math.PI * r + Lf;
  const g = new THREE.PlaneGeometry(1, 1, NX, NS), P = g.attributes.position;
  for (let i = 0; i < P.count; i++) {
    const u = P.getX(i) + 0.5, sv = 0.5 - P.getY(i), x = (u - 0.5) * Wd, d0 = sv * tot;
    let y, z;
    const hem = 0.03 * Math.sin(u * 7.1 + 0.4) + 0.02 * Math.sin(u * 13.3);
    if (d0 < Lb) { const d = (Lb - d0) / Lb; y = -(Lb - d0) * (1 + hem * d); z = -r - 0.07 * Math.pow(d, 1.6); }
    else if (d0 < Lb + Math.PI * r) { const ph = (d0 - Lb) / r; z = -r * Math.cos(ph); y = r * Math.sin(ph); }
    else { const dd = d0 - Lb - Math.PI * r, d = dd / Lf; y = -dd * (1 + hem * d); z = r + 0.06 * Math.pow(d, 1.6); }
    const depth = Math.max(0, -y) / 0.5;
    z += Math.sign(z || 1) * 0.014 * depth * Math.sin(u * 19 + 0.7) + 0.008 * depth * Math.sin(u * 31);
    P.setXYZ(i, x * (1 + 0.12 * depth), y, z);
  }
  g.computeVertexNormals();
  mesh(g, capeMat, 0, 0, 0, CAPE);
}
function capeOn(A) {
  const el = TOR.localToWorld(A.last.el.clone()), wr = TOR.localToWorld(A.last.wr.clone()), d = new THREE.Vector3().subVectors(wr, el);
  CAPE.position.copy(el).lerp(wr, 0.45); CAPE.position.y += 0.012;
  CAPE.rotation.set(0, Math.atan2(-d.z, d.x), Math.atan2(d.y, Math.hypot(d.x, d.z)) * 0.6);
}

/* the cobwebs: a spider web between the cape's hem and the chair, one in the window's corner (they grow with the year) */
const WEBTEX = canvasTex(256, 256, (g) => {
  g.strokeStyle = "rgba(255,255,255,.95)"; g.lineWidth = 1.5; const cx = 128, cy = 128;
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2 + 0.13; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * 128, cy + Math.sin(a) * 128); g.stroke(); }
  g.lineWidth = 1.1;
  for (let r = 14; r < 124; r += 12) { g.beginPath(); for (let k = 0; k <= 12; k++) { const a = k / 12 * Math.PI * 2 + 0.13, rr = r * (0.9 + 0.1 * Math.sin(k * 2.3 + r)); k ? g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr) : g.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.stroke(); }
});
const webMat = () => new THREE.MeshBasicMaterial({ map: WEBTEX, transparent: true, depthWrite: false, toneMapped: false, opacity: 0, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
const WEBS = [
  { m: mesh(new THREE.PlaneGeometry(0.26, 0.26), webMat(), 0.43, 0.3, CZ + 0.12, SHOP, false), k0: 0.42, o: 0.75 },
  // v7: the window-corner web is gone (the user: "remove the web from the window")
  { m: mesh(new THREE.PlaneGeometry(0.16, 0.16), webMat(), 0.2, 1.47, CZ - 0.24, SHOP, false), k0: 0.62, o: 0.6 },
];
WEBS[0].m.rotation.set(0, 0.5, 0.3); WEBS[1].m.rotation.set(0, 0, 0.5);

/* dust motes: tiny lit specks drifting in the room (meshes, not sprites: the AO pass draws sprites as dark squares) */
const MOTES = []; { const r = rng(91), mm = new THREE.MeshBasicMaterial({ color: 0xfff0d0, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending });
  for (let i = 0; i < 70; i++) { const s = mesh(new THREE.SphereGeometry(0.007 + r() * 0.005, 6, 4), mm, 0, -5, 0, SHOP, false); MOTES.push({ s, x: -1.3 + r() * 1.6, y: 0.7 + r() * 1.5, z: CZ - 1.4 + r() * 1.8, ph: r() * 6.28, sp: 0.05 + r() * 0.08 }); }
  MOTES.mat = mm; }

/* outside: a tree branch across the top of the view (bare → blossom → green → orange → bare), the snow piling on the outer ledge */
const W2 = win.w, H2 = win.h;
const BR = rng(303), BRANCH = []; { let s = []; const grow = (x, y, a, len, w, d) => { const x1 = x + Math.cos(a) * len, y1 = y + Math.sin(a) * len; BRANCH.push([x, y, x1, y1, w]); if (d > 0) { grow(x1, y1, a + 0.35 + BR() * 0.4, len * 0.72, w * 0.66, d - 1); grow(x1, y1, a - 0.35 - BR() * 0.4, len * 0.7, w * 0.66, d - 1); } };
  grow(560, -20, 2.25, 150, 26, 5); grow(-10, 120, 0.15, 130, 18, 4); }
const T_branch = canvasTex(512, 720, (g) => { g.clearRect(0, 0, 512, 720); g.strokeStyle = "#2a211b"; g.lineCap = "round"; BRANCH.forEach(([x, y, x1, y1, w]) => { g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(x1, y1); g.stroke(); }); });
const TIPS = BRANCH.filter((b) => b[4] < 6).map((b) => [b[2], b[3]]);
const T_leaves = canvasTex(512, 720, (g) => { g.clearRect(0, 0, 512, 720); const r = rng(77);
  TIPS.forEach(([x, y]) => { for (let k = 0; k < 30; k++) { const px = x + (r() - 0.5) * 60, py = y + (r() - 0.5) * 44, rl = 4 + r() * 4; g.save(); g.translate(px, py); g.rotate(r() * 6.28); g.fillStyle = `rgba(255,255,255,${(0.75 + 0.25 * r()).toFixed(2)})`; g.beginPath(); g.ellipse(0, 0, rl * 1.6, rl, 0, 0, 7); g.fill(); g.fillStyle = "rgba(0,0,0,.18)"; g.fillRect(-rl * 1.4, -0.6, rl * 2.8, 1.2); g.restore(); } }); });
const T_snowB = canvasTex(512, 720, (g) => { g.clearRect(0, 0, 512, 720); g.strokeStyle = "rgba(255,255,255,.95)"; g.lineCap = "round"; BRANCH.forEach(([x, y, x1, y1, w]) => { g.lineWidth = w * 0.45; g.beginPath(); g.moveTo(x, y - w * 0.4); g.lineTo(x1, y1 - w * 0.4); g.stroke(); }); });
const brMat = new THREE.MeshBasicMaterial({ map: T_branch, transparent: true, depthWrite: false, toneMapped: false, color: new THREE.Color(1, 1, 1) });
const lvMat = new THREE.MeshBasicMaterial({ map: T_leaves, transparent: true, depthWrite: false, toneMapped: false, color: new THREE.Color(1, 1, 1), opacity: 0 });
const snMat = new THREE.MeshBasicMaterial({ map: T_snowB, transparent: true, depthWrite: false, toneMapped: false, opacity: 0 });
[[brMat, -0.185], [snMat, -0.184], [lvMat, -0.183]].forEach(([m, z], i) => { const pl = mesh(new THREE.PlaneGeometry(W2 + 0.04, H2 + 0.056), m, 0, 0, z, win.G, false); pl.renderOrder = 3 + i; });
const pileMat = new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.9, emissive: 0xc8d2e2, emissiveIntensity: 0.45 });
const PILE = mesh(rbox(W2 + 0.02, 0.2, 0.09, 0.04, 6), pileMat, 0, -H2 / 2, -0.155, win.G, false); PILE.scale.y = 0.001;
const CAPS = [[0, -H2 / 2 + 0.02, W2], [0, -H2 / 6 + 0.012, W2], [0, H2 / 6 + 0.012, W2]].map(([x, y, w]) => { const m = mesh(rbox(w, 0.05, 0.05, 0.02, 4), pileMat, x, y + 0.02, -0.125, win.G, false); m.geometry.translate(0, 0.02, 0); m.position.y = y; return m; });
const FROST = mesh(new THREE.PlaneGeometry(W2, H2), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, opacity: 0,
  map: canvasTex(256, 384, (g, w, h) => { const gr = g.createRadialGradient(w / 2, h / 2, h * 0.28, w / 2, h / 2, h * 0.72); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(235,242,255,.85)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); }) }), 0, 0, -0.095, win.G, false);
FROST.renderOrder = 8;
const fallTex = { snow: T.dot, leaf: canvasTex(64, 64, (g) => { g.fillStyle = "#fff"; g.beginPath(); g.ellipse(32, 32, 26, 13, 0.6, 0, 7); g.fill(); }) };
const plantLeaves = win.PL.children.map((l) => ({ l, rx: l.rotation.x, rz: l.rotation.z, y: l.position.y }));
const leafMat = plantLeaves.length ? plantLeaves[0].l.material : MS.leaf;
const LEAF_G = new THREE.Color(0x3f6b3a), LEAF_B = new THREE.Color(0x8a6a35);

/* ================= time: one clock for the wall clock AND the sky (precomputed, seek-safe) ================= */
const HT = (() => {
  const dt = 1 / 240, n = Math.ceil(DUR / dt) + 2, a = new Float32Array(n); let h = 16 + 58 / 60;
  for (let i = 0; i < n; i++) {
    const t = i * dt; a[i] = h;
    let rate = t < c.race0 ? 0.04 / Math.max(0.5, c.race0) : 0.02 + Z.lapse.peak * Math.pow(smooth(c.race0, c.race0 + Z.lapse.ramp, t), 2) * (1 - smooth(c.tl1 - 0.25, c.tl1 + 0.15, t));
    if (t >= c.tl1 + 0.15) rate = 0.0004;
    h += rate * dt;
  }
  return a;
})();
const hoursAt = (t) => { if (t >= c.turn - 0.02) return Z.present + (t - c.turn) / 3600; const k = t * 240, i = Math.floor(k), f = k - i; return HT[i] + (HT[i + 1] - HT[i]) * f; };
/* the year: p 0 = the day he waits … 1 = a year later (piecewise from the voice: winter on "snijeg", spring, summer, autumn) */
const YEAR = [[c.tl0, 0], [c.sWin, 0.3], [c.sSpr, 0.46], [c.sSum, 0.62], [c.sAut, 0.8], [c.tl1, 1]];
const yearAt = (t) => { if (t >= c.turn - 0.02 || t <= YEAR[0][0]) return 0; for (let i = 1; i < YEAR.length; i++) if (t <= YEAR[i][0]) { const [a, pa] = YEAR[i - 1], [b, pb] = YEAR[i]; return lerp(pa, pb, (t - a) / Math.max(1e-3, b - a)); } return 1; };
const SEA = { win: C3(0xbcd0ff), spr: C3(0xffdde8), sum: C3(0xfff3d6), aut: C3(0xffb26a) };
function seasonAt(p, t) {
  const S = {
    snow: p > 0 ? 1 - smooth(0.27, 0.33, p) : 0, pile: smooth(0.02, 0.28, p) * (1 - smooth(0.3, 0.42, p)),
    bloom: smooth(0.36, 0.45, p) * (1 - smooth(0.53, 0.59, p)), green: smooth(0.53, 0.59, p) * (1 - smooth(0.74, 0.8, p)), aut: smooth(0.74, 0.8, p),
    leafFall: smooth(0.76, 0.84, p), petal: smooth(0.38, 0.46, p) * (1 - smooth(0.54, 0.58, p)),
    grow: smooth(0.36, 0.62, p), wilt: smooth(0.76, 0.98, p), web: smooth(0.42, 0.95, p), dust: smooth(0.3, 0.9, p),
  };
  const tint = p <= 0 ? C3(0xffffff) : p < 0.36 ? lerpC(C3(0xffffff), SEA.win, smooth(0, 0.12, p)) : p < 0.55 ? lerpC(SEA.win, SEA.spr, smooth(0.34, 0.44, p)) : p < 0.76 ? lerpC(SEA.spr, SEA.sum, smooth(0.53, 0.6, p)) : lerpC(SEA.sum, SEA.aut, smooth(0.74, 0.82, p));
  S.tint = tint; return S;
}
function poseSeason(t) {
  const p = yearAt(t), S = seasonAt(p, t);
  /* the falling things: snow (heavy, fast) → pink petals → nothing → orange leaves (big, tumbling) */
  const kind = S.leafFall > 0.02 ? "leaf" : "snow", fall = Math.max(S.snow, S.petal, S.leafFall);
  if (win.fm.map !== fallTex[kind]) { win.fm.map = fallTex[kind]; win.fm.needsUpdate = true; }
  const heavy = p > 0 && S.snow > 0 ? 1 : 0;
  const col = S.leafFall > 0.02 ? C3(0xe47a28) : S.petal > 0.02 ? C3(0xffc4d6) : C3(0xffffff);
  win.fm.color.copy(col); win.fm.rotation = kind === "leaf" ? 1.2 * Math.sin(t * 3.1) : 0;
  const spd = 1 + 2.2 * heavy;
  win.flakes.forEach((s, i) => { const d = s.userData, hh = win.h; s.position.y = ((d.y0 - t * d.sp * spd + hh / 2) % hh + hh) % hh - hh / 2; s.position.x = ((d.x0 ?? (d.x0 = s.position.x)) + 0.03 * Math.sin(t * 1.3 + d.ph) * (kind === "leaf" ? 3 : 1)); const sc = (kind === "leaf" ? 2.4 : S.petal > 0.02 ? 1.6 : 1 + 1.3 * heavy) * (d.s0 ?? (d.s0 = s.scale.x)); s.scale.set(sc, sc, sc); s.visible = i < 24 || p === 0 || heavy; });
  win.fm.opacity *= p > 0 ? fall : 1;
  /* the snow pile on the outer ledge, the frost on the glass edges, the snow on the branch */
  PILE.scale.y = Math.max(0.001, S.pile); PILE.position.y = -H2 / 2 + 0.1 * S.pile - 0.005; PILE.visible = S.pile > 0.01;
  FROST.material.opacity = 0.7 * S.pile; snMat.opacity = Math.max(S.pile, p === 0 ? 0.6 : 0);
  CAPS.forEach((m) => { m.scale.y = Math.max(0.001, S.pile); m.visible = S.pile > 0.01; });
  win.bldMat.color.multiplyScalar(1 - 0.3 * S.pile);
  skyMat.uniforms.uTop.value.lerp(C3(0x7d8796), 0.55 * S.snow * (p > 0 ? 1 : 0)); skyMat.uniforms.uBot.value.lerp(C3(0xb9c0ca), 0.55 * S.snow * (p > 0 ? 1 : 0));
  /* the branch's leaves */
  const lc = S.bloom > 0.01 && S.green < 0.5 ? C3(0xf6c3d3) : S.aut > 0.5 ? lerpC(C3(0xd9792b), C3(0xa9501e), S.leafFall) : C3(0x4f7f3c);
  lvMat.color.copy(lc); lvMat.opacity = Math.max(S.bloom, S.green, S.aut * (1 - 0.75 * S.leafFall));
  /* inside: the plant on the sill grows tall over the spring + summer, then wilts brown and droops */
  win.PL.scale.set(1 + 0.35 * S.grow, 1 + 0.9 * S.grow - 0.35 * S.wilt, 1 + 0.35 * S.grow);
  plantLeaves.forEach((q, i) => { q.l.rotation.x = q.rx + 1.1 * S.wilt * (i % 2 ? 1 : -1) * 0.6; q.l.rotation.z = q.rz + 1.2 * S.wilt * (i % 2 ? 1 : -1); q.l.position.y = q.y - 0.03 * S.wilt; });
  leafMat.color.copy(LEAF_G).lerp(LEAF_B, S.wilt);
  WEBS.forEach((w) => { const k = smooth(w.k0, Math.min(1, w.k0 + 0.35), p); w.m.scale.setScalar(Math.max(0.001, k)); w.m.material.opacity = w.o * k; w.m.visible = k > 0.01; });
  MOTES.mat.opacity = 0.8 * S.dust;
  MOTES.forEach((m) => { m.s.visible = S.dust > 0.01; m.s.position.set(m.x + 0.05 * Math.sin(t * 0.4 + m.ph), m.y + ((t * m.sp + m.ph) % 1) * 0.12 - 0.06, m.z + 0.04 * Math.cos(t * 0.33 + m.ph)); });
  return { p, S };
}

/* ================= the acting (pure functions of t) ================= */
function faceSet(Hh, lid, brow, mouth, smile, eyeDX = 0, eyeDY = 0) {
  Hh.eyes.forEach((e) => { e.scale.y = Math.max(0.12, Math.min(1.15, lid)); e.position.set(e.userData.p.x + eyeDX * 0.006, e.userData.p.y + eyeDY * 0.005, e.userData.p.z); });
  Hh.lids.forEach((l) => { l.rotation.x = -Math.PI / 2 + (Hh.lidBase + (1 - Hh.lidBase) * (1 - Math.min(1, lid))) * 1.45; });
  Hh.brows.forEach((b) => { b.position.y = b.userData.y0 + 0.006 * brow; b.rotation.z = b.userData.rz0 + b.userData.s * (-0.12 + 0.25 * Math.min(0, brow) * -1); });
  Hh.open.scale.set(1 - 0.2 * mouth, 0.15 + 1.15 * mouth, 0.42); Hh.open.visible = mouth > 0.04;
  Hh.smile.visible = smile > 0.05; Hh.smile.rotation.z = Math.PI; Hh.smile.scale.set(0.8 + 0.2 * smile, smile, 0.55);
  Hh.neutral.visible = smile <= 0.05 && mouth <= 0.04;
}
const blink = (t, per, ph) => (((t + ph) % per) < 0.12 ? 0.1 : 1);
const kw = (x, y, z) => KEN.localToWorld(v3(x, y, z)).toArray();
/* Kenan: WAIT (standing by the empty chair, the cape over his left forearm) → SIT (in his own chair, the cape over the armrest,
   dozing off as the year goes by) → the ping: his eyes open → after the turn: CUT (behind the client, the series' cutting pose) */
function poseKenan(t, yr) {
  const br = Math.sin(t * QW(1.6)), mode = t >= c.turn - 0.02 ? "cut" : t >= c.sitSwap ? "sit" : "wait";
  const sit = mode === "sit";
  body.scale.set(1.12 * (1 + 0.012 * br), 1 + 0.01 * br, 0.78 * (1 + 0.016 * br));
  SITL.visible = sit; STAND.forEach((m) => (m.visible = !sit)); CLIP.visible = mode === "cut"; CAPE.visible = mode !== "cut"; CL.visible = mode === "cut";
  if (mode === "cut") {
    KEN.position.set(KX, 0, KZ); KEN.rotation.set(0, 0, 0.012 * Math.sin(t * QW(1.3)));
    TOR.rotation.set(0.16, 0, 0.012 * Math.sin(t * QW(1.3)));
    HP.rotation.set(0.42 + 0.02 * Math.sin(t * QW(0.7)), -0.08 + 0.04 * Math.sin(t * QW(0.5)), 0);
    HP.position.set(0, 0.6, 0.01);
    KEN.updateMatrixWorld(true);
    armTo(arms[0], RPOSE.cut(0.5 + 0.5 * Math.sin(t * QW(6.5))));
    armTo(arms[1], LPOSE.head);
    CLIP.position.set(0.0012 * Math.sin(t * QW(377)), 0.0009 * Math.sin(t * QW(311) + 1), 0);
    faceSet(head, blink(t, 3.7, 0.4), 0.1, 0, 0.35);
    return;
  }
  if (mode === "wait") {
    KEN.position.set(0.66, 0, CZ + 0.12); KEN.rotation.set(0, -0.32, 0.008 * br);
    const look = smooth(c.glance - 0.15, c.glance + 0.2, t) * (1 - smooth(c.glance + 0.75, c.glance + 1.05, t));
    TOR.rotation.set(0.02, 0.05 * Math.sin(t * QW(0.4)), 0.01 * br);
    HP.rotation.set(0.04 - 0.32 * look + 0.02 * Math.sin(t * QW(0.7)), 0.18 + 0.45 * look + 0.05 * Math.sin(t * QW(0.5)), 0.02);
    HP.position.set(0, 0.6, 0.01);
    KEN.updateMatrixWorld(true);
    armTo(arms[1], { wr: kw(0.15, 1.17, 0.3), pole: kw(0.42, 0.85, -0.25), fwd: KEN.localToWorld(v3(0, 0, 1)).sub(KEN.getWorldPosition(v3(0, 0, 0))).toArray(), up: [Math.cos(-0.32), 0.25, -Math.sin(-0.32)], curl: 0.55, grip: 0, follow: 0.4 });
    armTo(arms[0], { wr: kw(-0.25, 0.95, 0.06), pole: kw(-0.35, 1.2, -0.35), fwd: [0, -1, 0.12], up: [-Math.cos(-0.32), 0, Math.sin(-0.32)], curl: 0.45, grip: 0, follow: 0.6 });
    capeOn(arms[1]);
    faceSet(head, blink(t, 3.3, 0.9), 0.15 + 0.25 * look, 0, 0.12);
    return;
  }
  /* SIT: the od-6-do-23 sitting pose (back in the chair); his head sinks as the year goes by; asleep by the autumn */
  const Z0 = CZ - 0.07, doze = smooth(0.4, 0.72, yr), wake = smooth(c.eyes - 0.05, c.eyes + 0.18, t);
  const nod = doze * (1 - doze) * 4 * Math.max(0, Math.sin(t * 5.2)) * 0.12;
  const sleep = doze * (1 - wake);
  KEN.position.set(0, -0.3, Z0); KEN.rotation.set(0, 0, 0);
  TOR.rotation.set(-0.15 + 0.015 * br + 0.06 * sleep, 0, 0.05 * sleep);
  HP.rotation.set(0.18 + 0.38 * sleep + nod - 0.12 * wake + 0.015 * Math.sin(t * QW(0.8)), 0.04 * Math.sin(t * QW(0.5)) * (1 - sleep) - 0.05 * yr * (1 - sleep), 0.2 * sleep);
  HP.position.set(0, 0.6 - 0.02 * sleep, 0.01 + 0.015 * sleep);
  KEN.updateMatrixWorld(true);
  /* arms CROSSED (impatient): the right forearm on top, the hands at the other arm's biceps, the elbows bent and out; the cape lies
     over the crossed arms; as he dozes off the arms slacken into his lap; the foot taps until he falls asleep */
  const slack = smooth(0.1, 0.8, doze), TL = (P, Q) => P.map((v, i) => lerp(v, Q[i], slack)), tw = (a) => TOR.localToWorld(v3(...a)).toArray();
  const fw = (a) => v3(...a).transformDirection(TOR.matrixWorld).toArray();
  armTo(arms[0], { wr: tw(TL([0.13, 0.21, 0.215], [0.05, 0.1, 0.24])), pole: tw(TL([-0.5, 0.1, 0.25], [-0.5, 0.05, 0.05])), fwd: fw(TL([1, 0.15, -0.2], [1, -0.2, 0.3])), up: fw(TL([0, 0.3, 1], [0, 1, 0.2])), curl: lerp(0.95, 0.5, slack), grip: 0, follow: 0.7 });
  armTo(arms[1], { wr: tw(TL([-0.13, 0.17, 0.17], [-0.06, 0.06, 0.23])), pole: tw(TL([0.5, 0.06, 0.2], [0.5, 0.05, 0.05])), fwd: fw(TL([-1, 0.1, -0.2], [-1, -0.2, 0.3])), up: fw(TL([0, 0.3, 1], [0, 1, 0.2])), curl: lerp(0.95, 0.5, slack), grip: 0, follow: 0.7 });
  capeOn(arms[0]);
  const tapK = (1 - smooth(0.25, 0.5, doze)) * (t < c.faceCut ? 1 : 0);
  TAPF.rotation.x = -0.32 * tapK * Math.pow(Math.max(0, Math.sin(t * QW(14))), 2);
  const lid = wake > 0 ? lerp(0.1, 1.12, wake) : lerp(blink(t, 3.1, 0.2), 0.1, smooth(0.1, 0.55, doze));
  faceSet(head, lid, 0.1 + 0.7 * wake - 0.2 * sleep, 0.28 * sleep * (0.8 + 0.2 * br), 0);
}
function poseClient(t) {
  if (!CL.visible) return;
  const br = Math.sin(t * QW(1.5));
  window.__cape.scale.set(1 + 0.006 * br, 1, 1 + 0.008 * br);
  CHP.rotation.set(0.05 + 0.03 * Math.sin(t * QW(0.7)), 0.05 * Math.sin(t * QW(0.55)), 0);
  faceSet(chead, blink(t, 3.4, 1.1), 0, 0, 0.3);
}
BITS.forEach((b) => (b.m.visible = false));

/* ================= shots: a few framings, flowing moves between some of them, hard cuts elsewhere ================= */
const SH_ = (pos, tgt, fov = 34, ap = 0.0009) => ({ pos: v3(...pos), tgt: v3(...tgt), fov, ap });
const SH = Z.shots3d;
const S_ = Object.fromEntries(Object.entries(SH).map(([k, s]) => [k, SH_(s[0], s[1], s[2], s[3])]));
const ease3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const mixS = (A, B, k) => ({ pos: A.pos.clone().lerp(B.pos, k), tgt: A.tgt.clone().lerp(B.tgt, k), fov: lerp(A.fov, B.fov, k), ap: lerp(A.ap, B.ap, k) });
/* the year: a hard cut from the cup to a clean two-shot (the big window on the left, Kenan in his chair on the right): the camera
   rises a little off the cut (the crane), then dollies slowly in while the seasons pass */
const lapseCam = (t) => { const L = Z.lapseCam, k = smooth(c.crane, c.faceCut, t), r = 1 - ease3(clamp((t - c.crane) / L.riseT));
  const pos = v3(...L.p0).lerp(v3(...L.p1), k), tgt = v3(...L.t0).lerp(v3(...L.t1), k); pos.y -= L.rise * r; tgt.y -= 0.5 * L.rise * r;
  return { pos, tgt, fov: L.fov, ap: L.ap }; };
/* (old) a slow orbit around Kenan (the window + the clock stay in frame) */
const orbit = (t) => { const k = smooth(c.tl0, c.faceCut, t), O = v3(...Z.orbit.pivot), a = lerp(Z.orbit.a0, Z.orbit.a1, k), R = lerp(Z.orbit.r0, Z.orbit.r1, k);
  return { pos: v3(O.x + Math.sin(a) * R, lerp(Z.orbit.y0, Z.orbit.y1, k), O.z + Math.cos(a) * R), tgt: v3(...Z.orbit.tgt), fov: Z.orbit.fov, ap: Z.orbit.ap }; };
function shot(t) {
  let S, t0 = 0;
  if (t < c.pull) { S = S_.close; }
  else if (t < c.cupCut) { S = mixS(S_.close, S_.wide, ease3(clamp((t - c.pull) / Z.moves.pull))); t0 = c.pull; }
  else if (t < c.crane) { S = S_.cup; t0 = c.cupCut; }
  else if (t < c.faceCut) { S = lapseCam(t); t0 = c.crane; }
  else if (t < c.turn - 0.02) { S = S_.face; t0 = c.faceCut; }
  else { S = S_.present; t0 = c.turn; }
  const tau = Math.max(0, t - t0), push = t >= c.faceCut && t < c.turn ? Math.min(0.12, 0.06 * tau) : Math.min(0.04, 0.015 * tau);
  const side = v3(0.006 * Math.sin(t * 0.9), 0.004 * Math.sin(t * 1.15 + 0.7), 0);
  return { pos: S.pos.clone().lerp(S.tgt, push).add(side), tgt: S.tgt.clone(), fov: S.fov, ap: S.ap };
}

/* ================= one frame ================= */
const _UP0 = new THREE.Vector3(0, 1, 0);
let _hPrev = null;
function renderAt(tIn) {
  const t = clamp(tIn, 0, DUR - 1 / 60);
  const hh = hoursAt(t), hp = hoursAt(Math.max(0, t - 1 / 30));
  drawClock(hh, hp);
  /* in the time-lapse the days run with short nights (a linear day: the sun reads), before it the real December evening */
  const h24 = ((hh % 24) + 24) % 24, uLin = ((hh - 4.6) / 24 % 1 + 1) % 1, kL = t < c.turn - 0.02 ? smooth(c.race0, c.race0 + 0.6, t) : 0;
  setDay(kL > 0 ? lerp(Z.dayU(h24), uLin, kL) : Z.dayU(h24));
  const Y = poseSeason(t);
  /* the season's light colour over the room (the window light, the sun, the sky light) */
  winLight.color.multiply(Y.S.tint); sunL.color.multiply(Y.S.tint); hemi.color.multiply(Y.S.tint);
  sunL.intensity *= 1 + 0.6 * Y.S.green;
  tree.G.visible = false;
  /* his phone on the trolley: dark; it lights up with the ping */
  const on = t >= c.ping && t < c.turn ? 1 - 0.4 * smooth(c.ping + 0.4, c.ping + 1.2, t) : 0;
  scrMat.color.setScalar(0.08 + 0.92 * on); phL.intensity = 0.25 * on;
  const bz = t >= c.ping && t < c.ping + 0.35 ? 1 - (t - c.ping) / 0.35 : 0;
  PH.position.x = PHP.x + 0.0015 * bz * Math.sin(t * 160); PH.position.z = PHP.z + 0.0012 * bz * Math.cos(t * 140);
  /* the espresso: steam rises, thins out and stops ("ohladi") */
  const st = 1 - smooth(c.steamOff, c.steamOff + Z.moves.steamFade, t);
  poseKenan(t, Y.p); poseClient(t);
  SHOP.visible = true;
  const S = window.__camOverride ? Object.assign({ ap: 0.0006, fov: 40 }, window.__camOverride, { pos: v3(...window.__camOverride.pos), tgt: v3(...window.__camOverride.tgt) }) : shot(t);
  camera.position.copy(S.pos); camera.fov = S.fov; camera.up.copy(_UP0); camera.lookAt(S.tgt);
  camera.rotation.z += 0.003 * Math.sin(t * 0.8); camera.position.y += 0.002 * Math.sin(t * 1.2); camera.updateProjectionMatrix();
  steam.forEach((sp, i) => { const p = (t * 0.45 + i / steam.length) % 1; sp.position.set(0.008 * Math.sin(t * 1.7 + i * 2.1) + (i - 1.5) * 0.006, 0.07 + 0.09 + p * 0.07, 0.006 * Math.cos(t * 1.3 + i)); sp.quaternion.copy(camera.quaternion); sp.rotateZ(0.25 * Math.sin(t * 1.2 + i * 1.9)); const sx = 0.8 + 0.5 * p; sp.scale.set(sx * (i % 2 ? -1 : 1), 0.7 + 0.5 * p, 1); sp.material.opacity = 0.7 * st * Math.sin(Math.PI * p) * (t >= c.turn ? 0 : 1); sp.visible = sp.material.opacity > 0.003; });
  bokeh.uniforms.focus.value = camera.position.distanceTo(S.tgt); bokeh.uniforms.aperture.value = S.ap; bokeh.uniforms.maxblur.value = 0.012;
  /* the AO pass draws sprites (steam, snow, petals) as dark squares: off on the cup close-up */
  gtao.enabled = !(t >= c.cupCut && t < c.crane + 0.2);
  grade.uniforms.uTime.value = Math.floor(t * 30);
  composer.render();
}
/* QA: where things land on screen */
const _p = new THREE.Vector3();
const onScr = (obj, x, y, z) => { obj.updateWorldMatrix(true, false); _p.set(x, y, z).applyMatrix4(obj.matrixWorld).project(camera); return { x: Math.round((_p.x * 0.5 + 0.5) * W), y: Math.round((-_p.y * 0.5 + 0.5) * H) }; };
window.__shop = { info: () => ({ khead: onScr(HP, 0, 0.12, 0), clock: onScr(CLKG, 0, 0, 0), cup: onScr(CUP, 0, 0.05, 0), win: onScr(win.G, 0, 0, 0) }) };
/* warm-up: compile every shader program once at load (the first cup / year / present frames each cost seconds on D3D11 otherwise) */
[c.cupCut + 0.1, c.tl0 + 1, c.turn + 0.5, 0].forEach((t) => renderAt(t));
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
document.fonts.ready.then(() => { renderAt(window.__hfThreeTime || 0); if (window.__worldReady) window.__worldReady(); });
