/* The town square — one continuous 3D shot, rendered from film time only.

   renderAt(t) is a pure function of t: camera, light, people, bubbles and every
   story event are computed from window.DM (config.js) and t. No clocks, no
   unseeded randomness. HyperFrames' three adapter seeks it via "hf-seek".

   Post: one pass does depth of field (focus = the shot's look point), a whip
   motion blur, exposure, ACES tone curve, the freeze desaturation, the blur
   behind the phone, a vignette and the fade to black. */
import * as THREE from "three";

const C = window.DM;
const W = 1080, H = 1920;

/* the runtime waits on this promise; it resolves once the town is built and drawn.
   The shop signs and text bubbles are painted into canvases, so the fonts load first. */
let resolveReady;
window.__hf = window.__hf || {};
window.__hf.buildReady = window.__hf.buildReady || {};
window.__hf.buildReady["dm-world"] = new Promise((r) => (resolveReady = r));
try { await Promise.all(['800 60px "Plus Jakarta Sans"', '700 50px "Plus Jakarta Sans"'].map((f) => document.fonts.load(f))); } catch (e) { /* system font fallback */ }

/* ---------------- helpers ---------------- */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, p) => a + (b - a) * p;
const sm = (p) => { p = clamp(p); return p * p * (3 - 2 * p); };
const eio = (p) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2; };
const eo = (p) => 1 - (1 - clamp(p)) ** 3;
const ei = (p) => clamp(p) ** 3;
const whip = (p) => { p = clamp(p); return p < 0.5 ? 16 * p ** 5 : 1 - (-2 * p + 2) ** 5 / 2; };
const pulse = (t, a, b, fi, fo) => Math.min(seg(t, a, a + fi), 1 - seg(t, b - fo, b));
function rng(seed) { return () => { seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
const V = (x, y, z) => new THREE.Vector3(x, y, z);

/* ---------------- renderer + post ---------------- */
const canvas = document.getElementById("world");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: "high-performance" });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const fog = new THREE.Fog(0x000000, 45, 170);
scene.fog = fog;
const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 400);
const NEAR = 0.1, FAR = 400;

const rt = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
rt.depthTexture = new THREE.DepthTexture(W, H);
rt.depthTexture.type = THREE.FloatType;

const post = new THREE.ShaderMaterial({
  uniforms: {
    tC: { value: rt.texture }, tD: { value: rt.depthTexture }, res: { value: new THREE.Vector2(W, H) },
    focus: { value: 20 }, ap: { value: 8 }, gblur: { value: 0 }, mblur: { value: 0 },
    expo: { value: 1 }, desat: { value: 0 }, scrim: { value: 0 }, fade: { value: 0 }, dim: { value: 0 },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
  fragmentShader: `
    uniform sampler2D tC, tD; uniform vec2 res;
    uniform float focus, ap, gblur, mblur, expo, desat, fade, dim, scrim;
    varying vec2 vUv;
    const float NEAR = ${NEAR.toFixed(2)}, FAR = ${FAR.toFixed(1)}, MAXR = 32.;
    float lin(vec2 uv){ float d = texture2D(tD, uv).x; float z = d * 2. - 1.; return 2. * NEAR * FAR / (FAR + NEAR - z * (FAR - NEAR)); }
    float coc(float z){ return min(MAXR, ap * abs(z - focus) / max(z, .001) + gblur); }
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      float zc = lin(vUv), cc = coc(zc);
      vec3 acc = texture2D(tC, vUv).rgb; float ws = 1.;
      if (cc > .35) {
        for (int i = 0; i < 112; i++) {
          float fi = float(i);
          float r = sqrt((fi + .5) / 112.) * MAXR;
          float a = fi * 2.39996323;
          vec2 uv = vUv + vec2(cos(a), sin(a)) * r / res;
          float zs = lin(uv); float sc = coc(zs);
          if (zs > zc) sc = min(sc, cc);                 // background never bleeds onto sharper foreground
          float w = smoothstep(r - 1.5, r + .5, sc);
          acc += texture2D(tC, uv).rgb * w; ws += w;
        }
      }
      vec3 c = acc / ws;
      if (mblur > .5) {                                   // whip pan: horizontal shutter smear
        vec3 m = vec3(0.);
        for (int i = 0; i < 28; i++) { float o = (float(i) / 27. - .5) * mblur; m += texture2D(tC, vUv + vec2(o / res.x, 0.)).rgb; }
        c = mix(c, m / 28., clamp(mblur / 24., 0., 1.));
      }
      c *= expo * (1. - dim);
      float cap = exp(-pow((vUv.y - .245) / .075, 2.));                       // caption band
      float hud = exp(-pow((vUv.y - .66) / .09, 2.)) * smoothstep(.95, .2, vUv.x); // HUD, left
      c *= 1. - scrim * (.42 * cap + .3 * hud);
      c = (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14);   // ACES (Narkowicz)
      float l = dot(c, vec3(.2126, .7152, .0722));
      c = mix(c, vec3(l) * vec3(1.0, .99, .97), desat);
      vec2 q = (vUv - .5) * vec2(1.05, 1.);
      c *= 1. - .32 * smoothstep(.35, .95, length(q) * 1.25);
      c *= 1. - fade;
      c = pow(clamp(c, 0., 1.), vec3(1. / 2.2));
      c += (hash(gl_FragCoord.xy) - .5) / 255.;
      gl_FragColor = vec4(c, 1.);
    }`,
  depthTest: false, depthWrite: false,
});
const postScene = new THREE.Scene();
postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post));
const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

/* ---------------- materials + mesh helpers ---------------- */
const matCache = new Map();
function M(color, o = {}) {
  const key = color + JSON.stringify(o);
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.88, metalness: 0, ...o }));
  return matCache.get(key);
}
function mesh(geo, mat, parent, x = 0, y = 0, z = 0, shadow = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = shadow; m.receiveShadow = true;
  (parent || scene).add(m);
  return m;
}
// a box given by its min/max corners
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
const hemi = new THREE.HemisphereLight(0xffffff, 0x222222, 1); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 1);
sun.castShadow = true;
sun.shadow.mapSize.set(4096, 4096);
Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 120 });
sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
sun.target.position.set(3, 0, 0);
scene.add(sun, sun.target);

const PRESETS = {
  midnight: { top: 0x050a1d, hor: 0x18234d, glow: 0x24346e, hs: 0x3a4a82, hg: 0x0d0d16, hi: 0.5, sc: 0x8ea6ff, si: 0.42, sd: [-0.55, 0.8, 0.35], lamp: 1, win: 1, stars: 1, moon: 1, expo: 1.15, fog: 0x0c1430 },
  blue:     { top: 0x10204a, hor: 0x46578f, glow: 0x7a7cae, hs: 0x55679a, hg: 0x1a1a24, hi: 0.68, sc: 0x9fb0e8, si: 0.5, sd: [-0.3, 0.75, 0.45], lamp: 0.85, win: 0.92, stars: 0.35, moon: 0.6, expo: 1.15, fog: 0x2a3566 },
  dawn:     { top: 0x2b4079, hor: 0xeea07f, glow: 0xffad86, hs: 0x8d90ba, hg: 0x3a2c2a, hi: 0.85, sc: 0xff9f6c, si: 1.15, sd: [1, 0.26, 0.2], lamp: 0.35, win: 0.72, stars: 0, moon: 0.12, expo: 1.1, fog: 0x9a7f8e },
  sunrise:  { top: 0x4c7cbf, hor: 0xffcf9e, glow: 0xffe0b0, hs: 0xb2c5e8, hg: 0x5c4c3c, hi: 1.05, sc: 0xffc68c, si: 2.1, sd: [1, 0.48, 0.38], lamp: 0, win: 0.45, stars: 0, moon: 0, expo: 1.05, fog: 0xd9c6b4 },
  morning:  { top: 0x63a2e6, hor: 0xd9edf9, glow: 0xfff4dc, hs: 0xcfe2ff, hg: 0x6e6050, hi: 1.25, sc: 0xfff0d6, si: 2.9, sd: [0.7, 0.85, 0.55], lamp: 0, win: 0.25, stars: 0, moon: 0, expo: 1.0, fog: 0xcfe1ee },
};
const col = (h) => new THREE.Color(h);
function lightAt(t) {
  const K = C.light;
  let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++;
  const a = PRESETS[K[i][1]], b = PRESETS[(K[i + 1] || K[i])[1]];
  const p = K[i + 1] ? sm(seg(t, K[i][0], K[i + 1][0])) : 0;
  const o = {};
  for (const k of Object.keys(a)) {
    if (Array.isArray(a[k])) o[k] = a[k].map((v, j) => lerp(v, b[k][j], p));
    else if (["top", "hor", "glow", "hs", "hg", "sc", "fog"].includes(k)) o[k] = col(a[k]).lerp(col(b[k]), p);
    else o[k] = lerp(a[k], b[k], p);
  }
  return o;
}

/* ---------------- sky, stars, moon ---------------- */
const sky = new THREE.Mesh(new THREE.SphereGeometry(190, 32, 16), new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, glow: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3(1, 0.2, 0) } },
  vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
  fragmentShader: `uniform vec3 top, hor, glow, sunDir; varying vec3 vDir;
    void main(){ float h = vDir.y; vec3 c = mix(hor, top, pow(clamp(h * 1.6, 0., 1.), .55));
      float s = clamp(dot(normalize(vDir), normalize(sunDir)), 0., 1.);
      c += glow * (pow(s, 6.) * .55 + pow(s, 60.) * 1.2);
      if (h < 0.) c = mix(hor, hor * .55, clamp(-h * 4., 0., 1.));
      gl_FragColor = vec4(c, 1.); }`,
}));
scene.add(sky);

const starRnd = rng(77);
const starGeo = new THREE.BufferGeometry();
{
  const p = [];
  for (let i = 0; i < 520; i++) {
    const a = starRnd() * Math.PI * 2, e = 0.12 + starRnd() * 1.2;
    p.push(Math.cos(a) * Math.cos(e) * 170, Math.sin(e) * 170, Math.sin(a) * Math.cos(e) * 170);
  }
  starGeo.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
}
const starMat = new THREE.PointsMaterial({ color: 0xdfe6ff, size: 1.6, sizeAttenuation: false, transparent: true, depthWrite: false, fog: false });
scene.add(new THREE.Points(starGeo, starMat));

const softDot = canvasTex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.35, "rgba(255,255,255,.55)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(128, 128, (g) => { g.fillStyle = "#f4f1e6"; g.beginPath(); g.arc(64, 64, 40, 0, 7); g.fill(); g.fillStyle = "rgba(200,196,185,.6)"; g.beginPath(); g.arc(52, 56, 9, 0, 7); g.arc(76, 78, 6, 0, 7); g.fill(); }), transparent: true, depthWrite: false, fog: false }));
moon.position.set(-62, 92, -150); moon.scale.setScalar(16); scene.add(moon);
const moonHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot, color: 0x8fa2e0, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
moonHalo.position.copy(moon.position); moonHalo.scale.setScalar(60); scene.add(moonHalo);

