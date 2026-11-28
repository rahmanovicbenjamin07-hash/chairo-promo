/* Night Setup v2 — a cinematic of a three-monitor desk setup waking up at night.
   Everything is a pure function of time t: renderAt(t) poses the scene, camera, screens and grade, then renders.
   Seeded randomness only. Rendered at 1.5× and downsampled by the capture for clean edges. */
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

const W = 1920, H = 1080, DUR = 26, PR = 1.5;

/* ================= helpers ================= */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, p) => a + (b - a) * p;
const smooth = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const easeIO = (x) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x));
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
function rng(seed) { let s = seed | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const hue = (h, l = 0.5, s = 1) => new THREE.Color().setHSL(((h % 1) + 1) % 1, s, l);
function canvasTex(w, h, draw, opts = {}) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const ctx = c.getContext("2d"); draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = opts.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace; tex.anisotropy = 8;
  if (opts.repeat) { tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(opts.repeat[0], opts.repeat[1]); }
  return { tex, ctx, canvas: c };
}
function noiseFill(g, w, h, seed, base, amp, n = 40000, size = 2) {
  const r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { const v = (r() - 0.5) * amp; g.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`; g.fillRect(r() * w, r() * h, size, size); }
}

/* ================= renderer, scene, camera ================= */
const canvas = document.getElementById("gl");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: true });
renderer.setPixelRatio(PR);
renderer.setSize(W, H, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
RectAreaLightUniformsLib.init();

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x040509);
scene.fog = new THREE.FogExp2(0x070814, 0.085);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.08;
const camera = new THREE.PerspectiveCamera(35, W / H, 0.01, 40);

/* ================= textures ================= */
const woodDraw = (base, light, dark, seed) => (g, w, h) => {
  const r = rng(seed);
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 320; i++) {
    const y = r() * h, a = 0.03 + r() * 0.1, amp = 3 + r() * 16, f = 0.0015 + r() * 0.006;
    g.strokeStyle = r() > 0.45 ? `rgba(${dark},${a})` : `rgba(${light},${a * 0.8})`; g.lineWidth = 0.8 + r() * 3.2;
    g.beginPath(); for (let x = 0; x <= w; x += 12) g.lineTo(x, y + Math.sin(x * f + i) * amp + Math.sin(x * f * 3.1) * amp * 0.2); g.stroke();
  }
  for (let i = 0; i < 6; i++) { const x = r() * w, y = r() * h; for (let k = 0; k < 10; k++) { g.strokeStyle = `rgba(${dark},0.12)`; g.beginPath(); g.ellipse(x, y, 30 + k * 9, 6 + k * 2.5, 0, 0, Math.PI * 2); g.stroke(); } }
};
const walnut = canvasTex(2048, 512, woodDraw("#3b2418", "150,100,60", "18,8,4", 11));
const walnutBump = canvasTex(2048, 512, woodDraw("#808080", "200,200,200", "40,40,40", 11), { linear: true });
const oak = canvasTex(256, 1024, (g, w, h) => woodDraw("#6e4a2e", "190,140,90", "40,22,10", 3)(g, w, h));
const planks = canvasTex(1024, 1024, (g, w, h) => {
  const r = rng(5);
  for (let i = 0; i < 8; i++) {
    const s = 20 + r() * 12; g.fillStyle = `rgb(${s + 16},${s + 9},${s + 4})`; g.fillRect(0, i * 128, w, 128);
    for (let k = 0; k < 50; k++) { g.strokeStyle = `rgba(0,0,0,${0.04 + r() * 0.08})`; g.lineWidth = 1 + r() * 2; const y = i * 128 + r() * 128; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + r() * 8 - 4, w * 0.7, y + r() * 8 - 4, w, y); g.stroke(); }
    g.fillStyle = "rgba(0,0,0,.6)"; g.fillRect(0, i * 128, w, 3); g.fillRect(((i * 0.37) % 1) * w, i * 128, 3, 128);
  }
}, { repeat: [5, 5] });
const plaster = canvasTex(1024, 1024, (g, w, h) => noiseFill(g, w, h, 21, "#16171f", 0.06, 90000, 2), { repeat: [3, 2] });
const plasterBump = canvasTex(512, 512, (g, w, h) => noiseFill(g, w, h, 22, "#808080", 0.5, 30000, 2), { repeat: [6, 4], linear: true });
const fabricTex = canvasTex(1024, 512, (g, w, h) => {
  noiseFill(g, w, h, 41, "#121319", 0.05, 40000, 1);
  g.strokeStyle = "rgba(170,140,255,.55)"; g.lineWidth = 3; g.setLineDash([10, 7]); g.strokeRect(14, 14, w - 28, h - 28); g.setLineDash([]);
  g.fillStyle = "rgba(200,190,255,.18)"; g.font = "600 30px Inter"; g.fillText("NIGHT  SHIFT", w - 250, h - 40);
});
const rugTex = canvasTex(1024, 1024, (g, w, h) => {
  noiseFill(g, w, h, 51, "#1a1822", 0.08, 60000, 2);
  for (let i = 0; i < 9; i++) { g.strokeStyle = `rgba(${i % 2 ? "120,90,200" : "60,140,160"},.22)`; g.lineWidth = 10; g.beginPath(); g.arc(w / 2, h / 2, 90 + i * 45, 0, Math.PI * 2); g.stroke(); }
});
const city = canvasTex(1024, 768, (g, w, h) => {
  const r = rng(77);
  const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, "#05081a"); sky.addColorStop(0.6, "#191538"); sky.addColorStop(1, "#45264a");
  g.fillStyle = sky; g.fillRect(0, 0, w, h);
  g.fillStyle = "rgba(230,235,255,.9)"; g.beginPath(); g.arc(790, 140, 30, 0, Math.PI * 2); g.fill();
  const glow = g.createRadialGradient(790, 140, 26, 790, 140, 170); glow.addColorStop(0, "rgba(180,190,255,.35)"); glow.addColorStop(1, "rgba(180,190,255,0)"); g.fillStyle = glow; g.fillRect(600, 0, 400, 340);
  for (let layer = 0; layer < 3; layer++) {
    let x = -20;
    while (x < w) {
      const bw = 40 + r() * 90, bh = 120 + r() * (260 + layer * 120), y = h - bh + layer * 40;
      g.fillStyle = ["#0a0c18", "#0d0f1f", "#111326"][layer]; g.fillRect(x, y, bw, bh);
      for (let wy = y + 10; wy < h - 10; wy += 14) for (let wx = x + 6; wx < x + bw - 8; wx += 12) if (r() < 0.26 - layer * 0.05) {
        g.fillStyle = r() < 0.7 ? `rgba(255,${190 + r() * 50},${120 + r() * 60},${0.45 + r() * 0.5})` : `rgba(150,200,255,${0.45 + r() * 0.4})`; g.fillRect(wx, wy, 6, 8);
      }
      x += bw + r() * 10;
    }
  }
  for (let i = 0; i < 40; i++) { const x = r() * w, y = h - 40 - r() * 90, rad = 6 + r() * 14, c = r() < 0.5 ? "255,120,80" : "255,220,150"; const gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, `rgba(${c},.55)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
});
const softDot = canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
const dropTex = canvasTex(64, 64, (g) => { g.fillStyle = "rgba(200,215,255,.25)"; g.beginPath(); g.arc(32, 32, 26, 0, 7); g.fill(); g.strokeStyle = "rgba(230,240,255,.8)"; g.lineWidth = 4; g.beginPath(); g.arc(32, 32, 24, 3.6, 5.6); g.stroke(); g.fillStyle = "rgba(255,255,255,.9)"; g.beginPath(); g.arc(24, 22, 5, 0, 7); g.fill(); });
const shaftTex = canvasTex(256, 64, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, "rgba(255,255,255,.9)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, "rgba(0,0,0,1)"); v.addColorStop(0.3, "rgba(0,0,0,0)"); v.addColorStop(0.7, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,1)"); g.globalCompositeOperation = "destination-out"; g.fillStyle = v; g.fillRect(0, 0, w, h); });
const pcbTex = canvasTex(512, 512, (g, w, h) => {
  const r = rng(61); g.fillStyle = "#0c1110"; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(90,140,120,${0.12 + r() * 0.15})`; g.lineWidth = 1 + r() * 1.5; g.beginPath(); let x = r() * w, y = r() * h; g.moveTo(x, y); for (let k = 0; k < 4; k++) { if (r() < 0.5) x += (r() - 0.5) * 160; else y += (r() - 0.5) * 160; g.lineTo(x, y); } g.stroke(); }
  for (let i = 0; i < 90; i++) { g.fillStyle = r() < 0.6 ? "#1a1d22" : "#2a2d33"; g.fillRect(r() * w, r() * h, 6 + r() * 20, 4 + r() * 14); }
  g.strokeStyle = "rgba(200,200,210,.25)"; g.lineWidth = 2; [340, 380, 420, 460].forEach((x) => g.strokeRect(x, 60, 26, 300));
  g.fillStyle = "rgba(220,220,230,.35)"; g.font = "600 18px Inter"; g.fillText("NS-X870 · NIGHT SHIFT", 40, 480);
});
const meshTex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#16171b"; g.fillRect(0, 0, w, h); g.fillStyle = "#050506"; for (let y = 4; y < h; y += 12) for (let x = (y / 12) % 2 ? 4 : 10; x < w; x += 12) { g.beginPath(); g.arc(x, y, 3.6, 0, 7); g.fill(); } }, { repeat: [3, 6] });
const ventTex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#17181c"; g.fillRect(0, 0, w, h); g.fillStyle = "#0a0a0c"; for (let y = 20; y < h - 20; y += 14) g.fillRect(40, y, w - 80, 6); });

/* ================= materials ================= */
const M = {
  wall: new THREE.MeshStandardMaterial({ map: plaster.tex, bumpMap: plasterBump.tex, bumpScale: 0.6, roughness: 0.95 }),
  floor: new THREE.MeshStandardMaterial({ map: planks.tex, roughness: 0.42 }),
  desk: new THREE.MeshPhysicalMaterial({ map: walnut.tex, bumpMap: walnutBump.tex, bumpScale: 0.35, roughness: 0.45, clearcoat: 0.65, clearcoatRoughness: 0.22 }),
  oak: new THREE.MeshStandardMaterial({ map: oak.tex, roughness: 0.6 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x141519, roughness: 0.36, metalness: 0.85 }),
  alu: new THREE.MeshStandardMaterial({ color: 0x2c2e35, roughness: 0.28, metalness: 0.92 }),
  aluLight: new THREE.MeshStandardMaterial({ color: 0x8e9099, roughness: 0.3, metalness: 0.95 }),
  plastic: new THREE.MeshStandardMaterial({ color: 0x101115, roughness: 0.55, metalness: 0.1 }),
  rubber: new THREE.MeshStandardMaterial({ color: 0x0b0b0d, roughness: 0.9 }),
  fabric: new THREE.MeshStandardMaterial({ map: fabricTex.tex, roughness: 1.0 }),
  leather: new THREE.MeshStandardMaterial({ color: 0x121216, roughness: 0.42, metalness: 0.05 }),
  accent: new THREE.MeshStandardMaterial({ color: 0x5b3fd6, roughness: 0.6 }),
  pcb: new THREE.MeshStandardMaterial({ map: pcbTex.tex, roughness: 0.55, metalness: 0.3 }),
  mesh: new THREE.MeshStandardMaterial({ map: meshTex.tex, roughness: 0.7, metalness: 0.4 }),
  vent: new THREE.MeshStandardMaterial({ map: ventTex.tex, roughness: 0.6, metalness: 0.5 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0x0d1016, roughness: 0.03, metalness: 0.0, transparent: true, opacity: 0.16, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 3 }),
  screenGlass: new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: 0.06, metalness: 0.0, transparent: true, opacity: 0.12, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 2, depthWrite: false }),
  ceramic: new THREE.MeshPhysicalMaterial({ color: 0xb9b2a6, roughness: 0.38, clearcoat: 0.5 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x2f5a32, roughness: 0.55, side: THREE.DoubleSide }),
  pot: new THREE.MeshStandardMaterial({ color: 0x2b2b2e, roughness: 0.8 }),
  felt: new THREE.MeshStandardMaterial({ color: 0x14151c, roughness: 1 }),
  rug: new THREE.MeshStandardMaterial({ map: rugTex.tex, roughness: 1 }),
  tube: new THREE.MeshStandardMaterial({ color: 0x0d0d10, roughness: 0.5 }),
  sleeve: new THREE.MeshStandardMaterial({ color: 0xd9d9de, roughness: 0.6 }),
  coil: new THREE.MeshStandardMaterial({ color: 0x6a4fe0, roughness: 0.45 }),
};
const glowMat = (c = 0x000000) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
function mesh(geo, mat, x = 0, y = 0, z = 0, parent = scene, shadow = true) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m;
}
const tube = (pts, r, mat, parent, segs = 60) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => v3(x, y, z))), segs, r, 10, false), mat, 0, 0, 0, parent);

/* ================= room ================= */
const DESK_Y = 0.75;
const floor = mesh(new THREE.PlaneGeometry(14, 14), M.floor, 0, 0, 0, scene, false); floor.rotation.x = -Math.PI / 2;
mesh(new THREE.PlaneGeometry(10, 5), M.wall, 0, 2.5, -0.78, scene, false);
mesh(new THREE.PlaneGeometry(10, 5), M.wall, -1.95, 2.5, 2, scene, false).rotation.y = Math.PI / 2;
mesh(new THREE.PlaneGeometry(10, 5), M.wall, 2.5, 2.5, 2, scene, false).rotation.y = -Math.PI / 2;
mesh(new THREE.BoxGeometry(10, 0.08, 0.02), M.felt, 0, 0.04, -0.77, scene, false);
const rug = mesh(new THREE.CircleGeometry(1.15, 64), M.rug, 0.35, 0.004, 1.0, scene, false); rug.rotation.x = -Math.PI / 2;
const cityMat = new THREE.MeshBasicMaterial({ map: city.tex, toneMapped: false, color: new THREE.Color(0.55, 0.55, 0.62) });
mesh(new THREE.PlaneGeometry(1.5, 1.15), cityMat, -1.945, 1.65, 0.25, scene, false).rotation.y = Math.PI / 2;
[[0, 0.6, 1.62, 0.06], [0, -0.6, 1.62, 0.06], [0.79, 0, 0.06, 1.26], [-0.79, 0, 0.06, 1.26], [0, 0, 0.035, 1.2], [0, 0.02, 1.5, 0.03]].forEach(([dz, dy, lz, ly]) => mesh(new THREE.BoxGeometry(0.07, ly, lz), M.steel, -1.92, 1.65 + dy, 0.25 + dz));
mesh(new THREE.BoxGeometry(0.16, 0.03, 1.7), M.oak, -1.88, 1.03, 0.25);
const rainGroup = new THREE.Group(); scene.add(rainGroup);
{
  const r = rng(9), mat = new THREE.MeshBasicMaterial({ color: 0xaabaff, transparent: true, opacity: 0.22, toneMapped: false, depthWrite: false });
  for (let i = 0; i < 90; i++) { const d = mesh(new THREE.PlaneGeometry(0.0028, 0.04 + r() * 0.09), mat, -1.912, 1.1 + r() * 1.1, -0.48 + r() * 1.46, rainGroup, false); d.rotation.y = Math.PI / 2; d.userData = { y0: d.position.y, sp: 0.35 + r() * 0.9 }; }
  const dm = new THREE.MeshBasicMaterial({ map: dropTex.tex, transparent: true, toneMapped: false, depthWrite: false, color: 0x8090c0 });
  for (let i = 0; i < 220; i++) { const s = 0.004 + r() * 0.01, d = mesh(new THREE.PlaneGeometry(s, s * (1 + r() * 0.4)), dm, -1.913, 1.1 + r() * 1.1, -0.48 + r() * 1.46, scene, false); d.rotation.y = Math.PI / 2; }
}
const shafts = [];
{
  const sm = () => new THREE.MeshBasicMaterial({ map: shaftTex.tex, color: 0x6f86ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false });
  [[1.75, 0.95, 0.0, -0.3], [1.55, 0.55, 0.45, -0.38], [1.9, 0.7, -0.25, -0.26]].forEach(([len, wid, dz, tilt], i) => {
    const s = mesh(new THREE.PlaneGeometry(len, wid), sm(), -1.92 + len / 2 * Math.cos(tilt), 1.65 + len / 2 * Math.sin(tilt), 0.25 + dz, scene, false);
    s.rotation.set(0, i === 1 ? 0.25 : 0.1, tilt); shafts.push(s);
  });
}
const moon = new THREE.DirectionalLight(0x8ea4ff, 2.8);
moon.position.set(-4, 3.2, 1.2); moon.target.position.set(0.2, 0.75, 0); scene.add(moon, moon.target);
moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048); Object.assign(moon.shadow.camera, { left: -2.4, right: 2.4, top: 2.2, bottom: -1, near: 0.5, far: 10 }); moon.shadow.bias = -0.0004; moon.shadow.normalBias = 0.02;
const winLight = new THREE.RectAreaLight(0x7f95ff, 7, 1.5, 1.15); winLight.position.set(-1.9, 1.65, 0.25); winLight.lookAt(0, 0.75, 0.25); scene.add(winLight);
const hemi = new THREE.HemisphereLight(0x3a3f6e, 0x0a0806, 0.55); scene.add(hemi);

/* ================= slat wall, hex panels, shelf ================= */
mesh(new THREE.BoxGeometry(2.3, 1.5, 0.01), M.felt, 0, 1.62, -0.772, scene, false);
for (let i = 0; i < 38; i++) mesh(new THREE.BoxGeometry(0.032, 1.48, 0.022), M.oak, -1.11 + i * 0.06, 1.62, -0.758, scene, false);
const slatLed = mesh(new THREE.BoxGeometry(2.3, 0.01, 0.02), glowMat(), 0, 2.385, -0.74, scene, false);
const slatLight = new THREE.RectAreaLight(0xffb27a, 0, 2.3, 0.08); slatLight.position.set(0, 2.38, -0.71); slatLight.lookAt(0, 0.8, -0.78); scene.add(slatLight);
const hexes = [];
[[1.45, 1.75], [1.71, 1.9], [1.71, 1.6], [1.97, 1.75], [1.97, 2.05], [2.23, 1.9]].forEach(([x, y], i) => {
  const glow = mesh(new THREE.CylinderGeometry(0.152, 0.152, 0.004, 6), glowMat(), x, y, -0.772, scene, false); glow.rotation.x = Math.PI / 2; glow.rotation.y = Math.PI / 6;
  const p = mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.03, 6), M.felt, x, y, -0.75); p.rotation.x = Math.PI / 2; p.rotation.y = Math.PI / 6;
  hexes.push({ glow, i });
});
const SHELF = new THREE.Group(); SHELF.position.set(-1.45, 1.78, -0.66); scene.add(SHELF);
mesh(new THREE.BoxGeometry(0.72, 0.028, 0.2), M.oak, 0, 0, 0, SHELF);
const shelfLed = mesh(new THREE.BoxGeometry(0.68, 0.006, 0.01), glowMat(), 0, -0.017, 0.08, SHELF, false);
const shelfLight = new THREE.RectAreaLight(0xffc48a, 0, 0.68, 0.03); shelfLight.position.set(-1.45, 1.76, -0.58); shelfLight.lookAt(-1.45, 1.0, -0.62); scene.add(shelfLight);
{
  const r = rng(17), cols = [0x3c2a6b, 0x7a2f3a, 0x2c4d5c, 0xb8a07a, 0x1e2433, 0x5b3fd6, 0x8a8f98];
  let x = -0.33;
  for (let i = 0; i < 7; i++) { const w = 0.02 + r() * 0.025, h = 0.16 + r() * 0.08; const b = mesh(new THREE.BoxGeometry(w, h, 0.13), new THREE.MeshStandardMaterial({ color: cols[i], roughness: 0.7 }), x + w / 2, 0.014 + h / 2, 0, SHELF); if (i === 6) { b.rotation.z = -0.32; b.position.x += 0.03; b.position.y -= 0.01; } x += w + 0.003; }
  mesh(new RoundedBoxGeometry(0.11, 0.15, 0.1, 3, 0.01), M.plastic, 0.12, 0.089, 0, SHELF);
  mesh(new THREE.CircleGeometry(0.036, 32), M.mesh, 0.12, 0.07, 0.0505, SHELF, false);
  mesh(new THREE.CircleGeometry(0.016, 24), M.mesh, 0.12, 0.13, 0.0505, SHELF, false);
  mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.06, 24), M.ceramic, 0.27, 0.044, 0, SHELF);
  for (let i = 0; i < 7; i++) { const s = mesh(new THREE.SphereGeometry(0.018, 12, 8), M.leaf, 0.27 + Math.cos(i) * 0.015, 0.085 + (i % 3) * 0.008, Math.sin(i) * 0.015, SHELF); s.scale.set(0.7, 1.3, 0.7); }
}

/* ================= desk ================= */
mesh(new RoundedBoxGeometry(2.6, 0.045, 0.82, 4, 0.014), M.desk, 0, DESK_Y - 0.0225, 0);
[[-1.2, -0.32], [1.2, -0.32], [-1.2, 0.32], [1.2, 0.32]].forEach(([x, z]) => { mesh(new THREE.BoxGeometry(0.06, DESK_Y - 0.045, 0.06), M.steel, x, (DESK_Y - 0.045) / 2, z); mesh(new THREE.BoxGeometry(0.08, 0.012, 0.14), M.steel, x, 0.006, z); });
mesh(new THREE.BoxGeometry(2.45, 0.05, 0.05), M.steel, 0, 0.18, -0.32);
mesh(new THREE.BoxGeometry(1.6, 0.06, 0.12), M.steel, 0, DESK_Y - 0.09, -0.28);
mesh(new RoundedBoxGeometry(1.1, 0.004, 0.44, 2, 0.002), M.fabric, 0.06, DESK_Y + 0.002, 0.16, scene, false);
const ledStrip = mesh(new THREE.BoxGeometry(2.4, 0.008, 0.012), glowMat(), 0, DESK_Y - 0.05, -0.405, scene, false);
const ledLight = new THREE.RectAreaLight(0x8a5cff, 0, 2.4, 0.25); ledLight.position.set(0, DESK_Y - 0.02, -0.5); ledLight.lookAt(0, DESK_Y + 0.4, -0.78); scene.add(ledLight);
const ledLight2 = new THREE.RectAreaLight(0x8a5cff, 0, 2.4, 0.25); ledLight2.position.set(0, DESK_Y - 0.06, -0.45); ledLight2.lookAt(0, 0.1, -0.78); scene.add(ledLight2);

/* ================= monitors ================= */
const SCR_W = 0.6, SCR_H = 0.3375, SCR_PX = [1600, 900];
function monitor(x, y, z, ry, id) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; scene.add(g);
  mesh(new RoundedBoxGeometry(SCR_W + 0.012, SCR_H + 0.026, 0.02, 2, 0.004), M.steel, 0, -0.002, -0.012, g);
  mesh(new RoundedBoxGeometry(SCR_W - 0.02, SCR_H - 0.02, 0.03, 3, 0.012), M.alu, 0, 0, -0.03, g);
  const back = mesh(new THREE.PlaneGeometry(0.26, 0.16), M.vent, 0, 0.02, -0.0455, g, false); back.rotation.y = Math.PI;
  mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.001, 16), new THREE.MeshBasicMaterial({ color: 0x777777 }), 0, -SCR_H / 2 - 0.006, -0.001, g, false).rotation.x = Math.PI / 2;
  mesh(new RoundedBoxGeometry(0.055, y - DESK_Y, 0.022, 2, 0.006), M.aluLight, 0, -(y - DESK_Y) / 2 - 0.02, -0.075, g);
  mesh(new RoundedBoxGeometry(0.26, 0.012, 0.18, 3, 0.005), M.aluLight, 0, -(y - DESK_Y) + 0.006, -0.04, g);
  tube([[0, -0.05, -0.09], [0.02, -0.2, -0.1], [0.01, -(y - DESK_Y) + 0.02, -0.12]], 0.004, M.tube, g, 20);
  const sc = canvasTex(SCR_PX[0], SCR_PX[1], () => {});
  const mat = new THREE.MeshBasicMaterial({ map: sc.tex, toneMapped: false, color: 0x000000 });
  const screen = mesh(new THREE.PlaneGeometry(SCR_W, SCR_H), mat, 0, 0, -0.0015, g, false);
  mesh(new THREE.PlaneGeometry(SCR_W, SCR_H), M.screenGlass, 0, 0, -0.001, g, false);
  g.updateMatrixWorld(true);
  const light = new THREE.RectAreaLight(0xbfd0ff, 0, SCR_W, SCR_H);
  light.position.copy(v3(0, 0, 0.012).applyMatrix4(g.matrixWorld)); light.lookAt(v3(0, 0, 1).applyMatrix4(g.matrixWorld)); scene.add(light);
  return { g, screen, mat, sc, light, id };
}
const MONY = DESK_Y + 0.37;
const mons = [monitor(-0.64, MONY, -0.1, 0.42, "L"), monitor(0, MONY, -0.2, 0, "C"), monitor(0.64, MONY, -0.1, -0.42, "R")];
const barGlow = mesh(new THREE.BoxGeometry(0.36, 0.006, 0.012), glowMat(), 0, MONY + SCR_H / 2 + 0.03, -0.17, scene, false);
mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.38, 20), M.alu, 0, MONY + SCR_H / 2 + 0.04, -0.17).rotation.z = Math.PI / 2;
const barLight = new THREE.RectAreaLight(0xffe2bd, 0, 0.36, 0.04); barLight.position.set(0, MONY + SCR_H / 2 + 0.025, -0.15); barLight.lookAt(0, DESK_Y, 0.2); scene.add(barLight);

/* ================= keyboard (75%) with real legends ================= */
const KB = new THREE.Group(); KB.position.set(-0.04, DESK_Y + 0.004, 0.2); KB.rotation.y = 0.03; scene.add(KB);
const U = 0.0192;
const LAYOUT = [
  [["Esc", 1, "a"], ["", 0.25], ["F1", 1], ["F2", 1], ["F3", 1], ["F4", 1], ["", 0.25], ["F5", 1], ["F6", 1], ["F7", 1], ["F8", 1], ["", 0.25], ["F9", 1], ["F10", 1], ["F11", 1], ["F12", 1], ["", 0.25], ["Del", 1, "m"]],
  [["`", 1], ["1", 1], ["2", 1], ["3", 1], ["4", 1], ["5", 1], ["6", 1], ["7", 1], ["8", 1], ["9", 1], ["0", 1], ["-", 1], ["=", 1], ["⌫", 2, "m"], ["Hm", 1, "m"]],
  [["Tab", 1.5, "m"], ["Q", 1], ["W", 1], ["E", 1], ["R", 1], ["T", 1], ["Y", 1], ["U", 1], ["I", 1], ["O", 1], ["P", 1], ["[", 1], ["]", 1], ["\\", 1.5, "m"], ["PU", 1, "m"]],
  [["Caps", 1.75, "m"], ["A", 1], ["S", 1], ["D", 1], ["F", 1], ["G", 1], ["H", 1], ["J", 1], ["K", 1], ["L", 1], [";", 1], ["'", 1], ["↵", 2.25, "a"], ["PD", 1, "m"]],
  [["Shift", 2.25, "m"], ["Z", 1], ["X", 1], ["C", 1], ["V", 1], ["B", 1], ["N", 1], ["M", 1], [",", 1], [".", 1], ["/", 1], ["Shift", 1.75, "m"], ["↑", 1, "m"], ["End", 1, "m"]],
  [["Ctrl", 1.25, "m"], ["◆", 1.25, "m"], ["Alt", 1.25, "m"], ["", 6.25, "s"], ["Alt", 1, "m"], ["Fn", 1, "m"], ["Ctrl", 1, "m"], ["←", 1, "m"], ["↓", 1, "m"], ["→", 1, "m"]],
];
const labels = [...new Set(LAYOUT.flat().map((k) => k[0]).filter(Boolean))];
const atlas = canvasTex(1024, 512, (g) => {
  g.clearRect(0, 0, 1024, 512); g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle";
  labels.forEach((l, i) => { const cx = (i % 16) * 64 + 32, cy = Math.floor(i / 16) * 64 + 32; g.font = l.length > 2 ? "600 17px Inter" : l.length === 2 ? "600 22px Inter" : "600 34px Inter"; g.fillText(l, cx, cy + 1); });
});
const keysList = [];
LAYOUT.forEach((row, r) => { let x = 0; row.forEach(([l, w, kind]) => { if (l !== "" || kind === "s") keysList.push({ l, w, kind: kind || "n", r, x: x + w / 2 }); x += w; }); });
const KN = keysList.length;
const keyGeo = new RoundedBoxGeometry(U * 0.9, 0.0095, U * 0.9, 3, 0.0032);
const keyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, metalness: 0.05 });
const keys = new THREE.InstancedMesh(keyGeo, keyMat, KN); keys.castShadow = true; keys.receiveShadow = true; KB.add(keys);
const legendGeo = new THREE.PlaneGeometry(U * 0.62, U * 0.62);
const cellAttr = new Float32Array(KN * 2);
const legendMat = new THREE.MeshBasicMaterial({ map: atlas.tex, transparent: true, toneMapped: false, depthWrite: false });
legendMat.onBeforeCompile = (sh) => {
  sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute vec2 aCell;")
    .replace("#include <uv_vertex>", "#include <uv_vertex>\n#ifdef USE_MAP\n vMapUv = vMapUv * vec2(1.0 / 16.0, 1.0 / 8.0) + aCell;\n#endif");
};
const legends = new THREE.InstancedMesh(legendGeo, legendMat, KN); KB.add(legends);
const under = new THREE.InstancedMesh(new THREE.PlaneGeometry(U * 1.25, U * 1.25), new THREE.MeshBasicMaterial({ map: softDot.tex, transparent: true, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending }), KN); KB.add(under);
const KBW = 16 * U, ROWZ = [-2.75, -1.6, -0.6, 0.4, 1.4, 2.4];
{
  const m = new THREE.Matrix4(), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)), one = new THREE.Vector3(1, 1, 1);
  const kc = { n: new THREE.Color(0x14151a), m: new THREE.Color(0x2e3139), a: new THREE.Color(0x5a3fd0), s: new THREE.Color(0x14151a) };
  keysList.forEach((k, i) => {
    const x = k.x * U - KBW / 2, z = ROWZ[k.r] * U, y = 0.026 + (5 - k.r) * 0.0011, sx = (k.w * U - U * 0.1) / (U * 0.9);
    m.compose(v3(x, y, z), new THREE.Quaternion(), v3(sx, 1, 1)); keys.setMatrixAt(i, m); keys.setColorAt(i, kc[k.kind]);
    m.compose(v3(x - (k.w > 1.4 ? (k.w * U) / 2 - U * 0.42 : 0), y + 0.0049, z - U * 0.06), q, one); legends.setMatrixAt(i, m);
    m.compose(v3(x, 0.0215, z), q, v3(sx * 0.95, 1, 1)); under.setMatrixAt(i, m);
    const li = Math.max(0, labels.indexOf(k.l)); cellAttr[i * 2] = (li % 16) / 16; cellAttr[i * 2 + 1] = 1 - (Math.floor(li / 16) + 1) / 8;
    legends.setColorAt(i, new THREE.Color(0, 0, 0)); under.setColorAt(i, new THREE.Color(0, 0, 0));
  });
  legendGeo.setAttribute("aCell", new THREE.InstancedBufferAttribute(cellAttr, 2));
}
mesh(new RoundedBoxGeometry(KBW + 0.016, 0.022, 7.2 * U, 4, 0.006), M.alu, 0, 0.011, -0.002, KB);
mesh(new THREE.BoxGeometry(KBW + 0.004, 0.002, 6.6 * U), M.rubber, 0, 0.0215, -0.002, KB, false);
mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.012, 32), M.aluLight, KBW / 2 - 0.006, 0.03, -3.0 * U, KB);
{
  const pts = [[-0.1, 0.012, -0.075]];
  for (let i = 0; i <= 60; i++) { const a = i * 0.9, zz = -0.09 - i * 0.0035; pts.push([-0.1 + Math.cos(a) * 0.007, 0.012 + Math.sin(a) * 0.007, zz]); }
  pts.push([-0.1, 0.004, -0.33], [-0.06, 0.004, -0.4]);
  tube(pts, 0.0023, M.coil, KB, 400);
}
const mouse = new THREE.Group(); mouse.position.set(0.3, DESK_Y + 0.004, 0.22); mouse.rotation.y = -0.12; scene.add(mouse);
{ const b = mesh(new THREE.SphereGeometry(1, 48, 24), M.plastic, 0, 0.012, 0, mouse); b.scale.set(0.031, 0.019, 0.058);
  mesh(new THREE.BoxGeometry(0.0012, 0.004, 0.03), M.rubber, 0, 0.03, -0.022, mouse, false);
  mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.004, 20), M.rubber, 0, 0.03, -0.024, mouse).rotation.z = Math.PI / 2; }
