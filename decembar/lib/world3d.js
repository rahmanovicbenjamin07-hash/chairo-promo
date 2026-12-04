/* lib/world3d.js — the December world in real 3D (Three.js, like setup-cinematic): renderAt(t) poses everything from the clock and
   renders into #gl (1080×1920) behind the DOM overlays (counters, banners, lines, the CSS phone, the end card).
     LIVING (x 0)    a green velvet sofa with HIM sitting on it, the Christmas tree (twinkling lights, shiny ornaments, star), gifts,
                     a floor lamp casting shadows, a coffee table with a steaming mug, flickering candles, mandarins and his phone
                     (it buzzes + lights up on a message), a rug, garland lights, a snowy window with curtains
     DINING (x 30)   a long festive table: cloth + runner, plates, glasses, a roast, candles, a pine centrepiece, chairs; his phone at
                     the near plate lights up
     BEDROOM (x 60)  midnight: moonlight through the window, him asleep, the nightstand clock 00:13, the phone lighting the dark room
   Shots (from timing.js cues): hook + pain living → dining → bedroom → [black] → living bokeh (behind the steps) → living payoff.
   Everything is a pure function of t (seeded randomness only); hf-seek drives it. */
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
scene.background = new THREE.Color(0x08060a);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.12;
const camera = new THREE.PerspectiveCamera(46, W / H, 0.02, 60);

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
  planks: canvasTex(1024, 1024, (g, w, h) => {
    const r = rng(5);
    for (let i = 0; i < 8; i++) {
      const s = 70 + r() * 25; g.fillStyle = `rgb(${s + 40},${s + 10},${s - 20})`; g.fillRect(0, i * 128, w, 128);
      for (let k = 0; k < 50; k++) { g.strokeStyle = `rgba(40,15,0,${0.05 + r() * 0.1})`; g.lineWidth = 1 + r() * 2; const y = i * 128 + r() * 128; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + r() * 8 - 4, w * 0.7, y + r() * 8 - 4, w, y); g.stroke(); }
      g.fillStyle = "rgba(20,8,0,.6)"; g.fillRect(0, i * 128, w, 3); g.fillRect(((i * 0.37) % 1) * w, i * 128, 3, 128);
    }
  }, { repeat: [4, 4] }),
  wallpaper: canvasTex(512, 512, (g, w, h) => {
    noiseFill(g, w, h, 21, "#5a2622", 0.05, 20000, 2);
    for (let x = 0; x < w; x += 64) { g.fillStyle = "rgba(255,210,160,.05)"; g.fillRect(x, 0, 26, h); }
    g.strokeStyle = "rgba(255,200,140,.08)"; g.lineWidth = 2;
    for (let y = 32; y < h; y += 64) for (let x = 32; x < w; x += 64) { g.beginPath(); g.moveTo(x, y - 14); g.quadraticCurveTo(x + 10, y, x, y + 14); g.quadraticCurveTo(x - 10, y, x, y - 14); g.stroke(); }
  }, { repeat: [6, 3] }),
  greenWall: canvasTex(512, 512, (g, w, h) => { noiseFill(g, w, h, 31, "#1c3a2e", 0.06, 20000, 2); for (let y = 0; y < h; y += 48) { g.fillStyle = "rgba(255,255,255,.03)"; g.fillRect(0, y, w, 2); } }, { repeat: [5, 3] }),
  navyWall: canvasTex(512, 512, (g, w, h) => noiseFill(g, w, h, 41, "#141c34", 0.05, 20000, 2), { repeat: [5, 3] }),
  rug: canvasTex(1024, 1024, (g, w, h) => {
    noiseFill(g, w, h, 51, "#6a1e1c", 0.08, 50000, 2);
    for (let i = 0; i < 7; i++) { g.strokeStyle = i % 2 ? "rgba(233,178,58,.55)" : "rgba(242,232,210,.35)"; g.lineWidth = 12; g.beginPath(); g.arc(w / 2, h / 2, 120 + i * 52, 0, Math.PI * 2); g.stroke(); }
  }),
  knit: canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#e8dcc8"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(150,120,90,.35)"; g.lineWidth = 3; for (let y = 0; y < h; y += 16) for (let x = 0; x < w; x += 16) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8, y + 12); g.lineTo(x + 16, y); g.stroke(); } }, { repeat: [3, 3] }),
  sweater: canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#8a2c28"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(0,0,0,.18)"; g.lineWidth = 2; for (let x = 0; x < w; x += 10) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } }, { repeat: [3, 3] }),
  denim: canvasTex(256, 256, (g, w, h) => { noiseFill(g, w, h, 61, "#26344f", 0.12, 8000, 1); g.strokeStyle = "rgba(255,255,255,.05)"; for (let i = -h; i < w; i += 5) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke(); } }, { repeat: [2, 2] }),
  cloth: canvasTex(512, 512, (g, w, h) => { noiseFill(g, w, h, 71, "#efe6d4", 0.04, 20000, 1); }),
  night: canvasTex(512, 640, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, "#050b22"); sky.addColorStop(0.7, "#1b2a55"); sky.addColorStop(1, "#33406e"); g.fillStyle = sky; g.fillRect(0, 0, w, h);
    const r = rng(81); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${0.4 + r() * 0.5})`; g.fillRect(r() * w, r() * h * 0.6, 2, 2); }
    for (let i = 0; i < 9; i++) { const x = i * 64 - 10, hh = 120 + r() * 160; g.fillStyle = "#0b1226"; g.fillRect(x, h - hh - 80, 58, hh + 80); for (let k = 0; k < 10; k++) if (r() > 0.4) { g.fillStyle = "rgba(255,200,120,.85)"; g.fillRect(x + 8 + (k % 3) * 16, h - hh - 60 + Math.floor(k / 3) * 30, 8, 12); } }
    g.fillStyle = "#e9eef8"; g.beginPath(); g.moveTo(0, h - 70); for (let x = 0; x <= w; x += 32) g.lineTo(x, h - 70 - 14 * Math.sin(x * 0.02)); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  }),
  moon: canvasTex(512, 640, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, "#03081a"); sky.addColorStop(1, "#16234a"); g.fillStyle = sky; g.fillRect(0, 0, w, h);
    const gl = g.createRadialGradient(330, 170, 30, 330, 170, 220); gl.addColorStop(0, "rgba(200,215,255,.45)"); gl.addColorStop(1, "rgba(200,215,255,0)"); g.fillStyle = gl; g.fillRect(0, 0, w, h);
    g.fillStyle = "#f4f1e4"; g.beginPath(); g.arc(330, 170, 52, 0, 7); g.fill();
    const r = rng(91); for (let i = 0; i < 50; i++) { g.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.6})`; g.fillRect(r() * w, r() * h * 0.7, 2, 2); }
  }),
  dot: canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }),
  flame: canvasTex(64, 128, (g, w, h) => { const gr = g.createRadialGradient(32, 88, 2, 32, 80, 50); gr.addColorStop(0, "rgba(255,250,220,1)"); gr.addColorStop(0.35, "rgba(255,190,80,.95)"); gr.addColorStop(1, "rgba(255,120,20,0)"); g.fillStyle = gr; g.beginPath(); g.moveTo(32, 4); g.bezierCurveTo(58, 60, 54, 120, 32, 122); g.bezierCurveTo(10, 120, 6, 60, 32, 4); g.fill(); }),
  clock: canvasTex(256, 128, (g, w, h) => { g.fillStyle = "#0a0b10"; g.fillRect(0, 0, w, h); g.fillStyle = "#ff4a3e"; g.font = "700 84px Inter, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("00:13", w / 2, h / 2 + 4); }),
};
const screenTex = (time, who, msg) => canvasTex(256, 520, (g, w, h) => {
  const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#1b2b4a"); bg.addColorStop(1, "#0a0f1c"); g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.fillStyle = "#ffffff"; g.textAlign = "center"; g.font = "700 64px Inter, sans-serif"; g.fillText(time, w / 2, 120);
  g.fillStyle = "rgba(240,244,247,.95)"; g.beginPath(); g.roundRect(14, 170, w - 28, 78, 16); g.fill();
  g.fillStyle = "#F0502E"; g.beginPath(); g.roundRect(26, 184, 46, 46, 11); g.fill();
  g.textAlign = "left"; g.fillStyle = "#14181c"; g.font = "700 22px Inter, sans-serif"; g.fillText(who, 84, 204); g.font = "500 18px Inter, sans-serif"; g.fillText(msg, 84, 232);
});

/* ================= materials ================= */
const M = {
  floor: new THREE.MeshStandardMaterial({ map: T.planks, roughness: 0.5 }),
  wall: new THREE.MeshStandardMaterial({ map: T.wallpaper, roughness: 0.95 }),
  greenWall: new THREE.MeshStandardMaterial({ map: T.greenWall, roughness: 0.95 }),
  navyWall: new THREE.MeshStandardMaterial({ map: T.navyWall, roughness: 0.95 }),
  walnut: new THREE.MeshPhysicalMaterial({ map: T.walnut, roughness: 0.5, clearcoat: 0.15, clearcoatRoughness: 0.45 }),
  velvet: new THREE.MeshPhysicalMaterial({ color: 0x1f6a48, roughness: 0.85, sheen: 1, sheenColor: new THREE.Color(0x7fd0a0), sheenRoughness: 0.45 }),
  velvetRed: new THREE.MeshPhysicalMaterial({ color: 0xb0201c, roughness: 0.85, sheen: 1, sheenColor: new THREE.Color(0xff8a70), sheenRoughness: 0.5, side: THREE.DoubleSide }),
  cream: new THREE.MeshPhysicalMaterial({ color: 0xe9dfcc, roughness: 0.9, sheen: 0.6, sheenColor: new THREE.Color(0xffffff) }),
  knit: new THREE.MeshStandardMaterial({ map: T.knit, roughness: 1, side: THREE.DoubleSide }),
  rug: new THREE.MeshStandardMaterial({ map: T.rug, roughness: 1 }),
  ceramic: new THREE.MeshPhysicalMaterial({ color: 0xf6f1e8, roughness: 0.25, clearcoat: 0.6 }),
  ceramicRed: new THREE.MeshPhysicalMaterial({ color: 0xb8322c, roughness: 0.3, clearcoat: 0.6 }),
  tea: new THREE.MeshPhysicalMaterial({ color: 0x6a2f10, roughness: 0.08, clearcoat: 1 }),
  wax: new THREE.MeshPhysicalMaterial({ color: 0xf3e9d2, roughness: 0.55, transmission: 0.2, thickness: 0.05 }),
  orange: new THREE.MeshPhysicalMaterial({ color: 0xf0821e, roughness: 0.55, clearcoat: 0.3 }),
  metalDark: new THREE.MeshStandardMaterial({ color: 0x1a1a1e, roughness: 0.35, metalness: 0.8 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xc9a15a, roughness: 0.3, metalness: 0.9 }),
  phone: new THREE.MeshPhysicalMaterial({ color: 0x1b1b1f, roughness: 0.25, metalness: 0.6, clearcoat: 1 }),
  needle: new THREE.MeshStandardMaterial({ color: 0x1e5a3a, roughness: 0.8, flatShading: true }),
  needle2: new THREE.MeshStandardMaterial({ color: 0x174a30, roughness: 0.8, flatShading: true }),
  trunk: new THREE.MeshStandardMaterial({ color: 0x3a2416, roughness: 0.9 }),
  skin: new THREE.MeshPhysicalMaterial({ color: 0xc99a80, roughness: 0.55, sheen: 0.3, sheenColor: new THREE.Color(0xffd0b8) }),
  hair: new THREE.MeshStandardMaterial({ color: 0x2b1d14, roughness: 0.7 }),
  beard: new THREE.MeshStandardMaterial({ color: 0x3a2a1e, roughness: 0.9 }),
  eye: new THREE.MeshPhysicalMaterial({ color: 0x1a120c, roughness: 0.1, clearcoat: 1 }),
  sweater: new THREE.MeshStandardMaterial({ map: T.sweater, roughness: 0.95 }),
  denim: new THREE.MeshStandardMaterial({ map: T.denim, roughness: 0.9 }),
  sneaker: new THREE.MeshStandardMaterial({ color: 0xeeeeea, roughness: 0.6 }),
  cloth: new THREE.MeshStandardMaterial({ map: T.cloth, color: 0xcfc3ae, roughness: 0.95, side: THREE.DoubleSide }),
  runner: new THREE.MeshStandardMaterial({ color: 0x9e2622, roughness: 0.85 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, transmission: 1, thickness: 0.02, ior: 1.45, transparent: true, opacity: 0.5 }),
  wine: new THREE.MeshPhysicalMaterial({ color: 0x5a0a14, roughness: 0.1, transmission: 0.3 }),
  roast: new THREE.MeshPhysicalMaterial({ color: 0x8a4a1c, roughness: 0.35, clearcoat: 0.8 }),
  bread: new THREE.MeshStandardMaterial({ color: 0xc8904a, roughness: 0.8 }),
  pea: new THREE.MeshStandardMaterial({ color: 0x4a9a3a, roughness: 0.6 }),
  duvet: new THREE.MeshPhysicalMaterial({ color: 0x3e4e80, roughness: 0.95, sheen: 0.5, sheenColor: new THREE.Color(0x9fb0e0), side: THREE.DoubleSide }),
  pillow: new THREE.MeshPhysicalMaterial({ color: 0xc9d2e8, roughness: 0.9, sheen: 0.5, sheenColor: new THREE.Color(0xffffff) }),
  darkWood: new THREE.MeshStandardMaterial({ color: 0x2a1c14, roughness: 0.6 }),
  frame: new THREE.MeshStandardMaterial({ color: 0xede5d6, roughness: 0.6 }),
};
const glow = (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
function mesh(geo, mat, x = 0, y = 0, z = 0, parent = scene, shadow = true) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m; }
const rbox = (w, h, d, r = 0.03, seg = 4) => new RoundedBoxGeometry(w, h, d, seg, r);
function wavyPlane(w, h, amp, waves, segX = 40) { const g = new THREE.PlaneGeometry(w, h, segX, 1); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, amp * Math.sin((p.getX(i) / w + 0.5) * Math.PI * 2 * waves)); g.computeVertexNormals(); return g; }
const sprite = (map, color, size, parent, x, y, z, additive = true) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, color, transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: false })); s.scale.set(size, size, size); s.position.set(x, y, z); parent.add(s); return s; };

