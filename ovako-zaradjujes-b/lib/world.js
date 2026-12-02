/* lib/world.js — direction B "low-poly night": the whole 3D film, rendered from film time only.

   renderAt(t) is a pure function of t (config cues in window.Z.T.cues + the voice's letter times for the lip sync).
   No clocks, no unseeded randomness. HyperFrames seeks it via "hf-seek".

   Two sets in one scene: the barbershop (origin) and Mirza's living room (x = +20). Shots:
     hook  close-up on the narrator (host) in the shop at night, the shop soft behind her
     shop  she turns, the camera eases past her onto Kenan + the client (BEFORE: cold, buzzing, DMs → AFTER: gold flood)
     home  soft dissolve to Mirza on his couch: the reminder lands, "oh right", thumbs up
   Layers: #gl (WebGL + one post pass: DOF, bloom, ACES, grade, gold flood, vignette, grain, dissolve) and
   #ui (2D canvas, sharp: the DM bubbles and the two Chairo notification cards, anchored to the projected phones). */
import * as THREE from "three";

const Z = window.Z, T = Z.T, c = T.cues, COL = Z.colors;
const W = 1080, H = 1920, FPS = 30;

let resolveReady;
window.__hf = window.__hf || {};
window.__hf.buildReady = window.__hf.buildReady || {};
window.__hf.buildReady["ovb-world"] = new Promise((r) => (resolveReady = r));
try { await Promise.all(['800 40px "Plus Jakarta Sans"', '700 30px "Plus Jakarta Sans"', '600 30px "Plus Jakarta Sans"', '700 40px "Inter"', '400 30px "Inter"'].map((f) => document.fonts.load(f, "ŠšĆćŽž"))); } catch (e) { /* fallback */ }

/* ---------------- helpers ---------------- */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, p) => a + (b - a) * p;
const sm = (p) => { p = clamp(p); return p * p * (3 - 2 * p); };
const eio = (p) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2; };
const eo = (p) => 1 - (1 - clamp(p)) ** 3;
const pulse = (t, a, b, fi, fo) => Math.min(seg(t, a, a + fi), 1 - seg(t, b - fo, b));
const spring = (x, k = 9, w = 17) => (x <= 0 ? 0 : 1 - Math.exp(-k * x) * Math.cos(w * x));
function rng(seed) { return () => { seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const lerp3 = (a, b, p) => a.map((v, i) => lerp(v, b[i], p));

/* ---------------- renderer + post ---------------- */
const canvas = document.getElementById("gl");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: "high-performance" });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.autoClear = false;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(36, W / H, 0.05, 60);
const NEAR = 0.05, FAR = 60;
const rt = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
// v8: mipmaps on the scene colour, so the bloom's taps read a 8 × 8 px average (see the bloom loop)
rt.texture.generateMipmaps = true; rt.texture.minFilter = THREE.LinearMipmapLinearFilter;
rt.depthTexture = new THREE.DepthTexture(W, H);
rt.depthTexture.type = THREE.FloatType;

const post = new THREE.ShaderMaterial({
  uniforms: {
    tC: { value: rt.texture }, tD: { value: rt.depthTexture }, res: { value: new THREE.Vector2(W, H) },
    focus: { value: 3 }, ap: { value: 8 }, expo: { value: 1 }, alpha: { value: 1 },
    gradeA: { value: new THREE.Vector3(1, 1, 1) }, gradeB: { value: new THREE.Vector3(1, 1, 1) },
    flood: { value: 0 }, floodC: { value: new THREE.Vector2(0.5, 0.5) }, bloom: { value: 0.5 }, frame: { value: 0 },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
  fragmentShader: `
    uniform sampler2D tC, tD; uniform vec2 res, floodC;
    uniform float focus, ap, expo, alpha, bloom, frame, flood; uniform vec3 gradeA, gradeB;
    varying vec2 vUv;
    const float NEAR = ${NEAR.toFixed(3)}, FAR = ${FAR.toFixed(1)}, MAXR = 26.;
    float lin(vec2 uv){ float d = texture2D(tD, uv).x; float z = d * 2. - 1.; return 2. * NEAR * FAR / (FAR + NEAR - z * (FAR - NEAR)); }
    float coc(float z){ return min(MAXR, ap * abs(z - focus) / max(z, .001)); }
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 uv0 = vUv;
      float zc = lin(uv0), cc = coc(zc);
      vec3 acc = texture2D(tC, uv0).rgb; float ws = 1.;
      if (cc > .35) {
        for (int i = 0; i < 80; i++) {
          float fi = float(i);
          float r = sqrt((fi + .5) / 80.) * MAXR;
          float a = fi * 2.39996323;
          vec2 uv = uv0 + vec2(cos(a), sin(a)) * r / res;
          float zs = lin(uv); float sc = coc(zs);
          if (zs > zc) sc = min(sc, cc);
          float w = smoothstep(r - 1.5, r + .5, sc);
          acc += texture2D(tC, uv).rgb * w; ws += w;
        }
      }
      vec3 c = acc / ws;
      vec3 b = vec3(0.);
      for (int i = 0; i < 24; i++) {
        float fi = float(i); float a = fi * 2.39996323; float r = 10. + 50. * sqrt((fi + .5) / 24.);
        // v8: each tap reads mip level 3 (an 8 × 8 px average): a thin hot highlight (a phone rim, a lit fingertip) no longer turns
        // into 24 sharp ghost copies of itself (the v7 "weird lines" by her phone); a broad bright area still blooms
        vec3 s = texture2D(tC, uv0 + vec2(cos(a), sin(a)) * r / res, 3.).rgb;
        b += max(s - vec3(1.8), vec3(0.));   // v4: threshold 1.8 (was .85): lamps, screens and faces never bloom
      }
      c += b / 24. * bloom;
      c *= expo;
      // the gold flood: the warm grade spreads out from the phone in a soft ring
      vec2 q = (uv0 - floodC) * vec2(res.x / res.y, 1.);
      float fw = 1. - smoothstep(flood * 1.9 - .35, flood * 1.9, length(q));
      fw = clamp(fw * step(.001, flood), 0., 1.);
      c *= mix(gradeA, gradeB, fw);
      c += vec3(1., .62, .22) * .10 * fw * (1. - smoothstep(.0, .25, abs(length(q) - flood * 1.9 + .17))) * step(flood, .99);
      c = (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14);
      vec2 vq = (vUv - .5) * vec2(1.05, 1.);
      c *= 1. - .30 * smoothstep(.35, .95, length(vq) * 1.25);
      c = pow(clamp(c, 0., 1.), vec3(1. / 2.2));
      c += (hash(gl_FragCoord.xy + frame * 7.13) - .5) * .035;
      gl_FragColor = vec4(c, alpha);
    }`,
  depthTest: false, depthWrite: false, transparent: true,
});
const postScene = new THREE.Scene();
postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post));
const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

/* ---------------- materials + mesh helpers ---------------- */
const matCache = new Map();
function M(color, o = {}) {
  const key = color + JSON.stringify(o);
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.85, metalness: 0, ...o }));
  return matCache.get(key);
}
function mesh(geo, mat, parent, x = 0, y = 0, z = 0, shadow = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = shadow; m.receiveShadow = true;
  (parent || scene).add(m);
  return m;
}
function boxMM(x0, y0, z0, x1, y1, z1, mat, parent, shadow = true) {
  return mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat, parent, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, shadow);
}
function canvasTex(w, h, draw) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const g = cv.getContext("2d"); draw(g, w, h);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  tx.userData = { cv, g };
  return tx;
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

/* ---------------- lights ---------------- */
const hemi = new THREE.HemisphereLight(0x2a3a66, 0x140e0c, 0.6); scene.add(hemi);
const key = new THREE.DirectionalLight(0x7f9cff, 0.6);
key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.5, far: 20 });
key.shadow.bias = -0.0012; key.shadow.normalBias = 0.045; key.shadow.radius = 4;
scene.add(key, key.target);
const pl = (c_, d = 6) => { const l = new THREE.PointLight(c_, 0, d, 1.6); scene.add(l); return l; };
const sconceL = pl(0xffb066), sconceR = pl(0xffb066), faceLight = pl(0xffcf9c, 4), phoneLight = pl(0xa8ccff, 2.5), goldFill = pl(0xffc070, 8), winLight = pl(0x6f8cff, 6);
const homeLamp = pl(0xffa860, 5), homePhone = pl(0xa8ccff, 2.2), homeWin = pl(0x6f8cff, 6);

/* ================= the barbershop (origin) ================= */
const checker = canvasTex(512, 512, (g, w, h) => { const n = 4, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? "#1c1c1e" : "#d8d2c2"; g.fillRect(i * s, j * s, s, s); } });
checker.wrapS = checker.wrapT = THREE.RepeatWrapping; checker.repeat.set(6, 6);
const floor = mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshStandardMaterial({ map: checker, roughness: 0.55 }), null, 0, 0, 1, false);
floor.rotation.x = -Math.PI / 2;
const wallM = M(0x34373d), wainM = M(0x515151), trimM = M(0xd9d2c2);
boxMM(-3, 0, -1.75, 3, 3, -1.6, wallM, null, false);                 // back wall
boxMM(-3, 0, -1.6, 3, 0.95, -1.56, wainM, null, false);              // wainscot
boxMM(-3, 0.95, -1.6, 3, 0.99, -1.54, trimM, null, false);
boxMM(-2.3, 0, -1.75, -2.15, 3, 4, wallM, null, false);              // left wall
boxMM(2.15, 0, -1.75, 2.3, 3, 4, wallM, null, false);                // right wall
boxMM(-3, 2.95, -1.75, 3, 3.05, 4, M(0x26282c), null, false);         // ceiling
// mirror + station
const mirTex = canvasTex(256, 384, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#2a3550"); gr.addColorStop(0.5, "#1a2236"); gr.addColorStop(1, "#2c3448"); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(255,255,255,.06)"; g.beginPath(); g.moveTo(40, 0); g.lineTo(110, 0); g.lineTo(20, h); g.lineTo(-50, h); g.fill(); });
const mirM = new THREE.MeshStandardMaterial({ map: mirTex, roughness: 0.7, metalness: 0 });   // v4: matte (a glossy mirror caught the lamps as a bright defocused disc)
mesh(new THREE.PlaneGeometry(1.0, 1.2), mirM, null, 0, 1.75, -1.595, false);
boxMM(-0.55, 1.1, -1.6, 0.55, 1.15, -1.56, trimM); boxMM(-0.55, 2.35, -1.6, 0.55, 2.4, -1.56, trimM);
boxMM(-0.55, 1.1, -1.6, -0.5, 2.4, -1.56, trimM); boxMM(0.5, 1.1, -1.6, 0.55, 2.4, -1.56, trimM);
const woodM = M(0x6b4a33);
boxMM(-0.75, 0.86, -1.6, 0.75, 0.92, -1.2, woodM); boxMM(-0.72, 0, -1.58, 0.72, 0.86, -1.24, M(0x2a2420));
// station props: spray bottle, comb jar, clipper
mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.16, 8), M(0x3f7a8a), null, -0.4, 1.0, -1.4); mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.05, 6), black(), null, -0.4, 1.1, -1.4);
mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.18, 10), M(0x5fa6c9, { transparent: true, opacity: 0.7 }), null, 0.35, 1.01, -1.4);
boxMM(0.05, 0.92, -1.45, 0.2, 0.96, -1.38, black());
function black() { return M(0x1b1b1d); }
// sconces (warm practicals) either side of the mirror
// v4 (owner: no glow blobs over heads): the lamp itself is warm (emissive shade + bulb, kept under the bloom threshold); the point
// lights next to them light the room subtly. No halo / sprite anywhere.
const shadeM = new THREE.MeshBasicMaterial({ color: 0xc8823e, side: THREE.DoubleSide });   // unlit: its brightness is exactly this warm tone
const bulbM = new THREE.MeshBasicMaterial({ color: 0xb07840 });
[-0.88, 0.88].forEach((x) => { mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.16, 8, 1, true), shadeM, null, x, 2.05, -1.5, false); mesh(new THREE.SphereGeometry(0.03, 8, 6), bulbM, null, x, 2.0, -1.5, false); boxMM(x - 0.01, 1.9, -1.6, x + 0.01, 2.0, -1.5, black()); });
sconceL.position.set(-0.88, 1.9, -1.05); sconceR.position.set(0.88, 1.9, -1.05);
// a tall window on the back wall (left): the cool night outside
const skyNight = canvasTex(256, 512, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#0a1230"); gr.addColorStop(0.6, "#1b2a5c"); gr.addColorStop(1, "#2a3570");
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = rng(8);
  for (let x = 0; x < w;) { const bw = 24 + R() * 40, bh = 140 + R() * 220; g.fillStyle = "#0a0f22"; g.fillRect(x, h - bh, bw, bh);
    for (let yy = h - bh + 8; yy < h - 6; yy += 14) for (let xx = x + 5; xx < x + bw - 6; xx += 10) if (R() < 0.33) { g.fillStyle = R() < 0.7 ? "#ffd27a" : "#9fd0ff"; g.fillRect(xx, yy, 4, 6); }
    x += bw + 3; }
  g.fillStyle = "#f4f1e6"; g.beginPath(); g.arc(70, 70, 14, 0, 7); g.fill();
});
const winGlass = new THREE.MeshBasicMaterial({ map: skyNight });
mesh(new THREE.PlaneGeometry(0.8, 1.6), winGlass, null, -1.45, 1.6, -1.595, false);
[[-1.88, -1.82], [-1.08, -1.02]].forEach(([a, b]) => boxMM(a, 0.75, -1.6, b, 2.45, -1.55, trimM));
boxMM(-1.88, 0.75, -1.6, -1.02, 0.8, -1.55, trimM); boxMM(-1.88, 2.4, -1.6, -1.02, 2.45, -1.55, trimM); boxMM(-1.475, 0.8, -1.6, -1.425, 2.4, -1.57, trimM);
winLight.position.set(-1.45, 1.7, -1.0);
// barber pole on the back wall (right)
const poleTex = canvasTex(64, 256, (g, w, h) => { g.fillStyle = "#f2efe6"; g.fillRect(0, 0, w, h); for (let i = -4; i < 12; i++) { g.save(); g.translate(0, i * 32); g.transform(1, 0.5, 0, 1, 0, 0); g.fillStyle = i % 2 ? "#c8463a" : "#2f5aa8"; g.fillRect(0, 0, w, 12); g.restore(); } });
poleTex.wrapS = poleTex.wrapT = THREE.RepeatWrapping;
const poleM = new THREE.MeshStandardMaterial({ map: poleTex, emissive: 0xffffff, emissiveMap: poleTex, emissiveIntensity: 0.35, roughness: 0.4 });
mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.5, 14), poleM, null, 1.9, 1.8, -1.5, false);
mesh(new THREE.SphereGeometry(0.07, 10, 6), M(0xd9d2c2), null, 1.9, 2.08, -1.5); mesh(new THREE.SphereGeometry(0.07, 10, 6), M(0xd9d2c2), null, 1.9, 1.52, -1.5);
// a waiting bench + plant (depth on the left, behind the narrator)
boxMM(-2.1, 0.42, -1.2, -1.5, 0.48, 0.4, woodM); boxMM(-2.12, 0.48, -1.2, -2.05, 0.95, 0.4, woodM);
{ mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.32, 10), M(0xc9b9a0), null, -1.85, 0.16, 1.0); const R = rng(12); for (let i = 0; i < 9; i++) { const l = mesh(new THREE.ConeGeometry(0.07, 0.6, 5), M(i % 2 ? 0x3f6b3a : 0x4f7d48), null, -1.85 + (R() - 0.5) * 0.15, 0.6 + R() * 0.15, 1.0 + (R() - 0.5) * 0.15); l.rotation.set((R() - 0.5) * 0.9, 0, (R() - 0.5) * 0.9); } }

// the barber chair (facing +z) at the origin
{
  const chromeM = M(0xb8bcc4, { metalness: 0.6, roughness: 0.35 }), leatherM = M(0x1d1d20, { roughness: 0.55 });
  mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.04, 16), chromeM, null, 0, 0.02, 0);
  mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.4, 10), chromeM, null, 0, 0.24, 0);
  boxMM(-0.26, 0.44, -0.24, 0.26, 0.56, 0.26, leatherM);
  boxMM(-0.26, 0.56, -0.3, 0.26, 1.12, -0.2, leatherM);
  boxMM(-0.3, 0.66, -0.2, -0.24, 0.72, 0.22, leatherM); boxMM(0.24, 0.66, -0.2, 0.3, 0.72, 0.22, leatherM);
  boxMM(-0.17, 0.12, 0.42, 0.17, 0.15, 0.56, chromeM);
  mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.4, 6), chromeM, null, 0, 0.3, 0.35).rotation.x = 0.9;
}
// the trolley (Kenan's phone lands here in the AFTER)
const TROLLEY = V(0.8, 0, 0.56);
{
  const tm = M(0x2b2b2e);
  boxMM(TROLLEY.x - 0.17, 0.9, TROLLEY.z - 0.14, TROLLEY.x + 0.17, 0.93, TROLLEY.z + 0.14, tm);
  boxMM(TROLLEY.x - 0.17, 0.45, TROLLEY.z - 0.14, TROLLEY.x + 0.17, 0.48, TROLLEY.z + 0.14, tm);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.9, 6), M(0xb8bcc4, { metalness: 0.5 }), null, TROLLEY.x + a * 0.16, 0.46, TROLLEY.z + b * 0.13));
  // (v3: the towel is gone: it blew out next to the lit phone)
}