const mouseGlow = mesh(new THREE.TorusGeometry(1, 0.06, 8, 64), glowMat(), 0, 0.004, 0, mouse, false); mouseGlow.rotation.x = Math.PI / 2; mouseGlow.scale.set(0.03, 0.056, 0.03);
const mouseLogo = mesh(new THREE.CircleGeometry(0.005, 24), glowMat(), 0, 0.0285, 0.018, mouse, false); mouseLogo.rotation.x = -Math.PI / 2 + 0.25;

/* ================= headphones on a stand, notebook ================= */
const HP = new THREE.Group(); HP.position.set(-0.76, DESK_Y, 0.1); HP.rotation.y = 0.35; scene.add(HP);
mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.012, 40), M.alu, 0, 0.006, 0, HP);
mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.28, 16), M.alu, 0, 0.15, 0, HP);
mesh(new RoundedBoxGeometry(0.07, 0.012, 0.03, 2, 0.005), M.alu, 0, 0.292, 0, HP);
const hpRings = [];
mesh(new THREE.TorusGeometry(0.075, 0.009, 14, 60, Math.PI), M.leather, 0, 0.225, 0, HP);
[-1, 1].forEach((k) => {
  mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.03, 40), M.plastic, k * 0.082, 0.205, 0, HP).rotation.z = Math.PI / 2;
  mesh(new THREE.TorusGeometry(0.03, 0.012, 12, 40), M.leather, k * 0.066, 0.205, 0, HP).rotation.y = Math.PI / 2;
  const ring = mesh(new THREE.TorusGeometry(0.036, 0.0025, 8, 48), glowMat(), k * 0.098, 0.205, 0, HP, false); ring.rotation.y = Math.PI / 2; hpRings.push(ring);
});
mesh(new RoundedBoxGeometry(0.15, 0.012, 0.21, 2, 0.004), new THREE.MeshStandardMaterial({ color: 0x2c2440, roughness: 0.8 }), -0.86, DESK_Y + 0.006, 0.3).rotation.y = 0.5;
mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.14, 12), M.aluLight, -0.79, DESK_Y + 0.016, 0.28).rotation.set(Math.PI / 2, 0, 0.9);