/* ---------------- ground ---------------- */
const paving = canvasTex(1024, 1024, (g, w) => {
  g.fillStyle = "#b9ab98"; g.fillRect(0, 0, w, w);
  const r = rng(11);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
    const v = 168 + Math.floor(r() * 26);
    g.fillStyle = `rgb(${v},${v - 12},${v - 26})`;
    g.fillRect(x * 64 + 2 + (y % 2) * 32, y * 64 + 2, 60, 60);
  }
});
paving.wrapS = paving.wrapT = THREE.RepeatWrapping; paving.repeat.set(5, 6);
const plaza = mesh(new THREE.PlaneGeometry(19, 26), new THREE.MeshStandardMaterial({ map: paving, roughness: 0.95 }), null, -1.0, 0, 0, false);
plaza.rotation.x = -Math.PI / 2;
const groundFar = mesh(new THREE.PlaneGeometry(400, 400), M(0x5d6b4f), null, 0, -0.03, 0, false); groundFar.rotation.x = -Math.PI / 2;
const street = mesh(new THREE.PlaneGeometry(3.4, 80), M(0x3c3f45, { roughness: 0.95 }), null, 9.9, 0.01, 0, false); street.rotation.x = -Math.PI / 2;
for (let z = -30; z < 30; z += 2.4) { const d = mesh(new THREE.PlaneGeometry(0.12, 1.2), M(0xe8e2cf), null, 9.9, 0.02, z, false); d.rotation.x = -Math.PI / 2; }
boxMM(7.6, 0, -30, 8.2, 0.14, 30, M(0xa79b8b), null, false);   // kerbs / sidewalks
boxMM(11.6, 0, -30, 12.4, 0.14, 30, M(0xa79b8b), null, false);
const rightPave = mesh(new THREE.PlaneGeometry(14, 60), M(0xb3a693), null, 19.3, 0.005, 0, false); rightPave.rotation.x = -Math.PI / 2;

/* ---------------- buildings ---------------- */
const winLit = new THREE.MeshStandardMaterial({ color: 0x2a2018, emissive: 0xffb35c, emissiveIntensity: 0.8, roughness: 0.5, flatShading: true });
const winDark = new THREE.MeshStandardMaterial({ color: 0x2c3a4c, roughness: 0.35, metalness: 0.25, flatShading: true });
const TRIM = 0xefe6d4;

/* A building whose front is at z1. holes = openings into interior rooms; panes = flat windows;
   roof "flat" or "gable". With rooms (slab > 0.5) the front is a thin wall cut into boxes around
   the holes, with a hollow of depth `slab` behind it (closed at the sides) where the rooms sit. */
function building(b) {
  const mat = M(b.color), trim = M(b.trim || TRIM);
  const sd = b.slab || 0.35, ft = sd > 0.5 ? 0.3 : sd;
  boxMM(b.x0, 0, b.z0, b.x1, b.h, b.z1 - sd, mat);
  if (sd > 0.5) { boxMM(b.x0, 0, b.z1 - sd, b.x0 + 0.3, b.h, b.z1 - ft, mat); boxMM(b.x1 - 0.3, 0, b.z1 - sd, b.x1, b.h, b.z1 - ft, mat); }
  const holes = b.holes || [];
  const xs = [...new Set([b.x0, b.x1, ...holes.flatMap((h) => [h[0], h[1]])])].sort((a, c) => a - c);
  const ys = [...new Set([0, b.h, ...holes.flatMap((h) => [h[2], h[3]])])].sort((a, c) => a - c);
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ys.length - 1; j++) {
    const cx = (xs[i] + xs[i + 1]) / 2, cy = (ys[j] + ys[j + 1]) / 2;
    if (holes.some((h) => cx > h[0] && cx < h[1] && cy > h[2] && cy < h[3])) continue;
    boxMM(xs[i], ys[j], b.z1 - ft, xs[i + 1], ys[j + 1], b.z1, mat);
  }
  holes.forEach((h) => {   // sill + lintel on each opening
    boxMM(h[0] - 0.12, h[2] - 0.12, b.z1 - 0.05, h[1] + 0.12, h[2], b.z1 + 0.14, trim);
    boxMM(h[0] - 0.08, h[3], b.z1 - 0.05, h[1] + 0.08, h[3] + 0.1, b.z1 + 0.06, trim);
  });
  (b.panes || []).forEach(([x, y, w, hh, lit]) => {
    boxMM(x - w / 2 - 0.09, y - hh / 2 - 0.09, b.z1, x + w / 2 + 0.09, y + hh / 2 + 0.09, b.z1 + 0.06, trim, null, false);
    const p = mesh(new THREE.PlaneGeometry(w, hh), lit ? winLit : winDark, null, x, y, b.z1 + 0.07, false);
    mesh(new THREE.BoxGeometry(0.05, hh, 0.03), trim, null, x, y, b.z1 + 0.09, false);
    boxMM(x - w / 2 - 0.15, y - hh / 2 - 0.2, b.z1, x + w / 2 + 0.15, y - hh / 2 - 0.09, b.z1 + 0.18, trim);
    p.receiveShadow = false;
  });
  // cornice + roof
  boxMM(b.x0 - 0.15, b.h, b.z0 - 0.15, b.x1 + 0.15, b.h + 0.25, b.z1 + 0.18, trim);
  if (b.roof === "gable") {
    const span = b.z1 - b.z0 + 0.6, rise = b.rise || 2.6;
    const shape = new THREE.Shape(); shape.moveTo(-span / 2, 0); shape.lineTo(span / 2, 0); shape.lineTo(0, rise); shape.closePath();
    const g = new THREE.ExtrudeGeometry(shape, { depth: b.x1 - b.x0 + 0.5, bevelEnabled: false });
    const r = mesh(g, M(b.roofColor || 0xa5533d), null, b.x0 - 0.25, b.h + 0.25, (b.z0 + b.z1) / 2);
    r.rotation.y = Math.PI / 2;
  } else {
    boxMM(b.x0, b.h + 0.25, b.z1 - 0.2, b.x1, b.h + 0.65, b.z1 + 0.05, mat);   // parapet
    if (b.chimney) boxMM(b.chimney - 0.35, b.h, b.z0 + 1, b.chimney + 0.35, b.h + 1.6, b.z0 + 1.7, M(0x8c5a48));
  }
}
// an interior behind an opening: inward-facing box with its own warm light
function room(x0, y0, z0, x1, y1, z1, wall, floor, light) {
  const mats = [M(wall, { side: THREE.BackSide }), M(wall, { side: THREE.BackSide }), M(0xf3ead8, { side: THREE.BackSide }), M(floor, { side: THREE.BackSide }), M(wall, { side: THREE.BackSide }), M(wall, { side: THREE.BackSide })];
  const r = mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mats, null, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, false);
  r.receiveShadow = false;
  const L = new THREE.PointLight(light[0], light[1], 0, 1.6);
  L.position.set(light[2], light[3], light[4]);
  scene.add(L);
  return L;
}
const pane = (x, y, w, h, lit) => [x, y, w, h, lit];

// A · apartments on the left (the teenager's bedroom: 3rd floor, middle column)
const COUPLE = { x0: -6.95, x1: -4.75, y0: 6.6, y1: 8.9, z: 0.4 };
building({
  x0: -9.4, x1: -3.0, z0: -6, z1: 0.4, h: 12.8, color: 0xc77c62, slab: 3.0, chimney: -8.2,
  holes: [[COUPLE.x0, COUPLE.x1, COUPLE.y0, COUPLE.y1]],
  panes: [
    pane(-8.3, 1.6, 1.3, 1.8, true), pane(-3.95, 1.6, 1.3, 1.8, false),
    pane(-8.3, 4.6, 1.1, 1.7, false), pane(-5.85, 4.6, 1.5, 1.7, true), pane(-3.95, 4.6, 1.1, 1.7, false),
    pane(-8.3, 7.85, 1.1, 1.7, true), pane(-3.95, 7.85, 1.1, 1.7, false),
    pane(-8.3, 11, 1.1, 1.6, false), pane(-5.85, 11, 1.5, 1.6, true), pane(-3.95, 11, 1.1, 1.6, true),
  ],
});
boxMM(-7.6, 0, 0.4, -6.4, 2.2, 0.48, M(0x5a3b2c));   // street door
for (const y of [3.7, 10.1]) { boxMM(-9.0, y, 0.4, -7.6, y + 0.12, 1.1, M(TRIM)); for (let x = -8.95; x < -7.6; x += 0.18) boxMM(x, y + 0.12, 1.02, x + 0.04, y + 0.8, 1.06, M(0x2a2a2e)); }
const coupleLight = room(COUPLE.x0 - 1.0, 6.4, -2.55, COUPLE.x1 + 1.0, 9.4, COUPLE.z - 0.3, 0xa9b6d8, 0x6a5040, [0xd9c2ff, 9, -5.85, 9.0, -1.4]);
// the teenager's room: bed along the back wall, posters, a purple LED strip
boxMM(-7.3, 6.4, -2.55, -4.5, 6.72, -1.3, M(0x5a3d2b));            // bed frame
boxMM(-7.25, 6.72, -2.5, -4.55, 6.9, -1.35, M(0xf1eee6));          // mattress
boxMM(-6.1, 6.9, -2.52, -4.5, 6.99, -1.3, M(0x3a5fa8));            // blanket
boxMM(-7.2, 6.9, -2.42, -6.55, 7.06, -1.75, M(0xffffff));          // pillow
boxMM(-7.3, 6.72, -2.6, -7.2, 7.5, -1.3, M(0x5a3d2b));             // headboard
[[-6.55, 8.0, 0.62, 0.82, 0x26304f], [-5.62, 8.12, 0.72, 0.52, 0x2f9c95], [-4.82, 7.92, 0.46, 0.62, 0xf2c14e]].forEach(([x, y, w, h, c]) =>
  mesh(new THREE.PlaneGeometry(w, h), M(c), null, x, y, -2.53, false));
mesh(new THREE.BoxGeometry(3.2, 0.05, 0.05), new THREE.MeshStandardMaterial({ color: 0x8a5cff, emissive: 0xa070ff, emissiveIntensity: 2.2 }), null, -5.85, 9.3, -2.5, false);

// B · filler buildings
building({ x0: -15, x1: -9.6, z0: -10, z1: -1.2, h: 10.4, color: 0x8fa68a, panes: [pane(-13.6, 2, 1.2, 1.8, false), pane(-11.2, 2, 1.2, 1.8, true), pane(-13.6, 5.2, 1.2, 1.7, true), pane(-11.2, 5.2, 1.2, 1.7, false), pane(-13.6, 8.4, 1.2, 1.6, false), pane(-11.2, 8.4, 1.2, 1.6, true)] });
building({ x0: 3.2, x1: 8.0, z0: -13, z1: -5.6, h: 12.4, color: 0xb9a184, roof: "flat", panes: [pane(4.4, 6, 1.1, 1.7, true), pane(6.8, 6, 1.1, 1.7, false), pane(4.4, 9.2, 1.1, 1.6, false), pane(6.8, 9.2, 1.1, 1.6, true)] });
building({ x0: -9.2, x1: -3.4, z0: -15, z1: -7.6, h: 15, color: 0xd6b56c, panes: [pane(-8, 10.2, 1.1, 1.6, true), pane(-6.2, 10.2, 1.1, 1.6, false), pane(-4.5, 10.2, 1.1, 1.6, true), pane(-8, 13.2, 1.1, 1.5, false), pane(-6.2, 13.2, 1.1, 1.5, true), pane(-4.5, 13.2, 1.1, 1.5, false)] });
building({ x0: 12.6, x1: 18.4, z0: -14, z1: -6.6, h: 10.8, color: 0x9d8db2, panes: [pane(14, 6.4, 1.2, 1.7, true), pane(16.8, 6.4, 1.2, 1.7, false), pane(14, 9.2, 1.2, 1.4, false)] });
building({ x0: 17.6, x1: 23, z0: -5, z1: 1.6, h: 11.6, color: 0xc4836b, panes: [pane(19, 4.6, 1.2, 1.7, false), pane(21.6, 4.6, 1.2, 1.7, true), pane(19, 8, 1.2, 1.7, true), pane(21.6, 8, 1.2, 1.7, false)] });
building({ x0: -21, x1: -15.4, z0: -6, z1: 2.6, h: 9.4, color: 0xd9c9a6, roof: "gable", panes: [pane(-19.5, 2, 1.2, 1.8, true), pane(-17, 5.4, 1.2, 1.7, false)] });
// skyline behind
[[-24, 10, 0x7f8aa0], [-14, 16, 0x8d8a98], [-4, 13, 0x9a8f8a], [6, 18, 0x84909e], [16, 12, 0x8e8394], [26, 15, 0x7f8b97], [36, 11, 0x8b8f86]].forEach(([x, h, c], i) => {
  boxMM(x - 4.5, 0, -32 - (i % 2) * 6, x + 4.5, h, -24 - (i % 2) * 6, M(c));
  for (let k = 0; k < 4; k++) mesh(new THREE.PlaneGeometry(0.9, 1.2), (i + k) % 3 ? winDark : winLit, null, x - 3 + k * 2, h - 2.5, -23.9 - (i % 2) * 6, false);
});
for (let i = 0; i < 9; i++) { const c = mesh(new THREE.ConeGeometry(18 + (i % 3) * 6, 14 + (i % 4) * 5, 5), M(0x3f5a4a), null, -80 + i * 22, 0, -95 - (i % 2) * 18, false); c.position.y = (14 + (i % 4) * 5) / 2 - 1; }

