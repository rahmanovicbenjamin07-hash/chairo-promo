/* The barber's living room, rendered from film time only.

   renderAt(t) is a pure function of t: camera, light, the barber's pose, the props,
   the TV picture and the DM bubbles are computed from window.OC (config.js) and t.
   No clocks, no unseeded randomness. HyperFrames' three adapter seeks it via "hf-seek".

   Layers: #room (WebGL: the room, then one post pass = depth of field, a soft bloom,
   exposure, ACES, the grade, the freeze desaturation, the blur behind the phone,
   vignette, grain, the screen shake) and #bubbles (2D canvas: the DM bubbles, anchored
   to the projected position of his phone, sharp, never blurred). */
import * as THREE from "three";

const C = window.OC;
const W = 1080, H = 1920;

let resolveReady;
window.__hf = window.__hf || {};
window.__hf.buildReady = window.__hf.buildReady || {};
window.__hf.buildReady["oc-room"] = new Promise((r) => (resolveReady = r));
try {
  await Promise.all(['800 40px "Plus Jakarta Sans"', '700 30px "Plus Jakarta Sans"', '600 30px "Plus Jakarta Sans"', '800 60px "Instrument Serif"'].map((f) => document.fonts.load(f)));
} catch (e) { /* system font fallback */ }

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
const vnoise = (x) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const SC = Object.fromEntries(C.scenes.map(([n, a, b], i) => [n, { a, b, i }]));
function sceneAt(t) { let s = C.scenes[0]; for (const x of C.scenes) if (t >= x[1]) s = x; return s[0]; }

/* ---------------- renderer + post ---------------- */
const canvas = document.getElementById("room");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: "high-performance" });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, W / H, 0.05, 60);
const NEAR = 0.05, FAR = 60;
const rt = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
rt.depthTexture = new THREE.DepthTexture(W, H);
rt.depthTexture.type = THREE.FloatType;

