/* lib/world3d.js — "Dijaspora stiže" v1. ONE Three.js world, three sets far apart (only the set on camera is visible), rendered into
   #gl (1080×1920) behind the DOM layer (the 2D phone, the flashes, the brand):
     S  SALON + STREET (origin)  BERBERNICA KEMAL: the barber chair facing the mirror wall (+z); the shop front z −2.4 is a REAL facade
                                 (a glass door, a shop window, the lit sign, a barber pole, three floors of flats with satellite dishes
                                 above); outside: the snowy pavement with the queue, parked cars with German / Austrian / Swiss plates,
                                 street lamps, the houses across the road, falling snow.
     H  FLAT   (x +40)           Munich, October: Emir at his mirror (the camera is the mirror), the calendar, the city at night.
     D  DINNER (x +80)           New Year's Eve at his parents': the table, Mama, Tata, the New Year tree, fireworks in the window.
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

const Z = window.Z, c = Z.T.cues, DUR = Z.T.total, LINES = Z.T.lines;
const W = 1080, H = 1920, PR = 1.5;

/* ================= helpers ================= */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, p) => a + (b - a) * p;
const smooth = (a, b, t) => { if (!(b > a + 1e-4)) return t >= (a + b) / 2 ? 1 : 0; const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };   // v2: a reversed range (cues squeezed by a faster script) = a step, never an inverted ramp (v1 bug: the door never opened)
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
  return tex;
}
function noiseFill(g, w, h, seed, base, amp, n = 40000, size = 2) {
  const r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { const v = (r() - 0.5) * amp; g.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`; g.fillRect(r() * w, r() * h, size, size); }
}
const rbox = (w, h, d, r = 0.02, seg = 4) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4));
/* v4: the lipsync follows the real voice (lib/mouth-env.js, tools/mouth.mjs: loudness per frame) — the user: "the mouth is lagging";
   inside a line the mouth never fully closes (≥ 0.06: one shape, no flicker between the smile line + the open mouth) */
const talk = (id, t, ph = 0) => { const L = LINES[id]; if (!L || t < L.start || t > L.end) return 0;
  const E = window.MOUTH && window.MOUTH[id]; if (!E) return 0.1 + 0.32 * Math.abs(Math.sin((t - L.start) * 13.5 + ph));
  const f = (t - L.start) * 30, i = Math.min(E.length - 1, Math.floor(f)), j = Math.min(E.length - 1, i + 1), a = E[i] + (E[j] - E[i]) * (f - i);
  return 0.06 + 0.42 * a * a; };
const ease3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

const NQ0 = !!window.Z.noQueueThisYear;
/* ================= renderer, scene, camera ================= */
const canvas = document.getElementById("gl");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: true });
renderer.setPixelRatio(PR); renderer.setSize(W, H, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.92;   // v3: matte (user: "too bright, white is glowing")
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
RectAreaLightUniformsLib.init();
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9fcdf2);
scene.fog = new THREE.Fog(0xb9dcf7, 14, 60);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.45;
const camera = new THREE.PerspectiveCamera(40, W / H, 0.02, 80);

const SS = new THREE.Group(), SH = new THREE.Group(), SD = new THREE.Group();
SH.position.x = 40; SD.position.x = 80;
scene.add(SS, SH, SD);
let PARENT = SS;
function mesh(geo, mat, x = 0, y = 0, z = 0, parent = PARENT, shadow = true) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m; }
const sprite = (map, color, size, parent, x, y, z, additive = true) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, color, transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: false })); s.scale.set(size, size, size); s.position.set(x, y, z); parent.add(s); return s; };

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
/* the flats over the shop: warm plaster, 3 floors × 7 windows (frames, sills, a few balconies with satellite dishes drawn in); the
   EMISSIVE twin marks the windows that are lit at dusk */
const FLATS = (() => { const r = rng(17), L = []; for (let f = 0; f < 3; f++) for (let k = 0; k < 7; k++) L.push({ f, k, lit: r() > 0.42, warm: r() > 0.3, curtain: r() }); return L; })();
const flatsDraw = (emissive) => (g, w, h) => {
  if (emissive) { g.fillStyle = "#000"; g.fillRect(0, 0, w, h); }
  else { noiseFill(g, w, h, 23, "#d9c9b0", 0.05, 30000, 2); g.fillStyle = "rgba(90,70,50,.12)"; for (let f = 1; f < 3; f++) g.fillRect(0, f * h / 3 - 4, w, 8); }
  for (const F of FLATS) {
    const X = 50 + F.k * 140, Y = 40 + (2 - F.f) * (h / 3);
    if (emissive) { if (F.lit) { const gr = g.createLinearGradient(0, Y, 0, Y + 110); gr.addColorStop(0, F.warm ? "#ffd89a" : "#cfe0ff"); gr.addColorStop(1, F.warm ? "#f2a85a" : "#9ab4e8"); g.fillStyle = gr; g.fillRect(X + 6, Y + 6, 62, 98);
      g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(X + 6, Y + 6, 62 * F.curtain * 0.5, 98); } continue; }
    g.fillStyle = "#f4ede2"; g.fillRect(X - 6, Y - 6, 86, 122);
    const gr = g.createLinearGradient(0, Y, 0, Y + 110); gr.addColorStop(0, "#5d6c7c"); gr.addColorStop(1, "#2e3946"); g.fillStyle = gr; g.fillRect(X + 6, Y + 6, 62, 98);
    g.fillStyle = "rgba(255,255,255,.18)"; g.fillRect(X + 10, Y + 10, 22, 90);
    g.fillStyle = "#f4ede2"; g.fillRect(X + 35, Y + 6, 4, 98);
    g.fillStyle = "#ffffff"; g.fillRect(X - 10, Y + 112, 94, 9);   // snow on the sill
    if ((F.k + F.f) % 3 === 0) { g.fillStyle = "#8a8f96"; g.fillRect(X - 14, Y + 70, 102, 6); for (let i = 0; i < 9; i++) g.fillRect(X - 12 + i * 12, Y + 76, 3, 40); g.fillStyle = "#ffffff"; g.fillRect(X - 14, Y + 66, 102, 5); }
  }
};
/* the houses across the road (seen through the shop door): two facades, a kiosk, snow on the ledges */
const acrossDraw = (g, w, h) => {
  const sky = g.createLinearGradient(0, 0, 0, h * 0.4); sky.addColorStop(0, "#6fb0ec"); sky.addColorStop(1, "#d3ebfc"); g.fillStyle = sky; g.fillRect(0, 0, w, h);
  const r = rng(51);
  // hills with snow behind
  g.fillStyle = "#b7c0c8"; g.beginPath(); g.moveTo(0, h * 0.3); for (let x = 0; x <= w; x += 40) g.lineTo(x, h * 0.22 + Math.sin(x * 0.006) * 40 + Math.sin(x * 0.017) * 14); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  g.fillStyle = "#eef2f5"; g.beginPath(); g.moveTo(0, h * 0.3); for (let x = 0; x <= w; x += 40) g.lineTo(x, h * 0.24 + Math.sin(x * 0.006) * 40 + Math.sin(x * 0.017) * 14); g.lineTo(w, h * 0.36); g.lineTo(0, h * 0.36); g.fill();
  [[0, 520, "#c9b49a"], [520, 380, "#a9b4b0"], [900, 600, "#d8c3a5"], [1500, 548, "#b9a089"]].forEach(([x0, bw, col], bi) => {
    const top = h * (0.3 + 0.06 * (bi % 2)); g.fillStyle = col; g.fillRect(x0, top, bw, h - top);
    g.fillStyle = "#7d4a3a"; g.beginPath(); g.moveTo(x0 - 10, top); g.lineTo(x0 + bw / 2, top - 70); g.lineTo(x0 + bw + 10, top); g.fill();
    g.fillStyle = "#f5f7f9"; g.beginPath(); g.moveTo(x0 - 10, top); g.lineTo(x0 + bw / 2, top - 70); g.lineTo(x0 + bw + 10, top); g.lineTo(x0 + bw + 10, top - 8); g.lineTo(x0 + bw / 2, top - 80); g.lineTo(x0 - 10, top - 8); g.fill();
    for (let fy = top + 40; fy < h - 160; fy += 120) for (let fx = x0 + 40; fx < x0 + bw - 70; fx += 110) { g.fillStyle = "#4a5866"; g.fillRect(fx, fy, 56, 74); g.fillStyle = r() > 0.6 ? "rgba(255,214,150,.75)" : "rgba(255,255,255,.12)"; g.fillRect(fx + 4, fy + 4, 22, 66); g.fillStyle = "#fff"; g.fillRect(fx - 4, fy + 74, 64, 6); }
  });
  g.fillStyle = "#3c4650"; g.fillRect(560, h - 210, 300, 190); g.fillStyle = "#d9d0b8"; g.fillRect(575, h - 200, 270, 70); g.fillStyle = "#2a2a2a"; g.font = "700 40px Inter, sans-serif"; g.fillText("PEKARA", 630, h - 150);
  g.fillStyle = "#f2f4f6"; g.fillRect(0, h - 26, w, 26);
};
/* Munich at night through his window: roofs, lit windows, the cathedral's twin towers with their round domes */
const munichDraw = (g, w, h) => {
  const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, "#5fa6ea"); sky.addColorStop(0.7, "#a9d2f5"); sky.addColorStop(1, "#e6f2fc"); g.fillStyle = sky; g.fillRect(0, 0, w, h);
  const r = rng(81);
  g.fillStyle = "#b9a58a"; [[150, 0.46], [215, 0.43]].forEach(([x, top]) => { g.fillRect(x, h * top, 46, h); g.beginPath(); g.arc(x + 23, h * top, 24, Math.PI, 0); g.fill(); g.fillRect(x + 21, h * top - 46, 4, 26); });
  for (let i = 0; i < 9; i++) { const x = i * 60 - 10, hh = 120 + r() * 160; g.fillStyle = ["#e4d3bb","#d9c2a3","#efe3cf"][i % 3]; g.fillRect(x, h - hh, 54, hh);
    for (let k = 0; k < 12; k++) if (r() > 0.55) { g.fillStyle = r() > 0.5 ? "rgba(255,205,130,.9)" : "rgba(255,230,180,.6)"; g.fillRect(x + 8 + (k % 3) * 15, h - hh + 16 + Math.floor(k / 3) * 30, 8, 11); } }
  g.fillStyle = "rgba(255,240,220,.9)"; g.beginPath(); g.arc(w * 0.8, h * 0.15, 15, 0, 7); g.fill();
};
/* the plates (EU strip with the country letters; Austria with the red bands; Switzerland plain with the canton) */
const plateDraw = ([cc, txt]) => (g, w, h) => {
  g.fillStyle = "#f7f7f2"; g.fillRect(0, 0, w, h); g.strokeStyle = "#111"; g.lineWidth = 5; g.strokeRect(3, 3, w - 6, h - 6);
  let x0 = 18;
  if (cc === "A") { g.fillStyle = "#c8102e"; g.fillRect(6, 6, w - 12, 12); g.fillRect(6, h - 18, w - 12, 12); }
  if (cc !== "CH") { g.fillStyle = "#003399"; g.fillRect(6, 6, 54, h - 12); g.fillStyle = "#ffcc00"; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.beginPath(); g.arc(33 + Math.cos(a) * 15, 36 + Math.sin(a) * 15, 2.6, 0, 7); g.fill(); }
    g.fillStyle = "#fff"; g.font = "700 30px Inter, sans-serif"; g.textAlign = "center"; g.fillText(cc, 33, h - 18); x0 = 74; }
  else { g.fillStyle = "#d52b1e"; g.fillRect(16, 30, 30, 34); g.fillStyle = "#fff"; g.fillRect(28, 36, 6, 22); g.fillRect(20, 44, 22, 6); x0 = 58; }
  g.fillStyle = "#111"; g.textAlign = "left"; g.font = "700 66px Inter, sans-serif"; g.textBaseline = "middle";
  const tw = g.measureText(txt).width, sc = Math.min(1, (w - x0 - 16) / tw); g.save(); g.translate(x0 + 4, h / 2 + 3); g.scale(sc, 1); g.fillText(txt, 0, 0); g.restore();
};
const T = {
  cement: canvasTex(1024, 1024, (g, w, h) => { noiseFill(g, w, h, 5, "#a39d94", 0.06, 90000, 2); }, { repeat: [2, 2] }),
  plaster: canvasTex(512, 512, (g, w, h) => noiseFill(g, w, h, 33, "#d4cbbd", 0.03, 26000, 2), { repeat: [6, 3] }),
  slats: canvasTex(1024, 512, (g, w, h) => { woodDraw("#b88a5c", "240,200,150", "70,40,15", 17)(g, w, h); for (let x = 0; x < w; x += 64) { g.fillStyle = "rgba(30,15,5,.6)"; g.fillRect(x, 0, 9, h); } }, { repeat: [2, 1] }),
  oak: canvasTex(1024, 512, woodDraw("#c49a6c", "245,210,160", "80,45,20", 11)),
  walnut: canvasTex(1024, 512, woodDraw("#6e4a30", "190,140,95", "35,18,8", 13)),
  floorH: canvasTex(1024, 1024, (g, w, h) => { woodDraw("#7a5a40", "210,160,110", "40,20,8", 5)(g, w, h); g.strokeStyle = "rgba(30,15,5,.45)"; g.lineWidth = 3; for (let y = 0; y < h; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }, { repeat: [4, 4] }),
  wallH: canvasTex(512, 512, (g, w, h) => noiseFill(g, w, h, 21, "#b9b2a6", 0.05, 26000, 2), { repeat: [4, 2] }),
  dot: canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }),
  flake: canvasTex(32, 32, (g) => { const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.45, "rgba(255,255,255,.85)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 32, 32); }),
  puff: canvasTex(128, 128, (g) => { const r = rng(9); for (let i = 0; i < 9; i++) { const x = 40 + r() * 48, y = 40 + r() * 48, rr = 22 + r() * 22; const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, "rgba(255,255,255,.55)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); } }),
  /* the shop-level cladding: big dark grey stone tiles */
  tiles: canvasTex(1024, 256, (g, w, h) => { noiseFill(g, w, h, 41, "#cdbfa8", 0.06, 30000, 2); g.strokeStyle = "rgba(120,100,80,.45)"; g.lineWidth = 3; for (let x = 0; x <= w; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }, { repeat: [3.5, 3] }),
  tilesRed: canvasTex(1024, 256, (g, w, h) => { noiseFill(g, w, h, 42, "#2a2927", 0.05, 30000, 2); g.strokeStyle = "rgba(205,195,178,.16)";   /* v4: matte charcoal tiles (user: no red walls) */ g.lineWidth = 3; for (let x = 0; x <= w; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }, { repeat: [3.5, 3] }),
  redWall: canvasTex(512, 512, (g, w, h) => noiseFill(g, w, h, 34, "#cdc1ad", 0.03, 26000, 2), { repeat: [4, 2] }),
  flats: canvasTex(1024, 512, flatsDraw(false)),
  flatsE: canvasTex(1024, 512, flatsDraw(true)),
  across: canvasTex(2048, 1024, acrossDraw),
  munich: canvasTex(512, 640, munichDraw),
  /* the sign over the shop: BERBERNICA KEMAL (white letters on deep green, a thin cream line) */
  sign: canvasTex(1280, 192, (g, w, h) => { g.fillStyle = "#B8913A"; g.fillRect(0, 0, w, h); g.strokeStyle = "#2a1c14"; g.lineWidth = 6; g.strokeRect(14, 14, w - 28, h - 28);
    g.fillStyle = "#2a1c14"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "800 92px 'Plus Jakarta Sans', sans-serif"; g.fillText("LEO'S BARBERSHOP", w / 2, h / 2 + 4); }, { redraw: true }),
  pole: canvasTex(128, 512, (g, w, h) => { g.fillStyle = "#f6f3ee"; g.fillRect(0, 0, w, h); const cols = ["#c8102e", "#f6f3ee", "#1d3f8f", "#f6f3ee"]; for (let k = -8; k < 16; k++) { g.fillStyle = cols[((k % 4) + 4) % 4]; g.beginPath(); g.moveTo(0, k * 32); g.lineTo(w, k * 32 - 64); g.lineTo(w, k * 32 - 32); g.lineTo(0, k * 32 + 32); g.fill(); } }, { repeat: [1, 1] }),
  plaqueO: canvasTex(320, 120, (g, w, h) => { g.fillStyle = "#f5efe0"; g.fillRect(0, 0, w, h); g.strokeStyle = "#0f2b25"; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = "#0f6b3a"; g.font = "800 50px Inter, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("OTVORENO", w / 2, h / 2 + 2); }, { redraw: true }),
  plaqueZ: canvasTex(320, 120, (g, w, h) => { g.fillStyle = "#f5efe0"; g.fillRect(0, 0, w, h); g.strokeStyle = "#0f2b25"; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = "#b3121f"; g.font = "800 44px Inter, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("ZATVORENO", w / 2, h / 2 + 2); }, { redraw: true }),
  /* snow: the pavement (footprints along the queue), the road (two slushy tyre tracks) */
  snowWalk: canvasTex(2048, 256, (g, w, h) => { noiseFill(g, w, h, 61, "#e2e6eb", 0.05, 60000, 2); const r = rng(62); for (let i = 0; i < 420; i++) { const x = r() * w, y = 60 + r() * 150, a = (r() - 0.5) * 0.6; g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = `rgba(120,135,150,${0.12 + r() * 0.15})`; g.beginPath(); g.ellipse(0, 0, 9, 4, 0, 0, 7); g.fill(); g.restore(); } }),
  snowRoad: canvasTex(2048, 512, (g, w, h) => { noiseFill(g, w, h, 63, "#dce1e6", 0.05, 70000, 2); [[0.3, 0.06], [0.42, 0.06], [0.6, 0.06], [0.72, 0.06]].forEach(([y, hh]) => { const gr = g.createLinearGradient(0, h * (y - hh), 0, h * (y + hh)); gr.addColorStop(0, "rgba(120,125,132,0)"); gr.addColorStop(0.5, "rgba(110,116,124,.55)"); gr.addColorStop(1, "rgba(120,125,132,0)"); g.fillStyle = gr; g.fillRect(0, h * (y - hh), w, h * hh * 2); }); }),
  poster: canvasTex(256, 340, (g, w, h) => { g.fillStyle = "#efe7da"; g.fillRect(0, 0, w, h); g.strokeStyle = "#2a2622"; g.lineWidth = 6; g.beginPath(); g.arc(128, 150, 70, 0, 7); g.stroke();
    g.beginPath(); g.moveTo(80, 230); g.lineTo(176, 90); g.moveTo(176, 230); g.lineTo(80, 90); g.stroke(); g.fillStyle = "#2a2622"; g.font = "700 26px Inter, sans-serif"; g.textAlign = "center"; g.fillText("LEO'S · 2019", 128, 300); }, { redraw: true }),
  /* his phone in Munich: Kemal's profile page, small (the 2D phone takes over from it) */
  prof: canvasTex(390, 844, (g, w, h) => {
    g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#111418"; g.font = "600 15px Inter, sans-serif"; g.fillText("21:14", 30, 32);
    g.font = "700 19px Inter, sans-serif"; g.fillText(Z.salon.handle, 54, 84);
    g.fillStyle = "#0f2b25"; g.beginPath(); g.arc(62, 150, 40, 0, 7); g.fill();
    g.fillStyle = "#111418"; g.font = "700 17px Inter, sans-serif"; g.fillText(Z.salon.name, 20, 222); g.font = "400 14px Inter, sans-serif"; g.fillStyle = "#3a3f47"; g.fillText(Z.salon.bio, 20, 244);
    g.fillStyle = "#2f6fdc"; g.font = "600 14px Inter, sans-serif"; g.fillText(Z.salon.link, 20, 266);
    const C = ["#3b4a46", "#8a6f5a", "#c9b8a6", "#55606b", "#a39a8a", "#2d3a36"]; for (let i = 0; i < 9; i++) { g.fillStyle = C[i % 6]; g.fillRect((i % 3) * 131, 330 + Math.floor(i / 3) * 131, 129, 129); }
  }, { redraw: true }),
  /* Munich: the wall calendar (OKTOBER 2026, a month grid) */
  /* v6: a German wall calendar — MÜNCHEN, DEZEMBER 2026 (the Frauenkirche towers on top), the 23rd circled red + "KUĆI!" in his hand */
  cal: canvasTex(480, 640, (g, w, h) => { g.fillStyle = "#f4f1ea"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#8fb6d8"; g.fillRect(0, 0, w, 250); g.fillStyle = "#e9e1d0"; g.fillRect(0, 205, w, 45);
    g.fillStyle = "#b2563b"; [[60, 140], [150, 160], [310, 150], [400, 135]].forEach(([x, y]) => g.fillRect(x - 40, y, 80, 250 - y));
    g.fillStyle = "#a9473a"; [[195, 70], [285, 70]].forEach(([x, y]) => { g.fillRect(x - 26, y, 52, 250 - y); });
    g.fillStyle = "#3f7a5a"; [[195, 70], [285, 70]].forEach(([x, y]) => { g.beginPath(); g.ellipse(x, y, 30, 34, 0, Math.PI, 0); g.fill(); g.fillRect(x - 4, y - 50, 8, 18); });
    g.fillStyle = "#f8f6f0"; g.font = "800 30px Inter, sans-serif"; g.textAlign = "left"; g.fillText("MÜNCHEN", 18, 40);
    g.fillStyle = "#1c1c1c"; g.font = "800 44px Inter, sans-serif"; g.textAlign = "center"; g.fillText("DEZEMBER 2026", w / 2, 300);
    g.font = "600 22px Inter, sans-serif"; ["MO", "DI", "MI", "DO", "FR", "SA", "SO"].forEach((d, k) => { g.fillStyle = k >= 5 ? "#b3121f" : "#555"; g.fillText(d, 44 + k * 65, 340); });
    for (let d = 1; d <= 31; d++) { const k = d + 1, x = 44 + (k % 7) * 65, y = 385 + Math.floor(k / 7) * 48; g.fillStyle = k % 7 >= 5 ? "#b3121f" : "#2a2a2a"; g.font = "700 24px Inter, sans-serif"; g.fillText(String(d), x, y);
      if (d === 23) { g.strokeStyle = "#c8102e"; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y - 8, 26, 22, -0.1, 0, 7); g.stroke(); } }
    g.save(); g.translate(330, 600); g.rotate(-0.12); g.fillStyle = "#c8102e"; g.font = "800 italic 44px Inter, sans-serif"; g.fillText("KUĆI!", 0, 0); g.restore(); }),
  /* the dinner */
  cloth: canvasTex(1024, 512, (g, w, h) => { noiseFill(g, w, h, 71, "#f7f3ea", 0.03, 30000, 2); g.strokeStyle = "rgba(150,40,40,.55)"; g.lineWidth = 6; g.strokeRect(30, 30, w - 60, h - 60); g.strokeStyle = "rgba(150,40,40,.35)"; g.lineWidth = 2; g.strokeRect(46, 46, w - 92, h - 92);
    for (let x = 60; x < w - 60; x += 40) { g.fillStyle = "rgba(150,40,40,.4)"; g.beginPath(); g.moveTo(x, 38); g.lineTo(x + 10, 30); g.lineTo(x + 20, 38); g.lineTo(x + 10, 46); g.fill(); g.beginPath(); g.moveTo(x, h - 38); g.lineTo(x + 10, h - 30); g.lineTo(x + 20, h - 38); g.lineTo(x + 10, h - 46); g.fill(); } }),
  wallD: canvasTex(512, 512, (g, w, h) => { noiseFill(g, w, h, 73, "#e8d9bf", 0.03, 20000, 2); g.fillStyle = "rgba(160,120,80,.12)"; for (let y = 0; y < h; y += 64) for (let x = (y / 64) % 2 ? 32 : 0; x < w; x += 64) { g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); } }, { repeat: [4, 2] }),
  pita: canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#c98a3e"; g.fillRect(0, 0, w, h); g.strokeStyle = "#8a5420"; g.lineWidth = 5; g.beginPath(); for (let a = 0; a < 26; a += 0.05) { const r = 4 + a * 4.6; g.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); } g.stroke(); const gr = g.createRadialGradient(128, 128, 20, 128, 128, 128); gr.addColorStop(0, "rgba(255,220,150,.25)"); gr.addColorStop(1, "rgba(80,40,10,.25)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); }),
  townNight: canvasTex(1024, 512, (g, w, h) => { const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, "#050816"); sky.addColorStop(1, "#1b2348"); g.fillStyle = sky; g.fillRect(0, 0, w, h); const r = rng(91);
    g.fillStyle = "#0b1022"; g.beginPath(); g.moveTo(0, h * 0.55); for (let x = 0; x <= w; x += 30) g.lineTo(x, h * 0.5 + Math.sin(x * 0.008) * 30); g.lineTo(w, h); g.lineTo(0, h); g.fill();
    for (let i = 0; i < 260; i++) { const x = r() * w, y = h * 0.56 + r() * h * 0.4; g.fillStyle = r() > 0.4 ? "rgba(255,200,120,.85)" : "rgba(255,240,210,.6)"; g.fillRect(x, y, 3, 3); }
    for (let i = 0; i < 12; i++) { const x = i * 90 + r() * 40, y = h * 0.78 + r() * 40; g.fillStyle = "#121a30"; g.fillRect(x, y, 70, h); g.fillStyle = "#e9eef5"; g.beginPath(); g.moveTo(x - 6, y); g.lineTo(x + 35, y - 26); g.lineTo(x + 76, y); g.fill(); } }),
};
const PLATE_T = Z.plates.map((p) => canvasTex(520, 115, plateDraw(p), { redraw: true }));

/* ================= materials ================= */
const M = {
  cement: new THREE.MeshPhysicalMaterial({ map: T.cement, roughness: 0.62, clearcoat: 0.15, clearcoatRoughness: 0.6 }),
  plaster: new THREE.MeshStandardMaterial({ map: T.plaster, roughness: 0.95 }),
  slats: new THREE.MeshStandardMaterial({ map: T.slats, roughness: 0.6 }),
  oak: new THREE.MeshPhysicalMaterial({ map: T.oak, roughness: 0.45, clearcoat: 0.2, clearcoatRoughness: 0.5 }),
  walnut: new THREE.MeshPhysicalMaterial({ map: T.walnut, roughness: 0.4, clearcoat: 0.35, clearcoatRoughness: 0.4 }),
  leather: new THREE.MeshPhysicalMaterial({ color: 0x2a211b, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.35 }),
  chrome: new THREE.MeshStandardMaterial({ color: 0xdfe3e8, roughness: 0.14, metalness: 1 }),
  black: new THREE.MeshStandardMaterial({ color: 0x18181a, roughness: 0.5 }),
  white: new THREE.MeshStandardMaterial({ color: 0xf1ede6, roughness: 0.9 }),
  frame: new THREE.MeshStandardMaterial({ color: 0x1d1a17, roughness: 0.5 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.04, transparent: true, opacity: 0.05, clearcoat: 0.05, envMapIntensity: 0.12, side: THREE.DoubleSide, depthWrite: false }),
  amber: new THREE.MeshPhysicalMaterial({ color: 0x9a5a1c, roughness: 0.12, transmission: 0.3, thickness: 0.05, clearcoat: 1 }),
  ceramic: new THREE.MeshPhysicalMaterial({ color: 0xf2eee8, roughness: 0.25, clearcoat: 0.6 }),
  terra: new THREE.MeshStandardMaterial({ color: 0xb9714e, roughness: 0.8 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x3f6b3a, roughness: 0.65, side: THREE.DoubleSide }),
  towel: new THREE.MeshStandardMaterial({ color: 0xe9e2d6, roughness: 1 }),
  towel2: new THREE.MeshStandardMaterial({ color: 0x5f7f78, roughness: 1 }),
  light: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.96, 0.88), toneMapped: false }),
  gold: new THREE.MeshStandardMaterial({ color: 0xd9a74a, roughness: 0.28, metalness: 0.95 }),
  phone: new THREE.MeshPhysicalMaterial({ color: 0x1b1b1f, roughness: 0.25, metalness: 0.6, clearcoat: 1 }),
  cape: new THREE.MeshPhysicalMaterial({ color: 0x7e1d22, roughness: 0.6, sheen: 0.3, sheenColor: new THREE.Color(0xffb0a0), side: THREE.DoubleSide }),
  strip: new THREE.MeshStandardMaterial({ color: 0xf6f3ee, roughness: 0.95 }),
  hairBit: new THREE.MeshStandardMaterial({ color: 0x2a1c12, roughness: 0.8 }),
  snow: new THREE.MeshStandardMaterial({ color: 0xe3e7ec, roughness: 0.9 }),   // v6: snow off-white (no glare)
  snowWalk: new THREE.MeshStandardMaterial({ map: T.snowWalk, roughness: 0.9 }),
  snowRoad: new THREE.MeshStandardMaterial({ map: T.snowRoad, roughness: 0.8 }),
  tiles: new THREE.MeshStandardMaterial({ map: T.tiles, roughness: 0.6 }),
  tilesRed: new THREE.MeshStandardMaterial({ map: T.tilesRed, roughness: 0.5 }),
  redWall: new THREE.MeshStandardMaterial({ map: T.redWall, roughness: 0.9 }),
  flats: new THREE.MeshStandardMaterial({ map: T.flats, roughness: 0.92, emissiveMap: T.flatsE, emissive: new THREE.Color(1, 1, 1), emissiveIntensity: 0 }),
  tyre: new THREE.MeshStandardMaterial({ color: 0x1a1a1c, roughness: 0.85 }),
  rim: new THREE.MeshStandardMaterial({ color: 0xc8cdd2, roughness: 0.25, metalness: 0.9 }),
  carGlass: new THREE.MeshPhysicalMaterial({ color: 0x1c232b, roughness: 0.08, metalness: 0.3, clearcoat: 1 }),
  head: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 1.15, 1.05), toneMapped: false }),
  tail: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.55, 0.05, 0.05), toneMapped: false }),
  lampHead: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.85, 0.6), toneMapped: false }),
  steel: new THREE.MeshStandardMaterial({ color: 0x3a3f45, roughness: 0.5, metalness: 0.6 }),
  dish: new THREE.MeshStandardMaterial({ color: 0xe8e8e4, roughness: 0.5, metalness: 0.2, side: THREE.DoubleSide }),
};
const screenMat = (map, k = 0.95) => new THREE.MeshBasicMaterial({ map, toneMapped: false, color: new THREE.Color(k, k, k) });
function makePhone(parent, map) {
  const G = new THREE.Group(); parent.add(G);
  mesh(rbox(0.072, 0.008, 0.152, 0.004), M.phone, 0, 0, 0, G);
  const s = mesh(new THREE.PlaneGeometry(0.066, 0.143), screenMat(map), 0, 0.0045, 0, G, false); s.rotation.x = -Math.PI / 2;
  G.screen = s; return G;
}
function makeClipper(parent) {
  const G = new THREE.Group(); parent.add(G);
  mesh(rbox(0.12, 0.042, 0.038, 0.016), M.black, 0, 0, 0, G);
  mesh(rbox(0.022, 0.044, 0.042, 0.006), M.chrome, 0.068, 0, 0, G);
  mesh(rbox(0.006, 0.03, 0.044, 0.002), M.chrome, 0.082, 0, 0, G);
  return G;
}

/* =====================================================================================================================
   S — THE SALON + THE STREET (origin)
   ===================================================================================================================== */
PARENT = SS;
const BZ = -2.4, MZW = 1.3, CEIL = 3.0, D0 = 0.55, D1 = 1.35, DH = 2.1, WX0 = -1.9, WX1 = -0.7, WY0 = 0.75, WY1 = 2.25, QZ = -2.88;
/* the floor inside, the pavement + the road outside */
mesh(new THREE.PlaneGeometry(4.8, 3.72), M.cement, 0, 0, (BZ + MZW) / 2, SS).rotation.x = -Math.PI / 2;
mesh(new THREE.PlaneGeometry(16, 1.7), M.snowWalk, -1, 0.0, -3.25, SS).rotation.x = -Math.PI / 2;
mesh(new THREE.BoxGeometry(16, 0.14, 0.2), M.snow, -1, -0.05, -4.1, SS);
mesh(new THREE.PlaneGeometry(40, 8.2), M.snowRoad, -1, -0.12, -8.2, SS).rotation.x = -Math.PI / 2;
mesh(new THREE.PlaneGeometry(40, 3), M.snowWalk, -1, -0.04, -13.6, SS).rotation.x = -Math.PI / 2;
/* the houses across the road */
mesh(new THREE.PlaneGeometry(34, 17), new THREE.MeshBasicMaterial({ map: T.across, color: new THREE.Color(0.92, 0.93, 0.95), fog: true }), -1, 7.2, -15.2, SS, false);
/* v3: the street goes on (the queue runs down it): more pavement + kerb left and right, the road, the far side, more houses across */
[-17, 15].forEach((x) => { mesh(new THREE.PlaneGeometry(16, 1.7), M.snowWalk, x, 0.0, -3.25, SS).rotation.x = -Math.PI / 2; mesh(new THREE.BoxGeometry(16, 0.14, 0.2), M.snow, x, -0.05, -4.1, SS); });
mesh(new THREE.PlaneGeometry(40, 8.2), M.snowRoad, -41, -0.12, -8.2, SS).rotation.x = -Math.PI / 2;
mesh(new THREE.PlaneGeometry(40, 3), M.snowWalk, -41, -0.04, -13.6, SS).rotation.x = -Math.PI / 2;
mesh(new THREE.PlaneGeometry(34, 17), new THREE.MeshBasicMaterial({ map: T.across, color: new THREE.Color(0.86, 0.88, 0.92), fog: true }), -35, 7.2, -15.2, SS, false);
/* the facade (one box per piece; inside face plaster, the street face stone tiles) with the door + the window openings */
{
  const th = 0.14, mats = [M.tilesRed, M.tilesRed, M.tilesRed, M.tilesRed, M.plaster, M.tilesRed];
  const part = (x0, x1, y0, y1) => mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, th), mats, (x0 + x1) / 2, (y0 + y1) / 2, BZ - th / 2, SS, true);
  part(-8, WX0, 0, CEIL + 0.2); part(WX1, D0, 0, CEIL + 0.2); part(D1, 7, 0, CEIL + 0.2);
  part(WX0, WX1, 0, WY0); part(WX0, WX1, WY1, CEIL + 0.2); part(D0, D1, DH, CEIL + 0.2);
  /* the flats above: a plaster block + the windows texture (lit ones glow at dusk) */
  mesh(new THREE.BoxGeometry(15, 6.2, 0.3), M.plaster, -0.5, CEIL + 0.2 + 3.1, BZ - 0.15, SS, false);
  mesh(new THREE.PlaneGeometry(15, 6.2), M.flats, -0.5, CEIL + 0.2 + 3.1, BZ - 0.305, SS, false).rotation.y = Math.PI;
  mesh(new THREE.BoxGeometry(15.2, 0.12, 0.42), M.white, -0.5, CEIL + 0.2, BZ - 0.2, SS);   // the cornice between the shop + the flats
  mesh(new THREE.BoxGeometry(15.2, 0.05, 0.42), M.snow, -0.5, CEIL + 0.285, BZ - 0.2, SS);
  /* two satellite dishes on the balconies (3D, the Balkan detail) */
  [[-3.1, 5.15], [2.5, 7.15]].forEach(([x, y]) => { const D = new THREE.Group(); D.position.set(x, y, BZ - 0.55); D.rotation.set(0.25, Math.PI + 0.5, 0); SS.add(D);
    const dg = new THREE.SphereGeometry(0.34, 24, 10, 0, Math.PI * 2, 0, 0.55); mesh(dg, M.dish, 0, 0, 0, D).rotation.x = Math.PI / 2; mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 8), M.steel, 0, -0.05, 0.2, D).rotation.x = 1.2; });
  /* the window: glass, a dark frame, a sill with snow outside; the door frame */
  const gw = mesh(new THREE.PlaneGeometry(WX1 - WX0, WY1 - WY0), M.glass, (WX0 + WX1) / 2, (WY0 + WY1) / 2, BZ - 0.07, SS, false); gw.renderOrder = 5;
  const fw = 0.06; [[0, WY1, WX1 - WX0 + fw, fw], [0, WY0, WX1 - WX0 + fw, fw], [-(WX1 - WX0) / 2, (WY0 + WY1) / 2, fw, WY1 - WY0], [(WX1 - WX0) / 2, (WY0 + WY1) / 2, fw, WY1 - WY0], [0, (WY0 + WY1) / 2, 0.035, WY1 - WY0]].forEach(([a, y, w, h]) => mesh(new THREE.BoxGeometry(w, h, 0.16), M.frame, (WX0 + WX1) / 2 + a, a === 0 && h === fw ? y : y, BZ - 0.07, SS));
  mesh(rbox(WX1 - WX0 + 0.16, 0.05, 0.22, 0.01), M.steel, (WX0 + WX1) / 2, WY0 - 0.03, BZ - 0.22);
  mesh(rbox(WX1 - WX0 + 0.12, 0.05, 0.2, 0.025), M.snow, (WX0 + WX1) / 2, WY0 + 0.01, BZ - 0.22);
  [[D0, DH / 2, 0.06, DH], [D1, DH / 2, 0.06, DH], [(D0 + D1) / 2, DH, D1 - D0 + 0.06, 0.06]].forEach(([x, y, w, h]) => mesh(new THREE.BoxGeometry(w, h, 0.16), M.frame, x, y, BZ - 0.07, SS));
  /* the step in front of the door (snow swept off it) */
  mesh(rbox(1.1, 0.06, 0.32, 0.01), M.cement, (D0 + D1) / 2, 0.03, BZ - 0.2);
}
/* v3: the neighbouring buildings (the row continues both ways): a ground floor of tiles + three floors of flats (the same window
   pattern, mirrored, a different plaster tint), a cornice with snow; their flats light up at dusk like the shop's */
M.flats2 = M.flats.clone(); M.flats3 = M.flats.clone();
const FLAT_TINT = [new THREE.Color(1.0, 0.9, 0.78), new THREE.Color(0.86, 0.94, 0.9)];
{
  const th = 0.14, mats = [M.tiles, M.tiles, M.tiles, M.tiles, M.plaster, M.tiles];
  const bld = (x0, x1, fm, mirror, extra) => {
    const w = x1 - x0, cx = (x0 + x1) / 2;
    mesh(new THREE.BoxGeometry(w, CEIL + 0.2, th), mats, cx, (CEIL + 0.2) / 2, BZ - th / 2, SS, true);
    mesh(new THREE.BoxGeometry(w, 6.2 + extra, 0.3), M.plaster, cx, CEIL + 0.2 + (6.2 + extra) / 2, BZ - 0.15, SS, false);
    const g = new THREE.PlaneGeometry(w, 6.2 + extra); if (mirror) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i)); }
    mesh(g, fm, cx, CEIL + 0.2 + (6.2 + extra) / 2, BZ - 0.305, SS, false).rotation.y = Math.PI;
    mesh(new THREE.BoxGeometry(w + 0.1, 0.12, 0.42), M.white, cx, CEIL + 0.2, BZ - 0.2, SS);
    mesh(new THREE.BoxGeometry(w + 0.1, 0.05, 0.42), M.snow, cx, CEIL + 0.285, BZ - 0.2, SS);
    mesh(new THREE.BoxGeometry(w + 0.2, 0.18, 0.5), M.white, cx, CEIL + 0.2 + 6.2 + extra, BZ - 0.22, SS);
    mesh(new THREE.BoxGeometry(w + 0.2, 0.08, 0.5), M.snow, cx, CEIL + 0.2 + 6.2 + extra + 0.12, BZ - 0.22, SS);
  };
  bld(-24, -8, M.flats2, true, 0.6); bld(7, 20, M.flats3, false, -0.4);
  /* a satellite dish + a drainpipe on each */
  [[-12.4, 6.1], [-19.6, 8.2], [10.6, 5.2]].forEach(([x, y]) => { const D = new THREE.Group(); D.position.set(x, y, BZ - 0.55); D.rotation.set(0.25, Math.PI + 0.4, 0); SS.add(D);
    const dg = new THREE.SphereGeometry(0.34, 24, 10, 0, Math.PI * 2, 0, 0.55); mesh(dg, M.dish, 0, 0, 0, D).rotation.x = Math.PI / 2; mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 8), M.steel, 0, -0.05, 0.2, D).rotation.x = 1.2; });
  [-8.05, 7.05].forEach((x) => mesh(new THREE.CylinderGeometry(0.045, 0.045, 9.4, 12), M.steel, x, 4.7, BZ - 0.36, SS));
}
/* the glass door (hinged at D1, opens INTO the shop) with the OTVORENO / ZATVORENO plaque hanging on the glass */
const DOOR = new THREE.Group(); DOOR.position.set(D0 + 0.03, 0, BZ - 0.07); DOOR.rotation.y = Math.PI; SS.add(DOOR);
const PLQ = new THREE.Group();
{
  const dw = D1 - D0 - 0.06;
  [[-dw / 2, DH - 0.06, dw, 0.07], [-dw / 2, 0.06, dw, 0.12], [-0.02, DH / 2, 0.05, DH - 0.06], [-dw + 0.02, DH / 2, 0.05, DH - 0.06]].forEach(([x, y, w, h]) => mesh(new THREE.BoxGeometry(w, h, 0.05), M.frame, x, y, 0, DOOR));
  const g = mesh(new THREE.PlaneGeometry(dw - 0.1, DH - 0.2), M.glass, -dw / 2, DH / 2, 0, DOOR, false); g.renderOrder = 6;
  mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.5, 10), M.chrome, -dw + 0.1, 1.05, -0.06, DOOR);
  mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.5, 10), M.chrome, -dw + 0.1, 1.05, 0.06, DOOR);
  PLQ.position.set(-dw / 2, 1.62, -0.035); DOOR.add(PLQ);
  const pq = mesh(new THREE.PlaneGeometry(0.3, 0.1125), new THREE.MeshStandardMaterial({ map: T.plaqueO, roughness: 0.6 }), 0, 0, -0.004, PLQ, false); pq.rotation.y = Math.PI;
  mesh(new THREE.PlaneGeometry(0.3, 0.1125), new THREE.MeshStandardMaterial({ map: T.plaqueZ, roughness: 0.6 }), 0, 0, 0.004, PLQ, false);
  [-0.1, 0.1].forEach((x) => mesh(new THREE.CylinderGeometry(0.0015, 0.0015, 0.14, 4), M.black, x * 0.6, 0.1, 0, PLQ, false).rotation.z = x * 2.2);
}
/* the sign (lit), the barber pole, an awning lamp over the door */
const SIGN = new THREE.MeshBasicMaterial({ map: T.sign, toneMapped: false, color: new THREE.Color(0.9, 0.9, 0.9) });
{
  mesh(rbox(3.7, 0.6, 0.18, 0.03), M.frame, -0.55, 3.62, BZ - 0.45);
  mesh(new THREE.PlaneGeometry(3.6, 0.54), SIGN, -0.55, 3.62, BZ - 0.545, SS, false).rotation.y = Math.PI;
  mesh(rbox(3.72, 0.04, 0.2, 0.02), M.snow, -0.55, 3.94, BZ - 0.45);
  [-1.9, 0.8].forEach((x) => mesh(new THREE.BoxGeometry(0.03, 0.4, 0.03), M.steel, x, 3.62, BZ - 0.3));
}
const POLE = new THREE.Group(); POLE.position.set(1.62, 1.95, BZ - 0.2); SS.add(POLE);
const poleMat = new THREE.MeshStandardMaterial({ map: T.pole, roughness: 0.3, emissive: new THREE.Color(0.25, 0.25, 0.25), emissiveMap: T.pole });
{
  mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.62, 32), poleMat, 0, 0, 0, POLE);
  mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.64, 32, 1, true), M.glass, 0, 0, 0, POLE, false);
  [0.34, -0.34].forEach((y) => mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.07, 32), M.chrome, 0, y, 0, POLE));
  mesh(new THREE.SphereGeometry(0.06, 20, 12), M.chrome, 0, 0.42, 0, POLE);
  mesh(new THREE.BoxGeometry(0.04, 0.04, 0.2), M.chrome, 0, 0, 0.1, POLE);
}
/* street lamps (on at dusk), a bin, a bench with snow */
const LAMPS = [];
[[-7.95, -4.25], [2.85, -4.25], [-13.35, -4.25], [-21.45, -4.25], [10.95, -4.25]].forEach(([x, z]) => {   // v2: in the gaps between the parked cars (v1: the pole stood inside a car)
  mesh(new THREE.CylinderGeometry(0.05, 0.07, 4.2, 16), M.steel, x, 2.1, z);
  mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.7, 8), M.steel, x, 4.15, z + 0.3).rotation.x = Math.PI / 2;
  mesh(rbox(0.36, 0.1, 0.22, 0.03), M.steel, x, 4.12, z + 0.62);
  const hd = mesh(new THREE.PlaneGeometry(0.3, 0.16), M.lampHead, x, 4.065, z + 0.62, SS, false); hd.rotation.x = Math.PI / 2;
  const L = new THREE.PointLight(0xffc07a, 0, 9, 1.6); L.position.set(x, 3.9, z + 0.62); SS.add(L);
  const glow = sprite(T.dot, 0xffc89a, 1.2, SS, x, 4.0, z + 0.62);
  mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.04, 16), M.snow, x, 4.2, z + 0.62);
  LAMPS.push({ L, glow, hd });
});
{
  mesh(new THREE.CylinderGeometry(0.2, 0.18, 0.7, 20), M.steel, 3.6, 0.35, -3.0); mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.06, 20), M.snow, 3.6, 0.72, -3.0);
}
/* the parked cars (along the kerb, z −4.75), plates front + back; snow on the roof, the bonnet, the boot */
const CARS = [];
/* a car = its side profile (bonnet, windscreen, roof, rear window, boot) extruded across + bevelled; side windows, windscreen + rear
   window as dark glass; wheels, lights, the plates; snow on the roof, the bonnet, the boot. Front at +x (local). */
const CAR_PROF = [[2.05, 0.2], [2.08, 0.58], [1.95, 0.72], [1.0, 0.84], [0.18, 1.36], [-1.05, 1.39], [-1.7, 0.98], [-2.03, 0.9], [-2.06, 0.2]];
const carBodyGeo = (() => { const sh = new THREE.Shape(); CAR_PROF.forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y))); sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, { depth: 1.62, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 4, curveSegments: 4 }); g.translate(0, 0, -0.81); g.computeVertexNormals(); return g; })();
const quad = (a, b, c2, d) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([...a, ...b, ...c2, ...a, ...c2, ...d], 3)); g.computeVertexNormals(); return g; };
const sideWinGeo = (() => { const sh = new THREE.Shape(); [[0.86, 0.9], [0.22, 1.3], [-1.0, 1.33], [-1.58, 0.97]].forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y))); sh.closePath(); return new THREE.ShapeGeometry(sh); })();
function makeCar(x, z, color, plate, ry = 0) {
  const G = new THREE.Group(); G.position.set(x, -0.12, z); G.rotation.y = ry; SS.add(G);
  const paint = new THREE.MeshPhysicalMaterial({ color, roughness: 0.3, metalness: 0.55, clearcoat: 1, clearcoatRoughness: 0.1 });
  mesh(carBodyGeo, paint, 0, 0, 0, G);
  mesh(rbox(4.0, 0.16, 1.7, 0.07), M.tyre, 0, 0.24, 0, G);
  [-1, 1].forEach((s) => { const w = mesh(sideWinGeo, M.carGlass, 0, 0, s * 0.875, G, false); if (s < 0) w.rotation.y = Math.PI, w.scale.x = -1; });
  mesh(quad([1.0, 0.86, -0.78], [0.2, 1.37, -0.74], [0.2, 1.37, 0.74], [1.0, 0.86, 0.78]), M.carGlass, 0.012, 0.004, 0, G, false);
  mesh(quad([-1.07, 1.39, -0.72], [-1.68, 0.99, -0.76], [-1.68, 0.99, 0.76], [-1.07, 1.39, 0.72]), M.carGlass, -0.012, 0.004, 0, G, false);
  [-1, 1].forEach((s) => [1.32, -1.3].forEach((wx) => {
    const wh = mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.22, 28), M.tyre, wx, 0.33, s * 0.8, G); wh.rotation.x = Math.PI / 2;
    const rm = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 20), M.rim, wx, 0.33, s * 0.915, G); rm.rotation.x = Math.PI / 2;
  }));
  [-1, 1].forEach((s) => { mesh(rbox(0.06, 0.11, 0.34, 0.03), M.head, 2.11, 0.62, s * 0.6, G, false); mesh(rbox(0.06, 0.13, 0.3, 0.03), M.tail, -2.1, 0.74, s * 0.62, G, false);
    mesh(rbox(0.14, 0.09, 0.06, 0.02), paint, 0.82, 0.98, s * 0.92, G); });
  const pm = new THREE.MeshStandardMaterial({ map: plate, roughness: 0.4 });
  const pf = mesh(new THREE.PlaneGeometry(0.52, 0.115), pm, 2.15, 0.42, 0, G, false); pf.rotation.y = Math.PI / 2;
  const pr = mesh(new THREE.PlaneGeometry(0.52, 0.115), pm, -2.13, 0.52, 0, G, false); pr.rotation.y = -Math.PI / 2;
  mesh(rbox(1.2, 0.09, 1.5, 0.045), M.snow, -0.43, 1.43, 0, G);
  const hs = mesh(rbox(0.95, 0.05, 1.55, 0.025), M.snow, 1.5, 0.81, 0, G); hs.rotation.z = -0.12;
  mesh(rbox(0.32, 0.05, 1.5, 0.025), M.snow, -1.88, 0.95, 0, G);
  CARS.push(G); return G;
}
/* parked nose-in to the kerb (the rear plates face the street: the first thing you see) */
[[-6.6, 0x7a1f24, 3], [-3.9, 0x9aa1a8, 0], [-1.2, 0x1d2430, 1], [1.5, 0xe8e6e1, 2], [4.2, 0x3a4a5e, 4], [6.9, 0xb8b3a8, 0]].forEach(([x, col, pi], i) => makeCar(x + 0.05 * Math.sin(i * 3.1), -6.18, col, PLATE_T[pi], -Math.PI / 2 + 0.03 * Math.sin(i * 5.7)));
makeCar(-2.4, -12.4, 0x55606b, PLATE_T[4], Math.PI); makeCar(3.4, -12.4, 0xc9c4b8, PLATE_T[1], Math.PI);
/* v3: the line of diaspora cars goes on down the street (the hook's dolly runs along their plates) */
const NOSE_IN = [0, 1, 2, 3, 4, 5];
[[-9.3, 0x2b3a2e, 5], [-12.0, 0xd8d4cc, 6], [-14.7, 0x6b1a1a, 7], [-17.4, 0x23262b, 8], [-20.1, 0x8a8f96, 3], [9.6, 0x4a2c4e, 7], [12.3, 0x1a2a40, 5]].forEach(([x, col, pi], i) => {
  NOSE_IN.push(CARS.length); makeCar(x + 0.05 * Math.sin(i * 4.3), -6.18, col, PLATE_T[pi], -Math.PI / 2 + 0.03 * Math.sin(i * 3.9)); });
/* last year's cars are running (heating on, waiting): tail lights glowing red + exhaust in the cold air */
const RUN = NOSE_IN.map((ci, j) => { const G = CARS[ci], x = G.position.x;
  const glows = [-1, 1].map((sd) => { const s = sprite(T.dot, 0xff2a1a, 0.2, SS, x + sd * 0.62, 0.62, -8.33); s.material.opacity = 0; return s; });
  const puffs = [0, 1, 2].map(() => { const s = sprite(T.puff, 0xe8edf2, 0.3, SS, x - 0.45, 0.22, -8.35, false); s.material.opacity = 0; return s; });
  return { x, glows, puffs, ph: j * 0.37 }; });

/* ---------- v2 (user: "everything needs to be more detailed… more to it"): the street, dressed ----------
   string lights under the cornice (lit at dusk / night, a slow twinkle), icicles, snow banks between the cars, the shop window's vinyl
   lettering, the door's opening hours + (THIS year only) the "Zakaži online" sticker, the neighbours (a pekara, a mjenjačnica),
   a roof box + a luggage rack on the diaspora cars, a little tree in the shop window, the street name plate. */
const DET = { lights: [], stickers: [], neon: [] };
M.ice = new THREE.MeshPhysicalMaterial({ color: 0xe6f2fb, roughness: 0.06, transmission: 0.5, thickness: 0.04, clearcoat: 1, transparent: true, opacity: 0.85 });
{
  /* the string lights: hooks every 1.6 m, the wire sags between them; bulbs in warm colours (+ a cold blue now and then) */
  const wireM = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.6 }), Y = CEIL + 0.07, ZL = BZ - 0.43, X0 = -7.6, X1 = 6.8, SP = 1.6;
  const yAt = (x) => { const u = ((x - X0) % SP) / SP; return Y - 0.17 * 4 * u * (1 - u); };
  const pts = []; for (let x = X0; x <= X1 + 1e-6; x += 0.05) pts.push(v3(x, yAt(x), ZL));
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 600, 0.0045, 5, false), wireM, 0, 0, 0, SS, false);
  const cols = [0xffcf73, 0xff4a3a, 0xfff0c8, 0xffb23d, 0xff6f5e, 0xffd98a];
  let k = 0;
  for (let x = X0 + 0.1; x < X1; x += 0.19, k++) {
    const col = new THREE.Color(cols[k % cols.length]), y = yAt(x) - 0.035;
    mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.02, 6), M.black, x, y + 0.028, ZL, SS, false);
    const bm = new THREE.MeshBasicMaterial({ color: col.clone().multiplyScalar(0.5), toneMapped: false });
    const b = mesh(new THREE.SphereGeometry(0.019, 12, 8), bm, x, y, ZL, SS, false); b.scale.y = 1.35;
    const gl = sprite(T.dot, cols[k % cols.length], 0.26, SS, x, y, ZL - 0.012); gl.material.opacity = 0;
    DET.lights.push({ bm, gl, col, ph: k * 1.37 });
  }
  /* icicles along the cornice's front edge (thin cones, uneven lengths, some gaps) */
  const r = rng(303);
  for (let x = -7.5; x < 6.9; x += 0.07 + r() * 0.09) { if (r() < 0.25) continue; const L = 0.04 + Math.pow(r(), 2.2) * 0.26;
    const ic = mesh(new THREE.ConeGeometry(0.008 + 0.01 * r(), L, 6), M.ice, x, CEIL + 0.14 - L / 2, BZ - 0.405 + 0.01 * r(), SS, false); ic.rotation.x = Math.PI; ic.rotation.z = (r() - 0.5) * 0.08; }
  /* snow banks in the gaps between the parked cars (ploughed against the kerb) + drifts at the ends of the facade */
  const bank = (cx, cz, n, sx, seed) => { const rr = rng(seed); for (let i = 0; i < n; i++) { const m = mesh(new THREE.SphereGeometry(1, 20, 12), M.snow, cx + (rr() - 0.5) * sx, 0.0, cz + (rr() - 0.5) * 0.9, SS); const R = 0.22 + rr() * 0.22; m.scale.set(R * 1.3, R * 0.55, R); m.position.y = -0.12 + R * 0.25; } };
  [-7.95, -5.25, -2.55, 0.15, 2.85, 5.55, 8.25, -10.65, -16.05, -18.75, 13.65].forEach((x, i) => bank(x, -4.75, 5, 0.6, 400 + i));
  bank(-7.6, -2.7, 4, 0.8, 420); bank(6.6, -2.7, 4, 0.8, 421);
}
/* the shop window's vinyl lettering (cream, a scissors-and-comb crest, the year) — on the outside of the glass */
{
  const tx = canvasTex(768, 960, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.fillStyle = "rgba(245,236,214,0.95)"; g.strokeStyle = "rgba(245,236,214,0.95)"; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = "800 64px 'Plus Jakarta Sans', sans-serif"; g.save(); g.translate(w / 2, 300); const txt = "MUŠKO ŠIŠANJE"; const R = 300, tot = 1.25;
    for (let i = 0; i < txt.length; i++) { const a = -tot / 2 + (i + 0.5) * tot / txt.length; g.save(); g.rotate(a); g.translate(0, -R + 60); g.fillText(txt[i], 0, 0); g.restore(); } g.restore();
    g.lineWidth = 9; g.beginPath(); g.arc(w / 2 - 34, 330, 26, 0, 7); g.stroke(); g.beginPath(); g.arc(w / 2 + 34, 330, 26, 0, 7); g.stroke();
    g.beginPath(); g.moveTo(w / 2 - 14, 308); g.lineTo(w / 2 + 70, 190); g.moveTo(w / 2 + 14, 308); g.lineTo(w / 2 - 70, 190); g.stroke();
    g.font = "700 46px 'Plus Jakarta Sans', sans-serif"; g.fillText("BRADA · BRIJANJE", w / 2, 450);
    g.lineWidth = 3; g.beginPath(); g.moveTo(w / 2 - 170, 505); g.lineTo(w / 2 + 170, 505); g.stroke();
    g.font = "600 38px Inter, sans-serif"; g.fillText("EST. 2019", w / 2, 552);
  }, { redraw: true });
  const m = mesh(new THREE.PlaneGeometry(1.1, 1.375), new THREE.MeshStandardMaterial({ map: tx, transparent: true, alphaTest: 0.05, roughness: 0.6, emissive: new THREE.Color(0.25, 0.23, 0.2), emissiveMap: tx }), (WX0 + WX1) / 2, (WY0 + WY1) / 2 + 0.05, BZ - 0.078, SS, false);
  m.rotation.y = Math.PI; m.renderOrder = 7;
}
/* the neighbours: a PEKARA on the right (a lit display: bread, burek trays), a MJENJAČNICA on the left (EUR / CHF rates — the
   diaspora's first stop) — each a lit window on the facade, a frame, a box sign above */
const shopFront = (x0, x1, y0, y1, draw, signTxt, signCol) => {
  const tx = canvasTex(1024, Math.round(1024 * (y1 - y0) / (x1 - x0)), draw, { redraw: true });
  const win = mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false, color: new THREE.Color(0.85, 0.85, 0.85) }), (x0 + x1) / 2, (y0 + y1) / 2, BZ - 0.145, SS, false); win.rotation.y = Math.PI;
  const gl = mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), M.glass, (x0 + x1) / 2, (y0 + y1) / 2, BZ - 0.165, SS, false); gl.renderOrder = 5;
  const fw = 0.06; [[0, y1, x1 - x0 + fw, fw], [0, y0, x1 - x0 + fw, fw], [-(x1 - x0) / 2, (y0 + y1) / 2, fw, y1 - y0], [(x1 - x0) / 2, (y0 + y1) / 2, fw, y1 - y0]].forEach(([a, y, w, h]) => mesh(new THREE.BoxGeometry(w, h, 0.08), M.frame, (x0 + x1) / 2 + a, y, BZ - 0.17, SS));
  mesh(rbox(x1 - x0 + 0.16, 0.05, 0.2, 0.01), M.steel, (x0 + x1) / 2, y0 - 0.03, BZ - 0.22); mesh(rbox(x1 - x0 + 0.16, 0.035, 0.2, 0.01), M.snow, (x0 + x1) / 2, y0 + 0.008, BZ - 0.23);
  const st = canvasTex(1024, 160, (g, w, h) => { g.fillStyle = signCol; g.fillRect(0, 0, w, h); g.fillStyle = "#fff8ea"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "800 96px 'Plus Jakarta Sans', sans-serif"; g.fillText(signTxt, w / 2, h / 2 + 4); }, { redraw: true });
  mesh(rbox(x1 - x0, 0.38, 0.12, 0.02), M.frame, (x0 + x1) / 2, y1 + 0.42, BZ - 0.2);
  const sm = new THREE.MeshBasicMaterial({ map: st, toneMapped: false, color: new THREE.Color(0.8, 0.8, 0.8) });
  mesh(new THREE.PlaneGeometry(x1 - x0 - 0.06, 0.34), sm, (x0 + x1) / 2, y1 + 0.42, BZ - 0.262, SS, false).rotation.y = Math.PI;
  mesh(rbox(x1 - x0 + 0.04, 0.035, 0.14, 0.01), M.snow, (x0 + x1) / 2, y1 + 0.62, BZ - 0.2);
  DET.neon.push(sm, win.material);
};
shopFront(2.35, 5.65, 0.55, 2.2, (g, w, h) => {
  const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#f6d9a8"); bg.addColorStop(1, "#c98d4e"); g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.fillStyle = "#7a4a26"; for (let k = 0; k < 3; k++) g.fillRect(60, 110 + k * 120, w - 120, 10);
  const r = rng(77); for (let k = 0; k < 3; k++) for (let i = 0; i < 13; i++) { const x = 90 + i * 66 + r() * 10, y = 90 + k * 120; g.fillStyle = ["#d49a52", "#b8773a", "#e3b06a"][(i + k) % 3]; g.beginPath(); g.ellipse(x, y, 28, 16 + r() * 4, 0, 0, 7); g.fill(); g.strokeStyle = "rgba(120,70,30,.6)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 14, y - 4); g.lineTo(x + 10, y - 9); g.stroke(); }
  g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(0, h - 140, w, 140); g.fillStyle = "#a9773f"; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(200 + i * 300, h - 70, 90, Math.PI, 0); g.fill(); g.strokeStyle = "#7a4a26"; g.lineWidth = 4; for (let a = 0; a < 18; a += 0.06) { const rr = 4 + a * 4.6; if (rr > 86) break; } }
  g.fillStyle = "#1d1d1d"; g.fillRect(w - 260, 30, 210, 70); g.fillStyle = "#ffe9b0"; g.font = "700 40px Inter, sans-serif"; g.textAlign = "center"; g.fillText("BUREK 4 KM", w - 155, 78);
}, "PEKARA", "#7b2d1f");
shopFront(-6.25, -3.05, 0.6, 2.15, (g, w, h) => {
  g.fillStyle = "#e9eef3"; g.fillRect(0, 0, w, h); g.fillStyle = "#0e2a4a"; g.fillRect(70, 60, w - 140, h - 200);
  g.font = "700 46px Inter, sans-serif"; g.textAlign = "left"; [["EUR", "1,955"], ["CHF", "2,091"], ["USD", "1,684"], ["GBP", "2,312"]].forEach(([c, v], i) => {
    const y = 140 + i * 82; g.fillStyle = "#ffffff"; g.fillText(c, 110, y); g.fillStyle = "#ff3b2f"; g.font = "700 50px 'Courier New', monospace"; g.fillText(v, w - 330, y); g.font = "700 46px Inter, sans-serif"; });
  g.fillStyle = "#c8102e"; g.fillRect(0, h - 110, w, 110); g.fillStyle = "#fff"; g.font = "800 50px 'Plus Jakarta Sans', sans-serif"; g.textAlign = "center"; g.fillText("KUPUJEMO · PRODAJEMO", w / 2, h - 42);
}, "MJENJAČNICA", "#0e2a4a");
/* v3: more neighbours down the street: an APOTEKA, a ĆEVABDŽINICA (warm, steamed-up glass), a MARKET */
shopFront(-14.4, -11.0, 0.6, 2.15, (g, w, h) => {
  g.fillStyle = "#eef3ef"; g.fillRect(0, 0, w, h); const r = rng(81);
  for (let k = 0; k < 3; k++) { g.fillStyle = "#c9d3cc"; g.fillRect(40, 70 + k * 120, w - 80, 8); for (let i = 0; i < 22; i++) { g.fillStyle = ["#f4f6f8", "#6aa6d8", "#e05a5a", "#7fc47f", "#f2c14e"][Math.floor(r() * 5)]; g.fillRect(50 + i * 42, 70 + k * 120 - 50 - r() * 20, 30, 50 + r() * 20); } }
  g.fillStyle = "#14894a"; g.save(); g.translate(w - 150, h - 120); g.fillRect(-22, -70, 44, 140); g.fillRect(-70, -22, 140, 44); g.restore();
}, "APOTEKA", "#14894a");
shopFront(-21.2, -17.4, 0.6, 2.15, (g, w, h) => {
  const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#ffcf8a"); bg.addColorStop(1, "#a8562a"); g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.fillStyle = "rgba(60,25,10,.55)"; for (let i = 0; i < 4; i++) { g.fillRect(70 + i * 240, h - 150, 160, 14); g.fillRect(140 + i * 240, h - 150, 14, 150); }
  g.fillStyle = "rgba(40,18,8,.6)"; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(120 + i * 160, h - 210, 34, 0, 7); g.fill(); g.fillRect(90 + i * 160, h - 180, 60, 60); }
  const fog = g.createLinearGradient(0, 0, 0, h * 0.5); fog.addColorStop(0, "rgba(255,255,255,.55)"); fog.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = fog; g.fillRect(0, 0, w, h * 0.5);
  g.fillStyle = "#3a160a"; g.font = "800 64px 'Plus Jakarta Sans', sans-serif"; g.textAlign = "center"; g.fillText("ĆEVAPI · BUREK", w / 2, 120);
}, "ĆEVABDŽINICA", "#5a2412");
shopFront(9.0, 12.6, 0.6, 2.15, (g, w, h) => {
  g.fillStyle = "#f7f4ec"; g.fillRect(0, 0, w, h); const r = rng(83);
  for (let k = 0; k < 4; k++) { g.fillStyle = "#b9b2a4"; g.fillRect(30, 60 + k * 95, w - 60, 7); for (let i = 0; i < 26; i++) { g.fillStyle = ["#d63a2f", "#f2b33d", "#2f6fd6", "#3aa25a", "#f4f1e8", "#7a3fb0"][Math.floor(r() * 6)]; g.fillRect(36 + i * 37, 60 + k * 95 - 40 - r() * 14, 28, 40 + r() * 14); } }
  g.fillStyle = "#d63a2f"; g.fillRect(0, h - 90, w, 90); g.fillStyle = "#fff"; g.font = "800 46px 'Plus Jakarta Sans', sans-serif"; g.textAlign = "center"; g.fillText("OTVORENO 0 – 24", w / 2, h - 32);
}, "MARKET", "#c21f26");
/* the street name plate (blue enamel) */
{
  const tx = canvasTex(512, 160, (g, w, h) => { g.fillStyle = "#1c4f9c"; g.fillRect(0, 0, w, h); g.strokeStyle = "#fff"; g.lineWidth = 8; g.strokeRect(12, 12, w - 24, h - 24); g.fillStyle = "#fff"; g.font = "800 70px Inter, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("Titova 14", w / 2, h / 2 + 3); }, { redraw: true });
  const pl = mesh(new THREE.PlaneGeometry(0.5, 0.156), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.3, metalness: 0.1 }), 1.95, 2.55, BZ - 0.146, SS, false); pl.rotation.y = Math.PI;
}
/* the door: opening hours (white vinyl) + the Chairo sticker (THIS year only: "Zakaži online", a QR, the link) */
{
  const dw = D1 - D0 - 0.06;
  const hours = canvasTex(400, 300, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = "rgba(250,246,236,.95)"; g.textAlign = "center"; g.font = "800 44px 'Plus Jakarta Sans', sans-serif"; g.fillText("RADNO VRIJEME", w / 2, 60);
    g.font = "600 38px Inter, sans-serif"; g.fillText("PON – PET  08 – 20", w / 2, 140); g.fillText("SUB  08 – 16", w / 2, 200); g.fillText("NED  ZATVORENO", w / 2, 260); }, { redraw: true });
  const hm = mesh(new THREE.PlaneGeometry(0.4, 0.3), new THREE.MeshStandardMaterial({ map: hours, transparent: true, alphaTest: 0.05, roughness: 0.6 }), -dw / 2, 1.28, 0.03, DOOR, false); hm.renderOrder = 7;
  hm.visible = !NQ0;   // v6: no hours vinyl this film (the big captions sit there in the lock shot)
  const stk = canvasTex(360, 420, (g, w, h) => { g.fillStyle = "#141414"; g.beginPath(); g.roundRect(4, 4, w - 8, h - 8, 34); g.fill();
    g.fillStyle = "#F2EFE6"; g.textAlign = "center"; g.font = "800 46px 'Plus Jakarta Sans', sans-serif"; g.fillText("Zakaži", w / 2, 70); g.fillText("online", w / 2, 118);
    g.fillStyle = "#F2EFE6"; g.fillRect(80, 145, 200, 200); g.fillStyle = "#141414"; const r = rng(17); for (let y = 0; y < 20; y++) for (let x = 0; x < 20; x++) if (r() > 0.52) g.fillRect(90 + x * 9, 155 + y * 9, 9, 9);
    [[90, 155], [216, 155], [90, 281]].forEach(([x, y]) => { g.fillStyle = "#141414"; g.fillRect(x, y, 54, 54); g.fillStyle = "#F2EFE6"; g.fillRect(x + 8, y + 8, 38, 38); g.fillStyle = "#141414"; g.fillRect(x + 16, y + 16, 22, 22); });
    g.fillStyle = "#F2EFE6"; g.font = "600 24px Inter, sans-serif"; g.fillText("chairo.app/book/leo", w / 2, 390); }, { redraw: true });
  const sk = mesh(new THREE.PlaneGeometry(0.18, 0.21), new THREE.MeshStandardMaterial({ map: stk, transparent: true, alphaTest: 0.05, roughness: 0.4 }), -dw / 2 + 0.17, 0.98, 0.03, DOOR, false); sk.renderOrder = 7;
  DET.stickers.push(sk);
}
/* a small decorated tree inside the shop window (seen from the street; its lights twinkle) */
const TREE = new THREE.Group(); TREE.position.set(-1.55, 0, BZ + 0.38); SS.add(TREE); TREE.visible = !NQ0;   // v2: no Christmas props (user)
{
  const nm = new THREE.MeshStandardMaterial({ color: 0x24502f, roughness: 0.8 });
  [[0.34, 0.5, 0.42], [0.27, 0.42, 0.72], [0.19, 0.34, 0.98], [0.11, 0.26, 1.18]].forEach(([r, h, y]) => { const g = new THREE.ConeGeometry(r, h, 16, 3), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), yy = P.getY(i); const k = 1 + 0.08 * Math.sin(Math.atan2(x, z) * 9 + yy * 10); P.setXYZ(i, x * k, yy, z * k); } g.computeVertexNormals(); mesh(g, nm, 0, y, 0, TREE); });
  mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.2, 10), M.walnut, 0, 0.1, 0, TREE); mesh(new THREE.CylinderGeometry(0.14, 0.11, 0.16, 18), M.terra, 0, 0.08, 0, TREE);
  const r = rng(91); for (let i = 0; i < 26; i++) { const y = 0.25 + r() * 1.0, rr = 0.34 * (1.3 - y) / 1.05 + 0.02, a = r() * 7;
    const col = [0xffcf73, 0xff6f5e, 0x8fc8ff, 0xfff0c8][i % 4]; const bm = new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(0.6), toneMapped: false });
    mesh(new THREE.SphereGeometry(0.014, 8, 6), bm, Math.sin(a) * rr, y, Math.cos(a) * rr, TREE, false); const gl = sprite(T.dot, col, 0.12, TREE, Math.sin(a) * rr, y, Math.cos(a) * rr); gl.material.opacity = 0; DET.lights.push({ bm, gl, col: new THREE.Color(col), ph: i * 2.3, inside: true }); }
  mesh(new THREE.OctahedronGeometry(0.045), M.gold, 0, 1.33, 0, TREE);
}
/* the diaspora cars: a roof box on the Munich car (the hero plate), a luggage rack with a tarp-wrapped load on the Vienna car */
{
  const box = new THREE.MeshPhysicalMaterial({ color: 0x16181b, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.15 });
  const bar = (x, z) => mesh(rbox(1.5, 0.035, 0.05, 0.01), M.steel, x, 1.37, z);
  const c1 = CARS[0].position;   // (the Swiss car on the far left: the hero Munich car stays clean for the opening plate) bar(c1.x, c1.z - 0.15); bar(c1.x, c1.z - 1.0);
  const rb = mesh(rbox(0.82, 0.3, 1.55, 0.12, 5), box, c1.x, 1.55, c1.z - 0.58); rb.scale.set(1, 1, 1);
  mesh(rbox(0.7, 0.05, 1.3, 0.025), M.snow, c1.x, 1.71, c1.z - 0.58);
  const c2 = CARS[2].position; bar(c2.x, c2.z - 0.15); bar(c2.x, c2.z - 1.0);
  const tarp = new THREE.MeshStandardMaterial({ color: 0x2f5aa8, roughness: 0.7, bumpMap: T.cement, bumpScale: 0.6 });
  const lg = mesh(rbox(0.9, 0.34, 1.2, 0.08, 4), tarp, c2.x, 1.56, c2.z - 0.6); lg.rotation.y = 0.04;
  const strap = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.6 });
  [-0.3, 0.25].forEach((dz) => mesh(rbox(0.94, 0.36, 0.035, 0.01), strap, c2.x, 1.56, c2.z - 0.6 + dz));
  mesh(rbox(0.75, 0.04, 1.0, 0.02), M.snow, c2.x, 1.745, c2.z - 0.6);
}
/* this year's fireworks over the street (the button at midnight): bursts high above the street, coloured sprites + a trail */
const FWS = [];
{
  const fr = rng(707);
  for (let b = 0; b < 11; b++) { const col = [0xffc04a, 0xff5a7a, 0x6ab0ff, 0xb2ff8a, 0xffffff, 0xff9a3c][b % 6], parts = [];
    for (let k = 0; k < 56; k++) { const s = sprite(T.dot, col, 0.16, SS, 0, 0, 0), tails = [0, 1, 2, 3].map(() => { const q = sprite(T.dot, col, 0.11, SS, 0, 0, 0); q.material.opacity = 0; return q; }); s.material.opacity = 0;
      parts.push({ s, tails, a: k / 56 * Math.PI * 2 + fr() * 0.12, e: (fr() - 0.5) * 1.2, v: 0.75 + fr() * 0.45 }); }
    const trail = sprite(T.dot, 0xfff2d0, 0.35, SS, 0, 0, 0); trail.material.opacity = 0;
    FWS.push({ t0: b * 0.36 + fr() * 0.25, x: (fr() - 0.5), y: fr(), col, parts, trail, R: 2.2 + fr() * 1.6 }); }
}

/* ---------- inside the shop (as 37 frizura, re-dressed for Kemal): slat panel, shelf, plant, poster, lights ---------- */
{
  const sw = mesh(new THREE.PlaneGeometry(3.72, CEIL), M.redWall, -2.4, CEIL / 2, (BZ + MZW) / 2, SS, false); sw.rotation.y = Math.PI / 2;
  const sw2 = mesh(new THREE.PlaneGeometry(3.72, CEIL), M.redWall, 2.4, CEIL / 2, (BZ + MZW) / 2, SS, false); sw2.rotation.y = -Math.PI / 2;
  mesh(new THREE.PlaneGeometry(5, CEIL), M.plaster, 0, CEIL / 2, MZW + 0.02, SS, false).rotation.y = Math.PI;
  const ce = mesh(new THREE.PlaneGeometry(4.8, 3.72), M.plaster, 0, CEIL, (BZ + MZW) / 2, SS, false); ce.rotation.x = Math.PI / 2;
  mesh(new THREE.BoxGeometry(0.95, CEIL, 0.03), M.slats, -0.075, CEIL / 2, BZ + 0.016, SS, false);
  mesh(rbox(0.85, 0.03, 0.22, 0.01), M.oak, -0.075, 1.55, BZ + 0.13);
  const r = rng(12); for (let i = 0; i < 6; i++) { const x = -0.42 + i * 0.14; mesh(new THREE.CylinderGeometry(0.028, 0.03, 0.12 + r() * 0.06, 16), i % 3 === 1 ? M.amber : i % 3 ? M.white : M.black, x, 1.63, BZ + 0.13); }
  mesh(rbox(0.26, 0.34, 0.02, 0.006), M.frame, -0.075, 2.1, BZ + 0.04); mesh(new THREE.PlaneGeometry(0.22, 0.3), new THREE.MeshStandardMaterial({ map: T.poster, roughness: 0.7 }), -0.075, 2.1, BZ + 0.052, SS, false);
  mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.4, 28), M.terra, 1.95, 0.2, BZ + 0.4);
  const r2 = rng(29); for (let i = 0; i < 16; i++) { const a = r2() * 6.28, tl = 0.25 + r2() * 0.55, L = 0.4 + r2() * 0.45; const lf = mesh(new THREE.SphereGeometry(0.08, 12, 8), M.leaf, 1.95 + Math.sin(a) * Math.sin(tl) * L * 0.55, 0.42 + Math.cos(tl) * L, BZ + 0.4 + Math.cos(a) * Math.sin(tl) * L * 0.55); lf.scale.set(0.42, 1.7, 0.1); lf.rotation.set(Math.cos(a) * tl, a, Math.sin(a) * tl); }
  /* the waiting bench under the window (inside) */
  mesh(rbox(1.1, 0.08, 0.42, 0.02), M.oak, -1.3, 0.44, BZ + 0.3);
  [-0.45, 0.45].forEach((dx) => mesh(rbox(0.06, 0.4, 0.38, 0.01), M.black, -1.3 + dx, 0.2, BZ + 0.3));
  /* coats on hooks by the door (the morning's customers) */
  mesh(rbox(0.5, 0.04, 0.05, 0.01), M.oak, 1.95, 1.75, BZ + 0.03);
  mesh(rbox(0.32, 0.7, 0.12, 0.05), cloth(0x2f3a48, "puffer"), 1.85, 1.38, BZ + 0.1);
  /* v5 (user: "good decoration at the first screen"): the front wall inside, matte black + gold + oak + green —
     a LEO'S BARBERSHOP board over the door, two black pendant lamps, a doormat, a tall second plant, a cap + scarf on the hooks */
  { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 200; const g = cv.getContext("2d");
    g.fillStyle = "#161616"; g.fillRect(0, 0, 1024, 200); g.strokeStyle = "#B8913A"; g.lineWidth = 5; g.strokeRect(14, 14, 996, 172);
    g.fillStyle = "#C9A24A"; g.font = "800 84px 'Plus Jakarta Sans', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("LEO'S BARBERSHOP", 512, 92);
    g.font = "600 30px Inter, sans-serif"; g.fillStyle = "#cfc6b4"; g.fillText("FADE  ·  BRADA  ·  STYLING", 512, 152);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
    mesh(rbox(1.02, 0.22, 0.035, 0.008), M.frame, 0.95, 2.5, BZ + 0.03);
    mesh(new THREE.PlaneGeometry(0.98, 0.19), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.8 }), 0.95, 2.5, BZ + 0.049, SS, false); }
  [[0.2, -1.75], [1.15, -1.75]].forEach(([x, z]) => {
    mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.42, 6), M.black, x, CEIL - 0.21, z, SS, false);
    const sh = mesh(new THREE.SphereGeometry(0.17, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.75, side: THREE.DoubleSide }), x, CEIL - 0.58, z, SS, false); sh.scale.y = 0.75;
    mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.05, 16), M.gold, x, CEIL - 0.44, z, SS, false);
    mesh(new THREE.SphereGeometry(0.045, 16, 12), new THREE.MeshStandardMaterial({ color: 0xfff1d8, emissive: 0xffd9a0, emissiveIntensity: 0.6, roughness: 0.4 }), x, CEIL - 0.6, z, SS, false); });
  mesh(rbox(0.95, 0.012, 0.6, 0.004), new THREE.MeshStandardMaterial({ color: 0x2b2926, roughness: 1 }), 0.95, 0.006, BZ + 0.42, SS, false);
  mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.42, 28), M.black, -0.42, 0.21, BZ + 0.32);
  { const r3 = rng(41); for (let i = 0; i < 22; i++) { const a = r3() * 6.28, tl = 0.2 + r3() * 0.6, L = 0.55 + r3() * 0.6; const lf = mesh(new THREE.SphereGeometry(0.085, 12, 8), M.leaf, -0.42 + Math.sin(a) * Math.sin(tl) * L * 0.4, 0.45 + Math.cos(tl) * L, BZ + 0.32 + Math.cos(a) * Math.sin(tl) * L * 0.35); lf.scale.set(0.55, 1.3, 0.16); lf.rotation.set(r3() - 0.5, a, (r3() - 0.5) * 1.2); }
    mesh(new THREE.CylinderGeometry(0.012, 0.016, 1.0, 8), new THREE.MeshStandardMaterial({ color: 0x5a4632, roughness: 0.9 }), -0.42, 0.9, BZ + 0.32); }
  mesh(new THREE.TorusGeometry(0.07, 0.03, 10, 24), cloth(0x8a1d22, "knit"), 2.08, 1.62, BZ + 0.08).rotation.x = Math.PI / 2;
  mesh(rbox(0.12, 0.5, 0.06, 0.02), cloth(0xB8913A, "knit"), 2.06, 1.4, BZ + 0.08);
}
const INL = [];
{
  [[-0.9, -1.4], [0.9, -1.4], [-0.9, 0.2], [0.9, 0.2], [0, -0.6]].forEach(([x, z]) => { const d = mesh(new THREE.CircleGeometry(0.07, 28), M.light, x, CEIL - 0.002, z, SS, false); d.rotation.x = Math.PI / 2; INL.push(sprite(T.dot, 0xfff1dc, 0.35, SS, x, CEIL - 0.03, z)); });
}
/* the mirror wall (a plain mirror-coloured panel: the camera sits in front of it) over a floating oak counter with tools */
{
  mesh(rbox(1.33, 1.53, 0.03, 0.01), M.gold, 0, 1.68, MZW + 0.012);
  mesh(new THREE.PlaneGeometry(1.25, 1.45), new THREE.MeshStandardMaterial({ color: 0x9aa2a8, roughness: 0.05, metalness: 1 }), 0, 1.68, MZW - 0.004, SS, false).rotation.y = Math.PI;
  mesh(rbox(1.6, 0.05, 0.36, 0.012), M.oak, 0, 0.9, MZW - 0.18);
  mesh(rbox(1.56, 0.32, 0.3, 0.012), M.oak, 0, 0.73, MZW - 0.16);
  mesh(rbox(0.3, 0.012, 0.18, 0.004), M.towel2, -0.38, 0.932, MZW - 0.2);
  const cl = makeClipper(SS); cl.position.set(-0.38, 0.946, MZW - 0.2); cl.rotation.y = 0.35;
  mesh(new THREE.CylinderGeometry(0.03, 0.032, 0.17, 18), M.white, -0.62, 1.01, MZW - 0.24);
  [0, 1, 2].forEach((k) => mesh(rbox(0.26, 0.05, 0.16, 0.02), k === 1 ? M.towel2 : M.towel, 0.38, 0.95 + k * 0.052, MZW - 0.22));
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
const BITS_N = 500, BITS = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.0016, 0.022, 2, 4), M.hairBit, BITS_N); BITS.receiveShadow = true; SS.add(BITS);
{ const r = rng(77), o = new THREE.Object3D(); for (let i = 0; i < BITS_N; i++) { const a = r() * 6.28, rr = 0.18 + Math.pow(r(), 0.7) * 0.6; o.position.set(Math.cos(a) * rr, 0.003, Math.sin(a) * rr * 0.9 + 0.05); o.rotation.set(Math.PI / 2, 0, r() * 6.28); o.scale.setScalar(0.6 + r() * 0.9); o.updateMatrix(); BITS.setMatrixAt(i, o.matrix); } BITS.count = 0; }

/* ---------- the light: outside (the sky, the snow bounce, a soft overhead "sun" through the clouds, the lamps at dusk) + inside ---------- */
const HEMI = new THREE.HemisphereLight(0xd6ebff, 0xfff1de, 0.95); SS.add(HEMI);
const SKY = new THREE.DirectionalLight(0xfff0d8, 1.9);
{
  SKY.position.set(-3.5, 9, -9); SKY.target.position.set(-1, 0.8, -2.8); SS.add(SKY, SKY.target);
  SKY.castShadow = true; SKY.shadow.mapSize.set(2048, 2048); Object.assign(SKY.shadow.camera, { left: -8, right: 6, top: 7, bottom: -5, near: 1, far: 30 }); SKY.shadow.bias = -0.0005; SKY.shadow.normalBias = 0.03; SKY.shadow.radius = 6;
}
const IN_TOP = new THREE.RectAreaLight(0xfff0dc, 3.2, 1.4, 1.4); IN_TOP.position.set(0, 2.95, -0.4); IN_TOP.lookAt(0, 0, -0.4); SS.add(IN_TOP);
const IN_MIR = new THREE.RectAreaLight(0xfff4e6, 2.2, 1.2, 0.4); IN_MIR.position.set(0, 2.45, MZW - 0.1); IN_MIR.lookAt(0, 1.3, 0); SS.add(IN_MIR);
const IN_FRONT = new THREE.RectAreaLight(0xffe6c4, 2.2, 3.2, 1.0); IN_FRONT.position.set(-0.5, 2.9, -1.9); IN_FRONT.lookAt(-0.5, 0, -1.9); SS.add(IN_FRONT);
/* the warm spill from the shop onto the snow + the queue (a soft panel just outside the window + the door, facing the street) */
const SPILL = new THREE.RectAreaLight(0xffcf9a, 0.6, 3.4, 2.0); SPILL.position.set(-0.3, 1.3, BZ - 0.25); SPILL.lookAt(-0.3, 0.6, -6); SS.add(SPILL);
/* the light inside the shop from the street (cold daylight through the glass) */
const IN_DAY = new THREE.RectAreaLight(0xd8e6ff, 1.6, 3.0, 2.0); IN_DAY.position.set(-0.4, 1.4, BZ + 0.1); IN_DAY.lookAt(0, 1.0, 0.5); SS.add(IN_DAY);

/* ---------- the snow falling (a box round the street + the shop front; positions from t) ---------- */
const FL_N = 7000, flGeo = new THREE.BufferGeometry(), flPos = new Float32Array(FL_N * 3), FLAKE = [];
{ const r = rng(101); for (let i = 0; i < FL_N; i++) FLAKE.push({ x: -25 + r() * 32, y: r() * 7, z: -12 + r() * 9.45, v: 0.45 + r() * 0.5, a: r() * 6.28, w: 0.3 + r() * 0.6, s: r() });
  flGeo.setAttribute("position", new THREE.BufferAttribute(flPos, 3)); }
const FLAKES = new THREE.Points(flGeo, new THREE.PointsMaterial({ map: T.flake, color: 0xffffff, size: 0.035, transparent: true, depthWrite: false, opacity: 0.95, sizeAttenuation: true }));
FLAKES.frustumCulled = false; SS.add(FLAKES);
function snowAt(ts, zMax = -2.45) {
  for (let i = 0; i < FL_N; i++) { const f = FLAKE[i]; let y = (f.y - f.v * ts) % 7; if (y < 0) y += 7;
    flPos[3 * i] = f.x + 0.18 * Math.sin(ts * f.w + f.a); flPos[3 * i + 1] = y; flPos[3 * i + 2] = Math.min(zMax, f.z + 0.12 * Math.cos(ts * f.w * 0.8 + f.a)); }
  flGeo.attributes.position.needsUpdate = true;
}

/* ---------- the people on the street + in the shop ---------- */
const brow = (hex) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.9 });
const lashM = new THREE.MeshStandardMaterial({ color: 0x140d0a, roughness: 0.8 });
const EMIR_SKIN = 0xd6a586, EMIR_HAIR = 0x2a1b12;
const emirHairM = hairMat(EMIR_HAIR); emirHairM.roughness = 0.72;
const emirHead = (o = {}) => Object.assign({ beard: false, buzz: EMIR_HAIR, jaw: 0.96, messy: 0.8, hairM: emirHairM, brow: brow(0x22160e) }, o);
const pufferE = cloth(0x22324a, "puffer"), jeans = cloth(0x33415a), boots = new THREE.MeshPhysicalMaterial({ color: 0x4a3322, roughness: 0.5, clearcoat: 0.4 });
const snowCap = new THREE.MeshStandardMaterial({ color: 0xd9e0e8, roughness: 1, envMapIntensity: 0.4 });
/* Emir, last December (in the queue: a year of hair + a beard; the snow piles up on him) */
const E1 = makePerson({ parent: SS, x: -2.1, z: QZ, ry: Math.PI / 2, stand: true, sit: 0.92, skin: EMIR_SKIN, top: pufferE, collar: false, scarf: cloth(0x8a2a2a, "knit"), pants: jeans, shoe: boots, snowMat: snowCap,
  head: emirHead({ hairLen: 0.044, messy: 0.8, beard: true }) });
/* Emir, this December (walking past the queue: his hair grown since the summer, no beard) */
const E2 = makePerson({ parent: SS, x: -5, z: -3.45, ry: Math.PI / 2, stand: true, sit: 0.92, skin: EMIR_SKIN, top: pufferE, pants: jeans, shoe: boots, scarf: cloth(0x8a2a2a, "knit"), head: emirHead({ hairLen: 0.036 }) });
const EPH = makePhone(SS, T.prof);
/* Emir in the chair under the cape (the arms not drawn) */
const EC = makePerson({ parent: SS, x: 0, z: 0.02, ry: 0, sit: 0.56, skin: EMIR_SKIN, top: cloth(0x6d6f73, "knit"), pants: jeans, shoe: boots, head: emirHead({ hairLen: 0.034 }) });
EC.showArm(0, false); EC.showArm(1, false);
const CAPE = new THREE.Group(); EC.G.add(CAPE);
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
  const r = rng(55); for (let i = 0; i < 60; i++) { const a = (r() - 0.5) * 2.4, y = 0.98 + r() * 0.12, rr = lerp(0.29, 0.2, (y - 0.98) / 0.12) + 0.004; const b = mesh(new THREE.CapsuleGeometry(0.0015, 0.016, 2, 4), M.hairBit, Math.sin(a) * rr, y, Math.cos(a) * rr * 0.98, CAPE, false); b.rotation.set(r() * 3, r() * 3, r() * 3); }
}
/* Kemal: fifties, a short grey-black beard, a buzz going grey, a white shirt under a black barber apron, glasses */
const KEMAL_SKIN = 0xc99474;
const apronK = Object.assign(cloth(0x18181a, "weave", 0.7), { side: THREE.DoubleSide });
/* v4 (user: "on the coat of the barber put the Chairo logo"): the chair mark printed on Leo's apron (cream, matte) */
const APRON_LOGO = (() => { const cv = document.createElement("canvas"); cv.width = 512; cv.height = 457; const g = cv.getContext("2d");
  g.scale(512 / 560, 457 / 500); g.translate(-232, -262); g.strokeStyle = "#E6E0D2"; g.lineWidth = 46; g.lineCap = "round"; g.lineJoin = "round";
  document.querySelectorAll("#logo-src path").forEach((p) => g.stroke(new Path2D(p.getAttribute("d"))));
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
  return new THREE.MeshStandardMaterial({ map: tx, transparent: true, roughness: 0.95, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }); })();
const KM = makePerson({ parent: SS, x: 0.95, z: -2.05, ry: Math.PI, stand: true, sit: 0.93, skin: KEMAL_SKIN, top: cloth(0xcfcac0, "weave", 0.9), collar: true, apron: apronK, apronLogo: APRON_LOGO, pants: cloth(0x2a2a30), shoe: MP.shoe,
  head: { beard: false, buzz: 0x1c1410, jaw: 1.0, brow: brow(0x1c1410) } });   // v3: clean-shaven buzz cut (user disliked the beard)   // v4: Leo — younger, dark hair + beard, no glasses
/* v7 (the hook: "telefon ti puca"): Leo's phone screen = his lock screen (the user's wallpaper) with the messages piling up —
   LOCKN[n] shows n notifications, the newest on top; the hook swaps them as each one lands (c.pops3) */
const WALL_IMG = new Image(); WALL_IMG.src = "assets/img/lock-wall.jpg";
const LOCKN = [4, 5, 6, 7].map((n) => canvasTex(528, 1144, (g, w, h) => {
  g.fillStyle = "#16161a"; g.fillRect(0, 0, w, h);
  if (WALL_IMG.complete && WALL_IMG.naturalWidth) { const s = Math.max(w / WALL_IMG.naturalWidth, h / WALL_IMG.naturalHeight), iw = WALL_IMG.naturalWidth * s, ih = WALL_IMG.naturalHeight * s; g.drawImage(WALL_IMG, (w - iw) / 2, (h - ih) / 2, iw, ih); }
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(0,0,0,.55)"); gr.addColorStop(0.45, "rgba(0,0,0,.25)"); gr.addColorStop(1, "rgba(0,0,0,.45)"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = "#F2EFE6"; g.textAlign = "center"; g.font = "600 26px Inter, sans-serif"; g.fillText("Subota, 19. decembar", w / 2, 108);
  g.font = "700 128px 'Plus Jakarta Sans', Inter, sans-serif"; g.fillText("09:14", w / 2, 232);
  const MSG = window.Z.dms;
  for (let i = 0; i < n; i++) {
    const m = MSG[(n - 1 - i) % MSG.length], y = 290 + i * 128;
    g.fillStyle = "rgba(242,239,230,.94)"; g.beginPath(); g.roundRect(22, y, w - 44, 116, 26); g.fill();
    g.fillStyle = "#34C759"; g.beginPath(); g.roundRect(40, y + 22, 66, 66, 16); g.fill();
    g.fillStyle = "#fff"; g.beginPath(); g.ellipse(73, y + 53, 21, 17, 0, 0, Math.PI * 2); g.fill();
    g.textAlign = "left"; g.fillStyle = "#141414"; g.font = "700 26px Inter, sans-serif"; g.fillText(m[0], 124, y + 48);
    g.fillStyle = "#3a3a3c"; g.font = "500 23px Inter, sans-serif"; const tx = m[1].length > 30 ? m[1].slice(0, 29) + "…" : m[1]; g.fillText(tx, 124, y + 84);
    g.fillStyle = "#8e8e93"; g.font = "500 20px Inter, sans-serif"; g.textAlign = "right"; g.fillText("sada", w - 44, y + 46);
  }
  g.fillStyle = "#F2EFE6"; g.textAlign = "center"; g.font = "700 24px Inter, sans-serif"; g.fillText(`+${40 + n * 3} poruka`, w / 2, h - 70);
}, { redraw: true }));
WALL_IMG.onload = () => TEX.forEach((f) => f());
const KPH = makePhone(SS, LOCKN[0]);
const CLIP = makeClipper(SS), COMB = mesh(rbox(0.14, 0.004, 0.028, 0.0015), M.black, 0, 0, 0, SS);
/* the queue: men (and one woman) in winter coats, beanies, hoods, scarves; one by the door is the man who shouts */
const QSPEC = [
  { top: 0x3d4a3a, kind: "puffer", beanie: 0x2b2b2e, skin: 0xd8a888, beard: true },
  { top: 0x1c1c1f, kind: "weave", beanie: null, hair: 0.018, skin: 0xc4906e, beard: false, hood: true },
  { top: 0x6b4a33, kind: "weave", beanie: 0x9b2d2d, skin: 0xe0b394, beard: false, pom: true },
  { top: 0x2a3a5a, kind: "puffer", beanie: null, hair: 0.024, skin: 0xcf9c7b, beard: true, scarf: 0x5d6b4f },
  /* (Emir stands here, last year) */
  { top: 0x5a5f66, kind: "puffer", beanie: 0x3c5a7a, skin: 0xd2a07e, beard: false },
  { top: 0x1f2a24, kind: "weave", beanie: null, hair: 0.03, skin: 0xb98563, beard: true },
  { top: 0x7d2f2f, kind: "puffer", beanie: 0x1e1e20, skin: 0xe2b899, beard: false, scarf: 0xd8cfc0 },
  { top: 0x34383d, kind: "weave", beanie: 0x6d5c43, skin: 0xcc9878, beard: true },
  { top: 0x2b4a4a, kind: "puffer", beanie: null, hair: 0.02, skin: 0xd9a98a, beard: false, hood: true },
  { top: 0x463b52, kind: "puffer", beanie: 0xb8a68a, skin: 0xc8946f, beard: false, pom: true },
  { top: 0x1e2430, kind: "weave", beanie: null, hair: 0.026, skin: 0xd4a284, beard: true },
  { top: 0x5e4a2e, kind: "puffer", beanie: 0x2f2f33, skin: 0xbf8b69, beard: false },
];
const Q = QSPEC.map((s, i) => {
  const hairC = [0x2a1d14, 0x1c140e, 0x3a2a1c, 0x2e2420][i % 4];
  const P = makePerson({ parent: SS, x: 0, z: QZ, ry: Math.PI / 2, stand: true, sit: 0.9 + 0.04 * ((i * 7) % 3) / 2, scale: 0.97 + 0.06 * (((i * 5) % 4) / 3), skin: s.skin,
    top: cloth(s.top, s.kind), hood: s.hood, scarf: s.scarf ? cloth(s.scarf, "knit") : null, pants: [jeans, cloth(0x2a2a2e), cloth(0x3d3a33)][i % 3], shoe: [boots, MP.shoe, MP.sneaker][i % 3],
    beanie: s.beanie ? cloth(s.beanie, "knit") : null, pompom: s.pom, snowMat: snowCap, gloves: i % 4 === 3 ? MP.glove(0x202024) : null,
    head: { beard: s.beard, buzz: hairC, jaw: 0.95 + 0.06 * ((i * 3) % 3) / 2, messy: 0.5, hairLen: s.beanie ? 0 : s.hair, hairM: hairMat(hairC), brow: brow(0x24170f) } });
  P.puff = sprite(T.puff, 0xffffff, 0.12, SS, 0, 0, 0, false); P.puff.material.opacity = 0;
  P.i = i; return P;
});
/* the faces pressed to the glass while he is in the chair (three of the queue, outside the door) */
const GLASS = [Q[1], Q[3]];   // v4: two men watching through the glass (user)
const FOG = [0, 1, 2].map(() => { const s = sprite(T.dot, 0xffffff, 0.1, SS, 0, 0, 0, false); s.material.opacity = 0; return s; });

/* =====================================================================================================================
   H — HIS FLAT IN MUNICH (x +40): October, evening. He stands at the origin facing +z; the camera is his mirror.
   ===================================================================================================================== */
PARENT = SH;
const HZ = -1.25;
{
  mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshPhysicalMaterial({ map: T.floorH, roughness: 0.45, clearcoat: 0.25 }), 0, 0, 0, SH, false).rotation.x = -Math.PI / 2;
  const wm = new THREE.MeshStandardMaterial({ map: T.wallH, roughness: 0.95 });
  mesh(new THREE.PlaneGeometry(6, 3), wm, 0, 1.5, HZ, SH, false);
  const lw = mesh(new THREE.PlaneGeometry(4, 3), wm, -1.5, 1.5, 0.5, SH, false); lw.rotation.y = Math.PI / 2;
  const rw = mesh(new THREE.PlaneGeometry(4, 3), wm, 1.5, 1.5, 0.5, SH, false); rw.rotation.y = -Math.PI / 2;
  /* the door (closed) with his puffer jacket on a hook */
  const DX = 0.55;
  mesh(rbox(0.86, 2.06, 0.05, 0.01), new THREE.MeshStandardMaterial({ color: 0xe8e2d8, roughness: 0.7 }), DX, 1.03, HZ + 0.03);
  [[DX - 0.45, 1.05, 0.05, 2.12], [DX + 0.45, 1.05, 0.05, 2.12], [DX, 2.11, 0.95, 0.05]].forEach(([x, y, w, h]) => mesh(new THREE.BoxGeometry(w, h, 0.07), M.white, x, y, HZ + 0.03));
  mesh(new THREE.SphereGeometry(0.03, 16, 12), M.chrome, DX - 0.34, 1.0, HZ + 0.08);
  mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.08, 8), M.chrome, DX + 0.05, 1.82, HZ + 0.1).rotation.x = Math.PI / 2;
  const jk = mesh(rbox(0.42, 0.72, 0.14, 0.06), pufferE, DX + 0.05, 1.42, HZ + 0.14); jk.rotation.z = 0.03;
  [-1, 1].forEach((s) => mesh(new THREE.CapsuleGeometry(0.055, 0.5, 6, 12), pufferE, DX + 0.05 + s * 0.22, 1.36, HZ + 0.14, SH).rotation.z = s * 0.06);
  /* the calendar: OKTOBER 2026 */
  mesh(new THREE.PlaneGeometry(0.48, 0.64), new THREE.MeshStandardMaterial({ map: T.cal, roughness: 0.85 }), -0.45, 1.76, HZ + 0.01, SH, false);
  /* v2: pinned beside the calendar — his bus ticket home (MÜNCHEN → SARAJEVO, 23.12.) + a photo of Mama and Tata; a džezva set on a shelf */
  { const tk = canvasTex(420, 200, (g, w, h) => { g.fillStyle = "#fdfbf4"; g.fillRect(0, 0, w, h); g.fillStyle = "#2f5d8a"; g.fillRect(0, 0, w, 44); g.fillStyle = "#fff"; g.font = "800 24px Inter, sans-serif"; g.fillText("BUS · KARTA", 16, 30);
      g.fillStyle = "#1a1a1a"; g.font = "800 34px Inter, sans-serif"; g.fillText("MÜNCHEN → SARAJEVO", 16, 92); g.font = "600 26px Inter, sans-serif"; g.fillStyle = "#444"; g.fillText("23.12.2026 · 19:30", 16, 132); g.fillText("Sjedište 14", 16, 168);
      g.setLineDash([6, 6]); g.strokeStyle = "#999"; g.beginPath(); g.moveTo(330, 50); g.lineTo(330, h); g.stroke(); });
    const t1 = mesh(new THREE.PlaneGeometry(0.26, 0.124), new THREE.MeshStandardMaterial({ map: tk, roughness: 0.8 }), -0.08, 1.8, HZ + 0.012, SH, false); t1.rotation.z = -0.06;
    mesh(new THREE.SphereGeometry(0.008, 8, 6), new THREE.MeshStandardMaterial({ color: 0xc8102e, roughness: 0.4 }), -0.18, 1.85, HZ + 0.02, SH, false);
    const ph = canvasTex(160, 200, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#9ab3c9"); gr.addColorStop(1, "#5a6a55"); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = "#e9c9a8"; [[55, 80], [105, 74]].forEach(([x, y], i) => { g.beginPath(); g.arc(x, y, 20, 0, 7); g.fill(); g.fillStyle = i ? "#4a5a4a" : "#7a5a8a"; g.fillRect(x - 24, y + 22, 48, 90); g.fillStyle = "#e9c9a8"; }); g.strokeStyle = "#fff"; g.lineWidth = 10; g.strokeRect(0, 0, w, h); });
    const p1 = mesh(new THREE.PlaneGeometry(0.13, 0.16), new THREE.MeshStandardMaterial({ map: ph, roughness: 0.5 }), -0.06, 1.6, HZ + 0.012, SH, false); p1.rotation.z = 0.05;
    mesh(rbox(0.5, 0.025, 0.16, 0.006), M.oak, -0.4, 1.38, HZ + 0.08, SH);
    const cop = new THREE.MeshStandardMaterial({ color: 0xb8733a, roughness: 0.3, metalness: 0.85 });
    const dz = mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.08, 18), cop, -0.52, 1.433, HZ + 0.08, SH); const hd2 = mesh(rbox(0.12, 0.01, 0.012, 0.004), M.walnut, -0.45, 1.46, HZ + 0.08, SH);
    [-0.38, -0.3, -0.22].forEach((x) => { mesh(new THREE.CylinderGeometry(0.02, 0.016, 0.04, 16), M.ceramic, x, 1.413, HZ + 0.08, SH); }); }
  mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.02, 8), M.black, -0.45, 2.1, HZ + 0.02).rotation.x = Math.PI / 2;
  /* the window: Munich at night (the cathedral's two towers) */
  const wnd = mesh(new THREE.PlaneGeometry(0.9, 1.2), new THREE.MeshBasicMaterial({ map: T.munich, toneMapped: false, color: new THREE.Color(0.8, 0.8, 0.9) }), -1.49, 1.55, -0.35, SH, false); wnd.rotation.y = Math.PI / 2;
  [[0, 0.62, 0.95, 0.05], [0, -0.62, 0.95, 0.05], [0.46, 0, 0.05, 1.25], [-0.46, 0, 0.05, 1.25]].forEach(([a, b, w, h]) => mesh(new THREE.BoxGeometry(0.06, h, w), M.white, -1.47, 1.55 + b, -0.35 + a, SH));
  mesh(rbox(0.7, 0.03, 0.2, 0.01), M.oak, -0.62, 1.05, HZ + 0.1);
  mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.12, 14), M.amber, -0.8, 1.125, HZ + 0.1);
  mesh(rbox(0.12, 0.08, 0.08, 0.01), new THREE.MeshStandardMaterial({ color: 0xc94a3a, roughness: 0.6 }), -0.5, 1.105, HZ + 0.1);   // a small red mug
}
const AH = makePerson({ parent: SH, x: 0.32, z: 0, ry: -0.18, stand: true, sit: 0.92, skin: EMIR_SKIN, top: pufferE, pants: jeans, shoe: boots, scarf: cloth(0x8a2a2a, "knit"), head: emirHead({ hairLen: 0.036 }) });   // v6: ready to travel (the puffer + red scarf he walks into the shop in)
const HPH = makePhone(SH, T.prof);
/* v6: his suitcase, packed for home, open on the floor in front of him: folded clothes, coffee packs, a wrapped gift, a box of chocolates */
{ const shell = new THREE.MeshStandardMaterial({ color: 0x2f4a6b, roughness: 0.8 }), X = -0.3, Zs = 0.35, B = 0.46;   // on a low bench (in frame)
  mesh(rbox(0.92, 0.05, 0.55, 0.01), M.oak, X, B - 0.025, Zs, SH); [[-0.4, -0.22], [0.4, -0.22], [-0.4, 0.22], [0.4, 0.22]].forEach(([dx, dz]) => mesh(rbox(0.04, B - 0.05, 0.04, 0.006), M.black, X + dx, (B - 0.05) / 2, Zs + dz, SH));
  mesh(rbox(0.72, 0.2, 0.48, 0.04), shell, X, B + 0.1, Zs, SH);
  const lid = mesh(rbox(0.72, 0.05, 0.48, 0.03), shell, X, B + 0.42, Zs - 0.43, SH); lid.rotation.x = -1.35;
  [[-0.2, 0.0, 0xd9c7a5, 0.2], [0.02, -0.08, 0x8a2a2a, 0.18], [0.22, 0.05, 0x6f8a63, 0.2]].forEach(([dx, dz, col, w]) => mesh(rbox(w, 0.05, 0.16, 0.02), new THREE.MeshStandardMaterial({ color: col, roughness: 0.95 }), X + dx, B + 0.215, Zs + dz, SH));
  [[-0.1, 0.12], [0.03, 0.12]].forEach(([dx, dz]) => { mesh(rbox(0.1, 0.13, 0.06, 0.01), new THREE.MeshStandardMaterial({ color: 0x6a3d22, roughness: 0.8 }), X + dx, B + 0.27, Zs + dz, SH); mesh(rbox(0.102, 0.03, 0.062, 0.004), new THREE.MeshStandardMaterial({ color: 0xc9a24a, roughness: 0.6 }), X + dx, B + 0.29, Zs + dz, SH); });
  mesh(rbox(0.16, 0.12, 0.14, 0.01), new THREE.MeshStandardMaterial({ color: 0xb3262d, roughness: 0.85 }), X + 0.2, B + 0.28, Zs + 0.1, SH);
  mesh(rbox(0.165, 0.125, 0.025, 0.004), M.gold, X + 0.2, B + 0.28, Zs + 0.1, SH); mesh(rbox(0.025, 0.125, 0.145, 0.004), M.gold, X + 0.2, B + 0.28, Zs + 0.1, SH); }
const hphL = new THREE.PointLight(0xdfe8ff, 0, 0.9, 2); SH.add(hphL);
{
  SH.add(new THREE.HemisphereLight(0xfff1e0, 0xcdb79a, 1.3));   // v2: a bright winter afternoon
  const vanity = new THREE.RectAreaLight(0xffe0bc, 5.5, 1.0, 0.25); vanity.position.set(0, 2.1, 0.9); vanity.lookAt(0, 1.55, 0); SH.add(vanity);
  const key = new THREE.SpotLight(0xffd6a8, 6, 6, 0.6, 0.8, 1.6); key.position.set(0.35, 2.4, 1.3); key.target.position.set(0, 1.5, 0); SH.add(key, key.target);
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.01; key.shadow.radius = 4;
  const wl = new THREE.RectAreaLight(0xffe9c8, 4.0, 0.9, 1.2); wl.position.set(-1.4, 1.55, -0.35); wl.lookAt(0, 1.4, 0); SH.add(wl);
}

/* =====================================================================================================================
   D — THE DINNER (x +80): New Year's Eve at his parents'. The table at the origin (long side along x); Emir on the far side facing
   +z; Mama at the right end, Tata at the left end; the window behind them (fireworks), the New Year tree in the corner.
   ===================================================================================================================== */
PARENT = SD;
const DZ = -1.35;
const FW = [];   // the fireworks (bursts of sprites outside the window)
const DFX = { flames: [] };   // v2: the dinner's candle flames, the clock hands, the TV
{
  mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshPhysicalMaterial({ map: T.floorH, roughness: 0.5, clearcoat: 0.2 }), 0, 0, 0, SD, false).rotation.x = -Math.PI / 2;
  const wm = new THREE.MeshStandardMaterial({ map: T.wallD, roughness: 0.95 });
  /* the back wall with a window opening (x −0.3 … 1.1, y 0.95 … 2.25) */
  const WA = -0.3, WB = 1.1, WC = 0.95, WD = 2.25;
  [[-3, WA, 0, 3], [WB, 3, 0, 3], [WA, WB, 0, WC], [WA, WB, WD, 3]].forEach(([x0, x1, y0, y1]) => mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, 0.12), wm, (x0 + x1) / 2, (y0 + y1) / 2, DZ - 0.06, SD, false));
  const lw = mesh(new THREE.PlaneGeometry(4, 3), wm, -2.2, 1.5, 0.3, SD, false); lw.rotation.y = Math.PI / 2;
  const rw = mesh(new THREE.PlaneGeometry(4, 3), wm, 2.2, 1.5, 0.3, SD, false); rw.rotation.y = -Math.PI / 2;
  mesh(new THREE.PlaneGeometry(4.4, 4), M.white, 0, 3, 0.3, SD, false).rotation.x = Math.PI / 2;
  /* the window: frame, glass, a sill with a plant; the town at night behind; curtains */
  const fw = 0.06; [[(WA + WB) / 2, WD, WB - WA + fw, fw], [(WA + WB) / 2, WC, WB - WA + fw, fw], [WA, (WC + WD) / 2, fw, WD - WC], [WB, (WC + WD) / 2, fw, WD - WC], [(WA + WB) / 2, (WC + WD) / 2, 0.04, WD - WC]].forEach(([x, y, w, h]) => mesh(new THREE.BoxGeometry(w, h, 0.14), M.white, x, y, DZ - 0.06, SD));
  const gl = mesh(new THREE.PlaneGeometry(WB - WA, WD - WC), M.glass, (WA + WB) / 2, (WC + WD) / 2, DZ - 0.07, SD, false); gl.renderOrder = 5;
  mesh(rbox(WB - WA + 0.2, 0.04, 0.24, 0.01), M.white, (WA + WB) / 2, WC - 0.02, DZ + 0.06);
  mesh(new THREE.PlaneGeometry(9, 5), new THREE.MeshBasicMaterial({ map: T.townNight, toneMapped: false, color: new THREE.Color(0.85, 0.85, 0.9), fog: false }), 0.4, 1.8, DZ - 4.5, SD, false);
  const cur = new THREE.MeshStandardMaterial({ color: 0x8a2f2f, roughness: 0.9, side: THREE.DoubleSide });
  [WA - 0.18, WB + 0.18].forEach((x) => { const g = new THREE.PlaneGeometry(0.4, 2.3, 16, 1), P = g.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, 0.03 * Math.sin(P.getX(i) * 40)); g.computeVertexNormals(); mesh(g, cur, x, 1.6, DZ + 0.06, SD, false); });
  mesh(new THREE.CylinderGeometry(0.012, 0.012, 2.2, 8), M.gold, (WA + WB) / 2, 2.78, DZ + 0.07).rotation.z = Math.PI / 2;
  /* a garland of small lights over the window */
  for (let i = 0; i < 24; i++) { const u = i / 23, x = lerp(WA - 0.1, WB + 0.1, u), y = 2.42 - 0.08 * Math.sin(u * Math.PI); mesh(new THREE.SphereGeometry(0.01, 8, 6), M.light, x, y, DZ + 0.05, SD, false); sprite(T.dot, [0xffd27a, 0xff8a7a, 0x9ad0ff][i % 3], 0.08, SD, x, y, DZ + 0.06); }
  /* the New Year tree (left corner): five cones, coloured lights, a star; presents under it */
  const TG = new THREE.Group(); TG.position.set(-1.55, 0, DZ + 0.45); SD.add(TG);
  const tm = new THREE.MeshStandardMaterial({ color: 0x1f4a2c, roughness: 0.8 });
  for (let k = 0; k < 5; k++) mesh(new THREE.ConeGeometry(0.55 - k * 0.09, 0.55, 24), tm, 0, 0.55 + k * 0.33, 0, TG);
  mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.3, 12), M.walnut, 0, 0.15, 0, TG);
  const r = rng(131); for (let i = 0; i < 46; i++) { const y = 0.4 + r() * 1.6, rr = (0.55 - (y - 0.4) / 1.6 * 0.5) * 0.92, a = r() * 6.28; const col = [0xffc04a, 0xff5a5a, 0x6ab0ff, 0x8aff9a][i % 4]; mesh(new THREE.SphereGeometry(0.018, 8, 6), new THREE.MeshBasicMaterial({ color: col, toneMapped: false }), Math.cos(a) * rr, y, Math.sin(a) * rr, TG, false); sprite(T.dot, col, 0.09, TG, Math.cos(a) * rr * 1.02, y, Math.sin(a) * rr * 1.02); }
  mesh(new THREE.OctahedronGeometry(0.07), M.gold, 0, 2.12, 0, TG);
  [[0.3, 0.12, 0.2, 0xb3121f], [-0.25, 0.1, 0.35, 0x2f5d8a], [0.05, 0.08, 0.45, 0xd9a74a]].forEach(([x, s, z, col]) => mesh(rbox(s * 2, s * 1.6, s * 2, 0.01), new THREE.MeshStandardMaterial({ color: col, roughness: 0.5 }), x, s * 0.8, z, TG));
  /* a sideboard (right) with a TV glow + framed photos */
  mesh(rbox(1.2, 0.7, 0.42, 0.02), M.walnut, 1.6, 0.35, DZ + 0.3);
  mesh(rbox(0.9, 0.52, 0.05, 0.01), M.black, 1.6, 1.05, DZ + 0.2);
  mesh(new THREE.PlaneGeometry(0.85, 0.47), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 0.32, 0.5), toneMapped: false }), 1.6, 1.05, DZ + 0.226, SD, false);
  /* the table: walnut, the embroidered cloth (top + four drapes), plates, glasses, the food */
  mesh(rbox(1.9, 0.05, 0.95, 0.01), M.walnut, 0.1, 0.74, -0.05);
  const clothM = new THREE.MeshStandardMaterial({ map: T.cloth, roughness: 0.95 });
  mesh(rbox(2.02, 0.01, 1.07, 0.004), clothM, 0.1, 0.77, -0.05);
  [[0.1, 0.585], [0.1, -0.585]].forEach(([x, z]) => mesh(rbox(2.02, 0.36, 0.01, 0.004), M.white, x, 0.6, z - 0.05));
  [[1.11], [-0.91]].forEach(([x]) => mesh(rbox(0.01, 0.36, 1.07, 0.004), M.white, x, 0.6, -0.05));
  const plate = (x, z) => { mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.015, 32), M.ceramic, x, 0.784, z); mesh(new THREE.CylinderGeometry(0.03, 0.025, 0.11, 18), M.glass, x + 0.16, 0.83, z - 0.08, SD, false); };
  plate(0.25, -0.33); plate(0.66, -0.05); plate(-0.42, -0.05); plate(0.3, 0.25);
  /* sarma (a pot of rolls), pita (a round tray), bread, a salad */
  mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.13, 28), new THREE.MeshStandardMaterial({ color: 0x8a3a2a, roughness: 0.5 }), -0.15, 0.84, -0.12);
  const rr2 = rng(141); for (let i = 0; i < 9; i++) { const a = rr2() * 6.28, d = rr2() * 0.09; const s = mesh(new THREE.CapsuleGeometry(0.025, 0.05, 4, 10), new THREE.MeshStandardMaterial({ color: 0x6f7a3a, roughness: 0.6 }), -0.15 + Math.cos(a) * d, 0.9 + rr2() * 0.02, -0.12 + Math.sin(a) * d); s.rotation.set(Math.PI / 2, 0, a); }
  mesh(new THREE.CylinderGeometry(0.2, 0.19, 0.03, 40), M.chrome, 0.55, 0.79, 0.05);
  mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.035, 40), new THREE.MeshStandardMaterial({ map: T.pita, roughness: 0.6 }), 0.55, 0.81, 0.05);
  const br = mesh(new THREE.CapsuleGeometry(0.06, 0.16, 6, 12), new THREE.MeshStandardMaterial({ color: 0xc8904e, roughness: 0.75 }), -0.45, 0.82, 0.18); br.rotation.z = Math.PI / 2; br.rotation.y = 0.4;
  mesh(new THREE.SphereGeometry(0.11, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M.glass, 0.05, 0.89, 0.2, SD, false);
  for (let i = 0; i < 14; i++) { const a = i * 2.4, d = 0.03 + (i % 4) * 0.018; mesh(new THREE.SphereGeometry(0.022, 8, 6), new THREE.MeshStandardMaterial({ color: i % 3 ? 0x5a9a3a : 0xc8302a, roughness: 0.6 }), 0.05 + Math.cos(a) * d, 0.84, 0.2 + Math.sin(a) * d, SD, false); }
  mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.26, 18), new THREE.MeshPhysicalMaterial({ color: 0x3a6a4a, roughness: 0.1, transmission: 0.4, thickness: 0.02 }), 0.15, 0.91, -0.25);
  /* v2 (user: "more details"): cutlery + a napkin at every plate, food on the plates, filled glasses, a juice jug, two candles (the
     flames flicker), a bowl of baklava; on the wall a clock (23:41 at the first doček, 00:00 at the second) + family photos; the TV plays
     the New Year show (DOČEK 2026 last year, 2027 this year) */
  {
    const steel = new THREE.MeshStandardMaterial({ color: 0xd9dde2, roughness: 0.22, metalness: 1 }), napkin = new THREE.MeshStandardMaterial({ color: 0xb8323a, roughness: 0.9 });
    const sarmaM = new THREE.MeshStandardMaterial({ color: 0x6f7a3a, roughness: 0.6 }), saladR = new THREE.MeshStandardMaterial({ color: 0xc8302a, roughness: 0.6 }), saladG = new THREE.MeshStandardMaterial({ color: 0x5a9a3a, roughness: 0.6 });
    const set = (x, z, ry) => { const G = new THREE.Group(); G.position.set(x, 0.785, z); G.rotation.y = ry; SD.add(G);
      mesh(rbox(0.02, 0.004, 0.17, 0.002), steel, -0.15, 0.004, 0, G); [-0.006, 0, 0.006].forEach((dx) => mesh(rbox(0.002, 0.003, 0.04, 0.001), steel, -0.15 + dx, 0.004, 0.095, G));
      mesh(rbox(0.018, 0.004, 0.19, 0.002), steel, 0.15, 0.004, 0, G); mesh(rbox(0.1, 0.006, 0.1, 0.003), napkin, -0.2, 0.002, -0.04, G).rotation.y = 0.5;
      for (let i = 0; i < 2; i++) { const sr = mesh(new THREE.CapsuleGeometry(0.02, 0.045, 4, 10), sarmaM, -0.03 + i * 0.05, 0.03, 0.01 * i, G); sr.rotation.set(Math.PI / 2, 0, 0.3 + i); }
      for (let i = 0; i < 5; i++) mesh(new THREE.SphereGeometry(0.012, 8, 6), i % 2 ? saladR : saladG, 0.05 + 0.015 * Math.cos(i * 2), 0.018, -0.035 + 0.015 * Math.sin(i * 2), G, false); };
    set(0.25, -0.33, 0); set(0.66, -0.05, -Math.PI / 2); set(-0.42, -0.05, Math.PI / 2); set(0.3, 0.25, Math.PI);
    /* juice in the glasses (a coloured column inside each), a jug */
    const juice = new THREE.MeshPhysicalMaterial({ color: 0xb8361f, roughness: 0.1, transmission: 0.3, thickness: 0.03, transparent: true, opacity: 0.9 });
    [[0.41, -0.41], [0.82, -0.13], [-0.26, -0.13], [0.46, 0.17]].forEach(([x, z]) => mesh(new THREE.CylinderGeometry(0.026, 0.022, 0.07, 16), juice, x, 0.815, z, SD, false));
    mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.2, 24), M.glass, -0.62, 0.88, -0.3, SD, false); mesh(new THREE.CylinderGeometry(0.056, 0.066, 0.15, 24), juice, -0.62, 0.86, -0.3, SD, false);
    /* baklava on a small tray */
    mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.015, 6), M.chrome, -0.68, 0.79, 0.22);
    const bak = new THREE.MeshStandardMaterial({ color: 0xc58a3c, roughness: 0.45 }); for (let i = 0; i < 7; i++) { const a = i * 0.9; const b = mesh(new THREE.ConeGeometry(0.035, 0.03, 4), bak, -0.68 + Math.cos(a) * (i ? 0.07 : 0), 0.81, 0.22 + Math.sin(a) * (i ? 0.07 : 0)); b.rotation.set(Math.PI / 2, 0, a); b.scale.set(1, 1, 0.5); }
    /* two candles with flames */
    const wax = new THREE.MeshStandardMaterial({ color: 0xf4ecd8, roughness: 0.6 });
    [[-0.1, 0.12], [0.82, 0.26]].forEach(([x, z], i) => { mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.02, 20), M.gold, x, 0.79, z); mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.2, 14), wax, x, 0.89, z);
      const fl = sprite(T.dot, 0xffb347, 0.05, SD, x, 1.0, z); const gl = sprite(T.dot, 0xff9a3c, 0.35, SD, x, 1.0, z); gl.material.opacity = 0.25; DFX.flames.push({ fl, gl, ph: i * 2.1 }); });
    /* the wall clock (left of the window) */
    const CG = new THREE.Group(); CG.position.set(-0.95, 1.95, DZ + 0.01); SD.add(CG);
    mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.035, 40), M.walnut, 0, 0, 0.018, CG).rotation.x = Math.PI / 2;
    const face = mesh(new THREE.CircleGeometry(0.15, 40), new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#f6f1e6"; g.fillRect(0, 0, w, h); g.fillStyle = "#222"; g.font = "700 28px Inter, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; for (let k = 1; k <= 12; k++) { const a = k / 12 * Math.PI * 2; g.fillText(String(k), w / 2 + Math.sin(a) * 96, h / 2 - Math.cos(a) * 96); } }), roughness: 0.5 }), 0, 0, 0.037, CG, false);
    DFX.hourH = mesh(rbox(0.012, 0.08, 0.004, 0.002), M.black, 0, 0, 0.042, CG, false); DFX.minH = mesh(rbox(0.008, 0.12, 0.004, 0.002), M.black, 0, 0, 0.045, CG, false);
    DFX.hourH.geometry.translate(0, 0.035, 0); DFX.minH.geometry.translate(0, 0.055, 0);
    /* family photos on the wall (right of the window) */
    [[1.45, 1.95, 0.24, 0.3, "#8a6f5a"], [1.8, 2.05, 0.2, 0.26, "#55606b"], [1.6, 1.62, 0.3, 0.22, "#a39a8a"]].forEach(([x, y, w, h, c0], i) => { mesh(rbox(w, h, 0.025, 0.004), M.gold, x, y, DZ + 0.015);
      mesh(new THREE.PlaneGeometry(w - 0.04, h - 0.04), new THREE.MeshStandardMaterial({ map: canvasTex(128, 160, (g, W2, H2) => { const gr = g.createLinearGradient(0, 0, 0, H2); gr.addColorStop(0, c0); gr.addColorStop(1, "#2a2622"); g.fillStyle = gr; g.fillRect(0, 0, W2, H2); g.fillStyle = "rgba(240,220,200,.85)"; for (let k = 0; k < 1 + (i % 3); k++) { g.beginPath(); g.arc(40 + k * 32, 70, 15, 0, 7); g.fill(); g.fillRect(28 + k * 32, 88, 24, 60); } }), roughness: 0.4 }), x, y, DZ + 0.029, SD, false); });
    /* the TV show */
    const tvDraw = (yr) => (g, w, h) => { const gr = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.7); gr.addColorStop(0, "#3b2a7a"); gr.addColorStop(1, "#0d0b26"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      const r = rng(yr); for (let i = 0; i < 90; i++) { g.fillStyle = ["rgba(255,210,120,.9)", "rgba(255,120,160,.8)", "rgba(150,200,255,.8)"][i % 3]; g.beginPath(); g.arc(r() * w, r() * h, 1 + r() * 3, 0, 7); g.fill(); }
      g.fillStyle = "#ffe7a8"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "800 46px 'Plus Jakarta Sans', sans-serif"; g.fillText("DOČEK", w / 2, h * 0.36); g.font = "800 120px 'Plus Jakarta Sans', sans-serif"; g.fillText(String(yr), w / 2, h * 0.66); };
    DFX.tv = [canvasTex(512, 288, tvDraw(2026), { redraw: true }), canvasTex(512, 288, tvDraw(2027), { redraw: true })];
    DFX.tvM = new THREE.MeshBasicMaterial({ map: DFX.tv[0], toneMapped: false, color: new THREE.Color(0.9, 0.9, 0.9) });
    mesh(new THREE.PlaneGeometry(0.85, 0.47), DFX.tvM, 1.6, 1.05, DZ + 0.23, SD, false);
  }
  /* the chairs behind Emir, Mama, Tata */
  const chair = (x, z, ry) => { const G = new THREE.Group(); G.position.set(x, 0, z); G.rotation.y = ry; SD.add(G); mesh(rbox(0.44, 0.05, 0.42, 0.01), M.walnut, 0, 0.46, 0, G); mesh(rbox(0.44, 0.5, 0.04, 0.01), M.walnut, 0, 0.75, -0.2, G); [[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]].forEach(([a, b]) => mesh(rbox(0.035, 0.46, 0.035, 0.005), M.walnut, a, 0.23, b, G)); };
  chair(0.25, -0.62, 0); chair(0.96, -0.05, -Math.PI / 2); chair(-0.72, -0.05, Math.PI / 2);
  /* the fireworks: bursts of coloured sprites far outside the window (positions + opacity per frame) */
  const fr = rng(151);
  for (let b = 0; b < 9; b++) { const cx = -1.2 + fr() * 3.4, cy = 2.0 + fr() * 1.5, col = [0xffc04a, 0xff5a7a, 0x6ab0ff, 0xb2ff8a, 0xffffff][b % 5], parts = [];
    for (let k = 0; k < 26; k++) { const a = k / 26 * Math.PI * 2, s = sprite(T.dot, col, 0.12, SD, cx, cy, DZ - 3.2); s.material.opacity = 0; parts.push({ s, a, v: 0.55 + fr() * 0.3 }); }
    FW.push({ cx, cy, t0: b * 0.62 + fr() * 0.3, parts }); }
}
/* the people at the table */
const momHairM = hairMat(0x5d4a3c);
const MAMA = makePerson({ parent: SD, x: 0.86, z: -0.05, ry: -Math.PI / 2 + 0.3, sit: 0.47, fem: true, scale: 0.95, skin: 0xe2b594, top: cloth(0x7a5a8a, "knit"), blouse: cloth(0xf2eee6, "weave"), necklace: true, earrings: true,
  headscarf: MP.scarfMat("#6b2236", "#e8c36a"), head: { beard: false, buzz: 0x5d4a3c, jaw: 0.88, mouthMat: new THREE.MeshStandardMaterial({ color: 0x9a4a4f, roughness: 0.45 }), brow: brow(0x4a3a30), lashes: lashM } });   // v4: no glasses (the temples stuck out over the headscarf)
const TATA = makePerson({ parent: SD, x: -0.62, z: -0.05, ry: Math.PI / 2 - 0.3, sit: 0.47, skin: 0xd09a7a, top: cloth(0x4a5a4a, "knit"), collar: true, collarMat: cloth(0xdfe6ee), head: { beard: false, buzz: 0x9a948c, bald: true, jaw: 1.02, mous: MP.greyMous, brow: brow(0x8a847c) } });
const ED1 = makePerson({ parent: SD, x: 0.25, z: -0.55, ry: 0, sit: 0.47, skin: EMIR_SKIN, top: cloth(0x6a2a32, "knit"), pants: jeans, head: emirHead({ hairLen: 0.058, messy: 1.25, beard: true }) });
const ED2 = makePerson({ parent: SD, x: 0.25, z: -0.55, ry: 0, sit: 0.47, skin: EMIR_SKIN, top: cloth(0x2c3a52, "knit"), collar: true, collarMat: cloth(0xf2eee6), pants: jeans, head: emirHead({ hairLen: 0.011, messy: 0.3 }) });
{
  SD.add(new THREE.HemisphereLight(0xffe6c8, 0x3a2a1e, 0.55));
  const lamp = new THREE.RectAreaLight(0xffdcae, 6, 1.0, 0.6); lamp.position.set(0.15, 2.4, -0.05); lamp.lookAt(0.15, 0, -0.05); SD.add(lamp);
  mesh(new THREE.CylinderGeometry(0.28, 0.36, 0.22, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xf2e6cf, roughness: 0.8, side: THREE.DoubleSide, emissive: new THREE.Color(0.5, 0.4, 0.25) }), 0.15, 2.55, -0.05);
  const key = new THREE.SpotLight(0xffe2bc, 7, 7, 0.7, 0.7, 1.4); key.position.set(0.6, 2.6, 1.8); key.target.position.set(0.3, 1.0, -0.4); SD.add(key, key.target);
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; key.shadow.radius = 5;
  const tree = new THREE.PointLight(0xffb070, 1.2, 3, 2); tree.position.set(-1.4, 1.2, DZ + 0.8); SD.add(tree);
  const tv = new THREE.RectAreaLight(0x8aa0ff, 1.2, 0.85, 0.47); tv.position.set(1.6, 1.05, DZ + 0.25); tv.lookAt(1.6, 1.0, 1); SD.add(tv);
}

/* ================= post ================= */
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W * PR, H * PR, { samples: 4, type: THREE.HalfFloatType }));
composer.setPixelRatio(PR); composer.setSize(W, H);
composer.addPass(new RenderPass(scene, camera));
const bokeh = new BokehPass(scene, camera, { focus: 2.0, aperture: 0.003, maxblur: 0.012 });
composer.addPass(bokeh);
const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.03, 0.3, 0.98);
composer.addPass(bloom);
composer.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uVig: { value: 0.12 }, uGrain: { value: 0.02 }, uWarm: { value: 0 }, uCold: { value: 0 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uVig, uGrain, uWarm, uCold; varying vec2 vUv;
    void main(){ vec3 col = texture2D(tDiffuse, vUv).rgb; vec2 d = vUv - 0.5;
      
      float l = dot(col, vec3(0.299, 0.587, 0.114)); col = mix(vec3(l), col, 1.06); col = clamp(col, 0.0, 1.0);
      col = col * 0.9 + 0.035;   /* v3 matte: lifted blacks, no pure white */
      col += (1.0 - l) * vec3(-0.004, 0.002, 0.012) + l * vec3(0.02, 0.008, -0.012);
      col += uWarm * vec3(0.03, 0.012, -0.02) + uCold * vec3(-0.015, 0.0, 0.025);
      float v = smoothstep(0.95, 0.25, length(d * vec2(1.0, 0.7))); col *= mix(1.0 - uVig, 1.0, v);
      float n = fract(sin(dot(vUv * vec2(1080.0, 1920.0) + uTime * 91.7, vec2(12.9898, 78.233))) * 43758.5453); col += (n - 0.5) * uGrain;
      gl_FragColor = vec4(col, 1.0); }`,
});
composer.addPass(grade);

