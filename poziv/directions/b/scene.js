/* Poziv · direction B — the character-360 head (copied from character-360/scene.js) seated under a cape in a barber chair,
   in a sage barbershop; Kenan's hand holds the phone in the foreground. The phone screen is HTML (dizajn.html Raspored),
   pinned onto the 3D phone with a homography each frame. */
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

const W = 1080, H = 1920, DUR = 4, PR = 1.5;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, p) => a + (b - a) * p;
const smooth = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const easeIO = (x) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x));
function rng(seed) { let s = seed | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lin = (hex) => new THREE.Color(hex).convertSRGBToLinear ? new THREE.Color().setStyle(hex) : new THREE.Color(hex);
function canvasTex(w, h, draw, opts = {}) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); draw(g, w, h);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = opts.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace; tex.anisotropy = 8;
  if (opts.repeat) { tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(opts.repeat[0], opts.repeat[1]); }
  return tex;
}
function noise(g, w, h, seed, base, amp, n, size) { const r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { const v = (r() - 0.5) * amp; g.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`; g.fillRect(r() * w, r() * h, size, size); } }
// smooth value noise in 3D (for skin tone and hair clumping)
const hash3 = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
function vnoise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  const L = (a, b, t) => a + (b - a) * t;
  return L(L(L(hash3(xi, yi, zi), hash3(xi + 1, yi, zi), u), L(hash3(xi, yi + 1, zi), hash3(xi + 1, yi + 1, zi), u), v), L(L(hash3(xi, yi, zi + 1), hash3(xi + 1, yi, zi + 1), u), L(hash3(xi, yi + 1, zi + 1), hash3(xi + 1, yi + 1, zi + 1), u), v), w);
}

/* ================= renderer / scene ================= */
const canvas = document.getElementById("gl");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: true });
renderer.setPixelRatio(PR); renderer.setSize(W, H, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
RectAreaLightUniformsLib.init();
const scene = new THREE.Scene();
scene.background = new THREE.Color("#AFC4A3");
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.55;
const camera = new THREE.PerspectiveCamera(28, W / H, 0.01, 60);

/* ================= shop ================= */
const SHOP = new THREE.Group(); scene.add(SHOP);
{
  const wallTex = canvasTex(1024, 512, (g, w, h) => { g.fillStyle = "#AFC4A3"; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 64) { g.fillStyle = "rgba(255,255,255,.07)"; g.fillRect(x, 0, 32, h); } noise(g, 1, 1, 1, "rgba(0,0,0,0)", 0, 0, 1); });
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(8, 5), new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.92 })); wall.position.set(0, 1.6, -1.7); wall.receiveShadow = true; SHOP.add(wall);
  const wood = new THREE.MeshStandardMaterial({ color: 0x7a5236, roughness: 0.6 });
  // mirror behind the chair (wooden arch frame, cool glass)
  const arch = (w, h) => { const s = new THREE.Shape(); s.moveTo(-w / 2, -h / 2); s.lineTo(w / 2, -h / 2); s.lineTo(w / 2, h / 2 - w / 2); s.absarc(0, h / 2 - w / 2, w / 2, 0, Math.PI, false); s.lineTo(-w / 2, -h / 2); return s; };
  const frame = new THREE.Mesh(new THREE.ExtrudeGeometry(arch(1.0, 1.7), { depth: 0.03, bevelEnabled: false, curveSegments: 48 }), wood); frame.position.set(-0.42, 1.5, -1.69); SHOP.add(frame);
  const glass = new THREE.Mesh(new THREE.ShapeGeometry(arch(0.92, 1.62), 48), new THREE.MeshPhysicalMaterial({ color: 0x8fa39a, roughness: 0.15, metalness: 0.3 })); glass.position.set(-0.42, 1.5, -1.655); SHOP.add(glass);
  const shelf = new THREE.Mesh(new RoundedBoxGeometry(0.9, 0.035, 0.22, 2, 0.008), wood); shelf.position.set(0.5, 1.6, -1.58); shelf.castShadow = true; SHOP.add(shelf);
  [[0.27, "#2F6FA8", 0.2], [0.375, "#C8402F", 0.16], [0.48, "#E8C46A", 0.18]].forEach(([x, c, h]) => {
    const m = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(c), roughness: 0.2, clearcoat: 0.8 });
    const bt = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, h, 32), m); bt.position.set(x, 1.62 + h / 2, -1.58); bt.castShadow = true; SHOP.add(bt);
    const nk = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.05, 16), m); nk.position.set(x, 1.62 + h + 0.025, -1.58); SHOP.add(nk);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.025, 16), new THREE.MeshStandardMaterial({ color: 0x2a2a2a })); cap.position.set(x, 1.62 + h + 0.06, -1.58); SHOP.add(cap);
    const lab = new THREE.Mesh(new THREE.CylinderGeometry(0.0405, 0.0405, h * 0.3, 32), new THREE.MeshStandardMaterial({ color: 0xf2efe6, roughness: 0.8 })); lab.position.set(x, 1.62 + h * 0.45, -1.58); SHOP.add(lab);
  });
}
// lights: key softbox, fill, two coloured rims, a shadow caster that follows the key
const L = {
  key: { pos: v3(1.7, 2.4, 2.4), col: new THREE.Color(1.0, 0.95, 0.88), w: 1.3, h: 1.7, i: 7 },
  fill: { pos: v3(-2.4, 1.5, 2.2), col: new THREE.Color(0.75, 0.82, 1.0), w: 1.2, h: 1.2, i: 1.6 },
  rimL: { pos: v3(-1.6, 2.2, -1.2), col: new THREE.Color(1.0, 0.93, 0.84), w: 0.6, h: 2.0, i: 5 },
  rimR: { pos: v3(1.9, 2.0, -1.2), col: new THREE.Color(1.0, 0.9, 0.78), w: 0.6, h: 2.0, i: 4 },
};
Object.values(L).forEach((l) => { const a = new THREE.RectAreaLight(l.col, l.i, l.w, l.h); a.position.copy(l.pos); a.lookAt(0, 1.2, 0); scene.add(a); l.light = a; });
const sun = new THREE.DirectionalLight(0xfff2e6, 1.1); sun.position.copy(L.key.pos).multiplyScalar(2); sun.target.position.set(0, 0.9, 0); scene.add(sun, sun.target);
sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -1.2, right: 1.2, top: 2.2, bottom: -0.3, near: 1, far: 14 }); sun.shadow.bias = -0.0002; sun.shadow.normalBias = 0.015; sun.shadow.radius = 3;
scene.add(new THREE.HemisphereLight(0xfff4e6, 0x3a3026, 0.9));

/* ================= the man ================= */
const MAN = new THREE.Group(); scene.add(MAN);
const HEAD_Y = 1.652;
const HEAD = new THREE.Group(); HEAD.position.set(0, HEAD_Y, 0.005); MAN.add(HEAD);

// ---------- head shape: radial height field ----------
const RX = 0.074, RY = 0.104, RZ = 0.097;
const bumps = [
  // [cx, cy, cz, sx, sy, sz, amp]
  [0.032, 0.013, 0.095, 0.017, 0.012, 0.02, -0.017], [-0.032, 0.013, 0.095, 0.017, 0.012, 0.02, -0.017], // eye sockets
  [0.03, 0.034, 0.092, 0.024, 0.008, 0.02, 0.0055], [-0.03, 0.034, 0.092, 0.024, 0.008, 0.02, 0.0055], // brow ridge
  [0, 0.004, 0.1, 0.0055, 0.02, 0.02, 0.0085], // nose bridge
  [0, -0.014, 0.1, 0.0075, 0.013, 0.02, 0.0135], // nose body
  [0, -0.025, 0.104, 0.0078, 0.0068, 0.02, 0.0095], // nose tip
  [0.0115, -0.029, 0.095, 0.0068, 0.006, 0.012, 0.0052], [-0.0115, -0.029, 0.095, 0.0068, 0.006, 0.012, 0.0052], // alae
  [0.0058, -0.0355, 0.104, 0.0032, 0.0024, 0.01, -0.0042], [-0.0058, -0.0355, 0.104, 0.0032, 0.0024, 0.01, -0.0042], // nostrils
  [0, -0.044, 0.1, 0.0045, 0.008, 0.02, -0.0018], // philtrum
  [0, -0.0505, 0.1, 0.0235, 0.005, 0.02, 0.0055], [0, -0.0645, 0.098, 0.021, 0.0062, 0.02, 0.0062], // lips
  [0, -0.0572, 0.1, 0.026, 0.0015, 0.02, -0.0034], // mouth line
  [0.027, -0.0575, 0.088, 0.005, 0.005, 0.02, -0.0026], [-0.027, -0.0575, 0.088, 0.005, 0.005, 0.02, -0.0026], // mouth corners
  [0, -0.077, 0.095, 0.016, 0.006, 0.02, -0.003], // mentolabial sulcus
  [0, -0.09, 0.084, 0.027, 0.016, 0.022, 0.0075], // chin
  [0.058, -0.066, 0.012, 0.018, 0.016, 0.034, 0.0085], [-0.058, -0.066, 0.012, 0.018, 0.016, 0.034, 0.0085], // jaw angle
  [0.05, -0.002, 0.07, 0.018, 0.013, 0.02, 0.0042], [-0.05, -0.002, 0.07, 0.018, 0.013, 0.02, 0.0042], // cheekbones
  [0.048, -0.042, 0.064, 0.016, 0.018, 0.02, -0.0035], [-0.048, -0.042, 0.064, 0.016, 0.018, 0.02, -0.0035], // cheek hollows
  [0.025, -0.038, 0.09, 0.004, 0.016, 0.01, -0.0018], [-0.025, -0.038, 0.09, 0.004, 0.016, 0.01, -0.0018], // nasolabial folds
  [0.032, -0.003, 0.092, 0.016, 0.006, 0.02, 0.0016], [-0.032, -0.003, 0.092, 0.016, 0.006, 0.02, 0.0016], // under-eye
  [0.066, 0.045, 0.03, 0.02, 0.02, 0.03, -0.0035], [-0.066, 0.045, 0.03, 0.02, 0.02, 0.03, -0.0035], // temples
  [0, 0.07, 0.07, 0.04, 0.03, 0.03, 0.002], // forehead
  [0, 0.02, -0.095, 0.05, 0.05, 0.03, 0.006], // occiput
];
function headR(d) {
  const r0 = 1 / Math.sqrt((d.x / RX) ** 2 + (d.y / RY) ** 2 + (d.z / RZ) ** 2);
  const jaw = 1 - 0.09 * smooth(-0.15, -0.85, d.y) * Math.min(1, Math.abs(d.x) * 1.5);
  const back = d.z < 0 ? 1 + 0.06 * (-d.z) * smooth(-0.6, 0.3, d.y) : 1;
  let r = r0 * jaw * back;
  const px = d.x * r, py = d.y * r, pz = d.z * r;
  for (const [cx, cy, cz, sx, sy, sz, a] of bumps) { const e = ((px - cx) / sx) ** 2 + ((py - cy) / sy) ** 2 + ((pz - cz) / sz) ** 2; if (e < 12) r += a * Math.exp(-0.5 * e); }
  return r;
}
const surf = (d) => d.clone().multiplyScalar(headR(d));
// region masks (head-local position p)
const gauss = (p, c, s) => Math.exp(-0.5 * (((p.x - c[0]) / s[0]) ** 2 + ((p.y - c[1]) / s[1]) ** 2 + ((p.z - c[2]) / s[2]) ** 2));
function hairline(p) { // > 0 where hair grows
  const ax = Math.abs(p.x), front = smooth(0.0, 0.05, p.z), back = smooth(0.0, -0.05, p.z);
  const yFront = 0.06 + 0.32 * Math.max(0, ax - 0.03) ** 1.2 + 0.012 * smooth(0.035, 0.055, ax);
  const ySide = 0.024 - 0.6 * Math.max(0, -p.z - 0.005) * 0.5;
  const yBack = -0.062;
  const yLim = front > 0.5 ? lerp(ySide, yFront, front) : lerp(ySide, yBack, back);
  return p.y - yLim;
}
const fadeAmt = (p) => smooth(0.075, 0.03, p.y) * smooth(0.02, 0.06, Math.abs(p.x) + Math.max(0, -p.z) * 0.8); // short sides/back
function beardMask(p) {
  if (p.z < -0.035) return 0;
  const cheekLine = -0.006 - 0.32 * Math.abs(p.x) + 0.02 * smooth(0.06, 0.075, Math.abs(p.x)); // sideburn rises at the sides
  let m = smooth(cheekLine + 0.004, cheekLine - 0.01, p.y) * smooth(-0.135, -0.105, p.y);
  m = Math.max(m, gauss(p, [0, -0.045, 0.1], [0.022, 0.006, 0.03]) * 0.9); // moustache line
  m *= 1 - gauss(p, [0, -0.0575, 0.1], [0.025, 0.011, 0.03]); // not on the lips
  m *= 1 - 0.7 * gauss(p, [0, -0.026, 0.11], [0.02, 0.015, 0.03]); // not on the nose
  return clamp(m);
}
const SKIN = new THREE.Color("#c99a80"), SKIN_RED = new THREE.Color("#bf7f6c"), LIP = new THREE.Color("#a8625a"), STUB = new THREE.Color("#7b6355"), HAIRC = new THREE.Color("#2b1d14"), UNDER = new THREE.Color("#a98877");

// pores + fine skin detail (sphere UVs)
const poreTex = canvasTex(2048, 1024, (g, w, h) => { noise(g, w, h, 5, "#808080", 0.55, 260000, 1); const r = rng(6); for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(0,0,0,${0.15 + r() * 0.2})`; g.beginPath(); g.arc(r() * w, r() * h, 0.6 + r() * 0.9, 0, 7); g.fill(); } }, { linear: true });
const headGeo = new THREE.SphereGeometry(1, 360, 280);
{
  const pos = headGeo.attributes.position, col = new Float32Array(pos.count * 3), d = new THREE.Vector3(), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    d.fromBufferAttribute(pos, i).normalize();
    const r = headR(d), p = d.clone().multiplyScalar(r);
    pos.setXYZ(i, p.x, p.y, p.z);
    c.copy(SKIN);
    const n = vnoise(p.x * 60, p.y * 60, p.z * 60) - 0.5, n2 = vnoise(p.x * 200 + 7, p.y * 200, p.z * 200) - 0.5;
    c.offsetHSL(0.008 * n, 0.05 * n, 0.045 * n + 0.02 * n2);
    const red = Math.max(gauss(p, [0.045, -0.015, 0.08], [0.02, 0.018, 0.03]), gauss(p, [-0.045, -0.015, 0.08], [0.02, 0.018, 0.03]), 0.8 * gauss(p, [0, -0.026, 0.11], [0.01, 0.01, 0.02]));
    c.lerp(SKIN_RED, 0.32 * red);
    const under = Math.max(gauss(p, [0.032, -0.004, 0.09], [0.015, 0.006, 0.02]), gauss(p, [-0.032, -0.004, 0.09], [0.015, 0.006, 0.02]));
    c.lerp(UNDER, 0.22 * under);
    const lips = Math.max(gauss(p, [0, -0.0505, 0.1], [0.022, 0.0042, 0.03]), gauss(p, [0, -0.0645, 0.1], [0.02, 0.0054, 0.03])) * (1 - smooth(0.022, 0.028, Math.abs(p.x)));
    c.lerp(LIP, 0.6 * lips);
    c.lerp(STUB, 0.4 * beardMask(p));
    const hl = hairline(p);
    if (hl > -0.004) { const k = smooth(-0.004, 0.006, hl); c.lerp(HAIRC, k * lerp(0.95, 0.62, fadeAmt(p))); }
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  headGeo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  headGeo.computeVertexNormals();
}
const skinMat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.48, bumpMap: poreTex, bumpScale: 0.35, sheen: 0.35, sheenColor: new THREE.Color("#ff9d86"), sheenRoughness: 0.6, clearcoat: 0.08, clearcoatRoughness: 0.45, specularIntensity: 0.55 });
// a little light under the skin: warm wrap at the terminator
skinMat.onBeforeCompile = (sh) => {
  sh.fragmentShader = sh.fragmentShader.replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\n reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.20, 0.06, 0.035) * 0.6;");
};
const head = new THREE.Mesh(headGeo, skinMat); head.castShadow = true; head.receiveShadow = true; HEAD.add(head);
const skinFlat = new THREE.MeshPhysicalMaterial({ color: SKIN.clone().offsetHSL(0, 0, -0.03), roughness: 0.55, sheen: 0.35, sheenColor: new THREE.Color("#ff9d86"), clearcoat: 0.06 });
const skinRed = new THREE.MeshPhysicalMaterial({ color: new THREE.Color("#c08d76"), roughness: 0.55, sheen: 0.4, sheenColor: new THREE.Color("#ff8f78") });