/* ================= Mirza's living room (x = +20) ================= */
const HX = 20;
{
  const wood = canvasTex(256, 256, (g, w, h) => { const R = rng(3); for (let i = 0; i < 4; i++) { g.fillStyle = ["#5a3e2b", "#4f3726", "#634430", "#553a28"][i]; g.fillRect(0, i * 64, w, 64); g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(0, i * 64, w, 2); g.fillRect(R() * w, i * 64, 2, 64); } });
  wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(4, 4);
  const f = mesh(new THREE.PlaneGeometry(7, 7), new THREE.MeshStandardMaterial({ map: wood, roughness: 0.7 }), null, HX, 0, 0.5, false); f.rotation.x = -Math.PI / 2;
  const wm = M(0x2c3446);
  boxMM(HX - 3, 0, -1.55, HX + 3, 3, -1.4, wm, null, false);
  boxMM(HX - 2.3, 0, -1.5, HX - 2.15, 3, 3, wm, null, false); boxMM(HX + 2.15, 0, -1.5, HX + 2.3, 3, 3, wm, null, false);
  const sky = new THREE.MeshBasicMaterial({ map: skyNight });
  mesh(new THREE.PlaneGeometry(0.9, 1.3), sky, null, HX + 0.95, 1.65, -1.395, false);
  boxMM(HX + 0.47, 0.98, -1.4, HX + 1.43, 1.02, -1.35, trimM); boxMM(HX + 0.47, 2.28, -1.4, HX + 1.43, 2.32, -1.35, trimM);
  boxMM(HX + 0.47, 0.98, -1.4, HX + 0.51, 2.32, -1.35, trimM); boxMM(HX + 1.39, 0.98, -1.4, HX + 1.43, 2.32, -1.35, trimM);
  homeWin.position.set(HX + 0.95, 1.7, -0.9);
  // couch
  const cm = M(0x3a4a5e), cu = M(0x45576e);
  boxMM(HX - 1.1, 0.1, -1.3, HX + 1.0, 0.3, -0.25, cm);
  boxMM(HX - 1.1, 0.1, -1.3, HX - 0.92, 0.66, -0.25, cm); boxMM(HX + 0.82, 0.1, -1.3, HX + 1.0, 0.66, -0.25, cm);
  boxMM(HX - 1.1, 0.3, -1.3, HX + 1.0, 0.98, -1.06, cm);
  boxMM(HX - 0.92, 0.3, -1.05, HX - 0.06, 0.45, -0.28, cu); boxMM(HX - 0.04, 0.3, -1.05, HX + 0.82, 0.45, -0.28, cu);
  { const a = boxMM(HX - 0.92, 0.44, -1.06, HX - 0.06, 0.92, -0.9, cu); a.rotation.x = -0.12; const b = boxMM(HX - 0.04, 0.44, -1.06, HX + 0.82, 0.92, -0.9, cu); b.rotation.x = -0.12; }
  { const p = boxMM(-0.15, -0.15, -0.06, 0.15, 0.15, 0.06, M(0xc89a3a)); p.position.set(HX + 0.55, 0.62, -0.86); p.rotation.set(-0.2, 0.25, 0.25); }
  // floor lamp (warm), plant
  const bk = black();
  mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.03, 14), bk, null, HX - 1.45, 0.015, -1.0);
  mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.35, 6), bk, null, HX - 1.45, 0.69, -1.0);
  const lampShade = new THREE.MeshStandardMaterial({ color: 0xd9b98a, emissive: 0xff9a48, emissiveIntensity: 0.55, roughness: 0.9, side: THREE.DoubleSide });
  mesh(new THREE.CylinderGeometry(0.13, 0.2, 0.24, 16, 1, true), lampShade, null, HX - 1.45, 1.45, -1.0, false);
  homeLamp.position.set(HX - 1.4, 1.4, -0.8);
  mesh(new THREE.CylinderGeometry(0.14, 0.11, 0.28, 10), M(0xc9b9a0), null, HX - 1.6, 0.14, -1.25);
  const R = rng(14); for (let i = 0; i < 7; i++) { const l = mesh(new THREE.ConeGeometry(0.06, 0.5, 5), M(i % 2 ? 0x3f6b3a : 0x4f7d48), null, HX - 1.6 + (R() - 0.5) * 0.14, 0.5 + R() * 0.12, -1.25 + (R() - 0.5) * 0.14); l.rotation.set((R() - 0.5) * 0.9, 0, (R() - 0.5) * 0.9); }
}

/* ================= people ================= */
/* One rig for every character. Local space faces +z; their RIGHT side is local −x.
   Face parts (eyes, pupils, brows, mouth, nose, hair) are children of the head group: they move as one with the head. */
function person(o) {
  // v6 (owner: "her hair is transparent at the top"): the hair caps are open sphere slices; single-sided, their inside was culled
  // (from below/the side you looked through the rim), and the bob's lit top took the wall's tone. Hair is double-sided now.
  const SK = M(o.skin), HAIR = M(o.hairC, { side: THREE.DoubleSide }), SHIRT = M(o.shirt), PANTS = M(o.pants), DARK = M(0x141012);
  const P = { o };
  P.root = new THREE.Group(); scene.add(P.root);
  P.pelvis = new THREE.Group(); P.root.add(P.pelvis);
  mesh(new THREE.CapsuleGeometry(0.12, 0.12, 4, 10), PANTS, P.pelvis).rotation.z = Math.PI / 2;
  P.torso = new THREE.Group(); P.pelvis.add(P.torso);
  P.chest = mesh(new THREE.CapsuleGeometry(0.15, 0.24, 4, 12), SHIRT, P.torso, 0, 0.27, 0); P.chest.scale.set(1.2, 1, 0.72);
  if (o.jacket) { // open blazer: the shirt shows in front. v4: parented to the chest (same breathing scale), set back from the shirt by a
    // fixed margin, so the grey never pokes through the dark top (the v3 0:10 bug: the breathing chest dipped behind the static blazer)
    const j = mesh(new THREE.CapsuleGeometry(0.155, 0.22, 4, 12), M(o.jacket), P.chest, 0, 0.01, -0.035); j.scale.set(1.25 / 1.2, 1, 0.66 / 0.72);
    mesh(new THREE.BoxGeometry(0.1 / 1.2, 0.3, 0.02 / 0.72), SHIRT, P.chest, 0, 0.03, 0.1 / 0.72); }
  // v6 (owner: "a weird rectangular plate in front of his body"): the apron was a flat box standing off the chest; it is now a
  // curved bib that hugs the chest (an open cylinder slice on the chest's own scale, a hair outside its surface)
  if (o.apron) { const a = mesh(new THREE.CylinderGeometry(0.153, 0.156, 0.34, 16, 1, true, -Math.PI * 0.4, Math.PI * 0.8), M(o.apron, { side: THREE.DoubleSide }), P.chest, 0, -0.02, 0); a.scale.set(1, 1, 1.02); }
  mesh(new THREE.CylinderGeometry(0.048, 0.055, 0.1, 8), SK, P.torso, 0, 0.53, 0);
  P.sh = [V(-0.19, 0.44, 0), V(0.19, 0.44, 0)].map((p) => { const ob = new THREE.Object3D(); ob.position.copy(p); P.torso.add(ob); return ob; }); // [right, left]
  P.hip = [V(-0.1, 0, 0.02), V(0.1, 0, 0.02)].map((p) => { const ob = new THREE.Object3D(); ob.position.copy(p); P.pelvis.add(ob); return ob; });
  // head
  const head = new THREE.Group(); head.position.set(0, 0.57, 0); head.rotation.order = "YXZ"; P.torso.add(head); P.head = head;
  const HC = 0.12; // head centre above the neck pivot
  const sk = mesh(new THREE.IcosahedronGeometry(0.115, 1), SK, head, 0, HC, 0); sk.scale.set(0.9, 1.08, 0.98);
  const jaw = mesh(new THREE.IcosahedronGeometry(0.085, 1), SK, head, 0, HC - 0.055, 0.025); jaw.scale.set(0.95, 0.8, 0.95);
  [-1, 1].forEach((s) => mesh(new THREE.SphereGeometry(0.026, 6, 5), SK, head, s * 0.103, HC, -0.005).scale.set(0.5, 1, 0.8));
  mesh(new THREE.ConeGeometry(0.017, 0.04, 4), M(o.nose ?? o.skin, { emissive: o.skin, emissiveIntensity: 0.12 }), head, 0, HC - 0.012, 0.116, false).rotation.x = Math.PI / 2 - 0.15;
  // eyes: white + iris, blink = squash the eye group; the lid (skin) closes over it
  P.eyes = [-1, 1].map((s) => {
    const g = new THREE.Group(); g.position.set(s * 0.04, HC + 0.02, 0.091); head.add(g); // v2: inset (were proud of the silhouette in 3/4)
    const w = mesh(new THREE.SphereGeometry(0.019, 10, 8), M(0xf4f1ea, { roughness: 0.4 }), g, 0, 0, 0, false); w.scale.set(1.12, 1, 0.42);
    const pu = mesh(new THREE.SphereGeometry(0.0115, 8, 6), M(o.iris ?? 0x2a1a10, { roughness: 0.3 }), g, 0, 0, 0.007, false); pu.scale.z = 0.5;
    const hl = mesh(new THREE.SphereGeometry(0.0035, 5, 4), new THREE.MeshBasicMaterial({ color: 0xffffff }), pu, 0.004, 0.004, 0.006, false);
    const lid = mesh(new THREE.SphereGeometry(0.021, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), SK, g, 0, 0, 0, false); lid.scale.set(1.12, 1, 0.52);
    if (o.lashes) { const l = mesh(new THREE.BoxGeometry(0.036, 0.004, 0.006), DARK, g, 0, 0.012, 0.006, false); l.userData.base = 0.012; g.userData.lash = l; }
    return { g, pu, lid, w };
  });
  P.brows = [-1, 1].map((s) => mesh(new THREE.BoxGeometry(o.browW ?? 0.04, o.browH ?? 0.009, 0.012), M(o.browC ?? o.hairC), head, s * 0.043, HC + 0.056, 0.097, false));
  // mouth: a dark opening (scaled by the lip sync) between two lips; corners bend for a smile / frown
  const mouth = new THREE.Group(); mouth.position.set(0, HC - 0.058, 0.103); head.add(mouth); P.mouth = mouth;
  P.mIn = mesh(new THREE.SphereGeometry(0.02, 10, 6), M(0x3a1414), mouth, 0, 0, 0, false); P.mIn.scale.set(1.1, 0.1, 0.35);
  P.teeth = mesh(new THREE.BoxGeometry(0.03, 0.006, 0.004), M(0xf4f1ea), mouth, 0, 0.004, 0.006, false);
  const lipC = M(o.lips ?? 0x8a4a3a);
  P.lipU = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(0, 0.004, 0.004); mouth.add(g); const m = mesh(new THREE.CapsuleGeometry(0.0045, 0.018, 3, 6), lipC, g, s * 0.011, 0, 0, false); m.rotation.z = Math.PI / 2; g.userData.s = s; return g; });
  P.lipD = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(0, -0.004, 0.004); mouth.add(g); const m = mesh(new THREE.CapsuleGeometry(0.005, 0.016, 3, 6), lipC, g, s * 0.01, 0, 0, false); m.rotation.z = Math.PI / 2; g.userData.s = s; return g; });
  // hair
  if (o.hair === "bob") {
    const cap = mesh(new THREE.SphereGeometry(0.128, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.42), HAIR, head, 0, HC + 0.012, -0.012); cap.scale.set(0.98, 1.08, 1.04); cap.rotation.x = -0.32;
    const back = mesh(new THREE.CylinderGeometry(0.125, 0.14, 0.2, 14, 1, true, Math.PI * 0.36, Math.PI * 1.28), HAIR, head, 0, HC - 0.04, -0.012); back.material = M(o.hairC, { side: THREE.DoubleSide });
    back.scale.set(0.98, 1, 1.0);
  } else if (o.hair === "fade") {
    const sides = mesh(new THREE.SphereGeometry(0.118, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.42), M(o.fadeC ?? 0x3b2a20), head, 0, HC + 0.01, -0.012); sides.scale.set(0.93, 1.1, 1.0); sides.rotation.x = -0.25;
    const top = mesh(new THREE.SphereGeometry(0.112, 14, 6, 0, Math.PI * 2, 0, Math.PI * 0.32), HAIR, head, 0, HC + 0.028, -0.008); top.scale.set(0.95, 1.12, 1.04); // v2: a low cap (the cylinder read as a hat)
  } else if (o.hair === "curly") {
    const sides = mesh(new THREE.SphereGeometry(0.118, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.42), M(o.fadeC ?? 0x2a1d16), head, 0, HC + 0.01, -0.012); sides.scale.set(0.93, 1.1, 1.0); sides.rotation.x = -0.25;
    const R = rng(77); for (let i = 0; i < 22; i++) { const a = R() * Math.PI * 2, r = 0.03 + R() * 0.06; mesh(new THREE.IcosahedronGeometry(0.026, 0), HAIR, head, Math.cos(a) * r, HC + 0.085 + R() * 0.03 - r * 0.25, Math.sin(a) * r * 0.95 - 0.01, false); }
  } else if (o.hair === "short") {
    const cap = mesh(new THREE.SphereGeometry(0.121, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.45), HAIR, head, 0, HC + 0.01, -0.012); cap.scale.set(0.95, 1.1, 1.02); cap.rotation.x = -0.28;
  }
  if (o.beard) {
    const beard = mesh(new THREE.SphereGeometry(0.104, 14, 6, 0, Math.PI, Math.PI * 0.68, Math.PI * 0.26), HAIR, head, 0, HC - 0.01, 0.0); beard.scale.set(0.95, 1.15, 1.06);
  }
  if (o.earrings) [-1, 1].forEach((s) => mesh(new THREE.SphereGeometry(0.008, 6, 4), M(0xe0b050, { metalness: 0.7, roughness: 0.3 }), head, s * 0.104, HC - 0.03, 0.0, false));
  // limbs (placed by 2-bone IK every frame, in world space)
  P.L = { ua: 0.29, fa: 0.27, th: 0.45, sh: 0.45 };
  const bone = (len, r, mat) => mesh(new THREE.CapsuleGeometry(r, len, 4, 8), mat, scene);
  const sleeve = M(o.jacket ?? o.shirt), fore = o.longSleeve ? M(o.jacket ?? o.shirt) : SK;
  P.arms = [0, 1].map(() => {
    const a = { ua: bone(P.L.ua, 0.048, sleeve), fa: bone(P.L.fa, 0.04, fore), hand: new THREE.Group() };
    scene.add(a.hand);
    a.palm = mesh(new THREE.CapsuleGeometry(0.03, 0.022, 3, 8), SK, a.hand, 0, 0.042, 0); a.palm.scale.set(1.05, 1, 0.5);   // v4: a rounded palm (was a box)
    // v2: four fingers (each a group that curls at its knuckle) + a thumb group
    a.fingers = [-0.0235, -0.008, 0.008, 0.0235].map((x, j) => { const g = new THREE.Group(); g.position.set(x, 0.074, 0); a.hand.add(g);
      const len = [0.03, 0.036, 0.038, 0.034][j]; mesh(new THREE.CapsuleGeometry(0.0082, len, 3, 6), SK, g, 0, len / 2 + 0.004, 0, false); return g; });
    a.thumb = new THREE.Group(); a.hand.add(a.thumb); mesh(new THREE.CapsuleGeometry(0.0095, 0.03, 3, 6), SK, a.thumb, 0, 0.022, 0, false);
    if (o.longSleeve) a.cuff = mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.03, 8), SK, a.hand, 0, 0.0, 0);
    return a;
  });
  P.legs = [0, 1].map(() => {
    const foot = new THREE.Group(); scene.add(foot);
    mesh(new THREE.BoxGeometry(0.09, 0.06, 0.22), M(o.shoes ?? 0x1b1b1d), foot, 0, 0.0, 0.03);
    return { th: bone(P.L.th, 0.068, PANTS), sh: bone(P.L.sh, 0.055, PANTS), foot };
  });
  return P;
}
function placeBone(m, A, B) { m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, B.clone().sub(A).normalize()); }
function ik(S, Tg, a, b, pole) {
  const d = Tg.clone().sub(S); let L = d.length(); const dir = d.normalize();
  L = clamp(L, 0.05, a + b - 0.002);
  const x = (a * a - b * b + L * L) / (2 * L), h = Math.sqrt(Math.max(0, a * a - x * x));
  const pp = pole.clone().sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
  const E = S.clone().add(dir.clone().multiplyScalar(x)).add(pp.multiplyScalar(h));
  return { E, T: S.clone().add(dir.clone().multiplyScalar(L)) };
}
function basisQ(normal, long) {
  const z = normal.clone().normalize(), x = long.clone().cross(z).normalize(), y = z.clone().cross(x);
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const DEF_FACE = { blink: 0, lx: 0, ly: 0, brow: 0, browIn: 0, open: 0, round: 0, smile: 0 };
/* pose: { pos:[x,y,z] (world, pelvis), yaw, lean, side, twist, hy, hp, hr, face:{...}, hands:[R,L] world targets,
           handRoll:[..], poles:[..], feet:[R,L] world targets, kneePole, breath } */
function apply(P, pose) {
  P.root.position.set(0, 0, 0); P.root.rotation.set(0, 0, 0);
  P.pelvis.position.set(...pose.pos); if (pose.q) P.pelvis.quaternion.copy(pose.q); else P.pelvis.rotation.set(0, pose.yaw, 0);
  P.torso.rotation.set(pose.lean || 0, pose.twist || 0, pose.side || 0, "YXZ");
  const br = pose.breath || 0; P.chest.scale.set(1.2 + 0.02 * br, 1 + 0.03 * br, 0.72 + 0.02 * br);
  P.head.rotation.set(pose.hp || 0, pose.hy || 0, pose.hr || 0);
  const f = Object.assign({}, DEF_FACE, pose.face);
  P.eyes.forEach((e) => {
    const b = clamp(f.blink);
    e.lid.rotation.x = lerp(-1.25, 0.0, b) + 0.25 * Math.max(0, -f.brow) * (1 - b);  // the lid comes down over the eye
    e.lid.visible = true;
    e.pu.position.set(clamp(f.lx, -1, 1) * 0.0065, clamp(f.ly, -1, 1) * 0.005, 0.007);
    if (e.g.userData.lash) e.g.userData.lash.position.y = lerp(0.012, -0.002, b);
  });
  P.brows.forEach((b, i) => { const s = i ? 1 : -1; b.position.y = P.head.children[0].position.y + 0.056 + 0.014 * Math.max(0, f.brow) - 0.006 * Math.max(0, -f.brow);
    b.rotation.z = s * (0.35 * Math.max(0, -f.brow) * -1 + 0.0) * -1 + s * 0.15 * f.browIn; });
  // brows: frown (brow < 0) pulls the inner ends down
  P.brows.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.z = s * 0.34 * Math.max(0, -f.brow) - s * 0.1 * Math.max(0, f.brow); });
  // v2: one eyebrow up (the narrator's deadpan on "Šalim se."): brow1 lifts the left brow only
  if (f.brow1) { P.brows[1].position.y += 0.022 * f.brow1; P.brows[1].rotation.z -= 0.22 * f.brow1; P.brows[0].position.y -= 0.004 * f.brow1; P.brows[0].rotation.z -= 0.12 * f.brow1; }
  const op = clamp(f.open), rd = clamp(f.round), smi = clamp(f.smile, -1, 1);
  P.mIn.scale.set(lerp(1.1, 0.7, rd) * (1 + 0.15 * smi), 0.08 + 1.05 * op, 0.35);
  P.teeth.visible = op > 0.25 && rd < 0.5; P.teeth.position.y = 0.004 + 0.012 * op;
  const wide = lerp(1, 0.72, rd) * (1 + 0.15 * Math.max(0, smi));
  P.lipU.forEach((g) => { const s = g.userData.s; g.position.y = 0.003 + 0.011 * op; g.rotation.z = s * 0.35 * smi; g.scale.x = wide; });
  P.lipD.forEach((g) => { const s = g.userData.s; g.position.y = -0.003 - 0.02 * op; g.rotation.z = -s * -0.35 * smi * 0.9; g.scale.x = wide; });
  P.root.updateMatrixWorld(true);
  // arms
  const ends = [];
  [0, 1].forEach((i) => {
    const S = P.sh[i].getWorldPosition(V(0, 0, 0)), Tg = pose.hands[i], A = P.arms[i];
    const r = ik(S, Tg, P.L.ua, P.L.fa, pose.poles ? pose.poles[i] : V(i ? 0.6 : -0.6, -1, -0.5));
    placeBone(A.ua, S, r.E); placeBone(A.fa, r.E, r.T);
    const dir = r.T.clone().sub(r.E).normalize();
    A.hand.position.copy(r.T);
    // the hand continues the forearm; palmN = which way the palm faces (world), default: inward + down
    const pn = (pose.palm && pose.palm[i]) || V(i ? -1 : 1, 0, 0).applyAxisAngle(UP, pose.yaw || 0);
    const n2 = pn.clone().sub(dir.clone().multiplyScalar(pn.dot(dir))).normalize();
    A.hand.quaternion.copy(basisQ(n2, dir)).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)));
    // after this: hand local +y = along the forearm, local +z = palm normal
    A.hand.quaternion.copy(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(dir.clone().cross(n2).normalize(), dir, n2)));
    const mode = (pose.handMode && pose.handMode[i]) || "open";
    A.thumb.visible = true;
    const side = i ? -1 : 1; // thumb on the inner side of the hand
    const curl = mode === "fist" || mode === "grip" || mode === "thumb" ? [1.55, 1.6, 1.6, 1.5] : mode === "point" ? [1.5, 1.5, 1.55, 0.08] : mode === "flat" ? [0.2, 0.22, 0.25, 0.3] : [0.35, 0.3, 0.32, 0.45];
    A.fingers.forEach((g, j) => { g.rotation.set(curl[side > 0 ? j : 3 - j], 0, 0); });   // curl[3] = the index finger (thumb side)
    if (mode === "thumb") A.thumb.visible = false;
    else if (mode === "fist" || mode === "grip" || mode === "point") { A.thumb.position.set(side * 0.028, 0.045, 0.02); A.thumb.rotation.set(1.0, 0, side * 0.35); }
    else { A.thumb.position.set(side * 0.034, 0.03, 0.012); A.thumb.rotation.set(0.2, 0, side * 0.75); }
    A.end = r.T; A.dir = dir; A.n = n2;
    ends.push(r.T);
  });
  // legs
  [0, 1].forEach((i) => {
    const Lg = P.legs[i], hip = P.hip[i].getWorldPosition(V(0, 0, 0)), F = pose.feet[i];
    const r = ik(hip, F, P.L.th, P.L.sh, (pose.kneePoles && pose.kneePoles[i]) || pose.kneePole || V(0, 0.3, 1).applyAxisAngle(UP, pose.yaw || 0));
    placeBone(Lg.th, hip, r.E); placeBone(Lg.sh, r.E, r.T);
    Lg.foot.position.copy(r.T).add(V(0, -0.02, 0)); Lg.foot.position.y = Math.max(0.03, Lg.foot.position.y);
    if (pose.footQ) Lg.foot.quaternion.copy(pose.footQ[i]); else Lg.foot.rotation.set(0, pose.footYaw ?? pose.yaw, 0);
  });
  return ends;
}