/* ================= reusable pieces ================= */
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
  // ornaments
  const OC = [0xd6403a, 0xe9b23a, 0x3d7fd9, 0xc0392b, 0xf2efe6, 0x8e3fb8];
  for (let i = 0; i < 36; i++) {
    const v = 0.08 + 0.82 * r(), y = 0.35 + v * (h - 0.6), rad = lerp(0.85, 0.2, v) * h / 2.3 * 0.86, a = r() * Math.PI * 2;
    const om = new THREE.MeshPhysicalMaterial({ color: OC[i % OC.length], roughness: 0.15, metalness: 0.5, clearcoat: 1 });
    mesh(new THREE.SphereGeometry(0.035 + r() * 0.02, 20, 14), om, Math.cos(a) * rad, y, Math.sin(a) * rad, G);
  }
  // lights: an instanced garland (twinkled per frame)
  const N = 190, LC = [0xffe6a8, 0xff5a4e, 0x5ad1ff, 0xffd24a, 0x7dff8a, 0xff8ad8];
  const inst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.012, 8, 6), new THREE.MeshBasicMaterial({ toneMapped: false }), N);
  const base = [], m4 = new THREE.Matrix4();
  for (let i = 0; i < N; i++) {
    const u = i / N, y = 0.35 + u * (h - 0.55), rad = lerp(0.85, 0.16, u) * h / 2.3 * 0.95, a = u * Math.PI * 2 * 7 + r() * 0.3;
    m4.makeTranslation(Math.cos(a) * rad, y, Math.sin(a) * rad); inst.setMatrixAt(i, m4);
    base.push({ col: new THREE.Color(LC[i % LC.length]), ph: r() * 6.28 });
  }
  inst.setColorAt(0, new THREE.Color()); G.add(inst);
  // the star
  const shape = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 0.045 : 0.11; const px = Math.cos(a) * rr, py = -Math.sin(a) * rr; i ? shape.lineTo(px, py) : shape.moveTo(px, py); }
  const star = mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.025, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 }), glow(0xffd24a), 0, h + 0.05, 0, G, false);
  const starGlow = sprite(T.dot, 0xffcf70, 0.32, G, 0, h + 0.06, 0.02);
  const light = new THREE.PointLight(0xffb86a, 2.2, 4.5, 2); light.position.set(0, h * 0.55, 0.4); G.add(light);
  return { G, inst, base, star, starGlow, light };
}
function makeCandle(parent, x, y, z, h, rad = 0.022) {
  mesh(new THREE.CylinderGeometry(rad, rad, h, 20), M.wax, x, y + h / 2, z, parent);
  const fl = sprite(T.flame, 0xffffff, 0.05, parent, x, y + h + 0.025, z);
  fl.scale.set(0.028, 0.06, 1);
  const halo = sprite(T.dot, 0xff9a40, 0.06, parent, x, y + h + 0.03, z);
  const L = new THREE.PointLight(0xff9a4a, 0.1, 1.0, 2); L.position.set(x, y + h + 0.06, z); parent.add(L);
  return { fl, halo, L, h, y, x, z };
}
function makePhone(parent, x, y, z, ry, tex) {
  const P = new THREE.Group(); P.position.set(x, y, z); P.rotation.y = ry; parent.add(P);
  mesh(rbox(0.075, 0.008, 0.155, 0.004), M.phone, 0, 0.004, 0, P);
  const scrMat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, color: new THREE.Color(0, 0, 0) });
  const scr = mesh(new THREE.PlaneGeometry(0.068, 0.146), scrMat, 0, 0.0085, 0, P, false); scr.rotation.x = -Math.PI / 2;
  const L = new THREE.PointLight(0xbfd8ff, 0, 1.6, 2); L.position.set(0, 0.08, 0); P.add(L);
  return { P, scrMat, L, x, y, z };
}
function makeGarland(parent, x0, x1, y, z, n, seed) {
  const r = rng(seed), inst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.018, 8, 6), new THREE.MeshBasicMaterial({ toneMapped: false }), n), m4 = new THREE.Matrix4(), base = [];
  for (let i = 0; i < n; i++) { const u = i / (n - 1), seg = (u * 4) % 1; m4.makeTranslation(lerp(x0, x1, u), y - 0.14 * Math.sin(Math.PI * seg), z); inst.setMatrixAt(i, m4); base.push({ col: new THREE.Color(0xffd89a), ph: r() * 6.28 }); }
  inst.setColorAt(0, new THREE.Color()); parent.add(inst);
  return { inst, base };
}
function makeWindow(parent, x, y, z, w, h, tex, ry = 0) {
  const G = new THREE.Group(); G.position.set(x, y, z); G.rotation.y = ry; parent.add(G);
  mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, color: new THREE.Color(0.8, 0.8, 0.85) }), 0, 0, 0, G, false);
  [[0, h / 2, w + 0.1, 0.06], [0, -h / 2, w + 0.1, 0.06], [-w / 2, 0, 0.06, h], [w / 2, 0, 0.06, h], [0, 0, 0.04, h], [0, 0.05, w, 0.04]].forEach(([px, py, lw, lh]) => mesh(new THREE.BoxGeometry(lw, lh, 0.06), M.frame, px, py, 0.03, G));
  mesh(new THREE.BoxGeometry(w + 0.2, 0.04, 0.16), M.frame, 0, -h / 2 - 0.02, 0.08, G);
  // snow falling in front of the view (inside the frame)
  const r = rng(Math.round(x * 13 + y * 7)), flakes = [];
  const fm = new THREE.SpriteMaterial({ map: T.dot, color: 0xffffff, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.85 });
  for (let i = 0; i < 70; i++) { const s = new THREE.Sprite(fm); const sz = 0.012 + r() * 0.02; s.scale.set(sz, sz, sz); s.position.set((r() - 0.5) * w * 0.95, (r() - 0.5) * h, 0.01); s.userData = { y0: s.position.y, sp: 0.12 + r() * 0.2, ph: r() * 6 }; G.add(s); flakes.push(s); }
  return { G, flakes, w, h };
}
const tickTwinkle = (gar, t, speed = 2.6, floor = 0.35) => { const col = new THREE.Color(); gar.base.forEach((b, i) => { col.copy(b.col).multiplyScalar(1.25 * (floor + (1 - floor) * (0.5 + 0.5 * Math.sin(t * speed + b.ph)))); gar.inst.setColorAt(i, col); }); gar.inst.instanceColor.needsUpdate = true; };
const tickSnow = (win, t) => win.flakes.forEach((s) => { const d = s.userData, hh = win.h; s.position.y = ((d.y0 - t * d.sp + hh / 2) % hh + hh) % hh - hh / 2; s.position.x += 0; });

