/* lib/hands.js: the hands of the film, one drawing per job, all around (0, 0) = the palm centre, for a 30-unit arm (lib/engine2d.js zArm / drawArm).
   Default = the viewer-LEFT hand of a figure facing us; { r: 1 } mirrors it for the viewer-right hand. sk = skin, dk = its crease colour. */
(function () {
  const DK = { "#F2C6A0": "#D9A37C", "#E4AE84": "#C98E66", "#C98B62": "#A86F49" };
  const cap = (x1, y1, x2, y2, w, c) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
  const M = (r, b) => (r ? `<g transform="scale(-1 1)">${b}</g>` : b);
  /* one finger up ("samo sekunda"), palm to us: the index straight, three fingers folded, the thumb across them */
  const one = (sk, o = {}) => { const d = DK[sk]; return M(o.r, cap(9, -8, 11, -50, 12, sk) + `<rect x="-19" y="-16" width="38" height="36" rx="14" fill="${sk}"/>` + [-12, -2.5].map((x) => `<rect x="${x - 5}" y="-20" width="10.5" height="22" rx="5.2" fill="${sk}" stroke="${d}" stroke-width="1.8"/>`).join("") + cap(-15, 8, 7, 5, 11, sk) + `<path d="M-14 1.5 Q-2 -2.5 10 0" stroke="${d}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M8 -46 Q11 -50 14 -46" stroke="#fff" stroke-opacity=".5" stroke-width="2.4" fill="none" stroke-linecap="round"/>`); };
  /* the phone at the ear: the phone's edge toward the cheek, four fingers across its back */
  const ear = (sk, o = {}) => { const d = DK[sk]; return M(o.r, `<g transform="rotate(${o.rot ?? 9})"><rect x="-12" y="-52" width="27" height="96" rx="9" fill="#1B1D20"/><rect x="11" y="-46" width="4.5" height="84" rx="2" fill="${o.lit ? "#CFE6F2" : "#4A5058"}"/><rect x="-8" y="-47" width="12" height="17" rx="5" fill="#34383E"/><circle cx="-2" cy="-42" r="2.6" fill="#6B737C"/><circle cx="-2" cy="-35" r="2.6" fill="#6B737C"/><rect x="-21" y="-14" width="24" height="46" rx="12" fill="${sk}"/>`
    + [-10, 1, 12, 23].map((y, i) => `<rect x="-15" y="${y - 5.5}" width="${[28, 30, 29, 25][i]}" height="11.5" rx="5.7" fill="${sk}" stroke="${d}" stroke-width="1.7"/>`).join("") + `</g>`); };
  /* closed round a handle (the clipper): the handle runs up through the fist */
  const grip = (sk, o = {}) => { const d = DK[sk]; return M(o.r, `<rect x="-19" y="-14" width="38" height="32" rx="12" fill="${sk}"/>` + [-6, 2.5, 11].map((y) => `<path d="M-15 ${y} H16" stroke="${d}" stroke-width="2" stroke-linecap="round"/>`).join("") + cap(-17, -13, -15, 6, 10, sk)); };
  /* gripping the front of an armrest: the back of the hand on top, four fingers down over the edge */
  const rest = (sk, o = {}) => { const d = DK[sk]; return M(o.r, `<rect x="-22" y="-15" width="44" height="26" rx="12" fill="${sk}"/>` + [-16, -5.4, 5.2, 15.6].map((x, i) => `<rect x="${x - 5.4}" y="-4" width="10.8" height="${[25, 29, 28, 23][i]}" rx="5.4" fill="${sk}" stroke="${d}" stroke-width="1.7"/>`).join("") + `<path d="M-13 -8 h26" stroke="#fff" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"/>`); };
  /* lying flat on a knee */
  const flat = (sk, o = {}) => { const d = DK[sk]; return M(o.r, `<rect x="-17" y="-13" width="34" height="26" rx="12" fill="${sk}"/>` + [-11.5, -3.8, 3.8, 11.5].map((x, i) => `<rect x="${x - 4.3}" y="2" width="8.6" height="${[15, 19, 18, 14][i]}" rx="4.3" fill="${sk}" stroke="${d}" stroke-width="1.5"/>`).join("")); };
  /* the clipper, blade up at y -58, the fist at 0 0 */
  const clipper = () => `<rect x="-13" y="-34" width="26" height="80" rx="10" fill="#23262B"/><rect x="-13" y="22" width="26" height="7" fill="#C8343B"/><rect x="-15" y="-48" width="30" height="18" rx="4" fill="#C9CED3"/>${[-11, -5, 1, 7].map((x) => `<rect x="${x}" y="-57" width="4" height="11" fill="#8E979D"/>`).join("")}`;
  /* thumb up */
  const thumb = (sk, o = {}) => M(o.r, cap(-8, -8, -8, -38, 14, sk) + grip(sk));
  /* the fist round the clipper with the first finger up ("samo sekunda" while he works); fr = the fist's own rotation */
  const gripOne = (sk, o = {}) => { const a = ((o.fr || 0) + 8) * Math.PI / 180; return cap(8, -6, 8 - 46 * Math.sin(a), -6 - 46 * Math.cos(a), 12, sk) + grip(sk); };
  window.HANDS = { thumb, gripOne, one, ear, grip, rest, flat, clipper };
})();