// the characters
const NAR = person({ skin: 0xc98f6c, hairC: 0x2a1812, hair: "bob", shirt: 0x1d1d20, jacket: 0x6a6a6a, pants: 0x1d1d22, lips: 0xa4463e, lashes: true, earrings: true, browW: 0.038, browH: 0.008, longSleeve: true, iris: 0x3a2414 });
const KEN = person({ skin: 0xa8714c, hairC: 0x16110d, hair: "fade", beard: true, shirt: 0x1d1d20, apron: 0x2e2a26, pants: 0x2a2d36, lips: 0x7a4030, iris: 0x22150c });
const CLI = person({ skin: 0xd2a07c, hairC: 0x3b2a1f, hair: "short", shirt: 0xe8e4da, pants: 0x2a3550, lips: 0x9a5a48 });
const MIR = person({ skin: 0xc99a74, hairC: 0x1f1510, hair: "curly", shirt: 0x2f5560, pants: 0x2a2d36, lips: 0x8f5040, longSleeve: true });
// the client's cape (covers his body + arms in the chair)
const cape = mesh(new THREE.ConeGeometry(0.5, 0.82, 14, 1, true), M(0xe8e4da, { side: THREE.DoubleSide }), null, 0, 0.73, 0.07); // v2: longer (covers the knees)
CLI.arms.forEach((a) => { a.ua.visible = a.fa.visible = a.hand.visible = false; });
mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.04, 10), M(0xe8e4da), null, 0, 1.12, 0.02); // the collar

/* ---------------- v2: more people ---------------- */
// two waiting clients on the bench under the price board (they walk out at +5 KM, and are back in the gold)
const W1 = person({ skin: 0xd8a882, hairC: 0x2a1d16, hair: "short", shirt: 0x8a5a3a, pants: 0x2a2d36, lips: 0x9a5a48 });
const W2 = person({ skin: 0xb07a55, hairC: 0x15100c, hair: "fade", beard: true, shirt: 0x4f6a3a, pants: 0x30343c, lips: 0x7a4030 });
// v5: Senad, his stool and the phone-to-phone slide are gone (owner: too complex); the narrator shows the app on her own phone
// Mirza's pillow on the couch's left armrest (he lies back on it)
{ const pw = boxMM(-0.17, -0.07, -0.25, 0.17, 0.07, 0.25, M(0xd9cbb0)); pw.position.set(HX - 0.93, 0.74, -0.68); pw.rotation.z = -0.5; }
function setVis(P, on) {
  P.root.visible = on; P.legs.forEach((l) => { l.th.visible = l.sh.visible = l.foot.visible = on; });
  if (P !== CLI) P.arms.forEach((a) => { a.ua.visible = a.fa.visible = a.hand.visible = on; });
}

/* ---------------- props ---------------- */
// the price board on the back wall (right of the mirror): a canvas, redrawn only when the chalk changes
const BOARD = { x: 1.25, y: 1.72, w: 0.72, h: 0.57 };
const boardTex = canvasTex(480, 380, () => {});
let boardKey = "";
function drawBoard(write, wipe, pop = 0) {   // v5: pop = the last hit lands the "+5 KM" (1 on the hit → a spring settle to 0)
  const key = write.toFixed(3) + "|" + wipe.toFixed(3) + "|" + pop.toFixed(3); if (key === boardKey) return; boardKey = key;
  const { cv, g } = boardTex.userData, w = cv.width, h = cv.height;
  g.fillStyle = "#1e2a24"; g.fillRect(0, 0, w, h);
  g.strokeStyle = "#6b4a33"; g.lineWidth = 18; g.strokeRect(9, 9, w - 18, h - 18);
  g.fillStyle = "#F2EFE6"; g.textAlign = "center"; g.font = '800 50px "Plus Jakarta Sans", sans-serif'; g.fillText(Z.prices.head, w / 2, 82);
  g.font = '700 38px "Plus Jakarta Sans", sans-serif';
  Z.prices.rows.forEach(([n, pr], i) => { const y = 150 + i * 58; g.fillStyle = "rgba(242,239,230,.9)"; g.textAlign = "left"; g.fillText(n, 40, y); g.textAlign = "right"; g.fillText(pr, w - 40, y); });
  // "+5 KM" in gold chalk on its own line (revealed left → right while he writes), then wiped off (a faint smudge stays)
  const X0 = 40, X1 = 250, Y = 338;
  if (write > 0) { const sc = 1 + 0.45 * pop;
    g.save(); g.beginPath(); g.rect(0, Y - 90, write >= 1 ? w : X0 + (X1 - X0) * write, 130); g.clip(); g.translate(X0 + 105, Y - 22); g.rotate(-0.06); g.scale(sc, sc); g.translate(-105, 22);
    g.fillStyle = "#F2C46B"; g.textAlign = "left"; g.font = '800 62px "Plus Jakarta Sans", sans-serif'; g.fillText(Z.prices.plus, 0, 0); g.restore(); }
  if (wipe > 0) { const wx = X0 - 10 + (X1 - X0 + 30) * wipe; g.fillStyle = "#1e2a24"; g.fillRect(X0 - 14, Y - 66, wx - X0 + 14, 84); const sg = g.createLinearGradient(0, Y - 50, 0, Y + 6); sg.addColorStop(0, "rgba(242,239,230,0)"); sg.addColorStop(0.5, "rgba(242,239,230,.035)"); sg.addColorStop(1, "rgba(242,239,230,0)"); g.fillStyle = sg; g.fillRect(X0 - 14, Y - 50, wx - X0 + 14, 56); }
  boardTex.needsUpdate = true;
}
drawBoard(0, 0);
mesh(new THREE.PlaneGeometry(BOARD.w, BOARD.h), new THREE.MeshStandardMaterial({ map: boardTex, emissive: 0xffffff, emissiveMap: boardTex, emissiveIntensity: 0.22, roughness: 0.9 }), null, BOARD.x, BOARD.y, -1.585, false);
// the waiting bench under it
boxMM(0.9, 0.42, -1.42, 1.98, 0.48, -1.02, woodM); boxMM(0.92, 0, -1.4, 0.98, 0.42, -1.05, woodM); boxMM(1.9, 0, -1.4, 1.96, 0.42, -1.05, woodM);
// Mirza's coffee table (home) — his phone lies on it; a mug + remote around it
const P_T = V(HX - 0.05, 0.424, 0.42), P_S = V(0.58, 0.924, -1.37);
boxMM(HX - 0.42, 0.38, 0.2, HX + 0.32, 0.42, 0.66, M(0xb58a5e));
function grain(base, dark, seed) { const tx = canvasTex(512, 512, (g, w, h) => { const R = rng(seed); g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) { const y = R() * h, a = 0.05 + R() * 0.12; g.strokeStyle = `rgba(${dark},${a})`; g.lineWidth = 1 + R() * 3; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x * 0.01 + i) * (4 + R() * 6)); g.stroke(); }
  for (let i = 0; i < 4; i++) { g.fillStyle = `rgba(${dark},.08)`; g.fillRect(0, Math.floor(R() * 4) * 128, w, 2); } }); return tx; }
{ const tt = mesh(new THREE.PlaneGeometry(0.74, 0.46), new THREE.MeshStandardMaterial({ map: grain("#b8875a", "70,40,20", 21), roughness: 0.6 }), null, HX - 0.05, 0.4205, 0.43, false); tt.rotation.x = -Math.PI / 2; tt.receiveShadow = true; }
{ const tt = mesh(new THREE.PlaneGeometry(1.5, 0.4), new THREE.MeshStandardMaterial({ map: grain("#6b4a33", "25,14,8", 22), roughness: 0.55 }), null, 0, 0.9205, -1.4, false); tt.rotation.x = -Math.PI / 2; tt.receiveShadow = true; }
[[-0.39, 0.23], [0.29, 0.23], [-0.39, 0.63], [0.29, 0.63]].forEach(([x, z]) => boxMM(HX + x - 0.02, 0, z - 0.02, HX + x + 0.02, 0.38, z + 0.02, M(0x6b4a33)));
mesh(new THREE.CylinderGeometry(0.03, 0.028, 0.08, 12), M(0xe8e4da), null, P_T.x + 0.088, 0.46, P_T.z - 0.07);
mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.004, 12), M(0x3a2414), null, P_T.x + 0.088, 0.501, P_T.z - 0.07, false);
{ const r = boxMM(-0.018, -0.008, -0.07, 0.018, 0.008, 0.07, M(0x222226)); r.position.set(P_T.x - 0.085, 0.428, P_T.z + 0.03); r.rotation.y = 0.35; }
// around Kenan's phone on the station: a comb + a spray bottle cap
{ const cb = boxMM(-0.01, -0.004, -0.06, 0.01, 0.004, 0.06, M(0x1b1b1d)); cb.position.set(P_S.x - 0.075, 0.926, P_S.z + 0.02); cb.rotation.y = -0.4; }
mesh(new THREE.CylinderGeometry(0.02, 0.022, 0.12, 10), M(0x3f7a8a), null, P_S.x + 0.1, 0.98, P_S.z - 0.08);

/* v4: ONE rounded iPhone 16 Pro body for every phone (owner: never a sharp-cornered block), in the lib/iphone.js proportions
   (412 × 866 pt body, r 66; bezel 404 × 858, r 62; screen 390 × 844, r 55; 1 pt = 0.1738 mm): a titanium rounded slab with
   a soft bevel, black glass, and the screen = the REAL app screen (lib/phones.js, captured to frames by tools/capture-screens.mjs),
   so the same object is seen from the wide shot to the close-up. Local: x = width, y = towards the top, z = out of the screen. */
const PT = 0.0716 / 412, PH_D = 0.0083, PH_W = 390 * PT, PH_H = 844 * PT;
function rrShape(w, h, r) {
  const s_ = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s_.moveTo(x + r, y); s_.lineTo(x + w - r, y); s_.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s_.lineTo(x + w, y + h - r); s_.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s_.lineTo(x + r, y + h); s_.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s_.lineTo(x, y + r); s_.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s_;
}
function flatRR(w, h, r) {   // a rounded rectangle with 0..1 UVs over its box
  const g = new THREE.ShapeGeometry(rrShape(w, h, r), 14), pa = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < pa.count; i++) uv.setXY(i, (pa.getX(i) + w / 2) / w, (pa.getY(i) + h / 2) / h);
  return g;
}
const BEV = 0.0009;
const phoneBodyGeo = (() => { const g = new THREE.ExtrudeGeometry(rrShape(412 * PT - 2 * BEV, 866 * PT - 2 * BEV, 66 * PT - BEV), { depth: PH_D - 2 * BEV, bevelEnabled: true, bevelThickness: BEV, bevelSize: BEV, bevelSegments: 3, curveSegments: 14 });
  g.translate(0, 0, -(PH_D - 2 * BEV) / 2); g.computeVertexNormals(); return g; })();