// F · the family house, centre back (big living-room window)
const FAM = { x0: -1.9, x1: 1.9, y0: 0.7, y1: 3.0, z: -5.4 };
building({
  x0: -2.8, x1: 3.0, z0: -11, z1: FAM.z, h: 6.2, color: 0xe7dcc3, trim: 0xffffff, slab: 3.0, roof: "gable", rise: 2.8,
  holes: [[FAM.x0, FAM.x1, FAM.y0, FAM.y1]],
  panes: [pane(-1.3, 4.6, 1.1, 1.4, false), pane(1.3, 4.6, 1.1, 1.4, true)],
});
boxMM(2.2, 0, FAM.z, 2.85, 2.1, FAM.z + 0.08, M(0x4f6a5a));
const famLight = room(-2.6, 0, -8.35, 2.8, 3.2, FAM.z - 0.3, 0xf0e2c8, 0x9a7656, [0xffcf9c, 10, 0.0, 2.7, -6.6]);
// sofa
boxMM(-1.75, 0, -8.15, 1.75, 0.45, -7.15, M(0x5e6e8a));
boxMM(-1.75, 0.45, -8.15, 1.75, 1.15, -7.85, M(0x55647e));
boxMM(-1.95, 0, -8.15, -1.7, 0.7, -7.15, M(0x55647e));
boxMM(1.7, 0, -8.15, 1.95, 0.7, -7.15, M(0x55647e));
// picture frames on the back wall: photo + a white layer that fades in (the photo is "lost")
const photoArt = [
  (g, w, h) => { g.fillStyle = "#f2c7a5"; g.fillRect(0, 0, w, h); g.fillStyle = "#e9a989"; g.beginPath(); g.arc(w / 2, h * 0.62, w * 0.27, 0, 7); g.fill(); g.fillStyle = "#3b2a22"; g.fillRect(w * 0.38, h * 0.56, 8, 8); g.fillRect(w * 0.58, h * 0.56, 8, 8); },
  (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#f7b267"); gr.addColorStop(1, "#f25c54"); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = "#33415c"; g.fillRect(0, h * 0.7, w, h * 0.3); },
  (g, w, h) => { g.fillStyle = "#9fd3c7"; g.fillRect(0, 0, w, h); g.fillStyle = "#385170"; [[0.3, 0.55, 0.16], [0.55, 0.5, 0.2], [0.75, 0.62, 0.12]].forEach(([x, y, r]) => { g.beginPath(); g.arc(w * x, h * y, w * r, 0, 7); g.fill(); g.fillRect(w * x - w * r, h * y, w * r * 2, h); }); },
  (g, w, h) => { g.fillStyle = "#fde2e4"; g.fillRect(0, 0, w, h); g.fillStyle = "#e2a0b1"; g.beginPath(); g.arc(w / 2, h * 0.5, w * 0.24, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(w / 2, h * 0.45, w * 0.1, 0, 7); g.fill(); },
];
const frameWhites = photoArt.map((art, i) => {
  const x = -1.35 + i * 0.9;
  boxMM(x - 0.33, 1.72, -8.39, x + 0.33, 2.38, -8.33, M(0x3a2a20));
  mesh(new THREE.PlaneGeometry(0.56, 0.56), new THREE.MeshStandardMaterial({ map: canvasTex(128, 128, art), roughness: 0.6 }), null, x, 2.05, -8.32, false);
  const wm = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.35, transparent: true, opacity: 0 });
  mesh(new THREE.PlaneGeometry(0.56, 0.56), wm, null, x, 2.05, -8.31, false);
  return wm;
});
mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.5, 5), M(0x3a3a3a), null, 2.3, 0.75, -7.8);
mesh(new THREE.ConeGeometry(0.28, 0.32, 7, 1, true), M(0xf3e1bf, { emissive: 0xffdcaa, emissiveIntensity: 0.9, side: THREE.DoubleSide }), null, 2.3, 1.6, -7.8);

// S · the corner barbershop (right, ground floor)
const SHOP = { x0: 3.4, x1: 5.9, y0: 0.45, y1: 2.65, z: 2.0, door: [6.15, 6.95] };
building({
  x0: 3.0, x1: 8.0, z0: -4.6, z1: SHOP.z, h: 9.4, color: 0x8aa5b5, slab: 3.4,
  holes: [[SHOP.x0, SHOP.x1, SHOP.y0, SHOP.y1], [SHOP.door[0], SHOP.door[1], 0, 2.45]],
  panes: [pane(4.0, 4.6, 1.1, 1.6, false), pane(6.6, 4.6, 1.1, 1.6, true), pane(4.0, 7.6, 1.1, 1.6, true), pane(6.6, 7.6, 1.1, 1.6, false)],
});
const shopLight = room(3.1, 0, -1.3, 7.9, 3.0, SHOP.z - 0.3, 0xdfe7e6, 0xd8d2c4, [0xfff1dc, 8, 4.8, 2.6, 0.4]);
// checker floor
const checker = canvasTex(256, 256, (g) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? "#2b2b2e" : "#eeeae0"; g.fillRect(x * 32, y * 32, 32, 32); } });
checker.wrapS = checker.wrapT = THREE.RepeatWrapping; checker.repeat.set(4, 3);
{ const f = mesh(new THREE.PlaneGeometry(4.6, 3.2), new THREE.MeshStandardMaterial({ map: checker, roughness: 0.6 }), null, 5.5, 0.01, 0.1, false); f.rotation.x = -Math.PI / 2; }
mesh(new THREE.PlaneGeometry(2.6, 1.3), new THREE.MeshStandardMaterial({ color: 0xc6d4dc, emissive: 0x9fb2bf, emissiveIntensity: 0.35, roughness: 0.15, metalness: 0.4 }), null, 4.9, 1.75, -1.27, false);
for (let i = 0; i < 6; i++) mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.22, 6), M([0x2f6f62, 0xb6524a, 0xe0b44c][i % 3]), null, 3.9 + i * 0.32, 1.12, -1.15);
boxMM(3.7, 0.98, -1.28, 5.9, 1.02, -1.0, M(0xffffff));
function barberChair(x, z, yaw, seat, parent) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = yaw; scene.add(g);
  mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.08, 10), M(0xb0b4b8, { metalness: 0.6, roughness: 0.3 }), g, 0, 0.04, 0);
  mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.42, 8), M(0xb0b4b8, { metalness: 0.6, roughness: 0.3 }), g, 0, 0.29, 0);
  boxMM(-0.3, 0.48, -0.3, 0.3, 0.64, 0.3, M(seat), g);
  boxMM(-0.3, 0.64, -0.32, 0.3, 1.35, -0.18, M(seat), g);
  boxMM(-0.34, 0.64, -0.3, -0.27, 0.86, 0.26, M(0x1c1c1c), g); boxMM(0.27, 0.64, -0.3, 0.34, 0.86, 0.26, M(0x1c1c1c), g);
  boxMM(-0.16, 1.38, -0.3, 0.16, 1.52, -0.2, M(seat), g);
  return g;
}
barberChair(4.15, 0.25, 0.35, 0x8c2f2a);
// awning, sign, barber pole
const stripes = (a, b, n, vertical) => canvasTex(256, 256, (g) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; if (vertical) g.fillRect(i * 256 / n, 0, 256 / n + 1, 256); else g.fillRect(0, i * 256 / n, 256, 256 / n + 1); } });
function awning(x0, x1, y, z, a, b) {
  const aw = mesh(new THREE.PlaneGeometry(x1 - x0, 0.95), new THREE.MeshStandardMaterial({ map: stripes(a, b, 10, true), side: THREE.DoubleSide, roughness: 0.9 }), null, (x0 + x1) / 2, y, z + 0.4);
  aw.rotation.x = -Math.PI / 2 + 0.55;
  mesh(new THREE.PlaneGeometry(x1 - x0, 0.18), new THREE.MeshStandardMaterial({ map: stripes(a, b, 10, true), side: THREE.DoubleSide }), null, (x0 + x1) / 2, y - 0.48, z + 0.83);
}
function sign(text, x0, x1, y, z, bg, fg, logo) {
  const w = x1 - x0, h = 0.5;
  const tx = canvasTex(1024, Math.round(1024 * h / w), (g, cw, ch) => {
    g.fillStyle = bg; g.fillRect(0, 0, cw, ch);
    g.fillStyle = fg; g.font = `800 ${Math.round(ch * 0.56)}px "Plus Jakarta Sans"`; g.textAlign = "center"; g.textBaseline = "middle";
    g.letterSpacing = `${Math.round(ch * 0.12)}px`;
    g.fillText(text, cw / 2 + (logo ? ch * 0.32 : 0), ch * 0.54);
    if (logo) drawChair(g, cw / 2 - g.measureText(text).width / 2 - ch * 0.42, ch * 0.5, ch * 0.62, fg, 46);
  });
  boxMM(x0, y - h / 2, z, x1, y + h / 2, z + 0.1, M(0x222222));
  mesh(new THREE.PlaneGeometry(w - 0.04, h - 0.04), new THREE.MeshStandardMaterial({ map: tx, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: 0.25 }), null, (x0 + x1) / 2, y, z + 0.11, false);
}
// the Chairo chair mark (5 strokes, viewBox 232 262 560 500) drawn into a 2D canvas
const CHAIR_PATHS = [
  "M337 462V362C337 342.109 344.902 323.032 358.967 308.967C373.032 294.902 392.109 287 412 287H612C631.891 287 650.968 294.902 665.033 308.967C679.098 323.032 687 342.109 687 362V462",
  "M612 587V537C612 522.166 616.399 507.666 624.64 495.332C632.881 482.999 644.594 473.386 658.299 467.709C672.003 462.032 687.083 460.547 701.632 463.441C716.18 466.335 729.544 473.478 740.033 483.967C750.522 494.456 757.665 507.82 760.559 522.368C763.453 536.917 761.968 551.997 756.291 565.701C750.614 579.406 741.001 591.119 728.668 599.36C716.334 607.601 701.834 612 687 612V687H337V612C322.166 612 307.666 607.601 295.332 599.36C282.999 591.119 273.386 579.406 267.709 565.701C262.032 551.997 260.547 536.917 263.441 522.368C266.335 507.82 273.478 494.456 283.967 483.967C294.456 473.478 307.82 466.335 322.368 463.441C336.917 460.547 351.997 462.032 365.701 467.709C379.406 473.386 391.119 482.999 399.36 495.332C407.601 507.666 412 522.166 412 537V587",
  "M412 512H612", "M387 687V737", "M637 687V737",
];
function drawChair(g, cx, cy, size, color, sw) {
  g.save(); const s = size / 560; g.translate(cx - 512 * s, cy - 512 * s); g.scale(s, s);
  g.strokeStyle = color; g.lineWidth = sw; g.lineCap = "round"; g.lineJoin = "round";
  CHAIR_PATHS.forEach((d) => g.stroke(new Path2D(d))); g.restore();
}
const poleTex = canvasTex(128, 256, (g) => { g.fillStyle = "#f7f4ee"; g.fillRect(0, 0, 128, 256); g.save(); g.rotate(-0.5); for (let i = -6; i < 12; i++) { g.fillStyle = i % 2 ? "#c8322b" : "#2c4c8c"; g.fillRect(-200, i * 40, 600, 16); } g.restore(); });
poleTex.wrapS = poleTex.wrapT = THREE.RepeatWrapping;
const poles = [];
function barberPole(x, z) {
  boxMM(x - 0.06, 1.2, z - 0.25, x + 0.06, 1.3, z, M(0xb0b4b8, { metalness: 0.6, roughness: 0.3 }));
  const glass = mesh(new THREE.CylinderGeometry(0.13, 0.13, 1.25, 16), new THREE.MeshStandardMaterial({ map: poleTex, emissive: 0xffffff, emissiveMap: poleTex, emissiveIntensity: 0.35, roughness: 0.25 }), null, x, 1.95, z + 0.12);
  mesh(new THREE.SphereGeometry(0.15, 10, 6, 0, 6.3, 0, 1.6), M(0xd8d8d8, { metalness: 0.6, roughness: 0.3 }), null, x, 2.58, z + 0.12);
  mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.1, 12), M(0xd8d8d8, { metalness: 0.6, roughness: 0.3 }), null, x, 1.3, z + 0.12);
  poles.push(glass);
}
awning(SHOP.x0 - 0.1, SHOP.door[1] + 0.1, 3.05, SHOP.z, "#b8392f", "#f4efe4");
sign("BARBER", 3.4, 7.0, 3.85, SHOP.z, "#1e2a35", "#f4efe4", false);
barberPole(7.35, SHOP.z);