/* ================= which set, which stage, which shot ================= */
const OFF = { S: 0, H: 40, D: 80 };
const SHT = Object.fromEntries(Object.entries(Z.shots3d).map(([k, s]) => [k, { set: s[4] || "S", pos: v3(...s[0]).add(v3(OFF[s[4] || "S"], 0, 0)), tgt: v3(...s[1]).add(v3(OFF[s[4] || "S"], 0, 0)), fov: s[2], ap: s[3] }]));
const mixS = (A, B, k) => ({ set: A.set, pos: A.pos.clone().lerp(B.pos, k), tgt: A.tgt.clone().lerp(B.tgt, k), fov: lerp(A.fov, B.fov, k), ap: lerp(A.ap, B.ap, k) });
const orbitS = (S, a, dy = 0) => { const p = S.pos.clone().sub(S.tgt), cs = Math.cos(a), sn = Math.sin(a); return Object.assign({}, S, { pos: v3(p.x * cs + p.z * sn, p.y + dy, -p.x * sn + p.z * cs).add(S.tgt), tgt: S.tgt.clone() }); };
const bezS = (A, B, ctrl, k) => { const a = (1 - k) * (1 - k), b = 2 * k * (1 - k), cc = k * k, kt = 1 - (1 - k) * (1 - k);
  return { set: A.set, pos: A.pos.clone().multiplyScalar(a).add(ctrl.clone().multiplyScalar(b)).add(B.pos.clone().multiplyScalar(cc)), tgt: A.tgt.clone().lerp(B.tgt, kt), fov: lerp(A.fov, B.fov, k), ap: lerp(A.ap, B.ap, k) }; };