// ---------- ears ----------
[-1, 1].forEach((k) => {
  const ear = new THREE.Group(); ear.position.set(k * 0.066, 0.002, -0.014); ear.rotation.set(0, k * 0.14, k * -0.1); HEAD.add(ear);
  const shell = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), skinRed); shell.scale.set(0.0095, 0.027, 0.017); shell.position.x = k * 0.006; ear.add(shell);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.0165, 0.0036, 14, 48, Math.PI * 1.45), skinRed); rim.rotation.set(0, k * Math.PI / 2, Math.PI * 0.32); rim.scale.set(1, 1.5, 1); rim.position.set(k * 0.011, 0.002, -0.002); ear.add(rim);
  const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.0075, 24, 16), skinRed); lobe.position.set(k * 0.01, -0.026, 0.002); lobe.scale.set(0.8, 1.1, 1); ear.add(lobe);
  const concha = new THREE.Mesh(new THREE.SphereGeometry(0.009, 24, 16), new THREE.MeshStandardMaterial({ color: new THREE.Color("#8a5446"), roughness: 0.7 })); concha.position.set(k * 0.0135, -0.003, 0.004); concha.scale.set(0.5, 1.1, 0.9); ear.add(concha);
  ear.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
});

// ---------- eyes ----------
const scleraTex = canvasTex(1024, 512, (g, w, h) => {
  const r = rng(12); g.fillStyle = "#efe6dc"; g.fillRect(0, 0, w, h);
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(0.5, "rgba(220,150,140,.25)"); gr.addColorStop(1, "rgba(200,120,110,.4)"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(190,60,60,${0.15 + r() * 0.25})`; g.lineWidth = 0.6 + r() * 1.2; g.beginPath(); let x = r() * w, y = h * (0.45 + r() * 0.55); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 40; y -= r() * 30; g.lineTo(x, y); } g.stroke(); }
  // iris around the top pole: v in [0, 0.13]
  const ih = h * 0.16;
  for (let x = 0; x < w; x++) { const n = r(); for (let y = 0; y < ih; y++) { const t = y / ih; const base = t < 0.33 ? [12, 10, 9] : t > 0.9 ? [40, 34, 26] : [90 + 50 * n - 60 * t, 85 + 35 * n - 30 * t, 45 + 20 * n]; const fib = 0.75 + 0.5 * Math.sin(x * 0.9 + n * 6) * (t > 0.33 ? 1 : 0); g.fillStyle = `rgb(${base[0] * fib | 0},${base[1] * fib | 0},${base[2] * fib | 0})`; g.fillRect(x, y, 1, 1); } }
  g.fillStyle = "rgba(170,120,40,.35)"; g.fillRect(0, ih * 0.33, w, ih * 0.18); // golden collarette
});
const eyes = [];
[-1, 1].forEach((k) => {
  const E = new THREE.Group(); E.position.set(k * 0.0315, 0.0125, 0.0672); HEAD.add(E);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.0121, 64, 48), new THREE.MeshPhysicalMaterial({ map: scleraTex, roughness: 0.25, clearcoat: 0.4 }));
  ball.rotation.x = Math.PI / 2; E.add(ball);
  const cornea = new THREE.Mesh(new THREE.SphereGeometry(0.0066, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.42), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.0, metalness: 0, transparent: true, opacity: 0.12, clearcoat: 1, clearcoatRoughness: 0, envMapIntensity: 3, depthWrite: false }));
  cornea.rotation.x = Math.PI / 2; cornea.position.z = 0.0072; cornea.scale.set(1, 1, 1); E.add(cornea);
  // lids: spherical shells around the eye
  const lidMat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color("#bd8d74"), roughness: 0.5, sheen: 0.3, sheenColor: new THREE.Color("#ff9d86"), side: THREE.DoubleSide });
  const upper = new THREE.Mesh(new THREE.SphereGeometry(0.01295, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.42), lidMat); upper.rotation.x = 0.0; E.add(upper);
  const lower = new THREE.Mesh(new THREE.SphereGeometry(0.0129, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.36), lidMat); lower.rotation.x = Math.PI; E.add(lower);
  
  [ball, upper, lower].forEach((m) => { m.castShadow = true; m.receiveShadow = true; });
  eyes.push({ E, ball, cornea, upper, lower, k });
});

// ---------- strands: hair, brows, lashes, stubble (Kajiya-Kay shaded lines) ----------
const hairMat = new THREE.ShaderMaterial({
  uniforms: { uL: { value: Object.values(L).map((l) => l.pos.clone().normalize()) }, uC: { value: Object.values(L).map((l) => l.col.clone().multiplyScalar(l === L.fill ? 0.5 : 1)) }, uCam: { value: new THREE.Vector3() }, uAmb: { value: 0.22 } },
  vertexShader: `attribute vec3 tangent3; attribute float tip; varying vec3 vT; varying vec3 vCol; varying vec3 vW; varying float vTip;
    void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vT = normalize(mat3(modelMatrix) * tangent3); vCol = color; vTip = tip; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: `uniform vec3 uL[4]; uniform vec3 uC[4]; uniform vec3 uCam; uniform float uAmb; varying vec3 vT; varying vec3 vCol; varying vec3 vW; varying float vTip;
    void main(){ vec3 T = normalize(vT), V = normalize(uCam - vW); vec3 col = vCol * uAmb;
      for (int i = 0; i < 4; i++) { vec3 Ld = normalize(uL[i] - vW * 0.0); float tl = dot(T, Ld); float diff = sqrt(max(0.0, 1.0 - tl * tl)); vec3 Hh = normalize(Ld + V); float th = dot(T, Hh);
        float s1 = pow(sqrt(max(0.0, 1.0 - th * th)), 120.0), s2 = pow(sqrt(max(0.0, 1.0 - (th + 0.12) * (th + 0.12))), 40.0);
        col += uC[i] * (vCol * diff * 0.55 + s1 * 0.12 + s2 * vCol * 0.9); }
      col *= mix(0.35, 1.0, vTip);
      gl_FragColor = vec4(col, 1.0); }`,
  vertexColors: true,
});
const strandBuf = { pos: [], tan: [], col: [], tip: [] };
function addStrand(pts, color) {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], t = b.clone().sub(a).normalize();
    [a, b].forEach((p, j) => { strandBuf.pos.push(p.x, p.y, p.z); strandBuf.tan.push(t.x, t.y, t.z); strandBuf.col.push(color.r, color.g, color.b); strandBuf.tip.push((i + j) / (pts.length - 1)); });
  }
}
const tangentFrame = (n) => { const up = Math.abs(n.y) < 0.95 ? v3(0, 1, 0) : v3(1, 0, 0); const tx = up.clone().cross(n).normalize(); const ty = n.clone().cross(tx).normalize(); return [tx, ty]; };
const pushOut = (p, gap) => { const d = p.clone().normalize(), r = headR(d) + gap; if (p.length() < r) p.copy(d.multiplyScalar(r)); return p; };
const surfNormal = (d) => { const e = 0.002, [tx, ty] = tangentFrame(d); const p = surf(d), a = surf(d.clone().addScaledVector(tx, e).normalize()).sub(p), b = surf(d.clone().addScaledVector(ty, e).normalize()).sub(p); const n = a.cross(b).normalize(); return n.dot(d) < 0 ? n.negate() : n; };
{
  const r = rng(2024), base = new THREE.Color("#2e1f15"), tipC = new THREE.Color("#5a3f2b");
  // scalp: textured crop, longer on top swept up and back, short faded sides
  let made = 0;
  for (let tries = 0; tries < 400000 && made < 52000; tries++) {
    const d = v3(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1); if (d.lengthSq() > 1 || d.lengthSq() < 0.01) continue; d.normalize();
    const p = surf(d); const hl = hairline(p); if (hl < 0 || hl < r() * 0.006) continue;
    const n = surfNormal(d), fade = fadeAmt(p), top = 1 - fade;
    const clump = vnoise(p.x * 90, p.y * 90, p.z * 90), cl2 = vnoise(p.x * 40 + 3, p.y * 40, p.z * 40);
    const len = lerp(0.0025 + 0.0035 * r(), 0.034 + 0.016 * r() + 0.01 * clump, top * top);
    // comb: up and back on top, a little to his left, down on the sides
    let comb = v3(0.25 + 0.3 * (cl2 - 0.5), 0.55, -0.75).normalize();
    if (p.z > 0.03) comb = v3(0.18 + 0.3 * (cl2 - 0.5), 0.7, -0.6 + 0.2 * (clump - 0.5)).normalize();
    if (fade > 0.5) comb = v3(0, -1, -0.3).normalize();
    comb.addScaledVector(n, -comb.dot(n)).normalize();
    const segs = len > 0.012 ? 8 : 3, pts = [];
    const lift = top * (0.26 + 0.16 * clump), curl = (r() - 0.5) * 0.5;
    for (let s = 0; s <= segs; s++) {
      const u = s / segs;
      const q = p.clone().addScaledVector(n, 0.0006 + len * (lift * u - 0.32 * u * u * top)).addScaledVector(comb, len * u * (1 - 0.15 * lift));
      q.addScaledVector(tangentFrame(n)[0], curl * len * u * u * 0.4);
      pts.push(pushOut(q, 0.0008 + 0.004 * top * u));
    }
    const c = base.clone().lerp(tipC, 0.35 * r() + 0.25 * clump); addStrand(pts, c); made++;
  }
  // stubble
  const sc = new THREE.Color("#2a1d16");
  for (let i = 0, made2 = 0; i < 300000 && made2 < 20000; i++) {
    const d = v3(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1); if (d.lengthSq() > 1 || d.lengthSq() < 0.01) continue; d.normalize();
    const p = surf(d), m = beardMask(p); if (r() > m) continue;
    const n = surfNormal(d), down = v3(0, -1, 0.15).addScaledVector(n, -0.3).normalize(), len = 0.0012 + r() * 0.0016;
    addStrand([p.clone().addScaledVector(n, 0.0002), p.clone().addScaledVector(n, len * 0.8).addScaledVector(down, len * 0.6)], sc); made2++;
  }
  // brows
  [-1, 1].forEach((k) => {
    for (let i = 0; i < 950; i++) {
      const u = r(), x = k * (0.012 + u * 0.044), y = 0.031 + 0.009 * Math.sin(Math.PI * Math.min(1, u * 1.25)) - 0.006 * u * u + (r() - 0.5) * (0.0065 - 0.004 * u);
      const d = v3(x, y, 0.085).normalize(); const p = surf(d), n = surfNormal(d);
      const dir = v3(k * (0.8 + 0.2 * u), 0.3 - 0.6 * u * u + (r() - 0.5) * 0.25, 0.0).addScaledVector(n, -0.35).normalize(), len = 0.003 + r() * 0.003;
      const pts = [p.clone().addScaledVector(n, 0.0003)]; for (let s = 1; s <= 3; s++) pts.push(pushOut(p.clone().addScaledVector(dir, len * s / 3).addScaledVector(n, 0.0003 * s), 0.0002));
      addStrand(pts, new THREE.Color("#4a3626"));
    }
  });
  // lashes along the upper lid edge
  eyes.forEach(({ E, k }) => {
    for (let i = 0; i < 28; i++) {
      const a = -0.9 + 1.8 * (i / 27), R = 0.0131;
      const p0 = v3(Math.sin(a) * R * 0.95, 0.0032 + 0.0042 * Math.cos(a * 1.2), Math.cos(a) * R * 0.86).add(E.position);
      const out = v3(Math.sin(a) * 0.4, 0.55, 0.75).normalize(), len = 0.0042 + 0.002 * Math.cos(a);
      const pts = [p0]; for (let s = 1; s <= 3; s++) { const u = s / 3; pts.push(p0.clone().addScaledVector(out, len * u).add(v3(0, len * 0.5 * u * u, 0))); }
      addStrand(pts, new THREE.Color("#2e2118")); void k;
    }
  });
}
const strandGeo = new THREE.BufferGeometry();
strandGeo.setAttribute("position", new THREE.Float32BufferAttribute(strandBuf.pos, 3));
strandGeo.setAttribute("tangent3", new THREE.Float32BufferAttribute(strandBuf.tan, 3));
strandGeo.setAttribute("color", new THREE.Float32BufferAttribute(strandBuf.col, 3));
strandGeo.setAttribute("tip", new THREE.Float32BufferAttribute(strandBuf.tip, 1));
const strands = new THREE.LineSegments(strandGeo, hairMat); HEAD.add(strands);