// CB · the other barbershop, across the street (stays unremarkable until the end)
const CB = { x0: 12.6, x1: 15.1, y0: 0.45, y1: 2.65, z: 2.0, door: [15.35, 16.15] };
building({
  x0: 12.4, x1: 17.4, z0: -4.6, z1: CB.z, h: 8.2, color: 0xe6d3b0, slab: 3.4, roof: "gable", rise: 2.2, roofColor: 0x8f4a36,
  holes: [[CB.x0, CB.x1, CB.y0, CB.y1], [CB.door[0], CB.door[1], 0, 2.45]],
  panes: [pane(13.5, 4.8, 1.1, 1.5, true), pane(16.2, 4.8, 1.1, 1.5, false)],
});
const cbLight = room(12.5, 0, -1.3, 17.3, 3.0, CB.z - 0.3, 0xe8c99e, 0x8e6648, [0xffc58a, 13, 14.0, 2.6, 0.2]);
mesh(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshStandardMaterial({ color: 0xd9cfc0, emissive: 0xb39a7c, emissiveIntensity: 0.35, roughness: 0.15, metalness: 0.4 }), null, 13.9, 1.75, -1.27, false);
barberChair(13.6, 0.2, 0.25, 0x2a2a2a);
boxMM(15.0, 0, -0.9, 16.9, 0.5, -0.4, M(0x7a5236));   // waiting bench
boxMM(16.9, 0, -1.2, 17.2, 1.1, -0.9, M(0x5d7b52));    // plant
mesh(new THREE.IcosahedronGeometry(0.42, 0), M(0x4f7d48), null, 17.0, 1.35, -1.0);
awning(CB.x0 - 0.1, CB.door[1] + 0.1, 3.05, CB.z, "#2f3a33", "#e9e2d0");
sign("BARBER", 12.6, 16.2, 3.85, CB.z, "#141414", "#F2EFE6", true);
barberPole(16.5, CB.z);
// the vinyl strip across the bottom of the window: "NO DMs" + the chair mark
{
  const tx = canvasTex(1024, 152, (g, w, h) => {
    g.fillStyle = "rgba(20,20,20,.94)"; rr(g, 0, 0, w, h, 26); g.fill();
    g.fillStyle = "#F2EFE6"; g.font = `800 92px "Plus Jakarta Sans"`; g.textBaseline = "middle"; g.letterSpacing = "6px";
    g.fillText("NO DMs", 52, h * 0.54);
    drawChair(g, w - 112, h * 0.5, 104, "#F2EFE6", 46);
  });
  mesh(new THREE.PlaneGeometry(2.3, 0.34), new THREE.MeshStandardMaterial({ map: tx, transparent: true, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: 0.55 }), null, (CB.x0 + CB.x1) / 2, 0.69, CB.z + 0.03, false);
}

/* ---------------- square furniture ---------------- */
// fountain
mesh(new THREE.CylinderGeometry(1.6, 1.75, 0.55, 8), M(0xbdb3a3), null, -0.6, 0.27, 3.0);
mesh(new THREE.CylinderGeometry(1.42, 1.42, 0.05, 8), M(0x6f9fb3, { roughness: 0.2, metalness: 0.2 }), null, -0.6, 0.5, 3.0, false);
mesh(new THREE.CylinderGeometry(0.16, 0.22, 1.2, 6), M(0xbdb3a3), null, -0.6, 0.9, 3.0);
mesh(new THREE.CylinderGeometry(0.55, 0.2, 0.25, 8), M(0xbdb3a3), null, -0.6, 1.55, 3.0);
// trees
[[-4.2, 7.4, 1.25], [-8.8, 4.2, 1.45], [-11.5, 9.5, 1.3], [-6.4, 13.4, 1.2]].forEach(([x, z, s]) => {
  mesh(new THREE.CylinderGeometry(0.12 * s, 0.18 * s, 1.8 * s, 5), M(0x6b4a33), null, x, 0.9 * s, z);
  mesh(new THREE.IcosahedronGeometry(1.05 * s, 0), M(0x5e8c4f), null, x, 2.3 * s, z);
  mesh(new THREE.IcosahedronGeometry(0.75 * s, 0), M(0x6f9e5c), null, x + 0.3 * s, 2.9 * s, z + 0.2 * s);
});
// benches
[[-5.6, 9.6, 0], [2.2, 12.6, 0.2]].forEach(([x, z, r]) => {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = r; scene.add(g);
  boxMM(-0.8, 0.42, -0.2, 0.8, 0.5, 0.2, M(0x8a5b3a), g); boxMM(-0.8, 0.5, -0.24, 0.8, 0.9, -0.18, M(0x8a5b3a), g);
  boxMM(-0.7, 0, -0.15, -0.6, 0.42, 0.15, M(0x2a2a2a), g); boxMM(0.6, 0, -0.15, 0.7, 0.42, 0.15, M(0x2a2a2a), g);
});
// street lamps (a bulb + a soft halo + a point light each)
const lampBulb = new THREE.MeshStandardMaterial({ color: 0xfff1d0, emissive: 0xffd28a, emissiveIntensity: 2, flatShading: true });
const lamps = [[-6.8, 6.4], [2.4, 8.4], [-3.4, -3.6], [7.6, -0.4], [12.2, 8.8]].map(([x, z]) => {
  mesh(new THREE.CylinderGeometry(0.05, 0.08, 3.6, 6), M(0x26282c), null, x, 1.8, z);
  mesh(new THREE.ConeGeometry(0.26, 0.28, 6), M(0x26282c), null, x, 3.78, z);
  mesh(new THREE.SphereGeometry(0.13, 8, 6), lampBulb, null, x, 3.55, z, false);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot, color: 0xffc06a, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.position.set(x, 3.55, z); halo.scale.setScalar(1.6); scene.add(halo);
  const L = new THREE.PointLight(0xffc27a, 0, 0, 1.7); L.position.set(x, 3.4, z); scene.add(L);
  return { L, halo };
});

/* ---------------- the balcony railing (foreground) ---------------- */
{
  const wood = M(0x4a3426), iron = M(0x1d1f22);
  boxMM(-5, 6.55, 21.75, 5, 6.66, 21.95, wood);
  boxMM(-5, 5.3, 21.8, 5, 5.36, 21.9, iron);
  for (let x = -5; x <= 5; x += 0.3) mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.2, 5), iron, null, x, 5.95, 21.85);
  boxMM(-0.2, 6.2, 21.95, 1.2, 6.55, 22.25, M(0x8a4b35));                    // flower box hanging on the rail
  const fr = rng(5);
  for (let i = 0; i < 9; i++) mesh(new THREE.IcosahedronGeometry(0.09 + fr() * 0.05, 0), M([0xd84d5f, 0xf2c14e, 0xf7f0e3][i % 3]), null, -0.1 + i * 0.16, 6.62 + fr() * 0.1, 22.1 + (fr() - 0.5) * 0.12);
  for (let i = 0; i < 7; i++) mesh(new THREE.IcosahedronGeometry(0.1, 0), M(0x4f7d48), null, -0.05 + i * 0.2, 6.56, 22.05);
  boxMM(-5, 4.6, 20.8, 5, 5.3, 22.6, M(0x9b8670));                            // the balcony slab under it
}