/* ================= PC case (detailed) ================= */
const CASE = new THREE.Group(); CASE.position.set(1.04, DESK_Y, -0.08); CASE.rotation.y = 0.62; scene.add(CASE);
const CW = 0.23, CH = 0.48, CD = 0.46;
mesh(new THREE.BoxGeometry(CW, 0.012, CD), M.mesh, 0, CH - 0.006, 0, CASE);
mesh(new THREE.BoxGeometry(CW, 0.012, CD), M.steel, 0, 0.018, 0, CASE);
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => mesh(new THREE.BoxGeometry(0.03, 0.012, 0.05), M.rubber, a * (CW / 2 - 0.025), 0.006, b * (CD / 2 - 0.04), CASE));
mesh(new THREE.BoxGeometry(0.012, CH - 0.012, CD), M.steel, CW / 2 - 0.006, CH / 2 + 0.006, 0, CASE);
mesh(new THREE.BoxGeometry(CW, CH - 0.012, 0.012), M.steel, 0, CH / 2 + 0.006, -CD / 2 + 0.006, CASE);
mesh(new THREE.BoxGeometry(CW, CH - 0.012, 0.012), new THREE.MeshStandardMaterial({ map: meshTex.tex, color: 0x9a9aa0, roughness: 0.7, metalness: 0.4, transparent: true, opacity: 0.5 }), 0, CH / 2 + 0.006, CD / 2 - 0.006, CASE);
mesh(new THREE.BoxGeometry(0.004, CH - 0.03, CD - 0.02), M.glass, -CW / 2 + 0.002, CH / 2 + 0.006, 0, CASE, false);
[CH - 0.012, 0.03].forEach((y) => mesh(new THREE.BoxGeometry(0.006, 0.006, CD - 0.01), M.steel, -CW / 2 + 0.002, y, 0, CASE, false));
mesh(new THREE.BoxGeometry(CW - 0.024, 0.09, CD - 0.024), M.steel, 0, 0.069, 0, CASE);
const psuLogo = mesh(new THREE.PlaneGeometry(0.1, 0.006), glowMat(), -CW / 2 + 0.013, 0.08, 0.06, CASE, false); psuLogo.rotation.y = -Math.PI / 2;
mesh(new THREE.BoxGeometry(0.005, 0.32, 0.31), M.pcb, CW / 2 - 0.016, 0.3, -0.04, CASE);
const rgbParts = [];
function rgb(geo, x, y, z, parent, phase) { const m = mesh(geo, glowMat(), x, y, z, parent, false); rgbParts.push({ m, phase }); return m; }
[[0.44, -0.12, 0.16, 0.025], [0.36, -0.17, 0.025, 0.13]].forEach(([y, z, dz, dy]) => {
  mesh(new THREE.BoxGeometry(0.016, dy, dz), M.alu, CW / 2 - 0.026, y, z, CASE);
  for (let k = 0; k < 6; k++) mesh(new THREE.BoxGeometry(0.008, dy * 0.9, 0.002), M.aluLight, CW / 2 - 0.038, y, z - dz / 2 + 0.01 + k * (dz - 0.02) / 5, CASE, false);
});
mesh(new THREE.BoxGeometry(0.008, 0.02, 0.08), M.alu, CW / 2 - 0.022, 0.25, 0.02, CASE);
const pumpTex = canvasTex(256, 256, () => {});
mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.026, 48), M.steel, CW / 2 - 0.035, 0.37, -0.03, CASE).rotation.z = Math.PI / 2;
const pumpScreen = mesh(new THREE.CircleGeometry(0.026, 48), new THREE.MeshBasicMaterial({ map: pumpTex.tex, toneMapped: false, color: 0x000000 }), CW / 2 - 0.0485, 0.37, -0.03, CASE, false); pumpScreen.rotation.y = -Math.PI / 2;
rgb(new THREE.TorusGeometry(0.0315, 0.003, 10, 64), CW / 2 - 0.049, 0.37, -0.03, CASE, 0.0).rotation.y = Math.PI / 2;
tube([[CW / 2 - 0.04, 0.39, -0.01], [CW / 2 - 0.06, 0.43, 0.02], [0.0, CH - 0.05, 0.06]], 0.006, M.tube, CASE, 30);
tube([[CW / 2 - 0.04, 0.39, -0.05], [CW / 2 - 0.065, 0.44, -0.04], [0.0, CH - 0.05, -0.02]], 0.006, M.tube, CASE, 30);
mesh(new THREE.BoxGeometry(0.12, 0.028, 0.3), M.steel, -0.01, CH - 0.03, 0.0, CASE);
for (let i = 0; i < 4; i++) { mesh(new THREE.BoxGeometry(0.036, 0.13, 0.006), M.alu, CW / 2 - 0.036, 0.37, 0.06 + i * 0.012, CASE); rgb(new THREE.BoxGeometry(0.004, 0.128, 0.005), CW / 2 - 0.056, 0.37, 0.06 + i * 0.012, CASE, 0.1 + i * 0.05); }
mesh(new RoundedBoxGeometry(0.135, 0.055, 0.3, 2, 0.006), M.steel, CW / 2 - 0.082, 0.205, -0.015, CASE);
mesh(new THREE.BoxGeometry(0.004, 0.04, 0.28), M.alu, CW / 2 - 0.151, 0.205, -0.015, CASE);
rgb(new THREE.BoxGeometry(0.003, 0.004, 0.26), CW / 2 - 0.154, 0.226, -0.015, CASE, 0.5);
rgb(new THREE.BoxGeometry(0.003, 0.004, 0.12), CW / 2 - 0.154, 0.188, 0.05, CASE, 0.55);
const gpuTagTex = canvasTex(256, 44, (g) => { g.fillStyle = "#fff"; g.font = "700 30px Inter"; g.fillText("NIGHTFORCE", 18, 32); });
const gpuTag = mesh(new THREE.PlaneGeometry(0.07, 0.012), new THREE.MeshBasicMaterial({ map: gpuTagTex.tex, transparent: true, toneMapped: false, color: 0x000000 }), CW / 2 - 0.1545, 0.205, -0.08, CASE, false); gpuTag.rotation.y = -Math.PI / 2;
for (let i = 0; i < 10; i++) tube([[CW / 2 - 0.02, 0.27 + i * 0.006, 0.13], [CW / 2 - 0.05, 0.27 + i * 0.006, 0.15], [CW / 2 - 0.03, 0.15 + i * 0.004, 0.18], [CW / 2 - 0.02, 0.12, 0.19]], 0.0026, M.sleeve, CASE, 24);
for (let i = 0; i < 6; i++) tube([[CW / 2 - 0.07, 0.236, 0.1 + i * 0.005], [CW / 2 - 0.08, 0.27, 0.14 + i * 0.004], [CW / 2 - 0.03, 0.29, 0.17]], 0.0024, M.sleeve, CASE, 20);
const fans = [];
function fan(x, y, z, rot, parent, phase) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.set(rot[0], rot[1], rot[2]); parent.add(g);
  const S = 0.118;
  [[0, S / 2 - 0.004, S, 0.008], [0, -S / 2 + 0.004, S, 0.008], [S / 2 - 0.004, 0, 0.008, S], [-S / 2 + 0.004, 0, 0.008, S]].forEach(([fx, fy, w, h]) => mesh(new THREE.BoxGeometry(w, h, 0.025), M.plastic, fx, fy, 0, g));
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => mesh(new THREE.BoxGeometry(0.012, 0.012, 0.026), M.rubber, a * (S / 2 - 0.006), b * (S / 2 - 0.006), 0, g, false));
  rgb(new THREE.TorusGeometry(0.051, 0.0035, 10, 72), 0, 0, 0.012, g, phase);
  rgb(new THREE.TorusGeometry(0.051, 0.0035, 10, 72), 0, 0, -0.012, g, phase + 0.1);
  const blades = new THREE.Group(); g.add(blades);
  mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.022, 32), M.plastic, 0, 0, 0, blades).rotation.x = Math.PI / 2;
  mesh(new THREE.CircleGeometry(0.012, 32), M.aluLight, 0, 0, 0.0115, blades, false);
  const bladeMat = new THREE.MeshStandardMaterial({ color: 0x1b1c24, roughness: 0.35, transparent: true, opacity: 0.9 });
  for (let i = 0; i < 9; i++) { const b = mesh(new THREE.BoxGeometry(0.032, 0.014, 0.0016), bladeMat, 0, 0, 0, blades, false); const a = (i / 9) * Math.PI * 2; b.position.set(Math.cos(a) * 0.034, Math.sin(a) * 0.034, 0); b.rotation.set(0.55, 0.15, a + 0.3); }
  const blur = mesh(new THREE.RingGeometry(0.019, 0.05, 48), new THREE.MeshBasicMaterial({ color: 0x23252f, transparent: true, opacity: 0, depthWrite: false }), 0, 0, 0.002, g, false);
  fans.push({ blades, blur, bladeMat });
  return g;
}
[0.15, 0.27, 0.39].forEach((y, i) => fan(0.005, y, CD / 2 - 0.028, [0, 0, 0], CASE, 0.2 + i * 0.12));
fan(0.01, 0.39, -CD / 2 + 0.028, [0, Math.PI, 0], CASE, 0.6);
[0.07, -0.07].forEach((z, i) => fan(-0.01, CH - 0.058, z, [Math.PI / 2, 0, 0], CASE, 0.75 + i * 0.1));
const caseTop = new THREE.RectAreaLight(0xb06bff, 0, 0.18, 0.4); caseTop.position.set(-0.02, CH - 0.08, 0); caseTop.rotation.x = -Math.PI / 2; CASE.add(caseTop);
const caseFront = new THREE.RectAreaLight(0x40d0ff, 0, 0.18, 0.4); caseFront.position.set(0, 0.27, CD / 2 - 0.05); CASE.add(caseFront);
const caseOut = new THREE.RectAreaLight(0x8a5cff, 0, 0.4, 0.44); caseOut.position.set(-CW / 2 - 0.01, CH / 2, 0); caseOut.rotation.y = Math.PI / 2; CASE.add(caseOut);