// ---------- body: swept cross-sections ----------
function sweep(path, cross, opts = {}) {
  const curve = new THREE.CatmullRomCurve3(path), LS = opts.ls || 64, RS = opts.rs || 64;
  const verts = [], uvs = [], idx = [];
  const frames = curve.computeFrenetFrames(LS, false);
  const fwd = opts.fwd || v3(0, 0, 1);
  for (let i = 0; i <= LS; i++) {
    const t = i / LS, c = curve.getPointAt(t), T = frames.tangents[i];
    let N = fwd.clone().addScaledVector(T, -fwd.dot(T)); if (N.lengthSq() < 1e-6) N = frames.normals[i].clone(); N.normalize();
    const B = T.clone().cross(N).normalize();
    for (let j = 0; j <= RS; j++) {
      const a0 = opts.a0 ?? 0, a1 = opts.a1 ?? Math.PI * 2, a = a0 + (a1 - a0) * (j / RS);
      const [x, z] = cross(t, a);
      const p = c.clone().addScaledVector(B, x).addScaledVector(N, z);
      verts.push(p.x, p.y, p.z); uvs.push(j / RS * (opts.uRep || 1), t * (opts.vRep || 1));
    }
  }
  for (let i = 0; i < LS; i++) for (let j = 0; j < RS; j++) { const a = i * (RS + 1) + j, b = a + RS + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
const add = (geo, mat, parent = MAN) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
const prof = (keys) => (t) => { for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const u = (t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]), s = u * u * (3 - 2 * u); return keys[i - 1].slice(1).map((v, k) => lerp(v, keys[i][k + 1], s)); } return keys[keys.length - 1].slice(1); };

