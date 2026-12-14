/* A LEFT hand holding an upright phone, flat-illustration style (round 3, the owner's spec):
   ONE continuous silhouette path for the whole hand (wrist, heel of the palm, thumb, three fingertips), one skin tone and one
   shade tone, no outlines. Drawn in phone points (the iphone.js rig: screen ±195 × ±422, rim ±206 × ±433, origin = phone centre).

     const h = PhoneHand.make({ id: "mh", skin: ["#E8C09E", "#C2926F"], sleeve: ["#4B5563", "#363E4A"] });
     backSvg.innerHTML = h.back;    // under the phone: forearm / sleeve + cuff, the palm heel, fingertips peeking past the right edge
     frontSvg.innerHTML = h.front;  // over the phone: the thumb across the left bezel (the same silhouette, clipped to the thumb)

   sleeve: [colour, darker] = a hoodie sleeve with a ribbed cuff; sleeve: null = a bare forearm (t-shirt). */
(function () {
  // fingertips peeking past the right rim (x 206): [top y, bottom y, reach past the rim]; index highest, middle longest, ring shorter
  const FING = [[-100, -30, 46], [-28, 44, 54], [46, 112, 40]];
  const r1 = (v) => Math.round(v * 10) / 10;
  // one fingertip: the top edge runs out almost flat, the tip is round and sits a little low (the finger curls round the edge),
  // the underside comes back in to the rim
  function finger([y0, y1, reach]) {
    const h = y1 - y0, X = 206 + reach;
    // tapered: the top edge runs out nearly flat, the round tip sits in the upper half, the underside slants back to the rim
    return `C${r1(206 + reach * 0.5)} ${r1(y0 - 1)} ${r1(X - 4)} ${r1(y0 + h * 0.04)} ${r1(X)} ${r1(y0 + h * 0.36)} ` +
      `C${r1(X + 2)} ${r1(y0 + h * 0.62)} ${r1(X - reach * 0.22)} ${r1(y0 + h * 0.8)} ${r1(X - reach * 0.5)} ${r1(y0 + h * 0.9)} ` +
      `C${r1(206 + reach * 0.3)} ${r1(y1 - 1)} ${r1(214)} ${r1(y1)} 206 ${r1(y1)}`;
  }
  // the silhouette, clockwise from the bottom-left of the forearm
  const SIL0 = [
    "M-300 940",
    // forearm left edge up to the wrist, the thenar mound left of the phone, the thumb's outer edge angled up-right
    "C-280 830 -262 740 -258 660",
    "C-254 600 -278 540 -280 480",
    "C-286 380 -280 320 -272 262",
    "C-264 200 -254 140 -246 100",
    // the thumb tip: rounded, a little narrower than the base; it rests on the bezel, never over the app's left column
    "C-240 72 -226 58 -211 60",
    "C-197 62 -191 80 -193 102",
    // the thumb's inner edge, along the bezel, down to the web at the phone's left edge
    "C-195 170 -199 250 -201 300",
    "C-202 320 -204 334 -206 342",
    // behind the phone, up to the first fingertip
    "L100 340 L206 " + FING[0][0],
    ...FING.map((f, i) => (i ? `L206 ${f[0]} ` : "") + finger(f)),
    // back behind the phone, down to its bottom edge, then the heel of the palm under the phone
    "L120 420",
    "C112 482 62 530 4 560",
    "C-30 578 -52 604 -62 644",
    // the forearm's right edge, down-left out of frame
    "C-80 730 -100 830 -118 940",
    "Z",
  ].join(" ");

  // the thumb alone (for the front layer's clip): left of its inner edge, from above the tip down to the web
  const THUMB_IN0 = "C-195 170 -199 250 -201 300 C-202 320 -204 334 -206 342";
  const THUMB_CLIP0 = `M-420 0 L-178 0 C-186 60 -191 84 -193 102 ${THUMB_IN0} L-420 342 Z`;
  const PHONE = "M-140 -433 L140 -433 A66 66 0 0 1 206 -367 L206 367 A66 66 0 0 1 140 433 L-140 433 A66 66 0 0 1 -206 367 L-206 -367 A66 66 0 0 1 -140 -433 Z";

  function make(o) {
    const id = o.id || "ph", [sl, sd] = o.skin, sv = o.sleeve, T = (d) => d;
    const SIL = T(SIL0), THUMB_IN = T(THUMB_IN0), THUMB_CLIP = T(THUMB_CLIP0);
    const defs = `<defs>
        <clipPath id="${id}-hc"><path d="${SIL}"/></clipPath>
        <clipPath id="${id}-tc"><path d="${THUMB_CLIP}"/></clipPath>
        <clipPath id="${id}-cc"><rect x="-300" y="-40" width="270" height="84" rx="30"/></clipPath>
      </defs>`;
    // the shade tone, only inside the silhouette: the phone's contact shadow on the heel and the fingers, the line under each
    // fingertip (between them), the shadow side of the forearm
    const shade = `<g clip-path="url(#${id}-hc)" fill="${sd}">
        <path transform="translate(-4 18)" d="${PHONE}" opacity=".85"/>
        <rect x="206" y="-130" width="12" height="260" opacity=".55"/>
        ${FING.slice(0, -1).map(([y0, y1, reach]) => `<path d="M206 ${y1 - 3} L${206 + reach + 4} ${y1 - 3}" stroke="${sd}" stroke-width="9" fill="none"/>`).join("")}
        <path d="M-62 644 C-80 730 -100 830 -118 940 L-84 940 C-64 830 -42 736 -30 640 Z" opacity=".6"/>
      </g>`;
    // a hoodie sleeve with a ribbed cuff round the wrist (sleeve: null = a bare forearm)
    const sleeve = sv
      ? `<g transform="translate(-160 712) rotate(12)">
          <path d="M-150 20 L120 20 L210 420 L-260 420 Z" fill="${sv[0]}"/>
          <path d="M-150 20 L-110 20 L-200 420 L-260 420 Z" fill="#000" opacity=".12"/>
          <rect x="-150" y="-40" width="270" height="84" rx="30" fill="${sv[1]}"/>
          <g clip-path="url(#${id}-cc)" transform="translate(150 0)">${Array.from({ length: 12 }, (_, k) => `<rect x="${-288 + k * 22}" y="-40" width="5" height="84" fill="#000" opacity=".18"/>`).join("")}</g>
          <rect x="-150" y="-40" width="270" height="12" rx="6" fill="#fff" opacity=".06"/>
        </g>`
      : "";
    const back = `${defs}<path d="${SIL}" fill="${sl}"/>${shade}${sleeve}`;
    // the thumb over the bezel: the same silhouette clipped to the thumb; its contact shadow on the phone, one shade crescent
    // on its inner side, one knuckle crease
    const front = `<path d="${T(`M-193 118 ${THUMB_IN0} L-203 342 C-200 300 -197 220 -193 118 Z`)}" transform="translate(7 3)" fill="#000" opacity=".28"/>
      <g clip-path="url(#${id}-tc)"><path d="${SIL}" fill="${sl}"/>
        <g clip-path="url(#${id}-hc)">
          <path d="${T(`M-193 102 ${THUMB_IN0} C-212 300 -214 230 -210 150 C-207 124 -202 108 -193 104 Z`)}" fill="${sd}" opacity=".7"/>
          <path d="${T("M-270 270 C-256 276 -240 276 -226 270")}" stroke="${sd}" stroke-width="5" fill="none" stroke-linecap="round"/>
        </g></g>`;
    return { back, front };
  }
  window.PhoneHand = { make, PHONE };
})();