const mk = (pos, tgt, fov, ap, set = "S") => ({ set, pos, tgt, fov, ap });

const NQ = !!Z.noQueueThisYear;   // dijaspora-leo: this year nobody queues (everyone has his own time)
/* dijaspora-leo: hook → last year's queue + the lock (frozen under the turn card) → Munich (the booking) → the shop (Leo cutting,
   soft behind his lock screen) → this year's empty street → the chair → the street at midnight under the CTA */
/* v2 (user: no reused part-1 shots, brighter): IN1 = inside the shop, Leo cutting, the queue's faces at the glass (the hook + under
   the inbox) → E1lapse = the crane down the red facade onto the door: the plaque flips to ZATVORENO (frontal) → H (the app) → S2
   (Leo cutting, under the pushes) → E2 = inside, looking out: the empty street, Emir walks up, Leo opens → S2 = Leo's face close
   while he finishes → E3 = the sunny street from high, empty, under the CTA */
function stageAt(t) {
  if (t < c.lockShot) return "IN1";
  if (t < c.munich) return "E1lapse";
  if (t < c.push0) return "H";
  if (t < c.ext2) return "S2";
  if (t < c.chairIn) return "E2";
  if (t < c.night) return "S2";
  return "E3";
}
const setOf = (st) => (st === "D1" || st === "D2" ? "D" : st === "H" ? "H" : "S");