/* ================= HIM (stylized, sculpted from primitives) ================= */
function capsuleBetween(a, b, r, mat, parent) {
  const d = new THREE.Vector3().subVectors(b, a), len = d.length();
  const m = mesh(new THREE.CapsuleGeometry(r, Math.max(0.001, len), 8, 16), mat, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, parent);
  m.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); return m;
}
function makeHead(parent, asleep) {
  const HD = new THREE.Group(); parent.add(HD);
  const skull = mesh(new THREE.SphereGeometry(0.105, 40, 32), M.skin, 0, 0.11, 0, HD); skull.scale.set(0.92, 1.08, 1.0);
  const jaw = mesh(new THREE.SphereGeometry(0.085, 32, 24), M.skin, 0, 0.055, 0.02, HD); jaw.scale.set(0.95, 0.8, 0.95);
  const beard = mesh(new THREE.SphereGeometry(0.089, 32, 24, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), M.beard, 0, 0.06, 0.02, HD); beard.scale.set(0.96, 0.85, 0.98);
  const hair = mesh(new THREE.SphereGeometry(0.111, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.42), M.hair, 0, 0.125, -0.006, HD); hair.scale.set(0.95, 1.08, 1.04);
  mesh(new THREE.SphereGeometry(0.06, 20, 16), M.hair, 0, 0.19, 0.03, HD).scale.set(1.3, 0.55, 1.0);
  [-1, 1].forEach((s) => { const ear = mesh(new THREE.SphereGeometry(0.022, 16, 12), M.skin, s * 0.098, 0.1, -0.005, HD); ear.scale.set(0.45, 1, 0.8); });
  const nose = mesh(new THREE.SphereGeometry(0.02, 16, 12), M.skin, 0, 0.098, 0.103, HD); nose.scale.set(0.8, 1.1, 1.0);
  const eyes = [];
  if (!asleep) [-1, 1].forEach((s) => { eyes.push(mesh(new THREE.SphereGeometry(0.011, 12, 10), M.eye, s * 0.034, 0.122, 0.094, HD, false)); mesh(rbox(0.032, 0.008, 0.01, 0.003), M.hair, s * 0.036, 0.145, 0.096, HD, false).rotation.z = s * -0.12; });
  else [-1, 1].forEach((s) => mesh(rbox(0.026, 0.004, 0.006, 0.002), M.hair, s * 0.034, 0.12, 0.098, HD, false));
  return { HD, eyes };
}
function makeHand(parent, side) {
  // origin = wrist; +z = toward the fingertips; +y = the back of the hand. The fingers curl (rotation x) around a knuckle pivot.
  const Hd = new THREE.Group(); parent.add(Hd);
  const palm = mesh(rbox(0.07, 0.028, 0.08, 0.012), M.skin, 0, 0, 0.045, Hd);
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
function setLimb(m, a, b, len0) { const d = new THREE.Vector3().subVectors(b, a), len = d.length(); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); m.scale.set(1, len / len0, 1); }
function orientHand(H, wr, dirZ, upY, curl, thumb) {
  const z = dirZ.clone().normalize(), x = new THREE.Vector3().crossVectors(upY, z).normalize(), y = new THREE.Vector3().crossVectors(z, x).normalize();
  H.Hd.position.copy(wr); H.Hd.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
  H.fingers.forEach((f) => { f.K.rotation.x = curl; f.K2.rotation.x = curl * 0.9; });
  H.TH.rotation.set(thumb * 0.6, -0.5 * H.side, 0);
}
function makeMan(parent) {
  const MAN = new THREE.Group(); parent.add(MAN);
  [-1, 1].forEach((s) => {
    const hip = v3(s * 0.1, 0.66, -1.48), knee = v3(s * 0.12, 0.64, -1.03), ank = v3(s * 0.13, 0.13, -0.97);
    capsuleBetween(hip, knee, 0.078, M.denim, MAN); capsuleBetween(knee, ank, 0.064, M.denim, MAN);
    mesh(rbox(0.11, 0.085, 0.27, 0.035), M.sneaker, ank.x, 0.045, ank.z + 0.06, MAN);
  });
  mesh(rbox(0.38, 0.2, 0.34, 0.08), M.denim, 0, 0.67, -1.52, MAN);
  const TOR = new THREE.Group(); TOR.position.set(0, 0.7, -1.56); MAN.add(TOR);
  const body = mesh(new THREE.CapsuleGeometry(0.165, 0.3, 10, 24), M.sweater, 0, 0.27, 0, TOR); body.scale.set(1.12, 1, 0.78);
  mesh(new THREE.TorusGeometry(0.06, 0.018, 10, 24), M.sweater, 0, 0.53, 0.01, TOR).rotation.x = Math.PI / 2;
  mesh(new THREE.CylinderGeometry(0.048, 0.052, 0.09, 20), M.skin, 0, 0.56, 0.01, TOR);
  const HP = new THREE.Group(); HP.position.set(0, 0.6, 0.01); TOR.add(HP);
  const head = makeHead(HP, false);
  // arms: upper arm + forearm (re-posed every frame), sleeves end in cuffs, real hands
  const L0 = 0.2, arms = [-1, 1].map((s) => ({ s, up: mesh(new THREE.CapsuleGeometry(0.056, L0, 8, 16), M.sweater, 0, 0, 0, TOR), fo: mesh(new THREE.CapsuleGeometry(0.048, L0, 8, 16), M.sweater, 0, 0, 0, TOR), hand: makeHand(TOR, s) }));
  // his phone, in his hands (screen: the message)
  const PH = new THREE.Group(); TOR.add(PH);
  mesh(rbox(0.075, 0.155, 0.009, 0.006), M.phone, 0, 0, 0, PH);
  const scrMat = new THREE.MeshBasicMaterial({ map: screenTex("21:47", "Mirza", "Imaš li termin 31.?"), toneMapped: false, color: new THREE.Color(0, 0, 0) });
  mesh(new THREE.PlaneGeometry(0.068, 0.146), scrMat, 0, 0, -0.0052, PH, false).rotation.y = Math.PI;   // the screen faces -z (toward him)
  return { MAN, TOR, body, HP, head, arms, L0, PH, scrMat };
}
// the arm poses (TOR space). lap: the phone held loosely on his lap · up: raised, looking at it · rest: hands on his thighs, no phone
const POSE = {
  lap: { ph: v3(0, 0.08, 0.34), phRot: 1.15, grip: 1 },
  up: { ph: v3(0, 0.3, 0.3), phRot: 0.35, grip: 1 },
  rest: { ph: v3(0, 0.05, 0.34), phRot: 1.15, grip: 0 },
};
function poseMan(man, a, b, k) {
  const ph = a.ph.clone().lerp(b.ph, k), phRot = lerp(a.phRot, b.phRot, k), grip = lerp(a.grip, b.grip, k);
  man.PH.position.copy(ph); man.PH.rotation.set(phRot, 0, 0);
  const phUp = v3(0, Math.cos(phRot), Math.sin(phRot)), phN = v3(0, Math.sin(phRot), -Math.cos(phRot));   // the phone's long axis + its screen normal (toward him)
  man.arms.forEach((A) => {
    const sh = v3(A.s * 0.2, 0.46, 0.0);
    // holding: the wrist sits beside the phone's lower half, the hand wraps its edge; resting: the hand lies on the thigh
    const hold = ph.clone().add(v3(A.s * 0.058, 0, 0)).addScaledVector(phUp, -0.045).addScaledVector(phN, -0.018);
    const rest = v3(A.s * 0.14, -0.035, 0.29);
    const wr = rest.clone().lerp(hold, grip);
    const el = sh.clone().lerp(wr, 0.5).add(v3(A.s * 0.09, -0.12, -0.06));
    setLimb(A.up, sh, el, man.L0); setLimb(A.fo, el, wr, man.L0);
    const dirHold = v3(-A.s * 0.75, 0, 0).addScaledVector(phUp, 0.65), dirRest = v3(0, -0.4, 1);
    const upHold = phN.clone().multiplyScalar(-1), upRest = v3(0, 1, 0);
    orientHand(A.hand, wr, dirRest.clone().lerp(dirHold, grip), upRest.clone().lerp(upHold, grip).normalize(), lerp(0.25, 1.25, grip), grip);
  });
}