const phoneTiM = new THREE.MeshStandardMaterial({ color: 0x77777c, metalness: 0.75, roughness: 0.32 });
const phoneBackM = new THREE.MeshStandardMaterial({ color: 0x3a3a3e, metalness: 0.2, roughness: 0.55 });
const phoneGlassM = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.18, metalness: 0.1 });
const bezelGeo = flatRR(404 * PT, 858 * PT, 62 * PT), screenGeo = flatRR(PH_W, PH_H, 55 * PT);
// v8 (owner: "weird lines at the phone's top-right corner, a rounded thing with lines above it"): in the phone close-up the polished
// rim's specular glint went far past the bloom threshold (1.8), and the bloom's 24 sparse taps (10–60 px) copied that thin bright
// curve 24 times around the corner: a fan of thin ghost arcs over her hair/neck. Her phone's rim is satin now (no glint over the
// threshold: one clean rounded edge); Kenan's and Mirza's phones keep the v7 material.
const phoneTiSatinM = new THREE.MeshStandardMaterial({ color: 0x77777c, metalness: 0.75, roughness: 0.55 });
function makePhone(tiM = phoneTiM) {
  const g = new THREE.Group(); scene.add(g);
  const body = new THREE.Mesh(phoneBodyGeo, [phoneBackM, tiM]); body.castShadow = true; body.receiveShadow = true; g.add(body);
  const bz = new THREE.Mesh(bezelGeo, phoneGlassM); bz.position.z = PH_D / 2 + 0.00006; g.add(bz);
  const tex = new THREE.Texture(); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const sm_ = new THREE.MeshBasicMaterial({ color: 0xffffff, map: tex });
  const scr = new THREE.Mesh(screenGeo, sm_); scr.position.z = PH_D / 2 + 0.00012; g.add(scr);
  return { g, sm: sm_, tex, cur: null };
}
/* the captured screen frames: assets/screens/<id>/NNN.jpg over the film-time window Phones.segments(c) (manifest checked) */
const SEQ = {};
{
  const want = window.Phones.segments(c), have = window.SCREENS || [];
  want.forEach((w) => { const h = have.find((x) => x.id === w.id); if (!h || Math.abs(h.t0 - w.t0) > 1e-3 || h.n !== w.n) console.error(`[ovb] assets/screens/${w.id} is stale: run node tools/capture-screens.mjs`); });
  await Promise.all(have.map(async (sq) => {
    const imgs = await Promise.all(Array.from({ length: sq.n }, (_, j) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = `assets/screens/${sq.id}/${String(j).padStart(3, "0")}.jpg`; })));
    SEQ[sq.id] = { t0: sq.t0, n: sq.n, imgs };
  }));
}
// (same size as the frames: a texture keeps the size of its first upload, so a smaller 'off' image left Kenan's screen black)
const blackImg = (() => { const cv = document.createElement("canvas"); cv.width = 780; cv.height = 1688; const g = cv.getContext("2d"); g.fillStyle = "#030303"; g.fillRect(0, 0, 780, 1688); return cv; })();
function showScreen(ph, id, t, off) {   // off = the screen is dark
  let im = blackImg;
  if (!off && SEQ[id]) { const q = SEQ[id]; im = q.imgs[clamp(Math.round((t - q.t0) * FPS), 0, q.n - 1)] || blackImg; }
  if (im !== ph.cur) { ph.tex.image = im; ph.tex.needsUpdate = true; ph.cur = im; }
}
const kPhone = makePhone(), mPhone = makePhone(), nPhone = makePhone(phoneTiSatinM);   // Kenan's (trolley), Mirza's, the narrator's
const FLAT = basisQ(V(0, 1, 0), V(0, 0, -1)); // lying screen up, its top towards the wall (−z)
const P_K = V(0.71, 0.93 + PH_D / 2, 0.6);   // v3: Kenan's phone lies on the trolley, in front of the chair
kPhone.g.position.copy(P_K); kPhone.g.quaternion.copy(FLAT);
/* v6 (owner: "he cuts with his fingers; the scissors go through his hand and point at the ceiling"). v5 aligned the scissors with
   his forearm 7 cm past the wrist while the hand was raised over the head: the blades pointed up and ran through the curled
   fingers. Now: real scissors held in his fist (the finger rings and shanks inside the curled fingers, the pivot just past the
   knuckles), the hand turned so the blades point at the client's hair, opening and closing on it (eased). v7: no comb. Scissors local: pivot at the origin, blades along +y, shanks + rings along −y; the blades open about local z. */
const scis = new THREE.Group(); scene.add(scis);
const bladeM = M(0xd8dce4, { metalness: 0.6, roughness: 0.3 }), ringM = M(0x1b1b1d);
/* v8 (owner: "the scissors still pass through his hand; hold them properly, fingers through the rings; keep where they are").
   v7 put the finger rings INSIDE his rig fist (rings 6.5 cm past the wrist, in the palm; the curled fingers ran through the
   shanks). Now the scissors are modelled as two crossing pieces (each: a blade on one side of the pivot, a shank + finger ring on
   the other), and his right hand is built around them (KGRIP below, in hand space): the ring finger through the still piece's ring,
   the thumb through the moving piece's ring, the index along the shank behind it, middle + little finger tucked under the rings.
   To make room the pivot sits 3.6 cm further from the wrist (0.106 → 0.142); the wrist is solved on the same line from the elbow
   through the blade point X, SC_TIP short of it, so the scissors themselves (pivot, blades, direction) are exactly where v7 had
   them. Pieces: [0] = the thumb piece (opens: rotation +b), [1] = the still piece (ring finger). Total opening as v7 (0.67 rad). */
const SC_BLADE = 0.085, SC_PIV = V(0, 0.142, 0.018);           // the pivot in hand space (v7: 0.106 = rings inside the palm)
const SC_TIP = SC_PIV.y + SC_BLADE;                             // wrist → blade tips along the hand
const SC_RING = [V(0.022, -0.040, -0.0015), V(-0.014, -0.044, 0.0015)];   // ring centres, pivot space ([0] thumb side = +x)
const SC_RR = 0.013, SC_RT = 0.0028;                            // ring radius / tube (hole ≈ 2.0 cm wide: a finger fits)
const blades = [-1, 1].map((s, i) => { const g = new THREE.Group(); scis.add(g);
  const b = mesh(new THREE.CylinderGeometry(0.0010, 0.0052, SC_BLADE, 4, 1), bladeM, g, 0, SC_BLADE / 2, s * 0.0015, false); b.scale.set(1, 1, 0.42);
  const R = SC_RING[i], top = R.clone().add(V(-Math.sign(R.x) * 0.004, SC_RR, 0));
  capsule(g, bladeM, V(0, -0.002, R.z), top, 0.0024).scale.set(1, 1, 0.6);                         // the shank: pivot → ring
  mesh(new THREE.TorusGeometry(SC_RR, SC_RT, 5, 12), ringM, g, R.x, R.y, R.z, false);
  return g; });
/* his right hand round the scissors, in hand space (y = wrist → pivot, z = the palm side, x = the thumb side) */
const KGRIP = new THREE.Group(); scene.add(KGRIP); KGRIP.visible = false;
const KSK = M(0xa8714c);
{ const pm = mesh(new THREE.CapsuleGeometry(0.03, 0.022, 3, 8), KSK, KGRIP, 0, 0.042, 0, false); pm.scale.set(1.05, 1, 0.5);   // the palm (as the rig's)
  const chain = (pts, r) => pts.slice(1).forEach((p, j) => capsule(KGRIP, KSK, pts[j], p, r[j]));
  const rc = SC_PIV.clone().add(SC_RING[1]);                                                     // the ring finger's ring
  chain([V(-0.008, 0.072, 0), V(-0.013, rc.y, -0.006), V(rc.x, rc.y, 0.036), V(rc.x, rc.y - 0.015, 0.041)], [0.0082, 0.0078, 0.0072]);   // ring finger: through it
  chain([V(-0.023, 0.07, 0), V(-0.025, 0.084, -0.004), V(-0.025, 0.076, 0.012), V(-0.024, 0.064, 0.016)], [0.0076, 0.0072, 0.0066]);      // little finger: tucked under
  chain([V(0.007, 0.072, 0), V(0.006, 0.085, -0.005), V(0.006, 0.078, 0.013), V(0.006, 0.066, 0.017)], [0.0082, 0.0078, 0.0072]);         // middle: tucked under
  chain([V(0.022, 0.072, 0), V(0.016, 0.104, 0.001), V(0.009, 0.128, 0.003), V(0.006, 0.137, 0.004)], [0.0082, 0.0076, 0.007]);          // index: along the shank, behind it
}
const KT_B = V(0.032, 0.034, 0.012), KT_A = 0.05, KT_P = 0.046, KT_D = 0.029;                       // the thumb: base, bone lengths
const kThumb = [capsule(KGRIP, KSK, V(0, 0, 0), V(0, KT_A, 0), 0.012), capsule(KGRIP, KSK, V(0, 0, 0), V(0, KT_P, 0), 0.0095), capsule(KGRIP, KSK, V(0, 0, 0), V(0, KT_D, 0), 0.0085)];
const placeCap = (m, A, B) => { m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, B.clone().sub(A).normalize()); };
function kenThumb(b0) {   // the thumb follows its ring as the piece opens: tip through the hole (front → back), two bones solved to it
  const rc = SC_RING[0].clone().applyAxisAngle(V(0, 0, 1), b0).add(SC_PIV);
  const F = rc.clone().add(V(0, 0, 0.017)), Tp = rc.clone().add(V(0, 0, -0.012));
  const r = ik(KT_B, F, KT_A, KT_P, V(0.6, -0.3, 0.8));
  placeCap(kThumb[0], KT_B, r.E); placeCap(kThumb[1], r.E, r.T); placeCap(kThumb[2], F, Tp);
  return { rc, F: r.T, E: r.E };
}
// v7 (owner: "the comb clips through his hand: drop it"): no comb; his left hand rests on the client's head
/* v4: low-poly hand parts built from capsules (a bone between two points) */
function capsule(parent, mat, A, B, r) {
  const d = B.clone().sub(A), L = Math.max(0.001, d.length() - 2 * r * 0.6);
  const m = mesh(new THREE.CapsuleGeometry(r, L, 3, 7), mat, parent, 0, 0, 0, false);
  m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); return m;
}
/* v4 (owner: "make the thumbs-up unmistakable"): Mirza's thumbs-up is a clear FIST seen from the side, four curled fingers
   stacked on the front, the thumb straight up on top; local: y = up, z = towards the camera, the wrist below. It replaces his
   left rig hand while it is up (the forearm ends in its wrist). */
const MSK = M(0xc99a74), MNAIL = M(0xe6bfa0);
const fistG = new THREE.Group(); scene.add(fistG); fistG.visible = false;
const FIST_WRIST = V(0.006, -0.062, -0.006);
{
  const b = mesh(new THREE.BoxGeometry(0.056, 0.074, 0.058), MSK, fistG, 0.004, -0.004, -0.004, false); b.scale.set(1, 1, 1);
  [[0.027, 0.046], [0.009, 0.05], [-0.009, 0.048], [-0.026, 0.042]].forEach(([y, len], i) => {
    capsule(fistG, MSK, V(-0.03 + 0.004 * i, y, 0.024), V(-0.03 + len, y, 0.03), 0.0118);
    capsule(fistG, MSK, V(-0.03 + 0.004 * i, y, 0.024), V(-0.034 + 0.004 * i, y - 0.004, -0.012), 0.0112);  // the knuckle turn
  });
  // v6 (owner: "hardly recognisable"): a longer, slimmer thumb standing clear of the fist (a gap over the knuckles), with a nail
  // v7 (owner: "the thumb is too big"): about a finger's size (radius 1.12 cm like the fingers' 1.18, ≈ 5 cm above the fist)
  capsule(fistG, MSK, V(0.024, 0.012, 0.0), V(0.019, 0.046, 0.002), 0.0125);          // the thumb's base (thenar)
  capsule(fistG, MSK, V(0.019, 0.04, 0.002), V(0.019, 0.088, 0.0), 0.0112);          // the thumb, straight up
  const nail = mesh(new THREE.BoxGeometry(0.012, 0.014, 0.004), MNAIL, fistG, 0.019, 0.085, 0.0115, false); nail.rotation.x = -0.08;
  capsule(fistG, MSK, V(0.004, -0.03, -0.004), FIST_WRIST, 0.028);                    // the wrist
}

/* ---------------- lip sync from the voice's letter times (the narrator's lines only) ---------------- */
const VOW = { a: [1, 0], e: [0.62, 0], i: [0.42, 0], o: [0.8, 0.8], u: [0.5, 1] };
function mouthAt(t) {
  let open = 0, round = 0, n = 0;
  for (const dt of [-0.045, -0.02, 0, 0.02]) {
    const tt = t + dt; let o = 0, r = 0;
    for (const id in T.lines) {
      const L = T.lines[id]; if (tt < L.start || tt > L.end) continue;
      let i = 0; while (i + 1 < L.times.length && L.times[i + 1] <= tt) i++;
      const ch = (L.text[i] || " ").toLowerCase();
      if (VOW[ch]) { o = VOW[ch][0]; r = VOW[ch][1]; }
      else if ("mbp".includes(ch)) o = 0;
      else if (/[a-zšđčćž]/.test(ch)) o = 0.22;
      if (tt > L.end - 0.08) o *= seg(L.end - tt, 0, 0.08);
    }
    open += o; round += r; n++;
  }
  return { open: (open / n) * 0.85, round: round / n };
}
const blinkAt = (t, list) => { let b = 0; for (const x of list) { const k = t - x; if (k > 0 && k < 0.16) b = Math.max(b, 1 - Math.abs(k - 0.06) / 0.1); } return clamp(b); };

/* ---------------- v3: ONE ROOM. No cut list: the camera moves between beats inside the shop (cams + MOVES below).
   The only dips (0.2 s down, 0.25 s up) are to Mirza's home (the only place outside the shop) and back. ---------------- */
const DIP_H = c.home + 0.2, DIP_A = c.arrive + 0.25;
const ALLB = [DIP_H, DIP_A];
const place = (t) => (t >= DIP_A ? "arrive" : t >= DIP_H ? "home" : "shop");
const dipAt = (t, list) => { let a = 1; for (const b of list) { if (t >= b - 0.2 && t < b) a = Math.min(a, (b - t) / 0.2); else if (t >= b && t < b + 0.25) a = Math.min(a, (t - b) / 0.25); } return sm(a); };
/* v5: the owner's clip — its measured hits (c.hits, film time) drive the light pulse, the nods, the camera kick and the type */
const HITS = c.hits || [];
const beatHit = (t) => { let v = 0; for (const h of HITS) { const k = t - h; if (k > -0.04 && k < 0.6) v = Math.max(v, k < 0 ? 1 + k / 0.04 : Math.exp(-k * 9)); } return v; };
const clipK = (t) => pulse(t, c.clipIn, c.clipEnd, 0.1, 0.3);

/* pose blending (a walk handing over to a standing pose etc.) */
function blendPose(A, B, k) {
  if (k <= 0) return A; if (k >= 1) return B;
  const o = Object.assign({}, B);
  const num = (a, b) => lerp(a ?? 0, b ?? 0, k), vec = (a, b) => a.clone().lerp(b, k);
  ["yaw", "lean", "twist", "side", "hy", "hp", "hr", "breath", "snip", "cutK"].forEach((f) => { o[f] = num(A[f], B[f]); });
  o.pos = A.pos.map((v, i) => lerp(v, B.pos[i], k));
  o.hands = A.hands.map((v, i) => vec(v, B.hands[i])); o.feet = A.feet.map((v, i) => vec(v, B.feet[i]));
  if (A.poles && B.poles) o.poles = A.poles.map((v, i) => vec(v, B.poles[i]).normalize());
  o.palm = [0, 1].map((i) => { const a = A.palm && A.palm[i], b = B.palm && B.palm[i]; return a && b ? vec(a, b).normalize() : k < 0.5 ? a || null : b || null; });
  o.handMode = k < 0.5 ? A.handMode : B.handMode;
  o.cutX = B.cutX || A.cutX; o.headL = B.headL || A.headL;
  o.face = {}; const fa = Object.assign({}, DEF_FACE, A.face), fb = Object.assign({}, DEF_FACE, B.face);
  for (const f of new Set([...Object.keys(fa), ...Object.keys(fb)])) o.face[f] = num(fa[f], fb[f]);
  return o;
}

/* ---------------- poses ---------------- */
// the narrator stands in the shop (front left): NA for the hook, then one side step to her right (screen left) on "Digni im cijene."
const NA = V(-0.45, 0, 1.5), NB = V(-0.75, 0, 1.55);
const narAt = (t) => { const p = sm(seg(t, c.step, c.stepEnd)); return V(lerp(NA.x, NB.x, p), 0, lerp(NA.z, NB.z, p)); };
/* v5: the phone shot. PHC = the camera that the held-out phone faces (a gentle push from her medium shot, it stays on her).
   Her phone: hidden behind her back (in her right hand) from handBackEnd, swung out round her right side and up toward the
   camera on "Aplikacija" (reveal → revealEnd), held there (a slow breath), lowered as the camera leaves her (lower). */
