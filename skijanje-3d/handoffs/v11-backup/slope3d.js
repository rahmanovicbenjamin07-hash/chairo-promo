/* lib/slope3d.js — "Skijanje" (Roblox-like v1): a BLOCKY TOY 3D game world (Three.js, the decembar/world3d.js pattern; no
   Roblox branding / logos / UI / avatars, just the genre). renderAt(t) poses everything from the film clock and renders into #gl
   (1080×1920) behind the DOM overlays (REC UI, banners, headline, app phones, end card). Everything is a pure function of t (seeded
   randomness only, no Math.random / Date): hf-seek drives it.

     WORLD   a night ski mountain made of glossy plastic blocks: stepped block snow (studs on the flats), a flat bright piste,
             voxel peaks under a blue → purple sky with a blocky moon + square stars, voxel pines (stacked green blocks + snow
             slabs, cube fairy lights on the ones by the piste), block floodlight masts + light pools, orange block fences, a
             block garland arch, a big blocky Christmas tree (cube ornaments, a block star, gifts), block chalets with lit
             windows, chunky snow cubes falling
     SHOTS   pov      the barber's phone recording (blocky ski tips on the rig, NO hands): already at speed on frame 0 → tings,
                      storm → the swipe, off the piste into the forest; the steering follows the meme's shouts (right, harder
                      right, hard LEFT, a zig-zag + a jump over a snow block, straight on) → the voxel crash pine fills the frame
                      → hit (a burst of snow + needle cubes) → tumble → white-out
             drop     the phone lying face-up in a crater of snow voxels, the screen = the frozen recording + the crack + REC
                      stopped, one lonely banner; macro DOF
             fest     the blocky Christmas tree out of focus (bokeh) behind the client's phone (scene 7)
             blur     the lit piste out of focus behind the barber's phone (scene 8)
             replay   the same piste, a smooth clean run, a hockey stop with a spray of snow cubes at the lens */
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { BokehPass } from "three/addons/postprocessing/BokehPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const Z = window.Z, c = Z.T.cues, DUR = Z.T.total;
const W = 1080, H = 1920, PR = 1;

/* ================= helpers ================= */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, p) => a + (b - a) * p;
const smooth = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const easeIO = (x) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x));
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
function rng(seed) { let s = seed | 0; return () => { s = (s + 0x6d2b79f5) | 0; let q = Math.imul(s ^ (s >>> 15), 1 | s); q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296; }; }
const hsh = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function vnoise(x, y) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); return lerp(lerp(hsh(xi, yi), hsh(xi + 1, yi), u), lerp(hsh(xi, yi + 1), hsh(xi + 1, yi + 1), u), v) * 2 - 1; }
function fbm(x, y, o = 4) { let s = 0, a = 0.5, f = 1; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, y * f); f *= 2.03; a *= 0.5; } return s; }
function ridged(x, y, o = 5) { let s = 0, a = 0.55, f = 1; for (let i = 0; i < o; i++) { const n = 1 - Math.abs(vnoise(x * f + i * 7.3, y * f)); s += a * n * n; f *= 2.1; a *= 0.5; } return s; }
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const shake = (t, seed) => Math.sin(t * 11.3 + seed) * 0.5 + Math.sin(t * 17.9 + seed * 2.1) * 0.3 + Math.sin(t * 29.7 + seed * 3.7) * 0.2;
function canvasTex(w, h, draw, opts = {}) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  draw(cv.getContext("2d"), w, h);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = opts.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace; tex.anisotropy = 8;
  if (opts.repeat) { tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(opts.repeat[0], opts.repeat[1]); }
  return tex;
}
const col3 = (hex) => new THREE.Color(hex);
// a box with a flat vertex colour (everything static is merged from these into a few meshes)
function paint(g, color) { const C = color instanceof THREE.Color ? color : col3(color), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = C.r; a[i * 3 + 1] = C.g; a[i * 3 + 2] = C.b; } g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g; }
function boxG(w, h, d, x, y, z, color, ry = 0, rx = 0, rz = 0) { const g = new THREE.BoxGeometry(w, h, d); if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); if (ry) g.rotateY(ry); g.translate(x, y, z); return paint(g, color); }
const PLASTIC = [], SHINY = [], GLOW = [];   // merged at the end of the build

/* ================= renderer, scene, camera ================= */
const canvas = document.getElementById("gl");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance", preserveDrawingBuffer: true });
renderer.setPixelRatio(PR); renderer.setSize(W, H, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0c2a);
scene.fog = new THREE.Fog(0x2c2462, 130, 1300);
const camera = new THREE.PerspectiveCamera(80, W / H, 0.03, 9000);
camera.rotation.order = "YXZ";

/* ================= the run: distance from the speed (cues.spdV, every 0.1 s), the lateral path, the crash ================= */
const SLOPE = 0.25;
const softplus = (x) => (x > 30 ? x : x < -30 ? 0 : Math.log1p(Math.exp(x)));
const base = (s) => -SLOPE * 7 * softplus((s - 8) / 7);
const dBase = (s) => { const e = clamp((s - 8) / 7, -30, 30); return -SLOPE / (1 + Math.exp(-e)); };
const SPD = c.spdV, DIST = [0];
for (let k = 1; k < SPD.length; k++) DIST.push(DIST[k - 1] + 0.05 * (SPD[k - 1] + SPD[k]));
function distAt(t) { const x = clamp(t * 10, 0, SPD.length - 1.001), k = Math.floor(x), u = x - k, a = SPD[k], b = SPD[k + 1] ?? a; return DIST[k] + 0.1 * (a * u + 0.5 * (b - a) * u * u); }
function keyInterp(K, t) { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [t0, v0] = K[i - 1], [t1, v1] = K[i]; return lerp(v0, v1, easeIO((t - t0) / (t1 - t0))); } return K[K.length - 1][1]; }
// the lateral path (x, metres). v2 (the short meme, 5.75 s): the steering follows the shouts (cues.m_*): "Desno ski, Suade!" a big
// swerve RIGHT, "Lijeva!" a hard LEFT, "…ne u basamake" one quick zig right onto the line + the jump, "medo je tamo" straight at the
// pine, "medooo" = the crash
// v3: he drifts off the piste while he looks at the incoming call (c.call → meme0), then right / LEFT / straight at the pine (+ the jump)
// v5: no look-down: he drifts off the piste (VISIBLY, the view stays forward) while the call rings and enters the forest as the
// meme starts; then right / LEFT / the jump / the pine as before
// v6 REALISTIC SKIING: the line is INTEGRATED from a heading (degrees off the fall line, + = right), so the skis and the camera
// always point along the travel (no sideways slide, no sudden 45 deg): he starts on the right half of the piste, rides straight,
// drifts a little from the first ting (<= 6 deg), curves off the piste gradually while the call rings (to 19 deg, distracted) and
// enters the trees as the meme starts; "Desno ski, Suade!" carves right (25 deg) and back, "Lijeva!" a left carve (-15 deg), then
// dead straight at the pine (the jump on the way). Heading rates <= 60 deg/s (one short turn), the lean follows the turn rate.
// v7: the hook is longer (v02 the call, v03 the messages, v04 "i izgubiš fokus"): dead straight until the call, an unnoticed drift
// (0 -> 6 deg) while the phone rings + pings, the drift SHOWS on "izgubiš fokus" (6 -> 18 deg by the swipe), he looks up into the trees
// too late (21 deg as the meme starts); x 17.2 at meme0
const RX0 = 10.5;
const HK = [[0, 0], [c.call, 0], [c.focus, 6], [c.cross, 18], [c.meme0 + 0.3, 21], [c.m_r1 + 0.85, 25], [c.m_l1 - 0.1, 8], [c.m_l1 + 0.5, -15], [c.m_straight + 0.15, 0], [c.crash + 2, 0]];
const headAt = (t) => keyInterp(HK, t) * Math.PI / 180;
const XTAB = [];
{ let x = RX0; const dt = 0.01; for (let k = 0; k * dt <= DUR + 2; k++) { XTAB.push(x); const t = k * dt, v = (distAt(t + dt) - distAt(t)) / dt; x += v * Math.tan(headAt(t + dt / 2)) * dt; } }
const runX = (t) => { const u = clamp(t / 0.01, 0, XTAB.length - 1.001), k = Math.floor(u); return lerp(XTAB[k], XTAB[k + 1], u - k); };
// v6: TREE_D 2.35 → 3.85: the pine's lowest tier now starts ~0.25 m past the crash point, so the lens TOUCHES it on the hit
// (v5: the lens rode 1.25 m into the green cubes for 2 frames before the flash = muddy green frames)
const SC = distAt(c.crash), XC = runX(c.crash), TREE_D = 3.85, TREE_SH = TREE_D - 2.35;
const DP = { x: XC + 1.0, s: SC - 1.8 };     // the phone's spot (clear of the crash pine's lowest tier)
const DPX = DP.x, DPS = DP.s;
const pathTab = []; for (let t = 0; t <= c.crash + 0.001; t += 0.02) pathTab.push([distAt(t), runX(t)]);
function pathXatS(s) { if (s <= pathTab[0][0]) return pathTab[0][1]; let lo = 0, hi = pathTab.length - 1; if (s >= pathTab[hi][0]) return null; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (pathTab[m][0] <= s) lo = m; else hi = m; } const [s0, x0] = pathTab[lo], [s1, x1] = pathTab[hi]; return lerp(x0, x1, (s - s0) / Math.max(1e-6, s1 - s0)); }
const REP_S0 = 26;                                                          // the replay starts here (the Christmas tree ahead-left)
const repS = (t) => REP_S0 + distAt(t) - distAt(c.replay);
// the jump over a snow block (in the zig-zag): up a block WEDGE (0.2 s), the air arc, the snow block under the apex
const JR = 0.2, RH = 0.9, JA = c.m_straight + 0.6, JB = JA + 0.9, JH = 1.6, JT = JA + (0.5 - RH / (8 * JH)) * (JB - JA);
const jumpArc = (t, A, B) => {
  if (t > A - JR && t <= A) return RH * (t - (A - JR)) / JR;
  if (t <= A || t >= B) return 0; const u = (t - A) / (B - A); return RH * (1 - u) + JH * 4 * u * (1 - u); };
const jumpY = (t) => jumpArc(t, JA, JB);
// v4: the SAME jump in the replay (on the replay line x = REP_X), landed cleanly
const REP_X = -2.5, JA2 = c.rpJump, JB2 = JA2 + 0.9, JT2 = JA2 + (0.5 - RH / (8 * JH)) * (JB2 - JA2);
const jumpY2 = (t) => jumpArc(t, JA2, JB2);

/* ================= the terrain: stepped blocks (a tilted block grid; the offsets are quantised to 0.5 m) ================= */
const CS = 2, QS = 0.5, NX = 190, NS = 420, X0 = -190, S0 = -70;
const qz = (v) => Math.round(v / QS) * QS;
function offRaw(x, s) {
  const ax = Math.abs(x), ridge = smooth(-20, 110, s);
  const bank = lerp(-0.22 * Math.max(0, ax - 34), 0.045 * Math.pow(Math.max(0, ax - 28), 1.5), ridge);
  const flat = smooth(2.5, 7, Math.hypot(x - DPX, s - DPS));      // the crash site is level (the phone lies on it)
  const px = pathXatS(s), corr = px == null ? 1 : lerp(0.4, 1, smooth(2, 7, Math.abs(x - px)));   // his line: gentle steps only
  const rough = fbm(x * 0.035, s * 0.035) * 3.2 * smooth(17, 48, ax) * flat * corr;
  return bank + rough;
}
const OFF = new Float32Array(NX * NS);
for (let j = 0; j < NS; j++) for (let i = 0; i < NX; i++) OFF[j * NX + i] = qz(offRaw(X0 + (i + 0.5) * CS, S0 + (j + 0.5) * CS));
// keep the jump line and the kicker level (one step height on the whole stretch)
function Ht(x, s) {
  const i = Math.floor((x - X0) / CS), j = Math.floor((s - S0) / CS);
  if (i >= 0 && i < NX && j >= 0 && j < NS) return base(s) + OFF[j * NX + i];
  return base(s) + qz(offRaw(x, s));
}
// the far mountains around the valley (a bowl centred 1.3 km down), kept under the near mesh's footprint
function Ft(x, z) {
  const d = Math.hypot(x * 0.7, z + 2300), m = smooth(700, 2300, d);
  let h = -330 + m * (150 + 640 * ridged(x * 0.0011 + 3.1, z * 0.0011 + 1.7)) + fbm(x * 0.006, z * 0.006) * 18;
  const k = smooth(215, 180, Math.abs(x)) * smooth(-800, -760, z) * smooth(95, 70, z);
  return lerp(h, Math.min(h, base(-z) - 70 - 0.2 * Math.abs(x)), k);
}
// the ground under the skier, smoothed over the last 0.16 s (a block step = a little drop, never a teleport)
function rideY(t) { let y = 0; for (let k = 0; k < 5; k++) { const tt = Math.max(0, t - k * 0.04); y += Ht(runX(tt), distAt(tt)); } return y / 5; }

/* ================= textures ================= */
const T = {
  dot: canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.25, "rgba(255,255,255,.65)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }),
  soft: canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,.9)"); gr.addColorStop(0.5, "rgba(255,255,255,.35)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }),
  pool: canvasTex(256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, "rgba(255,200,120,.9)"); gr.addColorStop(0.4, "rgba(255,170,90,.45)"); gr.addColorStop(1, "rgba(255,150,70,0)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); }),
  // the studs: one round stud per 0.5 m tile, a soft bump (bump maps read the red channel)
  stud: canvasTex(64, 64, (g, w, h) => { g.fillStyle = "#6a6a6a"; g.fillRect(0, 0, w, h); const gr = g.createRadialGradient(32, 30, 4, 32, 32, 17); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.75, "#d8d8d8"); gr.addColorStop(1, "#6a6a6a"); g.fillStyle = gr; g.beginPath(); g.arc(32, 32, 17, 0, 7); g.fill(); }, { linear: true }),
  win: canvasTex(64, 64, (g, w, h) => { const gr = g.createRadialGradient(32, 36, 2, 32, 32, 46); gr.addColorStop(0, "#fff0c0"); gr.addColorStop(1, "#ffa040"); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = "#5a2a10"; g.fillRect(0, 0, w, 5); g.fillRect(0, h - 5, w, 5); g.fillRect(0, 0, 5, h); g.fillRect(w - 5, 0, 5, h); g.fillRect(30, 0, 5, h); g.fillRect(0, 30, w, 5); }),
};
T.stud.wrapS = T.stud.wrapT = THREE.RepeatWrapping;

/* ================= materials (glossy toy plastic) ================= */
const M = {
  terrain: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0, bumpMap: T.stud, bumpScale: 0.9 }),
  far: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, fog: false }),
  plastic: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0 }),
  shiny: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.18, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.15 }),
  glow: new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(2.4, 2.2, 2.0) }),
  win: new THREE.MeshBasicMaterial({ map: T.win, color: new THREE.Color(1.9, 1.7, 1.45) }),
  cube: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 }),
  ski: new THREE.MeshPhysicalMaterial({ color: 0xff3d2e, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.2 }),
  skiStripe: new THREE.MeshPhysicalMaterial({ color: 0xffd21f, roughness: 0.3, clearcoat: 1 }),
  skiBase: new THREE.MeshStandardMaterial({ color: 0x24262e, roughness: 0.5 }),
  binding: new THREE.MeshPhysicalMaterial({ color: 0xf2f3f6, roughness: 0.3, clearcoat: 0.8 }),
  bindRed: new THREE.MeshPhysicalMaterial({ color: 0x2b7bff, roughness: 0.3, clearcoat: 0.8 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x2a2d38, roughness: 0.5 }),
  phone: new THREE.MeshPhysicalMaterial({ color: 0x1c1d22, roughness: 0.3, metalness: 0.7, clearcoat: 1 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x9aa3ae, roughness: 0.35, metalness: 0.9 }),
};
const glowSprite = (color, size, opacity = 1, map = T.dot) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.scale.set(size, size, 1); return s; };
function mesh(geo, mat, x = 0, y = 0, z = 0, parent = scene, cast = true, recv = true) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = recv; parent.add(m); return m; }
const UNIT = new THREE.BoxGeometry(1, 1, 1);