/* ================= lamp, plant, mug ================= */
const lamp = new THREE.Group(); lamp.position.set(-1.12, DESK_Y, 0.02); scene.add(lamp);
mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.018, 48), M.steel, 0, 0.009, 0, lamp);
{
  const arm = (a, b) => { const d = b.clone().sub(a), m = mesh(new THREE.CylinderGeometry(0.008, 0.008, d.length(), 16), M.steel, 0, 0, 0, lamp); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); };
  const p0 = v3(0, 0.018, 0), p1 = v3(-0.05, 0.42, -0.1), p2 = v3(0.25, 0.55, 0.05);
  arm(p0, p1); arm(p1, p2); mesh(new THREE.SphereGeometry(0.014, 16, 12), M.aluLight, p1.x, p1.y, p1.z, lamp);
  mesh(new THREE.ConeGeometry(0.075, 0.12, 48, 1, true), new THREE.MeshStandardMaterial({ color: 0x14151a, roughness: 0.35, metalness: 0.75, side: THREE.DoubleSide }), 0.3, 0.5, 0.07, lamp).rotation.z = -0.55;
}
const bulb = mesh(new THREE.SphereGeometry(0.026, 24, 16), glowMat(), 0.32, 0.47, 0.07, lamp, false);
const lampLight = new THREE.SpotLight(0xffb066, 0, 3, 0.75, 0.7, 1.6);
lampLight.position.set(-1.12 + 0.31, DESK_Y + 0.48, 0.09); lampLight.target.position.set(-0.55, DESK_Y, 0.22); scene.add(lampLight, lampLight.target);
lampLight.castShadow = true; lampLight.shadow.mapSize.set(1024, 1024); lampLight.shadow.bias = -0.0005;
const plant = new THREE.Group(); plant.position.set(-1.12, DESK_Y, -0.3); scene.add(plant);
mesh(new THREE.CylinderGeometry(0.07, 0.055, 0.14, 40), M.pot, 0, 0.07, 0, plant);
{ const r = rng(31); for (let i = 0; i < 11; i++) { const h = 0.22 + r() * 0.22, l = mesh(new THREE.ConeGeometry(0.022, h, 4, 1), M.leaf, 0, 0, 0, plant); l.scale.z = 0.22; const a = (i / 11) * Math.PI * 2; l.position.set(Math.cos(a) * 0.025, 0.14 + h / 2, Math.sin(a) * 0.025); l.rotation.set(Math.sin(a) * 0.25, a, Math.cos(a) * 0.25); } }
const mug = new THREE.Group(); mug.position.set(-0.44, DESK_Y, 0.25); scene.add(mug);
mesh(new THREE.CylinderGeometry(0.04, 0.037, 0.095, 48), M.ceramic, 0, 0.0515, 0, mug);
mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.002, 40), new THREE.MeshPhysicalMaterial({ color: 0x2a160b, roughness: 0.1, clearcoat: 1 }), 0, 0.092, 0, mug, false);
mesh(new THREE.TorusGeometry(0.024, 0.006, 12, 32, Math.PI), M.ceramic, 0.04, 0.054, 0, mug).rotation.z = -Math.PI / 2;
mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.004, 40), M.oak, 0, 0.002, 0, mug);
const steam = [];
for (let i = 0; i < 26; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot.tex, color: 0xdfe2f2, transparent: true, opacity: 0, depthWrite: false })); mug.add(s); steam.push(s); }