// v7 (owner: "the phone was NOT moved right"): the camera sits a touch lower and right, so her face is high and centred and the
// phone (held in front of her chest) is centred under it (x ≈ 600 of 1080); the type sits left of it, under her lips
const PHC = V(NB.x - 0.013, 1.42, NB.z + 1.05);   // straight in front of her, a level view: her face upper centre, the phone below it
const PH_YAW = 0;
// v6 (owner: phone a bit bigger, closer to the camera, more to the right, inside the safe area): she turns her chest a little toward
// her left (twist) so her right shoulder comes forward and the arm reaches further without stretching
const PH_HOLD = V(-0.002, 1.398, 0.60), PH_TWIST = 0.28;   // v7: centred in front of her chest (v6: −0.07, 1.452: left, by her cheek)
const narYaw = (t) => lerp(lerp(0, -0.22, sm(seg(t, c.turn, c.wideIn - 0.2))), PH_YAW, sm(seg(t, c.reveal - 0.1, c.revealEnd)));
const nLoc = (t, x, y, z) => V(x, 0, z).applyAxisAngle(UP, narYaw(t)).add(narAt(t)).setY(y);
const qFace = (n, up = UP) => basisQ(n, up.clone().sub(n.clone().multiplyScalar(up.dot(n))).normalize());
function narPhone(t) {   // → { pos, q, on }: on = the phone (and the grip) are in her hand
  const fw = V(Math.sin(narYaw(t)), 0, Math.cos(narYaw(t))), rt = V(-fw.z, 0, fw.x);   // rt = her RIGHT
  const back = nLoc(t, -0.05, 0.99, -0.19), side = nLoc(t, -0.36, 1.1, 0.18);
  const hold = nLoc(t, PH_HOLD.x, PH_HOLD.y + 0.004 * Math.sin(t * 2.2), PH_HOLD.z);   // v6: closer to the camera, higher, a touch right
  const qBack = qFace(rt.clone().multiplyScalar(-1).add(fw.clone().multiplyScalar(-0.4)).normalize());   // screen to her left/back: hidden
  const qHold = qFace(PHC.clone().sub(hold).normalize());
  const e = eio(seg(t, c.reveal, c.revealEnd)), lo = eio(seg(t, c.lower, c.lower + 0.7));
  let pos = bez(back, side, hold, e), q = qBack.clone().slerp(qHold, sm(seg(e, 0.15, 1)));
  if (lo > 0) { const low = nLoc(t, -0.2, 1.02, 0.28); pos = pos.lerp(low, lo); q = q.slerp(qFace(UP.clone().add(fw.clone().multiplyScalar(0.6)).normalize(), fw), lo); }
  return { pos, q, on: t >= c.handBackEnd };
}
const gripWrist = (np) => np.pos.clone().add(GRIP_WRIST.clone().applyQuaternion(np.q));
// the forearm's IK target: 4 cm behind and 1 cm under the grip's wrist (the sleeve capsule is 4 cm thick: ending exactly at the
// wrist its round end poked through the phone's face as a lump over the screen); the grip's own wrist capsule bridges the gap
const armTarget = (np) => gripWrist(np).add(V(0, 0, -0.04).applyQuaternion(np.q)).add(V(0, -0.01, 0));
function poseNarrator(t) {
  const mo = mouthAt(t), N = narAt(t), st = seg(t, c.step, c.stepEnd);
  const tk = 0;
  const brow = 0.9 * pulse(t, c.brows - 0.05, c.brows + 0.65, 0.12, 0.3) + 0.25 * pulse(t, c.hookWords[1] - 0.1, c.hookWords[1] + 0.4, 0.1, 0.2)
    + 0.5 * pulse(t, c.t3Words[0] - 0.1, c.t3Out, 0.15, 0.3) + 0.55 * pulse(t, c.hookWords[6] - 0.05, c.hookOut + 0.15, 0.12, 0.25)
    + 0.45 * pulse(t, c.revealEnd - 0.2, c.toKen + 0.4, 0.2, 0.3);                                  // v5: "look at this"
  const brow1 = pulse(t, c.brow1 - 0.05, c.reveal + 0.1, 0.12, 0.25);          // "Šalim se.": one eyebrow up, deadpan
  const nod = 0.05 * Math.sin(Math.max(0, t - 0.1) * 5.2) * pulse(t, 0.0, c.turn, 0.2, 0.3) + 0.04 * Math.sin((t - c.step) * 5) * pulse(t, c.step, c.hits[0], 0.2, 0.3)
    + 0.035 * beatHit(t) * clipK(t);                                           // v5: a small deadpan nod on the clip's hits
  const present = pulse(t, c.t3Words[0] - 0.1, c.walk + 0.3, 0.3, 0.35);   // her left hand opens toward the board behind her
  const look = sm(seg(t, c.toKen + 0.2, c.toKen + 0.7));                      // she glances at Kenan as the camera leaves her
  const hold = pulse(t, c.reveal, c.lower + 0.5, 0.5, 0.5);                   // the phone is out: she leans in a touch, smiles
  const sway = 0.02 * Math.sin(t * 1.7);
  // the side step: her right foot first, then the left one follows
  const fR = sm(seg(st, 0, 0.55)), fL = sm(seg(st, 0.4, 1));
  const footAt = (s, p, lift) => V(lerp(NA.x, NB.x, p) + s * 0.1, 0.04 + 0.05 * Math.sin(Math.PI * lift), lerp(NA.z, NB.z, p) + 0.04);
  // her right hand: at her side → behind her back (handBack, "Šalim se.") → the phone grip (its wrist) from handBackEnd
  const np = narPhone(t);
  const side = V(N.x - 0.25, 0.86, N.z + 0.06), behind = armTarget(narPhone(c.handBackEnd));
  const rHand = np.on ? armTarget(np) : side.clone().lerp(behind, eio(seg(t, c.handBack, c.handBackEnd)));
  const yaw = narYaw(t);
  return {
    pos: [N.x, 0.93 + 0.01 * Math.sin(Math.PI * st), N.z], yaw, lean: -0.02 + 0.07 * hold, twist: PH_TWIST * hold, side: 0.015 * Math.sin(t * 1.3) + 0.03 * Math.sin(Math.PI * st),
    hy: 0.04 * Math.sin(t * 1.1) * (1 - brow1) * (1 - hold) + 0.55 * look - (PH_TWIST - 0.02) * hold, hp: -0.04 + nod - 0.06 * pulse(t, c.brows - 0.05, c.brows + 0.6, 0.15, 0.3) - 0.03 * brow1 + 0.03 * hold,
    hr: 0.06 + sway * (1 - brow1) * (1 - hold) + 0.05 * brow1 - 0.05 * hold,
    face: { blink: blinkAt(t, [0.95, 2.25, c.push4 + 0.1, c.phoneIn + 0.6]), lx: lerp(0, 0.8, look), ly: 0, brow, brow1, open: mo.open, round: mo.round,
      smile: lerp(lerp(0.45 + 0.35 * pulse(t, c.brows, c.brows + 0.8, 0.15, 0.3), -0.1, brow1), 0.75, hold) },
    breath: 0.3 * Math.sin(t * 2.2),
    hands: [rHand, V(N.x + 0.24, 0.86, N.z + 0.06).lerp(V(N.x + 0.36, 1.02, N.z + 0.12), present)],
    // v8 (owner: "one hand is OK, the other is inverted"): her left hand hung palm-FORWARD (−0.2, 0.3, 1), so its splayed thumb lay
    // across the palm facing the camera; it is now the mirror of her right hand (palm toward the back of the thigh, thumb toward
    // the body). For the open-hand gesture to the board it turns palm-up the natural way (supination: back → out → up), never flips.
    palm: [V(0.2, 0, -1).normalize(), present > 0 ? bez(V(-0.2, 0, -1).normalize(), V(1, 0.3, -0.1).normalize(), V(0.2, 0.6, 0.8).normalize(), sm(seg(present, 0, 0.6))).normalize() : V(-0.2, 0, -1).normalize()],
    handMode: ["open", present > 0.3 ? "flat" : "open"],
    // v5: with the phone out the right elbow hangs down and out (a natural bend, never up)
    poles: [np.on ? V(-0.7, -1, -0.15).normalize() : V(-0.6, -1, -0.5), V(0.6, -1, -0.5)],
    feet: [footAt(-1, fR, seg(st, 0, 0.55)), footAt(1, fL, seg(st, 0.4, 1))], np,
  };
}
/* v7 (owner: "Kenan cutting looks like he's running"): v6 stood him beside the client, facing the camera, the head off his right
   shoulder: the right arm stretched out sideways, the left fist (comb) in front of his chest, leaning 0.2 rad: a runner's pose.
   Now he stands behind-right of the client FACING the head (a barber's stance): upright (lean 0.08), feet under the hips, the
   client's head K_HEAD in front of him (x = his left, z = forward), so both hands work at chest/shoulder height with the elbows
   down: the left palm rests on the crown, the right hand snips at the side of the hair. */
const CLIHEAD = V(0, 1.27, 0.0);
const KYAW = -0.85, K_HEAD = V(-0.02, 0, 0.56), P_L_UA = 0.29;
const KX = CLIHEAD.x - (K_HEAD.x * Math.cos(KYAW) + K_HEAD.z * Math.sin(KYAW)), KZ = CLIHEAD.z - (-K_HEAD.x * Math.sin(KYAW) + K_HEAD.z * Math.cos(KYAW));
const kLocal = (x, y, z) => V(x, y, z).applyAxisAngle(UP, KYAW).add(V(KX, 0, KZ));
const KB = V(0.6, 0, -1.1);                                                   // where he stands at the price board
/* v6/v7: the cut. X = where the blade tips work: on the side of the client's hair facing Kenan, above the ear, in the client's HEAD
   space (it moves with his head); it drifts slowly along the side between snips. The right wrist is solved in renderAt so the
   forearm line runs through X (the blades point at the hair); snip 0 = closed … 1 = open (a smooth cosine, never stepped).
   v7: no comb; LP = where his left palm rests on the client's head (head space: on the crown, a little to Kenan's side), LN = the
   palm's normal into the head; renderAt places the wrist so the palm lies on the hair and turns the hand to it. */