// a toy environment for the plastic sheen: a blue-purple dome + a few warm and coloured light panels (PMREM, once)
{
  const es = new THREE.Scene(), pm = new THREE.PMREMGenerator(renderer);
  es.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide,
    vertexShader: "varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader: "varying vec3 vD; void main(){ float y = vD.y; vec3 c = mix(vec3(0.10,0.06,0.20), vec3(0.08,0.12,0.42), smoothstep(-0.2,0.8,y)); c = mix(c, vec3(0.22,0.22,0.30), smoothstep(0.0,-0.6,y)); gl_FragColor = vec4(c,1.0); }" })));
  [[12, 9, -20, 0xffc890, 3.5], [-18, 7, -6, 0xff5a8a, 2.2], [6, 14, 18, 0x9fc0ff, 2.6], [-8, 3, 22, 0x6affc8, 1.6]].forEach(([x, y, z, col, k]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(8, 5, 0.5), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(k) })); m.position.set(x, y, z); m.lookAt(0, 0, 0); es.add(m); });
  scene.environment = pm.fromScene(es, 0.04).texture; scene.environmentIntensity = 0.55; pm.dispose();
}

/* ================= sky: gradient dome (blue → purple), square stars, a blocky moon ================= */
const MOON_DIR = v3(-0.42, 0.36, -0.83).normalize();
{
  const sky = new THREE.Mesh(new THREE.SphereGeometry(7000, 48, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { uMoon: { value: MOON_DIR } },
    vertexShader: "varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader: `uniform vec3 uMoon; varying vec3 vD;
      void main(){ float y = clamp(vD.y, -0.2, 1.0); vec3 top = vec3(0.006,0.010,0.065), mid = vec3(0.030,0.022,0.150), hor = vec3(0.165,0.050,0.230);
        vec3 col = mix(hor, mid, smoothstep(0.0, 0.22, y)); col = mix(col, top, smoothstep(0.22, 0.75, y));
        float m = max(dot(normalize(vD), uMoon), 0.0);
        col += vec3(0.10,0.12,0.30) * pow(m, 30.0) * 0.7 + vec3(0.04,0.03,0.10) * pow(m, 5.0);
        gl_FragColor = vec4(col, 1.0); }`,
  }));
  sky.renderOrder = -10; scene.add(sky); sky.frustumCulled = false;
  // square stars (no sprite map: points are squares), a few coloured
  const r = rng(77), N = 2200, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const a = r() * Math.PI * 2, y = 0.04 + Math.pow(r(), 0.8) * 0.96, rr = Math.sqrt(1 - y * y), R = 6500;
    pos.set([Math.cos(a) * rr * R, y * R, Math.sin(a) * rr * R], i * 3);
    const b = 0.45 + Math.pow(r(), 3) * 1.8, tint = r(); col.set(tint > 0.93 ? [b * 1.2, b * 0.6, b * 0.9] : tint > 0.86 ? [b * 0.6, b * 0.9, b * 1.3] : tint > 0.8 ? [b * 1.2, b * 1.0, b * 0.5] : [b, b, b * 1.05], i * 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const stars = new THREE.Points(g, new THREE.PointsMaterial({ size: 3, sizeAttenuation: false, vertexColors: true, depthWrite: false, fog: false }));
  stars.renderOrder = -9; stars.frustumCulled = false; scene.add(stars);
  const moon = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.15, 1.9), fog: false }));
  moon.scale.setScalar(240); moon.position.copy(MOON_DIR).multiplyScalar(6000); moon.rotation.set(0.5, 0.7, 0.2); scene.add(moon);
  const halo = glowSprite(0x9a8cff, 1500, 0.28, T.soft); halo.position.copy(MOON_DIR).multiplyScalar(5900); scene.add(halo);
}

/* ================= lights (from behind the camera: no black cut-outs) ================= */
const hemi = new THREE.HemisphereLight(0x8a90ff, 0x4a3a7a, 1.35); scene.add(hemi);
const LIGHT_DIR = v3(-0.45, 0.5, 0.74).normalize();
const moonL = new THREE.DirectionalLight(0xc8d0ff, 1.35);
moonL.castShadow = true; moonL.shadow.mapSize.set(2048, 2048); moonL.shadow.bias = -0.0006; moonL.shadow.normalBias = 0.04; moonL.shadow.radius = 4;
scene.add(moonL, moonL.target);
function setMoonShadow(center, size) {
  moonL.position.copy(center).addScaledVector(LIGHT_DIR, 120); moonL.target.position.copy(center);
  Object.assign(moonL.shadow.camera, { left: -size, right: size, top: size, bottom: -size, near: 1, far: 300 }); moonL.shadow.camera.updateProjectionMatrix();
}
const SPOTS = [0, 1, 2, 3].map(() => { const L = new THREE.SpotLight(0xffe2c0, 0, 70, 0.62, 0.6, 1.6); scene.add(L, L.target); return L; });
const camLight = new THREE.PointLight(0xb8c4ff, 0, 16, 1.6); scene.add(camLight);
const warmPts = [0, 1, 2].map(() => { const L = new THREE.PointLight(0xffa24e, 0, 30, 2); scene.add(L); return L; });

/* ================= meshes: the near block terrain + the voxel far mountains ================= */
// terrace builder: cells with flat tops (tilted with base(s) on the near grid) + vertical risers where neighbours differ
function terrace({ nx, ns, x0, s0, cs, off, baseY, dBaseY, topCol, sideCol, studs }) {
  const pos = [], nor = [], col = [], uv = [], idx = [];
  const quad = (a, b, cc, d, n, C, uvs) => {
    const i = pos.length / 3;
    [a, b, cc, d].forEach((v, k) => { pos.push(v[0], v[1], v[2]); nor.push(n[0], n[1], n[2]); col.push(C[0], C[1], C[2]); uv.push(uvs ? uvs[k][0] : 0.02, uvs ? uvs[k][1] : 0.02); });
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = cc[0] - a[0], vy = cc[1] - a[1], vz = cc[2] - a[2];
    const cx = uy * vz - uz * vy, cy = uz * vx - ux * vz, cz = ux * vy - uy * vx;
    if (cx * n[0] + cy * n[1] + cz * n[2] >= 0) idx.push(i, i + 1, i + 2, i, i + 2, i + 3); else idx.push(i, i + 2, i + 1, i, i + 3, i + 2);
  };
  const SU = 0.5;   // stud pitch (m)
  for (let j = 0; j < ns; j++) for (let i = 0; i < nx; i++) {
    const xa = x0 + i * cs, xb = xa + cs, sa = s0 + j * cs, sb = sa + cs, o = off(i, j);
    const ya = baseY(sa) + o, yb = baseY(sb) + o, na = v3(0, 1, dBaseY(sa)).normalize(), C = topCol(i, j, o);
    const uvs = studs ? [[xa / SU, sa / SU], [xb / SU, sa / SU], [xb / SU, sb / SU], [xa / SU, sb / SU]] : null;
    quad([xa, ya, -sa], [xb, ya, -sa], [xb, yb, -sb], [xa, yb, -sb], [na.x, na.y, na.z], C, uvs);
    if (i + 1 < nx) { const o2 = off(i + 1, j); if (o2 !== o) { const lo = Math.min(o, o2), hi = Math.max(o, o2), nxs = o > o2 ? 1 : -1, S = sideCol(i, j, hi);
      quad([xb, baseY(sa) + lo, -sa], [xb, baseY(sb) + lo, -sb], [xb, baseY(sb) + hi, -sb], [xb, baseY(sa) + hi, -sa], [nxs, 0, 0], S); } }
    if (j + 1 < ns) { const o2 = off(i, j + 1); if (o2 !== o) { const lo = Math.min(o, o2), hi = Math.max(o, o2), nzs = o > o2 ? -1 : 1, S = sideCol(i, j, hi), y0 = baseY(sb);
      quad([xa, y0 + lo, -sb], [xb, y0 + lo, -sb], [xb, y0 + hi, -sb], [xa, y0 + hi, -sb], [0, 0, nzs], S); } }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  return g;
}
{
  const SN = col3(0xf2f5ff), OFFP = col3(0xdfe6ff), SIDE = col3(0xb4c2f4);
  const g = terrace({ nx: NX, ns: NS, x0: X0, s0: S0, cs: CS, off: (i, j) => OFF[j * NX + i], baseY: base, dBaseY: dBase, studs: true,
    topCol: (i, j, o) => { const x = X0 + (i + 0.5) * CS, pist = Math.abs(x) < 14.6, k = ((i + j) & 1 ? 1.0 : 0.965) * (0.985 + 0.03 * hsh(i, j)), C = pist ? SN : OFFP; return [C.r * k, C.g * k, C.b * k]; },
    sideCol: (i, j) => { const k = 0.94 + 0.06 * hsh(i * 3, j); return [SIDE.r * k, SIDE.g * k, SIDE.b * k]; } });
  mesh(g, M.terrain, 0, 0, 0, scene, false, true);
  // the far voxel peaks: 37.5 m cells, 25 m steps, coloured by height (snow tops, purple rock, teal forest), hazed with distance
  const FN = 240, FCS = 37.5, FX0 = -4500, FS0 = -3000, FQ = 25, FOFF = new Float32Array(FN * FN);
  for (let j = 0; j < FN; j++) for (let i = 0; i < FN; i++) { const x = FX0 + (i + 0.5) * FCS, s = FS0 + (j + 0.5) * FCS; FOFF[j * FN + i] = Math.round(Ft(x, -s) / FQ) * FQ; }
  const snowC = [0.80, 0.84, 1.0], rock = [0.36, 0.30, 0.62], forC = [0.10, 0.34, 0.36], haze = [0.20, 0.13, 0.40];
  const farCol = (i, j, h, side) => {
    const x = FX0 + (i + 0.5) * FCS, z = -(FS0 + (j + 0.5) * FCS), d = Math.hypot(x, z + 60), fade = smooth(600, 4200, d), alt = smooth(-260, 160, h);
    const forest = fbm(x * 0.01, z * 0.01) > -0.05 && h < 40;
    let C = forest ? forC.map((v, k) => lerp(v, snowC[k], 0.2 + 0.45 * alt)) : snowC.map((v, k) => lerp(rock[k], v, 0.5 + 0.5 * alt));
    C = C.map((v, k) => lerp(v, haze[k] * 2.2, fade * 0.7) * (side ? 0.62 : 1) * (0.96 + 0.08 * hsh(i, j)));
    return C;
  };
  const fg = terrace({ nx: FN, ns: FN, x0: FX0, s0: FS0, cs: FCS, off: (i, j) => FOFF[j * FN + i], baseY: () => 0, dBaseY: () => 0, studs: false,
    topCol: (i, j, o) => farCol(i, j, o, false), sideCol: (i, j, hi) => farCol(i, j, hi, true) });
  mesh(fg, M.far, 0, 0, 0, scene, false, false);
}

/* ================= the village + the valley lights (square points) ================= */
{
  const r = rng(91), pts = [], cl = [];
  const towns = [[-160, -2250, 110], [220, -2450, 130], [-40, -2700, 150], [460, -2900, 90], [-480, -2650, 80], [90, -2050, 70]];
  for (const [tx, tz, rad] of towns) for (let i = 0; i < 230; i++) { const a = r() * 6.28, d = Math.pow(r(), 0.6) * rad, x = tx + Math.cos(a) * d, z = tz + Math.sin(a) * d * 0.7; pts.push(x, Ft(x, z) + 14, z); const w = r(); cl.push(...(w > 0.9 ? [1.8, 0.4, 0.6] : w > 0.8 ? [0.4, 1.4, 0.7] : w > 0.72 ? [0.5, 0.8, 1.8] : [2.2, 1.45, 0.7])); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
  scene.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 12, sizeAttenuation: true, vertexColors: true, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })));
}

/* ================= ALL the little lights: glowing CUBES, one instanced mesh, twinkled per frame ================= */
const BULB = { pos: [], size: [], col: [], ph: [], sp: [], amp: [] };
const LC = [[1.0, 0.8, 0.45], [1.0, 0.22, 0.2], [0.25, 0.7, 1.0], [1.0, 0.8, 0.15], [0.35, 1.0, 0.45], [1.0, 0.4, 0.9]];
function addBulb(p, size, col, ph, sp = 2.6, amp = 0.45) { BULB.pos.push(p.x, p.y, p.z); BULB.size.push(size); BULB.col.push(col); BULB.ph.push(ph); BULB.sp.push(sp); BULB.amp.push(amp); }
let bulbs = null;
function buildBulbs() {
  const n = BULB.size.length, inst = new THREE.InstancedMesh(UNIT, new THREE.MeshBasicMaterial({ color: 0xffffff }), n), m4 = new THREE.Matrix4();
  for (let i = 0; i < n; i++) { const s = BULB.size[i]; m4.makeScale(s, s, s).setPosition(BULB.pos[i * 3], BULB.pos[i * 3 + 1], BULB.pos[i * 3 + 2]); inst.setMatrixAt(i, m4); }
  inst.setColorAt(0, new THREE.Color()); inst.frustumCulled = false; scene.add(inst); bulbs = inst;
}
function tickBulbs(t, gain = 1) {
  const a = bulbs.instanceColor.array, n = BULB.size.length;
  for (let i = 0; i < n; i++) { const col = BULB.col[i], k = gain * 2.8 * (1 - BULB.amp[i] + BULB.amp[i] * (0.5 + 0.5 * Math.sin(t * BULB.sp[i] + BULB.ph[i]))); a[i * 3] = col[0] * k; a[i * 3 + 1] = col[1] * k; a[i * 3 + 2] = col[2] * k; }
  bulbs.instanceColor.needsUpdate = true;
}

/* ================= voxel pines (instanced; 3 variants, each ONE merged vertex-coloured geometry) ================= */
const TRUNK = 0x7a4a26, SNOWB = 0xf4f7ff, GREENS = [[0x2fae4a, 0x27983f], [0x1f8a3a, 0x29a046], [0x34b856, 0x23903d]];
function pineGeo(v, n, wide) {
  const parts = [], tiers = [], [g1, g2] = GREENS[v];
  parts.push(boxG(0.1, 0.32, 0.1, 0, 0.11, 0, TRUNK));
  const span = 0.76, th = span / n;
  for (let k = 0; k < n; k++) {
    const u = k / (n - 1), w = lerp(wide, 0.15, u), y0 = 0.14 + k * th, ry = k % 2 ? Math.PI / 4 : 0;
    parts.push(boxG(w, th * 1.04, w, 0, y0 + th / 2, 0, k % 2 ? g2 : g1, ry));
    parts.push(boxG(w * 0.8, 0.03, w * 0.8, 0, y0 + th + 0.012, 0, SNOWB, ry));             // the snow slab on the tier
    parts.push(boxG(w * 0.16, 0.05, w * 0.16, w * 0.38 * Math.cos(ry + 0.3), y0 + th - 0.005, w * 0.38 * Math.sin(ry + 0.3), SNOWB, ry));   // a snow lump
    tiers.push({ y: y0, w, ry });
  }
  parts.push(boxG(0.1, 0.08, 0.1, 0, 0.14 + span + 0.04, 0, SNOWB));
  return { geo: mergeGeometries(parts), tiers };
}
const PINES = [pineGeo(0, 5, 0.62), pineGeo(1, 4, 0.56), pineGeo(2, 5, 0.68)];
const trees = [];   // {x, s, h, v, rot, lit}
const CHALETS = [[29, 6, -0.4], [-27, 72, 0.3], [-31, 152, 0.2], [-27, 232, 0.25], [-30, 330, 0.2]];
const XT = { x: -11, s: 42 }; XT.y = Ht(XT.x, XT.s);
const CT = { x: XC, s: SC + TREE_D, R: 3.6 }; CT.y = Ht(CT.x, CT.s);
// v5: the BEAR ("medo"): left of his line, just in front of the crash pine's lowest tier (never on the lens path, never in front
// of the pine at the hit)
const BEAR = { x: XC - 2.3, s: SC - 1.0 + TREE_SH }; BEAR.y = Ht(BEAR.x, BEAR.s);
const bearClear = (x, s, rad) => { if (Math.hypot(x - BEAR.x, s - BEAR.s) < rad + 1.6) return false;
  // keep every sight line from his straight approach (x = XC, the last 36 m) to the bear free of trees: a thin wedge left of his line
  const e = BEAR.s - s; if (e > 0 && e < 36) { const edge = BEAR.x + (XC - BEAR.x) * e / 36 - 0.8; if (x + rad > edge && x - rad < XC) return false; }
  return true; };
const JUMP = { s: distAt(JT), x: runX(JT), s0: distAt(JA), yaw: 0 };
const clearOK = (x, s, rad) => {
  const px = pathXatS(s); if (px != null && s > 30 && Math.abs(x - px) < rad + 1.6) return false;
  if (Math.hypot(x - CT.x, s - CT.s) < CT.R + rad + 0.6) return false;
  if (!bearClear(x, s, rad)) return false;
  if (Math.hypot(x - DP.x, s - DP.s) < 3 + rad || Math.hypot(x - XC - 0.6, s - SC + 1.2) < 2.4 + rad) return false;   // the phone + the tumble
  return true;
};
{
  const r = rng(4242);
  const place = (x0, x1, s0, s1, step, dens) => {
    for (let s = s0; s < s1; s += step) for (let x = x0; x < x1; x += step) {
      const x2 = x + (r() - 0.5) * step * 0.9, s2 = s + (r() - 0.5) * step * 0.9, ax = Math.abs(x2), d = dens(x2, s2);
      if (r() > d) continue;
      if (ax < 16.8) continue;                                    // the piste
      if (Math.hypot(x2 - XT.x, s2 - XT.s) < 8) continue;          // the Christmas tree
      const h = 7 + r() * 9 * (ax < 40 ? 1 : 0.8), v = Math.floor(r() * 3), rad = PINES[v].tiers[0].w * 0.6 * h * 0.9;
      if (!clearOK(x2, s2, rad)) continue;
      if (CHALETS.some(([cx, cs]) => Math.hypot(x2 - cx, s2 - cs) < 10)) continue;
      trees.push({ x: x2, s: s2, h, v, rot: r() * 6.28, lit: ax < 34 && !(x2 > 18 && s2 > 70) && r() < 0.42, seed: r(), rf: 0.9 });
    }
  };
  place(-185, 185, -60, 700, 7.5, (x) => { const ax = Math.abs(x); return ax < 60 ? 0.62 : ax < 110 ? 0.3 : 0.16; });
  place(17, 50, 60, SC + 30, 3.4, () => 0.68);                     // the dense forest he heads into
  // the rush: slim pines lining both sides of his line through the forest, CLOSE (near misses: 0.3 m from his line)
  { const s0 = distAt(c.cross - 0.2);   // v6: from the piste edge (he curves into the trees as the call is swiped off)
    for (let s = s0; s < SC - 3; s += 2.6 + r() * 1.6) for (const sd of [-1, 1]) {
      if (r() < 0.2) continue;
      const px = pathXatS(s); if (px == null) continue;
      const h = 6 + r() * 5, v = Math.floor(r() * 3), rf = 0.4 + r() * 0.12, rad = PINES[v].tiers[0].w * 0.71 * h * rf, x = px + sd * (rad + 0.45 + r() * 1.4), s2 = s + (sd > 0 ? 1.3 : 0);
      if (Math.hypot(x - DP.x, s2 - DP.s) < 4 + rad || Math.hypot(x - (XC + 0.6), s2 - (SC - 1.2)) < 2.5 + rad || Math.hypot(x - CT.x, s2 - CT.s) < CT.R + rad || !bearClear(x, s2, rad)) continue;
      if (Math.abs(s2 - JUMP.s) < 5 && Math.abs(x - JUMP.x) < rad + 1.8) continue;   // the kicker + the block stay visible
      for (let i = trees.length - 1; i >= 0; i--) if (Math.hypot(trees[i].x - x, trees[i].s - s2) < 2.2) trees.splice(i, 1);
      trees.push({ x, s: s2, h, v, rot: r() * 6.28, lit: false, seed: r(), rf });
    } }
  place(-42, -17, 0, 380, 4.2, () => 0.45);
}
{
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sv = new THREE.Vector3(), pv = new THREE.Vector3(), up = v3(0, 1, 0), tint = new THREE.Color();
  for (let v = 0; v < 3; v++) {
    const list = trees.filter((tr) => tr.v === v); if (!list.length) continue;
    const a = new THREE.InstancedMesh(PINES[v].geo, M.plastic, list.length);
    list.forEach((tr, i) => { q.setFromAxisAngle(up, tr.rot); sv.set(tr.h * tr.rf, tr.h, tr.h * tr.rf); pv.set(tr.x, Ht(tr.x, tr.s) - 0.1, -tr.s); m4.compose(pv, q, sv); a.setMatrixAt(i, m4); const k = 0.9 + 0.14 * tr.seed; a.setColorAt(i, tint.setRGB(k, k, k)); });
    a.castShadow = true; a.receiveShadow = true; a.frustumCulled = false; scene.add(a);
  }
  // cube lights on the lit pines: along each tier's lower square edge
  const r = rng(808);
  trees.filter((tr) => tr.lit).forEach((tr) => {
    const P = PINES[tr.v], y0 = Ht(tr.x, tr.s) - 0.1, mono = tr.seed < 0.4;
    P.tiers.forEach((ti, k) => { if (k > 3) return; const half = ti.w * 0.5 * tr.h * tr.rf * 1.02, n = 3, ang = tr.rot + ti.ry;
      for (let e = 0; e < 4; e++) for (let j = 0; j < n; j++) {
        const u = (j + 0.5) / n * 2 - 1, lx = e < 2 ? u * half : (e === 2 ? half : -half), lz = e < 2 ? (e === 0 ? half : -half) : u * half;
        const ca = Math.cos(-ang), sa = Math.sin(-ang);
        addBulb(v3(tr.x + lx * ca - lz * sa, y0 + ti.y * tr.h + 0.05, -tr.s + lx * sa + lz * ca), 0.13, mono ? LC[0] : LC[(j + e + k) % LC.length], r() * 6.28, 2 + r() * 2.5, 0.5);
      } });
  });
}

/* ================= the floodlight masts, the light pools, the fences, the arch ================= */
const MASTS = [];
{
  for (let k = 0; k < 18; k++) { MASTS.push({ x: 16.9, s: 12 + 44 * k }); MASTS.push({ x: -16.9, s: 34 + 44 * k }); }
  for (let i = MASTS.length - 1; i >= 0; i--) { const m = MASTS[i], px = pathXatS(m.s); if (px != null && Math.abs(m.x - px) < 6) MASTS.splice(i, 1); else if (m.x > 0 && m.s > 70 && m.s < SC + 40) MASTS.splice(i, 1); }
  MASTS.sort((a, b) => a.s - b.s);
  const r = rng(303), POLE = 0xc9cfe0, HEAD = 0x30343f, STRIPE = 0xff4b3a;
  MASTS.forEach((m) => {
    const y = Ht(m.x, m.s), G = new THREE.Object3D(); G.position.set(m.x, y, -m.s); G.updateMatrixWorld(true);
    const dir = -Math.sign(m.x), parts = [], glow = [];
    parts.push(boxG(0.9, 0.5, 0.9, 0, 0.25, 0, 0x8a90a8));                       // the foot block
    parts.push(boxG(0.36, 13, 0.36, 0, 6.5, 0, POLE));
    for (let k = 0; k < 4; k++) parts.push(boxG(0.4, 0.5, 0.4, 0, 1.4 + k * 2.6, 0, STRIPE));   // red/white bands
    parts.push(boxG(0.3, 0.3, 2.4, 0, 12.6, 0, POLE));
    [-0.8, 0, 0.8].forEach((dx) => {
      const hz = dx;
      parts.push(boxG(0.7, 0.5, 0.5, dir * 0.1, 13.05, hz, HEAD));
      glow.push(boxG(0.05, 0.34, 0.38, dir * 0.47, 13.0, hz, 0xfff0d8));
      const gs = glowSprite(0xffc890, 2.2, 0.75); gs.position.set(m.x + dir * 0.6, y + 13.0, -m.s + dx); scene.add(gs);
    });
    parts.forEach((p) => PLASTIC.push(p.applyMatrix4(G.matrixWorld))); glow.forEach((p) => GLOW.push(p.applyMatrix4(G.matrixWorld)));
    // a cube light-chain climbing the pole (4 faces, stepping up)
    for (let j = 0; j < 40; j++) { const u = j / 40, f = j % 4, ox = f === 0 ? 0.24 : f === 2 ? -0.24 : 0, oz = f === 1 ? 0.24 : f === 3 ? -0.24 : 0; addBulb(v3(m.x + ox, y + 0.9 + u * 10.8, -m.s + oz), 0.12, LC[j % LC.length], r() * 6.28, 3, 0.55); }
    // the pool on the snow (cheap: additive decal; the 4 nearest masts also get a real spotlight)
    const pg = new THREE.PlaneGeometry(30, 34, 12, 12); pg.rotateX(-Math.PI / 2);
    const pp = pg.attributes.position, cx = m.x + dir * 9; for (let k = 0; k < pp.count; k++) pp.setY(k, base(m.s - pp.getZ(k)) + 0.06);
    const pm = new THREE.Mesh(pg, new THREE.MeshBasicMaterial({ map: T.pool, transparent: true, opacity: 0.1, depthWrite: false, blending: THREE.AdditiveBlending }));
    pm.position.set(cx, 0, -m.s); pm.renderOrder = 2; scene.add(pm);
    m.cx = cx; m.y = y;
  });
  // fences: orange block posts + two orange block rails, cube fairy lights on the top rail
  const fence = (x, s0, s1) => {
    if (!(s1 > s0 + 4)) return;
    const n = Math.max(1, Math.round((s1 - s0) / 3)), st = (s1 - s0) / n, r2 = rng(Math.round(x * 10 + s0));
    for (let i = 0; i <= n; i++) { const s = s0 + i * st; PLASTIC.push(boxG(0.18, 1.45, 0.18, x, Ht(x, s) + 0.6, -s, 0xff6a1a)); }
    for (let i = 0; i < n; i++) {
      const sa = s0 + i * st, sb = sa + st, ya = Ht(x, sa), yb = Ht(x, sb), ang = Math.atan2(yb - ya, sb - sa), L = Math.hypot(st, yb - ya);
      [0.55, 1.15].forEach((hh, k) => PLASTIC.push(boxG(0.1, 0.12, L, x, (ya + yb) / 2 + hh, -(sa + sb) / 2, k ? 0xff6a1a : 0xffffff, 0, ang)));
      for (let j = 0; j < 4; j++) { const u = (j + 0.5) / 4, s = lerp(sa, sb, u); addBulb(v3(x, lerp(ya, yb, u) + 1.29, -s), 0.1, LC[(i + j) % 2 ? 0 : 3], r2() * 6.28, 2.2, 0.35); }
    }
  };
  fence(-14.8, -4, 420); fence(14.8, -4, 66); fence(14.8, SC + 60, SC + 170);
  // the garland arch over the piste: block pillars + an arc of green cubes, cube lights, cube ornaments (text-free)
  {
    const s = 60, y0 = Ht(0, s), r3 = rng(96);   // v3: s 60 (the veer passes s 96 near the right pillar)
    [-13.5, 13.5].forEach((x) => { for (let k = 0; k < 9; k++) PLASTIC.push(boxG(0.9, 0.9, 0.9, x, Ht(x, s) + 0.45 + k * 0.9, -s, k % 2 ? 0x23903d : 0x2fae4a)); });
    for (let i = 0; i <= 44; i++) { const u = i / 44, x = lerp(-13.5, 13.5, u), y = y0 + 8.1 + 2.4 * Math.sin(Math.PI * u);
      PLASTIC.push(boxG(0.85, 0.85, 0.85, x, y, -s, i % 2 ? 0x23903d : 0x2fae4a));
      addBulb(v3(x, y - 0.55, -s + 0.45), 0.14, LC[i % LC.length], r3() * 6.28, 3, 0.55);
      if (i % 6 === 3) SHINY.push(boxG(0.42, 0.42, 0.42, x, y - 1.1, -s, [0xe8322c, 0xffc21a, 0x2f7bff][(i / 6 | 0) % 3], 0.7)); }
  }
}

/* ================= the big blocky Christmas tree by the piste ================= */
let xtStar, xtGlow;
{
  const G = new THREE.Object3D(); G.position.set(XT.x, XT.y - 0.05, -XT.s); G.updateMatrixWorld(true);
  const parts = [], shiny = [], r = rng(515), OC = [0xe8322c, 0xffc21a, 0x2f7bff, 0xff4fa8, 0xffffff, 0x9b4dff];
  parts.push(boxG(1.3, 1.6, 1.3, 0, 0.8, 0, TRUNK));
  const NT = 9;
  for (let k = 0; k < NT; k++) {
    const u = k / (NT - 1), w = lerp(9.2, 1.4, u), y0 = 1.2 + k * 1.45, ry = k % 2 ? Math.PI / 4 : 0, th = 1.5;
    parts.push(boxG(w, th, w, 0, y0 + th / 2, 0, k % 2 ? 0x23983f : 0x2fae4a, ry));
    parts.push(boxG(w * 0.84, 0.16, w * 0.84, 0, y0 + th + 0.08, 0, SNOWB, ry));
    // cube ornaments on the 4 faces, cube lights along the bottom edge
    const ca = Math.cos(ry), sa = Math.sin(ry);
    for (let e = 0; e < 4; e++) {
      const nOrn = Math.max(1, Math.round(w / 2.4)), nL = Math.max(2, Math.round(w / 0.75));
      for (let j = 0; j < nOrn; j++) { const uu = (j + 0.5) / nOrn * 2 - 1, lx = e < 2 ? uu * w * 0.42 : (e === 2 ? 1 : -1) * (w / 2 + 0.12), lz = e < 2 ? (e === 0 ? 1 : -1) * (w / 2 + 0.12) : uu * w * 0.42, sz = 0.36 + 0.14 * r();
        shiny.push(boxG(sz, sz, sz, lx * ca + lz * sa, y0 + 0.45 + 0.4 * r(), -lx * sa + lz * ca, OC[(k * 4 + e + j) % OC.length], ry + 0.3 * r())); }
      for (let j = 0; j < nL; j++) { const uu = (j + 0.5) / nL * 2 - 1, lx = e < 2 ? uu * w / 2 : (e === 2 ? 1 : -1) * (w / 2 + 0.08), lz = e < 2 ? (e === 0 ? 1 : -1) * (w / 2 + 0.08) : uu * w / 2;
        addBulb(v3(XT.x + lx * ca + lz * sa, G.position.y + y0 + 0.08, -XT.s - lx * sa + lz * ca), 0.17, LC[(j + k) % LC.length], r() * 6.28, 2.8, 0.5); }
    }
  }
  // gifts at its foot (block boxes + ribbons)
  [[3.6, 3.0, 1.1, 0xe8322c, 0xffc21a], [-3.4, 3.3, 0.9, 0x2f7bff, 0xffffff], [0.6, 4.2, 0.8, 0x2fbf7a, 0xe8322c], [4.4, 0.6, 0.7, 0xffc21a, 0xe8322c], [-4.6, 1.2, 0.75, 0x9b4dff, 0xffc21a]].forEach(([gx, gz, sz, c1, c2]) => {
    parts.push(boxG(sz, sz, sz, gx, sz / 2, gz, c1, gx)); shiny.push(boxG(sz + 0.02, sz + 0.02, 0.14, gx, sz / 2, gz, c2, gx)); shiny.push(boxG(0.14, sz + 0.02, sz + 0.02, gx, sz / 2, gz, c2, gx));
    shiny.push(boxG(0.24, 0.18, 0.24, gx, sz + 0.09, gz, c2, gx + 0.785)); });
  parts.forEach((p) => PLASTIC.push(p.applyMatrix4(G.matrixWorld))); shiny.forEach((p) => SHINY.push(p.applyMatrix4(G.matrixWorld)));
  // the block star: a flat extruded 5-point star (no bevel) + a cube core
  const shape = new THREE.Shape(); for (let i = 0; i < 10; i++) { const an = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 0.45 : 1.05; const px = Math.cos(an) * rr, py = -Math.sin(an) * rr; i ? shape.lineTo(px, py) : shape.moveTo(px, py); }
  const sg = new THREE.ExtrudeGeometry(shape, { depth: 0.4, bevelEnabled: false }); sg.translate(0, 0, -0.2);
  const topY = G.position.y + 1.2 + NT * 1.45 + 0.9;
  xtStar = mesh(sg, new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.5, 0.8) }), XT.x, topY, -XT.s, scene, false, false);
  xtGlow = glowSprite(0xffcf70, 7, 0.7); xtGlow.position.set(XT.x, topY, -XT.s + 0.4); scene.add(xtGlow);
}

/* ================= block chalets (wood walls, a stepped red block roof with snow, lit windows, a cube wreath) ================= */
{
  CHALETS.forEach(([x, s, ry], ci) => {
    const y = Ht(x, s), G = new THREE.Object3D(); G.position.set(x, y - 0.1, -s); G.rotation.y = ry + (x > 0 ? -Math.PI / 2 : Math.PI / 2); G.updateMatrixWorld(true);
    const parts = [], glow = [], shiny = [], WOOD = ci % 2 ? 0xb8723a : 0xc98544, ROOF = ci % 3 === 1 ? 0x2f6fd6 : 0xd4382a;
    parts.push(boxG(9.6, 3, 7.6, 0, -1.4, 0, 0x8b8fa8));                 // the foundation (goes into the block steps)
    parts.push(boxG(9, 4.6, 7, 0, 2.3, 0, WOOD));
    for (let k = 0; k < 5; k++) parts.push(boxG(9.06, 0.12, 7.06, 0, 0.5 + k * 0.92, 0, 0x8e5226));   // log lines
    // the stepped roof (ridge along z): 5 layers, snow on each step
    for (let k = 0; k < 5; k++) { const w = 10.4 - k * 2.0, yy = 4.6 + k * 0.75; parts.push(boxG(w, 0.75, 8.2, 0, yy + 0.375, 0, ROOF)); parts.push(boxG(w + 0.02, 0.2, 8.3, 0, yy + 0.8, 0, SNOWB)); }
    parts.push(boxG(0.8, 1.6, 0.8, 2.2, 7.6, -1.5, 0x8b8fa8));          // the chimney
    // lit windows (front = +z), a door, a cube wreath
    [[-2.8, 2.3], [2.8, 2.3], [0, 5.8]].forEach(([wx, wy]) => { const wm = mesh(new THREE.BoxGeometry(1.5, 1.4, 0.16), M.win, 0, 0, 0, scene, false, false);
      wm.position.copy(v3(wx, wy, 3.52).applyMatrix4(G.matrixWorld)); wm.rotation.y = G.rotation.y;
      parts.push(boxG(1.8, 0.2, 0.3, wx, wy - 0.8, 3.55, SNOWB)); });
    parts.push(boxG(1.4, 2.4, 0.2, 0, 1.2, 3.55, 0x5a2c14));
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; parts.push(boxG(0.2, 0.2, 0.16, Math.cos(a) * 0.36, 1.85 + Math.sin(a) * 0.36, 3.72, 0x1f8a3a)); }
    shiny.push(boxG(0.18, 0.18, 0.12, 0, 1.49, 3.8, 0xe8322c));
    parts.forEach((p) => PLASTIC.push(p.applyMatrix4(G.matrixWorld))); shiny.forEach((p) => SHINY.push(p.applyMatrix4(G.matrixWorld)));
    // eave lights along the stepped roof edge (front)
    for (let k = 0; k < 5; k++) { const w = 10.4 - k * 2.0, yy = 4.6 + k * 0.75; for (let j = 0; j < 4; j++) for (const sd of [-1, 1]) {
      const p = v3(sd * (w / 2 - 0.15 - j * 0.24), yy + 0.05, 4.18).applyMatrix4(G.matrixWorld); addBulb(p, 0.13, ci % 2 ? LC[0] : LC[(k + j) % LC.length], k * 1.3 + j + ci, 2.4, 0.4); } }
    const lp = v3(0, 2.5, 5.5).applyMatrix4(G.matrixWorld); CHALETS[ci].lp = () => lp;
  });
}

/* ================= the jump: a block wedge (the kicker) + the snow block he flies over ================= */
let REPJUMP = null;
{
  const yawAt = (tt) => -Math.atan2(runX(tt + 0.02) - runX(tt - 0.02), distAt(tt + 0.02) - distAt(tt - 0.02));
  JUMP.yaw = yawAt(JT);
  const place = (g, tt, s) => { const x = runX(tt), y = rideY(tt); g.rotateY(yawAt(tt)); g.translate(x, y, -s); PLASTIC.push(g); };
  // the wedge: from the ground (camera side, +z) up to RH at its far end; the skis ride exactly on it (rideY + jumpY)
  { const sa = distAt(JA - JR), sb = distAt(JA), L = sb - sa, g = new THREE.BoxGeometry(2.6, 1, L), p = g.attributes.position;
    const sl = -dBase((sa + sb) / 2);   // follow the slope under it (the ground drops ~1 m over the wedge)
    for (let i = 0; i < p.count; i++) { const z = p.getZ(i), y = p.getY(i); p.setY(i, (y < 0 ? -0.5 : lerp(0.0, RH, (L / 2 - z) / L) - 0.03) + sl * z); }
    g.computeVertexNormals(); paint(g, 0xf4f7ff); place(g, JA - JR / 2, (sa + sb) / 2);
    const lip = boxG(2.7, 0.14, 0.3, 0, RH - 0.12, 0, 0xff4b3a); place(lip, JA - 0.008, sb - 0.15);
    [-1, 1].forEach((sd) => { const st = boxG(0.3, RH * 0.7, L * 0.5, sd * 1.45, RH * 0.3 - sl * L * 0.25, -L * 0.25, 0xff6a1a); place(st, JA - JR / 2, (sa + sb) / 2); }); }
  // the snow block under the apex, a smaller one on top
  place(boxG(1.7, 0.85, 1.5, 0, 0.32, 0, 0x7cc4ff), JT, JUMP.s); place(boxG(1.76, 0.22, 1.56, 0, 0.85, 0, 0xffffff), JT, JUMP.s);
  place(boxG(0.7, 0.45, 0.7, 0.3, 1.18, 0.1, 0xffffff), JT, JUMP.s);
  // v4: the same wedge + block on the replay line (straight, x = REP_X, on the flat piste: y = Ht)
  // (its own mesh, shown ONLY in the replay: the replay line crosses the run's first stretch)
  { const RJ = []; const placeR = (g, s) => { g.translate(REP_X, Ht(REP_X, s), -s); RJ.push(g); };
    const sa = repS(JA2 - JR), sb = repS(JA2), L = sb - sa, g = new THREE.BoxGeometry(2.6, 1, L), p = g.attributes.position;
    const sl = -dBase((sa + sb) / 2);
    for (let i = 0; i < p.count; i++) { const z = p.getZ(i), y = p.getY(i); p.setY(i, (y < 0 ? -0.5 : lerp(0.0, RH, (L / 2 - z) / L) - 0.03) + sl * z); }
    g.computeVertexNormals(); paint(g, 0xf4f7ff); placeR(g, (sa + sb) / 2);
    placeR(boxG(2.7, 0.14, 0.3, 0, RH - 0.12, 0, 0xff4b3a), sb - 0.15);
    [-1, 1].forEach((sd) => placeR(boxG(0.3, RH * 0.7, L * 0.5, sd * 1.45, RH * 0.3 - sl * L * 0.25, -L * 0.25, 0xff6a1a), (sa + sb) / 2));
    const sT = repS(JT2);
    placeR(boxG(1.7, 0.85, 1.5, 0, 0.32, 0, 0x7cc4ff), sT); placeR(boxG(1.76, 0.22, 1.56, 0, 0.85, 0, 0xffffff), sT);
    placeR(boxG(0.7, 0.45, 0.7, 0.3, 1.18, 0.1, 0xffffff), sT);
    REPJUMP = new THREE.Mesh(mergeGeometries(RJ), M.plastic); REPJUMP.castShadow = true; REPJUMP.receiveShadow = true; REPJUMP.frustumCulled = false; scene.add(REPJUMP); }
}

/* ================= the crash pine: a VOXEL pine of 0.5 m cubes; its lowest tier is where the lens goes in ================= */
{
  const r = rng(9090), cells = [], VS = 0.5, ground = CT.y;
  const tiers = 7, layersPer = 4, rad = (k, l) => CT.R * (1 - k / 7.6) * (1 - 0.42 * l / (layersPer - 1));
  const occ = new Set(), key = (i, l, j) => `${i},${l},${j}`;
  for (let k = 0; k < tiers; k++) for (let l = 0; l < layersPer; l++) {
    const L = k * layersPer + l, R = rad(k, l), n = Math.ceil(R / VS);
    for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) if (Math.hypot(i * VS, j * VS) <= R + 0.05 * (r() - 0.5)) { occ.add(key(i, L, j)); cells.push([i, L, j]); }
  }
  const Ltop = tiers * layersPer;
  for (let l = 0; l < 3; l++) { occ.add(key(0, Ltop + l, 0)); cells.push([0, Ltop + l, 0]); }
  const inst = new THREE.InstancedMesh(UNIT, M.cube, cells.length + 30), m4 = new THREE.Matrix4(), C = new THREE.Color();
  const GR = [0x2fae4a, 0x27983f, 0x1f8a3a, 0x36bb55].map(col3), SNC = col3(SNOWB);
  cells.forEach(([i, L, j], n) => {
    const x = CT.x + i * VS, y = ground + 0.5 + L * VS, z = -CT.s + j * VS, top = !occ.has(key(i, L + 1, j));
    const sz = 0.47 + 0.02 * r(); m4.makeScale(sz, top ? 0.47 : sz, sz).setPosition(x, y, z); inst.setMatrixAt(n, m4);
    const snowy = top && ((L % layersPer) === layersPer - 1 || L >= Ltop || r() < 0.22);
    inst.setColorAt(n, snowy ? SNC : C.copy(GR[(i * 7 + j * 3 + L) & 3]).multiplyScalar(0.92 + 0.12 * r()));
  });
  // the trunk: a column of brown cubes
  for (let k = 0; k < 30; k++) { m4.makeScale(0.6, 0.5, 0.6).setPosition(CT.x, ground + 0.25 + k * 0.5, -CT.s); inst.setMatrixAt(cells.length + k, m4); inst.setColorAt(cells.length + k, col3(TRUNK)); }
  inst.castShadow = true; inst.receiveShadow = true; inst.frustumCulled = false; scene.add(inst);
}

/* ================= v5: the blocky BEAR (the meme's "medo"): toy boxes, brown body, a lighter muzzle + belly, block ears, black
   block eyes + nose; a head that turns to the camera, a paw wave on "medo je tamo", a surprised hop at the hit ================= */
const BR = { root: new THREE.Group(), head: new THREE.Group(), armL: new THREE.Group(), armR: new THREE.Group(), body: null };
{
  const BRN = 0x8b5a2b, DRK = 0x6b4423, LGT = 0xd9a86c, BLK = 0x141414, K = 1.2;
  const part = (list, parent) => { const m = new THREE.Mesh(mergeGeometries(list), M.plastic); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
  BR.root.position.set(BEAR.x, BEAR.y - 0.02, -BEAR.s); BR.root.scale.setScalar(K); scene.add(BR.root);
  part([boxG(0.38, 0.72, 0.44, -0.25, 0.36, 0, DRK), boxG(0.38, 0.72, 0.44, 0.25, 0.36, 0, DRK),
        boxG(0.4, 0.1, 0.5, -0.25, 0.05, 0.03, 0x4a2e16), boxG(0.4, 0.1, 0.5, 0.25, 0.05, 0.03, 0x4a2e16)], BR.root);
  const body = new THREE.Group(); body.position.y = 0.7; BR.root.add(body); BR.body = body;
  part([boxG(1.04, 1.02, 0.74, 0, 0.51, 0, BRN), boxG(0.62, 0.6, 0.06, 0, 0.45, 0.39, LGT)], body);
  [[BR.armL, -1], [BR.armR, 1]].forEach(([g, sd]) => { g.position.set(sd * 0.66, 0.92, 0); body.add(g);
    part([boxG(0.3, 0.74, 0.36, 0, -0.33, 0, BRN), boxG(0.32, 0.18, 0.38, 0, -0.66, 0.01, DRK)], g); });
  BR.head.position.set(0, 1.04, 0.02); body.add(BR.head);
  part([boxG(0.82, 0.7, 0.72, 0, 0.35, 0, BRN),
        boxG(0.44, 0.3, 0.22, 0, 0.2, 0.44, LGT), boxG(0.18, 0.11, 0.08, 0, 0.32, 0.56, BLK),
        boxG(0.11, 0.13, 0.05, -0.19, 0.47, 0.37, BLK), boxG(0.11, 0.13, 0.05, 0.19, 0.47, 0.37, BLK),
        boxG(0.04, 0.04, 0.02, -0.17, 0.51, 0.4, 0xffffff), boxG(0.04, 0.04, 0.02, 0.21, 0.51, 0.4, 0xffffff),
        boxG(0.26, 0.26, 0.14, -0.31, 0.76, -0.02, BRN), boxG(0.26, 0.26, 0.14, 0.31, 0.76, -0.02, BRN),
        boxG(0.13, 0.13, 0.03, -0.31, 0.75, 0.065, LGT), boxG(0.13, 0.13, 0.03, 0.31, 0.75, 0.065, LGT)], BR.head);
}
function poseBear(t) {
  const cam = camera.position, gx = BEAR.x, gz = -BEAR.s;
  const toCam = Math.atan2(cam.x - gx, cam.z - gz);                         // the yaw that faces the camera
  const baseYaw = 0.55;                                                       // the body half-turned toward his line
  BR.root.rotation.y = baseYaw;
  // the head: looking off into the woods, then it turns to the camera (and keeps tracking it) on "…ne u basamake"
  const look = smooth(c.m_straight + 0.35, c.m_straight + 0.8, t);
  const want = clamp(((toCam - baseYaw + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI, -1.2, 1.2);
  BR.head.rotation.set(-0.08 * look + 0.04 * Math.sin(t * 2.1), lerp(-1.0 + 0.12 * Math.sin(t * 1.3), want, look), 0.1 * look * Math.sin(t * 3));
  // breathing; the wave on "medo je tamo"; the surprised hop + both arms up at the hit
  BR.body.scale.y = 1 + 0.015 * Math.sin(t * 2.4);
  const wave = smooth(c.m_straight + 1.0, c.m_straight + 1.3, t) * (1 - smooth(c.crash - 0.12, c.crash, t));
  const hop = t > c.crash - 0.06 && t < c.crash + 0.6 ? Math.sin(Math.PI * (t - c.crash + 0.06) / 0.66) : 0, up = smooth(c.crash - 0.1, c.crash + 0.05, t) * (1 - smooth(c.crash + 0.9, c.crash + 1.3, t));
  BR.armR.rotation.set(0, 0, lerp(0.08, 2.55, Math.max(wave, up)) + 0.4 * wave * Math.sin(t * 13));
  BR.armL.rotation.set(0, 0, -lerp(0.08, 2.4, up) - 0.06 * Math.sin(t * 2.4));
  BR.root.position.y = BEAR.y - 0.02 + 0.6 * hop;
}

/* ================= merge the static blocks ================= */
function addMerged(list, mat, cast = true) { if (!list.length) return; const m = new THREE.Mesh(mergeGeometries(list), mat); m.castShadow = cast; m.receiveShadow = true; m.frustumCulled = false; scene.add(m); }

/* ================= the camera rig's skis: chunky blocks, a square up-turned tip, block bindings (NO hands) ================= */
const RIG = new THREE.Group(); scene.add(RIG);
const SKIS = new THREE.Group(); RIG.add(SKIS);
{
  [-1, 1].forEach((sd) => {
    const S = new THREE.Group(); S.position.set(sd * 0.16, 0, -0.38); SKIS.add(S);
    mesh(new THREE.BoxGeometry(0.12, 0.04, 1.6), M.ski, 0, 0, -0.35, S, false, true);
    mesh(new THREE.BoxGeometry(0.124, 0.012, 1.6), M.skiBase, 0, -0.024, -0.35, S, false, true);
    mesh(new THREE.BoxGeometry(0.04, 0.008, 1.3), M.skiStripe, 0, 0.024, -0.4, S, false, true);
    // the tip: a block tilted up + a square cap
    const tip = mesh(new THREE.BoxGeometry(0.12, 0.04, 0.26), M.ski, 0, 0.055, -1.25, S, false, true); tip.rotation.x = 0.55;
    mesh(new THREE.BoxGeometry(0.12, 0.05, 0.08), M.skiStripe, 0, 0.12, -1.36, S, false, true).rotation.x = 0.55;
    // the binding: a plate, a toe block, a heel block
    mesh(new THREE.BoxGeometry(0.1, 0.03, 0.44), M.dark, 0, 0.035, 0.2, S, false, true);
    mesh(new THREE.BoxGeometry(0.1, 0.08, 0.12), M.binding, 0, 0.08, 0.0, S, false, true);
    mesh(new THREE.BoxGeometry(0.07, 0.04, 0.06), M.bindRed, 0, 0.135, -0.01, S, false, true);
    mesh(new THREE.BoxGeometry(0.1, 0.09, 0.12), M.binding, 0, 0.085, 0.38, S, false, true);
  });
}

/* ================= falling snow CUBES, glints, the crash burst (snow + needle cubes), the replay spray ================= */
function cubeLayer(n, mat, cast = false) { const m = new THREE.InstancedMesh(UNIT, mat, n); m.frustumCulled = false; m.castShadow = cast; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); return m; }
function pointsLayer(n, size, color, opacity, additive = false, map = null) {
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  const p = new THREE.Points(g, new THREE.PointsMaterial({ size, color, map, transparent: true, opacity, depthWrite: false, sizeAttenuation: true, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending }));
  p.frustumCulled = false; scene.add(p); return p;
}
const tmpM = new THREE.Matrix4(), tmpQ = new THREE.Quaternion(), tmpE = new THREE.Euler(), tmpV = new THREE.Vector3(), tmpS = new THREE.Vector3();
function setCube(m, i, x, y, z, s, rx = 0, ry = 0, rz = 0) { tmpE.set(rx, ry, rz); tmpQ.setFromEuler(tmpE); tmpV.set(x, y, z); tmpS.set(s, s, s); tmpM.compose(tmpV, tmpQ, tmpS); m.setMatrixAt(i, tmpM); }
const HIDE = new THREE.Matrix4().makeScale(0, 0, 0);
const flakeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.92, 0.95, 1.05) });
const FLAKE = { n: 3200, base: [] }; { const r = rng(61); for (let i = 0; i < FLAKE.n; i++) FLAKE.base.push([r() * 50, r() * 26, r() * 70, 0.4 + r() * 0.8, r() * 6.28, 0.05 + r() * 0.05]); }
const flakes = cubeLayer(FLAKE.n, flakeMat);
const flakesNear = cubeLayer(420, flakeMat);
const GL = { n: 2200, base: [] }; { const r = rng(71); for (let i = 0; i < GL.n; i++) GL.base.push([r() * 60, r() * 60, r() * 6.28, 1 + r() * 3]); }
const glints = pointsLayer(GL.n, 0.07, 0xffffff, 1, true);
const BURST = { n: 900, base: [] }; { const r = rng(81); for (let i = 0; i < BURST.n; i++) BURST.base.push([(r() - 0.5) * 3.2, 0.2 + r() * 2.6, r() * 1.2, (r() - 0.5) * 5, 0.5 + r() * 3.5, 1.5 + r() * 6, r(), 0.05 + Math.pow(r(), 2) * 0.2, r() * 6, r() * 6]); }
const burst = cubeLayer(BURST.n, M.cube);
{ const r = rng(82), C = new THREE.Color(); for (let i = 0; i < BURST.n; i++) burst.setColorAt(i, r() < 0.3 ? C.set([0x2fae4a, 0x1f8a3a, 0x36bb55][i % 3]) : C.setRGB(0.95, 0.97, 1)); }
const powder = pointsLayer(160, 1.2, 0xe8eefa, 0.32, false, T.soft);
const SPRAY = { n: 800, base: [] }; { const r = rng(91); for (let i = 0; i < SPRAY.n; i++) SPRAY.base.push([r(), (r() - 0.5) * 1.2, r(), r(), r(), r(), 0.03 + r() * 0.07]); }
const spray = cubeLayer(SPRAY.n, flakeMat);
const sprayBig = pointsLayer(140, 0.7, 0xeef3fc, 0.4, false, T.soft);

/* ================= the phone lying in the snow (by the crash pine), in a crater of snow voxels ================= */
const DROP = new THREE.Group(); scene.add(DROP);
let screenCv, screenG, screenTex, frozenCv, phoneGlow, phoneG;
const PH_REST = { x: 0, y: 0.004, z: 0, rx: 0.02, ry: -0.23, rz: 0.03 };   // v9: the settled pose (= frame 0) the landing ends on exactly
{
  const y = Ht(DP.x, DP.s), gz = base(DP.s - 0.5) - base(DP.s + 0.5);
  DROP.position.set(DP.x, y + 0.02, -DP.s); DROP.quaternion.setFromUnitVectors(v3(0, 1, 0), v3(0, 1, -gz).normalize());
  // the snow patch: columns of 4.5 cm voxels, the impact crater + rim, clumps; the edge sinks under the block terrain
  const VS = 0.045, NV = 48, PHR = -0.23, r = rng(5);
  const cols = new THREE.InstancedMesh(UNIT, M.cube, NV * NV), m4 = new THREE.Matrix4(), C = new THREE.Color();
  for (let a = 0; a < NV; a++) for (let b = 0; b < NV; b++) {
    const x = (a - NV / 2 + 0.5) * VS, z = (b - NV / 2 + 0.5) * VS, d = Math.hypot(x * 1.5, z * 0.8), e = Math.hypot(x, z);
    const lx = x * Math.cos(PHR) - z * Math.sin(PHR), lz = x * Math.sin(PHR) + z * Math.cos(PHR), under = Math.abs(lx) < 0.05 && Math.abs(lz) < 0.085;
    let h = 0.03 * Math.exp(-Math.pow((d - 0.17) / 0.07, 2)) + 0.03 * Math.max(0, fbm(x * 5, z * 5, 3)) + 0.012 * Math.max(0, fbm(x * 20, z * 20, 2)) - 0.08 * smooth(0.7, 1.05, e);
    if (under) h = -0.004; h = Math.round(h / 0.012) * 0.012;
    m4.makeScale(VS * 0.97, h + 0.14, VS * 0.97).setPosition(x, (h - 0.14) / 2, z); cols.setMatrixAt(a * NV + b, m4);
    const k = ((a + b) & 1 ? 1 : 0.95) * (0.95 + 0.05 * r()); cols.setColorAt(a * NV + b, C.setRGB(0.93 * k, 0.95 * k, 1.0 * k));
  }
  cols.castShadow = true; cols.receiveShadow = true; DROP.add(cols);
  // the phone: face up, sunk in the crater
  const PH = new THREE.Group(); PH.position.set(0, 0.004, 0); PH.rotation.set(0.02, PHR, 0.03); DROP.add(PH); phoneG = PH;
  mesh(new RoundedBoxGeometry(0.0716, 0.0082, 0.147, 4, 0.006), M.phone, 0, 0, 0, PH, true, true);
  mesh(new THREE.BoxGeometry(0.0722, 0.0045, 0.1475), M.steel, 0, 0, 0, PH, false, false);
  screenCv = document.createElement("canvas"); screenCv.width = 512; screenCv.height = 1052; screenG = screenCv.getContext("2d");
  frozenCv = document.createElement("canvas"); frozenCv.width = 512; frozenCv.height = 1052;
  screenTex = new THREE.CanvasTexture(screenCv); screenTex.colorSpace = THREE.SRGBColorSpace; screenTex.anisotropy = 8;
  const scr = mesh(new THREE.PlaneGeometry(0.0675, 0.1428), new THREE.MeshBasicMaterial({ map: screenTex, color: new THREE.Color(1.25, 1.25, 1.25) }), 0, 0.0042, 0, PH, false, false);
  scr.rotation.x = -Math.PI / 2;
  mesh(new THREE.PlaneGeometry(0.0675, 0.1428), new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: 0.05, metalness: 0, clearcoat: 1, transparent: true, opacity: 0.18 }), 0, 0.0044, 0, PH, false, false).rotation.x = -Math.PI / 2;
  phoneGlow = new THREE.PointLight(0x9fc0ff, 0, 0.6, 2); phoneGlow.position.set(0, 0.05, 0); PH.add(phoneGlow);
  // the snapped block branch (a brown bar + green cubes), needle cubes and snow crumbs around
  const bits = new THREE.InstancedMesh(UNIT, M.cube, 160), q = new THREE.Quaternion(), e = new THREE.Euler(); let n = 0;
  const BR = new THREE.Matrix4().compose(v3(-0.14, 0.03, -0.18), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.9, 0.04)), v3(1, 1, 1));
  m4.makeScale(0.5, 0.024, 0.024).premultiply(BR); bits.setMatrixAt(n, m4); bits.setColorAt(n++, col3(TRUNK));
  for (let i = 0; i < 40; i++) { const u = i / 40, s = 0.024 + r() * 0.022; e.set(0, r() * 0.6, 0); q.setFromEuler(e); m4.compose(v3(-0.24 + u * 0.46, 0.012 + r() * 0.016, (r() - 0.5) * 0.08), q, v3(s, s, s)).premultiply(BR); bits.setMatrixAt(n, m4); bits.setColorAt(n++, col3(GREENS[i % 3][i % 2])); }
  for (let i = 0; i < 60; i++) { const a = r() * 6.28, d = 0.12 + r() * 0.42, s = 0.008 + r() * 0.012; e.set(r(), r() * 6, r()); q.setFromEuler(e); m4.compose(v3(Math.cos(a) * d, 0.03 + 0.01 * r(), Math.sin(a) * d * 1.3), q, v3(s, s, s)); bits.setMatrixAt(n, m4); bits.setColorAt(n++, col3(GREENS[i % 3][0])); }
  for (; n < 160; n++) { const a = r() * 6.28, d = 0.07 + r() * 0.36, s = 0.008 + r() * 0.014; e.set(r(), r() * 6, r()); q.setFromEuler(e); m4.compose(v3(Math.cos(a) * d * 1.4, 0.035, Math.sin(a) * d), q, v3(s, s, s)); bits.setMatrixAt(n, m4); bits.setColorAt(n, C.setRGB(0.95, 0.97, 1)); }
  bits.castShadow = true; bits.receiveShadow = true; DROP.add(bits);
}
const dropKey = new THREE.SpotLight(0xffc488, 0, 30, 0.35, 0.6, 1.5); scene.add(dropKey, dropKey.target);
const DFL = { n: 220, base: [] }; { const r = rng(919); for (let i = 0; i < DFL.n; i++) DFL.base.push([r() - 0.5, r(), r() - 0.5, 0.05 + r() * 0.05, r() * 6, 0.004 + r() * 0.004]); }
const dropFlakes = cubeLayer(DFL.n, flakeMat);
/* v9: the landing. PUFF = the snow cubes kicked up where the phone hits (DROP-local, born at pHit / pHit2, they fall back and melt
   into the snow by still + 0.5, so the settled shot is the frame-0 shot again); LSNOW = the snow thrown over the lens at the slam
   (camera space, just in front of the lens) */
const PUFF = { n: 90, base: [] }; { const r = rng(4242); for (let i = 0; i < PUFF.n; i++) { const a = r() * 6.283, sp = 0.12 + 0.3 * r(); PUFF.base.push([Math.cos(a) * sp, 0.25 + 0.55 * r(), Math.sin(a) * sp, 0.003 + 0.006 * r() * r(), r() * 6, r() * 6, i < 65 ? 0 : 1, (r() - 0.5) * 0.05, (r() - 0.5) * 0.08]); } }
const puff = cubeLayer(PUFF.n, M.cube, true);
{ const C = new THREE.Color(); for (let i = 0; i < PUFF.n; i++) puff.setColorAt(i, C.setRGB(0.93, 0.95, 1)); }
const puffDust = pointsLayer(40, 0.022, 0xeef3fc, 0.0, false, T.soft);
const LSN = { n: 90, base: [] }; { const r = rng(777); for (let i = 0; i < LSN.n; i++) { const a = r() * 6.283; LSN.base.push([Math.cos(a), Math.sin(a), 0.15 + r() * 0.9, 0.006 + 0.022 * r() * r(), r() * 6, 0.035 + 0.06 * r(), r() * 0.05]); } }
const lensSnow = cubeLayer(LSN.n, flakeMat);
// v9: the phone's pose while it lands (DROP-local): falls into frame from the top of the shot (-z = up on screen), hits at pHit,
// one small bounce (pHit2), a short skid + turn, settled at c.still on PH_REST exactly
function phonePose(t) {
  const R = PH_REST;
  if (t >= c.still) return R;
  if (t < c.pHit) {   // in the air: thrown in fast, tumbling a little, face up by the hit
    const w = clamp((t - c.dropCut) / (c.pHit - c.dropCut)), q = 1 - w;
    return { x: lerp(0.09, 0.016, w), y: lerp(0.30, R.y, Math.pow(w, 1.5)), z: lerp(-0.34, -0.024, w), rx: R.rx + 0.95 * q, ry: R.ry + 0.62 + 0.25 * q, rz: R.rz - 0.55 * q };
  }
  if (t < c.pHit2) {  // the bounce: a little hop, nose tipping up, it keeps sliding and turning
    const v = (t - c.pHit) / (c.pHit2 - c.pHit), hop = Math.sin(Math.PI * v);
    return { x: lerp(0.016, 0.007, v), y: R.y + 0.026 * hop, z: lerp(-0.024, -0.010, v), rx: R.rx + 0.16 * hop, ry: R.ry + lerp(0.62, 0.3, v), rz: R.rz - 0.06 * hop };
  }
  const v = easeOut((t - c.pHit2) / (c.still - c.pHit2)), q = 1 - v, tip = Math.exp(-(t - c.pHit2) * 18) * Math.sin((t - c.pHit2) * 40);
  return { x: 0.007 * q, y: R.y + 0.0015 * tip, z: -0.010 * q, rx: R.rx + 0.03 * tip, ry: R.ry + 0.3 * q, rz: R.rz };
}

/* ================= the phone's screen: the frozen recording, the camera UI, the crack, the lonely banner ================= */
const SW = 512, SH = 1052, SK = SW / 390;
const CRACK = (() => {
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const IX = 262 * SK, IY = 560 * SK, N = 13, rays = [];
  for (let i = 0; i < N; i++) { const a0 = (i / N) * Math.PI * 2 + (hash(i * 3.1) - 0.5) * 0.4, pts = [[IX, IY]]; let x = IX, y = IY, a = a0; const len = (260 + 700 * hash(i * 5.3)) * SK;
    for (let s = 0; s < 18; s++) { const st = len / 18; a += (hash(i * 31 + s) - 0.5) * 0.35; x += Math.cos(a) * st; y += Math.sin(a) * st; pts.push([x, y]); if (x < -10 || x > SW + 10 || y < -10 || y > SH + 10) break; } rays.push(pts); }
  return { IX, IY, N, rays, hash };
})();
function drawScreen(bannerY, crackP = 1) {
  const g = screenG; g.drawImage(frozenCv, 0, 0);
  g.fillStyle = "rgba(0,0,0,.55)"; g.fillRect(0, 0, SW, 104 * SK);
  const stopAt = Math.floor(c.crash - c.recStart); g.fillStyle = "#fff"; g.font = `600 ${22 * SK}px Inter, sans-serif`; g.textAlign = "center"; g.fillText(`00:00:${String(stopAt).padStart(2, "0")}`, SW / 2, 82 * SK);
  g.fillStyle = "rgba(0,0,0,.6)"; g.fillRect(0, SH - 190 * SK, SW, 190 * SK);
  g.font = `600 ${13 * SK}px Inter, sans-serif`; [["USPORENO", -110], ["VIDEO", -28], ["FOTO", 40], ["PORTRET", 108]].forEach(([s, dx], i) => { g.fillStyle = i === 1 ? "#FFD60A" : "rgba(255,255,255,.75)"; g.fillText(s, SW / 2 + dx * SK, SH - 150 * SK); });
  g.strokeStyle = "#fff"; g.lineWidth = 5 * SK; g.beginPath(); g.arc(SW / 2, SH - 84 * SK, 33 * SK, 0, 7); g.stroke(); g.fillStyle = "#FF3B30"; g.beginPath(); g.arc(SW / 2, SH - 84 * SK, 26 * SK, 0, 7); g.fill();
  if (bannerY > -200) {   // the lonely banner
    const L = Z.cards[Z.cards.length - 1], x0 = 8 * SK, y0 = (52 + bannerY) * SK, w = SW - 16 * SK, h = 100 * SK;
    g.fillStyle = "#F0F2F5"; g.beginPath(); g.roundRect(x0, y0, w, h, 22 * SK); g.fill();
    const gr = g.createLinearGradient(0, y0, 0, y0 + 56 * SK); gr.addColorStop(0, "#FF7A52"); gr.addColorStop(1, "#F0502E"); g.fillStyle = gr; g.beginPath(); g.roundRect(x0 + 12 * SK, y0 + 22 * SK, 56 * SK, 56 * SK, 12 * SK); g.fill();
    g.fillStyle = "#fff"; g.beginPath(); g.ellipse(x0 + 40 * SK, y0 + 49 * SK, 15 * SK, 12 * SK, 0, 0, 7); g.fill();
    g.textAlign = "left"; g.fillStyle = "#14181C"; g.font = `700 ${24 * SK}px Inter, sans-serif`; g.fillText(L.who, x0 + 80 * SK, y0 + 44 * SK);
    g.font = `500 ${23 * SK}px Inter, sans-serif`; g.fillStyle = "rgba(20,24,28,.88)"; g.fillText(L.text, x0 + 80 * SK, y0 + 74 * SK);
    g.textAlign = "right"; g.font = `${16 * SK}px Inter, sans-serif`; g.fillStyle = "rgba(20,24,28,.6)"; g.fillText("sada", x0 + w - 16 * SK, y0 + 40 * SK);
  }
  // the crack (on top of everything); v9: crackP 0..1 = it spreads from the impact point (the landing), 1 = the full web
  if (crackP <= 0) { screenTex.needsUpdate = true; return; }
  const { IX, IY, N, hash } = CRACK;
  const rays = crackP >= 1 ? CRACK.rays : CRACK.rays.map((pts, i) => { const L = (pts.length - 1) * clamp(crackP * (1.15 - 0.3 * hash(i * 4.4))), k = Math.floor(L), f = L - k, out = pts.slice(0, k + 1);
    if (k + 1 < pts.length && f > 0) out.push([lerp(pts[k][0], pts[k + 1][0], f), lerp(pts[k][1], pts[k + 1][1], f)]); return out; });
  for (let i = 0; i < N; i++) { const a = rays[i], b = rays[(i + 1) % N]; if (hash(i * 7.7) > 0.45 && a[2] && b[2]) { g.fillStyle = `rgba(255,255,255,${0.06 + 0.1 * hash(i)})`; g.beginPath(); g.moveTo(IX, IY); g.lineTo(a[2][0], a[2][1]); g.lineTo(b[2][0], b[2][1]); g.fill(); } }
  const path = new Path2D();
  rays.forEach((pts) => { path.moveTo(pts[0][0], pts[0][1]); pts.forEach((p) => path.lineTo(p[0], p[1])); });
  [1, 2, 4].forEach((k, ri) => { if (crackP < [0.25, 0.45, 0.75][ri]) return; for (let i = 0; i <= N; i++) { const pr = rays[i % N], p = pr[Math.min(k, pr.length - 1)]; const x = p[0] + (hash(i + ri * 9) - 0.5) * 8, y = p[1] + (hash(i * 2 + ri) - 0.5) * 8; i ? path.lineTo(x, y) : path.moveTo(x, y); } });
  rays.forEach((pts, i) => pts.forEach((p, s) => { if (s < 2 || hash(i * 13 + s) < 0.7) return; const a = Math.atan2(p[1] - IY, p[0] - IX) + (hash(i + s * 3) > 0.5 ? 0.9 : -0.9), L = (30 + 70 * hash(i * s)) * SK; path.moveTo(p[0], p[1]); path.lineTo(p[0] + Math.cos(a) * L * 0.5 + 6, p[1] + Math.sin(a) * L * 0.5); path.lineTo(p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L); }));
  g.save(); g.translate(1.5, 2); g.strokeStyle = "rgba(0,0,0,.55)"; g.lineWidth = 3.2; g.stroke(path); g.restore();
  g.strokeStyle = "rgba(255,255,255,.9)"; g.lineWidth = 1.7; g.stroke(path);
  for (let i = 0; i < Math.round(26 * Math.min(1, crackP * 3)); i++) { const a = hash(i * 2.2) * 6.283, rr = (4 + 26 * hash(i * 3.6)) * SK; g.fillStyle = "rgba(255,255,255,.75)"; g.beginPath(); g.moveTo(IX + Math.cos(a) * rr, IY + Math.sin(a) * rr); g.lineTo(IX + Math.cos(a) * rr + (hash(i) * 10 - 5) * SK, IY + Math.sin(a) * rr + (hash(i + 1) * 10 - 5) * SK); g.lineTo(IX + Math.cos(a) * rr + (hash(i + 2) * 10 - 5) * SK, IY + Math.sin(a) * rr + (hash(i + 3) * 10 - 5) * SK); g.fill(); }
  g.fillStyle = "rgba(255,255,255,.9)"; g.beginPath(); g.arc(IX, IY, 11, 0, 7); g.fill();
  screenTex.needsUpdate = true;
}
let screenKey = null;

addMerged(PLASTIC, M.plastic); addMerged(SHINY, M.shiny); addMerged(GLOW, M.glow, false);

/* ================= post: render (MSAA) → DOF (when needed) → bloom → output → grade (game-cam fisheye, white-out, grain) ================= */
const rt = new THREE.WebGLRenderTarget(W * PR, H * PR, { type: THREE.HalfFloatType, samples: 4 });
const composer = new EffectComposer(renderer, rt);
composer.setPixelRatio(PR); composer.setSize(W, H);
composer.addPass(new RenderPass(scene, camera));
const bokeh = new BokehPass(scene, camera, { focus: 2.0, aperture: 0.003, maxblur: 0.012 }); composer.addPass(bokeh);
const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.55, 0.45, 0.9); composer.addPass(bloom);
composer.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uVig: { value: 0.26 }, uGrain: { value: 0.022 }, uLens: { value: 0 }, uWhite: { value: 0 }, uFlash: { value: 0 }, uSat: { value: 1.25 }, uRw: { value: 0 }, uRgb: { value: 0 }, uBlur: { value: new THREE.Vector2(0, 0) }, uSpin: { value: 0 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uVig, uGrain, uLens, uWhite, uFlash, uSat, uRw, uRgb, uSpin; uniform vec2 uBlur; varying vec2 vUv;
    float h1(float x){ return fract(sin(x * 91.345 + 17.13) * 43758.5453); }
    void main(){ vec2 d = vUv - 0.5; vec2 q = d * vec2(1.0, 1.78); float r2 = dot(q, q);
      vec2 uv = 0.5 + d * (1.0 - uLens * 0.12 * r2) / (1.0 - uLens * 0.12 * 0.32);
      vec2 ca = d * uLens * 0.003;
      // v6 CRISP TAPE REWIND (uRw 0..1, 4 frames): a fine line jitter + scanlines + a small RGB split; uRgb = ONE clean RGB-split
      // flash on the first rewind frame (no tear band, no noise bars, no washed colour: those read as mud in v4/v5)
      if (uRw > 0.0) {
        uv.x += uRw * (h1(floor(vUv.y * 90.0) + uTime * 7.0) - 0.5) * 0.007;
        ca += vec2(0.004 * uRw + 0.028 * uRgb, 0.0);
      }
      vec3 col;
      // v9: motion blur of the thrown phone (uBlur = one frame's smear in uv, uSpin = one frame's roll): 13 taps along the motion
      if (abs(uSpin) + abs(uBlur.x) + abs(uBlur.y) > 0.0005) {
        col = vec3(0.0);
        for (int k = 0; k < 13; k++) {
          float f = float(k) / 12.0 - 0.5; vec2 p = (uv - 0.5) * vec2(1.0, 1.778); float a = uSpin * f;
          p = vec2(p.x * cos(a) - p.y * sin(a), p.x * sin(a) + p.y * cos(a)); vec2 q2 = 0.5 + p / vec2(1.0, 1.778) + uBlur * f;
          q2 = 1.0 - abs(mod(q2, 2.0) - 1.0);
          col += vec3(texture2D(tDiffuse, q2 + ca).r, texture2D(tDiffuse, q2).g, texture2D(tDiffuse, q2 - ca).b);
        }
        col /= 13.0;
      } else col = vec3(texture2D(tDiffuse, uv + ca).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - ca).b);
      col = mix(col, col * col * (3.0 - 2.0 * col), 0.14);
      float l = dot(col, vec3(0.299, 0.587, 0.114)); col = mix(vec3(l), col, uSat);
      col = col * vec3(0.99, 1.0, 1.03) + vec3(0.006, 0.006, 0.02);
      float v = smoothstep(0.95, 0.25, length(d * vec2(1.0, 0.72))); col *= mix(1.0 - uVig, 1.0, v);
      col = mix(col, vec3(0.886, 0.918, 0.973), uWhite);
      col += uFlash;
      if (uRw > 0.0) {
        col *= 1.0 - 0.16 * uRw * step(0.5, fract(vUv.y * 480.0));
        col += uRgb * 0.16;
      }
      float n = fract(sin(dot(vUv * vec2(1080.0, 1920.0) + uTime * 91.7, vec2(12.9898, 78.233))) * 43758.5453); col += (n - 0.5) * uGrain;
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0); }`,
});
composer.addPass(grade);

/* ================= shots ================= */
// the POV pose on the run (no shake): position on the ground, heading, speed
function runPose(t) {
  const s = distAt(t), x = runX(t), dt = 1 / 30, v = Math.max(0.5, (distAt(t + dt) - distAt(t - dt)) / (2 * dt));
  const dx = (runX(t + dt) - runX(t - dt)) / (2 * dt);
  return { s, x, v, yaw: -Math.atan2(dx, v) };
}
// the phone in the snow (the drop shot): u = the settle after the white-out, push = the slow push-in, off = the lift-off
function dropShot(t, u, push, off) {
  const lp = v3(0.05 - 0.012 * u, lerp(0.42, 0.36, u) - 0.035 * push + 0.1 * off, lerp(0.2, 0.17, u) - 0.015 * push + 0.04 * off);
  const lt = v3(0, 0.005, lerp(0.01, 0, u) - 0.12 * off);
  const pos = DROP.localToWorld(lp.clone()), tgt = DROP.localToWorld(lt.clone()), up = v3(0, 0, -1).applyQuaternion(DROP.quaternion);
  up.applyAxisAngle(pos.clone().sub(tgt).normalize(), 0.035 * (1 - u) + 0.01 * Math.sin(t * 0.7));
  return { mode: "drop", pos, tgt, up, fov: 50, dof: { focus: pos.distanceTo(tgt), ap: 0.03, max: 0.012 } };
}
// v4 COLD OPEN (and the loop tail): the settled drop shot with a slow push-in on a clock tw that runs from -0.35 (the last 0.35 s
// of the film, under the end card's dissolve) through 0 (frame 0) to c.rw0, so the last frame flows into frame 0
const OPEN_T0 = -0.4;
// v11: from c.zoomIn the camera DIVES into the cracked screen (accelerating): it swings straight over the screen, rolls to the
// screen's own "up" and ends with the screen filling the frame on c.rw0, where the rewind takes over from that same frozen picture
const SCR_H = 0.108;                                   // the screen height (m) visible at the end of the dive (the screen is 0.1428)
function openShot(tw) {
  const S = dropShot(tw, 1, 0.35 * (tw - OPEN_T0) / (c.rw0 - OPEN_T0), 0);
  if (tw <= c.zoomIn) return S;
  const z = Math.pow(clamp((tw - c.zoomIn) / (c.rw0 - 1 / 30 - c.zoomIn)), 2.2), d = SCR_H / (2 * Math.tan(THREE.MathUtils.degToRad(S.fov / 2)));
  // the phone's SETTLED pose (PH_REST), not phoneG's current one (that may still hold another frame's pose after a seek)
  DROP.updateMatrixWorld();
  const R = PH_REST, M4 = new THREE.Matrix4().compose(v3(R.x, R.y, R.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(R.rx, R.ry, R.rz)), v3(1, 1, 1)).premultiply(DROP.matrixWorld);
  const sc = v3(0, 0.0042, 0).applyMatrix4(M4), top = v3(0, d + 0.0042, 0).applyMatrix4(M4);
  const sUp = v3(0, 0, -1).transformDirection(M4);
  const pos = S.pos.clone().lerp(top, z), tgt = S.tgt.clone().lerp(sc, z), up = S.up.clone().lerp(sUp, z).normalize();
  return { ...S, pos, tgt, up, dof: { focus: pos.distanceTo(tgt), ap: S.dof.ap * (1 - z), max: S.dof.max * (1 - z) } };
}
// v11 CONTINUOUS TAPE REWIND (c.rw0 -> c.run0 = 10 frames): starts on the frozen frame the screen showed (the pine filling the
// frame), runs the recording backwards fast, slows down and stops 2 frames after REC 00:00, so the run plays on from there
const RW_N = Math.round((c.run0 - c.rw0) * 30), RW_END = c.run0 + 2 / 30;
const rwFrame = (t) => clamp(Math.floor((t - c.rw0) * 30 + 1e-3), 0, RW_N - 1);
const rwU = (t) => rwFrame(t) / (RW_N - 1);
const rewindT = (t) => { const u = rwU(t); return lerp(c.frozen, RW_END, u * u * (3 - 2 * u)); };   // slow off the pine, fast, slow into the start
// the screen showed the recording cropped to 390:844 → on the first rewind frame zoom the POV in to that same crop, then let go
const RW_ZOOM = 1080 / (1920 * 390 / 844) * (0.1428 / SCR_H) * (0.0675 / 0.1428) / (1080 / 1920);
function shot(t) {
  const crash = c.crash;
  // ---- 1–5: the recording, up to the white-out ----
  if (t < c.dropCut) {
    const P = runPose(Math.min(t, crash)), spd = distAt(t + 0.05) - distAt(t - 0.05);
    const v = spd * 10;
    let yaw = P.yaw, pitch = -0.46, roll = 0, camH = 1.15, pos;
    // the run: the bob + the handheld shake (grows with the speed; the forest: hard)
    const forest = smooth(c.cross, c.cross + 1.2, t), sk = 0.0035 + v * 0.00032 + forest * (0.01 + 0.014 * smooth(c.cross + 1, crash, t));
    const bob = (0.012 + v * 0.0012) * Math.sin(t * 2 * Math.PI * 1.7);
    pitch += sk * shake(t, 1) + 0.25 * bob;
    yaw += sk * 0.8 * shake(t, 5);
    // lean INTO the turns (a game camera banking with the carve)
    const P2 = runPose(Math.min(t + 0.12, crash)), turn = (P2.yaw - P.yaw) / 0.12;
    roll += sk * 1.2 * shake(t, 9) + clamp(turn * 0.1, -0.2, 0.2) * (0.5 + 0.5 * forest);   // v6: a lean, also in the drift
    // a wobble on every ting; at the swipe he looks up
    [c.ting1, c.ting2, c.ting3].forEach((tt) => { const u = t - tt; if (u > 0 && u < 1) { roll += 0.025 * Math.sin(u * 18) * Math.exp(-u * 4); pitch += 0.015 * Math.sin(u * 14) * Math.exp(-u * 4); } });
    // v5: the incoming call: a small wobble on the ring; the view stays forward (no look-down)
    { const u = t - c.call; if (u > 0 && u < 0.8) roll += 0.04 * Math.sin(u * 13) * Math.exp(-u * 3); }
    pitch += 0.1 * smooth(c.cross - 0.1, c.cross + 0.3, t) * (1 - smooth(c.cross + 0.8, c.cross + 2, t));
    // the jump: up the kicker, the air, the landing squash
    const jy = jumpY(t), land = t > JB && t < JB + 0.5 ? Math.exp(-(t - JB) * 7) * Math.sin((t - JB) * 20) : 0;
    pitch += -0.08 * Math.sin(Math.PI * clamp((t - JA) / (JB - JA))) * (t > JA && t < JB ? 1 : 0) - 0.06 * land;
    // the last moments: the pine ahead, he looks up into it
    pitch += 0.3 * smooth(crash - 0.75, crash - 0.12, t);
    if (t < crash) {
      pos = v3(P.x, rideY(t) + camH + bob + jy - 0.08 * Math.abs(land), -P.s);
      return { mode: "pov", pos, yaw, pitch, roll, fov: 80, skis: true, P, v, forest, sk, camH };
    }
    if (t >= c.flashEnd) return thrownShot(t, P.yaw, pitch);
    // v6: ONE clean impact. crash -> flashEnd (3 frames, under the white flash): a short camera KICK (knocked back + up);
    // flashEnd -> still: a short readable fall: thrown back off the pine, he drops onto his side (~75 deg roll) into the snow while
    // the snow + needle cubes fly; then a hard cut to the phone (no spin, no white-out)
    const tau = t - crash, C0 = runPose(crash), y0 = rideY(crash) + camH, p0 = pitch, yw0 = P.yaw;
    const kb = easeOut(tau / (c.flashEnd - crash));                          // the kick
    const w = clamp((tau - (c.flashEnd - crash)) / (c.still - c.flashEnd));  // the fall
    // (under the flash the lens is inside the pine's lowest tier; the fall is seen from OUTSIDE it: knocked ~2.2 m back, hidden by
    // the white, then it keeps sliding back a little while he drops onto his side)
    const back = tau < c.flashEnd - crash ? 0.4 * kb : 2.2 + 0.9 * easeOut(w), side = 0.6 * easeIO(w);
    const s = C0.s - back, x = C0.x + side;
    pos = v3(x, lerp(y0 + 0.08 * Math.sin(Math.PI * clamp(tau / 0.2)), Ht(x, s) + 0.32, w * w), -s);
    yaw = yw0 + 0.06 * kb - 0.45 * easeIO(w);   // (turns away from the bear, which stands left of his line)
    pitch = p0 + 0.14 * kb * (1 - w) - (p0 + 0.42) * easeIO(w);
    roll = 0.09 * kb * (1 - w) + 1.2 * easeIO(w) + 0.01 * shake(t, 7);
    return { mode: "pov", pos, yaw, pitch, roll, fov: 80, skis: tau < 0.1, P: C0, v: 0, forest: 1, sk: 0.02, tau };
  }
  // ---- 5b–6: the phone in the snow (v9: from the hard cut; the camera eases in while it lands and settles) ----
  if (t < c.color) {
    const u = smooth(c.dropCut, c.still + 0.3, t), push = easeIO((t - c.still - 0.7) / (c.brandIn - c.still - 0.7)), off = easeIO((t - c.brandIn) / 0.7);
    return dropShot(t, u, push, off);
  }
  // ---- 7: the blocky Christmas tree, out of focus, behind the client's phone ----
  if (t < c.s8) {
    const u = (t - c.color) / (c.s8 - c.color);
    const pos = v3(XT.x + 8.5 + 0.8 * u, XT.y + 3.4 + 0.4 * u, -XT.s + 8.5 - 0.6 * u), tgt = v3(XT.x - 0.4 * u, XT.y + 6.2, -XT.s);
    return { mode: "fest", pos, tgt, up: v3(0, 1, 0), fov: 50, dof: { focus: 0.5, ap: 0.02, max: 0.022 } };
  }
  // ---- 8: the lit piste, out of focus, behind the barber's phone ----
  if (t < c.replay) {
    const s = 14 + 2.2 * (t - c.s8), x = 3.5;
    const pos = v3(x, Ht(x, s) + 1.7, -s), tgt = v3(x - 1.5, Ht(x, s + 30) + 4, -(s + 30));
    return { mode: "blur", pos, tgt, up: v3(0, 1, 0), fov: 60, dof: { focus: 0.5, ap: 0.02, max: 0.02 } };
  }
  // ---- 9: the replay: smooth, clean, the hockey stop + the spray ----
  {
    const s = repS(t), x = -2.5, v = (repS(t + 0.05) - repS(t - 0.05)) * 10;
    const stop = easeIO((t - c.brake) / 0.55);
    const bob = (0.008 + v * 0.0008) * Math.sin(t * 2 * Math.PI * 1.5);
    // v4: the SAME jump, landed clean: up the wedge, the air over the block, a soft landing, he rides on
    const jy = jumpY2(t), land = t > JB2 && t < JB2 + 0.5 ? Math.exp(-(t - JB2) * 7) * Math.sin((t - JB2) * 20) : 0;
    const jp = -0.08 * Math.sin(Math.PI * clamp((t - JA2) / (JB2 - JA2))) * (t > JA2 && t < JB2 ? 1 : 0) - 0.04 * land;
    const pos = v3(x + 0.6 * stop, Ht(x, s) + 1.15 + bob - 0.12 * stop + jy - 0.05 * Math.abs(land), -s);
    return { mode: "pov", camH: 1.15 - 0.12 * stop, pos, yaw: -1.25 * stop, pitch: -0.44 + 0.06 * stop + jp + 0.004 * shake(t, 3), roll: 0.12 * stop + 0.003 * shake(t, 4), fov: 80, skis: true, P: { s, x, v, yaw: 0 }, v, forest: 0, sk: 0.004, replay: true, stop, jy };
  }
}

/* v9: the phone THROWN (flashEnd → slam): the recording flies off the pine on an arc (back + right, ~1.3 m up) and spins over
   backwards (sky → behind, upside down → the snow) with a roll + a yaw, so the lens lands looking straight down at c.slam; then
   slam → dropCut: the jolt into the snow (it digs in, rattles), snow over the lens. blur/spin = the motion blur for the grade pass. */
const TH = (() => {
  const C0 = runPose(c.crash), y0 = rideY(c.crash) + 1.15;
  const A = v3(C0.x + 0.1, y0 + 0.35, -(C0.s - 1.2)), B = v3(DP.x, Ht(DP.x, DP.s) + 0.2, -DP.s);
  return { A, B, yaw0: C0.yaw };
})();
function thrownPose(t, yaw0, p0) {
  const w = clamp((t - c.flashEnd) / (c.slam - c.flashEnd)), e = w * (1.15 - 0.15 * w);   // ~constant spin: the horizon + the trees sweep through until the last frames
  const pos = TH.A.clone().lerp(TH.B, w); pos.y += 1.3 * 4 * w * (1 - w) * (1 - 0.35 * w);
  const pitch = lerp(p0 + 0.25, 1.5 * Math.PI - 0.25, e), yaw = yaw0 + 1.5 * e, roll = 1.9 * e + 0.25 * Math.sin(e * 5);
  return { pos, pitch, yaw, roll };
}
function thrownShot(t, yaw0, p0) {
  const vf = 80 * Math.PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * W / H);
  if (t < c.slam) {
    const a = thrownPose(t, yaw0, p0), b = thrownPose(t - 1 / 30, yaw0, p0), dp = a.pitch - b.pitch, dy = a.yaw - b.yaw, dr = a.roll - b.roll;
    // the screen-space smear of one frame (180° shutter): pitch = vertical, yaw = horizontal (scaled by cos pitch), turned by the roll
    const bx = -dy * Math.cos(a.pitch) / hf * 0.5, by = dp / vf * 0.5, cr = Math.cos(a.roll), sr = Math.sin(a.roll);
    return { mode: "pov", pos: a.pos, yaw: a.yaw, pitch: a.pitch, roll: a.roll, fov: 80, skis: false, P: runPose(c.crash), v: 0, forest: 1, sk: 0.02, tau: t - c.crash, thrown: true, blur: [bx * cr - by * sr, bx * sr + by * cr], spin: dr * 0.5 };
  }
  // the slam: the lens digs in (down 9 cm), the image jolts and rattles, settles
  const u = t - c.slam, a = thrownPose(c.slam, yaw0, p0), jolt = Math.exp(-u * 22) * Math.sin(u * 70);
  const pos = a.pos.clone(); pos.y -= 0.09 * easeOut(u / 0.05) - 0.01 * jolt;
  return { mode: "pov", pos, yaw: a.yaw + 0.03 * jolt, pitch: a.pitch + 0.06 * jolt, roll: a.roll + 0.05 * jolt, fov: 80, skis: false, P: runPose(c.crash), v: 0, forest: 1, sk: 0.02, tau: t - c.crash, thrown: true, slam: u, blur: [0, 0.03 * Math.exp(-u * 30)], spin: 0 };
}