/* ---------------- people ---------------- */
const SKIN = [0xe8c4a8, 0xd9b79a, 0xc99a7b, 0xf0d2b8, 0xb98563];
const HAIR = [0x3a2a20, 0x6b4a2e, 0x241913, 0xb08a5a, 0x4a2418, 0x8a8a8a];
const SHIRTS = [0x2f3b36, 0x7a3a2a, 0x1f2a3a, 0x2e5446, 0xb5893a, 0x8c4a6b, 0x4c6a8c, 0xc9c0b0, 0x5a4a7a];
function person(o = {}) {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const shirt = M(o.shirt ?? 0x2f3b36), pants = M(o.pants ?? 0x2b3140), skin = M(o.skin ?? 0xe2b896), hair = M(o.hair ?? 0x3a2a20);
  const legGeo = new THREE.BoxGeometry(0.16, 0.84, 0.19); legGeo.translate(0, -0.42, 0);
  const legL = mesh(legGeo, pants, body, -0.1, 0.84, 0), legR = mesh(legGeo, pants, body, 0.1, 0.84, 0);
  const torso = mesh(new THREE.CylinderGeometry(0.21, 0.24, 0.64, 7), shirt, body, 0, 1.15, 0); torso.scale.z = 0.72;
  const armGeo = new THREE.BoxGeometry(0.11, 0.58, 0.13); armGeo.translate(0, -0.27, 0);
  const armL = mesh(armGeo, shirt, body, -0.29, 1.43, 0), armR = mesh(armGeo, shirt, body, 0.29, 1.43, 0);
  mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), skin, armL, 0, -0.6, 0); mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), skin, armR, 0, -0.6, 0);
  const head = new THREE.Group(); head.position.set(0, 1.58, 0); body.add(head);
  mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.12, 6), skin, body, 0, 1.5, 0);
  const hm = mesh(new THREE.IcosahedronGeometry(0.17, 1), skin, head, 0, 0.12, 0); hm.scale.set(1, 1.12, 1);
  if (o.hairType !== "bald") {
    const cap = mesh(new THREE.SphereGeometry(0.182, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.52), hair, head, 0, 0.15, -0.015); cap.scale.set(1.02, 1.12, 1.05);
    if (o.hairType === "long") mesh(new THREE.BoxGeometry(0.34, 0.4, 0.1), hair, head, 0, -0.02, -0.12);
    if (o.hairType === "bun") mesh(new THREE.SphereGeometry(0.08, 6, 5), hair, head, 0, 0.32, -0.08);
  }
  if (o.beard) mesh(new THREE.BoxGeometry(0.24, 0.12, 0.08), hair, head, 0, 0.0, 0.13);
  const eyeM = M(0x161616);
  mesh(new THREE.SphereGeometry(0.022, 5, 4), eyeM, head, -0.062, 0.14, 0.168, false);
  mesh(new THREE.SphereGeometry(0.022, 5, 4), eyeM, head, 0.062, 0.14, 0.168, false);
  // phone (held in front of the chest when phoneUp > 0)
  const phone = new THREE.Group(); body.add(phone); phone.position.set(0, 1.24, 0.36);
  mesh(new THREE.BoxGeometry(0.09, 0.16, 0.014), M(0x111111), phone, 0, 0, 0, false);
  const screenMat = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xcfe2ff, emissiveIntensity: 1.4 });
  mesh(new THREE.PlaneGeometry(0.078, 0.145), screenMat, phone, 0, 0, 0.008, false);
  phone.rotation.x = -0.9; phone.visible = false;
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot, color: 0x9cc4ff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.55 }));
  glow.scale.setScalar(0.42); glow.position.set(0, 0.04, 0.05); phone.add(glow);
  if (o.scale) g.scale.setScalar(o.scale);
  scene.add(g);
  return { g, body, legL, legR, armL, armR, head, phone, screenMat };
}
// pose: walk phase/amount, phone up 0..1, sit 0..1, head yaw/pitch
function pose(p, { phase = 0, walk = 0, phone = 0, sit = 0, yaw = 0, pitch = 0, swing = 1 } = {}) {
  const s = Math.sin(phase);
  p.legL.rotation.x = lerp(s * 0.55 * walk, -1.45, sit);
  p.legR.rotation.x = lerp(-s * 0.55 * walk, -1.45, sit);
  p.body.position.y = -0.38 * sit + Math.abs(Math.cos(phase)) * 0.035 * walk;
  const arm = -s * 0.45 * walk * swing;
  p.armL.rotation.x = lerp(arm, -1.12, phone); p.armR.rotation.x = lerp(-arm, -1.12, phone);
  p.armL.rotation.z = lerp(0, 0.42, phone); p.armR.rotation.z = lerp(0, -0.42, phone);
  p.phone.visible = phone > 0.4;
  p.head.rotation.y = yaw; p.head.rotation.x = pitch;
}
function face(p, x, z, toX, toZ) { p.g.position.set(x, 0, z); p.g.rotation.y = Math.atan2(toX - x, toZ - z); }

/* walkers on closed paths; each may leave the square at `exit` time towards `out` */
function loop(points) {
  const segs = []; let L = 0;
  for (let i = 0; i < points.length; i++) { const a = points[i], b = points[(i + 1) % points.length]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]); segs.push({ a, b, l, s: L }); L += l; }
  return { segs, L };
}
function along(path, s) {
  s = ((s % path.L) + path.L) % path.L;
  const sg = path.segs.find((q) => s >= q.s && s < q.s + q.l) || path.segs[0];
  const p = (s - sg.s) / sg.l;
  return { x: lerp(sg.a[0], sg.b[0], p), z: lerp(sg.a[1], sg.b[1], p), dx: sg.b[0] - sg.a[0], dz: sg.b[1] - sg.a[1] };
}
const ellipse = (cx, cz, rx, rz, n, rev) => Array.from({ length: n }, (_, i) => { const a = (rev ? -1 : 1) * i / n * Math.PI * 2; return [cx + Math.cos(a) * rx, cz + Math.sin(a) * rz]; });
const DRIFT = C.barber.driftAway;
const walkerDefs = [
  { path: ellipse(-0.6, 3.0, 3.3, 2.5, 14), speed: 0.85, off: 0, bubble: "dots", exit: DRIFT + 0.2, out: [-14, 5] },
  { path: ellipse(-0.6, 3.0, 3.6, 2.8, 14, true), speed: 0.8, off: 6, bubble: "lines", hairType: "long", exit: DRIFT + 0.9, out: [-14, 9] },
  { path: [[-8.5, -3.2], [6.6, -3.2], [6.6, 11.5], [-8.5, 11.5]], speed: 1.05, off: 3, bubble: "lines", exit: DRIFT + 0.5, out: [-2, 24] },
  { path: [[-8.5, -3.2], [6.6, -3.2], [6.6, 11.5], [-8.5, 11.5]], speed: 0.95, off: 27, bubble: "dots", hairType: "bun", exit: DRIFT + 1.4, out: [-16, 11] },
  { path: [[-7, 12], [5, -2.6], [-2, -3.4], [-8, 4]], speed: 1.0, off: 10, bubble: "heart", exit: DRIFT + 0.3, out: [-2, 26] },
  { path: [[7.9, -12], [7.9, 15], [11.9, 15], [11.9, -12]], speed: 1.15, off: 4, bubble: "dots", exit: null },
  { path: [[11.95, 14], [11.95, -10], [7.85, -10], [7.85, 14]], speed: 1.0, off: 20, bubble: "lines", hairType: "long", exit: null },
  { path: [[-7.6, 2.4], [-3.2, 5.2], [-6.4, 8.6], [-9.4, 6]], speed: 0.75, off: 2, bubble: "dots", exit: DRIFT + 1.1, out: [-16, 4] },
  { path: [[-5, 6.4], [2, 6.8], [1.2, 12.4], [-6, 11.8]], speed: 0.9, off: 7, bubble: "lines", beard: true, exit: DRIFT + 0.7, out: [4, 25] },
  { path: [[-2.8, 9.5], [4.6, 5.0], [5.6, 10.5]], speed: 0.8, off: 1, bubble: "dots", hairType: "bun", exit: DRIFT + 0.4, out: [9.9, 26] },
  { path: ellipse(-6.2, -1.8, 2.0, 1.2, 10), speed: 0.7, off: 0, bubble: "heart", exit: DRIFT + 1.6, out: [-16, -2] },
  { path: [[3.6, 13], [-9, 13.5]], speed: 0.95, off: 5, bubble: "lines", exit: DRIFT + 0.8, out: [-16, 14] },
];
const wr = rng(42);
const walkers = walkerDefs.map((d, i) => {
  const p = person({ shirt: SHIRTS[i % SHIRTS.length], skin: SKIN[i % SKIN.length], hair: HAIR[(i * 3) % HAIR.length], pants: [0x2b3140, 0x3a3a3a, 0x4b4033, 0x22303a][i % 4], hairType: d.hairType, beard: d.beard });
  return { ...d, p, loop: loop(d.path), phone: wr() < 0.55, seed: wr() * 10 };
});
function walkerAt(w, t) {
  const sAt = (tt) => w.off + w.speed * tt;
  let pos = along(w.loop, sAt(t)), x = pos.x, z = pos.z, dx = pos.dx, dz = pos.dz, gone = false, moving = 1;
  if (w.exit != null && t > w.exit) {
    const p0 = along(w.loop, sAt(w.exit)); const ex = w.out[0] - p0.x, ez = w.out[1] - p0.z, L = Math.hypot(ex, ez);
    const d = Math.min(L, (t - w.exit) * 1.5);
    x = p0.x + ex / L * d; z = p0.z + ez / L * d; dx = ex; dz = ez; gone = d >= L;
  }
  return { x, z, dx, dz, gone, moving };
}

// standing chatters by the fountain + bystanders who text "same time?" later
const standers = [
  { at: [-3.0, 1.0], look: [-2.2, 1.6], bubble: "dots" }, { at: [-2.2, 1.7], look: [-3.0, 1.0], bubble: "lines", hairType: "long" },
  { at: [2.6, 6.2], look: [5.0, 2.6], bubble: "lines", st: 0 }, { at: [3.7, 9.4], look: [5.0, 3.0], bubble: "dots", st: 1 },
  { at: [8.0, 8.4], look: [6.0, 3.0], bubble: "heart", st: 2 }, { at: [1.0, 9.8], look: [5.0, 3.0], bubble: "dots", st: 3 },
  { at: [1.9, 3.8], look: [5.0, 2.4], bubble: "lines", st: 4, hairType: "bun" },
].map((d, i) => ({ ...d, p: person({ shirt: SHIRTS[(i + 4) % SHIRTS.length], skin: SKIN[(i + 2) % SKIN.length], hair: HAIR[(i + 1) % HAIR.length], hairType: d.hairType }) }));

// the couple (3rd floor window), the family (sofa), the barbers, the three clients
// the teenager (hoodie), on a rig so he can lie on his back and sit up
const teen = person({ shirt: 0x3d4f8f, skin: 0xe8c4a8, hair: 0x2a1d14, pants: 0x2b2f3a });
const teenRig = new THREE.Group(); scene.add(teenRig); teenRig.add(teen.g);
const dad = person({ shirt: 0x2e5446, skin: 0xd9b79a, hair: 0x241913, beard: true });
const mom = person({ shirt: 0xb5893a, skin: 0xe8c4a8, hair: 0x4a2418, hairType: "bun" });
const kid = person({ shirt: 0xc8322b, skin: 0xf0d2b8, hair: 0x6b4a2e, scale: 0.66 });
const barberS = person({ shirt: 0x1f2a3a, skin: 0xd9b79a, hair: 0x241913, beard: true });
const barberCB = person({ shirt: 0x141414, skin: 0xc99a7b, hair: 0x241913, beard: true });
const clientCB = person({ shirt: 0xf2efe6, skin: 0xe8c4a8, hair: 0x6b4a2e });
const waitCB = person({ shirt: 0x4c6a8c, skin: 0xd9b79a, hair: 0x3a2a20 });
const cape = mesh(new THREE.ConeGeometry(0.55, 0.95, 9, 1, true), M(0xf4f1ea, { side: THREE.DoubleSide }), null, 13.6, 0.95, 0.25);
const clients = [
  { p: person({ shirt: 0x7a3a2a, skin: 0xd9b79a, hair: 0x241913 }), from: [2.4, 7.4], at: [6.1, 3.35], away: [[9.9, 8.5], [9.9, 30]], leave: 0 },
  { p: person({ shirt: 0x2f3b36, skin: 0xe8c4a8, hair: 0x6b4a2e, beard: true }), from: [9.9, 9.5], at: [6.85, 3.75], away: [[9.9, 3.5], [9.9, -30]], leave: 1 },
  { p: person({ shirt: 0x5a4a7a, skin: 0xc99a7b, hair: 0x3a2a20 }), from: [9.85, -6], at: [7.65, 3.3], away: [[2.0, 6.5], [-16, 7]], leave: 2 },
];
const ARRIVE = C.barber.clientsArrive[1];
clients.forEach((c) => { c.dist = Math.hypot(c.at[0] - c.from[0], c.at[1] - c.from[1]); c.speed = 1.35; c.start = ARRIVE - c.dist / c.speed; c.leaveAt = C.barber.leave[c.leave]; });
function clientAt(c, t) {
  const p = c.p;
  if (t < c.start) { p.g.visible = false; return; }
  p.g.visible = true;
  if (t < ARRIVE) { const k = (t - c.start) / (ARRIVE - c.start); const x = lerp(c.from[0], c.at[0], k), z = lerp(c.from[1], c.at[1], k); face(p, x, z, c.at[0], c.at[1]); pose(p, { phase: t * 7.2 + c.leave, walk: 1 }); return; }
  if (t < c.leaveAt) {
    face(p, c.at[0], c.at[1], (SHOP.door[0] + SHOP.door[1]) / 2, SHOP.z);
    // look at each other: alternating glances after lookAround
    const L = C.barber.lookAround, k = t - L;
    let yaw = 0;
    if (k > 0) { const others = [-0.9, 0.9]; const i = Math.floor((k + c.leave * 0.37) / 0.8) % 2; yaw = others[i] * sm(seg(k, 0, 0.25)); }
    pose(p, { yaw, pitch: k > 0 ? 0 : 0.1 });
    return;
  }
  // turn and walk away: two legs of a path
  const pts = [c.at, ...c.away]; let d = (t - c.leaveAt) * 1.5, i = 0;
  while (i < pts.length - 2 && d > Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1])) { d -= Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); i++; }
  const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.min(1, d / L);
  face(p, lerp(a[0], b[0], k), lerp(a[1], b[1], k), b[0], b[1]);
  pose(p, { phase: t * 7.2, walk: 1 });
}