function kenanCut(t) {
  const n = V(0.75, 0.3 + 0.07 * Math.sin(t * 2 * Math.PI * 0.31), 0.5 + 0.12 * Math.sin(t * 2 * Math.PI * 0.19 + 1)).normalize();   // v7: the temple side (faces the camera)
  const X = V(0, 0.12, 0).add(n.multiplyScalar(0.124));
  const snip = 0.5 - 0.5 * Math.cos(t * 2 * Math.PI * 2.2);
  const R = kLocal(-0.2, 1.22, 0.26);                           // first guess for the wrist (refined in renderAt)
  const ln = V(0.3, 0.88, -0.35).normalize();                  // the palm sits on the back of the crown, toward his side
  const LP = V(0, 0.12, 0).add(ln.clone().multiplyScalar(0.137)), LN = ln.negate();
  const L = kLocal(0.02, 1.4, 0.4);                             // first guess (refined in renderAt)
  return { L, R, X, snip, LP, LN };
}
function kenanBoard(t) {
  const yaw = Math.PI, loc = (x, y, z) => V(x, y, z).applyAxisAngle(UP, yaw).add(V(KB.x, 0, KB.z));
  const X0 = BOARD.x - BOARD.w / 2 + (40 / 480) * BOARD.w, X1 = BOARD.x - BOARD.w / 2 + (250 / 480) * BOARD.w, Yw = BOARD.y + BOARD.h / 2 - (325 / 380) * BOARD.h;
  const w = seg(t, c.write, c.writeEnd), wp = seg(t, c.wipe, c.wipeEnd), wiping = t >= c.wipe - 0.35;
  let R;
  if (!wiping) { R = V(lerp(X0, X1, w), Yw + 0.03 * Math.sin(w * 18) * (w > 0 && w < 1 ? 1 : 0), -1.53);
    R.lerp(loc(-0.22, 1.05, 0.2), 1 - sm(seg(t, c.write - 0.35, c.write)));
    R.lerp(loc(-0.2, 1.0, 0.15), sm(seg(t, c.writeEnd + 0.1, c.writeEnd + 0.45))); }
  else { R = V(lerp(X0 - 0.02, X1 + 0.04, wp), Yw + 0.02 * Math.sin(wp * 22), -1.535);
    R.lerp(loc(-0.2, 1.0, 0.15), (1 - sm(seg(t, c.wipe - 0.3, c.wipe))) + sm(seg(t, c.wipeEnd + 0.05, c.wipeEnd + 0.35))); }
  const turn = t >= c.wipeEnd ? 0 : sm(seg(t, c.walk + 0.15, c.walk + 0.45)) * (1 - sm(seg(t, c.walkEnd - 0.1, c.walkEnd + 0.2)));
  const grin = t >= c.wipeEnd;
  return { pos: [KB.x, 0.93, KB.z], yaw, lean: 0.02, twist: -0.35 * turn, hy: -0.15 - 0.55 * turn, hp: lerp(-0.12, 0.05, turn) + 0.07 * beatHit(t) * clipK(t), hr: 0.03 * beatHit(t) * clipK(t),
    face: { blink: blinkAt(t, [c.write - 0.4, c.wipe - 0.5]), lx: -0.6 * turn, ly: 0, brow: grin ? 0.5 * turn : -0.6 * turn, smile: grin ? 0.9 * turn : -0.3 * turn, open: grin ? 0.2 * turn : 0.35 * turn, round: grin ? 0 : 0.8 },
    hands: [R, loc(0.24, 0.86, 0.04)], handMode: [wiping ? "flat" : "grip", "grip"], palm: [V(0, 0, -1), null],
    poles: [V(1, -0.6, 0.3), V(-0.8, -0.8, 0.2)], feet: [loc(-0.11, 0.04, 0.02), loc(0.11, 0.04, 0.04)], breath: 0.25 * Math.sin(t * 2), snip: 0 };
}
let kPocket = 0;   // 0 = the scissors are in his hand, 1 = in the apron pocket (set per frame by poseKenan)
function poseKenan(t, pl) {
  // v7: feet under the hips (no stride), elbows hang down and a little out
  const base = { pos: [KX, 0.93, KZ], yaw: KYAW, feet: [kLocal(-0.1, 0.04, 0.0), kLocal(0.1, 0.04, 0.02)], kneePole: V(0, 0.2, 1).applyAxisAngle(UP, KYAW), breath: 0.25 * Math.sin(t * 2), poles: [V(-0.5, -1, -0.2).applyAxisAngle(UP, KYAW), V(0.9, -0.7, 0.1).applyAxisAngle(UP, KYAW)] };
  kPocket = 0;
  if (pl !== "shop" || t >= c.kBackEnd) {
    // cutting (v07, the arrival); v5: he walked back to the chair (soft, behind her) after wiping the +5
    const k = kenanCut(t);
    const g1 = pulse(t, c.dbl1, c.dbl1 + 0.4, 0.1, 0.14), g2 = sm(seg(t, c.dbl2, c.dbl2 + 0.12));
    const look = pl === "arrive" ? Math.max(g1 * 0.7, g2) : 0;
    return Object.assign(base, { lean: 0.08, twist: -0.15 + 0.2 * look, hy: lerp(0.0, 1.05, look), hp: lerp(0.38, 0.0, look), hr: 0.04 * Math.sin(t * 1.4),
      face: { blink: blinkAt(t, [c.kenIn + 0.5, c.arrive + 0.3]), lx: lerp(-0.2, 0.6, look), ly: lerp(-0.8, 0, look), brow: lerp(0.2, 1, g2 * (pl === "arrive" ? 1 : 0)), smile: lerp(0.75, 0.5, g2), open: 0.3 * g2 },
      hands: [k.R, k.L], handMode: ["grip", "open"], palm: [V(0, -1, 0), V(0, -1, 0)], snip: k.snip, cutX: k.X, cutK: 1, headL: k });
  }
  // v4: in the hook he is already cutting (relaxed, a small nod); then he walks to the board during the move to the wide
  const k = kenanCut(t);
  const shopP = Object.assign(base, { lean: 0.08, twist: -0.15, hy: 0.0, hp: 0.38, hr: 0.04 * Math.sin(t * 1.4),
    face: { blink: blinkAt(t, [1.3]), lx: -0.2, ly: -0.8, brow: 0.2, smile: 0.5 },
    hands: [k.R, k.L], handMode: ["grip", "open"], palm: [V(0, -1, 0), V(0, -1, 0)], snip: k.snip, cutX: k.X, cutK: 1, headL: k });
  if (t < c.kWalk) return shopP;
  // he walks from the chair to the price board while the camera moves to the wide; the scissors go into his apron pocket
  const wk = walker(V(KX, 0, KZ), KB, c.kWalk + 0.05, c.kWalkEnd, t, { yaw0: KYAW + Math.PI * 2, yawEnd: Math.PI });
  const pk = pulse(t, c.kWalk + 0.08, c.kWalk + 0.7, 0.25, 0.25);
  kPocket = sm(seg(t, c.kWalk + 0.08, c.kWalk + 0.33));
  const pocket = V(-0.08, 0.02, 0.15).applyAxisAngle(UP, wk.yaw).add(V(...wk.pos));   // the apron pocket (pure: from this frame's pose)
  const walkP = Object.assign(wk, { hy: 0, hp: 0.05, hr: 0, twist: 0, face: { smile: 0.4, brow: 0.3, blink: blinkAt(t, [c.kWalk + 0.2]) }, handMode: ["grip", "grip"], breath: 0.3 * Math.sin(t * 2) });
  walkP.hands = [walkP.hands[0].clone().lerp(pocket, pk), walkP.hands[1]];
  let P = blendPose(shopP, walkP, sm(seg(t, c.kWalk, c.kWalk + 0.3)));
  if (t > c.kWalkEnd - 0.1) P = blendPose(P, kenanBoard(t), sm(seg(t, c.kWalkEnd - 0.1, c.kWalkEnd + 0.3)));
  kPocket = t > c.kWalk + 0.33 ? 1 : kPocket;
  if (t > c.kBack - 0.1) {   // v5: back to the chair after the wipe; the scissors come out of the pocket as he arrives
    const wb = walker(KB, V(KX, 0, KZ), c.kBack, c.kBackEnd - 0.15, t, { yaw0: Math.PI, yawEnd: KYAW });
    const wbP = Object.assign(wb, { hy: 0, hp: 0.05, hr: 0, twist: 0, face: { smile: 0.6, brow: 0.2, blink: blinkAt(t, [c.kBack + 0.3]) }, handMode: ["grip", "grip"], breath: 0.3 * Math.sin(t * 2) });
    P = blendPose(P, wbP, sm(seg(t, c.kBack - 0.1, c.kBack + 0.25)));
    P = blendPose(P, shopP, sm(seg(t, c.kBackEnd - 0.4, c.kBackEnd)));
    kPocket = 1 - sm(seg(t, c.kBackEnd - 0.35, c.kBackEnd - 0.05));
  }
  return P;
}
function poseClient(t) {
  const after = t >= c.kBackEnd || t >= DIP_H;
  if (after) return { pos: [0, 0.6, 0.0], yaw: 0, lean: -0.06, hy: 0.0, hp: 0.06, hr: 0, face: { blink: 0.45, smile: 0.6, ly: -0.2 },
    hands: [V(-0.15, 0.72, 0.15), V(0.15, 0.72, 0.15)], feet: [V(-0.09, 0.2, 0.48), V(0.09, 0.2, 0.48)], kneePole: V(0, 1, 1) };
  // bored (slumped, half-lidded, looking off) → v5: the owner's clip: he nods on its hits (the joke) → after it, pleased
  const song = pulse(t, c.hits[0] - 0.15, c.clipEnd + 0.4, 0.15, 0.35);
  const bob = beatHit(t) * song;
  return { pos: [0, 0.6, 0.0], yaw: 0, lean: lerp(-0.12, -0.04, song), hy: lerp(0.35 + 0.05 * Math.sin(t * 0.7), 0.05, song), hp: lerp(0.1, -0.08, song) + 0.16 * bob, hr: lerp(0.1, 0.04, song),
    face: { blink: Math.max(blinkAt(t, [0.6, 9.0]), lerp(0.5, 0.15, song)), lx: lerp(0.8, 0, song), ly: lerp(-0.3, 0.1, song), brow: lerp(-0.4, 0.5, song), smile: lerp(-0.35, 0.5, song), open: 0.4 * bob, round: 0.3 },
    hands: [V(-0.15, 0.72, 0.15), V(0.15, 0.72, 0.15)], feet: [V(-0.09, 0.2, 0.48), V(0.09, 0.2, 0.48)], kneePole: V(0, 1, 1) };
}
// a walk: from → to over [t0, t1] (stand-up first when sit is set), feet stepping, arms swinging, facing the way it goes
function walker(from, to, t0, t1, t, o = {}) {
  const st = o.sit ? sm(seg(t, t0, t0 + 0.3)) : 1, w0 = o.sit ? t0 + 0.22 : t0;
  const p = seg(t, w0, t1), pe = o.sit ? p * p * (1.4 - 0.4 * p) : sm(p);
  const pos = from.clone().lerp(to, pe), d = to.clone().sub(from);
  let yawW = Math.atan2(d.x, d.z); const y0 = o.yaw0 ?? 0;
  while (yawW - y0 > Math.PI) yawW -= 2 * Math.PI; while (yawW - y0 < -Math.PI) yawW += 2 * Math.PI;
  const yaw = lerp(y0, yawW, sm(seg(t, w0 - 0.1, w0 + 0.15)));
  let yE = o.yawEnd; if (yE != null) { while (yE - yaw > Math.PI) yE -= 2 * Math.PI; while (yE - yaw < -Math.PI) yE += 2 * Math.PI; }
  const yawE = yE != null ? lerp(yaw, yE, sm(seg(t, t1 - 0.1, t1 + 0.3))) : yaw;
  const amp = Math.min(1, 5 * p, 5 * (1 - p)) * (p > 0 && p < 1 ? 1 : 0), ph = (pe * d.length()) / 0.62 * Math.PI;
  const fw = V(Math.sin(yawE), 0, Math.cos(yawE)), rt = V(-Math.cos(yawE), 0, Math.sin(yawE)); // rt = the character's RIGHT (local −x)
  const seatY = 0.6, standY = 0.93 + 0.018 * Math.abs(Math.sin(ph)) * amp;
  const P = V(pos.x, lerp(seatY, standY, st), pos.z).add(fw.clone().multiplyScalar(lerp(-0.12, 0, st)));
  const foot = (s) => { const sw = Math.sin(ph + (s > 0 ? 0 : Math.PI)); const base = V(pos.x, 0.04, pos.z).add(rt.clone().multiplyScalar(s * 0.1));
    const seatF = base.clone().add(fw.clone().multiplyScalar(0.4)).setY(0.04);
    const f = base.add(fw.clone().multiplyScalar(0.17 * amp * sw)).setY(0.04 + 0.07 * amp * Math.max(0, Math.cos(ph + (s > 0 ? 0 : Math.PI))));
    return seatF.lerp(f, st); };
  const hand = (s) => P.clone().add(rt.clone().multiplyScalar(s * lerp(0.13, 0.23, st))).add(V(0, lerp(0.02, -0.12, st), 0)).add(fw.clone().multiplyScalar(-0.13 * amp * Math.sin(ph + (s > 0 ? 0 : Math.PI)) + (1 - st) * 0.3));
  return { pos: [P.x, P.y, P.z], yaw: yawE, lean: lerp(-0.12, 0.06 * amp, st), feet: [foot(1), foot(-1)], hands: [hand(1), hand(-1)], footYaw: yawE,
    kneePole: fw.clone().add(V(0, 0.3, 0)), poles: [rt.clone().multiplyScalar(0.3).add(V(0, -0.5, 0)).sub(fw), rt.clone().multiplyScalar(-0.3).add(V(0, -0.5, 0)).sub(fw)] };
}
const BENCH = [V(1.2, 0, -1.08), V(1.64, 0, -1.08)], EXIT = [V(2.0, 0, 0.95), V(2.1, 0, 0.55)];
const benchBack = (t) => t >= c.phoneIn && t < DIP_H || t >= DIP_A;   // off-frame, while the camera is close on her phone, the bench fills up again
function poseWaiting(i, t) {
  const happy = benchBack(t);
  const face = happy ? { smile: 0.6, blink: blinkAt(t, [c.kenIn + 0.3 + i, c.arrive + 0.6 - i * 0.3]), brow: 0.2 } : { smile: -0.25, blink: Math.max(0.35, blinkAt(t, [c.write - 0.3 + i * 0.4])), brow: -0.3 + 0.9 * pulse(t, c.writeEnd - 0.2, c.walk + 0.2, 0.15, 0.1), open: 0.5 * pulse(t, c.writeEnd - 0.1, c.walk + 0.1, 0.1, 0.1), round: 1 };
  const look = pulse(t, c.write + 0.1, c.walk + 0.2, 0.2, 0.15);   // they look up at the board while he writes
  const w = happy ? walker(BENCH[i], BENCH[i], 0, 1, -1, { sit: true }) : walker(BENCH[i], EXIT[i], c.walk + i * 0.05, c.walkEnd, t, { sit: true });
  return Object.assign(w, { hy: happy ? 0.1 * Math.sin(t + i) : -0.25 * look * (i ? 1.2 : 0.8), hp: happy ? 0 : -0.35 * look, hr: 0, face, handMode: ["open", "open"] });
}
/* v5 (owner): "Aplikacija za salon." — the narrator stretches her RIGHT arm out toward the camera holding her phone, the screen
   facing the camera. The grip is built in the phone's own space (it never slides): her palm on the back, the thumb round the
   edge on the camera's right (her left = the inner side of a right hand shown palm-forward) onto the frame, four fingertips
   curled over the other edge. The rig's right hand is hidden while the grip is on; the forearm ends in the grip's wrist.
   Phone local: x = screen right (as the camera sees it), y = the phone's top, z = out of the screen. */
const NSK = M(0xc98f6c), NNAIL = M(0xe2b39a);
const SXG = -1;   // the mirror of v4's left-hand grip (Senad's): a right hand
const GRIP_WRIST = V(SXG * -0.016, -0.083, -0.024);
// v6: the same right-hand grip is built on Mirza's phone too (v5: his rig fist sat on the phone and clipped through it)
function makeGrip(phone, NSK, NNAIL) {
  const gripN = new THREE.Group(); phone.g.add(gripN);
  const X = (x) => SXG * x, hw = 412 * PT / 2, zb = -PH_D / 2, v = (x, y, z) => V(X(x), y, z);
  // v8 (owner: "the hand holding the phone has a rectangular block for a palm"): the palm was a 5.6 × 7.4 × 2.2 cm box; it is a
  // rounded palm now (a flattened capsule, like the rig hands' palms: the same build as every other hand in the film) with a soft
  // heel, lying on the phone's back; the fingers, thumb and wrist are unchanged
  const palm = mesh(new THREE.CapsuleGeometry(0.026, 0.026, 4, 10), NSK, gripN, X(-0.01), -0.038, zb - 0.011, false); palm.scale.set(1.05, 1, 0.38); palm.rotation.z = SXG * 0.12;
  mesh(new THREE.SphereGeometry(0.019, 8, 6), NSK, gripN, X(-0.018), -0.066, zb - 0.012, false).scale.set(1.1, 0.8, 0.55);   // the heel of the hand
  capsule(gripN, NSK, v(-0.03, -0.08, zb - 0.01), v(-hw - 0.004, -0.06, zb + 0.001), 0.013);              // the heel of the thumb (thenar)
  capsule(gripN, NSK, v(-hw - 0.004, -0.06, zb + 0.001), v(-hw - 0.002, -0.045, PH_D / 2 + 0.003), 0.0095);  // the thumb, round the edge
  capsule(gripN, NSK, v(-hw - 0.002, -0.045, PH_D / 2 + 0.003), v(-hw + 0.006, -0.032, PH_D / 2 + 0.004), 0.0088); // its tip, over the frame
  const tn = mesh(new THREE.BoxGeometry(0.008, 0.009, 0.002), NNAIL, gripN, X(-hw + 0.005), -0.034, PH_D / 2 + 0.0085, false); tn.rotation.z = SXG * -0.55;
  // four fingers run along the back and curl over the other edge: the tips sit over the frame
  [[-0.058, 0.9], [-0.038, 1], [-0.018, 1], [0.002, 0.92]].forEach(([y, k]) => {
    const x0 = -0.008, xe = hw + 0.004;
    capsule(gripN, NSK, v(x0, y - 0.006, zb - 0.012), v(xe - 0.004, y, zb - 0.006), 0.0085 * k);
    capsule(gripN, NSK, v(xe - 0.004, y, zb - 0.006), v(xe + 0.001, y + 0.002, zb + 0.003), 0.008 * k);
    capsule(gripN, NSK, v(xe + 0.001, y + 0.002, zb + 0.003), v(hw - 0.0015, y + 0.003, PH_D / 2 + 0.0035), 0.0072 * k);
  });
  capsule(gripN, NSK, v(-0.014, -0.06, zb - 0.014), GRIP_WRIST, 0.026);                                  // the wrist
  return gripN;
}
const gripN = makeGrip(nPhone, NSK, NNAIL);
// Mirza at home: lying back on the couch, head on the pillow, his left leg up on the back of the couch, left hand behind his head,
// the phone in his right hand; the reminder lands, "oh right", thumbs up (the left hand comes out from behind his head)
const HOME_CAM_ = V(HX - 0.45, 1.6, 2.05);
const MY = V(-0.8, 0.6, 0), MZ = V(0.6, 0.8, 0).multiplyScalar(Math.cos(0.85)).add(V(0, 0, Math.sin(0.85))).normalize(), MX = MY.clone().cross(MZ).normalize();
const MQ = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(MX, MY, MZ));
const MP = V(HX - 0.32, 0.58, -0.66);
const mLocal = (x, y, z) => MP.clone().add(MX.clone().multiplyScalar(x)).add(MY.clone().multiplyScalar(y)).add(MZ.clone().multiplyScalar(z));
const FOOTQ = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, 0, -1), V(-0.95, 0.3, 0).normalize(), V(0.3, 0.95, 0).normalize()));
/* v7 (owner: "the wrist of the phone hand looks like it'll break"): the phone arm is built from the elbow out. His right elbow rests
   on the couch beside his waist (on the upper arm's sphere round the shoulder, so the IK lands exactly there), the forearm angles
   up off his body, and the phone continues the forearm (wrist straight: the grip's long axis = the forearm), its screen turned to
   his eyes as far as that allows (palm behind it, thumb and fingers over the edges). */
const M_SH = (s_) => mLocal(s_ * 0.19, 0.44, 0);                       // his shoulders (torso = pelvis frame, no lean/twist)
const lvec = (x, y, z) => MX.clone().multiplyScalar(x).add(MY.clone().multiplyScalar(y)).add(MZ.clone().multiplyScalar(z)).normalize();
const M_EL = M_SH(-1).add(lvec(-0.25, -0.95, 0.12).multiplyScalar(0.29));   // the right elbow, resting on his side by the waist
const M_FA = lvec(0.3, 0.45, 0.84);                                     // the forearm: up off his body (elbow ≈ 65°)
const M_WR = M_EL.clone().add(M_FA.clone().multiplyScalar(0.27));       // the forearm's end (the IK target)
/* v10 (owner: "Mirza's phone hand: the wrist is twisted, parts in front, parts behind, like he's breaking his bones"). Root cause:
   his phone hand was the narrator's grip (makeGrip) re-used: a hand whose fingers run ACROSS the phone (sideways) while its wrist
   sits under the phone's bottom edge (a 90° bend inside the hand), and to keep the round end of the 4 cm sleeve out of the phone
   the forearm was ended 4 cm BEHIND the grip's wrist (armTarget's offset) and 1 cm lower: the hand sat beside the sleeve, its
   wrist capsule ran from in front of the sleeve to behind it.
   Now the hand is built FROM the forearm, like every rig hand: its wrist is on the forearm's axis at the sleeve's end
   (M_WR + 3 cm, inside the cuff), the palm continues that axis (bent back 10°, toward the little finger 10°: ≈ 14° in all), the
   phone lies on the palm (screen to his eyes), turned 38° in the palm's plane so the four fingers cross its back and curl over
   the far long edge, the thumb lies along the near long edge and its tip comes over the frame. The phone's pose comes from the
   hand (not the other way round). Hand frame H: origin = the wrist, y = wrist → knuckles, z = the palm's normal (toward the
   phone), x = the thumb side (a right hand). */
