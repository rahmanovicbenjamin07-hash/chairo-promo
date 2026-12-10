/* lib/people3d.js — "Slobodni dani" v2: the PEOPLE (user, round 2: "draw people, as good as possible; draw Mama, more people").
   The series' character kit (pet-minuta / od-6-do-23: Kenan's glasovna head, the one-mesh client head with a sculpted nose, real
   hands with three-bone fingers, two-bone IK arms) + new: women's hair (a bob, long hair), a party hat, a paper crown, glasses,
   pearls, earrings, cardigans; SEATED bodies; portrait busts (rendered once into the overlay's avatar pictures).
   initPeople(ctx) → { makePerson, makeBust, faceSet, blink, MP }. Everything stays a pure function of t (seeded randomness). */
export function initPeople(ctx) {
  const { THREE, rbox, canvasTex, noiseFill, rng } = ctx;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, p) => a + (b - a) * p;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  function mesh(geo, mat, x = 0, y = 0, z = 0, parent, shadow = true) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m; }

  /* ---------- surface detail ---------- */
  const strands = canvasTex(256, 256, (g, w, h) => { const r = rng(61); g.fillStyle = "#808080"; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const x = r() * w, y = r() * h; g.strokeStyle = r() > 0.5 ? "rgba(255,255,255,.35)" : "rgba(0,0,0,.35)"; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 6, y + 10, x + 2 + r() * 6, y + 22); g.stroke(); } }, { linear: true, repeat: [4, 4] });
  const longStrands = canvasTex(256, 256, (g, w, h) => { const r = rng(67); g.fillStyle = "#808080"; g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { const x = r() * w; g.strokeStyle = r() > 0.5 ? "rgba(255,255,255,.3)" : "rgba(0,0,0,.35)"; g.lineWidth = 1 + r(); g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 4, h * 0.3, x - 4, h * 0.6, x + 2, h); g.stroke(); } }, { linear: true, repeat: [6, 1] });
  const fuzz = canvasTex(256, 256, (g, w, h) => noiseFill(g, w, h, 63, "#808080", 0.55, 30000, 1), { linear: true, repeat: [7, 7] });
  const weave = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#808080"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 4) for (let x = 0; x < w; x += 4) { g.fillStyle = ((x + y) / 4) % 2 ? "rgba(255,255,255,.2)" : "rgba(0,0,0,.2)"; g.fillRect(x, y, 4, 2); } }, { linear: true, repeat: [8, 8] });
  /* dijaspora: a puffer jacket's quilted bands (soft horizontal ridges) */
  const pufferBump = canvasTex(256, 256, (g, w, h) => { for (let y = 0; y < h; y++) { const u = (y % 32) / 32, v = Math.round(128 + 110 * Math.sin(u * Math.PI) - 20); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, y, w, 1); } }, { linear: true, repeat: [1, 7] });
  const knitBump = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#808080"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4, y + 7); g.lineTo(x + 8, y); g.stroke(); } }, { linear: true, repeat: [9, 9] });

  /* ---------- materials ---------- */
  const skinMat = (hex) => new THREE.MeshPhysicalMaterial({ color: hex, roughness: 0.55, sheen: 0.3, sheenColor: new THREE.Color(0xffd0b8) });
  const hairMat = (hex, long = false) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.55, bumpMap: long ? longStrands : strands, bumpScale: 1.2, side: THREE.DoubleSide });
  /* v3: userData.kind tells makePerson which garment to build (puffer → a quilted puffer, knit → a sweater, weave → a coat / a shirt);
     the puffer's banded bump stays only for props (a jacket on a hook) and is softer — on a person the quilting is real geometry */
  const cloth = (hex, kind = "weave", rough = 0.9) => { const m = kind === "puffer" ? new THREE.MeshPhysicalMaterial({ color: hex, roughness: 0.42, sheen: 0.4, sheenColor: new THREE.Color(0xffffff), clearcoat: 0.25, clearcoatRoughness: 0.5, bumpMap: pufferBump, bumpScale: 0.7 })
    : new THREE.MeshStandardMaterial({ color: hex, roughness: rough, bumpMap: kind === "knit" ? knitBump : weave, bumpScale: kind === "knit" ? 1.4 : 0.35 }); m.userData.kind = kind; return m; };
  const MP = {
    skin: skinMat(0xc99a80),
    hair: hairMat(0x2b1d14),
    beard: new THREE.MeshStandardMaterial({ color: 0x3a2a1e, roughness: 0.9, bumpMap: strands, bumpScale: 1.2 }),
    eye: new THREE.MeshPhysicalMaterial({ color: 0x2a1a10, roughness: 0.1, clearcoat: 1 }),
    sclera: new THREE.MeshPhysicalMaterial({ color: 0xf4efe8, roughness: 0.25, clearcoat: 0.6 }),
    glint: new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }),
    mouth: new THREE.MeshStandardMaterial({ color: 0x3a1410, roughness: 0.8 }),
    lips: new THREE.MeshStandardMaterial({ color: 0x8a2f32, roughness: 0.45 }),
    shoe: new THREE.MeshPhysicalMaterial({ color: 0x2a1a10, roughness: 0.35, clearcoat: 0.7 }),
    sneaker: new THREE.MeshStandardMaterial({ color: 0xeeeeea, roughness: 0.6 }),
    rims: new THREE.MeshStandardMaterial({ color: 0x1c1614, roughness: 0.35, metalness: 0.3 }),
    goldRims: new THREE.MeshStandardMaterial({ color: 0xc9a15a, roughness: 0.3, metalness: 0.9 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xd9a74a, roughness: 0.28, metalness: 0.95 }),
    pearl: new THREE.MeshPhysicalMaterial({ color: 0xf6efe4, roughness: 0.18, clearcoat: 1, sheen: 0.6, sheenColor: new THREE.Color(0xffe8f0) }),
    greyMous: new THREE.MeshStandardMaterial({ color: 0xbdb6ac, roughness: 0.9, bumpMap: strands, bumpScale: 1.2 }),
    phone: new THREE.MeshPhysicalMaterial({ color: 0x1b1b1f, roughness: 0.25, metalness: 0.6, clearcoat: 1 }),
  };
  const M = MP;
  const buzzMat = () => new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.92, bumpMap: fuzz, bumpScale: 0.9 });
  /* the party hat's stripes + the paper crown's zig-zag */
  const hatTex = (a, b) => canvasTex(256, 256, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); g.fillStyle = b; for (let k = -4; k < 12; k++) { g.beginPath(); g.moveTo(k * 40, h); g.lineTo(k * 40 + 18, h); g.lineTo(k * 40 + 18 + 120, 0); g.lineTo(k * 40 + 120, 0); g.fill(); } const r = rng(5); for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(255,255,255,.85)"; g.beginPath(); g.arc(r() * w, r() * h, 3 + r() * 3, 0, 7); g.fill(); } });
  const crownAlpha = canvasTex(512, 128, (g, w, h) => { g.fillStyle = "#000"; g.fillRect(0, 0, w, h); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(0, h); const n = 8; for (let i = 0; i <= n; i++) { const x = (i / n) * w; g.lineTo(x, i % 2 ? 6 : 58); } g.lineTo(w, h); g.fill(); }, { linear: true });
  const crownMat = new THREE.MeshStandardMaterial({ color: 0xe2b24f, roughness: 0.32, metalness: 0.85, alphaMap: crownAlpha, alphaTest: 0.5, transparent: false, side: THREE.DoubleSide });

  /* ---------- the series kit (pet-minuta/lib/shop3d.js, verbatim but for o.jaw + o.mouthMat) ---------- */
  function setLimb(m, a, b, len0) { const d = new THREE.Vector3().subVectors(b, a), len = d.length(); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); m.scale.set(1, len / len0, 1); }
  function capsuleBetween(a, b, r, mat, parent) {
    const d = new THREE.Vector3().subVectors(b, a), len = d.length();
    const m = mesh(new THREE.CapsuleGeometry(r, Math.max(0.001, len), 8, 16), mat, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, parent);
    m.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); return m;
  }
  const MOUTH_OPEN = new THREE.MeshStandardMaterial({ map: canvasTex(128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h * 0.44, 3, w / 2, h / 2, w / 2);
    gr.addColorStop(0, "#080202"); gr.addColorStop(0.6, "#1a0605"); gr.addColorStop(0.82, "#2a100d"); gr.addColorStop(0.94, "#4a2a22"); gr.addColorStop(1, "rgba(74,42,34,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(w / 2, h / 2, w / 2, 0, Math.PI * 2); g.fill(); }), transparent: true, roughness: 0.95, metalness: 0,
    polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, depthWrite: false });
  // v11: the eyelids = the skin a touch darker, matte, no sheen (the sheen caught the light: a pale crescent over the eyes in the close-up)
  const _lidMats = new Map();
  const lidMat = (SK) => { if (!_lidMats.has(SK)) _lidMats.set(SK, new THREE.MeshStandardMaterial({ color: SK.color.clone().multiplyScalar(0.9), roughness: 0.8 })); return _lidMats.get(SK); };
  /* od-6-do-23 v4 (user: "I don't like the round ball nose"): a sculpted nose for Kenan — ONLY the nose changes, the rest of his glasovna
     head stays identical. One smooth piece (a deformed sphere, sunk into the face so it grows out of it): a narrow bridge rising from
     between the brows, widening + coming forward to a rounded, defined tip that tucks under; two soft nostril wings beside the tip. */
  function makeNose(HD, SK) {
    const g = new THREE.SphereGeometry(1, 48, 40), P = g.attributes.position;
    const Y0 = 0.148, Y1 = 0.083, ZB = 0.094;   // top of the bridge (between the brows), bottom of the tip, the sunk-in back plane
    for (let i = 0; i < P.count; i++) {
      const ux = P.getX(i), uy = P.getY(i), uz = P.getZ(i);
      const t = (1 - uy) / 2;                                   // 0 = the top of the bridge … 1 = under the tip
      const back = 1 - (uz + 1) / 2;                            // 1 at the back (against the face) … 0 at the front ridge
      const flare = 0.0072 * Math.exp(-(((t - 0.86) / 0.085) ** 2)) * Math.pow(back, 1.4);   // the nostril wings, grown out of the same mesh
      const w = 0.0066 + 0.0066 * Math.pow(t, 1.3) + 0.0022 * Math.exp(-(((t - 0.82) / 0.1) ** 2)) + flare;   // narrow bridge → a rounder tip
      const tip = Math.exp(-(((t - 0.8) / 0.16) ** 2));
      const d = 0.0135 + 0.0135 * Math.pow(t, 1.5) * (t > 0.86 ? 1 - (t - 0.86) / 0.14 * 0.55 : 1) + 0.003 * tip;   // forward depth
      P.setXYZ(i, ux * w, lerp(Y0, Y1, t), ZB + (uz + 1) / 2 * d);
    }
    g.computeVertexNormals();
    mesh(g, SK, 0, 0, 0, HD);
  }
  /* KENAN's head = the glasovna head, byte for byte (od-6-do-23 v3, user: "our barber must look like he always did"). The v2 one-mesh
     head (below) is for the CLIENTS only. */
  function makeHead(parent, o = {}) {
    const SK = o.skin || M.skin, HR = o.hair || M.hair, BD = o.beard === false ? null : M.beard;
    const HD = new THREE.Group(); parent.add(HD);
    // v9: ONE head mesh (the skull and the jaw were two spheres: a visible seam line across the face) — a smooth union of the two
    // ellipsoids, sampled along rays from the skull's centre, so the cheeks flow into the jaw with no crease
    {
      const O = v3(0, 0.11, 0), RA = v3(0.105 * 0.92, 0.105 * 1.08, 0.105), CB = v3(0, 0.055, 0.02), RB = v3(0.085 * 0.95, 0.085 * 0.8, 0.085 * 0.95);
      const g = new THREE.SphereGeometry(1, 72, 54), Pp = g.attributes.position, d = new THREE.Vector3(), oc = new THREE.Vector3().subVectors(O, CB);
      for (let i = 0; i < Pp.count; i++) {
        d.set(Pp.getX(i), Pp.getY(i), Pp.getZ(i)).normalize();
        const tA = 1 / Math.sqrt((d.x / RA.x) ** 2 + (d.y / RA.y) ** 2 + (d.z / RA.z) ** 2);
        const a = (d.x / RB.x) ** 2 + (d.y / RB.y) ** 2 + (d.z / RB.z) ** 2, b = 2 * (oc.x * d.x / RB.x ** 2 + oc.y * d.y / RB.y ** 2 + oc.z * d.z / RB.z ** 2);
        const cc = (oc.x / RB.x) ** 2 + (oc.y / RB.y) ** 2 + (oc.z / RB.z) ** 2 - 1, disc = b * b - 4 * a * cc;
        const tB = disc > 0 ? (-b + Math.sqrt(disc)) / (2 * a) : 0, k = 0.014;
        const r = (tA + tB + Math.sqrt((tA - tB) ** 2 + k * k)) / 2;   // a smooth max (no crease)
        Pp.setXYZ(i, d.x * r, d.y * r, d.z * r);
      }
      g.computeVertexNormals();
      mesh(g, SK, O.x, O.y, O.z, HD);
    }
    if (BD) {
      const beard = mesh(new THREE.SphereGeometry(0.089, 32, 24, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), BD, 0, 0.06, 0.02, HD); beard.scale.set(0.96, 0.85, 0.98);
      const mo = mesh(new THREE.CapsuleGeometry(0.009, 0.05, 4, 12), BD, 0, 0.082, 0.1055, HD); mo.rotation.z = Math.PI / 2; mo.scale.set(1, 1, 0.8);
    }
    // v8 (user: "the hair has a few different layers… make it ONE layer, like a buzz cut"): one smooth shell that hugs the skull
    // (same centre + ellipsoid as the skull, 3.5 mm proud), the hairline high at the front, lower over the ears and the nape (a sphere
    // cap tilted back BEFORE the skull's scale, so it stays concentric); the colour softens toward the skin at the edge (a natural
    // hairline), a fine short-hair texture (bump). No quiff, no side pieces.
    {
      const R = 0.1066, TE = 1.37, TILT = -0.394;   /* v11: the shell ENDS at the hairline (its skin-coloured fringe rendered without the skin's sheen: an orange band) */   // cap edge angle + tilt: front edge y' ≈ 0.51 R (above the brows), nape ≈ −0.25 R
      const g = new THREE.SphereGeometry(R, 56, 30, 0, Math.PI * 2, 0, TE);
      const P = g.attributes.position, col = [], base = new THREE.Color(o.buzz || 0x150e09), sk = SK.color.clone();
      for (let i = 0; i < P.count; i++) { const yn = P.getY(i) / R, edge = clamp((0.3 - yn) / 0.1); const cc = base.clone().lerp(sk, 0.02 + 0.38 * Math.pow(edge, 1.3)); /* v11: a crisp, narrow hairline (the wide fade read as a pale band) */ col.push(cc.r, cc.g, cc.b); }   // v9: the hairline fades INTO the skin (no hard cap edge)
      g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
      g.rotateX(TILT);
      const hair = mesh(g, buzzMat(), 0, 0.11, 0, HD); hair.scale.set(0.92, 1.08, 1.0);
    }
    [-1, 1].forEach((s) => { const ear = mesh(new THREE.SphereGeometry(0.022, 16, 12), SK, s * 0.098, 0.1, -0.005, HD); ear.scale.set(0.45, 1, 0.8); });
    makeNose(HD, SK);   // v4: the sculpted nose (was a ball: SphereGeometry 0.02 at 0, 0.098, 0.103)
    // eyes: dark glossy dots that squash shut (scale.y = openness); the upper lid = a skin lid that slides down over each eye;
    // brows that sink as he gets sleepy and jump when he jolts awake
    const eyes = [], lids = [], brows = [];
    [-1, 1].forEach((s) => {
      { const E = new THREE.Group(); E.position.set(s * 0.034, 0.122, 0.094); HD.add(E);   // v5: real eyes (white + iris + a catchlight)
        mesh(new THREE.SphereGeometry(0.0125, 20, 14), M.sclera, 0, 0, 0, E, false).scale.set(1, 0.8, 0.5);
        mesh(new THREE.SphereGeometry(0.0074, 18, 12), M.eye, 0, -0.0005, 0.0056, E, false).scale.set(1, 1, 0.45);
        mesh(new THREE.SphereGeometry(0.0019, 8, 6), M.glint, 0.0026, 0.0026, 0.0092, E, false);
        eyes.push(E); }
      const lid = mesh(new THREE.SphereGeometry(0.0135, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), lidMat(SK), s * 0.034, 0.122, 0.092, HD, false);
      lid.rotation.x = -Math.PI / 2; lid.userData.s = s; lids.push(lid);
      const br = mesh(rbox(0.032, 0.008, 0.01, 0.003), o.brow || M.beard, s * 0.036, 0.145, 0.096, HD, false); br.rotation.z = s * -0.12; br.userData.s = s; br.userData.y0 = 0.145; br.userData.rz0 = 0; brows.push(br);
    });
    // the mouth: a soft smile (a torus arc) and an open mouth (a dark oval: the yawn / the snore)
    // v9 (user: "the barber's mouth can be seen through the beard"): the mouth sits IN FRONT of the beard (a few mm proud of its
    // surface, below the moustache, flattened like a decal) — the beard never cuts through it, the moustache stays in front of it
    const MY = BD ? 0.064 : 0.069, MZ = BD ? 0.1095 : 0.1063;   // v10: the client's mouth sat 2.5 mm INSIDE his face (only the smile's ends showed: "fangs")
    const smile = mesh(new THREE.TorusGeometry(0.016, 0.0034, 8, 24, Math.PI), M.mouth, 0, MY + 0.006, MZ, HD, false); smile.rotation.z = Math.PI; smile.scale.z = 0.35;
    // v10 (user: the open mouth read as a RED BALL sticking out of the beard): a flat, recessed-looking opening — a dark oval decal
    // (black-brown core → a soft lip edge) lying on the beard's surface, no volume, drawn over the beard (polygon offset, no z-fight)
    const open = mesh(new THREE.CircleGeometry(0.0145, 40), MOUTH_OPEN, 0, MY - 0.002, BD ? 0.1083 : 0.1057, HD, false); open.scale.set(1, 0.2, 1); open.renderOrder = 2;
    // v5: a neutral mouth (a soft line) when he is neither smiling nor yawning
    const neutral = mesh(new THREE.CapsuleGeometry(0.0028, 0.02, 4, 10), M.mouth, 0, MY, MZ, HD, false); neutral.rotation.z = Math.PI / 2; neutral.scale.set(1, 1, 0.55);
    eyes.forEach((e) => (e.userData.p = e.position.clone()));
    return { HD, eyes, lids, brows, smile, open, neutral, lidBase: 0 };
  }
  /* od-6-do-23 v2 (user: "the hair reads as a separate cap on the skull, the nose is a ball, the face looks odd"): the WHOLE head is
     ONE mesh now. The skull + jaw union (as v9), sculpted by displacement along the rays: a real nose (a bridge that grows out of the
     brow, a rounded tip, two nostril wings), shallow eye sockets under a soft brow ridge. The buzz cut + the beard are PAINTED onto that
     same mesh (vertex colours, soft hairline / beard line, a few mm of volume) — no shell, no cap edge, nothing floating. Ears are
     proper ear shapes (rim + a darker bowl), angled back. Eyes sit IN the sockets (placed from the sculpted surface), relaxed lids. */
  const SCLERA2 = new THREE.MeshStandardMaterial({ color: 0xece6dc, roughness: 0.38 }), BROW2 = new THREE.MeshStandardMaterial({ color: 0x1c130c, roughness: 0.9 });
  function makeHeadClient(parent, o = {}) {
    const SK = o.skin || M.skin, BD = o.beard !== false, STB = BD ? 0 : (o.stubble || 0);
    const HD = new THREE.Group(); parent.add(HD);
    const skinC = SK.color.clone(), hairC = new THREE.Color(o.buzz || 0x120c08), beardC = new THREE.Color(0x1f150e);
    const sst = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
    const gauss = (x, s) => Math.exp(-(x / s) * (x / s));
    const O = v3(0, 0.11, 0), RA = v3(0.105 * 0.92, 0.105 * 1.08, 0.105), CB = v3(0, 0.055, 0.02), RB = v3(0.085 * 0.95 * (o.jaw || 1), 0.085 * 0.8 * (o.jaw || 1), 0.085 * 0.95 * (o.jaw || 1));
    const oc = new THREE.Vector3().subVectors(O, CB);
    const base = (d) => {   // the smooth skull ∪ jaw radius along the unit direction d (from O)
      const tA = 1 / Math.sqrt((d.x / RA.x) ** 2 + (d.y / RA.y) ** 2 + (d.z / RA.z) ** 2);
      const a = (d.x / RB.x) ** 2 + (d.y / RB.y) ** 2 + (d.z / RB.z) ** 2, b = 2 * (oc.x * d.x / RB.x ** 2 + oc.y * d.y / RB.y ** 2 + oc.z * d.z / RB.z ** 2);
      const cc = (oc.x / RB.x) ** 2 + (oc.y / RB.y) ** 2 + (oc.z / RB.z) ** 2 - 1, disc = b * b - 4 * a * cc;
      const tB = disc > 0 ? (-b + Math.sqrt(disc)) / (2 * a) : 0, k = 0.014;
      return (tA + tB + Math.sqrt((tA - tB) ** 2 + k * k)) / 2;
    };
    // the hairline (HD y) as a function of the angle round the head (0 = the face, ±π/2 = over the ears, π = the nape)
    const hairY = (phi, x) => { const a = Math.abs(phi);
      return a < Math.PI / 2 ? lerp(0.163 + 0.012 * (Math.abs(x) / 0.07) ** 2, 0.128, sst(0.35, 1.45, a)) : lerp(0.13, 0.05, sst(Math.PI / 2, Math.PI * 0.86, a)); };
    // the beard line (cheek → sideburn); the beard lives in front of the ears only
    const beardY = (phi) => { const a = Math.abs(phi); return a < 0.3 ? lerp(0.083, 0.078, a / 0.3) : a < 0.62 ? lerp(0.078, 0.071, (a - 0.3) / 0.32) : a < 1.0 ? lerp(0.071, 0.088, (a - 0.62) / 0.38) : lerp(0.088, 0.15, sst(1.0, 1.42, a)); };
    const g = new THREE.SphereGeometry(1, 168, 126), P = g.attributes.position, d = new THREE.Vector3(), col = [], PAINT = [];
    for (let i = 0; i < P.count; i++) {
      d.set(P.getX(i), P.getY(i), P.getZ(i)).normalize();
      let r = base(d);
      const x = d.x * r, y = O.y + d.y * r, z = d.z * r, ax = Math.abs(x), phi = Math.atan2(x, z), front = sst(0.35, 0.7, d.z);
      // the nose: a bridge from between the brows (narrow) widening to a rounded tip, the underside tucks back; two nostril wings
      if (front > 0) {
        const w = lerp(0.0075, 0.0125, sst(0.132, 0.096, y));
        const prof = y > 0.134 ? 0 : y > 0.094 ? lerp(0.003, 0.025, Math.pow((0.134 - y) / 0.04, 1.35)) : y > 0.08 ? 0.025 * (1 - sst(0.094, 0.08, y)) : 0;
        let nose = prof * gauss(ax, w);
        nose += 0.011 * gauss(ax - 0.0145, 0.0068) * gauss(y - 0.0865, 0.0062);   // the wings
        // the brow ridge + the eye sockets
        nose += 0.0028 * gauss(y - 0.139, 0.008) * (1 - sst(0.05, 0.075, ax)) - 0.0042 * gauss(ax - 0.034, 0.015) * gauss(y - 0.12, 0.011);
        // the cheekbones (a soft fullness under the eyes, out to the side)
        nose += 0.0025 * gauss(ax - 0.052, 0.018) * gauss(y - 0.098, 0.014);
        r += nose * front;
      }
      // paint: the buzz cut (soft hairline) + the beard (soft line, a little volume, thinner round the mouth)
      const hy = hairY(phi, x);
      let hm = sst(hy - 0.004, hy + 0.009, y);
      // o.bald: an old man's horseshoe: the crown + the receded front are skin, grey hair stays round the sides + the back
      if (o.noHair) hm = 0;
      if (o.bald) hm *= 1 - Math.max(sst(0.6, 0.76, d.y), sst(0.12, 0.45, d.z) * sst(0.32, 0.55, d.y));
      let bm = 0;
      if ((BD || STB) && Math.abs(phi) < 1.5) {
        const by = beardY(phi);
        bm = (1 - sst(by - 0.006, by + 0.004, y)) * (1 - sst(1.36, 1.5, Math.abs(phi)));
        if (Math.abs(phi) > 1.0) bm = Math.max(bm, (1 - sst(1.36, 1.5, Math.abs(phi))) * sst(0.06, 0.07, y) * (1 - sst(hy - 0.004, hy + 0.004, y)) * sst(1.0, 1.15, Math.abs(phi)));
        // the lips stay clear: a small skin gap round the mouth opening
        const lip = gauss(x, 0.014) * gauss(y - 0.0575, 0.003) * front;
        bm *= 1 - 0.6 * lip;
        if (BD) r += 0.0042 * bm * (1 - 0.7 * gauss(x, 0.02) * gauss(y - 0.063, 0.008));
        else bm *= STB * 0.36;   // v3: o.stubble (0…1): a painted shadow of a beard, no volume
      }
      r += 0.0012 * hm;
      P.setXYZ(i, d.x * r, d.y * r, d.z * r);
      const nostril = front * gauss(ax - 0.0085, 0.005) * gauss(y - 0.0815, 0.003);   // the nostrils (a shadowed tuck under the tip)
      const cc = skinC.clone().multiplyScalar(1 - 0.45 * nostril).lerp(hairC, 0.93 * hm * (o.paint ?? 1)).lerp(beardC, 0.95 * bm);
      col.push(cc.r, cc.g, cc.b);
      PAINT.push(hm, bm, nostril);
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    g.computeVertexNormals();
    const HM = SK.clone(); HM.color.set(0xffffff); HM.vertexColors = true; HM.sheen = 0; HM.roughness = o.shiny ? 0.26 : 0.7; HM.specularIntensity = o.shiny ? 0.9 : 0.3; if (o.shiny) { HM.clearcoat = 0.6; HM.clearcoatRoughness = 0.25; }   // (no sheen: its skin-pink rim light ignored the painted hair and turned the buzz cut tan)
    const skull = mesh(g, HM, O.x, O.y, O.z, HD);
    /* 37 frizura: repaint the scalp (k = how dark the painted buzz cut is: 1 = a fresh buzz, ~0.3 = shaved, stubble only) */
    let paintK = o.paint ?? 1;
    const setPaint = (k) => { if (Math.abs(k - paintK) < 1e-4) return; paintK = k; const C = g.attributes.color, cc = new THREE.Color();
      for (let i = 0; i < P.count; i++) { const hm = PAINT[3 * i], bm = PAINT[3 * i + 1], ns = PAINT[3 * i + 2];
        cc.copy(skinC).multiplyScalar(1 - 0.45 * ns).lerp(hairC, 0.93 * hm * k).lerp(beardC, 0.95 * bm); C.setXYZ(i, cc.r, cc.g, cc.b); }
      C.needsUpdate = true; };
    /* 37 frizura: real HAIR with a length (o.hairLen, metres of volume). ONE shell, no layers, no edge: it is the same smooth skull
       surface pushed out where the hair grows and sunk 6 mm INTO the head everywhere else, so it grows out of the scalp along a soft
       hairline. Thicker on top, a soft fringe falling over the forehead (deeper the longer it is), messy tufts (seeded noise ×
       o.messy). setHair(L) re-shapes it for every visit (shorter each Saturday); L = 0 hides it (the painted buzz cut shows). */
    let shell = null, hairL = -1;
    const SHV = 140, SHH = 100;
    const setHair = (L) => {
      if (Math.abs(L - hairL) < 1e-5) return; hairL = L;
      if (!(L > 0.0005)) { if (shell) shell.visible = false; return; }
      if (!shell) { shell = mesh(new THREE.SphereGeometry(1, SHV, SHH), o.hairM || hairMat(o.buzz || 0x2a1c12), O.x, O.y, O.z, HD); shell.material.side = THREE.FrontSide; }
      shell.visible = true;
      const SP = shell.geometry.attributes.position, mess = o.messy ?? 0.5, dd = new THREE.Vector3(), u = new THREE.SphereGeometry(1, SHV, SHH).attributes.position;
      for (let i = 0; i < SP.count; i++) {
        dd.set(u.getX(i), u.getY(i), u.getZ(i)).normalize();
        const r = base(dd), x = dd.x * r, y = O.y + dd.y * r, phi = Math.atan2(x, dd.z * r), front = sst(0.35, 0.7, dd.z);
        const hyS = hairY(phi, x) - 0.75 * L * gauss(phi, 0.62) + 0.004;
        const m = sst(hyS - 0.003, hyS + 0.012, y);
        const top = sst(-0.15, 0.85, dd.y);
        let n = 1.1 * Math.sin(dd.x * 9.1 + 1.7) * Math.sin(dd.y * 7.3 + 0.4) * Math.sin(dd.z * 8.7 + 2.9) + 0.35 * Math.sin(dd.x * 21 + dd.z * 17 + 0.5) * Math.sin(dd.y * 19 + 1.1);
        // soft clumps (low frequency, rounded), not spikes: thick hair that has grown out, a little messy on top
        n = 0.75 * n + 0.6 * Math.pow(Math.max(0, Math.sin(dd.x * 11 + 3.1) * Math.sin(dd.z * 10 + 0.7) * Math.sin(dd.y * 6 + 0.2)), 1.5) * top;
        n = clamp(n, -0.45, 0.8);
        const vol = L * (0.32 + 0.68 * top) * (1 + mess * n) * (1 - 0.35 * front * (1 - top));
        const rr = r + (0.0016 + vol) * m - 0.006 * (1 - m);
        SP.setXYZ(i, dd.x * rr, dd.y * rr, dd.z * rr);
      }
      SP.needsUpdate = true; shell.geometry.computeVertexNormals(); shell.geometry.computeBoundingSphere();
    };
    if (o.hairLen) setHair(o.hairLen);
    // the sculpted surface's front z at (x, y) (HD coords): eyes, brows + the mouth are placed ON it
    const surfZ = (sx, sy) => { let best = -1, bd = 1e9; for (let i = 0; i < P.count; i++) { const px = P.getX(i), py = P.getY(i) + O.y, pz = P.getZ(i); if (pz < 0.05) continue; const dd = (px - sx) ** 2 + (py - sy) ** 2; if (dd < bd) { bd = dd; best = pz; } } return best; };
    // the ears: a rim (a flattened, tilted ellipsoid) + a darker bowl, angled back, the lobe a touch lower
    [-1, 1].forEach((s) => {
      const E = new THREE.Group(); E.position.set(s * 0.097, 0.106, -0.014); E.rotation.set(0.12, s * 0.5, s * 0.1); HD.add(E);
      mesh(new THREE.SphereGeometry(0.028, 24, 18), SK, s * 0.008, 0, 0, E).scale.set(0.36, 1.0, 0.64);
      mesh(new THREE.SphereGeometry(0.015, 18, 12), lidMat(SK), s * 0.0125, 0.002, 0.003, E, false).scale.set(0.25, 1.05, 0.68);
    });
    const eyes = [], lids = [], brows = [];
    const EY = 0.118, EX = 0.033, ez = surfZ(EX, EY);
    [-1, 1].forEach((s) => {
      { const E = new THREE.Group(); E.position.set(s * EX, EY, ez - 0.0035); HD.add(E);
        mesh(new THREE.SphereGeometry(0.0122, 20, 14), SCLERA2, 0, 0, 0, E, false).scale.set(1, 0.8, 0.5);
        mesh(new THREE.SphereGeometry(0.0068, 18, 12), M.eye, 0, -0.0006, 0.0061, E, false).scale.set(1, 1, 0.42);
        mesh(new THREE.SphereGeometry(0.0015, 8, 6), M.glint, 0.0022, 0.0018, 0.0093, E, false);
        eyes.push(E); }
      const lid = mesh(new THREE.SphereGeometry(0.0138, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), lidMat(SK), s * EX, EY, ez - 0.0055, HD, false);
      lid.rotation.x = -Math.PI / 2; lid.userData.s = s; lids.push(lid);
      const bz = surfZ(s * 0.035, 0.137);
      const br = mesh(new THREE.CapsuleGeometry(0.0042, 0.022, 4, 10), o.brow || BROW2, s * 0.035, 0.137, bz + 0.001, HD, false); br.rotation.z = Math.PI / 2 + s * -0.12; br.scale.set(1, 1, 0.5); br.userData.s = s; br.userData.y0 = 0.137; br.userData.rz0 = Math.PI / 2; brows.push(br);
    });
    const MY = 0.0625, MZ = surfZ(0, MY) + 0.0012;
    const smile = mesh(new THREE.TorusGeometry(0.015, 0.0031, 8, 24, Math.PI), o.mouthMat || M.mouth, 0, MY + 0.0055, MZ, HD, false); smile.rotation.z = Math.PI; smile.scale.z = 0.35;
    const open = mesh(new THREE.CircleGeometry(0.0145, 40), MOUTH_OPEN, 0, MY - 0.002, MZ - 0.0008, HD, false); open.scale.set(1, 0.2, 1); open.renderOrder = 2;
    const neutral = mesh(new THREE.CapsuleGeometry(0.0026, 0.019, 4, 10), o.mouthMat || M.mouth, 0, MY, MZ, HD, false); neutral.rotation.z = Math.PI / 2; neutral.scale.set(1, 1, 0.55);
    if (o.fullLips) { neutral.scale.set(1.5, 1.08, 0.75); const lw = mesh(new THREE.SphereGeometry(0.0085, 16, 10), o.mouthMat || M.mouth, 0, MY - 0.0030, MZ - 0.0040, HD, false); lw.scale.set(1.0, 0.3, 0.32); }   // v3: women: a fuller mouth (a soft lower lip)
    eyes.forEach((e) => (e.userData.p = e.position.clone()));
    /* dedo-hamo: an old man's white moustache (a soft chain of flattened ellipsoids ON the sculpted surface, between the nose and the
       mouth, thicker in the middle, drooping at the ends) + a pair of glasses (thin dark rims, a bridge, end-pieces that wrap back,
       temples to the ears). GLS is its own group so the glasses can slide up the nose. */
    if (o.mous) {
      const N = 15;
      for (let k = 0; k < N; k++) {
        const u = k / (N - 1) * 2 - 1, x = u * 0.029, y = 0.0738 - 0.0085 * u * u - 0.003 * Math.pow(Math.abs(u), 3), rr = 0.0062 * (1 - 0.45 * u * u);
        const m = mesh(new THREE.SphereGeometry(rr, 14, 10), o.mous, x, y, surfZ(x, y) + rr * 0.35, HD, false); m.scale.set(1.35, 0.95, 0.62); m.rotation.z = -0.5 * u;
      }
    }
    let GLS = null;
    if (o.glasses) {
      GLS = new THREE.Group(); HD.add(GLS);
      const GZ = ez + 0.0125, nz = surfZ(0, 0.121) + 0.003, rod = (a, b, r = 0.0014) => capsuleBetween(a, b, r, o.glasses, GLS);
      [-1, 1].forEach((s) => {
        const rim = mesh(new THREE.TorusGeometry(0.0175, 0.0017, 8, 48), o.glasses, s * 0.0355, 0.1195, GZ, GLS, false); rim.scale.set(1.18, 0.84, 1);
        rod(v3(s * 0.0565, 0.1215, GZ - 0.001), v3(s * 0.093, 0.123, GZ - 0.04));
        rod(v3(s * 0.093, 0.123, GZ - 0.04), v3(s * 0.1, 0.118, -0.03));
      });
      rod(v3(-0.0145, 0.1225, Math.max(GZ, nz)), v3(0.0145, 0.1225, Math.max(GZ, nz)));
    }
    /* 37 frizura: eyelashes (a fine dark arc on each upper lid's rim, it blinks with the lid, a small flick at the outer corner) */
    if (o.lashes) lids.forEach((lid) => { const s = lid.userData.s;
      const a = mesh(new THREE.TorusGeometry(0.0141, 0.0011, 6, 28, Math.PI), o.lashes, 0, 0.0004, 0, lid, false); a.rotation.x = Math.PI / 2; a.scale.set(1.04, 1.04, 1);
      const fl = mesh(new THREE.CapsuleGeometry(0.0008, 0.0045, 3, 6), o.lashes, s * 0.0138, 0.001, 0.003, lid, false); fl.rotation.set(0, 0, s * -0.9); });
    /* 37 frizura: blush (two soft pink discs on the cheeks; opacity driven per frame through blushMat) */
    let blushMat = null;
    if (o.blush) {
      blushMat = new THREE.MeshBasicMaterial({ map: canvasTex(64, 64, (gg) => { const gr = gg.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)"); gg.fillStyle = gr; gg.fillRect(0, 0, 64, 64); }),
        color: new THREE.Color(o.blush), transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
      [-1, 1].forEach((s) => { const bx = s * 0.047, by = 0.094, bz = surfZ(bx, by); const b = mesh(new THREE.CircleGeometry(0.019, 24), blushMat, bx, by, bz + 0.0012, HD, false); b.rotation.y = s * 0.55; b.scale.set(1.25, 0.8, 1); b.renderOrder = 3; });
    }
    return { HD, eyes, lids, brows, smile, open, neutral, skull, lidBase: 0.7, ez, GLS, setHair, setPaint, blushMat, get shell() { return shell; } };
  }
  /* v9 (user: "the hand holding the clippers looks bad; on the other hand the thumb doesn't look good"): a real hand. A palm, four
     fingers with three bones each (index → pinky, the index next to the thumb), a two-bone thumb that OPPOSES on the palm side.
     (v8 bug: the thumb sat on the pinky side — mirrored.) Local frame: +z = the fingers, +y = the back of the hand, the thumb on
     −side·x (side −1 = his right hand). grip: 0 = an open, relaxed hand (the thumb alongside the index) … 1 = a power grip around a
     tool lying across the palm (the fingers wrap it, the thumb presses from the other side, pointing along it). */
  function makeHand(parent, side, sc = 1, SKM = M.skin) {
    const Hd = new THREE.Group(); parent.add(Hd);
    const IN = new THREE.Group(); IN.scale.setScalar(sc); Hd.add(IN);
    const palm = mesh(rbox(0.074, 0.03, 0.088, 0.013, 5), SKM, 0, 0, 0.044, IN); palm.scale.set(1, 1, 1);
    mesh(new THREE.SphereGeometry(0.03, 20, 14), SKM, -side * 0.02, -0.004, 0.022, IN).scale.set(0.75, 0.55, 1.05);   // the thumb's ball (thenar)
    const fingers = [];
    [[-0.026, 0.038], [-0.009, 0.043], [0.008, 0.041], [0.025, 0.033]].forEach(([x, len], i) => {
      const r = [0.0088, 0.009, 0.0086, 0.0078][i];
      const K1 = new THREE.Group(); K1.position.set(x * side, -0.001, 0.084 - (i === 3 ? 0.006 : 0)); IN.add(K1);
      const seg = (G, l, rr) => { const m = mesh(new THREE.CapsuleGeometry(rr, l, 5, 12), SKM, 0, 0, l / 2, G); m.rotation.x = Math.PI / 2; };
      const l1 = len * 0.45, l2 = len * 0.31, l3 = len * 0.24;
      seg(K1, l1, r);
      const K2 = new THREE.Group(); K2.position.z = l1; K1.add(K2); seg(K2, l2, r * 0.94);
      const K3 = new THREE.Group(); K3.position.z = l2; K2.add(K3); seg(K3, l3, r * 0.88);
      fingers.push({ K: K1, K2, K3, i });
    });
    const TH = new THREE.Group(); TH.position.set(-side * 0.03, -0.008, 0.02); IN.add(TH);
    { const m = mesh(new THREE.CapsuleGeometry(0.0105, 0.026, 5, 12), SKM, 0, 0, 0.016, TH); m.rotation.x = Math.PI / 2; }
    const T2 = new THREE.Group(); T2.position.z = 0.03; TH.add(T2);
    { const m = mesh(new THREE.CapsuleGeometry(0.0098, 0.018, 5, 12), SKM, 0, 0, 0.012, T2); m.rotation.x = Math.PI / 2; }
    return { Hd, IN, fingers, TH, T2, side };
  }
  const _tq = new THREE.Quaternion(), _tz = new THREE.Vector3(0, 0, 1);
  function orientHand(H, wr, dirZ, upY, curl, grip = 0) {
    const z = dirZ.clone().normalize(), x = new THREE.Vector3().crossVectors(upY, z).normalize(), y = new THREE.Vector3().crossVectors(z, x).normalize();
    H.Hd.position.copy(wr); H.Hd.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
    // the fingers: an open hand is slightly cupped, the pinky curls a bit more; the grip wraps them round the tool
    H.fingers.forEach((f) => { const k = 1 + 0.08 * f.i; f.K.rotation.set(curl * k, 0, 0); f.K2.rotation.x = curl * 1.15 * k; f.K3.rotation.x = curl * 0.75 * k;
      f.K.rotation.y = (1 - grip) * (f.i - 1.5) * 0.03 * H.side; });
    // the thumb: open = alongside the index (forward, a little out, toward the palm); grip = across the palm side, along the tool
    const s = H.side, open = new THREE.Vector3(-s * 0.3, -0.28, 0.91), hold = new THREE.Vector3(-s * 0.86, -0.42, 0.28);
    H.TH.quaternion.setFromUnitVectors(_tz, open.lerp(hold, grip).normalize());
    H.T2.rotation.set(0.25 + 0.35 * grip, 0, 0);
  }


  /* ---------- the face: eyes, lids, brows, mouth (from pet-minuta) ---------- */
  function faceSet(Hh, lid, brow, mouth, smile, eyeDX = 0, eyeDY = 0) {
    Hh.eyes.forEach((e) => { e.scale.y = Math.max(0.12, Math.min(1.15, lid)); e.position.set(e.userData.p.x + eyeDX * 0.006, e.userData.p.y + eyeDY * 0.005, e.userData.p.z); });
    Hh.lids.forEach((l) => { l.rotation.x = -Math.PI / 2 + (Hh.lidBase + (1 - Hh.lidBase) * (1 - Math.min(1, lid))) * 1.45; });
    Hh.brows.forEach((b) => { b.position.y = b.userData.y0 + 0.006 * brow; b.rotation.z = b.userData.rz0 + b.userData.s * (-0.12 + 0.25 * Math.min(0, brow) * -1); });
    Hh.open.scale.set(1 - 0.45 * clamp(mouth - 0.6, 0, 1) - 0.2 * mouth, 0.15 + 1.15 * mouth, 0.42); Hh.open.visible = mouth > 0.04;
    Hh.smile.visible = smile > 0.05 && mouth <= 0.04; Hh.smile.rotation.z = Math.PI; Hh.smile.scale.set(0.8 + 0.2 * smile, smile, 0.55);
    Hh.neutral.visible = smile <= 0.05 && mouth <= 0.04;
  }
  const blink = (t, per, ph) => (((t + ph) % per) < 0.12 ? 0.1 : 1);

  /* ---------- women's hair: a shell over the skull (its front edge above the brows) + a side sweep; a bob to the jaw, long hair
     to the shoulders (open in front of the face), a bun ---------- */
  function addHair(H, style, mat) {
    const HD = H.HD;
    const R = 0.1165, g = new THREE.SphereGeometry(R, 56, 28, 0, Math.PI * 2, 0, 1.52); g.rotateX(-0.42);
    mesh(g, mat, 0, 0.112, -0.002, HD).scale.set(0.95, 1.08, 1.04);
    const sw = mesh(new THREE.SphereGeometry(0.06, 28, 18), mat, -0.03, 0.198, 0.058, HD); sw.scale.set(1.3, 0.42, 0.85); sw.rotation.set(0.35, 0, 0.32);
    if (style === "bob" || style === "long") {
      const len = style === "bob" ? 0.11 : 0.3, r0 = 0.112, r1 = style === "bob" ? 0.124 : 0.13;
      const cg = new THREE.CylinderGeometry(r0, r1, len, 56, 10, true, 1.0, Math.PI * 2 - 2.0), P = cg.attributes.position;
      for (let i = 0; i < P.count; i++) {
        const x = P.getX(i), y = P.getY(i), z = P.getZ(i), u = (len / 2 - y) / len;   // 0 at the top … 1 at the ends
        const a = Math.atan2(x, z);
        let k = 1;
        if (style === "bob") k = 1 - 0.07 * Math.pow(u, 3);                                   // the ends curl in
        else k = 1 + 0.025 * Math.sin(u * 9 + a * 3) * u;                                     // soft waves
        P.setXYZ(i, x * k, y, z * k * (style === "long" ? 0.92 : 1));
      }
      cg.computeVertexNormals();
      const cyl = mesh(cg, mat, 0, 0.128 - len / 2, -0.01, HD); cyl.scale.set(0.98, 1, 1);
      /* a rim along the ends (no paper-thin edge) */
      const rimG = new THREE.TorusGeometry(r1 * (style === "bob" ? 0.93 : 1), 0.006, 8, 56, Math.PI * 2 - 2.0);
      const rimM = mesh(rimG, mat, 0, 0.128 - len, -0.01, HD, false); rimM.rotation.set(Math.PI / 2, 0, Math.PI / 2 + 1.0); rimM.scale.set(0.98, style === "long" ? 0.92 : 1, 1);
    }
    if (style === "bun") {
      const cg = new THREE.CylinderGeometry(0.111, 0.113, 0.05, 48, 1, true, 1.15, Math.PI * 2 - 2.3);
      mesh(cg, mat, 0, 0.105, -0.008, HD);
      mesh(new THREE.SphereGeometry(0.05, 28, 20), mat, 0, 0.2, -0.085, HD).scale.set(1, 0.86, 0.9);
    }
  }
  function partyHat(HD, a, b, tilt = -0.18) {
    const G = new THREE.Group(); G.position.set(0.012, 0.212, -0.01); G.rotation.set(-0.14, 0, tilt); HD.add(G);
    mesh(new THREE.ConeGeometry(0.06, 0.17, 48, 1, true), new THREE.MeshStandardMaterial({ map: hatTex(a, b), roughness: 0.6, side: THREE.DoubleSide }), 0, 0.085, 0, G);
    mesh(new THREE.SphereGeometry(0.017, 16, 12), new THREE.MeshStandardMaterial({ color: 0xf6efe2, roughness: 0.95, bumpMap: fuzz, bumpScale: 2 }), 0, 0.172, 0, G);
    mesh(new THREE.TorusGeometry(0.059, 0.004, 8, 48), MP.gold, 0, 0.002, 0, G).rotation.x = Math.PI / 2;
    return G;
  }
  function crown(HD) {
    const G = new THREE.Group(); G.position.set(0, 0.222, -0.008); G.rotation.set(-0.16, 0, 0.07); HD.add(G);
    mesh(new THREE.CylinderGeometry(0.079, 0.085, 0.052, 64, 1, true), crownMat, 0, 0, 0, G);
    for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * Math.PI * 2; mesh(new THREE.SphereGeometry(0.006, 10, 8), MP.pearl, Math.sin(a) * 0.081, 0.028, Math.cos(a) * 0.081, G, false); }
    return G;
  }

  /* =====================================================================================================================
     dijaspora v3 — THE BODY KIT (user: "the details drawing are bad… everything needs to be more detailed… a lot of clipping").
     The SKELETON is unchanged (G / TOR / HP, the shoulder joints ±shX at y 0.45, LUP / LFO, the hips, P.legJ, the seated legs);
     only the SURFACES are new:
       · a sculpted torso per garment: ONE mesh lofted along side / front / back profiles (a soft-cornered ellipse in cross-section:
         shoulders rounding into the arm sockets, chest, waist, hips, the front + back flatter than the sides); the garment's detail
         is IN the geometry (puffer baffles bulging between stitch lines, rib bands, a tucked shirt's blousing) + vertex-colour
         occlusion in the creases. A solver gives the surface point + normal at any (x, y): every part sits ON it (zips, plackets,
         pockets, collars, the hood, the apron, the scarf, the necklace, the snow);
       · tapered sleeves (the garment continues on them) with a shoulder cap + an elbow ball, real cuffs; gloves;
       · tapered trousers with a knee, a hem that breaks over the shoe; winter boots / sneakers / dress shoes;
       · a ribbed beanie with a folded cuff + a fluffy pompom; a knitted scarf roll with a knot + fringed ends; a headscarf (marama).
     Pose helpers: P.pocketPose(i), P.crossArms(), P.handsToMouth(k). Deterministic (seeded noise only). */
  const sst = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
  const gss = (x, s) => Math.exp(-(x / s) * (x / s));
  const crS = (A, f) => { const n = A.length, i = Math.min(n - 2, Math.max(0, Math.floor(f))), t = clamp(f - i, 0, 1);
    const p0 = A[Math.max(0, i - 1)], p1 = A[i], p2 = A[i + 1], p3 = A[Math.min(n - 1, i + 2)], t2 = t * t, t3 = t2 * t;
    return 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3); };
  const hash3 = (x, y, z, s) => { const h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + s * 19.31) * 43758.5453; return h - Math.floor(h); };
  const vnoise = (x, y, z, s = 0) => { const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = x - xi, yf = y - yi, zf = z - zi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf); let r = 0;
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) r += hash3(xi + a, yi + b, zi + c, s) * (a ? u : 1 - u) * (b ? v : 1 - v) * (c ? w : 1 - w);
    return r * 2 - 1; };
  const V = () => new THREE.Vector3();

  /* ---------- geometry utilities ---------- */
  function ones(g, s = 1) { const n = g.attributes.position.count, c = new Float32Array(n * 3).fill(s); g.setAttribute("color", new THREE.BufferAttribute(c, 3)); return g; }
  function mergeGeos(list) {
    const pos = [], nor = [], uv = [], col = [], idx = []; let off = 0;
    for (const g of list) {
      if (!g.attributes.normal) g.computeVertexNormals();
      const P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, C = g.attributes.color;
      for (let i = 0; i < P.count; i++) { pos.push(P.getX(i), P.getY(i), P.getZ(i)); nor.push(N.getX(i), N.getY(i), N.getZ(i)); uv.push(U ? U.getX(i) : 0, U ? U.getY(i) : 0); col.push(C ? C.getX(i) : 1, C ? C.getY(i) : 1, C ? C.getZ(i) : 1); }
      if (g.index) for (let i = 0; i < g.index.count; i++) idx.push(g.index.getX(i) + off); else for (let i = 0; i < P.count; i++) idx.push(i + off);
      off += P.count;
    }
    const m = new THREE.BufferGeometry();
    m.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); m.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
    m.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); m.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); m.setIndex(idx);
    return m;
  }
  /* small static parts are merged per (parent, material): a person stays ~100 draw calls */
  function batcher() {
    const M = new Map();
    return {
      add(geo, mat, parent, pos, quat, scl) { if (pos || quat || scl) geo.applyMatrix4(new THREE.Matrix4().compose(pos || V(), quat || new THREE.Quaternion(), scl || new THREE.Vector3(1, 1, 1)));
        const k = parent.uuid + "|" + mat.uuid; if (!M.has(k)) M.set(k, { mat, parent, list: [] }); M.get(k).list.push(geo); },
      flush(shadow = true) { for (const { mat, parent, list } of M.values()) mesh(mergeGeos(list), mat, 0, 0, 0, parent, shadow); M.clear(); },
    };
  }
  const qFromTo = (a, b) => new THREE.Quaternion().setFromUnitVectors(a.clone().normalize(), b.clone().normalize());
  const Y1 = new THREE.Vector3(0, 1, 0), Z1 = new THREE.Vector3(0, 0, 1);
  /* a surface of revolution along +y (pts [[r, y]] in order of increasing arc), the seam at the back; u = metres round, v = metres along */
  function lathe(pts, segs = 32, shade) {
    const n = pts.length, g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(1e-5, r), y)), segs, Math.PI);
    const uv = g.attributes.uv, rm = pts.reduce((s, p) => s + p[0], 0) / n, C = 2 * Math.PI * Math.max(0.01, rm), col = new Float32Array((segs + 1) * n * 3);
    for (let i = 0; i <= segs; i++) for (let j = 0; j < n; j++) { const k = i * n + j, s = shade ? shade[j] : 1; uv.setXY(k, i / segs * C, pts[j][1]); col[3 * k] = col[3 * k + 1] = col[3 * k + 2] = s; }
    g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.userData.lathe = [segs, n];
    return g;
  }
  function latheNormals(g) { g.computeVertexNormals(); const [segs, n] = g.userData.lathe, N = g.attributes.normal;
    for (let j = 0; j < n; j++) { const a = j, b = segs * n + j, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1;
      N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); } return g; }
  /* close a lathe profile with round domes (hidden in a ball / a joint) */
  function capEnds(pts, sh, start, end, flat = 0.8) {
    if (start) { const [r, y] = pts[0], d = []; for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI / 2; d.push([r * Math.sin(a), y - r * flat * Math.cos(a)]); } pts.unshift(...d); sh.unshift(...d.map(() => sh[0])); }
    if (end) { const [r, y] = pts[pts.length - 1], s = sh[sh.length - 1]; for (let k = 4; k >= 0; k--) { const a = k / 5 * Math.PI / 2; pts.push([r * Math.sin(a), y + r * flat * Math.cos(a)]); sh.push(s); } }
  }
  /* a static tube from a to b (a lathe built along +y, then moved into the a→b frame; local +z = 'front' = world z, or world y for a
     horizontal limb). post(x, y, z, r) may reshape it in its own frame (y along the limb). */
  function tubeBetween(a, b, pts, sh, segs, post) {
    const g = lathe(pts, segs, sh);
    if (post) { const P = g.attributes.position, C = g.attributes.color; for (let i = 0; i < P.count; i++) { const o = post(P.getX(i), P.getY(i), P.getZ(i), C.getX(i)); P.setXYZ(i, o[0], o[1], o[2]); C.setXYZ(i, o[3], o[3], o[3]); } latheNormals(g); }
    const Yv = b.clone().sub(a).normalize(), ref = Math.abs(Yv.z) > 0.7 ? v3(0, 1, 0) : v3(0, 0, 1);
    const Zv = ref.clone().addScaledVector(Yv, -ref.dot(Yv)).normalize(), Xv = new THREE.Vector3().crossVectors(Yv, Zv);
    g.applyMatrix4(new THREE.Matrix4().makeBasis(Xv, Yv, Zv).setPosition(a));
    return g;
  }

  /* ---------- materials of the kit ---------- */
  const nylon = canvasTex(256, 256, (g, w, h) => noiseFill(g, w, h, 73, "#808080", 0.22, 22000, 1), { linear: true, repeat: [3, 3] });
  const tread = canvasTex(64, 64, (g, w, h) => { g.fillStyle = "#808080"; g.fillRect(0, 0, w, h); g.fillStyle = "#202020"; for (let x = 0; x < w; x += 8) g.fillRect(x, 0, 3, h); }, { linear: true, repeat: [40, 1] });
  const zipTex = canvasTex(32, 64, (g, w, h) => { g.fillStyle = "#2c2c2e"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) { g.fillStyle = "#7a7772"; g.fillRect(3, y, w / 2 + 2, 7); g.fillRect(w / 2 - 5, y + 8, w / 2 + 2, 7); } });
  zipTex.wrapS = zipTex.wrapT = THREE.RepeatWrapping;
  const KM_ = {
    zip: new THREE.MeshStandardMaterial({ map: zipTex, roughness: 0.35, metalness: 0.55 }),
    metal: new THREE.MeshStandardMaterial({ color: 0xb9b6ae, roughness: 0.28, metalness: 0.9 }),
    darkMetal: new THREE.MeshStandardMaterial({ color: 0x3a3936, roughness: 0.35, metalness: 0.8 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x24211e, roughness: 0.85, bumpMap: tread, bumpScale: 1.2 }),
    gum: new THREE.MeshStandardMaterial({ color: 0x5a4532, roughness: 0.8 }),
    whiteSole: new THREE.MeshStandardMaterial({ color: 0xf1efe9, roughness: 0.55 }),
    darkSole: new THREE.MeshStandardMaterial({ color: 0x17120e, roughness: 0.5 }),
    bootLace: new THREE.MeshStandardMaterial({ color: 0x9a6a3a, roughness: 0.85 }),
    whiteLace: new THREE.MeshStandardMaterial({ color: 0xf4f2ec, roughness: 0.8 }),
    darkLace: new THREE.MeshStandardMaterial({ color: 0x1e1712, roughness: 0.7 }),
    horn: new THREE.MeshPhysicalMaterial({ color: 0x2b211b, roughness: 0.35, clearcoat: 0.6 }),
    shirtBtn: new THREE.MeshPhysicalMaterial({ color: 0xf2efe8, roughness: 0.3, clearcoat: 0.5 }),
    belt: new THREE.MeshPhysicalMaterial({ color: 0x1d1512, roughness: 0.45, clearcoat: 0.3 }),
    fur: new THREE.MeshStandardMaterial({ color: 0xcfc2ab, vertexColors: true, roughness: 1, bumpMap: fuzz, bumpScale: 3 }),
  };
  const SNEAK_ACC = [0x2a3a5a, 0x7a2a2a, 0x3a4a3a, 0x50565e].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 }));
  const _gm = new Map();
  /* the garment material for the lofted parts: a clone that reads the vertex colours (crease occlusion); a puffer loses its banded
     bump texture (the quilting is real geometry now) for a fine nylon grain */
  const garmentMat = (m) => { if (!m) return m; let c = _gm.get(m); if (!c) { c = m.clone(); c.vertexColors = true; if (m.userData.kind === "puffer") { c.bumpMap = nylon; c.bumpScale = 0.25; c.sheen = 0.25; } _gm.set(m, c); } return c; };
  const _ds = new Map();
  const dsMat = (m) => { let c = _ds.get(m); if (!c) { c = m.clone(); c.side = THREE.DoubleSide; _ds.set(m, c); } return c; };
  const _tint = new Map();
  const tintMat = (m, k) => { const key = m.uuid + k; let c = _tint.get(key); if (!c) { c = m.clone(); c.color = m.color.clone().multiplyScalar(k); _tint.set(key, c); } return c; };
  /* a headscarf (marama) print: a small floral / paisley pattern (tileable), + the plain trim colour */
  const _scarfT = new Map();
  function scarfTex(base = "#7a2c3a", accent = "#e9c46a", seed = 3) {
    const key = base + accent + seed; if (_scarfT.has(key)) return _scarfT.get(key);
    const t = canvasTex(256, 256, (g, w, h) => {
      const r = rng(900 + seed); g.fillStyle = base; g.fillRect(0, 0, w, h);
      const ac = accent, lt = "rgba(255,250,240,.85)", dk = "rgba(0,0,0,.22)";
      const wrap = (fn) => { for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { g.save(); g.translate(dx, dy); fn(); g.restore(); } };
      for (let i = 0; i < 14; i++) { const x = r() * w, y = r() * h, s = 7 + r() * 6, rot = r() * 6.28, kind = i % 3;
        wrap(() => { g.save(); g.translate(x, y); g.rotate(rot);
          if (kind === 0) { g.fillStyle = ac; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(Math.cos(k * 1.2566) * s * 0.55, Math.sin(k * 1.2566) * s * 0.55, s * 0.42, s * 0.26, k * 1.2566, 0, 7); g.fill(); } g.fillStyle = lt; g.beginPath(); g.arc(0, 0, s * 0.22, 0, 7); g.fill(); }
          else if (kind === 1) { g.fillStyle = ac; g.beginPath(); g.moveTo(0, -s); g.bezierCurveTo(s * 0.9, -s * 0.6, s * 0.8, s * 0.8, 0, s * 0.9); g.bezierCurveTo(-s * 0.7, s * 0.6, -s * 0.5, -s * 0.2, 0, -s); g.fill(); g.strokeStyle = lt; g.lineWidth = 1.3; g.beginPath(); g.ellipse(0.1 * s, 0.25 * s, s * 0.3, s * 0.42, 0, 0, 7); g.stroke(); g.fillStyle = lt; g.beginPath(); g.arc(0.1 * s, 0.3 * s, s * 0.12, 0, 7); g.fill(); }
          else { g.fillStyle = lt; for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(Math.cos(k * 1.047) * s * 0.4, Math.sin(k * 1.047) * s * 0.4, s * 0.16, 0, 7); g.fill(); } g.fillStyle = ac; g.beginPath(); g.arc(0, 0, s * 0.18, 0, 7); g.fill(); }
          g.restore(); }); }
      for (let i = 0; i < 70; i++) { const x = r() * w, y = r() * h; wrap(() => { g.fillStyle = i % 2 ? dk : lt; g.beginPath(); g.arc(x, y, 1.2 + r() * 1.2, 0, 7); g.fill(); }); }
    }, { repeat: [1, 1] });
    _scarfT.set(key, t); return t;
  }
  const scarfMat = (base = "#7a2c3a", accent = "#e9c46a", seed = 3) => { const m = new THREE.MeshPhysicalMaterial({ map: scarfTex(base, accent, seed), roughness: 0.78, sheen: 0.5, sheenColor: new THREE.Color(0xffffff), sheenRoughness: 0.6, side: THREE.DoubleSide, bumpMap: weave, bumpScale: 0.25 }); m.userData.accent = accent; return m; };
  MP.scarfTex = scarfTex; MP.scarfMat = scarfMat;
  MP.glove = (hex = 0x1e1e22) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.75, bumpMap: knitBump, bumpScale: 0.6 });
  MP.boot = new THREE.MeshPhysicalMaterial({ color: 0x4a3322, roughness: 0.5, clearcoat: 0.4 });

  /* ---------- the torso: body profiles (TOR coords: y up, +z = the front); [half-size, y] from the hem to the neck ---------- */
  const BODY = {
    m: { side: [[0.168, -0.07], [0.166, 0.02], [0.158, 0.12], [0.16, 0.22], [0.165, 0.32], [0.166, 0.4], [0.163, 0.45], [0.153, 0.49], [0.128, 0.518], [0.093, 0.538], [0.058, 0.553]],
         front: [[0.122, -0.07], [0.121, 0.02], [0.12, 0.12], [0.126, 0.22], [0.133, 0.32], [0.13, 0.4], [0.12, 0.45], [0.106, 0.485], [0.09, 0.51], [0.072, 0.532], [0.058, 0.548]],
         back: [[0.126, -0.07], [0.116, 0.02], [0.108, 0.12], [0.114, 0.22], [0.124, 0.32], [0.126, 0.4], [0.12, 0.45], [0.105, 0.49], [0.088, 0.517], [0.07, 0.538], [0.056, 0.556]] },
    f: { side: [[0.166, -0.07], [0.158, 0.02], [0.138, 0.13], [0.142, 0.22], [0.15, 0.31], [0.15, 0.39], [0.148, 0.44], [0.138, 0.48], [0.112, 0.508], [0.08, 0.528], [0.05, 0.546]],
         front: [[0.122, -0.07], [0.117, 0.02], [0.11, 0.13], [0.12, 0.22], [0.132, 0.31], [0.13, 0.37], [0.118, 0.43], [0.1, 0.47], [0.082, 0.5], [0.064, 0.525], [0.05, 0.542]],
         back: [[0.126, -0.07], [0.116, 0.02], [0.102, 0.13], [0.108, 0.22], [0.116, 0.31], [0.118, 0.39], [0.112, 0.44], [0.098, 0.48], [0.082, 0.51], [0.064, 0.532], [0.048, 0.55]] },
  };
  const GARB = {   // the cloth's thickness over the body (side, front/back), the sleeves (radii shoulder → elbow, elbow → wrist), the cuff
    shirt: { t: [0.002, 0.002], up: [0.054, 0.046], fo: [0.046, 0.041], cuff: "shirt", cr: 0.041, cl: 0.05 },
    sweater: { t: [0.005, 0.006], up: [0.058, 0.049], fo: [0.049, 0.043], cuff: "rib", cr: 0.04, cl: 0.055 },
    coat: { t: [0.009, 0.011], up: [0.062, 0.053], fo: [0.053, 0.048], cuff: "turn", cr: 0.05, cl: 0.05 },
    parka: { t: [0.011, 0.014], up: [0.064, 0.055], fo: [0.055, 0.049], cuff: "band", cr: 0.05, cl: 0.045 },
    puffer: { t: [0.013, 0.018], up: [0.07, 0.058], fo: [0.058, 0.05], cuff: "elastic", cr: 0.044, cl: 0.032, quilt: 0.072, amp: 0.008 },
  };
  function garmentDisp(kind, fem, Y0, pockets) {
    let f = null;
    if (kind === "puffer") {
      const pitch = fem ? 0.075 : 0.085, amp = 0.017, hb = 0.034;
      f = (q, th, v, p, D) => {
        const h = q - (Y0 + hb);
        if (h < 0) { const u = clamp((h + hb) / hb); D[0] = -0.004 + 0.0045 * Math.sin(Math.PI * u); D[1] = 0.8 + 0.15 * Math.sin(Math.PI * u); return D; }
        const u = h / pitch, fr = u - Math.floor(u), bul = Math.pow(Math.sin(Math.PI * fr), 0.6);
        let k = 1 - sst(0.9, 0.985, v);
        if (Math.cos(th) > 0) { k *= sst(0.007, 0.03, Math.abs(p.x)); for (const s of pockets) { const d = segDist(p.x, p.y, s); k *= sst(0.006, 0.024, d); } }
        D[0] = amp * (bul - 0.62) * k; D[1] = lerp(1, 0.64 + 0.36 * bul, k); return D; };
    } else if (kind === "sweater") {
      f = (q, th, v, p, D) => { const h = q - Y0; if (h < 0.05) { const c = Math.cos(th * 80); D[0] = -0.003 * sst(0.05, 0.035, h) + 0.0016 * c; D[1] = 0.88 + 0.1 * c; } else { D[0] = 0; D[1] = 1; } return D; };
    } else if (kind === "coat" || kind === "parka") {
      f = (q, th, v, p, D) => { const h = q - Y0; D[0] = 0.0018 * gss(h - 0.035, 0.006); D[1] = 1 - 0.18 * gss(h - 0.04, 0.004);
        if (kind === "parka") { D[0] += 0.0045 * gss(p.y - 0.13, 0.009); D[1] *= 1 - 0.22 * gss(p.y - 0.117, 0.005); }
        D[1] *= 1 - 0.12 * gss(Math.abs(p.x) - 0.0, 0.004) * (Math.cos(th) > 0 ? 1 : 0);
        return D; };
    } else {
      f = (q, th, v, p, D) => { const w = gss(p.y + 0.012, 0.035); D[0] = 0.0045 * w * (0.55 + 0.45 * Math.sin(th * 9 + 1.3)); D[1] = 1 - 0.1 * w * (0.5 - 0.5 * Math.sin(th * 9 + 1.3)); return D; };
    }
    if (!fem) return f;
    return (q, th, v, p, D) => { f(q, th, v, p, D); if (Math.cos(th) > 0) D[0] += 0.016 * gss(Math.abs(p.x) - 0.052, 0.04) * gss(p.y - 0.305, 0.06); return D; };   // the bust
  }
  function segDist(x, y, s) { const [ax, ay, bx, by] = s, dx = bx - ax, dy = by - ay, t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)); return Math.hypot(x - ax - t * dx, y - ay - t * dy); }
  function torsoSpec(kind, fem, stand) {
    const B = BODY[fem ? "f" : "m"], T = GARB[kind].t, fall = [1, 1, 1, 1, 1, 1, 1, 0.9, 0.7, 0.45, 0.25];
    const add = (A, t) => A.map(([r, y], i) => [r + t * fall[i], y + (i >= 7 ? t * 0.6 * fall[i] : 0)]);
    let side = add(B.side, T[0]), front = add(B.front, T[1]), back = add(B.back, T[1]);
    if (kind === "puffer") [side, front, back].forEach((A) => { A[0] = [A[0][0] - 0.004, A[0][1]]; });
    if ((kind === "coat" || kind === "parka") && stand) {   // longer: to mid-thigh, a slight flare over the hips
      side = [[0.194, -0.25], [0.184, -0.16], ...side]; front = [[0.154, -0.25], [0.143, -0.16], ...front]; back = [[0.152, -0.25], [0.14, -0.16], ...back];
    }
    const pockets = kind === "puffer" ? [[0.082, 0.165, 0.128, 0.035], [-0.082, 0.165, -0.128, 0.035]] : [];
    return { side, front, back, sq: kind === "puffer" ? 0.16 : 0.12, disp: garmentDisp(kind, fem, side[0][1], pockets), pockets,
      dmax: kind === "puffer" ? 0.0075 : kind === "shirt" ? 0.004 : 0.002, step: kind === "puffer" ? 0.0062 : 0.009, segs: kind === "sweater" ? 168 : kind === "puffer" ? 96 : 84 };
  }
  function makeTorso(spec) {
    const K = spec.side.length, sq = spec.sq ?? 0.12, col = (A, k) => A.map((p) => p[k]);
    const SR = col(spec.side, 0), SY = col(spec.side, 1), FR = col(spec.front, 0), FY = col(spec.front, 1), BR = col(spec.back, 0), BY = col(spec.back, 1);
    const cr = (A, v) => crS(A, clamp(v) * (K - 1)), NT = 240;
    const arcT = (R, Y) => { const T = [0]; let px = cr(R, 0), py = cr(Y, 0); for (let i = 1; i <= NT; i++) { const v = i / NT, x = cr(R, v), y = cr(Y, v); T.push(T[i - 1] + Math.hypot(x - px, y - py)); px = x; py = y; } return T; };
    const AS = arcT(SR, SY), AF = arcT(FR, FY), AB = arcT(BR, BY);
    const tab = (T, v) => { const f = clamp(v) * NT, i = Math.min(NT - 1, Math.floor(f)); return T[i] + (T[i + 1] - T[i]) * (f - i); };
    const Y0 = SY[0];
    const base = (th, v, out) => { const s = Math.sin(th), c = Math.cos(th), g = 1 + sq * 4 * s * s * c * c, f = c >= 0;
      return out.set(cr(SR, v) * s * g, cr(SY, v) * s * s + cr(f ? FY : BY, v) * c * c, cr(f ? FR : BR, v) * c * g); };
    const qAt = (th, v) => { const s = Math.sin(th), c = Math.cos(th); return Y0 + tab(AS, v) * s * s + tab(c >= 0 ? AF : AB, v) * c * c; };
    const _a = V(), _b = V(), _t1 = V(), _t2 = V();
    const normalAt = (th, v, out) => { const e = 2e-3; base(th + e, v, _a); base(th - e, v, _b); _t1.subVectors(_a, _b);
      base(th, Math.min(1, v + e), _a); base(th, Math.max(0, v - e), _b); _t2.subVectors(_a, _b); return out.crossVectors(_t1, _t2).normalize(); };
    const DS = [0, 1];
    const point = (th, v, out, n) => { base(th, v, out); normalAt(th, v, n); if (spec.disp) spec.disp(qAt(th, v), th, v, out, DS); else { DS[0] = 0; DS[1] = 1; } out.addScaledVector(n, DS[0]); return DS; };
    /* the mesh: rings evenly spaced in arc length, the seam at the back; the hem turns inward (thickness) and closes underneath; the
       neck edge turns into the neck */
    const S = spec.segs || 84, total = (AS[NT] + AF[NT]) / 2, NR = Math.max(30, Math.ceil(total / (spec.step || 0.009)));
    const vOfArc = (q) => { let lo = 0, hi = 1; for (let k = 0; k < 26; k++) { const m = (lo + hi) / 2; if ((tab(AS, m) + tab(AF, m)) / 2 < q) lo = m; else hi = m; } return (lo + hi) / 2; };
    const rows = [], P = V(), N = V();
    for (let i = 0; i <= NR; i++) { const v = vOfArc(i / NR * total), row = [];
      for (let j = 0; j <= S; j++) { const D = point(Math.PI + j / S * Math.PI * 2, v, P, N); row.push([P.x, P.y, P.z, D[1]]); }
      rows.push(row); }
    const hem1 = rows[0].map(([x, y, z, s]) => [x * 0.9, y + 0.006, z * 0.9, s * 0.55]), hem2 = rows[0].map(([x, y, z]) => [x * 0.45, y + 0.03, z * 0.45, 0.35]);
    const top1 = rows[NR].map(([x, y, z, s]) => [x * 0.8, y - 0.006, z * 0.8, s * 0.6]);
    const all = [hem2, hem1, ...rows, top1], pos = [], uv = [], colr = [], idx = [], C = 2 * Math.PI * 0.15;
    all.forEach((row) => row.forEach(([x, y, z, s], j) => { pos.push(x, y, z); uv.push(j / S * C, y); colr.push(s, s, s); }));
    for (let r = 0; r < all.length - 1; r++) for (let j = 0; j < S; j++) { const a = r * (S + 1) + j, b = a + 1, c = a + S + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(colr, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    { const NA = geo.attributes.normal; for (let r = 0; r < all.length; r++) { const a = r * (S + 1), b = a + S, x = NA.getX(a) + NA.getX(b), y = NA.getY(a) + NA.getY(b), z = NA.getZ(a) + NA.getZ(b), l = Math.hypot(x, y, z) || 1; NA.setXYZ(a, x / l, y / l, z / l); NA.setXYZ(b, x / l, y / l, z / l); } }
    /* the solver: the surface point (with the garment's relief) + the normal at (x, y) on the front (sd 1) or the back (sd −1) */
    const FT = [], BT = []; for (let i = 0; i <= 64; i++) { FT.push(cr(FY, i / 64)); BT.push(cr(BY, i / 64)); }
    const vGuess = (y, fr) => { const T = fr ? FT : BT; let best = 0, bd = 1e9; for (let i = 0; i <= 64; i++) { const d = Math.abs(T[i] - y); if (d < bd) { bd = d; best = i; } } return best / 64; };
    const P0 = V(), P1 = V(), P2 = V();
    const solve = (x, y, sd = 1) => {
      let v = vGuess(y, sd > 0), th = Math.asin(clamp(x / (cr(SR, v) * 1.04 + 1e-4), -0.97, 0.97)); if (sd < 0) th = Math.PI - th;
      for (let it = 0; it < 18; it++) {
        base(th, v, P0); const fx = P0.x - x, fy = P0.y - y; if (fx * fx + fy * fy < 1e-12) break;
        const e = 1e-4, dv = v < 0.999 ? e : -e; base(th + e, v, P1); base(th, v + dv, P2);
        const a11 = (P1.x - P0.x) / e, a21 = (P1.y - P0.y) / e, a12 = (P2.x - P0.x) / dv, a22 = (P2.y - P0.y) / dv, det = a11 * a22 - a12 * a21;
        if (Math.abs(det) < 1e-14) break;
        th -= clamp((a22 * fx - a12 * fy) / det, -0.25, 0.25); v = clamp(v - clamp((-a21 * fx + a11 * fy) / det, -0.1, 0.1), 0, 1);
      }
      const p = V(), n = V(), D = point(th, v, p, n), b = base(th, v, V());
      return { th, v, p, n, b, d: D[0] };
    };
    /* the horizontal radius of the surface at the direction phi (atan2(x, z)) and the height y; −1 below the hem, 0 above the neck */
    const radiusAt = (phi, y) => {
      let th = phi, v = 0;
      for (let k = 0; k < 3; k++) {
        if (y < base(th, 0, P0).y) return -1; if (y > base(th, 1, P0).y) return 0;
        let lo = 0, hi = 1; for (let i = 0; i < 22; i++) { const m = (lo + hi) / 2; if (base(th, m, P0).y < y) lo = m; else hi = m; }
        v = (lo + hi) / 2; const a = cr(SR, v), b = cr(Math.cos(phi) >= 0 ? FR : BR, v); th = Math.atan2(b * Math.sin(phi), a * Math.cos(phi));
      }
      base(th, v, P0); return Math.hypot(P0.x, P0.z);
    };
    return { geo, solve, radiusAt, base, point, Y0, yTop: SY[K - 1], dmax: spec.dmax || 0, spec };
  }

  /* a patch ON the torso (pockets, plackets, the apron, the scarf's ends): rows from y1 (top) down to y0, row y spans [xa(y), xb(y)];
     lift(u, w) above the surface (u across 0…1, w down 0…1); walls down to the surface give it a thickness. onBase: lift over the
     smooth surface (+ the garment's max relief) — it bridges a puffer's baffles instead of following them. */
  function patchOn(S, o, mat, parent, bat) {
    const nx = o.nx || 8, ny = o.ny || 12, pos = [], uv = [], idx = [], ring = [];
    const at = (x, y) => {
      if (o.below && y < S.Y0 + 0.012) { const q = S.solve(x, S.Y0 + 0.012, o.sd || 1); const p = q.b.clone(); p.y = y; p.z += (o.flare || 0) * (S.Y0 + 0.012 - y); return { p, b: p.clone(), n: v3(0, 0, o.sd || 1).lerp(q.n, 0.3).normalize() }; }
      return S.solve(x, y, o.sd || 1);
    };
    const grid = [];
    for (let j = 0; j <= ny; j++) { const w = j / ny, y = lerp(o.y1, o.y0, w), a = o.xa(y), b = o.xb(y), row = [];
      for (let i = 0; i <= nx; i++) { const u = i / nx, x = lerp(a, b, u), q = at(x, y), L = o.lift(u, w);
        const p = (o.onBase ? q.b.clone().addScaledVector(q.n, S.dmax) : q.p.clone()).addScaledVector(q.n, L);
        row.push({ p, s: (o.onBase ? q.b.clone().addScaledVector(q.n, S.dmax * 0.3) : q.p.clone()).addScaledVector(q.n, -0.0015), n: q.n }); pos.push(p.x, p.y, p.z); uv.push(x * (o.uvScale || 1), y * (o.uvScale || 1)); }
      grid.push(row); }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    if (o.wall !== false) {   // the border: top surface → the body surface
      for (let i = 0; i <= nx; i++) ring.push(grid[0][i]); for (let j = 1; j <= ny; j++) ring.push(grid[j][nx]);
      for (let i = nx - 1; i >= 0; i--) ring.push(grid[ny][i]); for (let j = ny - 1; j >= 1; j--) ring.push(grid[j][0]);
      const b0 = pos.length / 3;
      ring.forEach((r) => { pos.push(r.p.x, r.p.y, r.p.z, r.s.x, r.s.y, r.s.z); uv.push(0, 0, 0, 0.01); });
      for (let k = 0; k < ring.length; k++) { const a = b0 + 2 * k, b = b0 + 2 * ((k + 1) % ring.length); idx.push(a, a + 1, b, b, a + 1, b + 1); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
    // wind the top grid outward (compare with the surface normal)
    { const A = grid[0][0].p, B = grid[0][nx].p, Cc = grid[ny][0].p, n = new THREE.Vector3().crossVectors(B.clone().sub(A), Cc.clone().sub(A)); if (n.dot(grid[0][0].n) > 0) { for (let k = 0; k < idx.length; k += 3) { const t = idx[k + 1]; idx[k + 1] = idx[k + 2]; idx[k + 2] = t; } g.setIndex(idx); } }
    g.computeVertexNormals(); ones(g, o.shade ?? 1);
    if (bat) bat.add(g, dsMat(mat), parent); else mesh(g, dsMat(mat), 0, 0, 0, parent);
    return grid;
  }
  /* a ribbon on the torso along a polyline [[x, y], …] (zips, seams, the cardigan's bands) */
  function ribbonOn(S, pts, w, lift, mat, parent, bat, vRep = 1, sd = 1, thick = 0) {
    const Q = pts.map(([x, y]) => S.solve(x, y, sd)), pos = [], uv = [], idx = []; let L = 0;
    Q.forEach((q, i) => { const a = Q[Math.max(0, i - 1)].p, b = Q[Math.min(Q.length - 1, i + 1)].p, t = b.clone().sub(a).normalize(), bn = new THREE.Vector3().crossVectors(q.n, t).normalize();
      if (i) L += q.p.distanceTo(Q[i - 1].p);
      const c = q.p.clone().addScaledVector(q.n, lift);
      pos.push(...c.clone().addScaledVector(bn, -w / 2).toArray(), ...c.clone().addScaledVector(bn, w / 2).toArray()); uv.push(0, L * vRep, 1, L * vRep);
      if (i) { const k = 2 * i; idx.push(k - 2, k, k - 1, k - 1, k, k + 1); } });
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); ones(g);
    if (bat) bat.add(g, dsMat(mat), parent); else mesh(g, dsMat(mat), 0, 0, 0, parent);
    return Q;
  }
  /* a closed band round the torso at a height (a belt, apron ties) */
  function bandAround(S, y0, y1, lift, mat, parent, bat, from = -Math.PI, to = Math.PI) {
    const N = 72, pos = [], idx = [], uv = [];
    for (let i = 0; i <= N; i++) { const ph = lerp(from, to, i / N), s = Math.sin(ph), c = Math.cos(ph);
      for (const y of [y0, y1]) { const r = Math.max(S.radiusAt(ph, y), 0.05) + S.dmax + lift; pos.push(r * s, y, r * c); uv.push(i / N, y); } }
    for (let i = 0; i < N; i++) { const a = 2 * i; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); ones(g);
    if (bat) bat.add(g, dsMat(mat), parent); else mesh(g, dsMat(mat), 0, 0, 0, parent);
  }

  /* ---------- sleeves ---------- */
  function sleeveUpper(A, k, skin) {   // shoulder (y 0) → elbow (y LUP), round domes at both ends (inside the shoulder cap + the elbow ball)
    const r0 = (skin ? 0.046 : A.up[0]) * k, r1 = (skin ? 0.04 : A.up[1]) * k, pts = [], sh = [], N = 40;
    for (let i = 0; i <= N; i++) { const t = i / N, y = t * LUP; let r = lerp(r0, r1, t) + 0.004 * k * Math.sin(Math.PI * Math.pow(t, 0.8)), s = 1;
      if (A.quilt && !skin) { const u = (y + 0.03) / A.quilt, fr = u - Math.floor(u), b = Math.pow(Math.sin(Math.PI * fr), 0.6); r += A.amp * k * (b - 0.6); s = 0.66 + 0.34 * b; }
      pts.push([r, y]); sh.push(s); }
    capEnds(pts, sh, true, true);
    return latheNormals(lathe(pts, A.cuff === "rib" ? 40 : 32, sh));
  }
  function sleeveFore(A, k, skin, ext) {   // elbow (0) → wrist (LFO) + ext past it; the cuff; an open hem (dark inside)
    const r0 = (skin ? 0.04 : A.fo[0]) * k, r1 = (skin ? 0.033 : A.fo[1]) * k, cr = A.cr * k, L = LFO + (skin ? 0 : ext), cs = L - A.cl, pts = [], sh = [], N = A.quilt ? 64 : 44;
    for (let i = 0; i <= N; i++) { const y = i / N * L; let r = lerp(r0, r1, Math.min(1, y / (skin ? L : cs))) + 0.003 * k * Math.sin(Math.PI * Math.min(1, y / L) * 0.8), s = 1;
      if (!skin) {
        if (A.quilt && y < cs - 0.004) { const u = (y + 0.02) / A.quilt, fr = u - Math.floor(u), b = Math.pow(Math.sin(Math.PI * fr), 0.6); r += A.amp * k * (b - 0.6) * sst(0.0, 0.03, cs - y); s = lerp(1, 0.66 + 0.34 * b, sst(0.0, 0.03, cs - y)); }
        if (y > cs) { const u = (y - cs) / A.cl;
          if (A.cuff === "elastic") { r = lerp(r1 + 0.003 * k, cr, sst(0.1, 0.8, u)); s = lerp(0.9, 0.78, sst(0.3, 1, u)); }
          else if (A.cuff === "rib") { r = cr + 0.004 * k * (1 - sst(0, 0.2, u)); s = 0.95; }
          else { r = cr + 0.0022 * k * Math.exp(-u * 18); s = u < 0.05 ? 0.78 : 1; }
        } else if (A.cuff !== "elastic") r = Math.max(r, lerp(r, A.cuff === "rib" ? cr + 0.004 * k : cr - 0.001, sst(cs - 0.04, cs, y)));
      }
      pts.push([r, y]); sh.push(s); }
    const re = pts[pts.length - 1][0];
    capEnds(pts, sh, true, !!skin);
    if (!skin) { pts.push([re * 0.82, L + 0.002], [re * 0.8, L - 0.03], [0.001, L - 0.03]); sh.push(0.55, 0.22, 0.22); }
    const g = lathe(pts, A.cuff === "rib" && !skin ? 52 : 36, sh);
    if (!skin && A.cuff === "rib") { const P = g.attributes.position, C = g.attributes.color; for (let i = 0; i < P.count; i++) { const y = P.getY(i); if (y > cs && y <= L + 0.001) { const x = P.getX(i), z = P.getZ(i), ph = Math.atan2(x, z), c = Math.cos(ph * 26), f = 1 + 0.07 * c; P.setXYZ(i, x * f, y, z * f); C.setXYZ(i, 0.86 + 0.12 * c, 0.86 + 0.12 * c, 0.86 + 0.12 * c); } } }
    return latheNormals(g);
  }
  function setSeg(m, a, b, len0) { const d = new THREE.Vector3().subVectors(b, a), len = d.length(); m.position.copy(a); m.quaternion.setFromUnitVectors(Y1, d.normalize()); m.scale.set(1, len / len0, 1); }

  /* ---------- footwear: origin = the ankle (0.09 above the ground), +z = the toes. The upper is a shoe LAST: a superellipse cross-section
     (near-vertical side walls, a rounded top) lofted heel → toe, the toe + the heel rounding off at a third of their height (not a
     wedge), on an extruded sole (boots: lugs round the tread edge; sneakers: a white midsole + a gum outsole; dress: a thin dark sole
     + a heel block). Laces criss-cross between eyelets on the vamp. ---------- */
  function makeFoot(kind, fem, upperM, parent, side, seed) {
    const G = new THREE.Group(); parent.add(G); const bat = batcher(); const r = rng(seed);
    const L = (fem ? 0.232 : 0.262) * (kind === "dress" ? 1.02 : 1), zh = -0.072 * (fem ? 0.92 : 1), zt = zh + L;
    const Wb = (fem ? 0.04 : 0.047) * (kind === "boot" ? 1.07 : kind === "sneaker" ? 1.05 : 0.97);
    const st = kind === "boot" ? 0.028 : kind === "sneaker" ? 0.023 : 0.013, sole = -0.09 + st;
    const Hh = kind === "boot" ? [0.12, 0.112, 0.07, 0.054] : kind === "sneaker" ? [0.082, 0.092, 0.06, 0.048] : [0.07, 0.072, 0.046, 0.036];
    const W = (t) => Wb * lerp(0.72, 1, sst(0.0, 0.62, t)) * (1 - 0.1 * sst(0.82, 1, t));
    const H = (t) => (t < 0.38 ? lerp(Hh[0], Hh[1], t / 0.38) : t < 0.76 ? lerp(Hh[1], Hh[2], sst(0.38, 0.76, t)) : lerp(Hh[2], Hh[3], (t - 0.76) / 0.24));
    const kh = 0.42, TIP = 0.36, Ef = (t) => lerp(0.6, 0.78, sst(0.55, 1, t)), kpf = (t) => lerp(0.32, 0.46, sst(0.45, 1, t));   // the toe rounder (plan + section) than the heel
    const sp = (v, E) => Math.sign(v) * Math.pow(Math.abs(v), E);
    const F = (y, x, z, out, grow = 0) => {   // (y = the unit sphere's long axis: −1 heel … +1 toe; x, z its cross-section; z > 0 = up) → the foot
      const t = (y + 1) / 2, rho = Math.hypot(x, z), nx = rho > 1e-6 ? x / rho : 0, nz = rho > 1e-6 ? z / rho : 0;
      const E = Ef(t), fp = Math.pow(rho, kpf(t)), fh = Math.pow(rho, kh), h = H(t), yc = sole + TIP * h;
      const w = W(t) * fp + grow, up = (1 - TIP) * h * fh + grow, dn = (TIP * h + 0.012) * Math.pow(rho, 0.22) + grow;
      return out.set(-sp(nx, E) * w, Math.max(sole - 0.005 - grow, yc + (nz > 0 ? sp(nz, E) * up : sp(nz, E) * dn)), lerp(zh - grow, zt + grow, t));
    };
    const shape = (g, grow) => { const P = g.attributes.position, o = V(); for (let i = 0; i < P.count; i++) { F(P.getY(i), P.getX(i), P.getZ(i), o, grow); P.setXYZ(i, o.x, o.y, o.z); } g.computeVertexNormals(); return g; };
    const top = (t, x = 0, lift = 0) => { const y = t * 2 - 1, rho = Math.sqrt(Math.max(0, 1 - y * y)), E = Ef(t), w = W(t) * Math.pow(rho, kpf(t)), up = (1 - TIP) * H(t) * Math.pow(rho, kh);
      const ax = clamp(Math.abs(x) / w, 0, 0.999), nx = Math.pow(ax, 1 / E), nz = Math.sqrt(Math.max(0, 1 - nx * nx));
      const p = v3(x, sole + TIP * H(t) + Math.pow(nz, E) * up, lerp(zh, zt, t)), n = v3(Math.sign(x) * nx / w, nz / up, -0.15 * (t - 0.4)).normalize();
      return { p: p.addScaledVector(n, lift), n }; };
    mesh(shape(new THREE.SphereGeometry(1, 44, 30), 0), upperM, 0, 0, 0, G);
    // the sole: the outline, extruded (rounded edge)
    const sh = new THREE.Shape(), NS = 36, out = [];
    for (let i = 0; i <= NS; i++) { const t = i / NS, y = t * 2 - 1, rho = Math.sqrt(Math.max(0, 1 - y * y)), w = W(t) * Math.pow(rho, kpf(t)); out.push([Math.max(0, w) * 0.965 + 0.0016 * (rho > 0.05 ? 1 : rho * 20), lerp(zh - 0.002, zt + 0.002, t)]); }
    out.forEach(([x, z], i) => (i ? sh.lineTo(x, z) : sh.moveTo(x, z))); for (let i = NS - 1; i > 0; i--) sh.lineTo(-out[i][0], out[i][1]);
    const sg = new THREE.ExtrudeGeometry(sh, { depth: st - 0.004, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.0018, bevelSegments: 2, curveSegments: 4 });
    sg.rotateX(Math.PI / 2); sg.translate(0, sole - 0.002, 0);
    { const P = sg.attributes.position, U = sg.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, Math.atan2(P.getX(i), P.getZ(i) - (zh + zt) / 2) / 6.283 + 0.5, P.getY(i) * 20); }
    mesh(sg, kind === "boot" ? KM_.rubber : kind === "sneaker" ? KM_.whiteSole : KM_.darkSole, 0, 0, 0, G);
    if (kind === "dress") bat.add(rbox(W(0.12) * 1.75, 0.02, 0.064, 0.004, 2), KM_.darkSole, G, v3(0, -0.08, zh + 0.036));
    if (kind === "sneaker") {
      const ol = new THREE.ExtrudeGeometry(sh, { depth: 0.005, bevelEnabled: false, curveSegments: 4 }); ol.rotateX(Math.PI / 2); ol.scale(1.012, 1, 1.008); ol.translate(0, -0.0848, 0); bat.add(ol, KM_.gum, G);
      const acc = SNEAK_ACC[Math.floor(r() * SNEAK_ACC.length)];
      bat.add(shape(new THREE.SphereGeometry(1, 40, 8, 0, Math.PI * 2, Math.PI - 1.0, 1.0), 0.0018), acc, G);              // the heel counter
      bat.add(shape(new THREE.SphereGeometry(1, 40, 6, 0, Math.PI * 2, 0, 0.66), 0.0016), KM_.whiteSole, G);                // the toe bumper
      const side = (t, al, sd, lift) => { const y = t * 2 - 1, rho = Math.sqrt(Math.max(0, 1 - y * y)), p = F(y, rho * Math.cos(al) * sd, rho * Math.sin(al), V()); return p.add(v3(-sd * Math.cos(al), Math.sin(al), 0).multiplyScalar(lift)); };
      [-1, 1].forEach((sd) => { const NSg = 24, bp = [], bi = [];   // a flat side stripe (a band ON the upper), low at the heel → up to the lace row
        for (let i = 0; i <= NSg; i++) { const u = i / NSg, t = lerp(0.1, 0.6, u), al = lerp(-0.2, 1.0, u * u), hw = lerp(0.07, 0.2, Math.sin(Math.PI * Math.min(1, u * 1.15)));
          [al - hw, al + hw].forEach((a) => { const q = side(t, a, sd, 0.0013); bp.push(q.x, q.y, q.z); }); }
        for (let i = 0; i < NSg; i++) { const a = 2 * i; sd > 0 ? bi.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) : bi.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
        const bg = new THREE.BufferGeometry(); bg.setAttribute("position", new THREE.Float32BufferAttribute(bp, 3)); bg.setIndex(bi); bg.computeVertexNormals(); bat.add(bg, dsMat(acc), G); });
    }
    if (kind === "boot") {
      bat.add(shape(new THREE.SphereGeometry(1, 40, 8, 0, Math.PI * 2, 0, 0.8), 0.0019), tintMat(upperM, 0.7), G);            // the toe cap
      bat.add(shape(new THREE.SphereGeometry(1, 40, 8, 0, Math.PI * 2, Math.PI - 0.85, 0.85), 0.0019), tintMat(upperM, 0.7), G); // the heel counter
      for (let i = 0; i < 30; i++) { const k = i < 15 ? 1 : -1, tt = clamp(((i % 15) + 0.5) / 15, 0.03, 0.97), y = tt * 2 - 1, rho = Math.sqrt(1 - y * y), w = W(tt) * Math.pow(rho, kpf(tt));
        bat.add(rbox(0.012, 0.011, 0.01, 0.003, 1), KM_.rubber, G, v3(k * (w + 0.0045), -0.0835, lerp(zh, zt, tt)), new THREE.Quaternion().setFromAxisAngle(Y1, k * 0.15 * (tt - 0.5))); }
      // (no padded collar: the trousers fall over the shaft)
    }
    if (kind === "dress") {   // the toe-cap seam across the toes
      const pts = []; for (let k = -6; k <= 6; k++) { const u = k / 6, t = 0.8 - 0.05 * (1 - u * u), q = top(t, u * W(t) * 0.86, 0.0006); pts.push(q.p); }
      bat.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.0011, 4, false), tintMat(upperM, 0.45), G);
    }
    // eyelets + criss-cross laces up the vamp (+ a bow for shoes)
    const lm = kind === "boot" ? KM_.bootLace : kind === "sneaker" ? KM_.whiteLace : KM_.darkLace, ex = (fem ? 0.013 : 0.015) * (kind === "dress" ? 0.85 : 1);
    const ts = kind === "boot" ? [0.6, 0.53, 0.46, 0.39, 0.32, 0.25] : kind === "sneaker" ? [0.62, 0.56, 0.5, 0.44, 0.38] : [0.6, 0.55, 0.5];
    const Ey = ts.map((t) => [-1, 1].map((sd) => top(t, sd * ex, 0.0008)));
    Ey.forEach((pr) => pr.forEach((q) => { const tg = new THREE.TorusGeometry(0.0032, 0.001, 4, 10); bat.add(tg, kind === "sneaker" ? KM_.whiteLace : KM_.metal, G, q.p, qFromTo(Z1, q.n)); }));
    const lace = (a, b) => { const m = a.p.clone().add(b.p).multiplyScalar(0.5).addScaledVector(a.n.clone().add(b.n).normalize(), 0.003); bat.add(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a.p, m, b.p), 6, 0.0017, 4, false), lm, G); };
    for (let i = 0; i < Ey.length - 1; i++) { lace(Ey[i][0], Ey[i + 1][1]); lace(Ey[i][1], Ey[i + 1][0]); }
    lace(Ey[0][0], Ey[0][1]);
    if (kind !== "boot") { const q = top(ts[ts.length - 1] - 0.02, 0, 0.004); [-1, 1].forEach((sd) => { const tg = new THREE.TorusGeometry(0.0075, 0.0016, 4, 12); tg.scale(1, 0.55, 1); bat.add(tg, lm, G, q.p.clone().add(v3(sd * 0.008, 0.001, 0)), new THREE.Quaternion().setFromEuler(new THREE.Euler(-1.25, 0, sd * 0.35))); }); }
    bat.flush();
    G.rotation.y = side * 0.04;
    return G;
  }

  /* ---------- the beanie (vertical ribs, a folded cuff, a fluffy pompom) ---------- */
  function beanie(HD, mat, pompom, seed) {
    const BG = new THREE.Group(); BG.position.set(0, 0.118, -0.004); BG.scale.set(0.96, 1.05, 1.03); HD.add(BG);
    const gm = garmentMat(mat), R = 0.12, NRIB = 46;
    const g = new THREE.SphereGeometry(R, NRIB * 3, 30, 0, Math.PI * 2, 0, 1.45), P = g.attributes.position, col = [];
    for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), pol = Math.acos(clamp(y / R, -1, 1)), ph = Math.atan2(x, z);
      const c = Math.cos(ph * NRIB), k = sst(0.22, 0.65, pol), rr = R + 0.0019 * c * k + 0.002 * Math.sin(pol * 2.2) - 0.004 * sst(0.25, 0, pol);
      const f = rr / R; P.setXYZ(i, x * f, y * f, z * f); const s = 1 - 0.13 * (1 - c) * 0.5 * k; col.push(s, s, s); }
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); g.rotateX(-0.3);
    mesh(g, gm, 0, 0, 0, BG);
    // the cuff: a closed rounded band (lathe of a loop: up the outside, over the top, down the inside), ribbed
    const cp = [[0.124, 0.004], [0.1285, 0.012], [0.1285, 0.03], [0.1265, 0.047], [0.1225, 0.056], [0.1185, 0.054], [0.1165, 0.044], [0.117, 0.012], [0.1195, 0.003], [0.124, 0.004]];
    const cg = lathe(cp, NRIB * 4), CP = cg.attributes.position, CC = cg.attributes.color;
    for (let i = 0; i < CP.count; i++) { const x = CP.getX(i), y = CP.getY(i), z = CP.getZ(i), c = Math.cos(Math.atan2(x, z) * NRIB), f = 1 + 0.016 * c; CP.setXYZ(i, x * f, y, z * f); CC.setXYZ(i, 0.88 + 0.12 * c, 0.88 + 0.12 * c, 0.88 + 0.12 * c); }
    latheNormals(cg); cg.rotateX(-0.3); mesh(cg, gm, 0, 0, 0, BG);
    if (pompom) {
      const pg = new THREE.SphereGeometry(0.036, 48, 36), PP = pg.attributes.position, pc = [], d = V();
      for (let i = 0; i < PP.count; i++) { d.set(PP.getX(i), PP.getY(i), PP.getZ(i)).normalize(); const n1 = vnoise(d.x * 5 + 3, d.y * 5, d.z * 5, seed), n2 = vnoise(d.x * 13, d.y * 13 + 1, d.z * 13, seed + 1), n3 = vnoise(d.x * 31, d.y * 31, d.z * 31 + 2, seed + 2);
        const rr = 0.036 * (1 + 0.13 * n1 + 0.09 * n2 + 0.07 * n3); PP.setXYZ(i, d.x * rr, d.y * rr, d.z * rr); const s = 0.86 + 0.18 * (0.5 + 0.5 * n3) + 0.06 * n2; pc.push(s, s, s); }
      pg.setAttribute("color", new THREE.Float32BufferAttribute(pc, 3)); pg.computeVertexNormals();
      const pm = mat.clone(); pm.vertexColors = true; pm.bumpMap = fuzz; pm.bumpScale = 4; pm.roughness = 1;
      const top = v3(0, R, 0).applyAxisAngle(v3(1, 0, 0), -0.3);
      mesh(pg, pm, top.x, top.y + 0.03, top.z - 0.006, BG).userData.noSnow = true;
    }
    return BG;
  }

  /* ---------- the headscarf (marama): covers all the hair, frames the face, a knot at the nape with two short tails ---------- */
  function headscarf(H, mat, o) {
    const HD = H.HD, jaw = (o.head && o.head.jaw) || 1;
    const O = v3(0, 0.11, 0), RA = v3(0.105 * 0.92, 0.105 * 1.08, 0.105), CB = v3(0, 0.055, 0.02), RB = v3(0.085 * 0.95 * jaw, 0.085 * 0.8 * jaw, 0.085 * 0.95 * jaw), oc = O.clone().sub(CB);
    const base = (d) => { const tA = 1 / Math.sqrt((d.x / RA.x) ** 2 + (d.y / RA.y) ** 2 + (d.z / RA.z) ** 2);
      const a = (d.x / RB.x) ** 2 + (d.y / RB.y) ** 2 + (d.z / RB.z) ** 2, b = 2 * (oc.x * d.x / RB.x ** 2 + oc.y * d.y / RB.y ** 2 + oc.z * d.z / RB.z ** 2);
      const cc = (oc.x / RB.x) ** 2 + (oc.y / RB.y) ** 2 + (oc.z / RB.z) ** 2 - 1, disc = b * b - 4 * a * cc, tB = disc > 0 ? (-b + Math.sqrt(disc)) / (2 * a) : 0, k = 0.014;
      return (tA + tB + Math.sqrt((tA - tB) ** 2 + k * k)) / 2; };
    // the face opening: the edge's polar angle (from the crown) round the head (0 = the face, π = the nape), smoothed
    const TH = [[0, 1.12], [0.42, 1.19], [0.8, 1.5], [1.1, 1.95], [1.45, 2.24], [2.2, 2.4], [Math.PI, 2.43]], NTB = 180, tb = [];
    for (let i = 0; i <= NTB; i++) { const a = i / NTB * Math.PI; let k = 1; while (k < TH.length - 1 && a > TH[k][0]) k++; const [a0, t0] = TH[k - 1], [a1, t1] = TH[k]; tb.push(lerp(t0, t1, clamp((a - a0) / (a1 - a0)))); }
    for (let pass = 0; pass < 4; pass++) { const c = tb.slice(); for (let i = 0; i <= NTB; i++) { let s = 0, n = 0; for (let k = -7; k <= 7; k++) { const j = Math.abs(i + k) > NTB ? 2 * NTB - Math.abs(i + k) : Math.abs(i + k); s += c[j]; n++; } tb[i] = s / n; } }
    const thMax = (ph) => { const f = Math.abs(ph) / Math.PI * NTB, i = Math.min(NTB - 1, Math.floor(f)); return lerp(tb[i], tb[i + 1], f - i); };
    const knot = v3(0, -0.5, -0.866).normalize(), e1 = v3(1, 0, 0), e2 = new THREE.Vector3().crossVectors(knot, e1).normalize();
    const earL = v3(0.097, -0.004, -0.014).normalize(), earR = v3(-0.097, -0.004, -0.014).normalize();
    const NU = 120, NV = 44, rows = [], d = V();
    const at = (ph, th, extra = 0) => { d.set(Math.sin(th) * Math.sin(ph), Math.cos(th), Math.sin(th) * Math.cos(ph));
      const front = sst(1.7, 0.5, Math.abs(ph)), w = th / thMax(ph);
      let r = base(d) + lerp(0.017, 0.0068, front * sst(0.55, 1.0, w)) + 0.004 * sst(0.0, 0.4, th) * (1 - front);
      r += 0.013 * Math.max(gss(1 - d.dot(earL), 0.06), gss(1 - d.dot(earR), 0.06));
      const c = d.dot(knot), psi = Math.atan2(d.dot(e2), d.dot(e1));
      r += 0.0042 * Math.sin(psi * 7 + 1.3) * sst(-0.35, 0.75, c) * sst(0.5, 0.9, w) + 0.0016 * vnoise(d.x * 6, d.y * 6, d.z * 6, 41) + 0.008 * gss(1 - c, 0.12);
      r += extra;
      return v3(d.x * r, O.y + d.y * r, d.z * r); };
    for (let j = 0; j <= NV + 3; j++) { const row = [];
      for (let i = 0; i <= NU; i++) { const ph = -Math.PI + i / NU * Math.PI * 2, tm = thMax(ph);
        let p;
        if (j <= NV) p = at(ph, Math.pow(j / NV, 0.9) * tm);
        else if (j === NV + 1) p = at(ph, tm + 0.014, 0.0032);
        else if (j === NV + 2) p = at(ph, tm + 0.02, -0.003);
        else p = at(ph, tm + 0.008, -0.0075);
        row.push(p); }
      rows.push(row); }
    const pos = [], uv = [], iMain = [], iTrim = [];
    rows.forEach((row, j) => row.forEach((p, i) => { pos.push(p.x, p.y, p.z); uv.push(i / NU * 10, j / NV * 4); }));
    for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + 1, c = a + NU + 1, dd = c + 1; (j >= NV - 2 ? iTrim : iMain).push(a, c, b, b, c, dd); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex([...iMain, ...iTrim]); g.addGroup(0, iMain.length, 0); g.addGroup(iMain.length, iTrim.length, 1); g.computeVertexNormals();
    { const N = g.attributes.normal; for (let j = 0; j < rows.length; j++) { const a = j * (NU + 1), b = a + NU, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); } }
    const trimM = o.headscarfTrim || new THREE.MeshStandardMaterial({ color: new THREE.Color(mat.userData.accent || mat.color.clone().multiplyScalar(0.7)), roughness: 0.7, side: THREE.DoubleSide });
    mat.side = THREE.DoubleSide;
    mesh(g, [mat, trimM], 0, 0, 0, HD);
    // the knot + two short tails
    const kp = O.clone().addScaledVector(knot, base(knot) + 0.032);
    const kg = new THREE.SphereGeometry(0.025, 24, 18), KP = kg.attributes.position;
    for (let i = 0; i < KP.count; i++) { d.set(KP.getX(i), KP.getY(i), KP.getZ(i)).normalize(); const rr = 0.025 * (1 + 0.06 * vnoise(d.x * 3, d.y * 3, d.z * 3, 7) + 0.1 * Math.sin(Math.atan2(d.x, d.y) * 3) - 0.18 * gss(d.x, 0.18)); KP.setXYZ(i, d.x * rr * 1.35, d.y * rr * 0.9, d.z * rr * 0.95); }
    kg.computeVertexNormals(); mesh(kg, mat, kp.x, kp.y, kp.z, HD).rotation.x = 0.5;
    // the scarf's triangular point, hanging from under the knot down the back of the neck
    { const NUc = 12, NVr = 12, fp = [], fuv = [], fi = [], tip = v3(0, kp.y - 0.125, kp.z - 0.004);
      for (let j = 0; j <= NVr; j++) { const t = j / NVr; for (let i = 0; i <= NUc; i++) { const u = i / NUc * 2 - 1, ph = u >= 0 ? Math.PI - u * 0.85 : -Math.PI - u * 0.85;
        const T = at(ph, thMax(ph) - 0.3, 0.0015), q = T.clone().lerp(tip, Math.pow(t, 0.85)); q.z -= (0.012 * Math.sin(Math.PI * t) + 0.006 * t) * (1 - u * u) + 0.004 * t; q.y += 0.006 * Math.sin(u * 5) * t;
        fp.push(q.x, q.y, q.z); fuv.push(u * 1.6, t * 1.4); } }
      for (let j = 0; j < NVr; j++) for (let i = 0; i < NUc; i++) { const a = j * (NUc + 1) + i, b = a + 1, c = a + NUc + 1, dd = c + 1; fi.push(a, c, b, b, c, dd); }
      const fg = new THREE.BufferGeometry(); fg.setAttribute("position", new THREE.Float32BufferAttribute(fp, 3)); fg.setAttribute("uv", new THREE.Float32BufferAttribute(fuv, 2)); fg.setIndex(fi); fg.computeVertexNormals(); mesh(fg, mat, 0, 0, 0, HD); }
    [-1, 1].forEach((s) => { const tg = new THREE.PlaneGeometry(0.046, 0.1, 5, 12), TP = tg.attributes.position;
      for (let i = 0; i < TP.count; i++) { const px = TP.getX(i), t = (0.05 - TP.getY(i)) / 0.1, w = 1 - 0.45 * t;
        TP.setXYZ(i, px * w + s * 0.03 * t + (t > 0.85 ? s * px * 0.4 : 0), -t * 0.095, -0.016 * t - 0.007 * Math.sin(Math.PI * t) + 0.004 * Math.sin(px * 90 + s)); }
      tg.computeVertexNormals(); const m = mesh(tg, mat, kp.x + s * 0.008, kp.y - 0.006, kp.z - 0.004, HD); m.rotation.set(-0.25, s * 0.25, 0); });
    return { edge: (ph) => at(ph, thMax(ph) + 0.01) };
  }

  /* ---------- a person: SEATED (hips on a chair at o.sit), facing +z in his own frame; or STANDING (o.stand); or a portrait bust ---------- */
  const L0 = 0.2, LUP = 0.29, LFO = 0.27;
  function ik(sh, wr, pole) {
    const D = new THREE.Vector3().subVectors(wr, sh), d = Math.min(D.length(), LUP + LFO - 0.002), dir = D.normalize();
    const a = (LUP * LUP - LFO * LFO + d * d) / (2 * d), h = Math.sqrt(Math.max(0, LUP * LUP - a * a));
    const pd = new THREE.Vector3().subVectors(pole, sh); pd.addScaledVector(dir, -pd.dot(dir)).normalize();
    return { el: sh.clone().addScaledVector(dir, a).addScaledVector(pd, h), wr: sh.clone().addScaledVector(dir, d) };
  }
  const _q = new THREE.Quaternion();
  let PERSON_N = 0;
  function jacketOf(o) {
    if (o.jacket) return o.jacket;
    const k = (o.top && o.top.userData && o.top.userData.kind) || "weave";
    if (k === "puffer") return "puffer";
    if (k === "knit") return "sweater";
    if (o.apron || o.collar || o.shortSleeve || o.shirtV) return "shirt";
    if (o.stand) return o.hood ? "parka" : "coat";
    return "shirt";
  }
  function makePerson(o) {
    const P = { o }, seed = 1000 + 37 * (++PERSON_N), R = rng(seed);
    const G = new THREE.Group(); G.position.set(o.x || 0, 0, o.z || 0); G.rotation.y = o.ry || 0; G.scale.setScalar(o.scale || 1); o.parent.add(G); P.G = G;
    const SK = o.skinMat || skinMat(o.skin || 0xc99a80), top = o.top || cloth(0x555a60), pants = o.pants || cloth(0x2b2f38), fem = !!o.fem, sit = o.sit ?? 0.47;
    P.SK = SK;
    const kind = jacketOf(o); P.jacket = kind;
    const GB = GARB[kind], fk = fem ? 0.88 : 1;
    const footKind = o.footwear || (o.shoe === MP.sneaker ? "sneaker" : (!o.shoe || o.shoe === MP.shoe) ? "dress" : "boot");
    const shoeM = o.shoe || MP.shoe;
    const pc = pants.color, jeans = (pants.userData.kind || "weave") === "weave" && pc && pc.b > pc.r + 0.06;
    const PV = garmentMat(pants);
    const legPost = (seamSide) => (x, y, z, s) => { const r = Math.hypot(x, z) || 1; let c = s; if (jeans) { c *= 1 + 0.13 * Math.pow(Math.max(0, z / r), 2); if (Math.abs(x) / r > 0.988) c *= 0.74; } return [x, y, z, c]; };
    const legBat = batcher();
    /* trousers: a thigh + a knee ball + a shin that breaks over the shoe; the hem tilts (higher in front) */
    const thighPts = (len, r0, r1) => { const pts = [], sh = []; for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push([lerp(r0, r1, Math.pow(t, 0.9)) + 0.006 * Math.sin(Math.PI * t) * (1 - t) + 0.0015 * gss(t - 0.9, 0.03), t * len]); sh.push(1 - 0.08 * gss(t - 0.95, 0.03)); } capEnds(pts, sh, true, true, 0.7); return [pts, sh]; };
    const shinPts = (len, r0, r1, hemR) => { const pts = [], sh = []; for (let i = 0; i <= 24; i++) { const t = i / 24; let r = lerp(r0, r1, t) + 0.004 * Math.sin(Math.PI * Math.min(1, t * 1.6)) * (1 - t);
        r += (hemR - r1) * sst(0.8, 1, t) + 0.004 * gss(t - 0.88, 0.035) + 0.0022 * gss(t - 0.06, 0.03) - 0.0012 * gss(t - 0.13, 0.02); pts.push([r, t * len]); sh.push((1 - 0.12 * gss(t - 0.93, 0.02)) * (1 - 0.1 * gss(t - 0.11, 0.025))); }
      capEnds(pts, sh, true, false, 0.7); const re = pts[pts.length - 1][0]; pts.push([re * 0.86, len + 0.001], [re * 0.84, len - 0.025], [0.001, len - 0.025]); sh.push(0.6, 0.3, 0.3); return [pts, sh]; };
    const hemTilt = (len) => (x, y, z, s) => { const r = Math.hypot(x, z) || 1, e = sst(len - 0.05, len, y), el = sst(len - 0.2, len, y); return [x * (1 - 0.1 * el), y - e * 0.012 * (z / r) + e * 0.004, z * (1 + 0.07 * el), s]; };
    const pelvis = (parent, cx, cy, cz, rx, ry, rzf, rzb) => { const g = new THREE.SphereGeometry(1, 40, 24), Pp = g.attributes.position, col = [];
      for (let i = 0; i < Pp.count; i++) { const x = Pp.getX(i), y = Pp.getY(i), z = Pp.getZ(i); const lo = Math.max(0, -y); Pp.setXYZ(i, x * rx * (1 - 0.32 * Math.pow(lo, 1.5)), y * ry, z * (z > 0 ? rzf * (1 - 0.4 * lo) : rzb * (1 - 0.12 * lo))); let c = 1; if (jeans) c *= 1 + 0.08 * Math.max(0, z); col.push(c, c, c); }
      g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); mesh(g, PV, cx, cy, cz, parent); };
    if (!o.bust && o.stand) {
      /* 37 frizura: STANDING (sit = the hip height): straight legs, a slight knee, the feet under the hips; or a long skirt */
      P.legs = new THREE.Group(); G.add(P.legs);
      if (o.skirt) {
        const sk = new THREE.LatheGeometry([[0.15, sit + 0.16], [0.17, sit + 0.05], [0.21, sit - 0.25], [0.27, sit * 0.4], [0.34, 0.06], [0.355, 0.0]].map(([r, y]) => new THREE.Vector2(r, y)).reverse(), 64);
        const Pp = sk.attributes.position; for (let i = 0; i < Pp.count; i++) { const x = Pp.getX(i), z = Pp.getZ(i), y = Pp.getY(i), a = Math.atan2(x, z), k = 1 + 0.035 * Math.sin(a * 11) * (1 - y / (sit + 0.16)); Pp.setXYZ(i, x * k, y, z * k * 0.86); }
        sk.computeVertexNormals(); const m = mesh(sk, o.skirt, 0, 0, 0, P.legs); m.material.side = THREE.DoubleSide;
      } else {
        /* dijaspora: each leg = a hip pivot (the thigh) + a knee pivot (the shin + the foot), so it can WALK (P.walk) */
        P.legJ = [];
        [-1, 1].forEach((s) => {
          const hip = v3(s * 0.095, sit + 0.02, 0.0), knee = v3(s * 0.1, sit * 0.52, 0.018), ank = v3(s * 0.105, 0.09, -0.004);
          const HJ = new THREE.Group(); HJ.position.copy(hip); P.legs.add(HJ);
          const kr = knee.clone().sub(hip), [tp, ts] = thighPts(kr.length(), (fem ? 0.066 : 0.074), (fem ? 0.05 : 0.057));
          mesh(tubeBetween(v3(0, 0, 0), kr, tp, ts, 36, legPost(s)), PV, 0, 0, 0, HJ);
          const KJ = new THREE.Group(); KJ.position.copy(kr); HJ.add(KJ);
          const kb = new THREE.SphereGeometry(fem ? 0.0488 : 0.0552, 24, 16); ones(kb); mesh(kb, PV, 0, 0.0, 0.0, KJ);
          const ft = ank.clone().sub(knee), hemY = footKind === "boot" ? 0.0 : -0.022, end = ft.clone().add(v3(0, hemY, 0.006));
          const [sp, ss] = shinPts(end.length(), (fem ? 0.05 : 0.056), (fem ? 0.044 : 0.05), (fem ? 0.05 : 0.055) + (footKind === "boot" ? 0.006 : 0));
          mesh(tubeBetween(v3(0, 0, 0), end, sp, ss, 36, (x, y, z, c) => { const a = legPost(s)(x, y, z, c); return hemTilt(end.length())(a[0], a[1], a[2], a[3]); }), o.shins ? garmentMat(o.shins) : PV, 0, 0, 0, KJ);
          makeFoot(footKind, fem, shoeM, KJ, s, seed + (s > 0 ? 1 : 2)).position.copy(ft);
          P.legJ.push({ HJ, KJ });
        });
        pelvis(P.legs, 0, sit + 0.01, 0.0, 0.16, 0.074, 0.08, 0.118);
      }
    }
    if (!o.bust && !o.stand) {
      [-1, 1].forEach((s) => {
        const hip = v3(s * 0.1, sit + 0.06, 0.02), knee = v3(s * 0.115, sit + 0.07, 0.43), ank = v3(s * 0.125, 0.09, 0.47);
        const [tp, ts] = thighPts(knee.distanceTo(hip), fem ? 0.068 : 0.074, fem ? 0.052 : 0.058);
        mesh(tubeBetween(hip, knee, tp, ts, 36, legPost(s)), PV, 0, 0, 0, G);
        const kb = new THREE.SphereGeometry(fem ? 0.05 : 0.0565, 24, 16); ones(kb); mesh(kb, PV, knee.x, knee.y, knee.z, G);
        const end = ank.clone().add(v3(0, footKind === "boot" ? 0.0 : -0.022, 0.006));
        const [sp, ss] = shinPts(end.distanceTo(knee), fem ? 0.05 : 0.056, fem ? 0.044 : 0.05, (fem ? 0.05 : 0.055) + (footKind === "boot" ? 0.006 : 0));
        mesh(tubeBetween(knee, end, sp, ss, 36, (x, y, z, c) => { const a = legPost(s)(x, y, z, c); return hemTilt(end.distanceTo(knee))(a[0], a[1], a[2], a[3]); }), o.shins ? garmentMat(o.shins) : PV, 0, 0, 0, G);
        makeFoot(footKind, fem, shoeM, G, s, seed + (s > 0 ? 1 : 2)).position.copy(ank);
      });
      pelvis(G, 0, sit + 0.03, 0.04, fem ? 0.17 : 0.172, 0.09, 0.17, 0.13);
    }
    legBat.flush();

    /* ---------------- the torso ---------------- */
    const TOR = new THREE.Group(); TOR.position.set(0, sit + 0.08, 0); G.add(TOR); P.TOR = TOR;
    const spec = torsoSpec(kind, fem, !!o.stand), S = makeTorso(spec); P.surf = S;
    const TV = garmentMat(top), SL = garmentMat(o.sleeve || top);
    const body = mesh(S.geo, TV, 0, 0, 0, TOR); P.body = body;
    const bat = batcher();
    const snowT = [body];
    const ZF = S.solve(0, 0.33).p.z;   // the chest's front
    let collarR = null;   // the stand collar's outer radius at (phi, y) (for the scarf + the hood rim)
    const bodyR = (ph, y) => { let r = S.radiusAt(ph, y); r = r > 0 ? r + S.dmax : 0; if (collarR) r = Math.max(r, collarR(ph, y)); if (y > 0.5) r = Math.max(r, 0.056); return r; };
    const pushOut = (p, eps) => { for (let k = 0; k < 2; k++) { const ph = Math.atan2(p.x, p.z), R0 = bodyR(ph, p.y) + eps, rp = Math.hypot(p.x, p.z); if (rp < R0 && rp > 1e-5) { p.x *= R0 / rp; p.z *= R0 / rp; } } return p; };
    /* the stand collar (puffer, parka): a thick rounded ring round the neck, quilted, zipped to the top */
    const standCollar = (c) => {
      const t = c.rOut - c.rIn, pts = [[c.rOut, 0], ...(c.quilt ? [[c.rOut, 0.44], [c.rOut - 0.005, 0.5], [c.rOut, 0.56]] : []), [c.rOut, 0.84], [c.rOut - t * 0.12, 0.96], [c.rOut - t * 0.5, 1.0], [c.rIn + t * 0.12, 0.96], [c.rIn, 0.84], [c.rIn, 0]];
      const sh = pts.map(([r, y], i) => (i >= pts.length - 3 ? 0.55 : c.quilt && Math.abs(y - 0.5) < 0.02 ? 0.62 : 1));
      const g = lathe(pts, 72, sh), Pp = g.attributes.position;
      const h = (ph) => lerp(c.yB, c.yF, Math.pow((1 + Math.cos(ph)) / 2, 1.6));
      for (let i = 0; i < Pp.count; i++) { const x = Pp.getX(i), yn = Pp.getY(i), z = Pp.getZ(i), ph = Math.atan2(x, z); Pp.setXYZ(i, x, c.y0 + yn * (h(ph) - c.y0), z * (z > 0 ? c.fz : c.bz) + c.zc); }
      latheNormals(g); const m = mesh(g, TV, 0, 0, 0, TOR); snowT.push(m);
      collarR = (ph, y) => { if (y < c.y0 || y > h(ph) + 0.004) return 0; const cs = Math.cos(ph); return c.rOut * lerp(1, cs > 0 ? c.fz : c.bz, cs * cs) + Math.max(0, c.zc * cs); };
      return { front: c.rOut * c.fz + c.zc, yF: c.yF };
    };
    /* the folded collar (a shirt's, a coat's): a strip from the fold line round the neck to its edge lying on the shoulders, the two
       front ends reaching down to points on the chest */
    const foldCollar = (c, mat) => {
      const NU = 64, NW = 6, pos = [], uv = [], idx = [];
      const pt = (s) => { const q = S.solve(s * c.px, c.py); return q.p.clone().addScaledVector(q.n, 0.004 + S.dmax); }, PL = pt(1), PR = pt(-1);
      for (let i = 0; i <= NU; i++) { const ph = c.gap + i / NU * (2 * Math.PI - 2 * c.gap), ff = Math.min(ph, 2 * Math.PI - ph), sgn = Math.sin(ph) >= 0 ? 1 : -1, bf = 1 - sst(c.gap, c.gap + 1.15, ff);
        const yT = lerp(c.yTop, c.yTopF, Math.pow(Math.max(0, Math.cos(ph)), 2)), tp = v3(c.rIn * Math.sin(ph), yT, c.rIn * Math.cos(ph) + 0.01);
        const ring = v3(c.rOut * Math.sin(ph), c.yOut, c.rOut * Math.cos(ph) * 0.96 + 0.01), out = ring.lerp(sgn > 0 ? PL : PR, bf), rad = v3(Math.sin(ph), 0, Math.cos(ph));
        for (let j = 0; j <= NW; j++) { const w = j / NW, p = tp.clone().lerp(out, w); p.addScaledVector(rad, 0.008 * Math.sin(Math.PI * w)); p.y += 0.005 * Math.sin(Math.PI * w);
          pushOut(p, 0.003 + 0.004 * w); pos.push(p.x, p.y, p.z); uv.push(i / NU * 0.4, w * 0.05); } }
      for (let i = 0; i < NU; i++) for (let j = 0; j < NW; j++) { const a = i * (NW + 1) + j, b = a + 1, cc = a + NW + 1, d = cc + 1; idx.push(a, b, cc, b, d, cc); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); ones(g);
      const m = mesh(g, dsMat(mat), 0, 0, 0, TOR); snowT.push(m); return m;
    };
    /* rib crew neck (sweater, tee) */
    const crew = (mat, tube, y) => { const r0 = Math.max(0.056, S.radiusAt(0, y)), g = new THREE.TorusGeometry(1, 0.5, 10, 120), Pp = g.attributes.position, col = [];
      for (let i = 0; i < Pp.count; i++) { const x = Pp.getX(i), yy = Pp.getY(i), z = Pp.getZ(i), ph = Math.atan2(x, yy), c = Math.cos(ph * 60), rr = Math.hypot(x, yy), rt = (rr - 1) / 0.5;
        const R0 = Math.max(0.056, S.radiusAt(Math.atan2(x, yy), y)) + 0.002, k = (R0 + rt * tube * (1 + 0.08 * c)) / rr; Pp.setXYZ(i, x * k, yy * k, z * tube * 1.3); col.push(0.86 + 0.12 * c, 0.86 + 0.12 * c, 0.86 + 0.12 * c); }
      g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.rotateX(Math.PI / 2); g.translate(0, y, 0); g.computeVertexNormals(); mesh(g, garmentMat(mat), 0, 0, 0, TOR); };
    const zip = (x0, y0, x1, y1, n = 24, w = 0.0078, lift = 0.0025) => { const pts = []; for (let i = 0; i <= n; i++) pts.push([lerp(x0, x1, i / n), lerp(y0, y1, i / n)]);
      ribbonOn(S, pts, w * 1.8, lift - 0.0008, tintMat(top, 0.78), TOR, bat, 1); return ribbonOn(S, pts, w, lift, KM_.zip, TOR, bat, 50); };
    const puller = (p, n, down, scale = 1) => { const q = qFromTo(Z1, n); bat.add(rbox(0.013 * scale, 0.014 * scale, 0.007 * scale, 0.002), KM_.metal, TOR, p.clone().addScaledVector(n, 0.004), q);
      const tab = rbox(0.009 * scale, 0.026 * scale, 0.003, 0.0015); bat.add(tab, KM_.darkMetal, TOR, p.clone().addScaledVector(n, 0.007).addScaledVector(down, 0.017 * scale), q); };
    P.pockets = [];
    if (kind === "puffer") {
      const col = standCollar({ rIn: fem ? 0.06 : 0.066, rOut: fem ? 0.08 : 0.088, y0: 0.5, yB: o.scarf ? 0.578 : 0.605, yF: o.scarf ? 0.548 : 0.566, zc: 0.012, fz: 1.12, bz: 0.94, quilt: true });
      const Q = zip(0, S.Y0 + 0.006, 0, 0.535, 40);
      bat.add(rbox(0.0075, col.yF - 0.51, 0.003, 0.0012), KM_.zip, TOR, v3(0, (col.yF + 0.51) / 2, col.front + 0.0012));
      puller(v3(0, col.yF - 0.012, col.front - 0.002), v3(0, 0, 1), v3(0, -1, 0));
      spec.pockets.forEach(([x0, y0, x1, y1], i) => { const Qp = zip(x0, y0, x1, y1, 10, 0.009, 0.002); const s = Math.sign(x0), mid = Qp[0]; puller(mid.p, mid.n, v3(s * 0.25, -1, 0).normalize(), 0.8);
        const m = Qp[5]; P.pockets[s < 0 ? 0 : 1] = { type: "slit", m: m.p.clone(), n: m.n.clone(), s }; });
    }
    if (kind === "parka" || kind === "coat") {
      if (kind === "parka") {
        const col = standCollar({ rIn: fem ? 0.062 : 0.068, rOut: fem ? 0.08 : 0.087, y0: 0.5, yB: o.scarf ? 0.575 : 0.6, yF: o.scarf ? 0.548 : 0.565, zc: 0.012, fz: 1.12, bz: 0.94, quilt: false });
        // a storm flap over the zip, snaps down it
        patchOn(S, { y1: 0.525, y0: S.Y0 + 0.006, xa: () => -0.028, xb: () => 0.014, lift: (u) => 0.0035 + 0.0015 * Math.sin(Math.PI * u), nx: 4, ny: 30, onBase: true }, top, TOR, bat);
        bat.add(rbox(0.04, col.yF - 0.51, 0.006, 0.002), top, TOR, v3(-0.007, (col.yF + 0.51) / 2, col.front + 0.001));
        for (let k = 0; k < 6; k++) { const y = lerp(0.47, S.Y0 + 0.06, k / 5), q = S.solve(-0.007, y); const g = new THREE.CylinderGeometry(0.0062, 0.0062, 0.003, 16); g.rotateX(Math.PI / 2); bat.add(g, KM_.metal, TOR, q.p.clone().addScaledVector(q.n, 0.0075), qFromTo(Z1, q.n)); }
      } else {
        // a wide turned-down collar with lapels, a V of a dark knit under it, a placket with big buttons
        patchOn(S, { y1: 0.53, y0: 0.37, xa: (y) => -(0.012 + 0.07 * sst(0.37, 0.53, y)), xb: (y) => 0.012 + 0.07 * sst(0.37, 0.53, y), lift: () => 0.0012, nx: 6, ny: 10 }, o.collarMat || cloth(0x2a2a2e, "knit"), TOR, bat);
        foldCollar({ rIn: fem ? 0.066 : 0.072, yTop: 0.6, yTopF: 0.575, rOut: fem ? 0.12 : 0.135, yOut: 0.5, px: 0.05, py: 0.37, gap: 0.24 }, top);
        patchOn(S, { y1: 0.37, y0: S.Y0 + 0.008, xa: () => -0.03, xb: () => 0.028, lift: (u) => 0.0028 + 0.001 * Math.sin(Math.PI * u), nx: 4, ny: 30 }, top, TOR, bat);
        const nb = 5; for (let k = 0; k < nb; k++) { const y = lerp(0.32, S.Y0 + 0.07, k / (nb - 1)), q = S.solve(-0.004, y); const g = new THREE.SphereGeometry(0.0105, 16, 8); g.scale(1, 1, 0.38); bat.add(g, KM_.horn, TOR, q.p.clone().addScaledVector(q.n, 0.0045), qFromTo(Z1, q.n)); }
      }
      // flap pockets over the hips (+ a chest pocket on a parka)
      [-1, 1].forEach((s) => {
        const yT = kind === "parka" ? -0.04 : -0.06, yB = kind === "parka" ? -0.17 : -0.11, xa = s < 0 ? -0.175 : 0.058, xb = s < 0 ? -0.058 : 0.175;
        if (kind === "parka") patchOn(S, { y1: yT, y0: yB, xa: () => xa, xb: () => xb, lift: (u, w) => 0.004 + 0.006 * Math.sin(Math.PI * u) * Math.sin(Math.PI * Math.min(1, w * 1.3)), nx: 8, ny: 8 }, top, TOR, bat);
        patchOn(S, { y1: yT + 0.012, y0: yT - 0.035, xa: () => xa - 0.004, xb: () => xb + 0.004, lift: (u, w) => (kind === "parka" ? 0.0115 : 0.004) + 0.0025 * Math.sin(Math.PI * u) * (1 - w), nx: 8, ny: 4 }, top, TOR, bat);
        if (kind === "parka") { const q = S.solve((xa + xb) / 2, yT - 0.028); bat.add(new THREE.CylinderGeometry(0.0055, 0.0055, 0.003, 14).rotateX(Math.PI / 2), KM_.metal, TOR, q.p.clone().addScaledVector(q.n, 0.016), qFromTo(Z1, q.n)); }
        const m = S.solve((xa + xb) / 2, yT + 0.004); P.pockets[s < 0 ? 0 : 1] = { type: "flap", m: m.p.clone(), n: m.n.clone(), s };
      });
      if (kind === "parka") patchOn(S, { y1: 0.34, y0: 0.26, xa: () => 0.05, xb: () => 0.13, lift: (u, w) => 0.003 + 0.003 * Math.sin(Math.PI * u) * Math.sin(Math.PI * w), nx: 6, ny: 6 }, top, TOR, bat);
      if (kind === "parka") patchOn(S, { y1: 0.352, y0: 0.325, xa: () => 0.046, xb: () => 0.134, lift: () => 0.0072, nx: 6, ny: 2 }, top, TOR, bat);
    }
    if (kind === "sweater") {
      if (o.blouse) {   // an open cardigan over a blouse: the blouse in the opening, the button bands, a few buttons
        const hw = (y) => 0.028 + 0.058 * sst(0.16, 0.53, y);
        patchOn(S, { y1: 0.532, y0: S.Y0 + 0.004, xa: (y) => -hw(y), xb: (y) => hw(y), lift: (u, w) => 0.0022 + 0.0055 * (1 - sst(0, 0.22, w)), nx: 18, ny: 44, wall: false }, o.blouse, TOR, bat);
        [-1, 1].forEach((s) => { const pts = []; for (let k = 0; k <= 26; k++) { const y = lerp(S.Y0 + 0.006, 0.518, k / 26); pts.push([s * (hw(y) + 0.007), y]); } ribbonOn(S, pts, 0.02, 0.005, top, TOR, bat, 1);
          if (s < 0) for (let k = 0; k < 5; k++) { const y = lerp(0.24, S.Y0 + 0.05, k / 4), q = S.solve(s * (hw(y) + 0.008), y); const g = new THREE.SphereGeometry(0.0062, 12, 8); g.scale(1, 1, 0.45); bat.add(g, KM_.pearl || MP.pearl, TOR, q.p.clone().addScaledVector(q.n, 0.0055), qFromTo(Z1, q.n)); } });
        const ng = new THREE.TorusGeometry(Math.max(0.05, S.radiusAt(0, 0.538)) + 0.003, 0.0045, 8, 64); ng.rotateX(Math.PI / 2); ng.scale(1, 1, 1.05); ng.translate(0, 0.538, 0.004); ones(ng); bat.add(ng, o.blouse, TOR);
      } else crew(top, 0.013 * fk, 0.538);
    }
    if (kind === "shirt") {
      if (o.collar || o.apron) {   // a dress shirt: the placket + buttons, the collar band + the folded collar, a belt (tucked in)
        patchOn(S, { y1: 0.53, y0: S.Y0 + 0.004, xa: () => -0.016, xb: () => 0.016, lift: () => 0.0022, nx: 3, ny: 24 }, top, TOR, bat);
        for (let k = 0; k < 6; k++) { const y = lerp(0.49, S.Y0 + 0.06, k / 5), q = S.solve(0, y); const g = new THREE.CylinderGeometry(0.0052, 0.0052, 0.002, 12); g.rotateX(Math.PI / 2); bat.add(g, KM_.shirtBtn, TOR, q.p.clone().addScaledVector(q.n, 0.0042), qFromTo(Z1, q.n)); }
        const band = lathe([[0.057 * fk + 0.002, 0.528], [0.057 * fk + 0.002, 0.572], [0.054 * fk, 0.574]], 48); band.scale(1, 1, 1.04); band.translate(0, 0, 0.01); bat.add(band, dsMat(o.collarMat || top), TOR);
        foldCollar({ rIn: 0.06 * fk, yTop: 0.582, yTopF: 0.566, rOut: 0.09 * fk, yOut: 0.535, px: 0.052, py: 0.488, gap: 0.2 }, o.collarMat || top);
        bandAround(S, -0.066, -0.032, 0.0045, KM_.belt, TOR, bat);
        if (!o.apron) { const q = S.solve(0, -0.049); bat.add(rbox(0.05, 0.04, 0.006, 0.006), KM_.metal, TOR, q.p.clone().addScaledVector(q.n, 0.011), qFromTo(Z1, q.n)); bat.add(rbox(0.036, 0.026, 0.006, 0.004), KM_.belt, TOR, q.p.clone().addScaledVector(q.n, 0.0125), qFromTo(Z1, q.n)); }
      } else crew(top, 0.009 * fk, 0.538);   // a tee
    }
    if (o.collar && kind === "sweater") foldCollar({ rIn: 0.066 * fk, yTop: 0.582, yTopF: 0.566, rOut: 0.095 * fk, yOut: 0.528, px: 0.048, py: 0.49, gap: 0.2 }, o.collarMat || cloth(0xdfe6ee));
    if (!P.pockets.length) [-1, 1].forEach((s) => {   // the trousers' front pockets (on the hips)
      const x = s * 0.118, y = -0.105, c = v3(0, -0.08, 0), rx = 0.165, ry = 0.1, rz = 0.116; const dy = y - c.y, z = rz * Math.sqrt(Math.max(0.02, 1 - (x / rx) ** 2 - (dy / ry) ** 2));
      P.pockets[s < 0 ? 0 : 1] = { type: "trouser", m: v3(x, y, z), n: v3(x / rx ** 2, dy / ry ** 2, z / rz ** 2).normalize(), s }; });
    /* the hood (o.hood), down on the back: a soft bag over the shoulder blades + the opening's rim round the neck (faux fur: o.fur) */
    if (o.hood) {
      const fur = o.fur ?? (kind === "parka"), hz = S.solve(0, 0.44, -1).b.z;
      /* the hood's pouch: lofted from the rim's back half down to a U at the shoulder blades, bulging (the empty hood), a centre seam */
      const TRr = fur ? 0.03 : 0.02, NA = 36, NT = 22, hp = [], hc = [], hi = [];
      for (let j = 0; j <= NT; j++) { const t = j / NT; for (let i = 0; i <= NA; i++) { const a = i / NA * 2 - 1, ph = Math.PI - a * 1.55;
        const yr = lerp(0.522, 0.552, (1 - Math.cos(ph)) / 2), yb = 0.335 + 0.11 * a * a, y = lerp(yr, yb, Math.pow(t, 0.9));
        const Rr = Math.max(0.08, bodyR(ph, yr) + TRr * 0.85) + TRr * 0.15, Rb = bodyR(ph, y) + S.dmax + 0.004;
        const bul = (0.03 + 0.008 * Math.sin(a * 9 + 0.7)) * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.05)), 0.7) * Math.pow(1 - a * a, 0.6) - 0.004 * gss(a, 0.04) * sst(0.1, 0.4, t);
        const R = lerp(Rr, Rb, sst(0, 0.3, t)) + bul * sst(0.0, 0.25, t); hp.push(R * Math.sin(ph), y + 0.006 * Math.sin(Math.PI * t) * (1 - a * a), R * Math.cos(ph));
        const sh = (0.78 + 0.22 * sst(0.0, 0.5, 1 - t)) * (1 - 0.18 * gss(a, 0.04)); hc.push(sh, sh, sh); } }
      for (let j = 0; j < NT; j++) for (let i = 0; i < NA; i++) { const a = j * (NA + 1) + i, b = a + 1, c = a + NA + 1, dd = c + 1; hi.push(a, b, c, b, dd, c); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(hp, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(hc, 3)); g.setIndex(hi); g.computeVertexNormals();
      snowT.push(mesh(g, dsMat(TV), 0, 0, 0, TOR));
      const pts = [];
      [-1.35, -1.85, -2.4, -2.9, Math.PI, 2.9, 2.4, 1.85, 1.35].forEach((ph) => { const y = lerp(0.522, 0.552, (1 - Math.cos(ph)) / 2); const p = v3(0.08 * Math.sin(ph), y, 0.08 * Math.cos(ph)); pushOut(p, TRr * 0.85); pts.push(p); });
      const curve = new THREE.CatmullRomCurve3(pts), tg = new THREE.TubeGeometry(curve, 72, TRr, fur ? 16 : 12, false);
      if (fur) { const TP = tg.attributes.position, cc = [], c0 = V(); for (let i = 0; i < TP.count; i++) { const ii = Math.floor(i / 17); curve.getPointAt(Math.min(1, ii / 72), c0); const d = v3(TP.getX(i), TP.getY(i), TP.getZ(i)).sub(c0); const n = vnoise(TP.getX(i) * 50, TP.getY(i) * 50, TP.getZ(i) * 50, seed) * 0.32 + vnoise(TP.getX(i) * 24, TP.getY(i) * 24, TP.getZ(i) * 24, seed + 3) * 0.14 + vnoise(TP.getX(i) * 115, TP.getY(i) * 115, TP.getZ(i) * 115, seed + 5) * 0.09; d.multiplyScalar(1 + n); TP.setXYZ(i, c0.x + d.x, c0.y + d.y, c0.z + d.z); const s = 0.86 + 0.3 * n; cc.push(s * 0.78, s * 0.7, s * 0.6); } tg.setAttribute("color", new THREE.Float32BufferAttribute(cc, 3)); tg.computeVertexNormals(); }
      else ones(tg);
      const fm = fur ? (o.fur && o.fur.isMaterial ? o.fur : KM_.fur) : TV;
      snowT.push(mesh(tg, fm, 0, 0, 0, TOR));
      [pts[0], pts[pts.length - 1]].forEach((p) => { const sg = new THREE.SphereGeometry(TRr * 1.02, 14, 10); ones(sg, fur ? 0.85 : 1); if (fur) { const SP = sg.attributes.position; for (let i = 0; i < SP.count; i++) { const k = 1 + 0.25 * vnoise(SP.getX(i) * 50, SP.getY(i) * 90, SP.getZ(i) * 90, seed); SP.setXYZ(i, SP.getX(i) * k, SP.getY(i) * k, SP.getZ(i) * k); } sg.computeVertexNormals(); const C = sg.attributes.color; for (let i = 0; i < C.count; i++) C.setXYZ(i, 0.68, 0.61, 0.52); } mesh(sg, fm, p.x, p.y, p.z, TOR); });
      // the drawcords (hanging from the collar's front)
      [-1, 1].forEach((sd) => { const a = S.solve(sd * 0.035, 0.5), b = S.solve(sd * 0.04, 0.4); const p0 = a.p.clone().addScaledVector(a.n, 0.007 + S.dmax), p1 = b.p.clone().addScaledVector(b.n, 0.006 + S.dmax); const cg = new THREE.TubeGeometry(new THREE.LineCurve3(p0, p1), 4, 0.0028, 6, false); bat.add(cg, KM_.whiteLace, TOR); bat.add(new THREE.CylinderGeometry(0.0036, 0.0036, 0.016, 8), KM_.darkMetal, TOR, p1.clone().add(v3(0, -0.008, 0)), qFromTo(Y1, p1.clone().sub(p0))); });
    }
    if (o.blouse && kind !== "sweater") patchOn(S, { y1: 0.5, y0: 0.1, xa: () => -0.042, xb: () => 0.042, lift: () => 0.001, nx: 4, ny: 12 }, o.blouse, TOR, bat);
    if (o.vneck) { const q = S.solve(0, 0.5); const vn = mesh(new THREE.SphereGeometry(0.045, 20, 14), SK, q.p.x, q.p.y, q.p.z - 0.012, TOR, false); vn.scale.set(0.85, 1.05, 0.32); }
    if (o.necklace) {   // pearls round the neck (front half), ON the surface
      for (let k = 0; k <= 28; k++) { const ps = (k / 28 * 2 - 1) * 1.55, y = 0.476 + 0.068 * Math.pow(Math.abs(ps) / 1.55, 1.6), r = Math.max(bodyR(ps, y), 0.052) + 0.0062;
        bat.add(new THREE.SphereGeometry(0.005, 12, 10), MP.pearl, TOR, v3(r * Math.sin(ps), y, r * Math.cos(ps))); }
    }
    /* 37 frizura: a barber's apron (a front panel from the chest to mid-thigh + a neck strap + waist ties), ON the new surface */
    if (o.apron) {
      const hw = (y) => Math.min(0.15, y > 0.22 ? 0.085 + 0.115 * Math.pow(Math.max(0, 1 - (y - 0.22) / 0.28), 0.6) : 0.2);
      o.apron.side = THREE.DoubleSide;
      patchOn(S, { y1: 0.5, y0: -0.4, xa: (y) => -hw(y), xb: (y) => hw(y), lift: () => 0.008, nx: 14, ny: 40, below: true, flare: 0.05, wall: true, onBase: true }, o.apron, TOR, null);
      // the neck strap (over the shoulders, behind the neck) + the waist ties round to a bow at the back
      const sp = []; [[-0.085, 0.5, 1], [-0.078, 0.54, 0.6], [-0.05, 0.565, -0.3], [0, 0.575, -1], [0.05, 0.565, -0.3], [0.078, 0.54, 0.6], [0.085, 0.5, 1]].forEach(([x, y, zs]) => { const p = v3(x, y, zs * 0.05); pushOut(p, 0.006); sp.push(p); });
      sp[0] = S.solve(-0.08, 0.495).b.addScaledVector(S.solve(-0.08, 0.495).n, 0.012); sp[6] = S.solve(0.08, 0.495).b.addScaledVector(S.solve(0.08, 0.495).n, 0.012);
      const stg = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp), 40, 0.0055, 6, false); ones(stg); bat.add(stg, o.apron, TOR);
      bandAround(S, -0.005, 0.012, 0.004, o.apron, TOR, bat, 1.3, 2 * Math.PI - 1.3);
      /* dijaspora-leo v4: a printed logo on the apron's chest (o.apronLogo = a transparent material with the mark) */
      if (o.apronLogo) { const q = S.solve(0, 0.355); const lg = new THREE.Mesh(new THREE.PlaneGeometry(0.085, 0.076), o.apronLogo); lg.position.copy(q.b).addScaledVector(q.n, 0.0115); lg.quaternion.copy(qFromTo(Z1, q.n)); lg.renderOrder = 3; TOR.add(lg); }
      const bq = S.solve(0, 0.004, -1); [-1, 1].forEach((sd) => { const tg = new THREE.TorusGeometry(0.018, 0.005, 6, 16); tg.scale(1, 0.6, 0.5); bat.add(tg, o.apron, TOR, bq.b.clone().add(v3(sd * 0.02, 0, -0.012))); const tl = rbox(0.012, 0.07, 0.003, 0.001); bat.add(tl, o.apron, TOR, bq.b.clone().add(v3(sd * 0.012, -0.04, -0.01)), new THREE.Quaternion().setFromAxisAngle(Z1, sd * 0.2)); });
    }
    /* 37 frizura: the groom's shirt front + bow tie under a suit jacket (o.shirtV = shirt material, o.bowtie = tie material) */
    if (o.shirtV) {
      const half = (y) => 0.075 * clamp((y - 0.24) / 0.3, 0, 1);
      patchOn(S, { y1: 0.54, y0: 0.24, xa: (y) => -half(y), xb: (y) => half(y) + 1e-4, lift: () => 0.002, nx: 8, ny: 12, wall: false }, o.shirtV, TOR, bat);
      const lap = cloth(0x10131a, "weave", 0.35);
      [-1, 1].forEach((sd) => patchOn(S, { y1: 0.54, y0: 0.24, xa: (y) => (sd < 0 ? -half(y) - 0.05 - 0.02 * clamp((y - 0.36) / 0.18, 0, 1) : half(y)), xb: (y) => (sd < 0 ? -half(y) : half(y) + 0.05 + 0.02 * clamp((y - 0.36) / 0.18, 0, 1)), lift: () => 0.004, nx: 8, ny: 12 }, lap, TOR, bat));
      const BYy = 0.515, bq = S.solve(0, BYy), bz = bq.p.z + 0.008;
      if (o.bowtie) { [-1, 1].forEach((sd) => { const w = mesh(new THREE.ConeGeometry(0.02, 0.045, 4), o.bowtie, sd * 0.022, BYy, bz, TOR, false); w.rotation.set(0, 0, sd * Math.PI / 2); w.scale.set(1, 1, 0.4); });
        mesh(new THREE.SphereGeometry(0.008, 10, 8), o.bowtie, 0, BYy, bz + 0.003, TOR, false); }
      if (o.flower) { const fx = -0.115, fy = 0.43, fq = S.solve(fx, fy), fz = fq.p.z + 0.01; mesh(new THREE.SphereGeometry(0.016, 14, 10), o.flower, fx, fy, fz, TOR, false).scale.set(1, 1, 0.55); mesh(new THREE.SphereGeometry(0.011, 10, 8), o.flower, fx + 0.01, fy + 0.009, fz + 0.006, TOR, false); }
    }
    /* the scarf: a thick soft knitted roll round the neck ON the collar / the shoulders (lumpy wraps), a knot, two hanging ends with fringe */
    if (o.scarf) {
      const TR = 0.031 * (fem ? 0.9 : 1), pts = [], N = 48;
      for (let k = 0; k < N; k++) { const ph = k / N * Math.PI * 2, y = 0.547 - 0.016 * Math.cos(ph) - 0.006 * Math.cos(2 * ph); const p = v3(0.09 * Math.sin(ph), y, 0.1 * Math.cos(ph) + 0.01);
        for (let it = 0; it < 3; it++) { const a = Math.atan2(p.x, p.z), need = Math.max(bodyR(a, p.y - TR * 0.6), bodyR(a, p.y), bodyR(a, p.y + TR * 0.5)) + TR * 0.86, rp = Math.hypot(p.x, p.z); if (rp < need) { p.x *= need / rp; p.z *= need / rp; } }
        pts.push(p); }
      const curve = new THREE.CatmullRomCurve3(pts, true), TU = 160, RS = 14, tg = new THREE.TubeGeometry(curve, TU, TR, RS, true), TP = tg.attributes.position, c0 = V(), cc = [];
      for (let i = 0; i <= TU; i++) { curve.getPointAt((i % TU) / TU, c0); for (let j = 0; j <= RS; j++) { const k = i * (RS + 1) + j, d = v3(TP.getX(k), TP.getY(k), TP.getZ(k)).sub(c0), w = Math.sin(2 * Math.PI * (6 * i / TU) + j / RS * 2 * Math.PI);
          d.multiplyScalar(1 + 0.15 * w); d.y *= 0.84; TP.setXYZ(k, c0.x + d.x, c0.y + d.y, c0.z + d.z); const s = 0.84 + 0.16 * (0.5 + 0.5 * w); cc.push(s, s, s); } }
      tg.setAttribute("color", new THREE.Float32BufferAttribute(cc, 3)); tg.computeVertexNormals();
      { const NA = tg.attributes.normal, fix = (a, b) => { const x = NA.getX(a) + NA.getX(b), y = NA.getY(a) + NA.getY(b), z = NA.getZ(a) + NA.getZ(b), l = Math.hypot(x, y, z) || 1; NA.setXYZ(a, x / l, y / l, z / l); NA.setXYZ(b, x / l, y / l, z / l); };
        for (let j = 0; j <= RS; j++) fix(j, TU * (RS + 1) + j); for (let i = 0; i <= TU; i++) fix(i * (RS + 1), i * (RS + 1) + RS); }
      const SM = garmentMat(o.scarf); snowT.push(mesh(tg, SM, 0, 0, 0, TOR));
      // the knot (front, his left) + the two ends hanging down the chest
      const kp = curve.getPointAt(0.06).clone(); const kn = v3(kp.x, 0, kp.z).normalize(); kp.addScaledVector(kn, 0.016); kp.y -= 0.014;
      const kg = new THREE.SphereGeometry(TR * 1.25, 24, 18), KP = kg.attributes.position, d = V(), kc = [];
      for (let i = 0; i < KP.count; i++) { d.set(KP.getX(i), KP.getY(i), KP.getZ(i)).normalize(); const w = Math.sin(Math.atan2(d.x, d.y) * 3 + d.z * 4); const rr = TR * 1.25 * (1 + 0.12 * w + 0.08 * vnoise(d.x * 4, d.y * 4, d.z * 4, seed)); KP.setXYZ(i, d.x * rr * 1.1, d.y * rr, d.z * rr * 0.75); kc.push(0.86 + 0.14 * (0.5 + 0.5 * w), 0.86 + 0.14 * (0.5 + 0.5 * w), 0.86 + 0.14 * (0.5 + 0.5 * w)); }
      kg.setAttribute("color", new THREE.Float32BufferAttribute(kc, 3)); kg.computeVertexNormals(); const km = mesh(kg, SM, kp.x, kp.y, kp.z, TOR); km.quaternion.copy(qFromTo(Z1, kn));
      const ends = [[kp.x + 0.004, kp.x + 0.022, 0.3, 0.064], [kp.x - 0.02, kp.x - 0.058, 0.345, 0.06]];
      ends.forEach(([xt, xb, yb, w], e) => {
        const yt = kp.y - 0.008, xc = (y) => lerp(xb, xt, (y - yb) / (yt - yb));
        const grid = patchOn(S, { y1: yt, y0: yb, xa: (y) => xc(y) - w / 2, xb: (y) => xc(y) + w / 2, lift: (u, ww) => 0.005 + 0.0075 * Math.pow(Math.sin(Math.PI * u), 0.45) + e * 0.006 + 0.004 * (1 - ww) + 0.0028 * Math.sin(ww * 17 + e * 2 + u * 1.5) * Math.sin(Math.PI * u), nx: 10, ny: 20, onBase: true, uvScale: 1 }, o.scarf, TOR, bat);
        const last = grid[grid.length - 1];
        for (let i = 0; i <= 15; i++) { const q = last[Math.round(i / 15 * (last.length - 1))].p, ln = 0.03 + 0.01 * R(), fg = new THREE.CylinderGeometry(0.0017, 0.0011, ln, 4); bat.add(fg, o.scarf, TOR, q.clone().add(v3(0, -ln / 2 + 0.002, 0.003)), new THREE.Quaternion().setFromEuler(new THREE.Euler((R() - 0.5) * 0.3, 0, (i - 7.5) * 0.02 + (R() - 0.5) * 0.25))); }
      });
    }
    P.neck = mesh(new THREE.CylinderGeometry(fem ? 0.04 : 0.048, fem ? 0.044 : 0.052, 0.1, 20), SK, 0, 0.56, 0.01, TOR);
    const HP = new THREE.Group(); HP.position.set(0, 0.6, 0.01); HP.scale.setScalar(o.headScale || 1); TOR.add(HP); P.HP = HP;
    const H = o.kenan ? makeHead(HP, { skin: SK, buzz: o.buzz }) : makeHeadClient(HP, Object.assign({ skin: SK, fullLips: fem }, o.head || {}));
    P.H = H;
    if (o.hairStyle && !o.headscarf) addHair(H, o.hairStyle, o.hairM);
    let HS = null;
    if (o.headscarf) HS = headscarf(H, o.headscarf.isMaterial ? o.headscarf : scarfMat(), o);
    if (o.hat) P.hat = partyHat(H.HD, o.hat[0], o.hat[1], o.hat[2]);
    if (o.crown) P.crown = crown(H.HD);
    if (o.earrings) [-1, 1].forEach((sd) => { if (HS) { const e = HS.edge(sd * 1.32); mesh(new THREE.SphereGeometry(0.0062, 12, 10), MP.gold, e.x + sd * 0.003, e.y - 0.012, e.z, H.HD, false); mesh(new THREE.TorusGeometry(0.004, 0.0011, 6, 12), MP.gold, e.x + sd * 0.002, e.y - 0.004, e.z, H.HD, false).rotation.y = Math.PI / 2; }
      else mesh(new THREE.SphereGeometry(0.0075, 12, 10), MP.gold, sd * 0.1, 0.07, 0.0, H.HD, false); });
    if (o.beanie) P.beanie = beanie(H.HD, o.beanie, o.pompom, seed);
    /* 37 frizura: a bridal veil (soft tulle from the bun down her back, a gentle flare, see-through) */
    if (o.veil) {
      const vg = new THREE.CylinderGeometry(0.06, 0.22, 0.62, 48, 12, true, Math.PI * 0.62, Math.PI * 0.76), Pv = vg.attributes.position;
      for (let i = 0; i < Pv.count; i++) { const x = Pv.getX(i), y = Pv.getY(i), z = Pv.getZ(i), u = (0.31 - y) / 0.62, a = Math.atan2(x, z); const k = 1 + 0.05 * Math.sin(a * 9 + u * 3) * u; Pv.setXYZ(i, x * k, y, z * k - 0.05 * u * u); }
      vg.computeVertexNormals(); const vm = mesh(vg, o.veil, 0, -0.1, -0.06, H.HD, false); vm.renderOrder = 4;
      mesh(new THREE.TorusGeometry(0.05, 0.007, 8, 32), MP.pearl, 0, 0.215, -0.07, H.HD, false).rotation.x = -0.9;
    }

    /* ---------------- the arms: a shoulder cap, a tapered upper sleeve, an elbow ball, the forearm sleeve + cuff, the hand ---------------- */
    const shX = fem ? 0.172 : 0.19, short = !!o.shortSleeve, gloves = o.gloves || null;
    P.arms = [];
    if (!o.bust) P.arms = [-1, 1].map((s) => {
      const capR = (short ? 0.062 : GB.up[0]) * fk;
      const cap = mesh(new THREE.SphereGeometry(capR, 28, 20), short ? TV : SL, s * shX, 0.45, 0, TOR); ones(cap.geometry); cap.scale.set(1.04, 0.97, 0.94);
      const up = mesh(sleeveUpper(GB, fk, short), short ? SK : SL, 0, 0, 0, TOR);
      const fo = mesh(sleeveFore(GB, fk, short, 0.016), short ? SK : SL, 0, 0, 0, TOR);
      const elR = (short ? 0.041 : Math.max(GB.up[1], GB.fo[0]) - 0.0012) * fk, elbow = mesh(ones(new THREE.SphereGeometry(elR, 20, 14)), short ? SK : SL, 0, 0, 0, TOR);
      let cuff = new THREE.Object3D();
      if (short) { const pts = [], sh = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push([lerp(0.064, 0.058, t) * fk, t * 0.13]); sh.push(1); } capEnds(pts, sh, true, false); const re = pts[pts.length - 1][0]; pts.push([re * 0.86, 0.131], [re * 0.84, 0.11], [0.001, 0.11]); sh.push(0.6, 0.3, 0.3);
        cuff = mesh(latheNormals(lathe(pts, 32, sh)), TV, 0, 0, 0, up); }
      else if (GB.cuff === "shirt") { const b = new THREE.SphereGeometry(0.0045, 8, 6); b.scale(1, 1, 0.5); cuff = mesh(b, KM_.shirtBtn, 0, LFO + 0.016 - 0.025, -GB.cr * fk - 0.003, fo, false); }
      const hand = makeHand(TOR, s, (fem ? 0.98 : 1.1) * (o.handScale || 1) * (gloves ? 1.07 : 1), gloves || SK);
      if (gloves) { const gc = lathe([[0.029, -0.01], [0.0315, 0.0], [0.0315, 0.026], [0.028, 0.031]], 24); latheNormals(gc); gc.rotateX(Math.PI / 2); gc.scale(1.1, 0.76, 1); mesh(gc, gloves, 0, 0, 0, hand.IN); }
      return { s, up, fo, cuff, elbow, cap, hand };
    });
    /* a bust: the arms hang (static upper sleeves) so the shoulders read */
    if (o.bust) [-1, 1].forEach((s) => { const capR = GB.up[0] * fk; const cap = mesh(ones(new THREE.SphereGeometry(capR, 28, 20)), SL, s * shX, 0.45, 0, TOR); cap.scale.set(1.04, 0.97, 0.94);
      const up = mesh(sleeveUpper(GB, fk, false), SL, 0, 0, 0, TOR); setSeg(up, v3(s * shX, 0.45, 0), v3(s * (shX + 0.02), 0.45 - LUP, 0.03), LUP); });
    bat.flush();

    /* dijaspora: snow that piles up on the head + the shoulders (P.setSnow(k), 0 … 1): layers draped onto the real surfaces */
    if (o.snowMat) {
      G.updateMatrixWorld(true);
      const layers = [];
      const layer = (parent, targets, cx, cz, rx, rz, thick) => {
        const NR = 7, NS = 20, base = [], dome = [], pos = [], idx = [], rc = new THREE.Raycaster(), inv = parent.matrixWorld.clone().invert();
        const pt = (x, z) => { const o0 = parent.localToWorld(v3(x, 1.5, z)), dn = parent.localToWorld(v3(x, -1, z)).sub(o0).normalize(); rc.set(o0, dn); const h = rc.intersectObjects(targets, false)[0]; return h ? h.point.applyMatrix4(inv).y : null; };
        const push = (x, z, e) => { let y = pt(x, z); const ok = y !== null; if (!ok) y = -10; pos.push(x, y, z); base.push(y); dome.push(ok ? thick * Math.pow(Math.max(0, 1 - e * e), 0.5) : 0); };
        push(cx, cz, 0);
        for (let a = 1; a <= NR; a++) for (let b = 0; b < NS; b++) { const t = b / NS * Math.PI * 2; push(cx + rx * a / NR * Math.cos(t), cz + rz * a / NR * Math.sin(t), a / NR); }
        // missed rays: take the lowest found neighbour (no floating ring)
        // missed rays / steep drops off the edge: hug the inner neighbour on the same spoke, no dome (a soft rim, no paper edge)
        if (base[0] < -9) { let lo = Infinity; base.forEach((y) => { if (y > -9) lo = Math.min(lo, y); }); base[0] = lo; dome[0] = 0; }
        for (let a = 1; a <= NR; a++) for (let b = 0; b < NS; b++) { const i = 1 + (a - 1) * NS + b, inn = a === 1 ? 0 : i - NS;
          if (base[i] < -9 || base[i] < base[inn] - 0.035) { base[i] = base[inn] - 0.002; dome[i] = 0; pos[i * 3] = pos[inn * 3]; pos[i * 3 + 2] = pos[inn * 3 + 2]; dome[inn] *= 0.25; } }
        for (let b = 0; b < NS; b++) idx.push(0, 1 + ((b + 1) % NS), 1 + b);
        for (let a = 1; a < NR; a++) for (let b = 0; b < NS; b++) { const i0 = 1 + (a - 1) * NS + b, i1 = 1 + (a - 1) * NS + (b + 1) % NS, j0 = i0 + NS, j1 = i1 + NS; idx.push(i0, i1, j0, i1, j1, j0); }
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
        const m = mesh(g, o.snowMat, 0, 0, 0, parent, false); layers.push({ m, g, base, dome });
      };
      const headT = []; H.HD.traverse((c) => { if (c.isMesh && !c.userData.noSnow && c.geometry.attributes.position.count > 200) headT.push(c); });
      layer(H.HD, headT, 0, -0.015, 0.075, 0.085, 0.03);
      const torT = snowT.concat(P.arms.map((A) => A.cap));
      [-1, 1].forEach((sd) => layer(TOR, torT, sd * 0.148, -0.01, 0.072, 0.09, 0.035));
      let kNow = -1;
      P.setSnow = (k0, kh) => { const key = k0 + 10 * (kh ?? k0); if (Math.abs(key - kNow) < 1e-4) return; kNow = key;   // kh: the head's own amount (v4)
        layers.forEach(({ m, g, base, dome }, li) => { const k = li === 0 && kh != null ? kh : k0; m.visible = k > 0.02; if (!m.visible) return; const Pp = g.attributes.position; for (let i = 0; i < base.length; i++) Pp.setY(i, base[i] + 0.0025 + dome[i] * Math.pow(k, 0.8)); Pp.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); }); };
      P.setSnow(0);
    }

    /* the person's own frame → the world (points + directions) */
    P.L = (x, y, z) => G.localToWorld(v3(x, y, z)).toArray();
    P.D = (x, y, z) => v3(x, y, z).applyQuaternion(G.getWorldQuaternion(_q)).toArray();
    /* one arm from WORLD targets: wrist, pole (the elbow's direction), the fingers' forward + the back of the hand's up, the curl */
    P.armTo = (i, W) => {
      const A = P.arms[i]; if (!A) return;
      const sh = v3(A.s * shX, 0.45, 0), wr = TOR.worldToLocal(v3(...W.wr)), pole = TOR.worldToLocal(v3(...W.pole));
      const Sk = ik(sh, wr, pole);
      setSeg(A.up, sh, Sk.el, LUP); setSeg(A.fo, Sk.el, Sk.wr, LFO); A.elbow.position.copy(Sk.el);
      const d = new THREE.Vector3().subVectors(Sk.wr, Sk.el).normalize();
      const q = TOR.getWorldQuaternion(new THREE.Quaternion()).invert();
      let fwd = v3(...W.fwd).normalize().applyQuaternion(q);
      if (W.follow) fwd = fwd.lerp(d.clone(), W.follow).normalize();
      orientHand(A.hand, Sk.wr, fwd, v3(...W.up).applyQuaternion(q).normalize(), W.curl, W.grip ?? 0);
      if (W.thumb != null) { A.hand.TH.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(...W.thumb).normalize()); A.hand.T2.rotation.set(0.1, 0, 0); }
    };
    /* the same, the targets in the person's own (seated) frame */
    P.arm = (i, w) => P.armTo(i, { wr: P.L(...w.wr), pole: P.L(...w.pole), fwd: P.D(...w.fwd), up: P.D(...w.up), curl: w.curl, grip: w.grip, follow: w.follow, thumb: w.thumb });
    /* TOR-local targets → world (for the pose helpers below) */
    const torW = (T) => { TOR.updateWorldMatrix(true, false); const qw = TOR.getWorldQuaternion(new THREE.Quaternion());
      return { wr: TOR.localToWorld(T.wr.clone()).toArray(), pole: TOR.localToWorld(T.pole.clone()).toArray(), fwd: T.fwd.clone().normalize().applyQuaternion(qw).toArray(), up: T.up.clone().normalize().applyQuaternion(qw).toArray(), curl: T.curl, grip: T.grip ?? 0 }; };
    const mixT = (A, B, k) => ({ wr: A.wr.clone().lerp(B.wr, k), pole: A.pole.clone().lerp(B.pole, k), fwd: A.fwd.clone().lerp(B.fwd, k), up: A.up.clone().lerp(B.up, k), curl: lerp(A.curl, B.curl, k), grip: lerp(A.grip ?? 0, B.grip ?? 0, k) });
    const restT = (s) => ({ wr: v3(s * 0.21, -0.05, 0.05), pole: v3(s * 0.6, 0.25, -0.4), fwd: v3(s * 0.05, -1, 0.1), up: v3(s * 0.95, 0, 0.3), curl: 0.35 });
    /* the hand INTO the jacket's pocket (the wrist just inside the opening, the hand hidden, the forearm along the body) — WORLD targets
       for P.armTo(i, P.pocketPose(i)); i 0 = his right hand (−x), 1 = his left */
    const pocketT = (i) => { const pk = P.pockets[i], s = i ? 1 : -1, n = pk.n.clone().normalize();
      if (pk.type === "slit") return { wr: pk.m.clone().addScaledVector(n, -0.05).add(v3(s * 0.006, -0.006, 0)), pole: v3(s * 0.75, 0.2, -0.45), fwd: v3(-s * 0.62, -0.62, 0).addScaledVector(n, -0.3), up: n.clone().add(v3(s * 0.2, 0, 0)), curl: 0.35 };
      if (pk.type === "flap") return { wr: pk.m.clone().addScaledVector(n, -0.04).add(v3(0, -0.004, 0)), pole: v3(s * 0.75, 0.15, -0.3), fwd: v3(-s * 0.12, -1, 0).addScaledVector(n, -0.3), up: n.clone(), curl: 0.3 };
      return { wr: pk.m.clone().addScaledVector(n, -0.03).add(v3(0, 0.004, 0)), pole: v3(s * 0.8, 0.1, -0.35), fwd: v3(-s * 0.35, -0.92, 0).addScaledVector(n, -0.25), up: n.clone().add(v3(s * 0.3, 0, 0)), curl: 0.3 }; };
    P.pocketPose = (i) => (P.arms[i] && P.pockets[i] ? torW(pocketT(i)) : null);
    /* both arms folded across the chest (his right forearm in front, its hand round the left upper arm; the left hand tucked under) */
    const crossT = () => { const zc = S.solve(0, 0.3).p.z + S.dmax;
      return [{ wr: v3(0.118, 0.3, zc + 0.082), pole: v3(-0.55, 0.05, 0.5), fwd: v3(0.45, 0.05, -0.85), up: v3(0.75, 0.2, 0.6), curl: 0.8 },
        { wr: v3(-0.118, 0.232, zc + 0.03), pole: v3(0.55, 0.0, 0.45), fwd: v3(-0.5, 0.1, -0.85), up: v3(-0.6, 0.3, 0.75), curl: 0.7 }]; };
    P.crossArms = () => { const T = crossT(); P.armTo(0, torW(T[0])); P.armTo(1, torW(T[1])); return T.map(torW); };
    /* blowing warm air into cupped hands (k 0 = the arms hang … 1 = the cupped hands at the mouth) */
    P.handsToMouth = (k = 1) => { G.updateMatrixWorld(true);
      const mouth = TOR.worldToLocal(HP.localToWorld(v3(0, 0.064, 0.112)));
      [0, 1].forEach((i) => { const s = i ? 1 : -1;
        const cup = { wr: mouth.clone().add(v3(s * 0.03, -0.105, 0.05)), pole: v3(s * 0.5, -0.2, 0.05), fwd: v3(-s * 0.32, 0.88, 0.2), up: v3(s * 0.45, -0.15, 0.88), curl: 0.55 };
        P.armTo(i, torW(mixT(restT(s), cup, clamp(k)))); }); };
    P.pose = (p = {}) => {
      TOR.rotation.set(p.lean || 0, p.twist || 0, p.side || 0);
      HP.rotation.set(p.pitch || 0, p.yaw || 0, p.tilt || 0);
      faceSet(H, p.lid ?? 1, p.brow || 0, p.mouth || 0, p.smile || 0, p.ex || 0, p.ey || 0);
      G.updateMatrixWorld(true);
    };
    /* 37 frizura: hide / show an arm (under the barber's cape the arms are not drawn at all) */
    P.showArm = (i, on) => { const A = P.arms[i]; if (!A) return; A.up.visible = A.fo.visible = A.elbow.visible = A.cap.visible = A.hand.Hd.visible = on; };
    /* dijaspora: a walk cycle (ph in cycles, amp 0 … 1): the thighs swing, the knee bends on the back swing, the body bobs */
    P.walk = (ph, amp = 1) => { if (!P.legJ) return; const a = ph * Math.PI * 2;
      P.legJ.forEach((L, i) => { const sw = Math.sin(a + i * Math.PI); L.HJ.rotation.x = -0.48 * amp * sw; L.KJ.rotation.x = amp * (0.1 + 0.62 * Math.max(0, Math.sin(a + i * Math.PI - 1.2))); });
      P.legs.position.y = 0.012 * amp * Math.abs(Math.cos(a)); TOR.position.y = sit + 0.08 + 0.014 * amp * Math.abs(Math.cos(a)); };
    P.pose({});
    if (P.arms.length) { P.armTo(0, torW(restT(-1))); P.armTo(1, torW(restT(1))); }
    return P;
  }
  const makeBust = (o) => makePerson(Object.assign({ bust: true }, o));

  return { makePerson, makeBust, faceSet, blink, MP, skinMat, hairMat, cloth, capsuleBetween, scarfTex, scarfMat };
}
