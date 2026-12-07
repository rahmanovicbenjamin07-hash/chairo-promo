/* lib/world3d.js — "37 frizura" v1. ONE Three.js world, two sets far apart (only the set on camera is visible), rendered into #gl
   (1080×1920) behind the DOM layer (the 2D phone, the flashes, the brand):
     S  SALON  (origin)  Lejla's salon, morning: the barber chair facing the mirror wall (+z), the glass door + the window (the
                         seasons) in the back wall. Amar at the door (the first Saturday), Amar in the chair under the cape (every
                         Saturday after: his hair shorter each time), Lejla in her apron; the wedding (her in white, him in a suit,
                         bald); the framed wedding photo on the counter (frame 0 + the end) = a render of the wedding moment itself.
     H  FLAT   (x +40)   Friday 23:40: Amar at his mirror (the camera is the mirror), the best-man suit on the door, the phone.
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
import { Reflector } from "three/addons/objects/Reflector.js";
import { initPeople } from "./people3d.js";

const Z = window.Z, c = Z.T.cues, DUR = Z.T.total, LINES = Z.T.lines;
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
  if (opts.redraw) TEX.push(() => { g.clearRect(0, 0, w, h); draw(g, w, h); tex.needsUpdate = true; });
  tex.userData.canvas = cv;
  return tex;
}
function noiseFill(g, w, h, seed, base, amp, n = 40000, size = 2) {
  const r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { const v = (r() - 0.5) * amp; g.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`; g.fillRect(r() * w, r() * h, size, size); }
}
const rrect = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
const rbox = (w, h, d, r = 0.02, seg = 4) => new RoundedBoxGeometry(w, h, d, seg, r);
/* is a vo line being spoken at t? (a talking mouth) */
const talk = (id, t, ph = 0) => { const L = LINES[id]; if (!L || t < L.start || t > L.end) return 0; return 0.1 + 0.32 * Math.abs(Math.sin((t - L.start) * 13.5 + ph)) * (0.6 + 0.4 * Math.sin((t - L.start) * 5.1)); };

/* ================= renderer, scene, camera ================= */
const canvas = document.getElementById("gl");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: true });
renderer.setPixelRatio(PR); renderer.setSize(W, H, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
RectAreaLightUniformsLib.init();
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xd9e4ee);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.45;
const camera = new THREE.PerspectiveCamera(40, W / H, 0.02, 60);

const SS = new THREE.Group(), SH = new THREE.Group();
SH.position.x = 40;
scene.add(SS, SH);
let PARENT = SS;
function mesh(geo, mat, x = 0, y = 0, z = 0, parent = PARENT, shadow = true) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m; }
const sprite = (map, color, size, parent, x, y, z) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); s.scale.set(size, size, size); s.position.set(x, y, z); parent.add(s); return s; };

const PK = initPeople({ THREE, rbox, canvasTex, noiseFill, rng });
const { makePerson, blink, MP, skinMat, hairMat, cloth } = PK;

/* ================= textures ================= */
const woodDraw = (base, light, dark, seed) => (g, w, h) => {
  const r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 240; i++) {
    const y = r() * h, a = 0.03 + r() * 0.09, amp = 3 + r() * 12, f = 0.002 + r() * 0.006;
    g.strokeStyle = r() > 0.45 ? `rgba(${dark},${a})` : `rgba(${light},${a * 0.8})`; g.lineWidth = 0.8 + r() * 3;
    g.beginPath(); for (let x = 0; x <= w; x += 12) g.lineTo(x, y + Math.sin(x * f + i) * amp); g.stroke();
  }
};
/* the street outside the salon window, one per season (a building across the road, two trees, the sky; snow / blossoms / leaves) */
const SEAS = { autumn: { sky: ["#bcd3e6", "#f1e3c9"], leaf: ["#c8642c", "#e29a3a", "#a8442a"], ground: "#8c8478", fall: "#d9822f" },
  winter: { sky: ["#c9d3dd", "#eef1f4"], leaf: null, ground: "#f4f6f8", fall: "#ffffff" },
  spring: { sky: ["#9fc6ea", "#eaf3f7"], leaf: ["#f4b8c8", "#f8d3dc", "#e99ab0"], ground: "#8f9a86", fall: "#f6c6d3" },
  summer: { sky: ["#7fb6ea", "#e4f1fa"], leaf: ["#5f9a4a", "#7cb35c", "#4b8040"], ground: "#9a9286", fall: null } };