// fabric textures
const cotton = canvasTex(512, 512, (g, w, h) => noise(g, w, h, 31, "#e9e6e0", 0.08, 60000, 1), { repeat: [6, 6] });
const knitBump = canvasTex(256, 64, (g, w, h) => { g.fillStyle = "#808080"; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 8) { g.fillStyle = "#c0c0c0"; g.fillRect(x, 0, 4, h); } }, { linear: true, repeat: [24, 1] });
const nylonBump = canvasTex(1024, 1024, (g, w, h) => { const r = rng(41); g.fillStyle = "#808080"; g.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(${r() < 0.5 ? "255,255,255" : "0,0,0"},${0.05 + r() * 0.1})`; g.lineWidth = 6 + r() * 18; g.beginPath(); const x = r() * w, y = r() * h; g.moveTo(x, y); g.bezierCurveTo(x + (r() - 0.5) * 300, y + (r() - 0.5) * 120, x + (r() - 0.5) * 300, y + (r() - 0.5) * 120, x + (r() - 0.5) * 400, y + (r() - 0.5) * 160); g.stroke(); } g.filter = "blur(6px)"; g.drawImage(g.canvas, 0, 0); }, { linear: true, repeat: [2, 2] });
const denim = canvasTex(512, 512, (g, w, h) => { const r = rng(55); g.fillStyle = "#1b2230"; g.fillRect(0, 0, w, h); for (let i = -h; i < w; i += 3) { g.strokeStyle = `rgba(${r() < 0.5 ? "70,85,110" : "10,14,22"},${0.3 + r() * 0.4})`; g.lineWidth = 1; g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke(); } noise(g, 1, 1, 1, "rgba(0,0,0,0)", 0, 0, 1); }, { repeat: [5, 8] });
const denimBump = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#808080"; g.fillRect(0, 0, w, h); for (let i = -h; i < w; i += 4) { g.strokeStyle = "rgba(255,255,255,.35)"; g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke(); } }, { linear: true, repeat: [10, 16] });
const M = {
  tee: new THREE.MeshStandardMaterial({ map: cotton, color: 0xbdb9b1, roughness: 0.92, bumpMap: knitBump, bumpScale: 0.05 }),
  jacket: new THREE.MeshPhysicalMaterial({ color: new THREE.Color("#3a4634"), roughness: 0.48, bumpMap: nylonBump, bumpScale: 0.9, sheen: 0.6, sheenColor: new THREE.Color("#7d8f70"), sheenRoughness: 0.35, clearcoat: 0.15, clearcoatRoughness: 0.4 }),
  rib: new THREE.MeshStandardMaterial({ color: new THREE.Color("#262b25"), roughness: 0.85, bumpMap: knitBump, bumpScale: 1.2 }),
  denim: new THREE.MeshStandardMaterial({ map: denim, bumpMap: denimBump, bumpScale: 0.4, roughness: 0.85 }),
  leather: new THREE.MeshPhysicalMaterial({ color: 0x1a120d, roughness: 0.45, clearcoat: 0.3 }),
  metal: new THREE.MeshStandardMaterial({ color: 0xb8b3a8, roughness: 0.25, metalness: 1 }),
  shoe: new THREE.MeshPhysicalMaterial({ color: 0xd6d2ca, roughness: 0.5, clearcoat: 0.25 }),
  sole: new THREE.MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.7 }),
  stripe: new THREE.MeshStandardMaterial({ color: 0x2b3a2a, roughness: 0.6 }),
};

// torso: t-shirt underneath, bomber jacket open at the front
const torsoPath = [v3(0, 0.92, 0), v3(0, 1.1, 0), v3(0, 1.3, 0), v3(0, 1.5, 0)];
const chest = prof([[0, 0.172, 0.108, 0], [0.18, 0.158, 0.102, 0], [0.42, 0.172, 0.108, 0.01], [0.64, 0.19, 0.116, 0.018], [0.84, 0.222, 0.114, 0.01], [0.93, 0.205, 0.1, 0], [0.975, 0.15, 0.08, 0], [1, 0.08, 0.064, 0]]);
const torsoX = (t, a, grow) => { const [rx, rz, bul] = chest(t); const c = Math.cos(a), s = Math.sin(a); const front = s > 0 ? 1 + bul * 6 * s * s : 1 - 0.08 * s * s; return [c * (rx + grow), s * (rz + grow) * front]; };
add(sweep(torsoPath, (t, a) => torsoX(t, a, 0), { ls: 90, rs: 96, uRep: 4, vRep: 3, fwd: v3(0, 0, 1) }), M.tee);
// the jacket: same shape, a little bigger, with a front opening that widens downwards
const gap = 0.36;
add(sweep([v3(0, 0.955, 0), v3(0, 1.15, 0), v3(0, 1.32, 0), v3(0, 1.487, 0)], (t, a) => { const tt = lerp(0.055, 0.92, t); return torsoX(tt, a, 0.016 + 0.004 * Math.sin(t * 9)); }, { ls: 90, rs: 120, a0: Math.PI / 2 + gap, a1: Math.PI / 2 - gap + Math.PI * 2, uRep: 2, vRep: 2 }), M.jacket);
// hem rib, collar rib, zipper edges
add(sweep([v3(0, 0.92, 0), v3(0, 0.96, 0)], (t, a) => torsoX(0.02, a, 0.014), { ls: 4, rs: 120, a0: Math.PI / 2 + gap, a1: Math.PI / 2 - gap + Math.PI * 2, uRep: 30 }), M.rib);
add(sweep([v3(0, 1.478, -0.004), v3(0, 1.518, -0.012)], (t, a) => { const r = lerp(0.088, 0.078, t); return [Math.cos(a) * r, Math.sin(a) * r * 0.85]; }, { ls: 6, rs: 96, a0: Math.PI / 2 + 0.28, a1: Math.PI / 2 - 0.28 + Math.PI * 2, uRep: 26 }), M.rib);
[-1, 1].forEach((k) => {
  const a = Math.PI / 2 + k * gap, pts = []; for (let i = 0; i <= 12; i++) { const t = 0.055 + 0.865 * (i / 12), y = lerp(0.955, 1.487, i / 12), [x, z] = torsoX(t, a, 0.0185); pts.push(v3(x, y, z)); }
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.0028, 8), M.metal);
});
// crew neck on the tee
{ const r = new THREE.Mesh(new THREE.TorusGeometry(0.064, 0.0065, 12, 72), M.tee); r.position.set(0, 1.5, 0.008); r.rotation.x = Math.PI / 2 + 0.25; r.scale.set(1, 0.85, 1); r.castShadow = true; MAN.add(r); }
// neck + adam's apple
add(sweep([v3(0, 1.46, -0.012), v3(0, 1.52, -0.008), v3(0, 1.6, -0.004)], (t, a) => { const r = lerp(0.074, 0.058, Math.sqrt(t)); return [Math.cos(a) * r * 1.05, Math.sin(a) * r * 0.9]; }, { ls: 20, rs: 48 }), skinFlat);

// shoulders

// sleeves, cuffs, hands
const handMat = skinFlat;
[-1, 1].forEach((k) => {
  const sh = v3(k * 0.19, 1.43, -0.01), el = v3(k * 0.268, 1.135, -0.035), wr = v3(k * 0.29, 0.875, 0.025);
  const arm = [sh, v3(k * 0.235, 1.28, -0.02), el, v3(k * 0.276, 1.0, -0.01), wr];
  const sleeveR = prof([[0, 0.066, 0.062], [0.35, 0.056, 0.056], [0.55, 0.05, 0.05], [0.88, 0.046, 0.046], [1, 0.044, 0.044]]);
  add(sweep(arm, (t, a) => { const [rx, rz] = sleeveR(t); const wr = 1 + 0.06 * Math.sin(a * 3 + t * 20) * smooth(0.45, 0.6, t) * smooth(0.75, 0.6, t); return [Math.cos(a) * rx * wr, Math.sin(a) * rz * wr]; }, { ls: 70, rs: 64, fwd: v3(0, 0, 1), uRep: 2, vRep: 2 }), M.jacket);
  const cuffDir = wr.clone().sub(arm[3]).normalize();
  add(sweep([wr.clone().addScaledVector(cuffDir, -0.045), wr.clone().addScaledVector(cuffDir, 0.004)], (t, a) => [Math.cos(a) * 0.041, Math.sin(a) * 0.041], { ls: 4, rs: 64, uRep: 22 }), M.rib);
  // hand: palm facing the thigh, fingers relaxed
  const HND = new THREE.Group(); HND.position.copy(wr).addScaledVector(cuffDir, 0.012); HND.lookAt(HND.position.clone().add(cuffDir)); HND.rotateZ(k * Math.PI / 2); MAN.add(HND);
  const palm = new THREE.Mesh(new RoundedBoxGeometry(0.075, 0.028, 0.09, 4, 0.012), handMat); palm.position.z = 0.045; palm.castShadow = true; HND.add(palm);
  const wrist = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.028, 0.03, 24), handMat); wrist.rotation.x = Math.PI / 2; wrist.position.z = 0.005; wrist.scale.set(1.25, 1, 0.8); HND.add(wrist);
  [[-0.028, 0.047, 0.95], [-0.01, 0.052, 1.0], [0.009, 0.05, 0.97], [0.026, 0.042, 0.88]].forEach(([fx, fl, sc], i) => {
    let base = v3(fx, 0, 0.09), dir = v3(0, -0.25, 1).normalize();
    const segL = [fl * 0.45, fl * 0.3, fl * 0.25];
    segL.forEach((l, j) => {
      const bend = 0.32 + 0.12 * j + 0.05 * i; dir = dir.clone().applyAxisAngle(v3(1, 0, 0), bend).normalize();
      const end = base.clone().addScaledVector(dir, l), mid = base.clone().add(end).multiplyScalar(0.5);
      const seg = new THREE.Mesh(new THREE.CapsuleGeometry(0.0085 * sc - j * 0.0007, l, 6, 14), handMat); seg.position.copy(mid); seg.quaternion.setFromUnitVectors(v3(0, 1, 0), dir); seg.castShadow = true; HND.add(seg);
      if (j === 2) { const nail = new THREE.Mesh(new THREE.SphereGeometry(0.0062 * sc, 16, 8), new THREE.MeshPhysicalMaterial({ color: 0xd8b0a0, roughness: 0.3, clearcoat: 0.6 })); nail.position.copy(end).addScaledVector(dir, -0.004).add(v3(0, 0.005, 0)); nail.scale.set(1, 0.35, 1.2); HND.add(nail); }
      base = end;
    });
  });
  { let base = v3(k > 0 ? -0.04 : -0.04, 0.0, 0.03), dir = v3(-0.6, -0.2, 0.75).normalize(); [0.03, 0.028].forEach((l) => { const end = base.clone().addScaledVector(dir, l), mid = base.clone().add(end).multiplyScalar(0.5); const seg = new THREE.Mesh(new THREE.CapsuleGeometry(0.0105, l, 6, 14), handMat); seg.position.copy(mid); seg.quaternion.setFromUnitVectors(v3(0, 1, 0), dir); seg.castShadow = true; HND.add(seg); base = end; dir = dir.clone().applyAxisAngle(v3(0, 1, 0), 0.4); }); }
});
// jeans: hips, belt, legs
add(sweep([v3(0, 0.79, 0), v3(0, 0.88, 0), v3(0, 0.975, 0)], (t, a) => { const rx = lerp(0.14, 0.168, Math.sqrt(t)), rz = lerp(0.1, 0.106, t); return [Math.cos(a) * rx, Math.sin(a) * rz * (Math.sin(a) < 0 ? 1.08 : 1)]; }, { ls: 30, rs: 96, uRep: 3 }), M.denim);
add(sweep([v3(0, 0.945, 0), v3(0, 0.982, 0)], (t, a) => [Math.cos(a) * 0.171, Math.sin(a) * 0.109], { ls: 3, rs: 96 }), M.leather);
{ const b = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.036, 0.01, 2, 0.004), M.metal); b.position.set(0, 0.9635, 0.11); MAN.add(b); }
[-1, 1].forEach((k) => {
  const leg = [v3(k * 0.085, 0.9, 0), v3(k * 0.095, 0.72, 0.005), v3(k * 0.1, 0.5, 0.012), v3(k * 0.104, 0.28, 0.0), v3(k * 0.108, 0.1, -0.01)];
  const legR = prof([[0, 0.092, 0.094], [0.28, 0.08, 0.082], [0.55, 0.06, 0.064], [0.8, 0.055, 0.056], [1, 0.057, 0.058]]);
  add(sweep(leg, (t, a) => { const [rx, rz] = legR(t); const wr = 1 + 0.035 * Math.sin(a * 4 + t * 30) * smooth(0.48, 0.56, t) * smooth(0.64, 0.56, t) + 0.03 * Math.sin(a * 5 + t * 40) * smooth(0.88, 1, t); return [Math.cos(a) * rx * wr, Math.sin(a) * rz * wr]; }, { ls: 80, rs: 64, uRep: 2, vRep: 4 }), M.denim);
  // sneaker: extruded side profile + sole + a stripe + laces
  const SH = new THREE.Group(); SH.position.set(k * 0.11, 0, 0.02); SH.rotation.y = k * 0.08; MAN.add(SH);
  const shape = new THREE.Shape(); shape.moveTo(-0.11, 0.028); shape.lineTo(0.17, 0.028); shape.quadraticCurveTo(0.215, 0.03, 0.205, 0.06); shape.quadraticCurveTo(0.19, 0.08, 0.13, 0.085); shape.lineTo(0.03, 0.11); shape.quadraticCurveTo(0.0, 0.135, -0.03, 0.135); shape.lineTo(-0.085, 0.13); shape.quadraticCurveTo(-0.118, 0.11, -0.11, 0.028);
  const up = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.085, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 6, curveSegments: 24 }), M.shoe); up.rotation.y = -Math.PI / 2; up.position.x = 0.0425; SH.add(up);
  const so = new THREE.Shape(); so.moveTo(-0.122, 0.0); so.lineTo(0.2, 0.0); so.quadraticCurveTo(0.232, 0.004, 0.225, 0.034); so.lineTo(-0.122, 0.034); so.quadraticCurveTo(-0.13, 0.017, -0.122, 0.0);
  const sole = new THREE.Mesh(new THREE.ExtrudeGeometry(so, { depth: 0.108, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 3, curveSegments: 16 }), M.sole); sole.rotation.y = -Math.PI / 2; sole.position.x = 0.054; SH.add(sole);
  const st = new THREE.Shape(); st.moveTo(-0.06, 0.05); st.quadraticCurveTo(0.03, 0.045, 0.1, 0.09); st.lineTo(0.09, 0.098); st.quadraticCurveTo(0.03, 0.06, -0.06, 0.064);
  [1, -1].forEach((sd) => { const sm = new THREE.Mesh(new THREE.ShapeGeometry(st), M.stripe); sm.rotation.y = -Math.PI / 2 * sd; sm.position.x = sd * 0.0556; SH.add(sm); });
  for (let i = 0; i < 5; i++) { const l = new THREE.Mesh(new THREE.CapsuleGeometry(0.0028, 0.05, 4, 8), new THREE.MeshStandardMaterial({ color: 0xf4f2ec, roughness: 0.8 })); l.rotation.z = Math.PI / 2; l.position.set(0, 0.098 + i * 0.006, 0.035 + i * 0.017); l.rotation.x = -0.35; SH.add(l); }
  SH.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
});
MAN.position.y = 0.035;
MAN.traverse((m) => { if (m.isMesh && m !== head) { m.castShadow = true; m.receiveShadow = true; } });
MAN.children.forEach((c) => { if (c === HEAD || (c.isMesh && c.material === skinFlat)) return; c.visible = false; });
// barber cape (ink nylon), flaring from the neck over the shoulders, folds growing towards the hem
const capeMat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color("#202021"), roughness: 0.82, bumpMap: nylonBump, bumpScale: 0.5, sheen: 0.8, sheenColor: new THREE.Color("#4a4a4e"), sheenRoughness: 0.7 });
const capeR = prof([[0, 0.074, 0.066], [0.05, 0.12, 0.09], [0.13, 0.215, 0.13], [0.22, 0.25, 0.155], [0.45, 0.29, 0.2], [1, 0.37, 0.27]]);
add(sweep([v3(0, 1.545, 0), v3(0, 1.4, 0.01), v3(0, 1.1, 0.03), v3(0, 0.55, 0.05)], (t, a) => { const [rx, rz] = capeR(t); const f = 1 + (0.05 * Math.sin(a * 9 + 1.3 + t * 2) + 0.025 * Math.sin(a * 17 + 0.4)) * smooth(0.1, 0.7, t); return [Math.cos(a) * rx * f, Math.sin(a) * rz * f]; }, { ls: 120, rs: 160, uRep: 2, vRep: 2 }), capeMat);
// white paper neck strip
{ const strip = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.076, 0.03, 64, 1, true), new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.85, side: THREE.DoubleSide })); strip.position.set(0, 1.55, -0.004); strip.scale.set(1.04, 1, 0.95); strip.castShadow = true; MAN.add(strip); }
// barber chair: black leather arms on chrome
[-1, 1].forEach((k) => { const arm = add(new RoundedBoxGeometry(0.11, 0.07, 0.5, 4, 0.03), M.leather, scene); arm.position.set(k * 0.5, 0.98, 0.12); const post = add(new THREE.CylinderGeometry(0.018, 0.018, 0.3, 24), M.metal, scene); post.position.set(k * 0.5, 0.8, 0.3); });
// Kenan's left hand holding the phone (phone-local: x right, y up, z towards the lens)
const PHN = new THREE.Group(); scene.add(PHN);
const PW = 0.0716, PH = 0.1496, PD = 0.0083, SW = 0.0656, SH = 0.142;
const ti = new THREE.MeshPhysicalMaterial({ color: 0x55555a, metalness: 1, roughness: 0.32, clearcoat: 0.3 });
{ const body = new THREE.Mesh(new RoundedBoxGeometry(PW, PH, PD, 6, 0.0035), ti); body.castShadow = true; PHN.add(body);
  const glassShape = new THREE.Shape(); { const w = PW - 0.0016, h = PH - 0.0016, r = 0.0105; glassShape.moveTo(-w / 2 + r, -h / 2); glassShape.lineTo(w / 2 - r, -h / 2); glassShape.absarc(w / 2 - r, -h / 2 + r, r, -Math.PI / 2, 0); glassShape.lineTo(w / 2, h / 2 - r); glassShape.absarc(w / 2 - r, h / 2 - r, r, 0, Math.PI / 2); glassShape.lineTo(-w / 2 + r, h / 2); glassShape.absarc(-w / 2 + r, h / 2 - r, r, Math.PI / 2, Math.PI); glassShape.lineTo(-w / 2, -h / 2 + r); glassShape.absarc(-w / 2 + r, -h / 2 + r, r, Math.PI, Math.PI * 1.5); }
  const front = new THREE.Mesh(new THREE.ShapeGeometry(glassShape, 24), new THREE.MeshPhysicalMaterial({ color: 0x030303, roughness: 0.05, clearcoat: 1 })); front.position.z = PD / 2 + 0.0002; PHN.add(front); }
const kSkin = new THREE.MeshPhysicalMaterial({ color: new THREE.Color("#b98466"), roughness: 0.6, sheen: 0.5, sheenColor: new THREE.Color("#ff8f78"), sheenRoughness: 0.5 });
const capsule = (a, b, r, mat = kSkin) => { const d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CapsuleGeometry(r, d.length(), 8, 16), mat); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); m.castShadow = true; m.receiveShadow = true; PHN.add(m); return m; };
{ const palm = new THREE.Mesh(new RoundedBoxGeometry(0.085, 0.1, 0.032, 4, 0.014), kSkin); palm.position.set(0.012, -0.05, -0.026); palm.rotation.z = 0.3; palm.castShadow = true; PHN.add(palm);
  // thumb along the left edge
  capsule(v3(-0.03, -0.11, -0.02), v3(-0.043, -0.072, -0.004), 0.0098); capsule(v3(-0.043, -0.072, -0.004), v3(-0.039, -0.05, 0.0058), 0.0086);
  // four fingers round the right edge, tips curling onto the front edge
  [[0.03, 0.0063], [0.011, 0.0066], [-0.008, 0.0065], [-0.026, 0.0059]].forEach(([y, r]) => { capsule(v3(0.0, y - 0.014, -0.014), v3(0.0365, y - 0.002, -0.0085), r); capsule(v3(0.0365, y - 0.002, -0.0085), v3(0.0385, y + 0.003, 0.003), r * 0.92); });
  // wrist + mustard sleeve going out of frame
  capsule(v3(0.01, -0.1, -0.026), v3(0.05, -0.17, -0.04), 0.026);
  capsule(v3(0.05, -0.19, -0.045), v3(0.16, -0.42, -0.09), 0.05, new THREE.MeshStandardMaterial({ color: 0xb98a2e, roughness: 0.85, bumpMap: knitBump, bumpScale: 0.2 })); }

/* ================= shot: one slow push towards the phone ================= */
function shot(t) { const u = easeIO(t / DUR); return { pos: v3(lerp(0.08, 0.07, u), lerp(1.72, 1.7, u), lerp(1.62, 1.54, u)), tgt: v3(0.02, 1.42, 0), fov: 34 }; }
const T_BLINK = [2.6];
/* ================= post ================= */
const composer = new EffectComposer(renderer); composer.setPixelRatio(PR); composer.setSize(W, H);
composer.addPass(new RenderPass(scene, camera));
const gtao = new GTAOPass(scene, camera, W * PR, H * PR); gtao.output = GTAOPass.OUTPUT.Default; gtao.blendIntensity = 0.8;
gtao.updateGtaoMaterial({ radius: 0.08, distanceExponent: 1.5, thickness: 0.6, scale: 1.0, samples: 16 }); gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 });
composer.addPass(gtao);
const bokeh = new BokehPass(scene, camera, { focus: 1, aperture: 0.001, maxblur: 0.01 }); composer.addPass(bokeh);

composer.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uFade: { value: 1 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uFade; varying vec2 vUv;
    void main(){ vec2 uv = vUv, d = uv - 0.5; float k = 0.0012 * dot(d, d) * 4.0;
      vec3 col = vec3(texture2D(tDiffuse, uv + d * k).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - d * k).b);
      col = mix(col, col * col * (3.0 - 2.0 * col), 0.2);
      float l = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(col, col * vec3(0.9, 1.0, 1.08), clamp(1.0 - l, 0.0, 1.0) * 0.3); col = mix(col, col * vec3(1.05, 1.0, 0.95), l * 0.25);
      col *= mix(0.86, 1.0, smoothstep(0.95, 0.3, length(d * vec2(0.9, 1.0))));
      float n = fract(sin(dot(uv * vec2(1080.0, 1920.0) + uTime * 91.7, vec2(12.9898, 78.233))) * 43758.5453); col += (n - 0.5) * 0.03;

      gl_FragColor = vec4(col, 1.0); }`,
});
composer.addPass(grade);