/* ================= LIVING ROOM (x 0) ================= */
const LIV = new THREE.Group(); scene.add(LIV);
mesh(new THREE.PlaneGeometry(12, 12), M.floor, 0, 0, 0, LIV, false).rotation.x = -Math.PI / 2;
mesh(new THREE.PlaneGeometry(10, 3.2), M.wall, 0, 1.6, -3, LIV, false);
mesh(new THREE.PlaneGeometry(8, 3.2), M.wall, -3.2, 1.6, 0, LIV, false).rotation.y = Math.PI / 2;
mesh(new THREE.PlaneGeometry(8, 3.2), M.wall, 3.2, 1.6, 0, LIV, false).rotation.y = -Math.PI / 2;
mesh(new THREE.BoxGeometry(10, 0.12, 0.03), M.frame, 0, 0.06, -2.985, LIV, false);
const rug = mesh(new THREE.CircleGeometry(1.5, 64), M.rug, 0.15, 0.004, -0.55, LIV, false); rug.rotation.x = -Math.PI / 2; rug.scale.set(1.3, 1, 1);
const livWin = makeWindow(LIV, 1.55, 1.6, -2.97, 1.2, 1.4, T.night);
const winLight = new THREE.RectAreaLight(0x7f95ff, 2.2, 1.2, 1.4); winLight.position.set(1.55, 1.6, -2.9); winLight.lookAt(1.2, 0.8, 0); LIV.add(winLight);
[-1, 1].forEach((s) => { const cur = mesh(wavyPlane(0.5, 2.3, 0.04, 5), M.velvetRed, 1.55 + s * 0.78, 1.45, -2.9, LIV); });
mesh(new THREE.CylinderGeometry(0.018, 0.018, 2.4, 12), M.brass, 1.55, 2.6, -2.88, LIV).rotation.z = Math.PI / 2;
const livGar = makeGarland(LIV, -3, 3, 2.75, -2.95, 64, 3);
const tree = makeTree(LIV, -2.0, -2.2, 2.25, 7);
[[-1.65, -1.75, 0.34, 0.26, 0.3, 0xd6403a, 0xe9b23a], [-2.25, -1.6, 0.42, 0.2, 0.32, 0x2e5fb8, 0xf2efe6], [-1.9, -1.45, 0.26, 0.32, 0.24, 0x2f8f6a, 0xd6403a]].forEach(([x, z, w, h, d, c1, c2], i) => {
  const G = new THREE.Group(); G.position.set(x, h / 2, z); G.rotation.y = i * 0.5; LIV.add(G);
  mesh(rbox(w, h, d, 0.01), new THREE.MeshStandardMaterial({ color: c1, roughness: 0.5 }), 0, 0, 0, G);
  const rib = new THREE.MeshStandardMaterial({ color: c2, roughness: 0.35, metalness: 0.3 });
  mesh(new THREE.BoxGeometry(w + 0.004, h + 0.004, 0.04), rib, 0, 0, 0, G); mesh(new THREE.BoxGeometry(0.04, h + 0.004, d + 0.004), rib, 0, 0, 0, G);
  mesh(new THREE.TorusGeometry(0.04, 0.012, 8, 20), rib, 0.03, h / 2 + 0.02, 0, G).rotation.y = 0.7;
});
// the floor lamp (right, behind the sofa) — the key light, with shadows
mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.03, 24), M.metalDark, 1.75, 0.015, -1.9, LIV);
mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.55, 12), M.brass, 1.75, 0.8, -1.9, LIV);
mesh(new THREE.CylinderGeometry(0.17, 0.25, 0.3, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xf2d9a0, emissive: 0xffb860, emissiveIntensity: 0.55, side: THREE.DoubleSide, roughness: 0.8 }), 1.75, 1.62, -1.9, LIV, false);
const lamp = new THREE.SpotLight(0xffb36b, 26, 7, 1.1, 0.75, 2); lamp.position.set(1.75, 1.55, -1.85); lamp.target.position.set(0.4, 0, -0.9); LIV.add(lamp, lamp.target);
lamp.castShadow = true; lamp.shadow.mapSize.set(2048, 2048); lamp.shadow.bias = -0.0005; lamp.shadow.radius = 4;
const lampUp = new THREE.PointLight(0xffb36b, 1.6, 3.5, 2); lampUp.position.set(1.75, 1.85, -1.9); LIV.add(lampUp);
LIV.add(new THREE.HemisphereLight(0x6a5a8a, 0x2a1408, 0.45));
// the sofa
const SOFA = new THREE.Group(); SOFA.position.set(0.15, 0, 0); LIV.add(SOFA);
mesh(rbox(2.3, 0.3, 0.95, 0.06), M.velvet, 0, 0.27, -1.55, SOFA);
mesh(rbox(2.3, 0.7, 0.24, 0.08), M.velvet, 0, 0.62, -2.0, SOFA);
[-1, 1].forEach((s) => { mesh(rbox(0.24, 0.62, 0.98, 0.09), M.velvet, s * 1.22, 0.4, -1.55, SOFA); mesh(rbox(1.05, 0.16, 0.82, 0.07), M.velvet, s * 0.54, 0.5, -1.5, SOFA); mesh(rbox(1.02, 0.5, 0.2, 0.09), M.velvet, s * 0.54, 0.84, -1.85, SOFA).rotation.x = -0.12; });
[[-1.1, -1.0], [1.1, -1.0], [-1.1, -2.05], [1.1, -2.05]].forEach(([x, z]) => mesh(new THREE.CylinderGeometry(0.03, 0.02, 0.12, 12), M.brass, x, 0.06, z, SOFA));
const pil1 = mesh(rbox(0.42, 0.4, 0.14, 0.07), M.velvetRed, 0.9, 0.78, -1.72, SOFA); pil1.rotation.set(-0.2, -0.25, 0.1);
const pil2 = mesh(rbox(0.38, 0.36, 0.13, 0.07), M.cream, 0.48, 0.76, -1.75, SOFA); pil2.rotation.set(-0.2, 0.15, -0.08);
const throwB = mesh(wavyPlane(0.6, 0.9, 0.025, 4), M.knit, 1.2, 0.62, -1.4, SOFA); throwB.rotation.set(-Math.PI / 2 + 0.3, 0, Math.PI / 2);
// HIM on the left seat
const man = makeMan(SOFA); man.MAN.position.set(-0.52, 0, 0);
// the coffee table and everything ON it (tops at y = 0.45)
const TOP = 0.45;
mesh(rbox(1.3, 0.06, 0.66, 0.02), M.walnut, 0.25, TOP - 0.03, -0.3, LIV);
[[-0.33, -0.55], [0.83, -0.55], [-0.33, -0.05], [0.83, -0.05]].forEach(([x, z]) => mesh(new THREE.CylinderGeometry(0.025, 0.02, TOP - 0.06, 12), M.walnut, x, (TOP - 0.06) / 2, z, LIV));
const MUG = new THREE.Group(); MUG.position.set(0.62, TOP, -0.38); LIV.add(MUG);
mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.1, 32), M.ceramic, 0, 0.05, 0, MUG);
mesh(new THREE.CylinderGeometry(0.0455, 0.0455, 0.025, 32, 1, true), M.ceramicRed, 0, 0.055, 0, MUG);
mesh(new THREE.CircleGeometry(0.04, 32), M.tea, 0, 0.092, 0, MUG, false).rotation.x = -Math.PI / 2;
mesh(new THREE.TorusGeometry(0.03, 0.009, 12, 24, Math.PI * 1.2), M.ceramic, 0.048, 0.05, 0, MUG).rotation.z = -Math.PI * 0.6;
const steam = []; for (let i = 0; i < 6; i++) steam.push(sprite(T.dot, 0xffffff, 0.05, MUG, 0, 0.12, 0, false));
const candles = [makeCandle(LIV, -0.12, TOP, -0.48, 0.15), makeCandle(LIV, -0.02, TOP, -0.44, 0.1)];
{ // a shallow bowl standing ON the table (a lathe: foot, wall, rim), the mandarins resting inside it
  const BX = 0.25, BZ = -0.2, prof = [[0, 0], [0.045, 0], [0.05, 0.006], [0.09, 0.04], [0.112, 0.075], [0.115, 0.08], [0.108, 0.08], [0.084, 0.045], [0.04, 0.014], [0, 0.012]].map(([x, y]) => new THREE.Vector2(x, y));
  mesh(new THREE.LatheGeometry(prof, 48), M.ceramic, BX, TOP, BZ, LIV);
  [[-0.035, 0.0, 0.05], [0.035, 0.012, 0.05], [0.0, -0.038, 0.05], [0.004, 0.03, 0.05], [0.0, 0.0, 0.098]].forEach(([dx, dz, y]) => { const o = mesh(new THREE.SphereGeometry(0.034, 24, 16), M.orange, BX + dx, TOP + y, BZ + dz, LIV); o.scale.y = 0.88; });
}
const livPhone = makePhone(LIV, -0.06, TOP, -0.18, 0.5, screenTex("21:47", "Mirza", "Imaš li termin 31.?")); livPhone.L.intensity = 0;