/* ================= one frame ================= */
const wrap = (v, size) => ((v % size) + size) % size - size / 2;
function renderAt(tIn) {
  const tReal = clamp(tIn, 0, DUR - 1 / 60);
  // v4: the cold open (and the loop tail) = the phone in the snow on its own clock tw; the rewind = the film clock backwards
  const tw = tReal < c.rw0 ? tReal : tReal >= c.loop0 ? tReal - c.filmEnd : null;
  const rwOn = tw == null && tReal < c.run0;
  const t = rwOn ? rewindT(tReal) : tReal, S = tw != null ? openShot(tw) : shot(t);
  if (rwOn) {   // v11: match the screen's crop on the first rewind frame, ease back to the full POV by the 4th
    const k = lerp(RW_ZOOM, 1, easeOut(rwFrame(tReal) / 3)), f = THREE.MathUtils.degToRad(S.fov / 2);
    S.fov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(f) / k));
  }
  // the camera
  if (S.mode === "pov") { camera.position.copy(S.pos); camera.rotation.set(S.pitch, S.yaw, S.roll, "YXZ"); camera.up.set(0, 1, 0); }
  else { camera.position.copy(S.pos); camera.up.copy(S.up); camera.lookAt(S.tgt); }
  camera.fov = S.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  const camS = -camera.position.z;
  // the skis ride on the rig (heading only), lying on the slope
  SKIS.visible = !!S.skis;
  REPJUMP.visible = !!S.replay;
  poseBear(t);
  if (S.skis) {
    RIG.position.set(S.pos.x, S.pos.y - (S.camH || 1.15), S.pos.z);
    const skiYaw = S.replay ? S.yaw : S.yaw * 0.6 + (S.P ? S.P.yaw * 0.4 : 0);
    RIG.rotation.set(0, skiYaw, 0);
    const sl = S.P ? dBase(S.P.s) : 0;
    SKIS.rotation.set(Math.atan(sl) * Math.cos(skiYaw) * 0.9, 0, (S.stop || 0) * 0.08 + (S.forest || 0) * 0.05 * Math.sin(t * 7));
    SKIS.children.forEach((sk, i) => { sk.position.z = (S.v > 1 ? 0.012 * Math.sin(t * 9 + i * 2.2) : 0); sk.position.y = 0.006 * Math.sin(t * 13 + i * 1.3) * clamp((S.v || 0) / 10); });
    // up the wedge: the tips follow the ramp, then level out in the air
    if (!S.replay && S.tau == null) SKIS.rotation.x += 0.26 * smooth(JA - JR - 0.06, JA - JR + 0.02, t) * (1 - smooth(JA - 0.02, JA + 0.2, t));
    if (S.replay) SKIS.rotation.x += 0.26 * smooth(JA2 - JR - 0.06, JA2 - JR + 0.02, t) * (1 - smooth(JA2 - 0.02, JA2 + 0.2, t));
    if (S.tau != null) { SKIS.rotation.x += S.tau * 4; SKIS.position.y = 0.07 + S.tau * 0.6; } else SKIS.position.y = 0.07;
  }
  // the lights: the moon's shadow follows the camera; the 4 nearest masts get a real spotlight
  const focusP = S.mode === "drop" ? S.tgt : S.mode === "pov" ? v3(S.pos.x, S.pos.y, S.pos.z - 18) : S.tgt.clone().lerp(S.pos, 0.6);
  setMoonShadow(focusP, S.mode === "drop" ? 1.2 : 40);
  moonL.intensity = S.mode === "drop" ? 0.5 : 1.35;
  for (let k = 0; k < 4; k++) {
    let best = null, bw = 0;
    for (let i = k; i < MASTS.length; i += 4) { const m = MASTS[i], ds = m.s - camS, w = smooth(-25, -8, ds) * smooth(110, 70, ds); if (w > bw) { bw = w; best = m; } }
    const L = SPOTS[k];
    if (best) { L.position.set(best.x, best.y + 12.8, -best.s); L.target.position.set(best.cx, best.y, -best.s - 2); L.intensity = 230 * bw * (0.3 + 0.7 * smooth(5, 16, Math.hypot(best.x - camera.position.x, -best.s - camera.position.z))); } else L.intensity = 0;   // v7: dimmed when the lens passes right by the mast (no white-out haze)
  }
  // the chalets' warm spill (the 3 nearest)
  { const near = CHALETS.map((ch, i) => [Math.abs(ch[1] - camS - 20), i]).sort((a, b) => a[0] - b[0]).slice(0, 3);
    near.forEach(([d, i], k) => { warmPts[k].position.copy(CHALETS[i].lp()); warmPts[k].intensity = 60 * smooth(160, 90, d); }); }
  camLight.position.copy(camera.position).add(v3(0, 0.6, 0)); camLight.intensity = S.mode === "pov" && !S.replay ? 9 * (S.forest || 0) * (S.thrown ? 0.06 : 1) : 0;   // v9: the thrown phone: (almost) no lamp at the lens, or the snow it falls onto blows out white
  xtGlow.material.opacity = 0.6 + 0.15 * Math.sin(t * 2.6); xtStar.rotation.y = 0.35 * Math.sin(t * 0.8);
  tickBulbs(t, 1);
  // falling snow cubes around the camera (wraps with it, tumbling), the near cubes, the glints on the snow
  {
    const cp = camera.position, fall = S.mode === "pov" ? 1 : 0.6, onF = S.mode !== "drop";
    flakes.visible = onF;
    if (onF) for (let i = 0; i < FLAKE.n; i++) {
      const b = FLAKE.base[i], x = cp.x + wrap(b[0] + 0.4 * Math.sin(t * b[3] + b[4]) + t * 0.6 - cp.x, 50), y = cp.y + wrap(b[1] - t * b[3] * 1.3 * fall - cp.y, 26), z = cp.z + wrap(b[2] - cp.z, 70);
      const dx = x - cp.x, dy = y - cp.y, dz = z - cp.z;
      if (dx * dx + dy * dy + dz * dz < 1.7) flakes.setMatrixAt(i, HIDE); else setCube(flakes, i, x, y, z, b[5], t * b[3] * 2 + b[4], t * b[3] * 1.5, b[4]);
    }
    flakes.instanceMatrix.needsUpdate = true;
    const onN = S.mode === "pov" || S.mode === "blur"; flakesNear.visible = onN;
    if (onN) for (let i = 0; i < 420; i++) {
      const b = FLAKE.base[i], x = cp.x + wrap(b[0] * 0.2 + 0.2 * Math.sin(t * b[3] * 2 + b[4]) - cp.x, 10), y = cp.y + wrap(b[1] * 0.3 - t * b[3] * 0.9 - cp.y, 6), z = cp.z + wrap(b[2] * 0.2 - cp.z, 12);
      const dx = x - cp.x, dy = y - cp.y, dz = z - cp.z;
      if (dx * dx + dy * dy + dz * dz < 1.3) flakesNear.setMatrixAt(i, HIDE); else setCube(flakesNear, i, x, y, z, b[5] * 0.55, t * 3 + b[4], t * 2, b[4]);
    }
    flakesNear.instanceMatrix.needsUpdate = true;
    const g = glints.geometry.attributes.position.array;
    for (let i = 0; i < GL.n; i++) { const b = GL.base[i], x = cp.x + wrap(b[0] - cp.x, 60), z = cp.z + wrap(b[1] - cp.z, 60), tw = Math.sin(t * b[3] + b[2] + x * 0.7); g[i * 3] = x; g[i * 3 + 1] = tw > 0.82 ? Ht(x, -z) + 0.05 : -9999; g[i * 3 + 2] = z; }
    glints.geometry.attributes.position.needsUpdate = true; glints.visible = S.mode === "pov" || S.mode === "blur";
  }
  // the hit: snow + needle cubes off the pine, the powder cloud
  {
    const tau = t - c.crash, on = tau > -0.02 && tau < 1.3 && t < c.dropCut;
    burst.visible = powder.visible = on;
    if (on) {
      const T0 = Math.max(0, tau), cx = XC, cs = SC + 0.9 + TREE_SH, gy = Ht(cx, cs), cp = camera.position;
      for (let i = 0; i < BURST.n; i++) { const b = BURST.base[i], tt = Math.max(0, T0 - b[6] * 0.12);
        const x = cx + b[0] + b[3] * tt, y = Math.max(gy + 0.05, gy + b[1] + b[4] * tt - 4.9 * tt * tt), z = -(cs + b[2]) + b[5] * tt, dx = x - cp.x, dy = y - cp.y, dz = z - cp.z;
        if (dx * dx + dy * dy + dz * dz < 0.09) burst.setMatrixAt(i, HIDE); else setCube(burst, i, x, y, z, b[7], b[8] + tt * 7, b[9] + tt * 5, tt * 6); }
      burst.instanceMatrix.needsUpdate = true;
      const p = powder.geometry.attributes.position.array;
      for (let i = 0; i < 160; i++) { const b = BURST.base[i]; p[i * 3] = cx + b[0] * (0.4 + T0 * 1.4); p[i * 3 + 1] = gy + 0.4 + b[1] * 0.7 + T0 * 0.5; p[i * 3 + 2] = -(cs + b[2]) + b[5] * 0.35 * T0; }
      powder.geometry.attributes.position.needsUpdate = true; powder.material.opacity = 0.42 * smooth(0, 0.15, T0) * (1 - smooth(0.9, 1.3, T0));
    }
  }
  // the replay: the spray of the hockey stop at the lens (snow cubes)
  {
    const on = S.replay && t > c.brake + 0.1;
    spray.visible = sprayBig.visible = !!on;
    if (on) {
      const R = new THREE.Matrix4().makeRotationY(S.yaw * 0.5), o = v3(S.pos.x, S.pos.y - 1.2, S.pos.z), cp = camera.position;
      for (let i = 0; i < SPRAY.n; i++) { const b = SPRAY.base[i], born = c.brake + 0.15 + b[0] * 0.7, tt = t - born; if (tt < 0) { spray.setMatrixAt(i, HIDE); continue; }
        tmpV.set(b[1] * 1.4 + (b[3] - 0.5) * 2.2 * tt, 0.02 + (2.4 + 3.2 * b[4]) * tt - 4.9 * tt * tt, -0.6 - 1.1 * b[2] + (0.6 + 3.2 * b[5]) * tt).applyMatrix4(R).add(o);
        const x = tmpV.x, y = tmpV.y, z = tmpV.z, d2 = (x - cp.x) ** 2 + (y - cp.y) ** 2 + (z - cp.z) ** 2;
        if (d2 < 0.12) spray.setMatrixAt(i, HIDE); else setCube(spray, i, x, y, z, b[6], tt * 6 + b[3] * 6, tt * 4, b[5] * 6); }
      spray.instanceMatrix.needsUpdate = true;
      const p = sprayBig.geometry.attributes.position.array;
      for (let i = 0; i < 140; i++) { const b = SPRAY.base[i], born = c.brake + 0.25 + b[0] * 0.6, tt = t - born; if (tt < 0) { p[i * 3 + 1] = -9999; continue; } tmpV.set(b[1] * 1.6, 0.3 + (1.6 + 1.6 * b[4]) * tt - 3 * tt * tt, -1.3 - 0.6 * b[2] + (0.8 + 2.6 * b[5]) * tt).applyMatrix4(R).add(o); p[i * 3] = tmpV.x; p[i * 3 + 1] = tmpV.y; p[i * 3 + 2] = tmpV.z; }
      sprayBig.geometry.attributes.position.needsUpdate = true;
    }
  }
  // the phone in the snow: its screen, its glow, its key light, the macro snow cubes
  DROP.visible = tw != null || t >= c.dropCut - 1e-3;   // v9: from the hard cut to the outside shot (the phone lands)
  dropFlakes.visible = S.mode === "drop";
  // v9: the landing: the phone's pose, the screen crack spreading from the hit, the snow puff (only on the film clock, never in the
  // cold open / loop tail, where the phone is the settled PH_REST pose)
  {
    const landing = tw == null && S.mode === "drop" && t < c.still + 0.6;
    const pp = landing ? phonePose(t) : PH_REST;
    phoneG.position.set(pp.x, pp.y, pp.z); phoneG.rotation.set(pp.rx, pp.ry, pp.rz);
    puff.visible = landing && t >= c.pHit; puffDust.visible = puff.visible;
    if (puff.visible) {
      const melt = 1 - smooth(c.pHit2 + 0.1, c.still + 0.45, t), pd = puffDust.geometry.attributes.position.array;
      for (let i = 0; i < PUFF.n; i++) {
        const b = PUFF.base[i], t0 = b[6] ? c.pHit2 : c.pHit, k = b[6] ? 0.45 : 1, tt = t - t0;
        if (tt < 0) { puff.setMatrixAt(i, HIDE); continue; }
        const vy = b[1] * k, tl = (2 * vy) / 9.8, tc = Math.min(tt, tl);   // fly, land, stay (real gravity; 3–9 mm cubes)
        tmpV.set(0.012 + b[7] + b[0] * k * tc, 0.006 + Math.max(0, vy * tc - 4.9 * tc * tc), -0.02 + b[8] + b[2] * k * tc); DROP.localToWorld(tmpV);
        setCube(puff, i, tmpV.x, tmpV.y, tmpV.z, b[3] * melt, b[4] + tc * 9, b[5] + tc * 7, tc * 5);
      }
      puff.instanceMatrix.needsUpdate = true;
      for (let i = 0; i < 40; i++) { const b = PUFF.base[i], tt = t - c.pHit; tmpV.set(0.012 + b[0] * 0.05 * (0.4 + tt), 0.015 + b[1] * 0.02 * (0.5 + tt), -0.02 + b[2] * 0.05 * (0.4 + tt)); DROP.localToWorld(tmpV); pd[i * 3] = tmpV.x; pd[i * 3 + 1] = tmpV.y; pd[i * 3 + 2] = tmpV.z; }
      puffDust.geometry.attributes.position.needsUpdate = true; puffDust.material.opacity = 0.16 * smooth(c.pHit, c.pHit + 0.05, t) * (1 - smooth(c.pHit + 0.15, c.pHit + 0.75, t));
    }
  }
  if (S.mode === "drop") {
    const bY = tw != null ? 0 : t < c.lastTing ? -300 : -110 * (1 - easeOut((t - c.lastTing) / 0.4));
    const cp = tw != null ? 1 : t < c.pHit ? 0 : easeOut((t - c.pHit) / 0.22);
    const key = Math.round(bY) + "|" + Math.round(cp * 40);
    if (key !== screenKey) { drawScreen(bY, cp); screenKey = key; }
    phoneGlow.intensity = 0.05;
    dropKey.position.copy(DROP.localToWorld(v3(-6, 9, -5))); dropKey.target.position.copy(DROP.position); dropKey.intensity = 45;
    const tf = tw ?? t;   // (the cold open / loop tail: the flakes on the open's own clock, continuous through the loop point)
    for (let i = 0; i < DFL.n; i++) { const b = DFL.base[i]; tmpV.set(b[0] * 0.5 + 0.01 * Math.sin(tf * 2 + b[4]), ((b[1] - tf * b[3] * 0.6) % 1 + 1) % 1 * 0.3, b[2] * 0.6); DROP.localToWorld(tmpV); setCube(dropFlakes, i, tmpV.x, tmpV.y, tmpV.z, b[5], tf * 2 + b[4], tf + b[4], 0); }
    dropFlakes.instanceMatrix.needsUpdate = true;
  } else { dropKey.intensity = 0; phoneGlow.intensity = 0; }
  // v9: the snow thrown over the lens at the slam (camera space: cubes just in front of the lens, bursting out from the middle)
  lensSnow.visible = S.slam != null;
  if (lensSnow.visible) {
    const u = S.slam;
    for (let i = 0; i < LSN.n; i++) { const b = LSN.base[i], tt = u - b[6]; if (tt < 0) { lensSnow.setMatrixAt(i, HIDE); continue; }
      const rr = b[2] * (0.15 + 3.2 * tt) * 0.06; tmpV.set(b[0] * rr, b[1] * rr * 1.5 + 0.02 * tt, -b[5]); camera.localToWorld(tmpV); setCube(lensSnow, i, tmpV.x, tmpV.y, tmpV.z, b[3] * (1 - 0.4 * tt / 0.12), b[4] + tt * 12, tt * 9, b[4]); }
    lensSnow.instanceMatrix.needsUpdate = true;
  }
  // post: DOF only where it is wanted; the game-cam fisheye on the recording; the hit flash, the white-out
  bokeh.enabled = !!S.dof;
  if (S.dof) { bokeh.uniforms.focus.value = S.dof.focus; bokeh.uniforms.aperture.value = S.dof.ap; bokeh.uniforms.maxblur.value = S.dof.max; }
  grade.uniforms.uLens.value = S.mode === "pov" ? 1 : 0;
  // v6: the impact = a hard cut to a 3-frame white flash, then clear (no white-out before the phone)
  grade.uniforms.uFlash.value = t >= c.crash && t < c.flashEnd ? 0.95 * (1 - smooth(c.crash, c.flashEnd, t)) + 0.05 : 0;
  grade.uniforms.uWhite.value = t >= c.crash && t < c.flashEnd ? 0.7 * (1 - smooth(c.crash, c.flashEnd, t)) : S.replay ? 0.55 * smooth(c.brake + 0.45, c.endIn, t) : 0;
  if (S.slam != null) grade.uniforms.uWhite.value = 0.22 * Math.exp(-S.slam * 16);   // v9: the slam: a pale jolt of snow light
  grade.uniforms.uBlur.value.set(S.blur ? S.blur[0] : 0, S.blur ? S.blur[1] : 0); grade.uniforms.uSpin.value = S.spin || 0;
  grade.uniforms.uTime.value = Math.floor(tReal * 30);
  // the VHS rewind: in hard over 2 frames, out on the last frame before the run
  grade.uniforms.uRw.value = rwOn ? 0.8 : 0;
  grade.uniforms.uRgb.value = rwOn && rwFrame(tReal) === 0 ? 0.45 : 0;   // v11: a softer split (the full one read as a glitch)
  renderer.toneMappingExposure = S.thrown ? 0.95 : S.mode === "pov" ? 1.12 + 0.3 * (S.forest || 0) : S.mode === "drop" ? 0.85 : 1.05;
  bloom.strength = S.mode === "fest" || S.mode === "blur" ? 0.85 : 0.55;
  composer.render();
}

/* ================= build: the frozen frame for the cracked screen, then the first frame ================= */
async function build() {
  await document.fonts.ready;
  buildBulbs();
  renderer.compile(scene, camera);
  renderAt(c.frozen);
  // the crop of the recording that fits the phone's screen (portrait 390:844 out of 1080:1920)
  const g = frozenCv.getContext("2d"), cw = 1920 * 390 / 844;
  g.drawImage(canvas, (1080 - cw) / 2, 0, cw, 1920, 0, 0, SW, SH);
  drawScreen(-300); screenKey = -300;
  renderAt(window.__hfThreeTime || 0);
}
window.__slope = { renderAt, shot, info: () => ({ trees: trees.length, bulbs: BULB.size.length, masts: MASTS.length, SC, XC, JT, jumpS: JUMP.s }) };
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
build().then(() => { if (window.__worldReady) window.__worldReady(); }, (e) => { console.error("slope3d build failed:", e && e.stack || e); if (window.__worldReady) window.__worldReady(); });
