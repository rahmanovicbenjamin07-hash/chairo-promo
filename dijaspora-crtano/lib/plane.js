/* lib/plane.js — the 2.5D multiplane camera for the drawn world ("2D, but it feels and works like 3D").

   A scene is a stack of flat layers (.ly, each 1080×1920, transform-origin at the frame centre), each at a DEPTH D (D = 1 is the
   main plane: the queue, the table; > 1 is farther; < 1 is in front, the foreground pieces). One pinhole camera { x, y, z, r }:
     x, y   the camera's sideways / vertical move in main-plane px (y < 0 = crane up)
     z      the dolly toward the scene, in the same depth units as D
     r      a small roll (degrees), on the whole scene
     u, v   a pan / tilt (the camera TURNS): every layer shifts the same screen px (a rotation has no parallax)
   A layer is drawn as it looks from the rest camera (0, 0, 0); from (x, y, z) it is scaled k = D / (D − z) about the centre and
   shifted by −k·(x, y)/D. So near layers slide and grow faster than far ones (real parallax), a dolly pushes the foreground past
   the lens (a layer whose D − z < 0.06 is hidden: it is behind the camera).
   Positions are authored where they should be SEEN under a reference camera: P.at(D, sx, sy, cam) → the layer's own px.

   Seek-safe: every camera path is baked into per-frame keyframes on the film's paused timeline (no onUpdate callbacks). */
(function () {
  const W = 1080, H = 1920, CX = 540, CY = 960, FPS = 30;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function make(tl, root) {
    const P = { scenes: {} };
    /* a scene: layers [{ D, html, id?, cls? }] back to front */
    P.scene = (id, layers, z = 1) => {
      const el = document.createElement("div");
      el.className = "scn"; el.id = id; el.style.zIndex = z;
      el.innerHTML = `<div class="scr0" id="${id}_r">${layers.map((L, i) => `<div class="ly${L.cls ? " " + L.cls : ""}" id="${L.id || `${id}_L${i}`}" data-d="${L.D}">${L.html}</div>`).join("")}</div>`;
      root.appendChild(el);
      gsap.set(el, { autoAlpha: 0 });
      const S = { id, el, rig: el.firstChild, layers: layers.map((L, i) => ({ D: L.D, el: document.getElementById(L.id || `${id}_L${i}`) })) };
      S.layers.forEach((l) => gsap.set(l.el, { transformOrigin: `${CX}px ${CY}px` }));
      P.scenes[id] = S;
      return S;
    };
    /* where to draw a thing in a layer at depth D so the camera cam shows it at screen (sx, sy) */
    P.at = (D, sx, sy, cam = {}) => {
      const z = cam.z || 0, k = D / (D - z);
      return { x: CX + (sx + (cam.u || 0) - CX) / k + (cam.x || 0) / D, y: CY + (sy + (cam.v || 0) - CY) / k + (cam.y || 0) / D };
    };
    /* the layer pose for a camera */
    const pose = (D, c) => {
      const dz = D - (c.z || 0);
      if (dz < 0.06) return { scale: 1, x: 0, y: 0, opacity: 0 };
      const k = D / dz;
      return { scale: k, x: -k * (c.x || 0) / D - (c.u || 0), y: -k * (c.y || 0) / D - (c.v || 0), opacity: 1 };
    };
    P.pose = pose;
    /* a camera path from keys [[t, {x,y,z,r}, ease?], …] (missing values carry over), plus a slow handheld drift */
    P.path = (keys, drift = 1) => {
      const K = []; let last = { x: 0, y: 0, z: 0, r: 0, u: 0, v: 0 };
      keys.forEach(([t, v, e]) => { last = Object.assign({}, last, v); K.push({ t, v: last, e: gsap.parseEase(e || "sine.inOut") }); });
      return (t) => {
        let c;
        if (t <= K[0].t) c = K[0].v;
        else if (t >= K[K.length - 1].t) c = K[K.length - 1].v;
        else {
          let i = 1; while (K[i].t < t) i++;
          const a = K[i - 1], b = K[i], p = b.e((t - a.t) / (b.t - a.t));
          c = {}; for (const k of ["x", "y", "z", "r", "u", "v"]) c[k] = a.v[k] + (b.v[k] - a.v[k]) * p;
        }
        if (!drift) return c;
        return { x: c.x + drift * (9 * Math.sin(t * 0.83) + 4 * Math.sin(t * 2.1 + 1)), y: c.y + drift * (6 * Math.sin(t * 1.17 + 2) + 3 * Math.sin(t * 2.7)), z: c.z, r: c.r + drift * 0.18 * Math.sin(t * 0.61), u: c.u, v: c.v };
      };
    };
    /* bake a scene's layers along a camera function between t0 and t1, and show the scene for that span */
    P.shoot = (S, t0, t1, cam, opts = {}) => {
      const n = Math.max(1, Math.ceil((t1 - t0) * FPS)), dt = (t1 - t0) / n;
      S.layers.forEach((l) => {
        const kf = [];
        for (let i = 1; i <= n; i++) kf.push(Object.assign(pose(l.D, cam(t0 + i * dt)), { duration: dt, ease: "none" }));
        tl.set(l.el, pose(l.D, cam(t0)), t0);
        tl.to(l.el, { keyframes: kf, ease: "none" }, t0);
      });
      const rk = [];
      for (let i = 1; i <= n; i++) rk.push({ rotation: cam(t0 + i * dt).r || 0, duration: dt, ease: "none" });
      tl.set(S.rig, { rotation: cam(t0).r || 0, transformOrigin: `${CX}px ${CY}px` }, t0);
      tl.to(S.rig, { keyframes: rk, ease: "none" }, t0);
      if (!opts.keepVis) { tl.set(S.el, { autoAlpha: 1 }, t0); tl.set(S.el, { autoAlpha: 0 }, t1); }
    };
    /* snow: a tiled flake pattern per depth (size, density), falling at its own speed; the tile moves linearly in one tween */
    P.snow = (seed, size, count, opacity = 0.9) => {
      let fl = "", s = seed;
      const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
      for (let i = 0; i < count; i++) fl += `<circle cx='${(rnd() * 1080).toFixed(0)}' cy='${(rnd() * 1080).toFixed(0)}' r='${(size * (0.6 + rnd() * 0.6)).toFixed(1)}' fill='%23FBFDFF' fill-opacity='${(opacity * (0.6 + rnd() * 0.4)).toFixed(2)}'/>`;
      return `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1080' height='1080'>${fl}</svg>")`;
    };
    P.snowLayer = (cls, seed, size, count, op) => `<div class="snowL ${cls}" data-layout-allow-occlusion style="background-image:${P.snow(seed, size, count, op)}"></div>`;
    /* make every .snowL inside a scene fall between t0 and t1 (speed px/s, by its class s1/s2/s3) */
    P.fall = (S, t0, t1) => {
      S.el.querySelectorAll(".snowL").forEach((el) => {
        const v = el.classList.contains("s3") ? 260 : el.classList.contains("s2") ? 150 : 80, sway = el.classList.contains("s3") ? 60 : 30;
        tl.fromTo(el, { backgroundPosition: `0px ${(t0 * v) % 1080}px` }, { backgroundPosition: `${sway}px ${(t0 * v) % 1080 + (t1 - t0) * v}px`, duration: t1 - t0, ease: "none", immediateRender: false }, t0);
      });
    };
    return P;
  }
  window.Plane = { make, W, H, CX, CY, clamp };
})();