/* ================= DINING (x 30) ================= */
const DIN = new THREE.Group(); DIN.position.set(30, 0, 0); scene.add(DIN);
mesh(new THREE.PlaneGeometry(12, 12), M.floor, 0, 0, 0, DIN, false).rotation.x = -Math.PI / 2;
mesh(new THREE.PlaneGeometry(10, 3.2), M.greenWall, 0, 1.6, -3.6, DIN, false);
mesh(new THREE.PlaneGeometry(9, 3.2), M.greenWall, -2.2, 1.6, -0.5, DIN, false).rotation.y = Math.PI / 2;
mesh(new THREE.PlaneGeometry(9, 3.2), M.greenWall, 2.2, 1.6, -0.5, DIN, false).rotation.y = -Math.PI / 2;
const dinWin = makeWindow(DIN, 1.0, 1.65, -3.57, 0.9, 1.2, T.night);
mesh(new THREE.BoxGeometry(0.9, 0.7, 0.04), M.brass, -0.9, 1.7, -3.57, DIN); mesh(new THREE.PlaneGeometry(0.8, 0.6), new THREE.MeshStandardMaterial({ color: 0x3a5a4a, roughness: 0.8 }), -0.9, 1.7, -3.545, DIN, false);
const dinGar = makeGarland(DIN, -2.2, 2.2, 2.6, -3.55, 44, 13);
DIN.add(new THREE.HemisphereLight(0x5a6a7a, 0x1a0f08, 0.35));
const chand = new THREE.SpotLight(0xffc07a, 5, 6, 0.85, 0.8, 2); chand.position.set(0, 2.5, -1.3); chand.target.position.set(0, 0.7, -1.3); DIN.add(chand, chand.target);
chand.castShadow = true; chand.shadow.mapSize.set(2048, 2048); chand.shadow.bias = -0.0005; chand.shadow.radius = 4;
// the table: top, cloth with drapes, runner
const TY = 0.76;
mesh(rbox(1.0, 0.05, 2.7, 0.015), M.walnut, 0, TY - 0.025, -1.4, DIN);
mesh(new THREE.BoxGeometry(1.1, 0.006, 2.8), M.cloth, 0, TY + 0.003, -1.4, DIN);
[-1, 1].forEach((s) => { const d = mesh(wavyPlane(2.8, 0.25, 0.012, 12), M.cloth, s * 0.55, TY - 0.12, -1.4, DIN); d.rotation.y = Math.PI / 2; });
mesh(new THREE.BoxGeometry(0.3, 0.004, 2.82), M.runner, 0, TY + 0.008, -1.4, DIN);
[[-0.42, -0.2], [0.42, -0.2], [-0.42, -2.6], [0.42, -2.6]].forEach(([x, z]) => mesh(new THREE.CylinderGeometry(0.03, 0.03, TY - 0.03, 12), M.walnut, x, (TY - 0.03) / 2, z, DIN));
// chairs
[-1, 1].forEach((s) => [-0.6, -1.4, -2.2].forEach((z) => { const C = new THREE.Group(); C.position.set(s * 0.72, 0, z); C.rotation.y = s * Math.PI / 2; DIN.add(C); mesh(rbox(0.42, 0.05, 0.42, 0.015), M.darkWood, 0, 0.46, 0, C); mesh(rbox(0.42, 0.55, 0.04, 0.015), M.darkWood, 0, 0.75, -0.2, C); [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]].forEach(([x, zz]) => mesh(new THREE.BoxGeometry(0.035, 0.46, 0.035), M.darkWood, x, 0.23, zz, C)); }));
// place settings
[-1, 1].forEach((s) => [-0.55, -1.4, -2.25].forEach((z, k) => {
  const x = s * 0.3;
  mesh(new THREE.CylinderGeometry(0.13, 0.12, 0.012, 40), M.ceramic, x, TY + 0.012, z, DIN);
  mesh(new THREE.SphereGeometry(0.045, 20, 12), M.roast, x - 0.02, TY + 0.025, z, DIN).scale.set(1.2, 0.4, 0.8);
  [0, 1, 2].forEach((i) => mesh(new THREE.SphereGeometry(0.012, 10, 8), M.pea, x + 0.045 + i * 0.012, TY + 0.022, z + 0.03 - i * 0.008, DIN));
  mesh(new THREE.BoxGeometry(0.012, 0.004, 0.17), M.brass, x - s * 0.17, TY + 0.012, z, DIN);
  mesh(new THREE.BoxGeometry(0.012, 0.004, 0.17), M.brass, x + s * 0.17, TY + 0.012, z, DIN);
  const gl = new THREE.LatheGeometry([v3(0, 0, 0), v3(0.035, 0, 0), v3(0.035, 0.005, 0), v3(0.005, 0.012, 0), v3(0.005, 0.1, 0), v3(0.035, 0.13, 0), v3(0.04, 0.2, 0)].map((p) => new THREE.Vector2(p.x, p.y)), 24);
  mesh(gl, M.glass, x + s * 0.12, TY + 0.006, z - 0.14, DIN, false);
  const wine = mesh(new THREE.CylinderGeometry(0.034, 0.012, 0.045, 20), M.wine, x + s * 0.12, TY + 0.13, z - 0.14, DIN, false);
}));
// the centre: platter + roast, bread, pine garland with ornaments, three candles
mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.015, 48), M.ceramic, 0, TY + 0.015, -1.4, DIN).scale.set(1, 1, 1.4);
const roast = mesh(new THREE.SphereGeometry(0.13, 32, 20), M.roast, 0, TY + 0.07, -1.4, DIN); roast.scale.set(1, 0.6, 1.35);
mesh(new THREE.SphereGeometry(0.06, 20, 14), M.bread, 0.12, TY + 0.04, -0.95, DIN).scale.set(1.3, 0.6, 0.8);
{ const r = rng(33), pts = []; for (let i = 0; i <= 24; i++) pts.push(v3(0.045 * Math.sin(i * 1.3), TY + 0.03, -0.42 - i * 0.083));
  const rope = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.034, 14, false), pp = rope.attributes.position;
  for (let i = 0; i < pp.count; i++) { const k = 1 + 0.18 * Math.sin(i * 0.9) * Math.sin(i * 0.37); pp.setY(i, TY + 0.03 + (pp.getY(i) - TY - 0.03) * k); }
  rope.computeVertexNormals();
  mesh(rope, new THREE.MeshPhysicalMaterial({ color: 0x1e5a3a, roughness: 0.75, sheen: 1, sheenColor: new THREE.Color(0x5fbf80), sheenRoughness: 0.6 }), 0, 0, 0, DIN);
  const berry = new THREE.MeshPhysicalMaterial({ color: 0xc0201a, roughness: 0.2, clearcoat: 1 });
  for (let i = 0; i < 30; i++) { const p = pts[Math.floor(r() * 24)]; mesh(new THREE.SphereGeometry(0.01, 10, 8), berry, p.x + (r() - 0.5) * 0.06, TY + 0.06 + r() * 0.01, p.z + (r() - 0.5) * 0.06, DIN, false); } }