const streetDraw = (S, seed) => (g, w, h) => {
  const sky = g.createLinearGradient(0, 0, 0, h * 0.7); sky.addColorStop(0, S.sky[0]); sky.addColorStop(1, S.sky[1]); g.fillStyle = sky; g.fillRect(0, 0, w, h);
  const r = rng(seed);
  // the building across the road: warm plaster, windows with frames
  g.fillStyle = S === SEAS.winter ? "#d8cfc4" : "#e3d3bd"; g.fillRect(0, h * 0.12, w, h * 0.62);
  for (let y = 0; y < 3; y++) for (let x = 0; x < 4; x++) { const X = 30 + x * 125, Y = h * 0.16 + y * 120; g.fillStyle = "#6f7c88"; g.fillRect(X, Y, 70, 90); g.fillStyle = "rgba(255,255,255,.25)"; g.fillRect(X + 4, Y + 4, 30, 82); g.strokeStyle = "#f6efe4"; g.lineWidth = 5; g.strokeRect(X, Y, 70, 90); }
  if (S === SEAS.winter) { g.fillStyle = "#ffffff"; for (let x = 0; x < 4; x++) g.fillRect(25 + x * 125, h * 0.16 + 2 * 120 + 92, 80, 8); }
  g.fillStyle = S.ground; g.fillRect(0, h * 0.74, w, h * 0.26);
  g.fillStyle = "rgba(0,0,0,.12)"; g.fillRect(0, h * 0.74, w, 6);
  // two trees
  [[110, 1.0], [400, 0.9]].forEach(([tx, k]) => {
    g.strokeStyle = "#4a3a2c"; g.lineWidth = 14 * k; g.beginPath(); g.moveTo(tx, h * 0.78); g.lineTo(tx, h * 0.42); g.stroke();
    g.lineWidth = 6 * k; [[-60, 0.5], [55, 0.46], [-30, 0.36], [40, 0.33]].forEach(([dx, yy]) => { g.beginPath(); g.moveTo(tx, h * (yy + 0.08)); g.lineTo(tx + dx * k, h * yy); g.stroke(); });
    if (S.leaf) for (let i = 0; i < 260; i++) { const a = r() * 6.28, rr = Math.sqrt(r()) * 120 * k; g.fillStyle = S.leaf[i % 3]; g.beginPath(); g.arc(tx + Math.cos(a) * rr * 1.1, h * 0.36 + Math.sin(a) * rr * 0.75, 7 + r() * 9, 0, 7); g.fill(); }
    else { g.strokeStyle = "#ffffff"; g.lineWidth = 3; [[-60, 0.5], [55, 0.46]].forEach(([dx, yy]) => { g.beginPath(); g.moveTo(tx, h * (yy + 0.08) - 3); g.lineTo(tx + dx * k, h * yy - 3); g.stroke(); }); }
  });
  if (S.fall) for (let i = 0; i < 90; i++) { g.fillStyle = S.fall; g.globalAlpha = 0.85; g.beginPath(); g.arc(r() * w, h * 0.74 + r() * h * 0.25, 3 + r() * 4, 0, 7); g.fill(); g.globalAlpha = 1; }
};
const nightDraw = (seed) => (g, w, h) => {
  const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, "#070b1c"); sky.addColorStop(0.7, "#17224a"); sky.addColorStop(1, "#2a3260"); g.fillStyle = sky; g.fillRect(0, 0, w, h);
  const r = rng(seed);
  for (let i = 0; i < 9; i++) { const x = i * 60 - 10, hh = 160 + r() * 240; g.fillStyle = "#0a0f24"; g.fillRect(x, h - hh, 54, hh);
    for (let k = 0; k < 16; k++) if (r() > 0.55) { g.fillStyle = r() > 0.5 ? "rgba(255,205,130,.9)" : "rgba(255,230,180,.6)"; g.fillRect(x + 8 + (k % 3) * 15, h - hh + 16 + Math.floor(k / 3) * 30, 8, 11); } }
  g.fillStyle = "rgba(255,240,220,.9)"; g.beginPath(); g.arc(w * 0.78, h * 0.16, 16, 0, 7); g.fill();
};
const T = {
  cement: canvasTex(1024, 1024, (g, w, h) => { noiseFill(g, w, h, 5, "#a39d94", 0.06, 90000, 2); const r = rng(6); for (let i = 0; i < 40; i++) { const gr = g.createRadialGradient(r() * w, r() * h, 0, r() * w, r() * h, 60 + r() * 140); gr.addColorStop(0, "rgba(255,255,255,.05)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); } }, { repeat: [3, 3] }),
  plaster: canvasTex(512, 512, (g, w, h) => noiseFill(g, w, h, 33, "#efe9e0", 0.03, 26000, 2), { repeat: [6, 3] }),
  slats: canvasTex(1024, 512, (g, w, h) => { woodDraw("#b88a5c", "240,200,150", "70,40,15", 17)(g, w, h); for (let x = 0; x < w; x += 64) { g.fillStyle = "rgba(30,15,5,.6)"; g.fillRect(x, 0, 9, h); } }, { repeat: [2, 1] }),
  oak: canvasTex(1024, 512, woodDraw("#c49a6c", "245,210,160", "80,45,20", 11)),
  floorH: canvasTex(1024, 1024, (g, w, h) => { woodDraw("#7a5a40", "210,160,110", "40,20,8", 5)(g, w, h); g.strokeStyle = "rgba(30,15,5,.45)"; g.lineWidth = 3; for (let y = 0; y < h; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }, { repeat: [4, 4] }),
  wallH: canvasTex(512, 512, (g, w, h) => noiseFill(g, w, h, 21, "#b9b2a6", 0.05, 26000, 2), { repeat: [4, 2] }),
  dot: canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }),
  autumn: canvasTex(512, 640, streetDraw(SEAS.autumn, 3)),
  winter: canvasTex(512, 640, streetDraw(SEAS.winter, 4)),
  spring: canvasTex(512, 640, streetDraw(SEAS.spring, 5)),
  summer: canvasTex(512, 640, streetDraw(SEAS.summer, 6)),
  street: canvasTex(1024, 640, (g, w, h) => { streetDraw(SEAS.autumn, 9)(g, w, h); }),
  night: canvasTex(512, 640, nightDraw(81)),
  clock: canvasTex(256, 256, (g) => { g.fillStyle = "#f3ede0"; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.fillStyle = "#141414";
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.save(); g.translate(128, 128); g.rotate(a); g.fillRect(-3, -116, 6, i % 3 ? 12 : 22); g.restore(); } }),
  poster: canvasTex(256, 340, (g, w, h) => { g.fillStyle = "#efe7da"; g.fillRect(0, 0, w, h); g.strokeStyle = "#2a2622"; g.lineWidth = 6; g.beginPath(); g.arc(128, 150, 70, 0, 7); g.stroke();
    g.beginPath(); g.moveTo(80, 230); g.lineTo(176, 90); g.moveTo(176, 230); g.lineTo(80, 90); g.stroke(); g.fillStyle = "#2a2622"; g.font = "700 26px Inter, sans-serif"; g.textAlign = "center"; g.fillText("STUDIO LEJLA", 128, 300); }, { redraw: true }),
  /* his phone (in the flat): the salon's profile page, small (the 2D phone takes over from it) */
  prof: canvasTex(390, 844, (g, w, h) => {
    g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#111418"; g.font = "600 15px Inter, sans-serif"; g.fillText("23:41", 30, 32);
    g.font = "700 19px Inter, sans-serif"; g.fillText(Z.salon.handle, 54, 84);
    g.fillStyle = "#c9b8a6"; g.beginPath(); g.arc(62, 150, 40, 0, 7); g.fill();
    g.fillStyle = "#111418"; g.font = "700 17px Inter, sans-serif"; g.fillText(Z.salon.name, 20, 222); g.font = "400 14px Inter, sans-serif"; g.fillStyle = "#3a3f47"; g.fillText(Z.salon.bio, 20, 244);
    g.fillStyle = "#2f6fdc"; g.font = "600 14px Inter, sans-serif"; g.fillText(Z.salon.link, 20, 266);
    const C = ["#c9b8a6", "#9fc2b8", "#e0b08a", "#b7a8c9", "#a8c0d9", "#d6c7a1"]; for (let i = 0; i < 9; i++) { g.fillStyle = C[i % 6]; g.fillRect((i % 3) * 131, 330 + Math.floor(i / 3) * 131, 129, 129); }
  }, { redraw: true }),
};

/* ================= materials ================= */
const M = {
  cement: new THREE.MeshPhysicalMaterial({ map: T.cement, roughness: 0.62, clearcoat: 0.15, clearcoatRoughness: 0.6 }),
  plaster: new THREE.MeshStandardMaterial({ map: T.plaster, roughness: 0.95 }),
  slats: new THREE.MeshStandardMaterial({ map: T.slats, roughness: 0.6 }),
  oak: new THREE.MeshPhysicalMaterial({ map: T.oak, roughness: 0.45, clearcoat: 0.2, clearcoatRoughness: 0.5 }),
  leather: new THREE.MeshPhysicalMaterial({ color: 0x2a211b, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.35 }),
  chrome: new THREE.MeshStandardMaterial({ color: 0xdfe3e8, roughness: 0.14, metalness: 1 }),
  black: new THREE.MeshStandardMaterial({ color: 0x18181a, roughness: 0.5 }),
  white: new THREE.MeshStandardMaterial({ color: 0xf1ede6, roughness: 0.9 }),
  frame: new THREE.MeshStandardMaterial({ color: 0x1d1a17, roughness: 0.5 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.04, transparent: true, opacity: 0.16, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }),
  amber: new THREE.MeshPhysicalMaterial({ color: 0x9a5a1c, roughness: 0.12, transmission: 0.3, thickness: 0.05, clearcoat: 1 }),
  ceramic: new THREE.MeshPhysicalMaterial({ color: 0xf2eee8, roughness: 0.25, clearcoat: 0.6 }),
  terra: new THREE.MeshStandardMaterial({ color: 0xb9714e, roughness: 0.8 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x3f6b3a, roughness: 0.65, side: THREE.DoubleSide }),
  towel: new THREE.MeshStandardMaterial({ color: 0xe9e2d6, roughness: 1 }),
  towel2: new THREE.MeshStandardMaterial({ color: 0x8aa39a, roughness: 1 }),
  light: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.96, 0.88), toneMapped: false }),
  gold: new THREE.MeshStandardMaterial({ color: 0xd9a74a, roughness: 0.28, metalness: 0.95 }),
  bloomW: new THREE.MeshPhysicalMaterial({ color: 0xfbf6ef, roughness: 0.5, sheen: 0.6, sheenColor: new THREE.Color(0xffffff) }),
  phone: new THREE.MeshPhysicalMaterial({ color: 0x1b1b1f, roughness: 0.25, metalness: 0.6, clearcoat: 1 }),
  cape: new THREE.MeshPhysicalMaterial({ color: 0x2c3036, roughness: 0.42, sheen: 0.5, sheenColor: new THREE.Color(0x9aa4b2), side: THREE.DoubleSide }),
  strip: new THREE.MeshStandardMaterial({ color: 0xf6f3ee, roughness: 0.95 }),
  hairBit: new THREE.MeshStandardMaterial({ color: 0x2a1c12, roughness: 0.8 }),
};
const screenMat = (map, k = 0.95) => new THREE.MeshBasicMaterial({ map, toneMapped: false, color: new THREE.Color(k, k, k) });
function makePhone(parent, map) {
  const G = new THREE.Group(); parent.add(G);
  mesh(rbox(0.072, 0.008, 0.152, 0.006), M.phone, 0, 0, 0, G);
  const s = mesh(new THREE.PlaneGeometry(0.066, 0.143), screenMat(map), 0, 0.0045, 0, G, false); s.rotation.x = -Math.PI / 2;
  G.screen = s; return G;
}
/* a hair clipper (body + a chrome blade at +x); its long axis = local x */
function makeClipper(parent) {
  const G = new THREE.Group(); parent.add(G);
  mesh(rbox(0.12, 0.042, 0.038, 0.016), M.black, 0, 0, 0, G);
  mesh(rbox(0.022, 0.044, 0.042, 0.006), M.chrome, 0.068, 0, 0, G);
  mesh(rbox(0.006, 0.03, 0.044, 0.002), M.chrome, 0.082, 0, 0, G);
  mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.02, 8), M.gold, -0.02, 0.022, 0, G, false).rotation.z = Math.PI / 2;
  return G;
}

/* =====================================================================================================================
   S — THE SALON (origin): the chair at the origin facing +z (the mirror wall z +1.3); the back wall z −2.4 (door + window)
   ===================================================================================================================== */