/* ================= frame ================= */
// homography: maps the 390×844 screen div onto four projected points (CSS px)
function homography(dst) {
  const src = [[0, 0], [390, 0], [390, 844], [0, 844]], A = [], B = [];
  for (let i = 0; i < 4; i++) { const [x, y] = src[i], [u, v] = dst[i]; A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); B.push(u); A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); B.push(v); }
  for (let c = 0; c < 8; c++) { let p = c; for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r; [A[c], A[p]] = [A[p], A[c]]; [B[c], B[p]] = [B[p], B[c]];
    for (let r = 0; r < 8; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let k = c; k < 8; k++) A[r][k] -= f * A[c][k]; B[r] -= f * B[c]; } }
  const h = B.map((b, i) => b / A[i][i]);
  return `matrix3d(${h[0]},${h[3]},0,${h[6]},${h[1]},${h[4]},0,${h[7]},0,0,1,0,${h[2]},${h[5]},0,1)`;
}
const overlay = document.getElementById("scr-ov");
const PHONE_CAM = { pos: v3(0.012, -0.056, -0.43), rot: new THREE.Euler(-0.12, -0.1, -0.06) };
function renderAt(tIn) {
  const t = clamp(tIn, 0, DUR - 1 / 60), S = shot(t);
  MAN.rotation.y = -0.12 + 0.03 * Math.sin(t * 0.5);
  const br = Math.sin(t * 1.6);
  HEAD.rotation.set(0.015 + 0.01 * Math.sin(t * 0.7), 0.02 * Math.sin(t * 0.43), 0.01 * Math.sin(t * 0.55));
  HEAD.position.y = HEAD_Y + 0.0012 * br;
  let blink = 0; T_BLINK.forEach((b) => { const x = (t - b) / 0.16; if (x > -1 && x < 1) blink = Math.max(blink, 1 - Math.abs(x)); });
  camera.position.copy(S.pos); camera.fov = S.fov; camera.updateProjectionMatrix(); camera.lookAt(S.tgt); camera.updateMatrixWorld();
  scene.updateMatrixWorld();
  eyes.forEach(({ E, ball, upper, lower }) => {
    const camLocal = HEAD.worldToLocal(camera.localToWorld(PHONE_CAM.pos.clone()).lerp(camera.position, 0.35)), dir = camLocal.sub(E.position).normalize();
    const yaw = clamp(Math.atan2(dir.x, dir.z), -0.35, 0.35), pitch = clamp(-Math.asin(dir.y), -0.2, 0.2);
    ball.rotation.set(Math.PI / 2 + pitch, 0, -yaw);
    E.children[1].rotation.set(Math.PI / 2 + pitch, 0, -yaw); E.children[1].position.set(Math.sin(yaw) * 0.0072, -Math.sin(pitch) * 0.0072, Math.cos(yaw) * Math.cos(pitch) * 0.0072);
    upper.rotation.x = lerp(0.06, 0.62, blink) + pitch * 0.5; lower.rotation.x = Math.PI - 0.05 * blink; });
  // the phone rides with the camera (Kenan holds it up between us and Mirza)
  PHN.position.copy(camera.localToWorld(PHONE_CAM.pos.clone().add(v3(0, 0.004 * Math.sin(t * 1.3), 0))));
  PHN.quaternion.copy(camera.quaternion).multiply(new THREE.Quaternion().setFromEuler(PHONE_CAM.rot));
  scene.updateMatrixWorld();
  hairMat.uniforms.uCam.value.copy(camera.position);
  const focusD = camera.position.distanceTo(PHN.position);
  bokeh.uniforms.focus.value = focusD; bokeh.uniforms.aperture.value = 0.0035; bokeh.uniforms.maxblur.value = 0.006;
  grade.uniforms.uTime.value = Math.floor(t * 30);
  composer.render();
  // pin the HTML screen onto the glass
  const pts = [[-SW / 2, SH / 2], [SW / 2, SH / 2], [SW / 2, -SH / 2], [-SW / 2, -SH / 2]].map(([x, y]) => { const p = PHN.localToWorld(v3(x, y, PD / 2 + 0.0003)).project(camera); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; });
  overlay.style.transform = homography(pts);
}
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
document.fonts.ready.then(() => { renderAt(window.__hfThreeTime || 0); if (window.__setupReady) window.__setupReady(); });