for (let i = 0; i < 8; i++) mesh(new THREE.SphereGeometry(0.025, 16, 12), new THREE.MeshPhysicalMaterial({ color: [0xd6403a, 0xe9b23a][i % 2], roughness: 0.15, metalness: 0.5, clearcoat: 1 }), (i % 2 ? 0.05 : -0.05), TY + 0.03, -0.5 - i * 0.28, DIN);
const dinCandles = [makeCandle(DIN, -0.06, TY, -1.0, 0.2, 0.02), makeCandle(DIN, 0.06, TY, -1.8, 0.24, 0.02), makeCandle(DIN, -0.04, TY, -2.3, 0.18, 0.02)];
const dinPhone = makePhone(DIN, 0.33, TY + 0.003, -0.3, -0.35, screenTex("19:58", "Adnan", "Može sutra?"));

/* ================= BEDROOM (x 60) ================= */
const BED = new THREE.Group(); BED.position.set(60, 0, 0); scene.add(BED);
mesh(new THREE.PlaneGeometry(12, 12), new THREE.MeshStandardMaterial({ color: 0x1a1410, roughness: 0.8 }), 0, 0, 0, BED, false).rotation.x = -Math.PI / 2;
mesh(new THREE.PlaneGeometry(10, 3.2), M.navyWall, 0, 1.6, -2.4, BED, false);
mesh(new THREE.PlaneGeometry(8, 3.2), M.navyWall, -2.4, 1.6, 0, BED, false).rotation.y = Math.PI / 2;
mesh(new THREE.PlaneGeometry(8, 3.2), M.navyWall, 2.4, 1.6, 0, BED, false).rotation.y = -Math.PI / 2;
const bedWin = makeWindow(BED, -2.37, 1.55, -0.9, 1.0, 1.3, T.moon, Math.PI / 2);
const moonL = new THREE.DirectionalLight(0x8ea4ff, 2.6); moonL.position.set(-5, 3.5, -0.6); moonL.target.position.set(0, 0.4, -1.0); BED.add(moonL, moonL.target);
moonL.castShadow = true; moonL.shadow.mapSize.set(2048, 2048); Object.assign(moonL.shadow.camera, { left: -3, right: 3, top: 3, bottom: -1, near: 0.5, far: 12 }); moonL.shadow.bias = -0.0005;
BED.add(new THREE.HemisphereLight(0x3a4a8a, 0x0a0c16, 0.6));
// the bed: headboard, frame, mattress, duvet over HIM, pillows, his head on the left pillow
mesh(rbox(1.7, 1.0, 0.1, 0.04), new THREE.MeshPhysicalMaterial({ color: 0x1c2440, roughness: 0.8, sheen: 0.6, sheenColor: new THREE.Color(0x5a6aa0) }), 0, 0.75, -2.3, BED);
mesh(rbox(1.7, 0.3, 2.1, 0.04), M.darkWood, 0, 0.18, -1.25, BED);
mesh(rbox(1.6, 0.2, 2.0, 0.08), new THREE.MeshStandardMaterial({ color: 0x2e3a64, roughness: 0.9 }), 0, 0.42, -1.25, BED);
[-0.38, 0.38].forEach((x) => mesh(rbox(0.62, 0.15, 0.36, 0.07), M.pillow, x, 0.58, -2.02, BED).rotation.x = -0.25);
{
  const g = new THREE.PlaneGeometry(1.7, 1.75, 40, 40), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); const body = Math.exp(-Math.pow((x - 0.38) / 0.28, 2)) * (y < 0.75 ? 1 : 0) * 0.16, edge = Math.max(0, Math.abs(x) - 0.75) * -1.6; p.setZ(i, body + edge + 0.02 * Math.sin(x * 9 + y * 4)); }
  g.computeVertexNormals();
  const duv = mesh(g, M.duvet, 0, 0.55, -1.05, BED); duv.rotation.x = -Math.PI / 2;
}
const sleeper = new THREE.Group(); sleeper.position.set(0.38, 0.66, -1.92); sleeper.rotation.set(-1.2, -0.35, 0); BED.add(sleeper);
makeHead(sleeper, true);
// the nightstand: the clock 00:13, the phone (face up) lighting the room
mesh(rbox(0.5, 0.5, 0.42, 0.02), new THREE.MeshStandardMaterial({ color: 0x1a2036, roughness: 0.6 }), 1.15, 0.25, -1.95, BED);
mesh(rbox(0.2, 0.09, 0.08, 0.015), new THREE.MeshStandardMaterial({ color: 0x0d0e14, roughness: 0.4 }), 1.08, 0.545, -2.05, BED);
mesh(new THREE.PlaneGeometry(0.17, 0.07), new THREE.MeshBasicMaterial({ map: T.clock, toneMapped: false }), 1.08, 0.545, -2.009, BED, false);
const clockL = new THREE.PointLight(0xff4a3e, 0.25, 1, 2); clockL.position.set(1.08, 0.58, -1.9); BED.add(clockL);
const bedPhone = makePhone(BED, 1.22, 0.5, -1.86, 0.25, screenTex("00:13", "Senad", "Halo??"));