/* ================= dust ================= */
const DUST = 600;
const dustGeo = new THREE.BufferGeometry(), dustBase = new Float32Array(DUST * 3), dustPos = new Float32Array(DUST * 3);
{ const r = rng(123); for (let i = 0; i < DUST; i++) { dustBase[i * 3] = -1.8 + r() * 3.8; dustBase[i * 3 + 1] = 0.8 + r() * 1.6; dustBase[i * 3 + 2] = -0.6 + r() * 2.4; } }
dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ map: softDot.tex, color: 0xc7cfff, size: 0.006, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true }));
scene.add(dust);

/* ================= screen content ================= */
const SX = SCR_PX[0] / 1280;
const CODE = (() => {
  const r = rng(404), kw = ["const", "function", "return", "import", "export", "await", "if", "for", "let", "new"], id = ["render", "scene", "frame", "light", "camera", "queue", "build", "shader", "time", "layer", "pixel", "mesh", "bloom", "focus"];
  const lines = [];
  for (let i = 0; i < 40; i++) {
    const ind = Math.floor(r() * 3) * 2, parts = []; const n = 2 + Math.floor(r() * 4);
    if (r() < 0.12) { lines.push({ ind, parts: [["com", "// " + id[Math.floor(r() * id.length)] + " pass, seeded"]] }); continue; }
    for (let k = 0; k < n; k++) { const p = r(); parts.push(p < 0.3 ? ["kw", kw[Math.floor(r() * kw.length)]] : p < 0.72 ? ["id", id[Math.floor(r() * id.length)] + (r() < 0.4 ? "()" : "")] : p < 0.88 ? ["str", `"${id[Math.floor(r() * id.length)]}"`] : ["num", String(Math.floor(r() * 1000))]); }
    lines.push({ ind, parts });
  }
  return lines;
})();
const COL = { kw: "#c792ea", id: "#e6e6f0", str: "#c3e88d", num: "#f78c6c", com: "#5c6370" };
const LOG = ["$ npm run build", "> vite build", "transforming modules…", "✓ 214 modules transformed", "dist/assets/scene.js  412.08 kB", "✓ built in 2.81s", "$ npm run deploy", "✓ deployed to production"];
function drawCenter(g, t, t0) {
  g.fillStyle = "#0d1017"; g.fillRect(0, 0, 1280, 720);
  g.fillStyle = "#11151e"; g.fillRect(0, 0, 230, 720); g.fillStyle = "#151a25"; g.fillRect(230, 0, 1050, 44);
  g.fillStyle = "#1d2433"; g.fillRect(240, 8, 170, 36); g.fillStyle = "#c8cde0"; g.font = "600 17px Inter"; g.fillText("render.ts", 262, 32); g.fillStyle = "#5c6370"; g.fillText("scene.ts", 440, 32); g.fillText("shader.glsl", 560, 32);
  g.font = "400 16px Inter"; ["src", "  core", "  render.ts", "  scene.ts", "  shader.glsl", "  lights.ts", "assets", "public", "package.json"].forEach((f, i) => { g.fillStyle = i === 2 ? "#e6e6f0" : "#6b7385"; g.fillText(f, 22, 80 + i * 30); });
  g.fillStyle = "rgba(124,92,255,.2)"; g.fillRect(0, 122, 230, 30);
  const chars = Math.max(0, Math.floor((t - t0) * 46)); let used = 0;
  g.font = "500 18px monospace";
  for (let i = 0; i < 18; i++) {
    const L = CODE[i], y = 82 + i * 25; g.fillStyle = "#3b4252"; g.fillText(String(i + 1).padStart(2, " "), 250, y);
    let x = 300 + L.ind * 12;
    for (const [k, s] of L.parts) {
      const show = i < 10 ? s : s.slice(0, Math.max(0, chars - used)); used += i < 10 ? 0 : s.length + 1;
      g.fillStyle = COL[k]; g.fillText(show, x, y); x += (s.length + 1) * 11;
      if (i >= 10 && chars <= used) { if (Math.floor(t * 2.2) % 2 === 0) { g.fillStyle = "#cfd6ff"; g.fillRect(x - 10, y - 17, 2, 21); } i = 99; break; }
    }
  }
  g.fillStyle = "#0a0c12"; g.fillRect(230, 520, 950, 176); g.fillStyle = "#151a25"; g.fillRect(230, 520, 950, 28);
  g.fillStyle = "#8a93a8"; g.font = "600 14px Inter"; g.fillText("TERMINAL", 250, 539); g.fillStyle = "#5c6370"; g.fillText("OUTPUT   PROBLEMS", 340, 539);
  const n = Math.max(0, Math.min(LOG.length, Math.floor((t - t0 - 1.2) * 3.2)));
  g.font = "500 16px monospace"; for (let i = 0; i < n; i++) { const s = LOG[i]; g.fillStyle = s.startsWith("$") ? "#c792ea" : s.startsWith("✓") ? "#28c840" : "#aab2c5"; g.fillText(s, 250, 572 + i * 18 - Math.max(0, n - 7) * 18); }
  g.fillStyle = "#151a25"; g.fillRect(1180, 44, 100, 652); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(160,170,210,${0.08 + ((i * 7) % 5) * 0.03})`; g.fillRect(1192, 56 + i * 10, 20 + ((i * 13) % 50), 4); }
  g.fillStyle = "#7c5cff"; g.fillRect(0, 696, 1280, 24); g.fillStyle = "#fff"; g.font = "600 14px Inter"; g.fillText("main  ●  TypeScript  ·  Ln 18, Col 22   ·   UTF-8", 16, 713);
}
function drawLeft(g, t) {
  g.fillStyle = "#0b0e15"; g.fillRect(0, 0, 1280, 720);
  g.fillStyle = "#e6e6f0"; g.font = "600 30px Inter"; g.fillText("System", 48, 70); g.fillStyle = "#6b7385"; g.font = "400 18px Inter"; g.fillText("All systems nominal · 02:47", 48, 100);
  const card = (x, y, w, h, title) => { g.fillStyle = "#121722"; g.fillRect(x, y, w, h); g.fillStyle = "#8a93a8"; g.font = "600 16px Inter"; g.fillText(title, x + 20, y + 32); };
  card(40, 130, 760, 300, "CPU LOAD · 16 CORES"); card(830, 130, 410, 300, "GPU TEMP"); card(40, 460, 590, 220, "MEMORY"); card(660, 460, 580, 220, "NETWORK");
  const line = (x0, y0, w, h, f, col, fill) => { g.beginPath(); for (let i = 0; i <= 120; i++) g.lineTo(x0 + (i / 120) * w, y0 + h - f(i) * h); if (fill) { g.lineTo(x0 + w, y0 + h); g.lineTo(x0, y0 + h); g.fillStyle = fill; g.fill(); g.beginPath(); for (let i = 0; i <= 120; i++) g.lineTo(x0 + (i / 120) * w, y0 + h - f(i) * h); } g.strokeStyle = col; g.lineWidth = 3; g.stroke(); };
  const noise = (i, s) => 0.45 + 0.25 * Math.sin((i + t * 30) * 0.15 + s) + 0.15 * Math.sin((i + t * 30) * 0.43 + s * 2) + 0.08 * Math.sin((i + t * 30) * 1.3);
  line(60, 170, 720, 230, (i) => noise(i, 0), "#7c5cff", "rgba(124,92,255,.15)"); line(60, 170, 720, 230, (i) => noise(i, 2) * 0.7, "rgba(47,213,255,.85)");
  g.strokeStyle = "#232b3b"; g.lineWidth = 18; g.beginPath(); g.arc(1035, 300, 90, Math.PI * 0.75, Math.PI * 2.25); g.stroke();
  const gv = 0.55 + 0.15 * Math.sin(t * 1.7); g.strokeStyle = "#2fd5ff"; g.beginPath(); g.arc(1035, 300, 90, Math.PI * 0.75, Math.PI * (0.75 + 1.5 * gv)); g.stroke();
  g.fillStyle = "#e6e6f0"; g.font = "600 44px Inter"; g.textAlign = "center"; g.fillText(`${Math.round(52 + gv * 20)}°`, 1035, 316); g.textAlign = "left";
  for (let i = 0; i < 8; i++) { const v = 0.3 + 0.6 * Math.abs(Math.sin(i * 1.7 + t * 0.6)); g.fillStyle = "#1d2433"; g.fillRect(70 + i * 66, 520, 40, 130); g.fillStyle = i % 2 ? "#7c5cff" : "#c792ea"; g.fillRect(70 + i * 66, 520 + 130 * (1 - v), 40, 130 * v); }
  line(680, 500, 540, 160, (i) => 0.3 + 0.5 * Math.abs(Math.sin((i + t * 40) * 0.09)) * (0.6 + 0.4 * Math.sin(i * 0.31)), "#c3e88d");
}
const KNOT = (() => { const pts = []; for (let i = 0; i <= 360; i++) { const a = (i / 360) * Math.PI * 2, r = 0.5 * (2 + Math.cos(3 * a)); pts.push([r * Math.cos(2 * a), r * Math.sin(2 * a), -0.5 * Math.sin(3 * a)]); } return pts; })();
function drawRight(g, t) {
  g.fillStyle = "#0a0b10"; g.fillRect(0, 0, 1280, 720);
  g.fillStyle = "#13151d"; g.fillRect(0, 0, 1280, 40); g.fillStyle = "#8a93a8"; g.font = "600 15px Inter"; g.fillText("Viewport · Perspective · Path traced", 20, 26); g.fillStyle = "#5c6370"; g.fillText("Samples 1024 / 4096", 1080, 26);
  const cx = 640, cy = 380, f = 520, a = t * 0.6, b = 0.5;
  const P = ([x, y, z]) => { const x1 = x * Math.cos(a) - z * Math.sin(a), z1 = x * Math.sin(a) + z * Math.cos(a); const y1 = y * Math.cos(b) - z1 * Math.sin(b), z2 = y * Math.sin(b) + z1 * Math.cos(b) + 4.2; return [cx + (x1 * f) / z2, cy + (y1 * f) / z2]; };
  g.strokeStyle = "rgba(124,92,255,.22)"; g.lineWidth = 1;
  for (let i = -6; i <= 6; i++) { let [x0, y0] = P([i * 0.4, 1.3, -2.4]), [x1, y1] = P([i * 0.4, 1.3, 2.4]); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); [x0, y0] = P([-2.4, 1.3, i * 0.4]); [x1, y1] = P([2.4, 1.3, i * 0.4]); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
  for (let k = 0; k < 3; k++) { g.strokeStyle = ["#2fd5ff", "#c792ea", "#7c5cff"][k]; g.lineWidth = 3 - k * 0.6; g.globalAlpha = 1 - k * 0.25; g.beginPath(); KNOT.forEach((p, i) => { const s = 1 + k * 0.06, [x, y] = P([p[0] * s, p[1] * s, p[2] * s]); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke(); }
  g.globalAlpha = 1;
  g.fillStyle = "#13151d"; g.fillRect(0, 640, 1280, 80); g.fillStyle = "#7c5cff"; g.fillRect(20, 676, 1240 * (0.25 + 0.75 * ((t * 0.08) % 1)), 8); g.fillStyle = "#8a93a8"; g.font = "600 15px Inter"; g.fillText("Rendering frame 0412 · 00:00:47 remaining", 20, 662);
}
function drawPump(t, on) {
  const g = pumpTex.ctx; g.fillStyle = "#050608"; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "#1b1e2a"; g.lineWidth = 16; g.beginPath(); g.arc(128, 128, 96, 0, 7); g.stroke();
  g.strokeStyle = "#b06bff"; g.beginPath(); g.arc(128, 128, 96, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (0.42 + 0.05 * Math.sin(t))); g.stroke();
  g.fillStyle = "#fff"; g.font = "700 64px Inter"; g.textAlign = "center"; g.fillText(`${Math.round(41 + 2 * Math.sin(t * 0.7))}°`, 132, 150); g.font = "600 20px Inter"; g.fillStyle = "#9aa"; g.fillText("CPU", 128, 186); g.textAlign = "left";
  pumpTex.tex.needsUpdate = true; pumpScreen.material.color.setScalar(on * 1.2);
}
function drawScreen(mon, t, since) {
  if (since <= 0) return;
  const g = mon.sc.ctx; g.save(); g.scale(SX, SX);
  if (mon.id === "C") drawCenter(g, t, ON.C + 1.0);
  if (mon.id === "L") drawLeft(g, t);
  if (mon.id === "R") drawRight(g, t);
  const boot = clamp(since / 0.9);
  if (boot < 1) { g.fillStyle = `rgba(0,0,0,${1 - boot})`; g.fillRect(0, 0, 1280, 720); }
  g.restore(); mon.sc.tex.needsUpdate = true;
}

/* ================= the night, in seconds ================= */
const T_KEY = 2.55, T_CASE = 2.95, T_LED = 3.25;
const ON = { C: 8.8, L: 9.25, R: 9.65 };
const T_BAR = 12.9, T_LAMP = 13.05, T_SLAT = 16.6, T_THUNDER = 17.7, T_TITLE = 22.0;
const CUT1 = 4.2, CUT2 = 8.2, CUT3 = 12.6, CUT4 = 16.4, CUT5 = 21.2;
const monLevel = (t, t0) => { if (t < t0) return 0; const u = t - t0; return clamp(u / 0.12) * (1 + 0.35 * Math.exp(-u * 6)); };
const fanSpeed = (t) => smooth(T_CASE, T_CASE + 1.4, t);
const fanAngle = (t) => { const a = t - T_CASE; if (a <= 0) return 0; const R = 1.4, w = 28; return a < R ? (w * a * a) / (2 * R) : (w * R) / 2 + w * (a - R); };
const thunder = (t) => { const a = t - T_THUNDER; return a < 0 ? 0 : Math.exp(-a * 9) * (1 + 0.6 * Math.sin(a * 60)) + (a > 0.22 ? 0.7 * Math.exp(-(a - 0.22) * 12) : 0); };

/* ================= camera shots ================= */
function shot(t) {
  if (t < CUT1) { const u = easeIO(t / CUT1);
    return { pos: v3(lerp(-0.36, 0.0, u), lerp(0.85, 0.835, u), lerp(0.42, 0.38, u)), tgt: v3(lerp(-0.14, 0.1, u), 0.775, 0.2), fov: 34, ap: 0.006, focus: v3(lerp(-0.12, 0.08, u), 0.79, 0.2) }; }
  if (t < CUT2) { const u = easeIO((t - CUT1) / (CUT2 - CUT1)), a = lerp(0.12, -0.5, u), r = lerp(0.98, 0.84, u);
    return { pos: v3(Math.sin(a) * r, lerp(0.46, 0.34, u), Math.cos(a) * r).applyMatrix4(CASE.matrixWorld), tgt: v3(-0.03, 0.24, 0).applyMatrix4(CASE.matrixWorld), fov: 34, ap: 0.0018, focus: v3(-0.05, 0.27, 0).applyMatrix4(CASE.matrixWorld) }; }
  if (t < CUT3) { const u = easeIO((t - CUT2) / (CUT3 - CUT2));
    return { pos: v3(lerp(0.05, 0, u), lerp(1.06, 1.15, u), lerp(0.42, 1.25, u)), tgt: v3(0, lerp(1.1, 1.07, u), -0.2), fov: lerp(38, 42, u), ap: 0.0025, focus: v3(0, 1.1, -0.2) }; }
  if (t < CUT4) { const u = easeIO((t - CUT3) / (CUT4 - CUT3)), rf = smooth(CUT3 + 1.2, CUT3 + 2.4, t);
    return { pos: v3(lerp(-0.6, -0.54, u), lerp(0.84, 0.87, u), lerp(0.66, 0.6, u)), tgt: v3(lerp(-0.18, -0.06, u), lerp(0.95, 1.02, u), -0.18), fov: 36, ap: 0.005, focus: v3(lerp(-0.44, 0.0, rf), lerp(0.85, 1.1, rf), lerp(0.25, -0.2, rf)) }; }
  if (t < CUT5) { const u = easeIO((t - CUT4) / (CUT5 - CUT4)), a = lerp(1.0, -0.72, u), r = lerp(2.15, 2.5, u);
    return { pos: v3(Math.sin(a) * r, lerp(0.95, 1.6, u), -0.1 + Math.cos(a) * r), tgt: v3(lerp(0.25, -0.15, u), 1.02, -0.15), fov: 40, ap: 0.0012, focus: v3(0, 1.0, -0.15) }; }
  const u = easeIO((t - CUT5) / (DUR - CUT5));
  return { pos: v3(0, lerp(1.18, 1.13, u), lerp(2.4, 2.05, u)), tgt: v3(0, 1.06, -0.2), fov: 38, ap: 0.0008, focus: v3(0, 1.05, -0.2) };
}

/* ================= post ================= */
const composer = new EffectComposer(renderer);
composer.setPixelRatio(PR); composer.setSize(W, H);
composer.addPass(new RenderPass(scene, camera));
const gtao = new GTAOPass(scene, camera, W * PR, H * PR);
gtao.output = GTAOPass.OUTPUT.Default; gtao.blendIntensity = 0.75;
gtao.updateGtaoMaterial({ radius: 0.18, distanceExponent: 1.4, thickness: 1.0, scale: 1.0, samples: 16 });
gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 });
composer.addPass(gtao);
const bokeh = new BokehPass(scene, camera, { focus: 1.0, aperture: 0.002, maxblur: 0.012 });
composer.addPass(bokeh);
const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.6, 0.55, 0.86);
composer.addPass(bloom);
composer.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uFade: { value: 1 }, uBars: { value: 0.12 }, uVig: { value: 0.55 }, uGrain: { value: 0.04 }, uCA: { value: 0.006 }, uStreak: { value: 0.5 }, uFlash: { value: 0 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uFade, uBars, uVig, uGrain, uCA, uStreak, uFlash; varying vec2 vUv;
    vec3 hi(vec3 c, float th){ return max(c - th, 0.0); }
    void main(){
      vec2 uv = vUv; vec2 d = uv - 0.5; float k = uCA * dot(d, d) * 4.0;
      vec3 col = vec3(texture2D(tDiffuse, uv + d * k).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - d * k).b);
      vec3 st = vec3(0.0);
      for (int i = -18; i <= 18; i++) { float fi = float(i); st += hi(texture2D(tDiffuse, uv + vec2(fi * 0.0045, 0.0)).rgb, 0.8) * exp(-abs(fi) * 0.16); }
      col += st * vec3(0.32, 0.5, 1.0) * uStreak * 0.25;
      vec3 ha = vec3(0.0);
      for (int i = 0; i < 8; i++) { float a = float(i) * 0.785398; ha += hi(texture2D(tDiffuse, uv + vec2(cos(a), sin(a) * 1.78) * 0.0035).rgb, 0.7); }
      col += ha * vec3(1.0, 0.35, 0.25) * 0.05;
      col = clamp(col, 0.0, 1.0);
      col = mix(col, col * col * (3.0 - 2.0 * col), 0.25);
      float l = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(col, col * vec3(0.88, 1.0, 1.12), clamp(1.0 - l, 0.0, 1.0) * 0.35);
      col = mix(col, col * vec3(1.07, 1.0, 0.92), clamp(l, 0.0, 1.0) * 0.3);
      col += uFlash * vec3(0.55, 0.62, 0.9) * (0.4 + 0.6 * smoothstep(1.0, 0.0, uv.x));
      float v = smoothstep(0.92, 0.22, length(d * vec2(1.0, 0.85)));
      col *= mix(1.0 - uVig, 1.0, v);
      float n = fract(sin(dot(uv * vec2(1920.0, 1080.0) + uTime * 91.7, vec2(12.9898, 78.233))) * 43758.5453);
      col += (n - 0.5) * uGrain;
      col *= (1.0 - uFade);
      float bar = step(uv.y, uBars) + step(1.0 - uBars, uv.y);
      col = mix(col, vec3(0.0), clamp(bar, 0.0, 1.0));
      gl_FragColor = vec4(col, 1.0);
    }`,
});
composer.addPass(grade);