PARENT = SS;
const BZ = -2.4, MZW = 1.3, CEIL = 3.0;
mesh(new THREE.PlaneGeometry(14, 14), M.cement, 0, 0, -2, SS).rotation.x = -Math.PI / 2;
/* the back wall with a real door opening (x 0.55 … 1.35, h 2.1) */
{
  const D0 = 0.55, D1 = 1.35, DH = 2.1, th = 0.12;
  mesh(new THREE.BoxGeometry(2.4 + D0, CEIL, th), M.plaster, (-2.4 + D0) / 2, CEIL / 2, BZ - th / 2, SS, false);
  mesh(new THREE.BoxGeometry(2.4 - D1, CEIL, th), M.plaster, (2.4 + D1) / 2, CEIL / 2, BZ - th / 2, SS, false);
  mesh(new THREE.BoxGeometry(D1 - D0, CEIL - DH, th), M.plaster, (D0 + D1) / 2, (CEIL + DH) / 2, BZ - th / 2, SS, false);
  // the door frame + the open glass door (swung in, against the wall)
  [[D0, DH / 2, 0.05, DH], [D1, DH / 2, 0.05, DH], [(D0 + D1) / 2, DH, D1 - D0 + 0.05, 0.05]].forEach(([x, y, w, h]) => mesh(new THREE.BoxGeometry(w, h, th + 0.02), M.frame, x, y, BZ - th / 2, SS));
  const DG = new THREE.Group(); DG.position.set(D1, 0, BZ + 0.02); DG.rotation.y = -1.25; SS.add(DG);
  mesh(new THREE.BoxGeometry(D1 - D0 - 0.04, DH - 0.04, 0.03), M.frame, -(D1 - D0) / 2, DH / 2, 0, DG).scale.set(1, 1, 1);
  const gl = mesh(new THREE.PlaneGeometry(D1 - D0 - 0.16, DH - 0.2), M.glass, -(D1 - D0) / 2, DH / 2, 0.017, DG, false); gl.renderOrder = 5;
  mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.5, 10), M.chrome, -(D1 - D0) + 0.1, 1.05, 0.06, DG);
  /* outside: the street (sunlit), the pavement */
  mesh(new THREE.PlaneGeometry(8, 4.5), new THREE.MeshBasicMaterial({ map: T.street, toneMapped: false, color: new THREE.Color(0.95, 0.95, 0.95) }), 0.9, 1.7, -6.5, SS, false);
  mesh(new THREE.PlaneGeometry(8, 4), new THREE.MeshStandardMaterial({ color: 0xb8b0a4, roughness: 0.9 }), 0.9, 0.002, -4.6, SS, false).rotation.x = -Math.PI / 2;
}
/* the window (x −1.3): the season outside (swapped per Saturday) */
const WIN = { x: -1.3, y: 1.55, w: 1.1, h: 1.3 };
const winMat = new THREE.MeshBasicMaterial({ map: T.summer, toneMapped: false, color: new THREE.Color(0.97, 0.97, 0.97) });
{
  mesh(new THREE.PlaneGeometry(WIN.w, WIN.h), winMat, WIN.x, WIN.y, BZ + 0.004, SS, false);
  const fw = 0.05; [[0, WIN.h / 2, WIN.w + fw, fw], [0, -WIN.h / 2, WIN.w + fw, fw], [-WIN.w / 2, 0, fw, WIN.h], [WIN.w / 2, 0, fw, WIN.h], [0, 0, 0.03, WIN.h]].forEach(([a, b, w, h]) => mesh(new THREE.BoxGeometry(w, h, 0.07), M.frame, WIN.x + a, WIN.y + b, BZ + 0.035, SS));
  mesh(new THREE.BoxGeometry(WIN.w + 0.18, 0.04, 0.2), M.oak, WIN.x, WIN.y - WIN.h / 2 - 0.03, BZ + 0.1);
  // a bench under it with a cushion, a magazine
  mesh(rbox(1.2, 0.08, 0.42, 0.02), M.oak, WIN.x, 0.44, BZ + 0.26);
  [-0.5, 0.5].forEach((dx) => mesh(rbox(0.06, 0.4, 0.38, 0.01), M.black, WIN.x + dx, 0.2, BZ + 0.26));
  mesh(rbox(0.5, 0.08, 0.36, 0.035), cloth(0x8aa39a, "weave", 0.95), WIN.x - 0.25, 0.52, BZ + 0.26);
  mesh(rbox(0.22, 0.008, 0.28, 0.003), M.white, WIN.x + 0.3, 0.485, BZ + 0.24).rotation.y = 0.2;
}
/* walls, ceiling, an oak slat panel, a shelf, a plant, a poster, coat hooks with a jacket */
{
  const sw = mesh(new THREE.PlaneGeometry(4.2, CEIL), M.plaster, -2.4, CEIL / 2, -0.55, SS, false); sw.rotation.y = Math.PI / 2;
  const sw2 = mesh(new THREE.PlaneGeometry(4.2, CEIL), M.plaster, 2.4, CEIL / 2, -0.55, SS, false); sw2.rotation.y = -Math.PI / 2;
  mesh(new THREE.PlaneGeometry(5, CEIL), M.plaster, 0, CEIL / 2, MZW + 0.02, SS, false).rotation.y = Math.PI;
  const ce = mesh(new THREE.PlaneGeometry(5, 4.2), M.plaster, 0, CEIL, -0.55, SS, false); ce.rotation.x = Math.PI / 2;
  mesh(new THREE.BoxGeometry(0.95, CEIL, 0.03), M.slats, -0.1, CEIL / 2, BZ + 0.016, SS, false);
  mesh(rbox(0.85, 0.03, 0.22, 0.01), M.oak, -0.1, 1.55, BZ + 0.13);
  const r = rng(12); for (let i = 0; i < 6; i++) { const x = -0.45 + i * 0.14; mesh(new THREE.CylinderGeometry(0.028, 0.03, 0.12 + r() * 0.06, 16), i % 3 === 1 ? M.amber : i % 3 ? M.white : M.black, x, 1.63, BZ + 0.13); }
  mesh(rbox(0.26, 0.34, 0.02, 0.006), M.frame, -0.1, 2.1, BZ + 0.04); mesh(new THREE.PlaneGeometry(0.22, 0.3), new THREE.MeshStandardMaterial({ map: T.poster, roughness: 0.7 }), -0.1, 2.1, BZ + 0.052, SS, false);
  // the plant (a big pot, broad leaves) in the corner by the door
  mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.4, 28), M.terra, 1.85, 0.2, BZ + 0.35);
  const r2 = rng(29); for (let i = 0; i < 16; i++) { const a = r2() * 6.28, tl = 0.25 + r2() * 0.55, L = 0.4 + r2() * 0.45; const lf = mesh(new THREE.SphereGeometry(0.08, 12, 8), M.leaf, 1.85 + Math.sin(a) * Math.sin(tl) * L * 0.55, 0.42 + Math.cos(tl) * L, BZ + 0.35 + Math.cos(a) * Math.sin(tl) * L * 0.55); lf.scale.set(0.42, 1.7, 0.1); lf.rotation.set(Math.cos(a) * tl, a, Math.sin(a) * tl); }
  // coat hooks + a jacket (left of the door)
  mesh(rbox(0.5, 0.04, 0.05, 0.01), M.oak, 0.15 + 1.0 - 0.9, 1.75, BZ + 0.03);
}
/* recessed ceiling lights (+ the soft light they give) */
{
  [[-0.9, -1.4], [0.9, -1.4], [-0.9, 0.2], [0.9, 0.2], [0, -0.6]].forEach(([x, z]) => { const d = mesh(new THREE.CircleGeometry(0.07, 28), M.light, x, CEIL - 0.002, z, SS, false); d.rotation.x = Math.PI / 2; sprite(T.dot, 0xfff1dc, 0.35, SS, x, CEIL - 0.03, z); });
}
/* the mirror wall: a REAL mirror (Reflector) over a floating oak counter; tools, products, the framed photo */
const mirror = new Reflector(new THREE.PlaneGeometry(1.25, 1.45), { textureWidth: 1024, textureHeight: 1200, color: 0xb9bcc0, clipBias: 0.003 });
mirror.position.set(0, 1.68, MZW - 0.005); mirror.rotation.y = Math.PI; SS.add(mirror);
const PHOTO = {};
{
  mesh(rbox(1.33, 1.53, 0.03, 0.01), M.frame, 0, 1.68, MZW + 0.012);
  mesh(rbox(1.6, 0.05, 0.36, 0.012), M.oak, 0, 0.9, MZW - 0.18);
  mesh(rbox(1.56, 0.32, 0.3, 0.012), M.oak, 0, 0.73, MZW - 0.16);
  // on the counter: a clipper on a towel, a comb, a spray bottle, a stack of towels, a small plant, the PHOTO
  mesh(rbox(0.3, 0.012, 0.18, 0.004), M.towel2, -0.38, 0.932, MZW - 0.2);
  const cl = makeClipper(SS); cl.position.set(-0.38, 0.946, MZW - 0.2); cl.rotation.set(0, 0.3, Math.PI / 2 * 0); cl.rotation.x = -Math.PI / 2 * 0; cl.rotation.z = 0; cl.rotation.y = 0.35;
  mesh(rbox(0.16, 0.006, 0.03, 0.002), M.black, -0.12, 0.928, MZW - 0.14).rotation.y = -0.4;
  mesh(new THREE.CylinderGeometry(0.03, 0.032, 0.17, 18), M.white, -0.62, 1.01, MZW - 0.24);
  mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.05, 10), M.black, -0.62, 1.12, MZW - 0.24);
  [0, 1, 2].forEach((k) => mesh(rbox(0.26, 0.05, 0.16, 0.02), k === 1 ? M.towel2 : M.towel, 0.38, 0.95 + k * 0.052, MZW - 0.22));
  mesh(new THREE.CylinderGeometry(0.045, 0.035, 0.08, 18), M.ceramic, 0.6, 0.965, MZW - 0.26);
  const r3 = rng(41); for (let i = 0; i < 9; i++) { const a = r3() * 6.28, L = 0.07 + r3() * 0.06; const lf = mesh(new THREE.SphereGeometry(0.025, 10, 8), M.leaf, 0.6 + Math.sin(a) * 0.03, 1.02 + L * 0.6, MZW - 0.26 + Math.cos(a) * 0.03); lf.scale.set(0.5, 1.8, 0.15); lf.rotation.set(Math.cos(a) * 0.5, a, Math.sin(a) * 0.5); }
  // the framed photo (standing, a little turned to the chair): its picture = the wedding moment, rendered at load (capturePhoto)
  const G = new THREE.Group(); G.position.set(0.78, 0.925, MZW - 0.22); G.rotation.set(-0.09, Math.PI + 0.32, 0); SS.add(G);
  mesh(rbox(0.2, 0.25, 0.018, 0.004), M.gold, 0, 0.125, 0, G);
  mesh(new THREE.PlaneGeometry(0.17, 0.22), M.white, 0, 0.125, 0.0095, G, false);
  PHOTO.cv = document.createElement("canvas"); PHOTO.cv.width = 640; PHOTO.cv.height = 800;
  { const g = PHOTO.cv.getContext("2d"); g.fillStyle = "#ddd"; g.fillRect(0, 0, 640, 800); }
  PHOTO.tex = new THREE.CanvasTexture(PHOTO.cv); PHOTO.tex.colorSpace = THREE.SRGBColorSpace; PHOTO.tex.anisotropy = 8;
  mesh(new THREE.PlaneGeometry(0.15, 0.1875), new THREE.MeshStandardMaterial({ map: PHOTO.tex, roughness: 0.35, metalness: 0 }), 0, 0.125, 0.0102, G, false);
  const st = mesh(new THREE.BoxGeometry(0.02, 0.18, 0.01), M.gold, 0, 0.08, -0.04, G); st.rotation.x = 0.35;
  PHOTO.G = G;
}
/* the barber chair (facing +z) */
{
  mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.03, 48), M.chrome, 0, 0.015, 0);
  mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.34, 24), M.chrome, 0, 0.2, 0);
  mesh(rbox(0.54, 0.12, 0.5, 0.05), M.leather, 0, 0.5, 0.04);
  const bk = mesh(rbox(0.52, 0.64, 0.1, 0.05), M.leather, 0, 0.9, -0.21); bk.rotation.x = -0.1;
  mesh(rbox(0.26, 0.12, 0.08, 0.035), M.leather, 0, 1.3, -0.25);
  [-1, 1].forEach((s) => { mesh(rbox(0.08, 0.06, 0.44, 0.025), M.leather, s * 0.31, 0.73, 0.04); mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.2, 10), M.chrome, s * 0.31, 0.62, 0.18); });
  mesh(rbox(0.42, 0.03, 0.14, 0.01), M.chrome, 0, 0.2, 0.44);
}
/* hair on the floor round the chair (more each Saturday: InstancedMesh, count per stage) */
const BITS_N = 900, BITS = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.0016, 0.022, 2, 4), M.hairBit, BITS_N); BITS.receiveShadow = true; SS.add(BITS);
{ const r = rng(77), o = new THREE.Object3D(); for (let i = 0; i < BITS_N; i++) { const a = r() * 6.28, rr = 0.18 + Math.pow(r(), 0.7) * 0.75; o.position.set(Math.cos(a) * rr, 0.003, Math.sin(a) * rr * 0.9 + 0.05); o.rotation.set(Math.PI / 2, 0, r() * 6.28); o.scale.setScalar(0.6 + r() * 0.9); o.updateMatrix(); BITS.setMatrixAt(i, o.matrix); } BITS.count = 0; }
/* the wedding: white flowers on the counter, a garland of small lights over the mirror, petals on the floor */
const WED = new THREE.Group(); SS.add(WED);
{
  const r = rng(91);
  const vase = mesh(new THREE.CylinderGeometry(0.06, 0.045, 0.2, 24), M.glass, 0.12, 1.0, MZW - 0.22, WED, false);
  for (let i = 0; i < 14; i++) { const a = r() * 6.28, rr = r() * 0.08; const f = mesh(new THREE.SphereGeometry(0.035, 14, 10), M.bloomW, 0.12 + Math.cos(a) * rr, 1.17 + r() * 0.08, MZW - 0.22 + Math.sin(a) * rr, WED); f.scale.set(1, 0.75, 1); }
  for (let i = 0; i < 26; i++) { const u = i / 25, x = lerp(-0.66, 0.66, u), y = 2.42 + 0.05 * Math.sin(u * Math.PI * 3); mesh(new THREE.SphereGeometry(0.008, 8, 6), M.light, x, y, MZW - 0.05, WED, false); sprite(T.dot, 0xffdca0, 0.07, WED, x, y, MZW - 0.06); }
  for (let i = 0; i < 70; i++) { const p = mesh(new THREE.CircleGeometry(0.012, 10), M.bloomW, (r() - 0.5) * 1.6, 0.004, (r() - 0.5) * 1.4 + 0.2, WED, false); p.rotation.x = -Math.PI / 2; p.rotation.z = r() * 6; }
  WED.visible = false;
}
/* the salon light: morning sun from the window side + the ceiling + a warm bounce */
const SUN = new THREE.DirectionalLight(0xffe2bc, 2.4);
{
  SUN.position.set(-2.2, 3.4, -2.6); SUN.target.position.set(0.1, 0.8, 0); SS.add(SUN, SUN.target);
  SUN.castShadow = true; SUN.shadow.mapSize.set(2048, 2048); SUN.shadow.camera.left = -3; SUN.shadow.camera.right = 3; SUN.shadow.camera.top = 3; SUN.shadow.camera.bottom = -3; SUN.shadow.bias = -0.0004; SUN.shadow.normalBias = 0.02; SUN.shadow.radius = 5;
  SS.add(new THREE.HemisphereLight(0xeaf2ff, 0x8a7a66, 0.75));
  const top = new THREE.RectAreaLight(0xfff0dc, 3.2, 1.4, 1.4); top.position.set(0, 2.95, -0.2); top.lookAt(0, 0, -0.2); SS.add(top);
  const mir = new THREE.RectAreaLight(0xfff4e6, 2.2, 1.2, 0.4); mir.position.set(0, 2.45, MZW - 0.1); mir.lookAt(0, 1.3, 0); SS.add(mir);
  const back = new THREE.RectAreaLight(0xcfe0ff, 1.4, WIN.w, WIN.h); back.position.set(WIN.x, WIN.y, BZ + 0.1); back.lookAt(WIN.x + 0.5, 1.0, 0); SS.add(back);
}

