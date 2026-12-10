/* lab/lab.js — a lineup of the people kit (lib/people3d.js) under a neutral light rig, for QA stills (lab/snap.cjs). */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { initPeople } from "../lib/people3d.js";

function rng(seed) { let s = seed | 0; return () => { s = (s + 0x6d2b79f5) | 0; let q = Math.imul(s ^ (s >>> 15), 1 | s); q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296; }; }
function canvasTex(w, h, draw, opts = {}) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d"); draw(g, w, h);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = opts.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace; tex.anisotropy = 8;
  if (opts.repeat) { tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(opts.repeat[0], opts.repeat[1]); }
  return tex;
}
function noiseFill(g, w, h, seed, base, amp, n = 40000, size = 2) {
  const r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { const v = (r() - 0.5) * amp; g.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`; g.fillRect(r() * w, r() * h, size, size); }
}
const rbox = (w, h, d, r = 0.02, seg = 4) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4));
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

const canvas = document.getElementById("gl");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(1080, 1920, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0; renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x9aa0a6);
const pmrem = new THREE.PMREMGenerator(renderer); scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.35;
const camera = new THREE.PerspectiveCamera(30, 1080 / 1920, 0.02, 60);

scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x4a4038, 0.7));
const key = new THREE.DirectionalLight(0xfff0dc, 2.6); key.position.set(3, 5, 4); key.castShadow = true; key.shadow.mapSize.set(4096, 4096);
Object.assign(key.shadow.camera, { left: -6, right: 6, top: 4, bottom: -1, near: 0.5, far: 20 }); key.shadow.bias = -0.0002; key.shadow.normalBias = 0.015; key.shadow.radius = 3; scene.add(key);
const rim = new THREE.DirectionalLight(0xbcd2ff, 1.4); rim.position.set(-3, 3, -4); scene.add(rim);
const fill = new THREE.DirectionalLight(0xffffff, 0.4); fill.position.set(-4, 2, 3); scene.add(fill);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ color: 0x8a8d90, roughness: 0.9 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

const t0 = performance.now();
const PK = initPeople({ THREE, rbox, canvasTex, noiseFill, rng });
const { makePerson, MP, cloth, hairMat } = PK;
const brow = (hex) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.9 });
const jeans = cloth(0x33415a), boots = new THREE.MeshPhysicalMaterial({ color: 0x4a3322, roughness: 0.5, clearcoat: 0.4 });
const lash = new THREE.MeshStandardMaterial({ color: 0x140d0a, roughness: 0.8 });
const head = (o = {}) => Object.assign({ beard: false, buzz: 0x2a1b12, jaw: 0.96, messy: 0.8, hairM: hairMat(0x2a1b12), brow: brow(0x22160e) }, o);
const DX = 0.85, X = (i) => (i - 4) * DX;
const chair = (x, z, ry = 0) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); const m = new THREE.MeshStandardMaterial({ color: 0x5a3a26, roughness: 0.6 });
  const s = new THREE.Mesh(rbox(0.46, 0.05, 0.44, 0.01), m); s.position.set(0, 0.445, 0); s.castShadow = s.receiveShadow = true; g.add(s);
  const b = new THREE.Mesh(rbox(0.46, 0.5, 0.04, 0.01), m); b.position.set(0, 0.72, -0.22); b.castShadow = true; g.add(b);
  [[-0.2, -0.19], [0.2, -0.19], [-0.2, 0.19], [0.2, 0.19]].forEach(([a, c]) => { const l = new THREE.Mesh(rbox(0.035, 0.44, 0.035, 0.005), m); l.position.set(a, 0.22, c); l.castShadow = true; g.add(l); }); };

const people = [];
const add = (name, o, pose) => { const tb = performance.now(); const P = makePerson(Object.assign({ parent: scene }, o)); P.name = name; P.pose({ lid: 1, smile: 0.25 }); pose && pose(P); let tris = 0; P.G.traverse((c) => { if (c.isMesh) { const g = c.geometry; tris += (g.index ? g.index.count : g.attributes.position.count) / 3; } }); let n = 0; P.G.traverse((c) => c.isMesh && n++); const top = []; P.G.traverse((c) => { if (c.isMesh) { const g = c.geometry; top.push([(c.name || g.type) + '@' + (c.parent === P.TOR ? 'TOR' : c.parent && c.parent.type), Math.round((g.index ? g.index.count : g.attributes.position.count) / 3)]); } }); top.sort((a, b) => b[1] - a[1]); P.stats = { ms: Math.round(performance.now() - tb), tris: Math.round(tris), meshes: n, top: top.slice(0, 8).map((t) => t.join(':')).join(' ') }; people.push(P); return P; };

// 0: puffer + beanie + pompom + scarf + boots, hands in the pockets
add("puffer", { x: X(0), z: 0, stand: true, sit: 0.92, skin: 0xd6a586, top: cloth(0x22324a, "puffer"), scarf: cloth(0x8a2a2a, "knit"), pants: jeans, shoe: boots, beanie: cloth(0x9b2d2d, "knit"), pompom: true,
  head: head({ hairLen: 0, beard: true }), snowMat: new THREE.MeshStandardMaterial({ color: 0xe6ecf2, roughness: 1 }) }, (P) => { P.armTo(0, P.pocketPose(0)); P.armTo(1, P.pocketPose(1)); P.setSnow(0.6); });
// 1: parka, hood with fur
add("parka", { x: X(1), z: 0, stand: true, sit: 0.92, skin: 0xc4906e, top: cloth(0x3d4a3a, "weave"), hood: true, pants: cloth(0x2a2a2e), shoe: boots, head: head({ hairLen: 0.02, beard: true, buzz: 0x1c140e }) });
// 2: wool coat, arms crossed
add("coat", { x: X(2), z: 0, stand: true, sit: 0.92, skin: 0xe0b394, top: cloth(0x34383d, "weave"), pants: cloth(0x3d3a33), shoe: MP.shoe, head: head({ hairLen: 0.026, stubble: 1 }) }, (P) => P.crossArms());
// 3: sweater, seated, a shirt collar
chair(X(3), -0.02);
add("sweater", { x: X(3), z: 0, sit: 0.47, skin: 0xd09a7a, top: cloth(0x4a5a4a, "knit"), collar: true, collarMat: cloth(0xdfe6ee), pants: jeans, head: head({ hairLen: 0.012, messy: 0.3 }) },
  (P) => { P.arm(0, { wr: [-0.13, 0.83 - 0.25, 0.36], pole: [-0.6, 0.6, -0.1], fwd: [0.3, -0.2, 0.9], up: [0, 1, 0], curl: 0.5 }); P.arm(1, { wr: [0.14, 0.82 - 0.25, 0.35], pole: [0.6, 0.6, -0.1], fwd: [-0.3, -0.2, 0.9], up: [0, 1, 0], curl: 0.5 }); });
// 4: Kemal — shirt + apron, an arm out
add("kemal", { x: X(4), z: 0, stand: true, sit: 0.93, skin: 0xc99474, top: cloth(0xcfcac0, "weave", 0.9), collar: true, apron: Object.assign(cloth(0x18181a, "weave", 0.7), { side: THREE.DoubleSide }), pants: cloth(0x2a2a30), shoe: MP.shoe,
  head: { beard: true, buzz: 0x3b3632, jaw: 1.0, brow: brow(0x3a3430), glasses: MP.rims } }, (P) => { P.arm(0, { wr: [-0.42, 1.38, 0.42], pole: [-0.6, 1.0, -0.3], fwd: [-0.3, 0.1, 1], up: [0, 1, 0], curl: 0.3 }); });
// 5: Mama, seated, headscarf + necklace + earrings
chair(X(5), -0.02);
add("mama", { x: X(5), z: 0, sit: 0.47, fem: true, scale: 0.95, skin: 0xe2b594, top: cloth(0x7a5a8a, "knit"), blouse: cloth(0xf2eee6, "weave"), necklace: true, earrings: true, headscarf: MP.scarfMat("#6b2236", "#e8c36a"),
  head: { beard: false, buzz: 0x5d4a3c, jaw: 0.88, mouthMat: new THREE.MeshStandardMaterial({ color: 0x9a4a4f, roughness: 0.45 }), brow: brow(0x4a3a30), lashes: lash, glasses: MP.goldRims } },
  (P) => { P.arm(0, { wr: [-0.12, 0.6, 0.32], pole: [-0.6, 0.6, -0.1], fwd: [0.3, -0.2, 0.9], up: [0, 1, 0], curl: 0.55 }); P.arm(1, { wr: [0.13, 0.6, 0.3], pole: [0.6, 0.6, -0.1], fwd: [-0.3, -0.2, 0.9], up: [0, 1, 0], curl: 0.5 }); });
// 6: gloves, blowing into his hands
add("gloves", { x: X(6), z: 0, stand: true, sit: 0.9, skin: 0xcf9c7b, top: cloth(0x7d2f2f, "puffer"), pants: cloth(0x2a2a2e), shoe: MP.sneaker, gloves: MP.glove(0x202024), beanie: cloth(0x1e1e20, "knit"), head: head({ hairLen: 0, beard: false }) },
  (P) => { P.pose({ pitch: 0.05, mouth: 0.25 }); P.handsToMouth(1); });
// 7: walking
add("walk", { x: X(7), z: 0, stand: true, sit: 0.92, skin: 0xd6a586, top: cloth(0x2b4a4a, "puffer"), hood: true, pants: jeans, shoe: boots, scarf: cloth(0x5d6b4f, "knit"), head: head({ hairLen: 0.036 }) },
  (P) => { P.walk(0.2, 1); const sw = 0.12 * Math.sin(0.2 * Math.PI * 2); const sy = P.o.sit + 0.53; P.arm(0, { wr: [-0.21, sy - 0.5, 0.05 + sw], pole: [-0.6, sy - 0.2, -0.4], fwd: [-0.05, -1, 0.1 + sw], up: [-0.95, 0, 0.3], curl: 0.35 }); P.arm(1, { wr: [0.21, sy - 0.5, 0.05 - sw], pole: [0.6, sy - 0.2, -0.4], fwd: [0.05, -1, 0.1 - sw], up: [0.95, 0, 0.3], curl: 0.35 }); });
// 8: a tee at home, sneakers
add("tee", { x: X(8), z: 0, stand: true, sit: 0.92, skin: 0xd6a586, top: cloth(0x5d6670, "weave", 0.95), pants: jeans, shoe: MP.sneaker, shortSleeve: true, head: head({ hairLen: 0.03 }) });
const buildMs = Math.round(performance.now() - t0);

const SHOTS = {};
const P = (n) => people.find((p) => p.name === n);
const at = (n, x, y, z) => { const p = P(n); return p.G.localToWorld(v3(x, y, z)); };
function shot(name, w, h, fov, pos, tgt) { SHOTS[name] = { w, h, fov, pos, tgt }; }
shot("lineup", 1920, 1080, 26, () => v3(0, 1.1, 9.2), () => v3(0, 0.9, 0));
shot("lineupL", 1920, 1080, 22, () => v3(-1.9, 1.0, 5.0), () => v3(-1.9, 0.95, 0));
shot("lineupR", 1920, 1080, 22, () => v3(1.9, 1.0, 5.0), () => v3(1.9, 0.95, 0));
people.forEach((p) => { const x = p.G.position.x, seated = !p.o.stand;
  shot("full-" + p.name, 1080, 1920, 28, () => v3(x + 0.9, seated ? 1.0 : 1.15, 3.1), () => v3(x, seated ? 0.65 : 0.92, 0));
  shot("med-" + p.name, 1080, 1350, 26, () => v3(x + 0.35, (seated ? 0.85 : 1.3) + 0.15, 1.45), () => v3(x, seated ? 0.85 : 1.32, 0));
  shot("back-" + p.name, 1080, 1350, 28, () => v3(x - 0.9, seated ? 1.1 : 1.45, -1.6), () => v3(x, seated ? 0.85 : 1.25, 0)); });
shot("pocket", 1080, 1080, 24, () => at("puffer", 0.5, 1.15, 0.75), () => at("puffer", 0.05, 1.02, 0.1));
shot("zip", 1080, 1080, 24, () => at("puffer", 0.12, 1.55, 0.85), () => at("puffer", 0, 1.38, 0.1));
shot("boots", 1080, 1080, 24, () => at("puffer", 0.45, 0.35, 0.8), () => at("puffer", 0, 0.08, 0.05));
shot("sneakers", 1080, 1080, 24, () => at("tee", 0.5, 0.35, 0.75), () => at("tee", 0, 0.08, 0.05));
shot("dress", 1080, 1080, 24, () => at("coat", 0.5, 0.35, 0.75), () => at("coat", 0, 0.08, 0.05));
shot("headscarf", 1080, 1080, 22, () => at("mama", 0.35, 1.25, 0.75), () => at("mama", 0, 1.17, 0.0));
shot("headscarfB", 1080, 1080, 24, () => at("mama", -0.45, 1.3, -0.6), () => at("mama", 0, 1.13, 0.0));
shot("gloves", 1080, 1080, 24, () => at("gloves", 0.3, 1.62, 0.9), () => at("gloves", 0, 1.5, 0.1));
shot("cross", 1080, 1080, 26, () => at("coat", 0.45, 1.4, 1.1), () => at("coat", 0, 1.25, 0.1));
shot("fur", 1080, 1080, 26, () => at("parka", -0.6, 1.75, -0.7), () => at("parka", 0, 1.45, 0));
shot("apron", 1080, 1350, 26, () => at("kemal", 0.4, 1.45, 1.3), () => at("kemal", 0, 1.25, 0));
shot("walklegs", 1080, 1080, 26, () => at("walk", 1.2, 0.6, 0.6), () => at("walk", 0, 0.5, 0));
shot("beanie", 1080, 1080, 22, () => at("puffer", 0.45, 1.85, 0.7), () => at("puffer", 0, 1.72, 0));

window.__lab = {
  ready: true, shots: Object.keys(SHOTS),
  info: () => ({ buildMs, people: people.map((p) => ({ name: p.name, jacket: p.jacket, ...p.stats })) }),
  set(name) { const S = SHOTS[name]; renderer.setSize(S.w, S.h, false); camera.aspect = S.w / S.h; camera.fov = S.fov; camera.position.copy(S.pos()); camera.lookAt(S.tgt()); camera.updateProjectionMatrix(); renderer.render(scene, camera); return [S.w, S.h]; },
  free(pos, tgt, fov = 24, w = 1080, h = 1080) { renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = fov; camera.position.set(...pos); camera.lookAt(...tgt); camera.updateProjectionMatrix(); renderer.render(scene, camera); return [w, h]; },
};