/* ================= one frame ================= */
const titleEl = document.getElementById("title");
const tmpC = new THREE.Color();
function renderAt(tIn) {
  const t = clamp(tIn, 0, DUR - 1 / 60);
  scene.updateMatrixWorld();
  const caseOn = smooth(T_CASE, T_CASE + 0.6, t), ledOn = smooth(T_LED, T_LED + 1.0, t);
  const monsOn = mons.map((m) => monLevel(t, ON[m.id])), anyMon = (monsOn[0] + monsOn[1] + monsOn[2]) / 3;
  const lampOn = smooth(T_LAMP, T_LAMP + 0.25, t), barOn = smooth(T_BAR, T_BAR + 0.4, t), slatOn = smooth(T_SLAT, T_SLAT + 1.2, t), th = thunder(t);
  scene.environmentIntensity = 0.06 + 0.12 * anyMon + 0.05 * lampOn;
  hemi.intensity = 0.55 + 0.2 * anyMon + 1.5 * th;
  moon.intensity = 2.8 + 14 * th; winLight.intensity = 7 + 40 * th; cityMat.color.setRGB(0.55 + 0.8 * th, 0.55 + 0.85 * th, 0.62 + 0.9 * th);
  shafts.forEach((s, i) => { s.material.opacity = (0.05 + 0.015 * Math.sin(t * 0.5 + i)) * (1 - 0.4 * anyMon) + 0.25 * th; });
  keysList.forEach((k, i) => {
    const on = smooth(T_KEY + k.x * 0.022, T_KEY + 0.12 + k.x * 0.022, t);
    tmpC.copy(hue(0.72 + 0.2 * Math.sin(k.x * 0.19 + k.r * 0.25 - t * 0.9), 0.6)).multiplyScalar(on * 2.1); legends.setColorAt(i, tmpC);
    tmpC.multiplyScalar(0.4); under.setColorAt(i, tmpC);
  });
  legends.instanceColor.needsUpdate = true; under.instanceColor.needsUpdate = true;
  const kbOn = smooth(T_KEY + 0.5, T_KEY + 0.8, t);
  mouseGlow.material.color.copy(hue(0.8 + 0.08 * Math.sin(t * 0.7), 0.55)).multiplyScalar(0.9 * kbOn);
  mouseLogo.material.color.copy(hue(0.6, 0.6)).multiplyScalar(1.2 * kbOn);
  hpRings.forEach((r) => r.material.color.copy(hue(0.78 + 0.05 * Math.sin(t), 0.55)).multiplyScalar(1.1 * ledOn));
  const fa = fanAngle(t), fs = fanSpeed(t);
  fans.forEach((f, i) => { f.blades.rotation.z = fa * (i % 2 ? 1 : 1.07) + i; f.blur.material.opacity = 0.75 * fs; f.bladeMat.opacity = 0.9 - 0.55 * fs; });
  rgbParts.forEach(({ m, phase }) => m.material.color.copy(hue(0.72 + 0.2 * Math.sin(phase * 6 - t * 0.8), 0.6)).multiplyScalar(1.3 * caseOn));
  caseTop.color.copy(hue(0.78 + 0.06 * Math.sin(t * 0.8))); caseTop.intensity = 14 * caseOn; caseFront.color.copy(hue(0.55 + 0.05 * Math.sin(t))); caseFront.intensity = 6 * caseOn; caseOut.color.copy(hue(0.74)); caseOut.intensity = 2.5 * caseOn;
  psuLogo.material.color.setRGB(1.2, 1.1, 1.6).multiplyScalar(caseOn); gpuTag.material.color.setScalar(1.3 * caseOn);
  drawPump(t, caseOn);
  const ledCol = hue(0.74 + 0.05 * Math.sin(t * 0.4), 0.55);
  ledStrip.material.color.copy(ledCol).multiplyScalar(2.5 * ledOn); ledLight.color.copy(ledCol); ledLight.intensity = 9 * ledOn; ledLight2.color.copy(ledCol); ledLight2.intensity = 4 * ledOn;
  hexes.forEach(({ glow, i }) => { const on = smooth(T_LED + 0.15 * i, T_LED + 0.15 * i + 0.5, t); glow.material.color.copy(hue(0.7 + i * 0.04 - t * 0.05, 0.55)).multiplyScalar(1.8 * on * (0.75 + 0.25 * Math.sin(t * 1.3 + i))); });
  const sl = Math.max(slatOn, 0.35 * ledOn);
  slatLed.material.color.setRGB(2.6, 1.7, 1.0).multiplyScalar(sl); slatLight.intensity = 22 * sl;
  shelfLed.material.color.setRGB(2.2, 1.6, 1.0).multiplyScalar(lampOn); shelfLight.intensity = 10 * lampOn;
  mons.forEach((m, k) => { const lv = monsOn[k]; m.mat.color.setScalar(Math.min(1.25, lv) * 1.05); m.light.intensity = 5.5 * Math.min(1.2, lv); drawScreen(m, t, lv > 0 ? t - ON[m.id] : 0); });
  barGlow.material.color.setRGB(2.4, 2.1, 1.7).multiplyScalar(barOn); barLight.intensity = 14 * barOn;
  lampLight.intensity = 4.2 * lampOn; bulb.material.color.setRGB(2.2, 1.5, 0.85).multiplyScalar(lampOn);
  rainGroup.children.forEach((d) => { d.position.y = 1.1 + ((d.userData.y0 - 1.1 - t * d.userData.sp * 0.5) % 1.1 + 1.1) % 1.1; });
  for (let i = 0; i < DUST; i++) {
    dustPos[i * 3] = dustBase[i * 3] + 0.05 * Math.sin(t * 0.21 + i * 1.7);
    dustPos[i * 3 + 1] = dustBase[i * 3 + 1] + 0.04 * Math.sin(t * 0.17 + i * 0.9) - (t * 0.004 * (1 + (i % 5))) % 0.3;
    dustPos[i * 3 + 2] = dustBase[i * 3 + 2] + 0.05 * Math.cos(t * 0.19 + i * 1.3);
  }
  dustGeo.attributes.position.needsUpdate = true; dust.material.opacity = 0.35 + 0.35 * anyMon;
  steam.forEach((s, i) => { const p = (t * 0.15 + i / steam.length) % 1; s.position.set(0.014 * Math.sin(t * 1.4 + i * 2.1) * (0.3 + p) + 0.01 * Math.sin(p * 9 + i), 0.095 + p * 0.24, 0.01 * Math.cos(t * 1.1 + i)); const sc = 0.018 + 0.065 * p; s.scale.set(sc, sc, sc); s.material.opacity = 0.13 * Math.sin(Math.PI * p) * (0.5 + 0.5 * Math.max(lampOn, anyMon)); });
  const S = shot(t);
  camera.position.copy(S.pos); camera.fov = S.fov; camera.updateProjectionMatrix(); camera.lookAt(S.tgt);
  camera.rotation.z += 0.0025 * Math.sin(t * 0.9); camera.position.y += 0.0015 * Math.sin(t * 1.3);
  bokeh.uniforms.focus.value = camera.position.distanceTo(S.focus); bokeh.uniforms.aperture.value = S.ap; bokeh.uniforms.maxblur.value = 0.012;
  bloom.strength = 0.45 + 0.25 * Math.max(caseOn, anyMon);
  let dip = 0; [CUT1, CUT2, CUT3, CUT4, CUT5].forEach((c) => { dip = Math.max(dip, 1 - clamp(Math.abs(t - c) / 0.12)); });
  grade.uniforms.uFade.value = Math.max(1 - smooth(0, 1.2, t), dip * 0.85, 0.5 * smooth(T_TITLE - 0.3, T_TITLE + 0.6, t), smooth(DUR - 1.1, DUR - 0.1, t));
  grade.uniforms.uTime.value = Math.floor(t * 30); grade.uniforms.uFlash.value = 0.25 * th;
  const tt = smooth(T_TITLE, T_TITLE + 0.9, t) * (1 - smooth(DUR - 1.3, DUR - 0.5, t));
  titleEl.style.opacity = String(tt); titleEl.style.transform = `translateY(${(1 - easeOut((t - T_TITLE) / 1.2)) * 16}px)`;
  composer.render();
}

window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
document.fonts.ready.then(() => { renderAt(window.__hfThreeTime || 0); if (window.__setupReady) window.__setupReady(); });