/* ---------- the people in the salon ---------- */
const brow = (hex) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.9 });
const lips = new THREE.MeshStandardMaterial({ color: 0xa54a4f, roughness: 0.42 });
const lashM = new THREE.MeshStandardMaterial({ color: 0x140d0a, roughness: 0.8 });
const AMAR_SKIN = 0xd2a283, AMAR_HAIR = 0x2b1c12, LEJLA_SKIN = 0xe7bfa2, LEJLA_HAIR = 0x3a2216;
const amarHairM = hairMat(AMAR_HAIR);
const amarHead = (o = {}) => Object.assign({ beard: false, buzz: AMAR_HAIR, jaw: 0.97, messy: 0.75, hairM: amarHairM, brow: brow(0x24170f) }, o);
const lejlaHead = { beard: false, buzz: LEJLA_HAIR, jaw: 0.86, mouthMat: lips, brow: brow(0x2e1b12), lashes: lashM, blush: 0xff6f7d };
const tee = cloth(0x5d6670, "weave", 0.95), jeans = cloth(0x33415a), jacketBrown = cloth(0x6b4a33, "weave", 0.85);
/* Amar at the door (the first Saturday): a brown jacket over a tee, hair still long */
const AD = makePerson({ parent: SS, x: 0.95, z: -1.75, ry: -0.47, stand: true, sit: 0.92, skin: AMAR_SKIN, top: jacketBrown, collar: true, pants: jeans, shoe: MP.sneaker, head: amarHead({ hairLen: 0.034 }) });
/* Amar in the chair (under the cape; the arms are not drawn) */
const AC = makePerson({ parent: SS, x: 0, z: 0.02, ry: 0, sit: 0.56, skin: AMAR_SKIN, top: tee, pants: jeans, shoe: MP.sneaker, head: amarHead({ hairLen: 0.03 }) });
AC.showArm(0, false); AC.showArm(1, false);
/* the cape: one clean shape from the white neck strip over the shoulders, draped over the armrests and his lap to below the knees */
const CAPE = new THREE.Group(); AC.G.add(CAPE);
{
  const prof = [[0.39, 0.42], [0.385, 0.5], [0.37, 0.62], [0.355, 0.76], [0.31, 0.92], [0.27, 1.03], [0.2, 1.1], [0.11, 1.155], [0.062, 1.17]];
  const g = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 96, 0, Math.PI * 2), P = g.attributes.position;
  for (let i = 0; i < P.count; i++) {
    let x = P.getX(i), y = P.getY(i), z = P.getZ(i); const a = Math.atan2(x, z), k = 1 + 0.028 * Math.sin(a * 10 + y * 7) * clamp(1.15 - y, 0, 1);
    x *= k; z *= k;
    if (z > 0) { const f = smooth(0.82, 0.5, y) * Math.pow(Math.max(0, Math.cos(a)), 0.6); z += f * 0.36; y -= f * 0.05 * (1 - Math.abs(Math.sin(a))); }
    else z *= 0.62;
    P.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals();
  mesh(g, M.cape, 0, 0, 0, CAPE);
  const strip = mesh(new THREE.TorusGeometry(0.062, 0.016, 10, 40), M.strip, 0, 1.175, 0.0, CAPE); strip.rotation.x = Math.PI / 2; strip.scale.set(1.05, 0.95, 1);
  // hair cuttings on the cape (shoulders + lap)
  const r = rng(55); for (let i = 0; i < 70; i++) { const a = (r() - 0.5) * 2.4, y = 0.98 + r() * 0.12, rr = lerp(0.29, 0.2, (y - 0.98) / 0.12) + 0.004; const b = mesh(new THREE.CapsuleGeometry(0.0015, 0.016, 2, 4), M.hairBit, Math.sin(a) * rr, y, Math.cos(a) * rr * 0.98, CAPE, false); b.rotation.set(r() * 3, r() * 3, r() * 3); }
}
/* Amar at the wedding: seated in the chair, a dark suit, white shirt, bow tie, a white flower; bald */
const suit = cloth(0x1f2430, "weave", 0.7);
const AW = makePerson({ parent: SS, x: 0, z: 0.02, ry: 0, sit: 0.56, skin: AMAR_SKIN, top: suit, collar: true, collarMat: cloth(0x171b24, "weave", 0.5), shirtV: M.white, bowtie: M.black, flower: M.bloomW, pants: suit, head: amarHead({ hairLen: 0, paint: 0.25 }) });
/* Lejla: standing, a black barber apron over a top (another colour every season), her hair up in a bun */
const LTOPS = [cloth(0xe9dccb, "knit"), cloth(0x9fb7a8, "knit"), cloth(0xc98e8e, "knit"), cloth(0xeae6dc, "weave", 0.85), cloth(0xd8b06a, "weave", 0.85)];
const LS = makePerson({ parent: SS, x: 0.05, z: -0.48, ry: 0, stand: true, sit: 0.9, scale: 0.95, fem: true, skin: LEJLA_SKIN, top: LTOPS[0], apron: Object.assign(cloth(0x1c1c1e, "weave", 0.7), { side: THREE.DoubleSide }), pants: cloth(0x2a2a30), shoe: MP.sneaker,
  hairStyle: "bun", hairM: hairMat(LEJLA_HAIR), earrings: true, head: lejlaHead });