/* ---------------- bubbles (the DM motif) ---------------- */
function bubbleTex(kind, text) {
  return canvasTex(320, 240, (g) => {
    g.shadowColor = "rgba(255,255,255,.9)"; g.shadowBlur = 18;
    g.fillStyle = "rgba(255,253,247,.96)";
    rr(g, 30, 26, 260, 150, 52); g.fill();
    g.beginPath(); g.moveTo(80, 168); g.lineTo(58, 214); g.lineTo(118, 172); g.fill();
    g.shadowBlur = 0;
    g.fillStyle = "#8a8f9c";
    if (kind === "dots") [110, 160, 210].forEach((x) => { g.beginPath(); g.arc(x, 101, 15, 0, 7); g.fill(); });
    if (kind === "lines") { rr(g, 70, 72, 180, 20, 10); g.fill(); rr(g, 70, 110, 120, 20, 10); g.fill(); }
    if (kind === "heart") { g.fillStyle = "#e0566b"; heartPath(g, 160, 104, 54); g.fill(); }
    if (kind === "text") { g.fillStyle = "#2b2f38"; g.font = `700 50px "Plus Jakarta Sans"`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 160, 102); }
  });
}
function heartPath(g, cx, cy, s) { g.beginPath(); g.moveTo(cx, cy + s * 0.55); g.bezierCurveTo(cx - s * 1.1, cy - s * 0.1, cx - s * 0.55, cy - s * 0.85, cx, cy - s * 0.35); g.bezierCurveTo(cx + s * 0.55, cy - s * 0.85, cx + s * 1.1, cy - s * 0.1, cx, cy + s * 0.55); g.closePath(); }
const BTEX = { dots: bubbleTex("dots"), lines: bubbleTex("lines"), heart: bubbleTex("heart") };
const TINTS = [0xffffff, 0xe6f0ff, 0xffeedd, 0xf0e8ff];
function bubbleSprite(tex, tint = 0xffffff, size = 0.62) {
  const g = new THREE.Group();
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: new THREE.Color(tint).multiplyScalar(1.25), transparent: true, depthWrite: false }));
  s.scale.set(size, size * 0.75, 1);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot, color: 0xbfd2ff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.45 }));
  halo.scale.setScalar(size * 2.1);
  g.add(halo, s); scene.add(g);
  return { g, s, halo, size };
}
// every bubble alive before midnight: carried by walkers, standers, and floating at lit windows
const bubbles = [];
walkers.forEach((w, i) => bubbles.push({ owner: w, kind: "walker", b: bubbleSprite(BTEX[w.bubble], TINTS[i % 4]), i }));
standers.forEach((s, i) => bubbles.push({ owner: s, kind: "stander", b: bubbleSprite(BTEX[s.bubble], TINTS[(i + 1) % 4]), i: i + 20 }));
[[-8.3, 9.2, 1.0], [-5.85, 5.9, 1.0], [-3.95, 12.4, 0.9], [-8.3, 3.0, 1.0], [-11.2, 3.4, -0.6], [-13.6, 6.6, -0.6], [-11.2, 9.8, -0.6], [-5.85, 9.6, 0.9],
 [6.6, 6.0, 2.5], [4.0, 9.0, 2.5], [1.3, 5.9, -5.0], [-1.6, 4.4, -4.9], [4.4, 7.4, -5.0], [6.8, 10.6, -5.0], [14.0, 7.8, -6.0], [13.5, 6.2, 2.5], [19.0, 6.0, 2.0], [21.6, 9.4, 2.0],
 [-6.2, 11.6, -7.0], [-8.0, 14.6, -7.0], [-4.5, 11.6, -7.0], [16.2, 6.2, 2.4], [-19.5, 3.4, 3.0], [-17.0, 6.8, 3.0]].forEach(([x, y, z], i) =>
  bubbles.push({ fixed: V(x, y, z), kind: "window", b: bubbleSprite(BTEX[["dots", "lines", "heart"][i % 3]], TINTS[i % 4], 0.7), i: i + 40 }));

/* ---------------- particles (pops, crack, shatter, dissolves) ---------------- */
const MAXP = 4000;
const pGeo = new THREE.BufferGeometry();
const pPos = new Float32Array(MAXP * 3), pCol = new Float32Array(MAXP * 4), pSize = new Float32Array(MAXP);
pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
pGeo.setAttribute("color", new THREE.BufferAttribute(pCol, 4));
pGeo.setAttribute("size", new THREE.BufferAttribute(pSize, 1));
const pMat = new THREE.ShaderMaterial({
  uniforms: { map: { value: softDot }, scale: { value: 1 } },
  vertexShader: `attribute vec4 color; attribute float size; varying vec4 vC; uniform float scale;
    void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_PointSize = size * scale / -mv.z; gl_Position = projectionMatrix * mv; }`,
  fragmentShader: `uniform sampler2D map; varying vec4 vC; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC.rgb * 1.6, vC.a * t.a); }`,
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
});
const points = new THREE.Points(pGeo, pMat); points.frustumCulled = false; scene.add(points);
const emitters = []; // { t0, pos (Vector3 or fn), n, speed, up, life, size, color, seed }
function emit(o) { emitters.push({ n: 14, speed: 1.1, up: 0.5, life: 1.6, size: 0.14, color: [1, 0.97, 0.9], seed: emitters.length * 97 + 3, ...o }); }

/* ---------------- story props ---------------- */
// couple: heart bubble that cracks into two halves
const heartTex = (side) => canvasTex(256, 256, (g) => {
  g.save(); g.beginPath();
  const crack = [[128, 30], [116, 70], [140, 102], [112, 140], [138, 176], [124, 230]];
  if (side === "L") { g.moveTo(0, 0); crack.forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(0, 256); }
  else if (side === "R") { g.moveTo(256, 0); crack.forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(256, 256); }
  else g.rect(0, 0, 256, 256);
  g.closePath(); g.clip();
  g.shadowColor = "rgba(255,170,190,.9)"; g.shadowBlur = 22;
  g.fillStyle = "#ff5c7a"; heartPath(g, 128, 120, 92); g.fill(); g.restore();
});
const heartWhole = new THREE.Sprite(new THREE.SpriteMaterial({ map: heartTex(), transparent: true, depthWrite: false, color: new THREE.Color(1.3, 1.3, 1.3) }));
const heartL = new THREE.Sprite(new THREE.SpriteMaterial({ map: heartTex("L"), transparent: true, depthWrite: false, color: new THREE.Color(1.3, 1.3, 1.3) }));
const heartR = new THREE.Sprite(new THREE.SpriteMaterial({ map: heartTex("R"), transparent: true, depthWrite: false, color: new THREE.Color(1.3, 1.3, 1.3) }));
scene.add(heartWhole, heartL, heartR);
const HEART_AT = V(-5.75, 8.3, 0.75);

// family: voice-message waveform bubble above mom (flattens), flower sticker (shatters)
const waveTex = canvasTex(512, 220, () => {});
function drawWave(flat, t) {
  const { g } = waveTex.userData; const w = 512, h = 220;
  g.clearRect(0, 0, w, h);
  g.shadowColor = "rgba(255,255,255,.8)"; g.shadowBlur = 16; g.fillStyle = "rgba(255,253,247,.96)";
  rr(g, 20, 20, 472, 150, 60); g.fill(); g.beginPath(); g.moveTo(400, 162); g.lineTo(430, 212); g.lineTo(360, 166); g.fill();
  g.shadowBlur = 0;
  g.fillStyle = "#3d7a68"; g.beginPath(); g.arc(88, 95, 34, 0, 7); g.fill();
  g.fillStyle = "#fff"; g.beginPath(); g.moveTo(78, 78); g.lineTo(78, 112); g.lineTo(106, 95); g.fill();
  g.fillStyle = "#3a3f4a";
  for (let i = 0; i < 26; i++) {
    const a = 0.25 + 0.75 * Math.abs(Math.sin(i * 1.7 + 0.6) * Math.cos(i * 0.43 + t * 6));
    const bh = Math.max(4, a * 84 * (1 - flat));
    rr(g, 142 + i * 12.5, 95 - bh / 2, 7, bh, 3.5); g.fill();
  }
  waveTex.needsUpdate = true;
}
const wave = new THREE.Sprite(new THREE.SpriteMaterial({ map: waveTex, transparent: true, depthWrite: false, color: new THREE.Color(1.2, 1.2, 1.2) }));
wave.scale.set(1.25, 0.54, 1); scene.add(wave);
const WAVE_AT = V(-0.1, 2.35, -6.6);
const flower = new THREE.Group(); scene.add(flower);
const FLOWER_AT = V(1.05, 2.45, -6.4);
const petals = [];
for (let i = 0; i < 6; i++) {
  const a = i / 6 * Math.PI * 2;
  const m = mesh(new THREE.SphereGeometry(0.11, 6, 4), new THREE.MeshStandardMaterial({ color: 0xf28ab2, emissive: 0xf28ab2, emissiveIntensity: 0.35, flatShading: true, transparent: true }), flower, Math.cos(a) * 0.14, Math.sin(a) * 0.14, 0, false);
  m.scale.set(1, 0.62, 0.35); m.rotation.z = a; petals.push({ m, a, kind: "petal" });
}
petals.push({ m: mesh(new THREE.SphereGeometry(0.075, 6, 4), new THREE.MeshStandardMaterial({ color: 0xffd25e, emissive: 0xffc23e, emissiveIntensity: 0.4, flatShading: true, transparent: true }), flower, 0, 0, 0.03, false), a: 0, kind: "core" });
for (const s of [-1, 1]) { const m = mesh(new THREE.SphereGeometry(0.08, 5, 3), new THREE.MeshStandardMaterial({ color: 0x6fae5a, emissive: 0x4f8e3a, emissiveIntensity: 0.3, flatShading: true, transparent: true }), flower, s * 0.12, -0.25, 0, false); m.scale.set(1.4, 0.5, 0.3); m.rotation.z = s * 0.6; petals.push({ m, a: s > 0 ? 5.5 : 3.9, kind: "leaf" }); }
const stem = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 4), new THREE.MeshStandardMaterial({ color: 0x4f8e3a, transparent: true }), flower, 0, -0.2, 0, false);
petals.push({ m: stem, a: 4.7, kind: "stem" });