/* ---------- the queue: who stands where (last year: the men ahead go in one by one through the time-lapse) ---------- */
const EMIR_SLOT = 4;
const shiftAt = (t) => (t < c.lapse0 ? 0 : Math.min(4, Math.floor(4.999 * clamp((t - c.lapse0) / (c.lapse1 - c.lapse0 - 0.25)))));
const slotX = (k) => 0.3 - 0.6 * k;
/* this year: a fresh queue (the same men, shuffled), nobody leaves (Emir passes them) */
const Q2ORDER = [2, 5, 0, 7, 3, 9, 1, 10, 6, 11, 4, 8];
const duskAt = (t, st) => 0;   // v2: daylight all the way (the user: "too dark")

/* Emir's position on the street this year: walking from the far end along the pavement (outside the queue) to the door */
const walkPath = (t) => {
  const t0 = c.ext2, t1 = c.shout + 1.8, t2 = c.doorOpen + 0.3, t3 = c.enter + 0.55;
  if (NQ) {   // v4: along the pavement → a turn + a step to the door → he pushes it open (left hand) → walks in
    const SL = 1.15, X0 = -1.7, tB = c.doorOpen - 0.55, tIn0 = c.doorOpen + 0.3, tIn1 = c.enter + 0.55;
    if (t < tB) { const k = clamp((t - t0) / (tB - t0)), x = lerp(X0, 0.2, k); return { x, z: -3.62, ry: Math.PI / 2, walk: Math.min(1, 3 * (t - t0 + 0.34)), ph: (x - X0) / SL }; }
    const b1 = 1.9 / SL;
    if (t < tIn0) { const k = smooth(tB, c.doorOpen, t); return { x: lerp(0.2, 0.98, k), z: lerp(-3.62, -2.78, k), ry: lerp(Math.PI / 2, 0.0, k), walk: 1 - smooth(c.doorOpen - 0.2, c.doorOpen + 0.05, t), ph: b1 + 1.14 * k / SL }; }
    const k = smooth(tIn0, tIn1, t); return { x: lerp(0.98, 0.95, k), z: lerp(-2.78, -1.95, k), ry: 0.0, walk: Math.min(1, 2.5 * Math.sin(Math.PI * k)), ph: b1 + (1.14 + 0.83 * k) / SL };
  }
  const X0 = NQ ? -1.7 : -5.6, SL = 1.2;   // v3: a short walk; the leg cycle follows the distance walked (stride SL m), no skating
  if (t < t1) { const k = clamp((t - t0) / (t1 - t0)), x = lerp(X0, 0.0, k); return { x, z: -3.62, ry: Math.PI / 2, walk: Math.min(1, 3 * (t - t0 + 0.34)), ph: (x - X0) / SL }; }
  const b1 = -X0 / SL;
  if (t < t2) { const k = smooth(t1, t2, t); return { x: lerp(0.0, 0.92, k), z: lerp(-3.62, -3.02, k), ry: lerp(Math.PI / 2, 0.05, smooth(t1, t1 + 0.6, t)), walk: 1 - smooth(t2 - 0.35, t2, t), ph: b1 + 1.1 * k / SL }; }
  const k = smooth(c.enter - 0.1, t3, t); return { x: 0.92 + 0.03 * k, z: lerp(-3.02, -2.25, k), ry: 0.05, walk: Math.min(1, 2.5 * Math.sin(Math.PI * k)), ph: b1 + (1.1 + 0.77 * k) / SL };
};

