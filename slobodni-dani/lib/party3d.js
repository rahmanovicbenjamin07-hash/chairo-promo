/* lib/party3d.js — "Slobodni dani": Mama's birthday party in real 3D (Three.js: PBR, soft shadows, depth of field, bloom, grade).
   renderAt(t) poses everything from the clock and renders #gl (1080×1920) behind the DOM overlays (the 2D phones, the brand turn).
     BG      behind the phones: the warm party, blurred (the DOM filter blurs it further)
     VAŽNO   the phone drops away: a dolly over the table onto the cake (the MAMA topper, the candles)
     TURN    a slow drift (darkened by the DOM)
     DIVE    the top-down shot onto Kenan's phone lying on the table ("Neradni dan" on its screen) → the pull-back to the cake,
             confetti falls
   Alive all the time: candle flames flicker, balloons bob, fairy lights twinkle, snow falls outside the window.
   Everything is a pure function of t (seeded randomness only). */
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
const W = 1080, H = 1920, PR = 1.5;

/* ================= helpers ================= */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, p) => a + (b - a) * p;
const smooth = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
function rng(seed) { let s = seed | 0; return () => { s = (s + 0x6d2b79f5) | 0; let q = Math.imul(s ^ (s >>> 15), 1 | s); q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296; }; }
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const TEX = [];
function canvasTex(w, h, draw, opts = {}) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const g = cv.getContext("2d"); draw(g, w, h);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = opts.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace; tex.anisotropy = 8;
  if (opts.repeat) { tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(opts.repeat[0], opts.repeat[1]); }
  if (opts.redraw) TEX.push(() => { g.clearRect(0, 0, w, h); draw(g, w, h); tex.needsUpdate = true; });   // text: drawn again once the fonts are in
  return tex;
}
function noiseFill(g, w, h, seed, base, amp, n = 40000, size = 2) {
  const r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { const v = (r() - 0.5) * amp; g.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`; g.fillRect(r() * w, r() * h, size, size); }
}
const rrect = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };

/* ================= renderer, scene, camera ================= */
const canvas = document.getElementById("gl");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: true });
renderer.setPixelRatio(PR); renderer.setSize(W, H, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
RectAreaLightUniformsLib.init();
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x120c08);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.35;
const camera = new THREE.PerspectiveCamera(40, W / H, 0.02, 60);

/* ================= textures ================= */
const woodDraw = (base, light, dark, seed) => (g, w, h) => {
  const r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 240; i++) {
    const y = r() * h, a = 0.03 + r() * 0.09, amp = 3 + r() * 12, f = 0.002 + r() * 0.006;
    g.strokeStyle = r() > 0.45 ? `rgba(${dark},${a})` : `rgba(${light},${a * 0.8})`; g.lineWidth = 0.8 + r() * 3;
    g.beginPath(); for (let x = 0; x <= w; x += 12) g.lineTo(x, y + Math.sin(x * f + i) * amp); g.stroke();
  }
};
const T = {
  floor: canvasTex(1024, 1024, (g, w, h) => {
    woodDraw("#8a6040", "220,170,120", "40,20,8", 5)(g, w, h);
    g.strokeStyle = "rgba(30,15,5,.45)"; g.lineWidth = 3; for (let y = 0; y < h; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    const r = rng(9); for (let y = 0; y < h; y += 128) { const x = r() * w; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 128); g.stroke(); }
  }, { repeat: [4, 4] }),
  oak: canvasTex(1024, 512, woodDraw("#b98a5a", "240,200,150", "70,40,15", 11)),
  wall: canvasTex(512, 512, (g, w, h) => noiseFill(g, w, h, 21, "#d9c8b2", 0.05, 26000, 2), { repeat: [4, 2] }),
  slats: canvasTex(1024, 512, (g, w, h) => {
    woodDraw("#9c7048", "230,180,130", "50,28,10", 17)(g, w, h);
    for (let x = 0; x < w; x += 64) { g.fillStyle = "rgba(20,10,3,.55)"; g.fillRect(x, 0, 8, h); }
  }, { repeat: [3, 1] }),
  linen: canvasTex(512, 512, (g, w, h) => {
    noiseFill(g, w, h, 31, "#d6cbb9", 0.05, 30000, 1);
    g.strokeStyle = "rgba(120,100,70,.05)"; g.lineWidth = 1; for (let x = 0; x < w; x += 4) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  }, { repeat: [3, 2] }),
  dot: canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }),
  night: canvasTex(512, 640, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, "#0a1230"); sky.addColorStop(0.65, "#22346a"); sky.addColorStop(1, "#3c4c82"); g.fillStyle = sky; g.fillRect(0, 0, w, h);
    const r = rng(81);
    for (let i = 0; i < 10; i++) { const x = i * 56 - 10, hh = 130 + r() * 170; g.fillStyle = "#0c1430"; g.fillRect(x, h - hh - 60, 50, hh + 60);
      for (let k = 0; k < 12; k++) if (r() > 0.45) { g.fillStyle = r() > 0.5 ? "rgba(255,205,130,.9)" : "rgba(255,230,180,.7)"; g.fillRect(x + 7 + (k % 3) * 14, h - hh - 44 + Math.floor(k / 3) * 28, 7, 11); } }
    g.fillStyle = "#e6ecf6"; g.beginPath(); g.moveTo(0, h - 50); for (let x = 0; x <= w; x += 32) g.lineTo(x, h - 50 - 10 * Math.sin(x * 0.02)); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  }),
  stripe: canvasTex(64, 256, (g, w, h) => { g.fillStyle = "#f6efe2"; g.fillRect(0, 0, w, h); g.fillStyle = "#e46a6a"; for (let y = -64; y < h + 64; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + 40); g.lineTo(w, y + 56); g.lineTo(0, y + 16); g.fill(); } }),
  topper: canvasTex(512, 220, (g, w, h) => {
    g.font = "italic 800 150px 'Plus Jakarta Sans', Georgia, serif"; g.textAlign = "center"; g.textBaseline = "middle";
    const gr = g.createLinearGradient(0, 20, 0, 200); gr.addColorStop(0, "#f1d48a"); gr.addColorStop(0.45, "#c9973a"); gr.addColorStop(1, "#8a5e18");
    g.lineWidth = 14; g.strokeStyle = "#7a5212"; g.strokeText("Mama", w / 2, h / 2 + 6); g.fillStyle = gr; g.fillText("Mama", w / 2, h / 2 + 6);
  }, { redraw: true }),
  /* Kenan's phone on the table: the Raspored with the Saturday off (the same screen the 2D phone dives into) */
  screen: canvasTex(390, 844, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#141414"); bg.addColorStop(1, "#0b0b0b"); g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = "#F2EFE6"; g.font = "600 17px Inter, sans-serif"; g.fillText("18:52", 44, 34);
    g.font = "700 24px Inter, sans-serif"; g.fillText("Raspored", 18, 86);
    Z.rasp.week.forEach(([d, n], i) => { const x = 18 + i * 60, on = i === Z.rasp.sat; g.fillStyle = on ? "#F2EFE6" : "rgba(255,255,255,.08)"; rrect(g, x, 104, 54, 52, 16); g.fill();
      if (on) { g.strokeStyle = "#F5C542"; g.lineWidth = 3; rrect(g, x - 1.5, 102.5, 57, 55, 17); g.stroke(); }
      g.fillStyle = on ? "#141414" : "rgba(242,239,230,.65)"; g.font = "600 11px Inter, sans-serif"; g.textAlign = "center"; g.fillText(d, x + 27, 124);
      g.fillStyle = on ? "#141414" : "#F2EFE6"; g.font = "700 18px Inter, sans-serif"; g.fillText(n, x + 27, 146); g.textAlign = "left"; });
    g.fillStyle = "#F2EFE6"; g.font = "700 15px Inter, sans-serif"; g.fillText(Z.rasp.satDate, 18, 194);
    g.fillStyle = "rgba(245,197,66,.08)"; rrect(g, 18, 222, 354, 170, 24); g.fill(); g.strokeStyle = "rgba(245,197,66,.3)"; g.lineWidth = 1.5; g.stroke();
    g.fillStyle = "rgba(245,197,66,.16)"; rrect(g, 168, 250, 54, 54, 18); g.fill();
    g.strokeStyle = "#F5C542"; g.lineWidth = 3; g.beginPath(); g.arc(195, 277, 9, 0, 7); g.stroke();
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; g.beginPath(); g.moveTo(195 + Math.cos(a) * 14, 277 + Math.sin(a) * 14); g.lineTo(195 + Math.cos(a) * 18, 277 + Math.sin(a) * 18); g.stroke(); }
    g.textAlign = "center"; g.fillStyle = "#F2EFE6"; g.font = "700 21px Inter, sans-serif"; g.fillText(Z.rasp.dayOffTitle, 195, 338);
    g.fillStyle = "rgba(242,239,230,.65)"; g.font = "500 14px Inter, sans-serif"; g.fillText(Z.rasp.dayOffSub, 195, 362); g.textAlign = "left";
  }, { redraw: true }),
};
const LETTERS = "SRETAN ROĐENDAN".split("");
const FLAGC = ["#e8836f", "#e9b949", "#9fbf9a", "#f3ece0", "#d77a9a"];
const flagTex = LETTERS.map((ch, i) => canvasTex(128, 160, (g, w, h) => {
  g.fillStyle = FLAGC[i % FLAGC.length]; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w / 2, h); g.closePath(); g.fill();
  g.fillStyle = "rgba(255,255,255,.12)"; g.fillRect(0, 0, w, 10);
  g.fillStyle = i % FLAGC.length === 3 ? "#8a5a2a" : "#fffaf0"; g.font = "800 66px 'Plus Jakarta Sans', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(ch, w / 2, 56);
}, { redraw: true }));

/* ================= materials ================= */
const M = {
  floor: new THREE.MeshPhysicalMaterial({ map: T.floor, roughness: 0.45, clearcoat: 0.3, clearcoatRoughness: 0.45 }),
  wall: new THREE.MeshStandardMaterial({ map: T.wall, roughness: 0.95 }),
  slats: new THREE.MeshStandardMaterial({ map: T.slats, roughness: 0.6 }),
  oak: new THREE.MeshPhysicalMaterial({ map: T.oak, roughness: 0.45, clearcoat: 0.2, clearcoatRoughness: 0.5 }),
  linen: new THREE.MeshStandardMaterial({ map: T.linen, roughness: 0.9, side: THREE.DoubleSide }),
  ceramic: new THREE.MeshPhysicalMaterial({ color: 0xf7f3ec, roughness: 0.22, clearcoat: 0.7 }),
  sage: new THREE.MeshPhysicalMaterial({ color: 0x8fae95, roughness: 0.35, clearcoat: 0.5 }),
  cream: new THREE.MeshStandardMaterial({ color: 0xfbf1e1, roughness: 0.62 }),
  ganache: new THREE.MeshPhysicalMaterial({ color: 0x5a2c18, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.15 }),
  berry: new THREE.MeshPhysicalMaterial({ color: 0xb81d30, roughness: 0.2, clearcoat: 0.9 }),
  gold: new THREE.MeshStandardMaterial({ color: 0xd9a74a, roughness: 0.28, metalness: 0.95 }),
  candle: new THREE.MeshStandardMaterial({ map: T.stripe, roughness: 0.5 }),
  wick: new THREE.MeshStandardMaterial({ color: 0x1a1410, roughness: 0.9 }),
  flame: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.72, 0.32), toneMapped: false }),
  flameCore: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.95, 0.8), toneMapped: false }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.22, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }),
  juice: new THREE.MeshPhysicalMaterial({ color: 0xe9852c, roughness: 0.1, clearcoat: 1, transparent: true, opacity: 0.85 }),
  stem: new THREE.MeshStandardMaterial({ color: 0x3f6b3a, roughness: 0.7 }),
  tulip: new THREE.MeshPhysicalMaterial({ color: 0xec6d74, roughness: 0.4, sheen: 0.6, sheenColor: new THREE.Color(0xffc0c0) }),
  tulip2: new THREE.MeshPhysicalMaterial({ color: 0xf4c35a, roughness: 0.4, sheen: 0.6, sheenColor: new THREE.Color(0xfff0c0) }),
  giftA: new THREE.MeshStandardMaterial({ color: 0xe0786a, roughness: 0.55 }),
  giftB: new THREE.MeshStandardMaterial({ color: 0x8fae95, roughness: 0.55 }),
  ribbon: new THREE.MeshPhysicalMaterial({ color: 0xf0d08a, roughness: 0.3, clearcoat: 0.8, metalness: 0.3 }),
  ribbonW: new THREE.MeshPhysicalMaterial({ color: 0xfbf6ec, roughness: 0.35, clearcoat: 0.6 }),
  phone: new THREE.MeshPhysicalMaterial({ color: 0x1b1b1f, roughness: 0.25, metalness: 0.6, clearcoat: 1 }),
  string: new THREE.MeshStandardMaterial({ color: 0xf2e8d8, roughness: 0.8 }),
  frame: new THREE.MeshStandardMaterial({ color: 0xefe7da, roughness: 0.6 }),
  lampShade: new THREE.MeshStandardMaterial({ color: 0xfff1d6, emissive: 0xffc27a, emissiveIntensity: 0.9, roughness: 0.9, side: THREE.DoubleSide }),
  dark: new THREE.MeshStandardMaterial({ color: 0x2a221c, roughness: 0.6, metalness: 0.2 }),
};
const BALC = [0xe9b949, 0xe8836f, 0xf3ece0, 0x9fbf9a, 0xd77a9a, 0xe9b949, 0xf3ece0];
const balMat = (col) => new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12, sheen: 0.3, sheenColor: new THREE.Color(0xffffff) });
function mesh(geo, mat, x = 0, y = 0, z = 0, parent = scene, shadow = true) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m; }
const rbox = (w, h, d, r = 0.02, seg = 4) => new RoundedBoxGeometry(w, h, d, seg, r);
const sprite = (map, color, size, parent, x, y, z) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); s.scale.set(size, size, size); s.position.set(x, y, z); parent.add(s); return s; };

/* ================= the room ================= */
const BZ = -2.2, TOP = 0.765;
mesh(new THREE.PlaneGeometry(10, 10), M.floor, 0, 0, 0).rotation.x = -Math.PI / 2;
const wall = mesh(new THREE.PlaneGeometry(10, 3.4), M.wall, 0, 1.7, BZ, scene, false);
const slat = mesh(new THREE.BoxGeometry(1.8, 3.4, 0.03), M.slats, 1.55, 1.7, BZ + 0.016, scene, false);
const lw = mesh(new THREE.PlaneGeometry(6, 3.4), M.wall, -2.6, 1.7, 0.6, scene, false); lw.rotation.y = Math.PI / 2;
/* the window (left on the back wall): the snowy night city, a slim cream frame, snow falling outside */
const WIN = { x: -1.2, y: 1.6, w: 1.05, h: 1.35 };
{
  const G = new THREE.Group(); G.position.set(WIN.x, WIN.y, BZ + 0.005); scene.add(G);
  mesh(new THREE.PlaneGeometry(WIN.w, WIN.h), new THREE.MeshBasicMaterial({ map: T.night, toneMapped: false, color: new THREE.Color(0.85, 0.85, 0.95) }), 0, 0, 0, G, false);
  const fw = 0.05;
  [[0, WIN.h / 2, WIN.w + fw, fw], [0, -WIN.h / 2, WIN.w + fw, fw], [-WIN.w / 2, 0, fw, WIN.h], [WIN.w / 2, 0, fw, WIN.h], [0, 0, 0.025, WIN.h], [0, 0.12, WIN.w, 0.025]].forEach(([x, y, w, h]) => mesh(new THREE.BoxGeometry(w, h, 0.06), M.frame, x, y, 0.03, G));
  mesh(new THREE.BoxGeometry(WIN.w + 0.2, 0.04, 0.16), M.frame, 0, -WIN.h / 2 - 0.04, 0.07, G);
  const r = rng(51), dm = new THREE.SpriteMaterial({ map: T.dot, color: 0xe8eeff, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.85 });
  G.flakes = []; for (let i = 0; i < 70; i++) { const s = new THREE.Sprite(dm); const sz = 0.008 + r() * 0.014; s.scale.set(sz, sz, sz); s.position.set((r() - 0.5) * WIN.w * 0.96, 0, -0.01); s.userData = { y0: r() * WIN.h, sp: 0.08 + r() * 0.12, ph: r() * 6 }; G.add(s); G.flakes.push(s); }
  /* fairy lights along the top of the window */
  G.bulbs = []; const n = 22;
  for (let i = 0; i < n; i++) { const u = i / (n - 1), x = lerp(-WIN.w / 2 - 0.08, WIN.w / 2 + 0.08, u), y = WIN.h / 2 + 0.06 - 0.09 * Math.sin(Math.PI * u * 2 % Math.PI);
    const b = mesh(new THREE.SphereGeometry(0.009, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.8, 0.45), toneMapped: false }), x, y, 0.09, G, false);
    const gl = sprite(T.dot, 0xffc070, 0.09, G, x, y, 0.1); G.bulbs.push({ b, gl, ph: i * 1.7 }); }
  scene.userData.win = G;
}
const winLight = new THREE.RectAreaLight(0x8ea4ff, 0.9, WIN.w, WIN.h); winLight.position.set(WIN.x, WIN.y, BZ + 0.1); winLight.lookAt(WIN.x + 0.6, 0.9, 0); scene.add(winLight);
/* a sideboard + a lamp (right, against the slats) */
{
  mesh(rbox(1.2, 0.75, 0.42, 0.02), M.oak, 1.55, 0.375, BZ + 0.24);
  mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.04, 24), M.gold, 1.2, 0.77, BZ + 0.24);
  mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.4, 8), M.gold, 1.2, 0.97, BZ + 0.24);
  mesh(new THREE.CylinderGeometry(0.11, 0.17, 0.2, 32, 1, true), M.lampShade, 1.2, 1.2, BZ + 0.24, scene, false);
  /* a framed photo on the sideboard */
  const fr = mesh(rbox(0.22, 0.28, 0.02, 0.008), M.gold, 1.75, 0.92, BZ + 0.2); fr.rotation.x = -0.12;
  const ph = mesh(new THREE.PlaneGeometry(0.18, 0.24), new THREE.MeshStandardMaterial({ map: canvasTex(180, 240, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#c9a07a"); gr.addColorStop(1, "#6a4a32"); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(255,230,200,.6)"; g.beginPath(); g.arc(70, 100, 34, 0, 7); g.fill(); g.beginPath(); g.arc(118, 112, 28, 0, 7); g.fill(); g.fillRect(30, 140, 80, 100); g.fillRect(96, 146, 50, 94); }), roughness: 0.4 }), 0, 0, 0.011, fr, false);
}
const lampL = new THREE.PointLight(0xffb066, 1.6, 4, 2); lampL.position.set(1.2, 1.2, BZ + 0.3); scene.add(lampL);

/* ================= the table, the cloth, the chairs ================= */
{
  mesh(rbox(1.9, 0.05, 1.05, 0.015), M.oak, 0, TOP - 0.03, 0);
  [[-0.85, -0.42], [0.85, -0.42], [-0.85, 0.42], [0.85, 0.42]].forEach(([x, z]) => mesh(new THREE.CylinderGeometry(0.025, 0.02, TOP - 0.05, 12), M.oak, x, (TOP - 0.05) / 2, z));
  mesh(rbox(2.02, 0.008, 1.17, 0.004), M.linen, 0, TOP + 0.002, 0);
  /* the cloth hangs down on the long sides, in soft folds */
  const skirt = (w, z, ry) => { const geo = new THREE.PlaneGeometry(w, 0.26, 60, 4); const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.012 * Math.sin(x * 38) * (0.5 - y / 0.26 + 0.5)); } geo.computeVertexNormals();
    const m = mesh(geo, M.linen, 0, TOP - 0.13, z); m.rotation.y = ry; return m; };
  skirt(2.02, 0.585, 0); skirt(2.02, -0.585, Math.PI);
  const sk2 = (x, ry) => { const m = skirt(1.17, 0, ry); m.position.x = x; }; sk2(1.01, Math.PI / 2); sk2(-1.01, -Math.PI / 2);
  /* two modern chairs behind the table */
  [-0.5, 0.5].forEach((x) => { const G = new THREE.Group(); G.position.set(x, 0, -0.85); scene.add(G);
    mesh(rbox(0.44, 0.04, 0.42, 0.012), M.oak, 0, 0.46, 0, G);
    [[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]].forEach(([a, b]) => mesh(new THREE.CylinderGeometry(0.016, 0.013, 0.46, 10), M.oak, a, 0.23, b, G));
    mesh(rbox(0.44, 0.3, 0.035, 0.012), M.oak, 0, 0.82, -0.2, G).rotation.x = -0.08;
    [-0.19, 0.19].forEach((a) => mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.4, 8), M.oak, a, 0.66, -0.2, G)); });
}

/* ================= the cake ================= */
const CAKE = new THREE.Group(); CAKE.position.set(0, TOP, 0); scene.add(CAKE);
const FL = [];
{
  mesh(new THREE.CylinderGeometry(0.045, 0.07, 0.06, 32), M.ceramic, 0, 0.03, 0, CAKE);
  mesh(new THREE.CylinderGeometry(0.21, 0.2, 0.014, 48), M.ceramic, 0, 0.067, 0, CAKE);
  const B = 0.074;
  mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.13, 64), M.cream, 0, B + 0.065, 0, CAKE);
  mesh(new THREE.CylinderGeometry(0.157, 0.157, 0.012, 64), M.ganache, 0, B + 0.13, 0, CAKE);
  /* the drips: capsules hanging off the rim, different lengths */
  const r = rng(12);
  for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2 + r() * 0.08, L = 0.006 + r() * r() * 0.05; const d = mesh(new THREE.CapsuleGeometry(0.009, L, 4, 10), M.ganache, Math.sin(a) * 0.153, B + 0.13 - L / 2, Math.cos(a) * 0.153, CAKE, false); }
  mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.09, 48), M.cream, 0, B + 0.136 + 0.045, 0, CAKE);
  mesh(new THREE.CylinderGeometry(0.107, 0.107, 0.01, 48), M.ganache, 0, B + 0.226, 0, CAKE);
  for (let i = 0; i < 17; i++) { const a = (i / 17) * Math.PI * 2 + r() * 0.1, L = 0.005 + r() * r() * 0.035; mesh(new THREE.CapsuleGeometry(0.008, L, 4, 10), M.ganache, Math.sin(a) * 0.105, B + 0.226 - L / 2, Math.cos(a) * 0.105, CAKE, false); }
  /* cream dollops + berries on the lower tier's ledge */
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2 + 0.1; mesh(new THREE.SphereGeometry(0.016, 14, 10), M.cream, Math.sin(a) * 0.13, B + 0.145, Math.cos(a) * 0.13, CAKE, false);
    if (i % 2 === 0) mesh(new THREE.SphereGeometry(0.011, 12, 10), M.berry, Math.sin(a) * 0.13, B + 0.165, Math.cos(a) * 0.13, CAKE, false); }
  /* the candles around the top, with flames */
  const TY = B + 0.231;
  for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2 + 0.25, x = Math.sin(a) * 0.072, z = Math.cos(a) * 0.072, h = 0.075;
    mesh(new THREE.CylinderGeometry(0.0055, 0.0055, h, 12), M.candle, x, TY + h / 2, z, CAKE);
    mesh(new THREE.CylinderGeometry(0.0009, 0.0009, 0.01, 6), M.wick, x, TY + h + 0.005, z, CAKE, false);
    const f = new THREE.Group(); f.position.set(x, TY + h + 0.012, z); CAKE.add(f);
    const o = mesh(new THREE.SphereGeometry(0.006, 12, 10), M.flame, 0, 0.008, 0, f, false); o.scale.set(1, 2.3, 1);
    const k = mesh(new THREE.SphereGeometry(0.0032, 10, 8), M.flameCore, 0, 0.004, 0.0005, f, false); k.scale.set(1, 1.8, 1);
    const gl = sprite(T.dot, 0xffa64a, 0.07, f, 0, 0.01, 0);
    FL.push({ f, o, gl, ph: i * 2.3 }); }
  /* the topper: "Mama" in gold on two sticks */
  const tp = mesh(new THREE.PlaneGeometry(0.2, 0.086), new THREE.MeshStandardMaterial({ map: T.topper, transparent: true, alphaTest: 0.4, roughness: 0.85, metalness: 0.0, color: new THREE.Color(0.4, 0.37, 0.33), side: THREE.DoubleSide }), 0, TY + 0.17, 0.01, CAKE, false);
  [-0.04, 0.04].forEach((x) => mesh(new THREE.CylinderGeometry(0.0018, 0.0018, 0.11, 6), M.gold, x, TY + 0.07, 0.008, CAKE, false));
  CAKE.userData.topper = tp;
}
const candleL = new THREE.PointLight(0xff9a40, 0.8, 2.2, 2); candleL.position.set(0, TOP + 0.37, 0.16); candleL.castShadow = false; scene.add(candleL);

/* ================= the table setting: plates, glasses, flowers, gifts, Kenan's phone ================= */
{
  [[-0.6, 0.25], [0.62, -0.22], [-0.55, -0.25], [0.2, 0.33]].forEach(([x, z], i) => { mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.012, 40), M.ceramic, x, TOP + 0.008, z);
    if (i < 3) { const fk = mesh(rbox(0.012, 0.004, 0.17, 0.002), M.gold, x + 0.14, TOP + 0.005, z); } });
  [[-0.38, 0.12], [0.45, -0.32], [-0.75, -0.05]].forEach(([x, z]) => { mesh(new THREE.CylinderGeometry(0.034, 0.03, 0.12, 24, 1, true), M.glass, x, TOP + 0.06, z, scene, false);
    mesh(new THREE.CylinderGeometry(0.031, 0.028, 0.08, 24), M.juice, x, TOP + 0.042, z, scene, false); });
  /* tulips in a sage vase (left) */
  const V = new THREE.Group(); V.position.set(-0.42, TOP, -0.22); scene.add(V);
  const vg = new THREE.LatheGeometry([[0, 0], [0.05, 0], [0.065, 0.05], [0.055, 0.13], [0.04, 0.17], [0.045, 0.19]].map(([x, y]) => new THREE.Vector2(x, y)), 40);
  mesh(vg, M.sage, 0, 0, 0, V);
  const r = rng(77);
  for (let i = 0; i < 9; i++) { const a = r() * 6.28, tilt = 0.12 + r() * 0.22, L = 0.24 + r() * 0.1;
    const st = mesh(new THREE.CylinderGeometry(0.0035, 0.0035, L, 6), M.stem, 0, 0, 0, V, false);
    const dir = v3(Math.sin(a) * Math.sin(tilt), Math.cos(tilt), Math.cos(a) * Math.sin(tilt));
    st.position.copy(dir.clone().multiplyScalar(L / 2)).add(v3(0, 0.12, 0)); st.quaternion.setFromUnitVectors(v3(0, 1, 0), dir);
    const hd = mesh(new THREE.SphereGeometry(0.024, 14, 12), i % 3 ? M.tulip : M.tulip2, 0, 0, 0, V, false); hd.scale.set(0.85, 1.25, 0.85); hd.position.copy(dir.clone().multiplyScalar(L)).add(v3(0, 0.13, 0)); hd.quaternion.copy(st.quaternion); }
  /* the gifts (right) */
  const gift = (x, z, w, h, d, mat, rib, ry) => { const G = new THREE.Group(); G.position.set(x, TOP, z); G.rotation.y = ry; scene.add(G);
    mesh(rbox(w, h, d, 0.006), mat, 0, h / 2, 0, G); mesh(rbox(w + 0.004, h + 0.004, 0.022, 0.003), rib, 0, h / 2, 0, G); mesh(rbox(0.022, h + 0.004, d + 0.004, 0.003), rib, 0, h / 2, 0, G);
    [-1, 1].forEach((s) => { const b = mesh(new THREE.TorusGeometry(0.026, 0.008, 10, 24), rib, s * 0.024, h + 0.018, 0, G); b.rotation.set(0, s * 0.4, s * 0.5); b.scale.set(1, 0.7, 0.6); });
    return G; };
  gift(0.66, 0.05, 0.17, 0.13, 0.17, M.giftA, M.ribbon, 0.3);
  gift(0.82, -0.18, 0.12, 0.1, 0.12, M.giftB, M.ribbonW, -0.4);
  gift(0.52, -0.28, 0.1, 0.16, 0.1, M.ribbonW, M.giftA, 0.15);
}
/* Kenan's phone, lying on the table, screen up: the Saturday off */
const PHP = { x: 0.36, z: 0.3, ry: 0 };
const PHN = new THREE.Group(); PHN.position.set(PHP.x, TOP + 0.002, PHP.z); PHN.rotation.y = PHP.ry; scene.add(PHN);
{
  mesh(rbox(0.072, 0.008, 0.152, 0.006), M.phone, 0, 0.004, 0, PHN);
  const s = mesh(new THREE.PlaneGeometry(0.066, 0.143), new THREE.MeshBasicMaterial({ map: T.screen, toneMapped: false, color: new THREE.Color(0.95, 0.95, 0.95) }), 0, 0.0085, 0, PHN, false);
  s.rotation.x = -Math.PI / 2;
}
const phL = new THREE.PointLight(0xdfe6ff, 0.12, 0.5, 2); phL.position.set(PHP.x, TOP + 0.12, PHP.z); scene.add(phL);

/* ================= balloons + the garland ================= */
const BAL = [];
{
  const spots = [[1.0, 2.05, -1.2], [1.28, 1.85, -1.45], [0.78, 1.78, -1.55], [1.15, 2.3, -1.7], [-1.75, 1.95, -1.3], [-1.98, 2.2, -1.6], [-1.55, 1.72, -1.75]];
  const anchors = [[0.66, TOP + 0.15, 0.05], [0.66, TOP + 0.15, 0.05], [0.82, TOP + 0.12, -0.18], [0.66, TOP + 0.15, 0.05], [-0.95, 0.47, -0.85], [-0.95, 0.47, -0.85], [-0.95, 0.47, -0.85]];
  const geo = new THREE.SphereGeometry(0.15, 40, 30), knot = new THREE.ConeGeometry(0.018, 0.03, 12);
  spots.forEach((p, i) => { const G = new THREE.Group(); scene.add(G); const m = balMat(BALC[i]);
    const b = mesh(geo, m, 0, 0, 0, G); b.scale.set(1, 1.17, 1);
    mesh(knot, m, 0, -0.18, 0, G).rotation.x = Math.PI;
    const str = mesh(new THREE.CylinderGeometry(0.0012, 0.0012, 1, 5), M.string, 0, 0, 0, scene, false);
    BAL.push({ G, p: v3(...p), a: v3(...anchors[i]), str, ph: i * 1.31, sp: 0.6 + (i % 3) * 0.17 }); });
}
const GARL = { x0: -0.5, x1: 2.3, y: 2.48, sag: 0.26, z: BZ + 0.06 };
const FLAGS = [];
{
  const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push(v3(lerp(GARL.x0, GARL.x1, u), GARL.y - GARL.sag * Math.sin(Math.PI * u), GARL.z)); }
  const curve = new THREE.CatmullRomCurve3(pts);
  mesh(new THREE.TubeGeometry(curve, 80, 0.003, 6), M.string, 0, 0, 0, scene, false);
  const n = LETTERS.length;
  LETTERS.forEach((ch, i) => { if (ch === " ") return; const u = (i + 0.5) / n, x = lerp(GARL.x0, GARL.x1, u), y = GARL.y - GARL.sag * Math.sin(Math.PI * u);
    const f = mesh(new THREE.PlaneGeometry(0.15, 0.19), new THREE.MeshStandardMaterial({ map: flagTex[i], transparent: true, alphaTest: 0.5, roughness: 0.8, side: THREE.DoubleSide }), x, y - 0.1, GARL.z + 0.01, scene, false);
    f.geometry.translate(0, -0.095 + 0.1, 0); f.position.y = y; f.geometry.translate(0, -0.1, 0);
    f.rotation.z = 0.25 * Math.cos(Math.PI * u) * -1;
    FLAGS.push({ f, ph: i * 0.7 }); });
}

/* ================= confetti: some lying on the cloth; a shower at the payoff ================= */
const CONF_N = 260, CONF = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.014, 0.022), new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0.2, side: THREE.DoubleSide }), CONF_N);
CONF.castShadow = false; CONF.receiveShadow = false; scene.add(CONF);
const CF = []; {
  const r = rng(303), cols = [0xe9b949, 0xe8836f, 0x9fbf9a, 0xd77a9a, 0xf3ece0, 0x7fa7d9], col = new THREE.Color();
  for (let i = 0; i < CONF_N; i++) { const lying = i < 70;
    CF.push({ lying, x: lying ? (r() - 0.5) * 1.8 : (r() - 0.5) * 1.6, z: lying ? (r() - 0.5) * 1.0 : (r() - 0.5) * 1.4 + 0.2, y0: 1.45 + r() * 0.9, sp: 0.32 + r() * 0.3, ph: r() * 6, rx: r() * 6, ry: r() * 6, dl: r() * 0.7, sw: 0.05 + r() * 0.08 });
    col.setHex(cols[i % cols.length]); CONF.setColorAt(i, col); }
  CONF.instanceColor.needsUpdate = true;
}
const _o = new THREE.Object3D();
function poseConfetti(t) {
  CF.forEach((p, i) => {
    if (p.lying) { if (Math.abs(p.x) < 0.24 && Math.abs(p.z) < 0.24) { _o.position.set(0, -5, 0); } else { _o.position.set(p.x, TOP + 0.007, p.z); } _o.rotation.set(-Math.PI / 2, 0, p.rx); _o.scale.setScalar(1); }
    else { const tau = t - c.confetti - p.dl; if (tau < 0) { _o.position.set(0, -5, 0); _o.scale.setScalar(0.001); }
      else { const y = Math.max(TOP + 0.01, p.y0 - tau * p.sp); _o.position.set(p.x + p.sw * Math.sin(tau * 3 + p.ph), y, p.z + 0.03 * Math.cos(tau * 2.4 + p.ph)); _o.rotation.set(p.rx + tau * 5, p.ry + tau * 4, tau * 2); _o.scale.setScalar(1); } }
    _o.updateMatrix(); CONF.setMatrixAt(i, _o.matrix);
  });
  CONF.instanceMatrix.needsUpdate = true;
}

/* ================= lights ================= */
const hemi = new THREE.HemisphereLight(0xffe8d0, 0x3a2a1e, 0.55); scene.add(hemi);
const key = new THREE.SpotLight(0xffd9a8, 5.5, 7, 0.75, 0.7, 1.6); key.position.set(0.9, 3.0, 1.2); key.target.position.set(0, TOP, 0); scene.add(key, key.target);
key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.01; key.shadow.radius = 4;
const pend = new THREE.PointLight(0xffc98a, 0.8, 4, 2); pend.position.set(0, 2.2, 0); scene.add(pend);
const fillL = new THREE.RectAreaLight(0xffe2c0, 1.4, 2.0, 1.2); fillL.position.set(-0.4, 1.6, 2.4); fillL.lookAt(0, 1.0, 0); scene.add(fillL);
const rim = new THREE.PointLight(0x9fb4ff, 0.7, 3.5, 2); rim.position.set(-1.2, 1.9, -1.6); scene.add(rim);

/* ================= post ================= */
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W * PR, H * PR, { samples: 4, type: THREE.HalfFloatType }));
composer.setPixelRatio(PR); composer.setSize(W, H);
composer.addPass(new RenderPass(scene, camera));
const bokeh = new BokehPass(scene, camera, { focus: 2.0, aperture: 0.003, maxblur: 0.012 });
composer.addPass(bokeh);
const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.22, 0.4, 0.95);
composer.addPass(bloom);
composer.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uVig: { value: 0.32 }, uGrain: { value: 0.022 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uVig, uGrain; varying vec2 vUv;
    void main(){ vec3 col = texture2D(tDiffuse, vUv).rgb; vec2 d = vUv - 0.5;
      col = mix(col, col * col * (3.0 - 2.0 * col), 0.16);
      float l = dot(col, vec3(0.299, 0.587, 0.114)); col = mix(vec3(l), col, 1.18); col = clamp(col, 0.0, 1.0);
      col += (1.0 - l) * vec3(-0.004, 0.002, 0.012) + l * vec3(0.02, 0.008, -0.012);
      float v = smoothstep(0.95, 0.25, length(d * vec2(1.0, 0.7))); col *= mix(1.0 - uVig, 1.0, v);
      float n = fract(sin(dot(vUv * vec2(1080.0, 1920.0) + uTime * 91.7, vec2(12.9898, 78.233))) * 43758.5453); col += (n - 0.5) * uGrain;
      gl_FragColor = vec4(col, 1.0); }`,
});
composer.addPass(grade);