/* ================= post ================= */
const composer = new EffectComposer(renderer);
composer.setPixelRatio(PR); composer.setSize(W, H);
composer.addPass(new RenderPass(scene, camera));
const bokeh = new BokehPass(scene, camera, { focus: 2.0, aperture: 0.003, maxblur: 0.012 });
composer.addPass(bokeh);
const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.22, 0.3, 0.96);
composer.addPass(bloom);
composer.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uVig: { value: 0.28 }, uGrain: { value: 0.025 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uVig, uGrain; varying vec2 vUv;
    void main(){ vec3 col = texture2D(tDiffuse, vUv).rgb; vec2 d = vUv - 0.5;
      col = mix(col, col * col * (3.0 - 2.0 * col), 0.18);
      float l = dot(col, vec3(0.299, 0.587, 0.114)); col = mix(vec3(l), col, 1.32); col = clamp(col, 0.0, 1.0);
      float v = smoothstep(0.95, 0.25, length(d * vec2(1.0, 0.7))); col *= mix(1.0 - uVig, 1.0, v);
      float n = fract(sin(dot(vUv * vec2(1080.0, 1920.0) + uTime * 91.7, vec2(12.9898, 78.233))) * 43758.5453); col += (n - 0.5) * uGrain;
      gl_FragColor = vec4(col, 1.0); }`,
});
composer.addPass(grade);

/* ================= shots (from the cues) ================= */
// living: the hook (blurred by CSS on top) → a slow dolly from the wide room to him + the phone on the table
function shot(t) {
  if (t < c.cutS2) {
    const u = easeIO((t - 0) / (c.cutS2 - 0)), look = smooth(c.b1 - 0.2, c.b1 + 0.5, t);
    return { set: "liv", pos: v3(lerp(1.15, 0.85, u), lerp(1.4, 1.12, u), lerp(2.9, 1.6, u)), tgt: v3(lerp(-0.1, -0.15, u), lerp(1.05, 0.98, u), lerp(-1.3, -1.0, u)), fov: 48, ap: lerp(0.0006, 0.0016, look), focus: v3(-0.37, 0.95, -1.25) };
  }
  if (t < c.cutS3) {
    const u = easeIO((t - c.cutS2) / (c.cutS3 - c.cutS2));
    return { set: "din", pos: v3(30 + lerp(0.15, 0.32, u), lerp(1.55, 1.18, u), lerp(1.25, 0.45, u)), tgt: v3(30 + lerp(0.0, 0.2, u), lerp(0.75, 0.74, u), lerp(-1.6, -0.6, u)), fov: 44, ap: 0.0016, focus: v3(30.33, TY, -0.3) };
  }
  if (t < c.m1) {
    const u = easeIO((t - c.cutS3) / (c.crack + 0.3 - c.cutS3));
    return { set: "bed", pos: v3(60 + lerp(1.3, 1.1, u), lerp(1.3, 1.15, u), lerp(0.7, 0.15, u)), tgt: v3(60 + lerp(0.55, 0.7, u), lerp(0.85, 0.8, u), lerp(-1.95, -2.0, u)), fov: 52, ap: 0.0005, focus: v3(60.8, 0.6, -1.95) };
  }
  if (t < c.pay) {
    const u = (t - c.m1) / (c.pay - c.m1);
    return { set: "liv", pos: v3(lerp(-1.25, -1.15, u), lerp(1.25, 1.3, u), lerp(-0.9, -1.0, u)), tgt: v3(-2.0, 1.2, -2.2), fov: 50, ap: 0.02, focus: v3(-1.4, 1.25, -1.2) };
  }
  const u = easeIO((t - c.pay) / (DUR - c.pay));
  return { set: "liv", pos: v3(lerp(1.4, 1.0, u), lerp(1.3, 1.2, u), lerp(2.4, 1.85, u)), tgt: v3(lerp(-0.3, -0.2, u), 0.75, -1.4), fov: 46, ap: 0.0009, focus: v3(-0.37, 1.1, -1.5) };
}
const flick = (t, k) => 1 + 0.12 * Math.sin(t * 13 + k) + 0.06 * Math.sin(t * 23 + k * 2) + 0.04 * Math.sin(t * 41 + k * 3);
// a phone on a surface: off, then lit + buzzing from its message on (the light stays on a while)
function phoneAt(ph, t, tMsg, base) {
  const on = smooth(tMsg - 0.02, tMsg + 0.05, t) * (1 - smooth(tMsg + 2.6, tMsg + 3.2, t)), u = t - tMsg, buzz = u > 0 && u < 0.45 ? 1 - u / 0.45 : 0;
  ph.scrMat.color.setScalar(0.75 * on); ph.L.intensity = (base || 0.3) * on;
  ph.P.position.x = ph.x + 0.004 * buzz * Math.sin(t * 160); ph.P.position.z = ph.z + 0.003 * buzz * Math.cos(t * 140);
}

/* ================= one frame ================= */
function renderAt(tIn) {
  const t = clamp(tIn, 0, DUR - 1 / 60);
  const S = shot(t);
  LIV.visible = S.set === "liv"; DIN.visible = S.set === "din"; BED.visible = S.set === "bed";
  // living
  tickTwinkle({ inst: tree.inst, base: tree.base }, t, 3.2, 0.3); tickTwinkle(livGar, t, 2.4, 0.4);
  tree.light.intensity = 2.0 + 0.4 * Math.sin(t * 3.2); tree.starGlow.material.opacity = 0.35 + 0.1 * Math.sin(t * 2.6);
  candles.forEach((cd, k) => { const f = flick(t, k); cd.fl.scale.set(0.022 * (2 - f), 0.048 * f, 1); cd.L.intensity = 0.1 * f; cd.halo.material.opacity = 0.1 * f; });
  steam.forEach((s, i) => { const p = (t * 0.3 + i / steam.length) % 1; s.position.set(0.012 * Math.sin(t * 1.4 + i * 2.1) * (0.3 + p), 0.11 + p * 0.22, 0.01 * Math.cos(t * 1.1 + i)); const sc = 0.03 + 0.09 * p; s.scale.set(sc, sc, sc); s.material.opacity = 0.14 * Math.sin(Math.PI * p); });
  tickSnow(livWin, t);
  
  livPhone.P.visible = t >= c.pay; livPhone.scrMat.color.setScalar(0); livPhone.P.rotation.z = Math.PI; livPhone.P.position.y = TOP + 0.009;
  // him: breathing; holds the phone on his lap, raises it + looks on the message; in the payoff: phone on the table, he settles back
  {
    const br = Math.sin(t * 1.7);
    man.body.scale.set(1.12 * (1 + 0.012 * br), 1 + 0.01 * br, 0.78 * (1 + 0.015 * br));
    const raise = smooth(c.b1 + 0.02, c.b1 + 0.45, t), pay = t >= c.pay, settle = smooth(c.pay + 0.2, c.pay + 1.4, t);
    if (!pay) {
      poseMan(man, POSE.lap, POSE.up, raise);
      man.PH.visible = true;
      const on = smooth(c.b1 - 0.02, c.b1 + 0.06, t), u = t - c.b1, buzz = u > 0 && u < 0.4 ? 1 - u / 0.4 : 0;
      man.scrMat.color.setScalar(0.8 * on); man.PH.position.x += 0.003 * buzz * Math.sin(t * 150);
      man.TOR.rotation.x = lerp(-0.14, -0.04, raise);
      man.HP.rotation.y = lerp(0.3, 0.0, raise) + 0.03 * Math.sin(t * 0.6);
      man.HP.rotation.x = lerp(0.05, 0.38, raise);
    } else {
      poseMan(man, POSE.rest, POSE.rest, 1);
      man.PH.visible = false;
      man.TOR.rotation.x = lerp(-0.1, -0.19, settle);
      man.HP.rotation.y = lerp(0.1, 0.22, settle) + 0.03 * Math.sin(t * 0.5);
      man.HP.rotation.x = lerp(0.05, -0.06, settle);
    }
    const blink = [2.2, 5.1, 9.0, 13.4, 17.8, 21.6, 24.9].some((b) => Math.abs(t - b) < 0.07) ? 0.1 : 1;
    man.head.eyes.forEach((e) => (e.scale.y = blink));
  }
  // dining + bedroom
  tickTwinkle(dinGar, t, 2.2, 0.4); tickSnow(dinWin, t);
  dinCandles.forEach((cd, k) => { const f = flick(t, k + 3); cd.fl.scale.set(0.022 * (2 - f), 0.05 * f, 1); cd.L.intensity = 0.1 * f; cd.halo.material.opacity = 0.1 * f; });
  phoneAt(dinPhone, t, c.b2, 0.0);
  tickSnow(bedWin, t);
  phoneAt(bedPhone, t, c.b3, 0.3);
  // camera + depth of field
  camera.position.copy(S.pos); camera.fov = S.fov; camera.updateProjectionMatrix(); camera.lookAt(S.tgt);
  camera.rotation.z += 0.003 * Math.sin(t * 0.8); camera.position.y += 0.002 * Math.sin(t * 1.2);
  bokeh.uniforms.focus.value = camera.position.distanceTo(S.focus); bokeh.uniforms.aperture.value = S.ap; bokeh.uniforms.maxblur.value = S.set === "liv" && t >= c.m1 && t < c.pay ? 0.03 : 0.012;
  bloom.strength = 0.22;
  grade.uniforms.uTime.value = Math.floor(t * 30);
  composer.render();
}

window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
document.fonts.ready.then(() => { renderAt(window.__hfThreeTime || 0); if (window.__worldReady) window.__worldReady(); });