function shot(t) {
  const st = stageAt(t);
  if (st === "E1hook") {
    /* v3: the dolly along the car rears (it keeps rolling into the crane), then up over the roofs + the turn to the queue + the shop */
    const D = mixS(SHT.hook0, SHT.hookD, t / Math.max(0.5, c.reveal));
    const kR = ease3(smooth(c.reveal, c.wait + 0.1, t));
    return kR > 0 ? bezS(D, SHT.hook1, v3(-15.6, 2.7, -10.6), kR) : D;
  }
  if (st === "IN1") {
    /* v2: inside, low from the left wall: Leo cutting in the middle, the window + the glass door packed with faces, the queue
       outside in the sun; a slow dolly in */
    const k = ease3(smooth(-0.6, c.dmIn + 0.3, t));   // v5: a stronger push-in on Leo (with a small arc), the door + the faces behind him
    const W = mk(v3(lerp(0.42, 0.5, k), lerp(1.52, 1.62, k), lerp(1.0, 0.25, k)), v3(lerp(0.55, 0.62, k), lerp(1.6, 1.72, k), -2.2), lerp(50, 46, k), 0.0012);
    /* v7: the film opens ON the phone (held out to us, buzzing), then pulls back on "dijaspora": Leo + the crowd at his door */
    const kc = ease3(smooth(c.pull0, c.pull1, t));
    if (kc >= 1) return W;
    /* v8 (user: "don't make him turn the phone, keep it always facing him"): over his right shoulder onto the screen in his hand,
       then on "dijaspora" the camera cranes up over his head and down to the front (the phone never turns) */
    const ph = v3(...KM.L(-0.03, KM.o.sit + 0.46, 0.32)); ph.y += 0.04;
    const C = mk(v3(...KM.L(0.34, KM.o.sit + 1.0, -0.14)), ph.clone().add(v3(0.01, 0, 0)), 24, 0.0006);
    const S = bezS(C, W, v3(...KM.L(0.2, KM.o.sit + 1.9, 0.4)), kc);   // up over his head, then down to the front
    S.tgt = C.tgt.clone().lerp(W.tgt, ease3(smooth(0.35, 1, kc)));      // the eye stays on him + the phone until it is in front of him
    return S;
  }
  if (st === "E1lapse" && NQ) {
    /* v2: the crane: high over the queue's heads onto the red facade + the gold sign, then down + in, square onto the glass door:
       the plaque flips to ZATVORENO + the key turns on "zaključanih" */
    const A = mk(v3(-0.7, 5.2, -9.4), v3(-0.4, 1.8, -2.4), 42, 0.0003);
    const B = mk(v3(1.04, 1.3, -5.85), v3(0.92, 1.34, -2.4), 42, 0.0008);   // v7: back a step: Emir (+ his suitcase) in the foreground, his back to us
    const k = ease3(smooth(c.dmOut + 0.2, c.lock - 0.4, t));
    return bezS(mixS(A, mk(v3(-0.5, 4.6, -8.8), v3(-0.2, 1.8, -2.4), 42, 0.0003), smooth(c.lockShot, c.dmOut + 0.2, t)), B, v3(0.5, 2.6, -6.6), k);
  }
  if (st === "E1lapse") {
    /* framed on Emir (from ahead of him in the line, a three-quarter on his face; the queue behind him); the camera holds still on him
       while the world jumps (the time-lapse); at the door: over his right shoulder onto the glass door, Kemal, the plaque */
    const hp = E1.HP.localToWorld(v3(0, 0.1, 0.02));
    const Qs = mk(hp.clone().add(v3(1.25, 0.06, -1.05)), hp.clone().add(v3(-0.25, -0.06, 0)), 32, 0.0016);
    const k0 = ease3(smooth(c.wait, c.wait + 1.0, t));
    let S = mixS(SHT.hook1, Qs, k0);
    const dk = ease3(smooth(c.atDoor - 0.1, c.atDoor + 0.6, t));
    if (dk > 0) { const Dv = mk(v3(1.55, 1.68, -3.85), v3(0.9, 1.58, -2.45), 34, 0.0012); S = mixS(S, Dv, dk); }
    const pull = smooth(c.lock + 0.25, c.dinner1, t); if (pull > 0) S = mixS(S, mk(v3(1.6, 1.8, -3.82), v3(0.95, 1.45, -2.6), 36, 0.0012), pull * 0.6);
    return S;
  }
  if (st === "D1") {
    let S = orbitS(SHT.din, 0.02 * Math.sin(t * 0.6));
    S = mixS(S, SHT.mama, ease3(smooth(c.momLook - 0.2, c.momLook + 0.5, t)) * (1 - ease3(smooth(LINES.v05.end - 0.2, LINES.v05.end + 0.5, t))));
    S = mixS(S, SHT.dinIn, 0.5 * smooth(LINES.v05.end, c.munich, t));
    return mixS(S, SHT.snap, ease3(smooth(c.pose1, c.snap1 - 0.12, t)));   // v3: we are the camera: the family photo
  }
  if (st === "H" && NQ) { const k = ease3(smooth(c.munich - 0.2, c.push0, t));   // v6: wide on his corner of Munich (calendar, ticket home, Mama + Tata, the suitcase), a slow push
    return mk(v3(40 + lerp(0.14, 0.2, k), lerp(1.36, 1.42, k), lerp(2.45, 2.0, k)), v3(40 + lerp(0.06, 0.12, k), lerp(1.12, 1.2, k), -1.0), 44, 0.0005, "H"); }
  if (st === "H") {
    const W0 = orbitS(mixS(SHT.mirror, SHT.mirrorIn, smooth(c.munich, c.flowIn + 0.3, t)), 0.04 * Math.sin(t * 0.5));
    const k = ease3(clamp((t - c.flowIn) / (c.pov - c.flowIn)));
    if (k <= 0) return W0;
    const eye = v3(...AH.L(0.0, 1.69, 0.12)), tgt = HPH.localToWorld(v3(0.0, 0, 0.004));
    return bezS(W0, { set: "H", pos: eye, tgt, fov: 24, ap: 0.0012 }, v3(40 + 0.25, 1.95, 0.55), k);
  }
  if (st === "E2" && NQ) {
    /* v2: from inside the shop, looking out through the window + the door: the sunny, empty pavement; Emir walks up; Leo opens */
    const k = smooth(c.ext2, c.chairIn, t);
    return mk(v3(0.9, lerp(1.54, 1.5, k), lerp(0.4, -0.15, k)), v3(0.88, 1.35, -3.8), 46, 0.0008);
  }
  if (st === "E2" && NQ) {
    /* dijaspora-leo: the empty pavement: from beside the door, looking down the street; Emir walks straight at us (the camera eases
       back as he comes), then onto the door: Leo opens */
    const kk = smooth(c.ext2, c.doorOpen, t);
    const A = mk(v3(lerp(1.75, 2.1, kk), 1.65, -3.78), v3(-2.5, 1.3, lerp(-3.3, -3.15, kk)), 40, 0.0012);   // on the street side, level with the door shot: the move onto the door is a pan, not a slide through the facade
    const S = mixS(A, SHT.izvoli, ease3(smooth(c.doorOpen - 0.2, c.doorOpen + 0.25, t)));
    return mixS(S, mk(v3(1.15, 1.68, -3.95), v3(0.95, 1.42, -1.5), 34, 0.0012), smooth(c.enter - 0.2, c.chairIn, t) * 0.7);
  }
  if (st === "E2") {
    /* the tracking shot from the street side (he walks, the queue on his left), then onto the door: Kemal opens */
    const p = walkPath(Math.min(t, c.shout + 1.8)), ex = p.x;
    const TR = mk(v3(ex + 1.95, 1.62, -3.78), v3(ex - 0.05, 1.5, -3.2), 36, 0.0014);
    const k = ease3(smooth(c.doorOpen - 0.9, c.doorOpen + 0.2, t));
    let S = mixS(TR, SHT.izvoli, k);
    S = mixS(S, mk(v3(1.15, 1.68, -3.95), v3(0.95, 1.42, -1.5), 34, 0.0012), smooth(c.enter - 0.2, c.chairIn, t) * 0.7);
    return S;
  }
  if (st === "S2" && NQ) {
    if (t < c.ext2) return mk(v3(-1.45, 1.3, 0.6), v3(0.45, 1.32, -2.3), 40, 0.0009);   // under the pushes: the hook's angle, nobody at the glass
    /* v2: Leo's face, close, over the client's head: he finishes, steps back, grins */
    const k = ease3(smooth(c.chairIn - 0.3, c.filmEnd, t));   // v6: the mirror two-shot, frontal: the client in the chair, Leo right behind him
    const F = mk(v3(lerp(0.12, 0.06, k), lerp(1.4, 1.44, k), lerp(1.0, 0.86, k)), v3(0.05, 1.3, -0.4), 47, 0.001);
    /* v7: it opens from the clipper's side (the clipper at the side of the head, readable), then arcs round to the frontal two-shot
       as the cut is done */
    const a = ease3(smooth(c.cutDone - 0.15, c.cutDone + 0.65, t));
    if (a >= 1) return F;
    const A = mk(v3(-0.55, 1.38, 0.75), v3(0.0, 1.32, -0.4), 44, 0.001);
    return bezS(A, F, v3(-0.3, 1.4, 1.05), a);
  }
  if (st === "S2") {
    let S = orbitS(SHT.two, 0.025 * Math.sin(t * 0.6));
    S = mixS(S, SHT.twoIn, 0.6 * ease3(smooth(c.cutDone + 0.1, c.dinner2, t)));
    return S;
  }
  if (st === "D2") return mixS(mixS(orbitS(SHT.din, -0.03 + 0.02 * Math.sin(t * 0.6)), SHT.dinIn, 0.55 * ease3(smooth(c.dinner2 + 0.4, c.pinch - 0.2, t))), SHT.snap, ease3(smooth(c.snap2 - 0.75, c.snap2 - 0.12, t)));
  /* E3: the street again, the hook's end framing → back down to the plate (frame 0: the loop) */
  { const k = ease3(clamp((t - c.night) / (DUR - c.night)));
    if (NQ) return mk(v3(lerp(-0.2, 0.1, k), lerp(4.6, 4.2, k), -8.2), v3(0.3, 1.9, -2.4), 42, 0.0004);   // v2: the sunny street from high, empty
    return mixS(SHT.night0, SHT.night1, k); }
}

