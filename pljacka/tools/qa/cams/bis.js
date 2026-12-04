window.__plCamQA = (t, d, cam) => {
  const k = Math.round((t % 1) * 1000) % 10;   // 14.500 → 0, 14.501 → 1 …
  const { robbers, SEN, KEN, CAPE, CHAIR } = d;
  const all = [CAPE.mesh || CAPE.m || CAPE.g, ...robbers.map((R) => R.P.root), SEN.root, KEN.root, CHAIR];
  all.forEach((o) => o && (o.visible = true));
  const tgt = all[k - 1]; if (tgt) tgt.visible = false;
  return cam; };
