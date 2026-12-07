/* lib/world3d.js — "Slobodni dani" v2 (user, round 2: "too many phone screens — draw people, show it in other ways; draw Mama,
   more people; the messages looked broken on mobile; draw people as good as possible"). ONE Three.js world, three sets far apart
   (only the set on camera is visible, its own lights with it), rendered into #gl (1080×1920) behind the DOM overlays:
     P  PARTY   (origin)  Mama's birthday: Mama (paper crown, bob, pearls, glasses, a burgundy cardigan), Tata (party hat,
                          moustache), the sister, the kid (party hat), the brother-in-law, and Kenan — or his EMPTY chair
     S  SHOP    (x +40)   Kenan alone in his shop late at night, texting every client on his phone (the problem)
     C  MIRZA   (x −40)   the client on his sofa: his phone lights up (the push), he accepts, thumbs up
     portraits  (x +80)   five client busts, rendered ONCE into the overlay's avatar pictures (the same faces everywhere)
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
import { initPeople } from "./people3d.js";

const Z = window.Z, c = Z.T.cues, DUR = Z.T.total;
const W = 1080, H = 1920, PR = 1.5;

/* ================= helpers ================= */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, p) => a + (b - a) * p;
const smooth = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const bump = (a, b, t) => Math.sin(Math.PI * clamp((t - a) / (b - a)));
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
const rbox = (w, h, d, r = 0.02, seg = 4) => new RoundedBoxGeometry(w, h, d, seg, r);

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

/* the sets: everything is built into PARENT (switched per set) */
const SP = new THREE.Group(), SS = new THREE.Group(), SC = new THREE.Group(), SPT = new THREE.Group();
SS.position.x = 40; SC.position.x = -40; SPT.position.x = 80;
scene.add(SP, SS, SC, SPT);
let PARENT = SP;
function mesh(geo, mat, x = 0, y = 0, z = 0, parent = PARENT, shadow = true) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m; }
const sprite = (map, color, size, parent, x, y, z) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); s.scale.set(size, size, size); s.position.set(x, y, z); parent.add(s); return s; };

const PK = initPeople({ THREE, rbox, canvasTex, noiseFill, rng });
const { makePerson, makeBust, blink, MP, skinMat, hairMat, cloth } = PK;

/* ================= textures ================= */
const woodDraw = (base, light, dark, seed) => (g, w, h) => {
  const r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 240; i++) {
    const y = r() * h, a = 0.03 + r() * 0.09, amp = 3 + r() * 12, f = 0.002 + r() * 0.006;
    g.strokeStyle = r() > 0.45 ? `rgba(${dark},${a})` : `rgba(${light},${a * 0.8})`; g.lineWidth = 0.8 + r() * 3;
    g.beginPath(); for (let x = 0; x <= w; x += 12) g.lineTo(x, y + Math.sin(x * f + i) * amp); g.stroke();
  }
};
const nightDraw = (seed) => (g, w, h) => {
  const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, "#0a1230"); sky.addColorStop(0.65, "#22346a"); sky.addColorStop(1, "#3c4c82"); g.fillStyle = sky; g.fillRect(0, 0, w, h);
  const r = rng(seed);
  for (let i = 0; i < 10; i++) { const x = i * 56 - 10, hh = 130 + r() * 170; g.fillStyle = "#0c1430"; g.fillRect(x, h - hh - 60, 50, hh + 60);
    for (let k = 0; k < 12; k++) if (r() > 0.45) { g.fillStyle = r() > 0.5 ? "rgba(255,205,130,.9)" : "rgba(255,230,180,.7)"; g.fillRect(x + 7 + (k % 3) * 14, h - hh - 44 + Math.floor(k / 3) * 28, 7, 10); } }
  g.fillStyle = "#e6ecf6"; g.beginPath(); g.moveTo(0, h - 50); for (let x = 0; x <= w; x += 32) g.lineTo(x, h - 50 - 10 * Math.sin(x * 0.02)); g.lineTo(w, h); g.lineTo(0, h); g.fill();
};
const T = {
  floor: canvasTex(1024, 1024, (g, w, h) => {
    woodDraw("#8a6040", "220,170,120", "40,20,8", 5)(g, w, h);
    g.strokeStyle = "rgba(30,15,5,.45)"; g.lineWidth = 3; for (let y = 0; y < h; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    const r = rng(9); for (let y = 0; y < h; y += 128) { const x = r() * w; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 128); g.stroke(); }
  }, { repeat: [4, 4] }),
  oak: canvasTex(1024, 512, woodDraw("#b98a5a", "240,200,150", "70,40,15", 11)),
  wall: canvasTex(512, 512, (g, w, h) => noiseFill(g, w, h, 21, "#d9c8b2", 0.05, 26000, 2), { repeat: [4, 2] }),
  slats: canvasTex(1024, 512, (g, w, h) => { woodDraw("#9c7048", "230,180,130", "50,28,10", 17)(g, w, h); for (let x = 0; x < w; x += 64) { g.fillStyle = "rgba(20,10,3,.55)"; g.fillRect(x, 0, 8, h); } }, { repeat: [3, 1] }),
  linen: canvasTex(512, 512, (g, w, h) => { noiseFill(g, w, h, 31, "#d6cbb9", 0.05, 30000, 1); g.strokeStyle = "rgba(120,100,70,.05)"; g.lineWidth = 1; for (let x = 0; x < w; x += 4) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } }, { repeat: [3, 2] }),
  dot: canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }),
  smoke: canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,.55)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }),
  night: canvasTex(512, 640, nightDraw(81)),
  night2: canvasTex(512, 640, nightDraw(93)),
  stripe: canvasTex(64, 256, (g, w, h) => { g.fillStyle = "#f6efe2"; g.fillRect(0, 0, w, h); g.fillStyle = "#e46a6a"; for (let y = -64; y < h + 64; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + 30); g.lineTo(w, y + 44); g.lineTo(0, y + 14); g.fill(); } }),
  /* Kenan's phone on the party table: the Raspored with the Saturday off (the screen the 2D phone dives into) */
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
  /* Kenan's phone in the shop: a light messenger chat (only a glow at this distance) */
  chatScr: canvasTex(195, 422, (g, w, h) => {
    g.fillStyle = "#f4f5f7"; g.fillRect(0, 0, w, h); g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, 46);
    g.fillStyle = "#9FC2B8"; g.beginPath(); g.arc(26, 26, 13, 0, 7); g.fill();
    g.fillStyle = "#1d2a3a"; g.fillRect(46, 18, 60, 8);
    for (let i = 0; i < 5; i++) { const me = i % 2 === 0; g.fillStyle = me ? "#3d8bfd" : "#ffffff"; rrect(g, me ? 70 : 12, 70 + i * 52, 112, 36, 14); g.fill(); }
    g.fillStyle = "#ffffff"; g.fillRect(0, h - 50, w, 50); g.fillStyle = "#e3e5e9"; rrect(g, 12, h - 40, 140, 28, 14); g.fill();
  }),
  /* Mirza's phone: the lock screen (dark), then with the push, then the app (the change drawer) */
  lockScr: canvasTex(195, 422, (g, w, h) => { const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#1c2333"); bg.addColorStop(1, "#0b0e16"); g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(255,255,255,.9)"; g.font = "700 46px Inter, sans-serif"; g.textAlign = "center"; g.fillText("18:42", w / 2, 92); }, { redraw: true }),
  pushScr: canvasTex(195, 422, (g, w, h) => { const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#2a3348"); bg.addColorStop(1, "#11151f"); g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(255,255,255,.9)"; g.font = "700 46px Inter, sans-serif"; g.textAlign = "center"; g.fillText("18:42", w / 2, 92);
    g.fillStyle = "rgba(235,238,245,.92)"; rrect(g, 10, 130, w - 20, 70, 16); g.fill(); g.fillStyle = "#141414"; rrect(g, 20, 142, 30, 30, 8); g.fill();
    g.fillStyle = "#1a1f29"; g.fillRect(60, 146, 100, 8); g.fillStyle = "#5a6070"; g.fillRect(60, 162, 112, 6); g.fillRect(60, 174, 90, 6); }, { redraw: true }),
  appScr: canvasTex(195, 422, (g, w, h) => { g.fillStyle = "#121212"; g.fillRect(0, 0, w, h); g.fillStyle = "#1e1e1e"; rrect(g, 0, 150, w, h - 150, 20); g.fill();
    g.fillStyle = "#F2EFE6"; g.fillRect(14, 172, 120, 10); g.fillStyle = "#2a2a2a"; rrect(g, 14, 196, w - 28, 66, 12); g.fill();
    g.fillStyle = "#F5C542"; g.fillRect(100, 236, 70, 8); g.fillStyle = "#F2EFE6"; rrect(g, w / 2 + 4, h - 70, w / 2 - 18, 30, 15); g.fill(); g.fillStyle = "#333"; rrect(g, 14, h - 70, w / 2 - 18, 30, 15); g.fill(); }),
  okScr: canvasTex(195, 422, (g, w, h) => { g.fillStyle = "#121212"; g.fillRect(0, 0, w, h); g.fillStyle = "#F2EFE6"; g.font = "700 18px Inter, sans-serif"; g.fillText("Termini", 14, 60);
    g.fillStyle = "#222"; rrect(g, 10, 80, w - 20, 58, 14); g.fill(); g.fillStyle = "#F5C542"; g.fillRect(110, 104, 66, 8); g.fillStyle = "#cfcabd"; g.fillRect(50, 98, 50, 8); }),
  /* a wall clock (late at night in the shop) */
  clock: canvasTex(256, 256, (g) => { g.fillStyle = "#f3ede0"; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.fillStyle = "#141414";
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.save(); g.translate(128, 128); g.rotate(a); g.fillRect(-3, -116, 6, 18); g.restore(); } }),
  art1: canvasTex(256, 320, (g, w, h) => { g.fillStyle = "#efe6d6"; g.fillRect(0, 0, w, h); g.fillStyle = "#c8744a"; g.beginPath(); g.arc(110, 140, 70, 0, 7); g.fill(); g.fillStyle = "#2f4a5a"; g.fillRect(120, 160, 90, 110); g.fillStyle = "#e9b949"; g.beginPath(); g.arc(180, 90, 26, 0, 7); g.fill(); }),
  art2: canvasTex(256, 320, (g, w, h) => { g.fillStyle = "#e9e3da"; g.fillRect(0, 0, w, h); g.strokeStyle = "#2a2a2a"; g.lineWidth = 5; g.beginPath(); g.moveTo(40, 250); g.bezierCurveTo(90, 60, 170, 300, 220, 80); g.stroke(); g.fillStyle = "#9fbf9a"; g.beginPath(); g.arc(80, 90, 34, 0, 7); g.fill(); }),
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
  napkin: new THREE.MeshStandardMaterial({ color: 0xe8836f, roughness: 0.9 }),
  cakeSlice: new THREE.MeshStandardMaterial({ color: 0xf3e2c8, roughness: 0.7 }),
};
const BALC = [0xe9b949, 0xe8836f, 0xf3ece0, 0x9fbf9a, 0xd77a9a, 0xe9b949, 0xf3ece0];
const balMat = (col) => new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12, sheen: 0.3, sheenColor: new THREE.Color(0xffffff) });
const screenMat = (map, k = 0.95) => new THREE.MeshBasicMaterial({ map, toneMapped: false, color: new THREE.Color(k, k, k) });
function makePhone(parent, map) {
  const G = new THREE.Group(); parent.add(G);
  mesh(rbox(0.072, 0.008, 0.152, 0.006), M.phone, 0, 0, 0, G);
  const s = mesh(new THREE.PlaneGeometry(0.066, 0.143), screenMat(map), 0, 0.0045, 0, G, false); s.rotation.x = -Math.PI / 2;
  G.screen = s; return G;
}

/* ================= round 3: LIVE phone screens (hi-res canvases, drawn from t) — Kenan's messenger (his thumb does it all),
   Mirza's lock screen + the push + the change card + confirmed. Drawn at 390×844 logical px, ×2. ================= */