const MH_IN = 0.03, MH_EXT = 0.175, MH_ULN = 0.175, MH_PHI = 0.66, MH_PT = 0.015;   // wrist inside the cuff, extension, ulnar dev., phone turn, palm half-thickness
const MH_C = [0.016, 0.1];                                              // the phone's centre in the palm plane (hand x, y)
const mHandFrame = () => {
  const y0 = M_FA.clone(), W = M_WR.clone().add(y0.clone().multiplyScalar(MH_IN));
  const eye = mLocal(0, 0.72, 0.1), e = eye.sub(W).normalize(), z0 = e.sub(y0.clone().multiplyScalar(e.dot(y0))).normalize(), x0 = y0.clone().cross(z0).normalize();
  const q0 = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x0, y0, z0));
  // the wrist: extension (y toward the back of the hand, −z) about x, then ulnar deviation (y toward the little finger, −x) about z
  const qb = new THREE.Quaternion().setFromEuler(new THREE.Euler(-MH_EXT, 0, MH_ULN, "XYZ"));
  const q = q0.clone().multiply(qb);
  return { W, q, y0 };
};
// the phone in the hand frame: turned by −φ about z (its top toward the thumb side), its back on the palm
const MH_PQ = new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), -MH_PHI), MH_PP = V(MH_C[0], MH_C[1], MH_PT + PH_D / 2);
const mPhonePose = () => {
  const H = mHandFrame();
  return { pos: H.W.clone().add(MH_PP.clone().applyQuaternion(H.q)), q: H.q.clone().multiply(MH_PQ), H };
};
const MPH = () => mPhonePose().pos;
const MSK2 = M(0xc99a74), MNAIL2 = M(0xe6bfa0);
/* the hand, built in H (the rig hand's build: a flattened-capsule palm, capsule fingers, a capsule thumb with a nail) */
const mHand = new THREE.Group(); scene.add(mHand);
const mHandParts = [];
{
  const cap = (A, B, r) => { const m = capsule(mHand, MSK2, A, B, r); mHandParts.push({ m, A, B, r }); return m; };
  const m = V(Math.cos(MH_PHI), -Math.sin(MH_PHI), 0), u = V(Math.sin(MH_PHI), Math.cos(MH_PHI), 0);   // the phone's x (screen right) and y (top) in H
  const hw = 404 * PT / 2, zB = MH_PT, zF = MH_PT + PH_D;                   // the phone's half width, back, front (H z)
  const ph = (px, py, z) => V(MH_C[0], MH_C[1], 0).add(m.clone().multiplyScalar(px)).add(u.clone().multiplyScalar(py)).setZ(z);   // phone-plane point → H
  const pl = (P) => { const d = P.clone().setZ(0).sub(V(MH_C[0], MH_C[1], 0)); return [d.dot(m), d.dot(u)]; };              // H → phone plane
  // the wrist (on the forearm's axis, its upper end inside the palm's heel) + the palm (the rig palm: 0.03 capsule, z × 0.5)
  cap(V(0, -0.032, 0), V(0, 0.014, 0), 0.027).scale.set(1, 1, 0.58);   // flattened like the palm (z × 0.58): a wrist, not a pole
  const palm = mesh(new THREE.CapsuleGeometry(0.03, 0.022, 3, 8), MSK2, mHand, 0, 0.042, 0, false); palm.scale.set(1.05, 1, 0.5);
  // four fingers: knuckles across the palm's top, the first bone along the phone's back toward its far (screen-left) edge, then
  // round the edge, the tip over the frame. j = 0 index (thumb side) … 3 little finger
  [[0.0235, 1], [0.008, 1.04], [-0.008, 1], [-0.0235, 0.88]].forEach(([x, k], j) => {
    const K = V(x, 0.078 - 0.004 * Math.abs(j - 1.2), 0.004);
    const [kx, ky] = pl(K), r = 0.0084 * k;
    // the first bone leaves the knuckle toward the edge (perpendicular to it, leaning a little to the phone's top), lying on the
    // back; then the finger bends round the edge on a circle (45° steps, so no straight piece cuts through the phone's corners)
    // and its tip lies over the frame
    const ey = ky + 0.22 * (kx + hw) + 0.004 * (1.5 - j), r2 = r * 0.95 + 0.0004, r3 = r * 0.86 + 0.0004, s2 = 0.7071;
    const P = [K, ph(-hw + 0.001, ey, zB - r - 0.0002), ph(-hw - s2 * r2, ey + 0.0005, zB - s2 * r2), ph(-hw - r2, ey + 0.001, zB), ph(-hw - r3, ey + 0.002, zF),
      ph(-hw - s2 * r3, ey + 0.0025, zF + s2 * r3), ph(-hw, ey + 0.003, zF + r3), ph(-hw + 0.0045, ey + 0.0035, zF + r3)];
    const R = [r, r * 0.95, r * 0.95, r * 0.95, r * 0.86, r * 0.86, r * 0.86];
    for (let i = 0; i < 7; i++) cap(P[i], P[i + 1], R[i]);
    mHandParts[mHandParts.length - 1].tip = true;
  });
  // the thumb: from the heel of the hand (thenar) up along the near (screen-right) edge, then round it, its tip over the frame
  const T0 = V(0.024, 0.014, 0.004), [, ty] = pl(T0), q1 = 0.0112, q2 = 0.0098, q3 = 0.0088 + 0.0004, s3 = 0.7071;
  const TP = [T0, ph(hw + q1 + 0.0004, ty + 0.03, zB + PH_D / 2), ph(hw + q2 + 0.0004, ty + 0.05, zB + PH_D / 2 + 0.001), ph(hw + q3, ty + 0.056, zF),
    ph(hw + s3 * q3, ty + 0.06, zF + s3 * q3), ph(hw, ty + 0.064, zF + q3), ph(hw - 0.005, ty + 0.07, zF + q3)];
  const TR = [0.0118, 0.0098, 0.0088, 0.0088, 0.0088, 0.0088];
  for (let i = 0; i < 6; i++) cap(TP[i], TP[i + 1], TR[i]);
  const T2 = TP[5], T3 = TP[6];
  const n = mesh(new THREE.BoxGeometry(0.007, 0.009, 0.002), MNAIL2, mHand, 0, 0, 0, false);
  n.position.copy(T3.clone().lerp(T2, 0.3)).setZ(zF + q3 + 0.0082); n.quaternion.setFromUnitVectors(V(0, 1, 0), T3.clone().sub(T2).setZ(0).normalize());
}
const HOME_CAM = HOME_CAM_;
/* v7 (owner: "the thumbs-up arm is a Z, the thumb too big, the hand inverted"): one simple bend. The upper arm goes out from his
   left shoulder (about level, over his chest toward the camera), the forearm stands vertical, the fist on top: a LEFT fist (the model
   mirrored), side-on to the camera, its palm side (the curled fingertips, the thumb's root) toward his face, the thumb straight
   up. The rise is one eased move of the two bones' directions (behind his head → that pose), so nothing stretches or sweeps. */
const M_U1 = V(0.45, -0.14, 0.85).normalize();   // the upper arm a touch below level (the fist clears the top UI zone)
/* v8 (owner: "the forearm is a perfect still tower: tilt it slightly right, angle the wrist, natural"): the forearm leans 15° to the
   screen's right (in the plane facing the home camera) and sways a little once it is up; the wrist bends back 11° toward
   vertical so the thumb still points up (see renderAt). */
const M_TILT = 0.26, M_CR = (() => { const f = V(HX - 0.5, 0.56, -0.75).sub(V(HX - 0.45, 1.62, 2.2)).normalize(); return f.cross(UP).normalize(); })();   // the home camera's right
const mF1 = (a) => UP.clone().multiplyScalar(Math.cos(a)).add(M_CR.clone().multiplyScalar(Math.sin(a)));
let M_F1 = mF1(M_TILT);
const slerpDir = (a, b, k) => { const q = new THREE.Quaternion().setFromUnitVectors(a, b); return a.clone().applyQuaternion(new THREE.Quaternion().slerp(q, k)); };
function mThumbArm(s_, behind, pole0, tilt = M_TILT) {
  M_F1 = mF1(tilt);
  const S = M_SH(1), r0 = ik(S, behind, 0.29, 0.27, pole0);
  const u0 = r0.E.clone().sub(S).normalize(), f0 = r0.T.clone().sub(r0.E).normalize();
  /* v8 (owner: the rise; v7's 2–3 frames where the elbow tightens and the fist arrives tilted). v7 turned the whole arm about the
     shoulder by the shortest rotation: that path carried the hand ≈ 12 cm over its end height, so v7 pulled the hand down and the
     IK folded the elbow (≈ 66°) for those frames, and the fist swept over his head pointing sideways. Now the rise is a swing +
     twist: the upper arm swings from behind his head to over his chest (shortest turn about the shoulder), the forearm turns about
     the upper arm by one eased angle, and the elbow angle goes straight from its start to its end value (no fold, no cap). */
  const sw = new THREE.Quaternion().setFromUnitVectors(u0, M_U1);
  const Qs = new THREE.Quaternion().identity().slerp(sw, s_);
  const u = u0.clone().applyQuaternion(Qs);
  const perp = (f_, u_) => f_.clone().sub(u_.clone().multiplyScalar(f_.dot(u_))).normalize();
  const p1 = perp(f0, u0).applyQuaternion(sw), pe = perp(M_F1, M_U1);
  let tw = Math.atan2(p1.clone().cross(pe).dot(M_U1), p1.dot(pe));
  // (the shortest twist: the long way round brings the forearm through his face)
  const bend = f0.angleTo(u0) + (M_F1.angleTo(M_U1) - f0.angleTo(u0)) * s_;
  const pv = perp(f0, u0).applyQuaternion(Qs).applyAxisAngle(u, tw * s_);
  const f = u.clone().multiplyScalar(Math.cos(bend)).add(pv.multiplyScalar(Math.sin(bend))).normalize();
  const E = S.clone().add(u.clone().multiplyScalar(0.29)), W = E.clone().add(f.clone().multiplyScalar(0.27));
  return { W, pole: E.clone().sub(S.clone().add(W).multiplyScalar(0.5)).normalize(), f, E };
}
function poseMirza(t, pl) {
  if (pl === "arrive") {
    const w = walker(V(1.2, 0, 2.75), V(0.85, 0, 1.6), c.arrive + 0.2, c.arrive + 1.2, t, { yawEnd: -2.91 });
    return Object.assign(w, { hy: 0, hp: 0.05, hr: 0, face: { smile: 0.7, blink: blinkAt(t, [c.arrive + 1.5]) }, handMode: ["open", "open"], breath: 0.3 * Math.sin(t * 2) });
  }
  const notice = sm(seg(t, c.remind + 0.05, c.remind + 0.35)), react = sm(seg(t, c.react - 0.1, c.react + 0.25));
  const thumb = eio(seg(t, c.thumb, c.thumb + 0.5));   // v7: one eased rise (0.5 s)
  // v8: then a slight idle sway (not a frozen tower): it fades in after the arrival, forearm ±2°, the wrist ±2.5° a beat later
  const swk = sm(seg(t, c.thumb + 0.5, c.thumb + 0.9)), swT = t - (c.thumb + 0.5);
  const tilt = M_TILT + 0.035 * swk * Math.sin(swT * 2 * Math.PI * 0.55), wrist = 0.19 + 0.045 * swk * Math.sin(swT * 2 * Math.PI * 0.55 - 0.9);
  const head = mLocal(0, 0.69, 0);
  const behind = head.clone().add(MZ.clone().multiplyScalar(-0.13)).add(MY.clone().multiplyScalar(0.05)).add(MX.clone().multiplyScalar(0.03));
  const pole0 = MX.clone().add(V(0, 0.9, 0)).add(MY.clone().multiplyScalar(0.6)).normalize();
  const arm = mThumbArm(thumb, behind, pole0, tilt);
  const ph = mPhonePose();
  return {
    q: MQ, pos: [MP.x, MP.y, MP.z], yaw: 0, lean: 0, twist: 0, side: 0,
    hy: -0.12 * (1 - notice) + 0.1 * react, hp: 0.32 + 0.06 * notice - 0.1 * react, hr: 0.05 * react,
    face: { blink: Math.max(blinkAt(t, [c.home + 0.5]), 0.3 * thumb), lx: lerp(0.4, 0.1, react), ly: lerp(-0.3, -0.6, notice) * (1 - react), brow: lerp(0.0, 1, react) * (1 - 0.6 * thumb) + 0.25 * thumb,
      open: 0.55 * pulse(t, c.react - 0.05, c.react + 0.4, 0.12, 0.2), round: 1 - thumb, smile: lerp(0.35, 1, thumb) },
    hands: [M_WR.clone(), arm.W],
    handMode: ["grip", "open"],
    palm: [MZ.clone(), MZ.clone().negate()],
    poles: [M_EL.clone().sub(M_SH(-1).add(M_WR).multiplyScalar(0.5)).normalize(), arm.pole],   // v7: each elbow lands where it is built
    feet: [V(HX + 0.55, 0.52, -0.5), V(HX + 0.38, 1.04, -1.17)], kneePoles: [V(0.2, 1, 0.4), V(0.1, 0.5, 1)], footQ: [FOOTQ, FOOTQ],
    thumb, thumbF: arm.f, wrist, breath: 0.25 * Math.sin(t * 1.6),
  };
}

/* ---------------- the camera: shots + the eased moves between them (all inside the shop) ---------------- */
/* v5 camera: hook → wide (the clip: a small kick on each hit) → her medium shot ("Šalim se.") → a gentle push onto her
   held-out phone (it stays on her: the phone big at the left, her face at the right) → an eased move within the shop from her to
   Kenan cutting. Every move is eased, no roll; the camera never comes near a body (checked per frame with window.__AUDIT_CAM). */
const CAMS = {
  hook: (t) => ({ pos: V(-0.45, 1.42, 3.9).add(V(0, 0, -0.08 * sm(seg(t, 0, c.turn)))), look: V(-0.45, 1.29, 1.5), fov: 38, ap: 6, focus: 2.35 }),
  wide: (t) => ({ pos: V(-1.0, 1.2, 3.9).add(V(0.02, 0, -0.06).multiplyScalar(sm(seg(t, c.wideIn, c.push4)))), look: V(0.25, 1.0, -1.0), fov: 52, ap: 3, focus: 2.35 }),
  her4: (t) => ({ pos: V(-0.98, 1.5, 3.75).add(V(0, 0, -0.06).multiplyScalar(sm(seg(t, c.push4End, c.toPhone)))), look: V(-0.66, 1.3, 1.4), fov: 40, ap: 5, focus: 2.25 }),
  phone: (t) => { const k = sm(seg(t, c.phoneIn, c.toKen)), np = narPhone(c.phoneIn + 0.2).pos;
    return { pos: PHC.clone().add(V(0, 0, -0.04).multiplyScalar(k)), look: V(PHC.x, PHC.y, NB.z).add(V(0, 0, -0.04).multiplyScalar(k)), fov: 44, ap: 2.2, focus: PHC.distanceTo(np) - 0.04 * k }; },
  // v7: he stands behind-right of the client now (facing the head): the shot aims between them (both heads in, his face visible)
  cut: (t) => { const k = sm(seg(t, c.kenIn, c.home)); return { pos: V(0.92, 1.47, 1.95).add(V(-0.02, 0, -0.08).multiplyScalar(k)), look: V(0.2, 1.36, -0.1), fov: 44, ap: 3.5, focus: 2.2 }; },
  home: (t) => { const k = sm(seg(t, DIP_H, DIP_A)); return { pos: V(HX - 0.45, 1.62, 2.2).add(V(0, -0.04, -0.22).multiplyScalar(k)), look: V(HX - 0.5, 0.56, -0.75), fov: 40, ap: 4, focus: 3.0 }; },
  arrive: (t) => { const k = sm(seg(t, DIP_A, c.cta + 0.5)); return { pos: V(0.45, 1.45, 3.6).add(V(0, 0, -0.18 * k)), look: V(0.65, 1.2, 0.4), fov: 44, ap: 3.5, focus: 2.6 }; },
};
const MOVES = [[c.turn, c.wideIn, "hook", "wide"], [c.push4, c.push4End, "wide", "her4"], [c.toPhone, c.phoneIn, "her4", "phone"], [c.toKen, c.kenIn, "phone", "cut"]];
function blendCam(A, B, k, o = {}) {
  const ku = o.ku ?? k, kl = o.kl ?? k;
  const up = (A.up || UP).clone().lerp(B.up || UP, ku).normalize();
  const pos = o.pos || A.pos.clone().lerp(B.pos, o.kp ?? k); if (o.lift) pos.y += o.lift;
  return { pos, look: A.look.clone().lerp(B.look, kl), up, fov: lerp(A.fov, B.fov, k), ap: lerp(A.ap, B.ap, k), focus: lerp(A.focus, B.focus, k) };
}
const bez = (a, c_, b, s_) => a.clone().multiplyScalar((1 - s_) ** 2).add(c_.clone().multiplyScalar(2 * s_ * (1 - s_))).add(b.clone().multiplyScalar(s_ * s_));
// the move from her to Kenan first eases back (toward the front of the shop) and turns its look to him early, so her arm never fills the frame
const KEN_C = V(0.0, 1.55, 3.45);
function camAt(t) {
  const pl = place(t);
  if (pl !== "shop") return CAMS[pl](t);
  let cur = "hook", o = null;
  for (const [a, b, f, to] of MOVES) {
    if (t < a) break;
    if (t < b) {
      const p = seg(t, a, b), A = CAMS[f](t), B = CAMS[to](t), e = eio(p);
      o = to === "cut" ? blendCam(A, B, e, { pos: bez(A.pos, KEN_C, B.pos, e), kl: eio(Math.min(1, p * 1.35)) }) : blendCam(A, B, e);
      break;
    }
    cur = to;
  }
  if (!o) o = CAMS[cur](t);
  o.fov *= 1 - 0.028 * beatHit(t) * clipK(t);   // v5: a small punch-in on each of the clip's hits (the wide)
  return o;
}
const NIGHT = { hs: 0x2a3a66, hg: 0x140e0c, hi: 0.7, kc: 0x86a2ff, ki: 1.0, sc: 2.2, gold: 0, grade: [0.88, 0.97, 1.14], bloom: 0.55, expo: 1.3 };
const GOLD = { hs: 0xffd6a3, hg: 0x3a2618, hi: 0.95, kc: 0xffa04a, ki: 2.0, sc: 4, gold: 2.6, grade: [1.08, 1.0, 0.86], bloom: 0.5, expo: 1.1 };
const tmpC = new THREE.Color(), tmpC2 = new THREE.Color();
function mixHex(a, b, k) { return tmpC.setHex(a).lerp(tmpC2.setHex(b), k).getHex(); }
const goldK = (t) => (t < c.flood ? 0 : sm(seg(t, c.flood, c.flood + 0.7)));
function lightShop(t) {
  const k = goldK(t), sk = clipK(t), bh = beatHit(t) * sk, w = k;   // v5: the light pulses on the clip's hits
  hemi.color.setHex(mixHex(NIGHT.hs, GOLD.hs, k)); hemi.groundColor.setHex(mixHex(NIGHT.hg, GOLD.hg, w)); hemi.intensity = lerp(NIGHT.hi, GOLD.hi, w) + 0.25 * bh;
  key.color.setHex(mixHex(NIGHT.kc, GOLD.kc, w)); key.intensity = lerp(NIGHT.ki, GOLD.ki, w);
  key.target.position.set(0.4, 0.8, -0.3); key.position.copy(key.target.position).add(V(lerp(-0.8, 0.9, k), 1.0, 0.7).normalize().multiplyScalar(8));
  sconceL.intensity = sconceR.intensity = lerp(NIGHT.sc, GOLD.sc, w); shadeM.color.setHex(mixHex(0xc8823e, 0xe0a055, w));
  goldFill.position.set(0.2, 2.6, 1.9); goldFill.intensity = GOLD.gold * k;
  winLight.intensity = lerp(3.5, 1.2, w);
  // v4: her face a little warmer and brighter (reads on a phone): a warm key in front of her, no sprite
  const N = narAt(t); faceLight.position.set(N.x + 0.3, 1.85, N.z + 1.0); faceLight.intensity = 4.2;
  // v5: a soft cool light off her phone's screen onto her hand as it comes out (a light, no sprite: nothing glows)
  phoneLight.position.copy(nPhone.g.position).add(V(0, 0.05, -0.12)); phoneLight.intensity = t >= c.flood - 0.25 ? 1.2 * sm(seg(t, c.flood - 0.25, c.flood)) * (1 - 0.6 * sm(seg(t, c.flood + 0.5, c.flood + 1.2))) * (1 - sm(seg(t, c.lower, c.lower + 0.5))) : 0;
  homeLamp.intensity = homePhone.intensity = homeWin.intensity = 0;
  return { k, sk };
}
function lightHome(t) {
  hemi.color.setHex(0x2a3a66); hemi.groundColor.setHex(0x1a120c); hemi.intensity = 0.75;
  key.color.setHex(0x86a2ff); key.intensity = 0.9;
  key.target.position.set(HX, 0.8, -0.3); key.position.copy(key.target.position).add(V(0.7, 1.0, 0.6).normalize().multiplyScalar(8));
  sconceL.intensity = sconceR.intensity = goldFill.intensity = winLight.intensity = phoneLight.intensity = 0;
  homeLamp.intensity = 3.2; homeWin.intensity = 2.5;
  const nk = t >= c.remind - 0.02 ? pulse(t, c.remind - 0.02, DIP_A, 0.12, 0.1) : 0;
  homePhone.intensity = 0;   // v4: no glow off his phone (the lit screen is enough)
  faceLight.position.copy(mLocal(0, 0.69, 0)).add(V(0.15, 0.35, 0.75)); faceLight.intensity = 1.6;   // a soft warm key on his face (the pleased look reads)
  return { nk };
}