const LW = makePerson({ parent: SS, x: 0.05, z: -0.48, ry: 0, stand: true, sit: 0.9, scale: 0.95, fem: true, skin: LEJLA_SKIN, top: new THREE.MeshPhysicalMaterial({ color: 0xfbf7f1, roughness: 0.55, sheen: 0.7, sheenColor: new THREE.Color(0xffffff) }), vneck: true, necklace: true,
  skirt: new THREE.MeshPhysicalMaterial({ color: 0xfbf7f1, roughness: 0.6, sheen: 0.8, sheenColor: new THREE.Color(0xffffff) }), hairStyle: "bun", hairM: hairMat(LEJLA_HAIR), earrings: true,
  veil: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.8, transparent: true, opacity: 0.38, side: THREE.DoubleSide, depthWrite: false }), head: lejlaHead });
/* her tools: the clipper (right hand), a comb (left hand) */
const CLIP = makeClipper(SS), COMB = mesh(rbox(0.14, 0.004, 0.028, 0.0015), M.black, 0, 0, 0, SS);
/* her phone (at the counter, she sends him the offer), his phone */
const LPH = makePhone(SS, T.prof);

/* =====================================================================================================================
   H — HIS FLAT (x +40): Friday 23:40. He stands at the origin facing +z; the camera is his mirror.
   ===================================================================================================================== */
PARENT = SH;
const HZ = -1.25;
{
  mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshPhysicalMaterial({ map: T.floorH, roughness: 0.45, clearcoat: 0.25 }), 0, 0, 0, SH, false).rotation.x = -Math.PI / 2;
  const wm = new THREE.MeshStandardMaterial({ map: T.wallH, roughness: 0.95 });
  mesh(new THREE.PlaneGeometry(6, 3), wm, 0, 1.5, HZ, SH, false);
  const lw = mesh(new THREE.PlaneGeometry(4, 3), wm, -1.5, 1.5, 0.5, SH, false); lw.rotation.y = Math.PI / 2;
  const rw = mesh(new THREE.PlaneGeometry(4, 3), wm, 1.5, 1.5, 0.5, SH, false); rw.rotation.y = -Math.PI / 2;
  /* the door (closed) with the suit on a hanger hooked over its top: the best man's suit, a white flower on the lapel */
  const DX = 0.5;
  mesh(rbox(0.86, 2.06, 0.05, 0.01), new THREE.MeshStandardMaterial({ color: 0xe8e2d8, roughness: 0.7 }), DX, 1.03, HZ + 0.03);
  [[DX - 0.45, 1.05, 0.05, 2.12], [DX + 0.45, 1.05, 0.05, 2.12], [DX, 2.11, 0.95, 0.05]].forEach(([x, y, w, h]) => mesh(new THREE.BoxGeometry(w, h, 0.07), M.white, x, y, HZ + 0.03));
  mesh(new THREE.SphereGeometry(0.03, 16, 12), M.chrome, DX - 0.34, 1.0, HZ + 0.08);
  const S = new THREE.Group(); S.position.set(DX + 0.05, 1.42, HZ + 0.12); S.rotation.y = 0.04; SH.add(S);
  mesh(new THREE.TorusGeometry(0.035, 0.004, 6, 20, Math.PI * 1.4), M.chrome, 0, 0.42, -0.05, S).rotation.z = -0.3;
  mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.42, 8), M.oak, 0, 0.33, 0, S).rotation.z = Math.PI / 2;
  const jk = mesh(rbox(0.44, 0.66, 0.12, 0.05), suit, 0, 0.0, 0, S); jk.scale.set(1, 1, 1);
  [-1, 1].forEach((s) => { mesh(new THREE.CapsuleGeometry(0.05, 0.5, 6, 12), suit, s * 0.23, -0.05, -0.01, S).rotation.z = s * 0.08; });
  const sv = new THREE.Shape(); sv.moveTo(-0.08, 0.31); sv.lineTo(0.08, 0.31); sv.lineTo(0, -0.02); sv.lineTo(-0.08, 0.31);
  mesh(new THREE.ShapeGeometry(sv), M.white, 0, 0, 0.062, S, false);
  [-1, 1].forEach((s) => { const l = mesh(rbox(0.06, 0.26, 0.01, 0.004), cloth(0x171b24, "weave", 0.5), s * 0.07, 0.17, 0.064, S, false); l.rotation.z = s * 0.35; });
  mesh(new THREE.SphereGeometry(0.022, 14, 10), M.bloomW, -0.12, 0.2, 0.075, S, false);
  mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.05, 6), M.leaf, -0.11, 0.17, 0.072, S, false);
  /* the wall clock: 23:40 (analog) */
  const CK = new THREE.Group(); CK.position.set(-0.38, 1.98, HZ + 0.02); SH.add(CK);
  mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 48), M.black, 0, 0, 0, CK).rotation.x = Math.PI / 2;
  mesh(new THREE.CircleGeometry(0.137, 48), new THREE.MeshStandardMaterial({ map: T.clock, roughness: 0.6 }), 0, 0, 0.016, CK, false);
  const hand = (len, w, ang) => { const g = new THREE.Group(); g.position.z = 0.02; g.rotation.z = -ang; CK.add(g); mesh(new THREE.BoxGeometry(w, len, 0.004), M.black, 0, len / 2 - 0.015, 0, g, false); return g; };
  hand(0.08, 0.012, (11 + 40 / 60) / 12 * Math.PI * 2); hand(0.115, 0.008, 40 / 60 * Math.PI * 2);
  /* a window (night city) on the left wall, a shelf with keys + a cologne */
  const wnd = mesh(new THREE.PlaneGeometry(0.9, 1.2), new THREE.MeshBasicMaterial({ map: T.night, toneMapped: false, color: new THREE.Color(0.8, 0.8, 0.9) }), -1.49, 1.55, -0.35, SH, false); wnd.rotation.y = Math.PI / 2;
  [[0, 0.62, 0.95, 0.05], [0, -0.62, 0.95, 0.05], [0.46, 0, 0.05, 1.25], [-0.46, 0, 0.05, 1.25]].forEach(([a, b, w, h]) => { const f = mesh(new THREE.BoxGeometry(0.06, h, w), M.white, -1.47, 1.55 + b, -0.35 + a, SH); });
  mesh(rbox(0.7, 0.03, 0.2, 0.01), M.oak, -0.62, 1.05, HZ + 0.1);
  mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.12, 14), M.amber, -0.8, 1.125, HZ + 0.1);
  mesh(rbox(0.06, 0.012, 0.03, 0.005), M.chrome, -0.48, 1.072, HZ + 0.1).rotation.y = 0.5;
}
const AH = makePerson({ parent: SH, x: 0, z: 0, ry: 0, stand: true, sit: 0.92, skin: AMAR_SKIN, top: tee, pants: jeans, shoe: MP.sneaker, shortSleeve: true, head: amarHead({ hairLen: 0.036 }) });
const HPH = makePhone(SH, T.prof);
const hphL = new THREE.PointLight(0xdfe8ff, 0, 0.9, 2); SH.add(hphL);
{
  SH.add(new THREE.HemisphereLight(0x8094c8, 0x20160f, 0.35));
  const vanity = new THREE.RectAreaLight(0xffe0bc, 5.5, 1.0, 0.25); vanity.position.set(0, 2.1, 0.9); vanity.lookAt(0, 1.55, 0); SH.add(vanity);
  const key = new THREE.SpotLight(0xffd6a8, 6, 6, 0.6, 0.8, 1.6); key.position.set(0.35, 2.4, 1.3); key.target.position.set(0, 1.5, 0); SH.add(key, key.target);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.01; key.shadow.radius = 4;
  const wl = new THREE.RectAreaLight(0x6f86ff, 1.6, 0.9, 1.2); wl.position.set(-1.4, 1.55, -0.35); wl.lookAt(0, 1.4, 0); SH.add(wl);
}