const LIVE = [];
function liveTex(w = 390, h = 844, k = 2) {
  const cv = document.createElement("canvas"); cv.width = w * k; cv.height = h * k;
  const g = cv.getContext("2d"), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 16;
  let key = null;
  const L = { tex, draw(newKey, fn) { if (newKey === key) return; key = newKey; g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h); g.textBaseline = "alphabetic"; g.textAlign = "left"; fn(g, w, h); tex.needsUpdate = true; }, reset() { key = null; } };
  LIVE.push(L); return L;
}
const PORTC = {};          // the clients' rendered faces (canvases), filled by capturePortraits()
const LOGO_IMG = new Image();
{
  const src = document.getElementById("logo-src");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="232 262 560 500" fill="none" stroke="#F2EFE6" stroke-width="56" stroke-linecap="round" stroke-linejoin="round">${src ? src.innerHTML : ""}</svg>`;
  LOGO_IMG.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
const FONT = (wt, px) => `${wt} ${px}px Inter, "Segoe UI Emoji", sans-serif`;
function wrapText(g, text, x, y, maxW, lh, maxLines = 9) {
  const words = String(text).split(" "); let line = "", n = 0;
  for (let i = 0; i < words.length; i++) { const test = line ? line + " " + words[i] : words[i];
    if (g.measureText(test).width > maxW && line) { g.fillText(line, x, y + n * lh); n++; line = words[i]; if (n >= maxLines) return n; } else line = test; }
  if (line) { g.fillText(line, x, y + n * lh); n++; }
  return n;
}
function avatar(g, name, col, x, y, r) {
  g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.closePath(); g.fillStyle = col; g.fill(); g.clip();
  if (PORTC[name]) g.drawImage(PORTC[name], x - r, y - r, 2 * r, 2 * r);
  else { g.fillStyle = "#141414"; g.font = FONT(700, r); g.textAlign = "center"; g.fillText(name[0], x, y + r * 0.35); g.textAlign = "left"; }
  g.restore();
}
function statusBar(g, w, clock, dark) {
  g.fillStyle = dark ? "#F2EFE6" : "#111418"; g.font = FONT(600, 15); g.fillText(clock, 30, 32);
  for (let i = 0; i < 4; i++) g.fillRect(w - 92 + i * 6, 28 - i * 3, 4, 4 + i * 3);
  rrect(g, w - 58, 20, 26, 13, 4); g.strokeStyle = g.fillStyle; g.lineWidth = 1.5; g.stroke(); g.fillRect(w - 55, 23, 17, 7);
}
const TICK = (g, x, y, col) => { g.strokeStyle = col; g.lineWidth = 1.8; g.lineCap = "round"; g.lineJoin = "round";
  [[0, 0], [5, 0]].forEach(([dx]) => { g.beginPath(); g.moveTo(x + dx, y - 3); g.lineTo(x + dx + 3, y); g.lineTo(x + dx + 9, y - 7); g.stroke(); }); };

/* ---- Kenan: the messenger ---- */
const CHT = Z.chat, KB_ROWS = ["qwertzuiop", "asdfghjkl", "yxcvbnm"], KB_Y = 586, KW = 33, KG = 5.5;
const keyAt = (r, k) => { const n = KB_ROWS[r].length, x0 = (390 - (n * KW + (n - 1) * KG)) / 2; return { x: x0 + k * (KW + KG) + KW / 2, y: KB_Y + 20 + r * 54 }; };
const SEND = { x: 356, y: 537 };
function drawKeyboard(g, w, h, pressed) {
  g.fillStyle = "#D2D5DB"; g.fillRect(0, KB_Y - 16, w, h - KB_Y + 16);
  KB_ROWS.forEach((row, r) => [...row].forEach((ch, k) => { const p = keyAt(r, k), on = pressed && pressed.r === r && pressed.k === k;
    g.fillStyle = "rgba(0,0,0,.18)"; rrect(g, p.x - KW / 2, p.y - 20 + 1.5, KW, 42, 6); g.fill();
    g.fillStyle = on ? "#AEB3BC" : "#FFFFFF"; rrect(g, p.x - KW / 2, p.y - 20, KW, 42, 6); g.fill();
    g.fillStyle = "#111418"; g.font = FONT(400, 20); g.textAlign = "center"; g.fillText(ch, p.x, p.y + 7); g.textAlign = "left"; }));
  const by = KB_Y + 20 + 3 * 54;
  [[8, 80, "123"], [94, 202, "razmak"], [302, 80, "↵"]].forEach(([x, ww, s], i) => { g.fillStyle = i === 1 ? "#FFFFFF" : "#AEB3BC"; rrect(g, x, by - 20, ww, 42, 6); g.fill();
    g.fillStyle = "#111418"; g.font = FONT(400, 16); g.textAlign = "center"; g.fillText(s, x + ww / 2, by + 6); g.textAlign = "left"; });
  g.fillStyle = "#111418"; rrect(g, 130, h - 12, 130, 5, 3); g.fill();
}
function drawChat(g, w, h, s) {
  /* s = { i, typed (chars in the box), sent (our bubble on), ticks, pressed, slide (0..1 in from the right) } */
  const [nm, col, last, day] = CHT.list[s.i];
  g.save(); g.translate(w * (s.slide || 0), 0);
  g.fillStyle = "#E9EDF2"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, w, 108); g.fillStyle = "rgba(0,0,0,.08)"; g.fillRect(0, 108, w, 1);
  statusBar(g, w, CHT.clock, false);
  g.strokeStyle = "#2F6FDE"; g.lineWidth = 2.6; g.lineCap = "round"; g.beginPath(); g.moveTo(26, 64); g.lineTo(17, 75); g.lineTo(26, 86); g.stroke();
  avatar(g, nm, col, 64, 75, 22);
  g.fillStyle = "#111418"; g.font = FONT(700, 18); g.fillText(nm, 96, 72);
  g.fillStyle = "#3FAE5A"; g.beginPath(); g.arc(100, 88, 3.5, 0, 7); g.fill(); g.fillStyle = "#6B7380"; g.font = FONT(400, 13); g.fillText("na mreži", 108, 92);
  /* the old messages: his, then a day chip */
  g.fillStyle = "rgba(0,0,0,.06)"; rrect(g, 160, 128, 70, 22, 11); g.fill(); g.fillStyle = "#6B7380"; g.font = FONT(600, 11.5); g.textAlign = "center"; g.fillText(day, 195, 143); g.textAlign = "left";
  g.font = FONT(400, 16); const lw = g.measureText(last).width;
  g.fillStyle = "#FFFFFF"; rrect(g, 14, 164, lw + 30, 42, 18); g.fill(); g.fillStyle = "#111418"; g.fillText(last, 29, 191);
  if (s.sent) {
    g.font = FONT(400, 16); const tw = Math.min(250, g.measureText(CHT.msg).width), bw = tw + 30 + 26, bx = w - 14 - bw, by = 224;
    g.fillStyle = "#2F6FDE"; rrect(g, bx, by, bw, 44, 18); g.fill();
    g.fillStyle = "#FFFFFF"; g.fillText(CHT.msg, bx + 15, by + 28);
    if (s.ticks) TICK(g, bx + bw - 24, by + 31, "#CFE0FF");
  }
  /* the input bar + the keyboard */
  g.fillStyle = "#FFFFFF"; g.fillRect(0, 508, w, 62);
  g.fillStyle = "#EEF1F5"; rrect(g, 12, 516, 318, 44, 22); g.fill();
  const txt = s.typed > 0 ? [...CHT.msg].slice(0, s.typed).join("") : "";
  g.font = FONT(400, 16);
  if (txt) { g.fillStyle = "#111418"; g.fillText(txt, 28, 544); const cw = g.measureText(txt).width; g.fillStyle = "#2F6FDE"; g.fillRect(29 + cw, 530, 2, 20); }
  else { g.fillStyle = "#8A919C"; g.fillText("Poruka", 28, 544); }
  g.fillStyle = txt ? "#2F6FDE" : "#B8C2D0"; g.beginPath(); g.arc(SEND.x, SEND.y + 1, 21, 0, 7); g.fill();
  if (s.pressedSend) { g.fillStyle = "rgba(255,255,255,.25)"; g.beginPath(); g.arc(SEND.x, SEND.y + 1, 21, 0, 7); g.fill(); }
  g.strokeStyle = "#FFFFFF"; g.lineWidth = 2.6; g.beginPath(); g.moveTo(SEND.x, SEND.y + 10); g.lineTo(SEND.x, SEND.y - 8); g.moveTo(SEND.x - 7, SEND.y - 1); g.lineTo(SEND.x, SEND.y - 8); g.lineTo(SEND.x + 7, SEND.y - 1); g.stroke();
  drawKeyboard(g, w, h, s.pressed);
  g.restore();
}
/* the chat list ("Poruke"): rows ordered by the newest; replies jump to the top, bold, with an unread badge */
function drawList(g, w, h, rows) {
  /* rows: [{ i, y, text, unread, me, time }] — y already animated */
  g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, w, h);
  statusBar(g, w, CHT.clock, false);
  g.fillStyle = "#111418"; g.font = FONT(800, 32); g.fillText(CHT.title, 18, 96);
  g.fillStyle = "#EEF1F5"; rrect(g, 16, 114, w - 32, 38, 12); g.fill(); g.fillStyle = "#8A919C"; g.font = FONT(400, 15); g.fillText("Pretraži", 44, 139);
  g.strokeStyle = "#8A919C"; g.lineWidth = 1.8; g.beginPath(); g.arc(30, 132, 6, 0, 7); g.moveTo(34.5, 136.5); g.lineTo(38, 140); g.stroke();
  rows.slice().sort((a, b) => (a.alpha || 1) - (b.alpha || 1)).reverse().forEach((r) => {
    const [nm, col] = CHT.list[r.i], y = r.y;
    g.save(); g.globalAlpha = r.alpha == null ? 1 : r.alpha; g.translate(r.dx || 0, 0);
    if (r.alpha != null && r.alpha < 1) { g.fillStyle = "#FFFFFF"; g.fillRect(0, y, w, 80); }
    if (r.flash > 0) { g.fillStyle = `rgba(47,111,222,${0.1 * r.flash})`; g.fillRect(0, y, w, 80); }
    avatar(g, nm, col, 46, y + 40, 28);
    g.fillStyle = "#111418"; g.font = FONT(r.unread ? 800 : 700, 17); g.fillText(nm, 88, y + 33);
    g.font = FONT(r.unread ? 600 : 400, 15); g.fillStyle = r.unread ? "#111418" : "#6B7380";
    let tx = r.text, maxW = w - 88 - 60; while (g.measureText(tx).width > maxW && tx.length > 4) tx = tx.slice(0, -2);
    if (tx !== r.text) tx = tx.trimEnd() + "…";
    if (r.me) { TICK(g, 88, y + 58, "#2F6FDE"); g.fillText(tx, 106, y + 59); } else g.fillText(tx, 88, y + 59);
    g.fillStyle = r.unread ? "#2F6FDE" : "#8A919C"; g.font = FONT(r.unread ? 700 : 400, 13); g.textAlign = "right"; g.fillText(r.time, w - 18, y + 32);
    if (r.unread) { g.fillStyle = "#2F6FDE"; g.beginPath(); g.arc(w - 30, y + 54, 12, 0, 7); g.fill(); g.fillStyle = "#FFFFFF"; g.font = FONT(700, 13); g.textAlign = "center"; g.fillText(String(r.unread), w - 30, y + 59); }
    g.textAlign = "left";
    g.fillStyle = "rgba(0,0,0,.06)"; g.fillRect(88, y + 79, w - 88, 1);
    g.restore();
  });
}

/* ---- Mirza: the lock screen, the push (send-push copy), the change card, confirmed ---- */
const LKC = Z.lockC, CHG = Z.change;
function drawLock(g, w, h, s) {
  /* s = { on (screen awake 0..1), push (0..1 slide in), pressed } */
  const bg = g.createLinearGradient(0, 0, w, h); bg.addColorStop(0, "#38456a"); bg.addColorStop(0.55, "#1b2238"); bg.addColorStop(1, "#0b0e18"); g.fillStyle = bg; g.fillRect(0, 0, w, h);
  const gl = g.createRadialGradient(300, 690, 10, 300, 690, 330); gl.addColorStop(0, "rgba(120,150,255,.28)"); gl.addColorStop(1, "rgba(120,150,255,0)"); g.fillStyle = gl; g.fillRect(0, 0, w, h);
  statusBar(g, w, "", true);
  g.fillStyle = "rgba(255,255,255,.92)"; g.textAlign = "center"; g.font = FONT(300, 16); g.fillText(LKC.date, w / 2, 112);
  g.font = FONT(700, 88); g.fillText(LKC.clock, w / 2, 196); g.textAlign = "left";
  if (s.push > 0) {
    const y0 = 236 - 40 * (1 - s.push), x = 14, bw = w - 28;
    g.save(); g.globalAlpha = Math.min(1, s.push * 1.5);
    g.font = FONT(400, 15); const lines = (() => { let n = 0; const words = LKC.body.split(" "); let line = ""; for (const wd of words) { const tt = line ? line + " " + wd : wd; if (g.measureText(tt).width > bw - 82 && line) { n++; line = wd; } else line = tt; } return n + 1; })();
    const bh = 70 + lines * 20;
    g.fillStyle = s.pressed ? "rgba(225,228,236,.96)" : "rgba(244,245,249,.95)"; rrect(g, x, y0, bw, bh, 24); g.fill();
    g.fillStyle = "#141414"; rrect(g, x + 14, y0 + 16, 46, 46, 12); g.fill();
    if (LOGO_IMG.complete && LOGO_IMG.naturalWidth) g.drawImage(LOGO_IMG, x + 20, y0 + 24, 34, 30);
    g.fillStyle = "#5A6070"; g.font = FONT(600, 13); g.fillText("CHAIRO", x + 72, y0 + 30); g.textAlign = "right"; g.font = FONT(400, 13); g.fillText("sada", x + bw - 16, y0 + 30); g.textAlign = "left";
    g.fillStyle = "#111418"; g.font = FONT(700, 16.5); g.fillText(LKC.title, x + 72, y0 + 52);
    g.fillStyle = "#2a2f3a"; g.font = FONT(400, 15); wrapText(g, LKC.body, x + 72, y0 + 74, bw - 86, 20);
    g.restore();
  }
  [[60, 772], [330, 772]].forEach(([x, y]) => { g.fillStyle = "rgba(255,255,255,.16)"; g.beginPath(); g.arc(x, y, 24, 0, 7); g.fill(); });
  g.fillStyle = "rgba(255,255,255,.85)"; rrect(g, 130, h - 12, 130, 5, 3); g.fill();
  if (s.on < 1) { g.fillStyle = `rgba(0,0,0,${0.82 * (1 - s.on)})`; g.fillRect(0, 0, w, h); }
}
const PRI = { x: 288, y: 588 }, PUSHC = { x: 195, y: 300 };
function drawChange(g, w, h, s) {
  /* s = { in (0..1 the card rising), pressed (Prihvati), ok (0..1 confirmed) } */
  g.fillStyle = "#0E0E0E"; g.fillRect(0, 0, w, h);
  statusBar(g, w, LKC.clock, true);
  g.fillStyle = "#F2EFE6"; g.font = FONT(800, 30); g.fillText(CHG.after.title, 18, 96);
  g.fillStyle = "rgba(242,239,230,.55)"; g.font = FONT(600, 13); g.fillText(CHG.after.cat.toUpperCase(), 18, 136);
  /* the booking card behind (Sub 12.12. → Pon 14.12. once accepted) */
  const ok = s.ok || 0;
  g.fillStyle = "#1B1B1B"; rrect(g, 16, 150, w - 32, 92, 22); g.fill();
  if (ok > 0) { g.strokeStyle = `rgba(245,197,66,${ok})`; g.lineWidth = 2.5; rrect(g, 16, 150, w - 32, 92, 22); g.stroke(); }
  g.fillStyle = "#F2EFE6"; g.font = FONT(700, 18); g.fillText(CHG.after.card[0], 36, 186);
  g.fillStyle = "rgba(242,239,230,.6)"; g.font = FONT(400, 14); g.fillText(CHG.after.card[1], 36, 210);
  g.textAlign = "right"; g.font = FONT(700, 16);
  if (ok > 0.5) { g.fillStyle = "#F5C542"; g.fillText(CHG.after.card[2], w - 34, 198); }
  else { g.fillStyle = "#F2EFE6"; g.fillText("Sub 12.12. u 09:00", w - 34, 198); }
  g.textAlign = "left";
  if (ok > 0) { const cx = w / 2, cy = 330, r = 40 * Math.min(1, ok * 1.3);
    g.fillStyle = "#F2EFE6"; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill();
    g.strokeStyle = "#141414"; g.lineWidth = 6; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(cx - 16, cy + 1); g.lineTo(cx - 4, cy + 13); g.lineTo(cx + 18, cy - 12); g.stroke();
    g.globalAlpha = ok; g.fillStyle = "#F2EFE6"; g.textAlign = "center"; g.font = FONT(800, 24); g.fillText(CHG.after.card[2], cx, 410); g.fillStyle = "rgba(242,239,230,.6)"; g.font = FONT(400, 15); g.fillText(`${CHG.after.card[0]} · ${CHG.after.card[1]}`, cx, 436); g.textAlign = "left"; g.globalAlpha = 1; }
  /* the change sheet */
  const k = s.in || 0; if (k <= 0 || ok >= 1) return;
  g.fillStyle = `rgba(0,0,0,${0.55 * k * (1 - ok)})`; g.fillRect(0, 0, w, h);
  g.save(); g.globalAlpha = 1 - ok; g.translate(0, 340 * (1 - k) + 60 * ok);
  const y0 = 262;
  g.fillStyle = "#1E1E1E"; rrect(g, 10, y0, w - 20, 372, 30); g.fill(); g.strokeStyle = "rgba(255,255,255,.07)"; g.lineWidth = 1.5; g.stroke();
  g.fillStyle = "rgba(242,239,230,.55)"; g.font = FONT(600, 13); g.fillText(CHG.cat.toUpperCase(), 32, y0 + 38);
  g.fillStyle = "#F2EFE6"; g.font = FONT(800, 22); wrapText(g, CHG.title, 32, y0 + 70, w - 64, 28, 2);
  g.fillStyle = "#151515"; rrect(g, 26, y0 + 118, w - 52, 108, 18); g.fill();
  g.fillStyle = "rgba(242,239,230,.6)"; g.font = FONT(500, 15); g.fillText(CHG.now[0], 44, y0 + 158); g.fillText(CHG.neu[0], 44, y0 + 206);
  g.fillStyle = "rgba(255,255,255,.07)"; g.fillRect(44, y0 + 172, w - 88, 1);
  g.textAlign = "right"; g.font = FONT(600, 16); g.fillStyle = "rgba(242,239,230,.5)"; g.fillText(CHG.now[1], w - 44, y0 + 158);
  const ow = g.measureText(CHG.now[1]).width; g.fillRect(w - 44 - ow, y0 + 152, ow, 1.6);
  g.fillStyle = "#F5C542"; g.font = FONT(800, 17); g.fillText(CHG.neu[1], w - 44, y0 + 206); g.textAlign = "left";
  g.fillStyle = "rgba(242,239,230,.5)"; g.font = FONT(400, 13); wrapText(g, CHG.msg, 32, y0 + 256, w - 64, 18, 2);
  const by = PRI.y - 26;
  g.fillStyle = "#2A2A2A"; rrect(g, 26, by, 160, 52, 26); g.fill(); g.fillStyle = "#F2EFE6"; g.font = FONT(700, 17); g.textAlign = "center"; g.fillText(CHG.decline, 106, by + 32);
  g.fillStyle = s.pressed ? "#D9D5CB" : "#F2EFE6"; rrect(g, 204, by, 160, 52, 26); g.fill();
  g.fillStyle = "#141414"; g.fillText(CHG.accept, PRI.x + 12, by + 32); g.textAlign = "left";
  g.strokeStyle = "#141414"; g.lineWidth = 2.6; g.lineCap = "round"; g.beginPath(); g.moveTo(236, by + 26); g.lineTo(242, by + 32); g.lineTo(252, by + 20); g.stroke();
  g.restore();
}

const KL = liveTex(), ML = liveTex();

/* =====================================================================================================================
   P — THE PARTY (origin): the room, the table for six, the cake, the family
   ===================================================================================================================== */
PARENT = SP;
const BZ = -2.2, TOP = 0.765, TZ = -0.55;
mesh(new THREE.PlaneGeometry(10, 10), M.floor, 0, 0, 0).rotation.x = -Math.PI / 2;
mesh(new THREE.PlaneGeometry(10, 3.4), M.wall, 0, 1.7, BZ, SP, false);
mesh(new THREE.BoxGeometry(1.8, 3.4, 0.03), M.slats, 1.55, 1.7, BZ + 0.016, SP, false);
{ const lw = mesh(new THREE.PlaneGeometry(6, 3.4), M.wall, -2.6, 1.7, 0.6, SP, false); lw.rotation.y = Math.PI / 2; }
const WIN = { x: -1.2, y: 1.6, w: 1.05, h: 1.35 };
function makeWindow(parent, x, y, z, w, h, tex, ry = 0) {
  const G = new THREE.Group(); G.position.set(x, y, z); G.rotation.y = ry; parent.add(G);
  mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, color: new THREE.Color(0.85, 0.85, 0.95) }), 0, 0, 0, G, false);
  const fw = 0.05;
  [[0, h / 2, w + fw, fw], [0, -h / 2, w + fw, fw], [-w / 2, 0, fw, h], [w / 2, 0, fw, h], [0, 0, 0.025, h], [0, 0.12, w, 0.025]].forEach(([a, b, ww, hh]) => mesh(new THREE.BoxGeometry(ww, hh, 0.06), M.frame, a, b, 0.03, G));
  mesh(new THREE.BoxGeometry(w + 0.2, 0.04, 0.16), M.frame, 0, -h / 2 - 0.04, 0.07, G);
  const r = rng(51), dm = new THREE.SpriteMaterial({ map: T.dot, color: 0xe8eeff, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.85 });
  G.flakes = []; G.hh = h;
  for (let i = 0; i < 70; i++) { const s = new THREE.Sprite(dm); const sz = 0.008 + r() * 0.014; s.scale.set(sz, sz, sz); s.position.set((r() - 0.5) * w * 0.96, 0, -0.01); s.userData = { y0: r() * h, sp: 0.08 + r() * 0.12, ph: r() * 6, x0: s.position.x }; G.add(s); G.flakes.push(s); }
  return G;
}
const WINP = makeWindow(SP, WIN.x, WIN.y, BZ + 0.005, WIN.w, WIN.h, T.night);
WINP.bulbs = [];
for (let i = 0; i < 22; i++) { const u = i / 21, x = lerp(-WIN.w / 2 - 0.08, WIN.w / 2 + 0.08, u), y = WIN.h / 2 + 0.06 - 0.09 * Math.sin(Math.PI * u * 2 % Math.PI);
  const b = mesh(new THREE.SphereGeometry(0.009, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.8, 0.45), toneMapped: false }), x, y, 0.09, WINP, false);
  const gl = sprite(T.dot, 0xffc070, 0.09, WINP, x, y, 0.1); WINP.bulbs.push({ b, gl, ph: i * 1.7 }); }
{ const wl = new THREE.RectAreaLight(0x8ea4ff, 0.9, WIN.w, WIN.h); wl.position.set(WIN.x, WIN.y, BZ + 0.1); wl.lookAt(WIN.x + 0.6, 0.9, 0); SP.add(wl); }
/* a sideboard + a lamp + a family photo (right, against the slats); the gifts on the floor in front of it */
{
  mesh(rbox(1.2, 0.75, 0.42, 0.02), M.oak, 1.55, 0.375, BZ + 0.24);
  mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.04, 24), M.gold, 1.2, 0.77, BZ + 0.24);
  mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.4, 8), M.gold, 1.2, 0.97, BZ + 0.24);
  mesh(new THREE.CylinderGeometry(0.11, 0.17, 0.2, 32, 1, true), M.lampShade, 1.2, 1.2, BZ + 0.24, SP, false);
  const fr = mesh(rbox(0.22, 0.28, 0.02, 0.008), M.gold, 1.75, 0.92, BZ + 0.2); fr.rotation.x = -0.12;
  const ph = mesh(new THREE.PlaneGeometry(0.18, 0.24), new THREE.MeshStandardMaterial({ map: canvasTex(180, 240, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#c9a07a"); gr.addColorStop(1, "#6a4a32"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    [[60, 120, "#e2b9a0"], [120, 110, "#c99a80"]].forEach(([x, y, col]) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, 24, 0, 7); g.fill(); g.fillStyle = "#3a2a20"; g.fillRect(x - 34, y + 30, 68, 90); }); }), roughness: 0.4 }), 1.75, 0.92, BZ + 0.212, SP, false);
  ph.rotation.x = -0.12;
}
const lampL = new THREE.PointLight(0xffb066, 1.6, 4, 2); lampL.position.set(1.2, 1.2, BZ + 0.3); SP.add(lampL);
function gift(x, y, z, w, h, d, mat, rib, ry, parent = SP) { const G = new THREE.Group(); G.position.set(x, y, z); G.rotation.y = ry; parent.add(G);
  mesh(rbox(w, h, d, 0.006), mat, 0, h / 2, 0, G); mesh(rbox(w + 0.004, h + 0.004, 0.022, 0.003), rib, 0, h / 2, 0, G); mesh(rbox(0.022, h + 0.004, d + 0.004, 0.003), rib, 0, h / 2, 0, G);
  [-1, 1].forEach((s) => { const b = mesh(new THREE.TorusGeometry(0.026, 0.008, 10, 24), rib, s * 0.024, h + 0.018, 0, G); b.rotation.set(0, s * 0.4, s * 0.5); b.scale.set(1, 0.7, 0.6); });
  return G; }
gift(1.25, 0, -1.55, 0.3, 0.24, 0.3, M.giftA, M.ribbon, 0.3);
gift(1.62, 0, -1.5, 0.22, 0.18, 0.22, M.giftB, M.ribbonW, -0.4);
gift(1.42, 0.24, -1.56, 0.16, 0.14, 0.16, M.ribbonW, M.giftA, 0.15);

/* the table, the cloth */
{
  mesh(rbox(0.95, 0.05, 1.9, 0.015), M.oak, 0, TOP - 0.03, TZ);
  [[-0.4, TZ - 0.85], [0.4, TZ - 0.85], [-0.4, TZ + 0.85], [0.4, TZ + 0.85]].forEach(([x, z]) => mesh(new THREE.CylinderGeometry(0.025, 0.02, TOP - 0.05, 12), M.oak, x, (TOP - 0.05) / 2, z));
  mesh(rbox(1.07, 0.008, 2.02, 0.004), M.linen, 0, TOP + 0.002, TZ);
  const skirt = (w, z, ry) => { const geo = new THREE.PlaneGeometry(w, 0.26, 60, 4); const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.012 * Math.sin(x * 38) * (0.5 - y / 0.26 + 0.5)); } geo.computeVertexNormals();
    const m = mesh(geo, M.linen, 0, TOP - 0.13, z); m.rotation.y = ry; return m; };
  skirt(1.07, TZ + 1.01, 0); skirt(1.07, TZ - 1.01, Math.PI);
  const sk2 = (x, ry) => { const m = skirt(2.02, TZ, ry); m.position.x = x; }; sk2(0.535, Math.PI / 2); sk2(-0.535, -Math.PI / 2);
}
/* the seats (x, z, facing): Mama + Kenan behind the table, Tata on the left end, the sister on the right end, the kid + the
   brother-in-law on the near side (their backs to the camera, at the corners) */
const SEAT = { mama: [-0.22, -1.78, 0], ken: [0.28, -1.78, 0], tata: [-0.76, -1.15, Math.PI / 2], sis: [0.76, -1.15, -Math.PI / 2], kid: [-0.76, -0.35, Math.PI / 2], zet: [0.76, -0.35, -Math.PI / 2] };
function chair(x, z, ry) { const G = new THREE.Group(); G.position.set(x, 0, z); G.rotation.y = ry; SP.add(G);
  mesh(rbox(0.44, 0.04, 0.42, 0.012), M.oak, 0, 0.44, 0.05, G);
  [[-0.19, -0.13], [0.19, -0.13], [-0.19, 0.23], [0.19, 0.23]].forEach(([a, b]) => mesh(new THREE.CylinderGeometry(0.016, 0.013, 0.44, 10), M.oak, a, 0.22, b, G));
  mesh(rbox(0.44, 0.3, 0.035, 0.012), M.oak, 0, 0.82, -0.19, G).rotation.x = -0.08;
  [-0.19, 0.19].forEach((a) => mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.4, 8), M.oak, a, 0.64, -0.17, G));
  return G; }
Object.values(SEAT).forEach(([x, z, ry]) => chair(x, z, ry));
/* the place settings: a plate, a fork, a glass of juice in front of every seat (Kenan's: a folded napkin, untouched) */
const local = (seat, lx, lz) => { const [x, z, ry] = seat; return [x + lx * Math.cos(ry) + lz * Math.sin(ry), z - lx * Math.sin(ry) + lz * Math.cos(ry)]; };
Object.entries(SEAT).forEach(([k, s]) => {
  const [px, pz] = local(s, 0, 0.5), [gx, gz] = local(s, 0.2, 0.56), [fx, fz] = local(s, -0.15, 0.5);
  mesh(new THREE.CylinderGeometry(0.105, 0.085, 0.012, 40), M.ceramic, px, TOP + 0.008, pz);
  const fk = mesh(rbox(0.012, 0.004, 0.16, 0.002), M.gold, fx, TOP + 0.005, fz); fk.rotation.y = s[2];
  if (k !== "ken") { mesh(new THREE.CylinderGeometry(0.032, 0.028, 0.11, 24, 1, true), M.glass, gx, TOP + 0.056, gz, SP, false);
  mesh(new THREE.CylinderGeometry(0.029, 0.026, 0.07, 24), M.juice, gx, TOP + 0.037, gz, SP, false); }
  if (k === "ken") { const nk = mesh(rbox(0.1, 0.012, 0.1, 0.004), M.napkin, px, TOP + 0.02, pz); nk.rotation.y = 0.785; }
  else { const sl = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 3, 1, false, 0, Math.PI / 3), M.cakeSlice, px, TOP + 0.04, pz); sl.rotation.y = s[2] + 2; }
});
/* tulips in a sage vase (front left) */
{
  const V = new THREE.Group(); V.position.set(-0.3, TOP, -0.5); SP.add(V);
  const vg = new THREE.LatheGeometry([[0, 0], [0.05, 0], [0.065, 0.05], [0.055, 0.13], [0.04, 0.17], [0.045, 0.19]].map(([x, y]) => new THREE.Vector2(x, y)), 40);
  mesh(vg, M.sage, 0, 0, 0, V);
  const r = rng(77);
  for (let i = 0; i < 9; i++) { const a = r() * 6.28, tilt = 0.12 + r() * 0.22, L = 0.24 + r() * 0.1;
    const st = mesh(new THREE.CylinderGeometry(0.0035, 0.0035, L, 6), M.stem, 0, 0, 0, V, false);
    const dir = v3(Math.sin(a) * Math.sin(tilt), Math.cos(tilt), Math.cos(a) * Math.sin(tilt));
    st.position.copy(dir.clone().multiplyScalar(L / 2)).add(v3(0, 0.12, 0)); st.quaternion.setFromUnitVectors(v3(0, 1, 0), dir);
    const hd = mesh(new THREE.SphereGeometry(0.024, 14, 12), i % 3 ? M.tulip : M.tulip2, 0, 0, 0, V, false); hd.scale.set(0.85, 1.25, 0.85); hd.position.copy(dir.clone().multiplyScalar(L)).add(v3(0, 0.13, 0)); hd.quaternion.copy(st.quaternion); }
}
/* the cake (centre): chocolate drip, cream, berries, 7 candles (they go out when Mama blows) */
const CAKE = new THREE.Group(); CAKE.position.set(0.03, TOP, -0.95); SP.add(CAKE);
const FL = [], SMOKE = [];
{
  mesh(new THREE.CylinderGeometry(0.045, 0.07, 0.06, 32), M.ceramic, 0, 0.03, 0, CAKE);
  mesh(new THREE.CylinderGeometry(0.21, 0.2, 0.014, 48), M.ceramic, 0, 0.067, 0, CAKE);
  const B = 0.074;
  mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.13, 64), M.cream, 0, B + 0.065, 0, CAKE);
  mesh(new THREE.CylinderGeometry(0.157, 0.157, 0.012, 64), M.ganache, 0, B + 0.13, 0, CAKE);
  const r = rng(12);
  for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2 + r() * 0.08, L = 0.006 + r() * r() * 0.05; mesh(new THREE.CapsuleGeometry(0.009, L, 4, 10), M.ganache, Math.sin(a) * 0.153, B + 0.13 - L / 2, Math.cos(a) * 0.153, CAKE, false); }
  mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.09, 48), M.cream, 0, B + 0.136 + 0.045, 0, CAKE);
  mesh(new THREE.CylinderGeometry(0.107, 0.107, 0.01, 48), M.ganache, 0, B + 0.226, 0, CAKE);
  for (let i = 0; i < 17; i++) { const a = (i / 17) * Math.PI * 2 + r() * 0.1, L = 0.005 + r() * r() * 0.035; mesh(new THREE.CapsuleGeometry(0.008, L, 4, 10), M.ganache, Math.sin(a) * 0.105, B + 0.226 - L / 2, Math.cos(a) * 0.105, CAKE, false); }
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2 + 0.1; mesh(new THREE.SphereGeometry(0.016, 14, 10), M.cream, Math.sin(a) * 0.13, B + 0.145, Math.cos(a) * 0.13, CAKE, false);
    if (i % 2 === 0) mesh(new THREE.SphereGeometry(0.011, 12, 10), M.berry, Math.sin(a) * 0.13, B + 0.165, Math.cos(a) * 0.13, CAKE, false); }
  const TY = B + 0.231;
  for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2 + 0.25, x = Math.sin(a) * 0.072, z = Math.cos(a) * 0.072, h = 0.075;
    mesh(new THREE.CylinderGeometry(0.0055, 0.0055, h, 12), M.candle, x, TY + h / 2, z, CAKE);
    mesh(new THREE.CylinderGeometry(0.0009, 0.0009, 0.01, 6), M.wick, x, TY + h + 0.005, z, CAKE, false);
    const f = new THREE.Group(); f.position.set(x, TY + h + 0.012, z); CAKE.add(f);
    const o = mesh(new THREE.SphereGeometry(0.006, 12, 10), M.flame, 0, 0.008, 0, f, false); o.scale.set(1, 2.3, 1);
    const k = mesh(new THREE.SphereGeometry(0.0032, 10, 8), M.flameCore, 0, 0.004, 0.0005, f, false); k.scale.set(1, 1.8, 1);
    const gl = sprite(T.dot, 0xffa64a, 0.07, f, 0, 0.01, 0);
    FL.push({ f, o, gl, ph: i * 2.3, a });
    for (let s = 0; s < 3; s++) { const sm = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.smoke, color: 0xd8d2cc, transparent: true, depthWrite: false, opacity: 0 })); sm.position.set(x, TY + h + 0.02, z); CAKE.add(sm); SMOKE.push({ sm, x, z, y0: TY + h + 0.02, i, s }); }
  }
}
const candleL = new THREE.PointLight(0xff9a40, 0.8, 2.4, 2); candleL.position.set(0.03, TOP + 0.37, -0.8); SP.add(candleL);
/* Kenan's phone, lying in front of his seat, screen up: the Saturday off (the 2D phone dives onto it) */
const PHP = { x: 0.43, z: -1.36 };
const PHN = makePhone(SP, T.screen); PHN.position.set(PHP.x, TOP + 0.006, PHP.z); PHN.rotation.y = 0.2;
const phL = new THREE.PointLight(0xdfe6ff, 0.12, 0.5, 2); phL.position.set(PHP.x, TOP + 0.12, PHP.z); SP.add(phL);
/* balloons + the garland */
const BAL = [];
{
  const spots = [[1.05, 2.0, -1.3], [1.32, 1.82, -1.55], [0.8, 1.76, -1.65], [1.18, 2.28, -1.75], [-1.75, 1.95, -1.3], [-1.98, 2.2, -1.6], [-1.55, 1.72, -1.75]];
  const anchors = [[1.25, 0.25, -1.55], [1.25, 0.25, -1.55], [1.62, 0.19, -1.5], [1.42, 0.39, -1.56], [-1.55, 0.05, -1.62], [-1.55, 0.05, -1.62], [-1.55, 0.05, -1.62]];
  { const wt = mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.06, 24), M.gold, -1.55, 0.03, -1.62); }
  const geo = new THREE.SphereGeometry(0.15, 40, 30), knot = new THREE.ConeGeometry(0.018, 0.03, 12);
  spots.forEach((p, i) => { const G = new THREE.Group(); SP.add(G); const m = balMat(BALC[i]);
    const b = mesh(geo, m, 0, 0, 0, G); b.scale.set(1, 1.17, 1);
    mesh(knot, m, 0, -0.18, 0, G).rotation.x = Math.PI;
    const str = mesh(new THREE.CylinderGeometry(0.0012, 0.0012, 1, 5), M.string, 0, 0, 0, SP, false);
    BAL.push({ G, p: v3(...p), a: v3(...anchors[i]), str, ph: i * 1.31, sp: 0.6 + (i % 3) * 0.17 }); });
}
const GARL = { x0: -1.35, x1: 1.35, y: 2.48, sag: 0.26, z: BZ + 0.06 };
const FLAGS = [];
{
  const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push(v3(lerp(GARL.x0, GARL.x1, u), GARL.y - GARL.sag * Math.sin(Math.PI * u), GARL.z)); }
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.003, 6), M.string, 0, 0, 0, SP, false);
  const n = LETTERS.length;
  LETTERS.forEach((ch, i) => { if (ch === " ") return; const u = (i + 0.5) / n, x = lerp(GARL.x0, GARL.x1, u), y = GARL.y - GARL.sag * Math.sin(Math.PI * u);
    const f = mesh(new THREE.PlaneGeometry(0.15, 0.19), new THREE.MeshStandardMaterial({ map: flagTex[i], transparent: true, alphaTest: 0.5, roughness: 0.8, side: THREE.DoubleSide }), x, y, GARL.z + 0.01, SP, false);
    f.geometry.translate(0, -0.1, 0); f.rotation.z = 0.25 * Math.cos(Math.PI * u) * -1;
    FLAGS.push({ f, ph: i * 0.7 }); });
}
/* confetti: some lying on the cloth; showers on the cheers (the hook) and at the payoff */
const CONF_N = 300, CONF = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.014, 0.022), new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0.2, side: THREE.DoubleSide }), CONF_N);
CONF.castShadow = false; CONF.receiveShadow = false; SP.add(CONF);
const CF = []; {
  const r = rng(303), cols = [0xe9b949, 0xe8836f, 0x9fbf9a, 0xd77a9a, 0xf3ece0, 0x7fa7d9], col = new THREE.Color();
  for (let i = 0; i < CONF_N; i++) { const lying = i < 60;
    CF.push({ lying, x: lying ? (r() - 0.5) * 0.8 : (r() - 0.5) * 1.8, z: lying ? TZ + (r() - 0.5) * 1.8 : (r() - 0.5) * 1.6 - 0.9, y0: 1.5 + r() * 1.0, sp: 0.32 + r() * 0.3, ph: r() * 6, rx: r() * 6, ry: r() * 6, dl: r() * 0.7, sw: 0.05 + r() * 0.08 });
    col.setHex(cols[i % cols.length]); CONF.setColorAt(i, col); }
  CONF.instanceColor.needsUpdate = true;
}
const _o = new THREE.Object3D();
function poseConfetti(t, starts) {
  const s0 = starts.filter((s) => t >= s).pop();
  CF.forEach((p, i) => {
    if (p.lying) { const hide = (Math.hypot(p.x - 0.03, p.z + 0.95) < 0.26 || Math.hypot(p.x + 0.3, p.z + 0.5) < 0.08) || (Math.abs(p.x - PHP.x) < 0.07 && Math.abs(p.z - PHP.z) < 0.11); _o.position.set(p.x, hide ? -5 : TOP + 0.007, p.z); _o.rotation.set(-Math.PI / 2, 0, p.rx); _o.scale.setScalar(1); }
    else { const tau = s0 == null ? -1 : t - s0 - p.dl; if (tau < 0) { _o.position.set(0, -5, 0); _o.scale.setScalar(0.001); }
      else { const y = Math.max(TOP + 0.01, p.y0 - tau * p.sp); _o.position.set(p.x + p.sw * Math.sin(tau * 3 + p.ph), y, p.z + 0.03 * Math.cos(tau * 2.4 + p.ph)); _o.rotation.set(p.rx + tau * 5, p.ry + tau * 4, tau * 2); _o.scale.setScalar(1); } }
    _o.updateMatrix(); CONF.setMatrixAt(i, _o.matrix);
  });
  CONF.instanceMatrix.needsUpdate = true;
}
/* the party's light */
{
  SP.add(new THREE.HemisphereLight(0xffe8d0, 0x3a2a1e, 0.55));
  const key = new THREE.SpotLight(0xffd9a8, 6.5, 8, 0.8, 0.7, 1.6); key.position.set(0.9, 3.0, 1.6); key.target.position.set(0, 1.0, -1.0); SP.add(key, key.target);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.01; key.shadow.radius = 4;
  const pend = new THREE.PointLight(0xffc98a, 0.8, 4, 2); pend.position.set(0, 2.2, -0.9); SP.add(pend);
  const fillL = new THREE.RectAreaLight(0xffe2c0, 1.6, 2.0, 1.2); fillL.position.set(-0.4, 1.6, 2.4); fillL.lookAt(0, 1.1, -1.0); SP.add(fillL);
  const rim = new THREE.PointLight(0x9fb4ff, 0.7, 3.5, 2); rim.position.set(-1.2, 1.9, -1.6); SP.add(rim);
  const faceL = new THREE.PointLight(0xffd2a0, 0.5, 2.2, 2); faceL.position.set(0.05, 1.5, -0.7); SP.add(faceL);
}

/* ---------- the family ---------- */
const lips = MP.lips, lips2 = new THREE.MeshStandardMaterial({ color: 0xa04a52, roughness: 0.45 });
const brow = (hex) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.9 });
const S_ = (k) => ({ x: SEAT[k][0], z: SEAT[k][1], ry: SEAT[k][2] });
const mustard = new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, (g, w, h) => { noiseFill(g, w, h, 47, "#c9962e", 0.08, 8000, 1); g.strokeStyle = "rgba(0,0,0,.07)"; g.lineWidth = 2; for (let x = 0; x < w; x += 8) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } }, { repeat: [3, 3] }), roughness: 0.95 });
const FAM = {
  mama: makePerson(Object.assign(S_("mama"), { parent: SP, fem: true, skin: 0xe2b49a, top: cloth(0x7a2433, "knit"), blouse: cloth(0xf3ead9, "weave", 0.8), necklace: true, pants: cloth(0x2c2a33),
    hairStyle: "bob", hairM: hairMat(0x74503a), crown: true, head: { beard: false, buzz: 0x5a3324, jaw: 0.9, glasses: MP.goldRims, mouthMat: lips, brow: brow(0x4a2a1e) } })),
  ken: makePerson(Object.assign(S_("ken"), { parent: SP, kenan: true, top: mustard, collar: true, shortSleeve: true, pants: cloth(0x26282e) })),
  tata: makePerson(Object.assign(S_("tata"), { parent: SP, skin: 0xd6a98a, top: cloth(0x5d7fa3), collar: true, pants: cloth(0x3a3a40),
    hat: ["#e9b949", "#e8836f", -0.22], head: { bald: true, buzz: 0x9a948c, beard: false, mous: MP.greyMous, glasses: MP.rims, brow: brow(0x8a847c) } })),
  sis: makePerson(Object.assign(S_("sis"), { parent: SP, fem: true, skin: 0xe8c4a8, top: cloth(0x9fbf9a, "weave", 0.8), vneck: true, earrings: true, pants: cloth(0x2b2f38),
    hairStyle: "long", hairM: hairMat(0x2a1a12, true), head: { beard: false, buzz: 0x2a1a12, jaw: 0.88, mouthMat: lips2, brow: brow(0x2a1a12) } })),
  kid: makePerson(Object.assign(S_("kid"), { parent: SP, scale: 0.74, sit: 0.46 / 0.74, headScale: 1.12, skin: 0xf0d2b8, top: cloth(0xc8322b), shortSleeve: true, pants: cloth(0x31435f),
    hat: ["#7fa7d9", "#f3ece0", 0.2], head: { beard: false, buzz: 0x6b4a2e } })),
  zet: makePerson(Object.assign(S_("zet"), { parent: SP, skin: 0xc99a80, top: cloth(0x26344f), collar: true, pants: cloth(0x2b2b30), head: { beard: true, buzz: 0x1a120c } })),
};

/* =====================================================================================================================
   S — THE SHOP at night (x +40): Kenan alone on his barber chair (turned round to us), the phone in his hands
   ===================================================================================================================== */
PARENT = SS;
const MS = {
  floor: new THREE.MeshPhysicalMaterial({ color: 0x77726d, roughness: 0.5, clearcoat: 0.3, clearcoatRoughness: 0.45 }),
  plaster: new THREE.MeshStandardMaterial({ map: canvasTex(512, 512, (g, w, h) => noiseFill(g, w, h, 33, "#d8d1c6", 0.03, 26000, 2), { repeat: [6, 3] }), roughness: 0.95 }),
  leather: new THREE.MeshPhysicalMaterial({ color: 0x1c1c1e, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.35 }),
  chrome: new THREE.MeshStandardMaterial({ color: 0xdfe3e8, roughness: 0.14, metalness: 1 }),
  mirror: new THREE.MeshPhysicalMaterial({ color: 0x23262b, roughness: 0.08, metalness: 0.6, clearcoat: 1 }),
  oakDark: new THREE.MeshStandardMaterial({ color: 0x2a2420, roughness: 0.8 }),
  stone: new THREE.MeshPhysicalMaterial({ color: 0x3a3633, roughness: 0.55, clearcoat: 0.2 }),
  amber: new THREE.MeshPhysicalMaterial({ color: 0x8a4a14, roughness: 0.12, transmission: 0.3, thickness: 0.05, clearcoat: 1 }),
  white: new THREE.MeshStandardMaterial({ color: 0xe9e5dd, roughness: 1 }),
  black: new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.5 }),
  bulb: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.86, 0.62), toneMapped: false }),
};
mesh(new THREE.PlaneGeometry(12, 12), MS.floor, 0, 0, 0, SS, false).rotation.x = -Math.PI / 2;
mesh(new THREE.PlaneGeometry(12, 5), MS.plaster, 0, 2.5, -1.7, SS, false);
{ const wl = mesh(new THREE.PlaneGeometry(8, 5), MS.plaster, -2.1, 2.5, 0, SS, false); wl.rotation.y = Math.PI / 2; }
mesh(new THREE.BoxGeometry(1.1, 3.0, 0.03), M.slats, -1.2, 1.5, -1.68, SS, false);
const WINS = makeWindow(SS, -2.08, 1.5, -0.55, 0.95, 1.3, T.night2, Math.PI / 2);
/* the mirror with a ring of bulbs (behind him) */
const SBULB = [];
{
  mesh(rbox(1.0, 1.25, 0.03, 0.02), MS.mirror, 0, 1.6, -1.67);
  mesh(rbox(1.08, 1.33, 0.02, 0.02), MS.black, 0, 1.6, -1.685);
  for (let i = 0; i < 16; i++) { const u = i / 16; let x, y;
    if (u < 0.25) { x = lerp(-0.5, 0.5, u / 0.25); y = 2.27; } else if (u < 0.5) { x = 0.57; y = lerp(2.2, 1.0, (u - 0.25) / 0.25); } else if (u < 0.75) { x = lerp(0.5, -0.5, (u - 0.5) / 0.25); y = 0.93; } else { x = -0.57; y = lerp(1.0, 2.2, (u - 0.75) / 0.25); }
    mesh(new THREE.SphereGeometry(0.022, 12, 10), MS.bulb, x, y, -1.64, SS, false); SBULB.push(sprite(T.dot, 0xffc98a, 0.16, SS, x, y, -1.62)); }
  const mL = new THREE.PointLight(0xffc98a, 1.4, 3.2, 2); mL.position.set(0, 1.6, -1.35); SS.add(mL);
}
/* the counter (right): tools, towels; a shelf with bottles; the wall clock (late) */
{
  mesh(rbox(1.0, 0.85, 0.45, 0.02), MS.oakDark, 1.2, 0.425, -1.45);
  mesh(rbox(1.04, 0.04, 0.48, 0.01), MS.stone, 1.2, 0.87, -1.44);
  mesh(rbox(0.15, 0.042, 0.04, 0.018), MS.black, 0.95, 0.91, -1.35);
  mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.18, 20), MS.white, 1.1, 0.98, -1.5);
  mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.05, 10), MS.black, 1.1, 1.095, -1.5);
  [0, 1, 2].forEach((k) => mesh(rbox(0.28, 0.06, 0.2, 0.02), k === 1 ? MS.black : MS.white, 1.42, 0.92 + k * 0.062, -1.47));
  mesh(rbox(1.0, 0.03, 0.2, 0.01), MS.oakDark, 1.2, 1.55, -1.6);
  for (let i = 0; i < 6; i++) { mesh(new THREE.CylinderGeometry(0.03, 0.033, 0.16, 16), i % 2 ? MS.amber : MS.white, 0.82 + i * 0.15, 1.645, -1.6); mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.03, 10), MS.black, 0.82 + i * 0.15, 1.74, -1.6); }
  const CK = new THREE.Group(); CK.position.set(1.2, 2.15, -1.66); SS.add(CK);
  mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.03, 48), MS.black, 0, 0, 0, CK).rotation.x = Math.PI / 2;
  mesh(new THREE.CircleGeometry(0.155, 48), new THREE.MeshStandardMaterial({ map: T.clock, roughness: 0.6 }), 0, 0, 0.016, CK, false);
  const hand = (len, w, ang) => { const g = new THREE.Group(); g.position.z = 0.02; g.rotation.z = -ang; CK.add(g); mesh(new THREE.BoxGeometry(w, len, 0.004), MS.black, 0, len / 2 - 0.015, 0, g, false); return g; };
  hand(0.09, 0.012, (10 + 47 / 60) / 12 * Math.PI * 2); hand(0.13, 0.008, 47 / 60 * Math.PI * 2);
}
/* the barber chair (turned round, facing us) */
{
  mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.03, 48), MS.chrome, 0, 0.015, 0);
  mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.34, 24), MS.chrome, 0, 0.2, 0);
  mesh(rbox(0.54, 0.12, 0.5, 0.05), MS.leather, 0, 0.5, 0.04);
  const bk = mesh(rbox(0.52, 0.64, 0.1, 0.05), MS.leather, 0, 0.9, -0.21); bk.rotation.x = -0.1;
  mesh(rbox(0.26, 0.12, 0.08, 0.035), MS.leather, 0, 1.3, -0.25);
  [-1, 1].forEach((s) => { mesh(rbox(0.08, 0.06, 0.44, 0.025), MS.leather, s * 0.31, 0.73, 0.04); mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.2, 10), MS.chrome, s * 0.31, 0.62, 0.18); });
  mesh(rbox(0.42, 0.03, 0.14, 0.01), MS.chrome, 0, 0.2, 0.44);
}
const KS = makePerson({ parent: SS, x: 0, z: 0.02, ry: 0, kenan: true, top: mustard, collar: true, shortSleeve: true, pants: cloth(0x26282e), sit: 0.56 });
const KPH = makePhone(SS, KL.tex); KPH.screen.material.color.setScalar(1.0);
const kphL = new THREE.PointLight(0xe6ecff, 0.1, 0.9, 2); SS.add(kphL);
{
  SS.add(new THREE.HemisphereLight(0x8094b8, 0x1a1410, 0.32));
  const key = new THREE.SpotLight(0xffe2c4, 3.0, 8, 0.6, 0.8, 1.6); key.position.set(-1.0, 2.7, 2.2); key.target.position.set(0, 1.1, 0); SS.add(key, key.target);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.01; key.shadow.radius = 4;
  const fill = new THREE.RectAreaLight(0x9fb4ff, 0.8, 1.5, 1.2); fill.position.set(1.6, 1.4, 1.6); fill.lookAt(0, 1.2, 0); SS.add(fill);
  const wl = new THREE.RectAreaLight(0x8ea4ff, 0.8, 0.95, 1.3); wl.position.set(-2.0, 1.5, -0.55); wl.lookAt(0, 1.1, -0.2); SS.add(wl);
}

/* =====================================================================================================================
   C — MIRZA's living room (x −40): the sofa, the TV's glow, his phone
   ===================================================================================================================== */
PARENT = SC;
{
  mesh(new THREE.PlaneGeometry(10, 10), M.floor, 0, 0, 0, SC, false).rotation.x = -Math.PI / 2;
  const wallC = new THREE.MeshStandardMaterial({ map: canvasTex(512, 512, (g, w, h) => noiseFill(g, w, h, 27, "#a5adaa", 0.04, 26000, 2), { repeat: [4, 2] }), roughness: 0.95 });
  mesh(new THREE.PlaneGeometry(10, 3.4), wallC, 0, 1.7, -1.42, SC, false);
  const fab = cloth(0x5e6b78, "weave", 0.95), fab2 = cloth(0xc9962e, "knit", 0.95);
  mesh(rbox(2.2, 0.22, 0.92, 0.05), fab, 0, 0.2, -0.95);
  /* one long seat + one long back (no seam: his phone lies on the seat beside him) */
  mesh(rbox(2.08, 0.16, 0.8, 0.07), fab, 0, 0.39, -0.88); { const bc = mesh(rbox(2.06, 0.52, 0.22, 0.09), fab, 0, 0.7, -1.24); bc.rotation.x = -0.16; }
  [-1, 1].forEach((s) => mesh(rbox(0.2, 0.62, 0.92, 0.08), fab, s * 1.15, 0.32, -0.95));
  const cu = mesh(rbox(0.4, 0.4, 0.12, 0.09), fab2, 0.75, 0.66, -1.08); cu.rotation.set(-0.25, -0.3, 0.12);
  [[-1.0, -0.55], [1.0, -0.55], [-1.0, -1.35], [1.0, -1.35]].forEach(([x, z]) => mesh(new THREE.CylinderGeometry(0.02, 0.015, 0.1, 10), M.dark, x, 0.05, z));
  /* the coffee table: a mug, a bowl of popcorn */
  mesh(rbox(1.0, 0.04, 0.55, 0.015), M.oak, 0.15, 0.4, 0.25);
  [[-0.3, 0.05], [0.6, 0.05], [-0.3, 0.45], [0.6, 0.45]].forEach(([x, z]) => mesh(new THREE.CylinderGeometry(0.018, 0.015, 0.38, 10), M.oak, x, 0.19, z));
  mesh(new THREE.CylinderGeometry(0.04, 0.036, 0.09, 24), M.ceramic, -0.12, 0.465, 0.3);
  mesh(new THREE.SphereGeometry(0.12, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M.sage, 0.35, 0.54, 0.22).scale.set(1, 0.6, 1);
  const r = rng(19); for (let i = 0; i < 40; i++) mesh(new THREE.SphereGeometry(0.014 + r() * 0.008, 8, 6), M.cream, 0.35 + (r() - 0.5) * 0.17, 0.53 + r() * 0.03, 0.22 + (r() - 0.5) * 0.17, SC, false);
  /* the wall: two framed prints; a floor lamp; a plant */
  [[-0.55, 1.62, T.art1, 0.5, 0.62], [0.42, 1.55, T.art2, 0.42, 0.52]].forEach(([x, y, map, w, h]) => { mesh(rbox(w + 0.04, h + 0.04, 0.025, 0.005), M.dark, x, y, -1.4); mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, roughness: 0.7 }), x, y, -1.385, SC, false); });
  mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.03, 32), M.dark, 1.55, 0.015, -1.0);
  mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.45, 10), M.gold, 1.55, 0.74, -1.0);
  mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.26, 32, 1, true), M.lampShade, 1.55, 1.5, -1.0, SC, false);
  const lp = new THREE.PointLight(0xffb066, 2.2, 4.5, 2); lp.position.set(1.55, 1.45, -0.9); SC.add(lp);
  mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.32, 24), M.ceramic, -1.6, 0.16, -1.05);
  const r2 = rng(29); for (let i = 0; i < 14; i++) { const a = r2() * 6.28, tl = 0.3 + r2() * 0.5, L = 0.35 + r2() * 0.35; const lf = mesh(new THREE.SphereGeometry(0.06, 12, 8), M.stem, -1.6 + Math.sin(a) * Math.sin(tl) * L * 0.6, 0.35 + Math.cos(tl) * L, -1.05 + Math.cos(a) * Math.sin(tl) * L * 0.6, SC); lf.scale.set(0.35, 1.6, 0.12); lf.rotation.set(Math.cos(a) * tl, a, Math.sin(a) * tl); }
}
const MZ = makePerson({ parent: SC, x: -0.42, z: -0.86, ry: 0, sit: 0.47, skin: 0xc99a80, top: cloth(0x3f5a4a, "weave", 0.95), hood: true, pants: cloth(0x31435f), shoe: MP.sneaker, head: { beard: false, buzz: 0x17120e } });
const MPH = makePhone(SC, ML.tex);
const mphL = new THREE.PointLight(0xdfe8ff, 0, 1.2, 2); SC.add(mphL);
const tvL = new THREE.RectAreaLight(0x8fb0ff, 1.4, 1.4, 0.9); tvL.position.set(-0.6, 1.0, 2.4); tvL.lookAt(-0.42, 1.0, -0.8); SC.add(tvL);
{
  SC.add(new THREE.HemisphereLight(0xd8e0ff, 0x2a2018, 0.35));
  const key = new THREE.SpotLight(0xffdcb4, 4.5, 8, 0.7, 0.8, 1.6); key.position.set(1.4, 2.7, 1.9); key.target.position.set(-0.4, 0.9, -0.8); SC.add(key, key.target);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.01; key.shadow.radius = 4;
}

/* =====================================================================================================================
   PORTRAITS (x +80): five client busts → rendered once into the avatar pictures (window.__portraits, <img data-p="…">)
   ===================================================================================================================== */
PARENT = SPT;
const BUSTS = [
  { name: "Mirza", bg: "#9FC2B8", o: { skin: 0xc99a80, top: cloth(0x3f5a4a), hood: true, head: { beard: false, buzz: 0x17120e } } },
  { name: "Senad", bg: "#E0B08A", o: { skin: 0xdcb396, top: cloth(0x8b8f96), head: { beard: true, buzz: 0x4a3020 } } },
  { name: "Adnan", bg: "#C9B8A6", o: { skin: 0xb8876a, top: cloth(0x23304a), collar: true, head: { beard: true, buzz: 0x0f0b08 } } },
  { name: "Tarik", bg: "#B7A8C9", o: { skin: 0xe0b89c, top: cloth(0x6e2a2e, "knit"), head: { beard: false, buzz: 0x2a2018, glasses: MP.rims } } },
  { name: "Edin", bg: "#A8C0D9", o: { skin: 0xc4926f, top: cloth(0x4a6a8c), collar: true, head: { beard: true, buzz: 0x6a4a30 } } },
].map((b, i) => Object.assign(b, { P: makeBust(Object.assign({ parent: SPT, x: i * 1.2, z: 0, sit: 0 }, b.o)) }));
{
  SPT.add(new THREE.HemisphereLight(0xffffff, 0x404040, 0.9));
  const d = new THREE.DirectionalLight(0xffffff, 1.2); d.position.set(1, 2, 2); SPT.add(d);
  BUSTS.forEach((b, i) => { const kk = new THREE.RectAreaLight(0xfff0e0, 4, 0.8, 0.8); kk.position.set(i * 1.2 - 0.6, 1.1, 1.2); kk.lookAt(i * 1.2, 0.78, 0); SPT.add(kk); });
}
function capturePortraits() {
  const out = {}, pc = new THREE.PerspectiveCamera(20, W / H, 0.05, 20), was = [SP.visible, SS.visible, SC.visible, SPT.visible], bg0 = scene.background.clone();
  SP.visible = SS.visible = SC.visible = false; SPT.visible = true;
  const tanH = Math.tan(THREE.MathUtils.degToRad(10)) * (W / H), D = 0.18 / tanH;
  BUSTS.forEach((b) => {
    b.P.pose({ smile: 0.75, yaw: 0.08, lid: 1 });
    scene.background = new THREE.Color(b.bg);
    const cpos = b.P.HP.localToWorld(v3(0, 0.07, 0));
    pc.position.set(cpos.x + 0.12, cpos.y + 0.04, cpos.z + D); pc.lookAt(cpos); pc.updateProjectionMatrix();
    renderer.setRenderTarget(null); renderer.render(scene, pc);
    const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d"), src = renderer.domElement;
    g.drawImage(src, 0, (src.height - src.width) / 2, src.width, src.width, 0, 0, 256, 256);
    out[b.name] = cv.toDataURL("image/jpeg", 0.92); PORTC[b.name] = cv;
  });
  [SP.visible, SS.visible, SC.visible, SPT.visible] = was; scene.background = bg0;
  return out;
}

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

/* ================= which set, which shot ================= */
const OFF = { P: 0, S: 40, C: -40 };
const SH = Object.fromEntries(Object.entries(Z.shots3d).map(([k, s]) => [k, { set: s[4] || "P", pos: v3(...s[0]).add(v3(OFF[s[4] || "P"], 0, 0)), tgt: v3(...s[1]).add(v3(OFF[s[4] || "P"], 0, 0)), fov: s[2], ap: s[3] }]));
const ease3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const mixS = (A, B, k) => ({ set: A.set, pos: A.pos.clone().lerp(B.pos, k), tgt: A.tgt.clone().lerp(B.tgt, k), fov: lerp(A.fov, B.fov, k), ap: lerp(A.ap, B.ap, k) });
const orbitS = (S, a, dy = 0) => { const p = S.pos.clone().sub(S.tgt), cs = Math.cos(a), sn = Math.sin(a); return Object.assign({}, S, { pos: v3(p.x * cs + p.z * sn, p.y + dy, -p.x * sn + p.z * cs).add(S.tgt), tgt: S.tgt.clone() }); };
const PAN = Z.moves.pan;
/* the party's own clock: plays BACKWARDS (×4) through the rewind */
const partyT = (t) => (t >= c.rewind && t < c.shopIn ? Math.max(0, c.rewind - (t - c.rewind) * 4) : t);
function setAt(t) {
  if (t < c.shopIn) return "P";
  if (t < c.drop) return "S";
  if (t < c.turn + 0.3) return "P";
  if (t < c.panLock + PAN * 0.5) return "S";
  if (t < c.dive) return "C";
  return "P";
}
function hookShot(t) {
  const k = ease3(clamp((t - c.hookPull) / 1.1));
  return orbitS(mixS(SH.two, SH.fam, k), 0.06 * Math.sin(t * 0.6) - 0.05 * k, 0);
}
function shot(t) {
  const set = setAt(t);
  if (set === "P" && t < c.shopIn) { const tp = partyT(t), S = hookShot(tp); if (t >= c.rewind) { const u = (t - c.rewind) / (c.shopIn - c.rewind); return orbitS(S, -0.5 * u * u, 0.3 * u); } return S; }
  if (set === "S" && t < c.drop) {
    /* wide on Kenan → the camera flows up over his right shoulder into his eyes: the phone in his hand → back out on the facepalm */
    const W0 = orbitS(t >= c.flowCut ? mixS(SH.kenIn, SH.ken, smooth(c.flowCut, c.drop, t) * 0.4) : SH.ken, 0.05 * Math.sin(t * 0.5));
    const kIn = ease3(clamp((t - c.flowIn) / (c.pov - c.flowIn)));
    if (kIn <= 0 || t >= c.flowCut) return W0;
    const PV = povShot(), ctrl = v3(40 + 0.05, 2.15, 1.0);
    PV.pos.add(v3(0.004 * Math.sin(t * 1.7), 0.003 * Math.sin(t * 1.3), 0));
    return bezS(W0, PV, ctrl, kIn);
  }
  if (set === "P" && t < c.turn + 0.3) {
    if (t >= c.turn) return orbitS(SH.wide, -0.15);
    const k1 = ease3(clamp((t - c.drop) / Math.max(0.6, c.cake - c.drop))), A = mixS(SH.chair, SH.mamaFar, k1);
    const k2 = ease3(clamp((t - c.cake) / 1.0));
    return orbitS(mixS(A, SH.mama, k2), 0.04 * Math.sin(t * 0.7));
  }
  if (set === "S") return orbitS(SH.ken, 0.1 * Math.sin(t * 0.3));
  if (set === "C") {
    /* Mirza watching TV, his phone beside him → it lights up → the camera flows down into it (the push, the change card,
       Prihvati: zooms) → back out to him: a smile, thumbs up */
    const W0 = orbitS(mixS(SH.mz, SH.mzIn, smooth(c.push, c.diveM, t)), 0.04 * Math.sin(t * 0.6) + 0.06 * smooth(c.panLock, c.push, t));
    const kIn = ease3(clamp((t - c.diveM) / (c.phIn - c.diveM))), kOut = ease3(clamp((t - c.outM) / 0.7));
    if (kIn <= 0) return W0;
    const z1 = smooth(c.pushZoom, c.pushZoom + 0.45, t) * (1 - smooth(c.tapPush + 0.02, c.tapPush + 0.32, t));
    const z2 = smooth(c.tapAcc - 0.42, c.tapAcc - 0.12, t) * (1 - smooth(c.acc + 0.15, c.acc + 0.45, t));
    const D = mzDown(0.5 + 0.07 * z2, 0.5 + (PUSHC.y / 844 - 0.5) * z1 + (PRI.y / 844 - 0.08 - 0.5) * z2, 0.34 - 0.075 * z1 - 0.055 * z2);
    const mp = MPH.getWorldPosition(new THREE.Vector3());
    if (kOut > 0) return bezS(D, orbitS(SH.mzOut, 0.03 * Math.sin(t * 0.6)), mp.clone().add(v3(0.3, 1.05, 0.55)), kOut);
    return bezS(W0, D, mp.clone().add(v3(0.3, 1.1, 0.7)), kIn);
  }
  /* the dive: top-down onto his phone on the table → the pull-back to Kenan + Mama, the candles, the confetti */
  const k = ease3(clamp((t - c.diveEnd + 0.05) / 1.0));
  return orbitS(mixS(SH.phone, SH.end, k), -0.1 * smooth(c.dive + 1.2, DUR, t));
}
/* a whip pan across a cut (the camera's yaw flicks; the DOM adds the motion blur) */
function whipYaw(t) {
  let y = 0;
  [c.shopIn, c.flowCut, c.drop].forEach((tc) => { if (t >= tc - 0.16 && t < tc) y += -0.55 * Math.pow((t - tc + 0.16) / 0.16, 2); else if (t >= tc && t < tc + 0.22) y += 0.55 * Math.pow(1 - (t - tc) / 0.22, 2); });
  return y;
}

/* ================= poses ================= */
const IDLE = (P, t, ph) => ({ lean: 0.015 * Math.sin(t * 1.3 + ph), lid: blink(t, 3.1 + ph * 0.3, ph) });
/* arm targets in each person's seated frame (TL = the table top, SHY = the shoulder height in that frame) */
const fr = (P) => { const sc = P.o.scale || 1, sit = P.o.sit ?? 0.47; return { TL: TOP / sc, SHY: sit + 0.53 }; };
const REST = (P, s, z = 0.38) => { const { TL, SHY } = fr(P); return { wr: [s * 0.17, TL + 0.03, z], pole: [s * 0.55, SHY - 0.5, 0.0], fwd: [-s * 0.25, -0.05, 1], up: [0, 1, 0], curl: 0.35 }; };
const CLAP = (P, s, t, ph) => { const { SHY } = fr(P), op = 0.5 + 0.5 * Math.sin(t * 2 * Math.PI * 2.4 + ph); return { wr: [s * (0.03 + 0.06 * op), SHY - 0.06, 0.3], pole: [s * 0.55, SHY - 0.45, 0.0], fwd: [0, 0.75, 0.65], up: [s, 0, 0], curl: 0.12 }; };
const UP = (P, s, t, ph) => { const { SHY } = fr(P); return { wr: [s * 0.3, SHY + 0.55 + 0.03 * Math.sin(t * 7 + ph), 0.12], pole: [s * 0.8, SHY + 0.1, -0.3], fwd: [s * 0.15, 1, 0.1], up: [0, 0.1, -1], curl: 0.2 }; };
const CLASP = (P, s) => { const { SHY } = fr(P); return { wr: [s * 0.045, SHY - 0.12, 0.25], pole: [s * 0.5, SHY - 0.45, -0.05], fwd: [-s * 0.35, 0.7, 0.6], up: [s * 0.9, 0, 0.35], curl: 0.3 }; };
const mixA = (A, B, k) => { const o = {}; for (const key of ["wr", "pole", "fwd", "up"]) o[key] = A[key].map((v, i) => lerp(v, B[key][i], k)); o.curl = lerp(A.curl, B.curl, k); return o; };
function armsBoth(P, fn) { [0, 1].forEach((i) => P.arm(i, fn(i ? 1 : -1, i))); }

function poseParty(tp, t) {
  const mode = t < c.shopIn ? "hook" : t < c.dive ? "sad" : "pay";
  const F = FAM, ken = mode !== "sad";
  F.ken.G.visible = ken; PHN.visible = ken;
  const cheer = mode === "hook" ? bump(c.cheer - 0.1, c.cheer + 1.6, tp) : mode === "pay" ? smooth(c.confetti - 0.1, c.confetti + 0.3, tp) : 0;
  /* MAMA */
  {
    const P = F.mama, I = IDLE(P, tp, 0.3);
    if (mode === "sad") {
      const back = smooth(c.cake - 0.2, c.cake + 0.5, tp);
      P.pose({ lean: I.lean, yaw: lerp(0.5, 0.06, back), pitch: lerp(0.05, 0.12, back), tilt: lerp(0.05, -0.04, back), lid: I.lid * lerp(0.95, 0.9, back), brow: lerp(-0.7, -0.35, back), smile: lerp(0, 0.35, back), ex: lerp(0.8, 0.1, back), ey: lerp(0, -0.3, back) });
      armsBoth(P, (s) => REST(P, s));
    } else {
      const blow = mode === "pay" ? bump(c.blow - 0.25, c.blow + 0.7, tp) : 0, after = mode === "pay" ? smooth(c.blow + 0.5, c.blow + 0.9, tp) : 0;
      P.pose({ lean: I.lean + 0.28 * blow, yaw: lerp(0.04, 0.32, after), pitch: 0.18 * blow, tilt: 0.06 * Math.sin(tp * 1.1), lid: I.lid, brow: 0.35 + 0.2 * blow, smile: 1 - blow, mouth: 0.55 * blow, ex: lerp(0, 0.7, after) });
      armsBoth(P, (s) => mixA(CLASP(P, s), REST(P, s), blow));
    }
  }
  /* KENAN: beside her, his arm round her shoulder */
  if (ken) {
    const P = F.ken, I = IDLE(P, tp, 1.1);
    P.pose({ lean: I.lean + 0.04, twist: -0.32, side: 0.1, yaw: -0.2, tilt: 0.1, lid: I.lid, brow: 0.3, smile: 1, ex: -0.4 });
    /* his hand rests ON TOP of her near shoulder (from behind, the fingers over the front), in her torso frame */
    const MT = F.mama.TOR, mq = MT.getWorldQuaternion(new THREE.Quaternion());
    const sh = MT.localToWorld(v3(0.205, 0.535, -0.075)).toArray();
    P.armTo(0, { wr: sh, pole: P.L(-0.15, 0.75, -0.45), fwd: v3(-0.35, -0.5, 0.8).normalize().applyQuaternion(mq).toArray(), up: v3(0, 0.85, 0.5).normalize().applyQuaternion(mq).toArray(), curl: 0.55 });
    P.arm(1, cheer > 0.01 ? mixA(CLAP(P, 1, tp, 1), UP(P, 1, tp, 1), cheer) : CLAP(P, 1, tp, 1));
  }
  /* the others: clap → arms up on the cheers; in the sad part they sit quiet, looking at Mama */
  const others = [["tata", 0.86, 0.0], ["sis", -0.75, 1.7], ["kid", 1.1, 2.9], ["zet", -1.0, 4.1]];
  others.forEach(([k, look, ph]) => {
    const P = F[k], I = IDLE(P, tp, ph);
    if (mode === "sad") { P.pose({ lean: I.lean + 0.03, twist: look * 0.3, yaw: look * 0.7, pitch: 0.05, lid: I.lid, brow: -0.3, smile: 0.1, ex: look > 0 ? 0.5 : -0.5 }); armsBoth(P, (s) => REST(P, s, k === "kid" ? 0.47 : 0.38)); }
    else { P.pose({ lean: I.lean - 0.04 * cheer, twist: look * 0.3, yaw: look * 0.6, pitch: -0.08 * cheer, lid: I.lid, brow: 0.4, smile: 1, mouth: 0.35 * cheer, ex: look > 0 ? 0.4 : -0.4 });
      armsBoth(P, (s, i) => (cheer > 0.01 ? mixA(CLAP(P, s, tp, ph + i), UP(P, s, tp, ph + i), cheer) : CLAP(P, s, tp, ph + i))); }
  });
}
/* ---------- round 3: a real one-hand grip (the phone across the palm, the fingers round its left edge, the THUMB over the
   screen) and the thumb itself as a two-bone chain that lands on a screen point ---------- */
const _ph2 = new THREE.Object3D(); _ph2.position.set(0.05, -0.021, 0.072);
_ph2.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(v3(0, 0, -1), v3(0, -1, 0), v3(-1, 0, 0))); _ph2.updateMatrix();
const _qa = new THREE.Quaternion(), _qb = new THREE.Quaternion();
/* the phone at world `pos`, its screen facing world point `eye` (its top up, rolled by `roll`) → the right hand (arm 0) that holds it */
function gripPhone(P, PH, pos, eye, roll, pole) {
  const n = eye.clone().sub(pos).normalize(), wu = v3(0, 1, 0);
  const up = wu.clone().sub(n.clone().multiplyScalar(wu.dot(n))).normalize().applyAxisAngle(n, roll || 0);
  const z = up.clone().negate(), x = n.clone().cross(z).normalize();
  const qP = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, n, z));
  const sc = P.arms[0].hand.IN.scale.x;
  const qH = qP.clone().multiply(_ph2.quaternion.clone().invert());
  const wr = pos.clone().sub(_ph2.position.clone().multiplyScalar(sc).applyQuaternion(qH));
  P.armTo(0, { wr: wr.toArray(), pole, fwd: v3(0, 0, 1).applyQuaternion(qH).toArray(), up: v3(0, 1, 0).applyQuaternion(qH).toArray(), curl: 0.35 });
  P.G.updateMatrixWorld(true);
  const hand = P.arms[0].hand.IN; hand.add(_ph2); _ph2.updateMatrixWorld(true);
  const m = _ph2.matrixWorld.clone(); hand.remove(_ph2);
  PH.parent.updateMatrixWorld(true); m.premultiply(PH.parent.matrixWorld.clone().invert()); m.decompose(PH.position, PH.quaternion, PH.scale); PH.scale.setScalar(1);
  PH.updateMatrixWorld(true);
}
/* the thumb of arm 0 onto screen point (u, v) of phone PH, `lift` metres above the glass */
function thumbTo(P, PH, u, v, lift) {
  const A = P.arms[0], IN = A.hand.IN; IN.updateMatrixWorld(true);
  const sp = PH.localToWorld(v3((u - 0.5) * 0.066, 0.0045 + lift, (v - 0.5) * 0.143));
  const nW = v3(0, 1, 0).applyQuaternion(PH.getWorldQuaternion(_qa));
  const inv = IN.matrixWorld.clone().invert(), tgt = sp.applyMatrix4(inv), nL = nW.transformDirection(inv);
  const dv = tgt.sub(A.hand.TH.position), d = dv.length(), l1 = 0.03, l2 = 0.027;
  const cosI = clamp((l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2), -1, 1), phi = Math.PI - Math.acos(cosI);
  const al = Math.atan2(l2 * Math.sin(phi), l1 + l2 * Math.cos(phi)), dir = dv.normalize();
  const perp = nL.clone().sub(dir.clone().multiplyScalar(nL.dot(dir))).normalize();
  const d1 = dir.clone().multiplyScalar(Math.cos(al)).add(perp.multiplyScalar(Math.sin(al))).normalize();
  const yb = nL.clone().sub(d1.clone().multiplyScalar(nL.dot(d1))).normalize(), xb = yb.clone().cross(d1).normalize();
  A.hand.TH.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xb, yb, d1));
  A.hand.T2.rotation.set(phi, 0, 0);
}

/* ---------- Kenan's screen + thumb from t ---------- */
const NCH = [...CHT.msg].length;
const KEYSEQ = [...CHT.msg.toLowerCase()].map((ch, i) => { for (let r = 0; r < 3; r++) { const k = KB_ROWS[r].indexOf(ch); if (k >= 0) return { r, k }; } return { r: 3, k: i % 2 }; });
const keyUV = (p) => (p.r < 3 ? { u: keyAt(p.r, p.k).x / 390, v: keyAt(p.r, p.k).y / 844 } : { u: (p.k ? 200 : 170) / 390, v: (KB_Y + 20 + 3 * 54) / 844 });
const SENDS = [0, 1, 2, 3, 4].map((i) => c.send0 + i * c.sendStep);
const TYPE0 = c.flowIn + 0.12, TYPE1 = c.send0 - 0.1, LIST0 = SENDS[4] + 0.32;
const REPL = CHT.replies.map(([nm, tx], j) => ({ li: CHT.list.findIndex((l) => l[0] === nm), tx, t: c.storm0 + j * c.stormStep }));
const ORD = [[4, 3, 2, 1, 0]]; REPL.forEach((r, j) => ORD.push([r.li, ...ORD[j].filter((x) => x !== r.li)]));
function kenScreen(t) {
  if (t < LIST0) {
    let i = 0; for (let j = 1; j < 5; j++) if (t >= SENDS[j - 1] + 0.1) i = j;
    const sl = i > 0 ? 1 - smooth(SENDS[i - 1] + 0.1, SENDS[i - 1] + 0.19, t) : 0;
    const typed = t >= SENDS[i] ? 0 : i === 0 ? Math.round(NCH * clamp((t - TYPE0) / (TYPE1 - TYPE0))) : NCH;
    const sent = t >= SENDS[i], ticks = t >= SENDS[i] + 0.07;
    const kp = i === 0 && t > TYPE0 && t < TYPE1 ? KEYSEQ[Math.min(NCH - 1, Math.floor(NCH * (t - TYPE0) / (TYPE1 - TYPE0)))] : null;
    const ps = Math.abs(t - SENDS[i]) < 0.05;
    KL.draw(`c${i}|${typed}|${sent}|${ticks}|${kp ? kp.r + "." + kp.k : ""}|${ps}|${sl.toFixed(2)}`, (g, w, h) => {
      if (sl > 0) { g.save(); g.translate(-w * 0.3 * (1 - sl), 0); drawChat(g, w, h, { i: i - 1, typed: 0, sent: true, ticks: true }); g.restore(); g.fillStyle = `rgba(0,0,0,${0.15 * sl})`; g.fillRect(0, 0, w, h); }
      drawChat(g, w, h, { i, typed, sent, ticks, pressed: kp && kp.r < 3 ? kp : null, pressedSend: ps, slide: sl });
    });
    return;
  }
  let e = 0; REPL.forEach((r, j) => { if (t >= r.t) e = j + 1; });
  const te = e ? REPL[e - 1].t : LIST0, k = e ? smooth(te, te + 0.22, t) : 1;
  const posIn = (o, li) => o.indexOf(li);
  const rows = [0, 1, 2, 3, 4].map((li) => {
    const p0 = posIn(ORD[Math.max(0, e - 1)], li), p1 = posIn(ORD[e], li);
    const mine = REPL.filter((r, j) => j < e && r.li === li);
    const mover = e && REPL[e - 1].li === li;
    return { i: li, y: 166 + 82 * (mover ? p1 : lerp(p0, p1, k)), alpha: mover ? k : 1, dx: mover ? 40 * (1 - k) : 0, text: mine.length ? mine[mine.length - 1].tx : CHT.msg, me: !mine.length, unread: mine.length, time: "sada", flash: e && REPL[e - 1].li === li ? 1 - smooth(te + 0.2, te + 0.6, t) : 0 };
  });
  const sl = 1 - smooth(LIST0, LIST0 + 0.16, t);
  KL.draw(`L${e}|${k.toFixed(2)}|${rows.map((r) => r.flash.toFixed(1)).join("")}|${sl.toFixed(2)}`, (g, w, h) => {
    if (sl > 0) { g.save(); g.translate(w * 0.3 * (1 - sl) * 0 + w * (1 - sl) * 0.25, 0); drawChat(g, w, h, { i: 4, typed: 0, sent: true, ticks: true }); g.restore(); }
    g.save(); g.translate(-w * sl, 0); drawList(g, w, h, rows); g.restore();
  });
}
function kenThumb(t) {
  /* hover over the keys while typing (a tap per character), then the send button for each chat, then hovering over the list */
  if (t > TYPE0 - 0.15 && t < TYPE1) { const x = NCH * clamp((t - TYPE0) / (TYPE1 - TYPE0)), i = Math.min(NCH - 1, Math.floor(x)), f = x - Math.floor(x);
    const a = keyUV(KEYSEQ[i]), b = keyUV(KEYSEQ[Math.min(NCH - 1, i + 1)]), m = smooth(0.55, 1, f);
    return { u: lerp(a.u, b.u, m), v: lerp(a.v, b.v, m), lift: 0.004 + 0.012 * Math.sin(Math.PI * f) }; }
  if (t < LIST0) { let dip = 0; SENDS.forEach((s) => { dip = Math.max(dip, bump(s - 0.07, s + 0.07, t)); });
    const toSend = smooth(TYPE1, TYPE1 + 0.08, t);
    return { u: lerp(keyUV(KEYSEQ[NCH - 1]).u, SEND.x / 390, toSend), v: lerp(keyUV(KEYSEQ[NCH - 1]).v, SEND.y / 844, toSend), lift: 0.017 - 0.013 * dip }; }
  return { u: 0.7 + 0.02 * Math.sin(t * 2.1), v: 0.62 + 0.03 * Math.sin(t * 1.3), lift: 0.026 };
}
function poseShop(t) {
  const P = KS, I = IDLE(P, t, 0.7);
  const worry = smooth(c.shopIn, c.storm0 + 1.5, t), palm = t < c.turn ? smooth(c.facepalm - 0.1, c.facepalm + 0.35, t) : 0, calm = t >= c.turn ? 1 : 0;
  P.pose({ lean: 0.2 + I.lean, pitch: lerp(0.42, 0.2, palm) * (1 - calm) + calm * 0.35, yaw: 0.02, lid: calm ? I.lid : I.lid * lerp(1, 0.35, palm), brow: calm ? 0.3 : lerp(-0.2, -0.85, worry), smile: calm ? 0.8 : 0 });
  /* the right hand: the phone in front of his chest, its screen to his eyes; it sinks to his lap on the facepalm */
  const eye = v3(...P.L(0.0, 1.47, 0.13));
  const pos = v3(...P.L(lerp(-0.05, -0.08, palm), lerp(1.04, 0.8, palm), lerp(0.37, 0.38, palm)));
  gripPhone(P, KPH, pos, palm > 0 ? eye.clone().lerp(v3(...P.L(-0.1, 2.0, 0.6)), palm) : eye, 0.1, P.L(-0.45, 0.62, -0.1));
  const th = kenThumb(t); thumbTo(P, KPH, th.u, th.v, th.lift);
  /* the left hand rests on his thigh; on the facepalm it goes to his forehead */
  const LA = { wr: [0.13, 0.66, 0.36], pole: [0.6, 0.62, -0.1], fwd: [-0.12, -0.18, 1], up: [0, 1, 0], curl: 0.45 };
  if (palm > 0.01) {
    const hq = P.HP.getWorldQuaternion(new THREE.Quaternion());
    const B = { wr: P.HP.localToWorld(v3(0.085, 0.14, 0.12)).toArray(), pole: P.L(0.6, 0.9, 0.2), fwd: v3(-1, 0.15, 0).applyQuaternion(hq).toArray(), up: v3(0, 0, 1).applyQuaternion(hq).toArray(), curl: 0.15 };
    const A = { wr: P.L(...LA.wr), pole: P.L(...LA.pole), fwd: P.D(...LA.fwd), up: P.D(...LA.up), curl: LA.curl };
    P.armTo(1, mixA(A, B, palm));
  } else P.arm(1, LA);
  kenScreen(t);
  const sp = KPH.getWorldPosition(new THREE.Vector3()); kphL.position.copy(SS.worldToLocal(sp.add(v3(0, 0.1, 0.05))));
}
/* the POV: from just above his eyes onto the phone (his head is hidden while the camera is inside it) */
function povShot() {
  const pos = v3(...KS.L(0.0, 1.47, 0.13)), tgt = KPH.localToWorld(v3(0.007, 0, 0.003));
  return { set: "S", pos, tgt, fov: 21, ap: 0.0012 };
}

/* ---------- Mirza: his phone on the sofa cushion beside him; the screen + a tap ring from t ---------- */
const MPHP = { x: 0.02, z: -0.72, ry: 0.22 };
function mzScreen(t) {
  if (t < c.chIn) {
    const on = t >= c.push ? smooth(c.push, c.push + 0.12, t) : 0, pu = smooth(c.push + 0.04, c.push + 0.34, t), pr = Math.abs(t - c.tapPush) < 0.06;
    ML.draw(`L${on.toFixed(2)}|${pu.toFixed(2)}|${pr}`, (g, w, h) => drawLock(g, w, h, { on, push: pu, pressed: pr }));
  } else {
    const k = smooth(c.chIn, c.chIn + 0.3, t), pr = Math.abs(t - c.tapAcc) < 0.06, ok = smooth(c.acc + 0.04, c.acc + 0.36, t);
    ML.draw(`A${k.toFixed(2)}|${pr}|${ok.toFixed(2)}`, (g, w, h) => drawChange(g, w, h, { in: k, pressed: pr, ok }));
  }
}
const TAPR = new THREE.Group();
{
  const disc = new THREE.Mesh(new THREE.CircleGeometry(0.0055, 32), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.0062, 0.0071, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  disc.rotation.x = ring.rotation.x = -Math.PI / 2; TAPR.add(disc, ring); TAPR.disc = disc; TAPR.ring = ring; MPH.add(TAPR);
}
function mzTap(t) {
  let best = null;
  [[c.tapPush, PUSHC], [c.tapAcc, PRI]].forEach(([tt, p]) => { if (t > tt - 0.16 && t < tt + 0.2) best = { tt, p }; });
  if (!best) { TAPR.visible = false; return; }
  TAPR.visible = true; TAPR.position.set((best.p.x / 390 - 0.5) * 0.066, 0.0052, (best.p.y / 844 - 0.5) * 0.143);
  const a = t - best.tt, inA = smooth(-0.16, -0.06, a), outA = 1 - smooth(0.04, 0.13, a), press = bump(-0.03, 0.06, a);
  TAPR.disc.material.opacity = 0.45 * inA * outA; TAPR.ring.material.opacity = 0.8 * inA * outA; TAPR.scale.setScalar(1.25 - 0.25 * inA - 0.12 * press + 0.5 * smooth(0.04, 0.18, a));
}
function poseMirza(t) {
  const P = MZ, I = IDLE(P, t, 2.2);
  const look = smooth(c.push + 0.08, c.push + 0.4, t) * (1 - smooth(c.thumb - 0.25, c.thumb + 0.1, t)), happy = smooth(c.acc, c.outM + 0.2, t), thumb = smooth(c.thumb - 0.15, c.thumb + 0.25, t);
  const tv = 1 - smooth(c.push + 0.08, c.push + 0.4, t);
  P.pose({ lean: -0.16 + I.lean + 0.07 * look, twist: 0.05 + 0.25 * look, yaw: -0.08 * tv + 0.62 * look + 0.15 * thumb, pitch: -0.05 * tv + 0.5 * look + 0.02 * thumb, tilt: 0.05 * thumb, lid: I.lid,
    brow: 0.5 * look * (1 - happy) + 0.4 * happy, smile: Math.min(1, 0.25 * tv + happy), mouth: 0.12 * look * (1 - happy), ex: 0.5 * look + 0.25 * thumb, ey: -0.5 * look });
  P.arm(0, { wr: [-0.13, 0.64, 0.33], pole: [-0.6, 0.6, -0.2], fwd: [0.12, -0.2, 1], up: [0, 1, 0], curl: 0.5 });
  const lrest = { wr: [0.14, 0.64, 0.33], pole: [0.6, 0.6, -0.2], fwd: [-0.12, -0.2, 1], up: [0, 1, 0], curl: 0.5 };
  const lthumb = { wr: [0.34, 1.1, 0.36], pole: [0.6, 0.8, 0.0], fwd: [0, 0.05, 1], up: [1, 0, 0], curl: 1.45 };
  const LA = thumb > 0.01 ? mixA(lrest, lthumb, thumb) : lrest;
  if (thumb > 0.5) LA.thumb = [-1, 0, 0.12];
  P.arm(1, LA);
  /* the phone: face up on the cushion; it buzzes on the push */
  const bz = t >= c.push && t < c.push + 0.5 ? Math.sin((t - c.push) * 95) * (1 - (t - c.push) / 0.5) : 0;
  MPH.position.set(MPHP.x + 0.002 * bz, 0.474, MPHP.z); MPH.rotation.set(0, MPHP.ry + 0.02 * bz, 0);
  mzScreen(t); mzTap(t);
  MPH.screen.material.color.setScalar(t >= c.push ? 1.0 : 0.25);
  mphL.position.set(MPHP.x, 0.6, MPHP.z); mphL.intensity = t >= c.push ? 0.6 + 0.4 * bump(c.push, c.push + 0.5, t) : 0;
  tvL.intensity = 1.2 + 0.35 * Math.sin(t * 5.3) + 0.2 * Math.sin(t * 11.7 + 1);
}
/* the camera straight down onto Mirza's phone (screen top = up), centred on screen point (u, v) at distance d; the frame's centre
   sits left of the middle (x ≈ 470: clear of the apps' buttons on the right) */
function mzDown(u, v, d) {
  MPH.updateMatrixWorld(true);
  const tgt = MPH.localToWorld(v3((u - 0.5) * 0.066 + 0.0068 * d / 0.34, 0.0045, (v - 0.5) * 0.143));
  const up = v3(0, 0, -1).applyQuaternion(MPH.getWorldQuaternion(_qb));
  return { set: "C", pos: tgt.clone().add(v3(0, d, 0)), tgt, fov: 30, ap: 0.0004, up };
}
const bezS = (A, B, ctrl, k) => { const a = (1 - k) * (1 - k), b = 2 * k * (1 - k), cc = k * k, kt = 1 - (1 - k) * (1 - k);
  const upA = A.up || v3(0, 1, 0), upB = B.up || v3(0, 1, 0);
  return { set: A.set, pos: A.pos.clone().multiplyScalar(a).add(ctrl.clone().multiplyScalar(b)).add(B.pos.clone().multiplyScalar(cc)), tgt: A.tgt.clone().lerp(B.tgt, kt), fov: lerp(A.fov, B.fov, k), ap: lerp(A.ap, B.ap, k), up: upA.clone().lerp(upB, kt).normalize() }; };

/* ================= one frame ================= */
function renderAt(tIn) {
  const t = clamp(tIn, 0, DUR - 1 / 60), set = setAt(t);
  SP.visible = set === "P"; SS.visible = set === "S"; SC.visible = set === "C"; SPT.visible = false;
  scene.background.setHex(set === "P" ? 0x120c08 : set === "S" ? 0x0b0d10 : 0x101214);
  if (set === "P") {
    const tp = partyT(t), pay = t >= c.dive;
    let fsum = 0;
    FL.forEach((F, i) => { const out = pay ? smooth(c.blow + 0.04 * i, c.blow + 0.12 + 0.04 * i, tp) : 0, fl = (0.85 + 0.1 * Math.sin(tp * 13 + F.ph) + 0.06 * Math.sin(tp * 29 + F.ph * 1.7)) * (1 - out);
      F.o.scale.set(1 - 0.3 * out, 2.3 * fl + 0.001, 1 - 0.3 * out); F.f.visible = out < 0.98; F.f.rotation.z = 0.08 * Math.sin(tp * 3.1 + F.ph) - 0.5 * out; F.f.rotation.x = 0.05 * Math.sin(tp * 2.3 + F.ph);
      F.gl.material.opacity = (0.32 + 0.18 * fl) * (1 - out); F.gl.scale.setScalar(0.04 + 0.008 * fl); fsum += fl; });
    candleL.intensity = 0.9 * fsum / FL.length;
    SMOKE.forEach((S) => { const tau = pay ? tp - c.blow - 0.1 - 0.04 * S.i - S.s * 0.18 : -1; if (tau < 0 || tau > 1.6) { S.sm.material.opacity = 0; return; }
      S.sm.position.set(S.x + 0.02 * Math.sin(tau * 4 + S.i), S.y0 + tau * 0.12, S.z - 0.03 * tau); S.sm.scale.setScalar(0.02 + tau * 0.05); S.sm.material.opacity = 0.35 * Math.sin(Math.PI * tau / 1.6); });
    BAL.forEach((B) => { const p = B.p.clone().add(v3(0.03 * Math.sin(tp * B.sp + B.ph), 0.035 * Math.sin(tp * B.sp * 1.3 + B.ph), 0.02 * Math.cos(tp * B.sp * 0.9 + B.ph)));
      B.G.position.copy(p); B.G.rotation.set(0.06 * Math.sin(tp * 0.8 + B.ph), 0.3 * Math.sin(tp * 0.3 + B.ph), 0.07 * Math.sin(tp * 0.7 + B.ph));
      const top = p.clone().add(v3(0, -0.2, 0)), d = top.clone().sub(B.a), L = d.length();
      B.str.position.copy(B.a).add(top).multiplyScalar(0.5); B.str.scale.set(1, L, 1); B.str.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); });
    FLAGS.forEach((F) => { F.f.rotation.y = 0.12 * Math.sin(tp * 1.1 + F.ph); });
    WINP.flakes.forEach((s) => { const d = s.userData, hh = WINP.hh; s.position.y = ((d.y0 - tp * d.sp) % hh + hh) % hh - hh / 2; s.position.x = d.x0 + 0.006 * Math.sin(tp * 1.3 + d.ph); });
    WINP.bulbs.forEach((b) => { const k = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(tp * 2.6 + b.ph)); b.b.material.color.setRGB(1 * k + 0.2, 0.8 * k + 0.1, 0.45 * k); b.gl.material.opacity = 0.7 * k; });
    poseConfetti(tp, t < c.shopIn ? [c.cheer] : t >= c.dive ? [c.confetti] : []);
    poseParty(tp, t);
  } else if (set === "S") {
    WINS.flakes.forEach((s) => { const d = s.userData, hh = WINS.hh; s.position.y = ((d.y0 - t * d.sp) % hh + hh) % hh - hh / 2; });
    SBULB.forEach((b, i) => { b.material.opacity = 0.75 + 0.1 * Math.sin(t * 2 + i); });
    poseShop(t);
  } else poseMirza(t);
  const S = window.__camOverride ? Object.assign({ ap: 0.0008, fov: 38 }, window.__camOverride, { pos: v3(...window.__camOverride.pos), tgt: v3(...window.__camOverride.tgt) }) : shot(t);
  camera.position.copy(S.pos); camera.fov = S.fov; camera.up.copy(S.up || v3(0, 1, 0)); camera.lookAt(S.tgt);
  if (set === "S") KS.HP.visible = KS.neck.visible = !(t > c.flowIn + 0.2 && t < c.flowCut) || camera.position.distanceTo(KS.HP.localToWorld(v3(0, 0.1, 0.02))) > 0.42;
  camera.rotateY(whipYaw(t));
  camera.rotation.z += 0.003 * Math.sin(t * 0.8); camera.position.y += 0.002 * Math.sin(t * 1.2); camera.updateProjectionMatrix();
  bokeh.uniforms.focus.value = camera.position.distanceTo(S.tgt); bokeh.uniforms.aperture.value = S.ap; bokeh.uniforms.maxblur.value = 0.012;
  grade.uniforms.uTime.value = Math.floor(t * 30);
  composer.render();
}
const _p = new THREE.Vector3();
const onScr = (obj, x, y, z) => { obj.updateWorldMatrix(true, false); _p.set(x, y, z).applyMatrix4(obj.matrixWorld).project(camera); return { x: Math.round((_p.x * 0.5 + 0.5) * W), y: Math.round((-_p.y * 0.5 + 0.5) * H) }; };
window.__shop = { info: () => ({ kenPhone: onScr(KPH, 0, 0, 0), kenFace: onScr(KS.HP, 0, 0.12, 0.1), mzPhone: onScr(MPH, 0, 0, 0), mzFace: onScr(MZ.HP, 0, 0.12, 0.1), mama: onScr(FAM.mama.HP, 0, 0.12, 0.1), phone: onScr(PHN, 0, 0, 0) }) };
window.addEventListener("hf-seek", (e) => { window.__hfThreeTime = e.detail.time; renderAt(e.detail.time); });
document.fonts.ready.then(() => LOGO_IMG.decode().catch(() => {})).then(() => {
  TEX.forEach((f) => f()); LIVE.forEach((l) => l.reset());
  const P = capturePortraits(); window.__portraits = P;
  document.querySelectorAll("img[data-p]").forEach((img) => { if (P[img.dataset.p]) img.src = P[img.dataset.p]; });
  [c.shopIn + 1, c.drop + 1, c.push + 1, c.dive + 1.5, 0].forEach((t) => renderAt(t));
  LIVE.forEach((l) => l.reset());
  renderAt(window.__hfThreeTime || 0);
  if (window.__worldReady) window.__worldReady();
});