/* ================= poses ================= */
const IDLE = (t, ph) => ({ lean: 0.012 * Math.sin(t * 1.3 + ph), lid: blink(t, 3.3 + ph * 0.3, ph) });
const mixA = (A, B, k) => { const o = {}; for (const key of ["wr", "pole", "fwd", "up"]) o[key] = A[key].map((v, i) => lerp(v, B[key][i], k)); o.curl = lerp(A.curl, B.curl, k); o.grip = lerp(A.grip ?? 0, B.grip ?? 0, k); return o; };
const toW = (P, w) => ({ wr: P.L(...w.wr), pole: P.L(...w.pole), fwd: P.D(...w.fwd), up: P.D(...w.up), curl: w.curl, grip: w.grip });
const HANG = (P, s, sw = 0) => { const sy = (P.o.sit + 0.08 + 0.45); return { wr: [s * 0.21, sy - 0.5, 0.05 + sw], pole: [s * 0.6, sy - 0.2, -0.4], fwd: [s * 0.05, -1, 0.1 + sw], up: [s * 0.95, 0, 0.3], curl: 0.35 }; };
/* hands in the jacket pockets (cold): the wrist at the hip, tucked in */
const POCKET = (P, s) => { const sy = (P.o.sit + 0.08 + 0.45); return { wr: [s * 0.19, sy - 0.42, 0.1], pole: [s * 0.7, sy - 0.25, -0.3], fwd: [-s * 0.2, -0.85, 0.4], up: [s * 0.9, 0, 0.3], curl: 0.8 }; };
/* arms crossed / hugging himself against the cold */
const HUG = (P, s) => { const sy = (P.o.sit + 0.08 + 0.45); return { wr: [-s * 0.1, sy - 0.17, 0.2], pole: [s * 0.55, sy - 0.35, 0.1], fwd: [-s * 1, 0.1, 0.1], up: [0, 1, 0.2], curl: 0.6 }; };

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
function attachTool(Tl, hand, pos, rot) { hand.IN.updateMatrixWorld(true); const m = new THREE.Matrix4().compose(v3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), v3(1, 1, 1)); m.premultiply(hand.IN.matrixWorld); m.premultiply(SS.matrixWorld.clone().invert()); m.decompose(Tl.position, Tl.quaternion, Tl.scale); }
/* a breath puff in front of a face (cold air): every ~3 s, grows + fades */
function breathe(P, t, ph, on = 1) {
  const per = 2.8 + (ph % 1) * 1.2, u = ((t + ph * 3.1) % per) / per, k = u < 0.45 ? u / 0.45 : 0;
  const m = P.HP.localToWorld(v3(0, 0.05, 0.2 + 0.16 * k));
  P.puff.position.copy(SS.worldToLocal(m)); P.puff.scale.setScalar(0.07 + 0.14 * k); P.puff.material.opacity = on * 0.1 * Math.sin(Math.PI * k) * (k > 0 ? 1 : 0);
}

/* ---------- the queue + Emir (last year) ---------- */
function poseQueue(t, st) {
  const lastYear = st === "E1hook" || st === "E1lapse" || st === "IN1";
  const sh = lastYear && !NQ ? shiftAt(t) : 0;   // v2: the whole queue stays (nobody gets in)
  if (NQ && !lastYear) { Q.forEach((P) => { P.G.visible = false; P.puff.visible = false; }); return; }
  Q.forEach((P, i) => {
    const order = lastYear ? (i < EMIR_SLOT ? i : i + 1) : Q2ORDER.indexOf(i);
    let k = order - sh;
    const vis = lastYear ? k >= 0 && k <= 11 : true;
    P.G.visible = vis; P.puff.visible = vis;
    if (!vis) return;
    const jit = Math.sin(i * 12.9) * 0.08, jz = Math.cos(i * 7.3) * 0.07;
    P.G.position.set(slotX(k) + jit, 0, QZ + jz);
    if (NQ && st === "E1lapse" && P.G.position.x > -0.9) { P.G.visible = false; P.puff.visible = false; return; }   // v7: Emir alone at the locked door
    const I = IDLE(t, i * 0.77), look = Math.sin(t * 0.3 + i * 2.1);
    /* who looks where: most to the door (+x), some talk to the man behind, some at their phone */
    let ry = Math.PI / 2 + 0.25 * Math.sin(i * 3.7), yaw = 0.15 * look, pitch = 0.04, smile = 0.1 + 0.15 * (i % 3 === 0), mouth = 0;
    if (i % 4 === 1) { ry = Math.PI / 2 - 0.7; yaw = -0.3; mouth = 0.08 * Math.abs(Math.sin(t * 9 + i)); }
    /* this year: everyone turns to watch Emir walk past; the shouter (Q[5], second in line) turns + points + shouts */
    let shout = 0, watch = 0;
    if (st === "E2") {
      const ex = walkPath(t).x; watch = smooth(c.ext2 + 0.5, c.ext2 + 1.2, t);
      const dx = ex - P.G.position.x; let ryT = Math.atan2(dx, -0.54); while (ryT - ry > Math.PI) ryT -= 2 * Math.PI; while (ryT - ry < -Math.PI) ryT += 2 * Math.PI;
      ry = lerp(ry, ryT, watch * 0.65); yaw = lerp(yaw, 0, watch);
      if (i === 5) { shout = smooth(c.shout - 0.1, c.shout + 0.3, t); mouth = 0; }
      const awe = smooth(c.doorOpen, c.doorOpen + 0.5, t); smile = lerp(smile, 0, awe); mouth = Math.max(mouth, 0.25 * awe * (i % 2));
    }
    if (st === "E3") { ry = lerp(ry, Math.PI + 0.35 * Math.sin(i * 2.3), 0.55); pitch = -0.38 - 0.06 * Math.sin(i * 1.9); yaw = 0.12 * Math.sin(i * 4.1); smile = i % 3 === 1 ? 0.4 : 0.05; mouth = i % 4 === 2 ? 0.35 : 0; }
    P.setSnow && P.setSnow(st === "E3" ? 0.9 : 0);
    P.G.rotation.y = ry;
    P.pose({ lean: I.lean - 0.03, yaw, pitch: pitch + 0.1 * shout, tilt: 0.03 * Math.sin(i), lid: I.lid, brow: 0.05 + 0.5 * shout, smile, mouth, ex: 0, ey: 0 });
    P.walk && P.walk(0, 0);
    /* stamping feet against the cold (a small step now and then) */
    if (P.legJ) { const st2 = Math.max(0, Math.sin(t * 2.2 + i * 1.7)) ** 8; P.legJ[i % 2].HJ.rotation.x = -0.12 * st2; P.legJ[i % 2].KJ.rotation.x = 0.25 * st2; }
    if (i === 7 && st !== "E3") { P.handsToMouth(0.75 + 0.25 * Math.sin(t * 1.3)); }   // v2: blowing warm air into his hands
    else if (i % 3 === 2) { gripPhone(P, Q_PH[i % Q_PH.length], v3(...P.L(-0.05, P.o.sit + 0.32, 0.3)), v3(...P.L(0, P.o.sit + 0.68, 0.12)), 0, P.L(-0.55, P.o.sit, -0.2)); P.armTo(1, P.pocketPose(1)); Q_PH[i % Q_PH.length].visible = true; }
    else if (shout > 0.01) { P.arm(0, mixA(POCKET(P, -1), { wr: [-0.2, P.o.sit + 0.42, 0.42], pole: [-0.5, P.o.sit + 0.2, 0.0], fwd: [0.6, 0.3, 0.8], up: [0, 1, 0], curl: 0.6 }, shout)); P.armTo(1, P.pocketPose(1)); }
    else if (i % 3 === 0) { P.crossArms(); }
    else { P.armTo(0, P.pocketPose(0)); P.armTo(1, P.pocketPose(1)); }   // v2: the new kit's pocket + crossed-arm poses (fit the sculpted jackets)
    breathe(P, t, i * 0.37, 1);
  });
}
const Q_PH = [makePhone(SS, T.prof), makePhone(SS, T.prof), makePhone(SS, T.prof), makePhone(SS, T.prof)];

function poseEmir1(t) {
  const P = E1, I = IDLE(t, 0.4), sh = shiftAt(t), dusk = smooth(c.lapse0, c.lapse1, t);
  const door = smooth(c.atDoor - 0.15, c.atDoor + 0.45, t);
  const x = lerp(slotX(EMIR_SLOT - sh), 0.95, door), z = lerp(QZ, -2.98, door);
  P.G.position.set(x, 0, z); P.G.rotation.y = lerp(Math.PI / 2, 0.02, door);
  const shock = smooth(c.lock + 0.05, c.lock + 0.35, t), slump = smooth(c.lock + 0.5, c.lock + 1.1, t);
  P.pose({ lean: I.lean + 0.06 * dusk * (1 - door) + 0.12 * slump, yaw: 0.08 * Math.sin(t * 0.7) * (1 - door), tilt: 0.05 * dusk * (1 - door), pitch: lerp(0.02, 0.1, dusk) * (1 - door) - 0.08 * shock + 0.35 * slump,
    lid: I.lid * lerp(1, 0.8, dusk) * lerp(1, 1.2, shock * (1 - slump)), brow: lerp(-0.1, -0.5, dusk) + 0.9 * shock - 0.6 * slump, mouth: 0.4 * shock * (1 - slump), smile: 0, ex: 0, ey: 0.2 * door });
  P.setSnow(Math.min(0.45, clamp(dusk * 1.05)), 0);   // v4: snow on the shoulders, none on the hair (it read as a white crown)
  /* v4: the kit's crossed arms (the old HUG pose poked a fist out through the jacket), hands in pockets at the door */
  if (door < 0.5) P.crossArms(); else { P.armTo(0, P.pocketPose(0) || toW(P, POCKET(P, -1))); P.armTo(1, P.pocketPose(1) || toW(P, POCKET(P, 1))); }
  P.walk(0, 0);
  breathe(Object.assign(P, { puff: E1PUFF }), t, 0.9, 1);
}
const E1PUFF = sprite(T.puff, 0xffffff, 0.12, SS, 0, 0, 0, false);
const E2PUFF = sprite(T.puff, 0xffffff, 0.12, SS, 0, 0, 0, false);