// barber: the empty chat list, floating by his phone
const emptyTex = canvasTex(520, 640, (g) => {
  g.shadowColor = "rgba(255,255,255,.7)"; g.shadowBlur = 20;
  g.fillStyle = "rgba(255,253,247,.97)"; rr(g, 20, 20, 480, 600, 54); g.fill(); g.shadowBlur = 0;
  g.fillStyle = "#1b1e24"; g.font = `800 66px "Plus Jakarta Sans"`; g.textBaseline = "alphabetic"; g.fillText("Chats", 62, 118);
  g.fillStyle = "#e9e6de"; rr(g, 60, 140, 400, 52, 26); g.fill();
  g.fillStyle = "#e3e0d8";
  for (let i = 0; i < 4; i++) { g.globalAlpha = 0.55 - i * 0.1; g.beginPath(); g.arc(98, 252 + i * 92, 30, 0, 7); g.fill(); rr(g, 146, 236 + i * 92, 220, 16, 8); g.fill(); rr(g, 146, 262 + i * 92, 150, 12, 6); g.fill(); }
  g.globalAlpha = 1; g.fillStyle = "#1b1e24"; g.fillStyle = "rgba(255,253,247,.92)"; rr(g, 60, 300, 400, 110, 30); g.fill(); g.fillStyle = "#1b1e24"; g.font = `800 56px "Plus Jakarta Sans"`; g.textAlign = "center"; g.fillText("No messages", 260, 375);
});
const emptyList = new THREE.Sprite(new THREE.SpriteMaterial({ map: emptyTex, transparent: true, depthWrite: false, depthTest: false, color: new THREE.Color(1.15, 1.15, 1.15) }));
emptyList.renderOrder = 10; scene.add(emptyList);
const EMPTY_AT = V(6.05, 2.15, 2.6);

// "same time?" bubbles that float towards the shop and dissolve before reaching it
const sameTex = bubbleTex("text", "same time?");
const SAME = standers.filter((s) => s.st != null).map((s, i) => {
  const [a, b] = C.barber.sameTime;
  return { s, b: bubbleSprite(sameTex, 0xffffff, 1.25), t0: a + (b - a - 1.5) * (i / 4), dur: 1.5 };
});
const SHOP_TARGET = V(4.6, 1.9, 2.4);

/* ---------------- emitters for every scripted pop ---------------- */
bubbles.forEach((bb, i) => emit({ t0: C.wipe + (i % 5) * 0.012, pos: () => bb.lastPos.clone(), n: 16, speed: 0.9, up: 0.55, life: 1.9, size: 0.16, seed: 1000 + i * 31, color: [1, 0.97, 0.92] }));
emit({ t0: C.teen.crack + 0.05, pos: () => HEART_AT.clone(), n: 22, speed: 0.55, up: -0.2, life: 1.4, size: 0.08, color: [1, 0.45, 0.55] });
emit({ t0: C.family.flowerShatter, pos: () => FLOWER_AT.clone(), n: 24, speed: 0.7, up: 0.2, life: 1.3, size: 0.07, color: [1, 0.7, 0.85] });
SAME.forEach((q, i) => emit({ t0: q.t0 + q.dur * 0.68, pos: () => q.lastPos.clone(), n: 12, speed: 0.5, up: 0.4, life: 1.1, size: 0.12, seed: 7000 + i * 13 }));

/* ---------------- camera ---------------- */
const SHOTS = C.shots;
function camAt(t) {
  const K = C.camera;
  let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++;
  const A = SHOTS[K[i][1]];
  let pos = V(...A.pos), look = V(...A.look), fov = A.fov, ap = A.aperture;
  if (K[i + 1]) {
    const B = SHOTS[K[i + 1][1]], kind = K[i + 1][2];
    const raw = seg(t, K[i][0], K[i + 1][0]);
    if (K[i][1] === K[i + 1][1]) fov *= 1 - 0.06 * sm(raw);                 // a slow push while holding a shot
    else {
      const p = kind === "whip" ? whip(raw) : eio(raw);
      pos.lerp(V(...B.pos), p); look.lerp(V(...B.look), p); fov = lerp(A.fov, B.fov, p); ap = lerp(A.aperture, B.aperture, p);
      // keep the focus distance smooth: interpolate it separately
    }
  } else {
    // after the last key: hold with a very slow push
    fov *= 1 - 0.03 * sm(seg(t, K[i][0], K[i][0] + 3));
  }
  // drift: slow, layered sines (deterministic)
  const d = C.drift;
  pos.x += d * Math.sin(t * 0.21 + 0.4) + d * 0.4 * Math.sin(t * 0.53);
  pos.y += d * 0.5 * Math.sin(t * 0.17 + 1.1);
  look.x += d * 0.12 * Math.sin(t * 0.29 + 2.0);
  look.y += d * 0.1 * Math.sin(t * 0.23);
  return { pos, look, fov, ap };
}
// focus distance follows the look point, but is interpolated on its own so a whip pulls focus cleanly
function focusAt(c) { return c.pos.distanceTo(c.look); }