/* ================= shots ================= */
const SH_ = (s) => ({ pos: v3(...s[0]), tgt: v3(...s[1]), fov: s[2], ap: s[3] });
const S_ = Object.fromEntries(Object.entries(Z.shots3d).map(([k, s]) => [k, SH_(s)]));
const ease3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const mixS = (A, B, k) => ({ pos: A.pos.clone().lerp(B.pos, k), tgt: A.tgt.clone().lerp(B.tgt, k), fov: lerp(A.fov, B.fov, k), ap: lerp(A.ap, B.ap, k) });
/* an orbit-ish drift around the cake: a = small angle (rad) around the y axis */
const orbitS = (S, a) => { const p = S.pos.clone().sub(S.tgt), cs = Math.cos(a), sn = Math.sin(a); return { pos: v3(p.x * cs + p.z * sn, p.y, -p.x * sn + p.z * cs).add(S.tgt), tgt: S.tgt.clone(), fov: S.fov, ap: S.ap }; };
function shot(t) {
  if (t < c.drop) return orbitS(S_.bg, 0.18 * Math.sin(t * 0.25));
  if (t < c.turn - 0.02) {
    /* the dolly over the table, settling on the cake on "mamin" */
    const k1 = ease3(clamp((t - c.drop) / Math.max(0.5, c.cake - c.drop))), A = mixS(S_.wide, mixS(S_.wide, S_.cake, 0.35), k1);
    const k2 = ease3(clamp((t - c.cake) / 0.9)), S = mixS(A, S_.cake, k2);
    return orbitS(S, 0.12 * (1 - k2) - 0.1 * smooth(c.cake, c.turn, t));
  }
  if (t < c.unturn) return orbitS(S_.wide, -0.2 + 0.1 * smooth(c.turn, c.unturn, t));
  if (t < c.dive) return orbitS(S_.bg, 0.18 * Math.sin(t * 0.25));
  /* the dive: top-down on the phone, the pull-back to the cake (then a slow orbit while the confetti falls) */
  const k = ease3(clamp((t - c.diveEnd + 0.05) / 1.7));
  return orbitS(mixS(S_.phone, S_.end, k), -0.12 * smooth(c.dive + 1.2, DUR, t));
}