/* ---------- Kemal at the door (last year: he flips the sign + locks; this year: he opens, checks his phone, waves him in) ---------- */
function poseKemalDoor(t, st) {
  const P = KM, I = IDLE(t, 1.7);
  KPH.visible = false;
  if (st === "E1lapse" || st === "E1hook") {
    const come = smooth(c.atDoor - 0.2, c.atDoor + 0.4, t), flip = smooth(c.lock - 0.4, c.lock - 0.05, t), key = smooth(c.lock - 0.05, c.lock + 0.25, t), away = smooth(c.lock + 0.6, c.lock + 1.2, t);
    P.G.visible = come > 0.01; P.G.position.set(lerp(0.7, 0.95, come), 0, lerp(-1.6, -2.08, come) + 0.4 * away); P.G.rotation.y = Math.PI + 1.6 * away;
    const lkPh = (0.54 * come + 0.4 * away) / 1.1, lkAmp = Math.min(1, 2.2 * Math.max(bump(c.atDoor - 0.2, c.atDoor + 0.4, t), bump(c.lock + 0.6, c.lock + 1.2, t)));   // v4: real steps
    P.pose({ twist: 0.07 * Math.sin(lkPh * Math.PI * 2) * lkAmp, side: 0.025 * Math.sin(lkPh * Math.PI * 2) * lkAmp, lean: I.lean, yaw: -0.05, pitch: 0.05, tilt: 0, lid: I.lid, brow: 0.1, smile: 0.1, mouth: 0, ex: 0, ey: 0 });
    /* the right hand to the plaque (flip), then down to the lock; the left hand hangs */
    const pq = PLQ.getWorldPosition(new THREE.Vector3()), lk = DOOR.localToWorld(v3(-(D1 - D0) + 0.13, 1.05, -0.08));
    const a = { wr: pq.clone().add(v3(0.13, -0.09, 0.2)).toArray(), pole: P.L(-0.6, 1.0, -0.3), fwd: P.D(0.2, 1, 0.15), up: P.D(0, 0, -1), curl: 0.55 };   // v4: behind the plaque, fingers up (they poked through it)
    const b = { wr: lk.clone().add(v3(0.0, 0.0, 0.07)).toArray(), pole: P.L(-0.6, 0.9, -0.3), fwd: P.D(0, -0.2, 1), up: P.D(-1, 0, 0), curl: 0.7 };
    const hang = toW(P, HANG(P, -1));
    let A = mixA(hang, a, smooth(c.lock - 0.65, c.lock - 0.35, t)); A = mixA(A, b, key); A = mixA(A, hang, away);
    P.armTo(0, A); P.arm(1, HANG(P, 1)); P.walk(lkPh, lkAmp);
    /* v4: the plaque flips by squashing (a rotation swung its edge through the glass) */
    PLQ.rotation.y = flip < 0.5 ? Math.PI : 0; PLQ.scale.x = Math.max(0.02, Math.abs(Math.cos(Math.PI * ease3(flip))));
    DOOR.rotation.y = Math.PI;
    return;
  }
  if (st === "E2" && NQ) {   // v4 (user: "you're opening the door through yourself… the client can open the door for itself")
    const open = ease3(smooth(c.doorOpen + 0.05, c.doorOpen + 0.6, t));
    DOOR.rotation.y = Math.PI - 1.5 * open * (1 - smooth(c.chairIn + 0.1, c.chairIn + 0.8, t));
    PLQ.rotation.y = Math.PI; PLQ.scale.x = 1; P.G.visible = false;
    return;
  }
  if (st === "E2") {
    const dO = c.doorOpen - (NQ ? 0.45 : 0);   // dijaspora-leo: he sees Emir coming and opens early (the glass is out of the way when the camera arrives)
    /* he comes to the door, opens it (inward), looks at his phone, then at Emir: "Emire, deset sati. Izvoli." + a wave inside */
    const come = smooth(dO - 1.0, dO - 0.3, t), open = ease3(smooth(dO, dO + 0.55, t)), wave = smooth(c.hi1 - 0.6, c.hi1, t), back = smooth(c.enter - 0.1, c.enter + 0.5, t);
    const out = ease3(smooth(dO + 0.35, dO + 0.95, t)) * (1 - back);
    P.G.visible = true;
    let wPh = 0, wAmp = 0;
    if (NQ) { const step = smooth(dO + 0.45, dO + 1.05, t), cm = smooth(c.ext2 - 0.2, dO - 0.1, t);   // v3: real steps (the legs move with the distance), no sliding
      P.G.position.set(lerp(1.3, 0.98, cm) - 0.5 * step, 0, lerp(-1.2, -2.02, cm) + 0.2 * step); P.G.rotation.y = lerp(Math.PI + 0.25 * cm, Math.PI / 2 + 0.3, step);
      wPh = (0.88 * cm + 0.54 * step) / 1.1; wAmp = Math.min(1, 2.2 * Math.max(bump(c.ext2 - 0.2, dO - 0.1, t), bump(dO + 0.45, dO + 1.05, t))); }
    else { P.G.position.set(lerp(1.2, 0.98, come) + 0.32 * back, 0, lerp(-1.4, -2.02, come) - 0.42 * out + 0.32 * back); P.G.rotation.y = Math.PI + 0.25 * come - 0.9 * back; }
    const ph = NQ ? 0 : smooth(dO + 0.3, dO + 0.6, t) * (1 - smooth((c.hi0 - 0.5) + 0.5, (c.hi0 - 0.5) + 0.8, t));   // v2: no phone check
    P.pose({ lean: I.lean, yaw: 0.1, pitch: lerp(0.05, 0.45, ph), tilt: 0.05, lid: I.lid, brow: 0.25, smile: lerp(0.2, 0.75, smooth((c.hi0 - 0.5), (c.hi0 - 0.5) + 0.4, t)) - 0.25 * talk("v10", t), mouth: talk("v10", t), ex: 0, ey: lerp(0, -0.6, ph) });
    /* the left hand holds the door handle while it opens, then the phone; the right hand waves him in */
    const hd = DOOR.localToWorld(v3(-(D1 - D0) + 0.13, 1.05, -0.08));
    P.armTo(1, mixA(toW(P, HANG(P, 1)), { wr: hd.toArray(), pole: P.L(0.7, 0.9, -0.2), fwd: P.D(0, 0, 1), up: P.D(1, 0, 0), curl: 0.7 }, come * (1 - smooth(dO + 0.6, dO + 0.9, t))));
    if (ph > 0.01) { gripPhone(P, KPH, v3(...P.L(-0.08, P.o.sit + 0.36, 0.3)), v3(...P.L(0, P.o.sit + 0.68, 0.1)), 0, P.L(-0.55, P.o.sit, -0.2)); KPH.visible = true; }
    else P.armTo(0, mixA(toW(P, HANG(P, -1)), { wr: P.L(-0.35, P.o.sit + 0.35, 0.35), pole: P.L(-0.7, P.o.sit + 0.1, 0), fwd: P.D(-0.8, 0.1, 0.6), up: P.D(0, 1, 0), curl: 0.2 }, (NQ ? 0.35 : 1) * wave * (1 - back)));
    P.walk(wPh, wAmp);
    DOOR.rotation.y = Math.PI - (NQ ? 1.55 : 1.25) * open * (1 - smooth(c.enter + 0.1, c.enter + 0.9, t));   // dijaspora-leo: wide open, the glass edge clears his face
    PLQ.rotation.y = Math.PI; PLQ.scale.x = 1;
    return;
  }
  DOOR.rotation.y = Math.PI; PLQ.rotation.y = Math.PI; PLQ.scale.x = 1; P.G.visible = false;
}

/* v7 ("…a pola ostane ispred zaključanih vrata"): last December Emir is the one left outside: straight off the bus (his suitcase
   beside him), in front of the glass door; the plaque flips, the key turns, his head drops. Over his shoulder, his back to us. */
let LOCK_SUIT = null;
function poseEmirOut(t) {
  const P = E2, I = IDLE(t, 0.6), x = 0.58, z = -3.8;
  P.G.position.set(x, 0, z); P.G.rotation.y = Math.atan2(0.95 - x, -2.4 - z);
  const hey = bump(c.lock - 0.55, c.lock + 0.2, t), drop = smooth(c.lock + 0.1, c.lock + 0.6, t), no = 0.08 * Math.sin((t - c.lock) * 9) * bump(c.lock + 0.4, c.lock + 1.2, t);
  P.pose({ lean: I.lean + 0.02 * hey + 0.07 * drop, yaw: no + 0.04 * Math.sin(t * 0.6), tilt: 0.06 * drop, pitch: lerp(-0.08, 0.32, drop), lid: I.lid, brow: 0.3, smile: 0, mouth: 0, ex: 0, ey: 0 });
  P.walk(0, 0);
  P.arm(0, HANG(P, -1));
  if (hey > 0.001) P.armTo(0, mixA(toW(P, HANG(P, -1)), { wr: P.L(-0.12, 1.42, 0.42), pole: P.L(-0.55, 1.0, -0.1), fwd: P.D(0, 1, 0.3), up: P.D(0, 0, -1), curl: 0.1 }, hey));
  if (LOCK_SUIT) { LOCK_SUIT.updateMatrixWorld(true); const hd = LOCK_SUIT.localToWorld(v3(0, 0.985, -0.1));
    P.armTo(1, { wr: hd.toArray(), pole: P.L(0.6, 0.7, -0.2), fwd: P.D(0.1, -1, 0.1), up: P.D(0, 0, 1), curl: 0.75 }); }
  else P.arm(1, HANG(P, 1));
  breathe(Object.assign(P, { puff: E2PUFF }), t, 0.4, 1);
}
function poseEmir2(t) {
  const P = E2, p = walkPath(t), I = IDLE(t, 0.2);
  P.G.position.set(p.x, 0, p.z); P.G.rotation.y = p.ry;
  P.walk(p.ph, p.walk);
  const glance = NQ ? 0 : bump(c.shout + 0.2, c.shout + 1.6, t), grin = smooth(c.doorOpen + 0.3, c.doorOpen + 0.8, t);
  const wa = p.ph * Math.PI * 2;   // v5: the walk's hips twist + sway with the steps
  P.pose({ twist: 0.07 * Math.sin(wa) * p.walk, side: 0.025 * Math.sin(wa) * p.walk, lean: I.lean + 0.03 * p.walk + (NQ ? 0.07 * bump(c.doorOpen - 0.3, c.doorOpen + 0.45, t) : 0), yaw: -0.65 * glance + 0.05 * Math.sin(p.ph * Math.PI * 2) * p.walk, pitch: 0.0, tilt: 0.04 * glance, lid: I.lid, brow: 0.2 + 0.2 * glance, smile: 0.35 + 0.4 * glance + 0.35 * grin, mouth: 0, ex: -0.6 * glance, ey: 0 });
  P.walk(p.ph, p.walk);
  const sw = 0.2 * Math.sin(p.ph * Math.PI * 2) * p.walk;
  P.arm(0, HANG(P, -1, sw)); P.arm(1, HANG(P, 1, -sw));
  if (NQ) { const dO = c.doorOpen, hold = smooth(dO - 0.3, dO - 0.02, t) * (1 - smooth(dO + 0.22, dO + 0.45, t));   // v4: his left hand pushes the door
    if (hold > 0.001) { DOOR.updateMatrixWorld(true); const a = DOOR.localToWorld(v3(-(D1 - D0) + 0.16, 1.18, 0.05)), b = DOOR.localToWorld(v3(-(D1 - D0) + 0.16, 1.18, -0.05)), hd = a.z < b.z ? a : b;
      P.armTo(1, mixA(toW(P, HANG(P, 1, -sw)), { wr: hd.toArray(), pole: P.L(0.8, 0.7, -0.35), fwd: P.D(0, 0.6, 0.8), up: P.D(0, 0.8, -0.6), curl: 0.15 }, hold)); } }   // a flat palm on the glass by the bar
  EPH.visible = false;
  breathe(Object.assign(P, { puff: E2PUFF }), t, 0.4, 1);
}

/* ---------- S2: the chair: Kemal cuts (left of him), the queue's faces pressed to the glass door behind ---------- */
function poseChair(t, hook) {
  const P = EC, I = IDLE(t, 0.9), L = KM, J = IDLE(t, 2.1), done = smooth(c.cutDone - 0.05, c.cutDone + 0.05, t);
  P.H.setHair(lerp(0.034, 0.011, done)); P.H.setPaint(1);
  BITS.count = done > 0.5 ? 420 : 160;
  const grin = smooth(c.cutDone + 0.15, c.cutDone + 0.6, t);
  P.pose({ lean: I.lean, yaw: 0.0, pitch: 0.03, tilt: 0.04 * grin, lid: I.lid, brow: 0.15 + 0.35 * grin, smile: lerp(0.45, 1, grin), mouth: 0, ex: lerp(0.15, 0, grin), ey: lerp(0.15, 0.3, grin) });
  /* Kemal on his right (x +, three-quarter to the camera), the clipper in his right hand at the near temple, the comb on top; after
     "Izašao" he steps back and pats his shoulders */
  /* v6 (user: "the hands are messed up"): Leo stands right BEHIND the chair, facing the mirror (the camera). His right hand holds the
     clipper at the side of the client's head, his left palm rests flat on the crown (no comb, no arm across his chest). Done: the
     clipper goes down, the left hand pats the client's shoulder, both look at the mirror */
  L.G.visible = true; L.G.position.set(0.1 - 0.04 * done, 0, -0.52 - 0.04 * done); L.G.rotation.y = 0.04;
  L.pose({ lean: 0.1 * (1 - done) + J.lean, yaw: lerp(-0.12, 0.0, done), pitch: lerp(0.38, 0.05, done), tilt: lerp(-0.06, 0.03, done), lid: J.lid * 0.9, brow: lerp(-0.05, 0.25, done), smile: lerp(0.3, 0.85, done), mouth: 0, ex: lerp(-0.3, 0, done), ey: lerp(-0.55, 0.05, done) });
  const hd = P.HP, work = Math.sin(t * 7) * (1 - done);
  if (done < 0.5) {
    const side = hd.localToWorld(v3(-0.15, 0.06 + 0.02 * work, 0.04)), top = hd.localToWorld(v3(0.02, 0.215, -0.05));
    L.armTo(0, { wr: side.clone().add(v3(-0.045, -0.04, -0.02)).toArray(), pole: L.L(-0.75, 1.05, -0.35), fwd: [0.15, 0.95, 0.25], up: [-1, 0, 0], curl: 0.75, grip: 0.9 });
    CLIP.visible = true; attachTool(CLIP, L.arms[0].hand, [0, -0.026, 0.06], [0, Math.PI / 2, Math.PI]);
    L.armTo(1, { wr: top.clone().add(v3(0.02, 0.03, -0.07)).toArray(), pole: L.L(0.75, 1.15, -0.3), fwd: [-0.1, -0.15, 1], up: [0, 1, 0.1], curl: 0.12 });
    COMB.visible = false;
  } else {
    const s1 = P.TOR.localToWorld(v3(0.15, 0.5, 0.0)), pat = 0.012 * Math.max(0, Math.sin((t - c.cutDone) * 9));
    L.armTo(1, { wr: s1.clone().add(v3(-0.02, 0.1 + pat, -0.01)).toArray(), pole: L.L(0.7, 0.95, -0.25), fwd: [0, -0.3, 1], up: [0, 1, 0.2], curl: 0.35 });
    L.arm(0, HANG(L, -1));
    CLIP.visible = false; COMB.visible = false;
  }
  L.walk(0, 0);
  /* the faces at the glass door: leaning in, hands cupped beside their eyes on the glass, fogging it */
  if (!hook) Q.forEach((Pq) => { Pq.G.visible = false; Pq.puff.visible = false; });
  GLASS.forEach((Pq, j) => {
    if (NQ && !hook) { Pq.G.visible = false; FOG[j].material.opacity = 0; return; }
    Pq.G.visible = true; const x = [0.8, 1.14][j], y0 = Pq.o.sit + 0.08 + 0.6 + 0.12;
    Pq.G.position.set(x, 0, BZ - 0.42 - 0.03 * j); Pq.G.rotation.y = Math.atan2(0.45 - x, 0.6 - (BZ - 0.42));   // v5: a step back from the glass, facing us (the camera)
    const I2 = IDLE(t, j * 1.3);
    Pq.pose({ lean: 0.0, yaw: 0.04 * Math.sin(t * 0.8 + j), pitch: 0.02, tilt: 0.05 * (j ? 1 : -1), lid: I2.lid, brow: 0.45, smile: 0.05, mouth: 0, ex: 0, ey: 0 });
    Pq.walk(0, 0);
    const hp = Pq.HP.localToWorld(v3(0, 0.1, 0.05));
    { const s = j ? 1 : -1, ai = j ? 1 : 0,   /* the OUTER arm (its elbow away from the neighbour) */ ry = Pq.G.rotation.y, fx = Math.sin(ry), fz = Math.cos(ry), rx = Math.cos(ry), rz = -Math.sin(ry);   // v5: ONE hand shading the eyes (a visor over the brows), the other in the pocket: the face stays free
      Pq.armTo(ai, { wr: [hp.x + rx * s * 0.07 + fx * 0.13, hp.y + 0.075, Math.min(hp.z + rz * s * 0.07 + fz * 0.13, BZ - 0.2)], pole: Pq.L(s * 0.5, y0 - 0.35, 0.3), fwd: [-rx * s, -0.05, -rz * s], up: [0, 1, 0], curl: 0.15 });
      Pq.arm(1 - ai, POCKET(Pq, -s)); }
    const fp = Pq.HP.localToWorld(v3(0, 0.07, 0.1)); FOG[j].position.set(fp.x, fp.y, BZ - 0.09); FOG[j].scale.setScalar(0.1 + 0.04 * Math.sin(t * 2 + j)); FOG[j].material.opacity = 0;
  });
  /* v5: the hook — two more behind them, a crowd in the doorway (over their shoulders), looking in at us */
  if (hook) [[Q[0], 0.62, BZ - 1.05, 0.7], [Q[5], 1.33, BZ - 1.2, 2.3]].forEach(([Pq, x, z, ph]) => {
    Pq.G.visible = true; Pq.G.position.set(x, 0, z); Pq.G.rotation.y = Math.atan2(0.45 - x, 0.6 - z);
    const I3 = IDLE(t, ph); Pq.pose({ lean: I3.lean, yaw: 0.08 * Math.sin(t * 0.7 + ph), pitch: 0.0, tilt: 0.04 * Math.sin(t * 0.5 + ph), lid: I3.lid, brow: 0.3, smile: 0, mouth: 0, ex: 0, ey: 0 });
    Pq.walk(0, 0); Pq.arm(0, POCKET(Pq, -1)); Pq.arm(1, POCKET(Pq, 1)); });
  DOOR.rotation.y = Math.PI; PLQ.rotation.y = Math.PI; PLQ.scale.x = 1;
}

/* v2: the hook: Leo inside, a step back from his door, the queue's faces pressed to the glass; he turns his head to us */
function poseLeoHook(t) {
  const P = KM, I = IDLE(t, 1.7), back = bump(1.7, 2.6, t);
  P.G.visible = true; P.G.position.set(0.3, 0, -1.45); P.G.rotation.y = 0.12;
  /* v6: he holds his phone (buzzing in his hand), looks down at it, shakes his head, then up at us, fed up; NO lip movement (voiceover) */
  /* v7 (the physical hook): first he holds the phone OUT to us, screen first, buzzing hard, the messages landing on it (pops3);
     on the pull-back he brings it down, looks at it, shakes his head, then up at us */
  /* v8: the phone faces him from the first frame (lower = 1): he reads it, shakes his head, looks up at us */
  const lower = 1, sh0 = c.pull1 - 0.1;
  const up = smooth(sh0 + 0.75, sh0 + 1.1, t), shake = 0.12 * Math.sin(t * 11) * bump(sh0, sh0 + 0.75, t);
  const bzA = lerp(0.006, 0.0035, lower) * (1 - up), bz = bzA * Math.sin(t * 90), bzy = bzA * 0.6 * Math.sin(t * 73 + 1);
  P.pose({ lean: I.lean, yaw: shake, pitch: lerp(lerp(0.12, 0.42, lower), 0.05, up), tilt: 0.05 + 0.04 * up, lid: I.lid, brow: lerp(lerp(0.35, -0.25, lower), 0.45, up), smile: 0, mouth: 0, ex: 0, ey: lerp(lerp(-0.2, -0.6, lower), 0, up) });
  P.walk(0, 0); P.arm(1, HANG(P, 1));
  const posOut = v3(...P.L(-0.1 + bz, P.o.sit + 0.42 + bzy, 0.44)), eyeOut = HOOK_EYE.clone();
  const posLow = v3(...P.L(-0.03 + bz, P.o.sit + 0.46 + bzy, 0.32)), eyeLow = v3(...P.L(0, P.o.sit + 0.85, 0.05));   // v8: chest height, read like a phone
  gripPhone(P, KPH, posOut.lerp(posLow, lower), eyeOut.lerp(eyeLow, lower), 0.04 * Math.sin(t * 61) * (1 - lower), P.L(-0.55, P.o.sit, -0.2)); KPH.visible = true;
  const n = c.pops3.filter((x) => t >= x).length; KPH.screen.material.map = LOCKN[Math.min(LOCKN.length - 1, n)];
}
/* where the out-held phone's screen points: the hook's wide camera (so the close-up sees it square) */
const HOOK_EYE = v3(0.45, 1.5, 0.9);
/* ---------- H: Emir in Munich, scrolling ---------- */
function poseHome(t) {
  const P = AH, I = IDLE(t, 0.4);
  const l0 = c.munich + 0.05, look = smooth(l0, l0 + 0.45, t), see = smooth(l0 + 0.25, l0 + 0.65, t);   // v3: he lifts the phone just as the app comes in   // v3: the family group buzzing: he winces
  P.pose({ lean: I.lean + 0.03 * look, yaw: 0.05 * Math.sin(t * 0.7), tilt: -0.05 * see, pitch: lerp(0.05, 0.42, look), lid: I.lid * lerp(1, 0.8, look), brow: lerp(0, NQ ? 0.15 : -0.45, see), mouth: 0.05 * see, smile: NQ ? 0.3 * see : 0, ex: 0, ey: -0.6 * look });
  P.armTo(1, toW(P, HANG(P, 1)));
  const eyeP = v3(...P.L(0.0, 1.69, 0.12)), lowPos = v3(...P.L(-0.2, 0.98, 0.16)), lowEye = v3(...P.L(-0.2, 1.4, 1.2)), chestPos = v3(...P.L(-0.05, 1.22, 0.33));
  const pos = lowPos.clone().lerp(chestPos, look), eye = lowEye.clone().lerp(eyeP, look);
  gripPhone(P, HPH, pos, eye, 0, P.L(-0.55, 0.8, -0.2));
  if (look > 0.5) { const u = 0.5 + 0.12 * Math.sin(t * 2.3), v = 0.55 - 0.08 * Math.sin(t * 1.7); thumbTo(P, HPH, u, v, 0.012 + 0.008 * Math.sin(t * 6)); }
  const sp = HPH.getWorldPosition(new THREE.Vector3()); hphL.position.copy(SH.worldToLocal(sp.add(v3(0, 0.06, 0.08)))); hphL.intensity = 0.15 * look;
  P.walk(0, 0);
  P.HP.visible = P.neck.visible = !(t > c.flowIn + 0.25) || camera.position.distanceTo(P.HP.localToWorld(v3(0, 0.1, 0.02))) > 0.4;
}