/* ---------------- 2D layer: the reminder card (home) ---------------- */
const ui = document.getElementById("ui"), g2 = ui.getContext("2d");
const chairPaths = (window.ChairoCTA && window.ChairoCTA.CHAIR || []).map((d) => new Path2D(d));
function chairIcon(x, y, s, bg, fg) {
  g2.save(); g2.fillStyle = bg; rr(g2, x, y, s, s, s * 0.25); g2.fill();
  g2.strokeStyle = "rgba(242,239,230,.2)"; g2.lineWidth = 2; rr(g2, x + 1, y + 1, s - 2, s - 2, s * 0.25 - 1); g2.stroke();
  const k = s * 0.68 / 560; g2.translate(x + s / 2 - 512 * k, y + s / 2 - 512 * k + s * 0.02); g2.scale(k, k);
  g2.strokeStyle = fg; g2.lineWidth = 52; g2.lineCap = "round"; g2.lineJoin = "round"; chairPaths.forEach((p) => g2.stroke(p));
  g2.restore();
}
/* v4 (owner: reuse the notification look of the earlier films): the enlarged push card of sletis-s-mora (.ff): a dark rounded card,
   the dark Chairo icon with the cream chair, title + body in Inter; readable at 720p */
function card(n, cx, cy, sc, alpha) {
  const w = 812, h = 174, r = 48;
  g2.save(); g2.globalAlpha = alpha; g2.translate(cx, cy); g2.scale(sc, sc);
  const x0 = -w / 2, y0 = -h / 2;
  g2.shadowColor = "rgba(0,0,0,.3)"; g2.shadowBlur = 48; g2.shadowOffsetY = 20;
  g2.fillStyle = "rgba(28,28,32,.95)"; rr(g2, x0, y0, w, h, r); g2.fill();
  g2.shadowColor = "transparent";
  chairIcon(x0 + 31, y0 + (h - 104) / 2, 104, "#141414", "#F2EFE6");
  const tx = x0 + 31 + 104 + 25;
  g2.textBaseline = "alphabetic"; g2.textAlign = "left";
  g2.fillStyle = "#F2EFE6"; g2.font = '700 43px "Inter", sans-serif'; g2.fillText(n.title, tx, y0 + 76);
  g2.fillStyle = "rgba(242,239,230,.55)"; g2.font = '400 30px "Inter", sans-serif'; g2.textAlign = "right"; g2.fillText(n.when, x0 + w - 34, y0 + 74); g2.textAlign = "left";
  g2.fillStyle = "#F2EFE6"; g2.font = '400 36px "Inter", sans-serif'; g2.fillText(n.body, tx, y0 + 124);
  g2.restore();
}
function proj(v) { const p = v.clone().project(camera); return { x: (p.x + 1) / 2 * W, y: (1 - p.y) / 2 * H }; }

/* ---------------- render ---------------- */
function setCam(cam) {
  camera.up.copy(cam.up || UP);
  camera.position.copy(cam.pos); camera.fov = cam.fov; camera.lookAt(cam.look); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
}
function renderShot(t, alpha) {
  const cam = window.__CAM_DBG || camAt(t); setCam(cam);   // __CAM_DBG: QA close-ups only (never set in the film)
  // an eye on the far side of the head (turned away from the camera) is hidden, so it never pokes past the faceted silhouette
  for (const P of PEOPLE) { const hc = P.head.children[0].getWorldPosition(V(0, 0, 0));
    P.eyes.forEach((e, i) => { const ep = e.g.getWorldPosition(V(0, 0, 0)); const out = ep.clone().sub(hc).normalize(), to = camera.position.clone().sub(ep).normalize();
      const vis = out.dot(to) > 0.28; e.g.visible = vis; P.brows[i].visible = vis; }); }
  if (place(t) === "home") { lightHome(t); post.uniforms.gradeA.value.set(0.92, 0.97, 1.1); post.uniforms.gradeB.value.set(0.92, 0.97, 1.1); post.uniforms.flood.value = 0; post.uniforms.bloom.value = 0.6; post.uniforms.expo.value = 1.3; }
  else {
    const L = lightShop(t), w = L.k;
    post.uniforms.gradeA.value.set(...NIGHT.grade);
    // v5: the gold flood spreads out of HER phone as it faces the camera ("Aplikacija za salon."); after it the shop stays gold
    if (t >= c.flood && t < c.flood + 0.75) { post.uniforms.gradeB.value.set(...GOLD.grade); post.uniforms.flood.value = clamp(eo(seg(t, c.flood, c.flood + 0.75))); const fp = proj(nPhone.g.position); post.uniforms.floodC.value.set(clamp(fp.x / W, -0.2, 1.2), 1 - fp.y / H); }
    else { post.uniforms.flood.value = 1; post.uniforms.floodC.value.set(0.5, 0.5); post.uniforms.gradeB.value.set(...lerp3(NIGHT.grade, GOLD.grade, w)); }
    post.uniforms.bloom.value = lerp(NIGHT.bloom, GOLD.bloom, w); post.uniforms.expo.value = lerp(NIGHT.expo, GOLD.expo, w) + 0.1 * beatHit(t) * L.sk;
  }
  post.uniforms.focus.value = cam.focus; post.uniforms.ap.value = cam.ap; post.uniforms.alpha.value = alpha;
  post.uniforms.frame.value = Math.round(t * FPS) % 97;
  renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, camera);
  renderer.setRenderTarget(null); renderer.clear(); renderer.render(postScene, postCam);
  return cam;
}

const PEOPLE = [NAR, KEN, CLI, MIR, W1, W2];
let lastT = -1;
function renderAt(t) {
  t = clamp(t, 0, T.total);
  if (t === lastT) return; lastT = t;
  const pl = place(t);
  /* who is on set */
  setVis(NAR, pl !== "home"); setVis(KEN, true);
  const wv = pl !== "home" && (t < c.walkEnd || benchBack(t)); setVis(W1, wv); setVis(W2, wv);
  setVis(MIR, pl !== "shop");
  CLI.legs.forEach((l) => { l.th.visible = l.sh.visible = l.foot.visible = false; }); // under the cape
  /* poses */
  const np_ = poseNarrator(t); apply(NAR, np_);
  apply(CLI, poseClient(t));                 // v6: the client first: Kenan's scissors aim at his hair
  const kp = poseKenan(t, pl); apply(KEN, kp);
  /* v6: the cutting hand. The blade tips work at X on the client's hair (head space). The wrist goes on the line from his elbow
     through X, SC_TIP short of it (one refinement pass of the arm IK), and the hand turns to point at X with the palm toward the
     camera side, so the blades open in view. Blended by cutK (walks hand over to and from the cut). */
  apply(W1, poseWaiting(0, t)); apply(W2, poseWaiting(1, t));
  const mp = poseMirza(t, pl); apply(MIR, mp);
  const ck = clamp(kp.cutK || 0);
  let Xw = null, Lw = null, Ln = null;
  if (ck > 0 && kp.cutX) {
    Xw = CLI.head.localToWorld(kp.cutX.clone());
    if (kp.headL) { Lw = CLI.head.localToWorld(kp.headL.LP.clone()); Ln = kp.headL.LN.clone().transformDirection(CLI.head.matrixWorld); }
    for (let pass = 0; pass < 3; pass++) {
      const A = KEN.arms[0], E = A.ua.position.clone().add(V(0, 1, 0).applyQuaternion(A.ua.quaternion).multiplyScalar(P_L_UA / 2));
      const D = Xw.clone().sub(E).normalize();
      const Wr = Xw.clone().sub(D.multiplyScalar(SC_TIP));
      kp.hands[0] = kp.hands[0].clone().lerp(Wr, ck);
      // v7: the left palm rests on the client's head: the palm's centre on the hair at Lw (its face 1.5 cm out along the normal),
      // the hand's long axis = the forearm direction laid onto the head's tangent plane (so the wrist bends only by that angle)
      if (Lw) { const B = KEN.arms[1], tg = B.dir.clone().sub(Ln.clone().multiplyScalar(B.dir.dot(Ln))).normalize();
        const Wl = Lw.clone().sub(Ln.clone().multiplyScalar(0.024)).sub(tg.multiplyScalar(0.045));
        kp.hands[1] = kp.hands[1].clone().lerp(Wl, ck); }
      apply(KEN, kp);
    }
  }
  if (Lw) {   // turn the left hand onto the head: y = along the head (the forearm laid onto the tangent plane), z (palm) = into the head
    const B = KEN.arms[1], y = B.dir.clone().sub(Ln.clone().multiplyScalar(B.dir.dot(Ln))).normalize(), x = y.clone().cross(Ln).normalize();
    const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, Ln.clone()));
    B.hand.quaternion.slerp(q, ck); B.hand.updateMatrixWorld(true);
    window.__kenWrist = { L: Math.acos(clamp(B.dir.dot(y), -1, 1)) };
  }
  { const A = KEN.arms[0];
    if (Xw) {   // point the hand (and its fist) at X; the palm side faces the shot's camera side
      const y = Xw.clone().sub(A.end).normalize(), cz = V(0.92, 1.47, 1.93).sub(Xw).normalize();
      const z = cz.sub(y.clone().multiplyScalar(cz.dot(y))).normalize(), x = y.clone().cross(z).normalize();
      const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
      A.hand.quaternion.slerp(q, ck);
    }
    A.hand.updateMatrixWorld(true);
    // scissors: in his right fist; on the walk to the board they go into his apron pocket (and back while the camera is away)
    const hp = SC_PIV.clone().applyMatrix4(A.hand.matrixWorld), hq = A.hand.getWorldQuaternion(new THREE.Quaternion());
    const pq = KEN.torso.getWorldQuaternion(new THREE.Quaternion()).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI, 0, 0.15)));
    const pp = KEN.torso.localToWorld(V(-0.07, 0.2, 0.118));
    scis.position.copy(hp).lerp(pp, kPocket); scis.quaternion.copy(hq).slerp(pq, kPocket);
    // v8: only the thumb piece moves (the ring finger's piece holds still), same total opening as v7
    const b0 = (0.035 + 0.6 * (kp.snip || 0) * ck) * (1 - kPocket); blades[0].rotation.z = b0; blades[1].rotation.z = -0.035 * (1 - kPocket);
    // v8: his built hand holds the scissors while they are in it; the rig hand (a fist) only while they go to / come from the pocket
    const gOn = KEN.root.visible && kPocket <= 0;
    KGRIP.visible = gOn; if (gOn) { A.hand.visible = false; KGRIP.position.copy(A.hand.position); KGRIP.quaternion.copy(A.hand.quaternion); kenThumb(b0); KGRIP.updateMatrixWorld(true); }
  }
  // v5: the narrator's phone in her right hand: the grip built on the phone replaces the rig hand while it is on
  { const np = np_.np, on = np.on && pl !== "home";
    nPhone.g.visible = on; nPhone.g.position.copy(np.pos); nPhone.g.quaternion.copy(np.q); nPhone.g.updateMatrixWorld(true);
    NAR.arms[0].hand.visible = pl !== "home" && !on; }
  // phones: the captured app screens (lib/phones.js). Hers shows the booking; Kenan's lights with the push; Mirza's the reminder
  showScreen(kPhone, "K", t, t < c.n1 - 0.3);
  showScreen(nPhone, "S", t, false);
  showScreen(mPhone, "M", t, false);
  { const mp_ = mPhonePose(); mPhone.g.position.copy(mp_.pos); mPhone.g.quaternion.copy(mp_.q); mPhone.g.updateMatrixWorld(true);
    mHand.position.copy(mp_.H.W); mHand.quaternion.copy(mp_.H.q); mHand.visible = pl === "home"; mHand.updateMatrixWorld(true);
    MIR.arms[0].hand.visible = pl === "arrive"; }   // v10: at home his right hand is the built phone hand (mHand)   // v6: at home the built grip on the phone is his right hand
  // the thumbs-up: Mirza's LEFT hand becomes the fist (the forearm ends in its wrist)
  { const A = MIR.arms[1], on = pl === "home" && mp.thumb > 0.02;
    fistG.visible = on; A.hand.visible = pl !== "shop" && !on;
    // v7: a LEFT fist (the model mirrored in x): y = along the forearm (straight wrist), z (the curled fingers' flats) toward
    // the camera's side, so its palm side (model +x, mirrored) faces his head; side-on to the camera
    // v8: the wrist bends back toward vertical by mp.wrist (≈ 11°, in the forearm/up plane), eased in with the rise
    if (on) { const ax = A.dir.clone().cross(UP), wa = Math.min(mp.wrist * mp.thumb, A.dir.angleTo(UP));
      const y = ax.lengthSq() > 1e-8 ? A.dir.clone().applyAxisAngle(ax.normalize(), wa) : A.dir.clone(), cz = HOME_CAM.clone().sub(A.end).setY(0).normalize(), z = cz.sub(y.clone().multiplyScalar(cz.dot(y))).normalize(), x = y.clone().cross(z).normalize();
      const FQ = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
      fistG.scale.set(-1, 1, 1); fistG.quaternion.copy(FQ); fistG.position.copy(A.end).sub(FIST_WRIST.clone().multiply(fistG.scale).applyQuaternion(FQ)); } }
  poleTex.offset.y = -t * 0.35;
  drawBoard(seg(t, c.write, c.writeEnd), seg(t, c.wipe, c.wipeEnd), t >= c.plusPop ? 1 - spring(t - c.plusPop, 10, 18) : 0);

  renderer.setClearColor(0x0b0b0b, 1);
  const alpha = dipAt(t, ALLB);
  renderShot(t, alpha);

  /* 2D layer: the reminder card at home, pointing at Mirza's phone */
  g2.setTransform(1, 0, 0, 1, 0, 0); g2.clearRect(0, 0, W, H);
  if (window.__AUDIT_CAM) { const cp = camera.position; let bad = 0;
    for (const P of PEOPLE) { if (!P.root.visible) continue;
      const hd = P.head.children[0].getWorldPosition(V(0, 0, 0)), ch = P.chest.getWorldPosition(V(0, 0, 0));
      if (cp.distanceTo(hd) < 0.17 || cp.distanceTo(ch) < 0.22) bad = 1;
      P.arms.forEach((A) => [A.ua, A.fa].forEach((b) => { if (b.visible && cp.distanceTo(b.getWorldPosition(V(0, 0, 0))) < 0.12) bad = 1; })); }
    if (bad) { g2.fillStyle = "#ff0000"; g2.fillRect(0, 0, 120, 120); } }
  if (pl === "home" && t >= c.remind - 0.02) {
    const k = t - c.remind, p = proj(MPH());
    card(Z.remind, 540, clamp(p.y + 420, 1150, 1330), 0.7 + 0.3 * spring(k, 11, 16), alpha * clamp(k / 0.08));
  }
}

/* ---------------- boot ---------------- */
renderer.compile(scene, camera);
renderAt(window.__hfThreeTime || 0);
resolveReady();
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__ovbRender = renderAt;
window.__ovbDbg = { THREE, scene, mHand, mHandParts, mPhone, mPhonePose, M_EL, M_WR, M_FA, KGRIP, blades, kenThumb, SC_PIV, SC_RING, SC_RR, SC_RT, NAR, KEN, CLI, MIR, scis, fistG, camera, V, nPhone, armTarget, narPhone };