const post = new THREE.ShaderMaterial({
  uniforms: {
    tC: { value: rt.texture }, tD: { value: rt.depthTexture }, res: { value: new THREE.Vector2(W, H) },
    focus: { value: 3 }, ap: { value: 8 }, gblur: { value: 0 }, expo: { value: 1 }, desat: { value: 0 }, dim: { value: 0 },
    grade: { value: new THREE.Vector3(1, 1, 1) }, bloom: { value: 0.5 }, shift: { value: new THREE.Vector2(0, 0) }, zoom: { value: 1 }, frame: { value: 0 },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
  fragmentShader: `
    uniform sampler2D tC, tD; uniform vec2 res, shift;
    uniform float focus, ap, gblur, expo, desat, dim, bloom, zoom, frame; uniform vec3 grade;
    varying vec2 vUv;
    const float NEAR = ${NEAR.toFixed(3)}, FAR = ${FAR.toFixed(1)}, MAXR = 30.;
    float lin(vec2 uv){ float d = texture2D(tD, uv).x; float z = d * 2. - 1.; return 2. * NEAR * FAR / (FAR + NEAR - z * (FAR - NEAR)); }
    float coc(float z){ return min(MAXR, ap * abs(z - focus) / max(z, .001) + gblur); }
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 uv0 = (vUv - .5) / zoom + .5 - shift;
      float zc = lin(uv0), cc = coc(zc);
      vec3 acc = texture2D(tC, uv0).rgb; float ws = 1.;
      if (cc > .35) {
        for (int i = 0; i < 96; i++) {
          float fi = float(i);
          float r = sqrt((fi + .5) / 96.) * MAXR;
          float a = fi * 2.39996323;
          vec2 uv = uv0 + vec2(cos(a), sin(a)) * r / res;
          float zs = lin(uv); float sc = coc(zs);
          if (zs > zc) sc = min(sc, cc);
          float w = smoothstep(r - 1.5, r + .5, sc);
          acc += texture2D(tC, uv).rgb * w; ws += w;
        }
      }
      vec3 c = acc / ws;
      // a soft bloom: bright things (TV, pole, phone, window) breathe a little light
      vec3 b = vec3(0.);
      for (int i = 0; i < 24; i++) {
        float fi = float(i); float a = fi * 2.39996323; float r = 10. + 46. * sqrt((fi + .5) / 24.);
        vec3 s = texture2D(tC, uv0 + vec2(cos(a), sin(a)) * r / res).rgb;
        b += max(s - vec3(.9), vec3(0.));
      }
      c += b / 24. * bloom;
      c *= expo * (1. - dim);
      c *= grade;
      c = (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14);
      float l = dot(c, vec3(.2126, .7152, .0722));
      c = mix(c, vec3(l) * vec3(1.0, .99, .97), desat);
      vec2 q = (vUv - .5) * vec2(1.05, 1.);
      c *= 1. - .34 * smoothstep(.35, .95, length(q) * 1.25);
      c = pow(clamp(c, 0., 1.), vec3(1. / 2.2));
      c += (hash(gl_FragCoord.xy + frame * 7.13) - .5) * .035;           // film grain (seeded by the frame)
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
const softDot = canvasTex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.35, "rgba(255,255,255,.5)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });

/* ---------------- lights ---------------- */
const hemi = new THREE.HemisphereLight(0x2a3a66, 0x140e0c, 0.6); scene.add(hemi);
const key = new THREE.DirectionalLight(0x7f9cff, 0.6);
key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.5, far: 20 });
key.shadow.bias = -0.0012; key.shadow.normalBias = 0.045; key.shadow.radius = 4;
key.target.position.set(0, 0.6, -1); scene.add(key, key.target);
const tvLight = new THREE.PointLight(0x9fc2ff, 4, 0, 1.4); tvLight.position.set(0.1, 1.1, 2.7); scene.add(tvLight);
const POLE = [0.0, 1.84, -2.15];
const poleLight = new THREE.PointLight(0xff5040, 1.2, 0, 2); poleLight.position.set(POLE[0], POLE[1], POLE[2] + 0.12); scene.add(poleLight);
const phoneLight = new THREE.PointLight(0xa8ccff, 0, 0, 2); scene.add(phoneLight);
const lampLight = new THREE.PointLight(0xffb066, 0, 0, 1.6); lampLight.position.set(-1.72, 1.42, -1.55); scene.add(lampLight);
const fillLight = new THREE.PointLight(0xffd2a0, 0, 0, 1.2); fillLight.position.set(0.6, 1.8, 1.6); scene.add(fillLight);

const MOODS = {
  night: { hs: 0x2a3a66, hg: 0x140e0c, hi: 0.55, kc: 0x86a2ff, ki: 0.75, kd: [-0.75, 0.9, 0.55], tv: 1, pole: 1.3, lamp: 0, fill: 0, expo: 1.25, grade: [0.9, 0.97, 1.12] },
  gold:  { hs: 0xffd6a3, hg: 0x3a2618, hi: 1.0, kc: 0xffa04a, ki: 3.4, kd: [-1.0, 0.55, 0.65], tv: 0, pole: 0.8, lamp: 5, fill: 2.6, expo: 1.05, grade: [1.1, 1.0, 0.84] },
};

/* ---------------- the room ---------------- */
const wood = canvasTex(512, 512, (g, w, h) => {
  const R = rng(3);
  for (let i = 0; i < 8; i++) {
    const c = [0x6b4a33, 0x5f412c, 0x74503a, 0x664530][i % 4];
    g.fillStyle = "#" + c.toString(16).padStart(6, "0"); g.fillRect(0, i * 64, w, 64);
    g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(0, i * 64, w, 2);
    const cut = R() * w; g.fillRect(cut, i * 64, 2, 64);
    g.strokeStyle = "rgba(0,0,0,.08)"; for (let k = 0; k < 5; k++) { g.beginPath(); const y = i * 64 + 8 + R() * 48; g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + 6, w * 0.6, y - 6, w, y + 2); g.stroke(); }
  }
});
wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(3, 3);
const floor = mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshStandardMaterial({ map: wood, roughness: 0.7 }), null, 0, 0, 0.5, false);
floor.rotation.x = -Math.PI / 2;
const wallM = M(0x45505d), trimM = M(0xd9d2c2);
boxMM(-3, 0, -2.42, 3, 2.9, -2.3, wallM, null, false);                      // back wall
boxMM(-2.62, 0, -2.42, -2.5, 2.9, 3.5, wallM, null, false);                 // left wall
boxMM(2.5, 0, -2.42, 2.62, 2.9, 3.5, wallM, null, false);                   // right wall
boxMM(-3, 0, 3.35, 3, 2.9, 3.47, M(0x3b4552), null, false);                  // front wall (behind the TV)
boxMM(-3, 2.88, -2.42, 3, 2.95, 3.5, M(0x2e3640), null, false);              // ceiling
boxMM(-2.5, 0, -2.3, 2.5, 0.11, -2.27, trimM, null, false);                  // baseboard

// window on the back wall (left): night skyline → golden-hour skyline
function skyline(gold) {
  return canvasTex(256, 384, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    if (gold) { gr.addColorStop(0, "#f4b46a"); gr.addColorStop(0.55, "#ffd79a"); gr.addColorStop(1, "#f0a060"); }
    else { gr.addColorStop(0, "#0a1230"); gr.addColorStop(0.6, "#1b2a5c"); gr.addColorStop(1, "#2a3570"); }
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    if (gold) { g.fillStyle = "rgba(255,240,200,.9)"; g.beginPath(); g.arc(170, 230, 34, 0, 7); g.fill(); }
    else { g.fillStyle = "#f4f1e6"; g.beginPath(); g.arc(70, 70, 16, 0, 7); g.fill(); }
    const R = rng(gold ? 9 : 8);
    for (let x = 0; x < w;) {
      const bw = 24 + R() * 40, bh = 90 + R() * 160;
      g.fillStyle = gold ? "#9a5a3a" : "#0a0f22"; g.fillRect(x, h - bh, bw, bh);
      if (!gold) for (let yy = h - bh + 8; yy < h - 6; yy += 14) for (let xx = x + 5; xx < x + bw - 6; xx += 10) if (R() < 0.35) { g.fillStyle = R() < 0.7 ? "#ffd27a" : "#9fd0ff"; g.fillRect(xx, yy, 4, 6); }
      x += bw + 3;
    }
  });
}
const skyNight = skyline(false), skyGold = skyline(true);
const glassM = new THREE.MeshBasicMaterial({ map: skyNight });
mesh(new THREE.PlaneGeometry(0.82, 1.22), glassM, null, -1.76, 1.56, -2.295, false);
const winFrame = M(0xe8e2d4);
boxMM(-2.2, 0.92, -2.3, -1.32, 0.97, -2.22, winFrame); boxMM(-2.2, 2.15, -2.3, -1.32, 2.2, -2.22, winFrame);
boxMM(-2.2, 0.92, -2.3, -2.15, 2.2, -2.22, winFrame); boxMM(-1.37, 0.92, -2.3, -1.32, 2.2, -2.22, winFrame);
boxMM(-1.785, 0.97, -2.3, -1.735, 2.15, -2.24, winFrame);
boxMM(-2.42, 0.6, -2.28, -2.18, 2.45, -2.18, M(0xb08a3a));                   // curtain

// shelf with the tools of the trade: clippers, a straight razor, the blue comb jar, a spray bottle
const shelfWood = M(0x8a5a38), black = M(0x1b1b1d), silver = M(0xc9ccd2, { metalness: 0.7, roughness: 0.3 }), gold = M(0xc9a24a, { metalness: 0.6, roughness: 0.35 });
boxMM(-1.15, 1.47, -2.3, -0.42, 1.51, -2.1, shelfWood);
[-1.08, -0.5].forEach((x) => boxMM(x - 0.012, 1.38, -2.3, x + 0.012, 1.47, -2.2, black));
{
  // clippers, standing up
  const cl = new THREE.Group(); cl.position.set(-1.03, 1.51, -2.2); scene.add(cl);
  const body = mesh(new THREE.CapsuleGeometry(0.028, 0.1, 4, 8), black, cl, 0, 0.08, 0); body.scale.z = 0.75;
  mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.014, 10), gold, cl, 0, 0.1, 0);
  mesh(new THREE.BoxGeometry(0.066, 0.022, 0.016), silver, cl, 0, 0.165, 0.004);
  // second clippers lying down
  const c2 = new THREE.Group(); c2.position.set(-0.93, 1.535, -2.17); c2.rotation.z = Math.PI / 2; c2.rotation.y = 0.3; scene.add(c2);
  mesh(new THREE.CapsuleGeometry(0.024, 0.09, 4, 8), M(0x8a1f1f), c2, 0, 0, 0);
  mesh(new THREE.BoxGeometry(0.056, 0.02, 0.014), silver, c2, 0, 0.075, 0);
  // straight razor, half open
  const rz = new THREE.Group(); rz.position.set(-0.8, 1.52, -2.17); rz.rotation.y = 0.2; scene.add(rz);
  boxMM(-0.065, 0, -0.011, 0.065, 0.012, 0.011, black, rz);
  const bl = boxMM(0, 0, -0.014, 0.1, 0.004, 0.014, silver, rz); bl.position.set(0.09, 0.012, 0); bl.rotation.z = 0.0; bl.rotation.y = -0.6;
  // the blue disinfectant jar with combs
  const jar = mesh(new THREE.CylinderGeometry(0.047, 0.047, 0.17, 14), new THREE.MeshStandardMaterial({ color: 0x2b8fe0, transparent: true, opacity: 0.6, roughness: 0.15, emissive: 0x0a3a6a, emissiveIntensity: 0.4 }), null, -0.64, 1.595, -2.19);
  jar.castShadow = false;
  mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 14), silver, null, -0.64, 1.69, -2.19);
  [-0.018, 0, 0.018].forEach((dx, i) => { const cb = boxMM(-0.004, 0, -0.012, 0.004, 0.2, 0.012, black); cb.position.set(-0.64 + dx, 1.62 + i * 0.01, -2.19); cb.rotation.z = (i - 1) * 0.12; });
  // spray bottle
  mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.13, 10), M(0x2f2f33), null, -0.52, 1.575, -2.19);
  mesh(new THREE.BoxGeometry(0.03, 0.035, 0.05), M(0xe8e2d4), null, -0.52, 1.66, -2.18);
}

// the poster: crossed scissors and a comb
const posterTex = canvasTex(600, 820, (g, w, h) => {
  g.fillStyle = "#efe6d2"; g.fillRect(0, 0, w, h);
  g.strokeStyle = "#1c2b4a"; g.lineWidth = 10; g.strokeRect(28, 28, w - 56, h - 56);
  g.fillStyle = "#c8322b"; g.fillRect(28, 130, w - 56, 14); g.fillRect(28, h - 172, w - 56, 14);
  g.fillStyle = "#1c2b4a"; g.textAlign = "center";
  g.font = '800 92px "Plus Jakarta Sans", sans-serif'; g.fillText("BARBER", w / 2, 112);
  g.font = '700 34px "Plus Jakarta Sans", sans-serif'; g.fillText("CUTS · FADES · SHAVES", w / 2, h - 110);
  g.font = '700 26px "Plus Jakarta Sans", sans-serif'; g.fillText("EST. 2016", w / 2, h - 62);
  g.save(); g.translate(w / 2, 420);
  // comb (behind, vertical)
  g.fillStyle = "#1c2b4a"; rr(g, -26, -200, 52, 400, 10); g.fill();
  g.fillStyle = "#efe6d2"; for (let y = -180; y < 190; y += 20) g.fillRect(4, y, 30, 9);
  // scissors (two blades crossed)
  for (const s of [-1, 1]) {
    g.save(); g.rotate(s * 0.62);
    g.fillStyle = "#c9ccd2"; g.strokeStyle = "#1c2b4a"; g.lineWidth = 7;
    g.beginPath(); g.moveTo(-14, 0); g.quadraticCurveTo(-18, -150, 0, -250); g.quadraticCurveTo(16, -140, 14, 0); g.closePath(); g.fill(); g.stroke();
    g.lineWidth = 16; g.strokeStyle = "#c8322b"; g.beginPath(); g.ellipse(0, 120, 46, 62, 0, 0, 7); g.stroke();
    g.fillStyle = "#c8322b"; g.fillRect(-9, 10, 18, 60);
    g.restore();
  }
  g.fillStyle = "#1c2b4a"; g.beginPath(); g.arc(0, 0, 14, 0, 7); g.fill();
  g.restore();
});
boxMM(0.3, 1.38, -2.3, 0.94, 2.26, -2.27, black);
mesh(new THREE.PlaneGeometry(0.6, 0.82), new THREE.MeshStandardMaterial({ map: posterTex, roughness: 0.9 }), null, 0.62, 1.82, -2.265, false);

// the rotating barber-pole lamp
const stripeTex = canvasTex(128, 512, (g, w, h) => {
  g.fillStyle = "#f4f1ea"; g.fillRect(0, 0, w, h);
  const cols = ["#d8262b", "#f4f1ea", "#2a4fa8", "#f4f1ea"];
  for (let i = -8; i < 16; i++) { g.fillStyle = cols[((i % 4) + 4) % 4]; g.beginPath(); const y = i * 48; g.moveTo(0, y); g.lineTo(w, y - 64); g.lineTo(w, y - 16); g.lineTo(0, y + 48); g.closePath(); g.fill(); }
});
stripeTex.wrapS = stripeTex.wrapT = THREE.RepeatWrapping; stripeTex.repeat.set(1, 1.4);
const poleM = new THREE.MeshStandardMaterial({ map: stripeTex, emissive: 0xffffff, emissiveMap: stripeTex, emissiveIntensity: 0.9, roughness: 0.4 });
{
  // wall-mounted, like outside a shop: between the shelf and the poster, above the couch
  const x = POLE[0], y = POLE[1], z = POLE[2], hh = 0.27;
  [y - hh - 0.02, y + hh + 0.02].forEach((yy) => boxMM(x - 0.012, yy - 0.012, -2.3, x + 0.012, yy + 0.012, z, silver));
  mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.04, 18), silver, null, x, y - hh - 0.02, z);
  mesh(new THREE.SphereGeometry(0.06, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), silver, null, x, y - hh - 0.04, z);
  mesh(new THREE.CylinderGeometry(0.052, 0.052, hh * 2, 20), poleM, null, x, y, z, false);
  const gl = mesh(new THREE.CylinderGeometry(0.066, 0.066, hh * 2 + 0.02, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.16, roughness: 0.05 }), null, x, y, z, false);
  gl.renderOrder = 2;
  mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.04, 18), silver, null, x, y + hh + 0.02, z);
  mesh(new THREE.SphereGeometry(0.075, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), silver, null, x, y + hh + 0.04, z);
}

// couch
const couchM = M(0x2f5a4e), cushM = M(0x386a5c), legM = M(0x3a2a1e);
[[-1.15, -2.2], [0.85, -2.2], [-1.15, -1.07], [0.85, -1.07]].forEach(([x, z]) => mesh(new THREE.CylinderGeometry(0.025, 0.02, 0.1, 6), legM, null, x, 0.05, z));
boxMM(-1.2, 0.1, -2.25, 0.9, 0.3, -1.02, couchM);
boxMM(-1.2, 0.1, -2.25, -1.02, 0.66, -1.02, couchM); boxMM(0.72, 0.1, -2.25, 0.9, 0.66, -1.02, couchM);
boxMM(-1.2, 0.3, -2.25, 0.9, 0.98, -2.0, couchM);
boxMM(-1.02, 0.3, -1.98, -0.16, 0.46, -1.04, cushM); boxMM(-0.14, 0.3, -1.98, 0.72, 0.46, -1.04, cushM);
{ const a = boxMM(-1.02, 0.44, -2.02, -0.16, 0.92, -1.84, cushM); a.rotation.x = -0.12; const b = boxMM(-0.14, 0.44, -2.02, 0.72, 0.92, -1.84, cushM); b.rotation.x = -0.12; }
{ const p = boxMM(-0.15, -0.15, -0.06, 0.15, 0.15, 0.06, M(0xc89a3a)); p.position.set(0.55, 0.62, -1.78); p.rotation.set(-0.2, 0.25, 0.25); }

// coffee table + rug
const rugTex = canvasTex(512, 384, (g, w, h) => { g.fillStyle = "#7a3a2e"; g.fillRect(0, 0, w, h); g.strokeStyle = "#e3c58a"; g.lineWidth = 10; g.strokeRect(22, 22, w - 44, h - 44); g.lineWidth = 4; g.strokeRect(44, 44, w - 88, h - 88); g.fillStyle = "#e3c58a"; for (let i = 0; i < 7; i++) { g.save(); g.translate(w / 2, h / 2); g.rotate(i * Math.PI / 3.5); g.fillRect(-4, -110, 8, 220); g.restore(); } });
const rug = mesh(new THREE.PlaneGeometry(2.5, 1.7), new THREE.MeshStandardMaterial({ map: rugTex, roughness: 1 }), null, -0.12, 0.004, -0.35, false);
rug.rotation.x = -Math.PI / 2;
const table = new THREE.Group(); scene.add(table);
boxMM(-0.7, 0.38, -0.55, 0.5, 0.43, -0.05, shelfWood, table);
[[-0.65, -0.5], [0.45, -0.5], [-0.65, -0.1], [0.45, -0.1]].forEach(([x, z]) => boxMM(x - 0.02, 0, z - 0.02, x + 0.02, 0.38, z + 0.02, shelfWood, table));
boxMM(-0.6, 0.43, -0.48, -0.36, 0.445, -0.3, M(0xd8cdb5), table);           // a magazine
const tableRemote = boxMM(-0.08, 0.43, -0.18, -0.04, 0.445, -0.02, black, table); tableRemote.rotation.y = 0.4;

// TV wall
boxMM(-0.8, 0, 2.95, 1.0, 0.5, 3.35, M(0x2a2420));
boxMM(-0.66, 0.6, 3.05, 0.86, 1.48, 3.12, M(0x101012));
const tvTex = canvasTex(640, 360, () => {});
const tvScreen = mesh(new THREE.PlaneGeometry(1.46, 0.82), new THREE.MeshBasicMaterial({ map: tvTex }), null, 0.1, 1.04, 3.045, false);
tvScreen.rotation.y = Math.PI;

// floor lamp (lights the golden mood), plant
mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.03, 14), black, null, -1.72, 0.015, -1.55);
mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.35, 6), black, null, -1.72, 0.69, -1.55);
const shadeM = new THREE.MeshStandardMaterial({ color: 0xe8dcc0, emissive: 0xffb066, emissiveIntensity: 0, roughness: 0.9, side: THREE.DoubleSide });
mesh(new THREE.CylinderGeometry(0.13, 0.2, 0.24, 16, 1, true), shadeM, null, -1.72, 1.45, -1.55, false);
{
  mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.3, 10), M(0xc9b9a0), null, 1.85, 0.15, -1.45);
  const R = rng(12);
  for (let i = 0; i < 9; i++) { const l = mesh(new THREE.ConeGeometry(0.06, 0.55, 5), M(i % 2 ? 0x3f6b3a : 0x4f7d48), null, 1.85 + (R() - 0.5) * 0.15, 0.55 + R() * 0.15, -1.45 + (R() - 0.5) * 0.15); l.rotation.set((R() - 0.5) * 0.9, 0, (R() - 0.5) * 0.9); }
}

/* ---------------- props ---------------- */
// phone (back: black; front: the screen, emissive)
const phoneScreenTex = canvasTex(180, 370, (g, w, h) => {
  g.fillStyle = "#0e0f12"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#fff"; g.font = '700 22px "Plus Jakarta Sans", sans-serif'; g.fillText("Messages", 14, 46);
  for (let i = 0; i < 7; i++) {
    const y = 70 + i * 42; g.fillStyle = ["#5a7bd6", "#c46a4a", "#4aa07a", "#b0904a"][i % 4]; g.beginPath(); g.arc(28, y + 14, 13, 0, 7); g.fill();
    g.fillStyle = "rgba(255,255,255,.85)"; g.fillRect(50, y + 4, 70, 8); g.fillStyle = "rgba(255,255,255,.4)"; g.fillRect(50, y + 18, 100, 6);
    g.fillStyle = "#3d8bff"; g.beginPath(); g.arc(160, y + 12, 5, 0, 7); g.fill();
  }
});
const phone = new THREE.Group(); scene.add(phone);
mesh(new THREE.BoxGeometry(0.075, 0.155, 0.01), M(0x151517, { roughness: 0.4 }), phone, 0, 0, 0);
const phoneScreenM = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: phoneScreenTex, emissiveIntensity: 1.3 });
mesh(new THREE.PlaneGeometry(0.068, 0.146), phoneScreenM, phone, 0, 0, 0.0055, false);
const phoneGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot, color: 0x9cc4ff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.5 }));
phoneGlow.scale.setScalar(0.32); phoneGlow.position.set(0, 0, 0.03); phone.add(phoneGlow);
const tableGlow = mesh(new THREE.PlaneGeometry(0.34, 0.4), new THREE.MeshBasicMaterial({ map: softDot, color: 0x9cc4ff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }), null, 0.18, 0.432, -0.24, false);
tableGlow.rotation.x = -Math.PI / 2;

const remote = new THREE.Group(); scene.add(remote);
boxMM(-0.02, -0.008, -0.08, 0.02, 0.008, 0.08, black, remote);
mesh(new THREE.SphereGeometry(0.006, 6, 4), M(0xd8262b, { emissive: 0xd8262b, emissiveIntensity: 0.6 }), remote, 0, 0.009, 0.055, false);

const pad = new THREE.Group(); scene.add(pad);
boxMM(-0.075, -0.016, -0.035, 0.075, 0.016, 0.035, M(0x22242a), pad);
[-1, 1].forEach((s) => { const gr = mesh(new THREE.CapsuleGeometry(0.022, 0.05, 4, 8), M(0x22242a), pad, s * 0.06, -0.012, 0.035); gr.rotation.x = Math.PI / 2 - 0.3; });
[[0.045, 0.012, 0xd8262b], [0.06, -0.004, 0x3bb273], [0.03, -0.004, 0x2a7de1], [0.045, -0.018, 0xe0a43a]].forEach(([x, z, c]) => mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.006, 8), M(c, { emissive: c, emissiveIntensity: 0.4 }), pad, x, 0.018, z, false));
mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.01, 8), black, pad, -0.04, 0.019, 0, false);

const mug = new THREE.Group(); scene.add(mug);
mesh(new THREE.CylinderGeometry(0.042, 0.038, 0.1, 14), M(0xe8e2d4), mug, 0, 0, 0);
mesh(new THREE.CylinderGeometry(0.0425, 0.0425, 0.018, 14), M(0xc8322b), mug, 0, 0.02, 0);
mesh(new THREE.CylinderGeometry(0.037, 0.037, 0.004, 14), M(0x4a2a18, { roughness: 0.2 }), mug, 0, 0.044, 0, false);
{ const h = mesh(new THREE.TorusGeometry(0.026, 0.008, 6, 12, Math.PI), M(0xe8e2d4), mug, 0.042, 0, 0); h.rotation.z = -Math.PI / 2; }
const drops = Array.from({ length: 16 }, () => mesh(new THREE.IcosahedronGeometry(0.009, 0), M(0x5a3218, { roughness: 0.2 }), null, 0, -5, 0, false));
const dropR = rng(31), dropV = drops.map(() => [(dropR() - 0.5) * 0.9, 1.2 + dropR() * 1.1, (dropR() - 0.2) * 0.7, dropR() * 0.05]);

const bowl = new THREE.Group(); scene.add(bowl);
const bowlTex = canvasTex(256, 64, (g, w, h) => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? "#f4f1ea" : "#d8262b"; g.fillRect(i * 16, 0, 16, h); } });
mesh(new THREE.CylinderGeometry(0.12, 0.085, 0.09, 16, 1, true), new THREE.MeshStandardMaterial({ map: bowlTex, side: THREE.DoubleSide, roughness: 0.8 }), bowl, 0, 0, 0);
mesh(new THREE.CircleGeometry(0.085, 16), M(0xf4f1ea), bowl, 0, -0.045, 0).rotation.x = -Math.PI / 2;
{ const R = rng(21); for (let i = 0; i < 26; i++) { const a = R() * 7, r = R() * 0.1; mesh(new THREE.IcosahedronGeometry(0.016 + R() * 0.008, 0), M(i % 4 ? 0xf6e7b8 : 0xe9c46a), bowl, Math.cos(a) * r, 0.03 + R() * 0.035, Math.sin(a) * r, false); } }
const kernel = mesh(new THREE.IcosahedronGeometry(0.017, 0), M(0xf6e7b8), null, 0, -5, 0, false);

/* ---------------- the barber ---------------- */
const SKIN = M(0xa8714c), HAIR = M(0x16110d), FADE = M(0x3b2a20), SHIRT = M(0xc89530), PANTS = M(0x2a3550), SOCK = M(0xe8e4da), DARK = M(0x120d0b);
const barber = new THREE.Group(); scene.add(barber);
const pelvis = new THREE.Group(); barber.add(pelvis);
mesh(new THREE.CapsuleGeometry(0.12, 0.14, 4, 10), PANTS, pelvis, 0, 0.0, 0).rotation.z = Math.PI / 2;
const torso = new THREE.Group(); pelvis.add(torso);
const chest = mesh(new THREE.CapsuleGeometry(0.155, 0.24, 4, 12), SHIRT, torso, 0, 0.28, 0); chest.scale.set(1.22, 1, 0.74);
mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.1, 8), SKIN, torso, 0, 0.56, 0);
const shL = new THREE.Object3D(); shL.position.set(0.2, 0.47, 0); torso.add(shL);
const shR = new THREE.Object3D(); shR.position.set(-0.2, 0.47, 0); torso.add(shR);
const hipL = new THREE.Object3D(); hipL.position.set(0.1, 0, 0.02); pelvis.add(hipL);
const hipR = new THREE.Object3D(); hipR.position.set(-0.1, 0, 0.02); pelvis.add(hipR);
const head = new THREE.Group(); head.position.set(0, 0.62, 0); head.rotation.order = "YXZ"; torso.add(head);
{
  const sk = mesh(new THREE.IcosahedronGeometry(0.15, 2), SKIN, head, 0, 0.14, 0); sk.scale.set(0.94, 1.1, 1.0);
  [-1, 1].forEach((s) => mesh(new THREE.SphereGeometry(0.032, 8, 6), SKIN, head, s * 0.142, 0.13, -0.01).scale.set(0.5, 1, 0.8));
  mesh(new THREE.ConeGeometry(0.026, 0.06, 5), M(0x99633f), head, 0, 0.12, 0.155).rotation.x = Math.PI / 2;
  // the fade: short dark sides set back from the forehead, a neat crop on top
  const sides = mesh(new THREE.SphereGeometry(0.152, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.4), FADE, head, 0, 0.15, -0.02); sides.scale.set(0.97, 1.12, 1.0);
  const top = mesh(new THREE.CylinderGeometry(0.118, 0.135, 0.07, 16), HAIR, head, 0, 0.285, -0.01); top.scale.z = 1.08;
  // jaw beard (front half of the lower head) + moustache
  const beard = mesh(new THREE.SphereGeometry(0.152, 16, 6, 0, Math.PI, Math.PI * 0.64, Math.PI * 0.3), HAIR, head, 0, 0.14, 0.002); beard.scale.set(0.97, 1.13, 1.04);
  mesh(new THREE.BoxGeometry(0.07, 0.016, 0.02), HAIR, head, 0, 0.098, 0.15);
}
const eyes = [-1, 1].map((s) => { const e = mesh(new THREE.SphereGeometry(0.019, 8, 6), DARK, head, s * 0.052, 0.158, 0.137, false); e.scale.z = 0.6; return e; });
const brows = [-1, 1].map((s) => mesh(new THREE.BoxGeometry(0.052, 0.014, 0.016), HAIR, head, s * 0.054, 0.196, 0.142, false));
const mouthM = mesh(new THREE.BoxGeometry(0.048, 0.011, 0.014), M(0x3a1a12), head, 0, 0.078, 0.153, false);
// limbs: capsules placed by 2-bone IK every frame
const LIMB = { ua: 0.29, fa: 0.27, th: 0.46, sh: 0.46 };
function bone(len, r, mat) { const m = mesh(new THREE.CapsuleGeometry(r, len, 4, 8), mat, barber); return m; }
const arms = [SHIRT, SHIRT].map((m) => ({ ua: bone(LIMB.ua, 0.052, m), fa: bone(LIMB.fa, 0.042, SKIN), hand: new THREE.Group() }));
arms.forEach((a) => { barber.add(a.hand); mesh(new THREE.BoxGeometry(0.075, 0.09, 0.038), SKIN, a.hand, 0, -0.03, 0); mesh(new THREE.CapsuleGeometry(0.014, 0.03, 3, 6), SKIN, a.hand, 0.04, -0.01, 0.01).rotation.z = 0.6; });
const legs = [0, 1].map(() => {
  const foot = new THREE.Group(); barber.add(foot);
  mesh(new THREE.BoxGeometry(0.09, 0.055, 0.2), SOCK, foot, 0, 0.01, 0);
  mesh(new THREE.BoxGeometry(0.094, 0.022, 0.205), M(0x2a2a2e), foot, 0, -0.025, 0);
  return { th: bone(LIMB.th, 0.07, PANTS), sh: bone(LIMB.sh, 0.055, PANTS), foot };
});
// the sleeves: short, so the forearms show skin
arms.forEach((a) => { a.ua.material = SHIRT; });

const UP = V(0, 1, 0);
function placeBone(m, A, B) { m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, B.clone().sub(A).normalize()); }
function ik(S, T, a, b, pole) {
  const d = T.clone().sub(S); let L = d.length(); const dir = d.normalize();
  L = clamp(L, 0.05, a + b - 0.002);
  const x = (a * a - b * b + L * L) / (2 * L), h = Math.sqrt(Math.max(0, a * a - x * x));
  const pp = pole.clone().sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
  const E = S.clone().add(dir.clone().multiplyScalar(x)).add(pp.multiplyScalar(h));
  return { E, T: S.clone().add(dir.clone().multiplyScalar(L)) };
}
function basis(obj, normal, long) {
  const z = normal.clone().normalize(), x = long.clone().cross(z).normalize(), y = z.clone().cross(x);
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}

/* ---------------- choreography: the pose at time t ---------------- */
const BX = -0.42;
const PH = { lap: [-0.13, 0.1, 0.3], look: [-0.08, 0.43, 0.38] };
const lerp3 = (a, b, p) => a.map((v, i) => lerp(v, b[i], p));
const add3 = (a, b) => a.map((v, i) => v + b[i]);
function base() {
  return { px: BX, py: 0.56, pz: -1.45, lean: -0.28, side: 0, twist: 0, breath: 0, hy: 0, hp: 0.05, hr: 0, eyes: 0.9, brow: 0, mouth: 0,
    phone: 0, phoneDown: false, R: null, L: [0.14, 0.11, 0.3], Lmouth: 0, Lhead: 0, Rhead: 0, lItem: null, bowl: false, feetUp: 0, pad: null, mugJolt: 0 };
}
function buzzAmt(t) { let e = 0; for (const b of C.buzzes) { const k = t - b; if (k >= 0 && k < 0.42) e = Math.max(e, (1 - k / 0.42) ** 1.5); } return e; }
function chew(t, a, b) { return t > a && t < b ? 0.35 * Math.abs(Math.sin((t - a) * 15)) : 0; }

function poseAt(t) {
  const P = base(), s = sceneAt(t);
  if (s === "hook") {
    const [d0, d1] = C.hook.drop, k = seg(t, d0, d1), fall = k * k;
    P.py = lerp(0.95, 0.56, fall); P.pz = lerp(-1.08, -1.45, sm(k)); P.px = lerp(BX + 0.03, BX, k);
    P.lean = lerp(0.14, -0.34, k ** 1.4);
    const b = t - d1; if (b > 0) { P.py += 0.045 * Math.exp(-b * 8) * Math.sin(b * 26); P.lean -= 0.07 * Math.exp(-b * 6) * Math.sin(b * 19); }
    P.R = lerp3([-0.24, -0.06, 0.12], PH.lap, sm(seg(t, d0 + 0.1, d1 + 0.1)));
    P.L = lerp3([0.24, -0.06, 0.12], [0.34, 0.03, 0.08], sm(k));
    P.L = add3(P.L, [0.06 * Math.sin(Math.PI * k), 0.32 * Math.sin(Math.PI * k), 0.05 * Math.sin(Math.PI * k)]);
    P.hp = lerp(0.25, -0.05, sm(k));
    const [e0, e1] = C.hook.exhale;
    P.breath = 0.9 * pulse(t, e0, e0 + 0.6, 0.3, 0.3) - 0.5 * pulse(t, e0 + 0.5, e1 + 0.5, 0.4, 0.5);
    P.lean += -0.05 * pulse(t, e0 + 0.4, 3.0, 0.5, 0.3);
    P.hp += -0.42 * pulse(t, e0 + 0.15, 2.55, 0.35, 0.45);
    P.eyes = t < d1 ? 0.75 : 0.85 - 0.83 * pulse(t, e0 + 0.25, 2.45, 0.12, 0.18);
    P.mouth = 0.85 * pulse(t, e0 + 0.45, e1, 0.1, 0.3);
    P.brow = 0.25 * pulse(t, e0, e1, 0.2, 0.3);
  } else if (s === "movie") {
    const M_ = C.movie; P.bowl = true; P.lItem = "remote";
    // remote up at the TV: play (3.45) and pause (5.95)
    const aimA = pulse(t, 3.05, 4.15, 0.25, 0.4), aimB = pulse(t, 5.7, 6.45, 0.22, 0.3);
    const jab = 0.03 * (pulse(t, M_.play - 0.06, M_.play + 0.1, 0.04, 0.1) + pulse(t, M_.pause - 0.06, M_.pause + 0.1, 0.04, 0.1));
    P.L = lerp3([0.1, 0.17, 0.27], [0.19, 0.31, 0.5 + jab], Math.max(aimA, aimB));
    P.Lmouth = pulse(t, M_.popcorn[0], M_.popcorn[1], 0.22, 0.25);
    P.mouth = chew(t, 4.62, 5.15);
    // the buzz: glance, then the phone comes up and stays
    const up = sm(seg(t, M_.look - 0.05, M_.look + 0.3));
    P.phone = up;
    P.hp = lerp(-0.02, 0.34, sm(seg(t, 5.0, 5.2))) ; P.hy = -0.22 * pulse(t, 5.0, 5.4, 0.12, 0.25);
    P.brow = -0.9 * sm(seg(t, 5.3, 5.6)); P.eyes = 0.9 - 0.15 * sm(seg(t, 6.45, 6.9));
    P.lean = -0.28 + 0.06 * up;
  } else if (s === "game") {
    const G = C.game, dropT = G.dropController;
    P.lean = lerp(0.18, -0.32, sm(seg(t, dropT, dropT + 0.45)));
    P.lItem = t < dropT ? "pad" : null;
    const mash = t < dropT ? 0.012 * Math.sin(t * 38) : 0;
    P.L = t < dropT ? [0.1, 0.26 + mash, 0.4] : lerp3([0.1, 0.26, 0.4], [0.3, 0.03, 0.1], sm(seg(t, dropT, dropT + 0.35)));
    const g1 = pulse(t, 7.82, 8.3, 0.1, 0.18), g2 = pulse(t, 8.62, 9.15, 0.1, 0.2);
    P.hp = lerp(-0.05, 0.42, Math.max(g1, g2, sm(seg(t, 8.95, 9.1))));
    P.hy = -0.28 * Math.max(g1, g2) * (t < 8.95 ? 1 : 0);
    P.phone = sm(seg(t, dropT, dropT + 0.3));
    P.brow = -0.6 * sm(seg(t, 8.6, 8.9)) - 0.4 * sm(seg(t, dropT, dropT + 0.2));
    P.eyes = t < dropT ? 0.95 : 0.62;                         // deadpan
    P.pad = t >= dropT ? dropT : null;
  } else if (s === "coffee" || s === "stop") {
    const tf = Math.min(t, C.stop.freeze), K = C.coffee;
    P.lItem = "mug";
    P.L = [0.1, 0.35, 0.33];
    P.Lmouth = pulse(tf, K.sip[0], K.sip[1], 0.2, 0.2);
    P.eyes = 0.88 - 0.8 * pulse(tf, K.sip[0] + 0.15, K.sip[1] - 0.05, 0.08, 0.1);
    const start = sm(seg(tf, 11.02, 11.12));
    P.py += 0.03 * pulse(tf, 11.02, 11.3, 0.05, 0.2); P.lean = -0.25 + 0.14 * start;
    P.mugJolt = pulse(tf, K.splash - 0.04, K.splash + 0.2, 0.04, 0.16);
    P.L = add3(P.L, [0, 0.06 * P.mugJolt, 0.02 * P.mugJolt]);
    P.phone = sm(seg(tf, 11.3, 11.55));
    if (tf > 11.05) { P.eyes = 1.3; P.brow = 1; }
    P.hp = lerp(0.0, 0.25, P.phone) - 0.32 * sm(seg(tf, 11.6, 12.4));       // looks up the stack of bubbles
    P.hy = 0.14 * Math.sin((tf - 11.4) * 8) * sm(seg(tf, 11.4, 11.6));
    P.mouth = 0.65 * sm(seg(tf, 12.5, 12.8));
  } else {
    // the golden mood: slouched, hands behind the head, feet up, phone face-down on the table
    P.py = 0.5; P.pz = -1.32; P.lean = -0.38; P.Lhead = 1; P.Rhead = 1; P.feetUp = 1; P.phoneDown = true;
    P.breath = 0.25 * Math.sin(t * 2.1); P.hp = -0.12; P.hy = 0.08; P.eyes = 0.55; P.brow = 0.15;
  }
  return P;
}

/* ---------------- the TV picture ---------------- */
let tvState = "";
function drawTV(t) {
  const s = sceneAt(t), g = tvTex.userData.g, w = 640, h = 360;
  let mode = "off", mt = 0;
  if (s === "hook") mode = "menu";
  else if (s === "movie") { mode = t < C.movie.play ? "title" : t < C.movie.pause ? "play" : "paused"; mt = Math.min(t, C.movie.pause) - C.movie.play; }
  else if (s === "game") mode = "game";
  else if (s === "coffee" || s === "stop") mode = "paused";
  const keyS = mode + (mode === "play" || mode === "game" ? Math.round(t * 30) : "");
  if (keyS === tvState) return; tvState = keyS;
  if (mode === "off") { g.fillStyle = "#050506"; g.fillRect(0, 0, w, h); tvTex.needsUpdate = true; return; }
  if (mode === "game") {
    const gt = Math.min(t, C.game.dropController + 0.6);
    g.fillStyle = "#12051f"; g.fillRect(0, 0, w, h);
    const gr = g.createLinearGradient(0, 0, 0, 180); gr.addColorStop(0, "#3a0f5a"); gr.addColorStop(1, "#ff4f9a"); g.fillStyle = gr; g.fillRect(0, 0, w, 180);
    g.strokeStyle = "#38f0ff"; g.lineWidth = 3;
    for (let i = 0; i < 12; i++) { const y = 180 + ((i * 18 + gt * 160) % 180); g.globalAlpha = (y - 180) / 180; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.globalAlpha = 1;
    for (let i = -6; i <= 6; i++) { g.beginPath(); g.moveTo(w / 2 + i * 20, 180); g.lineTo(w / 2 + i * 140, h); g.stroke(); }
    g.fillStyle = "#ffe14a"; g.fillRect(w / 2 - 30 + Math.sin(gt * 3) * 60, 280, 60, 30);
    g.fillStyle = "#fff"; g.font = '800 26px "Plus Jakarta Sans", sans-serif'; g.fillText("LAP 2/3", 24, 40);
    tvTex.needsUpdate = true; return;
  }
  // the movie: night mountains drifting past
  const mt2 = mode === "title" ? 0 : mt;
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#1a1440"); gr.addColorStop(1, "#d86a5a"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = "#ffe3b0"; g.beginPath(); g.arc(470, 150, 46, 0, 7); g.fill();
  [["#3a2346", 0.3, 200], ["#24152e", 0.7, 250], ["#120a18", 1.4, 300]].forEach(([c, sp, y0], li) => {
    g.fillStyle = c; g.beginPath(); g.moveTo(0, h);
    for (let x = 0; x <= w; x += 16) { const X = x + mt2 * 60 * sp; g.lineTo(x, y0 - 40 * vnoise(X / 90 + li * 10) - 20 * vnoise(X / 30 + li)); }
    g.lineTo(w, h); g.closePath(); g.fill();
  });
  if (mode === "title") { g.fillStyle = "rgba(0,0,0,.45)"; g.fillRect(0, 0, w, h); g.fillStyle = "#fff"; g.font = '800 44px "Plus Jakarta Sans", sans-serif'; g.textAlign = "center"; g.fillText("▶", w / 2, h / 2 + 16); g.textAlign = "left"; }
  if (mode === "paused") {
    g.fillStyle = "rgba(0,0,0,.5)"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#fff"; g.fillRect(w / 2 - 34, h / 2 - 44, 24, 88); g.fillRect(w / 2 + 10, h / 2 - 44, 24, 88);
    g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(40, h - 40, w - 80, 6); g.fillStyle = "#e5372b"; g.fillRect(40, h - 40, (w - 80) * 0.18, 6);
  }
  tvTex.needsUpdate = true;
}
function tvLightAt(t) {
  const s = sceneAt(t);
  if (s === "movie") {
    if (t < C.movie.play) return { c: 0x8aa0d0, i: 2.2 };
    if (t < C.movie.pause) return { c: 0xa9b8ff, i: 3.0 + 1.6 * vnoise(t * 7) + 0.6 * vnoise(t * 23) };
    return { c: 0x8a9ac8, i: 1.6 };
  }
  if (s === "game") { const h = (t * 0.6) % 1; const c = new THREE.Color().setHSL(0.78 + 0.25 * Math.sin(t * 2.3), 0.8, 0.6); return { c: c.getHex(), i: 3.2 + 1.8 * vnoise(t * 11) }; }
  if (s === "hook") return { c: 0x7f96d8, i: 2.0 };
  return { c: 0x8a9ac8, i: 1.6 };   // coffee, stop: the paused picture
}

/* ---------------- camera ---------------- */
function camAt(t) {
  const K = C.camera;
  let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++;
  const a = C.shots[K[i][1]], nb = K[i + 1];
  let p = 0, b = a;
  if (nb && nb[2] && nb[0] > K[i][0]) { b = C.shots[nb[1]]; p = eio(seg(t, K[i][0], nb[0])); }
  const pos = V(...a.pos).lerp(V(...b.pos), p), look = V(...a.look).lerp(V(...b.look), p);
  // a slow, breathing drift (no handheld jitter)
  pos.x += 0.012 * Math.sin(t * 0.7); pos.y += 0.008 * Math.sin(t * 0.9 + 1);
  return { pos, look, fov: lerp(a.fov, b.fov, p), ap: lerp(a.ap, b.ap, p) };
}

/* ---------------- DM bubbles (2D, on #bubbles) ---------------- */
const ui = document.getElementById("bubbles"), g2 = ui.getContext("2d");
const AVA = [["#5a7bd6", "#fff"], ["#c46a4a", "#fff"], ["#4aa07a", "#fff"], ["#b0904a", "#fff"], ["#8a5ab0", "#fff"]];
const FONT_T = '600 36px "Plus Jakarta Sans", "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
const FONT_N = '700 23px "Plus Jakarta Sans", sans-serif';
const BMET = C.bubbles.map((b) => { g2.font = FONT_T; const tw = g2.measureText(b.text).width; g2.font = FONT_N; const nw = g2.measureText(b.name).width; return { w: Math.max(tw, nw) + 22 + 62 + 18 + 30, h: 112 }; });
function bubbleScene(b, s) { return b.scene === s || (b.scene === "coffee" && s === "stop"); }
function drawBubble(b, m, x, y, sc, rot, alpha, local) {
  const { w, h } = m;
  g2.save(); g2.globalAlpha = alpha; g2.translate(x, y); g2.rotate(rot); g2.scale(sc, sc);
  // the tail tip is the origin; the bubble sits above it
  const x0 = -46, y0 = -h - 20;
  g2.shadowColor = "rgba(0,0,0,.38)"; g2.shadowBlur = 34; g2.shadowOffsetY = 10;
  g2.fillStyle = "#ffffff"; rr(g2, x0, y0, w, h, 40); g2.fill();
  g2.beginPath(); g2.moveTo(-18, y0 + h - 2); g2.quadraticCurveTo(-6, -6, 0, 0); g2.quadraticCurveTo(6, -14, 20, y0 + h - 2); g2.closePath(); g2.fill();
  g2.shadowColor = "transparent";
  // avatar
  const [bg, fg] = AVA[b.look % AVA.length];
  g2.fillStyle = bg; g2.beginPath(); g2.arc(x0 + 22 + 31, y0 + h / 2, 31, 0, 7); g2.fill();
  g2.fillStyle = fg; g2.font = '800 28px "Plus Jakarta Sans", sans-serif'; g2.textAlign = "center"; g2.textBaseline = "middle";
  g2.fillText(b.name[0], x0 + 53, y0 + h / 2 + 1);
  g2.textAlign = "left"; g2.textBaseline = "alphabetic";
  const tx = x0 + 22 + 62 + 18;
  g2.fillStyle = "#8b8b8b"; g2.font = FONT_N; g2.fillText(b.name, tx, y0 + 42);
  // typed text (dots first, then the characters)
  g2.fillStyle = "#141414"; g2.font = FONT_T;
  if (local < 0.12) { for (let i = 0; i < 3; i++) { g2.globalAlpha = alpha * (0.35 + 0.65 * (Math.floor(local * 25 + i) % 3 === 0 ? 1 : 0.4)); g2.beginPath(); g2.arc(tx + 10 + i * 20, y0 + 78, 6, 0, 7); g2.fill(); } g2.globalAlpha = alpha; }
  else { const chars = [...b.text], n = Math.min(chars.length, Math.floor((local - 0.12) * 55) + 1); g2.fillText(chars.slice(0, n).join(""), tx, y0 + 86); }
  // unread dot
  g2.fillStyle = "#fff"; g2.beginPath(); g2.arc(x0 + w - 8, y0 + 8, 14, 0, 7); g2.fill();
  g2.fillStyle = C.colors.red; g2.beginPath(); g2.arc(x0 + w - 8, y0 + 8, 9.5, 0, 7); g2.fill();
  g2.restore();
}
function drawBubbles(t, anchor, sh) {
  g2.setTransform(1, 0, 0, 1, 0, 0); g2.clearRect(0, 0, W, H);
  const s = sceneAt(t);
  const tf = t >= C.stop.freeze ? C.stop.freeze : t;
  const alive = C.bubbles.map((b, i) => ({ b, i, m: BMET[i] })).filter(({ b }) => bubbleScene(b, s) && tf >= b.at);
  if (!alive.length) return;
  g2.setTransform(sh.z, 0, 0, sh.z, (sh.x - W / 2) * sh.z + W / 2, (sh.y - H / 2) * sh.z + H / 2);
  const knockK = t - C.stop.knock;
  alive.forEach(({ b, i, m }, k) => {
    const local = tf - b.at;
    let push = 0; alive.forEach(({ b: o }) => { if (o.at > b.at) push += spring(tf - o.at, 10, 14); });
    let x = anchor.x - 10 + (k % 2 ? 70 : -30) + 10 * Math.sin(local * 1.6 + i);
    let y = anchor.y - 40 - push * 126 - local * 16;
    x = clamp(x, 70, W - m.w + 30);
    let sc = spring(local, 10, 18), rot = 0.03 * Math.sin(local * 1.3 + i);
    let alpha = clamp(local / 0.05) * (1 - sm(seg(-y, -430, -300)));
    if (knockK > 0) {
      const dx = x + m.w / 2 - 46 - 540, dy = y - 70 - 880, L = Math.hypot(dx, dy) || 1;
      const d = 5200 * knockK ** 1.5 + 1500 * knockK;
      x += dx / L * d; y += dy / L * d; rot += (i % 2 ? 1 : -1) * 7 * knockK; sc *= 1 + 0.4 * knockK;
      alpha *= 1 - seg(knockK, 0.25, 0.55);
    }
    if (alpha > 0.002) drawBubble(b, m, x, y, sc, rot, alpha, local);
  });
}

/* ---------------- render ---------------- */
let lastT = -1;
const tmp = V(0, 0, 0);
function renderAt(t) {
  t = clamp(t, 0, C.duration);
  if (t === lastT) return;
  lastT = t;
  const s = sceneAt(t), gold = t >= C.flash;
  const tf = s === "stop" ? C.stop.freeze : t;                    // the world stops dead at the freeze
  const Mo = gold ? MOODS.gold : MOODS.night;

  /* light */
  hemi.color.setHex(Mo.hs); hemi.groundColor.setHex(Mo.hg); hemi.intensity = Mo.hi;
  key.color.setHex(Mo.kc); key.intensity = Mo.ki;
  key.position.copy(key.target.position).add(V(...Mo.kd).normalize().multiplyScalar(8));
  const tvl = tvLightAt(tf); tvLight.color.setHex(tvl.c); tvLight.intensity = Mo.tv * tvl.i;
  poleLight.intensity = Mo.pole;
  lampLight.intensity = Mo.lamp; shadeM.emissiveIntensity = gold ? 1.2 : 0;
  fillLight.intensity = Mo.fill;
  glassM.map = gold ? skyGold : skyNight;
  stripeTex.offset.y = -(t * 0.55) % 1;
  drawTV(tf);

  /* the barber */
  const P = poseAt(tf);
  barber.position.set(0, 0, 0);
  pelvis.position.set(P.px, P.py, P.pz);
  torso.rotation.set(P.lean, P.twist, P.side);
  chest.scale.set(1.22 + 0.03 * P.breath, 1 + 0.035 * P.breath, 0.74 + 0.03 * P.breath);
  head.rotation.set(P.hp - 0.6 * P.lean * (P.Lhead ? 0.4 : 0.55), P.hy, P.hr);
  eyes.forEach((e) => { e.scale.y = Math.max(0.12, P.eyes); e.scale.x = 1 + 0.2 * Math.max(0, P.eyes - 1); });
  brows.forEach((b, i) => { const s_ = i ? 1 : -1; b.position.y = 0.193 + 0.014 * Math.max(0, P.brow) - 0.004 * Math.max(0, -P.brow); b.rotation.z = s_ * 0.32 * Math.max(0, -P.brow) - s_ * 0.12 * Math.max(0, P.brow); });
  mouthM.scale.set(1 - 0.4 * P.mouth, 1 + 3.2 * P.mouth, 1);
  barber.updateMatrixWorld(true);
  const pel = V(P.px, P.py, P.pz), W3 = (o) => pel.clone().add(V(...o));
  const mouthW = head.localToWorld(V(0, 0.06, 0.16));
  const behind = (sx) => head.localToWorld(V(sx * 0.09, 0.16, -0.1));

  // phone: in his right hand (lap → looking at it), or face-down on the table
  const bz = buzzAmt(tf);
  let phonePos, phoneQ;
  if (P.phoneDown) {
    phonePos = V(0.18, 0.44, -0.24); phoneQ = basis(phone, V(0, -1, 0), V(0.3, 0, 1));
  } else {
    phonePos = W3(lerp3(P.R || PH.lap, PH.look, P.phone));
    const qa = basis(phone, V(0, 1, 0.15), V(0.15, 0, 1)), qb = basis(phone, V(0.1, 0.5, -1), V(0, 1, 0.35));
    phoneQ = qa.slerp(qb, P.phone);
    phonePos.x += 0.006 * bz * Math.sin(tf * 180); phonePos.y += 0.004 * bz * Math.sin(tf * 150);
    phoneQ.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.14 * bz * Math.sin(tf * 160))));
  }
  phone.position.copy(phonePos); phone.quaternion.copy(phoneQ);
  phoneScreenM.emissiveIntensity = P.phoneDown ? 0 : 0.9 + 0.8 * bz;
  phoneGlow.material.opacity = P.phoneDown ? 0 : 0.35 + 0.5 * bz;
  tableGlow.material.opacity = P.phoneDown ? 0.32 + 0.1 * Math.sin(t * 2.4) : 0;
  phoneLight.intensity = P.phoneDown ? 0.15 : (0.35 + 0.6 * P.phone + 1.2 * bz) * (gold ? 0.3 : 1);
  phoneLight.position.copy(phonePos).add(V(0, 0.05, -0.05));

  // hands
  const handR = P.phoneDown ? null : phonePos.clone().add(V(0.0, -0.05, 0.0));
  let handL = W3(P.L);
  if (P.Lmouth > 0) handL.lerp(mouthW.clone().add(V(0.04, -0.07, 0.07)), P.Lmouth);
  const tR = P.Rhead ? behind(-1).lerp(W3([-0.3, 0.05, 0.1]), 1 - P.Rhead) : handR;
  const tL = P.Lhead ? behind(1).lerp(handL, 1 - P.Lhead) : handL;
  [[shR, tR, -1, 0], [shL, tL, 1, 1]].forEach(([sh, T, sx, i]) => {
    const S = sh.getWorldPosition(V(0, 0, 0));
    const pole = P.Lhead ? V(sx, 0.6, -0.2) : V(sx * 0.9, -0.7, -0.5);
    const r = ik(S, T, LIMB.ua, LIMB.fa, pole);
    const A = arms[i];
    placeBone(A.ua, S, r.E); placeBone(A.fa, r.E, r.T);
    A.hand.position.copy(r.T); A.hand.quaternion.setFromUnitVectors(UP, r.T.clone().sub(r.E).normalize().negate());
    A.end = r.T;
  });

  // legs: feet on the floor, or up on the coffee table
  legs.forEach((Lg, i) => {
    const sx = i ? 1 : -1, hip = (i ? hipL : hipR).getWorldPosition(V(0, 0, 0));
    const floorF = V(BX + sx * 0.15, 0.06, -0.8), upF = V(BX + sx * 0.12, 0.5, -0.46);
    let F = floorF.clone().lerp(upF, P.feetUp);
    if (s === "hook" && tf < C.hook.drop[1]) F = V(BX + sx * 0.14, 0.06, lerp(-1.02, -0.8, sm(seg(tf, C.hook.drop[0], C.hook.drop[1]))));
    const r = ik(hip, F, LIMB.th, LIMB.sh, V(sx * 0.15, 0.6, 1));
    placeBone(Lg.th, hip, r.E); placeBone(Lg.sh, r.E, r.T);
    Lg.foot.position.copy(r.T).add(V(0, -0.005, 0.08));
    Lg.foot.rotation.set(P.feetUp ? -0.9 : 0, sx * 0.12, 0);
  });

  // props in the left hand
  remote.visible = P.lItem === "remote"; tableRemote.visible = !remote.visible;
  if (remote.visible) { remote.position.copy(arms[1].end).add(V(0, 0.0, 0.05)); remote.quaternion.copy(basis(remote, V(0, 1, 0.3), V(0, 0.3, 1))); }
  bowl.visible = P.bowl;
  if (P.bowl) bowl.position.copy(W3([0.13, 0.16, 0.28]));
  kernel.position.set(0, -5, 0);
  if (P.Lmouth > 0.02 && P.bowl) kernel.position.copy(arms[1].end).add(V(0, 0.03, 0.03));
  // controller: in hand, then dropped onto the rug
  pad.visible = s === "game";
  if (s === "game") {
    if (P.pad == null) { pad.position.copy(arms[1].end).add(V(-0.04, 0.02, 0.03)); pad.rotation.set(-0.5, 0, 0.1); }
    else {
      const k = tf - P.pad, rel = W3([0.1, 0.28, 0.42]).add(V(-0.04, 0.02, 0.03));
      const y0 = rel.y, hitT = Math.sqrt(2 * (y0 - 0.02) / 9.8);
      let y;
      if (k < hitT) y = y0 - 4.9 * k * k;
      else { const u = (k - hitT) / 0.24; y = u < 1 ? 0.02 + 0.07 * 4 * u * (1 - u) : 0.02; }
      pad.position.set(rel.x + 0.12 * Math.min(k, hitT + 0.24), y, rel.z + 0.2 * Math.min(k, hitT + 0.24));
      const spin = Math.min(k, hitT) * 7;
      pad.rotation.set(-0.5 + spin, 0.6 * spin, 0.1 + (k > hitT ? 0 : 0.3 * spin));
      if (k > hitT + 0.24) pad.rotation.set(0, 1.2, 0);
    }
  }
  // mug + the splash
  mug.visible = P.lItem === "mug";
  if (mug.visible) {
    mug.position.copy(arms[1].end).add(V(-0.01, 0.06, 0.05));
    mug.rotation.set(-0.25 * P.Lmouth + 0.3 * P.mugJolt, 0, 0.35 * P.Lmouth + 0.25 * P.mugJolt);
  }
  const sk = tf - C.coffee.splash;
  drops.forEach((d, i) => {
    if ((s !== "coffee" && s !== "stop") || sk < dropV[i][3] || sk > 0.9) { d.position.set(0, -5, 0); return; }
    const k = sk - dropV[i][3], o = mug.position;
    d.position.set(o.x + dropV[i][0] * k, o.y + 0.06 + dropV[i][1] * k - 4.9 * k * k, o.z + dropV[i][2] * k);
    if (d.position.y < 0.44) d.position.y = -5;
  });
  // the table rattles through the buzz storm
  const rat = (s === "coffee" || s === "stop") ? pulse(tf, 11.0, 12.6, 0.05, 0.2) : 0;
  table.position.set(0.006 * rat * Math.sin(tf * 210), 0.004 * rat * Math.abs(Math.sin(tf * 170)), 0.004 * rat * Math.sin(tf * 190 + 1));
  table.rotation.y = 0.012 * rat * Math.sin(tf * 130);

  /* camera + post */
  const cam = camAt(t < C.stop.freeze || t >= C.flash ? t : C.stop.freeze);
  camera.position.copy(cam.pos); camera.fov = cam.fov; camera.lookAt(cam.look); camera.updateProjectionMatrix();
  const sh = window.OCFX.shake(t);
  post.uniforms.focus.value = cam.pos.distanceTo(cam.look);
  post.uniforms.ap.value = cam.ap;
  post.uniforms.expo.value = Mo.expo;
  post.uniforms.grade.value.set(...Mo.grade);
  post.uniforms.bloom.value = gold ? 0.35 : 0.6;
  post.uniforms.desat.value = s === "stop" ? 0.6 * sm(seg(t, C.stop.freeze, C.stop.freeze + 0.12)) : 0;
  // behind the phone (golden scenes): blur + dim; less in "today" so the barber reads
  const ph = C.phone, inP = sm(seg(t, ph.in - 0.1, ph.in + 0.4)) * (1 - sm(seg(t, ph.out - 0.2, ph.out + 0.1)));
  const todayK = s === "today" ? 1 : 0;
  post.uniforms.gblur.value = inP * (todayK ? 3 : 14);
  post.uniforms.dim.value = inP * (todayK ? 0.08 : 0.3);
  post.uniforms.shift.value.set(sh.x / W, -sh.y / H);
  post.uniforms.zoom.value = sh.z;
  post.uniforms.frame.value = Math.round(t * C.fps) % 97;

  renderer.setRenderTarget(rt); renderer.render(scene, camera);
  renderer.setRenderTarget(null); renderer.render(postScene, postCam);

  /* the bubbles, anchored on the phone's screen */
  const pv = phone.localToWorld(V(0, 0.08, 0)).project(camera);
  drawBubbles(t, { x: (pv.x + 1) / 2 * W, y: (1 - pv.y) / 2 * H }, sh);
}

/* ---------------- boot ---------------- */
renderer.compile(scene, camera);
renderAt(window.__hfThreeTime || 0);
resolveReady();
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__ocRender = renderAt;