/* ---------- D: the dinner ---------- */
const MAMA_RY = MAMA.G.rotation.y, TATA_RY = TATA.G.rotation.y;
function poseDinner(t, st) {
  const first = st === "D1", E = first ? ED1 : ED2;
  /* v3: the family photo: Mama + Tata turn (body + head) to the camera; k = how much */
  const ph = first ? smooth(c.pose1, c.pose1 + 0.45, t) : smooth(c.snap2 - 0.7, c.snap2 - 0.3, t);
  /* they squeeze in round Emir for the photo (Mama on his right, Tata on his left, heads together) */
  const hq = ease3(ph);
  MAMA.G.rotation.y = lerp(MAMA_RY, -0.45, hq); TATA.G.rotation.y = lerp(TATA_RY, 0.45, hq);
  MAMA.G.position.set(lerp(0.86, 0.6, hq), 0, lerp(-0.05, -0.42, hq)); TATA.G.position.set(lerp(-0.62, -0.1, hq), 0, lerp(-0.05, -0.42, hq));
  ED1.G.visible = first; ED2.G.visible = !first;
  const I = IDLE(t, 0.6), M2 = IDLE(t, 1.9), T2 = IDLE(t, 2.7);
  if (first) {
    const look = smooth(c.momLook - 0.2, c.momLook + 0.3, t), after = smooth(LINES.v05.end - 0.1, LINES.v05.end + 0.4, t);
    /* Emir: sad over his plate, a fork in hand; after her line he looks up at her, hurt; Tata laughs */
    E.pose({ lean: 0.12 + I.lean - 0.06 * ph, yaw: 0.35 * after * (1 - ph), pitch: lerp(lerp(0.3, 0.05, after), 0.02, ph), tilt: -0.05, lid: I.lid * lerp(0.85, 0.72, ph), brow: lerp(lerp(-0.3, 0.5, after), -0.55, ph), mouth: 0.15 * after * (1 - ph), smile: 0, ex: 0.6 * after * (1 - ph), ey: lerp(lerp(-0.5, 0.1, after), 0.05, ph) });
    E.arm(0, { wr: [-0.12, 0.83, 0.32], pole: [-0.6, 0.6, -0.1], fwd: [0.4, -0.4, 0.8], up: [0, 1, 0], curl: 0.6 }); E.arm(1, { wr: [0.15, 0.82, 0.3], pole: [0.6, 0.6, -0.1], fwd: [-0.3, -0.4, 0.85], up: [0, 1, 0], curl: 0.5 });
    MAMA.pose({ lean: 0.05 + M2.lean, yaw: lerp(lerp(0.3, 0.0, look), 0.3, ph), pitch: lerp(0.15, 0.0, look), tilt: 0.08 * look + 0.06 * ph, lid: M2.lid, brow: 0.2 + 0.45 * look, mouth: talk("v05", t, 0.3) + 0.2 * ph, smile: 0.25 + 0.4 * after + 0.3 * ph, ex: 0, ey: 0 });
    MAMA.arm(0, { wr: [-0.12, 0.82, 0.32], pole: [-0.6, 0.6, -0.1], fwd: [0.3, -0.4, 0.85], up: [0, 1, 0], curl: 0.55 });
    MAMA.arm(1, { wr: [0.14, 0.82, 0.3], pole: [0.6, 0.6, -0.1], fwd: [-0.3, -0.4, 0.85], up: [0, 1, 0], curl: 0.5 });   // v4: no raised hand (it floated into her close-up)
    const lau = smooth(LINES.v05.end - 0.3, LINES.v05.end + 0.1, t);
    TATA.pose({ lean: 0.05 + T2.lean - 0.08 * lau, yaw: lerp(lerp(-0.3, 0.1, lau), -0.3, ph), pitch: lerp(lerp(0.1, -0.12, lau), 0.0, ph), tilt: 0.1 * lau, lid: T2.lid * lerp(1, 0.5, lau * (1 - 0.5 * ph)), brow: 0.2 + 0.3 * lau, mouth: lerp(0.45 * lau * (0.7 + 0.3 * Math.sin(t * 16)), 0.3, ph), smile: 0.3 + 0.7 * lau, ex: 0, ey: 0 });
  } else {
    const pinch = smooth(c.pinch - 0.3, c.pinch + 0.05, t) * (1 - smooth(c.snap2 - 0.95, c.snap2 - 0.68, t)), wig = 0.01 * Math.sin((t - c.pinch) * 18) * pinch;
    const onSh = smooth(c.snap2 - 0.68, c.snap2 - 0.3, t);   // v5: then her hand on his shoulder for the photo
    E.pose({ lean: 0.05 + I.lean + 0.06 * pinch, twist: 0.12 * pinch * (1 - ph), yaw: lerp(0.3 + 0.15 * pinch, 0.08, ph), pitch: 0.0, tilt: 0.1 * pinch, lid: I.lid * lerp(1, 0.75, pinch), brow: 0.35, mouth: 0.15 * pinch, smile: 0.85, ex: 0.5, ey: 0.1 });
    E.arm(0, { wr: [-0.12, 0.83, 0.32], pole: [-0.6, 0.6, -0.1], fwd: [0.4, -0.4, 0.8], up: [0, 1, 0], curl: 0.6 }); E.arm(1, { wr: [0.15, 0.82, 0.3], pole: [0.6, 0.6, -0.1], fwd: [-0.3, -0.4, 0.85], up: [0, 1, 0], curl: 0.5 });
    MAMA.pose({ lean: 0.05 + M2.lean + 0.15 * pinch, yaw: lerp(0.1, 0.25, ph), pitch: 0.0, tilt: 0.12, lid: M2.lid * lerp(1, 0.6, smooth(c.momLine2, c.momLine2 + 0.4, t)), brow: 0.45, mouth: talk("v13", t, 0.3), smile: 0.9, ex: 0, ey: 0 });
    E.G.updateMatrixWorld(true);
    const cheek = E.HP.localToWorld(v3(0.07, 0.07, 0.06));
    /* v3: she pinches with her NEAR hand (she sits on his left in the photo huddle, the far hand would cross his face) */
    MAMA.arm(1, { wr: [0.14, 0.82, 0.3], pole: [0.6, 0.6, -0.1], fwd: [-0.3, -0.4, 0.85], up: [0, 1, 0], curl: 0.5 });
    /* his shoulder cap nearest her (TOR local ±0.19, 0.45, 0): her palm rests on top of it, fingers over towards his neck */
    MAMA.G.updateMatrixWorld(true);
    const mSh = MAMA.TOR.localToWorld(v3(-0.17, 0.45, 0)), capA = E.TOR.localToWorld(v3(0.19, 0.45, 0)), capB = E.TOR.localToWorld(v3(-0.19, 0.45, 0));
    const cap = capA.distanceTo(mSh) < capB.distanceTo(mSh) ? capA : capB, inw = E.TOR.localToWorld(v3(0, 0.45, 0)).sub(cap).setY(0).normalize();
    const shT = { wr: cap.clone().add(v3(0, 0.085, 0)).addScaledVector(inw, -0.075).toArray(), pole: MAMA.L(-0.6, 0.4, -0.3), fwd: inw.clone().add(v3(0, -0.35, 0)).normalize().toArray(), up: [0, 1, 0], curl: 0.35 };
    const rest = toW(MAMA, { wr: [-0.12, 0.82, 0.32], pole: [-0.6, 0.6, -0.1], fwd: [0.3, -0.4, 0.85], up: [0, 1, 0], curl: 0.55 });
    /* v5: the wrist sits OUT from his cheek (head-local) and the fingers point back at it, so the fingertips stop at the skin (v4 sank them into his face) */
    const pw = E.HP.localToWorld(v3(0.128 + wig, 0.05, 0.118)), pdir = cheek.clone().sub(pw).normalize();
    const pin = { wr: pw.toArray(), pole: MAMA.L(-0.5, 0.6, -0.2), fwd: pdir.toArray(), up: [0, 1, 0], curl: 0.6 };
    MAMA.armTo(0, mixA(mixA(rest, pin, pinch), shT, onSh));
    TATA.pose({ lean: 0.03 + T2.lean, yaw: lerp(0.25, -0.3, ph), pitch: 0.0, tilt: 0.05, lid: T2.lid * 0.8, brow: 0.3, mouth: 0.2 * smooth(c.pinch, c.pinch + 0.3, t), smile: 0.9, ex: 0, ey: 0 });
  }
  TATA.arm(0, { wr: [-0.13, 0.82, 0.3], pole: [-0.6, 0.6, -0.1], fwd: [0.3, -0.4, 0.85], up: [0, 1, 0], curl: 0.5 }); TATA.arm(1, { wr: [0.13, 0.82, 0.3], pole: [0.6, 0.6, -0.1], fwd: [-0.3, -0.4, 0.85], up: [0, 1, 0], curl: 0.5 });
  /* the fireworks: only the second dinner (midnight) */
  for (const B of FW) { const per = 5.6, u = st === "D2" ? (((t - c.dinner2 - B.t0) % per) + per) % per : 99;
    const k = u / 1.6, on = u < 1.6 ? 1 : 0;
    for (const p of B.parts) { const r = p.v * Math.sqrt(k) * 0.9; p.s.position.set(B.cx + Math.cos(p.a) * r, B.cy + Math.sin(p.a) * r - 0.25 * k * k, DZ - 3.2); p.s.material.opacity = on * (1 - k) * 0.95; p.s.scale.setScalar(0.1 + 0.05 * (1 - k)); } }
}

/* ================= one frame ================= */
function renderAt(tIn) {
  const tc = clamp(tIn, 0, DUR - 1 / 60), t = tc >= c.turnIn && tc < c.munich ? c.turnIn : tc, st = stageAt(t), set = setOf(st);   // dijaspora-leo: the freeze under the turn card
  SS.visible = set === "S"; SH.visible = set === "H"; SD.visible = set === "D";
  [E1, E2, EC, KM].forEach((P) => (P.G.visible = false)); [E1PUFF, E2PUFF].forEach((s) => (s.material.opacity = 0));
  CLIP.visible = COMB.visible = false; EPH.visible = KPH.visible = false; Q_PH.forEach((p) => (p.visible = false)); FOG.forEach((f) => (f.material.opacity = 0));
  PLQ.visible = NQ ? st === "E1lapse" : st !== "IN1";   // v2: the plaque only in the lock shot (its inside face reads ZATVORENO)
  if (set === "S") {
    const night = st === "E3" && !NQ, dusk = night ? 1 : duskAt(t, st), shopOn = night ? 0 : st === "E1lapse" ? 1 - smooth(c.lock + 0.7, c.lock + 1.2, t) : 1;
    const bg = new THREE.Color(0x9fcdf2).lerp(new THREE.Color(0x1c2540), dusk);
    scene.background.copy(bg); scene.fog.color.set(0xb9dcf7).lerp(new THREE.Color(0x1c2540), dusk); scene.fog.near = 14; scene.fog.far = 60;
    HEMI.color.set(0xd6ebff).lerp(new THREE.Color(0x3a4a70), dusk); HEMI.intensity = lerp(0.95, 0.35, dusk); SKY.intensity = lerp(1.9, 0.15, dusk);
    LAMPS.forEach((L) => { L.L.intensity = (night ? 3.5 : 7) * smooth(0.45, 0.8, dusk); L.glow.material.opacity = smooth(0.45, 0.8, dusk); L.hd.material.color.setScalar(lerp(0.35, 1, smooth(0.45, 0.8, dusk))); });
    M.flats.emissiveIntensity = 1.4 * smooth(0.5, 0.95, dusk); M.flats.color.setRGB(1, 1, 1).lerp(new THREE.Color(0.32, 0.36, 0.5), night ? 1 : 0.55 * smooth(0.5, 1, dusk));   // v2: the plaster goes night-blue, the lit windows stay warm
    M.flats2.emissiveIntensity = M.flats3.emissiveIntensity = M.flats.emissiveIntensity;
    M.flats2.color.copy(M.flats.color).multiply(FLAT_TINT[0]); M.flats3.color.copy(M.flats.color).multiply(FLAT_TINT[1]);
    /* v3: the queue's tail (sways a little), last year's cars running (tail lights + exhaust in the hook) */
    { const ly = st === "E1hook" || st === "E1lapse" || st === "IN1";
      TAIL.forEach((C, j) => { C.visible = NQ ? ly : st !== "S2"; C.rotation.y = C.userData.ry + 0.05 * Math.sin(t * 0.45 + j * 1.7); });
      BAGS.forEach((b) => (b.visible = !NQ || ly));
      M.tail.color.setRGB(ly ? 1.5 : 0.55, ly ? 0.1 : 0.05, ly ? 0.08 : 0.05);
      RUN.forEach((R) => { R.glows.forEach((g) => (g.material.opacity = ly ? 0.38 : 0));
        R.puffs.forEach((pf, i) => { const u = (t * 0.55 + R.ph + i / 3) % 1; pf.position.set(R.x - 0.45 - 0.12 * u, 0.2 + 0.4 * u, -8.42 - 0.7 * u); pf.scale.setScalar(0.18 + 0.6 * u); pf.material.opacity = st === "E1hook" ? 0.26 * Math.sin(Math.PI * u) : 0; }); }); }
    SIGN.color.setScalar(lerp(0.62, 1.1, dusk) * (night ? 0.9 : lerp(0.35, 1, shopOn)));
    poleMat.emissiveIntensity = lerp(0.6, 1.4, dusk) * shopOn; T.pole.offset.y = -t * 0.35 * shopOn;
    IN_TOP.intensity = 1.8 * shopOn; IN_MIR.intensity = 1.2 * shopOn; IN_FRONT.intensity = 1.2 * shopOn; INL.forEach((s) => (s.material.opacity = 0.35 * shopOn));   // v3 matte: no glowing interior
    SPILL.intensity = lerp(0.5, 3.0, dusk) * shopOn; IN_DAY.intensity = lerp(1.6, 0.2, dusk);
    scene.environmentIntensity = lerp(0.45, 0.1, dusk);
    /* v2: the string lights + the tree's lights (dim bulbs by day, glowing + a slow twinkle at dusk / night), the neighbours' windows,
       this year's sticker on the door */
    const lit = Math.max(0.12, smooth(0.25, 0.7, dusk));   // v2: the warm bulbs glow by day too
    DET.lights.forEach((L) => { const tw = 0.75 + 0.25 * Math.sin(t * 2.3 + L.ph) * Math.sin(t * 0.9 + L.ph * 0.5); const on = L.inside ? Math.max(lit, 0.6) * (L.inside && night ? 0.25 : 1) : lit;
      L.bm.color.copy(L.col).multiplyScalar(0.45 + 0.8 * on * tw); L.gl.material.opacity = 0.3 * on * tw; });
    DET.neon.forEach((m) => m.color.setScalar(lerp(0.82, 1.05, dusk)));
    DET.stickers.forEach((m) => (m.visible = !NQ && !(st === "E1hook" || st === "E1lapse")));   // v2: no web-link sticker (the app, not the web)
    grade.uniforms.uWarm.value = 0.18; grade.uniforms.uCold.value = 0;
    /* the snow: faster through the time-lapse */
    const ts = st === "E1lapse" ? t + 9 * Math.max(0, Math.min(t, c.lapse1) - c.lapse0) : t;
    if (LOCK_SUIT) LOCK_SUIT.visible = NQ && st === "E1lapse";
    snowAt(ts); FLAKES.material.size = st === "S2" ? 0.03 : 0.035;
    if (st === "S2") { poseChair(t); EC.G.visible = true; }
    else if (st === "IN1") { poseQueue(t, st); poseChair(t, true); EC.G.visible = false; CLIP.visible = COMB.visible = false; BITS.count = 0; poseLeoHook(t); }
    else {
      BITS.count = 0; poseQueue(t, st);
      if (st === "E1hook" || st === "E1lapse") { E1.G.visible = !NQ; poseEmir1(t); poseKemalDoor(t, st); }
      if (NQ && st === "E1lapse") { E2.G.visible = true; poseEmirOut(t); }
      if (st === "E2") { E2.G.visible = true; poseKemalDoor(t, st); poseEmir2(t); }
      if (st === "E3") { poseKemalDoor(t, st); PLQ.rotation.y = 0; PLQ.scale.x = 1; }
    }
  } else if (set === "H") {
    scene.background.setHex(0xf2e2cc); scene.fog.near = 50; scene.fog.far = 60; scene.environmentIntensity = 0.9;
    poseHome(t);
    grade.uniforms.uWarm.value = 0.3; grade.uniforms.uCold.value = 0;
  } else {
    scene.background.setHex(0x0b0d14); scene.fog.near = 50; scene.fog.far = 60; scene.environmentIntensity = 0.45;
    poseDinner(t, st);
    DFX.flames.forEach((F) => { const f = 0.85 + 0.15 * Math.sin(t * 17 + F.ph) * Math.sin(t * 7.3 + F.ph * 2); F.fl.scale.set(0.045 * f, 0.07 * f, 1); F.gl.material.opacity = 0.22 * f; });
    { const mins = st === "D2" ? 0.2 + (t - c.dinner2) / 60 : 41 + (t - c.dinner1) / 60, hrs = st === "D2" ? 0 + mins / 60 : 23 + mins / 60;
      DFX.minH.rotation.z = -mins / 60 * Math.PI * 2; DFX.hourH.rotation.z = -(hrs % 12) / 12 * Math.PI * 2; DFX.tvM.map = DFX.tv[st === "D2" ? 1 : 0]; }
    grade.uniforms.uWarm.value = 0.7; grade.uniforms.uCold.value = 0;
  }
  const S = window.__camOverride ? Object.assign({ ap: 0.0008, fov: 38 }, window.__camOverride, { pos: v3(...window.__camOverride.pos), tgt: v3(...window.__camOverride.tgt) }) : shot(t);
  camera.position.copy(S.pos); camera.fov = S.fov; camera.up.set(0, 1, 0); camera.lookAt(S.tgt);
  if (set === "H") poseHome(t);
  camera.rotation.z += 0.003 * Math.sin(t * 0.8); camera.position.y += 0.002 * Math.sin(t * 1.2); camera.updateProjectionMatrix();
  /* v2: the midnight fireworks (E3): bursts placed in the sky of THIS frame (distant, so camera-locked is right), coloured sparks that
     open, droop + fade; a rising trail before each; the scene picks up the colour of the brightest burst */
  { let flash = 0; const fc = new THREE.Color(0, 0, 0);
    const right = v3(1, 0, 0).applyQuaternion(camera.quaternion), up = v3(0, 1, 0).applyQuaternion(camera.quaternion);
    FWS.forEach((B) => { const on = st === "E3"; B.trail.material.opacity = 0; B.parts.forEach((p) => { p.s.material.opacity = 0; p.tails.forEach((q) => (q.material.opacity = 0)); }); if (!on) return;
      const u = t - c.night + 0.6 - B.t0; if (u < 0) return; const per = 3.6, q = u % per, cyc = Math.floor(u / per);
      /* rockets launched from the street (the Balkan New Year): bursts 5–8 m up over the kerb, in front of the flats */
      const C = SS.localToWorld(v3(-4.0 + 7.2 * ((B.x + 0.5 + cyc * 0.37) % 1), 4.5 + 2.2 * ((B.y + cyc * 0.53) % 1), -3.9 - 0.8 * ((B.x + cyc * 0.21 + 0.5) % 1)));
      if (q < 0.5) { const k = q / 0.5; B.trail.position.copy(C).addScaledVector(up, -4.5 * (1 - k)); B.trail.material.opacity = 0.8 * (1 - k * 0.3); B.trail.scale.setScalar(0.5); return; }
      const k = Math.min(1, (q - 0.5) / 1.7); if (k >= 1) return; const op = Math.pow(1 - k, 1.4), rr = 0.55 * B.R * (1 - Math.pow(1 - k, 3));
      const fwd = v3(0, 0, -1).applyQuaternion(camera.quaternion);
      const at = (p, kk, out) => { const R = 0.62 * B.R * (1 - Math.pow(1 - Math.max(0, kk), 3)); return out.copy(C).addScaledVector(right, Math.cos(p.a) * R * p.v).addScaledVector(up, Math.sin(p.a) * R * p.v - 1.1 * kk * kk).addScaledVector(fwd, p.e * R * 0.5); };
      B.parts.forEach((p) => { at(p, k, p.s.position); p.s.material.opacity = Math.min(1, 1.6 * op); p.s.scale.setScalar(0.17 * (1 - 0.45 * k));
        p.tails.forEach((q, j) => { at(p, k - 0.035 * (j + 1), q.position); q.material.opacity = op * (0.75 - 0.17 * j); q.scale.setScalar(0.12 * (1 - 0.15 * j)); }); });
      if (op > flash) { flash = op; fc.set(B.col); } });
    if (st === "E3") { HEMI.color.set(0x3a4a70).lerp(fc, 0.5 * flash); HEMI.intensity = 0.35 + 0.5 * flash; }
  }
  bokeh.uniforms.focus.value = camera.position.distanceTo(S.tgt); bokeh.uniforms.aperture.value = S.ap; bokeh.uniforms.maxblur.value = 0.012;
  grade.uniforms.uTime.value = Math.floor(t * 30);
  composer.render();
}

/* ================= Kemal's portrait for the profile picture (rendered once, at load) ================= */
function capturePortraits() {
  const out = {};
  renderAt(NQ ? c.hi1 - 0.1 : c.doorOpen + 1.6);
  const hp = KM.HP.localToWorld(v3(0, 0.1, 0.02)), fw = v3(0, 0, 1).applyQuaternion(KM.HP.getWorldQuaternion(new THREE.Quaternion()));
  const pc = new THREE.PerspectiveCamera(22, 1, 0.05, 30); pc.position.copy(hp.clone().addScaledVector(fw, 0.75).add(v3(0, 0.02, 0))); pc.lookAt(hp);
  const rt = new THREE.WebGLRenderTarget(512, 512, { samples: 4 }); rt.texture.colorSpace = THREE.SRGBColorSpace;
  renderer.setRenderTarget(rt); renderer.render(scene, pc); renderer.setRenderTarget(null);
  const px = new Uint8Array(512 * 512 * 4); renderer.readRenderTargetPixels(rt, 0, 0, 512, 512, px);
  const cv = document.createElement("canvas"); cv.width = cv.height = 512; const g = cv.getContext("2d"), im = g.createImageData(512, 512);
  for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) { const i = ((511 - y) * 512 + x) * 4, o = (y * 512 + x) * 4; for (let k = 0; k < 4; k++) im.data[o + k] = px[i + k]; }
  g.putImageData(im, 0, 0);
  out.Kemal = cv.toDataURL("image/jpeg", 0.92);
  return out;
}

/* ================= v3: the queue's long tail down the street (copies of the queue's people, posed once, jackets recoloured,
   a slow sway) + suitcases and travel bags (they came straight off the bus) ================= */
const TAIL = [], BAGS = [];
const SUITC = [0x1d2a44, 0xa8232a, 0xb8bcc2, 0x18181a, 0x2f6a5a, 0xc9a24a];
function makeSuitcase(x, z, ry, k) {
  const G = new THREE.Group(); G.position.set(x, 0, z); G.rotation.y = ry; SS.add(G);
  const m = new THREE.MeshPhysicalMaterial({ color: SUITC[k % SUITC.length], roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.3 });
  const dk = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(SUITC[k % SUITC.length]).multiplyScalar(0.7), roughness: 0.4, clearcoat: 0.5 });
  mesh(rbox(0.4, 0.58, 0.24, 0.05, 4), m, 0, 0.35, 0, G);
  [-0.1, 0.0, 0.1].forEach((dx) => mesh(rbox(0.018, 0.54, 0.246, 0.006), dk, dx, 0.35, 0, G));
  [-0.12, 0.12].forEach((dx) => { mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.34, 8), M.steel, dx, 0.8, -0.1, G); const w = mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.026, 14), M.tyre, dx, 0.034, -0.1, G); w.rotation.z = Math.PI / 2; });
  mesh(rbox(0.3, 0.028, 0.035, 0.012), M.black, 0, 0.97, -0.1, G);
  mesh(rbox(0.36, 0.035, 0.2, 0.014), M.snow, 0, 0.655, 0, G);
  BAGS.push(G);
  return G;
}
function makeDuffel(x, z, ry, k) {
  const m = new THREE.MeshStandardMaterial({ color: [0x2a2a30, 0x3a4a2a, 0x5a1f22][k % 3], roughness: 0.8 });
  const b = mesh(new THREE.CapsuleGeometry(0.13, 0.36, 6, 14), m, x, 0.13, z, SS); b.rotation.set(0, ry, Math.PI / 2);
  const hb = mesh(new THREE.TorusGeometry(0.1, 0.012, 6, 16, Math.PI), M.black, x, 0.25, z, SS); hb.rotation.y = ry + Math.PI / 2;
  BAGS.push(b, hb);
}
function buildQueueTail() {
  poseQueue(0.5, "E2");
  Q.forEach((P) => P.G.updateMatrixWorld(true));
  const SRC = [0, 1, 3, 4, 6, 9, 10], COLS = [0x3a2a4a, 0x5a3a22, 0x1f3a5a, 0x6a6a5a, 0x2a4a3a, 0x7a2a2a, 0x2a2a2e, 0x4a5a6a, 0x8a6a3a, 0x30303a, 0x5a2a3a];
  const r = rng(515);
  for (let k = 0; k < 22; k++) {
    const P = Q[SRC[k % SRC.length]], srcM = P.body.material, nm = srcM.clone(); nm.color = new THREE.Color(COLS[k % COLS.length]);
    const C = P.G.clone(true);
    C.traverse((o) => { if (!o.isMesh || !o.material || !o.material.color) return; const m = o.material; if (m === srcM || (m.map === srcM.map && m.color.equals(srcM.color))) o.material = nm; });
    const x = -7.0 - 0.64 * k + (r() - 0.5) * 0.14, z = QZ + (r() - 0.5) * 0.16;
    C.position.set(x, 0, z); C.userData.ry = Math.PI / 2 + (r() - 0.5) * 0.7; C.rotation.y = C.userData.ry; C.scale.setScalar(P.G.scale.x * (0.96 + r() * 0.08));
    SS.add(C); TAIL.push(C);
    if (k % 3 === 1) makeSuitcase(x + 0.12, z - 0.4, r() * 0.8 - 0.4, k);
    if (k % 5 === 3) makeDuffel(x - 0.15, z - 0.36, r() * 0.6, k);
  }
}

LOCK_SUIT = makeSuitcase(0.9, -3.68, 0.35, 0); BAGS.pop();   // v7: Emir's suitcase at the locked door (navy)
const _p = new THREE.Vector3();
const onScr = (obj, x, y, z) => { obj.updateWorldMatrix(true, false); _p.set(x, y, z).applyMatrix4(obj.matrixWorld).project(camera); return { x: Math.round((_p.x * 0.5 + 0.5) * W), y: Math.round((-_p.y * 0.5 + 0.5) * H) }; };
window.__shop = { info: () => ({ phone: onScr(HPH, 0, 0, 0), emir1: onScr(E1.HP, 0, 0.12, 0.1), emir2: onScr(E2.HP, 0, 0.12, 0.1), kemal: onScr(KM.HP, 0, 0.12, 0.1) }) };
window.addEventListener("hf-seek", (e) => { window.__hfThreeTime = e.detail.time; renderAt(e.detail.time); });
document.fonts.ready.then(() => {
  TEX.forEach((f) => f());
  PLATE_T.forEach((tx) => (tx.needsUpdate = true));
  buildQueueTail();
  const P = capturePortraits(); window.__portraits = P;
  /* v3: the two family photos = the exact frames at the flash (the print shows what the camera saw), a 4:5 crop of the middle */
  const grab = (t) => { renderAt(t); const cv = document.createElement("canvas"); cv.width = 600; cv.height = 750; const g = cv.getContext("2d");
    const sw = canvas.width, sh = sw * 1.25, sy = (canvas.height - sh) / 2; g.drawImage(canvas, 0, sy, sw, sh, 0, 0, 600, 750); return cv.toDataURL("image/jpeg", 0.9); };
  if (!NQ) { P.Fam1 = grab(c.snap1); P.Fam2 = grab(c.snap2); }
  document.querySelectorAll("img[data-p]").forEach((img) => { if (P[img.dataset.p]) img.src = P[img.dataset.p]; });
  /* v6 (user: "plain colours, something like cartoon style… no glow"): one matte pass over every surface — no clearcoat, no sheen, no
     shine (rough ≥ 0.8), little environment reflection. Glass, metal, mirrors, screens + the glows keep their own materials. */
  scene.traverse((o) => { if (!o.isMesh && !o.isInstancedMesh) return; (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => {
    if (!m || m.userData.matte || m.transparent || m.isMeshBasicMaterial || (m.metalness || 0) > 0.45 || (m.emissiveIntensity || 0) > 0.3) return;
    if ("clearcoat" in m) m.clearcoat = 0; if ("sheen" in m) m.sheen = 0; if ("roughness" in m) m.roughness = Math.max(m.roughness, 0.8);
    m.envMapIntensity = Math.min(m.envMapIntensity ?? 1, 0.4); m.userData.matte = 1; m.needsUpdate = true; }); });
  [c.wait + 1, c.dinner1 + 1, c.munich + 1, c.ext2 + 1, c.chairIn + 1, c.dinner2 + 1, 0].forEach((t) => renderAt(t));
  renderAt(window.__hfThreeTime || 0);
  if (window.__worldReady) window.__worldReady();
});
