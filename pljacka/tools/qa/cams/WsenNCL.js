window.__plCamQA = (t, d) => { const { THREE, V, SEN, KEN, robbers } = d; const hideP = (P) => { P.root.visible = false; [P.arms, P.legs].forEach((L) => L.forEach((a) => Object.values(a).forEach((q) => { if (q && q.isObject3D) q.visible = false; }))); }; hideP(KEN); robbers.forEach((R) => { hideP(R.P); R.dryer.visible = false; R.hold.hand.visible = false; R.phone.g.visible = false; R.mask.blob.visible = false; }); const q = SEN.torso.getWorldQuaternion(new THREE.Quaternion());
  const f = V(0, 0, 1).applyQuaternion(q); f.y = 0; f.normalize(); const r = V(f.z, 0, -f.x);
  const tg = SEN.torso.localToWorld(V(0, 0.42, 0)); const ang = 1.0, el = 0.1, dist = 2.3;
  const dir = f.clone().multiplyScalar(Math.cos(ang)).add(r.clone().multiplyScalar(Math.sin(ang))).multiplyScalar(Math.cos(el)).add(V(0, Math.sin(el), 0));
  d.CAPE.m.visible = false; return { pos: tg.clone().add(dir.multiplyScalar(dist)), look: tg, fov: 40, ap: 0.2 }; };