/* ================= post ================= */
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W * PR, H * PR, { samples: 4, type: THREE.HalfFloatType }));
composer.setPixelRatio(PR); composer.setSize(W, H);
composer.addPass(new RenderPass(scene, camera));
const bokeh = new BokehPass(scene, camera, { focus: 2.0, aperture: 0.003, maxblur: 0.012 });
composer.addPass(bokeh);
const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.18, 0.4, 0.92);
composer.addPass(bloom);
composer.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uVig: { value: 0.28 }, uGrain: { value: 0.02 }, uWarm: { value: 0 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uVig, uGrain, uWarm; varying vec2 vUv;
    void main(){ vec3 col = texture2D(tDiffuse, vUv).rgb; vec2 d = vUv - 0.5;
      col = mix(col, col * col * (3.0 - 2.0 * col), 0.14);
      float l = dot(col, vec3(0.299, 0.587, 0.114)); col = mix(vec3(l), col, 1.12); col = clamp(col, 0.0, 1.0);
      col += (1.0 - l) * vec3(-0.004, 0.002, 0.012) + l * vec3(0.02, 0.008, -0.012);
      col += uWarm * vec3(0.03, 0.012, -0.02);
      float v = smoothstep(0.95, 0.25, length(d * vec2(1.0, 0.7))); col *= mix(1.0 - uVig, 1.0, v);
      float n = fract(sin(dot(vUv * vec2(1080.0, 1920.0) + uTime * 91.7, vec2(12.9898, 78.233))) * 43758.5453); col += (n - 0.5) * uGrain;
      gl_FragColor = vec4(col, 1.0); }`,
});
composer.addPass(grade);

/* ================= which set, which stage, which shot ================= */
const OFF = { S: 0, H: 40 };
const SHT = Object.fromEntries(Object.entries(Z.shots3d).map(([k, s]) => [k, { set: s[4] || "S", pos: v3(...s[0]).add(v3(OFF[s[4] || "S"], 0, 0)), tgt: v3(...s[1]).add(v3(OFF[s[4] || "S"], 0, 0)), fov: s[2], ap: s[3] }]));
const ease3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const mixS = (A, B, k) => ({ set: A.set, pos: A.pos.clone().lerp(B.pos, k), tgt: A.tgt.clone().lerp(B.tgt, k), fov: lerp(A.fov, B.fov, k), ap: lerp(A.ap, B.ap, k) });
const orbitS = (S, a, dy = 0) => { const p = S.pos.clone().sub(S.tgt), cs = Math.cos(a), sn = Math.sin(a); return Object.assign({}, S, { pos: v3(p.x * cs + p.z * sn, p.y + dy, -p.x * sn + p.z * cs).add(S.tgt), tgt: S.tgt.clone() }); };
const bezS = (A, B, ctrl, k) => { const a = (1 - k) * (1 - k), b = 2 * k * (1 - k), cc = k * k, kt = 1 - (1 - k) * (1 - k);
  return { set: A.set, pos: A.pos.clone().multiplyScalar(a).add(ctrl.clone().multiplyScalar(b)).add(B.pos.clone().multiplyScalar(cc)), tgt: A.tgt.clone().lerp(B.tgt, kt), fov: lerp(A.fov, B.fov, k), ap: lerp(A.ap, B.ap, k) }; };

function setAt(t) { return t >= c.homeIn && t < c.salonIn ? "H" : "S"; }
/* the salon's stage: who is there, the season, his hair */
const STAGES = {
  present: { season: "summer" },
  door: { season: "autumn", hair: 0.034, top: 0 },
  s1: { season: "autumn", hair: 0.03, top: 0, bits: 120 },
  s2: { season: "autumn", hair: 0.021, top: 1, bits: 260 },
  s3: { season: "winter", hair: 0.013, top: 2, bits: 380 },
  s4: { season: "spring", hair: 0.0065, top: 3, bits: 500 },
  s5: { season: "summer", hair: 0, paint: 0.42, top: 4, bits: 650 },
  wed: { season: "summer", hair: 0, paint: 0.25 },
};
function stageAt(t) {
  if (t < c.homeIn || t >= c.photo) return "present";
  if (t < c.chairIn) return "door";
  if (t < c.cut2) return "s1";
  if (t < c.cut3) return "s2";
  if (t < c.cut4) return "s3";
  if (t < c.cut5) return "s4";
  if (t < c.wedIn) return "s5";
  return "wed";
}
function shot(t) {
  const set = setAt(t);
  if (set === "H") {
    /* the mirror (a slow push) → he looks down at the phone → the camera flows over his shoulder down into his eyes: the POV */
    const W0 = orbitS(mixS(SHT.mirror, SHT.mirrorIn, smooth(c.homeIn, c.flowIn + 0.3, t)), 0.04 * Math.sin(t * 0.5));
    const k = ease3(clamp((t - c.flowIn) / (c.pov - c.flowIn)));
    if (k <= 0) return W0;
    const eye = v3(...AH.L(0.0, 1.69, 0.12)), tgt = HPH.localToWorld(v3(0.0, 0, 0.004));
    const PV = { set: "H", pos: eye, tgt, fov: 24, ap: 0.0012 };
    return bezS(W0, PV, v3(40 + 0.25, 1.95, 0.55), k);
  }
  const st = stageAt(t);
  if (st === "present") {
    if (t < c.homeIn) return orbitS(mixS(SHT.photo, SHT.photoIn, ease3(clamp(t / c.homeIn))), 0.03 * Math.sin(t * 0.7));
    /* the end: from the photo close back out to the frame-0 framing (the loop) */
    return orbitS(mixS(SHT.photoIn, SHT.photo, ease3(clamp((t - c.photo) / (DUR - c.photo)))), 0.03 * Math.sin(t * 0.7));
  }
  if (st === "door") {
    return orbitS(mixS(SHT.door, SHT.doorIn, ease3(smooth(c.salonIn, c.chairIn, t))), 0.02 * Math.sin(t));
  }
  if (st === "wed") return orbitS(mixS(SHT.wed, orbitS(SHT.wed, 0.0), 0), 0.035 * Math.sin((t - c.wedIn) * 0.5) - 0.03 * smooth(c.wedIn, c.snap, t), 0);
  /* the mirror two-shot; a push-in on "gotov"; a slightly different angle each Saturday (the cuts read as new days) */
  const ang = { s1: 0, s2: -0.07, s3: 0.07, s4: -0.04, s5: 0.0 }[st];
  let S = orbitS(SHT.two, ang + 0.025 * Math.sin(t * 0.6));
  if (st === "s1") S = mixS(S, SHT.twoIn, ease3(smooth(c.gone - 0.2, c.gone + 1.4, t)));
  if (st === "s5") S = mixS(S, orbitS(SHT.twoIn, 0), 0.35 * smooth(c.stop, c.kafa + 0.6, t));
  return S;
}

/* ================= poses ================= */
const IDLE = (t, ph) => ({ lean: 0.012 * Math.sin(t * 1.3 + ph), lid: blink(t, 3.3 + ph * 0.3, ph) });
const mixA = (A, B, k) => { const o = {}; for (const key of ["wr", "pole", "fwd", "up"]) o[key] = A[key].map((v, i) => lerp(v, B[key][i], k)); o.curl = lerp(A.curl, B.curl, k); o.grip = lerp(A.grip ?? 0, B.grip ?? 0, k); return o; };
const toW = (P, w) => ({ wr: P.L(...w.wr), pole: P.L(...w.pole), fwd: P.D(...w.fwd), up: P.D(...w.up), curl: w.curl, grip: w.grip });
/* a standing person's hanging arm (in their own frame; SHY = the shoulder height) */
const HANG = (P, s) => { const sy = (P.o.sit + 0.08 + 0.45); return { wr: [s * 0.21, sy - 0.5, 0.05], pole: [s * 0.6, sy - 0.2, -0.4], fwd: [s * 0.05, -1, 0.1], up: [s * 0.95, 0, 0.3], curl: 0.35 }; };

/* ---------- the phone grip (slobodni-dani round 3): the phone across the palm, the thumb free over the screen ---------- */
const _ph2 = new THREE.Object3D(); _ph2.position.set(0.05, -0.021, 0.072);
_ph2.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(v3(0, 0, -1), v3(0, -1, 0), v3(-1, 0, 0))); _ph2.updateMatrix();
const _qa = new THREE.Quaternion();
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

/* ---------- H: Amar at his mirror ---------- */
function poseHome(t) {
  const P = AH, I = IDLE(t, 0.4);
  const grab = smooth(c.hairGrab - 0.15, c.hairGrab + 0.35, t) * (1 - smooth(c.callUp - 0.3, c.callUp + 0.05, t));
  const call = smooth(c.callUp - 0.1, c.callUp + 0.4, t) * (1 - smooth(c.callDown - 0.1, c.callDown + 0.3, t));
  const look = smooth(c.callDown + 0.05, c.callDown + 0.45, t);
  const inspect = 1 - smooth(c.hairGrab - 0.3, c.hairGrab, t);
  P.pose({ lean: I.lean + 0.03 * look, yaw: 0.12 * Math.sin(t * 1.1) * inspect + 0.18 * call, tilt: -0.08 * Math.sin(t * 0.9) * inspect + 0.12 * call - 0.04 * grab, pitch: lerp(lerp(-0.04, 0.06, grab), 0.42, look) + 0.05 * call,
    lid: I.lid * lerp(1, 0.86, look), brow: lerp(lerp(-0.35, -0.85, grab), lerp(0.25, -0.5, smooth(c.rings[1], c.callDown, t)), call), mouth: 0.12 * grab, smile: 0, ex: 0.6 * call, ey: lerp(0.1 * inspect, -0.6, look) + 0.4 * call });
  /* the left hand: hanging → up into his hair (a fistful at the crown) → down */
  const head = P.HP;
  const hairT = { wr: head.localToWorld(v3(0.07, 0.24, 0.02)).toArray(), pole: P.L(0.7, 1.7, 0.1), fwd: v3(-0.6, -0.2, 0.2).applyQuaternion(head.getWorldQuaternion(new THREE.Quaternion())).toArray(), up: v3(0, 1, 0.3).toArray(), curl: 0.75, grip: 0 };
  P.armTo(1, mixA(toW(P, HANG(P, 1)), hairT, grab));
  /* the right hand + the phone: low at his side → at his ear (calling) → in front of his chest, the screen to his eyes */
  const eyeP = v3(...P.L(0.0, 1.69, 0.12));
  const lowPos = v3(...P.L(-0.2, 0.98, 0.16)), lowEye = v3(...P.L(-0.2, 1.4, 1.2));
  const earPos = head.localToWorld(v3(-0.098, 0.1, 0.035)), earEye = head.localToWorld(v3(0.05, 0.1, 0.02));
  const chestPos = v3(...P.L(-0.05, 1.22, 0.33));
  let pos = lowPos.clone().lerp(earPos, call), eye = lowEye.clone().lerp(earEye, call);
  if (look > 0) { pos.lerp(chestPos, look); eye.lerp(eyeP, look); }
  gripPhone(P, HPH, pos, eye, lerp(0, 1.4, call), P.L(-0.55, 0.8, -0.2));
  if (look > 0.5) { const u = 0.5 + 0.12 * Math.sin(t * 2.3), v = 0.55 - 0.08 * Math.sin(t * 1.7); thumbTo(P, HPH, u, v, 0.012 + 0.008 * Math.sin(t * 6)); }
  const sp = HPH.getWorldPosition(new THREE.Vector3()); hphL.position.copy(SH.worldToLocal(sp.add(v3(0, 0.06, 0.08)))); hphL.intensity = 0.15 * look;
  /* the head hides while the camera passes through it on the way into the POV */
  P.HP.visible = P.neck.visible = !(t > c.flowIn + 0.25) || camera.position.distanceTo(P.HP.localToWorld(v3(0, 0.1, 0.02))) > 0.4;
}

/* ---------- S: the door (the first Saturday) ---------- */
function poseDoor(t) {
  const P = AD, I = IDLE(t, 1.2), seen = smooth(c.smileL - 0.1, c.smileL + 0.3, t), daze = smooth(c.amarFace + 0.2, c.amarFace + 0.8, t);
  P.pose({ lean: I.lean, yaw: 0.05, pitch: 0.02, tilt: 0.06 * daze, lid: I.lid * lerp(1, 1.12, seen * (1 - daze)), brow: lerp(0.1, 0.55, seen) - 0.2 * daze, mouth: 0.14 * seen * (1 - daze), smile: 0.55 * daze, ex: 0, ey: 0 });
  P.arm(0, HANG(P, -1)); P.arm(1, HANG(P, 1));
  /* Lejla: sideways at the chair, brushing it down; she turns to the door ("Frizerka"), smiles ("Lejla") */
  const L = LS, J = IDLE(t, 2.5), turn = ease3(smooth(c.turnL - 0.1, c.turnL + 0.55, t)), sm = smooth(c.smileL - 0.15, c.smileL + 0.25, t);
  L.TOR.children[0].material = LTOPS[0]; L.arms.forEach((A) => { A.up.material = LTOPS[0]; A.fo.material = LTOPS[0]; }); if (L.H.blushMat) L.H.blushMat.opacity = 0;
  L.G.position.set(0.3, 0, -0.42); L.G.rotation.y = lerp(3 * Math.PI / 2 + 0.2, 2.78, turn);
  L.pose({ lean: J.lean + lerp(0.22, 0.02, turn), twist: 0, yaw: lerp(0.25, -0.05, turn), pitch: lerp(0.4, 0.0, turn), tilt: 0.06 * sm, lid: J.lid, brow: 0.2 + 0.25 * sm, smile: sm, mouth: 0.0, ex: 0, ey: 0 });
  const brush = 0.5 + 0.5 * Math.sin(t * 7);
  L.armTo(0, mixA({ wr: L.L(-0.12 + 0.08 * brush, 1.02, 0.35), pole: L.L(-0.5, 1.0, -0.2), fwd: L.D(0.2, -0.6, 0.8), up: L.D(0, 0.8, -0.2), curl: 0.4 }, toW(L, HANG(L, -1)), turn));
  L.arm(1, HANG(L, 1));
  COMB.visible = CLIP.visible = false;
}

/* ---------- S: the chair (s1 … s5) ---------- */
function attachTool(T, hand, pos, rot) { hand.IN.updateMatrixWorld(true); const m = new THREE.Matrix4().compose(v3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), v3(1, 1, 1)); m.premultiply(hand.IN.matrixWorld); m.premultiply(SS.matrixWorld.clone().invert()); m.decompose(T.position, T.quaternion, T.scale); }
function poseChair(t, st) {
  const P = AC, I = IDLE(t, 0.9), L = LS, J = IDLE(t, 2.1);
  const S = STAGES[st];
  /* Amar: looks at himself / up at her in the mirror (the camera); talks (the joke) at the start of s1 */
  let A = { lean: I.lean, yaw: 0.0, pitch: 0.03, tilt: 0, lid: I.lid, brow: 0.15, smile: 0.25, mouth: 0, ex: 0, ey: 0 };
  let B = { lean: 0.16 + J.lean, twist: 0, yaw: 0.0, pitch: 0.42, tilt: 0.05, lid: J.lid * 0.85, brow: 0.1, smile: 0.2, mouth: 0, ex: 0, ey: -0.6 };
  let cut = 1, lift = 0;
  if (st === "s1") {
    const joke = t < c.laugh ? 1 : 0, lau = bump(c.laugh - 0.05, c.laugh + 1.8, t), gone = smooth(c.gone - 0.2, c.gone + 0.6, t);
    A.mouth = joke * (0.12 + 0.18 * Math.abs(Math.sin(t * 12))); A.smile = lerp(0.35, 0.7, smooth(c.laugh, c.laugh + 0.3, t)) - 0.25 * gone; A.ey = lerp(0.2, 0.75, smooth(c.laugh, c.laugh + 0.4, t)); A.ex = 0.35 * smooth(c.laugh, c.laugh + 0.4, t);
    A.lid = I.lid * lerp(1, 0.92, gone); A.tilt = 0.08 * gone; A.brow = 0.2 + 0.25 * gone;
    B.pitch = lerp(0.42, -0.05, lau); B.lean = 0.16 - 0.1 * lau + J.lean; B.mouth = 0.5 * lau; B.smile = lerp(0.3, 1, lau); B.lid = J.lid * lerp(0.85, 0.5, lau); B.ey = lerp(-0.6, 0, lau); B.tilt = 0.05 + 0.08 * lau; B.brow = 0.1 + 0.3 * lau;
    cut = 1 - lau;
  } else if (st === "s2") {
    A.mouth = 0.1 + 0.16 * Math.abs(Math.sin(t * 11)); A.smile = 0.55; A.ey = 0.6; A.ex = 0.3; B.smile = 0.6; B.mouth = 0.12 * Math.abs(Math.sin(t * 9));
  } else if (st === "s3") {
    const lau = bump(c.cut3 + 0.1, c.cut3 + 1.1, t); A.smile = 0.8; A.ey = 0.65; A.ex = 0.3; B.pitch = lerp(0.42, 0.0, lau); B.smile = lerp(0.5, 1, lau); B.mouth = 0.45 * lau; B.lid = J.lid * lerp(0.85, 0.55, lau); cut = 1 - lau;
  } else if (st === "s4") {
    const ph = smooth(c.buzz, c.buzz + 0.2, t) * (1 - smooth(c.ph3Out - 0.1, c.ph3Out + 0.15, t)), grin = smooth(c.grin - 0.1, c.grin + 0.3, t);
    A.pitch = lerp(0.03, 0.35, ph); A.ey = lerp(0.3, 0.75, grin) - 0.7 * ph; A.ex = 0.3 * grin; A.smile = lerp(0.35, 1, grin); A.brow = 0.15 + 0.4 * grin;
    const shy = smooth(c.grin + 0.2, c.grin + 0.6, t);
    B.pitch = lerp(0.42, 0.55, shy); B.smile = lerp(0.35, 0.85, shy); B.ey = -0.6 - 0.2 * shy; B.tilt = 0.05 + 0.1 * shy; cut = 1 - 0.7 * ph;
    if (L.H.blushMat) L.H.blushMat.opacity = 0.35 * shy;
  } else if (st === "s5") {
    lift = smooth(c.lift - 0.2, c.lift + 0.25, t);
    const look = smooth(c.stop - 0.1, c.stop + 0.3, t), lau2 = smooth(c.laugh2 - 0.1, c.laugh2 + 0.3, t) * (1 - smooth(c.kafa - 0.2, c.kafa + 0.2, t)), bl = smooth(c.blush - 0.1, c.blush + 0.5, t);
    A.smile = lerp(0.4, 0.15, look) + 0.75 * smooth(c.lineL + 0.8, c.laugh2, t) - 0.2 * talk("v11", t); A.ey = lerp(0.2, 0.75, look); A.ex = 0.3 * look; A.mouth = talk("v11", t, 0.4); A.brow = 0.15 + 0.3 * look;
    B.pitch = lerp(lerp(0.42, 0.6, lift), -0.02, look) + 0.25 * bl; B.mouth = talk("v10", t) + 0.45 * lau2; B.smile = lerp(0.4, 0.9, look) - 0.3 * talk("v10", t) + 0.1 * bl; B.ey = lerp(-0.6, 0.2, look) - 0.8 * bl; B.ex = -0.2 * look; B.lid = J.lid * lerp(0.9, 0.6, lau2); B.tilt = 0.05 + 0.08 * lau2 + 0.12 * bl; B.brow = 0.2 + 0.35 * look;
    if (L.H.blushMat) L.H.blushMat.opacity = 0.6 * bl;
    cut = 1 - look;
  }
  if (st !== "s4" && st !== "s5" && L.H.blushMat) L.H.blushMat.opacity = 0;
  P.H.setHair(S.hair); P.H.setPaint(S.paint ?? 1);
  P.pose(A);
  /* Lejla behind him: the clipper in her right hand at his right temple (it works up and down), the comb in her left on top */
  const LP = { s1: [0.35, -0.26, -0.55], s2: [0.36, -0.24, -0.6], s3: [0.34, -0.27, -0.5], s4: [0.35, -0.26, -0.58], s5: [0.34, -0.25, -0.55] }[st];
  L.G.position.set(LP[0], 0, LP[1]); L.G.rotation.y = LP[2];
  L.pose(B);
  const hd = P.HP, hq = hd.getWorldQuaternion(new THREE.Quaternion()), work = Math.sin(t * 9) * cut;
  const side = 1;
  const tW = hd.localToWorld(v3(side * 0.115, 0.12 + 0.025 * work, -0.01)), tUp = hd.localToWorld(v3(-0.02, 0.36, 0.0));
  const cw = tW.clone().lerp(tUp, lift);
  const ri = 0, li = 1;
  /* the clipper hand: fingers forward-ish over the head, the back of the hand outward */
  const fwdC = v3(-side * 0.25, 0.45, 0.85).normalize().applyQuaternion(hq), upC = v3(side * 0.9, 0.1, -0.2).normalize().applyQuaternion(hq);
  L.armTo(ri, { wr: cw.clone().add(v3(0.055, -0.025, -0.03)).toArray(), pole: L.L(-0.6, 0.85, -0.25), fwd: fwdC.toArray(), up: upC.toArray(), curl: 0.75, grip: 0.9 });
  CLIP.visible = true; attachTool(CLIP, L.arms[ri].hand, [-side * 0.0, -0.026, 0.06], [0, Math.PI / 2, side < 0 ? 0 : Math.PI]);
  /* the other hand: the comb on top of his head (or resting on his shoulder) */
  const combW = hd.localToWorld(v3(0.06, 0.25, -0.01));
  L.armTo(li, { wr: combW.clone().add(v3(0.05, 0.025, 0.02)).toArray(), pole: L.L(0.6, 0.95, 0.05), fwd: v3(-1, -0.25, 0.1).normalize().applyQuaternion(hq).toArray(), up: v3(0, 1, 0.2).toArray(), curl: 0.5, grip: 0.4 });
  COMB.visible = true; attachTool(COMB, L.arms[li].hand, [0, -0.022, 0.07], [0, Math.PI / 2, 0]);
  const tm = LTOPS[S.top]; L.TOR.children[0].material = tm; L.arms.forEach((A) => { A.up.material = tm; A.fo.material = tm; });
}
/* ---------- S: the wedding (the photo moment) ---------- */
function poseWed(t) {
  const P = AW, I = IDLE(t, 0.3), L = LW, J = IDLE(t, 1.4), snapK = smooth(c.snap - 0.6, c.snap, t);
  const lau = 0.5 + 0.5 * Math.sin((t - c.wedIn) * 2.2);
  P.pose({ lean: I.lean, yaw: -0.05, tilt: 0.05, pitch: -0.02, lid: lerp(I.lid, 1, snapK) * lerp(0.9, 0.75, lau * (1 - snapK)), brow: 0.35, smile: 1, mouth: lerp(0.25 * lau, 0.12, snapK), ex: 0, ey: 0 });
  P.arm(0, { wr: [-0.16, 0.66, 0.36], pole: [-0.6, 0.7, -0.1], fwd: [0.15, -0.1, 1], up: [0, 1, 0], curl: 0.45 });
  P.arm(1, { wr: [0.16, 0.66, 0.36], pole: [0.6, 0.7, -0.1], fwd: [-0.15, -0.1, 1], up: [0, 1, 0], curl: 0.45 });
  L.G.position.set(0.36, 0, -0.26); L.G.rotation.y = -0.45;
  L.pose({ lean: 0.12 + J.lean, yaw: 0.25, tilt: -0.12, pitch: 0.05, lid: lerp(J.lid, 1, snapK) * lerp(0.85, 0.65, lau * (1 - snapK)), brow: 0.35, smile: 1, mouth: lerp(0.35 * lau, 0.18, snapK), ex: 0, ey: 0 });
  if (L.H.blushMat) L.H.blushMat.opacity = 0.25;
  /* her right hand lifts the clipper over his bald head (nothing to cut); her left hand on his shoulder */
  const hd = P.HP, top = hd.localToWorld(v3(-0.02, 0.33, 0.02));
  L.armTo(0, { wr: top.clone().add(v3(0.05, -0.02, -0.04)).toArray(), pole: L.L(-0.6, 1.0, -0.3), fwd: v3(0.25, 0.3, 0.9).normalize().toArray(), up: v3(-0.9, 0.2, -0.2).normalize().toArray(), curl: 0.75, grip: 0.9 });
  CLIP.visible = true; attachTool(CLIP, L.arms[0].hand, [0, -0.026, 0.06], [0, Math.PI / 2, 0]);
  const sh = P.TOR.localToWorld(v3(0.15, 0.5, 0.0));
  L.armTo(1, { wr: sh.clone().add(v3(0.03, 0.035, -0.02)).toArray(), pole: L.L(0.6, 0.9, 0.0), fwd: v3(-0.2, -0.5, 0.85).normalize().toArray(), up: v3(0, 0.85, 0.5).normalize().toArray(), curl: 0.5 });
  COMB.visible = false;
}

/* ================= one frame ================= */
let lastSeason = null;
function renderAt(tIn) {
  const t = clamp(tIn, 0, DUR - 1 / 60), set = setAt(t);
  SS.visible = set === "S"; SH.visible = set === "H";
  if (set === "S") {
    const st = stageAt(t), S = STAGES[st];
    if (S.season !== lastSeason) { winMat.map = T[S.season]; winMat.needsUpdate = true; lastSeason = S.season; }
    scene.background.setHex(0xd9e4ee);
    AD.G.visible = st === "door";
    AC.G.visible = ["s1", "s2", "s3", "s4", "s5"].includes(st);
    AW.G.visible = st === "wed";
    LS.G.visible = st === "door" || AC.G.visible;
    LW.G.visible = st === "wed";
    WED.visible = st === "wed";
    LPH.visible = false;
    BITS.count = S.bits || (st === "wed" ? 0 : st === "present" ? 0 : 60);
    PHOTO.G.visible = st !== "wed";
    COMB.visible = CLIP.visible = false;
    if (st === "door") poseDoor(t);
    else if (AC.G.visible) poseChair(t, st);
    else if (st === "wed") poseWed(t);
    SUN.intensity = st === "wed" ? 1.6 : 2.4;
    grade.uniforms.uWarm.value = st === "wed" ? 1 : st === "present" ? 0.5 : 0.3;
  } else {
    scene.background.setHex(0x0a0c12);
    poseHome(t);
    grade.uniforms.uWarm.value = 0;
  }
  const S = window.__camOverride ? Object.assign({ ap: 0.0008, fov: 38 }, window.__camOverride, { pos: v3(...window.__camOverride.pos), tgt: v3(...window.__camOverride.tgt) }) : shot(t);
  camera.position.copy(S.pos); camera.fov = S.fov; camera.up.set(0, 1, 0); camera.lookAt(S.tgt);
  if (set === "H") poseHome(t);   // (the head-hide test needs this frame's camera)
  camera.rotation.z += 0.003 * Math.sin(t * 0.8); camera.position.y += 0.002 * Math.sin(t * 1.2); camera.updateProjectionMatrix();
  bokeh.uniforms.focus.value = camera.position.distanceTo(S.tgt); bokeh.uniforms.aperture.value = S.ap; bokeh.uniforms.maxblur.value = 0.012;
  grade.uniforms.uTime.value = Math.floor(t * 30);
  composer.render();
}

/* ================= the photo + Lejla's portrait (rendered once, at load) ================= */
function capturePhoto() {
  renderAt(c.snap - 0.02);
  const src = renderer.domElement, g = PHOTO.cv.getContext("2d");
  const sw = src.width, sh = sw * 1.25, sy = src.height * 0.47 - sh / 2;
  g.drawImage(src, 0, sy, sw, sh, 0, 0, 640, 800);
  // a print: a touch warmer, a soft vignette
  g.fillStyle = "rgba(255,220,180,.06)"; g.fillRect(0, 0, 640, 800);
  const vg = g.createRadialGradient(320, 400, 200, 320, 400, 520); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,.25)"); g.fillStyle = vg; g.fillRect(0, 0, 640, 800);
  PHOTO.tex.needsUpdate = true;
}
function capturePortraits() {
  const out = {};
  // Lejla at the door, smiling, from the front (the salon soft behind her)
  const t = c.amarFace - 0.05; renderAt(t);
  const hp = LS.HP.localToWorld(v3(0, 0.1, 0.02)), fw = v3(0, 0, 1).applyQuaternion(LS.HP.getWorldQuaternion(new THREE.Quaternion()));
  const pc = new THREE.PerspectiveCamera(22, 1, 0.05, 30); pc.position.copy(hp.clone().addScaledVector(fw, 0.75).add(v3(0, 0.02, 0))); pc.lookAt(hp);
  const rt = new THREE.WebGLRenderTarget(512, 512, { samples: 4 }); rt.texture.colorSpace = THREE.SRGBColorSpace;
  renderer.setRenderTarget(rt); renderer.render(scene, pc); renderer.setRenderTarget(null);
  const px = new Uint8Array(512 * 512 * 4); renderer.readRenderTargetPixels(rt, 0, 0, 512, 512, px);
  const cv = document.createElement("canvas"); cv.width = cv.height = 512; const g = cv.getContext("2d"), im = g.createImageData(512, 512);
  for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) { const i = ((511 - y) * 512 + x) * 4, o = (y * 512 + x) * 4; for (let k = 0; k < 4; k++) im.data[o + k] = px[i + k]; }
  g.putImageData(im, 0, 0);
  out.Lejla = cv.toDataURL("image/jpeg", 0.92);
  return out;
}

const _p = new THREE.Vector3();
const onScr = (obj, x, y, z) => { obj.updateWorldMatrix(true, false); _p.set(x, y, z).applyMatrix4(obj.matrixWorld).project(camera); return { x: Math.round((_p.x * 0.5 + 0.5) * W), y: Math.round((-_p.y * 0.5 + 0.5) * H) }; };
window.__shop = { info: () => ({ phone: onScr(HPH, 0, 0, 0), amarH: onScr(AH.HP, 0, 0.12, 0.1), amarC: onScr(AC.HP, 0, 0.12, 0.1), lejla: onScr(LS.HP, 0, 0.12, 0.1), photo: onScr(PHOTO.G, 0, 0.125, 0) }) };
window.addEventListener("hf-seek", (e) => { window.__hfThreeTime = e.detail.time; renderAt(e.detail.time); });
document.fonts.ready.then(() => {
  TEX.forEach((f) => f());
  capturePhoto();
  const P = capturePortraits(); window.__portraits = P;
  document.querySelectorAll("img[data-p]").forEach((img) => { if (P[img.dataset.p]) img.src = P[img.dataset.p]; });
  [c.homeIn + 1, c.salonIn + 1, c.chairIn + 1, c.cut3 + 0.5, c.cut5 + 0.5, 0].forEach((t) => renderAt(t));
  renderAt(window.__hfThreeTime || 0);
  if (window.__worldReady) window.__worldReady();
});