/* ---------------- render ---------------- */
let lastT = -1;
function renderAt(t) {
  if (!built) return;
  t = Math.max(0, Math.min(C.duration - C.trimStart, t)) + C.trimStart;   // film time → story time
  if (t === lastT) return;
  lastT = t;
  // world time: stops dead at the freeze, picks up again behind the phone
  const tw = t < C.freeze ? t : t < C.worldResume ? C.freeze : C.freeze + (t - C.worldResume);
  const tc = Math.min(t, C.freeze);   // the camera stays where it froze

  /* light */
  const L = lightAt(tw);
  sky.material.uniforms.top.value.copy(L.top); sky.material.uniforms.hor.value.copy(L.hor); sky.material.uniforms.glow.value.copy(L.glow);
  sky.material.uniforms.sunDir.value.set(...L.sd).normalize();
  hemi.color.copy(L.hs); hemi.groundColor.copy(L.hg); hemi.intensity = L.hi;
  sun.color.copy(L.sc); sun.intensity = L.si;
  sun.position.copy(sun.target.position).add(V(...L.sd).normalize().multiplyScalar(60));
  fog.color.copy(L.fog);
  starMat.opacity = L.stars; moon.material.opacity = L.moon; moonHalo.material.opacity = L.moon * 0.35;
  winLit.emissiveIntensity = 0.85 * L.win;
  lampBulb.emissiveIntensity = 0.3 + 2.4 * L.lamp;
  lamps.forEach((l) => { l.L.intensity = 6 * L.lamp; l.halo.material.opacity = 0.75 * L.lamp; });
  coupleLight.intensity = 6 + 6 * L.win; famLight.intensity = 7 + 6 * L.win; shopLight.intensity = 9; cbLight.intensity = 13;
  poles.forEach((p) => { p.material.map.offset.y = (tw * 0.45) % 1; });

  /* walkers + their bubbles */
  walkers.forEach((w) => {
    const s = walkerAt(w, tw);
    w.p.g.visible = !s.gone;
    w.p.g.position.set(s.x, 0, s.z); w.p.g.rotation.y = Math.atan2(s.dx, s.dz);
    const ph = (w.off + w.speed * tw) * 4.6 + w.seed;
    const phoneUp = w.phone && tw < C.wipe + 0.4 ? 1 : 0;
    pose(w.p, { phase: ph, walk: 1, phone: phoneUp, pitch: phoneUp ? 0.45 : 0, swing: 1 });
    w.head = V(s.x, 2.35, s.z);
  });
  standers.forEach((s, i) => {
    face(s.p, s.at[0], s.at[1], s.look[0], s.look[1]);
    const texting = s.st != null && tw > C.barber.sameTime[0] - 0.6 && tw < C.barber.sameTime[1] + 0.6;
    const night = tw < C.wipe + 0.4;
    pose(s.p, { phone: night || texting ? 1 : 0, pitch: night || texting ? 0.45 : 0.05 * Math.sin(tw * 0.8 + i), yaw: 0.15 * Math.sin(tw * 0.5 + i * 2) });
    s.head = V(s.at[0], 2.35, s.at[1]);
  });
  // every bubble: bobs, swells just before midnight, pops at the wipe
  const pre = seg(tw, C.wipe - 0.18, C.wipe);
  bubbles.forEach((bb) => {
    const base = bb.kind === "window" ? bb.fixed : (bb.owner.head || V(0, -10, 0));
    const p = base.clone(); p.y += 0.08 * Math.sin(tw * 1.6 + bb.i * 1.3) + (bb.kind === "window" ? 0 : 0.05);
    bb.lastPos = p;
    const alive = tw < C.wipe && !(bb.owner && bb.owner.p && !bb.owner.p.g.visible);
    bb.b.g.visible = alive;
    if (!alive) return;
    bb.b.g.position.copy(p);
    const k = 1 + 0.22 * pre ** 2 + 0.03 * Math.sin(tw * 3 + bb.i);
    const pop = 1 - 0.0 * pre;
    bb.b.s.scale.set(bb.b.size * k, bb.b.size * 0.75 * k, 1);
    bb.b.halo.scale.setScalar(bb.b.size * 2.1 * k);
    bb.b.s.material.opacity = pop; bb.b.halo.material.opacity = 0.45 * L.lamp + 0.1;
  });

  /* the teenager: on his back, texting his crush; her heart cracks on "Gone" and he loses it */
  {
    const P = C.teen, c0 = P.crack;
    // lying on his back (feet at the foot of the bed, face up) ↔ sitting on the bed facing the window
    const LIE = { pos: V(-4.95, 7.08, -1.95), rz: Math.PI / 2, ry: Math.PI / 2 };
    const SIT = { pos: V(-5.8, 6.46, -1.85), rz: 0, ry: 0 };
    const up = eo(seg(tw, c0 + 0.05, c0 + 0.38)) * (1 - ei(seg(tw, c0 + 1.75, c0 + 2.05)));   // bolts up… then flops back
    teenRig.position.copy(LIE.pos).lerp(SIT.pos, up);
    teenRig.rotation.z = lerp(LIE.rz, SIT.rz, up);
    teen.g.rotation.y = lerp(LIE.ry, SIT.ry, up);
    const texting = tw < c0 + 0.05 ? 1 : 0;
    pose(teen, { sit: up, phone: texting, pitch: texting ? -0.15 + 0.04 * Math.sin(tw * 2.1) : 0 });
    teen.screenMat.emissiveIntensity = 1.8;
    if (texting) { teen.armR.rotation.x += 0.05 * Math.sin(tw * 13); }                         // thumbs going
    // panic, sitting up: hands on his head, head shaking "no no no"
    const panic = sm(seg(tw, c0 + 0.3, c0 + 0.45)) * (1 - sm(seg(tw, c0 + 1.65, c0 + 1.8)));
    if (panic > 0) {
      teen.armL.rotation.x = lerp(teen.armL.rotation.x, -2.75, panic); teen.armR.rotation.x = lerp(teen.armR.rotation.x, -2.75, panic);
      teen.armL.rotation.z = lerp(teen.armL.rotation.z, 0.6, panic); teen.armR.rotation.z = lerp(teen.armR.rotation.z, -0.6, panic);
      teen.head.rotation.y = 0.5 * Math.sin((tw - c0) * Math.PI * 2 * 3.2) * panic;
      teen.head.rotation.x = -0.25 * panic;
      teen.body.position.y += 0.035 * Math.abs(Math.sin((tw - c0) * 20)) * panic;
    }
    // flopped back down: a tantrum — legs kicking, arms flailing — that dies into one hand on the forehead
    const tant = tw > c0 + 2.0 ? Math.max(0, 1 - (tw - c0 - 2.0) / 1.7) : 0, after = sm(seg(tw, c0 + 3.2, c0 + 3.7));
    if (tw > c0 + 2.0) {
      const f = (tw - c0) * Math.PI * 2;
      teen.legL.rotation.x = -0.75 * Math.max(0, Math.sin(f * 4.4)) * tant; teen.legR.rotation.x = -0.75 * Math.max(0, Math.sin(f * 4.4 + Math.PI)) * tant;
      teen.armL.rotation.x = (-1.4 + 0.9 * Math.sin(f * 3.8)) * tant; teen.armR.rotation.x = lerp((-1.4 + 0.9 * Math.sin(f * 3.8 + 2)) * tant, -2.55, after);
      teen.armR.rotation.z = lerp(0, -0.75, after);
      teen.head.rotation.y = 0.35 * Math.sin(f * 2.6) * tant;
    }
    // her heart: appears while he texts, cracks, halves drift apart and fall
    const hIn = sm(seg(tw, P.heartIn, P.heartIn + 0.8)), k = seg(tw, c0, c0 + 1.3);
    const hs = 0.62 * (1 + 0.04 * Math.sin(tw * 4));
    heartWhole.visible = tw < c0 && hIn > 0; heartWhole.position.copy(HEART_AT); heartWhole.position.y += 0.05 * Math.sin(tw * 1.5);
    heartWhole.scale.setScalar(hs * (0.6 + 0.4 * eo(hIn))); heartWhole.material.opacity = hIn * (1 - 0.0);
    const shake = tw > c0 - 0.35 && tw < c0 ? 0.02 * Math.sin(tw * 90) : 0; heartWhole.position.x += shake;
    [heartL, heartR].forEach((h, i) => {
      const s = i ? 1 : -1;
      h.visible = tw >= c0 && k < 1;
      h.position.copy(HEART_AT).add(V(s * (0.04 + 0.28 * eo(k)), -0.9 * k * k, 0));
      h.material.rotation = s * -0.5 * eo(k);
      h.scale.setScalar(hs); h.material.opacity = 1 - sm(seg(k, 0.35, 1));
    });
  }

  /* the family */
  {
    const F = C.family;
    face(dad, -0.95, -7.55, -0.95, 0); face(mom, 0.05, -7.55, 0.05, 0); face(kid, 1.0, -7.45, 1.0, 0);
    pose(dad, { sit: 1, phone: 1, pitch: 0.45 }); pose(mom, { sit: 1, phone: 0.5 * (1 - seg(tw, F.voiceFlatten[1], F.voiceFlatten[1] + 0.5)), pitch: 0.2, yaw: 0.1 * Math.sin(tw) });
    pose(kid, { sit: 1, phone: 1, pitch: 0.5 }); kid.body.position.y += 0.1;
    // frames turn white, one by one
    frameWhites.forEach((m, i) => { m.opacity = sm(seg(tw, F.frames[i], F.frames[i] + 0.55)); });
    // voice message bubble
    const wIn = sm(seg(tw, F.voiceFlatten[0] - 1.2, F.voiceFlatten[0] - 0.7)), wOut = sm(seg(tw, F.voiceFlatten[1] + 0.4, F.voiceFlatten[1] + 1.0));
    wave.visible = wIn > 0 && wOut < 1;
    if (wave.visible) {
      drawWave(eio(seg(tw, F.voiceFlatten[0], F.voiceFlatten[1])), tw);
      wave.position.copy(WAVE_AT); wave.position.y += 0.03 * Math.sin(tw * 1.4);
      wave.material.opacity = wIn * (1 - wOut);
      const k = 0.85 + 0.15 * eo(wIn); wave.scale.set(1.25 * k, 0.54 * k, 1);
    }
    // flower sticker: appears, wobbles, shatters
    const fIn = sm(seg(tw, F.flowerShatter - 1.4, F.flowerShatter - 0.9)), s0 = F.flowerShatter, k = seg(tw, s0, s0 + 1.2);
    flower.visible = fIn > 0 && k < 1;
    flower.position.copy(FLOWER_AT); flower.position.y += 0.03 * Math.sin(tw * 1.8);
    flower.rotation.z = 0.08 * Math.sin(tw * 2.2);
    flower.scale.setScalar(0.7 + 0.3 * eo(fIn));
    const r = rng(99);
    petals.forEach((pt) => {
      const dir = V(Math.cos(pt.a), Math.sin(pt.a), 0.4 + r());
      if (!pt.home) pt.home = pt.m.position.clone();
      pt.m.position.copy(pt.home).add(dir.multiplyScalar(0.55 * eo(k))).add(V(0, -0.5 * k * k, 0));
      pt.m.rotation.x = 3 * k * (r() - 0.5); pt.m.rotation.y = 3 * k * (r() - 0.5);
      pt.m.material.opacity = fIn * (1 - sm(seg(k, 0.3, 1)));
    });
  }

  /* the barbershop */
  {
    const Bc = C.barber;
    face(barberS, 4.95, 0.55, 4.95, 5);
    const lookUp = sm(seg(tw, Bc.lookAround - 0.2, Bc.lookAround + 0.2));
    pose(barberS, { phone: 1 - 0.7 * lookUp, pitch: lerp(0.5, 0.0, lookUp), yaw: 0.75 * lookUp });
    barberS.screenMat.emissiveIntensity = 0.7;
    const [e0, e1] = Bc.emptyList, eIn = sm(seg(tw, e0, e0 + 0.45)), eOut = sm(seg(tw, e1 - 0.4, e1));
    emptyList.visible = eIn > 0 && eOut < 1;
    emptyList.position.copy(EMPTY_AT); emptyList.position.y += 0.02 * Math.sin(tw * 1.3);
    const ek = 0.8 + 0.2 * eo(eIn); emptyList.scale.set(1.05 * ek, 1.3 * ek, 1); emptyList.material.opacity = eIn * (1 - eOut);
    clients.forEach((c) => clientAt(c, tw));
    // "same time?" — float from the bystanders towards the shop, dissolve on the way
    SAME.forEach((q) => {
      const k = seg(tw, q.t0, q.t0 + q.dur);
      q.b.g.visible = k > 0 && k < 0.7;
      const from = (q.s.head || V(0, 0, 0)).clone().add(V(0, 0.3, 0));
      const p = from.lerp(SHOP_TARGET, eio(k) * 0.8); p.y += 0.6 * Math.sin(Math.PI * k);
      q.lastPos = p;
      if (!q.b.g.visible) return;
      q.b.g.position.copy(p);
      const a = sm(seg(k, 0, 0.12)) * (1 - sm(seg(k, 0.5, 0.68)));
      q.b.s.material.opacity = a; q.b.halo.material.opacity = 0.25 * a;
      const sc = 1.25 * (0.7 + 0.3 * eo(seg(k, 0, 0.15)));
      q.b.s.scale.set(sc, sc * 0.75, 1); q.b.halo.scale.setScalar(sc * 2);
    });
  }

  /* the other barber: calm, warm, busy */
  {
    face(clientCB, 13.6, 0.2, 13.6 + Math.sin(0.25) * 3, 0.2 + Math.cos(0.25) * 3);
    pose(clientCB, { sit: 1, pitch: 0.1 }); clientCB.body.position.y += 0.18;
    cape.position.set(13.6, 0.95, 0.24); cape.rotation.y = 0.25;
    face(barberCB, 13.85, -0.55, 13.6, 0.3);
    pose(barberCB, { pitch: 0.35, yaw: 0.1 * Math.sin(tw * 0.9) });
    barberCB.armR.rotation.x = -1.25 + 0.18 * Math.sin(tw * 9); barberCB.armR.rotation.z = -0.5 + 0.1 * Math.sin(tw * 4.5);
    barberCB.armL.rotation.x = -0.9; barberCB.armL.rotation.z = 0.5;
    face(waitCB, 15.9, -0.65, 15.9, 5); pose(waitCB, { sit: 1, phone: 1, pitch: 0.45 }); waitCB.body.position.y += 0.08;
  }

  /* particles */
  {
    let n = 0;
    for (const e of emitters) {
      const age = tw - e.t0; if (age < 0 || age > e.life) continue;
      const r = rng(e.seed), o = e.pos();
      for (let i = 0; i < e.n && n < MAXP; i++, n++) {
        const th = r() * Math.PI * 2, ph = Math.acos(2 * r() - 1), sp = e.speed * (0.4 + 0.6 * r());
        const v = V(Math.sin(ph) * Math.cos(th) * sp, Math.cos(ph) * sp * 0.7 + e.up, Math.sin(ph) * Math.sin(th) * sp);
        const d = (1 - Math.exp(-age * 2.4)) / 2.4;               // drag
        pPos[n * 3] = o.x + v.x * d; pPos[n * 3 + 1] = o.y + v.y * d - 0.15 * age * age; pPos[n * 3 + 2] = o.z + v.z * d;
        const f = 1 - age / e.life;
        pCol[n * 4] = e.color[0]; pCol[n * 4 + 1] = e.color[1]; pCol[n * 4 + 2] = e.color[2]; pCol[n * 4 + 3] = f * f;
        pSize[n] = e.size * (0.6 + 0.8 * r()) * (0.6 + 0.4 * f);
      }
    }
    for (let i = n; i < MAXP; i++) pCol[i * 4 + 3] = 0;
    pGeo.setDrawRange(0, n);
    pGeo.attributes.position.needsUpdate = pGeo.attributes.color.needsUpdate = pGeo.attributes.size.needsUpdate = true;
  }

  /* camera + lens */
  const cam = camAt(tc);
  const zoom = t > C.freeze ? 1 - 0.04 * sm(seg(t, C.freeze, C.phoneFly)) : 1;   // subtle slow zoom during the freeze
  camera.position.copy(cam.pos); camera.fov = cam.fov * zoom; camera.lookAt(cam.look); camera.updateProjectionMatrix();
  pMat.uniforms.scale.value = H / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
  post.uniforms.focus.value = focusAt(cam);
  post.uniforms.ap.value = cam.ap;
  // whip-pan shutter: how far the look point moves on screen in one frame
  {
    const prev = camAt(Math.max(0, tc - 1 / 30));
    const yaw = (c) => Math.atan2(c.look.x - c.pos.x, -(c.look.z - c.pos.z));
    const dyaw = Math.abs(yaw(cam) - yaw(prev));
    const hfov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * W / H);
    post.uniforms.mblur.value = t < C.freeze ? Math.min(90, dyaw / hfov * W * 0.6) : 0;
  }
  post.uniforms.expo.value = L.expo;
  post.uniforms.scrim.value = clamp(L.hi - 0.5) * (1 - sm(seg(t, C.phoneFly, C.phoneLand)));   // only needed once it's bright
  post.uniforms.desat.value = t >= C.freeze && t < C.phoneLand ? 0.82 * sm(seg(t, C.freeze, C.freeze + 0.18)) : 0;
  const behind = sm(seg(t, C.phoneFly, C.phoneLand));
  post.uniforms.gblur.value = 24 * behind;
  post.uniforms.dim.value = 0.32 * behind;
  post.uniforms.fade.value = sm(seg(t, C.fadeToBlack[0], C.fadeToBlack[1]));

  renderer.setRenderTarget(rt); renderer.render(scene, camera);
  renderer.setRenderTarget(null); renderer.render(postScene, postCam);
}

/* ---------------- boot ---------------- */
let built = true;
renderer.compile(scene, camera);
renderAt(window.__hfThreeTime || 0);
resolveReady();
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__dmRender = renderAt;