/* ================= one frame ================= */
function renderAt(tIn) {
  const t = clamp(tIn, 0, DUR - 1 / 60);
  /* candles: flicker, a little sway */
  let fsum = 0;
  FL.forEach((F, i) => { const fl = 0.85 + 0.1 * Math.sin(t * 13 + F.ph) + 0.06 * Math.sin(t * 29 + F.ph * 1.7);
    F.o.scale.set(1, 2.3 * fl, 1); F.f.rotation.z = 0.08 * Math.sin(t * 3.1 + F.ph); F.f.rotation.x = 0.05 * Math.sin(t * 2.3 + F.ph);
    F.gl.material.opacity = 0.32 + 0.18 * fl; F.gl.scale.setScalar(0.04 + 0.008 * fl); fsum += fl; });
  candleL.intensity = 0.75 * fsum / FL.length;
  /* balloons bob and sway; the strings follow */
  BAL.forEach((B) => { const p = B.p.clone().add(v3(0.03 * Math.sin(t * B.sp + B.ph), 0.035 * Math.sin(t * B.sp * 1.3 + B.ph), 0.02 * Math.cos(t * B.sp * 0.9 + B.ph)));
    B.G.position.copy(p); B.G.rotation.set(0.06 * Math.sin(t * 0.8 + B.ph), 0.3 * Math.sin(t * 0.3 + B.ph), 0.07 * Math.sin(t * 0.7 + B.ph));
    const top = p.clone().add(v3(0, -0.2, 0)), d = top.clone().sub(B.a), L = d.length();
    B.str.position.copy(B.a).add(top).multiplyScalar(0.5); B.str.scale.set(1, L, 1); B.str.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); });
  FLAGS.forEach((F) => { F.f.rotation.y = 0.12 * Math.sin(t * 1.1 + F.ph); });
  /* the window: snow; the fairy lights twinkle */
  const WG = scene.userData.win;
  WG.flakes.forEach((s) => { const d = s.userData, hh = WIN.h; s.position.y = ((d.y0 - t * d.sp) % hh + hh) % hh - hh / 2; s.position.x += 0.0002 * Math.sin(t * 1.3 + d.ph); });
  WG.bulbs.forEach((b) => { const k = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2.6 + b.ph)); b.b.material.color.setRGB(1 * k + 0.2, 0.8 * k + 0.1, 0.45 * k); b.gl.material.opacity = 0.7 * k; });
  poseConfetti(t);
  const S = window.__camOverride ? Object.assign({ ap: 0.0008, fov: 38 }, window.__camOverride, { pos: v3(...window.__camOverride.pos), tgt: v3(...window.__camOverride.tgt) }) : shot(t);
  camera.position.copy(S.pos); camera.fov = S.fov; camera.up.set(0, 1, 0); camera.lookAt(S.tgt);
  camera.rotation.z += 0.003 * Math.sin(t * 0.8); camera.position.y += 0.002 * Math.sin(t * 1.2); camera.updateProjectionMatrix();
  bokeh.uniforms.focus.value = camera.position.distanceTo(S.tgt); bokeh.uniforms.aperture.value = S.ap; bokeh.uniforms.maxblur.value = 0.012;
  grade.uniforms.uTime.value = Math.floor(t * 30);
  composer.render();
}
const _p = new THREE.Vector3();
const onScr = (obj, x, y, z) => { obj.updateWorldMatrix(true, false); _p.set(x, y, z).applyMatrix4(obj.matrixWorld).project(camera); return { x: Math.round((_p.x * 0.5 + 0.5) * W), y: Math.round((-_p.y * 0.5 + 0.5) * H) }; };
window.__shop = { info: () => ({ cake: onScr(CAKE, 0, 0.3, 0), phone: onScr(PHN, 0, 0, 0) }) };
[c.drop + 1, c.turn + 0.5, c.dive + 1.5, 0].forEach((t) => renderAt(t));
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
document.fonts.ready.then(() => { TEX.forEach((f) => f()); renderAt(window.__hfThreeTime || 0); if (window.__worldReady) window.__worldReady(); });
